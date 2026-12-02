
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «Mahsulot: og'riq → yechim → qiymat» (kursning birinchi darsi, F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d01-Mahsulot-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Misol-ip: «Haftalik hisobot» (03-MISOL-IP.md). Rasm — «Zanjir» (04b-rasm.jsx), muqovadan yakungacha bitta.
//  Yig'ish: feedback/F-1201-20-pm-mentor-kurs/dev/yig-pm.sh pm-mahsulot → PmMahsulotMentorLesson.jsx
// ============================================================
const LESSON_ID = 'mentor-pm-mahsulot-v1';
const LESSON_TITLE = "Mahsulot: og'riq → yechim → qiymat";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/vibe coding/gi, /Software Is Changing/g, /The Lean Startup/g, /Inspired/g, /Demo Day/g, /Copilot/g, /ChatGPT/g, /Yandex Go/g);
DIGITS.unshift(["ikki ming yigirma birinchi", '2021'], ["o'n-o'n besh", '10–15']);

// Zanjirning to'rt bo'g'ini: nom, rang
const LINKS = () => [
  { k: 'pain', n: t("Og'riq", 'Боль'), c: T.accent, bg: '#FFF0EB' },
  { k: 'sol', n: t('Yechim', 'Решение'), c: T.blue, bg: '#E8F4FB' },
  { k: 'val', n: t('Qiymat', 'Ценность'), c: T.green, bg: '#E3F5EC' },
  { k: 'met', n: t('Metrika', 'Метрика'), c: T.purple, bg: '#F1EBFE' },
];
// Misol-ip: Haftalik hisobot zanjiri (1-manba 18-slayd + 03-MISOL-IP.md)
const HH = () => ({
  kim: t('ota-ona', 'родитель'),
  c: [t("Demo Day'lar orasida farzandining o'sishini ko'rmaydi", 'между Demo Day не видит, как растёт ребёнок'),
    t("Haftalik hisobot: nima o'tildi, koinlar, loyiha surati", 'Еженедельный отчёт: что прошли, коины, фото проекта'),
    t("Xotirjamlik → ishonch → o'qishni davom ettiradi", 'Спокойствие → доверие → продлевает обучение'),
    t("O'qishni davom ettirgan oilalar ulushi", 'Доля семей, продливших обучение')],
});
// 2-ekran: ota-ona kurs uchun nima to'laydi (1-manba 3–4-slayd)
const KURS = () => ({
  kim: t('ota-ona', 'родитель'),
  c: [t('Farzandi telefonda vaqtini behuda o\'tkazadi, kelajakka tayyor emas', 'Ребёнок тратит время в телефоне впустую, не готов к будущему'),
    t('Dasturlash kursi', 'Курс программирования'),
    t('Fikrlaydigan, kelajakka tayyor bola', 'Думающий, готовый к будущему ребёнок'),
    null],
});
// 1-ekrandagi uch g'oya (tuzoq) va 11-ekrandagi zanjirlari
const IDEAS = () => [
  { h: t("Koin do'koniga yangi sovg'alar", 'Новые подарки в магазин коинов'), pain: null, guess: t("«sovg'alar zerikarli bo'lib qolgandir» — taxmin, tekshirilmagan", '«подарки, наверное, надоели» — догадка, не проверено') },
  { h: t("Platformaga qorong'i mavzu", 'Тёмная тема для платформы'), pain: null, guess: t('hech kim aytmagan', 'никто не говорил') },
  { h: t("Ota-onaga har hafta farzandi haqida hisobot", 'Еженедельный отчёт родителю о ребёнке'), pain: HH().c[0] },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
