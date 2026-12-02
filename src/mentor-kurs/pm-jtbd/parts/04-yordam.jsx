
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «JTBD — odam mahsulotni qaysi ishga yollaydi» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d04-JTBD-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Rasm — «Ish va nomzodlar» (04b-rasm.jsx): markazda ish gapi, atrofda logotipsiz chizilgan nomzodlar, ostida uch qatlam.
//  Sut kokteyli — Christensen jamoasining keysi; sonlar darsda yo'q (asl manbada tasdiqlanmadi).
// ============================================================
const LESSON_ID = 'mentor-pm-jtbd-v1';
const LESSON_TITLE = "JTBD — odam mahsulotni qaysi ishga yollaydi";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/JTBD/g, /Jobs to be Done/gi, /Clayton Christensen/g, /Theodore Levitt/g, /Kahoot/g, /CoddyCamp/g, /YouTube/g, /User Story/g);

// Ish gapining uch bo'lagi (rang bilan)
const PARTS = () => [
  { k: 'q', n: t('Qachon', 'Когда'), c: T.blue, bg: '#E8F4FB' },
  { k: 'x', n: t('men … xohlayman', 'я хочу …'), c: T.purple, bg: '#F1EBFE' },
  { k: 't', n: t('toki', 'чтобы'), c: T.green, bg: '#E3F5EC' },
];
// Misollar
const JOB_MENTOR_DARS = () => [t('dars o\'tayotganimda', 'когда веду урок'), t('kim haqiqatan qotib qolganini ko\'rishni', 'видеть, кто на самом деле застрял'), t("u so'nib qolmasidan oldin yordam beray", 'помочь, пока он не угас')];
const JOB_MENTOR_KECH = () => [t('ota-onalar kechqurun shaxsiy xabarga yozganda', 'когда родители вечером пишут в личку'), t('javobni soatlab emas, daqiqalarda bermoqchiman', 'хочу отвечать за минуты, а не часами'), t("kechim o'zimniki bo'lib qolsin", 'чтобы вечер оставался моим')];
const JOB_OTA = () => [t('farzandim soatlab telefonda o\'tirsa', 'когда ребёнок часами сидит в телефоне'), t('bu vaqtni rivojlanishga yo\'naltirmoqchiman', 'хочу направить это время на развитие'), t("u kelajakka tayyor bo'lsin", 'чтобы он был готов к будущему')];
const JOB_OTA_BAD = () => [JOB_OTA()[0], t('farzandimni dasturlash kursiga bermoqchiman', 'хочу отдать ребёнка на курс программирования'), JOB_OTA()[2]];
const JOB_KOKTEYL = () => [t('uzun, zerikarli yo\'lda', 'в долгой скучной дороге'), t("bo'sh qo'limni band qilmoqchiman", 'хочу занять свободную руку'), t("tushlikkacha to'q turay", 'чтобы быть сытым до обеда')];
const JOB_TESHIK = () => [null, t('devorga teshik ochmoqchiman', 'хочу сделать дырку в стене'), null];
// Nomzodlar (k — chizma nomi)
const CAND = {
  it: () => t('Boshqa IT kurs', 'Другой IT-курс'), yt: () => t('YouTube darslari', 'Уроки на YouTube'), rep: () => t('Ingliz tili repetitori', 'Репетитор английского'),
  chess: () => t("Shaxmat to'garagi", 'Шахматный кружок'), ball: () => t('Futbol', 'Футбол'), olimp: () => t('Matematika olimpiadasi', 'Олимпиада по математике'),
  sofa: () => t("«O'zi o'tib ketar»", '«Само пройдёт»'), cc: () => 'CoddyCamp',
  drill: () => t('Parma', 'Дрель'), hook: () => t('Yopishqoq ilgak', 'Липкий крючок'), glue: () => t('Devorga yelim', 'Клей для стены'),
  banana: () => t('Banan', 'Банан'), donut: () => t('Donut', 'Пончик'), choc: () => t('Shokolad batonchigi', 'Шоколадный батончик'), shake: () => t('Kokteyl', 'Коктейль'),
};
const FIRST = () => [
  { h: t('Boshqa IT kurs', 'Другой IT-курс') },
  { h: t("YouTube'dagi bepul darslar", 'Бесплатные уроки на YouTube') },
  { h: t("Futbol, repetitor va «o'zi o'tib ketar»", 'Футбол, репетитор и «само пройдёт»') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
