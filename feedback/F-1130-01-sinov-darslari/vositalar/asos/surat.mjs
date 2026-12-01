// SinovAsos suratlari: 1280×800 va 390×844 (DE-227.6 — ko'z bilan ko'rik). Har holat: surat/<nom>-d.png (kompyuter), -m.png (telefon).
//   flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 node surat.mjs [nom-bo'lagi…] [toliq]
// «toliq» — ko'rinadigan ekran emas, butun mazmun (sahna mazmunga cho'ziladi): surat/toliq/.
import { createRequire } from 'node:module';
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const BU = dirname(fileURLToPath(import.meta.url));
const URL0 = 'file://' + join(BU, 'demo.html');
let filtr = process.argv.slice(2);
const toliq = filtr.includes('toliq');
filtr = filtr.filter((f) => f !== 'toliq');
const OUT = join(BU, 'surat', toliq ? 'toliq' : '');
mkdirSync(OUT, { recursive: true });

// Google Fonts — disk keshi orqali (dars.mjs dagi shriftKesh nusxasi: o'sha fayl import qilinsa CLI ishga tushadi)
const KESH = join(BU, '..', '.shrift-kesh');
async function shriftKesh(ctx) {
  mkdirSync(KESH, { recursive: true });
  await ctx.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, async (route) => {
    const url = route.request().url();
    const f = KESH + '/' + createHash('sha1').update(url).digest('hex');
    try {
      if (existsSync(f)) { const m = JSON.parse(readFileSync(f + '.json', 'utf8')); return route.fulfill({ status: 200, headers: { 'content-type': m.ct, 'access-control-allow-origin': '*' }, body: readFileSync(f) }); }
      const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 8000);
      const r = await fetch(url, { signal: ac.signal, headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' } }); clearTimeout(t);
      const buf = Buffer.from(await r.arrayBuffer()); const ct = r.headers.get('content-type') || 'application/octet-stream';
      if (r.ok) { writeFileSync(f, buf); writeFileSync(f + '.json', JSON.stringify({ url, ct })); }
      return route.fulfill({ status: r.status, headers: { 'content-type': ct, 'access-control-allow-origin': '*' }, body: buf });
    } catch (e) { return route.fulfill({ status: 200, headers: { 'content-type': url.includes('googleapis') ? 'text/css' : 'font/woff2' }, body: '' }); }
  });
}

