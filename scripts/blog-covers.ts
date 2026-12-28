/**
 * Renders branded 1600x900 blog covers into public/images/blog/ with headless Chromium.
 * Run: npx tsx scripts/blog-covers.ts [slug ...]   (no slug = all of them)
 */
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright-core'
import { BLOG_POSTS } from '../src/seed/blog'

const ICONS: Record<string, string> = {
  speed: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 17 4-6"/><path d="M4 17h2M18 17h2M12 9V7"/>',
  heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.4 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z"/>',
  cart: '<path d="M3 4h2.5l2.2 11h10.6L20.5 7H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  design: '<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L21 13l-8 8a2.8 2.8 0 0 1-4-4l8-8-1.5-1.5a4 4 0 0 1-5-5l2.5 2.5 2-.5.5-2-2.5-2.5"/>',
  check: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9.5h3M14 15.5h3"/>',
  app: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/><path d="M12.5 13h5M12.5 16.5h3"/>',
  tag: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2a2 2 0 0 1 1.4.6l6.8 6.8a2 2 0 0 1 0 2.8l-6.7 6.7a2 2 0 0 1-2.8 0l-6.8-6.8a2 2 0 0 1-.6-1.4Z"/><circle cx="8.5" cy="8.5" r="1.5"/>',
  magnet: '<path d="M5 4h4v8a3 3 0 0 0 6 0V4h4v8a7 7 0 0 1-14 0V4Z"/><path d="M5 8h4M15 8h4"/>',
  ai: '<path d="M12 3.5 13.8 8.2 18.5 10 13.8 11.8 12 16.5 10.2 11.8 5.5 10 10.2 8.2Z"/><path d="M18.5 15.5 19.4 17.6 21.5 18.5 19.4 19.4 18.5 21.5 17.6 19.4 15.5 18.5 17.6 17.6Z"/>',
}

const TONES = {
  forest: { bg: '#0f241a', fg: '#f2f0e9', accent: '#ee6018', sub: '#7fa98b', tile: '#1c4630', grid: 'rgba(242,240,233,.06)' },
  pine: { bg: '#1c4630', fg: '#f2f0e9', accent: '#ee6018', sub: '#d8cfa0', tile: '#0f241a', grid: 'rgba(242,240,233,.07)' },
  orange: { bg: '#ee6018', fg: '#ffffff', accent: '#0f241a', sub: '#ffe3d2', tile: '#0f241a', grid: 'rgba(255,255,255,.1)' },
  cream: { bg: '#f2f0e9', fg: '#0f241a', accent: '#ee6018', sub: '#4d5d53', tile: '#0f241a', grid: 'rgba(15,36,26,.06)' },
}

const font = (f: string) => `url(data:font/woff2;base64,${fs.readFileSync(path.resolve('public/fonts', f)).toString('base64')})`

const html = (p: (typeof BLOG_POSTS)[number]) => {
  const t = TONES[p.cover.tone]
  const title = p.cover.title.replace(/(\S+)\s*$/, '<em>$1</em>')
  return `<!doctype html><html><head><style>
@font-face{font-family:Chillax;src:${font('Chillax-Semibold.woff2')};font-weight:600}
@font-face{font-family:Chillax;src:${font('Chillax-Bold.woff2')};font-weight:700}
*{margin:0;box-sizing:border-box}
body{width:1600px;height:900px;overflow:hidden;background:${t.bg};color:${t.fg};font-family:Chillax,sans-serif;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(${t.grid} 1px,transparent 1px),linear-gradient(90deg,${t.grid} 1px,transparent 1px);background-size:80px 80px}
.glow{position:absolute;right:-220px;top:-220px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,${t.accent}33,transparent 65%)}
.logo{position:absolute;left:110px;top:90px;font-weight:700;font-size:56px;letter-spacing:-2px}
.logo b{color:${t.accent}}
.kicker{position:absolute;left:110px;top:250px;display:inline-block;padding:12px 26px;border-radius:999px;border:2px solid ${t.accent};color:${t.accent};font-weight:600;font-size:28px;letter-spacing:1px;text-transform:uppercase}
h1{position:absolute;left:110px;top:330px;width:900px;font-weight:700;font-size:92px;line-height:1.02;letter-spacing:-1.5px}
h1 em{font-style:normal;color:${t.accent}}
.url{position:absolute;left:110px;bottom:80px;font-weight:600;font-size:28px;color:${t.sub}}
.tile{position:absolute;right:130px;top:50%;width:380px;height:380px;margin-top:-190px;border-radius:90px;background:${t.tile};display:grid;place-items:center;transform:rotate(-6deg);box-shadow:0 40px 80px rgba(0,0,0,.25)}
.tile svg{width:210px;height:210px}
.dot{position:absolute;right:150px;top:150px;width:46px;height:46px;border-radius:50%;background:${t.accent}}
.ring{position:absolute;right:430px;bottom:110px;width:120px;height:120px;border-radius:50%;border:16px solid ${t.accent};opacity:.9}
</style></head><body>
<div class="grid"></div><div class="glow"></div>
<div class="logo">hur<b>.</b></div>
<div class="kicker">${p.cover.kicker}</div>
<h1>${title}</h1>
<div class="url">habiburrehman.tech/blog</div>
<div class="ring"></div>
<div class="tile"><svg viewBox="0 0 24 24" fill="none" stroke="${p.cover.tone === 'orange' ? '#ee6018' : '#f2f0e9'}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[p.cover.icon]}</svg></div>
<div class="dot"></div>
</body></html>`
}

const exe = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe')
const browser = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {})
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
const only = process.argv.slice(2)
for (const p of BLOG_POSTS.filter((x) => !only.length || only.includes(x.slug))) {
  await page.setContent(html(p), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.resolve('public/images/blog', p.cover.file) })
  console.log('✓', p.cover.file)
}
await browser.close()
