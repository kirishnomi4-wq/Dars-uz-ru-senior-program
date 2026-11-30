// RU qoldiq inventari (F-1127-30, M24-8): har darsni ?lang=ru bilan HAR ekran, HAR qadam bo'yicha yuradi,
// DOM'dagi BARCHA matn tugunlari (SVG ham, yopiq/aylanuvchi panel ham) + title/placeholder/aria-label/alt + ovoz matnlari
// yig'iladi. Aniqlash keyin (tahlil.py) — bu skript faqat yig'adi.
// node dev/ru-qoldiq-yig.mjs <dars> <chiqish.json>   [LANGX=uz — o'zbekcha oldin/keyin solishtiruvi uchun]
import { chromium } from '/home/kali/Desktop/internetLesson/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const dars = process.argv[2];
const outFile = process.argv[3];
const BASE = process.env.BASE || 'http://localhost:5333'; // muzlatilgan nusxa tavsiya: vite build + preview (HMR yurishni uzadi)
const lang = process.env.LANGX || 'ru';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
page.on('pageerror', (e) => errs.push(String(e)));
const tc = async (h) => { try { await h.click({ timeout: 2000 }); return true; } catch (e) { return false; } };
const COLLECT = () => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: (n) => { const p = n.parentElement; if (!p) return 2; const tg = p.tagName; if (tg === 'STYLE' || tg === 'SCRIPT' || tg === 'NOSCRIPT') return 2; return n.nodeValue.trim() ? 1 : 2; } });
  let n; while ((n = w.nextNode())) {
    // satr konteksti: eng yaqin blok elementining matni (kod satri, gap) — tugun bo'laklari birlashadi
    let b = n.parentElement; while (b && b !== document.body && getComputedStyle(b).display === 'inline') b = b.parentElement;
    const txt = (b && b.textContent || n.nodeValue).replace(/\s+/g, ' ').trim();
    out.push(txt.length > 400 ? n.nodeValue.replace(/\s+/g, ' ').trim() : txt);
  }
  for (const el of document.querySelectorAll('[title],[placeholder],[aria-label],[alt]')) for (const a of ['title', 'placeholder', 'aria-label', 'alt']) { const v = el.getAttribute(a); if (v && v.trim()) out.push('@' + a + ': ' + v.trim()); }
  return out;
};
const res = { dars, lang, screens: {}, tts: [], errs: [] };
await page.goto(`${BASE}/mentor-kurs.html?dars=${dars}&lang=${lang}`, { waitUntil: 'load' });
await page.waitForSelector('.mk-cover', { timeout: 30000 });
await page.waitForTimeout(400);
res.screens.cover = [...new Set(await page.evaluate(COLLECT))];
// ekranlar soni
await page.goto(`${BASE}/mentor-kurs.html?dars=${dars}&s=0&lang=${lang}`, { waitUntil: 'load' });
await page.waitForSelector('.mk-stage', { timeout: 30000 });
const total = await page.evaluate(() => { const c = document.querySelector('.mk-count'); return c ? Number(c.textContent.split('/')[1]) : 0; });
res.total = total;
for (let i = 0; i < total; i++) {
  await page.goto(`${BASE}/mentor-kurs.html?dars=${dars}&s=${i}&lang=${lang}`, { waitUntil: 'load' });
  await page.waitForSelector('.mk-stage', { timeout: 30000 });
  await page.waitForTimeout(300);
  const mute = await page.$('.mk-audio button'); if (mute) await tc(mute);
  const texts = new Set();
  const grab = async () => { for (const x of await page.evaluate(COLLECT)) texts.add(x); };
  let kodDone = false;
  for (let k = 0; k < 90; k++) {
    await page.waitForTimeout(220);
    await grab();
    const ask = await page.$('.mk-ask .row button'); if (ask) { await tc(ask); continue; }
    const act = (await page.$('.n1-acthint')) && (await page.$('.n1-act')); if (act) { await tc(act); continue; }
    const man = await page.$('button:has-text("Следующий шаг"), button:has-text("Keyingi qadam")'); if (man) { await tc(man); continue; }
    // xato variantni ham bosib ko'ramiz (xato izohi matni ham yig'ilsin), keyin to'g'risi
    const opts = await page.$$('.mk-opt:not([disabled])');
    if (opts.length && !(await page.$('.mk-opt.ok'))) { await tc(opts[0]); await page.waitForTimeout(350); continue; }
    const ln = await page.$('.mk-ln.clk:not(.bad)'); if (ln) { const tx = await ln.innerText(); if (tx.trim().length > 3) { await tc(ln); await page.waitForTimeout(350); continue; } }
    const cb = await page.$('.mk-step input[type=checkbox]:not(:checked)'); if (cb) { await tc(cb); continue; }
    const tr = await page.$('.mk-trbtn[aria-expanded="false"]'); if (tr) { await tc(tr); await page.waitForTimeout(200); continue; }
    const inp = await page.$('.mk-input'); if (inp && !(await inp.inputValue())) { await inp.fill('x'); continue; }
    const sel = 'button:has-text("Открыть код"), button:has-text("Kodni ochish")';
    const kod = await page.$$(sel);
    if (kod.length && !kodDone) { kodDone = true; for (let j = 0; j < kod.length; j++) { const b = (await page.$$(sel))[j]; if (!b) break; await tc(b); await page.waitForTimeout(250); await grab(); const back = await page.$('button:has-text("Назад к шагам"), button:has-text("Qadamlarga qaytish")'); if (back) await tc(back); await page.waitForTimeout(150); } continue; }
    const nxt = [...(await page.$$('.mk-nav .mk-btn'))].pop();
    if (nxt && !(await nxt.isDisabled())) break;
  }
  const tb = await page.$('button:has-text("Текст"), button:has-text("Matn")'); if (tb) { await tc(tb); await page.waitForTimeout(200); await grab(); }
  // «Boshqacha chiqdimi?» / yordam modali
  const help = await page.$$('button:has-text("Вышло иначе"), button:has-text("Получилось иначе"), button:has-text("Boshqacha chiqdimi")');
  for (const h of help) { await tc(h); await page.waitForTimeout(200); await grab(); await page.keyboard.press('Escape'); }
  res.screens[i + 1] = [...texts];
  for (const x of await page.evaluate(() => [...(window.__ttsTexts || [])])) res.tts.push([i + 1, x]);
}
res.errs = errs;
fs.writeFileSync(outFile, JSON.stringify(res, null, 1));
console.log(dars, 'ekran', total, 'tts', res.tts.length, 'xato', errs.length);
await browser.close();
