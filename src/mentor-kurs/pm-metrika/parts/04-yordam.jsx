
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «Metrikalar: bosh raqam, voronka, qaytish» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d09-Metrika-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Hamma son — shartli misol (Haftalik hisobot); Uzum sonlari ko'chirilmadi. Rasm — voronka va qaytish chizig'i (04b-rasm.jsx).
// ============================================================
const LESSON_ID = 'mentor-pm-metrika-v1';
const LESSON_TITLE = "Metrikalar: bosh raqam, voronka, qaytish";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/DAU/g, /WAU/g, /MAU/g, /D1/g, /D7/g, /D30/g, /churn/gi, /Airbnb/g, /Spotify/g);

const FUN = () => [
  { n: t('Yuborildi', 'Отправлено'), v: 200 },
  { n: t('Ochildi', 'Открыто'), v: 150 },
  { n: t("Oxirigacha ko'rildi", 'Досмотрено'), v: 120 },
  { n: t('Ish linkini bosdi', 'Нажали ссылку на работу'), v: 30 },
];
const COH = [[0, 100], [4, 70], [8, 55], [12, 52]];
// 11-ekran: o'nta oilaning hodisalar jadvali (shartli): 10 yuborildi, 7 ochildi (1,2,3,5,6,8,10), 3 ish linki (2,5,8)
const EVENTS = () => {
  const r = [];
  for (let f = 1; f <= 10; f++) r.push({ d: '06.12', f, e: 'yub' });
  [1, 2, 3, 5, 6, 8, 10].forEach((f) => r.push({ d: '06.12', f, e: 'och' }));
  [2, 5, 8].forEach((f) => r.push({ d: '07.12', f, e: 'link' }));
  return r;
};
const EV_N = () => ({ yub: t('yuborildi', 'отправлено'), och: t('ochildi', 'открыто'), link: t('ish linki', 'ссылка на работу') });
const FIRST = () => [
  { h: t('Ha — ota-onalarga yoqdi', 'Да — родителям понравилось'), v: '?' },
  { h: t("Ko'p odam kirdi", 'Зашло много людей'), v: '?' },
  { h: t('Hozircha bilmayman', 'Пока не знаю'), v: t("to'g'ri boshlanish", 'правильное начало') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
const pct = (a, b) => Math.round((a / b) * 100);
