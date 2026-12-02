
// ============================================================
//  1 · Kirish — pitchni qaysi gap bilan boshlaysiz (act, to'g'ri javobsiz); 3-segmentda zal hikoyani eslaydi
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Pitch', 'Питч'), t("Og'riq", 'Боль'), t('Isbot', 'Доказательства'), t('Demo', 'Демо'), t('Tasma', 'Лента'), t('Zal', 'Зал'), t('AI va kartangiz', 'AI и карточка')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    const F = FIRST();
    return <>
      <div className="stage"><div className="scr">{pick != null ? F[pick].h : t('Uch daqiqa. Zal va hakamlar. Birinchi gap?', 'Три минуты. Зал и жюри. Первая фраза?')}</div><div className="seats">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ background: b.beat >= 2 && i % 3 === 0 ? '#86EFAC' : '#8A90A2' }} />)}</div><span className="mic" /></div>
      {b.beat >= 1 && b.beat < 3 ? <div className="opens">{F.map((x, i) => <button key={i} className={(b.beat >= 2 && i === 1 ? 'win' : pick === i ? 'sel' : pick != null ? 'off' : '')} disabled={b.beat !== 1 || pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
      {b.beat >= 3 ? <><div style={{ marginTop: 12 }}><Belt src /></div><div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div></> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Pitch nima uchun: uch vazifa
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const V = [[T.accent, t("Katta og'riq", 'Большая боль'), t('kimga, qachon, nimaga tushadi: vaqt, pul, asab', 'кому, когда, во что обходится: время, деньги, нервы')], [T.blue, t('Yechim va nega yaxshiroq', 'Решение и почему лучше'), t("«yaxshiroq» — dalil bilan; dalilsiz — gipoteza", '«лучше» — с доказательством; без него — гипотеза')], [T.green, t('Keyingi qadam', 'Следующий шаг'), t('sotib olish, sinovga qo\'shilish, jamoaga kirish', 'купить, присоединиться к тесту, войти в команду')]];
    const on = beat === 0 ? [0, 1, 2] : beat === 1 ? [0] : beat === 2 ? [1, 2] : [0, 1, 2];
    return <>
      <div className="three3">{V.map((x, i) => <div key={i} className={on.includes(i) ? 'on' : 'off'} style={{ '--c': x[0] }}><h6>{i + 1}. {x[1]}</h6><p>{x[2]}</p></div>)}</div>
      {beat >= 3 ? <div style={{ marginTop: 12 }}><Belt src /><div className="mk-rule" style={{ marginTop: 8 }}><b>{t('Pitch', 'Питч')}</b> — {t('kartangizning qisqa shakli, yangi narsa emas', 'краткая форма вашей карточки, а не что-то новое')}</div></div> : null}
    </>;
  }} />;
}

// ============================================================
//  3 · Avval og'riq hikoyasi, keyin yechim — qolip
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const P = [[T.blue, t('Qachon', 'Когда'), t('ota-onalar kechqurun yozganda', 'когда родители пишут вечером')], [T.purple, t('… majbur', '… вынужден'), t('mentor chatlarni varaqlashga majbur', 'ментор вынужден листать чаты')], [T.accent, t('… yo\'qotadi', '… теряет'), t('va kechini yo\'qotadi', 'и теряет вечер')], [T.green, t('Biz buni …', 'Мы решаем это …'), t('hisobot har juma o\'zi boradi', 'отчёт сам уходит каждую пятницу')]];
    return <>
      <Belt on={[0, 1]} hot={beat <= 1 ? [0] : [1]} fill={HH_FILL()} />
      {beat >= 1 ? <div className="tmpl" style={{ marginTop: 12 }}>{P.map((x, i) => <div key={i} className={'p' + (beat >= 1 ? '' : ' off')} style={{ '--c': x[0], background: '#FAFBFC' }}><i>{x[1]}</i><span>{x[2]}</span></div>)}</div> : null}
      {beat === 2 ? <div className="mk-fb" style={{ '--c': T.accent, '--bg': '#FFF0EB', marginTop: 10 }}><b>{t('Funksiyadan boshlash', 'Начать с функции')}</b><span>{t('«bizda yettita funksiya bor» — nega muhimligi tushunilmaydi', '«у нас семь функций» — непонятно, почему это важно')}</span></div> : null}
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Haqiqiy epizod', 'Реальный эпизод')}</b> — {t('tasdiqlanmagan bo\'lsa, «taxmin» deb ayting', 'если не подтверждён — так и скажите: «предположение»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Og'riqni isbotlang: manba, ko'lam, motivatsiya
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const C = [[T.blue, t('01 · Manba', '01 · Источник'), t('Qayerdan bildingiz?', 'Откуда узнали?'), t('uch mentor bilan intervyu, iqtiboslar', 'интервью с тремя менторами, цитаты')], [T.purple, t("02 · Ko'lam", '02 · Масштаб'), t('Qanchalik katta?', 'Насколько большая?'), t("nechta odam, qanchalik tez-tez; son yo'q — o'lchash rejasi", 'сколько людей, как часто; числа нет — план измерения')], [T.green, t('03 · Motivatsiya', '03 · Мотивация'), t('Nega sizga befarq emas?', 'Почему вам не всё равно?'), t('men ham mentorman', 'я тоже ментор')]];
    const on = beat === 0 ? [] : beat === 1 ? [0] : beat === 2 ? [1, 2] : [0, 1, 2];
    return <div className="three3">{C.map((x, i) => <div key={i} className={beat === 0 ? '' : on.includes(i) ? 'on' : 'off'} style={{ '--c': x[0] }}><h6>{x[1]}</h6><p style={{ fontWeight: 700, color: T.ink }}>{x[2]}</p><p style={{ marginTop: 6 }}>{x[3]}</p></div>)}</div>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — qaysi ochilish og'riq hikoyasi
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const T4 = [[T.blue, t('Kun', 'День')], [T.purple, t('Odam', 'Человек')], [T.accent, t("Yo'qotish", 'Потеря')]];
  const above = <div style={{ flex: '0 0 auto' }} className="tmpl">{T4.map(([c, n]) => <div key={n} className="p" style={{ '--c': c, background: '#FAFBFC' }}><i>{n}</i><span>?</span></div>)}</div>;
  const after = <div className="tmpl">{[[T.blue, t('Kun', 'День'), t("o'tgan seshanba", 'прошлый вторник')], [T.purple, t('Odam', 'Человек'), t("o'quvchi, uyda vazifada", 'ученик, дома над заданием')], [T.accent, t("Yo'qotish", 'Потеря'), t('so\'rashga odam topolmay, tashlab ketdi', 'не нашёл, кого спросить, — бросил')]].map(([c, n, x]) => <div key={n} className="p" style={{ '--c': c, background: '#FAFBFC' }}><i>{n}</i><span>{x}</span></div>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  6 · Raqamlar: uch metrika va ikki gipoteza (shartli)
// ============================================================
const S6 = mkS(6);
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => <>
    <Belt on={[2]} hot={[2]} />
    <div className="three3" style={{ marginTop: 12 }}>{[[T.purple, t('Bosh raqam', 'Главное число'), t('ochilgan ÷ yuborilgan · hafta', 'открыто ÷ отправлено · неделя')], [T.blue, t('Jalb', 'Привлечение'), t('ulangan guruhlar ÷ hamma guruhlar · oy', 'подключённые группы ÷ все группы · месяц')], [T.green, t('Ushlab qolish', 'Удержание'), t('12-haftada ham ochayotganlar ÷ boshlaganlar', 'открывают и на 12-й неделе ÷ начавшие')]].map((x, i) => <div key={i} className={beat >= 1 ? 'on' : ''} style={{ '--c': x[0] }}><h6>{x[1]}</h6><p>{x[2]}</p>{beat >= 1 ? <p style={{ marginTop: 6, font: `700 11px/1.3 ${MONO}`, color: T.ink3 }}>{t('qiymat · davr · manba', 'значение · период · источник')}</p> : null}</div>)}</div>
    {beat >= 2 ? <div className="pp2" style={{ marginTop: 10 }}><div className="on"><h6>{t('TEKSHIRILDI', 'ПРОВЕРЕНО')}</h6><span style={{ fontSize: 13 }}>{t('nimani, kimda · natija · xulosa', 'что, на ком · результат · вывод')}</span></div><div className="on" style={{ borderColor: T.blue }}><h6>{t('TEKSHIRILADI', 'ПРОВЕРИМ')}</h6><span style={{ fontSize: 13 }}>{t("nima o'zgaradi · qaysi metrika · qachon", 'что изменится · какая метрика · когда')}</span></div></div> : null}
  </>} />;
}

// ============================================================
//  7 · Pul — bitta gapda
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <>
    <Belt on={[3]} hot={[3]} />
    <div className="three3" style={{ marginTop: 12 }}>{[[T.blue, t('Mentor', 'Ментор'), t('ishlatadi', 'пользуется')], [T.purple, t('Ota-ona', 'Родитель'), t('oladi, alohida to\'lamaydi', 'получает, отдельно не платит')], [T.green, t('Markaz', 'Центр'), t("to'laydi — ushlab qolish orqali", 'платит — через удержание')]].map((x, i) => <div key={i} className={beat >= 1 ? 'on' : ''} style={{ '--c': x[0] }}><h6>{x[1]}</h6><p>{x[2]}</p></div>)}</div>
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('15 soniya:', '15 секунд:')}</b> {t("kim to'laydi va nima uchun; batafsili — savol-javobda", 'кто платит и за что; подробности — в вопросах')}</div> : null}
  </>} />;
}

