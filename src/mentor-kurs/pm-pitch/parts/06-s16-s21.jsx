
// ============================================================
//  16–17 · AI bosqichi — Gemini pitchi kelguncha joy (M56/M59); [karta] — Haftalik hisobot kartasining qisqa matni
// ============================================================
const P16 = ["Mentorlar uchun «Haftalik hisobot» mahsuloti haqida 3 daqiqalik pitch yozib ber: har juma ota-onalarga farzandi haqida hisobot o'zi boradi.",
  "Quyidagi mahsulot kartasi bo'yicha 3 daqiqalik pitch yoz: [karta]. Tuzilma: 0:00–0:30 og'riq hikoyasi (kartadagi epizod) · 0:30–0:55 «Biz buni hal qilamiz» va nega hozirgi yo'ldan yaxshiroq · 0:55–1:35 isbot va raqamlar · 1:35–1:50 kim to'laydi · 1:50–2:40 demo yo'li · 2:40–3:00 chaqiriq. Faqat kartadagi son va iqtiboslarni ishlat; kartada yo'q sonni o'ylab topma — kerak bo'lsa «o'lchanmagan» deb yoz."];
function Screen16(p) { return <PmAiWait p={p} kicker={t('7-bosqich · AI va kartangiz', '7-й этап · AI и карточка')} title={t('AI pitch matnini bir daqiqada yozadi. Undagi har son va iqtibos kartangizdanmi yoki o\'ylab topilganmi?', 'AI пишет текст питча за минуту. Каждое число и цитата — из карточки или выдуманы?')} prompts={P16} />; }
function Screen17(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini pitchidagi qaysi son yoki iqtibos kartada yo'q? O'sha qatorni bosing", 'Какого числа или цитаты из питча Gemini нет в карточке? Нажмите на эту строку')} prompts={P16} />; }

// ============================================================
//  18 · Amaliyot 2 — o'z pitchingiz, uch daqiqa (isbot — 120–180 soniya)
// ============================================================
const S18 = mkS(18, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const PROOF18 = {
  get label() { return t('Pitchingiz necha soniya chiqdi?', 'Сколько секунд занял ваш питч?'); },
  get placeholder() { return t('necha soniya chiqdi — son bilan', 'сколько секунд — числом'); },
  check: (v) => (/^\s*(1[2-7]\d|180)\s*$/.test(v) ? true : t("2 daqiqadan 3 daqiqagacha (120–180 soniya). Uzun bo'lsa — demo yoki isbotdan qisqartiring.", 'От 2 до 3 минут (120–180 секунд). Длинно — сократите демо или доказательства.')),
};
function Screen18(p) {
  const m = MDT[18];
  return <PmPractice p={p} S={S18} steps={m.steps} trouble={m.trouble} proof={PROOF18} />;
}

// ============================================================
//  19 · Sinfga tayyorgarlik — besh o'quvchi darsi va Demo Day'dagi uch savol
//  App.jsx: m1-12 → 2-M 14; m7-12 → 9-M 12; m10-12 → 12-M 12; m12-01, m12-08 → 14-M 1, 8
// ============================================================
const S19 = mkS(19);
const L19 = () => [
  { lv: t('2-Modul · 14-dars', '2-й модуль · урок 14'), h: t('Demo Day — 3 daqiqalik nutq', 'Demo Day — 3-минутная речь'), n: 'm1-12', li: [t('ilgak, muammo, jonli demo, keyingi qadam', 'крючок, проблема, живое демо, следующий шаг')] },
  { lv: t('9-Modul · 12-dars', '9-й модуль · урок 12'), h: t('Pitchingizda kimning hikoyasi bor?', 'Чья история в вашем питче?'), n: 'm7-12', li: [t('muammo, yechim va real foydalanuvchi', 'проблема, решение и реальный пользователь')] },
  { lv: t('12-Modul · 12-dars', '12-й модуль · урок 12'), h: t('Raqamlaringiz zalni ishontiradimi?', 'Убедят ли ваши цифры зал?'), n: 'm10-12', li: [t("o'sish grafigi — dalil", 'график роста — доказательство')] },
  { lv: t('14-Modul · 1-dars', '14-й модуль · урок 1'), h: t('Investorga pitchni qanday tuzasiz?', 'Как собрать питч для инвестора?'), n: 'm12-01', li: [t("olti bo'lak", 'шесть частей')] },
  { lv: t('14-Modul · 8-dars', '14-й модуль · урок 8'), h: t('Final pitchingiz 5 daqiqaga tayyormi?', 'Готов ли финальный питч на 5 минут?'), n: 'm12-08', li: [t('taymer va savol-javob', 'таймер и вопросы')] },
];
function Screen19(p) {
  return <Lesson p={p} S={S19} scene={({ beat }) => {
    const on = beat === 0 ? [0, 1] : beat === 1 ? [2, 3, 4] : [0, 1, 2, 3, 4];
    return <>
      <div className="pm-cards3" style={{ gridTemplateColumns: 'repeat(5,minmax(0,1fr))' }}>{L19().map((c, i) => <div key={i} className={beat >= 2 ? '' : on.includes(i) ? 'on' : 'dim'}><div className="lv">{c.lv}</div><h4 style={{ fontSize: 13.5 }}>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      {beat >= 2 ? <div className="three3" style={{ marginTop: 10 }}>{[[T.accent, t("Kimga og'riydi va nima?", 'Кому больно и что?')], [T.blue, t('Yo\'lingiz nega yaxshiroq?', 'Почему ваш путь лучше?')], [T.green, t('Buni qanday tekshirasiz?', 'Как вы это проверите?')]].map(([c, x], i) => <div key={i} className="on" style={{ '--c': c }}><h6>{i + 1}. {x}</h6></div>)}</div> : null}
      {beat >= 3 ? <div className="pm-err" style={{ marginTop: 10 }}>{[t('funksiyalardan boshlash', 'начать с функций'), t("sonsiz «hamma uchun»", '«для всех» без чисел'), t('demo — hamma tugma', 'демо — все кнопки'), t('chaqiriqsiz tugatish', 'закончить без призыва')].map((x) => <div key={x}><b>{x}</b></div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  20 · O'z-sinov — 8 savol
// ============================================================
const FINAL = MDT[20].final;
function Screen20(p) { return <PmFinal p={p} n={20} />; }

// ============================================================
//  21 · Yakun — kurs yakuni
// ============================================================
const BANDS21 = () => [
  { h: t("Og'riqdan", 'От боли'), t: t("Mahsulot og'riqdan boshlanadi: zanjir og'riq → yechim → qiymat → metrika; maqsad daraxti.", 'Продукт начинается с боли: цепочка боль → решение → ценность → метрика; дерево целей.') },
  { h: t('Intervyu va ish', 'Интервью и работа'), t: t("Og'riqni intervyu bilan tekshiramiz va ish gapiga aylantiramiz.", 'Проверяем боль интервью и превращаем во фразу работы.') },
  { h: t('MVP va tartib', 'MVP и порядок'), t: t("MVP — eng kichik yuradigan versiya; RICE va yo'l xaritasi — tartib.", 'MVP — самая маленькая едущая версия; RICE и дорожная карта — порядок.') },
  { h: t('Buyurtma', 'Заказ'), t: t("Story, mezonlar va PRD — agentga ikki xil tushunilmaydigan buyurtma.", 'Story, критерии и PRD — заказ агенту, который нельзя понять двояко.') },
  { h: t('Son', 'Число'), t: t('Metrika — kechagi qiymat; gipoteza, tajriba, OKR.', 'Метрика — значение за вчера; гипотеза, эксперимент, OKR.') },
  { h: t('Pitch', 'Питч'), t: t("Pitch — kartangizning uch daqiqalik shakli; Demo Day — keyingi tekshiruvning boshlanishi.", 'Питч — трёхминутная форма карточки; Demo Day — начало следующей проверки.') },
];
const HW21 = () => ({
  tag: t('Uyga vazifa · 60 daqiqa · kursning oxirgisi', 'Домашнее задание · 60 минут · последнее в курсе'),
  rows: [
    [t('Ikki mashq', 'Две репетиции'), t('pitchni ikki marta ovoz chiqarib ayting, bittasini videoga yozing', 'произнесите питч вслух дважды, один раз запишите на видео')],
    [t('Bitta fayl', 'Один файл'), t("kartangizdagi hamma bo'limlarni bitta mahsulot.md da tartibga keltiring", 'приведите все разделы карточки в порядок в одном mahsulot.md')],
    [t('Keyingi tekshiruv', 'Следующая проверка'), t("oxiriga: «Keyingi haftagacha … ni … foydalanuvchida tekshiraman; … dan bilaman»", 'в конце: «До следующей недели проверю … на … пользователях; узнаю по …»')],
    [t('Topshirish', 'Сдача'), t("git push → link platformaga; ichki Demo Day'ga tayyor keling", 'git push → ссылка на платформу; приходите готовыми к внутреннему Demo Day')],
  ],
});
const CHECK21 = () => t("pitch 2–3 daqiqa, olti qism · bitta faylda butun karta · keyingi tekshiruv gapi", 'питч 2–3 минуты, шесть частей · вся карточка в одном файле · фраза о следующей проверке');
const CHEAT21 = `# Pitch va Demo Day (mentor eslatmasi · kursning oxirgi darsi)

## Pitchning uch vazifasi
Katta og'riq (kim, qachon, nimaga tushadi) · yechim va nega yaxshiroq (dalil bilan; dalilsiz — gipoteza) · keyingi qadam.

## Avval og'riq hikoyasi
Qachon [vaziyat], [kim] [aylanma yo'l]ga majbur va [nima]ni yo'qotadi. Biz buni [qanday] hal qilamiz.
Haqiqiy epizod; tasdiqlanmagan bo'lsa — «taxmin» deb ayting. Funksiyadan boshlamang.

## Og'riq isboti
Manba (qayerdan bildingiz) · ko'lam (nechta, qanchalik tez-tez; son yo'q — o'lchash rejasi) · motivatsiya (nega sizga befarq emas).

## Uch daqiqa — olti qism
0:00–0:30 hikoya · 0:30–0:55 «biz buni hal qilamiz» · 0:55–1:35 isbot va raqamlar · 1:35–1:50 pul · 1:50–2:40 MVP va demo · 2:40–3:00 chaqiriq.

## Xavfsiz demo
Bitta to'liq yo'l: vazifa bir gapda → 2–3 harakat → natija va keyingi tekshiriladigan qadam. Zaxira: skrinshot yoki qisqa yozuv.

## Zal
90 soniya testi: sherik 30 soniyada takrorlaydi — kimning og'rig'i, hozir qanday, nega yaxshiroq.
Savolga javob: bilamiz · hali bilmaymiz · qanday tekshiramiz.

## Ichki Demo Day — slot 5:30
3:00 pitch + bitta yo'l · 1:00 zaldan bitta savol · 1:00 hakam: kuchli fakt, xavf, eng yaqin tekshiruv · 0:30 almashish.
Baholash ovoz chiqarmasdan; muhokama — mahsulot haqida. Karta satri: «Keyingi haftagacha … ni … foydalanuvchida tekshiraman; … dan bilaman».

## AI'ga topshiriq (qolip)
[karta] bo'yicha 3 daqiqalik pitch yoz, olti qismli tuzilma bilan. Faqat kartadagi son va iqtiboslarni ishlat; yo'q sonni o'ylab topma — «o'lchanmagan» deb yoz.

## Sinfga tayyorgarlik
2-Modul 14-dars · 9-Modul 12-dars · 12-Modul 12-dars · 14-Modul 1- va 8-dars.
Demo Day'da uch savol: kimga og'riydi va nima? yo'lingiz nega yaxshiroq? qanday tekshirasiz?
`;
const NEXT21 = () => ({ h: t('Kurs yakuni', 'Итог курса'), t: t('Ichki Demo Day', 'Внутренний Demo Day'), d: t("O'n bir darsda o'quvchilar dasturda bosib o'tadigan yo'lni o'tdingiz: og'riqdan pitchgacha. Endi bu yo'lni sinfda ular bilan birga yurasiz.", 'За одиннадцать уроков вы прошли путь, который ученики проходят по программе: от боли до питча. Теперь пройдёте его с ними в классе.') });
function Screen21(p) {
  return <PmYakun p={p} n={21} bands={BANDS21()} hw={HW21()} check={CHECK21()} cheat={CHEAT21} cheatName="pitch-eslatma.md" next={NEXT21()}
    picture={(k) => <Belt src hot={k === 6 ? ALL6 : k ? [[0], [0], [1, 4], [4], [2, 3], [5]][k - 1] : []} />} />;
}
