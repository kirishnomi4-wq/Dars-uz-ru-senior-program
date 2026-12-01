// 1-sinov darsi «AI'ni o'zim o'rgataman» — oqim sinovi (F-1130-01). Har interaktiv ekran haqiqatan bosiladi/chiziladi.
//   node oqim.mjs chizish   → chizish rejimi: butun dars 0–14 (3 shakl × 6 chizma → o'rgatish → yangi shakl taniladi; aldash; o'yin 5 ochko; viktorina; karta PNG + QR → ai.html)
//   node oqim.mjs kamera    → soxta kamera (Chrome --use-fake-device-for-media-stream): yoqish → yig'ish → o'rgatish (MobileNet internetdan) → jonli taxmin → aldash → o'yin raundi
//   node oqim.mjs xato      → AI yuklanmasa (CDN yopiq) — chizish rejimi o'zi; kamera ruxsati berilmasa — xabar
// Og'ir ish — chaqiruvchi: flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 node oqim.mjs …
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const PROJ = '/home/kali/Desktop/internetLesson';
const HERE = PROJ + '/feedback/F-1130-01-sinov-darslari/vositalar/dars01';
const req = createRequire(PROJ + '/package.json');
const { chromium } = req('playwright-core');
const OUT = HERE + '/oqim'; mkdirSync(OUT, { recursive: true });
const LID = 'sinov-01-ai-v1';
const rejim = process.argv[2] || 'chizish';
const KESH = PROJ + '/feedback/F-1130-01-sinov-darslari/vositalar/.shrift-kesh';
async function shriftKesh(ctx) {
  await ctx.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, async (route) => {
    const url = route.request().url(); const f = KESH + '/' + createHash('sha1').update(url).digest('hex');
    if (existsSync(f)) { const m = JSON.parse(readFileSync(f + '.json', 'utf8')); return route.fulfill({ status: 200, headers: { 'content-type': m.ct, 'access-control-allow-origin': '*' }, body: readFileSync(f) }); }
    return route.fulfill({ status: 200, headers: { 'content-type': url.includes('googleapis') ? 'text/css' : 'font/woff2' }, body: '' });
  });
}
const natija = []; const xatolar = [];
const ok = (shart, nom) => { natija.push(`${shart ? '✓' : '✗'} ${nom}`); if (!shart) console.log('  ✗', nom); };
const kut = (ms) => new Promise(r => setTimeout(r, ms));

const args = ['--autoplay-policy=no-user-gesture-required'];
if (rejim === 'kamera') args.push('--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args });
async function sahifa(W = 1280, H = 800, opt = {}) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, acceptDownloads: true, ...(opt.ruxsat ? { permissions: ['camera'] } : {}) });
  await shriftKesh(ctx);
  if (opt.cdnYop) await ctx.route(/cdn\.jsdelivr\.net|tfhub\.dev|kaggle|storage\.googleapis/, r => r.abort());
  await ctx.addInitScript(([l]) => { try { localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); } catch (e) { /* storage yo'q */ } }, [LID]);
  const p = await ctx.newPage();
  p.on('pageerror', e => xatolar.push('pageerror ' + e.message));
  p.on('console', c => { if (c.type() === 'error' && !/favicon|ERR_FAILED|net::/.test(c.text())) xatolar.push('console ' + c.text().slice(0, 200)); });
  await p.goto('file://' + HERE + '/korik.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(1200);
  return { p, ctx };
}
const surat = (p, nom, full) => p.screenshot({ path: `${OUT}/${rejim}-${nom}.png`, fullPage: !!full });
const keyingi = async (p) => { await p.locator('.stage-nav .btn-white-accent').last().click(); await p.waitForTimeout(700); };
const tugma = (p, t) => p.locator('button', { hasText: t }).first();
const matnBor = async (p, t) => (await p.locator('body').innerText()).toLowerCase().includes(t.toLowerCase()); // ekranda CSS katta harf qilishi mumkin
const ekran = async (p) => { const t = await p.locator('.chrome .mono').first().innerText(); return parseInt(t, 10); };

