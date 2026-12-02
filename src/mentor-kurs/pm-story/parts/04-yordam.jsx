
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «User Story va qabul mezonlari» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d07-Story-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Rasm — «Bitta gap — to'rt ekran» (04b-rasm.jsx): to'rt telefon; mezon qo'shilgan sari mos kelmaganlari chiqib ketadi.
// ============================================================
const LESSON_ID = 'mentor-pm-story-v1';
const LESSON_TITLE = "User Story va qabul mezonlari";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/User Story/g, /Given/g, /When/g, /Then/g, /HTML/g, /JavaScript/g);

const GAP = () => t("«Ota-onaga tushunarli bo'ladigan qulay natijalar sahifasi qil»", '«Сделай удобную, понятную родителю страницу результатов»');
const STORY_OK = () => [t("Guruhdagi o'quvchining ota-onasi", 'Родитель ученика группы'), t('farzandimning haftasini bitta link bilan, parolsiz ochmoqchiman', 'хочу открыть неделю ребёнка одной ссылкой, без пароля'), t("uning o'qishi haqida xotirjam bo'lay", 'чтобы быть спокойным за его учёбу')];
const STORY_MENTOR = () => [t('Guruh mentori', 'Ментор группы'), t('juma kuni hisobot o\'zi ketishini xohlayman', 'хочу, чтобы в пятницу отчёт уходил сам'), t('kechqurun qo\'lda yig\'masdan dam olay', 'чтобы вечером отдыхать, а не собирать вручную')];
const STORY_DEAD = () => [t('Foydalanuvchi', 'Пользователь'), t('eksport tugmasini xohlayman', 'хочу кнопку экспорта'), t('eksport bo\'lsin', 'чтобы был экспорт')];
// Dayjest mezonlari (10-, 11-ekran)
const CRIT = () => [
  { tx: t("Juma 18:00 da mentor hech narsa qilmasa ham ketadi", 'В пятницу в 18:00 уходит, даже если ментор ничего не сделал'), out: null },
  { tx: t('Ichida davomat, topshirilgan vazifalar va ishga link bor', 'Внутри посещаемость, сданные задания и ссылка на работу'), out: ['chart', 'light'] },
  { tx: t('Ota-ona bitta link bilan, parolsiz ochadi', 'Родитель открывает одной ссылкой, без пароля'), out: ['table'] },
  { tx: t('Mentor matnni jo\'natishdan oldin tuzatib, oldinroq yubora oladi', 'Ментор может поправить текст и отправить раньше'), out: null },
  { tx: t("Ma'lumot bo'lmasa — ketmaydi, mentorga bildirishnoma", 'Нет данных — не уходит, ментору уведомление'), out: null, edge: true },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
