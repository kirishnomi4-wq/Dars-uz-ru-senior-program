
// ============================================================
//  1 · Kirish — bot, FAQ, dayjest: qaysi biridan boshlaysiz (act, to'g'ri javobsiz); 3-segmentda RICE ballari
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Nega tartib', 'Зачем порядок'), t('Matritsa', 'Матрица'), t('RICE', 'RICE'), t('Usul tanlash', 'Выбор инструмента'), t("Yo'l xaritasi", 'Дорожная карта'), t('AI', 'AI'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const pickOf = (b, p) => { const g = b.guess && b.guess.b; return g != null ? g : (p.review || b.beat >= 2 ? (loadPick() != null ? loadPick() : 2) : null); };
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const pick = pickOf(b, p), F = FIRST(), R = ROWS();
    const sc = (k) => fmt(rice(R.find((x) => x.k === k)));
    return <>
      <div className="cards3">{F.map((x, i) => <button key={x.k} className={(x.wow ? 'wow' : '') + (pick === i ? ' sel' : pick != null && b.beat < 2 ? ' off' : '')} disabled={b.beat !== 1 || pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}>
        <b>{x.h}</b><span>{x.d}</span>{b.beat >= 2 ? <span className="sc" style={{ color: x.k === 'dig' ? T.green : x.k === 'bot' ? T.accent : T.ink }}>{sc(x.k)}</span> : null}
      </button>)}</div>
      {b.beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>RICE:</b> {t("eng «qiziq» bot — oxirgi o'rinda", 'самый «интересный» бот — на последнем месте')}</div> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Nega tartib kerak — «kim qattiqroq gapirsa»
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <>
    <div className="bub">{[[t('«Bot zo\'r!»', '«Бот — огонь!»'), 36], [t('«FAQ oson!»', '«FAQ — просто!»'), 18], [t('«Dayjest kerak!»', '«Нужен дайджест!»'), 10]].map(([x, h], i) => <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: beat >= 1 ? 1 : 0.6 }}>{x}{beat >= 1 ? <span className="vol">{[0.4, 0.7, 1].map((k) => <i key={k} style={{ height: h * k }} />)}</span> : null}</span>)}</div>
    {beat >= 1 && beat < 3 ? <div className="mk-rule"><b>{t('Natija:', 'Итог:')}</b> {t('navbatni eng baland ovoz tanlaydi', 'очередь выбирает самый громкий голос')}</div> : null}
    {beat >= 2 ? <div className="ord" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10, animation: 'mk-up .45s ease both' }}>
      <div style={{ height: 230 }}><Matrix h={230} /></div>
      <RiceCalc name={ROWS()[0].h} v={ROWS()[0]} />
    </div> : null}
  </>} />;
}

// ============================================================
//  3 · Ta'sir va kuch: to'rt chorak (har segmentda bitta-ikkita chorak va misol)
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const on = beat === 0 ? [] : beat === 1 ? ['tez', 'garov'] : beat === 2 ? ['mayda', 'tuzoq'] : [];
    const items = beat >= 1 ? { tez: [t('Javob shablonlari', 'Шаблоны ответов')], garov: [t('Ota-ona boti', 'Бот для родителей')], ...(beat >= 2 ? { mayda: ['FAQ'], tuzoq: [t('Animatsiyali video-hisobot', 'Анимированный видеоотчёт')] } : {}) } : {};
    return <Matrix on={on} items={items} h={beat >= 3 ? 300 : 330} />;
  }} />;
}

// ============================================================
//  4 · Amaliyot 1 — oltita funksiyani matritsaga (Sort, 4 ustun, amaliyot)
// ============================================================
function Screen4(p) {
  const m = MDT[4];
  const Q = QUAD(), cols = Q.map((q) => q.h);
  const UZ = ['Tez yutuq', 'Katta garov', 'Mayda ish', "Vaqt tuzog'i"];
  const cards = m.cards.map((r) => ({ tx: r[0], to: cols[UZ.indexOf(r[1])], why: unq(r[2]) }));
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  5 · RICE: to'rt son va bitta ball — surgichlar birin-ketin
// ============================================================
const S5 = mkS(5);
function Screen5(p) {
  return <Lesson p={p} S={S5} scene={({ beat }) => {
    const show = beat === 0 ? [] : beat === 1 ? ['r', 'i'] : ['r', 'i', 'c', 'e'];
    return <div style={{ maxWidth: 520 }}><RiceCalc name={ROWS()[0].h} v={ROWS()[0]} show={show} hot={beat === 1 ? 'i' : beat === 2 ? 'e' : null} />
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>RICE = R × I × C ÷ E</b> — {t("ko'proq odam, kuchliroq, ishonchliroq, arzonroq — tepaga", 'больше людей, сильнее, надёжнее, дешевле — наверх')}</div> : null}
    </div>;
  }} />;
}

