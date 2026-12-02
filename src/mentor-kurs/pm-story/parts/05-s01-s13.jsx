
// ============================================================
//  1 · Kirish — bitta gap, to'rt ekran (act: qaysi birini nazarda tutdim; to'g'ri javob yo'q — to'rttalasi mos)
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Tuzoq', 'Ловушка'), t('Story', 'Story'), t('Mezonlar', 'Критерии'), t('Buyurtma', 'Заказ'), t('AI', 'AI'), t('Kartangiz', 'Ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    const st = {}; PH().forEach((x, i) => { st[x.k] = b.beat >= 2 ? 'win' : pick === i ? 'on' : ''; });
    return <>
      <div className="gap"><small>{t('BUYURTMA · BITTA GAP', 'ЗАКАЗ · ОДНА ФРАЗА')}</small>{GAP()}</div>
      <Phones st={b.beat >= 1 ? st : {}} onPick={b.beat === 1 && pick == null ? (i) => { savePick(i); b.answerAsk('b', i); } : null} />
      {b.beat === 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t("To'rttalasi ham gapga mos.", 'Все четыре подходят под фразу.')}</b> {t("Gap to'rt xil tushunildi.", 'Фразу поняли четырьмя способами.')}</div> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Tuzoq №3 — «Men aniq tushuntirdim»
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <>
    <div className="duo">
      <div><h6><Person c={T.blue} />{t('YOZGAN ODAM', 'КТО НАПИСАЛ')}</h6><div style={{ fontSize: 13.5, color: T.ink2, marginBottom: 6 }}>{t("boshidagi rasm — aniq:", 'картинка в голове — чёткая:')}</div><div style={{ maxWidth: 150 }}><div className="ph win" style={{ minHeight: 0 }}><b>{PH()[2].n}</b><PhoneBody k="feed" /></div></div></div>
      <div className={beat >= 1 ? '' : 'off'} style={{ opacity: beat >= 1 ? 1 : 0.3 }}><h6><svg width="22" height="22" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="4" fill={T.ink} /><circle cx="9" cy="12" r="2" fill="#86EFAC" /><circle cx="15" cy="12" r="2" fill="#86EFAC" /></svg>{t('AGENT', 'АГЕНТ')}</h6><div style={{ fontSize: 13.5, color: T.ink2, marginBottom: 6 }}>{t("qayta so'ramaydi, ishonch bilan quradi:", 'не переспрашивает, уверенно строит:')}</div><div style={{ maxWidth: 150 }}><div className="ph on" style={{ minHeight: 0, borderColor: T.accent }}><b>{PH()[1].n}</b><PhoneBody k="chart" /></div></div></div>
    </div>
    {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('Tuzoq №3:', 'Ловушка №3:')}</b> {t("o'ylangan fikr hali talab emas", 'продуманная мысль — ещё не требование')}{beat >= 3 ? <> · <b>{t('Talab', 'Требование')}</b> — {t("ikki xil tushunib bo'lmaydigan gap", 'фраза, которую нельзя понять двумя способами')}</> : null}</div> : null}
  </>} />;
}

// ============================================================
//  3 · User Story: rol, harakat, qiymat — jonli va o'lik
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => <div style={{ display: 'grid', gridTemplateColumns: beat >= 2 ? '1fr 1fr' : '1fr', gap: 12 }}>
    <Story title={t('JONLI STORY', 'ЖИВАЯ STORY')} parts={beat === 0 ? [null, null, null] : STORY_MENTOR()} hot={beat >= 3 ? 2 : null} />
    {beat >= 2 ? <Story dead title={t("O'LIK STORY", 'МЁРТВАЯ STORY')} parts={STORY_DEAD()} hot={beat >= 3 ? 2 : null} /> : null}
  </div>} />;
}

