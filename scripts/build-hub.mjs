// Builds the Content Hub data from Social/<Platform>/PLAN.md + posts/ and copies the assets into public/hub/.
// Run: node scripts/build-hub.mjs
import fs from 'fs'
import path from 'path'

const ROOT = path.resolve('..')
const OUT_JSON = path.resolve('src/content/hub.json')
const PUBLIC = path.resolve('public/hub')
const PLATFORMS = [
  {
    key: 'linkedin',
    name: 'LinkedIn',
    dir: path.join(ROOT, 'Social/LinkedIn'),
    meta: {
      range: '24 Dec 2026 – 20 Jan 2027',
      handle: 'linkedin.com/in/habibrrehman',
      rhythm: [
        ['Monday', '10:00 AM', 'Carousel'],
        ['Wednesday', '10:00 AM', 'Story or video'],
        ['Thursday', '10:00 AM', 'Video'],
        ['Saturday', '10:00 AM', 'Roman Urdu'],
      ],
      tip: 'Link goes in the first comment, never the post. Reply to every comment in the first hour. 3–5 hashtags max.',
      carousel: 'pdf',
    },
  },
  {
    key: 'instagram',
    name: 'Instagram',
    dir: path.join(ROOT, 'Social/Instagram'),
    shared: [{ key: 'linkedin', dir: path.join(ROOT, 'Social/LinkedIn') }],
    meta: {
      range: '24 Dec 2026 – 20 Jan 2027',
      handle: '@habiburrehman.tech',
      rhythm: [
        ['Monday', '8:00 PM', 'Carousel'],
        ['Wednesday', '8:00 PM', 'Image or Reel'],
        ['Thursday', '8:00 PM', 'Reel'],
        ['Saturday', '2:00 PM', 'Roman Urdu'],
      ],
      tip: 'Links in captions don’t work: say “link in bio” or “DM WEBSITE”. Carousels = upload all slide images in order. Share every post to your Story.',
      carousel: 'images',
    },
  },
  {
    key: 'facebook',
    name: 'Facebook',
    dir: path.join(ROOT, 'Social/Facebook'),
    shared: [
      { key: 'instagram', dir: path.join(ROOT, 'Social/Instagram') },
      { key: 'linkedin', dir: path.join(ROOT, 'Social/LinkedIn') },
    ],
    meta: {
      range: '24 Dec 2026 – 20 Jan 2027',
      handle: 'facebook.com/habiburrehman.tech',
      rhythm: [['Monday', '7:30 PM', 'Multi-photo'], ['Wednesday', '7:30 PM', 'Image or Reel'], ['Thursday', '7:30 PM', 'Reel'], ['Saturday', '1:30 PM', 'Roman Urdu']],
      tip: 'Post as the Page. Link in the first comment. Carousels = one post with all slide images in order. 2–3 hashtags.',
      carousel: 'images',
    },
  },
  {
    key: 'x',
    name: 'X',
    dir: path.join(ROOT, 'Social/X'),
    shared: [
      { key: 'instagram', dir: path.join(ROOT, 'Social/Instagram') },
      { key: 'linkedin', dir: path.join(ROOT, 'Social/LinkedIn') },
    ],
    meta: {
      range: '24 Dec 2026 – 20 Jan 2027',
      handle: 'x.com/habib_ur_rehmen',
      rhythm: [['Monday', '7:00 PM', 'Thread'], ['Wednesday', '7:00 PM', 'Post + image'], ['Thursday', '7:00 PM', 'Video'], ['Saturday', '1:00 PM', 'Roman Urdu']],
      tip: 'Every --- line in a caption starts a new post in the thread. Links go in a reply to your own post. Reply to 10 founders or devs a day.',
      carousel: 'images',
    },
  },
  {
    key: 'github',
    name: 'GitHub',
    dir: path.join(ROOT, 'Social/GitHub'),
    meta: {
      range: '27 Dec 2026 – 20 Jan 2027',
      handle: 'github.com/HRrehman',
      rhythm: [['Sunday', '8:00 PM', 'Publish repo'], ['Monday', 'with post', 'Link it'], ['Any day', '15 min', 'Commit'], ['Weekly', '1x', 'Pin it']],
      tip: 'One small useful public repo a week, tied to that week’s content. Clear README, MIT license, never commit keys or client names.',
      carousel: 'images',
    },
  },
  {
    key: 'tiktok',
    name: 'TikTok',
    dir: path.join(ROOT, 'Social/TikTok'),
    shared: [
      { key: 'instagram', dir: path.join(ROOT, 'Social/Instagram') },
      { key: 'linkedin', dir: path.join(ROOT, 'Social/LinkedIn') },
    ],
    meta: {
      range: '24 Dec 2026 – 20 Jan 2027',
      handle: 'tiktok.com/@habiburrehman.tech',
      rhythm: [['Monday', '8:00 PM', 'Photo post'], ['Wednesday', '8:00 PM', 'Image or video'], ['Thursday', '8:00 PM', 'Video'], ['Saturday', '2:00 PM', 'Roman Urdu']],
      tip: 'Hook in the first 2 seconds. Add music to every post, photo posts too (TikTok Studio → Royalty-free sounds). 3–5 hashtags, "link in bio". Stay 15 minutes after posting and reply to every comment.',
      carousel: 'images',
    },
  },
  {
    key: 'whatsapp',
    name: 'WhatsApp',
    dir: path.join(ROOT, 'Social/WhatsApp'),
    shared: [
      { key: 'instagram', dir: path.join(ROOT, 'Social/Instagram') },
      { key: 'linkedin', dir: path.join(ROOT, 'Social/LinkedIn') },
    ],
    meta: {
      range: '24 Dec 2026 – 20 Jan 2027',
      handle: 'WhatsApp channel · Habib ur Rehman | Web Dev & Freelancing',
      rhythm: [['Monday', '9:00 PM', 'Tip + image'], ['Wednesday', '9:00 PM', 'Poll'], ['Saturday', '3:00 PM', 'Story or checklist'], ['Weekly', 'Status', 'Share link']],
      tip: 'English, 4–8 lines, one idea per update. Links work here. For carousel posts send only the first slide. One poll every week.',
      carousel: 'images',
    },
  },
  {
    key: 'pinterest',
    name: 'Pinterest',
    dir: path.join(ROOT, 'Social/Pinterest'),
    meta: {
      range: '29 Dec 2026 – 24 Jan 2027',
      handle: 'pinterest.com/hrrehmen',
      rhythm: [['Tuesday', '9:00 PM', 'Pin'], ['Friday', '9:00 PM', 'Pin'], ['Sunday', '9:00 PM', 'Pin'], ['Later', '2 per post', 'New blog posts']],
      tip: 'Pinterest is a search engine: put the words people search for in the title. Every pin needs its link and its board. No hashtags. Pinterest’s scheduler holds up to 10 pins at a time.',
      carousel: 'images',
    },
  },
]

