
// ============================================================
//  PM SAHNALARI (F-1201-20, PM mentor kursi) — umumiy bo'lak, faqat PM darslariga yig'iladi (texnik darslar yig'ilmaydi).
//  DocCheck — hujjat yoki ro'yxatda bitta satrni bosish (LineCheck'ning qora kod paneli o'rniga oq varaq; tuzatish M2/M36).
//  FindAll  — matnda HAMMA xato joyni topish; har topilgani o'sha zahoti tuzatilgan holatga o'tadi (qizil → yashil).
//  Ikkalasi tekshiruv protokoli bo'yicha: onAnswer({ type: 'mc', correct, tries, firstTry }), ovoz q → ok/hint (MCRetry kabi).
// ============================================================
const CSS_PMX = `
.pmx-doc{background:${T.paper};border:1.5px solid ${T.line};border-radius:16px;box-shadow:0 10px 30px rgba(15,17,21,.08);overflow:hidden}
.pmx-doc .hd{padding:12px 18px;border-bottom:1px solid ${T.line};display:flex;justify-content:space-between;gap:10px;align-items:baseline}
.pmx-doc .hd b{font-size:15px}
.pmx-doc .hd span{font:600 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.pmx-ln{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;width:100%;text-align:left;border:0;border-bottom:1px solid #F0F2F5;background:transparent;padding:12px 18px;font:15px/1.45 ${SANS};color:${T.ink};cursor:pointer;transition:background .25s}
.pmx-ln:last-child{border-bottom:0}
.pmx-ln:hover:not(:disabled){background:#F6F7F9}
.pmx-ln:disabled{cursor:default}
.pmx-ln i{font:700 12px/1.9 ${MONO};color:${T.ink3};font-style:normal}
.pmx-ln.bad{background:#FFF0EB}
.pmx-ln.bad .why{color:${T.accent}}
.pmx-ln .why{display:block;margin-top:4px;font-size:13px;font-weight:600;color:${T.ink2}}
.pmx-ln.off{opacity:.55}
.pmx-ln.gone .tx{color:#B4231B;text-decoration:line-through;text-decoration-thickness:2px}
.pmx-ln.gone{background:#FDE8E4}
.pmx-ln.neu{background:#E3F5EC;animation:mk-up .45s ease both}
.pmx-ln.neu .tx{color:#0B5C40;font-weight:600}
.pmx-ln.neu i{color:${T.green}}
.pmx-ln .who{font:700 11px/1 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.ink3};margin-right:6px}
.pmx-ln .ans{display:block;margin-top:5px;font-size:13.5px;color:${T.ink2};font-style:italic}
.pmx-ln.neu .ans{color:#0B5C40}
.pmx-cnt{display:flex;gap:10px;align-items:center;margin:12px 0 0;font-size:14px;color:${T.ink2}}
.pmx-cnt b{font:700 15px/1 ${MONO};color:${T.ink}}
.pmx-cnt .dots{display:flex;gap:6px}
.pmx-cnt .dots i{width:12px;height:12px;border-radius:50%;background:${T.line};transition:background .3s}
.pmx-cnt .dots i.on{background:${T.green}}
@media (max-height:760px){.pmx-ln{padding:8px 16px;font-size:14px}.pmx-doc .hd{padding:9px 16px}}
`;
function useCssPmx() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pmx');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pmx'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PMX) s.textContent = CSS_PMX;
  }, []);
}

// Hujjatda bitta satr: lines — [{ tx, who? }], target — indeks, fixed — tuzatilgan matn, wrong — {i: izoh}
function DocCheck({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, head, headTag, lines, target, fixed, wrong = {}, ok, okShort, hint, side, demak }) {
  useCssPmx();
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount', waits_for: { type: 'option_picked' } }], [q, review]);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [bad, setBad] = useState(stored ? stored.bad || [] : []);
  const [solved, setSolved] = useState(!!(stored && stored.correct));
  const pick = (i) => {
    if (solved || bad.includes(i)) return;
    if (bad.length === 0) audio.triggerEvent('option_picked');
    if (i === target) { setSolved(true); sfx.playCorrect(); onAnswer({ picked: i, correct: true, tries: bad.length + 1, firstTry: bad.length === 0, bad, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); }
    else { setBad((b) => [...b, i]); sfx.playWrong(); setTimeout(() => audio.pushOneOff(voice((wrong[i] ? wrong[i] + ' ' : '') + hint)), 300); }
  };
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={solved} nextDisabled={!solved} lockHint={t("Bo'sh savolni toping", 'Найдите пустой вопрос')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow} · {t('1-urinish hisoblanadi', 'считается 1-я попытка')}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          <p className="mk-now" dangerouslySetInnerHTML={html(task)} />
          {(bad.length > 0 || solved) && (
            <div className="mk-fb" key={bad.length + (solved ? 'ok' : '')} style={{ '--c': solved ? T.green : T.accent, '--bg': solved ? '#E3F5EC' : '#FFF0EB' }}>
              <b>{solved ? t("To'g'ri", 'Верно') : t('Bu emas', 'Не это')}</b><span dangerouslySetInnerHTML={html(solved ? (okShort || digits(ok)) : digits(hint))} />
            </div>
          )}
          {solved && demak ? <p className="mk-now" style={{ marginTop: 12, fontSize: 16 }}><b>{t('Demak,', 'Значит,')}</b> {demak}</p> : null}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div className="pmx-doc">
            <div className="hd"><b>{head}</b>{headTag ? <span>{headTag}</span> : null}</div>
            {lines.map((l, i) => {
              const isT = i === target;
              const cls = 'pmx-ln' + (solved && isT ? ' gone' : bad.includes(i) ? ' bad' : solved ? ' off' : '');
              return <React.Fragment key={i}>
                <button className={cls} disabled={solved || bad.includes(i)} onClick={() => pick(i)}><i>{i + 1}</i><span><span className="tx">{l.who ? <span className="who">{l.who}</span> : null}{l.tx}</span>{bad.includes(i) && wrong[i] ? <small className="why">{wrong[i]}</small> : null}</span></button>
                {solved && isT ? <div className="pmx-ln neu"><i>{i + 1}</i><span><span className="tx">{fixed}</span></span></div> : null}
              </React.Fragment>;
            })}
          </div>
          {side ? side(solved) : null}
        </div>
      </div>
    </Stage>
  );
}

