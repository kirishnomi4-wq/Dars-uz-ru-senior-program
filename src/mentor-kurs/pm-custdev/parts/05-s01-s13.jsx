
// ============================================================
//  1 · Kirish — qaysi savoldan boshlaysiz (act: uchta savoldan biri bosiladi, to'g'ri javobsiz tanlov)
// ============================================================
const PLAN1 = () => [t('Nega intervyu', 'Зачем интервью'), t("Bo'sh savol va voqea savoli", 'Пустой вопрос и вопрос о событии'), t("Chuqurroq so'rash", 'Спрашивать глубже'), t("Xato qilib ko'ramiz", 'Ошибаемся нарочно'), t('AI yozgan savollar', 'Вопросы от AI'), t('O\'z intervyu rejangiz', 'Ваш план интервью'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const FIRST3 = () => { const b = BQ(); return [{ ...b.maqtov, kind: 'maqtov' }, { ...b.vada, kind: 'vada' }, { q: t('Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi?', 'Когда родитель в последний раз писал вам в личку?'), a: VQ()[0].a, kind: 'fakt' }]; };
const S1 = mkS(1);
function Screen1(p) {
  return <Lesson p={p} S={S1} below={(b) => {
    const F = FIRST3(), pick = b.guess && b.guess.b;
    if (b.beat < 1) return null;
    const res = b.beat >= 2 || p.review;
    return <div className="pm-qs">
      {F.map((x, i) => {
        const cls = 'pm-qbtn' + (res ? (x.kind === 'fakt' ? ' pm-ok' : ' pm-bad') : '') + (!res && pick != null && pick !== i ? ' pm-off' : '');
        return <button key={i} className={cls} disabled={res || pick != null} onClick={() => b.answerAsk('b', i)}><span className="l">{'ABC'[i]}</span><span>{x.q}{res ? <small>{x.kind === 'fakt' ? t('→ fakt, yozuvga tushdi', '→ факт, попал в запись') : '→ ' + trayName(x.kind)}{pick === i ? t(' · sizning tanlovingiz', ' · ваш выбор') : ''}</small> : null}</span></button>;
      })}
    </div>;
  }} scene={(b) => {
    const F = FIRST3(), pick = b.guess && b.guess.b;
    const res = b.beat >= 2 || p.review;
    const cur = res ? F[2] : pick != null ? F[pick] : null;
    return <>
      <IntervyuMashina q={cur ? cur.q : null} a={res ? cur.a : null} kind={res ? 'fakt' : null} gates={res ? gatesFor('fakt') : []}
        trays={res ? { maqtov: F[0].a, vada: F[1].a } : {}} rows={res ? [F[2].a] : []} hot={res ? 'row:0' : null} />
      {res && b.beat < 3 ? <PmStrip q={F[2].q} a={F[2].a} to={t('yozuv · 1-qator', 'запись · строка 1')} ok /> : null}
      {b.beat >= 3 ? <div className="pm-plan">{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Bitta odam, ikki suhbat (M39): A — g'oya bilan (yozuv bo'sh), B — voqea savollari (3 fakt)
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const B = BQ(), V = VQ();
    const A = beat === 1;
    const st = beat === 0 ? {} : A
      ? { q: B.ha.q, a: B.ha.a, kind: 'ha', gates: gatesFor('ha'), trays: { maqtov: B.maqtov.a, vada: B.vada.a, ha: B.ha.a }, rows: [], idea: true, hot: 'tray:ha' }
      : { q: V[2].q, a: V[2].a, kind: 'fakt', gates: gatesFor('fakt'), trays: {}, rows: [V[0].a, V[1].a, V[2].a], hot: 'row:2' };
    return <>
      <div className="mk-tag" style={{ margin: '0 0 8px' }}>{beat === 0 ? t("Bir mentor · o'n daqiqa · uchta savol", 'Один ментор · десять минут · три вопроса') : A ? t("A suhbat — g'oya boshida aytildi", 'Разговор A — идея сказана в начале') : t("B suhbat — g'oya aytilmadi", 'Разговор B — идея не прозвучала')}</div>
      <IntervyuMashina {...st} max={0.95} />
      {beat >= 3 ? <div className="pm-sum">
        <div className="a"><b>{t('A suhbat: yozuvda 0 fakt', 'Разговор A: в записи 0 фактов')}</b><span>{t("maqtov, va'da va «ha» — iliq, lekin bo'sh", 'похвала, обещание и «да» — тепло, но пусто')}</span></div>
        <div className="b"><b>{t('B suhbat: yozuvda 3 fakt', 'Разговор B: в записи 3 факта')}</b><span>{t("5–6 ta xabar · yarim soat qidiruv · tayyorlanmagan dars", '5–6 сообщений · полчаса поиска · неподготовленный урок')}</span></div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Uch qoida — uch darvoza: har segmentda bitta misol savol darvozalardan o'tadi
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const B = BQ(), V = VQ();
    const steps = [null, ['maqtov', B.maqtov], ['vada', B.vada], ['ha', B.ha], ['fakt', V[0]]];
    const cur = steps[Math.min(beat, 4)];
    const trays = {}; if (beat >= 1) trays.maqtov = B.maqtov.a; if (beat >= 2) trays.vada = B.vada.a; if (beat >= 3) trays.ha = B.ha.a;
    return <>
      <IntervyuMashina q={cur ? cur[1].q : null} a={cur ? cur[1].a : null} kind={cur ? cur[0] : null} gates={cur ? gatesFor(cur[0]) : []}
        trays={trays} rows={beat >= 4 ? [V[0].a] : []} hot={cur ? (cur[0] === 'fakt' ? 'row:0' : 'tray:' + cur[0]) : null} />
      {cur ? <PmStrip q={cur[1].q} a={cur[1].a} to={cur[0] === 'fakt' ? t('yozuv · fakt', 'запись · факт') : trayName(cur[0]) + t(' — yozuvga tushmaydi', ' — в запись не попадает')} ok={cur[0] === 'fakt'} /> : null}
    </>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — «…noqulay-a, to'g'rimi?» (M42: material savoldan oldin, isbot javobdan keyin)
// ============================================================
function Screen5(p) {
  const m = MDT[5], B = BQ();
  const FIX = t('Kecha kechqurun ota-onalardan kelgan xabarlarga qanday javob berdingiz?', 'Как вы вчера вечером отвечали на сообщения от родителей?');
  const above = <div className="pmx-doc" style={{ padding: '14px 18px', flex: '0 0 auto' }}><div className="pm-lbl"><span>{t('Savol · siz', 'Вопрос · вы')}</span></div><div className="pm-q" style={{ fontSize: 17 }}>{B.ha.q}</div><div className="pm-bub" style={{ marginTop: 10, color: T.ink3 }}>{t('Suhbatdosh: … ?', 'Собеседник: … ?')}</div></div>;
  const after = <div>
    <div className="mk-tag" style={{ color: T.green, margin: 0 }}>{t("Tuzatildi: voqea savoli — yozuvga fakt tushdi", 'Исправлено: вопрос о событии — в запись попал факт')}</div>
    {/* 02.12 05:35: mashina 0,78 da 7,8 px edi (MAYDA) — yuqoridagi savol kartasi uslubida: tuzatilgan savol va yozuvga tushgan fakt */}
    <div className="pmx-doc" style={{ padding: '14px 18px', marginTop: 8, borderColor: T.green }}><div className="pm-lbl"><span>{t('Savol · siz', 'Вопрос · вы')}</span></div><div className="pm-q" style={{ fontSize: 17 }}>{FIX}</div>
      <div className="pm-bub" style={{ marginTop: 10 }}>{t('Suhbatdosh', 'Собеседник')}: «{VQ()[0].a}»</div>
      <div style={{ marginTop: 10, fontSize: 14, color: T.green, fontWeight: 700 }}>{t('Yozuvga tushdi: 1 fakt — kun, soat va qilingan ish', 'В запись попал 1 факт — день, время и сделанное дело')}</div></div>
  </div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  8 · Tekshiruv 2 — rejadagi bo'sh savol (DocCheck: oq varaq, satr bosiladi, tuzatish M2/M36)
// ============================================================
const PLAN8 = () => [
  t("Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi?", 'Когда родитель в последний раз писал вам в личку? Что было в тот день?'),
  t("O'shanda eng qiyini nima bo'ldi?", 'Что тогда было самым трудным?'),
  t('Hisobot har juma o\'zi borsa, bu sizga yordam berarmidi?', 'Если бы отчёт сам уходил каждую пятницу, это бы вам помогло?'),
  t('Hozir bunday xabarlarga qanday javob beryapsiz?', 'Как вы сейчас отвечаете на такие сообщения?'),
  t("O'tgan hafta bunga qancha vaqtingiz ketdi?", 'Сколько времени у вас на это ушло на прошлой неделе?'),
];
function Screen8(p) {
  const m = MDT[8];
  return <DocCheck {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} head={t('Intervyu rejasi', 'План интервью')} headTag={t('mavzu: ota-onalarning shaxsiy xabarlari', 'тема: личные сообщения родителей')}
    lines={PLAN8().map((tx) => ({ tx }))} target={2} fixed={t("Buni yengillashtirish uchun nima qilib ko'rgansiz?", 'Что вы пробовали, чтобы стало легче?')} wrong={m.wrong || {}} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  11 · Amaliyot 1 — intervyu trenajyori: 5 qadam × 3 savol; bo'sh savol → tokcha, voqea savoli → yozuv
// ============================================================
const TRAIN = () => { const V = VQ(); return [
  [{ k: 'maqtov', q: t("Ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi?", 'Хочу сделать бота с отчётами родителям. Вам нравится идея?'), a: t("Zo'r g'oya! Albatta kerak.", 'Отличная идея! Точно нужна.') }, { k: 'fakt', ...V[0] }, { k: 'umumiy', q: t('Odatda ota-onalar sizga ko\'p yozishadimi?', 'Обычно родители вам много пишут?'), a: t('Ha, odatda ko\'p yozishadi.', 'Да, обычно пишут много.') }],
  [{ k: 'vada', q: t("Shunday bot bo'lsa, ishlatarmidingiz?", 'Если будет такой бот, пользовались бы?'), a: t('Ha, ishlatardim.', 'Да, пользовался бы.') }, { k: 'ha', q: t("Bunday xabarlar charchatadi, to'g'rimi?", 'Такие сообщения утомляют, правда?'), a: t('Ha, charchatadi.', 'Да, утомляют.') }, { k: 'fakt', ...V[1] }],
  [{ k: 'fakt', ...V[2] }, { k: 'taxmin', q: t("Bunga oyiga qancha to'lagan bo'lardingiz?", 'Сколько бы вы платили за это в месяц?'), a: t("Bilmadim… yigirma ming bo'lsa ham mayli.", 'Не знаю… пусть даже двадцать тысяч.') }, { k: 'ha', q: t('Ota-onalar juda talabchan-a?', 'Родители очень требовательные, да?'), a: t("Ha, ba'zilari.", 'Да, некоторые.') }],
  [{ k: 'vada', q: t("Hisobot o'zi borsa, vaqtingiz tejalarmidi?", 'Если отчёт будет уходить сам, вы бы сэкономили время?'), a: t('Ha, albatta tejalardi.', 'Да, конечно сэкономил бы.') }, { k: 'fakt', ...V[3] }, { k: 'ha', q: t("Guruh chatiga yozish yaxshi yo'l-a, to'g'rimi?", 'Писать в чат группы — хороший способ, правда?'), a: t('Ha, yaxshi.', 'Да, хороший.') }],
  [{ k: 'vada', q: t("Kelajakda boshqa usul sinab ko'rarmidingiz?", 'В будущем попробовали бы другой способ?'), a: t("Ha, sinab ko'rardim.", 'Да, попробовал бы.') }, { k: 'maqtov', q: t('Botni qanday rangda qilsam yoqadi?', 'В каком цвете сделать бота, чтобы вам понравилось?'), a: t("Ko'k rang chiroyli bo'ladi.", 'Синий будет красиво.') }, { k: 'fakt', ...V[4] }],
]; };
const WHY11 = () => ({ maqtov: t("G'oya aytildi — javob maqtov. Boshqa savolni tanlang.", 'Названа идея — ответ похвала. Выберите другой вопрос.'), vada: t("Kelajak haqida — javob va'da. Boshqa savolni tanlang.", 'О будущем — ответ обещание. Выберите другой вопрос.'), taxmin: t('Narx haqida — javob taxmin. Boshqa savolni tanlang.', 'О цене — ответ догадка. Выберите другой вопрос.'), ha: t("Javob savolda — u shunchaki «ha» dedi. Boshqa savolni tanlang.", 'Ответ в вопросе — он просто сказал «да». Выберите другой вопрос.'), umumiy: t("«Odatda» — umumiy gap, aniq kun yo'q. Boshqa savolni tanlang.", '«Обычно» — общая фраза, нет конкретного дня. Выберите другой вопрос.') });
const NEGA11 = () => ({ q: t('Nega bu muhim?', 'Почему это важно?'), a: t('Kechim kuyadi — ertangi darsga shoshib tayyorlanaman.', 'Вечер сгорает — к завтрашнему уроку готовлюсь впопыхах.') });
const S11 = mkS(11);
function Screen11(p) {
  const done0 = !!(p.stored && p.stored.done) || p.review;
  const [st, setSt] = useState(() => done0 ? { step: 5, rows: VQ().map((x) => x.a), trays: {}, last: null, empties: p.stored ? p.stored.empties || 0 : 0, nega: false, tried: [] } : { step: 0, rows: [], trays: {}, last: null, empties: 0, nega: false, tried: [] });
  const sfx = useSfx();
  const steps = TRAIN();
  const choose = (o) => {
    if (st.step >= 5) return;
    if (o.k === 'fakt') {
      const rows = [...st.rows]; rows[st.step] = o.a; sfx.playCorrect();
      const n = { ...st, step: st.step + 1, rows, last: { ...o, row: st.step }, tried: [] };
      setSt(n);
      if (n.step === 5) p.onAnswer({ type: 'practice', done: true, empties: n.empties });
    } else {
      sfx.playWrong();
      setSt({ ...st, trays: o.k === 'umumiy' ? st.trays : { ...st.trays, [o.k]: o.a }, last: { ...o }, empties: st.empties + 1, tried: [...st.tried, o.q] });
    }
  };
  const nega = () => { const rows = [...st.rows]; rows[2] = rows[2] + ' ' + NEGA11().a; setSt({ ...st, rows, nega: true, last: { k: 'fakt', q: NEGA11().q, a: NEGA11().a, row: 2 } }); };
  const L = st.last;
  return <Lesson p={p} S={S11} ready={() => st.step >= 5} below={() => (
    <div style={{ marginTop: 6 }}>
      {st.step < 5 ? <>
        <div className="mk-tag" style={{ margin: '10px 0 0' }}>{t('Qadam ', 'Шаг ') + (st.step + 1) + ' / 5 · ' + t('savolni tanlang', 'выберите вопрос')}</div>
        <div className="pm-qs">{steps[st.step].map((o, i) => {
          const tr = st.tried.includes(o.q);
          return <button key={st.step + ':' + i} className={'pm-qbtn' + (tr ? ' pm-bad' : '')} disabled={tr} onClick={() => choose(o)}><span className="l">{'ABC'[i]}</span><span>{o.q}{tr ? <small>{WHY11()[o.k]}</small> : null}</span></button>;
        })}</div>
        {st.step === 3 && !st.nega ? <button className="mk-btn soft sm" style={{ marginTop: 10 }} onClick={nega}>{t('«Nega?» — chuqurroq so\'rash', '«Почему?» — спросить глубже')}</button> : null}
      </> : <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 12 }}><b>{t('Intervyu tugadi', 'Интервью закончено')}</b><span>{t("Yozuvda 5 fakt. Bo'sh savollar: ", 'В записи 5 фактов. Пустых вопросов: ') + st.empties}</span></div>}
    </div>
  )} scene={() => <>
    <IntervyuMashina q={L ? L.q : null} a={L ? L.a : null} kind={L ? L.k : null} gates={L ? gatesFor(L.k) : []} trays={st.trays} rows={st.rows}
      hot={L ? (L.k === 'fakt' ? 'row:' + L.row : L.k !== 'umumiy' ? 'tray:' + L.k : null) : null} max={1.05} />
    {L ? <PmStrip q={L.q} a={L.a} to={L.k === 'fakt' ? t('yozuv · ', 'запись · ') + (L.row + 1) + t('-qator', '-я строка') : L.k === 'umumiy' ? t("umumiy gap — yozuvga tushmaydi", 'общая фраза — в запись не попадает') : trayName(L.k) + t(' — yozuvga tushmaydi', ' — в запись не попадает')} ok={L.k === 'fakt'} /> : null}
  </>} />;
}

// ============================================================
//  12 · Xato qilib ko'ramiz — g'oyani boshida aytamiz (M52: mentor o'zi bosadi; M3: tuzatish 13-ekranda)
// ============================================================
const S12 = mkS(12);
const IDEA12 = () => t("Men ota-onalarga har juma hisobot yuboradigan bot qilmoqchiman.", 'Я хочу сделать бота, который каждую пятницу отправляет родителям отчёт.');
const BROKE12 = () => ({ maqtov: t('Ha, bunday bot juda kerak, menga ham yoqardi.', 'Да, такой бот очень нужен, мне бы понравился.'), vada: t("Bot bo'lsa, hammasi oson bo'lardi.", 'С ботом всё было бы легко.'), taxmin: t("Yigirma ming bo'lsa ham mayli.", 'Пусть даже двадцать тысяч.'), ha: t('Ha, noqulay.', 'Да, неудобно.') });
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const K = BROKE12();
    if (!hit) return <IntervyuMashina q={null} rows={VQ().map((x) => x.a)} actQ={t("G'oyani aytish ▸", 'Сказать идею ▸')} onAct={() => b.answerAsk('x', 0)} />;
    const trays = b.beat >= 2 ? K : { maqtov: K.maqtov, vada: K.vada };
    return <>
      <IntervyuMashina q={IDEA12()} a={b.beat >= 2 ? K.ha : K.maqtov} kind={b.beat >= 2 ? 'ha' : 'maqtov'} gates={gatesFor(b.beat >= 2 ? 'ha' : 'maqtov')} trays={trays} rows={[]} idea hot={b.beat >= 2 ? 'tray:ha' : 'tray:maqtov'} />
      <PmStrip q={IDEA12()} a={K.maqtov} to={t("Yozuvda: 0 fakt — suhbat g'oyaga ko'chdi", "В записи: 0 фактов — разговор ушёл в идею")} />
    </>;
  }} />;
}

// ============================================================
//  13 · Tekshiruv 3 — buzilgan suhbat yozuvidagi to'rt bo'sh savol (FindAll; har topilgani voqea savoliga almashadi)
// ============================================================
const ITEMS13 = () => { const B = BQ(), V = VQ(), K = BROKE12(); return [
  { who: t('Siz:', 'Вы:'), tx: t('Assalomu alaykum, vaqt ajratganingiz uchun rahmat.', 'Здравствуйте, спасибо, что нашли время.'), bad: false, why: t('Bu salomlashish, savol emas.', 'Это приветствие, а не вопрос.') },
  { who: t('Siz:', 'Вы:'), tx: B.maqtov.q, ans: K.maqtov, bad: true, fix: V[0].q, fixAns: V[0].a },
  { who: t('Siz:', 'Вы:'), tx: B.vada.q, ans: K.vada, bad: true, fix: V[1].q, fixAns: V[1].a },
  { who: t('Siz:', 'Вы:'), tx: t("Kechqurun javob yozish noqulay-a, to'g'rimi?", 'Отвечать вечером неудобно, правда?'), ans: K.ha, bad: true, fix: V[2].q, fixAns: V[2].a },
  { who: t('Siz:', 'Вы:'), tx: B.taxmin.q, ans: K.taxmin, bad: true, fix: V[3].q, fixAns: V[3].a },
  { who: t('Siz:', 'Вы:'), tx: t('Yana nima qo\'shmoqchisiz?', 'Что ещё хотите добавить?'), bad: false, why: t("Bu ochiq savol: u o'zi gapiradi, javob savolda yo'q. Intervyu oxirida shunday so'rash yaxshi.", 'Это открытый вопрос: говорит он сам, ответа в вопросе нет. В конце интервью так спрашивать хорошо.') },
]; };
function Screen13(p) {
  const m = MDT[13];
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('Suhbat yozuvi', 'Запись разговора')} headTag={t("g'oya boshida aytilgan", 'идея сказана в начале')}
    items={ITEMS13()} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}