// Shakl nuqtalari (0..1) — har chizma biroz boshqacha
function shakl(nom, k = 0) {
  const j = (i) => Math.sin(i * 12.9898 + k * 78.233) * 0.018;
  const cx = 0.5 + (k % 3 - 1) * 0.05, cy = 0.5 + ((k >> 1) % 3 - 1) * 0.04, r = 0.3 - (k % 4) * 0.035;
  if (nom === 'doira') return [Array.from({ length: 34 }, (_, i) => { const a = (i / 32) * Math.PI * 2 + k * 0.3; return [cx + Math.cos(a) * (r + j(i)), cy + Math.sin(a) * (r * (0.9 + (k % 2) * 0.15) + j(i + 3))]; })];
  if (nom === 'uchburchak') { const v = [[cx, cy - r], [cx + r * 1.05, cy + r * 0.8], [cx - r * 1.05, cy + r * 0.8]]; const o = []; for (let s = 0; s <= 3; s++) { const A = v[s % 3], B = v[(s + 1) % 3]; for (let t = 0; t < 8; t++) o.push([A[0] + (B[0] - A[0]) * t / 8 + j(o.length), A[1] + (B[1] - A[1]) * t / 8 + j(o.length + 5)]); } return [o]; }
  if (nom === 'yulduz') { const o = []; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const rr = i % 2 ? r * 0.42 : r; o.push([cx + Math.cos(a) * rr + j(i), cy + Math.sin(a) * rr + j(i + 7)]); } return [o]; }
  if (nom === 'kvadrat') { const v = [[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r], [cx - r, cy - r]]; const o = []; for (let s = 0; s < 4; s++) for (let t = 0; t < 6; t++) o.push([v[s][0] + (v[s + 1][0] - v[s][0]) * t / 6, v[s][1] + (v[s + 1][1] - v[s][1]) * t / 6]); o.push(v[0]); return [o]; }
  if (nom === 'chiziq') return [[[cx - r, cy + r * 0.6], [cx, cy], [cx + r, cy - r * 0.6]]];
  if (nom === 'harf') return [[[cx - r * 0.7, cy + r], [cx, cy - r], [cx + r * 0.7, cy + r]], [[cx - r * 0.35, cy + r * 0.15], [cx + r * 0.35, cy + r * 0.15]]];
  if (nom === 'kichik') { const o = []; for (let i = 0; i <= 3; i++) { const v = [[0.5, 0.45], [0.55, 0.54], [0.45, 0.54]][i % 3]; o.push(v); } return [o]; }
  return [];
}
async function chiz(p, nom, k = 0, kanvasIdx = 0) {
  const box = await p.locator('canvas.ai-chiz-kanvas').nth(kanvasIdx).boundingBox();
  for (const ch of shakl(nom, k)) {
    const xy = ([x, y]) => [box.x + x * box.width, box.y + y * box.height];
    await p.mouse.move(...xy(ch[0])); await p.mouse.down();
    for (const pt of ch.slice(1)) await p.mouse.move(...xy(pt), { steps: 2 });
    await p.mouse.up();
  }
}

