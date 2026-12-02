
// ============================================================
//  Darsning rasmi — «Har versiya yuradi» (Henrik Kniberg sxemasi; M51). Qat'iy quti 760×300.
//  Yuqori yo'lak: skeytbord → samokat → velosiped → mototsikl → mashina (har qadamda odam yuradi, tabassum).
//  Pastki yo'lak: g'ildirak → rama → kuzov → dvigatel → mashina (oxirigacha odam kutadi).
// ============================================================
function Veh({ k, s = 70 }) {
  const P = { width: s, height: s * 0.6, viewBox: '0 0 100 60' };
  const W = (x, y, r = 8) => <><circle cx={x} cy={y} r={r} fill="#0F1115" /><circle cx={x} cy={y} r={r * 0.4} fill="#C9CED8" /></>;
  switch (k) {
    case 'skate': return <svg {...P}><path d="M14 40h72" stroke="#E2451F" strokeWidth="6" strokeLinecap="round" />{W(26, 48, 5)}{W(74, 48, 5)}</svg>;
    case 'scoot': return <svg {...P}><path d="M20 46h48" stroke="#0E7FB8" strokeWidth="5" strokeLinecap="round" /><path d="M68 46L76 10h-10" stroke="#0E7FB8" strokeWidth="4" fill="none" strokeLinecap="round" />{W(22, 50, 6)}{W(76, 50, 6)}</svg>;
    case 'bike': return <svg {...P}>{W(24, 42, 13)}{W(76, 42, 13)}<path d="M24 42L42 20h22L76 42M42 20l10 22h-28M60 14h10M40 14h8" stroke="#12805A" strokeWidth="3.5" fill="none" strokeLinejoin="round" /></svg>;
    case 'moto': return <svg {...P}>{W(22, 44, 12)}{W(78, 44, 12)}<path d="M22 44l14-16h26l16 16" stroke="#6D3BE4" strokeWidth="4" fill="none" /><rect x="36" y="22" width="26" height="12" rx="5" fill="#6D3BE4" /><path d="M66 18l8-6" stroke="#0F1115" strokeWidth="3" /></svg>;
    case 'car': return <svg {...P}><path d="M8 40v-10l12-2 12-12h30l14 12 14 2v10z" fill="#E2451F" /><path d="M36 18h12v10H28zM52 18h10l10 10H52z" fill="#E8F4FB" />{W(28, 42, 9)}{W(76, 42, 9)}</svg>;
    case 'wheel': return <svg {...P}>{W(50, 34, 18)}</svg>;
    case 'frame': return <svg {...P}><path d="M12 38h76M24 38v-8h52v8" stroke="#4B5162" strokeWidth="4" fill="none" />{W(28, 44, 9)}{W(76, 44, 9)}</svg>;
    case 'body': return <svg {...P}><path d="M8 40v-10l12-2 12-12h30l14 12 14 2v10z" fill="#B4BAC6" /><path d="M36 18h12v10H28zM52 18h10l10 10H52z" fill="#E8F4FB" />{W(28, 42, 9)}{W(76, 42, 9)}</svg>;
    case 'engine': return <svg {...P}><path d="M8 40v-10l12-2 12-12h30l14 12 14 2v10z" fill="#8A90A2" /><rect x="72" y="26" width="14" height="10" rx="2" fill="#F2A900" />{W(28, 42, 9)}{W(76, 42, 9)}</svg>;
    default: return null;
  }
}
function Face({ happy, wait }) {
  return <svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11" fill={happy ? '#FFE27A' : '#E3E6EC'} stroke={happy ? '#C99A00' : '#B4BAC6'} strokeWidth="1.5" /><circle cx="9" cy="11" r="1.4" fill="#0F1115" /><circle cx="17" cy="11" r="1.4" fill="#0F1115" />{happy ? <path d="M8 15c2 3 8 3 10 0" stroke="#0F1115" strokeWidth="1.6" fill="none" strokeLinecap="round" /> : wait ? <path d="M9 17h8" stroke="#0F1115" strokeWidth="1.6" strokeLinecap="round" /> : <path d="M8 18c2-3 8-3 10 0" stroke="#0F1115" strokeWidth="1.6" fill="none" strokeLinecap="round" />}</svg>;
}
const CSS_KB = `
.kb{width:760px;font-family:${SANS}}
.kb-ln{display:flex;align-items:center;gap:6px;background:${T.paper};border:2px solid ${T.line};border-radius:16px;padding:10px 12px;transition:all .45s}
.kb-ln+.kb-ln{margin-top:12px}
.kb-ln .lb{flex:0 0 96px;font:800 12px/1.25 ${MONO};letter-spacing:.06em;text-transform:uppercase}
.kb-ln.ok{border-color:${T.green}}.kb-ln.ok .lb{color:${T.green}}
.kb-ln.bad{border-color:${T.accent}}.kb-ln.bad .lb{color:${T.accent}}
.kb-ln.off{opacity:.3}
.kb-st{flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:2px;transition:all .4s;position:relative}
.kb-st .v{height:46px;display:flex;align-items:flex-end}
.kb-st small{font-size:11.5px;color:${T.ink2};line-height:1.1;text-align:center}
.kb-st.dim{opacity:.25}
.kb-st.hot .v{filter:drop-shadow(0 4px 8px rgba(226,69,31,.35))}
.kb-ar{color:#C9CED8;font-weight:800}
.kb-cap{display:flex;justify-content:space-between;font-size:12px;color:${T.ink3};margin:4px 6px 0 102px}
.ord{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ord>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.ord>div.on{border-color:${T.accent}}.ord>div.ok{border-color:${T.green}}.ord>div.off{opacity:.4}
.ord h6{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px;font:800 12px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink2}}
.ord .s{display:grid;grid-template-columns:22px 1fr;gap:8px;align-items:start;padding:6px 0;border-top:1px dashed ${T.line};font-size:13.5px;transition:opacity .35s}
.ord .s i{font:700 11px/22px ${MONO};font-style:normal;width:22px;height:22px;border-radius:50%;background:${T.chip};text-align:center}
.ord .s.lit i{background:${T.accent};color:#fff}
.ord .s.g i{background:${T.green};color:#fff}
.ord .s.dim{opacity:.35}
.ord .s em{display:block;font-style:normal;font-size:12px;color:${T.accent};margin-top:2px}
.ord .s em.g{color:${T.green}}
.kb-x{display:inline-flex;align-items:center;gap:5px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:5px 11px;font:700 12.5px/1 ${SANS};cursor:pointer;animation:kb-pulse 1.6s ease-in-out infinite;text-transform:none;letter-spacing:0}
.kb-x:hover{background:${T.accent};color:#fff}
@keyframes kb-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.fpick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.fpick button{display:flex;align-items:center;gap:10px;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 12px;font:600 14px/1.3 ${SANS};color:${T.ink};cursor:pointer;text-align:left;transition:all .2s}
.fpick button:hover:not(:disabled){border-color:${T.ink}}
.fpick button i{width:18px;height:18px;border-radius:5px;border:2px solid #C9CED8;flex:0 0 auto;position:relative}
.fpick button.on{border-color:${T.blue};background:#E8F4FB}
.fpick button.on i{background:${T.blue};border-color:${T.blue}}
.fpick button.on i:after{content:'1';position:absolute;inset:0;color:#fff;font:800 11px/14px ${MONO};text-align:center}
.fpick button:disabled{cursor:default}
.fpick button.cut{opacity:.55;text-decoration:line-through}
.fpick button.core{border-color:${T.green};background:#F3FBF7}
.fpick small{margin-left:auto;font:600 10.5px/1.2 ${MONO};color:${T.accent};text-decoration:none;white-space:nowrap}
.fpick small.g{color:${T.green}}
.jobc{background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 14px;font-size:14px;line-height:1.45;margin-bottom:10px}
.jobc b{display:block;font:800 11px/1 ${MONO};letter-spacing:.1em;margin-bottom:5px}
.first3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.first3>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;display:flex;flex-direction:column;gap:6px}
.first3>div.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.12)}.first3>div.off{opacity:.35}
.first3 h5{margin:0;font:800 16px/1.2 ${SANS}}
.first3 .pic{height:86px;display:flex;align-items:center;justify-content:center;background:${T.bg};border-radius:10px}
.first3 p{margin:0;font-size:13px;line-height:1.4;color:${T.ink2}}
.first3 .h{font:700 11px/1.3 ${MONO};color:${T.green}}
.filt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.filt>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;position:relative;min-height:150px}
.filt>div.on{border-color:${T.accent}}
.filt h6{margin:0 0 4px;font:800 12px/1.2 ${MONO};color:${T.accent};letter-spacing:.06em}
.filt p{margin:0 0 8px;font-size:13.5px;line-height:1.35;font-weight:700}
.filt .f{border-radius:10px;padding:7px 9px;font-size:13px;animation:mk-up .45s ease both;border:1.5px solid}
.filt .f.k{background:#FFF0EB;border-color:#F4B9A6;color:#9A2E12}
.filt .f.q{background:#FFF8E1;border-color:#F2D27A;color:#7A5A00}
.formula{margin-top:12px;display:flex;gap:8px;align-items:stretch;animation:mk-up .45s ease both}
.formula>div{flex:1;background:${T.ink};color:#fff;border-radius:12px;padding:10px;text-align:center;font:800 15px/1.25 ${SANS}}
.formula>div small{display:block;font:600 11px/1.3 ${MONO};opacity:.7;margin-top:3px}
.quote{margin-top:10px;border-left:3px solid ${T.purple};background:#F7F3FF;border-radius:0 12px 12px 0;padding:9px 12px;font-size:14px;line-height:1.45;animation:mk-up .45s ease both}
.quote b{display:block;font:700 11px/1 ${MONO};color:${T.purple};margin-top:4px}
`;
function useCssKb() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-kb', CSS_KB], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
const TOP = () => [['skate', t('skeytbord', 'скейт')], ['scoot', t('samokat', 'самокат')], ['bike', t('velosiped', 'велосипед')], ['moto', t('mototsikl', 'мотоцикл')], ['car', t('mashina', 'машина')]];
const BOT = () => [['wheel', t("g'ildirak", 'колесо')], ['frame', t('rama', 'рама')], ['body', t('kuzov', 'кузов')], ['engine', t('dvigatel', 'двигатель')], ['car', t('mashina', 'машина')]];
// top/bot — ko'rinadigan bosqichlar soni (0..5); show — 'top' | 'bot' | 'both'; hot — {lane, i}
function Kniberg({ top = 5, bot = 5, on = 'both', hot, max = 1.08 }) {
  const lane = (L, n, ok, key) => <div className={'kb-ln ' + (on === 'both' || on === key ? (ok ? 'ok' : 'bad') : 'off')}>
    <span className="lb">{ok ? t('Shunday', 'Так') : t('Bunday emas', 'Не так')}</span>
    {L.map(([k, nm], i) => <React.Fragment key={k + i}>{i ? <span className="kb-ar">→</span> : null}
      <div className={'kb-st' + (i < n ? '' : ' dim') + (hot && hot.lane === key && hot.i === i ? ' hot' : '')}>
        <div className="v"><Veh k={k} s={i === 4 ? 78 : 64} /></div><small>{nm}</small>
        {i < n ? <Face happy={ok || i === 4} wait={!ok && i < 4} /> : null}
      </div></React.Fragment>)}
  </div>;
  return <N1Fit w={760} h={262} max={max}>
    <div className="kb">
      {lane(TOP(), top, true, 'top')}
      {lane(BOT(), bot, false, 'bot')}
      <div className="kb-cap"><span>{t('1-versiya', '1-я версия')}</span><span>{t('vaqt →', 'время →')}</span><span>{t('5-versiya', '5-я версия')}</span></div>
    </div>
  </N1Fit>;
}
// 6-ekran chizmalari: video (ijro tugmasi), poyabzal qutisi va qo'l, havo to'shagi — logotipsiz
function First({ k }) {
  if (k === 'video') return <svg width="110" height="76" viewBox="0 0 110 76"><rect x="4" y="4" width="102" height="62" rx="8" fill="#0F1115" /><circle cx="55" cy="35" r="17" fill="#fff" opacity=".9" /><path d="M50 26l14 9-14 9z" fill="#0E7FB8" /><rect x="14" y="56" width="82" height="4" rx="2" fill="#4B5162" /><rect x="14" y="56" width="30" height="4" rx="2" fill="#0E7FB8" /></svg>;
  if (k === 'shoe') return <svg width="110" height="76" viewBox="0 0 110 76"><path d="M10 34h66v34H10z" fill="#D9B48A" stroke="#A9825A" strokeWidth="2" /><path d="M10 34l8-10h66l-8 10z" fill="#E8CBA6" stroke="#A9825A" strokeWidth="2" /><path d="M76 34l8-10v34l-8 10z" fill="#C79C70" /><path d="M22 52c0-6 4-9 8-10l6 3c5 3 12 4 18 4 6 0 10 2 10 6v3H22z" fill="#fff" stroke="#0F1115" strokeWidth="1.6" /><path d="M86 30c6-4 14-2 16 4l-8 10-10-6z" fill="#F2C9A5" stroke="#B88A64" strokeWidth="1.5" /></svg>;
  return <svg width="110" height="76" viewBox="0 0 110 76"><rect x="10" y="34" width="90" height="22" rx="10" fill="#6FB7E0" stroke="#0E7FB8" strokeWidth="2" /><path d="M20 34v22M34 34v22M48 34v22M62 34v22M76 34v22M90 34v22" stroke="#0E7FB8" strokeWidth="1.2" opacity=".6" /><rect x="14" y="24" width="24" height="12" rx="6" fill="#fff" stroke="#B4BAC6" strokeWidth="1.5" /><text x="86" y="22" fontSize="14" fontWeight="800" fill="#0E7FB8" textAnchor="middle">×3</text></svg>;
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
