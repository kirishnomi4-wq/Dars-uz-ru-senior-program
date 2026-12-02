
// ============================================================
//  Darsning rasmi (M51): «Savol → uch darvoza → javob → yozuv». Bitta rasm muqovadan yakungacha; joylashuv,
//  rang va nomlar o'zgarmaydi — faqat holat. Qat'iy quti 760×456, sahna eniga N1Fit bilan moslashadi.
//  Holat (props): q — savol matni; a — javob; kind — 'fakt' | tokcha kaliti | 'umumiy' | null; gates — [0|1|2 → 'ok'|'bad'|undefined];
//  trays — { maqtov: matn, … } (tokchaga tushgan javob); rows — 5 ta matn yoki null; hot — 'row:N' | 'tray:k' (shu qadamda tushgan joy);
//  idea — savol kartasida «g'oya aytildi» belgisi; tag — rasm tepasidagi kichik izoh.
// ============================================================
const CSS_PM = `
.pm-pic{position:absolute;inset:0;font:14px/1.35 ${SANS};color:${T.ink}}
.pm-card{position:absolute;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 14px;box-shadow:0 6px 18px rgba(15,17,21,.06);transition:border-color .35s,background .35s,opacity .35s}
.pm-lbl{font:600 10.5px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${T.ink3};margin:0 0 7px;display:flex;justify-content:space-between;gap:8px}
.pm-q{font-size:15px;font-weight:600;line-height:1.38}
.pm-q.none{color:${T.ink3};font-size:26px;font-weight:700}
.pm-card.pm-ok{border-color:${T.green}}
.pm-card.pm-bad{border-color:${T.accent}}
.pm-card.idea{background:#FFF7F3}
.pm-bub{position:relative;background:#F0F2F5;border-radius:12px;padding:7px 10px;font-size:13.5px;line-height:1.34;animation:mk-up .4s ease both}
.pm-bub.pm-ok{background:#E3F5EC;color:#0B5C40}
.pm-bub.pm-bad{background:#FFF0EB;color:#9A2E12}
.pm-gates{position:absolute;display:grid;gap:7px}
.pm-gate{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:999px;border:1.5px solid ${T.line};background:${T.paper};font-size:12.5px;font-weight:600;color:${T.ink2};white-space:nowrap;transition:all .35s}
.pm-gate b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${T.chip};font:700 11px/1 ${MONO};color:${T.ink2}}
.pm-gate.pm-ok{border-color:${T.green};color:${T.green}}
.pm-gate.pm-ok b{background:${T.green};color:#fff}
.pm-gate.pm-bad{border-color:${T.accent};color:${T.accent};animation:pm-shake .45s ease}
.pm-gate.pm-bad b{background:${T.accent};color:#fff}
.pm-gate.pm-dim{opacity:.45}
@keyframes pm-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.pm-ar{position:absolute;height:2px;background:${T.line}}
.pm-ar::after{content:'';position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:7px solid ${T.line};border-right:0}
.pm-trays{position:absolute;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.pm-tray{background:#EEF0F4;border:1.5px dashed #CDD2DA;border-radius:12px;padding:7px 10px;height:78px;overflow:hidden;transition:all .35s}
.pm-tray .n{font:700 12px/1 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.ink3}}
.pm-tray .v{margin-top:5px;font-size:12px;line-height:1.25;color:${T.ink2};overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.pm-tray.full{background:#FFF0EB;border-style:solid;border-color:#F3B9A6}
.pm-tray.full .n{color:${T.accent}}
.pm-tray.hot{box-shadow:0 0 0 3px rgba(226,69,31,.22);animation:mk-up .35s ease both}
.pm-rec{position:absolute;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;overflow:hidden;box-shadow:0 6px 18px rgba(15,17,21,.06)}
.pm-rec .hd{display:flex;justify-content:space-between;align-items:center;padding:9px 14px;border-bottom:1px solid ${T.line};font:600 11px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:${T.ink3}}
.pm-rec .hd b{font:700 13px/1 ${SANS};letter-spacing:0;text-transform:none;color:${T.ink}}
.pm-rec .hd b.g{color:${T.green}}
.pm-row{display:grid;grid-template-columns:28px 196px minmax(0,1fr);align-items:center;gap:10px;padding:0 14px;height:40px;border-bottom:1px solid #F0F2F5;transition:background .35s}
.pm-row:last-child{border-bottom:0}
.pm-row i{font:700 11px/1 ${MONO};color:${T.ink3};font-style:normal}
.pm-row .k{font-size:12.5px;font-weight:600;color:${T.ink2}}
.pm-row .v{font-size:13px;line-height:1.3;color:${T.ink3};overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.pm-row.on .v{color:${T.ink};font-style:italic}
.pm-row.on i{color:${T.green}}
.pm-row.hot{background:#E3F5EC}
.pm-row.dim{opacity:.4}
.pm-nam{font:600 10px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.yellow};background:#FFF6E0;border:1px solid #F1DDA8;border-radius:999px;padding:3px 8px}
.pm-strip{margin-top:10px;background:${T.code};color:${T.codeInk};border-radius:10px;padding:9px 14px;font:12.5px/1.45 ${MONO};display:flex;gap:8px;flex-wrap:wrap;align-items:baseline}
.pm-strip .l{color:${T.codeDim}}
.pm-strip .g{color:#7EE2B8}
.pm-strip .r{color:#FF9F86}
.pm-act{cursor:pointer;border:2px solid ${T.accent} !important;animation:mk-pulse 1.4s ease infinite}
.pm-act:hover{background:#FFF7F3}
.pm-qs{display:grid;gap:10px;margin-top:12px}
.pm-qbtn{display:flex;gap:12px;align-items:flex-start;text-align:left;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px;font:15px/1.4 ${SANS};color:${T.ink};cursor:pointer;transition:all .25s}
.pm-qbtn:hover:not(:disabled){border-color:${T.ink}}
.pm-qbtn .l{flex:0 0 auto;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:${T.chip};font:700 12px/1 ${MONO};color:${T.ink2}}
.pm-qbtn.pm-ok{border-color:${T.green};background:#E3F5EC}
.pm-qbtn.pm-bad{border-color:${T.accent};background:#FFF0EB}
.pm-qbtn.pm-off{opacity:.45}
.pm-qbtn small{display:block;margin-top:4px;font-size:13px;font-weight:600}
.pm-qbtn.pm-ok small{color:${T.green}}.pm-qbtn.pm-bad small{color:${T.accent}}
.pm-sum{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.pm-sum>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px}
.pm-sum b{display:block;font-size:15px;margin-bottom:4px}
.pm-sum .a b{color:${T.accent}}.pm-sum .b b{color:${T.green}}
.pm-sum span{font-size:13.5px;color:${T.ink2}}
.pm-plan{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:12px}
.pm-plan>div{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 9px;font-size:12px;line-height:1.3;color:${T.ink2};transition:all .35s}
.pm-plan>div b{display:block;font:700 11px/1 ${MONO};color:${T.ink3};margin-bottom:4px}
.pm-plan>div.hl{border-color:${T.accent};color:${T.ink}}.pm-plan>div.hl b{color:${T.accent}}
.pm-plan>div.dim{opacity:.45}
@media (max-height:760px){.pm-strip{margin-top:6px;padding:6px 12px;font-size:12px}.pm-qs{gap:7px;margin-top:8px}.pm-qbtn{padding:9px 12px;font-size:14px}.pm-sum{margin-top:8px}.pm-plan{margin-top:8px}}
`;
function useCssPm() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pm');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pm'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PM) s.textContent = CSS_PM;
  }, []);
}