// ===================== CHIZISH REJIMI — butun dars =====================
async function chizishOqim() {
  const { p, ctx } = await sahifa();
  // 0 — kirish
  await tugma(p, "Kamerasiz, chizib ko'rsataman").click(); await p.waitForTimeout(400);
  ok(await p.locator('canvas.ai-chiz-kanvas').count() === 1, '0: chizish oynasi ochildi');
  ok(!(await matnBor(p, 'AI tanishi uchun nima qilasiz?')), '0: variantlar chizilmaguncha yopiq');
  await chiz(p, 'yulduz', 1); await p.waitForTimeout(900);
  ok(await matnBor(p, 'AI tanishi uchun nima qilasiz?'), '0: chizilgach variantlar ochildi');
  await surat(p, '00-chizildi');
  await tugma(p, "Kattaroq oynada chizib beraman").click(); await p.waitForTimeout(500);
  ok(await matnBor(p, 'Qiziq fikr!') && await matnBor(p, "Misol ko'rsating — keyin taniyman."), '0: javob + AI panelida turlar');
  ok((await p.locator('.sa-hamyon-n').first().innerText()).trim() === '1', '0: coin hamyoni 1');
  await surat(p, '00-javob');
  await keyingi(p); await keyingi(p);
  // 2 — spam
  ok(await ekran(p) === 3, '2-ekranga yetdi');
  const savat = ['Spam', 'Oddiy', 'Oddiy', 'Spam', 'Oddiy', 'Spam', 'Spam', 'Oddiy'];
  for (let i = 0; i < 8; i++) {
    const bosiladi = i === 6 ? 'Oddiy' : savat[i]; // 7-xabarda ataylab xato — qizil belgi va to'g'ri savat
    await p.locator('.ai-ikki-tugma button', { hasText: bosiladi }).click(); await p.waitForTimeout(i === 6 ? 300 : 760);
    if (i === 6) { ok(await matnBor(p, 'Aslida spam'), '2: xato saralash — «Aslida spam» sababi'); await surat(p, '02-xato-saralash'); await p.waitForTimeout(500); }
  }
  await p.waitForTimeout(1200);
  ok(await matnBor(p, 'Spam 80%') && (await p.locator('.ai-yorliq.o').count()) === 2, '2: AI taxmini — Spam 80%, Oddiy ×2');
  ok(await matnBor(p, "Ovoz bergan 5 ta so'zdan 4 tasi"), '2: ovoz izohi');
  await surat(p, '02-taxmin');
  await p.locator('.ai-savat.s .ai-xb.tugma').first().click(); await p.waitForTimeout(600); // 1-xabar Spam → Oddiy
  ok(await matnBor(p, 'AI adashdi') && await matnBor(p, 'Oddiy 60%'), '2: ataylab o\'tkazish — 9-xabar Oddiy 60%, AI adashdi');
  await surat(p, '02-adashdi');
  await p.locator('.ai-xb.otkazilgan').first().click(); await p.waitForTimeout(600);
  ok(await matnBor(p, "Misollar to'g'ri — AI uchala xabarni yana to'g'ri topdi."), '2: tuzatildi');
  await surat(p, '02-tuzatildi', true);
  await keyingi(p);
  // 3 — misol yig'ish (har shakl 6 ta)
  for (const [nom, kn] of [['doira', 'Doira'], ['uchburchak', 'Uchburchak'], ['yulduz', 'Yulduz']]) {
    await p.locator('.ai-shakl-tanla button', { hasText: kn }).click();
    for (let k = 0; k < 6; k++) { await chiz(p, nom, k); await tugma(p, "Qo'shish").click(); await p.waitForTimeout(120); }
  }
  await p.waitForTimeout(500);
  ok(await matnBor(p, 'Misollar tayyor: Doira 6 · Uchburchak 6 · Yulduz 6.'), '3: 3 × 6 chizma — misollar tayyor');
  await surat(p, '03-tayyor');
  await keyingi(p);
  // 4 — o'rgatish va sinash
  await tugma(p, "O'rgatish").click(); await p.waitForTimeout(1500);
  ok(await matnBor(p, 'AI tayyor: 18 ta chizma'), '4: o\'rgatish tugadi — 18 ta chizma');
  for (const [nom, k] of [['doira', 7], ['uchburchak', 8], ['yulduz', 9]]) { await chiz(p, nom, k); await p.waitForTimeout(1100); }
  const t4 = await p.locator('.ai-vazifa-k.ok').count();
  ok(t4 === 3, `4: yangi chizmalar tanildi (${t4}/3)`);
  await surat(p, '04-tanidi', true);
  await keyingi(p);
  // 5 — 1-savol: avval xato, keyin to'g'ri
  await p.locator('.q-test-v').nth(0).click(); await p.waitForTimeout(400);
  ok(await matnBor(p, 'Tosh suratlarisiz AI toshni ham tanimay qoladi.'), '5: xato izohi');
  await p.locator('.q-test-v').nth(1).click(); await p.waitForTimeout(500);
  await surat(p, '05-togri');
  await keyingi(p);
  // 6 — aldash
  const k6 = [['taniydi', 'chiziq'], ['taniydi', 'doira'], ['taniydi', 'kichik'], ['adashadi', 'kvadrat']];
  for (const [f, nom] of k6) { await p.locator('.ai-sinov-karta button', { hasText: f === 'taniydi' ? 'Taniydi' : 'Adashadi' }).click(); await p.waitForTimeout(200); await chiz(p, nom, 2); await p.waitForTimeout(1900); }
  ok((await p.locator('.ai-jadval tbody tr.ok, .ai-jadval tbody tr.err').count()) === 4, '6: 4 sinov jadvalda');
  await surat(p, '06-sinovlar', true);
  for (const [nom, k] of [['kvadrat', 0], ['chiziq', 1], ['harf', 2], ['kvadrat', 3], ['chiziq', 4], ['harf', 5]]) { await chiz(p, nom, k); await tugma(p, "Qo'shish").click(); await p.waitForTimeout(150); }
  await p.waitForTimeout(600);
  let urinish = 0;
  for (; urinish < 3 && !(await matnBor(p, 'Endi tanidi')); urinish++) {
    if (urinish) { await chiz(p, 'kvadrat', 20 + urinish); await tugma(p, "Qo'shish").click(); await p.waitForTimeout(300); }
    await chiz(p, 'kvadrat', 7 + urinish); await p.waitForTimeout(1200);
    if (!urinish) await surat(p, '06-qayta-sinov', true);
  }
  ok(await matnBor(p, 'Endi tanidi'), `6: kvadrat — «Boshqa» tanildi (${urinish} urinish)`);
  await surat(p, '06-yangi-tur', true);
  await keyingi(p);
  // 7 — o'yin 5 ochkogacha
  let r = 0;
  while (r < 60 && !(await matnBor(p, 'yutdi —')) && !(await matnBor(p, 'yutdingiz —'))) {
    await chiz(p, ['doira', 'uchburchak', 'yulduz'][r % 3], r + 10); await tugma(p, 'Yurish').click(); await p.waitForTimeout(350); r++;
    if (r === 2) await surat(p, '07-raund');
  }
  ok(await matnBor(p, 'Sinf doskasi'), `7: o'yin tugadi (${r} raund) va doska chiqdi`);
  await surat(p, '07-tugadi', true);
  await keyingi(p);
  // 8 — 2-savol
  await p.locator('.q-test-v').nth(2).click(); await p.waitForTimeout(400);
  await surat(p, '08-togri'); await keyingi(p);
  // 9 — CoddyCamp
  await surat(p, '09-coddycamp'); await keyingi(p);
  // 10 — ilovalar
  await p.locator('.ai-ilova', { hasText: 'Pochta' }).click(); await p.waitForTimeout(500);
  ok(await matnBor(p, 'Bu boshqa ish — yana tanlang.'), '10: noto\'g\'ri ilova — sabab');
  for (const nom of ['Yuz bilan', 'Pochta', 'Klaviatura', 'Tarjimon', 'Kamera', 'Video']) {
    await p.locator('.ai-ilova', { hasText: nom }).click(); await p.waitForTimeout(nom === 'Klaviatura' ? 1200 : 600);
    if (nom === 'Klaviatura') await surat(p, '10-ilova-ochiq');
    if (nom === 'Kamera' || nom === 'Yuz bilan' || nom === 'Video') { await p.waitForTimeout(2600); await surat(p, '10-sahna-' + nom.split(' ')[0].toLowerCase()); }
    // F-1130-02: ilova o'zi yopilmaydi — «Keyingi ish →» / «Tayyor →»
    await p.locator('button', { hasText: /Keyingi ish|Tayyor →/ }).first().click(); await p.waitForTimeout(500);
  }
  ok(await matnBor(p, "AI'li ilovalarni dasturchilar yasaydi."), '10: 6/6 — maosh bloki ochildi');
  const tek = p.locator('.ai-maosh button', { hasText: 'Tekshirish' });
  if (await tek.count()) { await tek.click(); await p.waitForTimeout(800); }
  await surat(p, '10-maosh', true);
  await keyingi(p);
  await surat(p, '11-kurs'); await keyingi(p);
  // 13 — karta
  await p.locator('.ai-maydon input').fill('Shakl-Bot');
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }), tugma(p, 'Rasm qilib saqlash').click()]);
  await dl.saveAs(`${OUT}/${rejim}-mening-ai.png`);
  await p.waitForTimeout(500);
  ok(await matnBor(p, '✓ Saqlandi: mening-ai.png'), '13: PNG saqlandi');
  await surat(p, '13-karta', true);
  const qr = await p.evaluate(() => { const c = document.querySelector('.ai-qr-blok canvas, .ai-qr-blok svg'); return c ? c.outerHTML.slice(0, 40) : null; });
  const link = await p.evaluate(() => { const a = [...document.querySelectorAll('.ai-qr-blok a, .ai-qr-blok [href]')].map(x => x.getAttribute('href')).find(Boolean); return a || null; });
  ok(!!qr, '13: QR chizildi');
  writeFileSync(`${OUT}/${rejim}-link.txt`, String(link));
  await keyingi(p);
  // 14 — yakun
  ok(await matnBor(p, "O'rgatdim") && await matnBor(p, '18 ta chizma'), '14: yakun — bolaning sonlari');
  // 14 — yakun ichida viktorina (F-1130-02: alohida ekran emas)
  await p.locator('.cs-cap').click(); await p.waitForTimeout(1000);
  await tugma(p, 'Boshlash').click(); await p.waitForTimeout(400);
  for (let i = 0; i < 12; i++) { await p.locator('.qz-tile').nth(i % 4).click(); await p.waitForTimeout(250); await p.locator('.qz-btn.big').click(); await p.waitForTimeout(300); }
  await p.waitForTimeout(600);
  await surat(p, '14-arena');
  await tugma(p, 'Arenani yopish').click(); await p.waitForTimeout(500);
  ok(await matnBor(p, "Viktorina: 12 tadan 12 ta to'g'ri"), '12: viktorina natijasi 12/12 (pozitsiyalar 3/3/3/3)');
  await surat(p, '14-viktorina-natija', true);
  await surat(p, '14-yakun', true);
  const coin = (await p.locator('.sa-hamyon-n').first().innerText()).trim();
  natija.push(`  coin hamyoni: ${coin}`);
  // 390 × 844 — asosiy holatlar (shu saqlangan progress bilan)
  const m = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.close(); await m.close();
  return link;
}

