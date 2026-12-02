
// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «PRD — bir sahifa, agentga tayyor topshiriq» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d08-PRD-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Rasm — «Bir sahifa, olti blok» (04b-rasm.jsx). Misol-ip — «Haftalik hisobot» PRD'si; iqtibos ⟨NAMUNA⟩.
// ============================================================
const LESSON_ID = 'mentor-pm-prd-v1';
const LESSON_TITLE = "PRD — bir sahifa, agentga tayyor topshiriq";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/PRD/g, /product requirements document/gi, /HTML/g, /JavaScript/g, /LMS/g, /PDF/g);

const BLOCKS = () => [
  { k: 'muammo', n: t('Muammo', 'Проблема'), c: T.accent },
  { k: 'kim', n: t('Kim uchun', 'Для кого'), c: T.blue },
  { k: 'qilamiz', n: t('Nima qilamiz', 'Что делаем'), c: T.green },
  { k: 'qilmaymiz', n: t('Nima qilmaymiz', 'Чего не делаем'), c: T.purple },
  { k: 'son', n: t('Qanday bilamiz', 'Как поймём'), c: T.yellow },
  { k: 'xavf', n: t('Xavflar', 'Риски'), c: T.ink2 },
];
// «Haftalik hisobot» PRD'si (MD 0-bo'lim)
const PRD_HH = () => [
  t("Ota-onalar kechqurun shaxsiy xabarda farzandi haqida yozadi; mentor chat va LMS'ni varaqlab, yarim soat javob yig'adi. «Kechim kuyadi — ertangi darsga shoshib tayyorlanaman»", 'Родители вечером пишут в личку о ребёнке; ментор полчаса собирает ответ по чатам и LMS. «Вечер сгорает — к уроку готовлюсь впопыхах»'),
  t("13–17 yoshli guruh mentori. Ish: ota-onalar kechqurun yozganda, javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin", 'Ментор группы 13–17 лет. Работа: когда родители пишут вечером, хочу отвечать за минуты, чтобы вечер оставался моим'),
  t("Story: haftalik hisobot ota-onalarga o'zi boradi. Mezonlar: juma 18:00 (Toshkent) · davomat, vazifalar, ishga link · ma'lumot bo'lmasa ketmaydi · bitta link, parolsiz · mentor tuzatib oldinroq yuboradi", 'Story: еженедельный отчёт сам уходит родителям. Критерии: пятница 18:00 (Ташкент) · посещаемость, задания, ссылка на работу · нет данных — не уходит · одна ссылка, без пароля · ментор правит и шлёт раньше'),
  t("Birinchi versiyada ota-ona boti, PDF eksport va bildirishnomalar yo'q — dayjest foydasini isbotlagandan keyin qaytamiz", 'В первой версии нет бота для родителей, PDF-экспорта и уведомлений — вернёмся, когда докажем пользу дайджеста'),
  t("Bir mentorga haftasiga kelgan kechki shaxsiy xabarlar soni — hozir o'lchanmagan", 'Число вечерних личных сообщений на одного ментора в неделю — сейчас не измерено'),
  t("Ota-ona linkni ochmaydi → hisobot u ishlatadigan chatga keladi · LMS ma'lumoti to'liq emas → mentor jo'natishdan oldin tuzatadi", 'Родитель не открывает ссылку → отчёт приходит в чат, которым он пользуется · данные LMS неполные → ментор правит перед отправкой'),
];
const REQUESTS = () => [t('«PDF ham bo\'lsin»', '«Пусть будет и PDF»'), t('«Botga ham ulaylik»', '«Подключим и бота»'), t('«Bildirishnoma ham kerak»', '«Нужны и уведомления»'), t('«Grafik qo\'shaylik»', '«Добавим график»'), t('«Ovozli versiya»', '«Голосовая версия»')];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