// Hamma xato joyni topish: items — [{ who, tx, ans?, bad: bool, fix?, fixAns?, why? }]; topilgan har biri darhol tuzatiladi
function FindAll({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, head, headTag, items, ok, okShort, hint, side, demak, lockHint }) {
  useCssPmx();
  const need = items.filter((x) => x.bad).length;
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount', waits_for: { type: 'option_picked' } }], [q, review]);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [found, setFound] = useState(stored && stored.correct ? items.map((x, i) => (x.bad ? i : -1)).filter((i) => i >= 0) : []);
  const [miss, setMiss] = useState(stored ? stored.bad || [] : []);
  const solved = found.length === need;
  const pick = (i) => {
    if (solved || found.includes(i) || miss.includes(i)) return;
    if (found.length === 0 && miss.length === 0) audio.triggerEvent('option_picked');
    if (items[i].bad) {
      const nf = [...found, i]; setFound(nf); sfx.playCorrect();
      if (nf.length === need) { onAnswer({ correct: true, tries: nf.length + miss.length, firstTry: miss.length === 0, bad: miss, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); }
    } else { setMiss((m) => [...m, i]); sfx.playWrong(); setTimeout(() => audio.pushOneOff(voice((items[i].why ? items[i].why + ' ' : '') + hint)), 300); }
  };
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={solved} nextDisabled={!solved} lockHint={lockHint || t('Hammasini toping', 'Найдите все')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow} · {t('1-urinish hisoblanadi', 'считается 1-я попытка')}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          <p className="mk-now" dangerouslySetInnerHTML={html(task)} />
          <div className="pmx-cnt"><span>{t('Topildi:', 'Найдено:')}</span><b>{found.length} / {need}</b><span className="dots">{items.filter((x) => x.bad).map((_, k) => <i key={k} className={k < found.length ? 'on' : ''} />)}</span></div>
          {(miss.length > 0 || solved) && (
            <div className="mk-fb" key={miss.length + (solved ? 'ok' : '')} style={{ '--c': solved ? T.green : T.accent, '--bg': solved ? '#E3F5EC' : '#FFF0EB', marginTop: 12 }}>
              <b>{solved ? t("Hammasi topildi", 'Всё найдено') : t('Bu emas', 'Не это')}</b><span dangerouslySetInnerHTML={html(solved ? (okShort || digits(ok)) : digits(hint))} />
            </div>
          )}
          {solved && demak ? <p className="mk-now" style={{ marginTop: 12, fontSize: 16 }}><b>{t('Demak,', 'Значит,')}</b> {demak}</p> : null}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div className="pmx-doc">
            <div className="hd"><b>{head}</b>{headTag ? <span>{headTag}</span> : null}</div>
            {items.map((x, i) => {
              const fx = found.includes(i);
              const cls = 'pmx-ln' + (fx ? ' neu' : miss.includes(i) ? ' bad' : solved ? ' off' : '');
              return <button key={i} className={cls} disabled={solved || fx || miss.includes(i)} onClick={() => pick(i)}>
                <i>{i + 1}</i>
                <span>
                  <span className="tx"><span className="who">{x.who}</span>{fx ? x.fix : x.tx}</span>
                  {(fx ? x.fixAns : x.ans) ? <span className="ans">{t('Mentor: ', 'Ментор: ')}«{fx ? x.fixAns : x.ans}»</span> : null}
                  {miss.includes(i) && x.why ? <small className="why">{x.why}</small> : null}
                </span>
              </button>;
            })}
          </div>
          {side ? side(found, solved) : null}
        </div>
      </div>
    </Stage>
  );
}

