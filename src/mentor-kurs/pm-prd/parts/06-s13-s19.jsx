
// ============================================================
//  13–14 · AI bosqichi (darsning markazi): uch topshiriq — Gemini HTML'i kelguncha joy (M56/M59)
// ============================================================
const PRD_TXT = "1) Muammo: ota-onalar kechqurun mentorga shaxsiy xabarda farzandi haqida yozadi; mentor har biriga chat va LMS'ni varaqlab, yarim soat javob yig'adi. 2) Kim uchun: 13–17 yoshli o'quvchilar guruhi mentori. 3) Nima qilamiz: haftalik hisobot ota-onalarga o'zi boradi; mezonlar — juma 18:00 (Toshkent vaqti) mentor hech narsa qilmasa ham ketadi; davomat, topshirilgan vazifalar, ishga link; ma'lumot bo'lmasa ketmaydi, mentorga bildirishnoma; ota-ona bitta link bilan, parolsiz ochadi; mentor tuzatib, oldinroq yubora oladi. 4) Nima qilmaymiz: birinchi versiyada ota-ona boti, PDF eksport va bildirishnomalar yo'q. 5) Qanday bilamiz: bir mentorga haftasiga kelgan kechki shaxsiy xabarlar soni. 6) Xavflar: ota-onalar linkni ochmaydi; LMS ma'lumoti to'liq emas.";
const P13 = ["Ota-onalarga haftalik dayjest sahifasini HTML'da yasab ber. Bitta fayl.",
  PRD_TXT + " Shu PRD bo'yicha ota-ona ochadigan haftalik hisobot sahifasini HTML'da yasab ber, bitta fayl, ma'lumot sahifa boshidagi bitta JavaScript obyektida.",
  PRD_TXT.replace(/ 4\) Nima qilmaymiz:[^.]*\./, '') + " Shu PRD bo'yicha ota-ona ochadigan haftalik hisobot sahifasini HTML'da yasab ber, bitta fayl, ma'lumot sahifa boshidagi bitta JavaScript obyektida."];
