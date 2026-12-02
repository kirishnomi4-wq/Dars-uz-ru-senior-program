
// ============================================================
//  1 · Kirish — yettita funksiyadan birinchi versiyaga belgilash (act: «Tayyor»); belgilar 12-ekranda qaytadi
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Tuzoq', 'Ловушка'), t('MVP', 'MVP'), t('Birinchi versiyalar', 'Первые версии'), t('Qaychi', 'Ножницы'), t('AI', 'AI'), t('Kartangiz', 'Ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  const [sel, setSel] = useState(() => loadPicks() || []);
  const F = FEATS();
  return <Lesson p={p} S={S1} scene={(b) => {
    const done = !!(b.guess && b.guess.b !== undefined) || b.beat >= 2 || p.review;
    const tog = (k) => { if (done) return; setSel((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k])); };
    return <>
      <div className="jobc"><b style={{ color: T.purple }}>{t('ISH GAPI · OG\'RIQ TASDIQLANDI', 'ФРАЗА РАБОТЫ · БОЛЬ ПОДТВЕРЖДЕНА')}</b>{JOB()}</div>
      {b.beat >= 1 && b.beat < 3 ? <>
        <div className="fpick">{F.map((f) => <button key={f.k} className={sel.includes(f.k) ? 'on' : ''} disabled={done} onClick={() => tog(f.k)}><i />{f.h}</button>)}</div>
        {!done ? <button className="mk-btn ready" style={{ marginTop: 10 }} onClick={() => { savePicks(sel); b.answerAsk('b', sel.length); }}>{t('Tayyor', 'Готово')} · {sel.length}</button>
          : <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Saqlandi:', 'Сохранено:')}</b> {sel.length} {t('ta funksiya 1-versiyada', 'функций в 1-й версии')}</div>}
      </> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Tuzoq: hammasini birdan qurish — 6 oylik chiziq, charchoq va yarmi ishlatilmaydi
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const F = FEATS();
    return <>
      <div className="tline" style={{ background: T.paper, border: `1.5px solid ${T.line}`, borderRadius: 14, padding: '12px 14px' }}>
        <div style={{ font: `800 12px/1 ${MONO}`, letterSpacing: '.08em', color: T.ink2, marginBottom: 8 }}>{t('«1.0 VERSIYA, HAMMA FUNKSIYALAR BILAN»', '«ВЕРСИЯ 1.0, СО ВСЕМИ ФУНКЦИЯМИ»')}</div>
        <div style={{ display: 'flex', gap: 4 }}>{[1, 2, 3, 4, 5, 6].map((m) => <div key={m} style={{ flex: 1, height: 26, borderRadius: 6, background: beat >= 1 ? '#F4B9A6' : T.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `600 11px/1 ${MONO}`, color: beat >= 1 ? '#9A2E12' : T.ink3, transition: `background .3s ${m * 0.08}s` }}>{m}-{t('oy', 'мес.')}</div>)}</div>
        {beat >= 1 ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 10, marginTop: 10, animation: 'mk-up .45s ease both' }}>
          <div className="mk-light" style={{ padding: 10 }}><b>{t('Jamoa', 'Команда')}</b><div style={{ fontSize: 13.5, color: T.accent, marginTop: 4 }}>{t('charchoq', 'усталость')}</div></div>
          <div className="mk-light" style={{ padding: 10 }}><b>{t('Funksiyalar paneli', 'Панель функций')}</b><div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>{F.map((f, i) => <span key={f.k} style={{ fontSize: 11.5, borderRadius: 6, padding: '3px 6px', background: i % 2 ? '#E3E6EC' : '#E3F5EC', color: i % 2 ? T.ink3 : '#0B5C40' }}>{f.h}</span>)}</div><div style={{ fontSize: 12, color: T.ink3, marginTop: 6 }}>{t('kulranglari — hech kim ishlatmaydi', 'серые — никто не использует')}</div></div>
        </div> : null}
        {beat >= 2 ? <div style={{ marginTop: 8, fontSize: 13.5, color: T.accent }}>{t("Foydalanuvchidan birinchi saboq — faqat 6-oy oxirida", 'Первый урок от пользователя — только в конце 6-го месяца')}</div> : null}
      </div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('Qoida:', 'Правило:')}</b> {t("avval — og'riqni yechadigan eng kichik narsa", 'сначала — самое маленькое, что решает боль')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  3 · Har versiya yuradi — Kniberg: skeytbord va g'ildirak
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => <Kniberg top={beat >= 2 ? 5 : 0} bot={beat >= 1 ? 5 : 0} on={beat === 1 ? 'bot' : beat === 2 ? 'top' : 'both'} />} />;
}

