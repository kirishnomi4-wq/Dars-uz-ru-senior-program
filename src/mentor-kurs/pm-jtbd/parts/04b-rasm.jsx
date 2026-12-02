
// ============================================================
//  Darsning rasmi — «Ish va nomzodlar» (M51). Qat'iy quti 760×380, N1Fit bilan moslashadi.
//  Nomzod chizmalari — oddiy SVG buyumlar, logotip yo'q (QAROR 02.12: «qiziqarli, brend tanilsin, nusxa bo'lmasin»).
// ============================================================
function Ico({ k, s = 46 }) {
  const P = { width: s, height: s, viewBox: '0 0 48 48' };
  switch (k) {
    case 'banana': return <svg {...P}><path d="M10 12c2 16 12 26 28 26 2 0 3-2 1-3-12-3-20-11-23-24-1-2-6-2-6 1z" fill="#F7D046" stroke="#C9A100" strokeWidth="2" /><path d="M9 11l-2-4" stroke="#6B4F00" strokeWidth="3" strokeLinecap="round" /></svg>;
    case 'donut': return <svg {...P}><circle cx="24" cy="24" r="17" fill="#E9B872" /><path d="M8 22a16 16 0 0 1 32 0c-3 4-6 1-9 4s-6 0-8 2-7 1-9-2-5 0-6-4z" fill="#F28DB2" /><circle cx="24" cy="24" r="6" fill="#fff" stroke="#E9B872" strokeWidth="2" />{[[16, 16], [30, 15], [34, 24], [14, 26]].map(([x, y], i) => <rect key={i} x={x} y={y} width="4" height="1.8" rx=".9" fill={['#6D3BE4', '#12805A', '#0E7FB8', '#E2451F'][i]} transform={`rotate(${i * 40} ${x} ${y})`} />)}</svg>;
    case 'choc': return <svg {...P}><rect x="8" y="14" width="32" height="20" rx="3" fill="#6B3E26" /><path d="M8 14h14v20H8z" fill="#8B5A3C" /><path d="M24 14h16v20H24z" fill="#C8102E" opacity=".85" /><path d="M24 14l-4 10 4 10" fill="none" stroke="#fff" strokeWidth="1.5" /></svg>;
    case 'shake': return <svg {...P}><path d="M14 16h20l-3 26H17z" fill="#F6EFE7" stroke="#B9A48F" strokeWidth="2" /><path d="M15.5 26h17l-1.6 15H17.2z" fill="#F2B8C6" /><path d="M13 16c0-6 22-6 22 0" fill="#fff" stroke="#B9A48F" strokeWidth="2" /><path d="M27 4l-4 14" stroke="#E2451F" strokeWidth="3" strokeLinecap="round" /></svg>;
    case 'drill': return <svg {...P}><rect x="10" y="14" width="22" height="12" rx="3" fill="#F2A900" /><path d="M32 18h10" stroke="#8A90A2" strokeWidth="3" strokeLinecap="round" /><path d="M14 26l-2 14h8l2-14z" fill="#3A3F4B" /><circle cx="15" cy="20" r="2" fill="#fff" /></svg>;
    case 'hook': return <svg {...P}><rect x="14" y="8" width="20" height="16" rx="4" fill="#E3E6EC" stroke="#B4BAC6" strokeWidth="2" /><path d="M24 22v10a6 6 0 1 1-6-6" fill="none" stroke="#4B5162" strokeWidth="3" strokeLinecap="round" /></svg>;
    case 'glue': return <svg {...P}><rect x="12" y="16" width="20" height="24" rx="4" fill="#0E7FB8" /><path d="M32 22l8-4v14l-8-4z" fill="#C9CED8" /><rect x="16" y="22" width="12" height="8" rx="1.5" fill="#fff" opacity=".85" /></svg>;
    case 'it': return <svg {...P}><rect x="9" y="11" width="30" height="20" rx="2" fill="#0F1115" /><rect x="12" y="14" width="24" height="14" fill="#1E2A3A" /><path d="M17 19l-3 2 3 2M31 19l3 2-3 2M25 17l-3 8" stroke="#86EFAC" strokeWidth="1.6" fill="none" /><path d="M5 34h38l-3 4H8z" fill="#B4BAC6" /></svg>;
    case 'yt': return <svg {...P}><rect x="7" y="12" width="34" height="24" rx="6" fill="#4B5162" /><path d="M21 18l9 6-9 6z" fill="#fff" /></svg>;
    case 'rep': return <svg {...P}><rect x="10" y="12" width="28" height="22" rx="2" fill="#fff" stroke="#0E7FB8" strokeWidth="2" /><path d="M24 12v22" stroke="#0E7FB8" strokeWidth="2" /><text x="17" y="27" fontSize="9" fontWeight="800" fill="#0E7FB8" textAnchor="middle">A</text><text x="31" y="27" fontSize="9" fontWeight="800" fill="#E2451F" textAnchor="middle">Z</text></svg>;
    case 'chess': return <svg {...P}><path d="M18 40h14l-2-6h-10z" fill="#0F1115" /><path d="M19 34c1-6 1-10-1-14 3-6 10-8 13-2 2 4-1 6-4 6l3 10z" fill="#0F1115" /><circle cx="26" cy="18" r="1.4" fill="#fff" /><rect x="15" y="40" width="20" height="3" rx="1.5" fill="#0F1115" /></svg>;
    case 'ball': return <svg {...P}><circle cx="24" cy="24" r="16" fill="#fff" stroke="#0F1115" strokeWidth="2" /><path d="M24 17l6 4-2 7h-8l-2-7z" fill="#0F1115" /><path d="M24 8v9M30 21l9-3M28 28l5 8M20 28l-5 8M18 21l-9-3" stroke="#0F1115" strokeWidth="1.5" /></svg>;
    case 'olimp': return <svg {...P}><path d="M16 6h6l4 12h-6zM32 6h-6l-4 12h6z" fill="#0E7FB8" /><circle cx="24" cy="30" r="11" fill="#F2C200" stroke="#C99A00" strokeWidth="2" /><text x="24" y="34" fontSize="11" fontWeight="800" fill="#7A5A00" textAnchor="middle">π</text></svg>;
    case 'sofa': return <svg {...P}><rect x="6" y="22" width="36" height="12" rx="4" fill="#B4BAC6" /><rect x="10" y="14" width="28" height="12" rx="4" fill="#C9CED8" /><rect x="4" y="20" width="7" height="16" rx="3" fill="#8A90A2" /><rect x="37" y="20" width="7" height="16" rx="3" fill="#8A90A2" /><path d="M10 36v4M38 36v4" stroke="#4B5162" strokeWidth="3" /><text x="32" y="12" fontSize="9" fill="#8A90A2" fontWeight="700">z z</text></svg>;
    case 'cc': return <svg {...P}><rect x="8" y="8" width="32" height="32" rx="9" fill="#E2451F" /><path d="M20 19l-5 5 5 5M28 19l5 5-5 5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>;
    case 'shoe': return <svg {...P}><path d="M5 30c0-6 2-12 6-14l6 4c4 3 10 5 16 5 6 0 10 2 10 6v3H5z" fill="#fff" stroke="#0F1115" strokeWidth="2" /><path d="M5 33h38v4H5z" fill="#0F1115" /><path d="M16 22l4-2M19 25l4-2M22 27l4-2" stroke="#E2451F" strokeWidth="2" strokeLinecap="round" /></svg>;
    default: return null;
  }
}
const CSS_JB = `
.jb{position:relative;width:760px;height:380px;font-family:${SANS}}
.jb-job{position:absolute;left:190px;top:96px;width:380px;background:${T.paper};border:2.5px solid ${T.ink};border-radius:18px;padding:12px 16px;box-shadow:0 10px 28px rgba(15,17,21,.08);transition:all .4s}
.jb-solo{display:flex;justify-content:center;width:100%}
.jb-solo .jb-job{position:relative;left:auto;top:auto;width:100%;max-width:440px}
.jb-job h5{margin:0 0 6px;font:800 12px/1 ${MONO};letter-spacing:.12em;color:${T.ink}}
.jb-job .p{display:flex;gap:8px;align-items:baseline;margin-top:5px;border-radius:9px;padding:4px 8px;transition:all .35s}
.jb-job .p i{font:700 11px/1.3 ${MONO};font-style:normal;flex:0 0 auto;min-width:92px}
.jb-job .p span{font-size:15px;line-height:1.35;color:${T.ink}}
.jb-job .p.e span{color:#C9CED8}
.jb-job .p.hot{box-shadow:inset 0 0 0 2px currentColor}
.jb-job .p.bad{background:#FFF0EB!important;color:${T.accent}!important}
.jb-job .p.bad span{color:${T.accent};font-weight:700}
.jb-job.q{display:flex;align-items:center;justify-content:center;height:150px;font:800 56px/1 ${SANS};color:#C9CED8;border-style:dashed;border-color:#C9CED8}
.jb-c{position:absolute;width:150px;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;transition:all .5s ease}
.jb-c .ic{width:66px;height:66px;border-radius:50%;background:${T.paper};border:2px solid ${T.line};display:flex;align-items:center;justify-content:center;transition:all .4s}
.jb-c b{font-size:12.5px;line-height:1.2;color:${T.ink}}
.jb-c small{font-size:11px;color:${T.ink3};line-height:1.2}
.jb-c.hired .ic{border-color:${T.green};box-shadow:0 0 0 5px rgba(18,128,90,.16)}
.jb-c.hired b:after{content:' ✓';color:${T.green}}
.jb-c.dim{opacity:.35;filter:grayscale(1)}
.jb-c.gone{opacity:0;transform:scale(.6)}
.jb-c.in{animation:mk-up .45s ease both}
.jb-lay{position:absolute;left:40px;right:40px;bottom:0;display:flex;gap:10px}
.jb-lay span{flex:1;text-align:center;border-top:3px solid ${T.line};padding-top:5px;font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3};transition:all .35s}
.jb-lay span.on{border-color:${T.accent};color:${T.accent}}
.ladder{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:end}
.ladder>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;font-size:13.5px;line-height:1.4;color:${T.ink2};transition:all .4s;position:relative}
.ladder>div b{display:block;font:800 12px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px;color:${T.ink3}}
.ladder>div.on{border-color:${T.accent};color:${T.ink};box-shadow:0 8px 20px rgba(226,69,31,.12)}
.ladder>div.on b{color:${T.accent}}
.ladder>div.done{border-color:${T.green}}
.ladder>div.done b{color:${T.green}}
.ladder>div.off{opacity:.35;border-style:dashed}
.ladder>div.off span{visibility:hidden}
@media (max-width:600px){.ladder{grid-template-columns:repeat(2,minmax(0,1fr))}.ladder>div{min-height:0!important;overflow-wrap:anywhere}}
.tline{margin-top:12px;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 14px;animation:mk-up .45s ease both}
.tline .r{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:13px}
.tline .r b{width:110px;flex:0 0 auto;font-size:12.5px}
.tline .r i{height:10px;border-radius:5px;display:block}
.svy{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;animation:mk-up .45s ease both}
.svy>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 12px;font-size:13.5px}
.svy .qs span{display:inline-block;margin:3px 4px 0 0;border-radius:999px;padding:4px 9px;background:${T.chip};font-size:12.5px}
.svy .qs.x span{text-decoration:line-through;color:${T.ink3}}
.rings{position:relative;width:340px;height:300px;margin:0 auto}
.rings .rg{position:absolute;border-radius:50%;border:3px solid ${T.line};display:flex;justify-content:center;transition:all .45s}
.rings .rg b{position:absolute;top:8px;font:800 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3};background:${T.bg};padding:0 6px}
.rings .rg.on{border-color:var(--c)}
.rings .rg.on b{color:var(--c)}
.rings .sh{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%)}
.lay3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}
.lay3>div{border-radius:12px;border:1.5px solid ${T.line};background:${T.paper};padding:8px 10px;font-size:13px;line-height:1.4;transition:all .4s}
.lay3>div b{display:block;font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px;color:var(--c)}
.lay3>div.on{border-color:var(--c);box-shadow:0 6px 16px rgba(15,17,21,.06)}
.lay3>div.off{opacity:.3}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.two>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px;transition:all .4s}
.two>div.on{border-color:${T.accent}}.two>div.off{opacity:.35}
.two h6{margin:0 0 8px;font:800 12px/1 ${MONO};letter-spacing:.1em;color:${T.ink2}}
.two .jt{font-size:14px;line-height:1.4;margin:8px 0}
.two .row{display:flex;align-items:center;gap:10px}
.two .tag{display:inline-block;font:700 11px/1 ${MONO};border-radius:999px;padding:4px 9px;background:${T.chip};color:${T.ink2}}
.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:8px}
.ideas button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:11px 13px;text-align:left;font:600 14.5px/1.35 ${SANS};color:${T.ink};cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:all .25s}
.ideas button:hover:not(:disabled){border-color:${T.ink};transform:translateY(-2px)}
.ideas button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.ideas button.sel{border-color:${T.blue};background:#E8F4FB}.ideas button.sel .l{background:${T.blue};color:#fff}
.ideas button.off{opacity:.4}.ideas button:disabled{cursor:default}
.jb-x{display:inline-flex;align-items:center;gap:6px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:6px 12px;font:700 13px/1 ${SANS};cursor:pointer;animation:jb-pulse 1.6s ease-in-out infinite;margin-left:auto}
.jb-x:hover{background:${T.accent};color:#fff}
@keyframes jb-pulse{0%,100%{opacity:1}50%{opacity:.45}}
`;
function useCssJb() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-jb', CSS_JB], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// Nomzodlar joylari (6 tagacha): chap-tepa, o'ng-tepa, chap, o'ng, chap-past, o'ng-past
const SLOTS = [[20, 4], [590, 4], [16, 150], [594, 150], [110, 262], [500, 262], [300, 262]];
// job — 3 bo'lak (null — bo'sh) yoki null (katta «?»); hot — bo'lak indeksi; bad — qizil bo'lak; cands — [{k, st, note}]; layer — 0..2
function IshRasm({ job, hot, bad, cands = [], layer, layers = true, act, title, max = 1.05, solo }) {
  const P = PARTS();
  // solo (02.12): nomzodsiz karta 760×380 sahnada kichraytirilmaydi — o'z o'lchamida (JTBD 6-ekran: 0,62 da yozuv ~9 px edi)
  if (solo && job) return <div className="jb-solo"><div className="jb-job">
    <h5 style={{ display: 'flex', alignItems: 'center' }}>{title || t('ISH', 'РАБОТА')}{act}</h5>
    {P.map((p, i) => <div key={p.k} className={'p' + (job[i] ? '' : ' e') + (hot === i ? ' hot' : '') + (bad === i ? ' bad' : '')} style={{ background: p.bg, color: p.c }}><i>{p.n}</i><span key={job[i] || 'e'}>{job[i] || '…'}</span></div>)}
  </div></div>;
  return <N1Fit w={760} h={380} max={max}>
    <div className="jb">
      {job ? <div className="jb-job">
        <h5 style={{ display: 'flex', alignItems: 'center' }}>{title || t('ISH', 'РАБОТА')}{act}</h5>
        {P.map((p, i) => <div key={p.k} className={'p' + (job[i] ? '' : ' e') + (hot === i ? ' hot' : '') + (bad === i ? ' bad' : '')} style={{ background: p.bg, color: p.c }}><i>{p.n}</i><span key={job[i] || 'e'}>{job[i] || '…'}</span></div>)}
      </div> : <div className="jb-job q">?</div>}
      {cands.map((c, i) => <div key={c.k} className={'jb-c ' + (c.st || 'in')} style={{ left: SLOTS[i][0], top: SLOTS[i][1] }}>
        <span className="ic"><Ico k={c.k} /></span><b>{CAND[c.k] ? CAND[c.k]() : c.k}</b>{c.note ? <small>{c.note}</small> : null}
      </div>)}
      {layers ? <div className="jb-lay">{[t('funksional', 'функциональный'), t('ijtimoiy', 'социальный'), t('emotsional', 'эмоциональный')].map((x, i) => <span key={x} className={layer === i || layer === 'all' ? 'on' : ''}>{x}</span>)}</div> : null}
    </div>
  </N1Fit>;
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
