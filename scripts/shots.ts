/// <reference types="node" />
/**
 * Screenshots from the web build at 390×844 (and the landing at 1440), phone-framed
 * composites, covers and the walkthrough video.
 *   BASE_URL=https://tradewren-home-services-app.vercel.app npm run shots
 */
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test'
import { mkdir, readdir, rename, rm, copyFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'

const BASE = process.env.BASE_URL ?? 'http://localhost:3700'
const ROOT = process.cwd()
const OUT = path.join(ROOT, 'screenshots')
const UPWORK = path.join(ROOT, 'upwork')

const phoneCtx = (b: Browser, video?: string): Promise<BrowserContext> =>
  b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: video ? 2 : 3, isMobile: true, hasTouch: true, reducedMotion: 'reduce', ...(video ? { recordVideo: { dir: video, size: { width: 780, height: 1688 } } } : {}) })

async function go(page: Page, url: string) {
  for (let i = 1; ; i++) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 })
      return
    } catch (e) {
      if (i >= 3) throw e
      await page.waitForTimeout(2000)
    }
  }
}

async function settle(page: Page, ms = 700) {
  await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {})
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(ms)
}
const shot = async (page: Page, name: string) => {
  await page.screenshot({ path: path.join(OUT, `${name}.png`) })
  console.log('  ✓', name)
}

async function screens(browser: Browser) {
  console.log('screens')
  const ctx = await phoneCtx(browser)
  const page = await ctx.newPage()
  await go(page, BASE + '/onboarding'); await settle(page); await shot(page, 'mobile-onboarding')
  await go(page, BASE + '/home'); await settle(page); await shot(page, 'mobile-home')
  await go(page, BASE + '/category/plumbing'); await settle(page); await shot(page, 'mobile-providers')
  await go(page, BASE + '/provider/eastside-plumbing'); await settle(page)
  await page.getByTestId('service-drain').tap(); await page.waitForTimeout(300)
  await shot(page, 'mobile-provider')
  await page.getByTestId('choose-time').tap()
  await page.getByTestId('time-sheet').waitFor(); await page.waitForTimeout(900)
  await page.getByTestId('day-1').tap(); await page.getByTestId('window-2').tap(); await page.waitForTimeout(500)
  await shot(page, 'mobile-booking')
  await page.getByTestId('continue-checkout').tap()
  await page.waitForURL(/checkout/); await settle(page); await shot(page, 'mobile-checkout')
  await page.getByTestId('pay').tap()
  await page.waitForURL(/tracking/)
  await page.getByTestId('tracking-headline').filter({ hasText: 'Arriving in' }).waitFor({ timeout: 15_000 })
  await page.waitForTimeout(9000) // pin part-way along the route, map tiles loaded
  await shot(page, 'mobile-tracking')
  await page.getByTestId('tracking-headline').filter({ hasText: 'arrived' }).waitFor({ timeout: 40_000 })
  await page.getByTestId('sim-start').tap(); await page.getByTestId('sim-finish').tap(); await page.getByTestId('rate-job').tap()
  await page.waitForURL(/complete/); await settle(page)
  await page.getByTestId('star-5').tap(); await page.waitForTimeout(300)
  await shot(page, 'mobile-complete')
  await go(page, BASE + '/staff'); await settle(page); await shot(page, 'mobile-staff')
  await page.getByTestId('job-job-1043').tap(); await page.waitForURL(/staff-job/); await settle(page); await shot(page, 'mobile-staff-job')
  await go(page, BASE + '/'); await settle(page); await shot(page, 'mobile-landing')
  await ctx.close()

  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  const d = await desk.newPage()
  await go(d, BASE + '/'); await settle(d); await shot(d, 'desktop-landing')
  await d.screenshot({ path: path.join(OUT, 'desktop-landing-full.png'), fullPage: true }); console.log('  ✓ desktop-landing-full')
  await go(d, BASE + '/home'); await settle(d); await shot(d, 'desktop-home')
  await desk.close()
}

async function video(browser: Browser) {
  console.log('video')
  for (const u of ['/onboarding', '/home', '/category/plumbing', '/provider/eastside-plumbing', '/checkout', '/tracking', '/staff']) await fetch(BASE + u).catch(() => {})
  const dir = path.join(OUT, '_video')
  await rm(dir, { recursive: true, force: true })
  const ctx = await phoneCtx(browser, dir)
  const page = await ctx.newPage()
  const pause = (ms: number) => page.waitForTimeout(ms)
  await go(page, BASE + '/onboarding')
  await pause(1400)
  await page.getByTestId('onboarding-next').tap(); await pause(900)
  await page.getByTestId('onboarding-next').tap(); await pause(900)
  await page.getByTestId('onboarding-next').tap()
  await page.waitForURL(/home/); await pause(1300)
  await page.getByTestId('cat-plumbing').tap(); await page.waitForURL(/category/); await pause(1300)
  await page.getByTestId('provider-eastside-plumbing').tap(); await page.waitForURL(/provider/); await pause(1100)
  await page.getByTestId('service-drain').tap(); await pause(600)
  await page.getByTestId('choose-time').tap(); await page.getByTestId('time-sheet').waitFor(); await pause(900)
  await page.getByTestId('day-1').tap(); await pause(400)
  await page.getByTestId('window-2').tap(); await pause(700)
  await page.getByTestId('continue-checkout').tap(); await page.waitForURL(/checkout/); await pause(1300)
  await page.getByTestId('pay').tap(); await page.waitForURL(/tracking/)
  await page.getByTestId('tracking-headline').filter({ hasText: 'Arriving in' }).waitFor({ timeout: 15_000 })
  await pause(6500)
  await go(page, BASE + '/staff'); await pause(1800)
  await ctx.close()
  const file = (await readdir(dir)).find((f) => f.endsWith('.webm'))
  if (file) await rename(path.join(dir, file), path.join(OUT, 'walkthrough.webm'))
  await rm(dir, { recursive: true, force: true })
  console.log('  ✓ walkthrough.webm')
  fitVideo(path.join(OUT, 'walkthrough.webm'), 28)
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(OUT, 'walkthrough.webm'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', path.join(OUT, 'walkthrough.mp4')])
    console.log('  ✓ walkthrough.mp4')
  } catch {
    console.log('  - ffmpeg not found, skipped mp4')
  }
}

