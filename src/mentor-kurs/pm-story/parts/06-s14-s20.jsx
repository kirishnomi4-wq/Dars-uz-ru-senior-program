
// ============================================================
//  14–15 · AI bosqichi — Gemini HTML'i kelguncha joy (M56/M59; HTML lokal render qilinib suratga olinadi)
// ============================================================
const P14 = ["Ota-onalar uchun farzandining haftalik natijalari sahifasini HTML'da yasab ber. Bitta fayl bo'lsin.",
  "Ota-onalar uchun farzandining haftalik natijalari sahifasini HTML'da yasab ber, bitta fayl. Story: guruhdagi o'quvchining ota-onasi sifatida men farzandimning haftasini bitta link bilan ochmoqchiman, toki uning o'qishi haqida xotirjam bo'lay. Qabul mezonlari: 1) ichida davomat, topshirilgan vazifalar va ishga link bor; 2) parol so'ramaydi; 3) telefonda gorizontal aylantirishsiz o'qiladi; 4) hafta ma'lumoti bo'lmasa, «bu hafta mashg'ulot bo'lmadi, mentor siz bilan bog'lanadi» degan yozuv chiqadi; 5) ma'lumotni sahifa boshidagi bitta JavaScript obyektidan oladi."];
function Screen14(p) { return <PmAiWait p={p} kicker={t('5-bosqich · AI', '5-й этап · AI')} title={t("Bitta story ikki AI'ga: biri mezonsiz, biri besh mezon bilan. Ikkala ekranni mezonlar bo'yicha qabul qilamiz", 'Одна story двум AI: без критериев и с пятью критериями. Принимаем оба экрана по критериям')} prompts={P14} />; }
function Screen15(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Ikkinchi ekranda beshta mezondan qaysi biri bajarilmadi? O'sha qatorni bosing", 'Какой из пяти критериев не выполнен на втором экране? Нажмите на эту строку')} prompts={P14} />; }

// ============================================================
//  16 · Amaliyot 2 — kartangizda uchta story va mezonlar (isbot — asosiy story'dagi mezonlar soni 4–6)
// ============================================================
const S16 = mkS(16, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const PROOF16 = {
  get label() { return t("Asosiy story'dagi mezonlar soni", 'Сколько критериев в основной story'); },
  get placeholder() { return t('nechta mezon yozdingiz?', 'сколько критериев написали?'); },
  check: (v) => (/^\s*[4-6]\s*$/.test(v) ? true : t("Asosiy story'ga 4–6 mezon — kam bo'lsa qo'shing, ko'p bo'lsa story'ni bo'ling.", 'Для основной story 4–6 критериев — мало — добавьте, много — разделите story.')),
};
function Screen16(p) {
  const m = MDT[16];
  return <PmPractice p={p} S={S16} steps={m.steps} trouble={m.trouble} proof={PROOF16} />;
}

// ============================================================
//  17 · Sinfga tayyorgarlik — uch o'quvchi darsi (App.jsx: m3-02, m3-10 → 4-Modul; m6-02 → 8-Modul)
// ============================================================
const S17 = mkS(17);
const L17 = () => [
  { lv: t('4-Modul · 2-dars', '4-й модуль · урок 2'), h: t('User Story: kim va nima uchun?', 'User Story: кто и зачем?'), n: 'm3-02', li: [t('«Men [kim] sifatida …»; hikoyada natija shart', '«Я как [кто] …»; в истории обязателен результат')] },
  { lv: t('4-Modul · 11-dars', '4-й модуль · урок 11'), h: t('Qachon «tayyor» deb ayta olamiz?', 'Когда можно сказать «готово»?'), n: 'm3-10', li: [t('ishni qabul qilish shartlari', 'условия приёмки работы')] },
  { lv: t('8-Modul · 2-dars', '8-й модуль · урок 2'), h: t('Bitta gapni uch kishi bir xil tushunadimi?', 'Поймут ли трое одну фразу одинаково?'), n: 'm6-02', li: [t("kod yozishdan oldin — bitta varaq, to'rt katak", 'до кода — один лист, четыре клетки')] },
];
const W17 = () => [['User Story', t('hikoya', 'история')], [t('qabul mezonlari', 'критерии приёмки'), t('qabul shartlari', 'условия приёмки')], [t('chekka holat', 'крайний случай'), t("«ma'lumot bo'lmasa?»", '«а если данных нет?»')]];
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
  [t('Natija harakatni takrorlaydi («toki sahifa bo\'lsin»)', 'Результат повторяет действие («чтобы была страница»)'), t('Bu bilan kimning hayotida nima o\'zgaradi?', 'Что от этого изменится в чьей-то жизни?')],
  [t('Rol — «foydalanuvchi»', 'Роль — «пользователь»'), t('Aniq kim?', 'Кто конкретно?')],
  [t('Shartda «chiroyli», «qulay»', 'В условии «красиво», «удобно»'), t('Ikki kishi bahslasha oladimi?', 'Могут ли двое об этом спорить?')],
  [t("Chekka holat yo'q", 'Нет крайнего случая'), t("Ma'lumot bo'lmasa nima bo'ladi?", 'А что будет, если данных нет?')],
];
const QA18 = () => [
  [t('«Mezonni ishdan keyin yozsam-chi?»', '«А если написать критерии после работы?»'), t("Unda u bo'lgan narsaga moslashadi va hech narsani tekshirmaydi.", 'Тогда они подстроятся под сделанное и ничего не проверят.')],
  [t('«Dizaynni qayerga yozamiz?»', '«Куда писать дизайн?»'), t("Story va mezonlarda emas; dizayn — natija, talab emas.", 'Не в story и не в критерии; дизайн — результат, а не требование.')],
  [t("«AI'ga story yozish shartmi?»", '«Обязательно писать story для AI?»'), t("AI so'ramaydi, o'zi to'qiydi; story va mezonlar — uning yagona aniq yo'riqnomasi.", 'AI не спрашивает, а додумывает; story и критерии — его единственная точная инструкция.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3] : null;
    return <>
      <div className="pm-err">{E18().map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[0]}</b><span className="s">«{e[1]}»</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol
// ============================================================
const FINAL = MDT[19].final;
function Screen19(p) { return <PmFinal p={p} n={19} />; }

// ============================================================
//  20 · Yakun
// ============================================================
const BANDS20 = () => [
  { h: t('Tuzoq №3', 'Ловушка №3'), t: t("Fikr hali talab emas; agent so'ramaydi — to'qiydi.", 'Мысль — ещё не требование; агент не спрашивает — додумывает.') },
  { h: 'Story', t: t("Aniq rol, harakat va «toki» — odam hayotidagi qiymat.", 'Конкретная роль, действие и «чтобы» — ценность в жизни человека.') },
  { h: t("Ish va story'lar", 'Работа и story'), t: t("Ish bitta (og'riq darajasi), story'lar ko'p (tizim darajasi).", 'Работа одна (уровень боли), story много (уровень системы).') },
  { h: t('Mezonlar', 'Критерии'), t: t("Ishdan oldin · ha yoki yo'q · chekka holat; Given / When / Then.", 'До работы · да или нет · крайний случай; Given / When / Then.') },
  { h: t("Qo'shni testi", 'Тест соседа'), t: t("Savolsiz qabul qilinsa — tayyor; har savol — yangi mezon. Dizayn — natija, talab emas.", 'Принято без вопросов — готово; каждый вопрос — новый критерий. Дизайн — результат, а не требование.') },
  { h: t('Sinf', 'Класс'), t: t("«Hikoya», «qabul shartlari»; «buni ikki xil tushunsa bo'ladimi?»", '«История», «условия приёмки»; «можно ли это понять двумя способами?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 40–60 daqiqa', 'Домашнее задание · 40–60 минут'),
  rows: [
    [t('AI ekran yig\'adi', 'AI собирает экран'), t('asosiy story va mezonlarni AI agentga bering — bitta ekran', 'отдайте основную story и критерии AI-агенту — один экран')],
    [t('Qabul', 'Приёмка'), t("har mezon: «ha / yo'q»", 'каждый критерий: «да / нет»')],
    [t("«Yo'q» sababi", 'Причина «нет»'), t("nima yetishmadi — mezonmi yoki agentmi", 'чего не хватило — критерия или агента')],
    [t('Topshirish', 'Сдача'), t('skrinshot va jadval kartaga → git push → link platformaga', 'скриншот и таблица в карточку → git push → ссылка на платформу')],
  ],
});
const CHECK20 = () => t("3 story, har birida aniq rol va «toki» · asosiysida 4–6 mezon, bittasi chekka holat · AI ekrani mezonlar bo'yicha qabul jadvali bilan", '3 story, в каждой конкретная роль и «чтобы» · у основной 4–6 критериев, один — крайний случай · экран AI с таблицей приёмки по критериям');
const CHEAT20 = `# User Story va qabul mezonlari (mentor eslatmasi)

## Uchinchi tuzoq
«Men aniq tushuntirdim» — rasm faqat sizning boshingizda. Agent qayta so'ramaydi, bo'sh joyni o'zi to'ldiradi.
Talab — ikki xil tushunib bo'lmaydigan gap.

## User Story
[rol] sifatida men [harakat] xohlayman, toki [qiymat].
Jonli: Guruh mentori sifatida men juma kuni hisobot o'zi ketishini xohlayman, toki kechqurun qo'lda yig'masdan dam olay.
O'lik: Foydalanuvchi sifatida men eksport tugmasini xohlayman, toki eksport bo'lsin.
Eng muhimi — «toki»: odam hayotidagi qiymat.

## Ish va story
Ish — og'riq darajasi, bitta, yillar yashaydi. Story — tizim darajasi, ko'p.

## Qabul mezonlari — uch qoida
1. Ishdan oldin yoziladi. 2. «Ha» yoki «yo'q» bilan tekshiriladi («qulay», «chiroyli», «tez» — mezon emas). 3. Chekka holat bor.
Given (berilgan) … When (qachon) … Then (unda) …
Namuna: Berilgan — bu haftada mashg'ulot yo'q · Qachon — juma 18:00 · Unda — xat ketmaydi, mentor bildirishnoma ko'radi.

## Qo'shni testi
Hamkasb shu mezonlar bo'yicha bitta ham savol bermasdan qabul qila oladimi? Har savol — yangi mezon («Toshkent vaqti bilan»).

## AI'ga topshiriq (qolip)
… sahifasini yasab ber. Story: … . Qabul mezonlari: 1) … 2) … 3) … 4) chekka holat … 5) … .
→ Natijani faqat mezonlar bo'yicha «ha / yo'q» bilan qabul qiling.

## Sinfga tayyorgarlik
- 4-Modul 2-dars «User Story: kim va nima uchun?» · 4-Modul 11-dars «Qachon «tayyor» deb ayta olamiz?» · 8-Modul 2-dars «Bitta gapni uch kishi bir xil tushunadimi?»
- O'quvchi so'zlari: hikoya · qabul shartlari.
- Javobni aytmang — «buni ikki xil tushunsa bo'ladimi?» deb so'rang.
`;
const NEXT20 = () => ({ t: t('PRD — bir sahifa, agentga tayyor topshiriq', 'PRD — одна страница, готовое задание для агента'), d: t("story'lar, «nima qilmaymiz» va metrika bitta varaqda", 'story, «что не делаем» и метрика на одном листе') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="story-mezonlar-eslatma.md" next={NEXT20()}
    picture={(k) => (k === 1 ? <Phones st={{ table: 'on', chart: 'on', feed: 'on', light: 'on' }} max={0.8} /> : k === 2 || k === 3 ? <Story parts={STORY_MENTOR()} hot={2} /> : <Phones st={{ table: 'out', chart: 'out', feed: 'win', light: 'out' }} max={0.8} />)} />;
}
