
// ============================================================
//  1 · Kirish — ishlayaptimi? (act, to'g'ri javobsiz); 3-segmentda har javobga «kechagi qiymati qancha?»
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Metrika nima', 'Что такое метрика'), t('Kech va oldindan', 'Запаздывающие и опережающие'), t('Bosh raqam', 'Главное число'), t('Voronka', 'Воронка'), t('Qaytish', 'Возвращаемость'), t('AI va kartangiz', 'AI и ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    const F = FIRST();
    return <>
      <div className="cols2" style={{ gridTemplateColumns: '220px 1fr', alignItems: 'start' }}>
        <div style={{ '--c': T.ink, border: `3px solid ${T.ink}`, borderRadius: 22, padding: '18px 10px 10px', position: 'relative' }}><div className="lab" style={{ font: `700 10.5px/1 ${MONO}`, color: T.ink3, marginBottom: 6 }}>{t('HAFTALIK HISOBOT · 2 HAFTA', 'ЕЖЕНЕДЕЛЬНЫЙ ОТЧЁТ · 2 НЕДЕЛИ')}</div>{[t('Davomat 3/3', 'Посещаемость 3/3'), t('Vazifa 2/2', 'Задания 2/2'), t('Ish: o\'yin ▸', 'Работа: игра ▸')].map((x) => <div key={x} style={{ background: T.bg, borderRadius: 8, padding: '6px 8px', fontSize: 12.5, fontWeight: 600, marginTop: 5 }}>{x}</div>)}</div>
        <div style={{ display: 'grid', gap: 8 }}>{b.beat >= 1 ? F.map((x, i) => <button key={i} className={'mk-opt' + (pick === i ? ' ok' : pick != null && b.beat < 2 ? ' off' : '')} disabled={b.beat !== 1 || pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }} style={{ textAlign: 'left' }}><span className="l">{'ABC'[i]}</span><span>{x.h}{b.beat >= 2 ? <small style={{ display: 'block', marginTop: 4, fontWeight: 700, color: i === 2 ? T.green : T.accent }}>{t('Kechagi qiymati?', 'Значение за вчера?')} {x.v}</small> : null}</span></button>) : null}</div>
      </div>
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Tuzoq №4: his doim muallif tarafida — metrika = kasr
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <div className="cols2" style={{ alignItems: 'center' }}>
    <div style={{ '--c': T.accent }} className={beat >= 2 ? 'off' : 'on'}><h6>{t('HIS', 'ОЩУЩЕНИЕ')}</h6><div style={{ background: '#FFF0EB', borderRadius: '14px 14px 14px 3px', padding: '10px 12px', fontWeight: 700 }}>«{t('Yaxshi ishlayapti shekilli', 'Вроде хорошо работает')}»</div><div style={{ fontSize: 12.5, color: T.ink3, marginTop: 8 }}>{t('tarozi doim muallif tomonida', 'весы всегда на стороне автора')}</div></div>
    <div style={{ textAlign: 'center', opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity .4s' }}><div className="frac2"><span className="t">150</span><hr /><span className="b">200</span><small>{t('kecha · ochilgan ÷ yuborilgan', 'вчера · открыто ÷ отправлено')}</small></div><div style={{ font: `900 34px/1 ${SANS}`, marginTop: 10, color: T.green }}>75 %</div><div style={{ fontSize: 11.5, color: T.ink3 }}>{t('shartli', 'условно')}</div></div>
  </div>} />;
}

