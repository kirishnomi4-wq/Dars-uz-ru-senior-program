
// ============================================================
//  Darsning rasmi — «Uch daqiqalik tasma» (M51): 0:00 → 3:00, olti bo'lak (kengligi — vaqtiga mos), ostida manba-dars.
//  on — yonib turgan bo'laklar; src — manba-darslar ko'rinsinmi; fill — bo'lak ichidagi matn (Haftalik hisobot pitchi)
// ============================================================
const CSS_PT = `
.belt{width:100%}
.belt .row{display:flex;gap:3px;height:62px}
.belt .sg{position:relative;border-radius:10px;background:var(--bg);border:2px solid var(--c);padding:6px 8px;overflow:hidden;transition:all .4s;display:flex;flex-direction:column;justify-content:space-between}
.belt .sg b{font:800 12.5px/1.1 ${SANS};color:var(--c)}
.belt .sg small{font:700 10px/1 ${MONO};color:${T.ink3}}
.belt .sg.off{opacity:.22}
.belt .sg.hot{box-shadow:0 8px 18px rgba(15,17,21,.14);transform:translateY(-3px)}
.belt .sg.bad{background:#FFF0EB;border-color:${T.accent};border-style:dashed}
.belt .tk{display:flex;justify-content:space-between;font:700 10.5px/1 ${MONO};color:${T.ink3};margin-top:4px}
.belt .src{display:flex;gap:3px;margin-top:6px}
.belt .src span{font:700 10.5px/1.2 ${MONO};color:var(--c);text-align:center;border-top:2px solid var(--c);padding-top:4px;transition:opacity .35s}
.belt .fl{display:flex;gap:3px;margin-top:6px}
.belt .fl span{font-size:11.5px;line-height:1.35;background:${T.paper};border:1px solid ${T.line};border-radius:8px;padding:5px 6px;transition:opacity .35s}
.three3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.three3>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.three3>div.on{border-color:var(--c);box-shadow:0 8px 18px rgba(15,17,21,.08)}.three3>div.off{opacity:.3}
.three3 h6{margin:0 0 6px;font:800 13px/1.2 ${SANS};color:var(--c)}
.three3 p{margin:0;font-size:13px;line-height:1.4;color:${T.ink2}}
.stage{position:relative;background:linear-gradient(180deg,#1E2430,#0F1115);border-radius:16px;padding:14px;color:#fff;min-height:118px}
.stage .scr{background:#2B3342;border-radius:8px;padding:10px 12px;font-size:14px;line-height:1.4;min-height:52px}
.stage .mic{position:absolute;right:16px;bottom:12px;width:10px;height:26px;border-radius:5px;background:#8A90A2}
.stage .seats{display:flex;gap:6px;margin-top:10px}
.stage .seats i{width:16px;height:16px;border-radius:50%;background:#4B5162}
.opens{display:grid;gap:8px;margin-top:10px}
.opens button{display:flex;gap:10px;align-items:flex-start;text-align:left;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 12px;font:600 14px/1.35 ${SANS};color:${T.ink};cursor:pointer;transition:all .25s}
.opens button:hover:not(:disabled){border-color:${T.ink}}
.opens button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.opens button.sel{border-color:${T.blue};background:#E8F4FB}.opens button.sel .l{background:${T.blue};color:#fff}
.opens button.off{opacity:.4}.opens button:disabled{cursor:default}
.opens button.win{border-color:${T.green};background:#F3FBF7}
.tmpl{background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:5px}
.tmpl .p{display:flex;gap:8px;align-items:baseline;border-radius:8px;padding:4px 8px;transition:opacity .35s}
.tmpl .p i{font:700 11px/1.3 ${MONO};font-style:normal;min-width:110px;color:var(--c)}
.tmpl .p span{font-size:13.5px}
.tmpl .p.off{opacity:.2}
.phone3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.phone3>div{border:3px solid ${T.ink};border-radius:20px;padding:14px 10px 10px;background:${T.paper};min-height:150px;transition:all .4s;position:relative}
.phone3>div.off{opacity:.25}
.phone3>div.on{border-color:${T.green};box-shadow:0 0 0 4px rgba(18,128,90,.15)}
.phone3 h6{margin:0 0 6px;font:800 11px/1 ${MONO};color:${T.ink3};letter-spacing:.06em}
.phone3 .m{background:${T.bg};border-radius:8px;padding:7px 8px;font-size:12.5px;line-height:1.35}
.slot5{display:flex;gap:3px;height:54px}
.slot5>div{border-radius:9px;padding:6px 8px;display:flex;flex-direction:column;justify-content:center;transition:all .4s;color:#fff}
.slot5>div b{font:800 12.5px/1.1 ${SANS}}
.slot5>div small{font:700 10.5px/1 ${MONO};opacity:.85}
.slot5>div.off{opacity:.2}
.pp2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pp2>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.pp2>div.on{border-color:${T.accent}}.pp2>div.off{opacity:.3}
.pp2 h6{margin:0 0 6px;font:800 11.5px/1 ${MONO};letter-spacing:.08em;color:${T.ink2}}
.pp2 .q{background:#FFF0EB;color:#9A2E12;border-radius:12px 12px 12px 3px;padding:6px 9px;font-weight:700;font-size:13px;display:inline-block;margin:3px 4px 0 0}
.pp2 .g{background:#E3F5EC;color:#0B5C40;border-radius:12px 12px 12px 3px;padding:6px 9px;font-weight:700;font-size:13px}
.pt-x{display:inline-flex;gap:6px;align-items:center;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:6px 12px;font:700 13px/1 ${SANS};cursor:pointer;animation:pt-pulse 1.6s ease-in-out infinite}
.pt-x:hover{background:${T.accent};color:#fff}
@keyframes pt-pulse{0%,100%{opacity:1}50%{opacity:.45}}
`;
function useCssPt() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-pt', CSS_PT], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
const ALL6 = [0, 1, 2, 3, 4, 5];
function Belt({ on = ALL6, hot = [], src, fill, bad }) {
  const B = BELT();
  return <div className="belt">
    <div className="row">{B.map((s, i) => <div key={s.k} className={'sg' + (on.includes(i) ? '' : ' off') + (hot.includes(i) ? ' hot' : '') + (bad === i ? ' bad' : '')} style={{ flex: `${s.b - s.a} 1 0`, '--c': bad === i ? T.accent : s.c, '--bg': '#fff' }}><b>{bad === i ? t('Funksiyalar', 'Функции') : s.n}</b><small>{mmss(s.a)}–{mmss(s.b)}</small></div>)}</div>
    <div className="tk"><span>0:00</span><span>1:00</span><span>2:00</span><span>3:00</span></div>
    {fill ? <div className="fl">{B.map((s, i) => <span key={s.k} style={{ flex: `${s.b - s.a} 1 0`, opacity: on.includes(i) ? 1 : 0.2 }}>{fill[i]}</span>)}</div> : null}
    {src ? <div className="src">{B.map((s, i) => <span key={s.k} style={{ flex: `${s.b - s.a} 1 0`, '--c': s.c, opacity: on.includes(i) ? 1 : 0.2 }}>{s.src}</span>)}</div> : null}
  </div>;
}
const HH_FILL = () => [t("kecha 21:00 — beshta ota-ona yozdi", 'вчера 21:00 — написали пять родителей'), t('har juma bitta link', 'каждую пятницу одна ссылка'), t('3 intervyu · ochilgan ÷ yuborilgan', '3 интервью · открыто ÷ отправлено'), t("markaz — ushlab qolish", 'центр — удержание'), t('juma 18:00 → hisobot → ish linki', 'пятница 18:00 → отчёт → ссылка на работу'), t('2 guruh — sinovga!', '2 группы — в тест!')];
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