// ===================== KAMERA REJIMI (soxta kamera) =====================
async function kameraOqim() {
  const { p } = await sahifa(1280, 800, { ruxsat: true });
  await tugma(p, 'Kamerani yoqish').click(); await p.waitForTimeout(2000);
  ok(await p.locator('video.ai-kam-video').count() === 1, 'K0: kamera ochildi (soxta qurilma)');
  await p.locator('.q-variant').nth(1).click(); await p.waitForTimeout(500);
  ok(await matnBor(p, 'Aynan!'), 'K0: to\'g\'ri javob');
  await surat(p, 'k00-kamera');
  await keyingi(p); await keyingi(p);
  // 2-ekranni tez o'tamiz: tartib bilan saralash, o'tkazish, qaytarish
  const savat = ['Spam', 'Oddiy', 'Oddiy', 'Spam', 'Oddiy', 'Spam', 'Spam', 'Oddiy'];
  for (const s of savat) { await p.locator('.ai-ikki-tugma button', { hasText: s }).click(); await p.waitForTimeout(760); }
  await p.waitForTimeout(800);
  await p.locator('.ai-savat.o .ai-xb.tugma').first().click(); await p.waitForTimeout(400);
  ok(await matnBor(p, 'AI adashdi'), 'K2: oddiy xabar Spam\'ga — AI adashdi');
  await p.locator('.ai-xb.otkazilgan').first().click(); await p.waitForTimeout(400);
  await keyingi(p);
  // 3 — har turga «Bosib turing» 2,4 soniya
  const tugmalar = p.locator('.ai-yoz-btn');
  for (let i = 0; i < 3; i++) { const bx = await tugmalar.nth(i).boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.mouse.down(); await p.waitForTimeout(2400); if (i === 0) await surat(p, 'k03-yozilmoqda'); await p.mouse.up(); await p.waitForTimeout(300); }
  ok(await matnBor(p, 'Misollar tayyor'), 'K3: uchala turga ≥ 20 surat');
  await surat(p, 'k03-tayyor');
  await keyingi(p);
  // 4 — o'rgatish (MobileNet yuklanishini kutamiz)
  for (let i = 0; i < 60 && !(await p.locator('.ai-model.tayyor').count()); i++) await p.waitForTimeout(500);
  ok(await p.locator('.ai-model.tayyor').count() > 0, 'K4: MobileNet yuklandi');
  await tugma(p, "O'rgatish").click();
  for (let i = 0; i < 40 && !(await matnBor(p, 'AI tayyor:')); i++) await p.waitForTimeout(300);
  ok(await matnBor(p, 'AI tayyor:'), 'K4: o\'rgatish tugadi');
  await p.waitForTimeout(1500);
  ok(await p.locator('.ai-foiz b').count() >= 3, 'K4: jonli foiz chiziqlari');
  ok(await matnBor(p, "Foiz — eng o'xshash 10 ta suratdan"), 'K4: foiz izohi (10 ta surat)');
  await surat(p, 'k04-jonli');
  // soxta kadr bir xil — biror tur tanilishi mumkin; 16 soniyada ishora chiqadimi
  await p.waitForTimeout(16000);
  await surat(p, 'k04-16s', true);
  // 6 — aldash: bitta sinov (3-2-1 → kadr)
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('ccProgress:sinov-01-ai-v1')); s.screen = 6; localStorage.setItem('ccProgress:sinov-01-ai-v1', JSON.stringify(s)); });
  await p.locator('.stage-nav .btn-ghost').first().click(); // sahifani qayta yuklamasdan: o'tish
  await p.waitForTimeout(300);
  return p;
}

