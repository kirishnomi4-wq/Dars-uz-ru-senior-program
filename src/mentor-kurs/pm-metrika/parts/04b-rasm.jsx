
// ============================================================
//  Darsning rasmi — voronka (Funnel) va qaytish chizig'i (Cohort). Sonlar shartli; yorliq «shartli misol».
// ============================================================
const CSS_MT = `
.fn{display:flex;flex-direction:column;gap:6px}
.fn .st{display:grid;grid-template-columns:150px 1fr 86px;gap:10px;align-items:center;transition:opacity .35s}
.fn .st.off{opacity:.2}
.fn .st b{font-size:13.5px}
.fn .bar{height:30px;border-radius:8px;background:linear-gradient(90deg,#7FB9E0,${T.blue});display:flex;align-items:center;justify-content:flex-end;padding-right:8px;color:#fff;font:800 14px/1 ${MONO};transition:width .6s ease}
.fn .st.hole .bar{background:linear-gradient(90deg,#F4B9A6,${T.accent})}
.fn .cv{font:800 13px/1.1 ${MONO};color:${T.ink2};text-align:right}
.fn .st.hole .cv{color:${T.accent}}
.fn .tot{margin-top:4px;font:700 12.5px/1.3 ${MONO};color:${T.ink2}}
.fn .lab{font:700 10.5px/1 ${MONO};color:${T.ink3};text-transform:uppercase;letter-spacing:.08em}
.frac2{display:inline-flex;flex-direction:column;align-items:center;font-weight:800;background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 18px;transition:all .4s}
.frac2 .t{font-size:30px;line-height:1}
.frac2 hr{width:100%;border:0;border-top:3px solid ${T.ink};margin:6px 0}
.frac2 .b{font-size:30px;line-height:1;transition:opacity .4s}
.frac2 .b.x{opacity:.15;text-decoration:line-through}
.frac2 small{font:700 11px/1.2 ${MONO};color:${T.ink3};margin-top:6px}
.frac2 .del{margin-top:6px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:4px 10px;font:700 12px/1 ${SANS};cursor:pointer;animation:mt-pulse 1.6s ease-in-out infinite}
.frac2 .del:hover{background:${T.accent};color:#fff}
@keyframes mt-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.lvl3{display:flex;flex-direction:column;gap:8px}
.lvl3>div{display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center;border-radius:12px;padding:10px 12px;border:2px solid var(--c);background:var(--bg);transition:opacity .35s}
.lvl3>div.off{opacity:.2}
.lvl3 b{font:800 12px/1 ${MONO};letter-spacing:.08em;color:var(--c);text-transform:uppercase}
.lvl3 span{font-size:14px}
.lvl3 em{font-style:normal;font-size:12px;color:${T.ink3};display:block}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cols2>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.cols2>div.on{border-color:var(--c)}.cols2>div.off{opacity:.3}
.cols2 h6{margin:0 0 6px;font:800 12px/1 ${MONO};letter-spacing:.08em;color:var(--c)}
.cols2 li{font-size:13px;line-height:1.5}
.chain4{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px;animation:mk-up .45s ease both}
.chain4 span{background:${T.paper};border:1.5px solid ${T.line};border-radius:10px;padding:6px 9px;font-size:12.5px}
.chain4 span.g{border-color:${T.green};background:#E3F5EC}
.chain4 span.l{border-color:${T.yellow};background:#FFF8E1}
.chain4 em{font-style:normal;font-weight:800;color:${T.ink3}}
.ev{width:100%;border-collapse:collapse;font-size:12.5px;background:${T.paper};border-radius:12px;overflow:hidden}
.ev th,.ev td{padding:4px 8px;border-bottom:1px solid #F0F2F5;text-align:left}
.ev th{font:700 10.5px/1 ${MONO};color:${T.ink3};text-transform:uppercase}
.ev td.e-och{color:${T.blue};font-weight:700}.ev td.e-link{color:${T.green};font-weight:700}
.bh{display:grid;grid-template-columns:1fr 1.3fr;gap:12px}
.bh .ex{display:flex;flex-direction:column;gap:8px}
.bh .ex>div{display:flex;gap:10px;align-items:center;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:8px 10px;transition:opacity .35s}
.bh .ex>div.off{opacity:.25}
.bh .ex b{display:block;font-size:14px}.bh .ex small{font-size:12px;color:${T.ink2}}
.bh .nm{background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 12px;transition:opacity .35s}
.bh .nm.off{opacity:.25}
.bh .nm .big{border-radius:10px;background:#F1EBFE;color:${T.purple};font-weight:800;padding:8px 10px;font-size:14px;margin:6px 0}
.bh .nm li{font-size:12.5px;line-height:1.5}
.dict{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;animation:mk-up .45s ease both}
.dict span{font:700 11.5px/1 ${MONO};background:${T.chip};border-radius:7px;padding:6px 8px}
`;
function useCssMt() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-mt', CSS_MT], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// show — ko'rinadigan qadamlar; hole — eng teshik qadam ko'rsatilsinmi; tot — oxirigacha
function Funnel({ show = 4, hole, tot, steps }) {
  const F = steps || FUN();
  const min = Math.min(...F.slice(1).map((s, i) => s.v / F[i].v));
  return <div className="fn">
    <span className="lab">{t('shartli misol · bir hafta', 'условный пример · одна неделя')}</span>
    {F.map((s, i) => {
      const cv = i ? s.v / F[i - 1].v : null;
      const isHole = hole && i && cv === min;
      return <div key={i} className={'st' + (i < show ? '' : ' off') + (isHole ? ' hole' : '')}>
        <b>{s.n}</b>
        <div><div className="bar" style={{ width: `${Math.max(14, (s.v / F[0].v) * 100)}%` }}>{s.v}</div></div>
        <span className="cv">{i ? `${pct(s.v, F[i - 1].v)} %` : ''}{isHole ? <><br />{t('eng teshik', 'дыра')}</> : null}</span>
      </div>;
    })}
    {tot ? <div className="tot">{t('oxirigacha', 'до конца')}: {F[F.length - 1].v} ÷ {F[0].v} = {pct(F[F.length - 1].v, F[0].v)} %</div> : null}
  </div>;
}
// Qaytish chizig'i: upto — nechta nuqta; shelf — polka chizig'i; second — ikkinchi kogorta (raqamsiz, yuqoriroq)
function Cohort({ upto = 4, shelf, second, h = 220 }) {
  const X = (w) => 40 + w * 30, Y = (v) => 20 + (100 - v) * 1.6;
  const pts = COH.slice(0, upto);
  const pts2 = [[0, 100], [4, 76], [8, 66], [12, 64]];
  return <svg viewBox="0 0 440 210" style={{ width: '100%', height: h }}>
    <path d="M40 180 H430 M40 180 V10" stroke="#C9CED8" strokeWidth="1.5" />
    {[0, 4, 8, 12].map((w) => <text key={w} x={X(w)} y="198" fontSize="11" textAnchor="middle" fill={T.ink3}>{w}{t('-hf', ' нед')}</text>)}
    <text x="12" y={Y(100) + 4} fontSize="11" fill={T.ink3}>100</text>
    {shelf ? <><path d={`M${X(8)} ${Y(52)} H425`} stroke={T.green} strokeWidth="2" strokeDasharray="6 5" /><text x="425" y={Y(52) + 18} fontSize="12" textAnchor="end" fill={T.green} fontWeight="700">{t('polka', 'полка')} 52</text></> : null}
    {second ? <polyline points={pts2.map(([w, v]) => `${X(w)},${Y(v)}`).join(' ')} fill="none" stroke={T.purple} strokeWidth="3" strokeDasharray="2 0" opacity=".85" /> : null}
    <polyline points={pts.map(([w, v]) => `${X(w)},${Y(v)}`).join(' ')} fill="none" stroke={T.blue} strokeWidth="3.5" />
    {pts.map(([w, v]) => <g key={w}><circle cx={X(w)} cy={Y(v)} r="5" fill={T.blue} /><text x={X(w)} y={Y(v) - 10} fontSize="12" textAnchor="middle" fontWeight="700" fill={T.ink}>{v}</text></g>)}
    {second ? <text x={X(12)} y={Y(64) - 10} fontSize="12" textAnchor="middle" fill={T.purple} fontWeight="700">{t('2-kogorta', '2-я когорта')}</text> : null}
  </svg>;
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
