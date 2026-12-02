
// ============================================================
//  CustDev — qolgan ekranlar (GATE M O'TDI 02.12 01:43): 3, 6, 7, 9, 10, 14–15 (AI — natija kutilmoqda), 16–20.
//  Matn — MDT (MD v1 dan generator); sahna yozuvlari va namuna gaplar — 04-yordam.jsx (VQ, BQ) va shu fayl.
// ============================================================
const CSS_PM2 = `
.pm-dots{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pm-dots i{width:13px;height:13px;border-radius:50%;background:${T.line};transition:background .4s}
.pm-dots i.r{background:${T.accent}}
.pm-dotcap{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-top:10px;font-size:14px;color:${T.ink2}}
.pm-dotcap b{font-size:30px;line-height:1;color:${T.accent};font-weight:800}
.pm-path{display:flex;align-items:stretch;gap:8px;margin-top:12px}
.pm-path>div{flex:1 1 0;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.3;transition:all .35s}
.pm-path>div b{display:block;font-size:14px;margin-bottom:2px}
.pm-path>div span{color:${T.ink3}}
.pm-path>i{align-self:center;color:${T.ink3};font-style:normal}
.pm-path>div.pm-skip{opacity:.35;border-style:dashed}
.pm-path>div.pm-ok{border-color:${T.green};background:#E3F5EC}
.pm-path>div.pm-bad{border-color:${T.accent};background:#FFF0EB}
.pm-pair2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pm-pair2>div{border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4;border:1.5px solid ${T.line};background:${T.paper}}
.pm-pair2 b{display:block;font-size:12px;font-family:${MONO};letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px}
.pm-pair2 .g{border-color:${T.green};background:#E3F5EC}.pm-pair2 .g b{color:${T.green}}
.pm-pair2 .r{border-color:#F3B9A6;background:#FFF0EB}.pm-pair2 .r b{color:${T.accent}}
.pm-tbl2{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:10px;background:${T.paper};border-radius:12px;overflow:hidden}
.pm-tbl2 td,.pm-tbl2 th{padding:7px 10px;border-bottom:1px solid #F0F2F5;text-align:left;vertical-align:top}
.pm-tbl2 th{font:600 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3};padding-top:10px}
.pm-tbl2 tr{transition:opacity .35s}
.pm-tbl2 tr.dim{opacity:.25}
.pm-l6{display:grid;gap:6px;margin-top:4px}
.pm-l6>div{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:6px 10px;font-size:13px;line-height:1.3;transition:opacity .35s}
.pm-l6>div.dim{opacity:.25}
.pm-l6>div>div{display:flex;gap:6px;align-items:baseline;transition:opacity .35s}
.pm-l6 i{font-style:normal;color:${T.ink3}}
.pm-l6 b{font-weight:700;flex:0 0 auto;max-width:48%}
.pm-l6 b.r{color:${T.accent}}
.pm-l6 b.g{color:${T.green}}
.pm-tbl2 .r{color:${T.accent};font-weight:600}.pm-tbl2 .g{color:${T.green};font-weight:600}
.pm-stairs{position:relative;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 16px 16px}
.pm-stair{display:grid;grid-template-columns:190px minmax(0,1fr);gap:12px;align-items:start;margin-top:12px;transition:opacity .4s}
.pm-stair .w{font:700 12px/1.3 ${MONO};color:${T.ink3};padding-top:9px}
.pm-stair .w em{display:block;font-style:normal;color:${T.accent}}
.pm-stair .bb{background:#F0F2F5;border-radius:12px;padding:10px 14px;font-size:15.5px;line-height:1.4}
.pm-stair.pain .bb{background:#FFF0EB;color:#9A2E12;font-weight:600;box-shadow:0 0 0 2px #F3B9A6}
.pm-stair.surf .bb{text-decoration:line-through;text-decoration-color:${T.ink3};color:${T.ink3}}
.pm-stair.off{opacity:0}
.pm-four{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pm-four>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4;transition:all .35s}
.pm-four>div b{display:block;font-size:14.5px;margin-bottom:3px;color:${T.accent}}
.pm-four>div span{color:${T.ink3};font-size:12.5px}
.pm-pause{display:flex;align-items:center;gap:12px;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px}
.pm-pause .bar{flex:1;height:10px;border-radius:999px;background:${T.line};overflow:hidden}
.pm-pause .bar i{display:block;height:100%;background:${T.green};animation:pm-fill 3s linear both}
@keyframes pm-fill{from{width:0}to{width:100%}}
@media (prefers-reduced-motion:reduce){.pm-pause .bar i{animation:none;width:100%}}
.pm-verbs{display:flex;gap:10px;margin-top:10px}
.pm-verbs>div{flex:1;text-align:center;background:${T.ink};color:#fff;border-radius:12px;padding:12px 8px;font-weight:700;font-size:16px}
.pm-cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.pm-cards3>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.4;transition:all .35s}
.pm-cards3>div.on{border-color:${T.accent};box-shadow:0 6px 18px rgba(226,69,31,.10)}
.pm-cards3>div.dim{opacity:.45}
.pm-cards3 .lv{font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.accent}}
.pm-cards3 h4{margin:6px 0 4px;font-size:15px;line-height:1.3}
.pm-cards3 .n{font-size:12px;color:${T.ink3}}
.pm-cards3 ul{margin:6px 0 0;padding-left:16px;color:${T.ink2}}
.pm-err{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.pm-err>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.35;transition:all .35s}
.pm-err>div.on{border-color:${T.accent}}
.pm-err>div.dim{opacity:.35}
.pm-err b{display:block;font-size:13.5px;margin-bottom:3px}
.pm-err .w{color:${T.ink3};font-size:12px}
.pm-err .s{display:block;margin-top:5px;color:${T.green};font-weight:600}
.pm-qa{margin-top:10px;display:grid;gap:6px}
.pm-qa details{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 12px;font-size:13.5px}
.pm-qa summary{cursor:pointer;font-weight:600}
.pm-qa p{margin:6px 0 2px;color:${T.ink2}}
.pm-ai{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pm-ai>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.45}
.pm-ai b{display:block;margin-bottom:6px}
.pm-ai .wait{margin-top:10px;border:1.5px dashed #C9B8F5;background:#F5F0FF;color:#5B2FC4;border-radius:10px;padding:10px 12px;font-weight:600}
@media (max-height:760px){.pm-stair{margin-top:6px}.pm-stair .bb{padding:7px 10px;font-size:13.5px}.pm-cards3>div{padding:10px 12px}.pm-err>div{padding:7px 9px}}
`;
function useCssPm2() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pm2');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pm2'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PM2) s.textContent = CSS_PM2;
  }, []);
}