// ============================================================
//  6 · Hisoblaymiz: dayjest 160, FAQ 100, bot 37,5 — kalkulyator va jadval
// ============================================================
const S6 = mkS(6);
function RTable({ upto = 3, on, botC }) {
  const R = ROWS().map((x) => (x.k === 'bot' && botC ? { ...x, c: botC } : x));
  const rows = [...R].slice(0, upto).sort((a, b) => rice(b) - rice(a));
  return <table className="rt"><thead><tr><th>{t('Funksiya', 'Функция')}</th><th>R</th><th>I</th><th>C</th><th>E</th><th>RICE</th></tr></thead>
    <tbody>{rows.map((x) => <tr key={x.k} className={on === x.k ? 'on' : ''}><td>{x.h}</td><td>{x.r}</td><td>{fmt(x.i)}</td><td className={botC && x.k === 'bot' ? 'hot' : ''}>{fmtC(x.c)}</td><td>{fmt(x.e)}</td><td className="b">{fmt(rice(x))}</td></tr>)}</tbody></table>;
}
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => {
    const R = ROWS(), k = Math.min(beat, 2), cur = R[k];
    return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 12, alignItems: 'start' }}>
      <RiceCalc name={cur.h} v={cur} hot={beat === 2 ? 'c' : null} />
      <div><RTable upto={beat + 1 > 3 ? 3 : beat + 1} on={beat < 3 ? cur.k : null} />
        {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Bot', 'Бот')}</b> — {t("ta'sir eng yuqori, lekin ishonch 0,5 va 8 hafta", 'влияние самое высокое, но уверенность 0,5 и 8 недель')}</div> : null}
        {beat >= 3 ? <div style={{ fontSize: 12, color: T.ink3, marginTop: 6 }}>{t('Manbada bot 37 — yaxlitlangan; aniq hisob 37,5.', 'В источнике у бота 37 — округлено; точный расчёт 37,5.')}</div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  7 · Tekshiruv 1 — FAQ 100 ball, lekin yadroda emas
// ============================================================
function Screen7(p) {
  const m = MDT[7];
  const above = <div style={{ flex: '0 0 auto', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 10 }}><RTable />
    <div className="jobc" style={{ background: T.paper, border: `2px solid ${T.green}`, borderRadius: 12, padding: '8px 12px', fontSize: 13 }}><b style={{ display: 'block', font: `800 11px/1 ${MONO}`, color: T.green, marginBottom: 6 }}>{t('MVP YADROSI', 'ЯДРО MVP')}</b>{t('dayjest · javob shablonlari · progress sahifasi', 'дайджест · шаблоны ответов · страница прогресса')}</div></div>;
  const after = <div className="mk-rule"><b>FAQ:</b> E = 0,5 — {t('arzon', 'дёшево')} · I = 1 — {t("og'riqqa kuchsiz", 'слабо по боли')}<br />«{t("Ota-ona umumiy xabarni emas, o'z farzandini so'raydi.", 'Родитель спрашивает не общее, а про своего ребёнка.')}» — CustDev</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  8 · Xato qilib ko'ramiz — botning ishonchini 1,0 qilamiz (act; 37,5 → 75; tuzatish 3-segmentda)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={(b) => {
    const bot = ROWS()[2];
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    const c = hit && !fixed ? 1 : 0.5;
    const act = !hit ? { k: 'c', node: <button className="cbtn" onClick={() => b.answerAsk('x', 0)}>0,5 → 1,0</button> } : null;
    return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 12, alignItems: 'start' }}>
      <RiceCalc name={bot.h} v={{ ...bot, c }} hot="c" base={hit && !fixed ? 37.5 : null} act={act} />
      <div><RTable botC={hit && !fixed ? 1 : null} on="bot" />
        {b.beat >= 2 && !fixed ? <div className="mk-fb" style={{ '--c': T.accent, '--bg': '#FFF0EB', marginTop: 10 }}><b>{t('Bu 100 % nechta intervyudan?', 'Эти 100 % — из скольких интервью?')}</b><span>0</span></div> : null}
        {fixed ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 10 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t('Manbasi yozilmagan ishonch — 50 %. Bot yana 37,5.', 'Уверенность без источника — 50 %. Бот снова 37,5.')}</span></div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  9 · Ishonch qayerdan keladi — uch daraja
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const L = [[T.green, '#E3F5EC', '100 %', t("o'lchov", 'измерение'), t("o'tgan oyda 200 oila guruhlarda edi — ro'yxatdan sanalgan", 'в прошлом месяце в группах было 200 семей — посчитано по списку'), 110],
      [T.blue, '#E8F4FB', '80 %', t('takror', 'повтор'), t("to'rt mentordan uchtasi kechki xabarlarni aytdi", 'трое из четырёх менторов говорили о вечерних сообщениях'), 90],
      [T.accent, '#FFF0EB', '50 %', t('taxmin', 'догадка'), t('«bot kerak» deb o\'ylaymiz — hech kim aytmagan', 'думаем, что «бот нужен» — никто не говорил'), 70]];
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2] : [0, 1, 2];
    return <>
      <div className="lvl">{L.map((x, i) => <div key={i} className={beat === 0 || on.includes(i) ? '' : 'off'} style={{ '--c': x[0], '--bg': x[1], minHeight: x[5] + 40 }}><b>{x[2]}</b><small>{x[3]}</small><p>{x[4]}</p></div>)}</div>
      {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Shkalada:', 'На шкале:')}</b> {t('dayjest — 0,8 (intervyu takrori) · bot — 0,5 (taxmin)', 'дайджест — 0,8 (повтор в интервью) · бот — 0,5 (догадка)')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · Kalkulyator mashqi — dayjestga 4 hafta ketsa (isbot: 80)
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  const base = ROWS()[0];
  const [v, setV] = useState(base);
  const [val, setVal] = useState(p.stored && p.stored.proof ? p.stored.proof : '');
  const ok = /^\s*80([.,]0+)?\s*$/.test(val);
  const once = useRef(!!(p.stored && p.stored.done));
  useEffect(() => { if (ok && !once.current) { once.current = true; p.onAnswer({ type: 'practice', done: true, proof: val }); } }, [ok]);
  return <Lesson p={p} S={S10} ready={() => ok || !!(p.stored && p.stored.done)} below={() => <div className="mk-light" style={{ padding: 12, marginTop: 10 }}>
    <label style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>{t('Yangi ball', 'Новый балл')}</label>
    <input value={val} onChange={(e) => setVal(e.target.value)} placeholder={t('son', 'число')} style={{ width: '100%', padding: '8px 10px', borderRadius: 10, border: `1.5px solid ${ok ? T.green : T.line}`, font: `700 16px/1 ${MONO}` }} />
    {val && !ok ? <div style={{ color: T.accent, fontSize: 13, marginTop: 6 }}>{t("Formula: qamrov × ta'sir × ishonch ÷ kuch. 200 × 2 × 0,8 ni 4 ga bo'ling.", 'Формула: охват × влияние × уверенность ÷ усилия. 200 × 2 × 0,8 разделите на 4.')}</div> : null}
    {ok ? <div style={{ color: T.green, fontWeight: 700, fontSize: 13.5, marginTop: 6 }}>✓ 80 — {t('kuch ikki barobar, ball ikki barobar past', 'усилия вдвое — балл вдвое ниже')}</div> : null}
  </div>} scene={() => <div style={{ maxWidth: 540 }}><RiceCalc name={base.h} v={v} set={(k, x) => setV((o) => ({ ...o, [k]: x }))} hot="e" base={160} /><div style={{ fontSize: 12.5, color: T.ink3, marginTop: 8 }}>{t('Boshlanishi: 200 × 2 × 0,8 ÷ 2 = 160', 'Старт: 200 × 2 × 0,8 ÷ 2 = 160')}</div></div>} />;
}

