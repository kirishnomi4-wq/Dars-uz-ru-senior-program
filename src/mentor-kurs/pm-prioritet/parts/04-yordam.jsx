
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «Prioritet: RICE va yo'l xaritasi» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d06-Prioritet-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Hisob tekshirilgan: dayjest 200×2×0,8÷2 = 160 · FAQ 50×1×1,0÷0,5 = 100 · bot 200×3×0,5÷8 = 37,5 (manbada 37 — yaxlitlangan)
//  Rasm — «Matritsa va kalkulyator» (04b-rasm.jsx): ta'sir/kuch matritsasi + RICE kalkulyatori (RiceCalc).
// ============================================================
const LESSON_ID = 'mentor-pm-prioritet-v1';
const LESSON_TITLE = "Prioritet: RICE va yo'l xaritasi";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/RICE/g, /Intercom/g, /Impact/g, /Effort/g);

const ROWS = () => [
  { k: 'dig', h: t('Haftalik dayjest', 'Еженедельный дайджест'), r: 200, i: 2, c: 0.8, e: 2 },
  { k: 'faq', h: 'FAQ', r: 50, i: 1, c: 1, e: 0.5 },
  { k: 'bot', h: t('Ota-ona boti', 'Бот для родителей'), r: 200, i: 3, c: 0.5, e: 8 },
];
const rice = (x) => (x.r * x.i * x.c) / x.e;
const fmt = (n) => { const v = Math.round(n * 10) / 10; return String(v).replace('.', ','); };
const fmtC = (n) => n.toFixed(1).replace('.', ',');
const FIRST = () => [
  { k: 'bot', h: t('Ota-ona boti', 'Бот для родителей'), d: t('AI javob beradi, 24/7', 'AI отвечает 24/7'), wow: true },
  { k: 'faq', h: t('Ota-onalar uchun FAQ', 'FAQ для родителей'), d: t('tez-tez beriladigan savollar', 'частые вопросы') },
  { k: 'dig', h: t('Haftalik dayjest', 'Еженедельный дайджест'), d: t("har juma farzand haqida", 'каждую пятницу о ребёнке') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
