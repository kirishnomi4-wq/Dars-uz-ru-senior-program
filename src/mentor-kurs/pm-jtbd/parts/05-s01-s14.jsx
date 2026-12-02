
// ============================================================
//  1 · Kirish — CoddyCamp'ning raqobatchisi kim (act, to'g'ri javobsiz); 3-segmentda nomzodlar atrofga chiqadi
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t("Faktdan ma'noga", 'От факта к смыслу'), t('Ish', 'Работа'), t('Sut kokteyli', 'Молочный коктейль'), t('Uch qatlam', 'Три слоя'), t('Bizning keys', 'Наш кейс'), t('AI', 'AI'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const CANDS_OTA = (st = {}) => ['it', 'rep', 'chess', 'ball', 'olimp', 'sofa'].map((k) => ({ k, st: st[k] || 'in' }));
const pickOf = (b, p) => { const g = b.guess && b.guess.b; return g != null ? g : (p.review || b.beat >= 2 ? (loadPick() != null ? loadPick() : 2) : null); };
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const pick = pickOf(b, p);
    if (b.beat >= 3) return <>
      <IshRasm job={null} cands={CANDS_OTA()} layers={false} max={0.8} />
      <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div>
    </>;
    return <>
      <IshRasm job={null} cands={b.beat >= 2 ? CANDS_OTA() : []} layers={false} max={b.beat === 1 ? 0.78 : 1} />
      {b.beat === 1 ? <div className="ideas">{FIRST().map((x, i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Faktdan ma'noga — to'rt pog'ona (fakt → takror → insayt → ish)
// ============================================================
const S2 = mkS(2);
const L2 = () => [
  { h: t('Fakt', 'Факт'), d: t('«"Hammasi tushunarlimi?" deb so\'rayman — bosh irg\'ashadi. Amaliyotda esa to\'xtab qolishadi»', '«Спрашиваю «всё понятно?» — кивают. А на практике встают»') },
  { h: t('Takror', 'Повтор'), d: t("to'rt mentordan uchtasi shuni aytdi", 'трое из четырёх менторов сказали это') },
  { h: t('Insayt', 'Инсайт'), d: t('sukut — tushunish emas: «tushunarlimi?» savoli ishlamaydi', 'молчание — не понимание: вопрос «понятно?» не работает') },
  { h: t('Ish', 'Работа'), d: t("Dars o'tayotganimda kim haqiqatan qotib qolganini ko'rmoqchiman, toki u so'nib qolmasidan oldin yordam beray", 'Когда веду урок, хочу видеть, кто на самом деле застрял, чтобы помочь, пока он не угас') },
];
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const n = beat === 0 ? 0 : beat === 1 ? 2 : beat === 2 ? 3 : 4;
    return <>
      <div className="ladder">{L2().map((x, i) => <div key={i} className={i < n ? (i === n - 1 ? 'on' : 'done') : 'off'} style={{ minHeight: 96 + i * 30 }}><b>{String(i + 1).padStart(2, '0')} · {x.h}</b><span>{x.d}</span></div>)}</div>
      {beat >= 3 ? <div style={{ marginTop: 10 }}><IshRasm job={JOB_MENTOR_DARS()} layers={false} solo /></div> : null}
    </>;
  }} />;
}

// ============================================================
//  3 · Amaliyot 1 — sakkizta iqtibosni uch takrorga ajrating (Sort, amaliyot)
// ============================================================
function Screen3(p) {
  const m = MDT[3];
  const cols = [t('Kechqurun vaqt ketadi', 'Вечером уходит время'), t('Umumiy xabar ishlamaydi', 'Общее сообщение не работает'), t("Ma'lumot har joyda sochilgan", 'Данные разбросаны')];
  const key = (s) => (/vaqt/i.test(s) ? 0 : /umumiy/i.test(s) ? 1 : 2);
  const WHY = [t("Bu gap vaqt haqida: kechqurun soatlar ketadi.", 'Это про время: вечером уходят часы.'), t('Bu gap umumiy xabar haqida: u ishlamadi.', 'Это про общее сообщение: оно не сработало.'), t("Bu gap ma'lumot haqida: u bir necha joyda.", 'Это про данные: они в нескольких местах.')];
  const cards = m.cards.map((r) => ({ tx: unq(r[0]), to: cols[key(r[1])], why: WHY[key(r[1])] }));
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  4 · Parma emas, teshik (Theodore Levitt) — ish va yechimlar; 3-segmentda vaqt chizig'i
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const c = beat === 0 ? [] : [{ k: 'drill', st: beat >= 1 ? 'hired' : 'in' }, { k: 'hook', st: beat >= 2 ? 'in' : 'gone', note: t('keyin keldi', 'пришёл позже') }, { k: 'glue', st: beat >= 2 ? 'in' : 'gone' }];
    return <>
      <IshRasm job={beat >= 1 ? JOB_TESHIK() : null} hot={1} cands={c} layers={false} max={beat >= 2 ? 0.8 : 1} />
      {beat >= 2 ? <div className="tline">
        <div className="r"><b style={{ color: T.green }}>{t('Ish', 'Работа')}</b><i style={{ flex: 1, background: '#7CC4A4' }} /><span style={{ color: T.ink3 }}>{t('yillar', 'годы')}</span></div>
        <div className="r"><b>{t('Yechimlar', 'Решения')}</b><span style={{ flex: 1, display: 'flex', gap: 6 }}><i style={{ width: '22%', background: '#F2A900' }} /><i style={{ width: '18%', background: '#B4BAC6' }} /><i style={{ width: '26%', background: T.blue }} /><i style={{ width: '14%', background: '#C9CED8' }} /></span><span style={{ color: T.ink3 }}>{t('keladi-ketadi', 'приходят и уходят')}</span></div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  5 · Ish gapi: qachon, men … xohlayman, toki — uch rangli bo'lak
// ============================================================
const S5 = mkS(5);
function Screen5(p) {
  return <Lesson p={p} S={S5} scene={({ beat }) => {
    const J = JOB_MENTOR_DARS();
    const job = beat === 0 ? [null, null, null] : beat === 1 ? [J[0], null, null] : J;
    return <>
      <IshRasm job={job} hot={beat === 1 ? 0 : beat === 2 ? 1 : null} layers={false} />
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 6, borderColor: T.accent, animation: 'mk-up .45s ease both' }}><b>{t('Qoida:', 'Правило:')}</b> {t("ichida mahsulot nomi yo'q — panel, bot, ilova yo'q", 'внутри нет названия продукта — ни панели, ни бота, ни приложения')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  6 · Tekshiruv 1 — qaysi gap ish, qaysi biri yechim
// ============================================================
function Screen6(p) {
  const m = MDT[6];
  const above = <div style={{ flex: '0 0 auto' }}><IshRasm job={[null, null, null]} layers={false} solo /></div>;
  const after = <div><IshRasm job={JOB_MENTOR_KECH()} layers={false} solo /></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  7 · Sut kokteyli: ertalabki ish (Christensen jamoasi; sonlarsiz)
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => {
    const g = beat >= 3 ? 'in' : 'gone';
    const cands = beat >= 2 ? [{ k: 'banana', st: g }, { k: 'donut', st: g }, { k: 'choc', st: g }, { k: 'shake', st: 'hired' }] : [];
    return <>
      {beat <= 1 ? <div className="svy">
        <div><b>{t("So'rovnoma", 'Опрос')}</b><div className={'qs' + (beat >= 1 ? ' x' : '')}><span>{t('quyuqroqmi?', 'погуще?')}</span><span>{t('shirinroqmi?', 'послаще?')}</span><span>{t('arzonroqmi?', 'подешевле?')}</span></div>
          {beat >= 1 ? <div className="qs" style={{ marginTop: 6 }}><span style={{ background: '#FFF0EB', color: T.accent, fontWeight: 700 }}>{t('qachon va nima uchun olishadi?', 'когда и зачем покупают?')}</span></div> : null}</div>
        <div><b>{t('Sotuv', 'Продажи')}</b><svg viewBox="0 0 200 60" style={{ width: '100%', height: 60 }}><path d="M5 40 L60 39 L110 41 L160 40 L195 40" fill="none" stroke={T.ink3} strokeWidth="3" /><text x="100" y="20" textAnchor="middle" fontSize="12" fill={T.ink3}>{t("o'zgarmadi", 'не изменились')}</text></svg></div>
      </div> : null}
      <IshRasm job={beat >= 2 ? JOB_KOKTEYL() : null} cands={cands} title={t('ISH · ERTALAB', 'РАБОТА · УТРО')} layers={false} max={beat <= 1 ? 0.7 : 1} />
    </>;
  }} />;
}

// ============================================================
//  8 · Bir mahsulot — ikki ish (ertalab haydovchi · kunduzi ota-ona)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={({ beat }) => <div className="two">
    <div className={beat === 0 || beat >= 2 ? '' : 'off'}><h6>{t('ERTALAB · HAYDOVCHI', 'УТРО · ВОДИТЕЛЬ')}</h6><div className="row"><Ico k="shake" s={58} /><span className="tag">{t('katta, quyuq', 'большой, густой')}</span></div><div className="jt">{t("Ish: uzun yo'lni o'tkazish, tushlikkacha to'q turish", 'Работа: скоротать долгую дорогу, быть сытым до обеда')}</div></div>
    <div className={beat >= 1 ? 'on' : 'off'}><h6>{t('KUNDUZI · OTA-ONA', 'ДНЁМ · РОДИТЕЛЬ')}</h6><div className="row"><Ico k="shake" s={40} /><span className="tag">{t('kichik', 'маленький')}</span></div><div className="jt">{beat >= 2 ? t("Ish: farzandiga «ha» deyish, o'zini yaxshi ota-ona his qilish", 'Работа: сказать ребёнку «да», почувствовать себя хорошим родителем') : '…'}</div></div>
    {beat >= 2 ? <div style={{ gridColumn: '1/-1', animation: 'mk-up .45s ease both' }} className="mk-rule"><b>{t('Bitta mahsulotni ikki ish uchun yaxshilab bo\'lmaydi', 'Один продукт нельзя улучшить под две работы')}</b> — {t('avval ishni tanlang', 'сначала выберите работу')}</div> : null}
  </div>} />;
}

// ============================================================
//  9 · Uch qatlam: o'smir nega krossovka so'raydi (logotipsiz)
// ============================================================
const S9 = mkS(9);
const LAY9 = () => [
  { c: T.blue, h: t('Funksional', 'Функциональный'), d: t('jismoniy tarbiyada qulay, oyoq charchamaydi', 'удобно на физкультуре, ноги не устают') },
  { c: T.purple, h: t('Ijtimoiy', 'Социальный'), d: t("o'zinikilar orasida o'ziniki, sinfda «oq qarg'a» emas", 'свой среди своих, не «белая ворона» в классе') },
  { c: T.accent, h: t('Emotsional', 'Эмоциональный'), d: t('ishonch: «men yaxshiman»', 'уверенность: «со мной всё хорошо»') },
];
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const L = LAY9();
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2] : beat >= 3 ? [0, 1, 2] : [];
    return <>
      <div className="rings">
        {[[0, 0, 340, 300, 2], [45, 40, 250, 220, 1], [90, 80, 160, 140, 0]].map(([x, y, w, h, i]) => <div key={i} className={'rg' + (on.includes(i) ? ' on' : '')} style={{ left: x, top: y, width: w, height: h, '--c': L[i].c }}><b>{L[i].h}</b></div>)}
        <span className="sh"><Ico k="shoe" s={80} /></span>
      </div>
      <div className="lay3">{L.map((x, i) => <div key={i} className={on.includes(i) ? 'on' : beat === 0 ? '' : 'off'} style={{ '--c': x.c }}><b>{x.h}</b>{x.d}</div>)}</div>
    </>;
  }} />;
}

