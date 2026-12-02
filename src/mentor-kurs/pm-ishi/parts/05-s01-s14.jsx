
// ============================================================
//  1 · Kirish — «o'quvchi kursni tugatsin»: birinchi ish (act, to'g'ri javobsiz); tanlangani tepa tugun ostiga tushadi
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Maqsad', 'Цель'), t('Platformadagi mahsulotlar', 'Продукты платформы'), t('PM ishi', 'Работа PM'), t('Sikl', 'Цикл'), t("AI g'oyalari", 'Идеи AI'), t('Kartangiz', 'Ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const pickOf = (b, p) => { const g = b.guess && b.guess.b; return g != null ? g : (p.review || b.beat >= 2 ? (loadPick() != null ? loadPick() : 2) : null); };
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const pick = pickOf(b, p);
    if (b.beat >= 3) return <>
      <Tree show={['top']} leaves={false} max={0.78} />
      <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div>
    </>;
    return <>
      <Tree show={['top']} hot={['top']} pick={pick != null ? FIRST()[pick].h : null} leaves={false} max={b.beat >= 1 && b.beat < 3 ? 0.78 : 1} />
      {b.beat >= 1 ? <div className="ideas">{FIRST().map((x, i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Katta maqsad nega to'g'ridan bajarilmaydi — tepa tugun, oylar shkalasi, keyin qavatlar
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <>
    <Tree show={beat >= 2 ? ['top', 'oy', 'dars', 'ota'] : ['top']} hot={['top']} dim={beat === 2 ? ['oy', 'dars', 'ota'] : []} leaves={false} max={beat === 1 ? 0.8 : 1} />
    {beat === 1 ? <div className="mon">{[1, 2, 3, 4, 5, 6].map((m) => <React.Fragment key={m}><span>{m}-{t('oy', 'мес.')}</span><i /></React.Fragment>)}<b>?</b><span>{t('natija oylar o\'tib bilinadi', 'результат виден через месяцы')}</span></div> : null}
  </>} />;
}

// ============================================================
//  3 · Maqsad daraxti — qavatma-qavat, har tugunda metrika
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const show = beat === 0 ? ['top'] : beat === 1 ? ['top', 'oy'] : beat === 2 ? ['top', 'oy', 'dars', 'ota'] : ALL_N;
    const hot = beat === 1 ? ['oy'] : beat === 2 ? ['dars', 'ota'] : beat === 3 ? ['qiz', 'tush', 'nat'] : ['top'];
    return <Tree show={show} hot={beat >= 4 ? [] : hot} leaves={beat >= 3} />;
  }} />;
}

// ============================================================
//  4 · Pastdan yuqoriga o'qish — Streyk bargidan nuqta tepaga yuradi
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const STK = LEAVES().qiz[2];
    const path = beat === 1 ? ['qiz', 'dars'] : beat >= 2 ? ['qiz', 'dars', 'oy', 'top'] : [];
    const dot = beat === 1 ? 'dars' : beat >= 2 ? 'top' : 'qiz';
    return <Tree leafHot={beat >= 1 ? null : STK} leafOk={beat >= 1 ? [STK] : []} path={path} dot={beat < 3 ? dot : null} />;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — streyk qaysi raqamni birinchi siljitadi
