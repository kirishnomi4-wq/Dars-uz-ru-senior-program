
// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59)
// ============================================================
const P15 = ["Men o'quv markazida mentorman. Maqsadim: guruhim Demo Day'gacha to'liq tarkibda yetib borsin. Shu maqsad uchun OKR yozib ber.",
  "Men o'quv markazida mentorman, guruhimda 12 o'quvchi. Shu chorak uchun OKR yoz. Maqsad (so'z bilan): guruhim Demo Day'gacha to'liq tarkibda yetib boradi. 2–4 ta Key Result: har biri metrika, hozirgi qiymat → maqsad qiymat, hammasi oldindan ko'rsatuvchi (davomat, uy vazifasi, faollik kabi); pul yoki tushum emas. Tashabbuslarni alohida ro'yxatda yoz, ularni Key Result qilma."];
function Screen15(p) { return <PmAiWait p={p} kicker={t('6-bosqich · AI', '6-й этап · AI')} title={t("AI'dan «guruh Demo Day'ga to'liq yetib borsin» maqsadi uchun OKR so'raymiz. Natijalar o'rnida tashabbus bormi?", 'Просим у AI OKR для цели «группа доходит до Demo Day в полном составе». Нет ли инициатив вместо результатов?')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 5', 'Проверка 5')} title={t("Gemini «Key Result» deb yozgan qaysi qator aslida tashabbus? O'sha qatorni bosing", 'Какая строка, названная Gemini «Key Result», на самом деле инициатива? Нажмите на неё')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda pul modeli, gipoteza va OKR (isbot — birinchi natija «A → B»)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const PROOF17 = {
  get label() { return t('Birinchi natijangiz (KR)', 'Ваш первый результат (KR)'); },
  get placeholder() { return t('metrika: hozir → maqsad', 'метрика: сейчас → цель'); },
  check: (v) => (/\d+\s*%?\s*(→|->|dan)\s*\d+/.test(v) ? true : t("Natija son bilan: hozirgi qiymat → maqsad (masalan «55 % → 70 %»).", 'Результат числом: сейчас → цель (например «55 % → 70 %»).')),
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — to'rt o'quvchi darsi (App.jsx: m8-01, m8-04 → 10-Modul; m11-01, m11-02 → 13-Modul)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('10-Modul · 1-dars', '10-й модуль · урок 1'), h: t('Bir oyda qaysi raqamni o\'stirasiz?', 'Какое число вырастите за месяц?'), n: 'm8-01', li: [t('bosh raqam, OKR va birinchi tajriba', 'главное число, OKR и первый эксперимент')] },
  { lv: t('10-Modul · 4-dars', '10-й модуль · урок 4'), h: t('Ikki variantdan qaysi biri yaxshiroq ishlaydi?', 'Какой из двух вариантов работает лучше?'), n: 'm8-04', li: [t('gipoteza va A/B test', 'гипотеза и A/B-тест')] },
  { lv: t('13-Modul · 1-dars', '13-й модуль · урок 1'), h: t('Bitta foydalanuvchi sizga qanchaga tushadi?', 'Во сколько вам обходится один пользователь?'), n: 'm11-01', li: [t('jalb qilish narxi va keltiradigan pul', 'цена привлечения и приносимые деньги')] },
  { lv: t('13-Modul · 2-dars', '13-й модуль · урок 2'), h: t('Mahsulotingiz qanday pul topadi?', 'Как ваш продукт зарабатывает?'), n: 'm11-02', li: [t('besh model', 'пять моделей')] },
];
const E18 = () => [
  [t('OKR natijasiga ish yozadi', 'Пишет действие в результат OKR'), t('Bu ish qaysi sonni siljitadi?', 'Какое число сдвинет это действие?')],
  [t("A/B'ni besh do'stida qiladi", 'Делает A/B на пяти друзьях'), t('Nechta odam kerak edi?', 'Сколько людей было нужно?')],
  [t("Ikki narsani birdan o'zgartiradi", 'Меняет две вещи сразу'), t('Qaysi biri ishladi?', 'Что из этого сработало?')],
  [t('«Reklama bilan pul topamiz»', '«Заработаем на рекламе»'), t('Unda mijozingiz kim — foydalanuvchimi yoki reklamachi?', 'Тогда кто ваш клиент — пользователь или рекламодатель?')],
];
const QA18 = () => [
  [t('«Pul natija bo\'la oladimi?»', '«Могут ли деньги быть результатом?»'), t("Yo'q, u kech keladi; natija — oldindan ko'rsatuvchi son.", 'Нет, они приходят поздно; результат — опережающее число.')],
  [t('«Gipotezam tasdiqlanmadi — yomonmi?»', '«Гипотеза не подтвердилась — это плохо?»'), t("Yo'q, bu natija: keyingi gipoteza aniqroq bo'ladi.", 'Нет, это результат: следующая гипотеза будет точнее.')],
  [t("«LTV'ni qanday bilaman, hali hech kim to'lamagan?»", '«Как узнать LTV, если ещё никто не платил?»'), t("Taxminiy son yozing va yoniga «taxmin» deb belgilang; birinchi to'lovlardan keyin yangilang.", 'Запишите примерное число с пометкой «догадка»; обновите после первых оплат.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 0 ? [0] : beat === 1 ? [1] : beat === 2 ? [2, 3] : [0, 1, 2, 3];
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
  { h: t('Pul', 'Деньги'), t: t("Besh model; «kim to'laydi?»; foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish.", 'Пять моделей; «кто платит?»; пользователь и плательщик разные — две работы.') },
  { h: 'CAC · LTV', t: t("CAC = xarajat ÷ kelganlar; LTV = chek × muddat; LTV kamida uch barobar; ushlab qolish — arzon va sizniki.", 'CAC = затраты ÷ пришедшие; LTV = чек × срок; LTV минимум втрое больше; удержание — дёшево и ваше.') },
  { h: t('Gipoteza', 'Гипотеза'), t: t('Agar X qilsak, Y metrikasi A dan B ga, chunki — sabab intervyudan.', 'Если сделаем X, метрика Y с A до B, потому что — причина из интервью.') },
  { h: t('Tajriba', 'Эксперимент'), t: t("A/B — hajm va vaqt; kichik guruh — oldin / keyin; uch tuzoq.", 'A/B — объём и время; малая группа — до / после; три ловушки.') },
  { h: 'OKR', t: t("Maqsad so'z bilan, 2–4 natija son bilan, tashabbuslar alohida.", 'Цель словами, 2–4 результата числами, инициативы отдельно.') },
  { h: t('Sinf', 'Класс'), t: t('Qaysi son? nechta odam? qaysi biri ishladi? kim to\'laydi?', 'Какое число? сколько людей? что сработало? кто платит?') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 30–40 daqiqa + 2 hafta', 'Домашнее задание · 30–40 минут + 2 недели'),
  rows: [
    [t('Oldin', 'До'), t("ikki hafta eski usuldagi sonni yozing", 'запишите число по старому способу за две недели')],
    [t('Bitta o\'zgarish', 'Одно изменение'), t('gipotezadagi harakatni kiriting — faqat bittasini', 'введите действие из гипотезы — только одно')],
    [t('OKR tekshiruvi', 'Проверка OKR'), t("birinchi haftalik: davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar — kasr bilan", 'первая еженедельная: посещаемость, ДЗ вовремя, неактивные 5+ дней — дробью')],
    [t('Topshirish', 'Сдача'), t('kartaga → git push → link platformaga', 'в карточку → git push → ссылка на платформу')],
  ],
});
const CHECK20 = () => t("gipotezada to'rt bo'lak · OKR'da natijalar son bilan, tashabbuslar alohida · oldin-son yozilgan", 'в гипотезе четыре части · в OKR результаты числами, инициативы отдельно · записано число «до»');
const CHEAT20 = `# O'sish: pul modeli, gipoteza, tajriba, OKR (mentor eslatmasi)

## Besh pul modeli
Obuna · tranzaksiya · freemium (koin va streyk — ushlab qolish) · B2B · reklama (foydalanuvchi — mijoz emas).
Kim to'laydi? Foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish va ikkalasiga oldindan ko'rsatuvchi son.
Haftalik hisobot: mentor ishlatadi, ota-ona oladi, markaz to'laydi — pul ushlab qolish orqali.

## Bitta foydalanuvchi
CAC = xarajat ÷ kelganlar · LTV = chek × muddat · LTV > CAC, odatda ×3.
Jalb qilish — qimmat va tashqi; ushlab qolish — arzon va sizniki.

## Gipoteza
Agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki [intervyudan sabab].
Manba misoli: darsning birinchi 10 daqiqasida uy vazifasini ko'rib chiqsak, o'z vaqtida topshirish 55 % dan 70 % ga, chunki 10 tadan 6 tasi «unutaman» degan.

## Tajriba
A/B — yarmiga eski, yarmiga yangi; har shoxda yuzlab odam, ≥ 2 hafta. Kichik guruh — oldin / keyin: 2 hafta + 2 hafta.
Uch tuzoq: ikki narsa birdan · uch kunda to'xtatish · besh kishidan xulosa.

## OKR
O: Guruhim Demo Day'gacha to'liq tarkibda yetib boradi.
KR: davomat 78 % → 85 % · o'z vaqtida vazifa 55 % → 70 % · ketma-ket 3 darsni qoldirib qo'ng'iroqsiz qolganlar 4 → 0.
Tashabbuslar alohida. Chorak; har hafta 5 daqiqa. Sonsiz maqsad — shior, maqsadsiz son — hisobot.

## AI'ga topshiriq (qolip)
… uchun OKR yoz. Maqsad so'z bilan; 2–4 Key Result: metrika, hozir → maqsad, oldindan ko'rsatuvchi, pul emas. Tashabbuslarni alohida yoz.

## Sinfga tayyorgarlik
- 10-Modul 1-dars «Bir oyda qaysi raqamni o'stirasiz?» · 4-dars «Ikki variantdan qaysi biri yaxshiroq ishlaydi?» · 13-Modul 1-dars «Bitta foydalanuvchi sizga qanchaga tushadi?» · 2-dars «Mahsulotingiz qanday pul topadi?»
- To'rt savol: qaysi son? nechta odam? qaysi biri ishladi? kim to'laydi?
`;
const NEXT20 = () => ({ t: t('Pitch va Demo Day', 'Питч и Demo Day'), d: t("og'riqdan raqamlargacha yig'ilgan kartangizni uch daqiqalik hikoyaga aylantirish", 'превратить карточку от боли до цифр в трёхминутную историю') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="osish-eslatma.md" next={NEXT20()}
    picture={(k) => (k === 1 ? <div className="mods">{MODELS().map((m) => <div key={m.k}><MIco k={m.k} s={30} /><b style={{ fontSize: 12.5 }}>{m.h}</b></div>)}</div> : k === 2 ? <Scale cac={['100', '1 000 ÷ 10']} ltv={['400', '50 × 8']} tilt={1} note="LTV ÷ CAC = 4" /> : k === 5 ? <OkrCard /> : <Ring on={k === 3 ? [0] : [1, 2]} ab={[55, 70]} max={0.95} />)} />;
}
