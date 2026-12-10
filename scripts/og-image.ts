/** Renders the default social share image to public/og.png (1200x630). Run: npx tsx scripts/og-image.ts */
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright-core'

const font = (f: string) => `url(data:font/woff2;base64,${fs.readFileSync(path.resolve('public/fonts', f)).toString('base64')})`
const photo = `data:image/webp;base64,${fs.readFileSync(path.resolve('public/images/portrait-green.webp')).toString('base64')}`
const html = `<!doctype html><html><head><style>
@font-face{font-family:Chillax;src:${font('Chillax-Semibold.woff2')};font-weight:600}
@font-face{font-family:Chillax;src:${font('Chillax-Bold.woff2')};font-weight:700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#0f241a;color:#f2f0e9;font-family:Chillax,sans-serif;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(242,240,233,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(242,240,233,.05) 1px,transparent 1px);background-size:60px 60px}
.logo{position:absolute;left:80px;top:70px;font-weight:700;font-size:48px;letter-spacing:-2px}.logo b{color:#ee6018}
h1{position:absolute;left:80px;top:175px;width:640px;font-weight:700;font-size:72px;line-height:1.02}
h1 em{font-style:normal;color:#ee6018}
.tags{position:absolute;left:80px;top:440px;display:flex;gap:12px}
.tags span{padding:10px 20px;border-radius:999px;border:2px solid rgba(242,240,233,.25);font-weight:600;font-size:22px;color:#d8cfa0}
.url{position:absolute;left:80px;bottom:60px;font-weight:600;font-size:26px;color:#7fa98b}
.photo{position:absolute;right:70px;top:70px;width:360px;height:490px;border-radius:44px;overflow:hidden;background:#1c4630}
.photo img{width:100%;height:100%;object-fit:cover}
.dot{position:absolute;right:50px;top:50px;width:44px;height:44px;border-radius:50%;background:#ee6018}
</style></head><body><div class="grid"></div>
<div class="logo">hur<b>.</b></div>
<h1>Habib ur Rehman<br><em>Full-Stack</em> Web Developer</h1>
<div class="tags"><span>WordPress</span><span>Web Apps</span><span>AI Automation</span></div>
<div class="url">habiburrehman.tech</div>
<div class="photo"><img src="${photo}"></div><div class="dot"></div></body></html>`

const exe = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe')
const browser = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: path.resolve('public/og.png') })
await browser.close()
console.log('✓ public/og.png')
