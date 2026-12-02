
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «PM ishi: maqsaddan mahsulotgacha» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d02-PM-ishi-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Misol: markazning o'z daraxti (1-manba 16-slayd) va platforma vidjetlari (17-slayd); metrika NOMLARI, ichki qiymatlar yo'q.
//  Rasm — «Maqsad daraxti» (04b-rasm.jsx). Yig'ish: dev/yig-pm.sh → PmIshiMentorLesson.jsx
// ============================================================
const LESSON_ID = 'mentor-pm-ishi-v1';
const LESSON_TITLE = "PM ishi: maqsaddan mahsulotgacha";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/The Lean Startup/g, /Demo Day/g, /Kahoot/g, /PostgreSQL/g, /MongoDB/g, /Telegram/g);

// Daraxt tugunlari (1-manba 16-slayd): id, matn, metrika (nomi)
const NODES = () => ({
  top: { tx: t("O'quvchi o'qishni oxirigacha tugatadi", 'Ученик доходит до конца обучения'), m: t('oxirigacha yetganlar ulushi', 'доля дошедших до конца') },
  oy: { tx: t("Oydan oyga o'tadi", 'Переходит из месяца в месяц'), m: t("qayta to'lov · ketib qolish", 'повторная оплата · отток') },
  dars: { tx: t('Darslarga faol keladi', 'Активно ходит на уроки'), m: t('davomat', 'посещаемость') },
  ota: { tx: t('Ota-ona natijani ko\'radi', 'Родитель видит результат'), m: t("o'z vaqtida to'lov", 'своевременная оплата') },
  qiz: { tx: t("Qiziq bo'lsin", 'Интересно') },
  tush: { tx: t("Tushunarli bo'lsin", 'Понятно') },
  nat: { tx: t("Natija ko'rinsin", 'Результат виден') },
});
const LEAVES = () => ({
  qiz: [t('Koin', 'Коины'), t('Reyting', 'Лидерборд'), t('Streyk', 'Страйк'), t('Ivent', 'Ивенты'), 'Kahoot'],
  tush: [t('AI yordamchi', 'ИИ-помощник'), t("Support'ga yozilish", 'Запись на суппорт'), t('Telegram AI bot', 'ИИ-бот в Telegram'), t('Dars analitikasi', 'Аналитика уроков'), t("Mentor ko'rsatkichlari", 'Показатели учеников ментора')],
  nat: ['Farzandim bot', 'Demo Day', t('Haftalik hisobot', 'Еженедельный отчёт'), t("Kurator qo'ng'irog'i", 'Кураторский обзвон'), t("Yo'l xaritasi", 'Роадмап обучения')],
});
// 1-ekrandagi uch birinchi ish va 9-ekrandagi hukmlari
const FIRST = () => [
  { h: t("Reytingga yangi sovg'alar qo'shamiz", 'Добавим новые призы в рейтинг'), v: t("«qiziq» shoxiga ulanadi — lekin qaysi son past, bilinmaydi", 'цепляется к ветке «интересно» — но какое число низкое, неизвестно') },
  { h: t('Darslarni qisqartiramiz', 'Сократим уроки'), v: t('hech qaysi shoxga aniq ulanmaydi', 'ни к одной ветке явно не цепляется') },
  { h: t('Avval: qaysi raqam siljishi kerak — aniqlaymiz', 'Сначала: определим, какое число должно сдвинуться'), v: t('daraxt bo\'ylab yuradi: qaysi qavatda son eng past', 'идёт по дереву: на каком этаже число ниже всего') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
