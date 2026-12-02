
// ============================================================
//  Darsning rasmi — «Matritsa va kalkulyator» (M51).
//  Matrix: ta'sir (↑) / kuch (→) — to'rt chorak; RiceCalc: to'rt surgich va jonli ball.
// ============================================================
const QUAD = () => [
  { k: 'tez', h: t('Tez yutuq', 'Быстрая победа'), d: t("ta'sir katta · kuch kam — hozir", 'влияние большое · усилий мало — сейчас'), c: T.green, bg: '#E3F5EC', x: 0, y: 0 },
  { k: 'garov', h: t('Katta garov', 'Большая ставка'), d: t("ta'sir katta · kuch katta — qadamlab", 'влияние большое · усилий много — по шагам'), c: T.blue, bg: '#E8F4FB', x: 1, y: 0 },
  { k: 'mayda', h: t('Mayda ish', 'Мелочь'), d: t("ta'sir kam · kuch kam — bo'sh vaqtda", 'влияние малое · усилий мало — между делом'), c: T.yellow, bg: '#FFF8E1', x: 0, y: 1 },
  { k: 'tuzoq', h: t("Vaqt tuzog'i", 'Ловушка времени'), d: t("ta'sir kam · kuch katta — qilmaymiz", 'влияние малое · усилий много — не делаем'), c: T.accent, bg: '#FFF0EB', x: 1, y: 1 },
];
const CSS_RC = `
.mx{position:relative;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px;padding:0 0 22px 26px;height:100%}
.mx .q{border-radius:12px;border:2px solid var(--c);background:var(--bg);padding:8px 10px;transition:all .4s;display:flex;flex-direction:column;gap:4px;min-height:96px}
.mx .q b{font:800 13px/1.1 ${SANS};color:var(--c)}
.mx .q small{font-size:11px;line-height:1.25;color:${T.ink2}}
.mx .q.off{opacity:.25}
.mx .q.on{box-shadow:0 8px 20px rgba(15,17,21,.1);transform:scale(1.02)}
.mx .q .it{font-size:12px;line-height:1.25;background:#fff;border-radius:7px;padding:4px 6px;border:1px solid rgba(0,0,0,.06);animation:mk-up .4s ease both}
.mx .ay{position:absolute;left:0;top:0;bottom:22px;width:20px;display:flex;align-items:center;justify-content:center}
.mx .ay span{transform:rotate(-90deg);white-space:nowrap;font:700 11px/1 ${MONO};color:${T.ink3}}
.mx .ax{position:absolute;left:26px;right:0;bottom:0;text-align:center;font:700 11px/1 ${MONO};color:${T.ink3}}
.rc{background:${T.paper};border:2px solid ${T.ink};border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.rc h5{margin:0;display:flex;justify-content:space-between;align-items:center;font:800 12px/1 ${MONO};letter-spacing:.1em}
.rc .sl{display:grid;grid-template-columns:96px 1fr 50px;gap:8px;align-items:center;transition:opacity .35s}
.rc .sl.off{opacity:.25}
.rc .sl label{font-size:12.5px;line-height:1.15;font-weight:700}
.rc .sl label small{display:block;font-weight:400;color:${T.ink3};font-size:10.5px}
.rc .sl input{width:100%;accent-color:${T.accent}}
.rc .sl output{font:800 15px/1 ${MONO};text-align:right}
.rc .sl.hot output{color:${T.accent}}
.rc .ball{display:flex;align-items:baseline;justify-content:space-between;border-top:2px dashed ${T.line};padding-top:8px}
.rc .ball span{font:700 12px/1.2 ${MONO};color:${T.ink2}}
.rc .ball b{font:900 34px/1 ${SANS};color:${T.ink};transition:color .3s}
.rc .ball b.up{color:${T.green}}.rc .ball b.dn{color:${T.accent}}
.rc .f{font:600 11.5px/1.3 ${MONO};color:${T.ink3}}
.rc .cbtn{border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:3px 8px;font:700 11.5px/1 ${MONO};cursor:pointer;animation:rc-pulse 1.6s ease-in-out infinite}
.rc .cbtn:hover{background:${T.accent};color:#fff}
@keyframes rc-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.rt{width:100%;border-collapse:collapse;font-size:13.5px;background:${T.paper};border-radius:12px;overflow:hidden}
.rt th,.rt td{padding:6px 9px;border-bottom:1px solid #F0F2F5;text-align:right}
.rt th:first-child,.rt td:first-child{text-align:left}
.rt th{font:700 11px/1 ${MONO};color:${T.ink3};text-transform:uppercase;letter-spacing:.06em}
.rt td.b{font-weight:800}
.rt tr.on td{background:#FFF7F3}
.rt tr.dim td{opacity:.3}
.rt td.hot{color:${T.accent};font-weight:800}
.cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.cards3 button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:4px;transition:all .3s;font-family:${SANS}}
.cards3 button b{font-size:15.5px;color:${T.ink}}
.cards3 button span{font-size:12.5px;color:${T.ink2}}
.cards3 button.wow{background:linear-gradient(135deg,#F1EBFE,#E8F4FB);border-color:#C9B8F5}
.cards3 button.sel{border-color:${T.blue};box-shadow:0 0 0 3px rgba(14,127,184,.15);transform:translateY(-6px)}
.cards3 button.off{opacity:.45}
.cards3 button:disabled{cursor:default}
.cards3 .sc{margin-top:6px;font:900 26px/1 ${SANS};animation:mk-up .45s ease both}
.lvl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end}
.lvl>div{border-radius:12px;border:2px solid var(--c);background:var(--bg);padding:9px 11px;transition:opacity .4s}
.lvl>div.off{opacity:.25}
.lvl b{display:block;font:900 24px/1 ${SANS};color:var(--c)}
.lvl small{display:block;font:700 11px/1.3 ${MONO};color:var(--c);margin:3px 0 6px;text-transform:uppercase}
.lvl p{margin:0;font-size:12.5px;line-height:1.35}
.hz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.hz>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;min-height:160px;display:flex;flex-direction:column;gap:6px}
.hz>div.on{border-color:${T.accent}}.hz>div.off{opacity:.35}
.hz h6{margin:0;font:800 13px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase}
.hz .it{font-size:13px;background:${T.bg};border-radius:8px;padding:5px 8px;animation:mk-up .4s ease both}
.hz .mz{margin-top:auto;font-size:11.5px;line-height:1.3;color:${T.green};border-top:1px dashed ${T.line};padding-top:6px}
.bub{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.bub span{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px 14px 14px 3px;padding:7px 11px;font-weight:700;font-size:14px;transition:all .35s}
.vol{display:flex;align-items:flex-end;gap:3px;height:40px}
.vol i{width:10px;border-radius:3px;background:${T.accent};transition:height .4s}
.quote{margin-top:10px;border-left:3px solid ${T.purple};background:#F7F3FF;border-radius:0 12px 12px 0;padding:9px 12px;font-size:14px;line-height:1.45;animation:mk-up .45s ease both}
.jobc{margin-bottom:0}
`;
function useCssRc() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-rc', CSS_RC], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// items: { [quadKey]: [matn] }; on — yonib turgan chorak(lar)
function Matrix({ on = [], items = {}, h = 280 }) {
  return <div style={{ height: h }}><div className="mx">
    {QUAD().map((q) => <div key={q.k} className={'q' + (on.length && !on.includes(q.k) ? ' off' : '') + (on.includes(q.k) ? ' on' : '')} style={{ '--c': q.c, '--bg': q.bg }}>
      <b>{q.h}</b><small>{q.d}</small>{(items[q.k] || []).map((x) => <span key={x} className="it">{x}</span>)}
    </div>)}
    <div className="ay"><span>{t("og'riqqa ta'sir ↑", 'влияние на боль ↑')}</span></div>
    <div className="ax">{t('kuch: haftalar →', 'усилия: недели →')}</div>
  </div></div>;
}
// RICE kalkulyatori: v — {r,i,c,e}; set — (key, val) yoki null (faqat ko'rsatish); show — yonadigan surgichlar; hot — urg'u; base — solishtirish uchun eski ball; act — surgich yonidagi tugma
const SL = () => [
  { k: 'r', n: t('Qamrov', 'Охват'), u: t('odam / oy', 'чел. / мес.'), min: 0, max: 400, step: 10 },
  { k: 'i', n: t("Ta'sir", 'Влияние'), u: '0,5 … 3', min: 0.5, max: 3, step: 0.5 },
  { k: 'c', n: t('Ishonch', 'Уверенность'), u: '0,5 · 0,8 · 1,0', min: 0.5, max: 1, step: 0.1 },
  { k: 'e', n: t('Kuch', 'Усилия'), u: t('odam-hafta', 'чел.-нед.'), min: 0.5, max: 10, step: 0.5 },
];
function RiceCalc({ name, v, set, show = ['r', 'i', 'c', 'e'], hot, base, act }) {
  const ball = rice(v);
  return <div className="rc">
    <h5>{t('RICE KALKULYATORI', 'КАЛЬКУЛЯТОР RICE')}<span style={{ fontFamily: SANS, letterSpacing: 0, fontSize: 13, fontWeight: 700 }}>{name}</span></h5>
    {SL().map((s) => <div key={s.k} className={'sl' + (show.includes(s.k) ? '' : ' off') + (hot === s.k ? ' hot' : '')}>
      <label>{s.n}<small>{s.u}</small></label>
      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><input type="range" min={s.min} max={s.max} step={s.step} value={v[s.k]} disabled={!set} onChange={(e) => set && set(s.k, Number(e.target.value))} />{act && act.k === s.k ? act.node : null}</span>
      <output>{s.k === 'c' ? fmtC(v.c) : fmt(v[s.k])}</output>
    </div>)}
    <div className="f">{fmt(v.r)} × {fmt(v.i)} × {fmtC(v.c)} ÷ {fmt(v.e)}</div>
    <div className="ball"><span>RICE</span><b className={base == null ? '' : ball > base ? 'up' : ball < base ? 'dn' : ''}>{fmt(ball)}</b></div>
  </div>;
}
// CustDev'dagi CSS_PM2 nusxasi (pm-cards3, pm-tbl2, pm-err, pm-qa…) — 1-dars uchun alohida id bilan
const CSS_M1B = `
.pm-dots{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pm-dots i{width:13px;height:13px;border-radius:50%;background:${T.line};transition:background .4s}
.pm-dots i.r{background:${T.accent}}
.pm-dotcap{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-top:10px;font-size:14px;color:${T.ink2}}
.pm-dotcap b{font-size:30px;line-height:1;color:${T.accent};font-weight:800}
.pm-path{display:flex;align-items:stretch;gap:8px;margin-top:12px}
.pm-path>div{flex:1 1 0;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.3;transition:all .35s}
.pm-path>div b{display:block;font-size:14px;margin-bottom:2px}
.pm-path>div span{color:${T.ink3}}
.pm-path>i{align-self:center;color:${T.ink3};font-style:normal}
.pm-path>div.pm-skip{opacity:.35;border-style:dashed}
.pm-path>div.pm-ok{border-color:${T.green};background:#E3F5EC}
.pm-path>div.pm-bad{border-color:${T.accent};background:#FFF0EB}
.pm-pair2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pm-pair2>div{border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4;border:1.5px solid ${T.line};background:${T.paper}}
.pm-pair2 b{display:block;font-size:12px;font-family:${MONO};letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px}
.pm-pair2 .g{border-color:${T.green};background:#E3F5EC}.pm-pair2 .g b{color:${T.green}}
.pm-pair2 .r{border-color:#F3B9A6;background:#FFF0EB}.pm-pair2 .r b{color:${T.accent}}
.pm-tbl2{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:10px;background:${T.paper};border-radius:12px;overflow:hidden}
.pm-tbl2 td,.pm-tbl2 th{padding:7px 10px;border-bottom:1px solid #F0F2F5;text-align:left;vertical-align:top}
.pm-tbl2 th{font:600 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3};padding-top:10px}
.pm-tbl2 tr{transition:opacity .35s}
.pm-tbl2 tr.dim{opacity:.25}
.pm-tbl2 .r{color:${T.accent};font-weight:600}.pm-tbl2 .g{color:${T.green};font-weight:600}
.pm-stairs{position:relative;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 16px 16px}
.pm-stair{display:grid;grid-template-columns:190px minmax(0,1fr);gap:12px;align-items:start;margin-top:12px;transition:opacity .4s}
.pm-stair .w{font:700 12px/1.3 ${MONO};color:${T.ink3};padding-top:9px}
.pm-stair .w em{display:block;font-style:normal;color:${T.accent}}
.pm-stair .bb{background:#F0F2F5;border-radius:12px;padding:10px 14px;font-size:15.5px;line-height:1.4}
.pm-stair.pain .bb{background:#FFF0EB;color:#9A2E12;font-weight:600;box-shadow:0 0 0 2px #F3B9A6}
.pm-stair.surf .bb{text-decoration:line-through;text-decoration-color:${T.ink3};color:${T.ink3}}
.pm-stair.off{opacity:0}
.pm-four{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pm-four>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4;transition:all .35s}
.pm-four>div b{display:block;font-size:14.5px;margin-bottom:3px;color:${T.accent}}
.pm-four>div span{color:${T.ink3};font-size:12.5px}
.pm-pause{display:flex;align-items:center;gap:12px;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px}
.pm-pause .bar{flex:1;height:10px;border-radius:999px;background:${T.line};overflow:hidden}
.pm-pause .bar i{display:block;height:100%;background:${T.green};animation:pm-fill 3s linear both}
@keyframes pm-fill{from{width:0}to{width:100%}}
@media (prefers-reduced-motion:reduce){.pm-pause .bar i{animation:none;width:100%}}
.pm-verbs{display:flex;gap:10px;margin-top:10px}
.pm-verbs>div{flex:1;text-align:center;background:${T.ink};color:#fff;border-radius:12px;padding:12px 8px;font-weight:700;font-size:16px}
.pm-cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.pm-cards3>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.4;transition:all .35s}
.pm-cards3>div.on{border-color:${T.accent};box-shadow:0 6px 18px rgba(226,69,31,.10)}
.pm-cards3>div.dim{opacity:.45}
.pm-cards3 .lv{font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.accent}}
.pm-cards3 h4{margin:6px 0 4px;font-size:15px;line-height:1.3}
.pm-cards3 .n{font-size:12px;color:${T.ink3}}
.pm-cards3 ul{margin:6px 0 0;padding-left:16px;color:${T.ink2}}
.pm-err{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.pm-err>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.35;transition:all .35s}
.pm-err>div.on{border-color:${T.accent}}
.pm-err>div.dim{opacity:.35}
.pm-err b{display:block;font-size:13.5px;margin-bottom:3px}
.pm-err .w{color:${T.ink3};font-size:12px}
.pm-err .s{display:block;margin-top:5px;color:${T.green};font-weight:600}
.pm-qa{margin-top:10px;display:grid;gap:6px}
.pm-qa details{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 12px;font-size:13.5px}
.pm-qa summary{cursor:pointer;font-weight:600}
.pm-qa p{margin:6px 0 2px;color:${T.ink2}}
.pm-ai{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pm-ai>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.45}
.pm-ai b{display:block;margin-bottom:6px}
.pm-ai .wait{margin-top:10px;border:1.5px dashed #C9B8F5;background:#F5F0FF;color:#5B2FC4;border-radius:10px;padding:10px 12px;font-weight:600}
@media (max-height:760px){.pm-stair{margin-top:6px}.pm-stair .bb{padding:7px 10px;font-size:13.5px}.pm-cards3>div{padding:10px 12px}.pm-err>div{padding:7px 9px}}
`;
