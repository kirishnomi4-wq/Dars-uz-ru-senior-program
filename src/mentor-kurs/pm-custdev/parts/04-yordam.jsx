
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «CustDev — intervyuda haqiqat qanday olinadi» (namuna dars, F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/11-CustDev-mentor-v1.md ([GATE M] kutilmoqda — hozircha sahnalar namunasi)
//  Misol-ip: «Haftalik hisobot» (03-MISOL-IP.md). Suhbatdagi gaplar — NAMUNA (manbadagi sahna), mentorlar javobi kelgach almashadi.
//  Yig'ish: feedback/F-1201-20-pm-mentor-kurs/dev/yig-pm.sh → PmCustDevMentorLesson.jsx
//    (cat parts/01-asos.jsx parts/02-dvigatel.jsx parts/02b-rasm.jsx parts/02p-pm.jsx pm-custdev/parts/ dagi hamma fayl; izohda yulduzcha-slesh yozilmaydi — til-lint uni izoh-blok boshi deb, keyingi qatorlarni ko'rmay qoladi)
// ============================================================
const LESSON_ID = 'mentor-pm-custdev-v1';
const LESSON_TITLE = "CustDev — intervyuda haqiqat qanday olinadi";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";

const sg = (id, key, text, extra = {}) => ({ id, key, text, show: digits(text), ...extra });
// MDT segmenti: [id, kalit-HTML, ovoz, act?] — act bo'lsa segment sahnadagi bosishni kutadi (M52)
const mkS = (n, extras = [], more = {}) => {
  const m = MDT[n];
  return { kicker: m.kicker, eyebrow: m.eyebrow, title: m.title, lockHint: m.lockHint, ...more, segments: m.seg.map(([id, key, text, act], i) => sg(id, key, text, { ...(act ? { act } : {}), ...(extras[i] || {}) })) };
};
DIGITS.unshift(['qirq ikki foiz', '42 %'], ['bir yuz bitta', '101'], ["ikki ming o'n to'rtinchi yilda", '2014-yilda'], ["ikki ming o'n uchinchi yilda", '2013-yilda'],
  ["o'n besh-yigirma", '15–20'], ['besh-oltita', '5–6 ta'], ['uch-besh marta', '3–5 marta'], ['uch soniya', '3 soniya']);
EN_PHRASES.unshift(/The Mom Test/g, /customer development/gi, /How to Talk to Users/g, /CB Insights/g, /no market need/gi);

// Yozuvning besh qatori — besh savol (7-ekran); suhbatdosh — ismsiz mentor
const ROWS = () => [t("Oxirgi marta nima bo'ldi", 'Что было в последний раз'), t('Eng qiyini', 'Самое трудное'), t("Nega qiyin, nima bo'ldi", 'Почему трудно, что случилось'), t('Qanday hal qilishga urindi', 'Как пытался решить'), t("Nimasi to'g'ri kelmadi", 'Что не подошло')];
const KIM = () => t('mentor, 2 yil', 'ментор, 2 года');
// NAMUNA (03-MISOL-IP.md 4-bo'lim): voqea savollari va javoblari — har biri yozuvning o'z qatoriga
const VQ = () => [
  { q: t("Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi?", 'Когда родитель в последний раз писал вам в личку? Что было в тот день?'), a: t("Kecha, soat to'qqizda. Bir ona o'g'li uy vazifasini topshirganmi, deb so'radi.", 'Вчера, в девять вечера. Одна мама спросила, сдал ли сын домашку.') },
  { q: t("O'shanda eng qiyini nima bo'ldi?", 'Что тогда было самым трудным?'), a: t("LMS'ni ochib, o'sha bolani guruhdan qidirdim, keyin chatdan uning ishini topdim.", 'Открыл LMS, искал этого ученика в группе, потом нашёл его работу в чате.') },
  { q: t("Nega bu qiyin edi? Shu sababli nima bo'ldi?", 'Почему это было трудно? Что из-за этого случилось?'), a: t("Kechasi bitta emas, besh-oltita ota-ona yozadi. Yarim soat ketadi, ertangi darsga tayyorlanmay qoldim.", 'Вечером пишут не один, а пять-шесть родителей. Уходит полчаса, к завтрашнему уроку не подготовился.') },
  { q: t("Buni yengillashtirish uchun nima qilib ko'rgansiz?", 'Что вы пробовали, чтобы стало легче?'), a: t("Guruh chatiga juma kuni umumiy xabar yozib ko'rdim.", 'Пробовал в пятницу писать общее сообщение в чат группы.') },
  { q: t("O'sha usulning nimasi to'g'ri kelmadi?", 'Что в этом способе не подошло?'), a: t("Ota-ona umumiy xabarni emas, o'z farzandini so'raydi. Baribir shaxsiyga yozishdi.", 'Родитель спрашивает не общее, а про своего ребёнка. Всё равно писали в личку.') },
];
// Bo'sh savollarning to'rt turi → to'rt tokcha (6-ekran); darvoza: qaysi qoida buzildi
const TRAYS = () => [
  { k: 'maqtov', n: t('Maqtov', 'Похвала'), g: 0 },
  { k: 'vada', n: t("Va'da", 'Обещание'), g: 1 },
  { k: 'taxmin', n: t('Taxmin', 'Догадка'), g: 1 },
  { k: 'ha', n: t('«Ha»', '«Да»'), g: 2 },
];
const BQ = () => ({
  maqtov: { q: t("Ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi?", 'Хочу сделать бота, который шлёт родителям отчёт. Вам нравится моя идея?'), a: t("Zo'r g'oya! Albatta kerak.", 'Отличная идея! Точно нужна.') },
  vada: { q: t("Shunday bot bo'lsa, ishlatarmidingiz?", 'Если будет такой бот, пользовались бы?'), a: t('Ha, ishlatardim.', 'Да, пользовался бы.') },
  taxmin: { q: t("Bunga oyiga qancha to'lagan bo'lardingiz?", 'Сколько бы вы платили за это в месяц?'), a: t("Bilmadim… yigirma ming bo'lsa ham mayli.", 'Не знаю… пусть даже двадцать тысяч.') },
  ha: { q: t("Kechqurun ota-onalarga javob yozish noqulay-a, to'g'rimi?", 'Отвечать родителям по вечерам неудобно, правда?'), a: t('Ha, noqulay.', 'Да, неудобно.') },
});
// Darvozalar: qaysi tokcha qaysi darvozada to'xtaydi
const GATE_OF = { maqtov: 0, vada: 1, taxmin: 1, ha: 2, umumiy: 1 };
