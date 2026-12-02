
// ============================================================
//  1 · Kirish — uch kunda farq ko'rindi: g'olib aniqmi? (act, to'g'ri javobsiz)
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Pul', 'Деньги'), t('Bir foydalanuvchi', 'Один пользователь'), t('Gipoteza', 'Гипотеза'), t('Tajriba', 'Эксперимент'), t('OKR', 'OKR'), t('AI', 'AI'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    return <>
      <div className="two3" style={{ gridTemplateColumns: '1fr' }}><div className="on" style={{ '--c': T.ink2 }}>
        <h6>{t('HISOBOT SARLAVHASI · SHARTLI', 'ЗАГОЛОВОК ОТЧЁТА · УСЛОВНО')}</h6>
        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', height: 110, marginTop: 6 }}>
          {[[t('eski', 'старый'), 50, '#E3E6EC'], [t('yangi', 'новый'), 70, '#B8E3CC']].map(([n, h, c]) => <div key={n} style={{ textAlign: 'center' }}><div style={{ width: 70, height: h * 1.3, background: c, borderRadius: '8px 8px 0 0' }} /><small style={{ font: `700 11px/1 ${MONO}`, color: T.ink3 }}>{n}</small></div>)}
          <div style={{ marginLeft: 12, fontSize: 13.5, color: T.ink2, lineHeight: 1.5 }}>{t('3 kun · 5 ota-ona', '3 дня · 5 родителей')}<br /><b style={{ color: T.green }}>{t('ochish +20 %', 'открытия +20 %')}</b></div>
        </div>
      </div></div>
      {b.beat >= 1 && b.beat < 3 ? <div className="ideas">{FIRST().map((x, i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
      {b.beat === 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Uch kun va besh kishi', 'Три дня и пять человек')}</b> — {t("g'olibni aytish uchun juda kam", 'слишком мало, чтобы назвать победителя')}</div> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Besh pul modeli (chizilgan belgilar)
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3, 4] : [];
    return <>
      <div className="mods">{MODELS().map((m, i) => <div key={m.k} className={on.length ? (on.includes(i) ? 'on' : 'off') : ''}><MIco k={m.k} /><b>{m.h}</b><span>{m.d}</span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Model', 'Модель')}</b> — {t("«kim to'laydi?» degan savolga javob", 'ответ на вопрос «кто платит?»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  3 · Foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish; Haftalik hisobotda uch rol
// ============================================================
const S3 = mkS(3);
function Who({ c }) { return <svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5" fill={c} /><path d="M3 22c1-6 5-8 9-8s8 2 9 8z" fill={c} /></svg>; }
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    if (beat <= 1) return <div className="roles" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className="on" style={{ '--c': T.blue }}><Who c={T.blue} /><b>{t('Bola', 'Ребёнок')}</b><small>{t('ishlatadi', 'пользуется')}</small>{beat >= 1 ? <p style={{ fontSize: 13, margin: '6px 0 0' }}>{t('ishi: qiziq va tushunarli · son: davomat', 'работа: интересно и понятно · число: посещаемость')}</p> : null}</div>
      <div className="on" style={{ '--c': T.green }}><Who c={T.green} /><b>{t('Ota-ona', 'Родитель')}</b><small>{t("to'laydi", 'платит')}</small>{beat >= 1 ? <p style={{ fontSize: 13, margin: '6px 0 0' }}>{t("ishi: o'sishni ko'rish · son: hisobotni ochish", 'работа: видеть рост · число: открытие отчёта')}</p> : null}</div>
    </div>;
    return <>
      <div className="roles">{[[T.blue, t('Mentor', 'Ментор'), t('ishlatadi', 'пользуется')], [T.purple, t('Ota-ona', 'Родитель'), t('hisobotni oladi', 'получает отчёт')], [T.green, t('Markaz', 'Центр'), t("to'laydi", 'платит')]].map(([c, h, s], i) => <div key={i} className="on" style={{ '--c': c }}><Who c={c} /><b>{h}</b><small>{s}</small></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t("Kim ishlatadi, kim to'laydi", 'Кто пользуется, кто платит')}</b> — {t("alohida yozing, har biriga o'z soni", 'пишите отдельно, у каждого своё число')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Tekshiruv 1 — Haftalik hisobotda kim to'laydi
// ============================================================
function Screen4(p) {
  const m = MDT[4];
  const above = <div style={{ flex: '0 0 auto' }} className="roles">{[[T.blue, t('Mentor', 'Ментор')], [T.purple, t('Ota-ona', 'Родитель')], [T.green, t('Markaz', 'Центр')]].map(([c, h]) => <div key={h} className="on" style={{ '--c': c, padding: 6 }}><b style={{ margin: 0 }}>{h}</b></div>)}</div>;
  const after = <div className="chain4" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>{[t('hisobot ochildi', 'отчёт открыт'), t('ota-ona ishondi', 'родитель поверил'), t("keyingi oy to'landi", 'оплачен следующий месяц')].map((x, i) => <React.Fragment key={i}>{i ? <b style={{ color: T.ink3 }}>→</b> : null}<span style={{ border: `1.5px solid ${i === 2 ? T.green : T.line}`, background: i === 2 ? '#E3F5EC' : T.paper, borderRadius: 10, padding: '6px 10px', fontSize: 13.5 }}>{x}</span></React.Fragment>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  5 · Bitta foydalanuvchi: CAC va LTV (tarozi, shartli birlik)
// ============================================================
const S5 = mkS(5);
function Screen5(p) {
  return <Lesson p={p} S={S5} scene={({ beat }) => <>
    <Scale cac={beat >= 1 ? ['100', '1 000 ÷ 10'] : ['?', '']} ltv={beat >= 2 ? ['400', '50 × 8 ' + t('oy', 'мес.')] : ['?', '']} tilt={beat >= 2 ? 1 : 0} note={beat >= 2 ? 'LTV ÷ CAC = 4' : null} />
    <div style={{ textAlign: 'center', font: `700 11px/1 ${MONO}`, color: T.ink3 }}>{t('shartli birlik', 'условные единицы')}</div>
    {beat >= 3 ? <div className="two3" style={{ marginTop: 10 }}>
      <div className="on" style={{ '--c': T.accent }}><h6>{t('JALB QILISH', 'ПРИВЛЕЧЕНИЕ')}</h6><p>{t('voronka · tashqi · qimmat', 'воронка · внешнее · дорогое')}</p></div>
      <div className="on" style={{ '--c': T.green }}><h6>{t('USHLAB QOLISH', 'УДЕРЖАНИЕ')}</h6><p>{t('qaytish · sizniki · arzon', 'возврат · ваше · дешёвое')}</p></div>
    </div> : null}
  </>} />;
}

// ============================================================
//  6 · Tekshiruv 2 — mahsulot yuradimi (600 ÷ 4 = 150; 30 × 5 = 150)
// ============================================================
function Screen6(p) {
  const m = MDT[6];
  const above = <div style={{ flex: '0 0 auto' }}><Scale cac={['?', '600 ÷ 4']} ltv={['?', '30 × 5']} tilt={0} /></div>;
  const after = <div><Scale cac={['150', '600 ÷ 4']} ltv={['150', '30 × 5']} tilt={0} note={t('teng — foyda yo\'q', 'равны — прибыли нет')} />
    <div className="two3"><div className="on" style={{ '--c': T.green }}><h6>{t('1-YO\'L', 'ПУТЬ 1')}</h6><p>{t('muddat 5 → 10 oy: LTV 300', 'срок 5 → 10 мес.: LTV 300')}</p></div><div className="on" style={{ '--c': T.green }}><h6>{t('2-YO\'L', 'ПУТЬ 2')}</h6><p>CAC 150 → 75</p></div></div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  7 · Gipoteza — son bilan gap (manba misoli: 55 → 70 %)
// ============================================================
const S7 = mkS(7);
const HYP = () => [[T.blue, t('Agar … qilsak', 'Если сделаем …'), t("uy vazifasini darsning birinchi 10 daqiqasida ko'rib chiqsak", 'разберём ДЗ в первые 10 минут урока')], [T.purple, t('Metrika', 'Метрика'), t("o'z vaqtida topshirish", 'сдача вовремя')], [T.green, t('A dan B ga', 'с A до B'), '55 % → 70 %'], [T.yellow, t('chunki', 'потому что'), t("10 tadan 6 tasi: «nima berilganini unutaman»", '6 из 10: «забываю, что задали»')]];
function Hyp({ n = 4 }) {
  return <div className="okr" style={{ borderColor: T.ink }}>{HYP().map(([c, h, x], i) => <div key={i} className={'kr' + (i < n ? '' : ' off')} style={{ background: '#FAFBFC', borderLeft: `4px solid ${c}` }}><i style={{ color: c, minWidth: 96 }}>{h}</i>{i < n ? x : '…'}</div>)}</div>;
}
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'center' }}>
    <Ring on={beat === 0 ? [0, 1] : [0]} ab={beat >= 2 ? [55, 70] : null} max={0.95} />
    <Hyp n={beat <= 1 ? 0 : 4} />
  </div>} />;
}

// ============================================================
//  8 · Amaliyot 1 — gipotezani bo'laklardan yig'ing (ChainBuild, 4 bo'g'in)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  const m = MDT[8];
  const slots = [t('Agar … qilsak', 'Если сделаем …'), t('Metrika', 'Метрика'), t('A dan B ga', 'с A до B'), t('chunki', 'потому что')];
  const UZ = ['Agar … qilsak', 'Metrika', 'A dan B ga', 'chunki'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S8} slots={slots} cards={cards} picture={() => <div className="mk-tag" style={{ margin: 0 }}>{t("Haftalik hisobot · eng teshik qadam: ko'rildi → ish linki (25 %)", 'Еженедельный отчёт · самая большая дыра: досмотрено → ссылка (25 %)')}</div>} />;
}

// ============================================================
//  9 · A/B test va «oldin / keyin»
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => <>
    <div className="two3">
      <div className={beat === 1 ? 'on' : beat >= 2 ? 'off' : ''} style={{ '--c': T.blue }}><h6>A/B TEST</h6><div className="ppl" style={{ '--c': '#9AA3B2' }}>{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div><div className="ppl" style={{ '--c': T.blue }}>{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div><p>{t("yarmiga eski, yarmiga yangi · bitta farq · har shoxda yuzlab odam · ≥ 2 hafta", 'половине старое, половине новое · одно отличие · сотни на ветку · ≥ 2 недель')}</p></div>
      <div className={beat >= 2 ? 'on' : beat === 1 ? 'off' : ''} style={{ '--c': T.green }}><h6>{t('OLDIN / KEYIN', 'ДО / ПОСЛЕ')}</h6><div className="ppl" style={{ '--c': T.green }}>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div><div style={{ display: 'flex', gap: 4, margin: '6px 0' }}>{[0, 1, 2, 3].map((w) => <span key={w} style={{ flex: 1, height: 18, borderRadius: 5, background: w < 2 ? '#E3E6EC' : '#B8E3CC', font: `700 10px/18px ${MONO}`, textAlign: 'center' }}>{w + 1}-{t('hf', 'нед')}</span>)}</div><p>{t("2 hafta eski, 2 hafta yangi · zaifroq, lekin «yordam berdi shekilli»dan yaxshi", '2 недели старое, 2 новое · слабее, но лучше, чем «вроде помогло»')}</p></div>
    </div>
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t("12 o'quvchili guruh", 'Группа из 12 учеников')}</b> — {t('yagona yo\'l: oldin / keyin', 'единственный путь: до / после')}</div> : null}
  </>} />;
}

// ============================================================
//  10 · Uch tuzoq
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1, 2] : beat >= 3 ? [0, 1, 2] : [0, 1, 2];
    const TR = [[<svg key="a" width="48" height="34" viewBox="0 0 48 34"><rect x="6" y="6" width="6" height="22" rx="3" fill="#C9CED8" /><circle cx="9" cy="12" r="5" fill={T.accent} /><rect x="30" y="6" width="6" height="22" rx="3" fill="#C9CED8" /><circle cx="33" cy="20" r="5" fill={T.accent} /></svg>, t('Ikki narsa birdan', 'Две вещи сразу'), t('qaysi biri ishladi — bilinmaydi', 'не понять, что сработало')],
      [<svg key="b" width="48" height="34" viewBox="0 0 48 34"><rect x="6" y="4" width="36" height="28" rx="4" fill="#fff" stroke={T.accent} strokeWidth="2" /><rect x="6" y="4" width="36" height="8" fill={T.accent} />{[0, 1, 2].map((i) => <rect key={i} x={10 + i * 10} y="16" width="7" height="5" fill={T.accent} />)}</svg>, t('Uch kunda to\'xtatish', 'Остановить через 3 дня'), t('birinchi kunlar boshqacha — yangilik qiziq', 'первые дни особые — новизна')],
      [<svg key="c" width="48" height="34" viewBox="0 0 48 34">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={6 + i * 9} cy="17" r="4" fill={T.accent} />)}</svg>, t('Besh kishidan xulosa', 'Выводы по пяти'), t("20 % farq — bitta odamning tasodifi", '20 % разницы — случайность одного человека')]];
    return <>
      <div className="traps">{TR.map((x, i) => <div key={i} className={beat === 0 || beat >= 3 ? '' : on.includes(i) ? 'on' : 'off'}>{x[0]}<b>{x[1]}</b><span>{x[2]}</span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Bitta farq, yetarli vaqt, yetarli odam', 'Одно отличие, достаточно времени и людей')}</b> — {t("yetmasa: «belgi», «isbot» emas", 'не хватает — «сигнал», а не «доказательство»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  11 · Xato qilib ko'ramiz — ikki narsani birdan o'zgartiramiz (act; 55 → 72 % shartli)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'center' }}>
      <Ring on={hit ? [1, 2] : [0]} ab={hit && !fixed ? [55, 72] : fixed ? [55, 70] : null} txt={{ 1: hit && !fixed ? t("ko'rib chiqish + eslatma", 'разбор + напоминание') : t("darsda ko'rib chiqish", 'разбор на уроке') }} max={0.95} />
      <div>
        <div className="okr" style={{ borderColor: T.ink }}><div className="kr" style={{ background: '#E8F4FB' }}><i style={{ color: T.blue }}>1</i>{t("Darsning boshida vazifani ko'rib chiqish", 'Разбор ДЗ в начале урока')}</div>
          {hit && !fixed ? <div className="kr" style={{ background: '#FFF0EB' }}><i style={{ color: T.accent }}>2</i>{t('Chorshanba kuni eslatma', 'Напоминание в среду')}</div> : null}
          {!hit ? <div style={{ marginTop: 8 }}><button className="os-x" onClick={() => b.answerAsk('x', 0)}>+ {t("Chorshanba kuni eslatma ham qo'shish", 'Добавить ещё и напоминание в среду')}</button></div> : null}</div>
        {hit && b.beat >= 2 && !fixed ? <div className="mk-fb" style={{ '--c': T.accent, '--bg': '#FFF0EB', marginTop: 10 }}><b>{t("Darsdagi ko'rib chiqishmi? Eslatmami?", 'Разбор на уроке? Напоминание?')}</b><span>{t("Aytib bo'lmaydi — keyingi guruhda nimani qoldirishni bilmaysiz", 'Не сказать — в следующей группе не знаете, что оставить')}</span></div> : null}
        {fixed ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 10 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t("Ikki tajriba ketma-ket: avval 2 hafta ko'rib chiqish, keyin 2 hafta eslatma", 'Два эксперимента подряд: сначала 2 недели разбор, потом 2 недели напоминание')}</span></div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  12 · Tekshiruv 3 — 12 o'quvchili guruh uchun qaysi usul
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const above = <div style={{ flex: '0 0 auto', display: 'flex', gap: 12, alignItems: 'center' }}><div className="ppl" style={{ '--c': T.green, width: 110 }}>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div><span style={{ fontSize: 13.5 }}>{t("12 o'quvchi · gipoteza: darsning boshida vazifani ko'rib chiqish", '12 учеников · гипотеза: разбор ДЗ в начале урока')}</span></div>;
  const after = <div style={{ display: 'flex', gap: 4 }}>{[0, 1, 2, 3].map((w) => <span key={w} style={{ flex: 1, height: 30, borderRadius: 6, background: w < 2 ? '#E3E6EC' : '#B8E3CC', font: `700 11px/30px ${MONO}`, textAlign: 'center' }}>{w < 2 ? t('eski', 'старое') : t('yangi', 'новое')} · {w + 1}-{t('hf', 'нед')}</span>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  13 · OKR: maqsad so'z bilan, natijalar son bilan (manbadagi mentor misoli)
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => <>
    <OkrCard kr={beat <= 1 ? 0 : 3} ins={beat >= 2} />
    {beat >= 3 ? <div className="mods" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginTop: 10 }}>{[t('1 maqsad, 2–4 natija', '1 цель, 2–4 результата'), t("hammasi oldindan ko'rsatuvchi", 'все опережающие'), t("tashabbus o'zgaradi, natija — yo'q", 'инициативы меняются, результаты — нет'), t('chorak · har hafta 5 daqiqa', 'квартал · 5 минут в неделю')].map((x) => <div key={x} className="on"><span style={{ fontWeight: 700, color: T.ink }}>{x}</span></div>)}</div> : null}
  </>} />;
}

// ============================================================
//  14 · Tekshiruv 4 — natija va tashabbusni ajrating (Sort, 2 ustun)
// ============================================================
function Screen14(p) {
  const m = MDT[14];
  const cols = [t('Natija (KR)', 'Результат (KR)'), t('Tashabbus', 'Инициатива')];
  const WHY = [t("Bu son va o'q: hozir → maqsad — natija.", 'Здесь число и стрелка: сейчас → цель — результат.'), t('Bu qilinadigan ish — tashabbus.', 'Это действие — инициатива.')];
  const cards = m.cards.map((r) => { const k = r[1] === 'Natija' ? 0 : 1; return { tx: unq(r[0]), to: cols[k], why: WHY[k] }; });
  return <Sort {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}
