// 2-sinov darsi «O'yinimni o'zim o'zgartiraman» — bosiladigan ekranlar oqimi: har holatdan keyin surat (1280×800; muhimlari 390×844 da ham).
// O'yin iframe ichida haqiqatan o'ynaladi (canvas bosiladi), ochko o'yinning o'z xabaridan keladi. Konsol va sahifa xatolari yig'iladi.
// Ishga tushirish: cd feedback/F-1130-01-sinov-darslari/vositalar && flock /tmp/sinov-chrome-2.lock nice -n 19 taskset -c 4-7 node dars02/oqim.mjs [faqat=s2,s3]
// Oldin: node dars.mjs build 02 (dars02/sinov.html) va node dars02/yig-korish.mjs (src/sinov/korish/oyin.html)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const HERE = dirname(fileURLToPath(import.meta.url));
const HTML = HERE + '/sinov.html';
const KORISH = '/home/kali/Desktop/internetLesson/src/sinov/korish/oyin.html';
const JSQR = process.env.JSQR || '/tmp/claude-1000/-home-kali-Desktop-internetLesson/37e7b7d2-cbee-4151-a0bb-8dd0e3a1610d/scratchpad/qrtool/node_modules/jsqr';
const OUT = HERE + '/oqim';
mkdirSync(OUT, { recursive: true });
const LID = 'sinov-02-oyin-v1';
const ISH_KALIT = 'ccCode:sinov-02-oyin-v1:ish';
const COIN_KALIT = 'ccSinovCoin:sinov-02-oyin-v1'; // SinovAsos useCoin
const FAQAT = (process.argv.find(a => a.startsWith('faqat=')) || '').slice(6).split(',').filter(Boolean);
const kerak = (k) => !FAQAT.length || FAQAT.includes(k);
const W = (ms) => new Promise(r => setTimeout(r, ms));
const errs = [], tek = [];
const ok = (shart, nom) => { tek.push(`${shart ? 'OK  ' : 'XATO'} ${nom}`); if (!shart) console.log('XATO', nom); };
const KESH = HERE + '/../.shrift-kesh';
async function shriftKesh(ctx) {
  mkdirSync(KESH, { recursive: true });
  await ctx.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, async (route) => {
    const url = route.request().url();
    const f = KESH + '/' + createHash('sha1').update(url).digest('hex');
    try {
      if (existsSync(f)) { const m = JSON.parse(readFileSync(f + '.json', 'utf8')); return route.fulfill({ status: 200, headers: { 'content-type': m.ct, 'access-control-allow-origin': '*' }, body: readFileSync(f) }); }
      const r = await fetch(url); const buf = Buffer.from(await r.arrayBuffer()); const ct = r.headers.get('content-type') || 'application/octet-stream';
      if (r.ok) { writeFileSync(f, buf); writeFileSync(f + '.json', JSON.stringify({ url, ct })); }
      return route.fulfill({ status: r.status, headers: { 'content-type': ct, 'access-control-allow-origin': '*' }, body: buf });
    } catch (e) { return route.fulfill({ status: 200, headers: { 'content-type': url.includes('googleapis') ? 'text/css' : 'font/woff2' }, body: '' }); }
  });
}
const ASL = { nom: '', rang: '#FF7A1A', tezlik: 4, sakrash: 13, tanga: 10 };
const ISH = (q = {}) => ({ oyinim: { ...ASL }, birinchi: null, s2: {}, s3: { topildi: {}, karta: 'nom' }, s5: {}, rekord: { rejim: 'mashq', urinishlar: [] }, s9: {}, maosh: null, telefon: null, ...q });
const MENING = { nom: 'Mushuk sakraydi', rang: '#2563EB', tezlik: 6, sakrash: 18, tanga: 25 };

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
async function och(idx, { m = '', ish = null, answers = {}, coin = [] } = {}) {
  const [Wd, Ht] = m ? [390, 844] : [1280, 800];
  const ctx = await b.newContext({ viewport: { width: Wd, height: Ht } });
  await shriftKesh(ctx);
  await ctx.addInitScript(([lid, s, a, ish, kalit, coin, ckalit]) => {
    try {
      if (sessionStorage.getItem('urug')) return;
      sessionStorage.setItem('urug', '1');
      localStorage.setItem('liveSession:' + lid, '{"mode":"self"}');
      localStorage.setItem('ccProgress:' + lid, JSON.stringify({ screen: s, answers: a, earned: [], startedAt: Date.now(), total: ({ 'sinov-01-ai-v1': 14, 'sinov-02-oyin-v1': 14, 'sinov-03-sayt-v1': 14 })[lid] || 15, savedAt: Date.now() }));
      if (ish) localStorage.setItem(kalit, JSON.stringify(ish)); else localStorage.removeItem(kalit);
      if (coin.length) localStorage.setItem(ckalit, JSON.stringify(coin)); else localStorage.removeItem(ckalit);
    } catch (e) { /* sandbox iframe — storage yo'q */ }
  }, [LID, idx, answers, ish, ISH_KALIT, coin, COIN_KALIT]);
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(`${m || 'd'} s${idx} ${e.message}`));
  p.on('console', c => { if (c.type() === 'error') errs.push(`${m || 'd'} s${idx} console ${c.text().slice(0, 160)}`); });
  await p.goto('file://' + HTML, { waitUntil: 'domcontentloaded' });
  await W(1600);
  return { ctx, p };
}
const shot = async (p, nom, m = '') => { await W(350); await p.screenshot({ path: `${OUT}/${nom}${m ? '-mob' : ''}.png` }); };
const qator = (p, n) => p.locator(`.ko-q[data-n="${n}"]`).first();
const chip = (p, t) => p.locator('.q-chip', { hasText: t }).first();
const tugma = (p, t) => p.locator('button', { hasText: t }).first();
const coinSoni = async (p) => Number((await p.locator('.sa-hamyon-n').first().textContent()) || -1);
const ish = async (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), ISH_KALIT);
const oyinBosh = async (p, i = 0) => { await p.frameLocator('.oo-iframe').nth(i).locator('canvas').click({ position: { x: 300, y: 120 } }); };