// ============================================================
//  8 · Xavfsiz demo: bitta to'liq yo'l va zaxira
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={({ beat }) => {
    const on = beat === 0 ? [] : beat === 1 ? [0, 1] : [0, 1, 2];
    return <>
      <div className="phone3">{[[t('OLDIN · VAZIFA', 'ДО · ЗАДАЧА'), t('Ota-ona: «Farzandim haftasi qanday o\'tdi?»', 'Родитель: «Как прошла неделя ребёнка?»')], [t('MAHSULOTDA · 2–3 HARAKAT', 'В ПРОДУКТЕ · 2–3 ДЕЙСТВИЯ'), t('juma 18:00 hisobot keldi → link → ish ochildi', 'пятница 18:00 пришёл отчёт → ссылка → открыта работа')], [t('KEYIN · NATIJA', 'ПОСЛЕ · РЕЗУЛЬТАТ'), t("Ota-ona javob oldi; keyin — kechki xabarlar sonini o'lchaymiz", 'Родитель получил ответ; дальше — считаем вечерние сообщения')]].map((x, i) => <div key={i} className={on.length && !on.includes(i) ? 'off' : on.includes(i) ? 'on' : ''}><h6>{x[0]}</h6><div className="m">{x[1]}</div></div>)}</div>
      {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Zaxira:', 'Запасной план:')}</b> {t('internet ishlamasa — skrinshotlar yoki qisqa yozuv', 'нет интернета — скриншоты или короткая запись')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  9 · Tekshiruv 2 — demo uchun qaysi reja
// ============================================================
function Screen9(p) {
  const m = MDT[9];
  const above = <div style={{ flex: '0 0 auto', font: `900 40px/1 ${MONO}`, color: T.accent }}>0:50</div>;
  const after = <div className="phone3">{[t('vazifa', 'задача'), t('2–3 harakat', '2–3 действия'), t('natija + zaxira', 'результат + запас')].map((x) => <div key={x} className="on" style={{ minHeight: 70 }}><div className="m">{x}</div></div>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  10 · Uch daqiqa — olti qism (6-manba 11-slayd vaqtlari aynan)
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => {
    const on = beat === 0 ? [0, 1] : beat === 1 ? [0, 1, 2, 3] : ALL6;
    return <><Belt on={on} hot={beat === 0 ? [0, 1] : beat === 1 ? [2, 3] : beat === 2 ? [4, 5] : []} src={beat >= 3} fill={HH_FILL()} />
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Pitchni noldan yozmaysiz:', 'Питч не пишут с нуля:')}</b> {t('kartangizni shu tartibda o\'qiysiz va qisqartirasiz', 'читаете карточку в этом порядке и сокращаете')}</div> : null}</>;
  }} />;
}

// ============================================================
//  11 · Amaliyot 1 — pitch tasmasini yig'ing (ChainBuild, 6 bo'g'in)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  const m = MDT[11];
  const B = BELT();
  const slots = B.map((s) => `${mmss(s.a)} ${s.n}`);
  const UZ = ['0:00 Hikoya', '0:30 Yechim', '0:55 Isbot', '1:35 Pul', '1:50 Demo', '2:40 Chaqiriq'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: t("Vaqtga qarang: bu bo'lak tasmaning boshqa joyida.", 'Смотрите на время: этот кусок в другом месте ленты.') }; });
  return <ChainBuild p={p} S={S11} slots={slots} cards={cards} picture={() => <div className="mk-tag" style={{ margin: 0 }}>{t('Haftalik hisobot pitchi · 3:00', 'Питч «Еженедельный отчёт» · 3:00')}</div>} />;
}