// ============================================================
function Screen5(p) {
  const m = MDT[5], STK = LEAVES().qiz[2];
  const above = <div style={{ flex: '0 0 auto' }}><Tree leafHot={STK} q={['top', 'oy', 'dars', 'ota']} max={0.85} /></div>;
  const N = NODES();
  const after = <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>{[STK, N.qiz.tx, N.dars.tx + ' · ' + N.dars.m].map((x, i) => <React.Fragment key={x}>{i ? <span style={{ color: T.green, fontWeight: 800 }}>→</span> : null}<span style={{ background: '#E3F5EC', border: `1.5px solid ${T.green}`, color: '#0B5C40', borderRadius: 10, padding: '7px 11px', fontWeight: 700, fontSize: 14, whiteSpace: 'normal' }}>{x}</span></React.Fragment>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  6 · Platforma — kichik mahsulotlar to'plami (uslublashgan bosh sahifa; 1-manba 17-slayd)
// ============================================================
const S6 = mkS(6);
const W6 = () => [
  { k: 'coin', h: t("Koin + do'kon", 'Коины + магазин'), pain: t("uy vazifasi — «zerikarli majburiyat»", 'домашка — «скучная обязанность»'), son: t('uy vazifasini topshirganlar foizi', '% сдавших домашку') },
  { k: 'streak', h: t('Streyk', 'Страйк'), pain: t("o'quvchi bo'lib-bo'lib, darsdan oldin shug'ullanadi", 'ученик занимается урывками, перед уроком'), son: t('muntazamlik', 'регулярность') },
  { k: 'ch', h: t('Oylik challenge', 'Челлендж месяца'), pain: t("g'ayrat oy o'rtasida so'nadi", 'запал гаснет к середине месяца'), son: t('oydagi faol kunlar', 'активные дни в месяце') },
  { k: 'live', h: t('Jonli dars vidjeti', 'Виджет живого урока'), pain: t('darsni unutadi, linkni chatlardan qidiradi', 'забывает про урок, ищет ссылку по чатам'), son: t('darsga yetib kelish', 'доходимость до урока') },
  { k: 'ai', h: t('Mentor yordami 24/7', 'Помощь ментора 24/7'), pain: t("uyda vazifada qotib qoladi, so'rashga odam yo'q, tashlaydi", 'дома застревает на задаче, спросить некого, бросает'), son: t('tugallangan vazifalar ulushi', 'доля завершённых задач') },
];
function Widget({ k, cls }) {
  return <div className={'wg ' + cls}>
    {k === 'coin' ? <><h6>{t('Koinlar', 'Коины')}</h6><div className="coin"><span /><b>{t('koin', 'коины')}</b><em className="btn">{t("Do'kon", 'Магазин')}</em></div></> : null}
    {k === 'streak' ? <><h6>{t('Streyk', 'Страйк')}</h6><div className="coin"><i className="flame" /><div className="days">{[1, 1, 1, 1, 0, 0, 0].map((f, i) => <i key={i} className={f ? 'f' : ''} />)}</div></div></> : null}
    {k === 'ch' ? <><h6>{t('Oylik challenge', 'Челлендж месяца')}</h6><div className="prog"><i /></div></> : null}
    {k === 'live' ? <><h6>{t('Jonli dars', 'Живой урок')}</h6><div className="live"><i />{t('Efir hozir', 'Эфир сейчас')}</div><span className="join">{t("Darsga qo'shilish", 'Подключиться к уроку')}</span></> : null}
    {k === 'ai' ? <><h6>{t('Mentor yordami 24/7', 'Помощь ментора 24/7')}</h6><span className="bub">{t('Vazifada qotib qoldingizmi? Yozing', 'Застряли на задаче? Пишите')}</span></> : null}
  </div>;
}
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => {
    const W = W6();
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3, 4] : null;
    return <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 12, alignItems: 'start' }}>
      <div className="home">
        <div className="bar"><span>{t("O'QUVCHI · BOSH SAHIFA", 'УЧЕНИК · ГЛАВНАЯ')}</span><span>{t('chizma', 'схема')}<i /></span></div>
        {W.map((w, i) => <Widget key={w.k} k={w.k} cls={on ? (on.includes(i) ? 'on' : 'dim') : ''} />)}
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {(on || (beat >= 3 ? [0, 1, 2, 3, 4] : [])).map((i) => <div key={W[i].k} className="wg-card"><b>{W[i].h}</b>{t("Og'riq:", 'Боль:')} {W[i].pain}<br /><span className="s">{t('son', 'число')}: {W[i].son}</span></div>)}
        {beat === 0 ? <div className="mk-rule">{t("Har vidjet — bitta og'riqqa javob va o'z soni.", 'Каждый виджет — ответ на одну боль и своё число.')}</div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  7 · Amaliyot 1 — oltita vidjetni shoxiga qo'ying (Sort, amaliyot sifatida hisoblanadi)
// ============================================================
function Screen7(p) {
  const m = MDT[7];
  const N = NODES();
  const cols = [N.qiz.tx, N.tush.tx, N.nat.tx];
  const UZ = ["Qiziq bo'lsin", "Tushunarli bo'lsin", "Natija ko'rinsin"];
  const cards = m.cards.map((r) => ({ tx: unq(r[0]), to: cols[UZ.indexOf(r[1])], why: unq(r[2]) }));
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  8 · Xato qilib ko'ramiz — metrikalar qavatini olib tashlaymiz (act; tuzatish 3-segmentda)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    if (!hit) return <><Tree max={0.92} /><button className="tr-x" onClick={() => b.answerAsk('x', 0)}>✕ {t('Metrikalarni olib tashlash', 'Убрать метрики')}</button></>;
    if (b.beat >= 3) return <>
      <Tree path={['qiz', 'dars', 'oy', 'top']} leafOk={[LEAVES().qiz[2]]} max={0.92} />
      <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 8 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t("Sonlar qaytdi: har tugunda nimani o'lchashni bilamiz, yo'l yana ko'rinadi.", 'Числа вернулись: в каждом узле понятно, что мерить, путь снова виден.')}</span></div>
    </>;
    return <>
      <Tree nom ask max={0.92} />
      <div className="mk-rule" style={{ marginTop: 8 }}><b>{t('Sonsiz', 'Без чисел')}</b> — {b.beat >= 2 ? t("har tortishuv his bilan hal bo'ladi: kim qattiqroq gapirsa", 'каждый спор решается ощущением: кто громче') : t('vidjetlar joyida, lekin qaysi biri ishlayapti?', 'виджеты на месте, но какой из них работает?')}</div>
    </>;
  }} />;
}