// ============================================================
//  3 · Maqsad, metrika, harakat — uch daraja
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const L = [[T.purple, '#F1EBFE', t('Maqsad', 'Цель'), t("O'quvchilar faol", 'Ученики активны'), t('sanab bo\'lmaydi', 'не сосчитать')], [T.blue, '#E8F4FB', t('Metrika', 'Метрика'), t("O'z vaqtida topshirilgan uy vazifalari: 64 % bu hafta", 'Домашки, сданные вовремя: 64 % на этой неделе'), t('shartli', 'условно')], [T.green, '#E3F5EC', t('Harakat', 'Действие'), t('Darsning boshida uy vazifasini ko\'rib chiqish', 'Разбирать домашку в начале урока'), t('sonni siljitishi kerak', 'должно сдвинуть число')]];
    const on = beat === 0 ? [0, 1, 2] : beat === 1 ? [0] : beat === 2 ? [1, 2] : [0, 1, 2];
    return <>
      <div className="lvl3">{L.map((x, i) => <div key={i} className={on.includes(i) ? '' : 'off'} style={{ '--c': x[0], '--bg': x[1] }}><b>{x[2]}</b><span>{x[3]}<em>{x[4]}</em></span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Ikki test:', 'Два теста:')}</b> {t('kecha qiymati bormi? maxraj bormi?', 'есть значение за вчера? есть знаменатель?')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Xato qilib ko'ramiz — maxrajni olib tashlaymiz (act; tuzatish 3-segmentda)
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    return <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <div className="frac2"><span className="t">40</span><hr style={{ opacity: hit && !fixed ? 0.15 : 1 }} /><span className={'b' + (hit && !fixed ? ' x' : '')}>48</span><small>{hit && !fixed ? t('«40 ta topshirildi»', '«сдано 40»') : '40 ÷ 48 = 83 %'}</small>{!hit ? <button className="del" onClick={() => b.answerAsk('x', 0)}>✕ {t('Maxrajni olib tashlash', 'Убрать знаменатель')}</button> : null}</div>
      {hit ? <div className="cols2" style={{ flex: 1 }}>
        {[[t('Guruh A', 'Группа A'), t('12 o\'quvchi · 4 vazifa', '12 учеников · 4 задания'), 48, 83], [t('Guruh B', 'Группа B'), t('20 o\'quvchi · 4 vazifa', '20 учеников · 4 задания'), 80, 50]].map((x, i) => <div key={i} className="on" style={{ '--c': fixed ? (i ? T.accent : T.green) : T.ink2 }}><h6>{x[0]}</h6><div style={{ fontSize: 13 }}>{x[1]}</div><div style={{ font: `900 28px/1.1 ${SANS}`, marginTop: 6 }}>{fixed ? `${x[3]} %` : '40'}</div><div style={{ fontSize: 12, color: T.ink3 }}>{fixed ? `40 ÷ ${x[2]}` : t('maxrajsiz', 'без знаменателя')}</div></div>)}
        {b.beat >= 2 && !fixed ? <div className="mk-rule" style={{ gridColumn: '1/-1' }}><b>{t('Sanagich:', 'Счётчик:')}</b> {t('yaxshimi yoki yomonmi — aytib bo\'lmaydi', 'хорошо или плохо — не сказать')}</div> : null}
      </div> : null}
    </div>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — oltita gapdan metrika emaslarini toping (FindAll; topilgani metrikaga aylanadi)
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const items = m.items.map((r, i) => { const bad = /^ha/.test(r[2]); return { who: '', tx: unq(r[1]), bad, fix: bad ? '✓ ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || t('Bu metrika: kasr va davr bor.', 'Это метрика: есть дробь и период.') }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('Oltita gap', 'Шесть фраз')} headTag={t('metrikami?', 'метрика?')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  6 · Har mahsulot pul topishi kerak — lekin pul kech keladi
// ============================================================
const S6 = mkS(6);
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => <>
    <div className="chain4" style={{ marginTop: 0, opacity: beat >= 1 ? 1 : 0.4 }}>{[[t('koin', 'коин'), 'l'], [t("o'quvchi vazifa qiladi", 'ученик делает задание'), ''], [t('qoladi', 'остаётся'), ''], [t('markaz keyingi oyni oladi', 'центр получает следующий месяц'), 'g']].map(([x, c], i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span className={c}>{x}</span></React.Fragment>)}</div>
    {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Savol:', 'Вопрос:')}</b> {t("to'g'ridan yoki ushlab qolish orqali pulga qanday aylanadi?", 'как превращается в деньги — напрямую или через удержание?')}</div> : null}
    {beat >= 3 ? <div style={{ marginTop: 12, animation: 'mk-up .45s ease both' }}><div style={{ display: 'flex', gap: 4 }}>{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ flex: 1, height: 22, borderRadius: 3, background: i === 29 ? '#3FB37F' : T.chip }} />)}</div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: T.ink3, marginTop: 4 }}><span>{t('1-kun: o\'zgarish', 'день 1: изменение')}</span><span style={{ color: T.green, fontWeight: 700 }}>{t('oy oxiri: pul', 'конец месяца: деньги')}</span></div></div> : null}
  </>} />;
}

