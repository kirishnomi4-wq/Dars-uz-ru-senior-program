
// ============================================================
//  1 · Kirish — uchta g'oyadan biri (act, to'g'ri javobsiz tanlov): tanlangani yechim bo'g'iniga tushadi, og'riq «?» qizil
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Nimani sotib olishadi', 'Что покупают'), t("Nima o'zgardi", 'Что изменилось'), t('Loyiha va mahsulot', 'Проект и продукт'), t('Zanjir', 'Цепочка'), t('Tanish mahsulot', 'Знакомый продукт'), t("AI g'oyalari va kartangiz", 'Идеи AI и ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const pickOf = (b, p) => { const g = b.guess && b.guess.b; return g != null ? g : (p.review || b.beat >= 2 ? (loadPick() != null ? loadPick() : 2) : null); };
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const pick = pickOf(b, p);
    const sol = pick != null ? IDEAS()[pick].h : null;
    return <>
      <Zanjir n={3} kim={pick != null ? '?' : null} c={[null, sol, null]} st={[pick != null ? 'red' : 'empty', sol ? 'hot' : 'empty', 'empty']} max={1.05} />
      {b.beat >= 1 && b.beat < 3 ? <div className="ideas">{IDEAS().map((x, i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Ota-ona aslida nima uchun to'laydi — zanjir kurs misolida bo'g'inma-bo'g'in
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const K = KURS();
    const c = [beat >= 1 ? K.c[0] : null, beat >= 2 ? K.c[1] : null, beat >= 3 ? K.c[2] : null];
    const st = [beat === 1 ? 'hot' : c[0] ? 'full' : 'empty', beat === 2 ? 'hot' : c[1] ? 'full' : 'empty', beat >= 3 ? 'hot' : 'empty'];
    return <Zanjir n={3} kim={K.kim} c={c} st={st} under={[null, beat >= 2 ? t('dasturlash — vositalardan biri, maqsad emas', 'программирование — один из инструментов, а не цель') : null, beat >= 3 ? t('aynan shunga pul to\'lashadi', 'платят именно за это') : null]} />;
  }} />;
}

// ============================================================
//  3 · Besh yilda dasturlash qanday o'zgardi — vaqt tasmasi (1-manba 5-slayd)
// ============================================================
const S3 = mkS(3);
const TL3 = () => [
  { y: '2021', nm: 'Copilot', ds: t('AI kod satrini davom ettiradi', 'AI продолжает строку кода') },
  { y: '2022', nm: 'ChatGPT', ds: t('AI istalgan savolga javob beradi', 'AI отвечает на любой вопрос') },
  { y: '2024', nm: t('agentlar', 'агенты'), ds: t('agent kod yozadi: kichik dasturchi ishi — daqiqalarda', 'агент пишет код: работа джуниора — за минуты') },
  { y: '2025', nm: 'vibe coding', ds: t('Andrej Karpathy yangi usulga nom beradi', 'Андрей Карпати даёт имя новому способу') },
  { y: '2026', nm: t('agent → mahsulot', 'агент → продукт'), ds: t("topshiriq bo'yicha butun mahsulotni bir kechada yig'adi", 'по заданию собирает весь продукт за ночь') },
];
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3] : beat >= 3 ? [4] : [];
    const seen = beat === 2 ? [0, 1] : beat >= 3 ? [0, 1, 2, 3] : [];
    return <>
      <div style={{ opacity: 0.55 }}><Zanjir n={3} c={KURS().c} max={0.62} /></div>
      <div className="tl">{TL3().map((x, i) => <div key={i} className={on.includes(i) ? 'on' : seen.includes(i) ? 'seen' : 'off'}><div className="dt" /><div className="y">{x.y}</div><div className="nm">{x.nm}</div><div className="ds">{x.ds}</div></div>)}</div>
    </>;
  }} />;
}