const copy = (from, to) => {
  fs.mkdirSync(path.dirname(to), { recursive: true })
  if (!fs.existsSync(to) || fs.statSync(to).size !== fs.statSync(from).size)
    fs.copyFileSync(from, to)
}

function parse(platform) {
  const md = fs.readFileSync(path.join(platform.dir, 'PLAN.md'), 'utf8')
  const lines = md.split(/\r?\n/)
  const posts = []
  let week = ''
  let cur = null
  let inCode = false
  let code = []
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (l.startsWith('## 4.')) break
    const wk = l.match(/^### (WEEK \d+|LAUNCH)$/)
    if (wk) week = wk[1] === 'LAUNCH' ? 'Launch' : wk[1].replace('WEEK', 'Week')
    const h = l.startsWith('#### ') ? l.slice(5).split(' · ') : null
    if (h && /^\d+$/.test(h[0])) {
      const [n, dd, time, ...rest] = h
      const [day, ...date] = dd.split(' ')
      const format = rest.length > 1 ? rest[0] : rest[0].split(' (')[0]
      const title = rest.length > 1 ? rest.slice(1).join(' · ') : rest[0]
      cur = {
        n: +n,
        week,
        day,
        date: date.join(' '),
        time,
        format,
        title,
        caption: '',
        comment: '',
        notes: [],
        docTitle: '',
        poll: '',
        board: '',
        link: '',
        assets: {},
      }
      posts.push(cur)
      continue
    }
    if (!cur) continue
    if (l.startsWith('```')) {
      if (inCode) {
        if (!cur.caption) cur.caption = code.join('\n')
        inCode = false
        code = []
      } else inCode = true
      continue
    }
    if (inCode) {
      code.push(l)
      continue
    }
    const fc = l.match(/^\*\*First comment:\*\* `([^`]+)`/)
    if (fc) cur.comment = fc[1]
    const dt = l.match(/Document title: \*([^*]+)\*/)
    if (dt) cur.docTitle = dt[1]
    const asset = l.match(/`posts\/([^/`]+)\//)
    if (asset && !cur.assets.dir) cur.assets.dir = asset[1]
    const poll = l.match(/^\*\*Poll options:\*\* (.+)$/)
    if (poll) cur.poll = poll[1].replace(/`/g, '')
    const pin = l.match(/^\*\*(Board|Link):\*\* (.+)$/)
    if (pin) cur[pin[1].toLowerCase()] = pin[2]
    const note = l.match(/^\*\*(Note|After posting|Why):\*\* (.+)$/)
    if (note) cur.notes.push(note[2])
  }

  // assets → public/hub/<platform>/<dir>/
  for (const p of posts) {
    const dir = p.assets.dir
    if (!dir) continue
    // a post can reuse another platform's assets (e.g. Instagram reuses LinkedIn designs)
    let src = path.join(platform.dir, 'posts', dir)
    let key = platform.key
    for (const sh of platform.shared || []) {
      if (fs.existsSync(src)) break
      src = path.join(sh.dir, 'posts', dir)
      key = sh.key
    }
    if (!fs.existsSync(src)) continue
    const files = fs.readdirSync(src).sort()
    const url = (f) => `/hub/${key}/${dir}/${f}`
    for (const f of files) copy(path.join(src, f), path.join(PUBLIC, key, dir, f))
    const pngs = files.filter((f) => f.endsWith('.png'))
    p.assets = {
      dir,
      images: pngs.filter((f) => !f.includes('-cover')).map(url),
      cover: pngs.filter((f) => f.includes('-cover')).map(url)[0] || '',
      pdf:
        platform.meta.carousel === 'pdf'
          ? files.filter((f) => f.endsWith('.pdf')).map(url)[0] || ''
          : '',
      video: files.filter((f) => f.endsWith('.mp4')).map(url)[0] || '',
    }
  }

  // video scripts (section 4)
  const scripts = []
  const s4 = md.split('## 4. Video scripts')[1]?.split('\n## 5.')[0] || ''
  for (const block of s4.split('\n### ').slice(1)) {
    const [titleLine, ...rest] = block.split('\n')
    if (titleLine.startsWith('Ideas bank')) {
      scripts.push({
        title: titleLine.trim(),
        ideas: rest.filter((r) => /^\d+\./.test(r)).map((r) => r.replace(/^\d+\.\s*/, '')),
      })
      continue
    }
    const rows = rest
      .filter((r) => r.startsWith('|') && !/^\|\s*-/.test(r))
      .map((r) =>
        r
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim()),
      )
    const meta = rest.find((r) => r.startsWith('**Type:**')) || ''
    const tips = rest.find((r) => r.startsWith('**Tips:**')) || ''
    scripts.push({
      title: titleLine.trim(),
      meta: meta.replace(/\*\*/g, ''),
      head: rows[0] || [],
      rows: rows.slice(1),
      tips: tips.replace(/\*\*/g, ''),
    })
  }

  // banner + plan
  const banner = path.join(platform.dir, 'assets', `${platform.key}-banner.png`)
  if (fs.existsSync(banner))
    copy(banner, path.join(PUBLIC, platform.key, `${platform.key}-banner.png`))
  return {
    key: platform.key,
    name: platform.name,
    meta: platform.meta,
    banner: fs.existsSync(banner) ? `/hub/${platform.key}/${platform.key}-banner.png` : '',
    posts,
    scripts,
  }
}

const data = { updated: new Date().toISOString().slice(0, 10), platforms: PLATFORMS.map(parse) }
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true })
fs.writeFileSync(OUT_JSON, JSON.stringify(data, null, 2))
for (const p of data.platforms)
  console.log(p.name, p.posts.length, 'posts,', p.scripts.length, 'script blocks')
