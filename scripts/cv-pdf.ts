/**
 * Prints the /cv page to public/cv/Habib-ur-Rehman-CV.pdf (A4, 2 pages).
 * Start the dev server first (npm run dev), then: npx tsx scripts/cv-pdf.ts [baseUrl]
 */
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright-core'

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '')
const out = path.resolve('public/cv/Habib-ur-Rehman-CV.pdf')
const exe = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright/chromium-1248/chrome-win64/chrome.exe')

async function main() {
  const browser = await chromium.launch({ executablePath: exe })
  const page = await browser.newPage({ viewport: { width: 1200, height: 1600 } })
  await page.goto(`${base}/cv`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.emulateMedia({ media: 'print' })
  fs.mkdirSync(path.dirname(out), { recursive: true })
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } })
  await browser.close()
  console.log('Saved', out, `${Math.round(fs.statSync(out).size / 1024)} KB`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
