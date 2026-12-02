
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «Pitch va Demo Day» (kursning oxirgi darsi, F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d11-Pitch-mentor-v1.md (6-manba bayonidan; ⟨TEKSHIR⟩ — iqtiboslar aynan solishtiriladi)
//  Misol — «Haftalik hisobot» pitchi (Uzum o'rniga); epizod ⟨NAMUNA⟩. Rasm — «Uch daqiqalik tasma» (04b-rasm.jsx).
// ============================================================
const LESSON_ID = 'mentor-pm-pitch-v1';
const LESSON_TITLE = "Pitch va Demo Day";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/Demo Day/g, /CustDev/g, /JTBD/g, /MVP/g, /PRD/g); // «pitch» va «AI» o'ralmaydi: qo'shimchali so'zni bo'lib yuborardi (pitchni → pitch + ni)

// Tasma: olti qism (6-manba 11-slayd vaqtlari aynan)
const BELT = () => [
  { k: 'hik', a: 0, b: 30, n: t('Hikoya', 'История'), d: t("og'riq hikoyasi", 'история боли'), src: 'CustDev', c: T.accent },
  { k: 'yec', a: 30, b: 55, n: t('Yechim', 'Решение'), d: t('«biz buni hal qilamiz»', '«мы решаем это»'), src: 'JTBD · MVP', c: T.blue },
  { k: 'isb', a: 55, b: 95, n: t('Isbot', 'Доказательства'), d: t('metrika, qiymat', 'метрики, ценность'), src: t('Metrikalar', 'Метрики'), c: T.purple },
  { k: 'pul', a: 95, b: 110, n: t('Pul', 'Деньги'), d: t("kim to'laydi", 'кто платит'), src: t("O'sish", 'Рост'), c: T.yellow },
  { k: 'dem', a: 110, b: 160, n: t('Demo', 'Демо'), d: t('MVP, bitta yo\'l', 'MVP, один путь'), src: 'PRD', c: T.green },
  { k: 'cha', a: 160, b: 180, n: t('Chaqiriq', 'Призыв'), d: t('zal nima qilsin', 'что делать залу'), src: t('Prioritet', 'Приоритет'), c: T.ink2 },
];
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const FIRST = () => [
  { h: t('«Bizning botda yettita funksiya bor: dayjest, shablonlar, progress sahifasi…»', '«В нашем боте семь функций: дайджест, шаблоны, страница прогресса…»') },
  { h: t('«Kecha soat to\'qqizda bir mentorga beshta ota-ona yozdi…»', '«Вчера в девять вечера одному ментору написали пять родителей…»') },
  { h: t('«Biz AI asosidagi zamonaviy platforma yaratdik»', '«Мы создали современную платформу на основе AI»') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