const GATES = () => [t('Kimning hayoti?', 'Чья жизнь?'), t('Qaysi zamon?', 'Какое время?'), t('Kim gapiryapti?', 'Кто говорит?')];
// Rasm: 760×456
function IntervyuMashina({ q, a, kind, gates = [], trays = {}, rows = [], hot, idea, actQ, onAct, namuna = true, max = 1.15 }) {
  const facts = rows.filter(Boolean).length;
  const cardCls = kind === 'fakt' ? ' pm-ok' : kind ? ' pm-bad' : '';
  return (
    <N1Fit w={760} h={460} max={max}>
      <div className="pm-pic">
        <div className={'pm-card' + cardCls + (idea ? ' idea' : '') + (actQ ? ' pm-act' : '')} style={{ left: 0, top: 0, width: 300, height: 120 }} onClick={actQ ? onAct : undefined} data-act={actQ ? 1 : undefined}>
          <div className="pm-lbl"><span>{t('Savol · siz', 'Вопрос · вы')}</span>{idea ? <span style={{ color: T.accent }}>{t("g'oya aytildi", 'идея сказана')}</span> : null}</div>
          {actQ ? <div className="pm-q" style={{ color: T.accent }}>{actQ}</div> : q ? <div className="pm-q" key={q}>{q}</div> : <div className="pm-q none">?</div>}
        </div>
        <div className="pm-ar" style={{ left: 304, top: 60, width: 20 }} />
        <div className="pm-gates" style={{ left: 330, top: 8, width: 150 }}>
          {GATES().map((g, i) => <div key={i} className={'pm-gate' + (gates[i] ? ' pm-' + gates[i] : '')}><b>{i + 1}</b>{g}</div>)}
        </div>
        <div className="pm-ar" style={{ left: 484, top: 60, width: 18 }} />
        <div className={'pm-card' + (kind === 'fakt' ? ' pm-ok' : '')} style={{ left: 506, top: 0, width: 254, height: 120 }}>
          <div className="pm-lbl"><span>{t('Suhbatdosh', 'Собеседник')}</span><span>{KIM()}</span></div>
          {a ? <div key={a} className={'pm-bub' + (kind === 'fakt' ? ' pm-ok' : kind ? ' pm-bad' : '')}>«{a}»</div> : <div className="pm-bub" style={{ color: T.ink3 }}>…</div>}
        </div>
        <div className="pm-trays" style={{ left: 0, top: 134, width: 760 }}>
          {TRAYS().map((x) => <div key={x.k} className={'pm-tray' + (trays[x.k] ? ' full' : '') + (hot === 'tray:' + x.k ? ' hot' : '')}>
            <div className="n">{x.n}</div>
            <div className="v">{trays[x.k] ? '«' + trays[x.k] + '»' : t("bo'sh javob", 'пустой ответ')}</div>
          </div>)}
        </div>
        <div className="pm-rec" style={{ left: 0, top: 220, width: 760, height: 240 }}>
          <div className="hd"><span>{t('Yozuv · kim: ', 'Запись · кто: ') + KIM()}</span><span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>{namuna ? <span className="pm-nam">{t('namuna gaplar', 'пример реплик')}</span> : null}<b className={facts ? 'g' : ''}>{t('Yozuvda: ', 'В записи: ') + facts + t(' fakt', ' факт.')}</b></span></div>
          {ROWS().map((k, i) => <div key={i} className={'pm-row' + (rows[i] ? ' on' : '') + (hot === 'row:' + i ? ' hot' : '')}>
            <i>{i + 1}</i><span className="k">{k}</span><span className="v">{rows[i] ? '«' + rows[i] + '»' : '—'}</span>
          </div>)}
        </div>
      </div>
    </N1Fit>
  );
}
// Rasm ostidagi qora satr (M51-3): hozirgi savol → javob → qayerga tushdi
function PmStrip({ q, a, to, ok }) {
  if (!q) return null;
  return <div className="pm-strip"><span className="l">{t('Savol:', 'Вопрос:')}</span><span>{q}</span><span className="l">→</span><span className={ok ? 'g' : 'r'}>«{a}»</span><span className="l">→</span><span className={ok ? 'g' : 'r'}>{to}</span></div>;
}
const trayName = (k) => (TRAYS().find((x) => x.k === k) || { n: t('umumiy gap', 'общая фраза') }).n;
// Bo'sh javob → darvozalar holati: to'xtagan darvozagacha ok, o'zi bad
const gatesFor = (kind) => kind === 'fakt' ? ['ok', 'ok', 'ok'] : kind ? [0, 1, 2].map((i) => (i < GATE_OF[kind] ? 'ok' : i === GATE_OF[kind] ? 'bad' : 'dim')) : [];