// ============================================================
//  11 · Qaysi usul qachon
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={({ beat }) => <>
    <div className="hz" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className={beat === 1 ? 'on' : beat === 2 ? 'off' : ''}><h6 style={{ color: T.green }}>{t('Matritsa', 'Матрица')}</h6><div className="it">{t('10 daqiqa, ko\'z bilan', '10 минут, на глаз')}</div><div className="it">{t("o'zingiz uchun · yig'ilish · sinf", 'для себя · планёрка · класс')}</div><Matrix h={236} /></div>
      <div className={beat === 2 ? 'on' : beat === 1 ? 'off' : ''}><h6 style={{ color: T.blue }}>RICE</h6><div className="it">{t("10+ funksiya · bahs · jamoa", '10+ функций · спор · команда')}</div><div className="it">{t('son + manba = intizom', 'число + источник = дисциплина')}</div><RTable /></div>
    </div>
    {beat >= 3 ? <div className="quote" style={{ borderColor: T.ink }}>{t('«Freymvork din emas» — did bahsini faktlar suhbatiga aylantirish usuli', '«Фреймворк — не религия» — способ превратить спор о вкусах в разговор о фактах')}</div> : null}
  </>} />;
}

// ============================================================
//  12 · Tekshiruv 2 — 14 funksiya va bahs
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const above = <div style={{ flex: '0 0 auto' }}><div className="bub" style={{ marginBottom: 6 }}>{[t('«Meniki eng muhim!»', '«Моё — самое важное!»'), t('«Yo\'q, meniki!»', '«Нет, моё!»'), t('«Avval buni!»', '«Сначала это!»')].map((x) => <span key={x}>{x}</span>)}</div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ width: 34, height: 22, borderRadius: 6, background: T.chip, font: `700 11px/22px ${MONO}`, textAlign: 'center', color: T.ink3 }}>{i + 1}</span>)}</div></div>;
  const after = <div className="mk-rule"><b>RICE:</b> {t("har kim o'z sonini va manbasini aytadi — yuqoridagi uchtasi ball bilan aniqlanadi", 'каждый называет своё число и источник — тройка лидеров определяется баллом')}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  13 · Yo'l xaritasi: uch gorizont, sana yo'q