// ============================================================
//  4 · Xato qilib ko'ramiz — haftalik hisobotni bo'laklab quramiz (act; tuzatish 3-segmentda)
// ============================================================
const S4 = mkS(4);
const ORD_BAD = () => [t('baza', 'база'), t('dizayn', 'дизайн'), t('yuborish tizimi', 'система отправки'), t('hisobot tayyor', 'отчёт готов')];
const ORD_OK = () => [t("bitta guruhga qo'lda yozilgan hisobot", 'отчёт вручную одной группе'), t('shablon', 'шаблон'), t("avtomatik yig'ish", 'автоматический сбор'), t('hamma guruhlar', 'все группы')];
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const lit = !hit ? 0 : b.beat <= 1 ? 3 : 4;
    const fix = b.beat >= 3;
    return <div className="ord">
      <div className={fix ? 'off' : hit ? 'on' : ''}>
        <h6>{t("Bo'laklab", 'По частям')}{!hit ? <button className="kb-x" onClick={() => b.answerAsk('x', 0)}>▶ {t('Shu tartibda qurish', 'Строить в этом порядке')}</button> : null}</h6>
        {ORD_BAD().map((x, i) => <div key={i} className={'s' + (i < lit ? ' lit' : hit ? ' dim' : '')}><i>{i + 1}</i><span>{x}{i < lit ? <em>{i < 3 ? t('hali hech narsa yo\'q · kechqurun yana yarim soat', 'пока ничего нет · вечером снова полчаса') : t('nihoyat — endi bilinadi: ota-onalar ochadimi?', 'наконец — только теперь узнаём: откроют ли родители?')}</em> : null}</span></div>)}
      </div>
      <div className={fix ? 'ok' : hit ? 'off' : ''}>
        <h6>{t('Har versiya yuradi', 'Каждая версия едет')}</h6>
        {ORD_OK().map((x, i) => <div key={i} className={'s' + (fix && i === 0 ? ' g' : '')}><i>{i + 1}</i><span>{x}{fix && i === 0 ? <em className="g">{t('bu juma bitta guruh ota-onalari hisobot oldi', 'в эту пятницу родители одной группы получили отчёт')}</em> : null}</span></div>)}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — login sahifasi MVP'mi (material: login chizmasi; isbot: g'ildirak + skeytbord varianti)
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const above = <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}><div style={{ width: 280, background: T.paper, border: `1.5px solid ${T.line}`, borderRadius: 14, padding: 14 }}>
    <div style={{ font: `800 12px/1 ${MONO}`, color: T.ink2, marginBottom: 10 }}>{t('OTA-ONA KABINETI', 'КАБИНЕТ РОДИТЕЛЯ')}</div>
    {[t('telefon', 'телефон'), t('parol', 'пароль')].map((x) => <div key={x} style={{ border: `1.5px solid ${T.line}`, borderRadius: 8, padding: '7px 10px', fontSize: 13, color: T.ink3, marginBottom: 8 }}>{x}</div>)}
    <div style={{ background: T.blue, color: '#fff', borderRadius: 8, padding: '8px 10px', textAlign: 'center', fontWeight: 700, fontSize: 13 }}>{t('Kirish', 'Войти')}</div>
    <div style={{ fontSize: 12, color: T.ink3, marginTop: 8, textAlign: 'center' }}>{t('Kabinet: tez orada', 'Кабинет: скоро')}</div>
  </div></div>;
  const after = <div><Kniberg top={1} bot={1} hot={{ lane: 'bot', i: 0 }} max={0.8} /><div className="mk-rule" style={{ marginTop: 6 }}><b>{t('Skeytbord varianti:', 'Вариант-скейт:')}</b> {t("shu juma bitta guruhga qo'lda yozilgan hisobot", 'в эту пятницу — отчёт вручную одной группе')}</div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  6 · Birinchi versiyalar: Dropbox, Zappos, Airbnb (nomlar — ha, logotip — yo'q)
// ============================================================
const S6 = mkS(6);
const FIRST6 = () => [
  { k: 'video', h: 'Dropbox', d: t("sinxronizatsiya emas — «qanday ishlaydi» videosi; kutish ro'yxati bir kechada to'ldi", 'не синхронизация — видео «как это работает»; лист ожидания заполнился за ночь'), q: t('Gipoteza: odamlarga bu kerakmi?', 'Гипотеза: это людям нужно?') },
  { k: 'shoe', h: 'Zappos', d: t("do'kondagi poyabzal surati; buyurtma kelsa — borib sotib olgan", 'фото обуви из магазина; пришёл заказ — пошёл и купил'), q: t('Gipoteza: poyabzalni internetdan olishadimi?', 'Гипотеза: купят ли обувь онлайн?') },
  { k: 'bed', h: 'Airbnb', d: t("o'z uyidagi uchta havo to'shagi", 'три надувных матраса у себя дома'), q: t("Gipoteza: begona uyda tunashadimi?", 'Гипотеза: будут ли ночевать у чужих?') },
];
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1] : beat >= 3 ? [0, 1, 2] : [];
    return <div className="first3">{FIRST6().map((x, i) => <div key={i} className={beat === 0 ? '' : on.includes(i) ? 'on' : 'off'}>
      <h5>{x.h}</h5><div className="pic"><First k={x.k} /></div><p>{x.d}</p>{beat >= 3 || on.includes(i) ? <span className="h">✓ {x.q}</span> : null}
    </div>)}</div>;
  }} />;
}

