// PM darsi: har ekranni qadamma-qadam suratga oladi va toshishni o'lchaydi (sahna-qadam.mjs asosida, F-1201-20).
// Act: 1-ekranda birinchi savol kartasi (.pm-qbtn), 12-ekranda «G'oyani aytish» (.pm-act); trenajyorda voqea savoli tanlanadi
// (MOD=xato bo'lsa — avval bo'sh savol); tekshiruvlarda to'g'ri javob bosiladi (TOGRI=1).
// Ishlatish: OUT=<papka> DARS=pm-custdev node dev/surat-pm.mjs 1280x720 0 [1 …]   (raqamlar — ekran indeksi, noldan)
import { chromium, webkit } from '/home/kali/Desktop/internetLesson/node_modules/playwright-core/index.mjs';
// 02.12: BRAUZER=webkit — Safari dvigateli (memory safari-webkit-sinov: har dars Chrome VA WebKit'da); checkVisibility yo'q bo'lsa — ko'rinadi deb olinadi
const [size, ...idxs] = process.argv.slice(2); const [W, H] = size.split('x').map(Number);
const D = process.env.DARS || 'pm-custdev', ru = process.env.TIL === 'ru', OUT = process.env.OUT;
const WK = process.env.BRAUZER === 'webkit';
const b = WK ? await webkit.launch({ headless: true }) : await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
for (const ii of idxs) {
  const i = Number(ii);
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message.slice(0, 140))); p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 140)); });
  await p.goto(`${process.env.BASE || 'http://localhost:5333'}/mentor-kurs.html?dars=${D}&s=${i}${ru ? '&lang=ru' : ''}`, { waitUntil: 'load' });
  await p.waitForSelector('.mk-stage', { timeout: 30000 }); await p.waitForTimeout(500);
  // ovozni o'chiramiz — qadamlar «Keyingi qadam» bilan
  const mute = await p.$('.mk-audio button'); if (mute) await mute.click().catch(() => {});
  const meas = () => p.evaluate(() => { const out = []; const st = document.querySelector('.mk-stage'); if (st && st.scrollHeight > st.clientHeight + 2) out.push(['stage', st.scrollHeight - st.clientHeight]);
    for (const el of document.querySelectorAll('.mk-body, .mk-body *')) { const cs = getComputedStyle(el); const d = el.scrollHeight - el.clientHeight;
      // 02.12 04:50: «QUTI» — overflow ko'rinadigan blokdan ichidagisi chiqib ketsa (Prioritet 11: matritsa 130 px qutidan 90 px chiqib, xulosa ustiga tushgan edi)
      // transform (N1Fit masshtabi) scrollHeight'ni aldaydi — ichidagilarning ekrandagi haqiqiy pastki chegarasi bilan tasdiqlanadi; ko'rinmas (opacity 0 — keyingi qadamda ochiladigan) va SVG qutisining bo'sh maydoni hisoblanmaydi
      const realOver = () => { const bt = el.getBoundingClientRect().bottom; let mx = -1e9; for (const c of el.querySelectorAll('*')) { const r = c.getBoundingClientRect(); if (r.height > 0 && c.tagName.toLowerCase() !== 'svg' && (!c.checkVisibility || c.checkVisibility({ opacityProperty: true, visibilityProperty: true }))) mx = Math.max(mx, r.bottom); } return Math.round(mx - bt); };
      if (cs.overflowY === 'visible') { if (el.clientHeight > 20 && d > 4 && cs.display !== 'inline' && realOver() > 4) out.push(['QUTI ' + (String(el.className).split(' ')[0] || el.tagName + '[' + (el.getAttribute('style') || '').slice(0, 24) + ']'), d]); continue; }
      if (!/auto|scroll/.test(cs.overflowY)) continue; if (d > 2) out.push([String(el.className).split(' ')[0] || el.tagName, d]); }
    // 02.12 05:20: «MAYDA» — sahnadagi ko'rinadigan matnning ekrandagi o'lchami (shrift × N1Fit masshtabi) < 10 px (JTBD 6: 0,62 masshtabda ~9 px edi). Toshish emas — alohida ustun.
    let small = 0, minPx = 99; const ex = [];
    for (const el of document.querySelectorAll('.mk-scene *')) { if (el.closest('svg') || !el.offsetWidth) continue; if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
      if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue; let op = 1; for (let a = el; a && a !== document.body; a = a.parentElement) op *= Number(getComputedStyle(a).opacity); if (op < 0.6) continue;
      const px = parseFloat(getComputedStyle(el).fontSize) * (el.getBoundingClientRect().width / el.offsetWidth); if (px < 10) { small++; if (ex.length < 2) ex.push(el.textContent.trim().slice(0, 18)); } minPx = Math.min(minPx, px); }
    // 02.12 07:05: «ENI» — ko'rinadigan matn ekranning o'ng chetidan chiqsa (390 px: Mahsulot 5 variantlari kesilgan edi)
    let wide = 0; const wx = []; const VW = window.innerWidth;
    for (const el of document.querySelectorAll('.mk-body *')) { if (el.closest('svg') || !el.offsetWidth) continue; if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
      if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue; const r = el.getBoundingClientRect(); if (r.right > VW + 2 && r.left < VW) { wide++; if (wx.length < 2) wx.push(el.textContent.trim().slice(0, 18)); } }
    const d = [...document.querySelectorAll('.mk-dots i')]; return { wide, wx, on: d.findIndex((x) => x.classList.contains('on')), n: d.length, o: out.sort((a, b) => b[1] - a[1]).slice(0, 3), small, minPx: Math.round(minPx * 10) / 10, ex }; });
  let k = 0;
  const shot = async (tag) => { const m = await meas(); console.log([D + (ru ? '-ru' : '') + (WK ? '-wk' : ''), i + 1, tag, 'qadam ' + (m.on + 1) + '/' + m.n, m.o.length ? 'TOSHDI ' + m.o.map((x) => x.join(':')).join(' ') : '0', m.small ? 'MAYDA ' + m.small + ' min ' + m.minPx + 'px ' + JSON.stringify(m.ex) : '', m.wide ? 'ENI ' + m.wide + ' ' + JSON.stringify(m.wx) : ''].join('\t')); if (OUT) await p.screenshot({ path: `${OUT}/${D}-${String(i + 1).padStart(2, '0')}-${W}${ru ? '-ru' : ''}${WK ? '-wk' : ''}-${String(++k).padStart(2, '0')}-${tag}.png` }); return m; };
  await shot('kirish');
  for (let t = 0; t < 40; t++) {
    // tekshiruvlar: to'g'ri javob (mk-opt) / satr (pmx-ln) — birinchi bosishda xato ham ko'rsatiladi
    const opts = await p.$$('.mk-opt:not([disabled])');
    if (opts.length) { for (const o of opts) { await o.click().catch(() => {}); await p.waitForTimeout(250); if (await p.$('.mk-opt.ok')) break; } await p.waitForTimeout(500); await shot('javob'); break; }
    const lns = await p.$$('.pmx-ln:not([disabled])');
    if (lns.length) { for (const o of lns) { await o.click().catch(() => {}); await p.waitForTimeout(200); } await p.waitForTimeout(500); await shot('javob'); break; }
    // 1-dars: g'oya kartasi (.ideas button) va «✕ Olib tashlash» (.zj-x)
    const idea = await p.$('.ideas button:not([disabled])'); if (idea) { await idea.click().catch(() => {}); await p.waitForTimeout(500); await shot('act'); continue; }
    const zx = await p.$('.zj-x, .tr-x, .jb-x, .kb-x, .rc .cbtn, .cr .del, .ph.pick, .sheet .del, .cards2 button:not([disabled]), .frac2 .del, .os-x, .pt-x, .opens button:not([disabled])'); if (zx) { await zx.click().catch(() => {}); await p.waitForTimeout(600); await shot('act'); continue; }
    // Saralash / zanjir yig'ish: karta → har ustun/bo'g'in sinab ko'riladi (birinchi xato ham suratga tushadi)
    if (await p.$('.pms-card')) {
      let first = true;
      for (let g = 0; g < 30 && await p.$('.pms-card'); g++) {
        const cards = await p.$$('.pms-card'); let placed = false;
        for (const c of cards) {
          const n0 = (await p.$$('.pms-card')).length;
          await c.click().catch(() => {}); await p.waitForTimeout(120);
          const tg = await p.$$('.pms-col, .pmc-slot:not(.full)');
          for (const x of tg) {
            await x.click().catch(() => {}); await p.waitForTimeout(160);
            if (first && await p.$('.pms-why')) { await shot('xato'); first = false; }
            if ((await p.$$('.pms-card')).length < n0) { placed = true; break; }
            if (!(await p.$('.pms-card.sel'))) await c.click().catch(() => {});
          }
          if (placed) break;
        }
        if (!placed) break;
      }
      await p.waitForTimeout(500); await shot('javob');
      continue;
    }
    const act = await p.$('.pm-act'); if (act) { await act.click().catch(() => {}); await p.waitForTimeout(500); await shot('act'); continue; }
    const qb = await p.$$('.pm-qbtn:not([disabled])');
    if (qb.length) {
      // trenajyor: avval bo'sh savol (bitta), keyin voqea savoli — matnga qarab emas, natijaga qarab (yozuvdagi fakt soni o'sdimi)
      const before = await p.$$eval('.pm-row.on', (x) => x.length).catch(() => 0);
      await qb[0].click().catch(() => {}); await p.waitForTimeout(450); await shot('tanlov');
      let after = await p.$$eval('.pm-row.on', (x) => x.length).catch(() => 0);
      for (let r = 1; after === before && r < 3; r++) { const q2 = await p.$$('.pm-qbtn:not([disabled])'); if (!q2.length) break; await q2[0].click().catch(() => {}); await p.waitForTimeout(450); after = await p.$$eval('.pm-row.on', (x) => x.length).catch(() => 0); }
      continue;
    }
    const m = await meas();
    if (m.n > 0 && m.on === m.n - 1) { await shot('oxiri'); break; }
    const man = await p.$('button:text-matches("^(Keyingi qadam|Следующий шаг)")');
    if (man) { await man.click().catch(() => {}); await p.waitForTimeout(600); await shot('q'); } else { await p.waitForTimeout(600); if (t > 30) break; }
  }
  if (errs.length) console.log('XATO', i + 1, errs.join(' | '));
  await p.close();
}
await b.close();
