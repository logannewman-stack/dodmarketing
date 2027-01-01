#!/usr/bin/env node
/*
 * One real before photo and one real after photo in, finished ads out:
 *
 *   node marketing/ad-maker/make-ad.mjs before.jpg after.jpg out-folder [--hook "Same car. Same day."] [--city Scottsdale]
 *
 *   feed-4x5.png     1080 x 1350, for the Facebook and Instagram feed
 *   story-9x16.png   1080 x 1920, for Stories and Reels (words kept clear of where the app puts its own buttons)
 *   reel-9x16.mp4    8 seconds: the before, a wipe to the after, the end card. Silent: Logan's voice goes on top
 *   feed-4x5.mp4     the same for the feed
 *
 * Real photos only (CLAUDE.md): nothing here generates a picture. Use a job whose customer said yes to being in an ad,
 * and hide the plate and the house number first.
 *
 * Without photos (`--sample out-folder`) it draws grey boxes that say so, to show the layout.
 */
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

/*
 * What the ad page shows for a Full Detail with the $50 off, read from that page on 1 Jan 2027. An ad never says a
 * price the page does not: when the page's prices or the offer change, change these and make the ads again.
 */
const PRICES = [['Car', 199], ['SUV', 229], ['Truck', 239], ['3-row or van', 259]]

const args = process.argv.slice(2)
const opt = (name, otherwise) => { const i = args.indexOf(`--${name}`); return i < 0 ? otherwise : args.splice(i, 2)[1] }
const flag = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 && Boolean(args.splice(i, 1)) }
const sample = flag('sample')
const hook = opt('hook', 'Same car. Same day.')
const city = opt('city', 'Scottsdale')
const [before, after, out] = sample ? [null, null, args[0]] : args
if (!out || (!sample && !(existsSync(before) && existsSync(after)))) {
  console.error('Use: make-ad.mjs before.jpg after.jpg out-folder [--hook "..."] [--city ...]   (or --sample out-folder)')
  process.exit(1)
}