// ============================================================
//  4 · Ilgari va hozir — ikki yo'lak (1-manba 10- va 12-slayd)
// ============================================================
const S4 = mkS(4);
const OLD4 = () => [t("G'oya", 'Идея'), t('Texnik topshiriq', 'Техзадание'), t('Oylar davomida ishlab chiqish', 'Месяцы разработки'), t('Reliz', 'Релиз')];
const NEW4 = () => [t("Og'riq", 'Боль'), t('Topshiriq (spek)', 'Задание (спека)'), t("Agent bir kechada yig'adi", 'Агент собирает за ночь'), t('Haqiqiy foydalanuvchilar', 'Реальные пользователи'), t('Takrorlash ↻', 'Повтор ↻')];
function Lanes({ beat, only }) {
  const O = OLD4(), N = NEW4();
  return <>
    {only !== 'new' ? <div className={'lane' + (beat >= 1 && only == null ? ' off' : '')}>
      <div className="lh"><b style={{ color: T.ink2 }}>{t('Ilgari', 'Раньше')}</b><span>{t('6–12 oy', '6–12 месяцев')}</span></div>
      <div className="st">{O.map((x, i) => <React.Fragment key={i}><div>{x}</div><span>→</span></React.Fragment>)}<div className="r">{t("ko'pincha hech kimga kerak emas", 'часто никому не нужно')}</div></div>
    </div> : null}
    {only !== 'old' ? <div className={'lane' + (beat < 1 ? ' off' : '')}>
      <div className="lh"><b style={{ color: T.green }}>{t('Hozir', 'Сейчас')}</b><span>{t('kunlar', 'дни')}</span></div>
      <div className="st" style={{ paddingBottom: beat >= 2 ? 16 : 0 }}>{N.map((x, i) => <React.Fragment key={i}>{i ? <span>→</span> : null}<div className={i === 0 ? 'p' : i === 4 ? 'g' : i === 2 && beat >= 2 ? 'gr' : ''}>{x}{i === 2 && beat >= 2 ? <span className="nt">{t('kod yozish — arzonlashdi', 'писать код — подешевело')}</span> : null}</div></React.Fragment>)}</div>
    </div> : null}
  </>;
}
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => <>
    <Lanes beat={beat} />
    {beat >= 3 ? <div style={{ marginTop: 12, animation: 'mk-up .45s ease both' }}><Zanjir n={3} c={[t("to'g'ri og'riqni topish — odamda qoldi", 'найти верную боль — осталось за человеком'), t('agent quradi', 'строит агент'), null]} st={['hot', 'full', 'empty']} max={0.85} /></div> : null}
  </>} />;
}

// ============================================================
//  5 · Tekshiruv 1 — endi qaysi ko'nikma qimmat (material: «Hozir» yo'lagi; isbot: og'riq bo'g'ini yonadi)
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const above = <div style={{ flex: '0 0 auto' }}><Lanes beat={2} only="new" /></div>;
  const after = <div><Zanjir n={3} c={[t("qaysi og'riq uchun nima qurish — odam hal qiladi", 'для какой боли что строить — решает человек'), t('agent quradi', 'строит агент'), null]} st={['hot', 'full', 'empty']} under={[t("«Hozir» yo'li shu bo'g'indan boshlanadi", 'путь «Сейчас» начинается с этого звена'), null, null]} max={0.85} /></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  6 · Loyiha, mahsulot, startap — uch hayot chizig'i (1-manba 15-slayd)
