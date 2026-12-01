// SinovAsos sinovi (F-1130-01): QR ↔ link (jsQR), havolaOqi, useCoin, SinfDoskasi, MaoshTaxmin, CoddyCampBlok, Tadbirlar, KursYoli.
//   flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 node sinov.mjs
// jsQR: JSQR=<jsqr papkasi> (npm i jsqr@1.4.0 --prefix <dir> → <dir>/node_modules/jsqr). Avval: node build.mjs (demo.html).
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const BU = dirname(fileURLToPath(import.meta.url));
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const JSQR = process.env.JSQR || '/tmp/claude-1000/-home-kali-Desktop-internetLesson/37e7b7d2-cbee-4151-a0bb-8dd0e3a1610d/scratchpad/qrtool/node_modules/jsqr';
if (!existsSync(JSQR)) { console.log('jsQR topilmadi: JSQR=<papka> bering (npm i jsqr@1.4.0 --prefix <dir>)'); process.exit(2); }
const jsQR = createRequire(import.meta.url)(JSQR);
const URL0 = 'file://' + join(BU, 'demo.html');

const natija = [];
const tek = (nom, ok, izoh = '') => { natija.push({ nom, ok: !!ok, izoh }); console.log(`${ok ? 'OK  ' : 'XATO'} ${nom}${izoh ? '  — ' + izoh : ''}`); };
const tengmi = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// matritsa → piksel → jsQR (node)
const oqiMatritsa = (q, s = 6) => {
  const h = 4, W = (q.n + 2 * h) * s;
  const px = new Uint8ClampedArray(W * W * 4).fill(255);
  for (let y = 0; y < q.n; y++) for (let x = 0; x < q.n; x++) if (q.m[y][x]) for (let dy = 0; dy < s; dy++) for (let dx = 0; dx < s; dx++) { const i = (((y + h) * s + dy) * W + (x + h) * s + dx) * 4; px[i] = px[i + 1] = px[i + 2] = 0; }
  const r = jsQR(px, W, W);
  return r ? r.data : null;
};

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const xatolar = [];
const sahifa = async (q, { W = 1280, H = 800 } = {}) => {
  const ctx = await b.newContext({ viewport: { width: W, height: H } });
  await ctx.route(/fonts\.(googleapis|gstatic)/, (r) => r.fulfill({ status: 200, body: '' }));
  const p = await ctx.newPage();
  p.on('pageerror', (e) => xatolar.push(q + ': ' + e.message));
  await p.goto(URL0 + '?' + q, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(400);
  return { p, ctx };
};

// ---------- 1. Link + QR: uch xil uzunlik (o'zbekcha apostrof, «», kirill), chegaraga yaqin va sig'maydigan ----------
{
  const { p, ctx } = await sahifa('k=qr&uzun=qisqa');
  const ish = await p.evaluate(() => {
    const out = {};
    for (const [k, [s, d]] of Object.entries(window.__QR_DATA)) {
      const h = window.SA.havolaYasa(s, d);
      const q = window.SA.qrMatritsa(h.havola);
      out[k] = { h, d, q: q && { n: q.n, v: q.v, m: q.m }, oqildi: window.SA.havolaOqi(h.havola) };
    }
    return out;
  });
  for (const k of ['qisqa', 'orta', 'uzun', 'juda']) {
    const x = ish[k];
    const o = x.q ? oqiMatritsa(x.q) : null;
    tek(`QR ${k}: jsQR o'qiydi = link (v${x.q && x.q.v}, ${x.h.uzunlik} belgi)`, o === x.h.havola);
    tek(`QR ${k}: havolaOqi(link) = asl ma'lumot (UTF-8)`, tengmi(x.oqildi, x.d));
  }
  tek('uzun (≤600): ogohlantirish yo\'q', ish.uzun.h.uzunlik <= 600 && ish.uzun.h.ogohlantirish === null && ish.uzun.h.qr === true, ish.uzun.h.uzunlik + ' belgi');
  tek('juda (>600): ogohlantirish bor, QR sig\'adi', ish.juda.h.uzunlik > 600 && ish.juda.h.ogohlantirish && ish.juda.h.qr === true, ish.juda.h.uzunlik + ' belgi');
  tek('sigmaydi: qr=false, qrMatritsa=null, ogohlantirish bor', ish.sigmaydi.h.qr === false && ish.sigmaydi.q === null && !!ish.sigmaydi.h.ogohlantirish, ish.sigmaydi.h.uzunlik + ' belgi');
  tek('o\'zbekcha va ruscha matn linkda saqlanadi', ish.orta.oqildi && ish.orta.oqildi.sar.includes("«Yulduz»") && ish.orta.oqildi.kim.includes("o'quvchilari") && ish.orta.oqildi.ru === 'Команда «Звезда»' && ish.uzun.oqildi.matn.includes('Мы любим'));
  // versiya 1–20 bo'ylab: har uzunlikda jsQR o'qiydi
  const v = await p.evaluate(() => {
    const r = [];
    for (const n of [14, 20, 30, 60, 80, 100, 140, 180, 200, 214, 240, 270, 290, 330, 360, 410, 450, 500, 560, 620, 660]) { const t = 'https://x.uz/' + 'a1-B_'.repeat(200).slice(0, Math.max(1, n - 13)); const q = window.SA.qrMatritsa(t); r.push({ t, q: q && { n: q.n, v: q.v, m: q.m } }); }
    return r;
  });
  const yomon = v.filter((x) => !x.q || oqiMatritsa(x.q, 4) !== x.t).map((x) => x.t.length);
  tek(`QR versiya 1–20: ${v.length} uzunlik (14…660 bayt), jsQR hammasini o'qiydi`, !yomon.length, 'versiyalar: ' + [...new Set(v.map((x) => x.q && x.q.v))].join(',') + (yomon.length ? ' · o\'qilmadi: ' + yomon.join(',') : ''));
  await ctx.close();
}

// ---------- 2. Ekrandagi QR (SVG) → rasm → jsQR (brauzer ichida) ----------
for (const u of ['qisqa', 'orta', 'uzun']) {
  for (const [W, H, m] of [[1280, 800, 'd'], [390, 844, 'm']]) {
    const { p, ctx } = await sahifa('k=qr&uzun=' + u, { W, H });
    await p.addScriptTag({ path: JSQR + '/dist/jsQR.js' });
    const r = await p.evaluate(async () => {
      const svg = document.querySelector('.sa-qr');
      const box = svg.getBoundingClientRect();
      const xml = new XMLSerializer().serializeToString(svg);
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      await img.decode();
      const o = Math.round(box.width * 2);
      const c = document.createElement('canvas'); c.width = o; c.height = o;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(img, 0, 0, o, o);
      const d = g.getImageData(0, 0, o, o);
      const q = window.jsQR(d.data, o, o);
      return { o: q ? q.data : null, h: window.__havola.havola, eni: Math.round(box.width) };
    });
    tek(`ekrandagi QR ${u}-${m} (${r.eni} px) o'qiladi`, r.o === r.h);
    await ctx.close();
  }
}

// ---------- 3. havolaOqi: buzuq hash → null, location.hash → obyekt ----------
{
  const { p, ctx } = await sahifa('k=menu');
  const r = await p.evaluate(() => {
    const O = window.SA.havolaOqi;
    const b64 = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return {
      bosh: O(''), faqatPanjara: O('#'), belgi: O('#%%%***'), notogriB64: O('#abc'), json: O('#' + b64('{"a":')), massiv: O('#' + b64('[1,2]')), son: O('#' + b64('42')),
      utf8Xato: O('#' + btoa('\xff\xfe\xfd').replace(/=+$/, '')), toliq: O('https://coddycamp-sinov.vercel.app/oyin.html#' + b64('{"n":"Olma"}')), xom: O(b64('{"x":1}')),
    };
  });
  tek('havolaOqi: bo\'sh, «#», begona belgi, buzuq base64, chala JSON, massiv, son, buzuq UTF-8 → null',
    [r.bosh, r.faqatPanjara, r.belgi, r.notogriB64, r.json, r.massiv, r.son, r.utf8Xato].every((x) => x === null), JSON.stringify(r));
  tek('havolaOqi: to\'liq link va xom kod → obyekt', tengmi(r.toliq, { n: 'Olma' }) && tengmi(r.xom, { x: 1 }));
  await p.goto(URL0 + '?k=menu#' + await p.evaluate(() => window.SA.havolaYasa('oyin.html', { n: "O'yin", r: 'Звезда' }).havola.split('#')[1]));
  await p.waitForTimeout(300);
  tek('havolaOqi() — location.hash dan o\'qiydi', tengmi(await p.evaluate(() => window.SA.havolaOqi()), { n: "O'yin", r: 'Звезда' }));
  await ctx.close();
}

// ---------- 4. useCoin: bir vazifa bir marta, saqlanadi, tozalanadi ----------
{
  const { p, ctx } = await sahifa('k=hamyon&lid=test-coin');
  await p.evaluate(() => localStorage.removeItem('ccSinovCoin:test-coin'));
  await p.reload(); await p.waitForTimeout(300);
  await p.click('#vaz-s2-saralash'); await p.click('#vaz-s2-saralash'); await p.click('#vaz-s2-saralash');
  let h = await p.textContent('#coin-holat');
  tek('useCoin: bir vazifa 3 marta bosildi → soni 1, takror qosh() false', h.includes('soni: 1') && h.includes('oxirgi qosh: false'), h);
  await p.click('#vaz-s4-ishora');
  h = await p.textContent('#coin-holat');
  tek('useCoin: ikkinchi vazifa → soni 2', h.includes('soni: 2') && h.includes('oxirgi qosh: true'), h);
  const hamyon = await p.textContent('.chrome-right .sa-hamyon');
  tek('CoinHamyon sarlavhada vazifa sonini ko\'rsatadi (coin miqdori emas)', /2\s*vazifa/.test(hamyon), hamyon);
  await p.reload(); await p.waitForTimeout(300);
  h = await p.textContent('#coin-holat');
  const ls = await p.evaluate(() => localStorage.getItem('ccSinovCoin:test-coin'));
  tek('useCoin: qayta yuklashda saqlangan (localStorage ccSinovCoin:<lessonId>)', h.includes('soni: 2') && ls === '["s2-saralash","s4-ishora"]', ls);
  await p.click('#coin-toza');
  h = await p.textContent('#coin-holat');
  tek('useCoin: tozala() → 0, kalit o\'chdi', h.includes('soni: 0') && (await p.evaluate(() => localStorage.getItem('ccSinovCoin:test-coin'))) === null);
  await ctx.close();
}

// ---------- 5. SinfDoskasi: yozadi, saqlaydi, kalit ajratadi, tozalaydi ----------
{
  const { p, ctx } = await sahifa('k=doska&lid=test-doska');
  await p.evaluate(() => { localStorage.removeItem('ccSinovDoska:test-doska:doska'); localStorage.removeItem('ccSinovDoska:test-doska:rekord'); });
  await p.reload(); await p.waitForTimeout(300);
  tek('SinfDoskasi bo\'sh: «Ustoz natijalarni shu yerga yozadi»', (await p.textContent('.sa-doska')).includes('Ustoz natijalarni shu yerga yozadi'));
  await p.click('.sa-doska-yoz');
  const birinchi = await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-label'));
  await p.locator('.sa-pod-inp').nth(0).fill('Jasur'); await p.locator('.sa-pod-inp').nth(1).fill('12/12');
  await p.locator('.sa-pod-inp').nth(2).fill('Madina'); await p.locator('.sa-pod-inp').nth(3).fill('11/12');
  tek('SinfDoskasi: yozish oynasida fokus 1-o\'rinda, tartib 1→2→3', /^1-o'rin/.test(birinchi || ''), birinchi);
  await p.click('.sa-doska-yoz');
  await p.reload(); await p.waitForTimeout(300);
  const orin1 = await p.textContent('.sa-pod.o1');
  const ls = await p.evaluate(() => JSON.parse(localStorage.getItem('ccSinovDoska:test-doska:doska') || 'null'));
  tek('SinfDoskasi: qayta yuklashda 1-o\'rin «Jasur 12/12» (saqlangan)', orin1.includes('Jasur') && orin1.includes('12/12') && ls && ls[1].ism === 'Madina', JSON.stringify(ls));
  await p.goto(URL0 + '?k=doska&lid=test-doska&kalit=rekord'); await p.waitForTimeout(300);
  tek('SinfDoskasi: boshqa kalit — alohida doska (bo\'sh)', (await p.textContent('.sa-doska')).includes('Ustoz natijalarni shu yerga yozadi'));
  await p.goto(URL0 + '?k=doska&lid=test-doska'); await p.waitForTimeout(300);
  await p.click('.sa-doska-yoz'); await p.click('.sa-doska-toza');
  await p.reload(); await p.waitForTimeout(300);
  tek('SinfDoskasi: «Tozalash» → bo\'sh, kalit o\'chdi', (await p.textContent('.sa-doska')).includes('Ustoz natijalarni shu yerga yozadi') && (await p.evaluate(() => localStorage.getItem('ccSinovDoska:test-doska:doska'))) === null);
  await ctx.close();
}

// ---------- 6. MaoshTaxmin oqimi ----------
const slayder = (p, v) => p.evaluate((v) => { const el = document.querySelector('.sa-slider input'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
{
  const { p, ctx } = await sahifa('k=maosh');
  tek('MaoshTaxmin: javobdan oldin jadvalda raqam yo\'q', !(await p.textContent('.sa-mj')).includes('400') && (await p.locator('.sa-slider-oraliq').count()) === 0);
  await slayder(p, 1500);
  tek('MaoshTaxmin: slider qiymati ko\'rinadi', (await p.textContent('.sa-maosh-qiymat b')).replace(/\s/g, ' ') === '$1 500');
  await p.click('.sa-maosh-btn'); await p.waitForTimeout(500);
  const hukm = await p.textContent('.sa-maosh-hukm');
  const r = await p.evaluate(() => ({ ontugadi: window.__maosh, disabled: document.querySelector('.sa-slider input').disabled, oraliq: !!document.querySelector('.sa-slider-oraliq'), ok: document.querySelector('.sa-maosh-hukm').classList.contains('ok'), jadval: document.querySelector('.sa-mj').textContent }));
  tek('MaoshTaxmin $1500: hukm «$1 500 · haqiqatda $400–700», shkalada oraliq, slider qulf', hukm.includes('1 500') && hukm.includes('400–700') && r.oraliq && r.disabled && !r.ok, hukm);
  tek('MaoshTaxmin: jadval ochildi (6 oraliq), onTugadi {taxmin:1500, ichida:false}', r.jadval.includes('$25 000–64 000') && tengmi(r.ontugadi, { taxmin: 1500, ichida: false }));
  await p.reload(); await p.waitForTimeout(300);
  await slayder(p, 550); await p.click('.sa-maosh-btn'); await p.waitForTimeout(400);
  tek('MaoshTaxmin $550: «Topdingiz», ichida:true', (await p.textContent('.sa-maosh-hukm')).startsWith('Topdingiz') && (await p.evaluate(() => window.__maosh.ichida)) === true);
  await p.goto(URL0 + '?k=maosh&taxmin=2400&til=ru'); await p.waitForTimeout(300);
  tek('MaoshTaxmin: saqlangan javob (taxmin=2400) — darhol ochiq, ruscha', (await p.textContent('.sa-maosh-hukm')).includes('Ваша оценка') && (await p.evaluate(() => document.querySelector('.sa-slider input').disabled)));
  await ctx.close();
}

// ---------- 7. CoddyCampBlok: 4 bo'lak, onTugadi bir marta; do'kon tanlovi ----------
{
  const { p, ctx } = await sahifa('k=blok&b=0');
  for (const i of [1, 2, 3, 0, 2]) { await p.locator('.sa-yorliq').nth(i).click(); await p.waitForTimeout(80); }
  tek('CoddyCampBlok: 4 bo\'lak ochilgach onTugadi aynan 1 marta', (await p.evaluate(() => window.__blokTugadi)) === 1);
  await p.locator('.sa-sovga').nth(2).click();
  const m = await p.textContent('.sa-dokon-kerak');
  tek('Coin do\'koni: MacBook → «Bu sovg\'a uchun 500 000 coin kerak.»', m.replace(/ /g, ' ') === "Bu sovg'a uchun 500 000 coin kerak.", m);
  await p.locator('.sa-yorliq').nth(0).click(); await p.locator('.sa-ustoz-btn').nth(0).click(); await p.locator('.sa-ustoz-btn').nth(2).click();
  tek('Ustoz bo\'lagi: so\'ralgan savol ✓, joriysi sahnada', (await p.locator('.sa-ustoz-btn.ok').count()) === 1 && (await p.textContent('.sa-ustoz-q')).includes('IT'));
  await ctx.close();
}

// ---------- 8. Tadbirlar: kattalashtirish, ←/→, Esc ----------
{
  const { p, ctx } = await sahifa('k=tadbir&toplam=hakaton&hammasi=1');
  await p.locator('.sa-foto').nth(1).click(); await p.waitForTimeout(250);
  const a = await p.textContent('.sa-oyna-yozuv small');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100);
  const c = await p.textContent('.sa-oyna-yozuv small');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  tek('Tadbirlar: surat ochiladi (2 / 12), → (3 / 12), Esc yopadi', a.replace(/\s/g, '') === '2/12' && c.replace(/\s/g, '') === '3/12' && (await p.locator('.sa-oyna').count()) === 0, a + ' → ' + c);
  await p.locator('button.sa-yozuv').nth(2).click(); await p.waitForTimeout(200);
  tek('Tadbirlar hammasi: yozuv bosilsa to\'plam almashadi (bitiruv: 5 surat)', (await p.locator('.sa-foto').count()) === 5);
  await ctx.close();
}

// ---------- 9. KursYoli: faol prop, bosish ----------
{
  const { p, ctx } = await sahifa('k=yol&faol=bitiruv');
  const on = await p.evaluate(() => [...document.querySelectorAll('.sa-bekat')].findIndex((e) => e.classList.contains('on')));
  tek('KursYoli faol="bitiruv" → 6-bekat ochiq', on === 5 && (await p.textContent('.sa-yol-izoh')).includes('Bitiruv himoyasi'));
  await p.locator('.sa-bekat').nth(2).click(); await p.waitForTimeout(150);
  tek('KursYoli: bekat bosilsa izoh + onTanla(2, "react")', (await p.textContent('.sa-yol-izoh')).includes('React') && tengmi(await p.evaluate(() => window.__yol), [2, 'react']));
  await p.goto(URL0 + '?k=yol&faol=1'); await p.waitForTimeout(300);
  tek('KursYoli faol={1} (indeks) → 2-bekat', (await p.textContent('.sa-yol-izoh')).includes('Sayt va JavaScript'));
  await ctx.close();
}

await b.close();
const ok = natija.filter((x) => x.ok).length;
console.log(`\nSINOV: ${ok}/${natija.length}`);
console.log(xatolar.length ? 'SAHIFA XATOLARI:\n' + xatolar.join('\n') : "sahifa xatosi yo'q");
process.exit(ok === natija.length && !xatolar.length ? 0 : 1);
