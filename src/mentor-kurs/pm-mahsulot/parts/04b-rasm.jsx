
// ============================================================
//  Darsning rasmi — «Zanjir» (M51: bitta rasm muqovadan yakungacha). Qat'iy quti 760 en, N1Fit bilan sahnaga moslashadi.
//  Bo'g'in holatlari: full (to'lgan) · hot (hozir gapirilayotgani) · empty («?») · red (qizil «?» — og'riq yo'q) · dim (xira «?») · ok (yashil)
// ============================================================
const CSS_ZJ = `
.zj{position:relative;width:760px;font-family:${SANS}}
.zj-kim{display:inline-flex;align-items:center;gap:8px;background:${T.paper};border:1.5px solid ${T.line};border-radius:999px;padding:5px 14px 5px 6px;font-size:15px;color:${T.ink};margin:0 0 10px 0}
.zj-kim i{font:700 11px/1 ${MONO};letter-spacing:.08em;background:${T.ink};color:#fff;border-radius:999px;padding:5px 8px;font-style:normal}
.zj-row{display:flex;align-items:stretch;gap:0}
.zj-ar{flex:0 0 26px;display:flex;align-items:center;justify-content:center;color:#B4BAC6;font-size:20px;font-weight:700;transition:color .4s}
.zj-ar.on{color:${T.ink2}}
.zj-c{flex:1 1 0;min-width:0;position:relative;background:${T.paper};border:2px solid ${T.line};border-radius:16px;padding:10px 12px 12px;min-height:128px;display:flex;flex-direction:column;gap:6px;transition:all .45s}
.zj-c h5{margin:0;font:700 12px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--c)}
.zj-c .tx{font-size:15px;line-height:1.38;color:${T.ink};animation:mk-up .45s ease both}
.zj-c .q{flex:1;display:flex;align-items:center;justify-content:center;font:800 40px/1 ${SANS};color:#C9CED8}
.zj-c.full{border-color:color-mix(in srgb,var(--c) 45%,#fff)}
.zj-c.hot{border-color:var(--c);background:var(--bg);box-shadow:0 8px 22px color-mix(in srgb,var(--c) 22%,transparent);transform:translateY(-3px)}
.zj-c.red{border-color:${T.accent};border-style:dashed;background:#FFF6F3}
.zj-c.red .q{color:${T.accent};animation:zj-pulse 1.6s ease-in-out infinite}
.zj-c.dim{opacity:.38;border-style:dashed}
.zj-c.ok{border-color:${T.green};background:#F3FBF7}
.zj-c.empty{border-style:dashed}
.zj-under{font-size:12.5px;line-height:1.35;color:${T.ink2};border-top:1px dashed ${T.line};padding-top:6px;margin-top:auto}
.zj-x{align-self:flex-start;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:5px 12px;font:700 13px/1 ${SANS};cursor:pointer;animation:zj-pulse 1.6s ease-in-out infinite;margin-top:auto}
.zj-x:hover{background:${T.accent};color:#fff}
.zj-stamp{position:absolute;right:-8px;top:-12px;transform:rotate(8deg);border:2.5px solid ${T.accent};color:${T.accent};background:#fff;border-radius:8px;padding:3px 10px;font:800 15px/1.1 ${MONO};letter-spacing:.08em;text-transform:uppercase;animation:zj-stamp .5s cubic-bezier(.2,1.6,.4,1) both;box-shadow:0 4px 12px rgba(226,69,31,.18)}
.zj-line{margin-top:10px;font:13px/1.4 ${MONO};color:${T.ink2};background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:7px 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zj-line b{color:${T.ink}}
.zj-all .zj-c.full,.zj-all .zj-c.hot{border-color:${T.green};background:#F3FBF7}
@keyframes zj-pulse{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes zj-stamp{0%{opacity:0;transform:rotate(8deg) scale(2.2)}100%{opacity:1;transform:rotate(8deg) scale(1)}}
.zm{display:grid;grid-template-columns:170px repeat(4,minmax(0,1fr));gap:6px;align-items:stretch;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:8px;transition:all .35s}
.zm.on{border-color:${T.ink2};box-shadow:0 6px 16px rgba(15,17,21,.06)}
.zm.mine{border-color:${T.accent}}
.zm .hd{font-size:13.5px;font-weight:700;line-height:1.3;display:flex;flex-direction:column;justify-content:center;gap:4px}
.zm .hd small{font:600 10.5px/1 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.accent}}
.zm .cl{border-radius:9px;padding:5px 7px;font-size:12px;line-height:1.3;border:1.5px solid var(--c);background:var(--bg);color:${T.ink};min-height:44px}
.zm .cl b{display:block;font:700 9.5px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--c);margin-bottom:3px}
.zm .cl.e{border-style:dashed;background:#fff;color:${T.ink3}}
.zm .cl.e.r{border-color:${T.accent};color:${T.accent}}
.zm .cl.g{font-style:italic}
.tl{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:14px}
.tl:before{content:'';position:absolute;left:4%;right:4%;top:15px;height:3px;background:${T.line};border-radius:2px}
.tl>div{position:relative;text-align:center;transition:opacity .4s}
.tl>div.off{opacity:.28}
.tl .dt{width:30px;height:30px;margin:0 auto 8px;border-radius:50%;background:${T.paper};border:3px solid ${T.line};position:relative;z-index:1;transition:all .4s}
.tl>div.on .dt{border-color:${T.accent};background:${T.accent};box-shadow:0 0 0 5px rgba(226,69,31,.15)}
.tl>div.seen .dt{border-color:${T.ink2};background:${T.ink2}}
.tl .y{font:800 20px/1 ${SANS};color:${T.ink}}
.tl .nm{font:700 13px/1.2 ${MONO};color:${T.accent};margin:5px 0 4px}
.tl .ds{font-size:13px;line-height:1.38;color:${T.ink2}}
.lane{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.lane+.lane{margin-top:10px}
.lane.off{opacity:.3}
.lane .lh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.lane .lh b{font:700 12px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase}
.lane .lh span{font-size:12.5px;color:${T.ink3}}
.lane .st{display:flex;align-items:stretch;gap:4px}
.lane .st>div{flex:1 1 0;min-width:0;border-radius:9px;padding:7px 8px;font-size:12.5px;line-height:1.3;background:${T.chip};border:1px solid ${T.chipLine};display:flex;align-items:center;position:relative;transition:all .4s}
.lane .st>span{align-self:center;color:${T.ink3};font-weight:700}
.lane .st>div.r{background:#FFF0EB;border-color:#F4B9A6;color:#9A2E12;font-weight:600}
.lane .st>div.g{background:#E3F5EC;border-color:#B8E3CC;color:#0B5C40;font-weight:600}
.lane .st>div.p{background:#FFF0EB;border-color:${T.accent};color:${T.ink};font-weight:700}
.lane .st>div.gr{background:#F1F2F5;color:${T.ink3};border-style:dashed}
.lane .st>div .nt{position:absolute;left:0;right:0;top:100%;margin-top:4px;font-size:11px;color:${T.ink3};text-decoration:none;text-align:center}
.life{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.life>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.life>div.on{border-color:var(--c);box-shadow:0 6px 16px rgba(15,17,21,.07)}
.life>div.off{opacity:.3}
.life h4{margin:0 0 4px;font:800 17px/1.2 ${SANS};color:var(--c)}
.life p{margin:6px 0 0;font-size:13px;line-height:1.38;color:${T.ink2}}
.life svg{display:block;width:100%;height:58px}
.frac{display:grid;grid-template-columns:1.4fr 1fr;gap:10px;margin-top:10px;animation:mk-up .45s ease both}
.frac>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4}
.frac .fr{display:flex;flex-direction:column;align-items:center;font-weight:700;text-align:center}
.frac .fr hr{width:90%;border:0;border-top:2px solid ${T.ink};margin:6px 0}
.frac .ba{display:flex;gap:10px;align-items:flex-end;justify-content:center;height:70px}
.frac .ba div{width:42px;border-radius:6px 6px 0 0;background:#E3E6EC;display:flex;align-items:flex-start;justify-content:center;font-weight:800;color:${T.ink3};padding-top:4px}
.frac .ba div+div{background:#F1EBFE;color:${T.purple}}
.frac .bl{display:flex;gap:10px;justify-content:center;font:600 11px/1 ${MONO};color:${T.ink3};margin-top:4px}
.frac .bl span{width:42px;text-align:center}
.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
.ideas button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;text-align:left;font:600 15px/1.35 ${SANS};color:${T.ink};cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:all .25s}
.ideas button:hover:not(:disabled){border-color:${T.ink};transform:translateY(-2px)}
.ideas button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.ideas button.sel{border-color:${T.blue};background:#E8F4FB}
.ideas button.sel .l{background:${T.blue};color:#fff}
.ideas button.off{opacity:.4}
.ideas button:disabled{cursor:default}
@media (max-height:760px){.zj-c{min-height:112px}.tl{margin-top:8px}.lane{padding:8px 10px}}
`;
function useCssZj() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-zj', CSS_ZJ], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// c — 4 matn (null bo'lsa bo'sh); st — 4 holat; n — nechta bo'g'in (3 yoki 4); under — bo'g'in ostidagi savol/izoh;
// x — og'riq bo'g'inida «✕ Olib tashlash» tugmasi (onX); bezak — yechim ustida muhr; line — ostidagi satr
function Zanjir({ kim, c = [], st = [], n = 4, under = [], onX, bezak, line, all, max = 1.15, h }) {
  const L = LINKS().slice(0, n);
  const H = h || (130 + (kim ? 42 : 0) + (under.some(Boolean) ? 44 : 0) + (line ? 46 : 0));
  return <N1Fit w={760} h={H} max={max}>
    <div className={'zj' + (all ? ' zj-all' : '')}>
      {kim ? <div className="zj-kim"><i>{t('KIM', 'КТО')}</i>{kim}</div> : null}
      <div className="zj-row">
        {L.map((l, i) => {
          const s = st[i] || (c[i] ? 'full' : 'empty');
          const showTx = c[i] && !['empty', 'red', 'dim'].includes(s);
          return <React.Fragment key={l.k}>
            {i ? <span className={'zj-ar' + (showTx && c[i - 1] ? ' on' : '')}>→</span> : null}
            <div className={'zj-c ' + s} style={{ '--c': l.c, '--bg': l.bg }}>
              <h5>{l.n}</h5>
              {showTx ? <span className="tx" key={c[i]}>{c[i]}</span> : <span className="q">?</span>}
              {i === 0 && onX ? <button className="zj-x" onClick={onX}>✕ {t('Olib tashlash', 'Убрать')}</button> : null}
              {under[i] ? <div className="zj-under">{under[i]}</div> : null}
              {i === 1 && bezak ? <span className="zj-stamp">{t('bezak', 'украшение')}</span> : null}
            </div>
          </React.Fragment>;
        })}
      </div>
      {line ? <div className="zj-line">{line}</div> : null}
    </div>
  </N1Fit>;
}
// Kichik zanjir (6-, 11-ekran): sarlavha + to'rt katakcha; cells[i] = matn | null; red — bo'sh og'riq qizil
function ZMini({ h, tag, cells, on, mine, red, guess }) {
  const L = LINKS();
  return <div className={'zm' + (on ? ' on' : '') + (mine ? ' mine' : '')}>
    <div className="hd">{mine ? <small>{t('Sizning tanlovingiz', 'Ваш выбор')}</small> : tag ? <small style={{ color: T.ink3 }}>{tag}</small> : null}{h}</div>
    {L.map((l, i) => {
      const v = cells[i];
      const e = v == null;
      return <div key={l.k} className={'cl' + (e ? ' e' : '') + (e && i === 0 && red ? ' r' : '') + (i === 0 && guess && e ? ' g' : '')} style={{ '--c': l.c, '--bg': l.bg }}>
        <b>{l.n}</b>{e ? (i === 0 && guess ? guess : '?') : v}
      </div>;
    })}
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