const MIME = { '.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png', '.webp': 'webp' }
const photo = (file) => {
  const type = MIME[extname(file).toLowerCase()]
  if (!type) throw new Error(`${file}: use a JPG, PNG or WebP (on an iPhone, share the photo as "Most Compatible").`)
  return `url(data:image/${type};base64,${readFileSync(file).toString('base64')})`
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const font = `data:font/woff2;base64,${readFileSync(join(HERE, 'oswald.woff2')).toString('base64')}`
const logo = `data:image/svg+xml;base64,${readFileSync(join(HERE, '../../assets/logo.svg')).toString('base64')}`

const css = `
@font-face{font-family:Oswald;src:url(${font}) format("woff2");font-weight:200 700}
*{box-sizing:border-box;margin:0}
body{width:1080px;color:#fff;font-family:Inter,system-ui,sans-serif;overflow:hidden}
.ad{position:relative;width:1080px;display:flex;flex-direction:column;background:radial-gradient(900px 700px at 85% 8%,#0b3a7a 0,transparent 70%),linear-gradient(165deg,#030b1c,#081d47)}
.o{font-family:Oswald;font-weight:700;text-transform:uppercase;letter-spacing:.01em;line-height:1.1}
.ph{position:relative;background-size:cover;background-position:center;overflow:hidden;flex:none}
.none{background:#3b4658;display:flex;align-items:center;justify-content:center;font-size:40px;line-height:1.3;font-weight:600;color:#c6d0e0;text-align:center}
.tag{position:absolute;left:32px;bottom:28px;padding:8px 26px 12px;border-radius:14px;font-size:46px;background:rgba(3,11,28,.86);color:#fff}
.tag.a{background:#0a84ff}
.brand{display:flex;align-items:center;gap:20px;font-family:Oswald;font-weight:600;letter-spacing:.2em;font-size:32px;text-transform:uppercase}
.brand img{height:58px}.brand i{font-style:normal;color:#62a5ff}
.off{color:#62a5ff}
.row{display:flex;justify-content:space-between}
.row b{display:block;font-family:Oswald;font-weight:700;font-size:58px;line-height:1.15}
.row span{font-size:28px;color:#d6e2f5;font-weight:500}
.with{font-size:28px;color:#9fc4ff;font-weight:600;margin-top:4px}
.say{font-size:36px;font-weight:600;line-height:1.25}`
const box = (file, label, cls, height) => `<div class="ph ${file ? '' : 'none'}" style="height:${height}px${file ? `;background-image:${photo(file)}` : ''}">${file ? '' : `Your real ${label.toLowerCase()} photo<br>goes here`}<span class="tag o ${cls}">${label}</span></div>`
const brand = `<div class="brand"><img src="${logo}" alt=""><span>Detail <i>on demand</i></span></div>`
const prices = `<div class="row">${PRICES.map(([name, price]) => `<div><b>$${price}</b><span>${esc(name)}</span></div>`).join('')}</div>`
const OFFER = '<span class="off">$50 off</span> your first detail'
const LINE = 'We come to you. Pay when it\'s done.'

// The still: both photos, the offer, the price of every size.
const still = (tall) => `<div class="ad" style="height:${tall ? 1920 : 1350}px;${tall ? 'padding-top:260px' : ''}">
  ${tall ? '' : `<div style="padding:26px 40px 20px">${brand}</div>`}
  ${box(before, 'Before', '', 440)}<div style="height:6px;background:#0a84ff"></div>${box(after, 'After', 'a', 440)}
  <div style="padding:22px 40px 0;display:flex;flex-direction:column;gap:8px">
    <div class="o" style="font-size:74px">${OFFER}</div><div class="say">${LINE}</div><div class="with">Full Detail, with the $50 already off:</div>${prices}</div></div>`
// A frame of the video: one photo, and the words over it. Both frames are laid out alike, so the wipe lines up.
const frame = (tall, file, label, cls, words, small) => `<div class="ad" style="height:${tall ? 1920 : 1350}px;padding-top:${tall ? 270 : 50}px">
  <div style="padding:0 40px 30px"><div class="o" style="font-size:84px">${words}</div><div class="say" style="margin-top:10px">${small}</div></div>
  ${box(file, label, cls, tall ? 860 : 1040)}</div>`

mkdirSync(out, { recursive: true })
const frames = mkdtempSync(join(tmpdir(), 'dod-ad-'))
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 })
  const shoot = async (html, height, file) => {
    await page.setViewportSize({ width: 1080, height })
    await page.setContent(`<style>${css}</style>${html}`)
    await page.evaluate(() => document.fonts.ready)
    const over = await page.evaluate(() => {
      const ad = document.querySelector('.ad').getBoundingClientRect()
      return [...document.querySelectorAll('.ad *')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > ad.right + 1 || r.bottom > ad.bottom + 1 }).map((e) => e.className || e.tagName)
    })
    if (over.length) throw new Error(`${file}: does not fit (${over.join(', ')}). Use shorter words.`)
    await page.screenshot({ path: file })
  }
  await shoot(still(false), 1350, join(out, 'feed-4x5.png'))
  await shoot(still(true), 1920, join(out, 'story-9x16.png'))
  for (const [name, tall, height, card] of [['reel-9x16', true, 1920, 'endcard-9x16.png'], ['feed-4x5', false, 1350, 'endcard-4x5.png']]) {
    const first = join(frames, `${name}-1.png`)
    const second = join(frames, `${name}-2.png`)
    await shoot(frame(tall, before, 'Before', '', esc(hook), `Mobile detailing in ${esc(city)}`), height, first)
    await shoot(frame(tall, after, 'After', 'a', OFFER, LINE), height, second)
    // 0 to 2 s the before, a 0.8 s wipe, the after to 5 s, a short fade, then the end card to 8 s.
    const inputs = [[first, '2.8'], [second, '3.4'], [join(HERE, '../ad-assets', card), '3.0']]
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs.flatMap(([file, secs]) => ['-loop', '1', '-framerate', '30', '-t', secs, '-i', file]),
      '-filter_complex', `[0]format=yuv420p,setsar=1[a];[1]format=yuv420p,setsar=1[b];[2]scale=1080:${height},format=yuv420p,setsar=1[c];[a][b]xfade=transition=wiperight:duration=0.8:offset=2[x];[x][c]xfade=transition=fade:duration=0.4:offset=5[v]`,
      '-map', '[v]', '-t', '8', '-r', '30', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(out, `${name}.mp4`)])
  }
  console.log(`Done: ${resolve(out)}`)
  if (!sample) console.log('Before it runs: the customer said yes to this, and no plate or house number shows.')
} finally {
  await browser.close()
}
