import fs from 'node:fs';
import { chromium } from 'playwright-core';

const root = process.cwd();
const cssFile = fs.readdirSync(`${root}/dist/assets`).find((f) => f.startsWith('index-') && f.endsWith('.css'));
const css = fs.readFileSync(`${root}/dist/assets/${cssFile}`, 'utf8');
const faces = [...css.matchAll(/@font-face\{[^}]+\}/g)]
  .map((m) => m[0])
  .filter((f) => /space-grotesk-latin-wght-normal|alexandria-arabic-wght-normal/.test(f));
const logo = fs.readFileSync(`${root}/brand/logo-mark.svg`, 'utf8');

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
${faces.join('\n')}
*{box-sizing:border-box}html,body{margin:0;padding:0;width:1200px;height:630px;overflow:hidden;background:#04070f;color:#f3f6ff;font-family:'Space Grotesk Variable',sans-serif}
.stage{position:relative;width:1200px;height:630px;padding:52px 64px;overflow:hidden;background:radial-gradient(58% 75% at 84% 18%,rgba(43,103,255,.62),transparent 66%),radial-gradient(48% 60% at 14% 100%,rgba(18,184,242,.28),transparent 66%),linear-gradient(135deg,#060c1b 0%,#04070f 55%,#050913 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(132,168,255,.075) 1px,transparent 1px),linear-gradient(90deg,rgba(132,168,255,.075) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse 82% 82% at 50% 42%,#000,transparent 78%);mask-image:radial-gradient(ellipse 82% 82% at 50% 42%,#000,transparent 78%)}
.brand{position:relative;display:flex;align-items:center;gap:14px;z-index:3}
.brand svg{width:70px;height:56px;filter:drop-shadow(0 6px 18px rgba(47,109,255,.5))}
.brand .en{font-size:31px;font-weight:700;letter-spacing:-.045em;line-height:1}
.brand .div{width:1px;height:24px;background:rgba(148,178,255,.35);margin-inline:4px}
.brand .ar{font-family:'Alexandria Variable',sans-serif;font-size:24px;font-weight:600;color:#b4c0dc;line-height:1.4}
.tag{position:absolute;top:58px;right:64px;display:inline-flex;align-items:center;gap:10px;padding:9px 16px;border:1px solid rgba(148,178,255,.2);border-radius:99px;background:rgba(11,19,38,.65);font-size:12px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#b4c0dc;z-index:3}
.tag i{width:8px;height:8px;border-radius:50%;background:#5ee7ff;box-shadow:0 0 14px #5ee7ff}
.headline{position:relative;z-index:3;margin-top:42px;font-size:86px;font-weight:600;line-height:.97;letter-spacing:-.055em;color:#f3f6ff}
.headline .grad{background:linear-gradient(105deg,#94c5ff 0%,#62e9ff 48%,#b3bcff 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.arabic{position:relative;z-index:3;margin-top:24px;font-family:'Alexandria Variable',sans-serif;font-size:28px;font-weight:500;color:#b4c0dc;direction:rtl;line-height:1.7;width:fit-content}
.bottom{position:absolute;left:64px;bottom:50px;z-index:3;display:flex;align-items:center;gap:18px}
.url{display:inline-flex;align-items:center;gap:10px;padding:12px 22px;border-radius:99px;background:linear-gradient(135deg,#3ec9ff,#5fe7ff 55%,#8db7ff);color:#031021;font-weight:700;font-size:20px;letter-spacing:-.02em;box-shadow:0 14px 34px -12px rgba(46,196,255,.65)}
.email{font-size:17px;font-weight:600;color:#b4c0dc;letter-spacing:-.01em}
.visual{position:absolute;right:30px;top:86px;width:440px;height:470px;z-index:2}
.halo{position:absolute;left:32px;top:26px;width:390px;height:390px;border-radius:50%;background:conic-gradient(from 130deg,rgba(47,109,255,.9),rgba(25,199,242,.55),rgba(124,92,255,.75),rgba(47,109,255,.9));filter:blur(55px);opacity:.62}
.ring{position:absolute;border-radius:50%;border:1px solid rgba(148,178,255,.24)}
.r1{left:0;top:0;width:436px;height:360px;transform:rotate(-22deg);border-style:dashed;border-color:rgba(148,178,255,.3)}
.r2{left:28px;top:24px;width:380px;height:300px;transform:rotate(18deg);border-color:rgba(94,231,255,.22)}
.orb{position:absolute;left:104px;top:86px;width:226px;height:226px;border-radius:50%;background:radial-gradient(circle at 32% 27%,#d8f7ff 0%,#64cbff 16%,#377dff 44%,#2f3bd6 68%,#121445 100%);box-shadow:inset -28px -32px 56px rgba(3,7,26,.65),0 0 90px rgba(56,138,255,.65),0 0 24px rgba(94,231,255,.45)}
.orb:after{content:'';position:absolute;left:20%;top:16%;width:26%;height:20%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.75),transparent 70%);filter:blur(4px)}
.small-orb{position:absolute;right:60px;top:250px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#d9f8ff,#51dcff 35%,#3c7bff 75%);box-shadow:0 0 28px rgba(94,231,255,.65)}
.chip{position:absolute;display:flex;align-items:center;gap:10px;padding:11px 16px 11px 11px;border:1px solid rgba(160,194,255,.22);border-radius:16px;background:rgba(8,16,35,.86);box-shadow:0 18px 40px -16px rgba(0,0,0,.8);font-size:17px;font-weight:600;color:#f2f6ff;white-space:nowrap}
.chip small{font-family:'Alexandria Variable',sans-serif;font-size:16px;font-weight:600;line-height:1.6}
.chip .dot{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;font-family:'Alexandria Variable',sans-serif;font-size:14px;font-weight:700}
.chip.one{left:-8px;top:54px;border-color:rgba(42,199,177,.42)}
.chip .play{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#3ec9ff,#8db7ff);color:#031021;box-shadow:0 6px 18px -6px rgba(46,196,255,.7)}
.chip.two{right:-8px;bottom:14px;border-color:rgba(155,133,255,.45)}
.chip.two .dot{background:rgba(124,92,255,.24);color:#c9bbff}
.film-mark{position:absolute;right:36px;top:10px;display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(185,213,255,.62)}
.film-mark i{width:6px;height:6px;border-radius:50%;background:#ff5d73;box-shadow:0 0 9px rgba(255,93,115,.8)}
</style></head><body><div class="stage">
<div class="grid"></div>
<div class="brand">${logo}<span class="en">Ghawadi</span><span class="div"></span><span class="ar" lang="ar">غوادي</span></div>
<div class="tag"><i></i>Software · Apps · Experience</div>
<div class="headline">We build<br/>software that<br/><span class="grad">feels alive.</span></div>
<div class="arabic" lang="ar">نصنع برمجياتٍ تنبض بالحياة.</div>
<div class="bottom"><span class="url">ghawadi.com <span style="font-size:22px">↗</span></span><span class="email">contact@ghawadi.com</span></div>
<div class="visual">
  <div class="halo"></div><div class="ring r1"></div><div class="ring r2"></div>
  <div class="film-mark"><i></i>The Ghawadi Film · 00:23</div>
  <div class="orb"></div><div class="small-orb"></div>
  <div class="chip one"><span class="play">▶</span><span>Watch the film</span></div>
  <div class="chip two"><span class="dot">✦</span><span>Lights. Camera. Code.</span></div>
</div>
</div></body></html>`;

const browserCandidates = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const executablePath = browserCandidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) {
  throw new Error('No Chromium browser found. Set BROWSER_PATH to Chrome or Edge and retry.');
}

fs.writeFileSync(`${root}/dist/_og.html`, html);
const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4173/_og.html', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(700);
await page.screenshot({ path: `${root}/public/og-image.png` });
await browser.close();
fs.unlinkSync(`${root}/dist/_og.html`);
console.log('og written', fs.statSync(`${root}/public/og-image.png`).size);