// ============================================================
//  3 · Odam nega maqtaydi — CB Insights 2014: 101 yopilgan startap, 42 % «no market need»
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const B = BQ();
    return <>
      {/* 02.12 05:30: 1-qadamdan mashina 0,62 da 6 px yozuv berardi (MAYDA) — o'rniga o'qiladigan bitta qator */}
      {beat === 0 ? <IntervyuMashina q={B.maqtov.q} a={B.maqtov.a} kind="maqtov" gates={gatesFor('maqtov')} trays={{ maqtov: B.maqtov.a }} rows={[]} idea hot="tray:maqtov" max={0.95} />
        : <div className="mk-light" style={{ padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap', fontSize: 15 }}><b style={{ color: T.ink3, fontSize: 12, fontFamily: MONO, letterSpacing: '.08em' }}>{t('A SUHBAT', 'РАЗГОВОР А')}</b><span>«{B.maqtov.a.replace(/[.]$/, '')}»</span><span style={{ color: T.ink3 }}>→</span><b style={{ color: T.accent }}>{t('maqtov', 'похвала')}</b><span style={{ color: T.ink3 }}>·</span><span>{t('yozuvda 0 fakt', 'в записи 0 фактов')}</span></div>}
      {beat >= 1 ? <div className="mk-light" style={{ padding: '10px 14px', marginTop: 10, animation: 'mk-up .45s ease both' }}>
        <div className="pm-dotcap"><span>{t('CB Insights, 2014: yopilgan 101 startapning asoschilari yozgan tahlillar', 'CB Insights, 2014: разборы 101 закрытого стартапа от их основателей')}</span><b>42 %</b></div>
        <div className="pm-dots">{Array.from({ length: 101 }, (_, i) => <i key={i} className={i < 42 ? 'r' : ''} />)}</div>
        <div style={{ fontSize: 13, color: T.ink2, marginTop: 6 }}>{t("Qizil — eng ko'p sabab: «no market need», mahsulot hech kimga kerak bo'lmagan", 'Красные — самая частая причина: «no market need», продукт никому не был нужен')}</div>
      </div> : null}
      {beat >= 2 ? <div className="pm-path" style={{ animation: 'mk-up .45s ease both' }}>
        <div><b>{t("G'oya", 'Идея')}</b><span>{t('taxmin', 'догадка')}</span></div><i>→</i>
        <div className={beat >= 3 ? 'pm-ok' : 'pm-skip'}><b>{t('Intervyu', 'Интервью')}</b><span>{t('30 daqiqa', '30 минут')}</span></div><i>→</i>
        <div className={beat >= 3 ? '' : 'pm-bad'}><b>{t('Kod', 'Код')}</b><span>{t('haftalar', 'недели')}</span></div><i>→</i>
        <div className={beat >= 3 ? 'pm-ok' : 'pm-bad'}><b>{t('Foydalanuvchi', 'Пользователь')}</b><span>{beat >= 3 ? t('og\'riq tekshirilgan', 'боль проверена') : t('maqtagan, lekin ishlatmaydi', 'хвалил, но не пользуется')}</span></div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  6 · To'rt bo'sh savol va to'rt voqea savoli — rasm + yig'iladigan jadval
// ============================================================
const S6 = mkS(6);
const T6 = () => [
  [BQ().maqtov.q.split('. ').pop(), t('maqtov', 'похвала'), t('Oxirgi marta qanday bo\'lganini aytib bering', 'Расскажите, как было в последний раз'), t('aniq fakt', 'конкретный факт')],
  [BQ().vada.q, t("va'da", 'обещание'), t("Eng qiyini nima bo'ldi?", 'Что было самым трудным?'), t("og'riqqa yo'l", 'путь к боли')],
  [BQ().taxmin.q, t('taxmin', 'догадка'), t('Hozir buni qanday hal qilyapsiz?', 'Как вы решаете это сейчас?'), t('topgan yo\'llari — raqobatchilar', 'обходные пути — конкуренты')],
  [t("…noqulay-a, to'g'rimi?", '…неудобно, правда?'), t('«ha»', '«да»'), t('Bunga qancha vaqt yoki pul ketdi?', 'Сколько времени или денег ушло?'), t("og'riqning narxi", 'цена боли')],
];
function Screen6(p) {
  // 02.12 05:35 (MAYDA: mashina 0,6 da 6 px): MD bo'yicha ro'yxat CHAP ustunda yig'iladi, rasm o'ngda to'liq o'lchamda
  const st6 = (beat) => { const B = BQ(), V = VQ();
    const trays = {}; if (beat >= 1) { trays.maqtov = B.maqtov.a; trays.vada = B.vada.a; } if (beat >= 2) { trays.taxmin = B.taxmin.a; trays.ha = B.ha.a; }
    const cur = beat === 1 ? ['vada', B.vada] : beat === 2 ? ['ha', B.ha] : beat >= 3 ? ['fakt', V[0]] : null;
    return { B, V, trays, cur, shownB: beat >= 2 ? 4 : beat >= 1 ? 2 : 0 }; };
  return <Lesson p={p} S={S6}
    below={(b) => { const { shownB } = st6(b.beat); const beat = b.beat; return <div className="pm-l6">{T6().map((r, i) => <div key={i} className={i < shownB || beat >= 3 ? '' : 'dim'}>
      <div><span>«{r[0]}»</span><i>→</i><b className="r">{r[1]}</b></div>
      <div style={{ opacity: beat >= 3 ? 1 : 0.12 }}><span>«{r[2]}»</span><i>→</i><b className="g">{r[3]}</b></div>
    </div>)}</div>; }}
    scene={({ beat }) => { const { B, V, trays, cur } = st6(beat);
      return <IntervyuMashina q={cur ? cur[1].q : null} a={cur ? cur[1].a : null} kind={cur ? cur[0] : null} gates={cur ? gatesFor(cur[0]) : []} trays={trays} rows={beat >= 3 ? [V[0].a, V[1].a] : []} hot={cur ? (cur[0] === 'fakt' ? 'row:0' : 'tray:' + cur[0]) : null} max={0.95} />; }} />;
}

// ============================================================
//  7 · Besh savol — yozuvning besh qatori; «odatda» va «oxirgi marta»
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => {
    const V = VQ();
    const n = beat === 0 ? 0 : beat === 1 ? 2 : 5;
    const last = n ? V[n - 1] : null;
    return <>
      <IntervyuMashina q={last ? last.q : null} a={last ? last.a : null} kind={last ? 'fakt' : null} gates={last ? gatesFor('fakt') : []} rows={V.slice(0, n).map((x) => x.a)} hot={n ? 'row:' + (n - 1) : null} max={beat === 3 ? 0.88 : 0.95} />
      {beat === 3 ? <div className="pm-pair2" style={{ animation: 'mk-up .45s ease both' }}>
        <div className="r"><b>{t('«Odatda…»', '«Обычно…»')}</b>«{t('Odatda tez javob beraman.', 'Обычно отвечаю быстро.')}» — {t("o'rtacha, chiroyli gap; fakt yo'q", 'средняя, красивая фраза; факта нет')}</div>
        <div className="g"><b>{t('«Oxirgi marta…»', '«В последний раз…»')}</b>«{V[0].a}» — {t('aniq kun va ish', 'конкретный день и дело')}</div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  9 · «Nega?» zanjiri — yozuvning 3-qatori zinapoya bo'lib ochiladi (NAMUNA)
// ============================================================
const S9 = mkS(9);
const NEGA9 = () => [
  [t('Javob', 'Ответ'), '', t('Ota-onalar kechqurun shaxsiy xabarga yozishadi.', 'Родители пишут в личку по вечерам.')],
  [t('1-«nega?»', '1-е «почему?»'), t('Nega bu sizni bezovta qiladi?', 'Почему это вас беспокоит?'), t('Har biriga farzandi haqida javob yig\'ishim kerak.', 'Каждому нужно собрать ответ про его ребёнка.')],
  [t('2-«nega?»', '2-е «почему?»'), t('Xo\'sh, keyin nima bo\'ladi?', 'И что дальше?'), t('Yarim soat chat va LMS\'ni varaqlayman.', 'Полчаса листаю чаты и LMS.')],
  [t('3-«nega?»', '3-е «почему?»'), t('Bu nega muhim?', 'Почему это важно?'), t('Kechim kuyadi — ertangi darsga shoshib tayyorlanaman.', 'Вечер сгорает — к завтрашнему уроку готовлюсь впопыхах.')],
];
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const shown = beat === 0 ? 1 : beat === 1 ? 2 : 4;
    return <div className="pm-stairs">
      <div className="pm-lbl"><span>{t('Yozuv · 3-qator: nega qiyin, nima bo\'ldi', 'Запись · строка 3: почему трудно, что случилось')}</span><span className="pm-nam">{t('namuna suhbat', 'пример разговора')}</span></div>
      {NEGA9().map((r, i) => <div key={i} className={'pm-stair' + (i >= shown ? ' off' : '') + (beat >= 3 && i === 3 ? ' pain' : '') + (beat >= 3 && i === 0 ? ' surf' : '')} style={{ marginLeft: i * 34 }}>
        <div className="w">{r[0]}{r[1] ? <em>«{r[1]}»</em> : null}</div>
        <div className="bb">«{r[2]}»</div>
      </div>)}
      {beat >= 3 ? <div style={{ marginTop: 12, fontSize: 14, color: T.ink2, animation: 'mk-up .45s ease both' }}><b style={{ color: T.accent }}>{t("Haqiqiy og'riq:", 'Настоящая боль:')}</b> {t("kuygan kech va tayyorlanmagan dars — «qaysar ota-onalar» emas", 'сгоревший вечер и неподготовленный урок — не «навязчивые родители»')}</div> : null}
    </div>;
  }} />;
}

// ============================================================
//  10 · Pauza, so'zma-so'z va to'rt odat
// ============================================================
const S10 = mkS(10);
const ODAT10 = () => [
  [t('Gapni tugatib qo\'yish', 'Закончить фразу за него'), t('javobni siz yozib qo\'yasiz', 'ответ пишете вы сами')],
  [t('To\'g\'ri javobni aytish', 'Подсказать «правильный» ответ'), t('3-darvoza: javob savolda', 'ворота 3: ответ в вопросе')],
  [t('Bahslashish, g\'oyani himoya', 'Спорить, защищать идею'), t('u gapirishdan to\'xtaydi', 'он перестаёт говорить')],
  [t('Muloyim «ha»dan tinchlanish', 'Успокоиться от вежливого «да»'), t('«Ha» tokchasi — ko\'pincha «yo\'q»', 'полка «Да» — часто это «нет»')],
];
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => <div style={{ display: 'grid', gap: 10 }}>
    <div className="pm-pause" style={{ opacity: beat === 0 ? 1 : 0.5 }}><b style={{ whiteSpace: 'nowrap' }}>{t('Pauza · 3 soniya', 'Пауза · 3 секунды')}</b><div className="bar"><i key={beat === 0 ? 'p' : 'x'} /></div><span style={{ fontSize: 13, color: T.ink2 }}>{t('u o\'zi davom etadi', 'он продолжит сам')}</span></div>
    {beat >= 1 ? <div className="pm-pair2" style={{ marginTop: 0, opacity: beat === 1 || beat === 3 ? 1 : 0.5, animation: 'mk-up .45s ease both' }}>
      <div className="r"><b>{t('Siz yozgansiz', 'Вы записали')}</b>«{t('Vaqt yetishmaydi.', 'Не хватает времени.')}»</div>
      <div className="g"><b>{t('U aytgan', 'Он сказал')}</b>«{t('Yarim soat ketadi, ertangi darsga tayyorlanmay qoldim.', 'Уходит полчаса, к завтрашнему уроку не подготовился.')}»</div>
    </div> : null}
    {beat >= 2 ? <div className="pm-four" style={{ marginTop: 0, animation: 'mk-up .45s ease both' }}>{ODAT10().map((o, i) => <div key={i} style={{ opacity: beat === 2 ? 1 : 0.55 }}><b>{i + 1}. {o[0]}</b><span>{o[1]}</span></div>)}</div> : null}
    {beat >= 3 ? <div className="pm-verbs">{[t('So\'rash', 'Спросить'), t('Kutish', 'Подождать'), t('So\'zma-so\'z yozish', 'Записать дословно')].map((v) => <div key={v}>{v}</div>)}</div> : null}
  </div>} />;
}

// ============================================================
//  14–15 · AI bloki — Gemini natijasi kelguncha joy (darsga chiqmaydi; generator ⟨AI⟩ da to'xtaydi)
// ============================================================
const P14 = ["Menda g'oya bor: ota-onalarga har hafta farzandi haqida hisobot yuboradigan Telegram bot. Shu g'oyani tekshirish uchun mentorlar bilan intervyu qilmoqchiman. Intervyuga 7 ta savol yozib ber.",
  "CustDev intervyusi uchun savollar yoz. Suhbatdosh — o'quv markazidagi mentor. Mavzu: ota-onalar mentorga shaxsiy xabar yozganda nima bo'ladi. Mening g'oyam — ota-onalarga har hafta farzandi haqida hisobot yuboradigan bot, lekin intervyuda uni tekshirmoqchiman. Uch qoidaga amal qil: 1. Suhbatdoshning hayoti haqida so'ra, g'oyamni aytma va g'oya haqida fikr so'rama. 2. Faqat bo'lib o'tgan voqealar haqida so'ra: kelajak haqida, «…bo'larmidi», «…ishlatarmidingiz» kabi savol yo'q. 3. Savol javobni o'zi aytib qo'ymasin («noqulay-a, to'g'rimi?» kabi emas). 7 ta savol yoz."];
function ScreenAiWait(p, n) {
  return <Stage kicker={n === 14 ? t('5-bosqich · AI yozgan savollar', '5-й этап · вопросы от AI') : t('Tekshiruv 4', 'Проверка 4')} idx={p.idx} total={p.total} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady nextDisabled={false}>
    <div className="mk-body">
      <div className="mk-say"><p className="mk-eyebrow">{t('Qurilmoqda', 'В работе')}</p><h2 className="mk-title">{n === 14 ? t("AI yozgan savollar: ikki topshiriq, ikki ro'yxat", 'Вопросы от AI: два задания, два списка') : t("AI ro'yxatidagi bo'sh savol", 'Пустой вопрос в списке AI')}</h2>
        <p className="mk-now">{t("Bu ekran Gemini'ning haqiqiy javobi kelgach quriladi: topshiriqlar tayyor, javobni o'ylab topmaymiz.", 'Этот экран соберём после настоящего ответа Gemini: задания готовы, ответ не выдумываем.')}</p></div>
      <div className="mk-scene top"><div className="pm-ai">{P14.map((x, i) => <div key={i}><b>{i + 1}-{t('topshiriq', 'задание')} · {i ? t('uch qoida bilan', 'с тремя правилами') : t('oddiy gap bilan', 'обычными словами')}</b>{x}<div className="wait">{t('Gemini javobi kutilmoqda', 'Ждём ответ Gemini')}</div></div>)}</div></div>
    </div>
  </Stage>;
}
function Screen14(p) { return ScreenAiWait(p, 14); }
function Screen15(p) { return ScreenAiWait(p, 15); }

// ============================================================
//  16 · Amaliyot 2 — o'z intervyu rejangiz (PmPractice, «Qiynalyapsizmi?»)
// ============================================================
const S16 = mkS(16, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const RE16_PAST = /(oxirgi|o['\u2018\u2019`]tgan|kecha|qachon|bo['\u2018\u2019`]lgan|qildingiz|bo['\u2018\u2019`]ldi)/i;
const RE16_FUT = /(rmidingiz|rmidi|armidi|bo['\u2018\u2019`]lsa|yoqdimi|yoqadimi|to['\u2018\u2019`]lagan bo['\u2018\u2019`]lar|to['\u2018\u2019`]g['\u2018\u2019`]rimi|-a[,?])/i;
const RE16_IDEA = /g['\u2018\u2019`]oya/i;
const PROOF16 = {
  get label() { return t('Rejangizdagi birinchi savol', 'Первый вопрос вашего плана'); },
  get placeholder() { return t('birinchi savolingizni shu yerga ko\'chiring', 'скопируйте сюда ваш первый вопрос'); },
  check: (v) => {
    if (v.length < 25) return t("Savolni to'liq yozing: kim bilan, qachon, nima bo'ldi.", 'Напишите вопрос полностью: с кем, когда, что случилось.');
    if (RE16_FUT.test(v)) return t("Savolda kelajak yoki tayyor javob bor («…armidi», «bo'lsa», «to'g'rimi»). Uni «oxirgi marta … qanday bo'ldi?» bilan boshlang.", 'В вопросе будущее или готовый ответ («…бы», «если», «правда?»). Начните с «в последний раз … как было?».');
    if (RE16_IDEA.test(v)) return t("Savolda g'oya aytilgan. Uni olib tashlang: savol uning hayoti haqida bo'lsin.", 'В вопросе названа идея. Уберите её: вопрос — о его жизни.');
    if (!RE16_PAST.test(v)) return t("Savol bo'lib o'tgan voqeani so'rasin: «oxirgi marta», «kecha», «qachon».", 'Вопрос должен спрашивать о прошедшем: «в последний раз», «вчера», «когда».');
    return true;
  },
};
function ScreenP16(p) {
  const m = MDT[16];
  return <PmPractice p={p} S={S16} steps={m.steps} trouble={m.trouble} proof={PROOF16} />;
}

// ============================================================
//  17 · Sinfga tayyorgarlik: uch o'quvchi darsi
// ============================================================
const S17 = mkS(17);
const L17 = () => [
  { lv: t('7-Modul · 8-dars', '7-й модуль · урок 8'), h: t("Botingizni ishlatgan odamdan nimani so'raysiz?", 'Что спросить у человека, который пользовался вашим ботом?'), n: t('16 ekran · m5-08', '16 экранов · m5-08'), li: [t("fikr emas, botda nima qilganini so'raydi", 'спрашивает не мнение, а что делал в боте'), t('javob varaqqa yoziladi', 'ответ записывается на лист')] },
  { lv: t('9-Modul · 2-dars', '9-й модуль · урок 2'), h: t('Besh odamdan nimani bilib olasiz?', 'Что вы узнаете у пяти человек?'), n: t('16 ekran · m7-02', '16 экранов · m7-02'), li: [t("voqea savoli va bo'sh savol; to'rt qatorli yozuv", 'вопрос о событии и пустой вопрос; запись из четырёх строк'), t("7-ekran — «The Mom Test», 10-ekran — juftlikda intervyu", 'экран 7 — «The Mom Test», экран 10 — интервью в парах'), t('uyga: besh intervyu', 'дома: пять интервью')] },
  { lv: t('11-Modul · 3-dars', '11-й модуль · урок 3'), h: t("Ikki g'oyadan qaysi biri odamlarga kerak?", 'Какая из двух идей нужна людям?'), n: t('16 ekran · m9-03', '16 экранов · m9-03'), li: [t("ikki g'oya, bir xil savollar", 'две идеи, одинаковые вопросы'), t("g'oya oxirida — harakat belgisi", 'идея в конце — знак действия')] },
];
const W17 = () => [[t("og'riq", 'боль'), t('muammo', 'проблема')], [t('fakt', 'факт'), t('voqea', 'событие')], [t("voqea savoli · bo'sh savol · maqtov · va'da · «javob savolda» · yozuv", 'вопрос о событии · пустой вопрос · похвала · обещание · «ответ в вопросе» · запись'), t('xuddi shunday', 'так же')], [t("g'oya oxirigacha aytilmaydi", 'идею не называем до конца'), t("11-Modul 3-dars: g'oya oxirida — harakat belgisi uchun", '11-й модуль, урок 3: идея в конце — ради знака действия')]];
function Screen17(p) {
  return <Lesson p={p} S={S17} scene={({ beat }) => <>
    <div className="pm-cards3">{L17().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 3 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 3 ? <table className="pm-tbl2" style={{ animation: 'mk-up .45s ease both' }}><thead><tr><th>{t('Mentor darsida', 'В уроке ментора')}</th><th>{t("O'quvchi darsida", 'В уроке ученика')}</th></tr></thead><tbody>{W17().map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="g">{r[1]}</td></tr>)}</tbody></table> : null}
  </>} />;
}

// ============================================================
//  18 · O'quvchilar xato qiladigan joylar va savollari
// ============================================================
const S18 = mkS(18);
const E18 = () => [
  [t("G'oyani boshida aytadi", 'Называет идею в начале'), t('1-darvoza → Maqtov', 'ворота 1 → Похвала'), t("G'oyani oxirgacha saqlang: avval uning kechagi kuni", 'Сохраните идею до конца: сначала его вчерашний день')],
  [t("«Ishlatarmidingiz?» va «ha»ni natija deb yozadi", '«Пользовались бы?» и записывает «да» как результат'), t("2-darvoza → Va'da", "ворота 2 → Обещание"), t('Bu va\'da, yozuvga tushmaydi. Oxirgi marta nima qildi?', 'Это обещание, в запись не идёт. Что он сделал в последний раз?')],
  [t('«Odatda…» deb so\'raydi', 'Спрашивает «обычно…»'), t('umumiy gap', 'общая фраза'), t('Aniq bitta kunni so\'rang: oxirgi marta', 'Спросите про один конкретный день: в последний раз')],
  [t('Savolni «…to\'g\'rimi?» bilan tugatadi', 'Заканчивает вопрос «…правда?»'), t('3-darvoza → «Ha»', 'ворота 3 → «Да»'), t('Javobni o\'zingiz aytdingiz; savolni ochiq qoldiring', 'Ответ вы сказали сами; оставьте вопрос открытым')],
  [t("Javobni o'z so'zi bilan qisqartiradi", 'Сокращает ответ своими словами'), t('yozuv qatori', 'строка записи'), t('U aytganidek yozing — son va oqibat yo\'qolmasin', 'Пишите, как он сказал, — чтобы не пропали цифры и последствия')],
  [t("Do'st va oiladan so'raydi", 'Спрашивает друзей и семью'), t('Maqtov tokchasi', 'полка Похвала'), t("Muammo egasini toping; do'st xafa qilmaslik uchun maqtaydi", 'Найдите владельца проблемы; друг хвалит, чтобы не обидеть')],
];
const QA18 = () => [
  [t("«Do'stim zo'r g'oya dedi-ku!»", '«Друг же сказал — отличная идея!»'), t("Bu rost his, lekin u ishlatishini bildirmaydi. Undan oxirgi marta shu muammoga qachon duch kelganini so'rang.", 'Это искреннее чувство, но оно не значит, что он будет пользоваться. Спросите, когда он в последний раз сталкивался с этой проблемой.')],
  [t("«G'oyani umuman aytmaymizmi?»", '«Идею вообще не говорим?»'), t("Aytamiz, intervyu oxirida. 11-Modul 3-darsda shu joyda harakat belgisini qidirasiz: odam sinab ko'rishga kun belgilaydimi.", 'Говорим, в конце интервью. В 11-м модуле, уроке 3, именно здесь ищем знак действия: назначит ли человек день, чтобы попробовать.')],
  [t("«Odam yolg'on gapirsa-chi?»", '«А если человек соврёт?»'), t("Bo'lib o'tgan voqea haqida yolg'on gapirish qiyin: kun, soat va qilingan ishni so'rang.", 'О прошедшем событии врать трудно: спросите день, время и что он сделал.')],
  [t('«Nechta intervyu yetadi?»', '«Сколько интервью достаточно?»'), t("Bitta gap — tasodif bo'lishi mumkin; bir xil gap bir necha odamda takrorlansa — belgi. Shuning uchun uyga besh intervyu.", 'Одна фраза может быть случайностью; если одно и то же повторяют несколько человек — это сигнал. Поэтому дома пять интервью.')],
  [t("«AI savol yozib bersa bo'ladimi?»", '«Можно, чтобы AI написал вопросы?»'), t("Bo'ladi. Lekin har savolni uch darvozadan o'tkazing.", 'Можно. Но каждый вопрос проведите через трое ворот.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1, 2] : beat === 2 ? [3, 4, 5] : null;
    return <>
      <div className="pm-err">{E18().map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[0]}</b><span className="w">{e[1]}</span><span className="s">«{e[2]}»</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol (texnik darslardagi yakuniy sinov qolipi; matn MDT[19])
// ============================================================
const FINAL = MDT[19].final;
const SON = ['nol', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz'];
function Screen19(p) {
  const st = p.stored || {};
  const segs = useMemo(() => {
    const sc = (st.res || []).filter((x) => x && x.correct).length;
    const text = !st.showResult ? MDT[19].v_intro : sc >= 6 ? "Natijangiz saqlangan: sakkizdan " + SON[sc] + ". Dars o'zlashtirilgan, Davom bosing." : "Yaxshi, bir xatoyingizni ko'rib chiqdingiz. Qolgan qizil savollarning ekranlariga ham qayting. Tayyor bo'lgach, Sinovni qayta topshirish tugmasini bosing.";
    return p.review ? [] : [{ id: 'intro', text: voice(text), trigger: 'on_mount' }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [i, setI] = useState(st.i || 0);
  const [res, setRes] = useState(st.res || []);
  const [attempt, setAttempt] = useState(st.attempt || 1);
  const [showResult, setShowResult] = useState(!!st.showResult);
  const q = FINAL[i];
  const picked = res[i] ? res[i].picked : null;
  const score = res.filter((x) => x && x.correct).length;
  const finished = res.filter(Boolean).length === FINAL.length;
  const save = (patch) => p.onAnswer({ type: 'final', i, res, attempt, showResult, score, total: FINAL.length, ...patch });
  const pick = (k) => {
    if (picked !== null) return;
    audio.triggerEvent('option_picked');
    const r = [...res]; r[i] = { picked: k, correct: k === q.c }; setRes(r);
    if (k === q.c) sfx.playCorrect(); else sfx.playWrong();
    const sc = r.filter((x) => x && x.correct).length; save({ res: r, score: sc });
    if (r.filter(Boolean).length === FINAL.length) setTimeout(() => audio.pushOneOff(voice(sc >= 6 ? MDT[19].v_pass : MDT[19].v_fail)), 400);
  };
  const next = () => { if (i < FINAL.length - 1) { setI(i + 1); save({ i: i + 1 }); } else { setShowResult(true); save({ showResult: true }); } };
  const retake = () => { setRes([]); setI(0); setShowResult(false); setAttempt(attempt + 1); save({ res: [], i: 0, showResult: false, attempt: attempt + 1, score: 0 }); };
  return (
    <Stage kicker={t("O'z-sinov", 'Самопроверка')} idx={p.idx} total={p.total} audio={audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={finished && showResult} nextDisabled={!(finished && showResult)} lockHint={!finished ? t('Savollarga javob bering', 'Ответьте на вопросы') : t('Natijani oching', 'Откройте результат')}>
      <div className="mk-body" style={{ gridTemplateColumns: '1fr', maxWidth: 980, width: '100%', margin: '0 auto' }}>
        <div className="mk-say mc" style={{ overflow: 'auto', paddingRight: 4 }}>
          {showResult ? (<>
            <p className="mk-eyebrow">{t("O'z-sinov · natija", 'Самопроверка · результат')}{attempt > 1 ? t(` · ${attempt}-urinish`, ` · попытка ${attempt}`) : ''}</p>
            <h2 className="mk-title mc-q" style={{ fontSize: 'clamp(22px,1.9vw,26px)' }}>{score} / {FINAL.length} — {score >= 6 ? t("dars o'zlashtirildi", 'урок усвоен') : t("yana bir ko'rib chiqing", 'посмотрите ещё раз')}</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {FINAL.map((f, k) => <div key={k} className="mk-card" style={{ display: 'flex', gap: 12, alignItems: 'center', borderColor: res[k] && res[k].correct ? T.green : T.accent }}>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: res[k] && res[k].correct ? T.green : T.accent, minWidth: 22 }}>{res[k] && res[k].correct ? '✓' : '✗'}</span>
                <span style={{ flex: 1, fontSize: 14 }}>{f.q}</span>
                {res[k] && !res[k].correct && p.onGoto && <button className="mk-btn soft sm" onClick={() => p.onGoto(f.s - 1)}>{t(`${f.s}-ekran`, `экран ${f.s}`)}</button>}
              </div>)}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
              {score < 6 && <button className="mk-btn ghost" onClick={retake}>{t('Sinovni qayta topshirish', 'Пройти тест заново')}</button>}
              <span style={{ color: T.ink2, fontSize: 14 }}>{t('Ekranga qaytib «Davom» bossangiz, shu natijaga qaytasiz.', 'Если вернётесь к экрану и нажмёте «Далее», попадёте обратно к этому результату.')}</span>
            </div>
          </>) : (<>
            <p className="mk-eyebrow">{t("O'z-sinov", 'Самопроверка')} · {i + 1} / {FINAL.length} · {t("bitta urinish · to'g'ri:", 'одна попытка · верно:')} {score}</p>
            <h2 className="mk-title mc-q">{q.q}</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {q.o.map((o, k) => { let cls = 'mk-opt'; if (picked !== null) { if (k === q.c) cls += ' ok'; else if (k === picked) cls += ' bad'; else cls += ' off'; } return <button key={k} className={cls} disabled={picked !== null} onClick={() => pick(k)}><span className="l">{String.fromCharCode(65 + k)}</span><span>{o}</span></button>; })}
            </div>
            {picked !== null && <div className="mk-fb" style={{ '--c': picked === q.c ? T.green : T.accent, '--bg': picked === q.c ? '#E3F5EC' : '#FFF0EB' }}><b>{picked === q.c ? t("To'g'ri", 'Верно') : t("Noto'g'ri — to'g'risi yashil", 'Неверно — правильный ответ зелёный')}</b><span>{q.e}</span></div>}
            {picked !== null && <div style={{ marginTop: 14 }}><button className="mk-btn ready" onClick={next}>{i < FINAL.length - 1 ? t('Keyingi savol →', 'Следующий вопрос →') : t("Natijani ko'rish →", 'Посмотреть результат →')}</button></div>}
          </>)}
        </div>
      </div>
    </Stage>
  );
}

// ============================================================
//  20 · Yakun (M13, M14, M30) — rasm ustida 6 band, uyga vazifa, eslatma
// ============================================================
const SUM20 = () => [
  { k: 'b', get h() { return t("Nega intervyu", null); }, t: t("Mahsulotdan oldin intervyu: yopilgan startaplarning eng ko'p sababi — mahsulot kerak bo'lmagan (CB Insights, 2014, 42 %). Maqtov — rost his, lekin fakt emas.", null), pic: { kind: 'maqtov', tray: 'maqtov' } },
  { k: 'c', get h() { return t("Uch darvoza", null); }, t: t("Uch qoida — uch darvoza: uning hayoti, g'oyangiz emas · o'tgan zamon · u gapiradi, javob savolda emas.", null), pic: { kind: 'fakt' } },
  { k: 'd', get h() { return t("Bo'sh savol", null); }, t: t("Bo'sh savol → bo'sh javob: g'oya → maqtov · kelajak → va'da · narx → taxmin · «…to'g'rimi?» → «ha». Voqea savoli → fakt → yozuv.", null), pic: { kind: 'ha', tray: 'ha' } },
  { k: 'e', get h() { return t("Besh savol", null); }, t: t("Besh savol: oxirgi marta · eng qiyini · nega, nima bo'ldi · qanday hal qilishga urindi · nimasi to'g'ri kelmadi. «Odatda» emas — «oxirgi marta».", null), pic: { kind: 'fakt', rows: 5 } },
  { k: 'f', get h() { return t("Chuqurroq", null); }, t: t("Chuqurroq: «nega?» 3–5 marta · uch soniyalik pauza · so'zma-so'z; buzadi: gapni tugatish, javobni aytish, bahslashish, muloyim «ha». AI savollari ham uch darvozadan o'tadi.", null), pic: { kind: 'fakt', rows: 5 } },
  { k: 'g', get h() { return t("Sinf", null); }, t: t("Sinf: 7-Modul 8-dars · 9-Modul 2-dars · 11-Modul 3-dars; o'quvchi so'zi — «muammo», «voqea»; javobni aytmang — «qaysi darvozadan o'tolmadi?»", null), pic: { kind: 'fakt', rows: 5 } },
];
const HW20 = () => [
  [t("3 intervyu, 15–20 daqiqa: besh savol + «nega?»", null), t("og'riq egalari bilan; g'oya oxirigacha aytilmaydi", null)],
  [t("Har intervyudan kamida 3 ta so'zma-so'z gap", null), t('mahsulot.md → ## Intervyular (kim, sana, gaplar)', null)],
  [t('Hukm', null), t("## Hukm: tasdiqlandi · qisman · tasdiqlanmadi + bir gap sabab", null)],
  [t('Topshirish', null), 'git add . && git commit -m "intervyular" && git push → ' + t('repo linki platformadagi uyga vazifaga', null)],
];
const CHEAT20 = `# CustDev — intervyuda haqiqat qanday olinadi (mentor eslatmasi)

## Uch qoida — uch darvoza
1. Suhbatdoshning hayoti haqida, g'oyangiz haqida emas (g'oya intervyu oxirigacha aytilmaydi).
2. O'tgan zamon, kelajak emas («oxirgi marta», «odatda» emas).
3. U gapiradi, siz tinglaysiz — javob savol ichida turmaydi.

## Bo'sh savol → bo'sh javob
| Bo'sh savol | Javob | Voqea savoli o'rniga |
|---|---|---|
| G'oyam sizga yoqdimi? | maqtov | Oxirgi marta qanday bo'lganini aytib bering |
| Shunday bot bo'lsa, ishlatarmidingiz? | va'da | Eng qiyini nima bo'ldi? |
| Bunga qancha to'lagan bo'lardingiz? | taxmin | Hozir buni qanday hal qilyapsiz? |
| …noqulay-a, to'g'rimi? | «ha» | Bunga qancha vaqt yoki pul ketdi? |

## Besh savol (har intervyuning tayanchi)
1. Oxirgi marta bunga qachon duch keldingiz? Qanday bo'lganini aytib bering.
2. Eng qiyini yoki eng yoqimsizi nima bo'ldi?
3. Nega bu qiyin edi? Shu sababli nima bo'ldi?
4. Buni qanday hal qilishga urindingiz?
5. O'sha yo'lning nimasi to'g'ri kelmadi?

## Chuqurroq
- «Nega?» — xotirjam, 3–5 marta; haqiqiy og'riq ko'pincha uchinchisida.
- Pauza 3 soniya — odam o'zi davom etadi. «Batafsilroq aytib bering».
- So'zma-so'z yozing: son va oqibat yo'qolmasin.
- Buzadi: gapni tugatib qo'yish · to'g'ri javobni aytish · bahslashish · muloyim «ha»dan tinchlanish.

## AI'ga topshiriq (qolip)
CustDev intervyusi uchun savollar yoz. Suhbatdosh — … . Mavzu: … . Uch qoidaga amal qil: 1) hayoti haqida so'ra, g'oyamni aytma; 2) faqat bo'lib o'tgan voqealar; 3) savol javobni aytib qo'ymasin. 7 ta savol yoz.
→ Baribir har savolni uch darvozadan o'tkazing.

## Sinfga tayyorgarlik
- 7-Modul 8-dars «Botingizni ishlatgan odamdan nimani so'raysiz?» · 9-Modul 2-dars «Besh odamdan nimani bilib olasiz?» · 11-Modul 3-dars «Ikki g'oyadan qaysi biri odamlarga kerak?»
- O'quvchi so'zi: og'riq → muammo · fakt → voqea.
- Javobni aytmang — «bu savol qaysi darvozadan o'tolmadi?» deb so'rang.

## O'z uyga vazifangiz
3 haqiqiy intervyu (15–20 daq.) · har biridan ≥ 3 so'zma-so'z gap · hukm (tasdiqlandi / qisman / tasdiqlanmadi) · mahsulot.md → GitHub → link platformadagi uyga vazifaga.

## O'qish uchun
Rob Fitzpatrick, «The Mom Test» (2013; ruschasi «Спроси маму») · Y Combinator, «How to Talk to Users» (Eric Migicovsky).
`;
function Screen20(p) {
  const completeLesson = useNextLessonAccess();
  const once = useRef(false);
  useEffect(() => { if (once.current) return; once.current = true; completeLesson().catch(() => {}); }, [completeLesson]);
  const passed = (p.testScore || 0) >= 6;
  const segments = useMemo(() => MDT[20].seg.map(([id, key, text], i) => sg(id, i === 0 && !passed ? t("Dars oxiriga yetdingiz — sinovni <b>qayta topshirishni</b> maslahat beraman", null) : key, i === 0 && !passed ? MDT[20].alt_a : text)), [passed]);
  const b = useBeats(segments, p.review);
  const id = b.seg.id;
  const phase = id === 'h' ? 'hw' : id === 'i' ? 'note' : 'sum';
  const shown = Math.max(0, Math.min(6, b.beat));
  const cur = SUM20()[Math.max(0, shown - 1)];
  const B = BQ(), V = VQ();
  const pic = shown ? cur.pic : { kind: 'fakt', rows: 3 };
  const sheet = CHEAT20;
  const download = () => { try { const bl = new Blob([sheet], { type: 'text/markdown' }); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'custdev-mentor-eslatma.md'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); } catch (e) {} };
  return (
    <Stage kicker={t('Yakun', 'Итог')} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onFinish} onRestart={p.onRestart} nextReady={b.done} nextDisabled={!b.done} nextLabel={t('Darsni yakunlash', 'Завершить урок')} lockHint={t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say title={passed ? t('Barakalla! Endi siz bilasiz', 'Отлично! Теперь вы знаете') : t('Endi siz bilasiz', 'Теперь вы знаете')} segments={segments} beat={b.beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          {phase === 'sum' && (<>
            <IntervyuMashina q={pic.kind === 'fakt' ? V[2].q : pic.kind === 'ha' ? B.ha.q : B.maqtov.q} a={pic.kind === 'fakt' ? V[2].a : pic.kind === 'ha' ? B.ha.a : B.maqtov.a} kind={pic.kind} gates={gatesFor(pic.kind)} trays={pic.tray ? { [pic.tray]: (pic.tray === 'ha' ? B.ha : B.maqtov).a } : {}} rows={V.slice(0, pic.rows || 0).map((x) => x.a)} hot={pic.tray ? 'tray:' + pic.tray : pic.rows ? 'row:' + (pic.rows - 1) : null} max={0.9} />
            <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(6,minmax(0,1fr))' }}>{SUM20().map((it, i) => <div key={it.k} className={i === shown - 1 ? 'hl' : i < shown ? '' : 'dim'}><b>0{i + 1}{i < shown - 1 ? ' ✓' : ''}</b>{it.h}</div>)}</div>
            {shown ? <div key={shown} className="mk-light" style={{ padding: '10px 14px', marginTop: 8, fontSize: 14.5, lineHeight: 1.45, animation: 'mk-up .45s ease both' }}>{cur.t}</div> : null}
          </>)}
          {phase === 'hw' && <div className="mk-light" style={{ padding: 16, animation: 'mk-up .45s ease both' }}>
            <div className="mk-tag" style={{ color: T.accent }}>{t('Uyga vazifa · 1,5–2 soat (intervyular)', 'Домашнее задание · 1,5–2 часа (интервью)')}</div>
            <div style={{ display: 'grid', gap: 8 }}>{HW20().map((h, i) => <div key={i} className="mk-step" style={{ animation: `mk-up .4s ${i * 0.12}s ease both` }}><span style={{ fontFamily: MONO, fontWeight: 700, color: T.accent, minWidth: 20 }}>{i + 1}</span><div className="t"><b style={{ marginBottom: 2 }}>{h[0]}</b><div style={{ fontSize: 14, color: T.ink2 }}>{h[1]}</div></div></div>)}</div>
            <div className="mk-rule" style={{ marginTop: 12 }}><b>{t('Tekshiruvchi qaraydi:', 'Проверяющий смотрит:')}</b>{t(" 3 intervyu · har birida ≥ 3 so'zma-so'z gap · savollarda g'oya va kelajak yo'q · hukm sababi bilan.", null)}</div>
          </div>}
          {phase === 'note' && <div className="mk-light" style={{ padding: 14, animation: 'mk-up .45s ease both' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div className="mk-tag" style={{ margin: 0 }}>{t('Mentor eslatmasi · 1 sahifa', 'Памятка ментора · 1 страница')}</div>
              <div style={{ display: 'flex', gap: 8 }}><CopyBtn text={sheet} /><button className="mk-copy" onClick={download}>{t('yuklab olish (.md)', 'скачать (.md)')}</button></div>
            </div>
            <pre style={{ margin: '10px 0 0', font: `12px/1.5 ${MONO}`, whiteSpace: 'pre-wrap', color: T.ink2, maxHeight: 300, overflow: 'auto' }}>{sheet}</pre>
            <div className="mk-card" style={{ marginTop: 10, borderColor: T.accent }}><h5 style={{ color: T.accent }}>{t('Kursdagi keyingi mentor darsi', 'Следующий урок для менторов')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{t('JTBD — odam mahsulotni qaysi ishga yollaydi', 'JTBD — на какую работу человек нанимает продукт')}</div><div style={{ fontSize: 13.5, color: T.ink2 }}>{t("Intervyudagi faktlardan odam mahsulotni qaysi ishga «yollashi»ni topasiz", 'Из фактов интервью найдёте, на какую «работу» человек нанимает продукт')}</div></div>
          </div>}
        </div>
      </div>
    </Stage>
  );
}