// ============================================================
//  12 · Xato qilib ko'ramiz — funksiyalar ro'yxatidan boshlaymiz (act; 90 soniya testi; tuzatish 3-segmentda)
// ============================================================
const S12 = mkS(12);
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    return <>
      <Belt bad={hit && !fixed ? 0 : null} fill={hit && !fixed ? [t('dayjest, shablonlar, progress, bot…', 'дайджест, шаблоны, прогресс, бот…'), ...HH_FILL().slice(1)] : HH_FILL()} />
      {!hit ? <div style={{ marginTop: 10 }}><button className="pt-x" onClick={() => b.answerAsk('x', 0)}>↻ {t('Funksiyalardan boshlash', 'Начать с функций')}</button></div> : null}
      {hit ? <div className="pp2" style={{ marginTop: 12 }}>
        <div className={fixed ? 'off' : 'on'}><h6>{t('ZAL', 'ЗАЛ')}</h6><span className="q">{t('Kim uchun?', 'Для кого?')}</span><span className="q">{t('Nega?', 'Зачем?')}</span></div>
        <div className="on" style={{ borderColor: fixed ? T.green : b.beat >= 2 ? T.accent : T.line }}><h6>{t('90 SONIYA TESTI · SHERIK TAKRORLADI', 'ТЕСТ 90 СЕКУНД · ПАРТНЁР ПОВТОРИЛ')}</h6>{b.beat >= 2 && !fixed ? <span className="q">«{t('Qandaydir bot…', 'Какой-то бот…')}»</span> : fixed ? <span className="g">«{t('Mentorlarning kechi ota-onalar xabariga ketadi; hisobot o\'zi boradi', 'Вечер менторов уходит на сообщения родителей; отчёт уходит сам')}»</span> : <span style={{ fontSize: 13, color: T.ink3 }}>…</span>}</div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  13 · 90 soniya testi va savolga javob qolipi
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => <div className="pp2">
    <div className={beat <= 1 || beat >= 3 ? 'on' : 'off'}><h6>{t('90 SONIYA TESTI', 'ТЕСТ 90 СЕКУНД')}</h6><div style={{ fontSize: 13.5, lineHeight: 1.5 }}>{t('Siz 90 soniya gapirasiz → sherik 30 soniyada takrorlaydi:', 'Вы говорите 90 секунд → партнёр за 30 секунд повторяет:')}<ul style={{ margin: '6px 0 0', paddingLeft: 18 }}><li>{t("kimning og'rig'i", 'чья боль')}</li><li>{t('hozir qanday hal qilinadi', 'как решают сейчас')}</li><li>{t('nega taklif yaxshiroq', 'почему предложение лучше')}</li></ul>{beat >= 1 ? <div style={{ marginTop: 6, color: T.accent, fontWeight: 700 }}>{t("Takrorlay olmasa — hikoya va o'tish gapini qayta yozing", 'Не смог повторить — перепишите историю и связку')}</div> : null}</div></div>
    <div className={beat >= 2 ? 'on' : 'off'}><h6>{t('SAVOLGA JAVOB', 'ОТВЕТ НА ВОПРОС')}</h6><div className="tmpl" style={{ border: 0, padding: 0 }}>{[[T.green, t('Bilamiz', 'Знаем'), t('uch mentor kechki xabarlarni aytdi', 'три ментора говорили о вечерних сообщениях')], [T.yellow, t('Bilmaymiz', 'Не знаем'), t('butun markazda qanchalik ko\'p', 'насколько это массово во всём центре')], [T.blue, t('Tekshiramiz', 'Проверим'), t('2 haftada har mentorga kelgan xabarlarni sanaymiz', 'за 2 недели посчитаем сообщения каждому ментору')]].map(([c, n, x]) => <div key={n} className="p" style={{ '--c': c, background: '#FAFBFC' }}><i>{n}</i><span>{x}</span></div>)}</div></div>
  </div>} />;
}

