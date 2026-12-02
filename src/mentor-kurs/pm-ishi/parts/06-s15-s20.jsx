
// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59: javob o'ylab topilmaydi; darsga chiqmaydi)
// ============================================================
const P15 = ["Bolalar uchun dasturlash o'quv markazida o'quvchilar kursni oxirigacha tugatishi uchun 5 ta g'oya ber.",
  "Bolalar uchun dasturlash o'quv markazida maqsad: o'quvchilar kursni oxirigacha tugatsin. Maqsad daraxti: tugatish ← oydan oyga o'tish ← (darsga faol kelish, ota-ona natijani ko'rishi) ← (qiziq bo'lsin, tushunarli bo'lsin, natija ko'rinsin). 5 ta g'oya ber. Har biri uchun yoz: daraxtning qaysi shoxiga tegadi, qaysi sonni siljitadi (kimlardan qanchasi), qaysi og'riqni yechadi."];
function Screen15(p) { return <PmAiWait p={p} kicker={t("5-bosqich · AI g'oyalari", '5-й этап · Идеи AI')} title={t("AI «kursni tugatish»ni oshirish uchun g'oyalar beradi. Har biri daraxtning qaysi soniga tegadi?", 'AI даёт идеи, как повысить «доходимость до конца». К какому числу дерева относится каждая?')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini ro'yxatidagi qaysi g'oyaning daraxtda yo'li yo'q? O'sha qatorni bosing", 'У какой идеи из списка Gemini нет пути по дереву? Нажмите на эту строку')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda maqsad daraxti (isbot — maqsad soni kasr bilan)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const RE17 = /(ulush|foiz|%|soni|nechta|qanchasi|dan\b)/i;
const PROOF17 = {
  get label() { return t('Maqsadingizning soni', 'Число вашей цели'); },
  get placeholder() { return t('kimlardan qanchasi — bir gapda', 'сколько из кого — одной фразой'); },
  check: (v) => {
    if (v.split(/\s+/).filter(Boolean).length < 4 || !RE17.test(v)) return t("Son kasr bo'lsin: kimlardan qanchasi (masalan, «hisobot olgan oilalardan keyingi oyga to'laganlar ulushi»).", 'Число — дробью: сколько из кого (например, «доля семей с отчётом, оплативших следующий месяц»).');
    return true;
  },
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — ikki o'quvchi darsi, to'rt xato, savollar (App.jsx: m1-02 → 2-Modul, m2-07 → 3-Modul)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('2-Modul · 2-dars', '2-й модуль · урок 2'), h: t('Kim mening foydalanuvchim?', 'Кто мой пользователь?'), n: t('18 ekran · m1-02', '18 экранов · m1-02'), li: [t('sayt aniq odamlar uchun ochiladi', 'сайт открывается для конкретных людей'), t("«hamma uchun» — hech kim uchun; birinchi savol — KIM", '«для всех» — ни для кого; первый вопрос — КТО')] },
  { lv: t('3-Modul · 8-dars', '3-й модуль · урок 8'), h: t("Dekompozitsiya — ochilish ro'yxati", 'Декомпозиция — список к открытию'), n: t('18 ekran · m2-07', '18 экранов · m2-07'), li: [t("katta rejani bo'laklash", 'разбить большой план'), t('birinchi versiyaga nima kiradi — va nega aynan uchta', 'что входит в первую версию — и почему именно три')] },
];
const E18 = () => [
  [t("«Hamma uchun»", '«Для всех»'), t('foydalanuvchi aniq emas', 'пользователь не определён'), t('Bitta aniq odamni ayting', 'Назовите одного конкретного человека')],
  [t("Ro'yxatga hammasini yozadi", 'Пишет в список всё'), t('birinchi versiya katta', 'первая версия огромная'), t('Birinchi versiyaga nima kirmaydi?', 'Что не войдёт в первую версию?')],
  [t("Sonsiz maqsad: «ko'p odam ishlatsin»", 'Цель без числа: «пусть пользуются многие»'), t("tugunda son yo'q", 'в узле нет числа'), t('Kimlardan qanchasi?', 'Сколько из кого?')],
  [t("Bezak vidjet: «chiroyli bo'lsin»", 'Виджет-украшение: «чтобы красиво»'), t("daraxtda yo'li yo'q", 'нет пути по дереву'), t('Qaysi shox va qaysi son?', 'Какая ветка и какое число?')],
];
const QA18 = () => [
  [t('«PM dasturchimi?»', '«PM — это программист?»'), t("Yo'q: PM nima va nega qurishni hal qiladi, dasturchi qanday quradi; kichik jamoada bitta odam ikkalasini qiladi.", 'Нет: PM решает, что и зачем строить, программист — как; в маленькой команде один человек делает оба.')],
  [t('«Nega birinchi versiya kichik?»', '«Почему первая версия маленькая?»'), t('Tezroq tekshirish uchun: gipoteza haftalarda emas, kunlarda tekshiriladi.', 'Чтобы быстрее проверить: гипотеза проверяется за дни, а не недели.')],
  [t('«Daraxtni kim chizadi?»', '«Кто рисует дерево?»'), t('Jamoa birga; PM uni yangilab turadi.', 'Команда вместе; PM его обновляет.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => <>
    <div className="pm-cards3" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>{L18().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 2 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 2 ? <div className="pm-err" style={{ marginTop: 10 }}>{E18().map((e, i) => <div key={i} className={beat === 2 ? 'on' : ''}><b>{e[0]}</b><span className="w">{e[1]}</span><span className="s">«{e[2]}»</span></div>)}</div> : null}
    {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
  </>} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol (umumiy PmFinal; matn MDT[19])
// ============================================================
const FINAL = MDT[19].final;
function Screen19(p) { return <PmFinal p={p} n={19} />; }

// ============================================================
//  20 · Yakun — oltita band daraxt ustida, uyga vazifa, eslatma (.md)
// ============================================================
const BANDS20 = () => [
  { h: t('Qavatlar', 'Этажи'), t: t("Katta maqsad qavatlarga bo'linadi; har qavatda kichikroq va tezroq ko'rinadigan son.", 'Большая цель делится на этажи; на каждом — число поменьше и побыстрее.') },
  { h: t("Pastdan o'qish", 'Чтение снизу'), t: t("Daraxt pastdan o'qiladi: vidjet → qiziq yoki tushunarli → keldi → davom etdi → oxirigacha yetdi.", 'Дерево читается снизу: виджет → интересно или понятно → пришёл → продлил → дошёл до конца.') },
  { h: t('Vidjetlar', 'Виджеты'), t: t("Platformadagi har vidjet — bitta og'riq va bitta son; hech biri chiroy uchun emas.", 'Каждый виджет платформы — одна боль и одно число; ни один не для красоты.') },
  { h: t('Avval son', 'Сначала число'), t: t("Sonsiz daraxt — ro'yxat; birinchi ish — eng zaif qavatni topish.", 'Дерево без чисел — список; первое дело — найти самый слабый этаж.') },
  { h: t('PM va sikl', 'PM и цикл'), t: t('PM: nima va nega; qanday — muhandislar. Sikl: gipoteza → tajriba → xulosa, son bilan.', 'PM: что и зачем; как — инженеры. Цикл: гипотеза → эксперимент → выводы, по числу.') },
  { h: t('Sinf', 'Класс'), t: t("2-Modul 2-dars, 3-Modul 8-dars; «hamma uchun» emas — aniq odam; «bu qaysi sonni siljitadi?»", '2-й модуль, урок 2; 3-й модуль, урок 8; не «для всех» — конкретный человек; «какое число это сдвигает?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 30–40 daqiqa', 'Домашнее задание · 30–40 минут'),
  rows: [
    [t('Maqsad daraxti', 'Дерево целей'), t("mahsulot.md → ## Maqsad daraxti: maqsad, son, oraliq son, mahsulot", 'mahsulot.md → ## Maqsad daraxti: цель, число, промежуточное число, продукт')],
    [t('Gipoteza', 'Гипотеза'), t("## Gipoteza: «agar …, unda … dan … ga, chunki …» + qanday tajriba bilan tekshirasiz", '## Gipoteza: «если …, то … с … до …, потому что …» + каким экспериментом проверите')],
    [t('Bitta vidjetning yo\'li', 'Путь одного виджета'), t("platformadagi beshta vidjetdan bittasi: daraxtda tepagacha yo'li", 'один из пяти виджетов платформы: путь по дереву до вершины')],
    [t('Topshirish', 'Сдача'), t('git push → repo linki platformadagi uyga vazifaga', 'git push → ссылку на репозиторий — в домашнее задание на платформе')],
  ],
});
const CHECK20 = () => t("daraxtda har qavatda son (kimlardan qanchasi) · gipotezada A va B · vidjet yo'li tepagacha uzilmagan", 'на каждом этаже дерева число (сколько из кого) · в гипотезе есть A и B · путь виджета до вершины без разрывов');
const CHEAT20 = `# PM ishi: maqsaddan mahsulotgacha (mentor eslatmasi)

## Markaz daraxti (1-manba)
O'quvchi o'qishni oxirigacha tugatadi — oxirigacha yetganlar ulushi
└ Oydan oyga o'tadi — qayta to'lov · ketib qolish
  ├ Darslarga faol keladi — davomat
  │ ├ Qiziq bo'lsin: koin · reyting · streyk · ivent · Kahoot
  │ └ Tushunarli bo'lsin: AI yordamchi · support'ga yozilish · Telegram AI bot · dars analitikasi · mentor ko'rsatkichlari
  └ Ota-ona natijani ko'radi — o'z vaqtida to'lov
    └ Natija ko'rinsin: Farzandim bot · Demo Day · haftalik hisobot · kurator qo'ng'irog'i · yo'l xaritasi

## Pastdan o'qish
vidjet ishladi → qiziq / tushunarli → darsga keldi → ota-ona davom ettirdi → oxirigacha yetdi.
Vidjetni avval o'zidan bir qavat yuqoridagi son bilan tekshiring.

## Avval son
Sonsiz daraxt — ro'yxat. Birinchi ish — qaysi qavatda son eng past, shuni topish; yechim o'sha qavatdan.

## PM'ning uch savoli
NIMA — nima quramiz va nimani qurmaymiz · NEGA — qaysi og'riq, qaysi son · QANDAY — muhandislar.
PM boshliq emas: noaniqlikni olib tashlaydi (foydalanuvchi · biznes · texnologiya).

## Sikl
Gipoteza → tajriba → xulosa (son bilan) → yangi gipoteza. Farq yo'q ham natija.

## AI'ga topshiriq (qolip)
Maqsad: … . Maqsad daraxti: … ← … ← … . 5 ta g'oya ber. Har biri uchun yoz: qaysi shoxga tegadi, qaysi sonni siljitadi (kimlardan qanchasi), qaysi og'riqni yechadi.

## Sinfga tayyorgarlik
- 2-Modul 2-dars «Kim mening foydalanuvchim?» · 3-Modul 8-dars «Dekompozitsiya — ochilish ro'yxati»
- To'rt xato: «hamma uchun» · hammasi ro'yxatda · sonsiz maqsad · bezak vidjet.
- Javobni aytmang — «bu qaysi sonni siljitadi?» deb so'rang.

## O'qish uchun
Eric Ries, «The Lean Startup».
`;
const NEXT20 = () => ({ t: t('CustDev — intervyuda haqiqat qanday olinadi', 'CustDev — как получить правду на интервью'), d: t("daraxtdagi og'riq haqiqiymi — odamlarning o'zidan qanday bilasiz", 'настоящая ли боль в дереве — как узнать у самих людей') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="pm-ishi-eslatma.md" next={NEXT20()}
    picture={(k) => {
      const STK = LEAVES().qiz[2];
      if (k === 1) return <Tree hot={['top', 'oy', 'dars', 'ota']} leaves={false} max={0.82} />;
      if (k === 2) return <Tree path={['qiz', 'dars', 'oy', 'top']} leafOk={[STK]} max={0.82} />;
      if (k === 3) return <Tree hot={['qiz', 'tush', 'nat']} max={0.82} />;
      if (k === 4) return <Tree nom ask max={0.82} />;
      return <Tree max={0.82} />;
    }} />;
}