// ============================================================
//  10 · Tekshiruv 2 — oltita gapni qatlamlarga ajrating (Sort)
// ============================================================
function Screen10(p) {
  const m = MDT[10];
  const cols = LAY9().map((x) => x.h);
  const UZ = ['Funksional', 'Ijtimoiy', 'Emotsional'];
  const WHY = [t("Gapda faqat bola va ish bor — funksional.", 'В фразе только ребёнок и дело — функциональный.'), t('Gapda boshqa odamlar bor — ijtimoiy.', 'В фразе есть другие люди — социальный.'), t("Gapda ota-onaning o'z hissi — emotsional.", 'В фразе собственное чувство родителя — эмоциональный.')];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: cols[k], why: WHY[k] }; });
  return <Sort {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  11 · Ota-ona markazni qaysi ishga yollaydi — ish gapi + nomzodlar
// ============================================================
const S11 = mkS(11);
const CANDS11 = () => ['cc', 'rep', 'chess', 'ball', 'olimp', 'sofa'].map((k) => ({ k }));
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={({ beat }) => <IshRasm job={beat >= 1 ? JOB_OTA() : [null, null, null]} title={t('ISH · OTA-ONA', 'РАБОТА · РОДИТЕЛЬ')} cands={beat >= 2 ? CANDS11() : []} layer={beat >= 1 ? 'all' : null} />} />;
}

