
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «MVP — eng kichik foydali versiya» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d05-MVP-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Rasm — «Har versiya yuradi» (Henrik Kniberg sxemasi, 04b-rasm.jsx). Brendlar (Dropbox, Zappos, Airbnb) — nomi bilan, logotipsiz.
// ============================================================
const LESSON_ID = 'mentor-pm-mvp-v1';
const LESSON_TITLE = "MVP — eng kichik foydali versiya";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/MVP/g, /Kniberg/g, /Dropbox/g, /Zappos/g, /Airbnb/g, /LinkedIn/g, /Reid Hoffman/g, /App Store/g, /Foundation/g, /Demo Day/g);

const JOB = () => t("Ota-onalar kechqurun yozganda, men javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin", 'Когда родители пишут вечером, я хочу отвечать за минуты, а не часами, чтобы вечер оставался моим');
// Yettita funksiya (9-, 11-, 12-ekran); core — yadro; q — qaysi savolda kesiladi (1 og'riq · 2 gipotezasiz · 3 qo'lda)
const FEATS = () => [
  { k: 'dig', h: t('Haftalik avto-dayjest', 'Еженедельный авто-дайджест'), core: true, q: 3, n: t("avval qo'lda", 'сначала вручную') },
  { k: 'tpl', h: t('Javob shablonlari', 'Шаблоны ответов'), core: true },
  { k: 'link', h: t('Progress sahifasi (bitta link)', 'Страница прогресса (одна ссылка)'), core: true },
  { k: 'bot', h: t('Ota-ona boti', 'Бот для родителей'), q: 2 },
  { k: 'voice', h: t('Ovozli hisobotlar', 'Голосовые отчёты'), q: 2 },
  { k: 'faq', h: t('Ota-onalar uchun FAQ', 'FAQ для родителей'), q: 1 },
  { k: 'duty', h: t('Chatlar bo\'yicha navbatchi', 'Дежурный по чатам'), q: 2 },
];
const QN = () => [null, t("1-savol: og'riq", 'вопрос 1: боль'), t('2-savol: gipotezasiz', 'вопрос 2: без гипотезы'), t("3-savol: qo'lda", 'вопрос 3: вручную')];
const PICK_KEY = LESSON_ID + ':belgilar';
const savePicks = (a) => { try { localStorage.setItem(PICK_KEY, JSON.stringify(a)); } catch (e) {} };
const loadPicks = () => { try { const v = localStorage.getItem(PICK_KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
