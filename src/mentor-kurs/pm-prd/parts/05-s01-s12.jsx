
// ============================================================
//  1 · Kirish — bitta gap yoki bir sahifa (act, to'g'ri javobsiz)
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Olti blok', 'Шесть блоков'), t('Nima qilmaymiz', 'Чего не делаем'), t('Tahlil', 'Разбор'), t('AI', 'AI'), t('Kartangiz', 'Ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    return <>
      <div className="cards2">
        {[0, 1].map((i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={b.beat !== 1 || pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}>
          <h6>{i === 0 ? t('A · BITTA GAP', 'A · ОДНА ФРАЗА') : t('B · BIR SAHIFA', 'B · ОДНА СТРАНИЦА')}</h6>
          {i === 0 ? <div className="one">«{t('Ota-onalarga haftalik dayjest yasab ber', 'Сделай родителям еженедельный дайджест')}»</div> : <Sheet small show={0} />}
        </button>)}
      </div>
      {b.beat === 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t("Ko'pchilik bir gapni tanlaydi:", 'Большинство выбирает фразу:')}</b> {t("hujjat vaqt yo'qotishdek tuyuladi", 'документ кажется потерей времени')}</div> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(6,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · PRD: bir sahifa, olti blok
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <div style={{ maxWidth: 560 }}><Sheet show={beat === 0 ? 0 : beat === 1 ? 3 : 6} hot={beat === 1 ? [0, 1, 2] : beat === 2 ? [3, 4, 5] : []} />
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Bir sahifa', 'Одна страница')}</b> — {t("majoz emas: sig'magan narsa kesiladi", 'не метафора: что не влезло — режется')}</div> : null}</div>} />;
}

// ============================================================
//  3 · Muammo, kim uchun, nima qilamiz — varaq to'ladi (1–3)
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const F = PRD_HH(), n = beat === 0 ? 1 : beat === 1 ? 2 : 3;
    return <Sheet show={6} fill={F.slice(0, n)} hot={beat < 3 ? [n - 1] : [0, 1, 2]} dim={[3, 4, 5]} />;
  }} />;
}

// ============================================================
//  4 · Nima qilmaymiz, qanday bilamiz, xavflar — varaq to'liq
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const F = PRD_HH(), n = beat === 0 ? 4 : beat === 1 ? 5 : 6;
    return <Sheet show={6} fill={F.slice(0, n)} hot={beat < 3 ? [n - 1] : []} dim={beat < 3 ? [0, 1, 2] : []} />;
  }} />;
}

