// PM mentor darsini boshidan oxirigacha o'tadi (F-1201-20): muqova → har ekran (act, tekshiruv, saralash, zanjir, amaliyot + isbot,
// yakuniy sinov — to'g'ri javoblar MDT'dan) → «Darsni yakunlash» → window.__onFinished. Natija: passed, practiceDone, ball.
// Ishlatish: node dev/oqim-pm.mjs pm-mahsulot [pm-ishi …]   (BASE=http://localhost:5333)
import { chromium } from '/home/kali/Desktop/internetLesson/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const ROOT = '/home/kali/Desktop/internetLesson';
const PROOF = {
  'pm-custdev': ['Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O\'sha kuni nima bo\'ldi?'],
  'pm-mahsulot': ['Ota-ona kechqurun farzandi qanday o\'qiyotganini bilolmay xavotir oladi'],
  'pm-ishi': ['hisobot olgan oilalardan keyingi oyga to\'laganlar ulushi'],
  'pm-jtbd': ['Qachon ota-onalar kechqurun yozsa, men daqiqalarda javob bermoqchiman, toki kechim o\'zimniki bo\'lsin'],
  'pm-mvp': ['3'], 'pm-prioritet': ['80', '160'], 'pm-story': ['5'], 'pm-prd': ['3'],
  'pm-metrika': ['70', 'ochilgan ÷ yuborilgan · hafta'], 'pm-osish': ['55 % → 70 %'], 'pm-pitch': ['170'],
};
const finalOf = (d) => {
  const s = fs.readFileSync(`${ROOT}/src/mentor-kurs/${d}/parts/03-matn.gen.jsx`, 'utf8');
  const j = JSON.parse(s.slice(s.indexOf('const MDT = ') + 12, s.lastIndexOf('};') + 1));
  const k = Object.keys(j).find((x) => j[x].type === 'Screen27');
  return j[k].final.map((q) => q.c);
};
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
for (const D of process.argv.slice(2)) {
  const FIN = finalOf(D); let proofs = [...(PROOF[D] || [])];
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message.slice(0, 160)));
  await p.goto(`${process.env.BASE || 'http://localhost:5333'}/mentor-kurs.html?dars=${D}`, { waitUntil: 'load' });
  await p.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.includes('mentor')) localStorage.removeItem(k); });
  await p.reload({ waitUntil: 'load' });
  await p.waitForSelector('text=Boshlash', { timeout: 30000 }); await p.click('text=Boshlash');
  await p.waitForSelector('.mk-stage', { timeout: 30000 });
  const mute = await p.$('.mk-audio button'); if (mute) await mute.click().catch(() => {});
  const clickText = async (re) => p.evaluate((src) => { const r = new RegExp(src); const btn = [...document.querySelectorAll('button')].find((x) => r.test(x.textContent.trim()) && !x.disabled); if (btn) { btn.click(); return true; } return false; }, re.source);
  let last = '', same = 0, log = [];
  for (let step = 0; step < 900; step++) {
    if (await p.evaluate(() => !!window.__onFinished)) break;
    const hdr = await p.evaluate(() => { const m = document.body.innerText.match(/(\d\d) \/ (\d\d)/); return m ? m[0] : ''; });
    if (hdr === last) same++; else { same = 0; last = hdr; log.push(hdr); }
    if (same > 120) { console.log(D, 'QOTDI', hdr, JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('button')].map((x) => (x.disabled ? '[x]' : '') + x.className + ':' + x.textContent.trim().slice(0, 30))))); await p.screenshot({ path: '/tmp/claude-1000/-home-kali-Desktop-internetLesson/6c8afcba-77f3-4629-84d2-9c32c6812a0c/scratchpad/qotdi.png' }); break; }
    // yakuniy sinov
    const fin = await p.evaluate(() => { const e = [...document.querySelectorAll('.mk-eyebrow')].map((x) => x.textContent).find((x) => /O'z-sinov · \d+ \/ \d+/.test(x)); return e ? Number(e.match(/· (\d+) \//)[1]) : 0; });
    if (fin) {
      const opts = await p.$$('.mk-opt:not([disabled])');
      if (opts.length) { await opts[FIN[fin - 1]].click(); await p.waitForTimeout(150); }
      if (await clickText(/^(Keyingi savol|Natijani ko'rish)/)) { await p.waitForTimeout(150); continue; }
    }
    // tekshiruv (MCRetry): to'g'risi topilguncha
    const opts = await p.$$('.mk-opt:not([disabled])');
    if (opts.length && !(await p.$('.mk-opt.ok'))) { for (const o of opts) { await o.click().catch(() => {}); await p.waitForTimeout(120); if (await p.$('.mk-opt.ok')) break; } continue; }
    // satr bosiladigan tekshiruvlar
    const lns = await p.$$('button.pmx-ln:not([disabled])');
    if (lns.length) { for (const o of lns) { await o.click().catch(() => {}); await p.waitForTimeout(80); } continue; }
    // saralash / zanjir
    if (await p.$('.pms-card')) {
      for (let g = 0; g < 30 && await p.$('.pms-card'); g++) {
        const cards = await p.$$('.pms-card'); let placed = false;
        for (const c of cards) {
          const n0 = (await p.$$('.pms-card')).length;
          await c.click().catch(() => {}); await p.waitForTimeout(60);
          for (const x of await p.$$('.pms-col, .pmc-slot:not(.full)')) { await x.click().catch(() => {}); await p.waitForTimeout(60); if ((await p.$$('.pms-card')).length < n0) { placed = true; break; } if (!(await p.$('.pms-card.sel'))) await c.click().catch(() => {}); }
          if (placed) break;
        }
        if (!placed) break;
      }
      continue;
    }
    // amaliyot: katakchalar + isbot
    const boxes = await p.$$('input[type=checkbox]:not(:checked)');
    if (boxes.length) { for (const x of boxes) await x.click().catch(() => {}); await p.waitForTimeout(100); }
    const inp = await p.$('input.mk-input, .mk-light input');
    if (inp && !(await inp.inputValue())) { await inp.fill(proofs.shift() || '1'); await p.waitForTimeout(150); }
    // act tugmalari (1-ekran tanlovlari va «xato qilib ko'ramiz»)
    const act = await p.$('.ideas button:not([disabled]), .opens button:not([disabled]), .cards2 button:not([disabled]), .cards3 button:not([disabled]), .ph.pick, .zj-x, .tr-x, .jb-x, .kb-x, .rc .cbtn, .cr .del, .sheet .del, .frac2 .del, .os-x, .pt-x, .pm-act, .pm-qbtn:not([disabled])');
    if (act) { await act.click().catch(() => {}); await p.waitForTimeout(150); continue; }
    if (await clickText(/^Tayyor/)) { await p.waitForTimeout(100); continue; }
    const ready = await p.evaluate(() => { const btn = [...document.querySelectorAll('button.mk-btn.ready')].find((x) => /^(Darsni yakunlash|Davom)/.test(x.textContent.trim()) && !x.disabled); if (btn) { btn.click(); return true; } return false; });
    if (ready) { await p.waitForTimeout(300); continue; }
    if (await clickText(/^Keyingi qadam/)) { await p.waitForTimeout(550); continue; }
    if (await clickText(/^(Darsni yakunlash|Davom)/)) { await p.waitForTimeout(200); continue; }
    await p.waitForTimeout(200);
  }
  const r = await p.evaluate(() => window.__onFinished || null);
  console.log([D, r ? `passed=${r.passed} practice=${r.practiceDone} ball=${r.correctAnswers}/${r.totalQuestions} checks=${r.checks.length}` : 'onFinished YO\'Q', 'ekranlar ' + log.length, errs.length ? 'XATO ' + errs.join(' | ') : 'xatosiz'].join('\t'));
  await p.close();
}
await b.close();