const kut = (p, ms) => p.waitForTimeout(ms);
const korinadi = (p, sel) => p.locator(sel).filter({ visible: true });
const slayder = async (p, v) => {
  await p.evaluate((v) => {
    const el = document.querySelector('.sa-slider input');
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    set.call(el, String(v));
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, v);
};
const yolBekat = async (p, i) => { const a = korinadi(p, '.sa-bekat'); if (await a.count()) await a.nth(i).click(); else await korinadi(p, '.sa-yb').nth(i).click(); };
// Har holat: [nom, so'rov, harakat(p)]
const HOLAT = [
  ['hamyon', 'k=hamyon', async (p) => { await p.locator('#vaz-s2-saralash').click(); await kut(p, 700); await p.locator('#vaz-s2-saralash').click(); await p.locator('#vaz-s4-ishora').click(); await kut(p, 300); }],
  ['blok0-bosh', 'k=blok&b=0', async () => {}],
  ['blok0-savol', 'k=blok&b=0', async (p) => { await p.locator('.sa-ustoz-btn').nth(0).click(); await kut(p, 200); await p.locator('.sa-ustoz-btn').nth(1).click(); await kut(p, 500); }],
  ['blok1-dars', 'k=blok&b=1', async (p) => { await kut(p, 500); }],
  ['blok2-dokon', 'k=blok&b=2', async () => {}],
  ['blok2-tanlandi', 'k=blok&b=2', async (p) => { await p.locator('.sa-sovga').nth(2).click(); await kut(p, 500); }],
  ['blok3-hakaton', 'k=blok&b=3&toplam=hakaton', async (p) => { await kut(p, 400); }],
  ['blok3-tadbir', 'k=blok&b=3&toplam=tadbir', async (p) => { await kut(p, 400); }],
  ['blok3-bitiruv', 'k=blok&b=3&toplam=bitiruv', async (p) => { await kut(p, 400); }],
  ['blok-ru', 'k=blok&b=2&til=ru', async (p) => { await p.locator('.sa-sovga').nth(3).click(); await kut(p, 500); }],
  ['tadbir-hammasi', 'k=tadbir&hammasi=1&toplam=tadbir', async (p) => { await kut(p, 400); }],
  ['tadbir-oyna', 'k=tadbir&hammasi=1&toplam=hakaton', async (p) => { await korinadi(p, '.sa-foto').nth(1).click(); await kut(p, 600); }],
  ['tadbir-oyna-keng', 'k=tadbir&toplam=bitiruv', async (p) => { await korinadi(p, '.sa-foto').nth(0).click(); await kut(p, 600); }],
  ['yol-bosh', 'k=yol', async (p) => { await kut(p, 300); }],
  ['yol-bekat', 'k=yol', async (p) => { await yolBekat(p, 3); await kut(p, 500); }],
  ['yol-faol5-ru', 'k=yol&faol=bitiruv&til=ru', async (p) => { await kut(p, 400); }],
  ['maosh-bosh', 'k=maosh', async () => {}],
  ['maosh-javob', 'k=maosh', async (p) => { await slayder(p, 1500); await kut(p, 100); await p.locator('.sa-maosh-btn').click(); await kut(p, 900); }],
  ['maosh-topdi', 'k=maosh', async (p) => { await slayder(p, 550); await kut(p, 100); await p.locator('.sa-maosh-btn').click(); await kut(p, 900); }],
  ['maosh-ru', 'k=maosh&til=ru&taxmin=2400', async (p) => { await kut(p, 700); }],
  ['doska-bosh', 'k=doska&lid=sinov-surat-bosh', async () => {}],
  ['doska-tahrir', 'k=doska&lid=sinov-surat-tahrir', async (p) => { await p.locator('.sa-doska-yoz').click(); await p.locator('.sa-pod-inp').nth(0).fill('Jasur'); await p.locator('.sa-pod-inp').nth(1).fill('12/12'); await kut(p, 300); }],
  ['doska-toldi', 'k=doska&lid=sinov-surat-toldi&toldir=1', async (p) => { await kut(p, 400); }],
  ['qr-qisqa', 'k=qr&uzun=qisqa', async () => {}],
  ['qr-orta', 'k=qr&uzun=orta', async () => {}],
  ['qr-uzun', 'k=qr&uzun=uzun', async () => {}],
  ['qr-juda', 'k=qr&uzun=juda', async () => {}],
  ['qr-sigmaydi', 'k=qr&uzun=sigmaydi', async () => {}],
  ['qr-ru', 'k=qr&uzun=qisqa&til=ru', async () => {}],
  ['yakun', 'k=yakun&lid=sinov-02-oyin-v1&v=9', async (p) => { await kut(p, 800); }],
  ['yakun-ru', 'k=yakun&lid=sinov-01-ai-v1&v=4&til=ru', async (p) => { await kut(p, 800); }],
];
const tanlangan = HOLAT.filter(([nom]) => !filtr.length || filtr.some((f) => nom.includes(f)));
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const xatolar = [];
const olchov = [];
for (const [W, H, m] of [[1280, 800, 'd'], [390, 844, 'm']]) {
  for (const [nom, q, harakat] of tanlangan) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: m === 'm' ? 2 : 1, hasTouch: m === 'm', isMobile: m === 'm' });
    await shriftKesh(ctx);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => xatolar.push(`${nom}-${m}: ${e.message}`));
    p.on('console', (c) => { if (c.type() === 'error' || c.type() === 'warning') xatolar.push(`${nom}-${m}: console.${c.type()} ${c.text().slice(0, 160)}`); });
    await p.goto(URL0 + '?' + q, { waitUntil: 'domcontentloaded' });
    await p.evaluate(() => document.fonts.ready);
    await kut(p, 700);
    try { await harakat(p); } catch (e) { xatolar.push(`${nom}-${m}: harakat ${String(e.message).slice(0, 200)}`); }
    await kut(p, 400);
    const o = await p.evaluate(() => {
      const sc = document.querySelector('.stage-content');
      const tana = document.querySelector('.sa-blok, .sa-tadbir, .sa-yol, .sa-maosh, .sa-doska, .sa-qrk, .sa-yakun');
      // gorizontal toshish: element o'z ota-qutisidan o'ngga chiqsa (devor, karta, matn)
      const chiq = [];
      if (tana) for (const el of tana.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.width && r.right > window.innerWidth + 1) chiq.push((el.className && el.className.baseVal == null ? el.className : el.tagName) + ' ' + Math.round(r.right)); }
      return { eni: document.documentElement.scrollWidth, ortiqcha: sc ? sc.scrollHeight - sc.clientHeight : 0, tana: tana ? Math.round(tana.getBoundingClientRect().height) : 0, chiq: chiq.slice(0, 4) };
    });
    olchov.push(`${(nom + '-' + m).padEnd(24)} eni ${o.eni}  tana ${String(o.tana).padStart(4)} px  aylanish ${o.ortiqcha > 0 ? '+' + o.ortiqcha + ' px' : "yo'q"}${o.chiq.length ? '  CHIQDI: ' + o.chiq.join(' | ') : ''}`);
    if (toliq) {
      const kerak = await p.evaluate(() => { const sc = document.querySelector('.stage-content'); return sc ? sc.scrollHeight - sc.clientHeight : 0; });
      if (kerak > 0) { await p.setViewportSize({ width: W, height: H + kerak + 4 }); await kut(p, 300); }
    }
    await p.screenshot({ path: join(OUT, `${nom}-${m}.png`), timeout: 60000 });
    await ctx.close();
  }
}
await b.close();
console.log(olchov.join('\n'));
console.log(xatolar.length ? 'XATOLAR:\n' + xatolar.join('\n') : "sahifa xatosi yo'q");
