
// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59)
// ============================================================
const P15 = ["Mana bitta intervyu yozuvi: [yozuv]. Shu intervyudan JTBD yoz.",
  "Mana bitta intervyu yozuvi: [yozuv]. Ish gapini «Qachon …, men … xohlayman, toki …» shaklida yoz. Ichida mahsulot nomi bo'lmasin. Har bo'lak uchun yozuvdan so'zma-so'z iqtibos keltir va funksional, ijtimoiy, emotsional qatlamlarni ajrat."];
function Screen15(p) { return <PmAiWait p={p} kicker={t('6-bosqich · AI', '6-й этап · AI')} title={t("AI'ga intervyu yozuvini berib, ish gapini so'raymiz. U keltirgan har iqtibos yozuvda so'zma-so'z bormi?", 'Даём AI запись интервью и просим фразу работы. Каждая приведённая цитата — дословно есть в записи?')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini javobidagi qaysi iqtibos yozuvda yo'q? O'sha qatorni bosing", 'Какой цитаты из ответа Gemini нет в записи? Нажмите на эту строку')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — og'riq kartasi: takror, insaytlar, xulosa, ish gapi (isbot — ish gapi, yechimsiz)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const RE17_SOL = /(\bbot\b|ilova|sayt|platforma|panel|funksiya|telegram)/i;
const PROOF17 = {
  get label() { return t('Ish gapingiz', 'Ваша фраза работы'); },
  get placeholder() { return t('Qachon …, men … xohlayman, toki …', 'Когда …, я хочу …, чтобы …'); },
  check: (v) => {
    if (!/qachon/i.test(v) || !/(xohlay|istay|moqchiman)/i.test(v) || !/toki/i.test(v)) return t("Uch bo'lak kerak: qachon, men … xohlayman, toki.", 'Нужны три части: когда, я хочу …, чтобы.');
    if (RE17_SOL.test(v)) return t("Gapda yechim bor («bot», «ilova»…). Uni olib tashlang: odam nimani xohlaydi?", 'Во фразе есть решение («бот», «приложение»…). Уберите его: чего хочет человек?');
    return true;
  },
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — to'rt o'quvchi darsi (App.jsx: m3-02, m3-17 → 4-Modul; m7-03 → 9-Modul; m9-04 → 11-Modul)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('4-Modul · 2-dars', '4-й модуль · урок 2'), h: t('User Story: kim va nima uchun?', 'User Story: кто и зачем?'), n: 'm3-02', li: [t('«Men [kim] sifatida …» — JTBD', '«Я как [кто] …» — JTBD')] },
  { lv: t('4-Modul · 3-dars', '4-й модуль · урок 3'), h: t('Bitta natija, uch xil sabab', 'Один результат, три причины'), n: 'm3-17', li: [t('funksional, ijtimoiy, emotsional vazifa', 'функциональная, социальная, эмоциональная задача')] },
  { lv: t('9-Modul · 3-dars', '9-й модуль · урок 3'), h: t('Besh suhbatdan qaysi muammo chiqdi?', 'Какая проблема вышла из пяти разговоров?'), n: 'm7-03', li: [t('sanoq, bitta muammo', 'подсчёт, одна проблема')] },
  { lv: t('11-Modul · 4-dars', '11-й модуль · урок 4'), h: t("O'n intervyudan keyin qaysi g'oya qoladi?", 'Какая идея останется после десяти интервью?'), n: 'm9-04', li: [t("takrorlangan javoblar va final g'oya", 'повторяющиеся ответы и финальная идея')] },
];
const W18 = () => [[t('ish (JTBD)', 'работа (JTBD)'), t('vazifa (JTBD)', 'задача (JTBD)')], [t('funksional · ijtimoiy · emotsional qatlam', 'функциональный · социальный · эмоциональный слой'), t('… vazifa', '… задача')], [t('takror', 'повтор'), t('sanoq, takrorlangan javob', 'подсчёт, повторяющийся ответ')], [t("og'riq", 'боль'), t('muammo', 'проблема')]];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 0 ? [0] : beat === 1 ? [1] : beat === 2 ? [2, 3] : [0, 1, 2, 3];
    return <>
      <div className="pm-cards3" style={{ gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>{L18().map((c, i) => <div key={i} className={beat >= 3 ? '' : on.includes(i) ? 'on' : 'dim'}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      {beat >= 3 ? <table className="pm-tbl2" style={{ animation: 'mk-up .45s ease both' }}><thead><tr><th>{t('Mentor darsida', 'В уроке ментора')}</th><th>{t("O'quvchi darsida", 'В уроке ученика')}</th></tr></thead><tbody>{W18().map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="g">{r[1]}</td></tr>)}</tbody></table> : null}
    </>;
  }} />;
}

// ============================================================
//  19 · O'quvchilar xato qiladigan joylar va savollari
// ============================================================
const S19 = mkS(19);
const QA19 = () => [
  [t('«Raqobatchimiz yo\'q, bunaqa ilova hali yo\'q»', '«Конкурентов нет, такого приложения ещё нет»'), t("Ish bor ekan, raqobatchi ham bor: odam hozir uni boshqacha qilyapti yoki umuman qilmayapti; ikkalasi ham raqobatchi.", 'Раз есть работа, есть и конкурент: человек сейчас делает её иначе или не делает вовсе; и то и другое — конкурент.')],
  [t('«Ijtimoiy va emotsional farqi?»', '«Чем социальный отличается от эмоционального?»'), t("Ijtimoiyda boshqa odamlar bor (qanday ko'rishadi); emotsionalda faqat odamning o'zi (nima his qiladi).", 'В социальном есть другие люди (как видят); в эмоциональном — только сам человек (что чувствует).')],
  [t('«Nechta odam takrorlasa yetadi?»', '«Сколько человек должны повторить?»'), t("Qat'iy son yo'q; besh suhbatda ikki-uch odam bir xil gapni aytsa — belgi; kurs darslarida besh va o'n intervyu.", 'Строгого числа нет; если в пяти разговорах двое-трое сказали одно и то же — это сигнал; в уроках курса — пять и десять интервью.')],
  [t("«Ish gapini o'zim o'ylab topsam bo'ladimi?»", '«Можно придумать фразу работы самому?»'), t('Taxmin sifatida — ha, lekin uni intervyu iqtiboslari bilan tekshirasiz.', 'Как догадку — да, но её проверяют цитатами из интервью.')],
];
function Screen19(p) {
  const E = MDT[19].cards;
  return <Lesson p={p} S={S19} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1, 2] : beat === 2 ? [3, 4] : null;
    return <>
      <div className="pm-err">{E.map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[1]}</b><span className="s">{e[2]}</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA19().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  20 · O'z-sinov — 8 savol
// ============================================================
const FINAL = MDT[20].final;
function Screen20(p) { return <PmFinal p={p} n={20} />; }

// ============================================================
//  21 · Yakun
// ============================================================
const BANDS21 = () => [
  { h: t("Faktdan ma'noga", 'От факта к смыслу'), t: t('Fakt → takror → insayt → ish: bitta gap — fakt, takrorlansa — belgi, ortidagi sabab — insayt.', 'Факт → повтор → инсайт → работа: одна фраза — факт, повтор — сигнал, причина за ним — инсайт.') },
  { h: t('Ishga yollash', 'Нанимают на работу'), t: t("Mahsulotni ishga yollashadi; ish yillar davomida o'zgarmaydi, yechimlar almashadi.", 'Продукт нанимают на работу; работа годами не меняется, решения сменяются.') },
  { h: t('Ish gapi', 'Фраза работы'), t: t("Qachon …, men … xohlayman, toki … — ichida mahsulot nomi yo'q.", 'Когда …, я хочу …, чтобы … — без названия продукта.') },
  { h: t('Vaziyat', 'Ситуация'), t: t('Vaziyat ishni belgilaydi: bitta kokteyl — ertalab bir ish, kunduzi boshqa ish.', 'Ситуация определяет работу: один коктейль — утром одна работа, днём другая.') },
  { h: t('Qatlam va raqobat', 'Слои и конкуренты'), t: t("Funksional, ijtimoiy, emotsional; raqobatchi — shu ishga yollanadigan hamma, «o'zi o'tib ketar» ham.", 'Функциональный, социальный, эмоциональный; конкурент — все, кого нанимают на эту работу, включая «само пройдёт».') },
  { h: t('Sinf', 'Класс'), t: t("4-Modul 2- va 3-dars, 9-Modul 3-dars, 11-Modul 4-dars; o'quvchi so'zi — «vazifa»; «odam aslida nimani xohlaydi?»", '4-й модуль, уроки 2 и 3; 9-й модуль, урок 3; 11-й модуль, урок 4; слово учеников — «задача»; «чего человек на самом деле хочет?»') },
];
const HW21 = () => ({
  tag: t('Uyga vazifa · 40–60 daqiqa', 'Домашнее задание · 40–60 минут'),
  rows: [
    [t('Ish gapini tekshirish', 'Проверка фразы работы'), t("yana 2 odam: ish gapini emas, besh savolni bering; gaplarini ish gapingiz bilan solishtiring", 'ещё 2 человека: дайте не фразу, а пять вопросов; сравните их слова с вашей фразой')],
    [t('Yangilash', 'Обновление'), t("mos kelmasa — mahsulot.md → ## Ish ni yangilang", 'не совпало — обновите mahsulot.md → ## Ish')],
    [t('Beshta raqobatchi', 'Пять конкурентов'), t("## Raqobatchilar: shu ishga yollanadigan beshta, bittasi «hech narsa qilmaslik»", '## Raqobatchilar: пять нанимаемых на эту работу, один — «ничего не делать»')],
    [t('Topshirish', 'Сдача'), t('git push → repo linki platformadagi uyga vazifaga', 'git push → ссылку на репозиторий — в домашнее задание на платформе')],
  ],
});
const CHECK21 = () => t("ish gapida mahsulot nomi yo'q · har bo'lak ostida so'zma-so'z iqtibos · beshta raqobatchi, bittasi «hech narsa qilmaslik»", 'во фразе работы нет названия продукта · под каждой частью дословная цитата · пять конкурентов, один — «ничего не делать»');
const CHEAT21 = `# JTBD — odam mahsulotni qaysi ishga yollaydi (mentor eslatmasi)

## Faktdan ma'noga
fakt (so'zma-so'z iqtibos) → takror (bir necha odamda) → insayt (ortidagi sabab) → ish (JTBD gapi).

## Ish
Odamlarga parma emas, devordagi teshik kerak (Theodore Levitt). Mahsulotni sotib olishmaydi — ishga yollashadi.
Ish yillar davomida o'zgarmaydi, yechimlar kelib-ketadi. Savol: «bizni qaysi ishga yollashdi?»

## Ish gapi
Qachon [vaziyat], men [nima qilishni] xohlayman, toki [natija].
Ichida mahsulot, funksiya, texnologiya nomi yo'q (bot, panel, ilova, Kahoot…).
Namuna: Qachon ota-onalar kechqurun shaxsiy xabarga yozsa, men javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin.

## Sut kokteyli (Clayton Christensen jamoasi)
«Quyuqroq? shirinroq?» — sotuv o'zgarmadi. «Qachon va nima uchun olishadi?» — ertalab: uzun yo'l, bo'sh qo'l, tushlikkacha to'q.
Raqobatchilar: banan, donut, shokolad. Kunduzi o'sha kokteyl — boshqa ish (ota-ona farzandiga «ha» deydi).

## Uch qatlam
funksional — ish bajariladi · ijtimoiy — boshqalar qanday ko'radi · emotsional — o'zini qanday his qiladi.

## Raqobatchi
Shu ishga yollanadigan hamma: boshqa soha ham, «hech narsa qilmaslik» ham.
Ota-ona uchun: repetitor, shaxmat, futbol, olimpiada, «o'zi o'tib ketar».

## AI'ga topshiriq (qolip)
Mana bitta intervyu yozuvi: … . Ish gapini «Qachon …, men … xohlayman, toki …» shaklida yoz. Mahsulot nomi bo'lmasin. Har bo'lakka yozuvdan so'zma-so'z iqtibos keltir, qatlamlarni ajrat.
→ Har iqtibosni yozuvdan toping; topilmasa — bu AI'ning gapi.

## Sinfga tayyorgarlik
- 4-Modul 2-dars «User Story: kim va nima uchun?» · 4-Modul 3-dars «Bitta natija, uch xil sabab» · 9-Modul 3-dars «Besh suhbatdan qaysi muammo chiqdi?» · 11-Modul 4-dars «O'n intervyudan keyin qaysi g'oya qoladi?»
- O'quvchi so'zi: ish → vazifa · takror → sanoq · og'riq → muammo.
- Javobni aytmang — «odam aslida nimani xohlaydi?» deb so'rang.

## O'qish uchun
Clayton Christensen, «Competing Against Luck» · Theodore Levitt (parma va teshik).
`;
const NEXT21 = () => ({ t: t('MVP — eng kichik foydali versiya', 'MVP — минимальная полезная версия'), d: t('ish gapidan eng kichik ishlaydigan mahsulotni qanday kesib olasiz', 'как из фразы работы вырезать самый маленький работающий продукт') });
function Screen21(p) {
  return <PmYakun p={p} n={21} bands={BANDS21()} hw={HW21()} check={CHECK21()} cheat={CHEAT21} cheatName="jtbd-eslatma.md" next={NEXT21()}
    picture={(k) => {
      if (k === 4) return <IshRasm job={JOB_KOKTEYL()} cands={[{ k: 'banana' }, { k: 'donut' }, { k: 'choc' }, { k: 'shake', st: 'hired' }]} layers={false} max={0.85} />;
      if (k === 5) return <IshRasm job={JOB_OTA()} cands={CANDS11()} layer="all" max={0.85} />;
      if (k === 2) return <IshRasm job={JOB_TESHIK()} hot={1} cands={[{ k: 'drill', st: 'hired' }, { k: 'hook' }, { k: 'glue' }]} layers={false} max={0.85} />;
      return <IshRasm job={JOB_MENTOR_KECH()} hot={k === 3 ? 1 : null} layers={false} solo />;
    }} />;
}
