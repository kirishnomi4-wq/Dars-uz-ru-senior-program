
// ============================================================
//  Darsning rasmi — «Maqsad daraxti» (M51). Qat'iy quti 760×470, N1Fit bilan sahnaga moslashadi.
//  show — ko'rinadigan tugunlar (qolgani «sharpa»); hot — yonib turgan; path — yashil yo'l; nom — metrikalar olib tashlangan (8-ekran);
//  leafHot — yonib turgan barg; q — tugun metrikasi o'rnida «?»; ask — barglar ustida «ishlayaptimi?»
// ============================================================
const POS = { top: [200, 0, 360], oy: [230, 84, 300], dars: [40, 168, 300], ota: [420, 168, 300], qiz: [8, 252, 178], tush: [194, 252, 178], nat: [470, 252, 200] };
const NH = 58;
const EDGES = [['top', 'oy'], ['oy', 'dars'], ['oy', 'ota'], ['dars', 'qiz'], ['dars', 'tush'], ['ota', 'nat']];
const CSS_TR = `
.tr{position:relative;width:760px;height:470px;font-family:${SANS}}
.tr svg.ed{position:absolute;inset:0;width:760px;height:470px;pointer-events:none}
.tr-n{position:absolute;height:${NH}px;border-radius:13px;background:${T.paper};border:2px solid ${T.line};padding:7px 11px;display:flex;flex-direction:column;justify-content:center;gap:4px;transition:all .45s}
.tr-n b{font-size:14.5px;line-height:1.2;color:${T.ink}}
.tr-n .m{align-self:flex-start;font:600 11px/1 ${MONO};border-radius:999px;padding:4px 8px;background:#F1EBFE;color:${T.purple};border:1px solid #DCCFFB;transition:all .4s}
.tr-n .m.q{background:#fff;color:${T.ink3};border-style:dashed}
.tr-n.ghost{border-style:dashed;background:transparent}
.tr-n.ghost b,.tr-n.ghost .m{opacity:0}
.tr-n.ghost:after{content:'?';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 24px/1 ${SANS};color:#C9CED8}
.tr-n.dim{opacity:.35}
.tr-n.hot{border-color:${T.accent};box-shadow:0 6px 18px rgba(226,69,31,.16)}
.tr-n.ok{border-color:${T.green};background:#F3FBF7}
.tr-n.ok .m{background:#E3F5EC;color:${T.green};border-color:#B8E3CC}
.tr-n.gray{background:#F1F2F5;border-color:#DADDE3}
.tr-n.gray b{color:${T.ink3}}
.tr-lv{position:absolute;top:${252 + NH + 8}px;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;transition:opacity .4s}
.tr-lv span{font-size:11.5px;line-height:1;border-radius:7px;padding:5px 7px;background:${T.chip};border:1px solid ${T.chipLine};color:${T.ink2};position:relative;transition:all .35s}
.tr-lv span.hot{background:${T.accent};border-color:${T.accent};color:#fff;font-weight:700;box-shadow:0 4px 12px rgba(226,69,31,.25)}
.tr-lv span.ok{background:${T.green};border-color:${T.green};color:#fff;font-weight:700}
.tr-lv span.ask:after{content:'?';position:absolute;right:-5px;top:-7px;width:15px;height:15px;border-radius:50%;background:${T.yellow};color:#fff;font:800 10px/15px ${SANS};text-align:center}
.tr-lv.off{opacity:0}
.tr-pick{position:absolute;left:230px;top:84px;width:300px;height:${NH}px;border-radius:13px;border:2px solid ${T.blue};background:#E8F4FB;display:flex;align-items:center;padding:0 12px;font-weight:700;font-size:14px;color:${T.ink};animation:mk-up .45s ease both}
.tr-dot{position:absolute;width:16px;height:16px;border-radius:50%;background:${T.green};box-shadow:0 0 0 6px rgba(18,128,90,.2);transition:left .8s ease,top .8s ease;z-index:2}
`;
function useCssTr() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-tr', CSS_TR], ['mk-css-m2', CSS_M2], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
const ALL_N = ['top', 'oy', 'dars', 'ota', 'qiz', 'tush', 'nat'];
function Tree({ show = ALL_N, hot = [], path = [], dim = [], nom, q = [], leaves = true, leafHot, leafOk = [], ask, pick, dot, max = 1.05, gray }) {
  const N = NODES(), L = LEAVES();
  const cx = (k) => POS[k][0] + POS[k][2] / 2;
  const vis = (k) => show.includes(k);
  const TH = leaves ? 470 : 318;
  return <N1Fit w={760} h={TH} max={max}>
    <div className="tr" style={{ height: TH }}>
      <svg className="ed" viewBox="0 0 760 470">
        {EDGES.map(([a, b]) => {
          const on = path.includes(a) && path.includes(b);
          const y1 = POS[a][1] + NH, y2 = POS[b][1], my = (y1 + y2) / 2;
          return <path key={a + b} d={`M${cx(a)},${y1} V${my} H${cx(b)} V${y2}`} fill="none" stroke={on ? T.green : vis(a) && vis(b) ? '#C9CED8' : '#E6E8ED'} strokeWidth={on ? 3.5 : 2} strokeDasharray={vis(a) && vis(b) ? '0' : '5 5'} style={{ transition: 'stroke .4s' }} />;
        })}
      </svg>
      {ALL_N.map((k) => {
        if (pick && k === 'oy') return null;
        const [x, y, w] = POS[k];
        const cls = !vis(k) ? 'ghost' : path.includes(k) ? 'ok' : hot.includes(k) ? 'hot' : dim.includes(k) ? 'dim' : (nom || gray) ? 'gray' : '';
        return <div key={k} className={'tr-n ' + cls} style={{ left: x, top: y, width: w }}>
          <b>{N[k].tx}</b>
          {N[k].m && !nom ? <span className={'m' + (q.includes(k) ? ' q' : '')}>{q.includes(k) ? '?' : N[k].m}</span> : null}
        </div>;
      })}
      {pick ? <div className="tr-pick">↓ {pick}</div> : null}
      {['qiz', 'tush', 'nat'].map((k) => <div key={k} className={'tr-lv' + (leaves && vis(k) ? '' : ' off')} style={{ left: POS[k][0], width: POS[k][2] }}>
        {L[k].map((x) => <span key={x} className={(leafHot === x ? 'hot' : leafOk.includes(x) ? 'ok' : '') + (ask ? ' ask' : '')}>{x}</span>)}
      </div>)}
      {dot ? <span className="tr-dot" style={{ left: cx(dot) - 8, top: POS[dot][1] - 8 }} /> : null}
    </div>
  </N1Fit>;
}
// 6-ekran: o'quvchi bosh sahifasining uslublashgan chizmasi (haqiqiy skrinshot emas; hisob qiymatlari yo'q)
const CSS_M2 = `
.home{background:${T.paper};border:1.5px solid ${T.line};border-radius:16px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;position:relative}
.home .bar{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${T.line};padding-bottom:8px;font:700 12px/1 ${MONO};color:${T.ink3};letter-spacing:.06em}
.home .bar i{display:inline-block;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#C9CED8,#E3E6EC);vertical-align:middle;margin-left:8px}
.wg{border:1.5px solid ${T.line};border-radius:13px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;transition:all .4s;min-height:84px;position:relative}
.wg h6{margin:0;font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.wg.on{border-color:${T.accent};box-shadow:0 8px 22px rgba(226,69,31,.12)}
.wg.dim{opacity:.35}
.wg .coin{display:flex;align-items:center;gap:10px}
.wg .coin span{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFE27A,#E7A800);border:2px solid #C98F00;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)}
.wg .coin b{font-size:13px}.wg .btn{font-style:normal;margin-left:auto;font:700 11px/1 ${SANS};border-radius:8px;background:${T.ink};color:#fff;padding:6px 9px}
.wg .flame{width:22px;height:30px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 70%,#FFD54A 0 30%,#FF8A1F 55%,#E2451F 80%);transform:rotate(-6deg)}
.wg .days{display:flex;gap:4px}.wg .days i{width:14px;height:14px;border-radius:4px;background:#FFD9C7}.wg .days i.f{background:${T.accent}}
.wg .prog{height:10px;border-radius:6px;background:${T.chip};overflow:hidden}.wg .prog i{display:block;height:100%;width:45%;background:linear-gradient(90deg,${T.purple},#A27BF5);border-radius:6px}
.wg .live{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px}.wg .live i{width:9px;height:9px;border-radius:50%;background:${T.accent};box-shadow:0 0 0 4px rgba(226,69,31,.18);animation:zj-pulse 1.4s infinite}
.wg .join{align-self:flex-start;font:700 12px/1 ${SANS};border-radius:9px;background:${T.accent};color:#fff;padding:7px 10px}
.wg .bub{align-self:flex-start;background:#E8F4FB;border:1px solid #BEDDEF;border-radius:12px 12px 12px 3px;padding:6px 10px;font-size:12.5px;color:${T.ink}}
.wg-card{border-left:3px solid ${T.accent};background:#FFF6F3;border-radius:0 12px 12px 0;padding:9px 12px;font-size:13.5px;line-height:1.4;animation:mk-up .4s ease both}
.wg-card b{display:block;font-size:14px;margin-bottom:3px}
.wg-card .s{display:inline-block;margin-top:5px;font:600 11px/1 ${MONO};border-radius:999px;padding:4px 8px;background:#F1EBFE;color:${T.purple}}
.cyc{position:relative;width:360px;height:300px;margin:0 auto}
.cyc .cn{position:absolute;width:150px;border-radius:14px;border:2px solid ${T.line};background:${T.paper};padding:8px 10px;font-size:12.5px;line-height:1.35;transition:all .4s;color:${T.ink2}}
.cyc .cn b{display:block;font:800 14px/1.2 ${SANS};color:${T.ink};margin-bottom:3px}
.cyc .cn.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.14);color:${T.ink}}
.cyc .cn.ok{border-color:${T.green}}
.cyc svg{position:absolute;inset:0}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.three>div{border-radius:14px;border:2px solid ${T.line};background:${T.paper};padding:12px 14px;transition:all .4s}
.three h4{margin:0 0 6px;font:800 20px/1 ${SANS};letter-spacing:.02em}
.three p{margin:0;font-size:13.5px;line-height:1.45;color:${T.ink2}}
.three>div.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.12)}
.three>div.off{opacity:.4;border-style:dashed}
.three small{display:inline-block;margin-top:8px;font:700 11px/1 ${MONO};color:${T.ink3};text-transform:uppercase;letter-spacing:.06em}
.venn{position:relative;width:300px;height:190px;margin:12px auto 0;animation:mk-up .45s ease both}
.venn span{position:absolute;width:140px;height:140px;border-radius:50%;display:flex;align-items:flex-start;justify-content:center;padding-top:26px;font:700 13px/1.2 ${SANS};mix-blend-mode:multiply}
.venn b{position:absolute;left:50%;top:92px;transform:translate(-50%,-50%);background:${T.ink};color:#fff;border-radius:999px;padding:6px 12px;font:800 14px/1 ${MONO}}
.mon{display:flex;align-items:center;gap:6px;margin-top:10px;animation:mk-up .45s ease both}
.mon i{flex:1;height:8px;border-radius:4px;background:${T.chip}}
.mon i:last-of-type{background:repeating-linear-gradient(90deg,${T.chip} 0 6px,#fff 6px 10px)}
.mon b{font:800 18px/1 ${SANS};color:${T.accent}}
.mon span{font-size:12.5px;color:${T.ink3};white-space:nowrap}
.firsts{display:grid;gap:8px}
.firsts>div{display:grid;grid-template-columns:28px 1fr 1.2fr;gap:10px;align-items:center;background:${T.paper};border:1.5px solid ${T.line};border-radius:13px;padding:9px 12px;transition:all .4s}
.firsts>div.on{border-color:${T.ink2}}.firsts>div.dim{opacity:.35}
.firsts>div.mine{border-color:${T.accent}}
.firsts .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:5px 7px;text-align:center}
.firsts .h{font-weight:700;font-size:14px}
.firsts .v{font-size:13px;color:${T.ink2}}
.firsts .v.g{color:${T.green};font-weight:600}.firsts .v.r{color:${T.accent}}
.firsts small{display:block;font:600 10.5px/1 ${MONO};color:${T.accent};text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px}
.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.ideas button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:11px 13px;text-align:left;font:600 14.5px/1.35 ${SANS};color:${T.ink};cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:all .25s}
.ideas button:hover:not(:disabled){border-color:${T.ink};transform:translateY(-2px)}
.ideas button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.ideas button.sel{border-color:${T.blue};background:#E8F4FB}.ideas button.sel .l{background:${T.blue};color:#fff}
.ideas button.off{opacity:.4}.ideas button:disabled{cursor:default}
.tr-x{display:inline-flex;align-items:center;gap:6px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:7px 14px;font:700 13.5px/1 ${SANS};cursor:pointer;animation:zj-pulse 1.6s ease-in-out infinite;margin-top:8px}
.tr-x:hover{background:${T.accent};color:#fff}
@keyframes zj-pulse{0%,100%{opacity:1}50%{opacity:.45}}
`;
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