// ============================================================
const S13 = mkS(13);
const HZ = () => [
  { h: t('Hozir', 'Сейчас'), it: [t("qo'lda dayjest", 'дайджест вручную'), t('javob shablonlari', 'шаблоны ответов'), t('progress sahifasi', 'страница прогресса')], mz: t('mezon: tirik ota-ona sinab ko\'rdi', 'критерий: живой родитель попробовал') },
  { h: t('Keyin', 'Потом'), it: [t('avtomatik dayjest', 'автоматический дайджест')], mz: t('mezon: metrika siljidi', 'критерий: метрика сдвинулась') },
  { h: t('Keyinroq', 'Позже'), it: [t('ota-ona boti', 'бот для родителей'), t('ovozli hisobot', 'голосовой отчёт')], mz: t("har sikldan keyin qayta ko'riladi", 'пересматривается после каждого цикла') },
];
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1, 2] : beat >= 3 ? [0, 1, 2] : [];
    return <>
      <div className="hz">{HZ().map((x, i) => <div key={i} className={beat === 0 ? '' : on.includes(i) ? (beat >= 3 ? '' : 'on') : 'off'}><h6>{x.h}</h6>{(beat >= 1 && (on.includes(i) || beat >= 3)) ? x.it.map((y) => <span key={y} className="it">{y}</span>) : null}{beat >= 1 && (on.includes(i) || beat >= 3) ? <span className="mz">{x.mz}</span> : null}</div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Sana:', 'Дата:')}</b> {t('ma\'lumot paydo bo\'lganda keladi; hozircha — tekshirish tartibi', 'появляется вместе с данными; пока — порядок проверки')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  14 · Tekshiruv 3 — oltita ishni gorizontlarga (Sort, 3 ustun)
// ============================================================
function Screen14(p) {
  const m = MDT[14];
  const H = HZ(), cols = H.map((x) => x.h);
  const UZ = ['Hozir', 'Keyin', 'Keyinroq'];
  const WHY = [t("Bu MVP yadrosi — og'riqni hozir tekshiradi.", 'Это ядро MVP — проверяет боль сейчас.'), t('Bu ishlaganini kuchaytiradi — tugma isbotlangach.', 'Это усиливает сработавшее — после того, как кнопка доказана.'), t('Bu katta garov — keyinroq qayta qaraladi.', 'Это большая ставка — пересмотрим позже.')];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: r[0], to: cols[k], why: WHY[k] }; });
  return <Sort {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}