// ============================================================
//  7 · Kechikuvchi va oldindan ko'rsatuvchi
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <>
    <div className="cols2">
      <div className={beat === 0 || beat >= 2 ? 'on' : 'off'} style={{ '--c': T.yellow }}><h6>{t('KECHIKUVCHI', 'ЗАПАЗДЫВАЮЩИЕ')}</h6><ul style={{ margin: 0, paddingLeft: 18 }}>{[t('oylik tushum', 'выручка за месяц'), t("uzaytirish va to'lovlar", 'продления и оплаты'), t('bitiruvgacha yetganlar', 'дошедшие до выпуска'), t('Demo Day bahosi', 'оценка Demo Day')].map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div className={beat >= 1 ? 'on' : 'off'} style={{ '--c': T.green }}><h6>{t("OLDINDAN KO'RSATUVCHI", 'ОПЕРЕЖАЮЩИЕ')}</h6><ul style={{ margin: 0, paddingLeft: 18 }}>{[t('shu haftalik davomat', 'посещаемость этой недели'), t("o'z vaqtida vazifa", 'задания вовремя'), t("5+ kun faol bo'lmaganlar", 'неактивные 5+ дней'), t('darsdan qolgach qaytdimi', 'вернулся ли после пропуска')].map((x) => <li key={x}>{x}</li>)}</ul></div>
    </div>
    {beat >= 2 ? <div className="chain4">{[[t("o'z vaqtida vazifa ↑ shu hafta", 'задания вовремя ↑ на этой неделе'), 'g'], [t('keyingi hafta keldi', 'пришёл на следующей неделе'), ''], [t('ota-ona natijani ko\'radi', 'родитель видит результат'), ''], [t('bir oydan keyin uzaytirish', 'продление через месяц'), 'l']].map(([x, c], i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span className={c}>{x}</span></React.Fragment>)}</div> : null}
  </>} />;
}