// ============================================================
//  4 · Tekshiruv 1 — jonli va o'lik story
// ============================================================
function Screen4(p) {
  const m = MDT[4];
  const above = <div style={{ flex: '0 0 auto' }}><Story parts={[null, null, null]} /></div>;
  const after = <div><Story parts={[t('Ota-ona', 'Родитель'), t('farzandim haftasini bir link bilan ochmoqchiman', 'хочу открыть неделю ребёнка одной ссылкой'), t("xotirjam bo'lay", 'чтобы быть спокойным')]} hot={2} /></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  5 · Bitta ish — bir nechta story
// ============================================================
const S5 = mkS(5);
function Screen5(p) {
  return <Lesson p={p} S={S5} scene={({ beat }) => {
    const S = [[t('Mentor', 'Ментор'), t('juma kuni avto-hisobot', 'авто-отчёт в пятницу')], [t('Ota-ona', 'Родитель'), t('bitta link bilan ochadi', 'открывает одной ссылкой')], [t('Mentor', 'Ментор'), t("jo'natishdan oldin tuzatadi", 'правит перед отправкой')]];
    return <>
      <div className="gap" style={{ borderColor: T.purple, opacity: beat >= 1 ? 1 : 0.6 }}><small style={{ color: T.purple }}>{t("ISH · OG'RIQ DARAJASI · YILLAR", 'РАБОТА · УРОВЕНЬ БОЛИ · ГОДЫ')}</small>{t("Ota-onalar kechqurun yozganda, men javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin", 'Когда родители пишут вечером, я хочу отвечать за минуты, а не часами, чтобы вечер оставался моим')}</div>
      {beat >= 2 ? <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, animation: 'mk-up .45s ease both' }}>{S.map((x, i) => <div key={i} className="st3" style={{ borderColor: T.blue }}><small style={{ font: `700 10.5px/1 ${MONO}`, color: T.blue }}>STORY {i + 1} · {t('TIZIM DARAJASI', 'УРОВЕНЬ СИСТЕМЫ')}</small><b style={{ fontSize: 14 }}>{x[0]}</b><span style={{ fontSize: 13.5 }}>{x[1]}</span></div>)}</div> : null}
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Ish bitta, story\'lar ko\'p', 'Работа одна, story много')}</b> — {t("story'lar ishga xizmat qiladi", 'story служат работе')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  6 · Amaliyot 1 — story'ni bo'laklardan yig'ing (ChainBuild)
// ============================================================
const S6 = mkS(6);
function Screen6(p) {
  const m = MDT[6];
  const slots = [t('Rol', 'Роль'), t('Harakat', 'Действие'), t('Qiymat (toki)', 'Ценность (чтобы)')];
  const UZ = ['Rol', 'Harakat', 'Qiymat (toki)'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S6} slots={slots} cards={cards} picture={() => <div className="mk-tag" style={{ margin: 0 }}>{t('[rol] sifatida men [harakat] xohlayman, toki [qiymat]', 'Как [роль] я хочу [действие], чтобы [ценность]')}</div>} />;
}

// ============================================================
//  7 · Qabul mezonlari: uch qoida
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => {
    const R = [[t('Ishdan oldin', 'До работы'), t("keyin yozilgani bo'lganiga moslashtiriladi", 'написанное после подгоняют под сделанное')], [t('«Ha» yoki «yo\'q»', '«Да» или «нет»'), t("«qulay», «chiroyli», «tez» — mezon emas", '«удобно», «красиво», «быстро» — не критерии')], [t('Chekka holat', 'Крайний случай'), t("bo'sh, xato yoki juda ko'p — nima bo'ladi?", 'пусто, ошибка или слишком много — что будет?')]];
    return <>
      <Phones st={{ table: 'out', chart: 'out', light: 'out' }} max={0.7} />
      <div className="lay3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 10 }}>{R.map((x, i) => <div key={i} className="st3" style={{ opacity: beat >= i + 1 || beat >= 3 ? 1 : 0.25, borderColor: beat === i + 1 ? T.accent : T.line, transition: 'all .35s' }}><b style={{ fontSize: 14 }}>{i + 1}. {x[0]}</b><span style={{ fontSize: 13 }}>{x[1]}</span>{i === 1 && beat >= 2 ? <span style={{ fontSize: 13 }}><s style={{ color: T.accent }}>{t('qulay', 'удобно')}</s> → <b style={{ color: T.green }}>{t('2 soniyada ochiladi', 'открывается за 2 секунды')}</b></span> : null}</div>)}</div>
    </>;
  }} />;
}