// s0 — o'yin o'ynaladi (canvas bosiladi, sakramasdan ~7 s da tugaydi) → «Birinchi natijangiz», coin; tanlov → kod oynasi
if (kerak('s0')) for (const m of ['', 'm']) {
  const { ctx, p } = await och(0, { m });
  await shot(p, 's0-a-boshi', m);
  await oyinBosh(p); await W(2500); await shot(p, 's0-b-oynayapti', m);
  await W(8500);
  const t = await p.locator('.oo-izoh').first().textContent().catch(() => '');
  ok(/Birinchi natijangiz: \d+ ochko/.test(t || ''), `s0${m} birinchi natija o'yin xabaridan: «${(t || '').slice(0, 40)}»`);
  ok(await coinSoni(p) === 1, `s0${m} coin = 1 (s0-oyin)`);
  await p.locator('.q-variant', { hasText: 'Kodda kerakli sonni' }).click(); await W(1400);
  ok(await p.locator('.ko-q.yon').count() === 7, `s0${m} kod oynasi: 7 sozlama qatori sariq`);
  await shot(p, 's0-c-togri', m);
  await ctx.close();
}
if (kerak('s0')) {
  const { ctx, p } = await och(0);
  await p.locator('.q-variant', { hasText: 'boshidan qayta' }).click(); await W(1200); await shot(p, 's0-d-qayta');
  await ctx.close();
}
// s2 — xato qator → to'g'ri qator → 26 (to'rt barobar) → 18 (deyarli ikki barobar, xulosa)
if (kerak('s2')) for (const m of ['', 'm']) {
  const { ctx, p } = await och(2, { m, ish: ISH() });
  await qator(p, 21).click(); await W(500); await shot(p, 's2-a-xato-qator', m);
  ok((await p.locator('.kv-sabab.err').textContent()).includes('21-qator — tortishish'), `s2${m} xato qator sababi`);
  await qator(p, 22).click(); await W(700);
  await chip(p, '26').click(); await W(2600); await shot(p, 's2-b-26', m);
  ok((await p.locator('.kv-nat').textContent()).includes('114 → 470'), `s2${m} 26: 114 → 470 piksel`);
  await chip(p, '18').click(); await W(2600); await shot(p, 's2-c-18-xulosa', m);
  ok((await p.locator('.kv-nat').textContent()).includes('114 → 223'), `s2${m} 18: 114 → 223 piksel`);
  ok(await p.locator('.q-xulosa').count() === 1, `s2${m} xulosa chiqdi`);
  ok(await coinSoni(p) === 1, `s2${m} coin = 1 (s2-sakrash)`);
  ok((await ish(p)).oyinim.sakrash === 18, `s2${m} o'yin sozlamasi sakrash = 18`);
  await ctx.close();
}
// s3 — besh karta: nom (xato qator, keyin 371 + yozish), rang (315 + ko'k), tezlik (24 + 8), tanga (23 + 25); sakrash 2-ekrandan
if (kerak('s3')) {
  const { ctx, p } = await och(3, { ish: ISH({ s2: { qator: true, son: 18 }, oyinim: { ...ASL, sakrash: 18 } }), coin: ['s2-sakrash'] });
  await shot(p, 's3-a-boshi');
  await qator(p, 365).click(); await W(500); await shot(p, 's3-b-nom-xato');
  await qator(p, 371).click(); await W(500);
  await p.locator('.nm-inp').fill('Mushuk "sakraydi'); await W(300); await shot(p, 's3-c-nom-qoshtirnoq');
  ok((await p.locator('.nm-inp').inputValue()) === 'Mushuk sakraydi', 's3 nom: qo\'shtirnoq olib tashlandi');
  await W(1800); await shot(p, 's3-d-nom-oyinda');
  await p.locator('.s3-tab', { hasText: 'Qahramon rangi' }).click(); await W(600);
  await qator(p, 315).click(); await W(500);
  await chip(p, "ko'k").click(); await W(2200); await shot(p, 's3-e-rang-kok');
  await p.locator('.s3-tab', { hasText: 'Tezlik' }).click(); await W(600);
  await qator(p, 24).click(); await W(400); await chip(p, '8').click(); await W(1500);
  await p.locator('.s3-tab', { hasText: 'Tanga qiymati' }).click(); await W(600);
  await qator(p, 23).click(); await W(400); await chip(p, '25').click(); await W(2500); await shot(p, 's3-f-tanga-xulosa');
  const x = await ish(p);
  ok(x.oyinim.nom === 'Mushuk sakraydi' && x.oyinim.rang === '#2563EB' && x.oyinim.tezlik === 8 && x.oyinim.tanga === 25, 's3 o\'yin sozlamalari saqlandi');
  ok(await coinSoni(p) === 5, `s3 coin = 5 (s2-sakrash + 4 karta): ${await coinSoni(p)}`);
  ok(await p.locator('.q-xulosa').count() === 1, 's3 xulosa (5/5)');
  const kod = await p.locator('.ko-q[data-n="315"]').textContent();
  ok(kod.includes('#2563EB'), 's3 kod oynasida 315-qator yangi rang bilan');
  await p.locator('.s3-tab', { hasText: 'Sakrash' }).click(); await W(900); await shot(p, 's3-g-sakrash');
  await ctx.close();
  const mb = await och(3, { m: 'm', ish: ISH({ s2: { qator: true, son: 18 }, oyinim: { ...MENING }, s3: { topildi: { nom: true, rang: true, tezlik: true, tanga: true }, karta: 'rang' } }) });
  await shot(mb.p, 's3-h-rang', 'm'); await mb.ctx.close();
}
// s4 — test: xato, keyin to'g'ri (coin yo'q); boshqa ochilishda birinchi urinish to'g'ri (coin)
if (kerak('s4')) {
  const { ctx, p } = await och(4, { ish: ISH() });
  await p.locator('.q-test-v').nth(1).click(); await W(900); await shot(p, 's4-a-xato');
  await p.locator('.q-test-v').nth(2).click(); await W(900); await shot(p, 's4-b-togri');
  ok(await coinSoni(p) === 0, 's4 ikkinchi urinishda coin yo\'q');
  await ctx.close();
  const k2 = await och(4, { ish: ISH() });
  await k2.p.locator('.q-test-v').nth(2).click(); await W(900);
  ok(await coinSoni(k2.p) === 1, 's4 birinchi urinishda to\'g\'ri — coin 1');
  await k2.ctx.close();
}
// s5 — to'rt tajriba
if (kerak('s5')) for (const m of ['', 'm']) {
  const { ctx, p } = await och(5, { m, ish: ISH({ oyinim: { ...MENING } }) });
  await shot(p, 's5-a-boshi', m);
  await chip(p, 'Osmonga uchib').click(); await W(5200); await shot(p, 's5-b-gravity', m);
  if (!m) {
    ok(await p.locator('.s5-tab.keyingi').count() === 1, 's5 javobdan keyin keyingi tajriba yorlig\'i yonadi');
    await p.locator('.s5-tab').nth(1).click(); await W(600); await chip(p, 'Qahramon ikki barobar').click(); await W(3500); await shot(p, 's5-c-tezlik-xato');
    await p.locator('.s5-tab').nth(2).click(); await W(600); await chip(p, 'Hamma tangani').click(); await W(5000); await shot(p, 's5-d-katta');
    await p.locator('.s5-tab').nth(3).click(); await W(600); await chip(p, 'Jon belgilari tepani').click(); await W(3500); await shot(p, 's5-e-jon-xulosa');
    ok(await coinSoni(p) === 4, `s5 coin = 4: ${await coinSoni(p)}`);
    ok(await p.locator('.q-xulosa').count() === 1, 's5 xulosa (4/4)');
  }
  await ctx.close();
}
// s6 — rekord: mashq → 1-urinish (o'yin oxirigacha) → 2-urinish → eng yaxshi
if (kerak('s6')) {
  const { ctx, p } = await och(6, { ish: ISH({ birinchi: 20, oyinim: { ...MENING } }) });
  await shot(p, 's6-a-mashq');
  await tugma(p, '1-urinishni boshlash').click(); await W(1500); await oyinBosh(p); await W(10000); await shot(p, 's6-b-1urinish');
  await tugma(p, '2-urinishni boshlash').click(); await W(1500); await oyinBosh(p); await W(10000); await shot(p, 's6-c-tugadi');
  const r = (await ish(p)).rekord;
  ok(r.rejim === 'tugadi' && r.urinishlar.length === 2, `s6 ikki urinish yozildi: ${JSON.stringify(r)}`);
  ok(await coinSoni(p) === 1, 's6 coin = 1 (s6-rekord)');
  await ctx.close();
  const mb = await och(6, { m: 'm', ish: ISH({ birinchi: 20, rekord: { rejim: 'tugadi', urinishlar: [40, 90] } }) });
  await shot(mb.p, 's6-d-tugadi', 'm'); await mb.ctx.close();
}
// s7 — 2-savol to'g'ri
if (kerak('s7')) {
  const { ctx, p } = await och(7, { ish: ISH() });
  await p.locator('.q-test-v').nth(1).click(); await W(900); await shot(p, 's7-a-togri');
  await ctx.close();
}
// s9 — uch o'yin kartasi
if (kerak('s9')) for (const m of ['', 'm']) {
  const { ctx, p } = await och(9, { m, ish: ISH() });
  const k = p.locator('.s9-karta');
  await k.nth(0).locator('.s9-ch-b', { hasText: '10 kishi' }).click(); await W(400);
  await k.nth(1).locator('.s9-ch-b', { hasText: '1 kishi' }).click(); await W(400);
  await k.nth(2).locator('.s9-ch-b', { hasText: '1000 dan ortiq' }).click(); await W(900);
  await shot(p, 's9-a-javoblar', m);
  ok((await p.locator('.q-xulosa').textContent()).includes('3 tadan 2 tasini'), `s9${m} xulosa haqiqiy son bilan`);
  await ctx.close();
}
// s11 — o'zgargan qatorlar tasmasi
if (kerak('s11')) {
  const { ctx, p } = await och(11, { ish: ISH({ oyinim: { ...MENING } }) });
  await p.locator('.s11-q', { hasText: '315' }).click(); await W(600); await shot(p, 's11-a-qator');
  await ctx.close();
}
// s12 — CodeStrike arena ochiladi
if (kerak('s12')) {
  const { ctx, p } = await och(13, { ish: ISH() }); // F-1130-02: CodeStrike — yakunda (13-indeks)
  await shot(p, 's14-yakun');
  await p.locator('.cs-cap').click(); await W(1600); await shot(p, 's12-a-arena');
  await ctx.close();
}
// s13 — telefon: ochilmadi → yordam; ha → tayyor; link → ko'rish sahifasi (telefon, yotiq telefon), buzuq link
let link = null;
if (kerak('s13')) for (const m of ['', 'm']) {
  const { ctx, p } = await och(12, { m, ish: ISH({ oyinim: { ...MENING } }) }); // F-1130-02: QR ekrani endi 12-indeks
  await shot(p, 's13-a-boshi', m);
  link = await p.locator('a.sa-qrk-och').getAttribute('href');
  if (!m && existsSync(JSQR)) {
    await p.addScriptTag({ path: JSQR + '/dist/jsQR.js' });
    const o = await p.evaluate(async () => {
      const svg = document.querySelector('.sa-qr'); if (!svg) return null;
      const box = svg.getBoundingClientRect();
      const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      await img.decode();
      const n = Math.round(box.width * 2), c = document.createElement('canvas'); c.width = n; c.height = n;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(img, 0, 0, n, n);
      const q = window.jsQR(g.getImageData(0, 0, n, n).data, n, n);
      return q ? q.data : null;
    });
    ok(o === link, 's13 ekrandagi QR (jsQR) o\'qiladi va link bilan teng');
  }
  await chip(p, 'Ochilmadi').click(); await W(700); await shot(p, 's13-b-ochilmadi', m);
  await chip(p, 'Ha, ochildi').click(); await W(900); await shot(p, 's13-c-ochildi', m);
  ok(await coinSoni(p) === 1, `s13${m} coin = 1 (s13-telefon)`);
  await ctx.close();
}
if (kerak('s13') && link) {
  ok(link.startsWith('https://coddycamp-sinov.vercel.app/oyin.html#'), 's13 link formati: ' + link.slice(0, 60) + '… (' + link.length + ' belgi)');
  const hash = link.slice(link.indexOf('#'));
  for (const [nom, vp] of [['tel', { width: 390, height: 844 }], ['yotiq', { width: 844, height: 390 }]]) {
    const ctx = await b.newContext({ viewport: vp, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(`korish ${nom} ${e.message}`));
    p.on('console', c => { if (c.type() === 'error') errs.push(`korish ${nom} console ${c.text().slice(0, 160)}`); });
    await p.goto('file://' + KORISH + hash, { waitUntil: 'domcontentloaded' }); await W(1500);
    await p.screenshot({ path: `${OUT}/korish-${nom}-a.png` });
    ok((await p.title()) === 'Mushuk sakraydi', `korish ${nom}: sarlavha = o'yin nomi`);
    await p.frameLocator('iframe').locator('canvas').tap({ position: { x: 150, y: 80 } }); await W(1200);
    await p.frameLocator('iframe').locator('canvas').tap({ position: { x: 150, y: 80 } }); await W(250);
    await p.screenshot({ path: `${OUT}/korish-${nom}-b-tegish.png` });
    await ctx.close();
  }
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(`korish buzuq ${e.message}`));
  await p.goto('file://' + KORISH + '#eyJuIjoiTXV', { waitUntil: 'domcontentloaded' }); await W(1200);
  await p.screenshot({ path: `${OUT}/korish-buzuq.png` });
  ok(!(await p.locator('#xato').isHidden()), 'korish: buzuq link — xabar ko\'rinadi');
  await ctx.close();
}
// s14 — yakun (o'quvchi ishidan yig'ilgan 3 qator)
if (kerak('s14')) for (const m of ['', 'm']) {
  const { ctx, p } = await och(14, { m, ish: ISH({ oyinim: { ...MENING }, s5: { gravity: 'a', tezlik: 'a', katta: 'c', jon: 'b' }, rekord: { rejim: 'tugadi', urinishlar: [40, 90] }, telefon: 'ha' }), coin: ['s0-oyin', 's2-sakrash', 's3-nom', 's3-rang', 's3-tezlik', 's3-tanga', 's4-savol', 's5-gravity', 's5-tezlik', 's5-katta', 's5-jon', 's6-rekord', 's7-savol', 's9-taxmin', 's12-viktorina', 's13-telefon'], answers: { 4: { correct: true, solved: true }, 7: { correct: true, solved: true } } });
  await shot(p, 's14-a-yakun', m);
  await ctx.close();
}
await b.close();
writeFileSync(OUT + '/natija.txt', tek.join('\n') + '\n\nSAHIFA XATOLARI:\n' + (errs.join('\n') || "yo'q") + '\n');
console.log(tek.join('\n'));
console.log(`\n${tek.filter(t => t.startsWith('OK')).length}/${tek.length} tekshiruv · sahifa xatolari: ${errs.length}`);
if (errs.length) console.log(errs.join('\n'));