process.on('uncaughtException', (e) => { console.log(natija.join('\n')); console.log('TO\'XTADI: ' + String(e.message).split('\n')[0]); process.exit(1); });
if (rejim === 'chizish') {
  const link = await chizishOqim();
  // ai.html — linkdagi karta telefonda
  if (link && link.includes('#')) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await shriftKesh(ctx);
    const p = await ctx.newPage(); p.on('pageerror', e => xatolar.push('ai.html ' + e.message));
    await p.goto('file://' + PROJ + '/src/sinov/korish/ai.html' + link.slice(link.indexOf('#')));
    await p.waitForTimeout(800);
    ok(await p.locator('#karta:not([hidden])').count() === 1 && (await p.locator('body').innerText()).includes('Shakl-Bot'), 'ai.html: karta linkdan ochildi (nom bilan)');
    await p.screenshot({ path: `${OUT}/chizish-ai-html.png`, fullPage: true });
    await p.goto('file://' + PROJ + '/src/sinov/korish/ai.html#buzuq!!'); await p.waitForTimeout(300);
    ok((await p.locator('body').innerText()).includes("Link buzilgan"), 'ai.html: buzuq link — xabar');
    await p.screenshot({ path: `${OUT}/chizish-ai-html-buzuq.png` });
    await ctx.close();
  } else ok(false, 'ai.html: link topilmadi');
} else if (rejim === 'kamera') {
  await kameraOqim();
} else if (rejim === 'xato') {
  const { p } = await sahifa(1280, 800, { cdnYop: true });
  for (let i = 0; i < 40 && !(await p.locator('canvas.ai-chiz-kanvas').count()); i++) await p.waitForTimeout(500);
  ok(await p.locator('canvas.ai-chiz-kanvas').count() === 1 && await matnBor(p, 'AI yuklanmadi'), 'X: CDN yopiq — chizish rejimi va xabar');
  await surat(p, 'x-ai-yuklanmadi');
  const s2 = await sahifa(1280, 800);
  await tugma(s2.p, 'Kamerani yoqish').click(); await s2.p.waitForTimeout(1500);
  const t = await s2.p.locator('body').innerText();
  ok(/ruxsati berilmadi|kamera topilmadi|Kamerani boshqa dastur/.test(t), 'X: kamera ruxsatisiz — tushunarli xabar');
  await surat(s2.p, 'x-kamera-ruxsat');
}
await b.close();
console.log(natija.join('\n'));
console.log(xatolar.length ? 'SAHIFA XATOLARI:\n' + [...new Set(xatolar)].join('\n') : "sahifa xatosi yo'q");
const n = natija.filter(x => x.startsWith('✓')).length, j = natija.filter(x => /^[✓✗]/.test(x)).length;
console.log(`OQIM ${rejim}: ${n}/${j}`);
