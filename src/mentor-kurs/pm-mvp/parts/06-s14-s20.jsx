
// ============================================================
//  14–15 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59)
// ============================================================
const P14 = ["Ota-onalar o'quv markazidagi mentorlarga kechqurun shaxsiy xabarda farzandi haqida ko'p yozishadi. Shu muammo uchun MVP rejasini tuzib ber.",
  "Ish gapi: «Ota-onalar kechqurun yozganda, men (mentor) javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin». Shu ish uchun MVP rejasini tuz. Shartlar: bitta ish, bitta foydalanuvchi, bitta stsenariy; yadroda ko'pi bilan 3 funksiya; har funksiya uchun yoz: asosiy og'riqni qanday yechadi va uni birinchi haftada kodsiz, qo'lda qilsa bo'ladimi. Qolgan g'oyalarni «keyin» ro'yxatiga yoz."];
function Screen14(p) { return <PmAiWait p={p} kicker={t('5-bosqich · AI', '5-й этап · AI')} title={t("AI'dan MVP rejasini so'raymiz. Rejada nechta funksiya bor va qaysilari yadroga kirmaydi?", 'Просим у AI план MVP. Сколько в нём функций и какие не входят в ядро?')} prompts={P14} />; }
function Screen15(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini rejasida asosiy og'riqqa tegmaydigan funksiya bor. O'sha qatorni bosing", 'В плане Gemini есть функция, не касающаяся основной боли. Нажмите на эту строку')} prompts={P14} />; }

// ============================================================
//  16 · Amaliyot 2 — kartangizda MVP yadrosi (isbot — yadrodagi funksiyalar soni 1–3)
// ============================================================
const S16 = mkS(16, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const PROOF16 = {
  get label() { return t('Yadrodagi funksiyalar soni', 'Сколько функций в ядре'); },
  get placeholder() { return t('yadroda nechta funksiya bor?', 'сколько функций в ядре?'); },
  check: (v) => (/^\s*[123]\s*$/.test(v) ? true : t("Yadroda ko'pi bilan uchta funksiya bo'ladi. Qolganini «Keyin»ga o'tkazing.", 'В ядре не больше трёх функций. Остальное — в «Потом».')),
};
function Screen16(p) {
  const m = MDT[16];
  return <PmPractice p={p} S={S16} steps={m.steps} trouble={m.trouble} proof={PROOF16} />;
}

// ============================================================
//  17 · Sinfga tayyorgarlik — uch o'quvchi darsi (App.jsx: m2-07 → 3-Modul 8; m7-03 → 9-Modul 3; m4c-02 → 6-Modul 9)
// ============================================================
const S17 = mkS(17);
const L17 = () => [
  { lv: t('3-Modul · 8-dars', '3-й модуль · урок 8'), h: t("Dekompozitsiya — ochilish ro'yxati", 'Декомпозиция — список к открытию'), n: 'm2-07', li: [t('birinchi versiyaga nima kiradi', 'что входит в первую версию'), t('nega aynan uchta', 'почему именно три')] },
  { lv: t('9-Modul · 3-dars', '9-й модуль · урок 3'), h: t('Besh suhbatdan qaysi muammo chiqdi?', 'Какая проблема вышла из пяти разговоров?'), n: 'm7-03', li: [t('sanoq, bitta muammo', 'подсчёт, одна проблема'), t('qilamiz / keyin / qilmaymiz', 'делаем / потом / не делаем')] },
  { lv: t('6-Modul · 9-dars', '6-й модуль · урок 9'), h: t("Hammasini birdan chiqaraymi — yoki har hafta bo'lak?", 'Выпустить всё сразу — или по кусочку каждую неделю?'), n: 'm4c-02', li: [t("kim tez-tez chiqarsa, o'sha oldin biladi", 'кто выпускает чаще, тот раньше узнаёт')] },
];
const W17 = () => [[t('yadro', 'ядро'), t('qilamiz', 'делаем')], [t('keyin', 'потом'), t('keyin', 'потом')], [t('—', '—'), t('qilmaymiz', 'не делаем')], [t("og'riq", 'боль'), t('muammo', 'проблема')]];
function Screen17(p) {
  return <Lesson p={p} S={S17} scene={({ beat }) => <>
    <div className="pm-cards3">{L17().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 3 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 3 ? <table className="pm-tbl2" style={{ animation: 'mk-up .45s ease both' }}><thead><tr><th>{t('Mentor darsida', 'В уроке ментора')}</th><th>{t("O'quvchi darsida", 'В уроке ученика')}</th></tr></thead><tbody>{W17().map((r, i) => <tr key={i}><td>{r[0]}</td><td className="g">{r[1]}</td></tr>)}</tbody></table> : null}
  </>} />;
}

// ============================================================
//  18 · O'quvchilar xato qiladigan joylar va savollari
// ============================================================
const S18 = mkS(18);
const E18 = () => [
  [t("Hammasini «qilamiz»ga qo'yadi", 'Кладёт всё в «делаем»'), t("Bu asosiy muammoni yechadimi? Usiz tekshirib bo'ladimi?", 'Решает ли это основную проблему? Можно проверить без этого?')],
  [t("MVP'ni «xom, chala» deb tushunadi", 'Понимает MVP как «сырое, недоделанное»'), t('Skeytbord kichik, lekin yuradi', 'Скейт маленький, но едет')],
  [t('Avval dizayn va login quradi', 'Сначала строит дизайн и логин'), t("Bu g'ildirak: kim undan foydalanadi?", 'Это колесо: кто им воспользуется?')],
  [t("«Keyin»ni o'chirib yuboradi", 'Удаляет «потом»'), t('Keyin — axlat emas, keyingi versiya', '«Потом» — не мусор, а следующая версия')],
];
const QA18 = () => [
  [t("«MVP uyat-ku, chiroyli emas»", '«MVP стыдно показывать, некрасиво»'), t('Hoffman: uyalmasangiz — kech chiqargansiz; chiroy keyingi versiyada.', 'Хоффман: не стыдно — значит, выпустили поздно; красота — в следующей версии.')],
  [t("«Qo'lda qilish — aldash emasmi?»", '«Делать вручную — не обман?»'), t("Yo'q: odam xizmatni oladi; siz uni kim bajarayotganini emas, xizmat kerakmi — tekshiryapsiz.", 'Нет: человек получает услугу; вы проверяете не кто её выполняет, а нужна ли она.')],
  [t('«Nega uchta?»', '«Почему три?»'), t("Uchtadan ko'pi bitta savolni tekshirishga xalaqit beradi; 3-Modul 8-darsida ham «Nega aynan uchta» ekrani bor.", 'Больше трёх мешает проверить один вопрос; в 3-м модуле, уроке 8 тоже есть экран «Почему именно три».')],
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
  { h: t('Tuzoq', 'Ловушка'), t: t("Ikkinchi tuzoq — hammasini birdan qurish: yarim yil, charchoq, yarmi keraksiz.", 'Ловушка №2 — строить всё сразу: полгода, усталость, половина не нужна.') },
  { h: 'MVP', t: t('Ishni bajaradigan va gipotezani tekshiradigan eng kichik versiya; har versiya yuradi.', 'Самая маленькая версия, которая делает работу и проверяет гипотезу; каждая версия едет.') },
  { h: t('Birinchi versiyalar', 'Первые версии'), t: t('Dropbox — video, Zappos — qo\'lda sotuv, Airbnb — uchta matras: kodsiz.', 'Dropbox — видео, Zappos — продажи вручную, Airbnb — три матраса: без кода.') },
  { h: t('Uch savol', 'Три вопроса'), t: t("Og'riqni yechadimi · gipoteza usiz tekshiriladimi · qo'lda qilsa bo'ladimi.", 'Решает боль · проверяется без неё · можно вручную.') },
  { h: t('Formula', 'Формула'), t: t("1 ish · 1 foydalanuvchi · 1 stsenariy; yadro ≤ 3; «keyin» — intizom.", '1 работа · 1 пользователь · 1 сценарий; ядро ≤ 3; «потом» — дисциплина.') },
  { h: t('Sinf', 'Класс'), t: t("«Qilamiz / keyin / qilmaymiz»; «bu bilan kim nimani qila oladi?»", '«Делаем / потом / не делаем»; «кто и что сможет с этим сделать?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · hafta davomida', 'Домашнее задание · в течение недели'),
  rows: [
    [t("Bitta funksiya — qo'lda", 'Одна функция — вручную'), t("yadrodan bittasini bu hafta qo'lda ishga tushiring", 'запустите одну функцию ядра вручную на этой неделе')],
    [t('Uch odam', 'Три человека'), t('kamida uchta odamga xizmatni qo\'lda bering', 'дайте услугу вручную минимум трём людям')],
    [t('Yozuv', 'Запись'), t("mahsulot.md → ## Birinchi hafta: har biri bilan nima bo'ldi, qaysi sonni kuzatdingiz", 'mahsulot.md → ## Birinchi hafta: что было с каждым, какое число отследили')],
    [t('Topshirish', 'Сдача'), t('git push → repo linki platformadagi uyga vazifaga', 'git push → ссылку на репозиторий — в домашнее задание на платформе')],
  ],
});
const CHECK20 = () => t("yadroda ≤ 3 funksiya · «Keyin» ro'yxati bor · 3 odam bilan qo'lda sinov yozuvi va son", 'в ядре ≤ 3 функций · есть список «Потом» · запись ручного теста с 3 людьми и число');
const CHEAT20 = `# MVP — eng kichik foydali versiya (mentor eslatmasi)

## Ikkinchi tuzoq
Og'riq tasdiqlangach hammasini birdan qurish: «1.0 versiya, hamma funksiyalar bilan» — yarim yil, charchoq, yarmi keraksiz.

## Har versiya yuradi (Henrik Kniberg)
Shunday: skeytbord → samokat → velosiped → mototsikl → mashina — har qadamda odam yuradi.
Bunday emas: g'ildirak → rama → kuzov → dvigatel → mashina — oxirigacha odam kutadi.
MVP — ishni bajaradigan va gipotezani tekshiradigan eng kichik versiya. Bo'lak bilan emas, bajarilgan ish bilan o'lchanadi.

## Birinchi versiyalar
Dropbox — «qanday ishlaydi» videosi · Zappos — do'kondagi poyabzal surati, qo'lda sotuv · Airbnb — uchta havo to'shagi.
Mentorlar paneli — bitta topshiriq, bitta guruh. Kod — qo'l yetmay qolganda.

## Qaychi — uch savol
1. Asosiy og'riqni yechadimi? Yo'q → «keyin».
2. Gipoteza usiz tekshiriladimi? Ha → «keyin».
3. Qo'lda qilsa bo'ladimi? Ha → avval qo'lda.
Formula: 1 ish · 1 foydalanuvchi · 1 stsenariy; yadro ≤ 3. «Ajoyib bo'lardi» = «keyin».

## Namuna — Haftalik hisobot
Yadro: haftalik dayjest (avval qo'lda) · javob shablonlari · progress sahifasi (bitta link).
Keyin: ota-ona boti · ovozli hisobotlar · FAQ · chatlar bo'yicha navbatchi.

## AI'ga topshiriq (qolip)
Ish gapi: … . Shu ish uchun MVP rejasini tuz. Shartlar: bitta ish, bitta foydalanuvchi, bitta stsenariy; yadroda ko'pi bilan 3 funksiya; har funksiya — og'riqni qanday yechadi va birinchi haftada qo'lda qilsa bo'ladimi. Qolganini «keyin» ro'yxatiga.

## Sinfga tayyorgarlik
- 3-Modul 8-dars «Dekompozitsiya — ochilish ro'yxati» · 9-Modul 3-dars «Besh suhbatdan qaysi muammo chiqdi?» · 6-Modul 9-dars «Hammasini birdan chiqaraymi — yoki har hafta bo'lak?»
- O'quvchi so'zlari: qilamiz · keyin · qilmaymiz.
- Javobni aytmang — «bu bilan kim nimani qila oladi?» deb so'rang.

## O'qish uchun
Henrik Kniberg, «Making sense of MVP» · Reid Hoffman (birinchi versiya va uyat haqida) · Eric Ries, «The Lean Startup».
`;
const NEXT20 = () => ({ t: t("Prioritet: RICE va yo'l xaritasi", 'Приоритет: RICE и дорожная карта'), d: t("yadro va «keyin» ro'yxatidan nimani qachon qurishni son bilan tanlash", 'как числом выбрать, что и когда строить из ядра и списка «потом»') });
const BAND_K = [[1, 1, 'both'], [0, 5, 'bot'], [5, 0, 'top'], [5, 5, 'both'], [1, 0, 'top'], [5, 5, 'both']];
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="mvp-eslatma.md" next={NEXT20()}
    picture={(k) => { const c = k ? BAND_K[k - 1] : [5, 5, 'both']; return <Kniberg top={c[0]} bot={c[1]} on={c[2]} max={0.78} />; }} />;
}