// ============================================================
//  9 · Tuzoqqa qaytamiz — uch birinchi ish daraxtda; mentorning tanlovi belgilangan
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const F = FIRST(), mine = loadPick();
    const on = beat === 1 ? [0, 1] : beat >= 2 ? [2] : [];
    return <>
      <div className="firsts">{F.map((x, i) => <div key={i} className={(beat === 0 || on.includes(i) || beat >= 3 ? 'on' : 'dim') + (mine === i ? ' mine' : '')}>
        <span className="l">{'ABC'[i]}</span>
        <div className="h">{mine === i ? <small>{t('Sizning tanlovingiz', 'Ваш выбор')}</small> : null}{x.h}</div>
        <div className={'v' + (beat >= 1 && (on.includes(i) || beat >= 3) ? (i === 2 ? ' g' : ' r') : '')}>{beat >= 1 && (on.includes(i) || beat >= 3) ? x.v : '…'}</div>
      </div>)}</div>
      {beat >= 2 ? <div style={{ marginTop: 8, animation: 'mk-up .45s ease both' }}><Tree hot={['top', 'oy', 'dars', 'ota']} leaves={false} max={0.8} /></div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · PM nima qiladi — NIMA · NEGA · QANDAY; 3-segmentda uch doira kesishmasi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => <>
    <div className="three">
      <div className={beat === 1 || beat >= 3 ? 'on' : ''}><h4 style={{ color: T.accent }}>{t('NIMA', 'ЧТО')}</h4><p>{t('nima quramiz — va nimani qurmaymiz', 'что строим — и что не строим')}</p><small>PM</small></div>
      <div className={beat === 1 || beat >= 3 ? 'on' : ''}><h4 style={{ color: T.purple }}>{t('NEGA', 'ЗАЧЕМ')}</h4><p>{t("qaysi og'riqni yechamiz, muvaffaqiyatni qaysi son ko'rsatadi", 'какую боль решаем, какое число покажет успех')}</p><small>PM</small></div>
      <div className={beat === 2 ? 'on' : 'off'}><h4 style={{ color: T.ink3 }}>{t('QANDAY', 'КАК')}</h4><p>{t('qanday quramiz: texnologiya, baza, arxitektura', 'как строим: технологии, база, архитектура')}</p><small>{t('muhandislar', 'инженеры')}</small></div>
    </div>
    {beat >= 2 ? <div className="venn">
      <span style={{ left: 20, top: 0, background: 'rgba(14,127,184,.16)', color: T.blue }}>{t('foydalanuvchi', 'пользователь')}</span>
      <span style={{ left: 140, top: 0, background: 'rgba(18,128,90,.16)', color: T.green }}>{t('biznes', 'бизнес')}</span>
      <span style={{ left: 80, top: 56, background: 'rgba(109,59,228,.14)', color: T.purple, paddingTop: 96 }}>{t('texnologiya', 'технологии')}</span>
      <b>PM</b>
    </div> : null}
  </>} />;
}

