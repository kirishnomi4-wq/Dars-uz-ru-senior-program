
// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59); [jadval] — 20 qatorli shartli jadval, bitta takror hodisa bilan
// ============================================================
const P15 = ["Mana hodisalar jadvali: [jadval]. Konversiyani hisoblab ber.",
  "Mana hodisalar jadvali: [jadval]. Voronka: yuborildi → ochildi → oxirigacha ko'rildi → ish linki. Har qadam konversiyasini keyingi ÷ oldingi deb hisobla, har biri uchun surat va maxrajni oilalar soni bilan yoz; bitta oila bir xil hodisani ikki marta qilsa, bir marta sana."];
function Screen15(p) { return <PmAiWait p={p} kicker={t('6-bosqich · AI', '6-й этап · AI')} title={t("Hodisalar jadvali ikki AI'ga: konversiyani hisoblash so'raladi. Har foizning surati va maxrajini jadvaldan tekshiramiz", 'Таблица событий двум AI: просим посчитать конверсию. Проверяем числитель и знаменатель каждого процента по таблице')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 5', 'Проверка 5')} title={t("Gemini hisobidagi qaysi qator noto'g'ri? O'sha qatorni bosing", 'Какая строка в расчёте Gemini неверна? Нажмите на неё')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda bosh raqam, voronka va o'lchov jadvali (isbot — bosh raqam kasr va davr bilan)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const PROOF17 = {
  get label() { return t('Bosh raqamingiz', 'Ваше главное число'); },
  get placeholder() { return t('surat ÷ maxraj · davr', 'числитель ÷ знаменатель · период'); },
  check: (v) => (/(÷|\/|ulush|dan)/.test(v) && /(kun|hafta|oy)/i.test(v) ? true : t("Kasr va davr kerak: masalan «ochilgan ÷ yuborilgan · hafta».", 'Нужны дробь и период: например «открыто ÷ отправлено · неделя».')),
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — to'rt o'quvchi darsi (App.jsx: m5-14, m5-11 → 7-M 11, 12; m7-06 → 9-M 6; m10-08 → 12-M 8)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('7-Modul · 11-dars', '7-й модуль · урок 11'), h: t('Botingiz yaxshi ishlayotganini qaysi raqam aytadi?', 'Какое число скажет, что бот работает хорошо?'), n: 'm5-14', li: [t('bitta bosh raqam va uchta yordamchi', 'одно главное число и три помощника')] },
  { lv: t('7-Modul · 12-dars', '7-й модуль · урок 12'), h: t('Kecha kelgan odam bugun ham keldimi?', 'Вчерашний пришёл и сегодня?'), n: 'm5-11', li: [t('kelganlar va qaytganlar — ikki xil son', 'пришедшие и вернувшиеся — два разных числа')] },
  { lv: t('9-Modul · 6-dars', '9-й модуль · урок 6'), h: t('Birinchi odam kirganda nimani ko\'rasiz?', 'Что увидите, когда зайдёт первый человек?'), n: 'm7-06', li: [t('nimani o\'lchaymiz — va analitikani ulaymiz', 'что измеряем — и подключаем аналитику')] },
  { lv: t('12-Modul · 8-dars', '12-й модуль · урок 8'), h: t("Foydalanuvchilar qaysi qadamda to'xtab qolyapti?", 'На каком шаге застревают пользователи?'), n: 'm10-08', li: [t("qadamlar bo'yicha sanoq, gipoteza va tuzatish", 'подсчёт по шагам, гипотеза и исправление')] },
];
const E18 = () => [
  [t('Sanagich: «100 ta foydalanuvchi»', 'Счётчик: «100 пользователей»'), t('Kimlardan?', 'Из скольких?')],
  [t('Maqsadni metrika deydi: «qiziq bo\'lsin»', 'Называет цель метрикой: «чтобы было интересно»'), t('Kecha qiymati qancha edi?', 'Сколько было вчера?')],
  [t('Bosh raqam — pul', 'Главное число — деньги'), t('Foydalanuvchi uchun qiymat qayerda?', 'Где ценность для пользователя?')],
  [t('Hamma qadamni birdan tuzatadi', 'Чинит все шаги сразу'), t('Qaysi qadam eng teshik?', 'Какой шаг — самая большая дыра?')],
];
const QA18 = () => [
  [t('«Markazning bosh raqami nima?»', '«Какое главное число у центра?»'), t('Manbadagi nomzod: haftada hamma darsga kelgan va vazifani topshirgan o\'quvchilar.', 'Кандидат из источника: ученики, пришедшие на все уроки недели и сдавшие задание.')],
  [t('«Kelganlar va qaytganlar farqi?»', '«Чем пришедшие отличаются от вернувшихся?»'), t("Kelgan — birinchi marta; qaytgan — kechagi kelgan bugun ham keldimi (7-Modul 12-dars).", 'Пришедший — впервые; вернувшийся — вчерашний пришёл и сегодня (7-й модуль, урок 12).')],
  [t('«Sonlar qayerdan olinadi?»', '«Откуда брать числа?»'), t("Mahsulot hodisalari jadvalidan: sana, kim, nima qildi (9-Modul 6-dars — analitikani ulash).", 'Из таблицы событий продукта: дата, кто, что сделал (9-й модуль, урок 6 — подключение аналитики).')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 0 ? [0, 1] : beat === 1 ? [2] : beat === 2 ? [3] : [0, 1, 2, 3];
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
  { h: t('Tuzoq №4', 'Ловушка №4'), t: t('His muallif tarafida; metrika — kecha qiymati: surat ÷ maxraj · davr.', 'Ощущение на стороне автора; метрика — значение за вчера: числитель ÷ знаменатель · период.') },
  { h: t('Uch daraja', 'Три уровня'), t: t('Maqsad · metrika · harakat; maxrajsiz — sanagich.', 'Цель · метрика · действие; без знаменателя — счётчик.') },
  { h: t('Kech va oldindan', 'Запаздывающие и опережающие'), t: t("Pul — kechikuvchi; boshqarish — oldindan ko'rsatuvchilar bilan.", 'Деньги — запаздывающий; управлять — опережающими.') },
  { h: t('Bosh raqam', 'Главное число'), t: t("Bitta, qiymat haqida, pul emas; ostida 3–5 yordamchi.", 'Одно, о ценности, не деньги; под ним 3–5 помощников.') },
  { h: t('Voronka va polka', 'Воронка и полка'), t: t("Keyingi ÷ oldingi, eng teshik qadam; polkani mahsulot va mentor ko'taradi.", 'Следующий ÷ предыдущий, самая большая дыра; полку поднимают продукт и ментор.') },
  { h: t('Sinf', 'Класс'), t: t('Kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?', 'Из скольких? сколько вчера? где ценность? какой шаг?') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · hafta davomida', 'Домашнее задание · в течение недели'),
  rows: [
    [t('Bir hafta o\'lchash', 'Неделя измерений'), t("o'lchov jadvaliga har kuni hodisalarni yozing (sana · kim · hodisa)", 'каждый день пишите события в таблицу (дата · кто · событие)')],
    [t('Mahsulot bo\'lmasa', 'Если продукта нет'), t('guruh voronkasi: keldi → boshladi → ochdi → topshirdi', 'воронка группы: пришёл → начал → открыл → сдал')],
    [t('Hisob', 'Расчёт'), t("hafta oxirida bosh raqam va to'rt qadam konversiyasi; eng teshik qadamni belgilang", 'в конце недели главное число и конверсия четырёх шагов; отметьте самую большую дыру')],
    [t('Topshirish', 'Сдача'), t('git push → link platformaga', 'git push → ссылка на платформу')],
  ],
});
const CHECK20 = () => t("bosh raqam kasr va davr bilan · 7 kunlik hodisalar jadvali · to'rt konversiya va eng teshik qadam", 'главное число дробью и с периодом · таблица событий за 7 дней · четыре конверсии и самая большая дыра');
const CHEAT20 = `# Metrikalar: bosh raqam, voronka, qaytish (mentor eslatmasi)

## Metrika nima
Kecha uchun qiymati aytiladigan son: surat ÷ maxraj · davr. His doim muallif tarafida.
Ikki test: kecha qiymati bormi? maxraj bormi? Yo'q bo'lsa — maqsad yoki sanagich.
Maqsad (yo'nalish) → metrika (son) → harakat (sonni siljitadigan ish).

## Kechikuvchi va oldindan ko'rsatuvchi
Kechikuvchi: tushum, uzaytirish, bitiruv, Demo Day bahosi. Oldindan: shu haftalik davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar, darsdan qolgach qaytish.
Boshqarish — faqat oldindan ko'rsatuvchilar bilan.

## Bosh raqam
Bitta, qiymat yashaydigan, pul emas (Airbnb — bron kechalar, Spotify — tinglangan daqiqalar).
Haftalik hisobot: ochilgan ÷ yuborilgan · hafta; yordamchilar — kechki xabarlar, ish linki, mentor tuzatishi.

## Voronka (shartli)
Yuborildi 200 → ochildi 150 (75 %) → ko'rildi 120 (80 %) → ish linki 30 (25 %) — eng teshik qadam. Oxirigacha 15 %.
Qadam konversiyasi = keyingi ÷ oldingi. Eng teshik qadamni tuzating, hammasini emas.

## Qaytish
Kogorta — bir vaqtda boshlaganlar. 100 → 70 → 55 → 52 (polka). Polkani reklama emas, mahsulot va mentor ko'taradi.
Guruhda: haftalik qaytish = bu hafta kelganlar ÷ o'tgan hafta kelganlar.

## AI'ga topshiriq (qolip)
Mana hodisalar jadvali: … . Voronka: … . Har qadam konversiyasini keyingi ÷ oldingi deb hisobla, surat va maxrajni yoz; takror hodisani bir marta sana.
→ AI foizini jadvaldan qayta sanamasdan qabul qilmang.

## Sinfga tayyorgarlik
- 7-Modul 11-dars «Botingiz yaxshi ishlayotganini qaysi raqam aytadi?» · 12-dars «Kecha kelgan odam bugun ham keldimi?» · 9-Modul 6-dars «Birinchi odam kirganda nimani ko'rasiz?» · 12-Modul 8-dars «Foydalanuvchilar qaysi qadamda to'xtab qolyapti?»
- To'rt savol: kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?
`;
const NEXT20 = () => ({ t: t("O'sish: pul modeli, gipoteza, tajriba, OKR", 'Рост: модель денег, гипотеза, эксперимент, OKR'), d: t('eng teshik qadamni qanday tuzatish va bu yordam berganini qanday isbotlash', 'как починить самую большую дыру и доказать, что помогло') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="metrikalar-eslatma.md" next={NEXT20()}
    picture={(k) => (k === 5 ? <Cohort shelf h={170} /> : <div style={{ maxWidth: 620 }}><Funnel hole={k >= 4} tot={k >= 4} /></div>)} />;
}