// ============================================================
//  8 · Given / When / Then
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={({ beat }) => {
    const G = [['Given', t('Berilgan', 'Дано'), t("o'quvchining bu haftada birorta mashg'uloti yo'q", 'у ученика на этой неделе нет ни одного занятия'), T.blue, '#E8F4FB'], ['When', t('Qachon', 'Когда'), t('juma soat 18:00 bo\'ladi', 'наступает пятница, 18:00'), T.purple, '#F1EBFE'], ['Then', t('Unda', 'Тогда'), t("xat ketmaydi, mentor bildirishnoma ko'radi", 'письмо не уходит, ментор видит уведомление'), T.green, '#E3F5EC']];
    const n = beat === 0 ? 0 : beat === 1 ? 1 : 3;
    return <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div className="gwt" style={{ flex: 1 }}>{G.map((x, i) => <div key={i} className={i < n ? '' : 'off'} style={{ background: x[4] }}><b style={{ color: x[3] }}>{x[0]}<br /><span style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600 }}>{x[1]}</span></b><span>{x[2]}</span></div>)}</div>
      {beat >= 3 ? <div className="ntf"><div className="m r"><b>{t('BILDIRISHNOMA · MENTOR', 'УВЕДОМЛЕНИЕ · МЕНТОР')}</b>{t("Bu hafta ma'lumot yo'q — hisobot ketmadi. Ota-ona bilan bog'laning.", 'На этой неделе данных нет — отчёт не ушёл. Свяжитесь с родителем.')}</div></div> : null}
    </div>;
  }} />;
}

// ============================================================
//  9 · Tekshiruv 2 — tekshirib bo'lmaydigan so'zlar (FindAll; topilgani o'lchanadigan mezonga almashadi)
// ============================================================
function Screen9(p) {
  const m = MDT[9];
  const items = m.items.map((r, i) => { const bad = r[2] === 'ha'; return { who: '', tx: unq(r[1]), bad, fix: bad ? '✓ ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || null }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('Qabul mezonlari', 'Критерии приёмки')} headTag={t('dayjest', 'дайджест')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  10 · Story + mezonlar — to'rt ekrandan bittasi qoladi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => {
    const C = CRIT(), n = beat === 0 ? 0 : beat === 1 ? 3 : 5;
    const out = new Set(); C.slice(0, n).forEach((c) => (c.out || []).forEach((k) => out.add(k)));
    const st = {}; PH().forEach((x) => { st[x.k] = out.has(x.k) ? 'out' : beat >= 3 && x.k === 'feed' ? 'win' : ''; });
    return <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Phones st={st} />
      <div className="cr" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>{C.slice(0, n).map((c, i) => <div key={i} className={c.edge ? 'edge' : ''}><i>✓</i>{c.tx}</div>)}{beat >= 2 ? <div className="x"><i>✕</i>{t("Xat chiroyli va qulay bo'lsin", 'Письмо красивое и удобное')}</div> : null}</div>
    </div>;
  }} />;
}

// ============================================================
//  11 · Xato qilib ko'ramiz — chekka holat mezonini o'chiramiz (act; tuzatish 3-segmentda)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={(b) => {
    const C = CRIT();
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    return <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 14, alignItems: 'start' }}>
      <div className="cr">{C.map((c, i) => <div key={i} className={c.edge ? (hit && !fixed ? 'gone' : 'edge') : ''}><i>✓</i>{c.tx}{c.edge && !hit ? <button className="del" onClick={() => b.answerAsk('x', 0)}>✕ {t("O'chirish", 'Удалить')}</button> : null}</div>)}</div>
      {hit && !fixed ? <div className="ntf">
        <div className="m"><b>{t('JUMA 18:00 · OTA-ONAGA', 'ПЯТНИЦА 18:00 · РОДИТЕЛЮ')}</b>{t("Bu hafta: davomat — 0 · vazifalar — 0 · ish — yo'q", 'На этой неделе: посещаемость — 0 · задания — 0 · работа — нет')}</div>
        {b.beat >= 2 ? <div className="m r" style={{ marginTop: 8 }}><b>{t('OTA-ONA → MENTOR, 21:40', 'РОДИТЕЛЬ → МЕНТОР, 21:40')}</b>{t('«Nima bo\'ldi?! Nega hammasi nol?»', '«Что случилось?! Почему везде ноль?»')}</div> : null}
      </div> : null}
      {fixed ? <div className="ntf"><div className="m r"><b>{t('BILDIRISHNOMA · MENTOR', 'УВЕДОМЛЕНИЕ · МЕНТОР')}</b>{t("Ma'lumot yo'q — hisobot ketmadi. Ota-ona bilan bog'laning.", 'Данных нет — отчёт не ушёл. Свяжитесь с родителем.')}</div></div> : null}
    </div>;
  }} />;
}