// ============================================================
//  8 · Tekshiruv 2 — qaysi biri oldindan ko'rsatuvchi
// ============================================================
function Screen8(p) {
  const m = MDT[8];
  const above = <div style={{ flex: '0 0 auto' }} className="chain4"><span>{t("to'rtta son", 'четыре числа')}</span><span>?</span><span>?</span><span>?</span><span>?</span></div>;
  const after = <div className="chain4">{[[t('hisobot ochildi (bu hafta)', 'отчёт открыт (эта неделя)'), 'g'], [t('ota-ona natijani ko\'rdi', 'родитель увидел результат'), ''], [t("keyingi oyga to'lov (oy oxiri)", 'оплата следующего месяца (конец месяца)'), 'l']].map(([x, c], i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span className={c}>{x}</span></React.Fragment>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  9 · Bosh raqam va uchta yordamchi (Airbnb, Spotify — logotipsiz chizmalar)
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => <div className="bh">
    <div className="ex">
      <div className={beat >= 1 ? '' : 'off'}><svg width="44" height="34" viewBox="0 0 44 34"><rect x="2" y="16" width="40" height="12" rx="5" fill="#6FB7E0" stroke="#0E7FB8" strokeWidth="1.5" /><rect x="4" y="10" width="12" height="8" rx="4" fill="#fff" stroke="#B4BAC6" /><path d="M6 28v4M38 28v4" stroke="#4B5162" strokeWidth="2" /></svg><span><b>Airbnb</b><small>{t('bron qilingan kechalar', 'забронированные ночи')}</small></span></div>
      <div className={beat >= 1 ? '' : 'off'}><svg width="44" height="34" viewBox="0 0 44 34"><path d="M8 20a14 14 0 0 1 28 0" fill="none" stroke="#0F1115" strokeWidth="3" /><rect x="4" y="18" width="8" height="12" rx="3" fill="#12805A" /><rect x="32" y="18" width="8" height="12" rx="3" fill="#12805A" /></svg><span><b>Spotify</b><small>{t('tinglangan daqiqalar', 'прослушанные минуты')}</small></span></div>
      <div className={beat >= 1 ? '' : 'off'} style={{ borderStyle: 'dashed' }}><span><b style={{ color: T.accent }}>{t('Tushum — emas', 'Не выручка')}</b><small>{t('pul — kechikuvchi', 'деньги — запаздывающий')}</small></span></div>
    </div>
    <div className={'nm' + (beat >= 2 ? '' : ' off')}>
      <span style={{ font: `800 11px/1 ${MONO}`, letterSpacing: '.08em', color: T.ink2 }}>{t('HAFTALIK HISOBOT · BOSH RAQAM', 'ЕЖЕНЕДЕЛЬНЫЙ ОТЧЁТ · ГЛАВНОЕ ЧИСЛО')}</span>
      <div className="big">{t('ochilgan hisobotlar ÷ yuborilganlar · hafta', 'открытые отчёты ÷ отправленные · неделя')}</div>
      {beat >= 3 ? <ul style={{ margin: 0, paddingLeft: 18 }}>{[t('mentorga kechki shaxsiy xabarlar · hafta', 'вечерние личные сообщения ментору · неделя'), t('ish linkini bosganlar ÷ ochganlar · hafta', 'нажавшие ссылку на работу ÷ открывшие · неделя'), t("mentor tuzatib yuborganlar ÷ hammasi · hafta", 'отправленные ментором с правкой ÷ все · неделя')].map((x) => <li key={x}>{x}</li>)}</ul> : null}
    </div>
  </div>} />;
}

// ============================================================
//  10 · Voronka: odamlar qayerda yo'qoladi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => <Funnel show={beat === 0 ? 1 : beat === 1 ? 2 : 4} hole={beat >= 2} tot={beat >= 2} />} />;
}

// ============================================================
//  11 · Amaliyot 1 — hodisalar jadvalidan konversiya (isbot: 70 %)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  const [sortBy, setSortBy] = useState('e');
  const [val, setVal] = useState(p.stored && p.stored.proof ? p.stored.proof : '');
  const ok = /^\s*70\s*%?\s*$/.test(val);
  const once = useRef(!!(p.stored && p.stored.done));
  useEffect(() => { if (ok && !once.current) { once.current = true; p.onAnswer({ type: 'practice', done: true, proof: val }); } }, [ok]);
  const E = EVENTS(), N = EV_N();
  const ord = { yub: 0, och: 1, link: 2 };
  const rows = [...E].sort((a, b) => (sortBy === 'e' ? ord[a.e] - ord[b.e] || a.f - b.f : a.f - b.f || ord[a.e] - ord[b.e]));
  return <Lesson p={p} S={S11} ready={() => ok || !!(p.stored && p.stored.done)} below={() => <div className="mk-light" style={{ padding: 12, marginTop: 10 }}>
    <label style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>{t('Ochildi ÷ yuborildi, foizda', 'Открыто ÷ отправлено, в процентах')}</label>
    <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="%" style={{ width: '100%', padding: '8px 10px', borderRadius: 10, border: `1.5px solid ${ok ? T.green : T.line}`, font: `700 16px/1 ${MONO}` }} />
    {val && !ok ? <div style={{ color: T.accent, fontSize: 13, marginTop: 6 }}>{t('Ochildi hodisalari soni ÷ yuborildi hodisalari soni × 100.', 'Число событий «открыто» ÷ число «отправлено» × 100.')}</div> : null}
    {ok ? <div style={{ color: T.green, fontWeight: 700, fontSize: 13.5, marginTop: 6 }}>✓ 7 ÷ 10 = 70 %</div> : null}
  </div>} scene={() => <>
    <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>{[['e', t('hodisa bo\'yicha', 'по событию')], ['f', t('oila bo\'yicha', 'по семье')]].map(([k, n]) => <button key={k} className={'mk-btn soft sm' + (sortBy === k ? ' ready' : '')} onClick={() => setSortBy(k)}>{n}</button>)}<span style={{ marginLeft: 'auto', font: `700 10.5px/2 ${MONO}`, color: T.ink3 }}>{t('SHARTLI', 'УСЛОВНО')}</span></div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>{[rows.slice(0, 10), rows.slice(10)].map((part, k) => <table key={k} className="ev"><thead><tr><th>{t('sana', 'дата')}</th><th>{t('oila', 'семья')}</th><th>{t('hodisa', 'событие')}</th></tr></thead><tbody>{part.map((r, i) => <tr key={i}><td>{r.d}</td><td>#{r.f}</td><td className={'e-' + r.e}>{N[r.e]}</td></tr>)}</tbody></table>)}</div>
  </>} />;
}

// ============================================================
//  12 · Tekshiruv 3 — eng katta yo'qotish qadami (DocCheck)
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const fixed = (m.fixedNote || '').replace(/^.*?izoh «/, '').replace(/»\s*$/, '');
  return <DocCheck {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} head={t('Guruh voronkasi', 'Воронка группы')} headTag={t('shartli · bir hafta · 12 o\'quvchi', 'условно · неделя · 12 учеников')}
    lines={m.lines.map((tx) => ({ tx }))} target={m.target} fixed={m.lines[m.target] + ' — ' + fixed} wrong={m.wrong || {}} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  13 · Qaytish: kogorta va polka
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => <>
    <Cohort upto={beat === 0 ? 1 : beat === 1 ? 4 : 4} shelf={beat >= 2} />
    {beat >= 2 ? <div className="dict">{['DAU / WAU / MAU', 'D1 / D7 / D30', 'churn'].map((x) => <span key={x}>{x}</span>)}</div> : null}
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 8 }}><b>{t('Guruhda:', 'В группе:')}</b> {t("haftalik qaytish = bu hafta kelganlar ÷ o'tgan hafta kelganlar", 'недельный возврат = пришедшие на этой неделе ÷ пришедшие на прошлой')}</div> : null}
  </>} />;
}

// ============================================================
//  14 · Tekshiruv 4 — polkani nima ko'taradi
// ============================================================
function Screen14(p) {
  const m = MDT[14];
  const above = <div style={{ flex: '0 0 auto' }}><Cohort shelf h={170} /></div>;
  const after = <div><Cohort shelf second h={170} /></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}
