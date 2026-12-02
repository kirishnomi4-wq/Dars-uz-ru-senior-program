
// ============================================================
//  14–15 · AI bosqichi — Gemini'ning haqiqiy javobi kelguncha joy (M56/M59: javob o'ylab topilmaydi; darsga chiqmaydi)
// ============================================================
const P14 = ["Bolalar uchun dasturlash o'quv markazining o'quv platformasiga (LMS) qo'shish uchun 5 ta yangi funksiya taklif qil.",
  "Bolalar uchun dasturlash o'quv markazining o'quv platformasiga (LMS) 5 ta yangi funksiya taklif qil. Har biri uchun zanjirni yoz: kimning og'rig'i (kim, qachon, nima qiyin) → yechim (og'riqni yo'qotadigan eng qisqa yo'l) → qiymat (odam hayotida nima o'zgaradi) → metrika (o'zgarishni qaysi son ko'rsatadi). Og'rig'i aytilmagan funksiya taklif qilma."];
function Screen14(p) { return <PmAiWait p={p} kicker={t("6-bosqich · AI g'oyalari va kartangiz", '6-й этап · Идеи AI и ваша карточка')} title={t("AI bir daqiqada beshta funksiya taklif qiladi. Har birida zanjir bormi — buni siz tekshirasiz", 'AI за минуту предлагает пять функций. Есть ли у каждой цепочка — проверяете вы')} prompts={P14} />; }
function Screen15(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini bergan ro'yxatda og'rig'i aytilmagan g'oya bor. O'sha qatorni bosing", 'В списке от Gemini есть идея без боли. Нажмите на эту строку')} prompts={P14} />; }

// ============================================================
//  16 · Amaliyot 2 — mahsulot kartangiz (PmPractice; isbot — og'riq nomzodi, yechim so'zlarisiz)
// ============================================================
const S16 = mkS(16, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const RE16_SOL = /(qilamiz|qo['\u2018\u2019`]shamiz|yaratamiz|quramiz|\bbot\b|ilova|sayt|funksiya|platforma)/i;
const PROOF16 = {
  get label() { return t("Eng kuchli og'riq nomzodingiz bir gapda", 'Ваш самый сильный кандидат боли одной фразой'); },
  get placeholder() { return t('kim, qachon va nima qiyin — bir gapda', 'кто, когда и что трудно — одной фразой'); },
  check: (v) => {
    if (v.split(/\s+/).filter(Boolean).length < 6) return t("Kim, qachon va nima qiyin — uchalasi bitta gapda bo'lsin.", 'Кто, когда и что трудно — все три в одной фразе.');
    if (RE16_SOL.test(v)) return t("Bu gapda yechim bor («bot», «qo'shamiz»…). Og'riq bo'g'inida faqat odam va unga nima xalaqit berishi yoziladi.", 'В этой фразе есть решение («бот», «добавим»…). В звене боли — только человек и что ему мешает.');
    return true;
  },
};
function Screen16(p) {
  const m = MDT[16];
  return <PmPractice p={p} S={S16} steps={m.steps} trouble={m.trouble} proof={PROOF16} />;
}

// ============================================================
//  17 · Sinfga tayyorgarlik: uch o'quvchi darsi (App.jsx: m2-02, m2-16, m7-01 → LMS 3-, 3-, 9-Modul)
// ============================================================
const S17 = mkS(17);
const L17 = () => [
  { lv: t('3-Modul · 2-dars', '3-й модуль · урок 2'), h: t('Muammodan yechimga', 'От проблемы к решению'), n: t('17 ekran · m2-02', '17 экранов · m2-02'), li: [t("har funksiya — qaysi muammoga dori?", 'каждая функция — лекарство от какой проблемы?'), t("muammosiz funksiya — «egasiz yechim»", 'функция без проблемы — «решение без хозяина»')] },
  { lv: t('3-Modul · 3-dars', '3-й модуль · урок 3'), h: t('Muammoni qanday topamiz', 'Как найти проблему'), n: t('18 ekran · m2-16', '18 экранов · m2-16'), li: [t("kuzatuv va past baholi sharhlar", 'наблюдение и отзывы с низкой оценкой'), t("o'nta muammo va ikki baho bilan reyting", 'десять проблем и рейтинг по двум оценкам')] },
  { lv: t('9-Modul · 1-dars', '9-й модуль · урок 1'), h: t('Loyihangiz kimga kerak?', 'Кому нужен ваш проект?'), n: t('17 ekran · m7-01', '17 экранов · m7-01'), li: [t('loyiha va mahsulot farqi', 'разница проекта и продукта'), t("atrofdan beshta muammo; «loyihani yomon demang»", 'пять проблем вокруг; «не называйте проект плохим»')] },
];
const W17 = () => [[t("og'riq", 'боль'), t('muammo', 'проблема')], [t('bezak', 'украшение'), t('egasiz yechim', 'решение без хозяина')], [t("zanjir: og'riq → yechim → qiymat → metrika", 'цепочка: боль → решение → ценность → метрика'), t('kim · muammo · yechim (karta)', 'кто · проблема · решение (карточка)')], [t('loyiha · mahsulot · startap', 'проект · продукт · стартап'), t('loyiha · mahsulot', 'проект · продукт')]];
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
const QA18 = () => [
  [t("«AI hammasini yozsa, nega kodni o'zimiz o'rganamiz?»", '«Если AI всё пишет, зачем нам учить код?»'), t("Uch sabab: kodni tushunmagan odam agentga noaniq topshiriq yozadi va noaniq mahsulot oladi; agent ishonch bilan xato qiladi — uni faqat kodni o'qiy oladigan odam ushlaydi; «buz va tuzat» mashqlari shuning uchun dasturda bor.", 'Три причины: кто не понимает код, пишет агенту размытое задание и получает размытый продукт; агент уверенно ошибается — поймает только тот, кто читает код; поэтому в программе есть упражнения «сломай и почини».')],
  [t('«Mening saytim mahsulotmi?»', '«Мой сайт — продукт?»'), t("Uni topshirgandan keyin kimdir o'z ishi uchun ishlatadimi? Ishlatsa — mahsulot bo'lib ishlaydi.", 'После сдачи им кто-то пользуется для своего дела? Если да — он работает как продукт.')],
  [t('«Bezakning nimasi yomon, chiroyli-ku?»', '«Чем плохо украшение, ведь красиво?»'), t("Yomon emas, lekin u hech kimning muammosini yechmaydi va nimani o'lchashni bilmaysiz; avval muammo, keyin chiroy.", 'Не плохо, но оно ничью проблему не решает, и непонятно, что измерять; сначала проблема, потом красота.')],
  [t('«Metrika nima?»', '«Что такое метрика?»'), t("Muammo yechilganini ko'rsatadigan son: «kimlardan qanchasi».", 'Число, которое показывает, что проблема решена: «сколько из кого».')],
  [t('«Startap bilan mahsulot farqi?»', '«Чем стартап отличается от продукта?»'), t("Startapda muammo va yechim hali tekshirilmoqda; tasdiqlangach — oddiy mahsulot va biznes.", 'В стартапе проблема и решение ещё проверяются; когда подтвердились — обычный продукт и бизнес.')],
];
function Screen18(p) {
  const E = MDT[18].cards;
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3, 4] : null;
    return <>
      <div className="pm-err">{E.map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[1]}</b><span className="w">{e[2]}</span><span className="s">{e[3].startsWith('«') ? e[3] : '«' + e[3] + '»'}</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol (umumiy PmFinal; matn MDT[19])
// ============================================================
const FINAL = MDT[19].final;
function Screen19(p) { return <PmFinal p={p} n={19} />; }

// ============================================================
//  20 · Yakun — oltita band zanjir ustida, uyga vazifa, eslatma (.md)
// ============================================================
const BANDS20 = () => [
  { h: t('Qiymat uchun', 'За ценность'), t: t("Ota-ona kod uchun emas, qiymat uchun to'laydi: fikrlaydigan, kelajakka tayyor farzand. Dasturlash — vositalardan biri.", 'Родитель платит не за код, а за ценность: думающий, готовый к будущему ребёнок. Программирование — один из инструментов.') },
  { h: t('Nima qimmatlashdi', 'Что подорожало'), t: t("2021–2026: AI satrni davom ettirishdan butun mahsulotni yig'ishgacha keldi; qiymat «kim kod yozadi»dan «kim nimani va nega quradi»ga ko'chdi.", '2021–2026: AI прошёл путь от продолжения строки до сборки всего продукта; ценность сместилась от «кто пишет код» к «кто решает, что и зачем строить».') },
  { h: t('Loyiha · mahsulot', 'Проект · продукт'), t: t("Loyiha topshiriladi va tugaydi; mahsulot yashaydi, o'lchanadi, unga to'lashadi; startap og'riq va yechimni hali qidiradi.", 'Проект сдаётся и заканчивается; продукт живёт, измеряется, за него платят; стартап ещё ищет боль и решение.') },
  { h: t('Zanjir', 'Цепочка'), t: t("Og'riq (kimning, qachon, nima qiyin) → yechim (eng qisqa yo'l) → qiymat (hayotdagi o'zgarish) → metrika (kimlardan qanchasi).", 'Боль (чья, когда, что трудно) → решение (кратчайший путь) → ценность (что изменилось в жизни) → метрика (сколько из кого).') },
  { h: t('Bezak', 'Украшение'), t: t("Og'rig'i yo'q funksiya — bezak; har g'oyada birinchi savol: bu kimning qaysi og'rig'ini yechadi? AI g'oyalari ham shu savoldan o'tadi.", 'Функция без боли — украшение; первый вопрос к каждой идее: чью боль она решает? Идеи AI тоже проходят этот вопрос.') },
  { h: t('Sinf', 'Класс'), t: t("3-Modul 2- va 3-dars, 9-Modul 1-dars; o'quvchi so'zi — «muammo», «egasiz yechim»; javobni aytmang — «qaysi bo'g'in bo'sh?»", '3-й модуль, уроки 2 и 3; 9-й модуль, урок 1; слова учеников — «проблема», «решение без хозяина»; не подсказывайте — «какое звено пустое?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 40–60 daqiqa', 'Домашнее задание · 40–60 минут'),
  rows: [
    [t("2 suhbat: «Oxirgi darsdan keyin uyda nima bo'ldi?»", '2 разговора: «Что было дома после последнего урока?»'), t("ota-ona yoki o'quvchi bilan · 2 ta so'zma-so'z javob, o'zingizdan qo'shmang", 'с родителем или учеником · 2 дословных ответа, от себя не добавлять')],
    [t('Javoblar', 'Ответы'), t('mahsulot.md → ## Birinchi suhbatlar · qo\'shtirnoqdagi gaplar', 'mahsulot.md → ## Birinchi suhbatlar · фразы в кавычках')],
    [t("O'nta muammo va zanjir", 'Десять проблем и цепочка'), t("## Muammolar · ## Og'riq nomzodlari · ## Zanjir — 10 + 2–3 + 4 qator", '## Muammolar · ## Og\'riq nomzodlari · ## Zanjir — 10 + 2–3 + 4 строки')],
    [t('Topshirish', 'Сдача'), t('git add . && git commit -m "mahsulot kartasi" && git push → repo linki platformadagi uyga vazifaga', 'git add . && git commit -m "mahsulot kartasi" && git push → ссылку на репозиторий — в домашнее задание на платформе')],
  ],
});
const CHECK20 = () => t("10 muammo (har birida kim) · og'riq gapida yechim yo'q · zanjirda metrika «kimlardan qanchasi» · 2 ta so'zma-so'z javob", '10 проблем (в каждой — кто) · во фразе боли нет решения · в цепочке метрика «сколько из кого» · 2 дословных ответа');
const CHEAT20 = `# Mahsulot: og'riq → yechim → qiymat (mentor eslatmasi)

## Zanjir va to'rt savol
1. Og'riq — kimga, qachon, nima qiyin? (haqiqiy, o'ylab topilmagan)
2. Yechim — og'riqni yo'qotadigan eng qisqa yo'l qaysi? («bilganimizning hammasi» emas)
3. Qiymat — odam hayotida nima o'zgaradi? (aynan shunga to'lashadi)
4. Metrika — o'zgarishni qaysi son ko'rsatadi? (kimlardan qanchasi)

Namuna — Haftalik hisobot: ota-ona Demo Day'lar orasida farzandining o'sishini ko'rmaydi → haftalik hisobot (nima o'tildi, koinlar, loyiha surati) → xotirjamlik → ishonch → o'qishni davom ettiradi → o'qishni davom ettirgan oilalar ulushi.

## Loyiha · mahsulot · startap
| | Hayoti | Belgisi |
|---|---|---|
| Loyiha | topshiriladi va tugaydi | keyin hech kim ishlatmaydi |
| Mahsulot | yashaydi, o'lchanadi, o'zgaradi | unga pul, vaqt yoki e'tibor bilan to'lashadi |
| Startap | qidiradi | og'riq va yechim hali tasdiqlanmagan |

## Bezakni tanish
«Keling, qo'shamiz!» — bu kimning qaysi og'rig'ini yechadi? Javob yo'q — bezak.

## Tanish mahsulot: Yandex Go (yo'lovchi)
Ko'chada taksi kutish, narx noma'lum → ilovada manzil, narx oldindan, mashina xaritada → tez va xotirjam, tortishuvsiz → haftasiga yakunlangan safarlar (taxmin).

## AI'ga topshiriq (qolip)
… uchun 5 ta yangi funksiya taklif qil. Har biri uchun zanjirni yoz: kimning og'rig'i (kim, qachon, nima qiyin) → yechim → qiymat → metrika. Og'rig'i aytilmagan funksiya taklif qilma.
→ Baribir har g'oyada og'riqni o'zingiz tekshiring.

## Sinfga tayyorgarlik
- 3-Modul 2-dars «Muammodan yechimga» · 3-Modul 3-dars «Muammoni qanday topamiz» · 9-Modul 1-dars «Loyihangiz kimga kerak?»
- O'quvchi so'zi: og'riq → muammo · bezak → egasiz yechim.
- Beshta xato: yechimdan boshlash · muammoni yechim bilan yozish · «hammaga kerak» · o'ylab topilgan muammo · loyihadan uyalish.
- Javobni aytmang — «zanjirning qaysi bo'g'ini bo'sh?» deb so'rang.

## O'z uyga vazifangiz
2 suhbat (so'zma-so'z) · 10 muammo · 2–3 og'riq nomzodi · bitta to'liq zanjir · mahsulot.md → GitHub → link platformaga.

## O'qish uchun
Marty Cagan, «Inspired» (ruschasi «Вдохновлённые») · Eric Ries, «The Lean Startup» · Andrej Karpathy, «Software Is Changing (Again)» ma'ruzasi.
`;
const NEXT20 = () => ({ t: t("PM ishi: maqsaddan mahsulotgacha", 'Работа PM: от цели к продукту'), d: t("katta maqsad qanday qilib kichik mahsulotlarga va ularning metrikalariga bo'linadi", 'как большая цель делится на маленькие продукты и их метрики') });
// Band → zanjirda yonadigan bo'g'in (0 og'riq · 1 yechim · 2 qiymat · 3 metrika)
const BAND_HOT = [2, 0, -1, -2, 0, 0];
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="mahsulot-zanjir-eslatma.md" next={NEXT20()}
    picture={(k) => {
      const H = HH(), hot = k ? BAND_HOT[k - 1] : -2;
      const st = [0, 1, 2, 3].map((i) => (hot === i ? 'hot' : 'full'));
      return <Zanjir kim={H.kim} c={H.c} st={st} all={hot === -2 && k > 0} max={0.82} />;
    }} />;
}