// ============================================================
//  12 · Tekshiruv 3 — qaysi mezon chekka holat
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const above = <div style={{ flex: '0 0 auto' }}><Story parts={[t("O'quvchi", 'Ученик'), t('vazifada qotib qolganda darhol yordam olmoqchiman', 'хочу сразу получить помощь, когда застрял в задаче'), t('vazifani tashlab ketmay', 'чтобы не бросить задание')]} /></div>;
  const after = <div className="gwt">{[['Given', t('mentor 10 daqiqa javob bermadi', 'ментор не ответил 10 минут'), T.blue, '#E8F4FB'], ['When', t("o'quvchi kutmoqda", 'ученик ждёт'), T.purple, '#F1EBFE'], ['Then', t('«ertalab javob» xabari va tayyor maslahat', 'сообщение «ответим утром» и готовая подсказка'), T.green, '#E3F5EC']].map((x) => <div key={x[0]} style={{ background: x[3] }}><b style={{ color: x[2] }}>{x[0]}</b><span>{x[1]}</span></div>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  13 · Qo'shni testi (ismsiz siluetlar)
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => {
    const C = CRIT();
    return <div className="duo">
      <div><h6><Person c={T.blue} />{t('YOZGAN', 'НАПИСАЛ')}</h6><div className="cr">{C.slice(0, 3).map((c, i) => <div key={i}><i>✓</i>{c.tx}{i === 0 && beat >= 2 ? <b style={{ color: T.green, marginLeft: 6 }}>{t('· Toshkent vaqti bilan', '· по ташкентскому времени')}</b> : null}</div>)}</div></div>
      <div style={{ opacity: beat >= 1 ? 1 : 0.35, transition: 'opacity .35s' }}><h6><Person c={T.green} />{t('QABUL QILADI', 'ПРИНИМАЕТ')}</h6>
        {C.slice(0, 3).map((c, i) => <div key={i} className={'ck' + (i === 0 && beat >= 1 && beat < 2 ? ' q' : i === 0 && beat >= 2 ? ' n' : '')}><i>{i === 0 && beat === 1 ? '?' : '✓'}</i>{i === 0 && beat === 1 ? t('juma 18:00 — qaysi soat mintaqasida?', 'пятница 18:00 — в каком часовом поясе?') : i === 0 && beat >= 2 ? t('yangi mezon qo\'shildi', 'добавлен новый критерий') : t('savol yo\'q', 'вопросов нет')}</div>)}
        {beat >= 3 ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 8 }}><b>{t('Buyurtma tayyor', 'Заказ готов')}</b><span>{t("Savol yo'q — qabul qilinadi.", 'Вопросов нет — можно принимать.')}</span></div> : null}
      </div>
    </div>;
  }} />;
}
