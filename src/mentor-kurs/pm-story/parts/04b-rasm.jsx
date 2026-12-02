
// ============================================================
//  Darsning rasmi — «Bitta gap — to'rt ekran» (M51). To'rt telefon chizmasi, qiymatlar shartli (namuna).
//  A jadval · B o'sish grafigi · C «darsda nima qildik» lentasi (suratlar) · D svetofor; holatlar: in · on · out (chiqib ketdi) · win (qoldi)
// ============================================================
const PH = () => [
  { k: 'table', n: t('A · baholar jadvali', 'A · таблица оценок') },
  { k: 'chart', n: t("B · o'sish grafigi", 'B · график роста') },
  { k: 'feed', n: t('C · haftalik lenta', 'C · лента недели') },
  { k: 'light', n: t('D · svetofor', 'D · светофор') },
];
function PhoneBody({ k }) {
  if (k === 'table') return <div className="pb-tb">{[['Du', '5', '✓'], ['Se', '4', '✓'], ['Ch', '5', '—'], ['Pa', '5', '✓'], ['Ju', '4', '✓']].map((r) => <div key={r[0]}>{r.map((c, i) => <span key={i}>{c}</span>)}</div>)}<em>{t('ilovaga kiring', 'войдите в приложение')}</em></div>;
  if (k === 'chart') return <svg viewBox="0 0 120 90" className="pb-ch"><path d="M8 80 L8 8 M8 80 L114 80" stroke="#C9CED8" strokeWidth="1.5" /><polyline points="10,70 30,62 50,58 70,44 90,36 110,20" fill="none" stroke="#0E7FB8" strokeWidth="3" /><circle cx="110" cy="20" r="4" fill="#0E7FB8" /></svg>;
  if (k === 'feed') return <div className="pb-fd">{[['#F2B8C6', t('Davomat 3/3', 'Посещаемость 3/3')], ['#A7D8F0', t('Vazifa 2/2', 'Задания 2/2')], ['#B8E3CC', t('Ish: o\'yin ▸', 'Работа: игра ▸')]].map(([c, x]) => <div key={x}><i style={{ background: c }} /><span>{x}</span></div>)}</div>;
  return <div className="pb-lt"><i style={{ background: '#E3E6EC' }} /><i style={{ background: '#E3E6EC' }} /><i style={{ background: '#3FB37F', boxShadow: '0 0 0 6px rgba(18,128,90,.18)' }} /><span>{t('hammasi yaxshi', 'всё хорошо')}</span></div>;
}
const CSS_PH = `
.phs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding-top:10px}
.ph{position:relative;border:3px solid ${T.ink};border-radius:22px;background:${T.paper};padding:16px 9px 10px;min-height:208px;display:flex;flex-direction:column;gap:6px;transition:all .5s ease;cursor:default}
.ph:before{content:'';position:absolute;top:6px;left:50%;width:34px;height:5px;border-radius:3px;background:${T.ink};transform:translateX(-50%)}
.ph b{font:700 10.5px/1.2 ${MONO};color:${T.ink2};text-align:center}
.ph.on{border-color:${T.blue};box-shadow:0 0 0 4px rgba(14,127,184,.18);transform:translateY(-6px)}
.ph.out{opacity:.16;transform:scale(.92);filter:grayscale(1)}
.ph.win{border-color:${T.green};box-shadow:0 0 0 5px rgba(18,128,90,.18)}
.ph.pick{cursor:pointer}.ph.pick:hover{transform:translateY(-4px)}
.ph .stamp{position:absolute;right:-6px;top:-10px;background:${T.green};color:#fff;border-radius:999px;padding:3px 8px;font:800 11px/1 ${MONO}}
.pb-tb{display:flex;flex-direction:column;gap:3px;font:600 11px/1 ${MONO}}
.pb-tb>div{display:grid;grid-template-columns:1fr 1fr 1fr;background:${T.bg};border-radius:5px;padding:5px 6px}
.pb-tb em{margin-top:4px;font-style:normal;font-size:10px;color:${T.accent};text-align:center;border:1px dashed ${T.accent};border-radius:6px;padding:3px}
.pb-ch{width:100%;height:110px}
.pb-fd{display:flex;flex-direction:column;gap:5px}
.pb-fd>div{display:flex;gap:6px;align-items:center;background:${T.bg};border-radius:7px;padding:4px}
.pb-fd i{width:30px;height:24px;border-radius:5px;flex:0 0 auto}
.pb-fd span{font-size:11px;font-weight:600}
.pb-lt{display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:4px}
.pb-lt i{width:26px;height:26px;border-radius:50%}
.pb-lt span{font-size:11.5px;font-weight:700;color:${T.green}}
.gap{background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 14px;font-size:15px;font-weight:700;margin-bottom:12px}
.gap small{display:block;font:700 10.5px/1 ${MONO};color:${T.ink3};letter-spacing:.08em;margin-bottom:4px}
.st3{display:flex;flex-direction:column;gap:5px;background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 12px}
.st3.dead{border-color:${T.accent};background:#FFF6F3}
.st3 .p{display:flex;gap:8px;align-items:baseline;border-radius:8px;padding:4px 8px}
.st3 .p i{font:700 11px/1.3 ${MONO};font-style:normal;min-width:86px}
.st3 .p span{font-size:14px;line-height:1.35}
.cr{display:flex;flex-direction:column;gap:6px}
.cr>div{display:flex;gap:8px;align-items:center;background:${T.paper};border:1.5px solid ${T.line};border-radius:10px;padding:7px 10px;font-size:13.5px;animation:mk-up .35s ease both;transition:all .35s}
.cr>div i{font:800 11px/1 ${MONO};font-style:normal;color:${T.green};flex:0 0 auto}
.cr>div.x{text-decoration:line-through;color:${T.accent};border-color:#F4B9A6;background:#FFF6F3}
.cr>div.x i{color:${T.accent}}
.cr>div.edge{border-color:${T.purple}}
.cr>div.gone{opacity:.3;text-decoration:line-through}
.cr .del{margin-left:auto;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:3px 9px;font:700 12px/1 ${SANS};cursor:pointer;animation:st-pulse 1.6s ease-in-out infinite}
.cr .del:hover{background:${T.accent};color:#fff}
@keyframes st-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.gwt{display:flex;flex-direction:column;gap:6px}
.gwt>div{display:grid;grid-template-columns:90px 1fr;gap:10px;align-items:center;border-radius:10px;padding:8px 10px;transition:opacity .35s}
.gwt>div b{font:800 12px/1 ${MONO};letter-spacing:.06em}
.gwt>div span{font-size:14px}
.gwt>div.off{opacity:.2}
.ntf{border:3px solid ${T.ink};border-radius:20px;padding:14px 10px 10px;width:220px;background:${T.paper};position:relative;animation:mk-up .45s ease both}
.ntf .m{background:#E8F4FB;border-radius:10px;padding:8px;font-size:12.5px;line-height:1.35;color:${T.ink}}
.ntf .m b{display:block;font:700 10.5px/1 ${MONO};color:${T.blue};margin-bottom:3px}
.ntf .m.r{background:#FFF0EB}.ntf .m.r b{color:${T.accent}}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.duo>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px}
.duo h6{margin:0 0 6px;font:800 11.5px/1 ${MONO};letter-spacing:.08em;color:${T.ink2};display:flex;align-items:center;gap:8px}
.duo h6 svg{flex:0 0 auto}
.duo .ck{display:flex;gap:8px;font-size:13px;padding:4px 0;border-top:1px dashed ${T.line}}
.duo .ck i{font-style:normal;font-weight:800;width:16px}
.duo .ck.q{color:${T.accent};font-weight:700}
.duo .ck.n{color:${T.green};font-weight:700}
`;
function useCssPh() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-ph', CSS_PH], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// st: {k: 'on'|'out'|'win'}; onPick(i) — tanlov (1-ekran)
function Phones({ st = {}, onPick, max = 1 }) {
  return <div className="phs" style={{ maxWidth: 820 * max }}>{PH().map((x, i) => <div key={x.k} className={'ph ' + (st[x.k] || '') + (onPick ? ' pick' : '')} onClick={onPick ? () => onPick(i) : undefined} role={onPick ? 'button' : undefined}>
    {st[x.k] === 'win' ? <span className="stamp">✓</span> : null}<b>{x.n}</b><PhoneBody k={x.k} />
  </div>)}</div>;
}
function Story({ parts, dead, hot, title }) {
  const C = [[T.blue, '#E8F4FB', t('Rol', 'Роль')], [T.purple, '#F1EBFE', t('Harakat', 'Действие')], [T.green, '#E3F5EC', t('toki', 'чтобы')]];
  return <div className={'st3' + (dead ? ' dead' : '')}>
    {title ? <small style={{ font: `700 10.5px/1 ${MONO}`, color: dead ? T.accent : T.ink3, letterSpacing: '.08em' }}>{title}</small> : null}
    {C.map(([c, bg, n], i) => <div key={i} className="p" style={{ background: bg, color: c, boxShadow: hot === i ? `inset 0 0 0 2px ${c}` : 'none' }}><i>{n}</i><span style={{ color: parts[i] ? T.ink : '#C9CED8' }}>{parts[i] || '…'}</span></div>)}
  </div>;
}
function Person({ c = T.ink2 }) {
  return <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5" fill={c} /><path d="M3 22c1-6 5-8 9-8s8 2 9 8z" fill={c} /></svg>;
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