// ============================================================
//  11 · Tekshiruv 2 — PM'ning savoli emas (DocCheck: satr bosiladi)
// ============================================================
function Screen11(p) {
  const m = MDT[11];
  const fixed = (m.fixedNote || '').replace(/^.*?«(.*)»\s*$/, '$1');
  return <DocCheck {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} head={t('Uchrashuv', 'Встреча')} headTag={t('haftalik hisobot', 'еженедельный отчёт')}
    lines={m.lines.map((tx) => ({ tx }))} target={m.target} fixed={fixed} wrong={m.wrong || {}} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  12 · Lean sikl: gipoteza → tajriba → xulosa (haftalik hisobot misoli, raqamsiz)
// ============================================================
const S12 = mkS(12);
const CYC = () => [
  { h: t('Gipoteza', 'Гипотеза'), d: t("Hisobot olgan oilalar keyingi oyga ko'proq to'laydi", 'Семьи с отчётом чаще платят за следующий месяц'), x: 105, y: 0 },
  { h: t('Tajriba', 'Эксперимент'), d: t("ikki guruhga 4 hafta hisobot, ikki guruhga yo'q", 'двум группам 4 недели отчёт, двум — нет'), x: 210, y: 170 },
  { h: t('Xulosa', 'Выводы'), d: t("ikki guruhning to'lov ulushini solishtiramiz", 'сравниваем долю оплат в двух группах'), x: 0, y: 170 },
];
function Cycle({ on = [], ok = [], next }) {
  const C = CYC();
  return <div className="cyc">
    <svg viewBox="0 0 360 300"><defs><marker id="ca" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={T.ink3} /></marker></defs>
      <path d="M255,70 Q320,120 290,165" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#ca)" />
      <path d="M205,235 Q180,262 155,235" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#ca)" />
      <path d="M70,165 Q40,120 100,70" fill="none" stroke={next ? T.green : T.ink3} strokeWidth={next ? 3.5 : 2} markerEnd="url(#ca)" />
    </svg>
    {C.map((c, i) => <div key={i} className={'cn' + (on.includes(i) ? ' on' : '') + (ok.includes(i) ? ' ok' : '')} style={{ left: c.x, top: c.y }}><b>{c.h}</b>{c.d}</div>)}
    <div style={{ position: 'absolute', left: 140, top: 128, width: 80, textAlign: 'center', font: `800 22px/1 ${SANS}`, color: T.ink3 }}>↻</div>
  </div>;
}
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={({ beat }) => <>
    <Cycle on={beat === 0 ? [0] : beat === 1 ? [0, 1] : beat === 2 ? [2] : []} ok={beat >= 3 ? [0, 1, 2] : []} next={beat >= 2} />
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 8, animation: 'mk-up .45s ease both' }}><b>{t('Meta-misol:', 'Мета-пример:')}</b> {t('bu kurs ham gipoteza — sizning bahoingiz uning tajribasi, darslar shu bilan yaxshilanadi', 'этот курс — тоже гипотеза: ваша оценка — его эксперимент, по ней уроки улучшаются')}</div> : null}
  </>} />;
}

// ============================================================
//  13 · Tekshiruv 3 — tajribadan keyin nima (material: ikki teng ustun; isbot: yangi gipoteza)
// ============================================================
function Screen13(p) {
  const m = MDT[13];
  const bars = <div className="frac" style={{ gridTemplateColumns: '1fr', marginTop: 0 }}><div><div className="ba" style={{ display: 'flex', gap: 18, alignItems: 'flex-end', justifyContent: 'center', height: 74 }}>
    {[t('hisobot bilan', 'с отчётом'), t('hisobotsiz', 'без отчёта')].map((x) => <div key={x} style={{ textAlign: 'center' }}><div style={{ width: 70, height: 50, borderRadius: '6px 6px 0 0', background: '#E3E6EC' }} /><div style={{ font: `600 11px/1.2 ${MONO}`, color: T.ink3, marginTop: 4 }}>{x}</div></div>)}
  </div><div style={{ textAlign: 'center', fontWeight: 700, color: T.ink2, marginTop: 6 }}>{t("to'lov ulushi — bir xil", 'доля оплат — одинаковая')}</div></div></div>;
  const above = <div style={{ flex: '0 0 auto' }}>{bars}</div>;
  const after = <div><Cycle ok={[1]} on={[0]} next />
    <div className="wg-card" style={{ marginTop: 6 }}><b>{t('Yangi gipoteza (namuna)', 'Новая гипотеза (пример)')}</b>{t("Ota-ona hisobotni ochmayapti — kanal noto'g'ri", 'Родитель не открывает отчёт — неверный канал')}</div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  14 · Yangi g'oya daraxtda — shox → son → mahsulot (ChainBuild, amaliyot hisobiga kiradi)
// ============================================================
const S14 = mkS(14);
function Screen14(p) {
  const m = MDT[14];
  const slots = [t('Shox', 'Ветка'), t('Son', 'Число'), t('Mahsulot', 'Продукт')];
  const UZ = ['Shox', 'Son', 'Mahsulot'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S14} slots={slots} cards={cards} picture={() => <div className="wg-card" style={{ borderColor: T.blue, background: '#E8F4FB', alignSelf: 'flex-start' }}><b>{t("Yangi g'oya", 'Новая идея')}</b>{t('darsdan keyin uch daqiqalik takrorlash', 'трёхминутное повторение после урока')}</div>} />;
}