// ============================================================
//  5 · Amaliyot 1 — sakkizta satrni olti blokka (Sort, 6 ustun, amaliyot)
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const B = BLOCKS(), cols = B.map((b) => b.n);
  const UZ = ['Muammo', 'Kim uchun', 'Nima qilamiz', 'Nima qilmaymiz', 'Qanday bilamiz', 'Xavflar'];
  const WHY = [t('Bu odamning og\'rig\'i, iqtibos bilan — muammo.', 'Это боль человека, с цитатой — проблема.'), t('Bu aniq rol va vaziyat — kim uchun.', 'Это конкретная роль и ситуация — для кого.'), t('Bu story yoki mezon — nima qilamiz.', 'Это story или критерий — что делаем.'), t('Bu birinchi versiyaga kirmaydigan narsa.', 'Это то, что не входит в первую версию.'), t('Bu son — qanday bilamiz.', 'Это число — как поймём.'), t("Bu nima buzilishi mumkinligi — xavf.", 'Это то, что может пойти не так — риск.')];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: r[0], to: cols[k], why: WHY[k] }; });
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  6 · Tekshiruv 1 — joy yetmasa nimani kesasiz
// ============================================================
function Screen6(p) {
  const m = MDT[6];
  const F = PRD_HH();
  const above = <div className="prd6" style={{ flex: '0 0 auto' }}><Sheet small over show={3} fill={[null, null, t('5 ta story: avto-hisobot · bot · PDF · bildirishnoma · grafik …', '5 story: авто-отчёт · бот · PDF · уведомления · график …')]} hot={[2]} /></div>;
  const after = <div style={{ maxWidth: 460 }}><Sheet small show={6} fill={[null, null, t('3 ta story: avto-hisobot · link · tuzatish', '3 story: авто-отчёт · ссылка · правка'), t('+ grafik, + bildirishnoma — keyin', '+ график, + уведомления — потом')]} hot={[3]} /></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  7 · «Nima qilmaymiz» — eng qimmat bo'lim: uch qalqon
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1, 2] : beat >= 3 ? [0, 1, 2] : [];
    const SH = [[t('Doira', 'Рамки'), t("har «kichik iltimos» kayfiyatga emas, hujjatga duch keladi", 'каждая «маленькая просьба» упирается в документ, а не в настроение')], [t('Agent', 'Агент'), t("agent ramkada qoladi — ortiqcha narsa qo'shmaydi", 'агент остаётся в рамке — не добавляет лишнего')], [t("G'oyalar", 'Идеи'), t("g'oyalar ko'milmaydi — «keyin» qutisida saqlanadi", 'идеи не хоронят — они в коробке «потом»')]];
    return <>
      <Sheet small show={6} fill={[null, null, null, PRD_HH()[3]]} hot={[3]} dim={[0, 1, 2, 4, 5]} />
      <div className="shield" style={{ marginTop: 10 }}>{SH.map((x, i) => <div key={i} className={beat === 0 ? '' : on.includes(i) ? 'on' : 'off'}><h6>{x[0]}</h6><p>{x[1]}</p></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Kamida uchta band', 'Минимум три пункта')}</b> + {t('«qachon qaytamiz» sharti', 'условие «когда вернёмся»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  8 · Xato qilib ko'ramiz — «Nima qilmaymiz»ni o'chiramiz (act; tuzatish 3-segmentda)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    const R = REQUESTS();
    const act = !hit ? { i: 3, node: <button className="del" onClick={() => b.answerAsk('x', 0)}>✕ {t("O'chirish", 'Удалить')}</button> } : null;
    return <div className="two2">
      <Sheet small show={6} cut={hit && !fixed ? 3 : null} hot={fixed ? [3] : []} act={act} />
      <div>
        {hit ? <div className="reqs">{R.map((x, i) => <div key={i} className={'rq' + (fixed ? ' box' : '')} style={{ animationDelay: `${i * 0.12}s` }}><i>{i < 4 ? `${i + 1}-${t('hafta', 'нед.')}` : '4-' + t('hafta', 'нед.')}</i><span>{x}</span>{fixed ? <em style={{ fontStyle: 'normal', fontSize: 11.5, color: T.purple }}>→ {t('keyin', 'потом')}</em> : null}</div>)}</div> : <div className="mk-rule">{t('«Nima qilmaymiz» bloki ortiqcha ko\'rinadi…', 'Блок «Чего не делаем» кажется лишним…')}</div>}
        {hit && b.beat >= 2 && !fixed ? <div className="load"><div className="r"><b>{t('Ish hajmi', 'Объём работ')}</b><i style={{ width: '90%', background: T.accent }} /></div><div className="r"><b>{t('Reja', 'План')}</b><i style={{ width: '45%', background: '#C9CED8' }} /></div><div className="r"><b>{t('Dayjest', 'Дайджест')}</b><span style={{ color: T.accent, fontWeight: 700 }}>{t('hali chiqmadi', 'ещё не вышел')}</span></div></div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  9 · Mentorlar paneli topshirig'i aslida PRD edi (iqtiboslar — tarjima)
// ============================================================
const S9 = mkS(9);
const MAP9 = () => [
  [t('«mentor uni har safar darsga tayyorlanayotganda ochadi»', '«ментор открывает его каждый раз, готовясь к уроку»'), t('Kim uchun: rol va vaziyat', 'Для кого: роль и ситуация'), T.blue],
  [t('«kim faol o\'qiyapti, kim sust», «kimda faollik pasaymoqda»', '«кто учится активно, кто вяло», «у кого падает активность»'), t("Nima qilamiz: story'lar", 'Что делаем: story'), T.green],
  [t('«ixcham», «uzun skroll kerak emas»', '«компактно», «длинный скролл не нужен»'), t('Mezonlar', 'Критерии'), T.green],
  [t("«rag'batlantirsin, lekin o'quvchini haddan ziyod uyaltirmasin»", '«пусть мотивирует, но не стыдит ученика слишком»'), t('Mezon va xavf', 'Критерий и риск'), T.ink2],
  [t("«guruhlar, o'quvchilar, natijalarni platforma orqali o'rgan»", '«изучи группы, учеников, результаты через платформу»'), t("Kontekst va ma'lumot", 'Контекст и данные'), T.yellow],
  [t("«hozir shunday modul bor, lekin eskirgan va noqulay»", '«сейчас такой модуль есть, но устарел и неудобен»'), t('Hozir nima yomon (muammo)', 'Что сейчас плохо (проблема)'), T.accent],
];
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const on = beat === 0 ? [0] : beat === 1 ? [0, 1, 2] : [0, 1, 2, 3, 4, 5];
    return <>
      <div className="mk-tag" style={{ margin: '0 0 8px' }}>{t('Mentorlar paneli topshirig\'idan · tarjima', 'Из задания на панель менторов · перевод')}</div>
      <div className="map">{MAP9().map((x, i) => <div key={i} className={on.includes(i) ? '' : 'off'}><span className="q">{x[0]}</span><span className="a">→</span><span className="b" style={{ '--c': x[2] }}>{x[1]}</span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Muallif hujjat emas, xabar yozgan', 'Автор написал не документ, а сообщение')}</b> — {t('lekin unda PRD bloklari bor edi', 'но в нём были блоки PRD')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · Tekshiruv 2 — topshiriqda qaysi blok yo'q
// ============================================================
function Screen10(p) {
  const m = MDT[10], B = BLOCKS();
  const HAS = [false, true, true, false, false, false];
  const above = <div style={{ flex: '0 0 auto' }}><div className="gap" style={{ background: T.paper, border: `2px solid ${T.ink}`, borderRadius: 14, padding: '10px 14px', fontWeight: 700, marginBottom: 8 }}>«{t('Mentorlar uchun davomat jadvali qil: guruh, sana, keldi/kelmadi. Telefonda ishlasin.', 'Сделай для менторов таблицу посещаемости: группа, дата, пришёл/не пришёл. Пусть работает на телефоне.')}»</div>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{B.map((b, i) => <span key={b.k} style={{ borderRadius: 999, padding: '4px 10px', font: `700 11px/1.3 ${MONO}`, background: HAS[i] ? '#E3F5EC' : T.chip, color: HAS[i] ? T.green : T.ink3 }}>{HAS[i] ? '✓' : '?'} {b.n}</span>)}</div></div>;
  const after = <div className="sheet" style={{ padding: '10px 12px' }}><div className="bk" style={{ '--c': T.accent }}><b>1 · {t('Muammo', 'Проблема')} · {t("qo'shildi", 'добавлено')}</b><span>{t("Mentor davomatni qog'ozga yozadi, keyin kechqurun LMS'ga ko'chiradi — 20 daqiqa ketadi (namuna)", 'Ментор пишет посещаемость на бумаге, потом вечером переносит в LMS — уходит 20 минут (пример)')}</span></div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  11 · Tayyor PRD — bu topshiriq (ikki yo'lak)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={({ beat }) => <div className="lanes2">
    <div className={'ln r' + (beat === 1 || beat === 2 ? ' off' : '')}><b style={{ color: T.accent }}>{t('Hujjatsiz', 'Без документа')}</b>{[t('«qulay hisobot yasab ber»', '«сделай удобный отчёт»'), t("agent o'zinikini yig'di", 'агент собрал своё'), t('noldan qayta yozish ↻', 'переписать с нуля ↻')].map((x, i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span>{x}</span></React.Fragment>)}</div>
    <div className={'ln g' + (beat === 0 ? ' off' : '')}><b style={{ color: T.green }}>{t('Hujjat bilan', 'С документом')}</b>{[t('muammo + rol', 'проблема + роль'), t("story'lar", 'story'), t('mezonlar', 'критерии'), t('nima qilmaymiz', 'чего не делаем'), t('ishlaydigan ekran ✓', 'рабочий экран ✓')].map((x, i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span>{x}</span></React.Fragment>)}</div>
    {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Qabul:', 'Приёмка:')}</b> {t("har mezon — ha yoki yo'q", 'каждый критерий — да или нет')}{beat >= 3 ? <> · <b>{t('kod agent yozadi', 'код пишет агент')}</b>, {t("o'ylash — biz", 'думаем — мы')}</> : null}</div> : null}
  </div>} />;
}

// ============================================================
//  12 · Tekshiruv 3 — PRD qoralamasidagi uchta zaif satr (FindAll)
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const items = m.items.map((r, i) => { const bad = r[2] === 'ha'; return { who: '', tx: unq(r[1]), bad, fix: bad ? '✓ ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || null }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('PRD qoralamasi', 'Черновик PRD')} headTag={t('haftalik hisobot', 'еженедельный отчёт')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}