// ============================================================
//  14 · Tekshiruv 3 — qaysi javob chegarani tan oladi
// ============================================================
function Screen14(p) {
  const m = MDT[14];
  const above = <div style={{ flex: '0 0 auto' }}><span className="pp2" style={{ display: 'inline-block' }}><span className="q" style={{ background: '#FFF0EB', color: '#9A2E12', borderRadius: '12px 12px 12px 3px', padding: '7px 11px', fontWeight: 700 }}>{t('Hakam: «Ota-onalar hisobotni haqiqatan ochadimi?»', 'Жюри: «Родители правда открывают отчёт?»')}</span></span></div>;
  const after = <div className="tmpl">{[[T.green, t('Bilamiz', 'Знаем'), t('bir guruhda 70 % ochdi', 'в одной группе открыли 70 %')], [T.yellow, t('Bilmaymiz', 'Не знаем'), t('boshqa guruhlarda', 'в других группах')], [T.blue, t('Tekshiramiz', 'Проверим'), t('ikki haftada uch guruhda o\'lchaymiz', 'за две недели измерим в трёх группах')]].map(([c, n, x]) => <div key={n} className="p" style={{ '--c': c, background: '#FAFBFC' }}><i>{n}</i><span>{x}</span></div>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  15 · Ichki Demo Day: slot 5:30 va hakam
// ============================================================
const S15 = mkS(15);
function Screen15(p) {
  return <Lesson p={p} S={S15} scene={({ beat }) => {
    const SL = [[T.blue, 180, t('Pitch + bitta yo\'l', 'Питч + один путь'), '0:00–3:00'], [T.purple, 60, t('Zaldan bitta savol', 'Один вопрос из зала'), '3:00–4:00'], [T.green, 60, t('Hakam: fakt · xavf · tekshiruv', 'Жюри: факт · риск · проверка'), '4:00–5:00'], [T.ink3, 30, t('Almashish', 'Смена'), '5:00–5:30']];
    return <>
      <div style={{ font: `900 38px/1 ${MONO}`, color: T.ink, marginBottom: 8 }}>05:30</div>
      <div className="slot5">{SL.map((x, i) => <div key={i} className={beat === 0 || beat >= 1 ? '' : 'off'} style={{ flex: `${x[1]} 1 0`, background: x[0], opacity: beat === 2 && i < 3 ? 0.35 : 1 }}><b>{x[2]}</b><small>{x[3]}</small></div>)}</div>
      {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Baholash ovoz chiqarmasdan', 'Оценка — без обсуждения вслух')}</b> · {t('muhokama — mahsulot haqida, odam haqida emas', 'обсуждаем продукт, а не людей')}</div> : null}
      {beat >= 2 ? <div className="tmpl" style={{ marginTop: 10 }}><div className="p" style={{ '--c': T.purple, background: '#F7F3FF' }}><i>{t('Karta satri', 'Строка карточки')}</i><span>{t("«Keyingi haftagacha … ni … foydalanuvchida tekshiraman; … dan bilaman»", '«До следующей недели проверю … на … пользователях; узнаю по …»')}</span></div></div> : null}
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, borderColor: T.green }}><b>Demo Day</b> — {t('kursning oxiri emas, keyingi tekshiruvning boshlanishi', 'не конец курса, а начало следующей проверки')}</div> : null}
    </>;
  }} />;
}