// PM amaliyoti (F-1201-20, CustDev GATE M 5-javob): texnik `Practice` dan farqi — qadamda buyruq emas, ish matni (`do`);
// yordam oynasi nomi «Qiynalyapsizmi?» (texnik darslardagi «Boshqacha chiqdimi?» o'rnida). Dvigatelning o'ziga tegilmaydi.
const PM_HELP_ROW = () => [t('Hech biri emas', 'Ничего не подошло'), t("Skrinshot va savolingiz matnini mentor-kurs Telegram guruhiga yuboring; darsni to'xtatmang, keyingi ekranga o'ting", 'Скриншот и текст вопроса отправьте в Telegram-группу курса для менторов; урок не останавливайте, переходите к следующему экрану')];
function PmHelpModal({ rows, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="mk-modal" role="dialog" aria-modal="true" aria-label={t('Qiynalyapsizmi?', 'Трудно?')} onClick={onClose}>
      <div className="box" onClick={(e) => e.stopPropagation()}>
        <div className="hd">
          <b>{t('Qiynalyapsizmi?', 'Трудно?')}</b>
          <span>{t(`${rows.length} ta holat va yechim`, `ситуации и решения: ${rows.length}`)}</span>
          <button type="button" className="x" aria-label={t('Yopish', 'Закрыть')} onClick={onClose}>✕</button>
        </div>
        <div className="bd"><table className="mk-tbl"><tbody>{rows.map(([a, c]) => <tr key={a}><td><b>{a}</b></td><td>{c}</td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
function PmPractice({ p, S, steps, trouble, proof }) {
  const b = useBeats(S.segments, p.review);
  const { seg, beat } = b;
  const [checked, setChecked] = useState(p.stored && p.stored.checked ? p.stored.checked : []);
  const [proofVal, setProofVal] = useState(p.stored && p.stored.proof ? p.stored.proof : '');
  const [tOpen, setTOpen] = useState(false);
  const verdict = proof ? proof.check(proofVal.trim()) : true; // true | matn (xato izohi)
  const proofOk = verdict === true;
  const report = (n, pv) => { const v = proof ? proof.check(pv.trim()) : true; p.onAnswer({ type: 'practice', checked: n, proof: pv, proofOk: v === true, done: n.length === steps.length && v === true }); };
  const toggle = (i) => { const n = checked.includes(i) ? checked.filter((x) => x !== i) : [...checked, i]; setChecked(n); report(n, proofVal); };
  const onProof = (v) => { setProofVal(v); report(checked, v); };
  const allDone = checked.length === steps.length && proofOk;
  const rows = [...(trouble || []), PM_HELP_ROW()];
  return (
    <Stage kicker={S.kicker} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={b.done && allDone} nextDisabled={!(b.done && allDone)} lockHint={!allDone ? t("Katakchalar va isbotni to'ldiring", 'Отметьте пункты и заполните подтверждение') : t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say eyebrow={S.eyebrow} title={S.title} segments={S.segments} beat={beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review}
          below={<><div className="mk-card" style={{ background: allDone ? '#E3F5EC' : T.paper, borderColor: allDone ? T.green : T.line }}><h5>{t('Bajarildi', 'Выполнено')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{checked.length} / {steps.length} {t('qadam', 'шагов')}{proof ? (proofOk && proofVal.trim() ? t(' · isbot ✓', ' · подтверждение ✓') : t(' · isbot kutilmoqda', ' · ждём подтверждение')) : ''}</div>
            {proof && <div style={{ marginTop: 10 }}><div className="exp" style={{ marginBottom: 4, fontWeight: 700, color: proofOk && proofVal.trim() ? T.green : T.ink }}>{t('Isbot', 'Подтверждение')}: {proof.label}</div><input className={`mk-input${proofOk && proofVal.trim() ? '' : ' need'}`} value={proofVal} placeholder={proof.placeholder} onChange={(e) => onProof(e.target.value)} />{proofVal.trim() && !proofOk && <div className="exp" style={{ color: T.accent, marginTop: 4 }}>{verdict}</div>}</div>}
          </div>
          <Block at={S.tableAt} beat={beat}><div className="mk-light mk-trouble" style={{ padding: 0, marginTop: 10 }}>
            <button type="button" className={`mk-trbtn${beat === S.tableAt && !tOpen ? ' hot' : ''}`} aria-haspopup="dialog" aria-expanded={tOpen} onClick={() => setTOpen(true)}>
              <span className="q">{t('Qiynalyapsizmi?', 'Трудно?')}</span>
              <span className="n">{t(`${rows.length} ta holat va yechim`, `ситуации и решения: ${rows.length}`)}</span>
              <span className="ar" aria-hidden="true">↗</span>
            </button>
          </div></Block></>} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div style={{ display: 'grid', gap: 8 }}>
            {steps.map((s, i) => (
              <div key={i} className={`mk-step${(seg.hl || []).includes(i) ? ' hl' : ''}`} style={{ opacity: (seg.hl || []).length && !seg.hl.includes(i) ? 0.55 : 1 }}>
                <input type="checkbox" checked={checked.includes(i)} onChange={() => toggle(i)} />
                <div className="t"><b>{i + 1}. {s.t}</b><div style={{ fontSize: 14.5, lineHeight: 1.5, color: T.ink2, margin: '2px 0 4px' }}>{s.do}</div><div className="exp">{t('Kutilgan:', 'Ожидается:')} {s.exp}</div></div>
              </div>
            ))}
          </div>
          {tOpen && <PmHelpModal rows={rows} onClose={() => setTOpen(false)} />}
        </div>
      </div>
    </Stage>
  );
}

// ============================================================
//  Saralash (Sort) va Zanjir yig'ish (ChainBuild) — PM darslari uchun umumiy (F-1201-20, 1-dars bilan qurildi; JTBD, MVP,
//  Prioritet, Story, PRD, O'sish, Pitch darslarida ham). Karta tanlanadi → ustun/bo'g'in bosiladi; to'g'ri — joyiga, xato — sababi.
// ============================================================
const CSS_PMS = `
.pms-cols{display:grid;gap:10px}
.pms-col{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;min-height:96px;display:flex;flex-direction:column;gap:6px;transition:border-color .25s,background .25s}
.pms-col.pick{border-color:${T.accent};background:#FFF7F3;cursor:pointer}
.pms-col.pick:hover{box-shadow:0 0 0 3px rgba(226,69,31,.15)}
.pms-col h4{margin:0 0 2px;font:700 12px/1.2 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.ink2}}
.pms-in{background:#E3F5EC;border:1px solid #B8E3CC;color:#0B5C40;border-radius:9px;padding:6px 9px;font-size:13px;line-height:1.35;animation:mk-up .35s ease both}
.pms-pool{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pms-card{background:${T.paper};border:1.5px solid ${T.line};border-radius:11px;padding:8px 11px;font:14px/1.38 ${SANS};color:${T.ink};text-align:left;cursor:pointer;max-width:100%;transition:all .2s}
.pms-card:hover{border-color:${T.ink}}
.pms-card.sel{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.18)}
.pms-card.shake{animation:pm-shake .45s ease;border-color:${T.accent}}
.pms-card.gone{opacity:.35;text-decoration:line-through;cursor:default}
.pms-why{margin-top:10px;border-left:3px solid ${T.accent};background:#FFF0EB;border-radius:0 10px 10px 0;padding:8px 12px;font-size:14px;color:#9A2E12;animation:mk-up .3s ease both}
.pms-hint{font-size:13px;color:${T.ink3};margin-top:8px}
.pmc-row{display:flex;gap:8px;align-items:stretch}
.pmc-slot{flex:1 1 0;min-width:0;background:${T.paper};border:1.5px dashed #CDD2DA;border-radius:14px;padding:10px 12px;min-height:110px;display:flex;flex-direction:column;gap:6px;transition:all .25s}
.pmc-slot h4{margin:0;font:700 12px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.pmc-slot.full{border-style:solid;border-color:${T.green};background:#F3FBF7}
.pmc-slot.full h4{color:${T.green}}
.pmc-slot.pick{border-style:solid;border-color:${T.accent};background:#FFF7F3;cursor:pointer}
.pmc-slot .tx{font-size:14px;line-height:1.38;color:${T.ink};animation:mk-up .35s ease both}
.pmc-ar{align-self:center;color:${T.ink3};font-weight:700}
@keyframes pm-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@media (max-height:760px){.pms-col{min-height:80px;padding:8px 10px}.pmc-slot{min-height:92px}.pms-card{padding:6px 10px;font-size:13.5px}}
`;
function useCssPms() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pms');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pms'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PMS) s.textContent = CSS_PMS;
  }, []);
}
// Umumiy holat: cards — [{ tx, to (ustun/bo'g'in nomi yoki null — chalg'ituvchi), why }]
function usePlace(cards, stored, onDone) {
  const sfx = useSfx();
  const need = cards.filter((c) => c.to).length;
  const [placed, setPlaced] = useState(() => (stored && stored.done ? cards.map((c, i) => (c.to ? i : -1)).filter((i) => i >= 0) : []));
  const [sel, setSel] = useState(null);
  const [why, setWhy] = useState(null);
  const [shake, setShake] = useState(null);
  const [miss, setMiss] = useState(0);
  const solved = placed.length === need;
  const drop = (target) => {
    if (sel == null || solved) return;
    const c = cards[sel];
    if (c.to === target) {
      const np = [...placed, sel]; setPlaced(np); setSel(null); setWhy(null); sfx.playCorrect();
      if (np.length === need) onDone({ tries: need + miss, firstTry: miss === 0 });
    } else {
      setMiss((m) => m + 1); setWhy(c.why || t('Bu yer emas — qoidaga qarang.', 'Не сюда — посмотрите на правило.')); setShake(sel); sfx.playWrong();
      setTimeout(() => setShake(null), 500);
    }
  };
  return { placed, sel, setSel: (i) => { if (!placed.includes(i)) { setSel(i); setWhy(null); } }, drop, why, shake, solved, miss };
}
// Saralash ekrani (tekshiruv yoki amaliyot): chap — shart va natija; o'ng — ustunlar va kartalar
function Sort({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, cols, cards, ok, okShort, hint, lockHint, practice }) {
  useCssPms(); useCssPmx();
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount' }], [q, review]);
  const audio = useAudio(segs);
  const pl = usePlace(cards, stored, (r) => { onAnswer(practice ? { type: 'practice', done: true, tries: r.tries } : { correct: true, tries: r.tries, firstTry: r.firstTry, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); });
  const done = pl.solved;
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={done} nextDisabled={!done} lockHint={lockHint || t('Hammasini joyiga qo\'ying', 'Разложите всё по местам')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          {task ? <p className="mk-now" dangerouslySetInnerHTML={html(task)} /> : null}
          <div className="pmx-cnt"><span>{t('Joyida:', 'На месте:')}</span><b>{pl.placed.length} / {cards.filter((c) => c.to).length}</b></div>
          {done ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 12 }}><b>{t("To'g'ri", 'Верно')}</b><span dangerouslySetInnerHTML={html(okShort || digits(ok))} /></div> : <p className="pms-hint">{t('Avval kartani, keyin uning ustunini bosing.', 'Сначала нажмите карточку, потом её колонку.')}{hint ? ' ' + hint : ''}</p>}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div className="pms-cols" style={{ gridTemplateColumns: `repeat(${cols.length > 4 ? Math.ceil(cols.length / 2) : cols.length},minmax(0,1fr))` }}>
            {cols.map((c) => <div key={c} className={'pms-col' + (pl.sel != null && !done ? ' pick' : '')} onClick={() => pl.drop(c)} role="button" tabIndex={0}>
              <h4>{c}</h4>
              {pl.placed.filter((i) => cards[i].to === c).map((i) => <div key={i} className="pms-in">{cards[i].tx}</div>)}
            </div>)}
          </div>
          {!done ? <div className="pms-pool">{cards.map((c, i) => pl.placed.includes(i) ? null : <button key={i} className={'pms-card' + (pl.sel === i ? ' sel' : '') + (pl.shake === i ? ' shake' : '')} onClick={() => pl.setSel(i)}>{c.tx}</button>)}</div> : null}
          {pl.why ? <div className="pms-why">{pl.why}</div> : null}
        </div>
      </div>
    </Stage>
  );
}
// Zanjir yig'ish (Lesson asosida: ovozli segmentlar + bo'g'inlar); chalg'ituvchi kartalar (to: null) joyga tushmaydi
function ChainBuild({ p, S, slots, cards, picture }) {
  useCssPms();
  const [res, setRes] = useState(p.stored && p.stored.done ? { done: true } : null);
  const pl = usePlace(cards, p.stored, (r) => { setRes({ done: true }); p.onAnswer({ type: 'practice', done: true, tries: r.tries }); });
  const fill = (s) => { const i = pl.placed.find((k) => cards[k].to === s); return i == null ? null : cards[i].tx; };
  return <Lesson p={p} S={S} ready={() => pl.solved || !!res} below={() => (pl.solved || res ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 12 }}><b>{t('Zanjir tayyor', 'Цепочка готова')}</b><span>{t("Hamma bo'g'in to'g'ri joyda.", 'Все звенья на своих местах.')}</span></div> : <p className="pms-hint">{t("Avval kartani, keyin uning bo'g'inini bosing.", 'Сначала нажмите карточку, потом её звено.')}</p>)} scene={() => <>
    {picture ? picture(fill) : null}
    <div className="pmc-row" style={{ marginTop: picture ? 10 : 0 }}>
      {slots.map((s, k) => <React.Fragment key={s}>
        {k ? <span className="pmc-ar">→</span> : null}
        <div className={'pmc-slot' + (fill(s) ? ' full' : '') + (pl.sel != null && !fill(s) ? ' pick' : '')} onClick={() => !fill(s) && pl.drop(s)} role="button" tabIndex={0}>
          <h4>{s}</h4>{fill(s) ? <span className="tx">{fill(s)}</span> : <span className="tx" style={{ color: T.ink3 }}>?</span>}
        </div>
      </React.Fragment>)}
    </div>
    {!pl.solved && !res ? <div className="pms-pool">{cards.map((c, i) => pl.placed.includes(i) ? null : <button key={i} className={'pms-card' + (pl.sel === i ? ' sel' : '') + (pl.shake === i ? ' shake' : '')} onClick={() => pl.setSel(i)}>{c.tx}</button>)}</div> : null}
    {pl.why ? <div className="pms-why">{pl.why}</div> : null}
  </>} />;
}

