
// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59)
// ============================================================
const P15 = ["Uchta funksiya uchun RICE hisoblab ber: ota-onalarga haftalik dayjest, ota-onalar uchun FAQ sahifasi, ota-onalar uchun Telegram bot. O'quv markazida 200 ta oila bor.",
  "Uchta funksiya uchun RICE hisoblab ber: ota-onalarga haftalik dayjest, FAQ sahifasi, Telegram bot. Ma'lumotlar: markazda 200 ta oila; intervyuda 4 mentordan 3 tasi kechki shaxsiy xabarlarni aytgan; bot haqida hech kim gapirmagan; FAQ haqida ham. Har son uchun manbasini yoz: berilgan ma'lumot, intervyu yoki taxmin. Taxmin bo'lsa, ishonchni 50% dan oshirma."];
function Screen15(p) { return <PmAiWait p={p} kicker={t('6-bosqich · AI', '6-й этап · AI')} title={t('AI uchta funksiyaga RICE ballini bir zumda beradi. Har sonning manbasi bormi?', 'AI мгновенно даёт RICE трём функциям. У каждого числа есть источник?')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini jadvalidagi qaysi son manbasiz? O'sha qatorni bosing", 'Какое число в таблице Gemini без источника? Нажмите на эту строку')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda matritsa, RICE va yo'l xaritasi (isbot — top-1 ball)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const PROOF17 = {
  get label() { return t('Top-1 funksiyangizning RICE bali', 'Балл RICE вашей функции №1'); },
  get placeholder() { return t('kalkulyatordagi kabi — faqat son', 'как в калькуляторе — только число'); },
  check: (v) => (/^\s*\d+([.,]\d+)?\s*$/.test(v) ? true : t('Faqat son yozing — kalkulyatordagi kabi.', 'Только число — как в калькуляторе.')),
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — to'rt o'quvchi darsi (App.jsx: m3-05 → 4-M 6; m9-02 → 11-M 2; m6-12 → 8-M 12; m9-06 → 11-M 6)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('4-Modul · 6-dars', '4-й модуль · урок 6'), h: t('Qaysi ishni birinchi qilasiz?', 'Что сделаете первым?'), n: 'm3-05', li: [t("nechta odam so'raydi va qancha vaqt oladi", 'сколько людей просят и сколько времени займёт')] },
  { lv: t('11-Modul · 2-dars', '11-й модуль · урок 2'), h: t("Beshta g'oyadan qaysi uchtasi qoladi?", 'Какие три из пяти идей останутся?'), n: 'm9-02', li: [t('saralash va RICE bahosi', 'отбор и оценка RICE')] },
  { lv: t('8-Modul · 12-dars', '8-й модуль · урок 12'), h: t('Bugun qaysi ish boshlanadi?', 'Какая работа начинается сегодня?'), n: 'm6-12', li: [t('hozir, uch oydan keyin, olti oydan keyin', 'сейчас, через три месяца, через шесть')] },
  { lv: t('11-Modul · 6-dars', '11-й модуль · урок 6'), h: t('Bitiruvgacha nimani qachon qurasiz?', 'Что и когда построите до выпуска?'), n: 'm9-06', li: [t("RICE bo'yicha yo'l xaritasi", 'дорожная карта по RICE')] },
];
const E18 = () => [
  [t('«Eng qiziq»ini birinchi qo\'yadi', 'Ставит «самое интересное» первым'), t("Nechta odam so'raydi va qancha vaqt oladi?", 'Сколько людей просят и сколько времени займёт?')],
  [t("RICE'da sonni o'ylab topadi", 'Выдумывает числа в RICE'), t('Bu son qayerdan?', 'Откуда это число?')],
  [t("Yo'l xaritasiga sana qo'yadi", 'Ставит даты в дорожную карту'), t('Sanani nima tasdiqlaydi? Avval mezon', 'Что подтверждает дату? Сначала критерий')],
  [t('Ballni qaror deb biladi', 'Считает балл решением'), t('Bu muammoga tegadimi?', 'Это касается проблемы?')],
];
const QA18 = () => [
  [t("«RICE'ni har doim hisoblash shartmi?»", '«RICE считать всегда обязательно?»'), t('Yo\'q: kam funksiyada matritsa yetadi.', 'Нет: при малом числе функций хватает матрицы.')],
  [t("«Ta'sirni qanday aniq bilaman?»", '«Как точно узнать влияние?»'), t("Aniq bilmaysiz — shuning uchun ishonch bor; intervyu ko'tarsa, ishonch o'sadi.", 'Точно — никак, поэтому и есть уверенность; интервью её поднимают.')],
  [t('«Keyinroq ustunidagilar qachon chiqadi?»', '«Когда выйдет колонка «Позже»?»'), t("Ehtimol hech qachon; har sikldan keyin qayta qaraladi.", 'Возможно, никогда; пересматривается после каждого цикла.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 0 ? [0] : beat === 1 ? [1, 3] : beat === 2 ? [2] : [0, 1, 2, 3];
    return <>
      <div className="pm-cards3" style={{ gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>{L18().map((c, i) => <div key={i} className={beat >= 3 ? '' : on.includes(i) ? 'on' : 'dim'}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      {beat >= 3 ? <>
        <div className="pm-err" style={{ marginTop: 10 }}>{E18().map((e, i) => <div key={i}><b>{e[0]}</b><span className="s">«{e[1]}»</span></div>)}</div>
        <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div>
      </> : null}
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
  { h: t('Usul bilan', 'Инструментом'), t: t('Navbatni usul belgilaydi: bahs did haqida emas, fakt haqida.', 'Очередь задаёт инструмент: спор не о вкусах, а о фактах.') },
  { h: t('Matritsa', 'Матрица'), t: t("Tez yutuq · katta garov · mayda ish · vaqt tuzog'i.", 'Быстрая победа · большая ставка · мелочь · ловушка времени.') },
  { h: 'RICE', t: t("R × I × C ÷ E; dayjest 160 · FAQ 100 · bot 37,5.", 'R × I × C ÷ E; дайджест 160 · FAQ 100 · бот 37,5.') },
  { h: t('Ishonch', 'Уверенность'), t: t('100 — o\'lchov, 80 — takror, 50 — taxmin; ball — signal, qaror emas.', '100 — измерение, 80 — повтор, 50 — догадка; балл — сигнал, а не решение.') },
  { h: t("Yo'l xaritasi", 'Дорожная карта'), t: t("Hozir · keyin · keyinroq; sana yo'q, mezon bor.", 'Сейчас · потом · позже; дат нет, критерии есть.') },
  { h: t('Sinf', 'Класс'), t: t("4-, 8-, 11-Modul darslari; «bu son qayerdan?»", 'Уроки 4-го, 8-го, 11-го модулей; «откуда это число?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 40–60 daqiqa', 'Домашнее задание · 40–60 минут'),
  rows: [
    [t('Og\'riq egasi tartiblaydi', 'Владелец боли ранжирует'), t("ro'yxatni bitta og'riq egasiga ko'rsating — muhimlik bo'yicha tartiblasin", 'покажите список одному владельцу боли — пусть расставит по важности')],
    [t('«Nima yetishmayapti?»', '«Чего не хватает?»'), t("shu savolni bering; javobni so'zma-so'z yozing", 'задайте этот вопрос; ответ запишите дословно')],
    [t('RICE ishonchi', 'Уверенность в RICE'), t("natijani ## RICE dagi ishonch va manbaga qo'shing", 'добавьте результат в уверенность и источник в ## RICE')],
    [t('Jasurlar uchun', 'Для смелых'), t('yadrodan bitta ekranni AI agent bilan yig\'ing, skrinshot — kartaga', 'соберите один экран ядра с AI-агентом, скриншот — в карточку')],
  ],
});
const CHECK20 = () => t("RICE jadvalida har son yonida manba · og'riq egasining tartibi yozilgan · yo'l xaritasida sana yo'q, mezon bor", 'в таблице RICE у каждого числа источник · записан порядок владельца боли · в дорожной карте нет дат, есть критерии');
const CHEAT20 = `# Prioritet: RICE va yo'l xaritasi (mentor eslatmasi)

## Nega tartib
Tartibsiz jamoada navbatni eng baland ovoz tanlaydi. Usul bahsni to'xtatmaydi — uni faktga aylantiradi.

## Matritsa (ta'sir × kuch)
Tez yutuq — ta'sir katta, kuch kam: hozir · Katta garov — ikkalasi katta: qadamlab
Mayda ish — ikkalasi kam: bo'sh vaqtda · Vaqt tuzog'i — ta'sir kam, kuch katta: qilmaymiz

## RICE = qamrov × ta'sir × ishonch ÷ kuch
| Funksiya | R | I | C | E | RICE |
|---|---|---|---|---|---|
| Haftalik dayjest | 200 | 2 | 0,8 | 2 | 160 |
| FAQ | 50 | 1 | 1,0 | 0,5 | 100 |
| Ota-ona boti | 200 | 3 | 0,5 | 8 | 37,5 |
Ta'sir: 3 — juda kuchli · 2 — kuchli · 1 — o'rta · 0,5 — kam.

## Ishonch — manba
100 % o'lchov · 80 % intervyularda takror · 50 % taxmin. Manbasi yozilmagan ishonch — 50 %.
Ball — signal, qaror emas: FAQ arzonligi uchun 100 oldi, lekin og'riqqa tegmaydi.

## Qaysi usul qachon
Matritsa — 10 daqiqa, o'zingiz uchun, sinfda. RICE — 10+ funksiya va bahs. Freymvork din emas.

## Yo'l xaritasi
Hozir (MVP yadrosi; mezon: tirik odam sinab ko'rdi) · Keyin (ishlaganini kuchaytirish; mezon: metrika siljidi) · Keyinroq (katta garovlar). Sana — ma'lumot paydo bo'lganda.

## AI'ga topshiriq (qolip)
… funksiyalar uchun RICE hisoblab ber. Ma'lumotlar: … . Har son uchun manbasini yoz: berilgan ma'lumot, intervyu yoki taxmin. Taxmin bo'lsa, ishonchni 50% dan oshirma.

## Sinfga tayyorgarlik
- 4-Modul 6-dars «Qaysi ishni birinchi qilasiz?» · 11-Modul 2-dars «Beshta g'oyadan qaysi uchtasi qoladi?» · 8-Modul 12-dars «Bugun qaysi ish boshlanadi?» · 11-Modul 6-dars «Bitiruvgacha nimani qachon qurasiz?»
- Javobni aytmang — «bu son qayerdan?» deb so'rang.
`;
const NEXT20 = () => ({ t: t('User Story va qabul mezonlari', 'User Story и критерии приёмки'), d: t("tanlangan funksiyani agent «o'zicha» emas, siz o'ylagandek qurishi uchun buyurtma", 'как заказать выбранную функцию, чтобы агент построил её так, как задумали вы') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="prioritet-eslatma.md" next={NEXT20()}
    picture={(k) => (k === 2 ? <Matrix h={200} items={{ tez: [t('shablonlar', 'шаблоны')], garov: [t('bot', 'бот')], mayda: ['FAQ'], tuzoq: [t('video-hisobot', 'видеоотчёт')] }} /> : k === 5 ? <div className="hz">{HZ().map((x) => <div key={x.h} style={{ minHeight: 120 }}><h6>{x.h}</h6>{x.it.map((y) => <span key={y} className="it">{y}</span>)}</div>)}</div> : <RTable />)} />;
}