function fitVideo(file: string, maxSeconds: number) {
  try {
    const d = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim())
    if (!(d > maxSeconds)) return
    const tmp = file.replace(/\.webm$/, '.fit.webm')
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', file, '-filter:v', `setpts=PTS*${(maxSeconds / d).toFixed(4)}`, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-row-mt', '1', tmp])
    execFileSync('mv', [tmp, file])
    console.log(`  ✓ walkthrough sped up ${d.toFixed(1)}s → ${maxSeconds}s`)
  } catch {
    console.log('  - ffmpeg/ffprobe not found, video length not adjusted')
  }
}

async function compose(browser: Browser) {
  console.log('compose')
  const html = pathToFileURL(path.join(ROOT, 'scripts', 'cover.html')).href
  const jobs: { mode: string; out: string; w: number; h: number; q?: Record<string, string> }[] = [
    { mode: 'cover', out: path.join(OUT, 'cover.png'), w: 1600, h: 1200 },
    { mode: 'fiverr', out: path.join(OUT, 'fiverr.png'), w: 1280, h: 769 },
    { mode: 'og', out: path.join(ROOT, 'public', 'og.png'), w: 1200, h: 630 },
    { mode: 'dribbble', out: path.join(OUT, 'dribbble.png'), w: 1600, h: 1200 },
    { mode: 'trio', out: path.join(UPWORK, '02-browse.png'), w: 1600, h: 1200, q: { shots: 'mobile-onboarding,mobile-home,mobile-providers', title: 'Upfront prices, verified pros', sub: 'Onboarding, eight trades and provider lists with fixed prices, next availability and Verified / Insured badges.' } },
    { mode: 'trio', out: path.join(UPWORK, '03-booking.png'), w: 1600, h: 1200, q: { shots: 'mobile-provider,mobile-booking,mobile-checkout', title: 'Book in three taps', sub: 'Pick a service, choose a two-hour window in a bottom sheet, pay through Stripe.' } },
    { mode: 'trio', out: path.join(UPWORK, '04-tracking.png'), w: 1600, h: 1200, q: { shots: 'mobile-checkout,mobile-tracking,mobile-complete', title: 'Track the van, rate the job', sub: 'A live map with an ETA and status steps, then a receipt and a private rating.' } },
    { mode: 'trio', out: path.join(UPWORK, '05-staff-mode.png'), w: 1600, h: 1200, q: { shots: 'mobile-staff,mobile-staff-job,mobile-tracking', title: 'Staff mode for the crew', sub: 'Today’s jobs, customer notes and one-tap status updates that the customer sees live.' } },
    { mode: 'web', out: path.join(UPWORK, '06-landing.png'), w: 1600, h: 1200, q: { shot: 'desktop-landing', title: 'And a landing page that loads instantly', sub: 'Static HTML with no app JavaScript: Lighthouse 100 on mobile.' } },
  ]
  for (const [name] of [['home'], ['providers'], ['booking'], ['tracking'], ['staff']]) {
    jobs.push({ mode: 'single', out: path.join(OUT, `framed-${name}.png`), w: 520, h: 1000, q: { shot: `mobile-${name}` } })
  }
  for (const j of jobs) {
    const ctx = await browser.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 })
    const page = await ctx.newPage()
    await page.goto(`${html}?${new URLSearchParams({ mode: j.mode, ...(j.q ?? {}) })}`)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForFunction(() => [...document.images].every((i) => i.complete))
    await page.waitForTimeout(400)
    await page.screenshot({ path: j.out })
    await ctx.close()
    console.log('  ✓', path.relative(ROOT, j.out))
  }
  await copyFile(path.join(OUT, 'cover.png'), path.join(UPWORK, '01-cover.png'))
}

async function main() {
  const only = process.argv[2]
  const browser = await chromium.launch()
  await mkdir(OUT, { recursive: true })
  await mkdir(UPWORK, { recursive: true })
  if (!only || only === 'screens') await screens(browser)
  if (!only || only === 'video') await video(browser)
  if (!only || only === 'compose') await compose(browser)
  await browser.close()
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
