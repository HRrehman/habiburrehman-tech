// Turns the Content Hub data into one JSON file that HQ → Studio → Content → "Import plan" can load.
// Media stays on this website (public/hub, as JPG because Instagram's API takes nothing else), so Studio stores only links.
// Run after build-hub: node scripts/build-studio-plan.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const SITE = 'https://habiburrehman.tech'
const OUT = path.resolve('../Social/studio-plan.json')
const AUTO = ['instagram', 'facebook', 'linkedin']
const MONTHS = { Dec: '2026-12', Jan: '2027-01', Feb: '2027-02' }
const FORMATS = { Carousel: 'Carousel', 'Photo post': 'Carousel', Video: 'Reel / short', Thread: 'Thread' }
const hub = JSON.parse(fs.readFileSync('src/content/hub.json', 'utf8'))

const jpgs = new Map()
const jpg = (u) => (jpgs.set(u, u.replace(/\.png$/, '.jpg')), SITE + jpgs.get(u))
const time24 = (t) => { const [, h, m, ap] = t.match(/(\d+):(\d+) (AM|PM)/); return `${String((+h % 12) + (ap === 'PM' ? 12 : 0)).padStart(2, '0')}:${m}` }

const posts = hub.platforms.flatMap((pf) => pf.posts.map((p) => {
  const a = p.assets, images = a.images || []
  const poll = !!p.poll, toRecord = p.format === 'Video' && !a.video
  const media = a.video ? [SITE + a.video]
    : a.pdf ? [SITE + a.pdf]
    : images.slice(0, pf.key === 'whatsapp' ? 1 : pf.key === 'x' ? 4 : 10).map(jpg)
  const ready = !toRecord && pf.key !== 'github'
  const [day, mon] = p.date.split(' ')
  const notes = [toRecord && 'Record this video first, then add it under Media.', poll && `Poll options: ${p.poll}. Polls can't be posted automatically: create it by hand.`, p.docTitle && `Document title: ${p.docTitle}`, p.board && `Board: ${p.board}`, p.link && `Link: ${p.link}`, ...p.notes].filter(Boolean).join('\n')
  return {
    title: p.title.replace(/[“”]/g, '').slice(0, 200), platforms: [pf.key], format: FORMATS[p.format] || 'Post',
    status: ready ? 'scheduled' : 'draft', scheduled_on: `${MONTHS[mon]}-${day.padStart(2, '0')}`, scheduled_time: time24(p.time),
    caption: p.caption, first_comment: p.comment || null, media: media.length ? media : null, cover_url: a.cover ? jpg(a.cover) : null,
    auto_publish: ready && !poll && AUTO.includes(pf.key) && media.length > 0, notes: notes || null,
  }
}))

await Promise.all([...jpgs].map(async ([from, to]) => {
  const src = path.join('public', from), out = path.join('public', to)
  if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(src).mtimeMs) await sharp(src).flatten({ background: '#fff' }).jpeg({ quality: 86, mozjpeg: true }).toFile(out)
}))
fs.writeFileSync(OUT, JSON.stringify({ type: 'studio-plan', made: hub.updated, posts }, null, 1))
const size = [...jpgs.values()].reduce((n, f) => n + fs.statSync(path.join('public', f)).size, 0)
console.log(posts.length, 'posts,', posts.filter((p) => p.auto_publish).length, 'auto,', jpgs.size, 'JPGs', (size / 1e6).toFixed(1) + ' MB, plan file', (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB')
for (const p of posts) { if (p.caption.length > (p.platforms[0] === 'linkedin' ? 3000 : p.platforms[0] === 'instagram' ? 2200 : 5000)) console.log('caption too long:', p.title); for (const u of [...(p.media || []), p.cover_url].filter(Boolean)) if (!fs.existsSync(path.join('public', u.slice(SITE.length)))) console.log('missing file', u) }
