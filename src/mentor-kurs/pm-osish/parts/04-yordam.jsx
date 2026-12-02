
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «O'sish: pul modeli, gipoteza, tajriba, OKR» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d10-Osish-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Sonlar: gipoteza (55 → 70 %) va OKR (78 → 85, 55 → 70, 4 → 0) — manbadan aynan; CAC/LTV — shartli birlik; 72 % — shartli.
//  Rasm — «Tajriba halqasi» (04b-rasm.jsx): gipoteza → tajriba → natija → xulosa, markazda «oldin / keyin».
// ============================================================
const LESSON_ID = 'mentor-pm-osish-v1';
const LESSON_TITLE = "O'sish: pul modeli, gipoteza, tajriba, OKR";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/OKR/g, /CAC/g, /LTV/g, /B2B/g, /freemium/gi, /Objective/g, /Key Results?/g, /Kahoot/g);

const MODELS = () => [
  { k: 'sub', h: t('Obuna', 'Подписка'), d: t('muntazam to\'lov: markaz, mashg\'ulotlar', 'регулярный платёж: центр, занятия') },
  { k: 'tx', h: t('Tranzaksiya', 'Транзакция'), d: t("har buyurtmadan: ta'mirchi, tushlik, marketpleys", 'с каждого заказа: мастер, обед, маркетплейс') },
  { k: 'fm', h: 'Freemium', d: t('asosi bepul, qo\'shimchasi pullik; koin — ushlab qolish', 'основа бесплатно, доп. — платно; коины — удержание') },
  { k: 'b2b', h: 'B2B', d: t('tashkilot to\'laydi: maktab, avtoservis', 'платит организация: школа, автосервис') },
  { k: 'ad', h: t('Reklama', 'Реклама'), d: t('foydalanuvchi — mijoz emas', 'пользователь — не клиент') },
];
const OKR = () => ({
  o: t("Guruhim Demo Day'gacha to'liq tarkibda yetib boradi", 'Моя группа доходит до Demo Day в полном составе'),
  kr: [t('Davomat 78 % → 85 %', 'Посещаемость 78 % → 85 %'), t("O'z vaqtida vazifa 55 % → 70 %", 'ДЗ в срок 55 % → 70 %'), t("Ketma-ket 3 darsni qoldirib, qo'ng'iroqsiz qolganlar: 4 → 0", '3 пропуска подряд без звонка: 4 → 0')],
  in: [t("Darsning boshida vazifani ko'rib chiqish", 'Разбор ДЗ в начале урока'), t("2-qoldirishdan keyin ota-onaga qo'ng'iroq", 'Звонок родителю после 2-го пропуска'), t('Chorshanba eslatmasi', 'Напоминание в среду')],
});
const FIRST = () => [
  { h: t('Yangisini darhol hammaga yoqamiz', 'Сразу включаем новый всем') },
  { h: t('Yana ikki hafta kutamiz', 'Ждём ещё две недели') },
  { h: t('Yana bitta narsani ham o\'zgartirib, kuchaytiramiz', 'Меняем ещё одно, чтобы усилить') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