// ============================================================
//  7 · Mentorlar paneli va bizning dastur
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <>
    <div className="ord" style={{ gridTemplateColumns: '1fr' }}><div className={beat === 0 ? 'on' : ''}>
      <h6>{t('Mentorlar paneli', 'Панель менторов')}</h6>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 14 }}>{[t('bitta topshiriq', 'одно задание'), t('bitta guruh', 'одна группа'), t('ishlasa — hamma guruhlarga', 'сработало — во все группы')].map((x, i) => <React.Fragment key={x}>{i ? <span style={{ color: T.ink3, fontWeight: 800 }}>→</span> : null}<span style={{ border: `1.5px solid ${i === 2 ? T.green : T.line}`, borderRadius: 10, padding: '6px 10px', background: i === 2 ? '#E3F5EC' : T.paper }}>{x}</span></React.Fragment>)}</div>
    </div></div>
    {beat >= 1 ? <div className="first3" style={{ marginTop: 10 }}>
      {[[t('Portfolio sayt — 2-Modul', 'Сайт-портфолио — 2-й модуль'), t("o'quvchining skeytbordi", 'скейт ученика'), 1], [t('Foundation — v9', 'Foundation — v9'), t("fidbekdan keyin qo'shildi", 'добавлен после фидбека'), 2], ['Demo Day: 11 → 8', t('kesish ham kerak', 'резать тоже нужно'), 2]].map(([h, d, at]) => <div key={h} className={beat >= at ? (beat === at ? 'on' : '') : 'off'}><h5 style={{ fontSize: 14.5 }}>{h}</h5><p>{d}</p></div>)}
    </div> : null}
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('Dastur ham mahsulot:', 'Программа — тоже продукт:')}</b> {t("unda ham «keyin» ro'yxati, MVP va kesilgan narsalar bor", 'в ней тоже есть список «потом», MVP и вырезанное')}</div> : null}
  </>} />;
}