// ============================================================
//  12 · Xato qilib ko'ramiz — ish gapiga mahsulot nomini yozamiz (act; tuzatish 3-segmentda)
// ============================================================
const S12 = mkS(12);
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    if (!hit) return <IshRasm job={JOB_OTA()} title={t('ISH · OTA-ONA', 'РАБОТА · РОДИТЕЛЬ')} cands={CANDS11()} act={<button className="jb-x" onClick={() => b.answerAsk('x', 0)}>✎ {t('Mahsulot nomini yozish', 'Вписать название продукта')}</button>} layers={false} />;
    if (b.beat >= 3) return <>
      <IshRasm job={JOB_OTA()} title={t('ISH · OTA-ONA', 'РАБОТА · РОДИТЕЛЬ')} cands={CANDS11()} layers={false} />
      <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 6 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t("Yechim gapdan olindi — raqobatchilar yana ko'rindi: repetitor, shaxmat, futbol va «o'zi o'tib ketar».", 'Решение убрали из фразы — конкуренты снова видны: репетитор, шахматы, футбол и «само пройдёт».')}</span></div>
    </>;
    const nar = [{ k: 'it' }, { k: 'yt' }, { k: 'rep', st: 'gone' }, { k: 'chess', st: 'gone' }, { k: 'ball', st: 'gone' }, { k: 'sofa', st: 'gone' }];
    return <>
      <IshRasm job={JOB_OTA_BAD()} bad={1} title={t('ISH · OTA-ONA', 'РАБОТА · РОДИТЕЛЬ')} cands={nar} layers={false} />
      {b.beat >= 2 ? <div className="mk-rule" style={{ marginTop: 6 }}><b>{t('Xavf:', 'Риск:')}</b> {t("ota-ona futbol yoki repetitorni tanlaydi — siz esa ularni ro'yxatda ko'rmaysiz", 'родитель выберет футбол или репетитора — а вы их в списке не видите')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  13 · Tekshiruv 3 — beshta ish gapidan yashirin yechimlarni toping (FindAll; topilgani tuzatilgan gapga almashadi)
// ============================================================
function Screen13(p) {
  const m = MDT[13];
  const items = m.items.map((r, i) => { const bad = /^ha/.test(r[2]); return { who: '', tx: unq(r[1]), bad, fix: bad ? '✓ ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || null }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('Ish gaplari', 'Фразы работы')} headTag={t('beshta', 'пять')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  14 · Mentorning ish gapini yig'ing (ChainBuild, amaliyot hisobiga kiradi)
// ============================================================
const S14 = mkS(14);
function Screen14(p) {
  const m = MDT[14];
  const P = PARTS(), slots = P.map((x) => x.n);
  const UZ = ['Qachon', 'men … xohlayman', 'toki'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S14} slots={slots} cards={cards} picture={() => <div className="mk-tag" style={{ margin: 0 }}>{t('Mentor · CustDev intervyusi · ish gapi', 'Ментор · интервью CustDev · фраза работы')}</div>} />;
}
