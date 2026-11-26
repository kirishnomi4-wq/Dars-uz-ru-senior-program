// WebSocket-1 v2 · 2-topshiriq (F-1125-01, 26.11): AI yozgan PANEL sahifasini haqiqiy brauzerda (headless Chrome) sinash.
// Server shu skript ichidan boshqariladi (ws1v2-server.cjs, haqiqiy OrderBotNest dist + PostgreSQL), vaqt chizig'i bitta logda:
//   0 s server «buyurtma 6000» bilan yonadi → panel ochiladi, token kiritiladi, ulanadi → +6 s Bobur buyurtma beradi, +2 s admin tasdiqlaydi
//   → ~14 s server Ctrl+C (SIGINT, darsdagi 14-ekrandek) → 12 s server yo'q → server qayta yonadi (jim) → 10 s kuzatamiz.
// Har 200 ms panelning holat yozuvi o'qiladi, faqat O'ZGARISH yoziladi; socket.io va ro'yxat so'rovlari (URL, status) ham yoziladi.
// ISHLATISH (cwd = AI nusxasi, oldin npx nest build + seed): node ws1v2-p2-panel.mjs <panel-url> <token-input-sel> <ulan-tugma-sel|-> <holat-sel> <rasm-prefiks>
import { chromium } from '/home/kali/Desktop/internetLesson/node_modules/playwright-core/index.mjs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const [panelUrl, tokSel, btnSel, holatSel, rasm] = process.argv.slice(2);
const TOKEN = process.env.TOKEN || 'panel-sir';
const t0 = Date.now();
const yoz = (m) => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(5)}s  ${m}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let srv = null;
function srvStart(...a) {
  return new Promise((res, rej) => {
    srv = spawn('node', [path.join(HERE, 'ws1v2-server.cjs'), ...a], { stdio: ['ignore', 'pipe', 'pipe'] });
    let ok = false;
    const on = (d) => String(d).split('\n').filter(Boolean).forEach((L) => {
      if (/ishlayapti/.test(L) && !ok) { ok = true; yoz(`[server] ${L.replace(/^\d\d:\d\d:\d\d /, '')}`); res(); }
      else if (/ — |bot →|XATO/.test(L)) yoz(`[server] ${L.replace(/^\d\d:\d\d:\d\d /, '')}`);
    });
    srv.stdout.on('data', on); srv.stderr.on('data', on);
    srv.on('exit', () => { if (!ok) rej(new Error('server yonmadi')); });
  });
}
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
try {
  await srvStart('buyurtma', '6000');
  const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('request', (r) => { const u = r.url(); if (/socket\.io\/\?/.test(u) && /EIO=4&transport=(polling|websocket)(&t=[^&]*)?$/.test(u.replace(/&sid=[^&]+/, ''))) yoz(`[tarmoq] ${r.method()} ${u.replace(/&t=[^&]+/, '')}`); });
  page.on('response', async (r) => { const u = r.url(); if (!/socket\.io|\.js$|\.css$|favicon/.test(u) && u !== panelUrl && !u.startsWith(panelUrl + '#')) yoz(`[tarmoq] ${r.request().method()} ${u} → ${r.status()} · Authorization: ${r.request().headers().authorization ? 'bor' : 'yo\'q'}`); });
  page.on('websocket', (w) => yoz(`[tarmoq] websocket ${w.url()}`));
  page.on('console', (c) => { if (c.type() === 'error') yoz(`[konsol xato] ${c.text()}`); });
  await page.goto(panelUrl);
  yoz(`panel ochildi: ${panelUrl}`);
  if (tokSel !== '-') { await page.fill(tokSel, TOKEN); yoz(`token kiritildi (${tokSel})`); }
  if (btnSel !== '-') { await page.click(btnSel); yoz(`bosildi: ${btnSel}`); }
  let oldi = '';
  const kuzat = async (ms) => { const end = Date.now() + ms; while (Date.now() < end) { const h = (await page.locator(holatSel).first().innerText().catch(() => '?')).replace(/\s+/g, ' ').trim(); if (h !== oldi) { yoz(`HOLAT: «${h}»`); oldi = h; } await sleep(200); } };
  await kuzat(4000); await page.screenshot({ path: `${rasm}-a-ulangan.png` });
  await kuzat(9000); await page.screenshot({ path: `${rasm}-b-buyurtma.png` });
  yoz('— server to\'xtatildi (Ctrl+C)'); srv.kill('SIGINT');
  await kuzat(6000); await page.screenshot({ path: `${rasm}-c-server-yoq.png` });
  await kuzat(6000);
  yoz('— server qayta ishga tushirildi'); await srvStart('jim');
  await kuzat(10000); await page.screenshot({ path: `${rasm}-d-qayta.png` });
  const qator = await page.locator('table tbody tr, ul li, ol li').allInnerTexts().catch(() => []);
  yoz(`ro'yxat oxirida (${qator.length} qator): ${qator.slice(0, 3).map((x) => x.replace(/\s+/g, ' ')).join(' | ')}`);
} finally { if (srv) srv.kill('SIGTERM'); await b.close(); }