// ============================================================
//  Umumiy dars bo'laklari (1-darsdan boshlab; CustDev o'z nusxasida): pmMkS, PmFinal (o'z-sinov), PmYakun (yakun), PmAiWait.
//  Matn — darsning MDT'sidan (03-matn.gen.jsx); bu yerda faqat qolip.
// ============================================================
const pmSg = (id, key, text, extra = {}) => ({ id, key, text, show: digits(text), ...extra });
const pmMkS = (n, extras = [], more = {}) => {
  const m = MDT[n];
  return { kicker: m.kicker, eyebrow: m.eyebrow, title: m.title, lockHint: m.lockHint, ...more, segments: m.seg.map(([id, key, text, act], i) => pmSg(id, key, text, { ...(act ? { act } : {}), ...(extras[i] || {}) })) };
};
const PM_SON = ['nol', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz'];
function PmFinal({ p, n }) {
  const m = MDT[n], FIN = m.final;
  const st = p.stored || {};
  const segs = useMemo(() => {
    const sc = (st.res || []).filter((x) => x && x.correct).length;
    const text = !st.showResult ? m.v_intro : sc >= 6 ? "Natijangiz saqlangan: sakkizdan " + PM_SON[sc] + ". Dars o'zlashtirilgan, Davom bosing." : "Yaxshi, bir xatoyingizni ko'rib chiqdingiz. Qolgan qizil savollarning ekranlariga ham qayting. Tayyor bo'lgach, Sinovni qayta topshirish tugmasini bosing.";
    return p.review ? [] : [{ id: 'intro', text: voice(text), trigger: 'on_mount' }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [i, setI] = useState(st.i || 0);
  const [res, setRes] = useState(st.res || []);
  const [attempt, setAttempt] = useState(st.attempt || 1);
  const [showResult, setShowResult] = useState(!!st.showResult);
  const q = FIN[i];
  const picked = res[i] ? res[i].picked : null;
  const score = res.filter((x) => x && x.correct).length;
  const finished = res.filter(Boolean).length === FIN.length;
  const save = (patch) => p.onAnswer({ type: 'final', i, res, attempt, showResult, score, total: FIN.length, ...patch });
  const pick = (k) => {
    if (picked !== null) return;
    audio.triggerEvent('option_picked');
    const r = [...res]; r[i] = { picked: k, correct: k === q.c }; setRes(r);
    if (k === q.c) sfx.playCorrect(); else sfx.playWrong();
    const sc = r.filter((x) => x && x.correct).length; save({ res: r, score: sc });
    if (r.filter(Boolean).length === FIN.length) setTimeout(() => audio.pushOneOff(voice(sc >= 6 ? m.v_pass : m.v_fail)), 400);
  };
  const next = () => { if (i < FIN.length - 1) { setI(i + 1); save({ i: i + 1 }); } else { setShowResult(true); save({ showResult: true }); } };
  const retake = () => { setRes([]); setI(0); setShowResult(false); setAttempt(attempt + 1); save({ res: [], i: 0, showResult: false, attempt: attempt + 1, score: 0 }); };
  return (
    <Stage kicker={t("O'z-sinov", 'Самопроверка')} idx={p.idx} total={p.total} audio={audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={finished && showResult} nextDisabled={!(finished && showResult)} lockHint={!finished ? t('Savollarga javob bering', 'Ответьте на вопросы') : t('Natijani oching', 'Откройте результат')}>
      <div className="mk-body" style={{ gridTemplateColumns: '1fr', maxWidth: 980, width: '100%', margin: '0 auto' }}>
        <div className="mk-say mc" style={{ overflow: 'auto', paddingRight: 4 }}>
          {showResult ? (<>
            <p className="mk-eyebrow">{t("O'z-sinov · natija", 'Самопроверка · результат')}{attempt > 1 ? t(` · ${attempt}-urinish`, ` · попытка ${attempt}`) : ''}</p>
            <h2 className="mk-title mc-q" style={{ fontSize: 'clamp(22px,1.9vw,26px)' }}>{score} / {FIN.length} — {score >= 6 ? t("dars o'zlashtirildi", 'урок усвоен') : t("yana bir ko'rib chiqing", 'посмотрите ещё раз')}</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {FIN.map((f, k) => <div key={k} className="mk-card" style={{ display: 'flex', gap: 12, alignItems: 'center', borderColor: res[k] && res[k].correct ? T.green : T.accent }}>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: res[k] && res[k].correct ? T.green : T.accent, minWidth: 22 }}>{res[k] && res[k].correct ? '✓' : '✗'}</span>
                <span style={{ flex: 1, fontSize: 14 }}>{f.q}</span>
                {res[k] && !res[k].correct && p.onGoto && <button className="mk-btn soft sm" onClick={() => p.onGoto(f.s - 1)}>{t(`${f.s}-ekran`, `экран ${f.s}`)}</button>}
              </div>)}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
              {score < 6 && <button className="mk-btn ghost" onClick={retake}>{t('Sinovni qayta topshirish', 'Пройти тест заново')}</button>}
              <span style={{ color: T.ink2, fontSize: 14 }}>{t('Ekranga qaytib «Davom» bossangiz, shu natijaga qaytasiz.', 'Если вернётесь к экрану и нажмёте «Далее», попадёте обратно к этому результату.')}</span>
            </div>
          </>) : (<>
            <p className="mk-eyebrow">{t("O'z-sinov", 'Самопроверка')} · {i + 1} / {FIN.length} · {t("bitta urinish · to'g'ri:", 'одна попытка · верно:')} {score}</p>
            <h2 className="mk-title mc-q">{q.q}</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {q.o.map((o, k) => { let cls = 'mk-opt'; if (picked !== null) { if (k === q.c) cls += ' ok'; else if (k === picked) cls += ' bad'; else cls += ' off'; } return <button key={k} className={cls} disabled={picked !== null} onClick={() => pick(k)}><span className="l">{String.fromCharCode(65 + k)}</span><span>{o}</span></button>; })}
            </div>
            {picked !== null && <div className="mk-fb" style={{ '--c': picked === q.c ? T.green : T.accent, '--bg': picked === q.c ? '#E3F5EC' : '#FFF0EB' }}><b>{picked === q.c ? t("To'g'ri", 'Верно') : t("Noto'g'ri — to'g'risi yashil", 'Неверно — правильный ответ зелёный')}</b><span>{q.e}</span></div>}
            {picked !== null && <div style={{ marginTop: 14 }}><button className="mk-btn ready" onClick={next}>{i < FIN.length - 1 ? t('Keyingi savol →', 'Следующий вопрос →') : t("Natijani ko'rish →", 'Посмотреть результат →')}</button></div>}
          </>)}
        </div>
      </div>
    </Stage>
  );
}
// Yakun: segmentlar MDT[n].seg (a — kirish, b…g — 6 band, h — uyga vazifa, i — eslatma); picture(k) — band k uchun rasm holati
function PmYakun({ p, n, bands, hw, check, cheat, cheatName, next, picture }) {
  useCssPm2Base();
  const completeLesson = useNextLessonAccess();
  const once = useRef(false);
  useEffect(() => { if (once.current) return; once.current = true; completeLesson().catch(() => {}); }, [completeLesson]);
  const m = MDT[n];
  const passed = (p.testScore || 0) >= 6;
  const segments = useMemo(() => m.seg.map(([id, key, text], i) => pmSg(id, i === 0 && !passed ? t("Dars oxiriga yetdingiz — sinovni <b>qayta topshirishni</b> maslahat beraman", null) : key, i === 0 && !passed ? m.alt_a : text)), [passed]);
  const b = useBeats(segments, p.review);
  const id = b.seg.id;
  const phase = id === 'h' ? 'hw' : id === 'i' ? 'note' : 'sum';
  const shown = Math.max(0, Math.min(bands.length, b.beat));
  const cur = bands[Math.max(0, shown - 1)];
  const download = () => { try { const bl = new Blob([cheat], { type: 'text/markdown' }); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = cheatName; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); } catch (e) {} };
  return (
    <Stage kicker={t('Yakun', 'Итог')} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onFinish} onRestart={p.onRestart} nextReady={b.done} nextDisabled={!b.done} nextLabel={t('Darsni yakunlash', 'Завершить урок')} lockHint={t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say title={passed ? t('Barakalla! Endi siz bilasiz', 'Отлично! Теперь вы знаете') : t('Endi siz bilasiz', 'Теперь вы знаете')} segments={segments} beat={b.beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          {phase === 'sum' && (<>
            {picture ? picture(shown) : null}
            <div className="pm-plan" style={{ gridTemplateColumns: `repeat(${bands.length},minmax(0,1fr))` }}>{bands.map((it, i) => <div key={i} className={i === shown - 1 ? 'hl' : i < shown ? '' : 'dim'}><b>0{i + 1}{i < shown - 1 ? ' ✓' : ''}</b>{it.h}</div>)}</div>
            {shown ? <div key={shown} className="mk-light" style={{ padding: '10px 14px', marginTop: 8, fontSize: 14.5, lineHeight: 1.45, animation: 'mk-up .45s ease both' }}>{cur.t}</div> : null}
          </>)}
          {phase === 'hw' && <div className="mk-light" style={{ padding: 16, animation: 'mk-up .45s ease both' }}>
            <div className="mk-tag" style={{ color: T.accent }}>{hw.tag}</div>
            <div style={{ display: 'grid', gap: 8 }}>{hw.rows.map((h, i) => <div key={i} className="mk-step" style={{ animation: `mk-up .4s ${i * 0.12}s ease both` }}><span style={{ fontFamily: MONO, fontWeight: 700, color: T.accent, minWidth: 20 }}>{i + 1}</span><div className="t"><b style={{ marginBottom: 2 }}>{h[0]}</b><div style={{ fontSize: 14, color: T.ink2 }}>{h[1]}</div></div></div>)}</div>
            <div className="mk-rule" style={{ marginTop: 12 }}><b>{t('Tekshiruvchi qaraydi:', 'Проверяющий смотрит:')}</b> {check}</div>
          </div>}
          {phase === 'note' && <div className="mk-light" style={{ padding: 14, animation: 'mk-up .45s ease both' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div className="mk-tag" style={{ margin: 0 }}>{t('Mentor eslatmasi · 1 sahifa', 'Памятка ментора · 1 страница')}</div>
              <div style={{ display: 'flex', gap: 8 }}><CopyBtn text={cheat} /><button className="mk-copy" onClick={download}>{t('yuklab olish (.md)', 'скачать (.md)')}</button></div>
            </div>
            <pre style={{ margin: '10px 0 0', font: `12px/1.5 ${MONO}`, whiteSpace: 'pre-wrap', color: T.ink2, maxHeight: 300, overflow: 'auto' }}>{cheat}</pre>
            {next ? <div className="mk-card" style={{ marginTop: 10, borderColor: T.accent }}><h5 style={{ color: T.accent }}>{next.h || t('Kursdagi keyingi mentor darsi', 'Следующий урок для менторов')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{next.t}</div><div style={{ fontSize: 13.5, color: T.ink2 }}>{next.d}</div></div> : null}
          </div>}
        </div>
      </div>
    </Stage>
  );
}
// AI natijasi kelguncha joy (darsga chiqmaydi — generator ⟨AI⟩ bo'lsa yig'ishni to'xtatadi)
function PmAiWait({ p, kicker, title, prompts }) {
  useCssPm2Base();
  return <Stage kicker={kicker} idx={p.idx} total={p.total} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady nextDisabled={false}>
    <div className="mk-body">
      <div className="mk-say"><p className="mk-eyebrow">{t('Qurilmoqda', 'В работе')}</p><h2 className="mk-title">{title}</h2>
        <p className="mk-now">{t("Bu ekran Gemini'ning haqiqiy javobi kelgach quriladi: topshiriqlar tayyor, javobni o'ylab topmaymiz.", 'Этот экран соберём после настоящего ответа Gemini: задания готовы, ответ не выдумываем.')}</p></div>
      <div className="mk-scene top"><div className="pm-ai">{prompts.map((x, i) => <div key={i}><b>{i + 1}-{t('topshiriq', 'задание')}</b>{x}<div className="wait">{t('Gemini javobi kutilmoqda', 'Ждём ответ Gemini')}</div></div>)}</div></div>
    </div>
  </Stage>;
}
// PmYakun / PmAiWait uchun kerakli umumiy uslub (pm-plan, pm-ai) — CustDev'dagi CSS_PM2 ning bir qismi
const CSS_PMB = `
.pm-plan{display:grid;gap:6px;margin-top:12px}
.pm-plan>div{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 9px;font-size:12px;line-height:1.3;color:${T.ink2};transition:all .35s}
.pm-plan>div b{display:block;font:700 11px/1 ${MONO};color:${T.ink3};margin-bottom:4px}
.pm-plan>div.hl{border-color:${T.accent};color:${T.ink}}.pm-plan>div.hl b{color:${T.accent}}
.pm-plan>div.dim{opacity:.45}
.pm-ai{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pm-ai>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.45}
.pm-ai b{display:block;margin-bottom:6px}
.pm-ai .wait{margin-top:10px;border:1.5px dashed #C9B8F5;background:#F5F0FF;color:#5B2FC4;border-radius:10px;padding:10px 12px;font-weight:600}
`;
function useCssPm2Base() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pmb');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pmb'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PMB) s.textContent = CSS_PMB;
  }, []);
}

// 02.12 07:05 (F-1201-20, 390 px «ENI»): telefonda bitta ustun `1fr` eng keng bolagacha kengayib, variantlar ekran chetidan kesilardi
// (Mahsulot 5: zanjir 491 px → ustun 513 px). Faqat ≤1000 px: ustun ekrandan keng bo'lmaydi, keng rasm o'z joyida yonlama suriladi.
// ≤600 px: sahnadagi yonma-yon (inline grid, .hz) ustunlar ustma-ust (08:10 — Prioritet 6/11, Story 3 da 2-ustun kesilgan edi; 08:50 — .ideas 3 ta variant, .mods 5 model, .scale 440 px tarozi — O'sish 1/2/5/6; 09:05 — zanjir bo'g'inlari 2 ustun, o'qlar yashirin — Pitch 11). zoom emas (Safari), transform.
// Noutbuk (1280/1600) tartibiga tegmaydi. Har ekranda kerak — modul yuklanganda bir marta qo'shiladi.
const CSS_PM_MOBIL = `@media (max-width:1000px){
.mk-body,.mk-body.mc-split{grid-template-columns:minmax(0,1fr)}
.mk-body>.mk-say,.mk-body>.mk-scene{min-width:0}
.mk-body>.mk-scene,.mk-body.mc-split>.mc-after.mc-after{overflow-x:auto!important}
}
@media (max-width:600px){
.mk-scene [style*="grid-template-columns"],.mk-scene .hz,.ideas{grid-template-columns:minmax(0,1fr)!important}
.mods{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.scale{left:50%;transform:translateX(-50%) scale(.78);transform-origin:top center;margin-bottom:-44px!important}
.pmc-row{flex-wrap:wrap}.pmc-row>.pmc-slot{flex:1 1 calc(50% - 4px)}.pmc-row>.pmc-ar{display:none}
}`;
if (typeof document !== 'undefined' && !document.getElementById('mk-css-pm-mobil')) { const s = document.createElement('style'); s.id = 'mk-css-pm-mobil'; s.textContent = CSS_PM_MOBIL; document.head.appendChild(s); }
