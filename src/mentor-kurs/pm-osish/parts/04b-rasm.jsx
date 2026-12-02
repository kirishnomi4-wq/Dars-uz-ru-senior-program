
// ============================================================
//  Darsning rasmi — «Tajriba halqasi» (M51): gipoteza → tajriba → natija → xulosa; markazda «oldin / keyin» ustunlari.
//  Qo'shimcha chizmalar: besh model belgisi (taqvim, savatcha, ochiq qulf, bino, e'lon taxtasi), tarozi (CAC / LTV), OKR kartasi.
// ============================================================
function MIco({ k, s = 40 }) {
  const P = { width: s, height: s, viewBox: '0 0 40 40' };
  if (k === 'sub') return <svg {...P}><rect x="5" y="8" width="30" height="27" rx="4" fill="#fff" stroke={T.blue} strokeWidth="2" /><rect x="5" y="8" width="30" height="8" rx="3" fill={T.blue} /><path d="M12 5v6M28 5v6" stroke={T.ink} strokeWidth="2.5" strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <rect key={i} x={10 + (i % 2) * 11} y={20 + Math.floor(i / 2) * 7} width="7" height="4" rx="1" fill={i === 0 ? T.accent : '#C9CED8'} />)}</svg>;
  if (k === 'tx') return <svg {...P}><path d="M7 14h26l-3 18H10z" fill="#FFE27A" stroke="#C99A00" strokeWidth="2" /><path d="M14 14c0-6 12-6 12 0" fill="none" stroke={T.ink} strokeWidth="2" /><text x="20" y="28" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7A5A00">%</text></svg>;
  if (k === 'fm') return <svg {...P}><rect x="9" y="18" width="22" height="16" rx="3" fill={T.green} /><path d="M14 18v-5a6 6 0 0 1 12 0" fill="none" stroke={T.ink} strokeWidth="2.5" /><circle cx="20" cy="26" r="2.5" fill="#fff" /></svg>;
  if (k === 'b2b') return <svg {...P}><rect x="8" y="8" width="24" height="27" rx="2" fill="#E8F4FB" stroke={T.blue} strokeWidth="2" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={12 + (i % 2) * 10} y={12 + Math.floor(i / 2) * 7} width="6" height="4" fill={T.blue} />)}<rect x="17" y="29" width="6" height="6" fill={T.ink} /></svg>;
  return <svg {...P}><rect x="6" y="8" width="28" height="18" rx="2" fill="#fff" stroke={T.purple} strokeWidth="2" /><path d="M11 14h14M11 19h9" stroke={T.purple} strokeWidth="2" /><path d="M12 26l-3 9M28 26l3 9" stroke={T.ink} strokeWidth="2" /></svg>;
}
const CSS_OS = `
.ring{position:relative;width:420px;height:300px;margin:0 auto}
.ring .rn{position:absolute;width:130px;border-radius:14px;border:2px solid ${T.line};background:${T.paper};padding:7px 9px;font-size:12px;line-height:1.3;transition:all .4s;color:${T.ink2}}
.ring .rn b{display:block;font:800 13.5px/1.2 ${SANS};color:${T.ink};margin-bottom:2px}
.ring .rn.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.14);color:${T.ink}}
.ring .rn.ok{border-color:${T.green}}
.ring svg.ar{position:absolute;inset:0}
.ring .ba{position:absolute;left:150px;top:96px;width:120px;display:flex;gap:12px;align-items:flex-end;justify-content:center;height:110px}
.ring .ba div{width:42px;border-radius:7px 7px 0 0;display:flex;align-items:flex-start;justify-content:center;font:800 12px/1 ${MONO};padding-top:5px;transition:height .6s}
.ring .ba small{position:absolute;bottom:-18px;left:0;right:0;display:flex;justify-content:center;gap:20px;font:700 10.5px/1 ${MONO};color:${T.ink3}}
.mods{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.mods>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;align-items:flex-start;transition:all .4s}
.mods>div.on{border-color:${T.accent};box-shadow:0 8px 18px rgba(226,69,31,.12)}
.mods>div.off{opacity:.3}
.mods b{font-size:14px}
.mods span{font-size:12px;line-height:1.35;color:${T.ink2}}
.roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.roles>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;text-align:center}
.roles>div.on{border-color:var(--c)}.roles>div.off{opacity:.3}
.roles b{display:block;font-size:15px;margin:4px 0}
.roles small{font:700 11px/1.3 ${MONO};color:var(--c);text-transform:uppercase}
.scale{position:relative;width:440px;height:200px;margin:0 auto}
.scale .beam{position:absolute;left:40px;right:40px;top:58px;height:6px;border-radius:3px;background:${T.ink};transition:transform .6s;transform-origin:50% 50%}
.scale .post{position:absolute;left:216px;top:60px;width:8px;height:110px;background:${T.ink};border-radius:3px}
.scale .base{position:absolute;left:170px;top:168px;width:100px;height:10px;border-radius:5px;background:${T.ink}}
.scale .pan{position:absolute;width:160px;border-radius:12px;padding:8px 10px;text-align:center;transition:top .6s;font-size:12.5px;line-height:1.35}
.scale .pan b{display:block;font:900 22px/1.1 ${SANS}}
.scale .pan small{font:700 10.5px/1 ${MONO};text-transform:uppercase;letter-spacing:.06em}
.two3{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.two3>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.two3>div.on{border-color:var(--c)}.two3>div.off{opacity:.3}
.two3 h6{margin:0 0 6px;font:800 12px/1 ${MONO};letter-spacing:.08em;color:var(--c)}
.two3 p{margin:4px 0 0;font-size:13px;line-height:1.4;color:${T.ink2}}
.ppl{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0}
.ppl i{width:12px;height:12px;border-radius:50%;background:var(--c)}
.traps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.traps>div{background:#FFF6F3;border:2px solid #F4B9A6;border-radius:14px;padding:10px 12px;transition:all .4s;min-height:126px}
.traps>div.on{border-color:${T.accent};box-shadow:0 8px 18px rgba(226,69,31,.12)}
.traps>div.off{opacity:.3}
.traps b{display:block;font-size:14px;margin:6px 0 2px;color:#9A2E12}
.traps span{font-size:12.5px;color:${T.ink2}}
.okr{background:${T.paper};border:2px solid ${T.ink};border-radius:16px;padding:12px 14px}
.okr .o{font:800 15px/1.3 ${SANS};border-left:4px solid ${T.purple};padding-left:10px;margin-bottom:8px}
.okr .o small{display:block;font:700 10.5px/1 ${MONO};color:${T.purple};margin-bottom:3px}
.okr .kr{display:flex;align-items:center;gap:8px;background:#F3FBF7;border-radius:9px;padding:6px 9px;margin-top:5px;font-size:13.5px;font-weight:600;transition:opacity .35s}
.okr .kr i{font:800 10.5px/1 ${MONO};font-style:normal;color:${T.green}}
.okr .kr.off{opacity:.2}
.okr .in{margin-top:10px;border:1.5px dashed #C9CED8;border-radius:10px;padding:7px 9px;font-size:12.5px;color:${T.ink2};transition:opacity .35s}
.okr .in b{font:700 10.5px/1 ${MONO};color:${T.ink3};display:block;margin-bottom:3px}
.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.ideas button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:11px 13px;text-align:left;font:600 14px/1.35 ${SANS};color:${T.ink};cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:all .25s}
.ideas button:hover:not(:disabled){border-color:${T.ink};transform:translateY(-2px)}
.ideas button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.ideas button.sel{border-color:${T.blue};background:#E8F4FB}.ideas button.sel .l{background:${T.blue};color:#fff}
.ideas button.off{opacity:.4}.ideas button:disabled{cursor:default}
.os-x{display:inline-flex;gap:6px;align-items:center;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:6px 12px;font:700 13px/1 ${SANS};cursor:pointer;animation:os-pulse 1.6s ease-in-out infinite}
.os-x:hover{background:${T.accent};color:#fff}
@keyframes os-pulse{0%,100%{opacity:1}50%{opacity:.45}}
`;
function useCssOs() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-os', CSS_OS], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// on — yonib turgan bosqichlar (0..3); ab — [oldin, keyin] foizlar; labs — ustunlar yorliqlari; txt — bosqich matnlari
function Ring({ on = [], ok = [], ab, txt = {}, max = 1 }) {
  const N = [[t('Gipoteza', 'Гипотеза'), 145, 0], [t('Tajriba', 'Эксперимент'), 290, 110], [t('Natija', 'Результат'), 145, 228], [t('Xulosa', 'Выводы'), 0, 110]];
  return <N1Fit w={420} h={300} max={max}><div className="ring">
    <svg className="ar" viewBox="0 0 420 300"><defs><marker id="os-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={T.ink3} /></marker></defs>
      <path d="M278 40 Q340 60 350 106" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
      <path d="M350 190 Q340 240 280 252" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
      <path d="M140 252 Q80 240 70 190" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
      <path d="M70 106 Q80 60 142 40" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
    </svg>
    {N.map(([h, x, y], i) => <div key={i} className={'rn' + (on.includes(i) ? ' on' : '') + (ok.includes(i) ? ' ok' : '')} style={{ left: x, top: y }}><b>{h}</b>{txt[i] || ''}</div>)}
    {ab ? <div className="ba"><div style={{ height: ab[0] * 1.2, background: '#E3E6EC', color: T.ink2 }}>{ab[0]}%</div><div style={{ height: ab[1] * 1.2, background: '#B8E3CC', color: '#0B5C40' }}>{ab[1]}%</div><small><span>{t('oldin', 'до')}</span><span>{t('keyin', 'после')}</span></small></div> : null}
  </div></N1Fit>;
}
// CAC / LTV tarozisi (shartli birlik): tilt — -1 chap og'ir (CAC pastda), 0 teng, 1 o'ng og'ir (LTV pastda — mahsulot yuradi)
function Scale({ cac, ltv, tilt = 1, note }) {
  const ang = tilt * 8;
  return <div className="scale">
    <div className="beam" style={{ transform: `rotate(${ang}deg)` }} />
    <div className="post" /><div className="base" />
    <div className="pan" style={{ left: 10, top: 76 - ang * 2.6, background: '#FFF0EB', border: `2px solid ${T.accent}` }}><small style={{ color: T.accent }}>CAC</small><b>{cac[0]}</b><span>{cac[1]}</span></div>
    <div className="pan" style={{ right: 10, top: 76 + ang * 2.6, background: '#E3F5EC', border: `2px solid ${T.green}` }}><small style={{ color: T.green }}>LTV</small><b>{ltv[0]}</b><span>{ltv[1]}</span></div>
    {note ? <div style={{ position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', font: `800 14px/1 ${MONO}`, color: tilt > 0 ? T.green : T.accent }}>{note}</div> : null}
  </div>;
}
function OkrCard({ kr = 3, ins = true }) {
  const O = OKR();
  return <div className="okr">
    <div className="o"><small>O · {t('MAQSAD — SO\'Z BILAN', 'ЦЕЛЬ — СЛОВАМИ')}</small>{O.o}</div>
    {O.kr.map((x, i) => <div key={i} className={'kr' + (i < kr ? '' : ' off')}><i>KR{i + 1}</i>{x}</div>)}
    {ins ? <div className="in"><b>{t('TASHABBUSLAR — ALOHIDA, NATIJA EMAS', 'ИНИЦИАТИВЫ — ОТДЕЛЬНО, НЕ РЕЗУЛЬТАТ')}</b>{O.in.join(' · ')}</div> : null}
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