function Screen13(p) { return <PmAiWait p={p} kicker={t('4-bosqich · AI', '4-й этап · AI')} title={t("Uch haqiqiy yurgizish: bir gap, to'liq PRD va «Nima qilmaymiz»siz PRD. Uchta ekran yonma-yon", 'Три настоящих запуска: одна фраза, полный PRD и PRD без «Чего не делаем». Три экрана рядом')} prompts={P13} />; }
function Screen14(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Uchinchi ekranda «Nima qilmaymiz»da bo'lgan narsa paydo bo'ldi. O'sha elementni bosing", 'На третьем экране появилось то, что было в «Чего не делаем». Нажмите на этот элемент')} prompts={P13} />; }

// ============================================================
//  15 · Amaliyot 2 — kartangizda bir sahifalik PRD (isbot — «Nima qilmaymiz» bandlari ≥ 3)
// ============================================================
const S15 = mkS(15, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const PROOF15 = {
  get label() { return t('«Nima qilmaymiz» bandlari soni', 'Сколько пунктов в «Чего не делаем»'); },
  get placeholder() { return t('nechta band yozdingiz?', 'сколько пунктов написали?'); },
  check: (v) => (/^\s*([3-9]|1\d)\s*$/.test(v) ? true : t("Kamida uchta band — keyin ro'yxatingizdan oling.", 'Минимум три пункта — возьмите из списка «потом».')),
};
function Screen15(p) {
  const m = MDT[15];
  return <PmPractice p={p} S={S15} steps={m.steps} trouble={m.trouble} proof={PROOF15} />;
}

// ============================================================
//  16 · Sinfga tayyorgarlik — uch o'quvchi darsi (App.jsx: m6-02 → 8-M 2; m9-05 → 11-M 5; m10-03 → 12-M 3)
// ============================================================
const S16 = mkS(16);
const L16 = () => [
  { lv: t('8-Modul · 2-dars', '8-й модуль · урок 2'), h: t('Bitta gapni uch kishi bir xil tushunadimi?', 'Поймут ли трое одну фразу одинаково?'), n: 'm6-02', li: [t("kod yozishdan oldin — bitta varaq, to'rt katak", 'до кода — один лист, четыре клетки')] },
  { lv: t('11-Modul · 5-dars', '11-й модуль · урок 5'), h: t("G'oyangiz bir sahifaga sig'adimi?", 'Помещается ли ваша идея на одну страницу?'), n: 'm9-05', li: [t("mentor tekshiruvi va to'liq PRD; sinfda himoya", 'проверка ментора и полный PRD; защита в классе')] },
  { lv: t('12-Modul · 3-dars', '12-й модуль · урок 3'), h: t('Ekran o\'zi yangilanishi uchun nimani yozasiz?', 'Что написать, чтобы экран обновлялся сам?'), n: 'm10-03', li: [t('real vaqt talabi: hodisalar, ulanish holatlari, chekka holatlar', 'требование реального времени: события, состояния связи, крайние случаи')] },
];
function Screen16(p) {
  return <Lesson p={p} S={S16} scene={({ beat }) => <>
    <div className="pm-cards3">{L16().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 3 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 3 ? <div className="pm-err" style={{ marginTop: 10 }}>{[[t('Muammo kimniki?', 'Чья проблема?'), t('iqtibos bilan', 'с цитатой')], [t('Nima qilmaymiz?', 'Чего не делаем?'), t('kamida uchta band', 'минимум три пункта')], [t('Qaysi son?', 'Какое число?'), t('kimlardan qanchasi', 'сколько из кого')]].map((e, i) => <div key={i} className="on"><b>«{e[0]}»</b><span className="w">{e[1]}</span></div>)}</div> : null}
  </>} />;
}

// ============================================================
//  17 · O'quvchilar xato qiladigan joylar va savollari
// ============================================================
const S17 = mkS(17);
const E17 = () => [
  [t('PRD besh sahifa', 'PRD на пять страниц'), t('Qaysi funksiyani keyinga qo\'yasiz?', 'Какую функцию отложите?')],
  [t('«Nima qilmaymiz» bo\'sh', '«Чего не делаем» пусто'), t("Agent nimani qo'shmasligi kerak?", 'Что агент не должен добавлять?')],
  [t("Muammoda iqtibos yo'q, o'ylab topilgan", 'В проблеме нет цитаты, придумано'), t('Buni kim aytdi?', 'Кто это сказал?')],
  [t('«Qanday bilamiz»: «hamma mamnun»', '«Как поймём»: «все довольны»'), t('Kimlardan qanchasi?', 'Сколько из кого?')],
];
const QA17 = () => [
  [t("«PRD'ni AI yozsa bo'ladimi?»", '«Можно, чтобы PRD написал AI?»'), t("Qoralamani — ha, lekin iqtibos va son sizniki bo'lishi kerak; AI ularni o'ylab topadi.", 'Черновик — да, но цитата и число должны быть ваши; AI их выдумает.')],
  [t('«Nega bir sahifa?»', '«Почему одна страница?»'), t("Sig'magan narsa — keyingi versiya; uzun hujjatni hech kim, agent ham, to'liq hisobga olmaydi.", 'Что не влезло — следующая версия; длинный документ никто, даже агент, полностью не учтёт.')],
  [t("«Dizaynni PRD'ga yozamizmi?»", '«Пишем ли дизайн в PRD?»'), t("Yo'q, dizayn — natija; mezon yoziladi.", 'Нет, дизайн — результат; пишутся критерии.')],
];
function Screen17(p) {
  return <Lesson p={p} S={S17} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3] : null;
    return <>
      <div className="pm-err">{E17().map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[0]}</b><span className="s">«{e[1]}»</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA17().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  18 · O'z-sinov — 8 savol
// ============================================================
const FINAL = MDT[18].final;
function Screen18(p) { return <PmFinal p={p} n={18} />; }

// ============================================================
//  19 · Yakun
// ============================================================
const BANDS19 = () => [
  { h: t('Olti blok', 'Шесть блоков'), t: t('PRD — bir sahifa, olti blok; byurokratiya emas, qayta qurishdan himoya.', 'PRD — одна страница, шесть блоков; не бюрократия, а защита от переделок.') },
  { h: t('Muammo', 'Проблема'), t: t('Muammo — iqtibos bilan; kim uchun — aniq rol va ish gapi.', 'Проблема — с цитатой; для кого — конкретная роль и фраза работы.') },
  { h: t('Nima qilmaymiz', 'Чего не делаем'), t: t("Doira, agent ramkasi, g'oyalar ombori; kamida uchta band.", 'Рамки, рамка агента, склад идей; минимум три пункта.') },
  { h: t('Kesish', 'Резать'), t: t("Sig'masa — funksiya kesiladi, matn emas.", 'Не влезло — режется функция, а не текст.') },
  { h: t('Topshiriq', 'Задание'), t: t('Tayyor PRD — topshiriqning o\'zi; natija mezonlar bilan; teshik — matnda.', 'Готовый PRD — это и есть задание; результат — по критериям; дыра — в тексте.') },
  { h: t('Sinf', 'Класс'), t: t('«Qaysi blok bo\'sh?»; himoyada uch savol.', '«Какой блок пуст?»; на защите три вопроса.') },
];
const HW19 = () => ({
  tag: t('Uyga vazifa · 60 daqiqa', 'Домашнее задание · 60 минут'),
  rows: [
    [t('PRD → agent', 'PRD → агент'), t("PRD'ni bitta xabar qilib agentga bering, birinchi qadamni yig'ing", 'отдайте PRD агенту одним сообщением, соберите первый шаг')],
    [t('Mezonlar bilan qabul', 'Приёмка по критериям'), t("har mezon «ha / yo'q»; boshqacha tushunilgan joy uchun PRD'dagi qaysi qatorni tuzatdingiz", 'каждый критерий «да / нет»; какую строку PRD поправили там, где агент понял иначе')],
    [t('Tirik odam', 'Живой человек'), t('natijani bitta odamga bering, tushuntirmang — qayerda qotib qoldi, yozing', 'дайте результат одному человеку, не объясняйте — запишите, где он застрял')],
    [t('Topshirish', 'Сдача'), t('hammasi kartaga → git push → link platformaga', 'всё в карточку → git push → ссылка на платформу')],
  ],
});
const CHECK19 = () => t("PRD bir sahifa, olti blok · «Nima qilmaymiz»da ≥ 3 band · qabul jadvali va tuzatilgan qatorlar · tirik odamning qotib qolgan joyi", 'PRD на одну страницу, шесть блоков · в «Чего не делаем» ≥ 3 пунктов · таблица приёмки и поправленные строки · где застрял живой человек');
const CHEAT19 = `# PRD — bir sahifa, agentga tayyor topshiriq (mentor eslatmasi)

## Olti blok
1. Muammo — iqtibos bilan · 2. Kim uchun — aniq rol va ish gapi · 3. Nima qilamiz — story'lar mezonlari bilan
4. Nima qilmaymiz — kamida uchta band va «qachon qaytamiz» · 5. Qanday bilamiz — son (kimlardan qanchasi), hozirgi qiymati · 6. Xavflar — 2–3 qator
Bir sahifa — majoz emas: sig'magan funksiya kesiladi (matn emas, shrift emas).

## Namuna — Haftalik hisobot
Muammo: ota-onalar kechqurun shaxsiy xabarda yozadi, mentor yarim soat javob yig'adi. «Kechim kuyadi» (namuna).
Kim uchun: 13–17 yoshli guruh mentori. Nima qilamiz: hisobot o'zi boradi; juma 18:00 (Toshkent) · davomat, vazifalar, ishga link · ma'lumot bo'lmasa ketmaydi · bitta link, parolsiz · mentor tuzatadi.
Nima qilmaymiz: birinchi versiyada ota-ona boti, PDF eksport va bildirishnomalar yo'q — dayjest foydasini isbotlagach qaytamiz.
Qanday bilamiz: bir mentorga haftasiga kechki xabarlar soni (hozir o'lchanmagan). Xavflar: link ochilmaydi → chatga; LMS to'liq emas → mentor tuzatadi.

## «Nima qilmaymiz» — uch vazifa
Doirani kengayishdan · agentni ortiqchadan · g'oyalarni ko'mishdan himoya qiladi.

## Topshiriq
Tayyor PRD — agentga beriladigan xabarning o'zi. Natija mezonlar bilan qabul qilinadi; agent boshqacha qursa — teshik matnda.

## AI'ga topshiriq (qolip)
[olti blok] + «Shu PRD bo'yicha … sahifasini HTML'da yasab ber, bitta fayl, ma'lumot sahifa boshidagi bitta JavaScript obyektida.»

## Sinfga tayyorgarlik
- 8-Modul 2-dars «Bitta gapni uch kishi bir xil tushunadimi?» · 11-Modul 5-dars «G'oyangiz bir sahifaga sig'adimi?» · 12-Modul 3-dars «Ekran o'zi yangilanishi uchun nimani yozasiz?»
- Himoyada uch savol: muammo kimniki? nima qilmaymiz? qaysi son?
- Javobni aytmang — «qaysi blok bo'sh?» deb so'rang.
`;
const NEXT19 = () => ({ t: t('Metrikalar: bosh raqam, voronka, qaytish', 'Метрики: главное число, воронка, возвращаемость'), d: t('«ishga tushdi, ishlayaptimi?» degan savolga son bilan javob', 'ответ числом на вопрос «запустили — работает?»') });
function Screen19(p) {
  return <PmYakun p={p} n={19} bands={BANDS19()} hw={HW19()} check={CHECK19()} cheat={CHEAT19} cheatName="prd-eslatma.md" next={NEXT19()}
    picture={(k) => <div style={{ maxWidth: 520 }}><Sheet small show={6} hot={k === 1 ? [0, 1, 2, 3, 4, 5] : k === 2 ? [0, 1] : k === 3 ? [3] : k === 4 ? [2] : []} /></div>} />;
}