// ============================================================
//  8 · Tekshiruv 2 — kodsiz tekshirish yo'li
// ============================================================
function Screen8(p) {
  const m = MDT[8];
  const above = <div style={{ flex: '0 0 auto' }}><div className="jobc" style={{ marginBottom: 0 }}><b style={{ color: T.purple }}>{t('GIPOTEZA', 'ГИПОТЕЗА')}</b>{t("Ota-onalar haftalik hisobotni o'qiydi va kechki savollar kamayadi", 'Родители читают еженедельный отчёт, и вечерних вопросов становится меньше')}</div></div>;
  const after = <div className="ord" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>{[t('juma — 1-hisobot', 'пятница — 1-й отчёт'), t('keyingi juma — 2-hisobot', 'следующая пятница — 2-й отчёт'), t('kechki xabarlar sanog\'i', 'подсчёт вечерних сообщений')].map((x, i) => <div key={x} className="ok" style={{ fontSize: 13.5, fontWeight: 600 }}>{x}</div>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  9 · Ishdan funksiyalar ro'yxatiga — yettita g'oya birin-ketin
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const F = FEATS(), n = beat === 0 ? 0 : beat === 1 ? 3 : 7;
    return <>
      <div className="jobc"><b style={{ color: T.purple }}>{t('ISH GAPI', 'ФРАЗА РАБОТЫ')}</b>{JOB()}</div>
      <div className="fpick">{F.map((f, i) => <button key={f.k} disabled style={{ opacity: i < n ? 1 : 0.15, transition: `opacity .35s ${i * 0.08}s` }}><i style={{ borderColor: T.line }} />{f.h}</button>)}</div>
      {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Manba:', 'Источник:')}</b> {t("intervyu insaytlari va birinchi darsdagi o'nta muammo", 'инсайты интервью и десять проблем из первого урока')}{beat >= 3 ? ' · ' + t("yomon g'oya yo'q — kesish keyin", 'плохих идей нет — режем потом') : ''}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · Uch savol — uch qaychi-filtr; 4-segmentda formula va Reid Hoffman iqtibosi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => {
    const F = FEATS();
    const Q = [[t("1-savol", 'Вопрос 1'), t("Asosiy og'riqni yechadimi?", 'Решает основную боль?'), F[5], 'k', t("keyin: ota-ona umumiyni emas, o'z farzandini so'raydi", 'потом: родитель спрашивает не общее, а про своего ребёнка')],
      [t('2-savol', 'Вопрос 2'), t('Gipoteza usiz tekshiriladimi?', 'Гипотеза проверяется без неё?'), F[4], 'k', t('keyin: gipotezani matn ham tekshiradi', 'потом: гипотезу проверит и текст')],
      [t('3-savol', 'Вопрос 3'), t("Qo'lda qilsa bo'ladimi?", 'Можно сделать вручную?'), F[0], 'q', t("avval qo'lda, kod keyin", 'сначала вручную, код потом')]];
    return <>
      <div className="filt">{Q.map((q, i) => <div key={i} className={beat === i ? 'on' : ''}><h6>{q[0]}</h6><p>{q[1]}</p>{beat >= i ? <div className={'f ' + q[3]}><b>{q[2].h}</b><br />{q[4]}</div> : null}</div>)}</div>
      {beat >= 3 ? <>
        <div className="formula"><div>1 {t('ish', 'работа')}</div><div>1 {t('foydalanuvchi', 'пользователь')}</div><div>1 {t('stsenariy', 'сценарий')}</div><div style={{ background: T.accent }}>{t('yadro', 'ядро')} ≤ 3</div></div>
        <div className="quote">«{t("Agar mahsulotingizning birinchi versiyasidan uyalmasangiz, uni juda kech chiqargansiz", 'Если вам не стыдно за первую версию продукта, вы выпустили её слишком поздно')}»<b>Reid Hoffman</b></div>
      </> : null}
    </>;
  }} />;
}

// ============================================================
//  11 · Amaliyot 1 — «Qaychi»: yettita funksiya, yadroda uchtasi (Sort, amaliyot)
// ============================================================
function Screen11(p) {
  const m = MDT[11];
  const cols = [t('Yadro (≤ 3)', 'Ядро (≤ 3)'), t('Keyin', 'Потом')];
  const cards = m.cards.map((r) => ({ tx: r[0], to: r[1] === 'Yadro' ? cols[0] : cols[1], why: unq(r[2]) }));
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  12 · Tuzoqqa qaytamiz — 1-ekrandagi belgilar va qaychi natijasi
// ============================================================
const S12 = mkS(12);
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={({ beat }) => {
    const F = FEATS(), sel = loadPicks() || [], QL = QN();
    const showWhy = beat >= 1;
    return <>
      <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
        <div className="jobc" style={{ flex: 1, marginBottom: 0 }}><b style={{ color: T.blue }}>{t('SIZ BELGILAGAN', 'ВЫ ОТМЕТИЛИ')}</b><span style={{ font: `800 26px/1 ${SANS}` }}>{sel.length}</span> {t('ta', 'шт.')}</div>
        <div className="jobc" style={{ flex: 1, marginBottom: 0, borderColor: T.green }}><b style={{ color: T.green }}>{t('YADRO', 'ЯДРО')}</b><span style={{ font: `800 26px/1 ${SANS}` }}>3</span> {t('ta', 'шт.')}</div>
      </div>
      {sel.length ? <div className="fpick">{F.filter((f) => sel.includes(f.k)).map((f) => <button key={f.k} disabled className={f.core ? 'core' : 'cut'}><i style={{ borderColor: f.core ? T.green : T.line }} />{f.h}{showWhy ? <small className={f.core ? 'g' : ''}>{f.core ? (f.n || t('yadro', 'ядро')) : QL[f.q]}</small> : null}</button>)}</div>
        : <div className="mk-rule">{t("Siz 1-ekranda hech narsa belgilamadingiz. Yadro baribir uchta: dayjest, shablonlar va progress sahifasi.", 'На 1-м экране вы ничего не отметили. Ядро всё равно три: дайджест, шаблоны и страница прогресса.')}</div>}
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('«Ajoyib bo\'lardi»', '«Было бы здорово»')}</b> = {t('«keyin»', '«потом»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  13 · Tekshiruv 3 — yadrodagi «chiptasiz yo'lovchi»lar (FindAll)
// ============================================================
function Screen13(p) {
  const m = MDT[13];
  const items = m.items.map((r, i) => { const bad = r[2] === 'ha'; return { who: '', tx: unq(r[1]), bad, fix: bad ? unq(r[1]) + '  →  ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || null }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('MVP yadrosi', 'Ядро MVP')} headTag={t("o'quvchilar uchun", 'для учеников')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}
