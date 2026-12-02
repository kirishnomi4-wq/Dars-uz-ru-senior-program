
// ============================================================
//  Darsning rasmi — «Bir sahifa, olti blok» (M51): varaq, olti blok rangli chiziq bilan.
//  show — ko'rinadigan bloklar soni; fill — matnlar (yo'q bo'lsa faqat sarlavha); hot — urg'u; cut — o'chirilgan blok; over — sahifadan oshdi
// ============================================================
const CSS_PRD = `
.sheet{position:relative;background:#fff;border:1.5px solid ${T.line};border-radius:6px;box-shadow:0 10px 30px rgba(15,17,21,.08),0 1px 0 rgba(0,0,0,.02);padding:16px 18px 14px;display:flex;flex-direction:column;gap:7px}
.sheet:after{content:'';position:absolute;right:0;top:0;width:22px;height:22px;background:linear-gradient(225deg,${T.bg} 50%,#E3E6EC 50%);border-radius:0 6px 0 0}
.sheet h4{margin:0 0 2px;font:800 13px/1 ${MONO};letter-spacing:.1em;color:${T.ink2}}
.sheet .bk{border-left:4px solid var(--c);background:#FAFBFC;border-radius:0 8px 8px 0;padding:6px 10px;transition:all .4s;animation:mk-up .35s ease both}
.sheet .bk b{display:block;font:800 11px/1.2 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:var(--c)}
.sheet .bk span{display:block;font-size:12.5px;line-height:1.4;color:${T.ink};margin-top:2px}
.sheet .bk.hot{background:#FFF7F3;box-shadow:inset 0 0 0 1.5px var(--c)}
.sheet .bk.dim{opacity:.28}
.sheet .bk.cut{opacity:.25;border-left-style:dashed;text-decoration:line-through}
.sheet .bk.ghost{opacity:.18}
.sheet.over{border-color:${T.accent}}
.sheet .pgx{border-top:2px dashed ${T.accent};font:700 10.5px/1 ${MONO};color:${T.accent};text-align:center;padding-top:4px;margin:2px -18px}
.sheet .del{margin-left:auto;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:3px 9px;font:700 11.5px/1 ${SANS};cursor:pointer;animation:prd-pulse 1.6s ease-in-out infinite;text-transform:none;letter-spacing:0}
.sheet .del:hover{background:${T.accent};color:#fff}
@keyframes prd-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.two2{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}
.reqs{display:flex;flex-direction:column;gap:6px}
.reqs .rq{display:flex;align-items:center;gap:8px;font-size:13.5px;animation:mk-up .4s ease both}
.reqs .rq i{font:700 10.5px/1 ${MONO};font-style:normal;color:${T.ink3};width:50px}
.reqs .rq span{background:#FFF0EB;border:1px solid #F4B9A6;border-radius:12px 12px 12px 3px;padding:5px 9px;font-weight:600}
.reqs .rq.box span{background:#F1EBFE;border-color:#DCCFFB;color:${T.purple}}
.load{margin-top:8px}
.load .r{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:12.5px}
.load .r b{width:96px;flex:0 0 auto}
.load .r i{height:10px;border-radius:5px;display:block;transition:width .6s}
.shield{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.shield>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;min-height:118px}
.shield>div.on{border-color:${T.purple};box-shadow:0 8px 20px rgba(109,59,228,.12)}
.shield>div.off{opacity:.3}
.shield h6{margin:0 0 6px;font:800 13px/1.2 ${SANS};color:${T.purple}}
.shield p{margin:0;font-size:12.5px;line-height:1.4;color:${T.ink2}}
.map{display:flex;flex-direction:column;gap:6px}
.map>div{display:grid;grid-template-columns:1.3fr 24px 1fr;gap:8px;align-items:center;transition:opacity .35s}
.map>div.off{opacity:.15}
.map .q{background:${T.paper};border:1.5px solid ${T.line};border-radius:10px;padding:6px 9px;font-size:13px;font-style:italic}
.map .a{font-weight:800;color:${T.ink3};text-align:center}
.map .b{border-left:4px solid var(--c);background:#FAFBFC;border-radius:0 8px 8px 0;padding:6px 9px;font:700 12px/1.25 ${MONO};color:var(--c)}
.lanes2 .ln{display:flex;align-items:center;gap:5px;flex-wrap:wrap;background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.lanes2 .ln+.ln{margin-top:10px}
.lanes2 .ln.r{border-color:${T.accent}}.lanes2 .ln.g{border-color:${T.green}}.lanes2 .ln.off{opacity:.3}
.lanes2 .ln b{flex:0 0 100px;font:800 11.5px/1.2 ${MONO};text-transform:uppercase}
.lanes2 .ln span{font-size:12.5px;background:${T.bg};border-radius:8px;padding:5px 8px}
.lanes2 .ln em{font-style:normal;color:${T.ink3};font-weight:800}
.cards2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cards2 button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px;text-align:left;cursor:pointer;transition:all .3s;font-family:${SANS};display:flex;flex-direction:column;gap:8px}
.cards2 button.sel{border-color:${T.blue};box-shadow:0 0 0 3px rgba(14,127,184,.15);transform:translateY(-4px)}
.cards2 button.off{opacity:.45}.cards2 button:disabled{cursor:default}
.cards2 h6{margin:0;font:800 12px/1 ${MONO};color:${T.ink2};letter-spacing:.08em}
.cards2 .one{font-size:16px;font-weight:700;background:${T.bg};border-radius:10px;padding:14px}
/* 02.12 F-1201-20: Tekshiruv 1 (6-ekran) — eski va tuzatilgan varaq yonma-yon (ustma-ust bo'lsa Demak kesilib skroll bo'lardi); tor ekranda ustun bo'lib qoladi */
@media (min-width:1001px){.mc-after:has(.prd6){flex-direction:row;flex-wrap:wrap;align-content:flex-start}.mc-after:has(.prd6)>.prd6,.mc-after:has(.prd6)>.mc-proof{flex:1 1 0;min-width:0}.mc-after:has(.prd6)>.mc-proof>div{max-width:none!important}.mc-after:has(.prd6)>.mc-demak{flex:1 0 100%}}
`;
function useCssPrd() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-prd', CSS_PRD], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
function Sheet({ show = 6, fill, hot = [], dim = [], cut, over, act, title, small }) {
  const B = BLOCKS();
  return <div className={'sheet' + (over ? ' over' : '')} style={small ? { padding: '10px 12px', gap: 5 } : null}>
    <h4>{title || 'PRD · ' + t('HAFTALIK HISOBOT', 'ЕЖЕНЕДЕЛЬНЫЙ ОТЧЁТ')}</h4>
    {B.map((b, i) => <React.Fragment key={b.k}>{over && i === 3 ? <div className="pgx">{t('— 1-sahifa tugadi —', '— конец 1-й страницы —')}</div> : null}<div className={'bk' + (i >= show ? ' ghost' : '') + (hot.includes(i) ? ' hot' : '') + (dim.includes(i) ? ' dim' : '') + (cut === i ? ' cut' : '')} style={{ '--c': b.c }}>
      <b style={{ display: 'flex', alignItems: 'center' }}>{i + 1} · {b.n}{act && act.i === i ? act.node : null}</b>{fill && fill[i] && i < show ? <span>{fill[i]}</span> : null}
    </div></React.Fragment>)}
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