// ============================================================
const S6 = mkS(6);
const LIFE6 = () => [
  { h: t('Loyiha', 'Проект'), c: T.ink2, p: t('boshlanadi → topshiriladi → tugaydi; keyin unga hech kim qaramaydi', 'начинается → сдаётся → заканчивается; потом никто не смотрит'),
    svg: <svg viewBox="0 0 220 58"><line x1="8" y1="30" x2="120" y2="30" stroke={T.ink2} strokeWidth="4" strokeLinecap="round" /><line x1="120" y1="16" x2="120" y2="44" stroke={T.ink2} strokeWidth="3" /><text x="120" y="12" textAnchor="middle" fontSize="11" fill={T.ink3}>{t('topshirish', 'сдача')}</text><line x1="132" y1="30" x2="212" y2="30" stroke="#D5D9E0" strokeWidth="3" strokeDasharray="4 6" /></svg> },
  { h: t('Mahsulot', 'Продукт'), c: T.green, p: t("foydalanuvchisi bor, o'lchanadi, o'zgaradi; unga pul, vaqt yoki e'tibor bilan to'lashadi", 'есть пользователи, измеряется, меняется; платят деньгами, временем или вниманием'),
    svg: <svg viewBox="0 0 220 58"><line x1="8" y1="30" x2="200" y2="30" stroke={T.green} strokeWidth="4" strokeLinecap="round" /><path d="M198 22 L212 30 L198 38" fill="none" stroke={T.green} strokeWidth="4" strokeLinecap="round" />{[40, 80, 120, 160].map((x) => <circle key={x} cx={x} cy="30" r="6" fill="#fff" stroke={T.green} strokeWidth="3" />)}</svg> },
  { h: t('Startap', 'Стартап'), c: T.purple, p: t("og'riq ham, yechim ham hali tasdiqlanmagan: sinov → xulosa → yana sinov → tasdiqlandi → biznes", 'боль и решение ещё не подтверждены: тест → вывод → снова тест → подтвердилось → бизнес'),
    svg: <svg viewBox="0 0 220 58"><polyline points="8,40 30,16 52,42 74,18 96,40 118,20 140,36 162,26 200,28" fill="none" stroke={T.purple} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" /><circle cx="204" cy="28" r="7" fill={T.purple} /></svg> },
];
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1, 2] : [0, 1, 2];
    return <>
      <div className="life">{LIFE6().map((x, i) => <div key={i} className={beat === 0 ? '' : on.includes(i) ? 'on' : 'off'} style={{ '--c': x.c }}><h4>{x.h}</h4>{x.svg}<p>{x.p}</p></div>)}</div>
      {beat >= 3 ? <div style={{ display: 'grid', gap: 6, marginTop: 10, animation: 'mk-up .45s ease both' }}>
        <ZMini h={t('Mahsulot', 'Продукт')} tag={t("to'rt bo'g'in", 'четыре звена')} cells={HH().c} on />
        <ZMini h={t('Loyiha', 'Проект')} tag={t("faqat yechim", 'только решение')} cells={[null, t("Bitiruv uchun do'kon sayti", 'Сайт магазина для выпуска'), null, null]} />
        <ZMini h={t('Startap', 'Стартап')} tag={t("hali «?» bilan", 'пока с «?»')} cells={[t("Ota-ona o'sishni ko'rmaydimi?", 'Родитель не видит рост?'), t('Haftalik hisobot?', 'Еженедельный отчёт?'), null, null]} />
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  7 · Tekshiruv 2 — uch tavsifni saralang (Sort)
// ============================================================
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
function Screen7(p) {
  const m = MDT[7];
  const cols = [t('Loyiha', 'Проект'), t('Mahsulot', 'Продукт'), t('Startap', 'Стартап')];
  const cards = m.cards.map((r) => ({ tx: unq(r[0]), to: r[1], why: unq(r[2]) }));
  return <Sort {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  8 · Zanjir: og'riq → yechim → qiymat («Haftalik hisobot», 1-manba 18-slayd); har bo'g'in ostida uning savoli
// ============================================================
const S8 = mkS(8);
const Q8 = () => [t("Odamga nima xalaqit beradi? Haqiqiy, o'ylab topilmagan", 'Что мешает человеку? Настоящее, не придуманное'), t("Og'riqni yo'qotadigan eng qisqa yo'l, «bilganimizning hammasi» emas", 'Кратчайший путь убрать боль, а не «всё, что умеем»'), t("Odam hayotida nima o'zgardi? Aynan shunga to'lashadi", 'Что изменилось в жизни человека? Платят именно за это')];
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={({ beat }) => {
    const H = HH(), Q = Q8();
    const c = [0, 1, 2].map((i) => (beat >= i + 1 ? H.c[i] : null));
    const st = [0, 1, 2].map((i) => (beat === i + 1 ? 'hot' : c[i] ? 'full' : 'empty'));
    return <>
      <Zanjir n={3} kim={H.kim} c={c} st={st} under={[0, 1, 2].map((i) => (beat >= i + 1 ? Q[i] : null))} all={beat >= 4} h={226} />
      {beat >= 4 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t("Chapdan o'ngga:", 'Слева направо:')}</b> {t("yechimdan boshlansa, og'riq ko'pincha topilmaydi", 'если начать с решения, боль чаще всего не находится')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  9 · To'rtinchi bo'g'in — metrika (kasr va «oldin / keyin», raqamsiz)
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const H = HH();
    const st = beat >= 3 ? ['full', 'full', 'full', 'full'] : ['full', 'full', 'full', beat >= 1 ? 'hot' : 'empty'];
    return <>
      <Zanjir kim={H.kim} c={[H.c[0], H.c[1], H.c[2], beat >= 1 ? H.c[3] : null]} st={st} all={beat >= 3} max={1.05} />
      {beat >= 2 ? <div className="frac">
        <div className="fr"><span>{t("keyingi oyga to'lagan oilalar", 'семьи, оплатившие следующий месяц')}</span><hr /><span>{t('hisobot olgan oilalar', 'семьи, получавшие отчёт')}</span><small style={{ fontWeight: 400, color: T.ink3, marginTop: 6 }}>{t('kimlardan qanchasi — ikki son bilan', 'сколько из кого — двумя числами')}</small></div>
        <div><div className="ba"><div style={{ height: 34 }}>?</div><div style={{ height: 54 }}>?</div></div><div className="bl"><span>{t('oldin', 'до')}</span><span>{t('keyin', 'после')}</span></div></div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · Xato qilib ko'ramiz — og'riqni olib tashlaymiz (M52: mentor o'zi bosadi; tuzatish 3-segmentda)
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={(b) => {
    const H = HH();
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    if (!hit) return <Zanjir kim={H.kim} c={H.c} max={1.05} onX={() => b.answerAsk('x', 0)} />;
    if (b.beat >= 3) return <>
      <Zanjir kim={H.kim} c={H.c} all max={1.05} />
      <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 10 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t("Og'riq qaytdi: hisobot kim uchun, qiymat nima va nimani o'lchash yana aniq.", 'Боль вернулась: снова ясно, для кого отчёт, в чём ценность и что измерять.')}</span></div>
    </>;
    return <>
      <Zanjir kim="?" c={[null, H.c[1], null, null]} st={['red', 'hot', 'dim', 'dim']} bezak
        under={[null, b.beat >= 1 ? t('kim uchun?', 'для кого?') : null, null, b.beat >= 2 ? t("nimani o'lchaymiz?", 'что измеряем?') : null]} max={1.05} />
      <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('«Keling, qo\'shamiz!»', '«Давайте добавим!»')}</b> {t("— lekin kimning qaysi og'rig'ini yechishini hech kim aytolmaydi", '— но чью боль это решает, никто сказать не может')}</div>
    </>;
  }} />;
}

// ============================================================
//  11 · Tuzoqqa qaytamiz — 1-ekrandagi uch g'oya zanjirda; mentorning tanlovi belgilangan
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={({ beat }) => {
    const I = IDEAS(), H = HH(), mine = loadPick();
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2] : beat >= 3 ? [0, 1, 2] : [];
    const rows = [
      { h: I[0].h, cells: [null, I[0].h, null, null], guess: beat >= 1 ? I[0].guess : null },
      { h: I[1].h, cells: [null, I[1].h, null, null], guess: beat >= 1 ? I[1].guess : null },
      { h: I[2].h, cells: beat >= 2 ? H.c : [null, I[2].h, null, null] },
    ];
    return <div style={{ display: 'grid', gap: 8 }}>{rows.map((r, i) => <div key={i} style={{ opacity: beat === 0 || on.includes(i) ? 1 : 0.4, transition: 'opacity .4s' }}><ZMini h={r.h} cells={r.cells} on={on.includes(i)} mine={mine === i} red={beat >= 1 && i < 2} guess={r.guess} /></div>)}
      {beat >= 3 ? <div className="mk-rule" style={{ animation: 'mk-up .45s ease both' }}><b>{t('Tanlashdan oldin', 'Прежде чем выбирать')}</b> — {t("zanjirni to'ldiring; og'riq taxmin bo'lsa, uni tekshiring", 'заполните цепочку; если боль — догадка, проверьте её')}</div> : null}
    </div>;
  }} />;
}

// ============================================================
//  12 · Tekshiruv 3 — beshta g'oyadan bezaklarni toping (FindAll)
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const items = m.items.map((r, i) => {
    const bad = r[2] === 'ha';
    return { who: '', tx: unq(r[1]), bad, fix: bad ? unq(r[1]) + '  →  ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || null };
  });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t("Platforma uchun g'oyalar", 'Идеи для платформы')} headTag={t('beshta', 'пять')}
    items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  13 · Amaliyot 1 — Yandex Go'ni zanjirga yoying (ChainBuild: 8 karta, 4 to'g'ri; metrika — taxmin)
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  const m = MDT[13];
  const slots = LINKS().map((l) => l.n);
  const UZ = ["Og'riq", 'Yechim', 'Qiymat', 'Metrika'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S13} slots={slots} cards={cards} picture={() => <div className="zj-kim" style={{ alignSelf: 'flex-start', borderColor: '#F2C200', background: '#FFFBEA' }}><i>{t('KIM', 'КТО')}</i>{t("yo'lovchi", 'пассажир')} · Yandex Go</div>} />;
}
