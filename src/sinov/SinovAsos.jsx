import React, { useState, useEffect, useRef, useMemo, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import { QTugma, qolipRang } from '../qolip/index.jsx';
// Suratlar CRM media kutubxonasida (go.coddycamp.uz, F-1130-03, 01.12) — AI Startup kabi link; asl fayllar src/sinov/rasm/ (md5 bir xil)
const IMG_H01 = 'https://go.coddycamp.uz/uploads/media_library/40677b9ee6a5cffdddd0c3d6c25690da.jpg'; // hakaton-01.jpg
const IMG_H02 = 'https://go.coddycamp.uz/uploads/media_library/442709ab403ae3619d3e95a969d23f91.jpg'; // hakaton-02.jpg
const IMG_H03 = 'https://go.coddycamp.uz/uploads/media_library/4143dca4f756810c158b0550fb585a5a.jpg'; // hakaton-03.jpg
const IMG_H04 = 'https://go.coddycamp.uz/uploads/media_library/6cd95f56b9a2fe97086a35daa69d2a55.jpg'; // hakaton-04.jpg
const IMG_H05 = 'https://go.coddycamp.uz/uploads/media_library/7ae4ae6a589f02dd54c6d8750206dba8.jpg'; // hakaton-05.jpg
const IMG_H06 = 'https://go.coddycamp.uz/uploads/media_library/874fd96172765ad16b83779945cb81ae.jpg'; // hakaton-06.jpg
const IMG_H07 = 'https://go.coddycamp.uz/uploads/media_library/f79b90cad4be48350e02a88d64ddb401.jpg'; // hakaton-07.jpg
const IMG_H08 = 'https://go.coddycamp.uz/uploads/media_library/e6a49dbb3cde5e26de63c5ac4daf947f.jpg'; // hakaton-08.jpg
const IMG_H09 = 'https://go.coddycamp.uz/uploads/media_library/93b12388b4400243015614086160c6fa.jpg'; // hakaton-09.jpg
const IMG_H10 = 'https://go.coddycamp.uz/uploads/media_library/7006dbb75694ce656c90f9a078df10b5.jpg'; // hakaton-10.jpg
const IMG_H11 = 'https://go.coddycamp.uz/uploads/media_library/3b686504df2ce4cad0eaf249b9d4b0ed.jpg'; // hakaton-11.jpg
const IMG_H12 = 'https://go.coddycamp.uz/uploads/media_library/0210c83544d0d718d516a114a3d964ff.jpg'; // hakaton-12.jpg
const IMG_M1 = 'https://go.coddycamp.uz/uploads/media_library/c993c730e45d65fb305eb7e98a891822.jpg'; // musobaqa-1.jpg
const IMG_M2 = 'https://go.coddycamp.uz/uploads/media_library/31d4487c731f201ac7f5d863329d7e66.jpg'; // musobaqa-2.jpg
const IMG_M3 = 'https://go.coddycamp.uz/uploads/media_library/b87b76d94b1c4e637756051db3c2ba1a.jpg'; // musobaqa-3.jpg
const IMG_M4 = 'https://go.coddycamp.uz/uploads/media_library/605b47573ef113a55f93388489696406.jpg'; // musobaqa-4.jpg
const IMG_T1 = 'https://go.coddycamp.uz/uploads/media_library/6d7b662381588e7905e2dac2c7235237.jpg'; // tadbir-1.jpg
const IMG_T2 = 'https://go.coddycamp.uz/uploads/media_library/7e2400d66c4b6522b96537c4485d06a0.jpg'; // tadbir-2.jpg
const IMG_T3 = 'https://go.coddycamp.uz/uploads/media_library/c24a67bc550e3382d6bcd10d0af53cfd.jpg'; // tadbir-3.jpg
const IMG_T4 = 'https://go.coddycamp.uz/uploads/media_library/ea8aff44274576f9db89e189e46f0267.jpg'; // tadbir-4.jpg
const IMG_T5 = 'https://go.coddycamp.uz/uploads/media_library/7c41613704ff213508f637d1b34fe036.jpg'; // tadbir-5.jpg
const IMG_B1 = 'https://go.coddycamp.uz/uploads/media_library/acb6b3d0c632e8dead52cc2e85d783b5.jpg'; // bitiruv-1.jpg
const IMG_B2 = 'https://go.coddycamp.uz/uploads/media_library/1973a0d075e7eb47a73f7f044c668d11.jpg'; // bitiruv-2.jpg
const IMG_B3 = 'https://go.coddycamp.uz/uploads/media_library/f6509e220fc35702ce00896b58c278e7.jpg'; // bitiruv-3.jpg
const IMG_B4 = 'https://go.coddycamp.uz/uploads/media_library/27e6753802d0338bf75d24fd462b88a3.jpg'; // bitiruv-4.jpg
const IMG_OCHIQ = 'https://go.coddycamp.uz/uploads/media_library/3b8c4190d29868420405275ff51d7ace.jpg'; // ochiq-eshik-toza.jpg
const IMG_MACBOOK = 'https://go.coddycamp.uz/uploads/media_library/fad11e1f42d8249cd19d9166354ac644.jpg'; // sovga-macbook.jpg
const IMG_IPHONE = 'https://go.coddycamp.uz/uploads/media_library/aac5f3363b2763d8dab4e95521f92f0a.jpg'; // sovga-iphone.jpg
const IMG_MATEPAD = 'https://go.coddycamp.uz/uploads/media_library/32f63c4540ab7d4d3f275bc3fb9f610e.jpg'; // sovga-matepad.jpg
const IMG_LENOVO = 'https://go.coddycamp.uz/uploads/media_library/6f885fc66f04c8525f6bcf851ac487af.jpg'; // sovga-lenovo.jpg
const IMG_COIN = 'https://go.coddycamp.uz/uploads/media_library/ca96025172b7454d8060bb0dfe16c360.png'; // coin-kichik.png

// ============================================================================
// SINOV ASOS — 3 ta bepul sinov darsining umumiy kodi (F-1130-01, SINOV-ASOS.md 6-bo'lim). Uchala dars shu fayldan import qiladi;
// fayl QOTIRILGAN — dars ichida qayta yozilmaydi, o'zgartirish kerak bo'lsa hisobotda «ASOS'ga taklif».
//
//   <CoinHamyon soni til ixcham />                    sarlavha chip'i: tanga + bajarilgan vazifa soni; yangi vazifada tanga tushadi (0,56 s)
//   useCoin(lessonId) → { soni, qosh(id), bormi(id), tozala(), vazifalar }
//                                                     bir vazifa bir marta sanaladi (qosh yangi bo'lsa true, takror bo'lsa false);
//                                                     saqlov: localStorage «ccSinovCoin:<lessonId>» (vazifa id ro'yxati)
//   <CoddyCampBlok til toplam vazifalar boshlash onTugadi onBolak />
//                                                     bitta ekranda 4 bo'lak (yorliqlar): ustoz · dars qanday o'tadi · coin do'koni · tadbirlar;
//                                                     onTugadi() — to'rttasi ham ochilganda bir marta; toplam: 'hakaton' | 'tadbir' | 'bitiruv'
//   <Tadbirlar til toplam hammasi />                  yozuvlar + foto-devor, surat bosilsa kattalashadi (Esc, ←/→, fon, «×»);
//                                                     hammasi — yozuvni bosib uch to'plam orasida almashish (2-dars 10-ekran)
//   <KursYoli til faol onTanla>{qo'shimcha}</KursYoli>
//                                                     yo'l xaritasi: 6 bekat, «Siz shu yerdasiz» — Foundation; bekat bosilsa izoh; ostida 4 raqam;
//                                                     faol — ochiq bekat (indeks 0–5 yoki id: 'foundation' 'sayt' 'react' 'bot' 'startap' 'bitiruv');
//                                                     onTanla(indeks, id)
//   <MaoshTaxmin til taxmin onTugadi />               slider ($0–3000) → «Tekshirish» → shu shkalada haqiqiy oraliq + taxmin, hukm, jadval;
//                                                     taxmin — saqlangan javob (darhol ochiq holat); onTugadi({ taxmin, ichida })
//   <SinfDoskasi til lessonId kalit natijaOrin />     proyektor doskasi: podium 2-1-3, ustoz ism/natija yozadi, «Tozalash»;
//                                                     saqlov: localStorage «ccSinovDoska:<lessonId>:<kalit>» (bitta darsda ikki doska — kalit bilan)
//   <QrKod matn til className />                      QR (bayt rejimi, M daraja, versiya 1–20 ≈ 660 baytgacha); matn — satr yoki havolaYasa natijasi
//   <QrKarta havola til sarlavha izoh />              QR + qisqa link + «Linkni nusxalash» + «Ochish» (+ uzun link ogohlantirishi)
//   havolaYasa(sahifa, data) → { havola, uzunlik, qr, ogohlantirish }
//                                                     SAYT_MANZIL + '/' + sahifa + '#' + base64url(JSON, UTF-8); qr — QR'ga sig'adimi (≤ 666 bayt);
//                                                     havola > 600 belgi yoki QR'ga sig'masa ogohlantirish = { uz, ru } (xato emas — havola baribir qaytadi), aks holda null
//   havolaOqi(manba?) → obyekt | null                 manba — '#…', to'liq havola yoki xom kod; berilmasa location.hash; buzuq — null, xato bermaydi
//   <SinovYakun til lessonId bugun vazifalar />       yakun: «Bugun nima qildim» (3 qator), vazifalar soni, boshqa 2 sinov darsi, kursga yozilish
//   <Tanga />                                         chizilgan coin belgisi (hamyon, narx, yakun)
//   sinovAsosCss(T) · RASM · SOVGALAR · MAOSH · KOMPANIYALAR · OYINLAR · SAYT_MANZIL · HAVOLA_CHEGARA · SINOV_DARSLAR · BEKATLAR
//
// Ishlatish: darsning <style> ichida ${sinovAsosCss(T)}; komponentlarga til={__lang}. Matn — { uz, ru }; dars bergan matn ham { uz, ru } yoki tayyor satr.
// Hamma klass «sa-» bilan boshlanadi. Komponentlarning o'z sarlavhasi yo'q (sarlavha va Mentor — darsda). Eni 100% gacha; ≤760 px — bir ustun.
// Faktlar — faqat SINOV-ASOS.md 7-bo'limdan. Coin miqdori yozilmaydi, faqat vazifa soni (ASOS 2-bo'lim 8-band, 9-bo'lim Q1).
// CSS satri ichida teskari tirnoq yozilmaydi; bir qatorli funksiya ichida ikki chiziqli izoh yozilmaydi.
// Demo va sinov: feedback/F-1130-01-sinov-darslari/vositalar/asos/ (demo.jsx, build.mjs, surat.mjs, sinov.mjs).
// ============================================================================
// qolip-maket: sa-ue-bosh sa-doska-ochar sa-tur sa-kichik sa-sahna-o sa-sahna-rasm sa-yorliq sa-ustoz-btn sa-sovga sa-foto sa-oyna-yop sa-oyna-o sa-bekat sa-yb sa-yozuv

const T = { ...qolipRang('tex'), shadowBase: '58, 53, 48' };

// Coin (oltin) ranglari — qolip tokenlarida yo'q: hamyon, narx, yakun. Podium medallari va yo'l (asfalt) — chizilgan olam ranglari (DE-228.6).
const OLTIN = { och: '#FFF6DA', chet: '#F0D98C', matn: '#5C3F00', toq: '#B87400' };
const SARIQ = { rang: '#7A5200', fon: '#FFF2CC' };
const ASFALT = '#3D414C';

const cx = (...a) => a.filter(Boolean).join(' ');
const mt = (o, til) => (o && typeof o === 'object' && !Array.isArray(o) ? (o[til] ?? o.uz ?? '') : (o ?? ''));
const NBSP = ' ';
const son = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
const dollar = (n) => '$' + son(n);
const oraliq = (a, b) => '$' + son(a) + '–' + son(b);
const ruKop = (n, sh) => { const a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return sh[2]; if (b === 1) return sh[0]; if (b >= 2 && b <= 4) return sh[1]; return sh[2]; };
const lsOqi = (k, zaxira) => { try { const v = localStorage.getItem(k); return v == null ? zaxira : JSON.parse(v); } catch (_) { return zaxira; } };
const lsYoz = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* saqlash yopiq — holat faqat ekranda */ } };
const idToza = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, '');

// ============================================================================
// 0. Matnlar — har biri bir qatorda { uz, ru } (ruscha: «вы», «коин», «преподаватель»)
// ============================================================================
const S = {
  vazifaShakl: { uz: ['vazifa', 'vazifa', 'vazifa'], ru: ['задание', 'задания', 'заданий'] },
  coinShakl: { uz: ['coin', 'coin', 'coin'], ru: ['коин', 'коина', 'коинов'] },
  hamyonAria: { uz: 'Bajarilgan vazifalar', ru: 'Выполнено заданий' },
  bolak: [
    { uz: 'Ustozingiz bilan tanishing', ru: 'Познакомьтесь с преподавателем' },
    { uz: "CoddyCamp'da dars qanday o'tadi", ru: 'Как проходит урок в CoddyCamp' },
    { uz: "Coin do'koni", ru: 'Магазин коинов' },
    { uz: 'Tadbirlar', ru: 'Мероприятия' },
  ],
  savolTanlang: { uz: 'Savolni tanlang', ru: 'Выберите вопрос' },
  savolTanlangIzoh: { uz: "O'ngdagi savollardan birini bosing.", ru: 'Нажмите на один из вопросов справа.' },
  savol: { uz: 'Savol', ru: 'Вопрос' },
  ustozJavobBeryapti: { uz: 'Ustoz javob beryapti', ru: 'Преподаватель отвечает' },
  ustozIzoh: { uz: 'Ustoz javob beradi. Siz ham bitta savol bering.', ru: 'Преподаватель ответит. Задайте и вы один вопрос.' },
  haftasiga: { uz: 'Kurs: haftasiga 3 dars', ru: 'Курс: 3 урока в неделю' },
  sovgaTanlang: { uz: "Sovg'ani bosing — qancha coin kerakligini ko'rasiz.", ru: 'Нажмите на подарок — увидите, сколько коинов нужно.' },
  coinIzoh: { uz: "Coin — CoddyCamp'ning mukofot tangasi. U shu darsda emas, CoddyCamp LMS platformasidagi hisobingizda yig'iladi: darsdagi vazifalaringiz uchun ustoz LMS'da coin yozadi, eng faol o'quvchilar ko'proq oladi. Sovg'alar «Ochiq eshiklar kuni»da topshiriladi.", ru: 'Коин — наградная монета CoddyCamp. Он копится не в этом уроке, а на вашем счёте в LMS-платформе CoddyCamp: за задания на уроке преподаватель начисляет коины в LMS, самые активные ученики получают больше. Подарки вручают на «Дне открытых дверей».' },
  bugunVazifa: { uz: 'Bugun {n} ta vazifa bajardingiz.', ru: 'Сегодня вы выполнили {n} {sh}.' },
  bugunSizVazifa: { uz: 'Bugun siz {n} ta vazifa bajardingiz.', ru: 'Сегодня вы выполнили {n} {sh}.' },
  sovgaKerak: { uz: ["Bu sovg'a uchun ", ' kerak.'], ru: ['Для этого подарка нужно ', '.'] },
  yopish: { uz: 'Yopish', ru: 'Закрыть' },
  ustozEslatma: { uz: 'Ustozga eslatma', ru: 'Заметка преподавателю' },
  daqiqa: { uz: 'daq', ru: 'мин' },
  ochish: { uz: 'Ochish', ru: 'Открыть' },
  nimaUchun: { uz: 'Bu ekran nima uchun:', ru: 'Зачем этот экран:' },
  siz: { uz: 'Siz:', ru: 'Вы:' },
  oldingi: { uz: 'Oldingi surat', ru: 'Предыдущее фото' },
  keyingi: { uz: 'Keyingi surat', ru: 'Следующее фото' },
  kattalashtir: { uz: 'Suratni kattalashtirish', ru: 'Увеличить фото' },
  sizShu: { uz: 'Siz shu yerdasiz', ru: 'Вы здесь' },
  maoshSavol: { uz: 'Toshkentda junior dasturchi oyiga qancha topadi?', ru: 'Сколько в месяц зарабатывает джуниор-разработчик в Ташкенте?' },
  oyiga: { uz: 'oyiga', ru: 'в месяц' },
  taxminim: { uz: 'Taxminim', ru: 'Моя оценка' },
  slayderAria: { uz: 'Oylik maosh taxmini, dollar', ru: 'Оценка зарплаты в месяц, доллары' },
  tekshirish: { uz: 'Tekshirish', ru: 'Проверить' },
  siz: { uz: 'Siz', ru: 'Вы' },
  haqiqatda: { uz: 'haqiqatda', ru: 'на самом деле' },
  topdingiz: { uz: 'Topdingiz', ru: 'Угадали' },
  taxminingiz: { uz: 'Taxminingiz', ru: 'Ваша оценка' },
  taxminan: { uz: 'taxminan', ru: 'примерно' },
  maoshSabab: { uz: "Junior — birinchi pog'ona: tajriba oshgan sari maosh o'sadi.", ru: 'Джуниор — первая ступень: с опытом зарплата растёт.' },
  jadvalSar: { uz: 'Oylik maosh', ru: 'Зарплата в месяц' },
  manba: { uz: "taxminan, CoddyCamp ma'lumoti", ru: 'примерно, данные CoddyCamp' },
  daraja: { uz: 'Daraja', ru: 'Уровень' },
  ozbekiston: { uz: "O'zbekiston", ru: 'Узбекистан' },
  aqsh: { uz: 'AQSH', ru: 'США' },
  jadvalYopiq: { uz: "Javob taxmindan keyin ochiladi", ru: 'Ответ откроется после вашей оценки' },
  sinfDoskasi: { uz: 'Sinf doskasi', ru: 'Доска класса' },
  doskaBosh: { uz: 'Ustoz natijalarni shu yerga yozadi', ru: 'Преподаватель запишет сюда результаты' },
  sovgaQator: { uz: "1–3-o'rinlarga sovg'a — ustoz e'lon qiladi", ru: 'Подарки за 1–3 места — объявит преподаватель' },
  yozish: { uz: 'Natijalarni yozish', ru: 'Записать результаты' },
  ozgartirish: { uz: "Natijalarni o'zgartirish", ru: 'Изменить результаты' },
  tayyor: { uz: 'Tayyor', ru: 'Готово' },
  tozalash: { uz: 'Tozalash', ru: 'Очистить' },
  ism: { uz: 'Ism', ru: 'Имя' },
  natija: { uz: 'Natija', ru: 'Результат' },
  orin: { uz: "-o'rin", ru: ' место' },
  qrSar: { uz: 'Telefoningizda oching', ru: 'Откройте на телефоне' },
  qr1: { uz: 'Telefon kamerasini QR kodga qarating.', ru: 'Наведите камеру телефона на QR-код.' },
  qr2: { uz: "Chiqqan linkni bosing — sahifa ochiladi.", ru: 'Нажмите на появившуюся ссылку — откроется страница.' },
  nusxa: { uz: 'Linkni nusxalash', ru: 'Скопировать ссылку' },
  nusxalandi: { uz: 'Nusxalandi', ru: 'Скопировано' },
  nusxaXato: { uz: 'Linkni belgilab, nusxalang', ru: 'Выделите ссылку и скопируйте' },
  ochish: { uz: 'Ochish', ru: 'Открыть' },
  qrAria: { uz: 'Linkning QR kodi', ru: 'QR-код ссылки' },
  ogoh: { uz: "Link uzun — QR kod zich chiqadi va telefon uni qiyinroq o'qiydi. Matnni qisqartiring.", ru: 'Ссылка длинная — QR-код получается плотным, и телефону сложнее его прочитать. Сократите текст.' },
  qrSigmaydi: { uz: "Link juda uzun — QR kodga sig'maydi. Matnni qisqartiring.", ru: 'Ссылка слишком длинная — не помещается в QR-код. Сократите текст.' },
  bugunQildim: { uz: 'Bugun nima qildim', ru: 'Сегодня на уроке' },
  coinOladi: { uz: "Kursda har bajarilgan vazifa uchun ustoz LMS'dagi hisobingizga coin yozadi.", ru: 'На курсе за каждое выполненное задание преподаватель начисляет коины на ваш счёт в LMS.' },
  boshqaDarslar: { uz: 'Boshqa sinov darslari', ru: 'Другие пробные уроки' },
  kursgaYozil: { uz: 'Kursga yozilish uchun ustozga ayting', ru: 'Чтобы записаться на курс, скажите преподавателю' },
  otaOna: { uz: "Ota-onangizga ko'rsating", ru: 'Покажите родителям' },
};
const shakl = (o, n, til) => ruKop(n, mt(o, til));
const vazifaGap = (o, n, til) => mt(o, til).replace('{n}', n).replace('{sh}', shakl(S.vazifaShakl, n, til));

// ============================================================================
// 1. Ma'lumot — SINOV-ASOS.md 7- va 8-bo'lim (boshqa joyda takrorlanmaydi)
// ============================================================================
export const SAYT_MANZIL = 'https://coddycamp-sinov.vercel.app';
export const HAVOLA_CHEGARA = 600;

// Suratlar (Figma, foydalanuvchi ruxsati bilan). coin-kichik.png — coin.png ning fonsiz, 240 px nusxasi.
// ochiq-eshik-toza.jpg — ochiq-eshik.jpg dagi ko'k yordamchi chiziq (Figma, 118–119-qator) tozalangan nusxa.
// bitiruv-5.jpg (230×118, ikki suratning yarmi) — sifati past, galereyaga olinmadi.
export const RASM = {
  hakaton: [IMG_H01, IMG_H02, IMG_H03, IMG_H04, IMG_H05, IMG_H06, IMG_H07, IMG_H08, IMG_H09, IMG_H10, IMG_H11, IMG_H12],
  musobaqa: [IMG_M1, IMG_M2, IMG_M3, IMG_M4],
  tadbir: [IMG_T1, IMG_T2, IMG_T3, IMG_T4, IMG_T5],
  bitiruv: [IMG_B1, IMG_B2, IMG_B3, IMG_B4],
  ochiqEshik: IMG_OCHIQ,
  sovga: { macbook: IMG_MACBOOK, iphone: IMG_IPHONE, matepad: IMG_MATEPAD, lenovo: IMG_LENOVO },
  coin: IMG_COIN,
};

// Sovg'alar (ASOS 0-bo'lim S2). Rasmning o'zida narx yorlig'i bor — yorliq: [x1, y1, x2, y2] (rasm pikselida);
// komponent uning ustiga o'z narx belgisini qo'yadi (ikki tilda, tanga bilan). Tartib — narx bo'yicha.
export const SOVGALAR = [
  { id: 'matepad', nom: { uz: 'Huawei MatePad SE planshet', ru: 'Планшет Huawei MatePad SE' }, narx: 200000, rasm: IMG_MATEPAD, w: 240, h: 190, yorliq: [122, 149, 232, 179] },
  { id: 'lenovo', nom: { uz: 'Lenovo IdeaPad 1 noutbuk', ru: 'Ноутбук Lenovo IdeaPad 1' }, narx: 250000, rasm: IMG_LENOVO, w: 240, h: 190, yorliq: [125, 150, 234, 179] },
  { id: 'macbook', nom: { uz: 'MacBook Air 13', ru: 'MacBook Air 13' }, narx: 500000, rasm: IMG_MACBOOK, w: 240, h: 210, yorliq: [121, 167, 234, 198] },
  { id: 'iphone', nom: { uz: 'iPhone 14 Pro', ru: 'iPhone 14 Pro' }, narx: 600000, rasm: IMG_IPHONE, w: 240, h: 210, yorliq: [122, 172, 235, 203] },
];

// Maoshlar (Figma, «taxminan», oyiga, dollar). Team Lead — faqat izoh (raqami yo'q).
export const MAOSH = {
  savol: S.maoshSavol,
  shkala: [0, 3000],
  javob: [400, 700],
  manba: S.manba,
  darajalar: [
    { id: 'junior', nom: 'Junior', izoh: { uz: 'dasturlash tilini yaxshi bilmaydi, 1–2 ta qilgan ishi bor', ru: 'пока плохо знает язык программирования, есть 1–2 своих проекта' }, uz: [400, 700], aqsh: [5000, 14000] },
    { id: 'middle', nom: 'Middle', izoh: { uz: "1 yildan ortiq ishlagan, tilni yaxshi biladi, portfoliosida ishlari ko'p", ru: 'работает больше года, хорошо знает язык, в портфолио много работ' }, uz: [800, 2500], aqsh: [8000, 17000] },
    { id: 'senior', nom: 'Senior', izoh: { uz: 'ish tajribasi 3 yildan ortiq', ru: 'опыт работы больше 3 лет' }, uz: [2500, 6000], aqsh: [25000, 64000] },
  ],
  teamLead: { nom: 'Team Lead', izoh: { uz: "jamoa boshlig'i", ru: 'руководитель команды' } },
};

// Kompaniyalar (3-dars «Kremniy vodiysi»)
export const KOMPANIYALAR = [
  { id: 'apple', nom: 'Apple', yil: 1976, joy: { uz: 'Kaliforniya', ru: 'Калифорния' }, qayerda: { uz: 'Stiv Jobs oilasining garaji', ru: 'гараж семьи Стива Джобса' }, kim: { uz: 'Stiv Jobs va Stiv Voznyak', ru: 'Стив Джобс и Стив Возняк' } },
  { id: 'google', nom: 'Google', yil: 1998, joy: { uz: 'Kaliforniya, Menlo-Park', ru: 'Калифорния, Менло-Парк' }, qayerda: { uz: "Menlo-Park'dagi ijaraga olingan garaj", ru: 'арендованный гараж в Менло-Парке' }, kim: { uz: 'Larri Peyj va Sergey Brin, Stenford talabalari', ru: 'Ларри Пейдж и Сергей Брин, студенты Стэнфорда' } },
  { id: 'facebook', nom: 'Facebook', yil: 2004, joy: { uz: 'Garvard universiteti', ru: 'Гарвардский университет' }, qayerda: { uz: 'talabalar yotoqxonasi', ru: 'студенческое общежитие' }, kim: { uz: 'Mark Sukerberg', ru: 'Марк Цукерберг' } },
];

// O'yinlar (2-dars «O'yin sanoati»: «Bu o'yinni nechta odam yasagan?»)
export const OYINLAR = [
  { id: 'flappy', nom: 'Flappy Bird', yil: 2013, odam: 1, odamMatn: { uz: '1 kishi', ru: '1 человек' }, kim: { uz: "Vetnamlik dasturchi Dong Nguyen yolg'iz yasagan (bir necha kunda)", ru: 'вьетнамский разработчик Донг Нгуен сделал её один (за несколько дней)' } },
  { id: 'minecraft', nom: 'Minecraft', yil: 2009, odam: 1, odamMatn: { uz: '1 kishi boshlagan', ru: 'начал 1 человек' }, kim: { uz: "Markus Persson yolg'iz boshlagan, keyin Mojang kompaniyasi", ru: 'Маркус Перссон начал один, потом — компания Mojang' } },
  { id: 'gta5', nom: 'GTA V', yil: 2013, odam: 1000, odamMatn: { uz: "1000 dan ortiq", ru: 'больше 1000' }, kim: { uz: "Rockstar Games, ustida 1000 dan ortiq odam ishlagan", ru: 'Rockstar Games, над игрой работали больше 1000 человек' } },
];

// Uchala sinov darsi (SinovYakun «boshqa 2 dars» kartasi)
export const SINOV_DARSLAR = [
  { lessonId: 'sinov-01-ai-v1', ikon: 'ai', nom: { uz: "AI'ni o'zim o'rgataman", ru: 'Сам обучаю ИИ' }, yonalish: { uz: 'AI', ru: 'ИИ' },
    gap: { uz: "AI'ga tosh, qaychi va qog'ozni tanishni o'rgatasiz va u bilan kompyuterga qarshi o'ynaysiz.", ru: 'Научите ИИ узнавать камень, ножницы и бумагу и сыграете с ним против компьютера.' } },
  { lessonId: 'sinov-02-oyin-v1', ikon: 'oyin', nom: { uz: "O'yinimni o'zim o'zgartiraman", ru: 'Сам меняю свою игру' }, yonalish: { uz: "O'yin, kod", ru: 'Игра, код' },
    gap: { uz: "«Tanga ovchisi» o'yinining kodini o'zgartirasiz va o'yinni telefoningizda ochasiz.", ru: 'Измените код игры «Охотник за монетами» и откроете игру на своём телефоне.' } },
  { lessonId: 'sinov-03-sayt-v1', ikon: 'sayt', nom: { uz: 'AI bilan 20 daqiqada saytim', ru: 'Сайт с ИИ за 20 минут' }, yonalish: { uz: 'Sayt, startap', ru: 'Сайт, стартап' },
    gap: { uz: "AI'ga aniq topshiriq yozishni o'rganasiz, sayt yasaysiz va uni telefonda ochasiz.", ru: 'Научитесь писать ИИ точное задание, сделаете сайт и откроете его на телефоне.' } },
];

// Kurs yo'li (ASOS 6-bo'lim KursYoli) — x, y: xarita (1000×250) ichidagi joy; yuqori — yozuv bekat ustida
export const BEKATLAR = [
  { id: 'foundation', nom: { uz: 'Foundation', ru: 'Foundation' }, muddat: { uz: '1,5 oy', ru: '1,5 месяца' }, x: 90, y: 168,
    teglar: [{ uz: 'kod asoslari', ru: 'основы кода' }, { uz: "AI bilan o'yin", ru: 'игра с ИИ' }, { uz: 'birinchi Demo Day', ru: 'первый Demo Day' }],
    izoh: { uz: "Kod asoslarini o'rganasiz, AI bilan o'yin yasaysiz va uni birinchi Demo Day'da ko'rsatasiz.", ru: 'Изучите основы кода, сделаете игру с помощью ИИ и покажете её на первом Demo Day.' } },
  { id: 'sayt', nom: { uz: 'Sayt va JavaScript', ru: 'Сайт и JavaScript' }, x: 262, y: 88, yuqori: true,
    teglar: [{ uz: 'HTML-CSS', ru: 'HTML-CSS' }, { uz: 'JavaScript', ru: 'JavaScript' }, { uz: 'portfolio-sayt', ru: 'сайт-портфолио' }],
    izoh: { uz: "HTML-CSS va JavaScript bilan sayt yasashni o'rganasiz va portfolio-sayt qilasiz.", ru: 'Научитесь делать сайты на HTML-CSS и JavaScript и сделаете сайт-портфолио.' } },
  { id: 'react', nom: { uz: 'React va backend', ru: 'React и бэкенд' }, x: 434, y: 164,
    teglar: [{ uz: 'ilova', ru: 'приложение' }, { uz: 'server', ru: 'сервер' }, { uz: "ma'lumotlar bazasi", ru: 'база данных' }],
    izoh: { uz: "React'da ilova yasaysiz, keyin unga server va ma'lumotlar bazasini qo'shasiz.", ru: 'Сделаете приложение на React, а затем добавите к нему сервер и базу данных.' } },
  { id: 'bot', nom: { uz: 'Botlar va mobil ilova', ru: 'Боты и мобильное приложение' }, x: 604, y: 86, yuqori: true,
    teglar: [{ uz: 'Telegram-bot', ru: 'Telegram-бот' }, { uz: 'AI-agent', ru: 'ИИ-агент' }, { uz: 'React Native', ru: 'React Native' }],
    izoh: { uz: "Telegram-bot, AI-agent va React Native'da telefon ilovasini yasaysiz.", ru: 'Сделаете Telegram-бота, ИИ-агента и мобильное приложение на React Native.' } },
  { id: 'startap', nom: { uz: "O'z startapi", ru: 'Свой стартап' }, x: 772, y: 160,
    teglar: [{ uz: 'real foydalanuvchilar', ru: 'реальные пользователи' }, { uz: "to'lov", ru: 'оплата' }, { uz: "o'sish", ru: 'рост' }],
    izoh: { uz: "Startap yasaysiz va uni real foydalanuvchilarga chiqarasiz: to'lov qabul qilasiz va o'sish ustida ishlaysiz.", ru: 'Создадите стартап и запустите его для реальных пользователей: подключите оплату и будете работать над ростом.' } },
  { id: 'bitiruv', nom: { uz: 'Bitiruv himoyasi', ru: 'Выпускная защита' }, x: 922, y: 84, yuqori: true, oxir: true,
    teglar: [{ uz: 'investorlar', ru: 'инвесторы' }, { uz: 'tadbirkorlar', ru: 'предприниматели' }],
    izoh: { uz: 'Startapingizni investor va tadbirkorlar oldida himoya qilasiz.', ru: 'Защитите свой стартап перед инвесторами и предпринимателями.' } },
];
const KURS_RAQAM = [
  { v: '14', t: { uz: 'modul', ru: 'модулей' } },
  { v: '16,5', t: { uz: 'oy, taxminan', ru: 'месяца, примерно' } },
  { v: '3', t: { uz: 'dars haftasiga', ru: 'урока в неделю' } },
  { v: '8', t: { uz: "Demo Day yo'lda", ru: 'Demo Day по пути' } },
];

// Tadbirlar galereyasi: uch to'plam (ASOS 6-bo'lim, 1 — hakaton, 2 — tadbirlar va musobaqa, 3 — bitiruv va ochiq eshiklar).
// Har to'plam kompyuterda devorni to'liq to'ldiradi (4×3 yoki 3×3 katak); k: katta (2×2), baland (1×2). pos — kesish markazi.
const IZOH = {
  hakaton: { uz: "INHA universitetida o'tkazilgan Kids Hackathon'da 100 dan ortiq o'quvchimiz qatnashgan", ru: 'В Kids Hackathon в университете INHA участвовали более 100 наших учеников' },
  musobaqa: { uz: "O'quvchilarimiz yirik musobaqalarda qatnashadi", ru: 'Наши ученики участвуют в крупных соревнованиях' },
  tadbir: { uz: "Tadbirlarda yangi do'stlar orttirasiz", ru: 'На мероприятиях вы найдёте новых друзей' },
  bitiruv: { uz: 'Bitiruv kechasi: sertifikat topshiriladi', ru: 'Выпускной вечер: вручают сертификаты' },
  ochiq: { uz: "«Ochiq eshiklar kuni»: sovg'alar shu kuni topshiriladi", ru: '«День открытых дверей»: в этот день вручают подарки' },
  hafta: { uz: 'Faqat dars emas: haftada 3 xil tadbir', ru: 'Не только уроки: каждую неделю 3 разных мероприятия' },
};
const F = (id, src, w, h, izoh, q = {}) => ({ id, src, w, h, izoh, ...q });
// F-1130-02 (7-band): har bo'lim — o'z suratlari va har surat — o'z yozuvi. Asosiy surat katta, o'zi almashadi; ostida kichik suratlar qatori.
const TADBIR_TUR = [
  { id: 'hakaton', ikon: 'kod', t: { uz: 'Kids Hackathon', ru: 'Kids Hackathon' }, q: { uz: "INHA universiteti · 100 dan ortiq o'quvchimiz", ru: 'Университет INHA · более 100 наших учеников' }, fotolar: [
    F('h01', IMG_H01, 398, 419, { uz: "Kids Hackathon: 100 dan ortiq o'quvchimiz bir zalda", ru: 'Kids Hackathon: более 100 наших учеников в одном зале' }, { pos: '50% 45%' }),
    F('h08', IMG_H08, 398, 424, { uz: 'Jamoa bilan bitta loyiha ustida', ru: 'Командой над одним проектом' }),
    F('h10', IMG_H10, 398, 424, { uz: "Har stolda — o'z jamoasi va o'z g'oyasi", ru: 'За каждым столом — своя команда и своя идея' }),
    F('h02', IMG_H02, 398, 419, { uz: "Kod yozish — jiddiy ish", ru: 'Писать код — серьёзное дело' }, { pos: '50% 35%' }),
    F('h07', IMG_H07, 398, 424, { uz: 'Loyiha taqdimotiga tayyorgarlik', ru: 'Подготовка к презентации проекта' }),
    F('h09', IMG_H09, 398, 424, { uz: 'INHA universiteti, hakaton jamoasi', ru: 'Университет INHA, команда хакатона' }, { pos: '50% 50%' }),
    F('h05', IMG_H05, 398, 424, { uz: "Hakaton qatnashchilari", ru: 'Участники хакатона' }),
    F('h12', IMG_H12, 398, 425, { uz: "Ekranga to'liq e'tibor", ru: 'Всё внимание — на экран' }),
  ] },
  { id: 'musobaqa', ikon: 'kubok', t: { uz: 'Musobaqalar', ru: 'Соревнования' }, q: { uz: 'Yirik musobaqalarda qatnashamiz', ru: 'Участвуем в крупных соревнованиях' }, fotolar: [
    F('m2', IMG_M2, 259, 259, { uz: 'Katta zalda musobaqa', ru: 'Соревнование в большом зале' }),
    F('m3', IMG_M3, 258, 259, { uz: 'Jamoadoshlar birga ishlaydi', ru: 'Товарищи по команде работают вместе' }),
    F('m1', IMG_M1, 258, 259, { uz: "O'quvchilarimiz musobaqada", ru: 'Наши ученики на соревновании' }),
    F('m4', IMG_M4, 259, 259, { uz: 'Mentorlar yonida', ru: 'Рядом наставники' }),
  ] },
  { id: 'tadbir', ikon: 'kalendar', t: { uz: 'Haftalik tadbirlar', ru: 'Мероприятия каждую неделю' }, q: { uz: "Haftada 3 xil tadbir · yangi do'stlar", ru: '3 разных мероприятия в неделю · новые друзья' }, fotolar: [
    F('t4', IMG_T4, 242, 350, { uz: "Tadbirlarda yangi do'stlar orttirasiz", ru: 'На мероприятиях вы найдёте новых друзей' }, { pos: '50% 30%' }),
    F('t2', IMG_T2, 255, 235, { uz: "VR ko'zoynakni sinab ko'rish", ru: 'Пробуем VR-очки' }),
    F('t3', IMG_T3, 258, 239, { uz: 'Ilmiy shou: tajribalar', ru: 'Научное шоу: опыты' }),
    F('t5', IMG_T5, 257, 235, { uz: 'Sahnada suhbat', ru: 'Беседа на сцене' }),
    F('t1', IMG_T1, 248, 234, { uz: 'Butun guruh bilan', ru: 'Всей группой' }),
  ] },
  { id: 'bitiruv', ikon: 'diplom', t: { uz: 'Bitiruv kechasi', ru: 'Выпускной вечер' }, q: { uz: 'Sertifikat topshiriladi', ru: 'Вручают сертификаты' }, fotolar: [
    F('b4', IMG_B4, 287, 370, { uz: 'Bitiruv kechasi: hamma sertifikati bilan', ru: 'Выпускной вечер: все с сертификатами' }, { pos: '50% 45%' }),
    F('b1', IMG_B1, 251, 234, { uz: 'Sertifikat topshirildi', ru: 'Сертификат вручён' }, { pos: '50% 38%' }),
    F('b2', IMG_B2, 254, 234, { uz: 'Bitiruvchilar mentor bilan', ru: 'Выпускники с наставником' }, { pos: '50% 38%' }),
    F('b3', IMG_B3, 251, 227, { uz: 'Birinchi sertifikat', ru: 'Первый сертификат' }, { pos: '50% 38%' }),
  ] },
  { id: 'ochiq', ikon: 'sovga', t: { uz: 'Ochiq eshiklar kuni', ru: 'День открытых дверей' }, q: { uz: "Sovg'alar shu kuni topshiriladi", ru: 'В этот день вручают подарки' }, fotolar: [
    F('och', IMG_OCHIQ, 547, 300, IZOH.ochiq, { pos: '50% 40%' }),
  ] },
];
// Eski toplam nomlari → boshlang'ich bo'lim (darslar: 1 — hakaton, 2 — tadbir, 3 — bitiruv)
const TOPLAM_BOSH = { hakaton: 'hakaton', tadbir: 'tadbir', bitiruv: 'bitiruv', musobaqa: 'musobaqa', ochiq: 'ochiq' };

const USTOZ_SAVOLLAR = [
  { uz: 'Qayerda ishlaysiz yoki o\'qiysiz?', ru: 'Где вы работаете или учитесь?' },
  { uz: "O'zingiz yasagan eng qiziq narsa nima?", ru: 'Какую самую интересную вещь вы сделали сами?' },
  { uz: "Nega IT'ni tanladingiz?", ru: 'Почему вы выбрали IT?' },
];
const DARS_QADAM = [
  { ikon: 'savol', t: { uz: "Har dars savol bilan boshlanadi va qo'lingizdagi tayyor ish bilan tugaydi", ru: 'Каждый урок начинается с вопроса и заканчивается готовой работой у вас в руках' } },
  { ikon: 'qol', t: { uz: "Tugmalarni o'zingiz bosasiz, kodni o'zingiz yozasiz — ustoz yoningizda", ru: 'Кнопки нажимаете сами, код пишете сами — преподаватель рядом' } },
  { ikon: 'kubok', t: { uz: 'Dars oxirida musobaqa: eng yaxshi natijalar sinf doskasiga yoziladi', ru: 'В конце урока соревнование: лучшие результаты записывают на доску класса' } },
];

// ============================================================================
// 2. Belgilar — chizilgan (SVG), emoji emas (161-qonun)
// ============================================================================
const IKON = {
  savol: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z', 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3', 'M12 17h.01'],
  qol: ['M9 9l5 12 1.8-5.2L21 14Z', 'M7.2 2.2 8 5.1', 'M5.1 8 2.2 7.2', 'M14 4.1 12 6', 'M6 12l-1.9 2'],
  kubok: ['M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M4 22h16', 'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22', 'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22', 'M18 2H6v7a6 6 0 0 0 12 0V2Z'],
  kalendar: ['M8 2v4', 'M16 2v4', 'M3 10h18', 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M8 14h.01', 'M12 14h.01', 'M16 14h.01'],
  sovga: ['M4 8h16a1 1 0 0 1 1 1v3H3V9a1 1 0 0 1 1-1z', 'M12 8v13', 'M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7', 'M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5'],
  diplom: ['M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z', 'M22 10v6', 'M6 12.5V16a6 3 0 0 0 12 0v-3.5'],
  dostlar: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  kod: ['m16 18 6-6-6-6', 'm8 6-6 6 6 6'],
  joy: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z', 'M12 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'],
  bayroq: ['M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z', 'M4 22v-7'],
  chek: ['M20 6 9 17l-5-5'],
  yop: ['M18 6 6 18', 'm6 6 12 12'],
  chap: ['m15 18-6-6 6-6'],
  ong: ['m9 18 6-6-6-6'],
  nusxa: ['M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z', 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'],
  havola: ['M15 3h6v6', 'M10 14 21 3', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'],
  telefon: ['M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M12 18h.01'],
  uy: ['M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8', 'M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
  mikrofon: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'],
  qalam: ['M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z', 'm15 5 4 4'],
  ai: ['M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z'],
  oyin: ['M6 11h4', 'M8 9v4', 'M15 12h.01', 'M18 10h.01', 'M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.41.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.55-.6-6.58-.69-7.26A4 4 0 0 0 17.32 5z'],
  sayt: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M2 9h20', 'M6 6.5h.01', 'M9 6.5h.01'],
  qidir: ['M11 3a8 8 0 1 1 0 16 8 8 0 0 1 0-16z', 'm21 21-4.3-4.3', 'M11 8v6', 'M8 11h6'],
  oq: ['M5 12h14', 'm13 6 6 6-6 6'],
};
function Ikon({ nom, className }) {
  const d = IKON[nom] || [];
  return (
    <svg className={cx('sa-ikon', className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {d.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

// Chizilgan coin: oltin gradient, qalinlik qirrasi, ichki doira, bo'rtma «C» belgisi
export function Tanga({ className }) {
  const u = 'sa' + idToza(useId());
  return (
    <svg className={cx('sa-tanga', className)} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={u + 'a'} x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#FFEB99" /><stop offset="0.55" stopColor="#F8C52B" /><stop offset="1" stopColor="#DE9A08" /></linearGradient>
        <linearGradient id={u + 'b'} x1="0.2" y1="1" x2="0.5" y2="0"><stop offset="0" stopColor="#FFE07A" /><stop offset="1" stopColor="#EBA712" /></linearGradient>
      </defs>
      <circle cx="16" cy="17.3" r="13.6" fill="#B87400" />
      <circle cx="16" cy="15.8" r="13.6" fill={'url(#' + u + 'a)'} />
      <circle cx="16" cy="15.8" r="10" fill={'url(#' + u + 'b)'} stroke="#FFF3C4" strokeOpacity="0.8" strokeWidth="1.1" />
      <path d="M19.46 12.34A4.9 4.9 0 1 0 19.46 19.26" fill="none" stroke="#A96A00" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7.7 11.1a9.5 9.5 0 0 1 6.2-4.9" fill="none" stroke="#FFF8DC" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

// ============================================================================
// 3. Coin hamyoni + useCoin
// ============================================================================
const COIN_KALIT = 'ccSinovCoin:';
const COIN_HODISA = 'cc-sinov-coin';

export function useCoin(lessonId) {
  const kalit = COIN_KALIT + String(lessonId || 'sinov');
  const manba = useRef(Math.random().toString(36).slice(2));
  const oqi = useCallback(() => { const a = lsOqi(kalit, []); return Array.isArray(a) ? a.filter((x) => typeof x === 'string') : []; }, [kalit]);
  const [ids, setIds] = useState(oqi);
  const ref = useRef(ids);
  useEffect(() => {
    const yangi = oqi();
    ref.current = yangi;
    setIds(yangi);
    const tingla = (e) => {
      if (e.type === 'storage' && e.key !== kalit) return;
      if (e.type === COIN_HODISA && (!e.detail || e.detail.kalit !== kalit || e.detail.manba === manba.current)) return;
      const a = oqi();
      ref.current = a;
      setIds(a);
    };
    window.addEventListener('storage', tingla);
    window.addEventListener(COIN_HODISA, tingla);
    return () => { window.removeEventListener('storage', tingla); window.removeEventListener(COIN_HODISA, tingla); };
  }, [kalit, oqi]);
  const saqla = useCallback((a) => {
    ref.current = a;
    setIds(a);
    lsYoz(kalit, a.length ? a : null);
    try { window.dispatchEvent(new CustomEvent(COIN_HODISA, { detail: { kalit, manba: manba.current } })); } catch (_) { /* eski brauzer — boshqa hamyon yangilanmaydi */ }
  }, [kalit]);
  const qosh = useCallback((vazifaId) => {
    const id = String(vazifaId);
    if (ref.current.includes(id)) return false;
    saqla([...ref.current, id]);
    return true;
  }, [saqla]);
  const bormi = useCallback((vazifaId) => ref.current.includes(String(vazifaId)), []);
  const tozala = useCallback(() => saqla([]), [saqla]);
  return { soni: ids.length, qosh, bormi, tozala, vazifalar: ids };
}

export function CoinHamyon({ soni = 0, til = 'uz', ixcham = false, className }) {
  const oldin = useRef(soni);
  const [tush, setTush] = useState(0);
  useEffect(() => {
    if (soni > oldin.current) setTush((k) => k + 1);
    oldin.current = soni;
  }, [soni]);
  const yozuv = shakl(S.vazifaShakl, soni, til);
  const aria = mt(S.hamyonAria, til) + ': ' + soni;
  return (
    <span className={cx('sa-hamyon', className)} role="status" aria-live="polite" aria-label={aria} title={aria}>
      <span className="sa-hamyon-t">
        <span className="sa-hamyon-chek" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        {tush > 0 && <span key={tush} className="sa-hamyon-chek sa-hamyon-tush" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>}
      </span>
      <b key={'n' + tush} className={cx('sa-hamyon-n', tush > 0 && 'bump')}>{soni}</b>
      {!ixcham && <span className="sa-hamyon-y">{yozuv}</span>}
    </span>
  );
}

// ============================================================================
// 4. CoddyCamp bloki — 4 bo'lak, yorliqlar bilan
// ============================================================================
const BOLAK_IKON = ['mikrofon', 'savol', 'sovga', 'kalendar'];

export function CoddyCampBlok({ til = 'uz', toplam = 'hakaton', vazifalar = 0, boshlash = 0, onTugadi, onBolak }) {
  const uid = 'sa' + idToza(useId());
  const [faol, setFaol] = useState(boshlash);
  const [korildi, setKorildi] = useState(() => [boshlash]);
  const [savol, setSavol] = useState(null);
  const [berilgan, setBerilgan] = useState([]);
  const [sovga, setSovga] = useState(null);
  const tugadi = useRef(false);
  const och = (i) => {
    setFaol(i);
    setKorildi((a) => (a.includes(i) ? a : [...a, i]));
    if (onBolak) onBolak(i);
  };
  useEffect(() => {
    if (korildi.length >= 4 && !tugadi.current) { tugadi.current = true; if (onTugadi) onTugadi(); }
  }, [korildi, onTugadi]);
  const savolTanla = (i) => {
    if (savol != null && savol !== i) setBerilgan((a) => (a.includes(savol) ? a : [...a, savol]));
    setSavol(i);
  };
  const yorliqKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const j = (faol + (e.key === 'ArrowRight' ? 1 : 3)) % 4;
    och(j);
    const el = document.getElementById(uid + 't' + j);
    if (el) el.focus();
  };
  return (
    <div className="sa-blok">
      <div className="sa-yorliqlar" role="tablist" aria-label="CoddyCamp" onKeyDown={yorliqKey}>
        {S.bolak.map((b, i) => {
          const on = faol === i;
          const kor = korildi.includes(i);
          return (
            <button key={i} id={uid + 't' + i} type="button" role="tab" aria-selected={on} aria-controls={uid + 'p'} tabIndex={on ? 0 : -1}
              className={cx('sa-yorliq', on && 'on', kor && 'korildi')} onClick={() => och(i)}>
              <span className="sa-yorliq-ikon"><Ikon nom={BOLAK_IKON[i]} /></span>
              <span className="sa-yorliq-t"><small>{String(i + 1).padStart(2, '0')}</small><b>{mt(b, til)}</b></span>
              {kor && !on && <span className="sa-yorliq-chek" aria-hidden="true"><Ikon nom="chek" /></span>}
            </button>
          );
        })}
      </div>
      <div className="sa-panel sa-kir" key={faol} id={uid + 'p'} role="tabpanel" aria-labelledby={uid + 't' + faol}>
        {faol === 0 && <UstozBolak til={til} tanlov={savol} berilgan={berilgan} onTanla={savolTanla} />}
        {faol === 1 && <DarsBolak til={til} />}
        {faol === 2 && <DokonBolak til={til} vazifalar={vazifalar} tanlov={sovga} onTanla={setSovga} />}
        {faol === 3 && <Tadbirlar til={til} toplam={toplam} />}
      </div>
    </div>
  );
}

function UstozBolak({ til, tanlov, berilgan, onTanla }) {
  return (
    <div className="sa-ustoz">
      <div className={cx('sa-ustoz-sahna', tanlov != null && 'on')} aria-live="polite">
        <svg className="sa-ustoz-qoshtirnoq" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 9 3 26 0l3 7C19 10 14 16 14 24h12v24H0Zm35 0V28C35 12 44 3 61 0l3 7c-10 3-15 9-15 17h12v24H35Z" /></svg>
        {tanlov == null ? (
          <div className="sa-ustoz-bosh">
            <span className="sa-ustoz-mik"><Ikon nom="mikrofon" /></span>
            <b>{mt(S.savolTanlang, til)}</b>
            <span className="sa-ustoz-bosh-k">{mt(S.savolTanlangIzoh, til)}</span>
          </div>
        ) : (
          <div key={tanlov} className="sa-ustoz-savol sa-kir">
            <span className="sa-ustoz-n">{mt(S.savol, til)} {tanlov + 1} / 3</span>
            <p className="sa-ustoz-q">{mt(USTOZ_SAVOLLAR[tanlov], til)}</p>
            <span className="sa-ustoz-holat"><span className="sa-tolqin" aria-hidden="true"><i /><i /><i /><i /></span>{mt(S.ustozJavobBeryapti, til)}</span>
          </div>
        )}
      </div>
      <div className="sa-ustoz-royxat">
        {USTOZ_SAVOLLAR.map((q, i) => {
          const on = tanlov === i;
          const ok = berilgan.includes(i) && !on;
          return (
            <button key={i} type="button" className={cx('sa-ustoz-btn', on && 'on', ok && 'ok')} aria-pressed={on} onClick={() => onTanla(i)}>
              <span className="sa-ustoz-btn-n">{ok ? <Ikon nom="chek" /> : i + 1}</span>
              <span className="sa-ustoz-btn-t">{mt(q, til)}{on && <em className="sa-ustoz-btn-holat"><span className="sa-tolqin" aria-hidden="true"><i /><i /><i /><i /></span>{mt(S.ustozJavobBeryapti, til)}</em>}</span>
            </button>
          );
        })}
        <div className="sa-ustoz-izoh"><Ikon nom="qalam" /><span>{mt(S.ustozIzoh, til)}</span></div>
      </div>
    </div>
  );
}

function DarsBolak({ til }) {
  return (
    <div className="sa-dars">
      <ol className="sa-dars-yol">
        {DARS_QADAM.map((q, i) => (
          <li key={i} className="sa-dars-q sa-kir" style={{ animationDelay: i * 120 + 'ms' }}>
            <span className="sa-dars-ikon"><Ikon nom={q.ikon} /><small>{String(i + 1).padStart(2, '0')}</small></span>
            <div className="sa-dars-t">{mt(q.t, til)}</div>
          </li>
        ))}
      </ol>
      <div className="sa-dars-hafta">
        <span className="sa-dars-hafta-ikon"><Ikon nom="kalendar" /></span>
        <b>{mt(S.haftasiga, til)}</b>
        <span className="sa-dars-nuqta" aria-hidden="true"><i /><i /><i /></span>
      </div>
    </div>
  );
}

const narxJoy = (g) => {
  const [x1, y1, x2, y2] = g.yorliq;
  return { left: ((x1 - 3) / g.w) * 100 + '%', top: ((y1 - 3) / g.h) * 100 + '%', width: ((x2 - x1 + 7) / g.w) * 100 + '%', height: ((y2 - y1 + 7) / g.h) * 100 + '%' };
};

function DokonBolak({ til, vazifalar, tanlov, onTanla }) {
  const s = SOVGALAR.find((x) => x.id === tanlov);
  const [hOld, hKeyin] = mt(S.bugunSizVazifa, til).split('{n}');
  return (
    <div className="sa-dokon">
      <div className="sa-dokon-yuqori">
        <div className="sa-vitrina" role="radiogroup" aria-label={mt(S.bolak[2], til)}>
          {SOVGALAR.map((g) => {
            const on = tanlov === g.id;
            return (
              <button key={g.id} type="button" role="radio" aria-checked={on} className={cx('sa-sovga', on && 'on')} onClick={() => onTanla(g.id)}>
                <span className="sa-sovga-rasm" style={{ aspectRatio: g.w + ' / ' + g.h }}>
                  <img src={g.rasm} alt="" draggable="false" />
                  <span className="sa-sovga-narx" style={narxJoy(g)}><Tanga />{son(g.narx)}</span>
                </span>
                <span className="sa-sovga-nom">{mt(g.nom, til)}</span>
                {on && <span className="sa-sovga-belgi" aria-hidden="true"><Ikon nom="chek" /></span>}
              </button>
            );
          })}
        </div>
        <div className="sa-dokon-hamyon">
          <img className="sa-dokon-coin" src={IMG_COIN} alt="" draggable="false" />
          <span className="sa-dokon-hamyon-m">{hOld}<b>{vazifalar}</b>{(hKeyin || '').replace('{sh}', shakl(S.vazifaShakl, vazifalar, til))}</span>
        </div>
      </div>
      <div className="sa-dokon-past">
        <p key={tanlov || 'yoq'} className={cx('sa-dokon-kerak', s && 'on sa-kir')} aria-live="polite">
          {s ? <>{mt(S.sovgaKerak, til)[0]}<b>{son(s.narx)} {shakl(S.coinShakl, s.narx, til)}</b>{mt(S.sovgaKerak, til)[1]}</> : mt(S.sovgaTanlang, til)}
        </p>
        <p className="sa-dokon-izoh">{mt(S.coinIzoh, til)}</p>
      </div>
    </div>
  );
}

// ============================================================================
// 5. Tadbirlar — yozuvlar + foto-devor + kattalashtirish oynasi
// ============================================================================
export function Tadbirlar({ til = 'uz', toplam = 'hakaton' }) {
  const boshId = TOPLAM_BOSH[toplam] || 'hakaton';
  const [joriy, setJoriy] = useState(boshId);
  const [i, setI] = useState(0);
  const [ochiq, setOchiq] = useState(null);
  const [toxta, setToxta] = useState(false);
  useEffect(() => { setJoriy(boshId); setI(0); setOchiq(null); }, [boshId]);
  const tur = TADBIR_TUR.find((x) => x.id === joriy) || TADBIR_TUR[0];
  const n = tur.fotolar.length;
  const f = tur.fotolar[Math.min(i, n - 1)];
  const harakatsiz = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Asosiy surat o'zi almashadi (4 s); bola biror narsani bossa yoki kursor ustida tursa — to'xtaydi
  useEffect(() => {
    if (n < 2 || toxta || ochiq != null || harakatsiz) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 4000);
    return () => clearTimeout(t);
  }, [i, n, toxta, ochiq, harakatsiz]);
  const tanla = (id) => { setJoriy(id); setI(0); setToxta(false); };
  return (
    <div className="sa-tadbir">
      <div className="sa-tadbir-ich">
        <ul className="sa-turlar" role="tablist">
          {TADBIR_TUR.map((x) => (
            <li key={x.id}>
              <button type="button" role="tab" aria-selected={x.id === joriy} className={cx('sa-tur', x.id === joriy && 'on')} onClick={() => tanla(x.id)}>
                <span className="sa-tur-ikon"><Ikon nom={x.ikon} /></span>
                <span className="sa-tur-m"><b>{mt(x.t, til)}</b><small>{mt(x.q, til)}</small></span>
                <span className="sa-tur-son">{x.fotolar.length}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="sa-sahna" onMouseEnter={() => setToxta(true)} onMouseLeave={() => setToxta(false)}>
          {n > 1 && <div key={joriy + ':' + i + ':' + toxta} className="sa-sahna-bar" aria-hidden="true">{tur.fotolar.map((x, j) => <i key={x.id} className={j < i ? 'tola' : j === i ? (toxta || harakatsiz ? 'tola' : 'yur') : ''} />)}</div>}
          <button key={joriy + f.id} type="button" className="sa-sahna-rasm sa-kir" onClick={() => setOchiq(i)} aria-label={mt(S.kattalashtir, til) + ': ' + mt(f.izoh, til)}>
            <img src={f.src} alt="" draggable="false" style={{ objectPosition: f.pos || '50% 40%' }} />
            <span className="sa-sahna-yozuv"><small>{mt(tur.t, til)}</small><b>{mt(f.izoh, til)}</b></span>
            <span className="sa-foto-lupa" aria-hidden="true"><Ikon nom="qidir" /></span>
          </button>
          {n > 1 && <button type="button" className="sa-sahna-o chap" aria-label={mt(S.oldingi, til)} onClick={() => { setToxta(true); setI((i - 1 + n) % n); }}><Ikon nom="chap" /></button>}
          {n > 1 && <button type="button" className="sa-sahna-o ong" aria-label={mt(S.keyingi, til)} onClick={() => { setToxta(true); setI((i + 1) % n); }}><Ikon nom="ong" /></button>}
          {n > 1 && <div className="sa-sahna-qator">{tur.fotolar.map((x, j) => (
            <button key={x.id} type="button" className={cx('sa-kichik', j === i && 'on')} aria-label={mt(x.izoh, til)} onClick={() => { setToxta(true); setI(j); }}>
              <img src={x.src} alt="" draggable="false" style={{ objectPosition: x.pos || '50% 40%' }} />
            </button>))}</div>}
        </div>
      </div>
      {ochiq != null && <FotoOyna til={til} fotolar={tur.fotolar} i={ochiq} onI={(j) => { setOchiq(j); setI(j); }} onYop={() => setOchiq(null)} />}
    </div>
  );
}

function FotoOyna({ til, fotolar, i, onI, onYop }) {
  const n = fotolar.length;
  const f = fotolar[i];
  const yopRef = useRef(null);
  const oldingiFokus = useRef(null);
  const tegish = useRef(null);
  const yur = useCallback((d) => onI((i + d + n) % n), [i, n, onI]);
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onYop(); }
      else if (e.key === 'ArrowLeft') yur(-1);
      else if (e.key === 'ArrowRight') yur(1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [yur, onYop]);
  useEffect(() => {
    oldingiFokus.current = document.activeElement;
    if (yopRef.current) yopRef.current.focus();
    return () => { const el = oldingiFokus.current; if (el && el.focus) el.focus(); };
  }, []);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div className="sa-oyna" role="dialog" aria-modal="true" aria-label={mt(f.izoh, til)} onClick={onYop}
      onTouchStart={(e) => { tegish.current = e.touches[0] ? e.touches[0].clientX : null; }}
      onTouchEnd={(e) => { const x0 = tegish.current; const t = e.changedTouches[0]; if (x0 == null || !t) return; const d = t.clientX - x0; if (Math.abs(d) > 45) yur(d < 0 ? 1 : -1); tegish.current = null; }}>
      <figure className="sa-oyna-ich" onClick={(e) => e.stopPropagation()}>
        <span key={f.id} className="sa-oyna-rasm sa-kir" style={{ '--w': f.w, '--h': f.h }}><img src={f.src} alt={mt(f.izoh, til)} draggable="false" /></span>
        <figcaption className="sa-oyna-yozuv"><span>{mt(f.izoh, til)}</span><small>{i + 1} / {n}</small></figcaption>
      </figure>
      <button type="button" ref={yopRef} className="sa-oyna-yop" aria-label={mt(S.yopish, til)} onClick={(e) => { e.stopPropagation(); onYop(); }}><Ikon nom="yop" /></button>
      {n > 1 && <button type="button" className="sa-oyna-o chap" aria-label={mt(S.oldingi, til)} onClick={(e) => { e.stopPropagation(); yur(-1); }}><Ikon nom="chap" /></button>}
      {n > 1 && <button type="button" className="sa-oyna-o ong" aria-label={mt(S.keyingi, til)} onClick={(e) => { e.stopPropagation(); yur(1); }}><Ikon nom="ong" /></button>}
    </div>,
    document.body,
  );
}

// ============================================================================
// 6. Kurs yo'li — yo'l xaritasi (kompyuter: gorizontal yo'l; telefon: tik yo'nalish)
// ============================================================================
// Yo'l chizig'i bekatlar orqali silliq egri (Catmull-Rom → kubik Bezye); boshi va oxiri bekatlardan biroz tashqarida.
const yolChiz = () => {
  const b = BEKATLAR.map((s) => [s.x, s.y]);
  const p = [[b[0][0] - 60, b[0][1] + 6], ...b, [b[b.length - 1][0] + 52, b[b.length - 1][1] - 12]];
  const q = [[p[0][0] - 60, p[0][1]], ...p, [p[p.length - 1][0] + 60, p[p.length - 1][1]]];
  let d = 'M' + p[0][0] + ' ' + p[0][1];
  for (let i = 1; i < q.length - 2; i++) {
    const [a, c, e, g] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
    const c1 = [c[0] + (e[0] - a[0]) / 6, c[1] + (e[1] - a[1]) / 6];
    const c2 = [e[0] - (g[0] - c[0]) / 6, e[1] - (g[1] - c[1]) / 6];
    d += ' C' + c1.map((v) => v.toFixed(1)).join(' ') + ' ' + c2.map((v) => v.toFixed(1)).join(' ') + ' ' + e[0] + ' ' + e[1];
  }
  return { d, bosh: p[0], oxir: p[p.length - 1] };
};
const YOL = yolChiz();

// faol — tashqaridan yondiriladigan (ochiq) bekat: indeks (0–5) yoki id ('foundation' · 'sayt' · 'react' · 'bot' · 'startap' · 'bitiruv').
// faol o'zgarsa bekat qayta ochiladi; o'quvchi baribir boshqa bekatlarni bosib ko'ra oladi. Berilmasa — Foundation («Siz shu yerdasiz»).
const bekatIndeks = (f) => {
  if (typeof f === 'number' && f >= 0 && f < BEKATLAR.length) return Math.floor(f);
  const i = BEKATLAR.findIndex((s) => s.id === f);
  return i >= 0 ? i : 0;
};

export function KursYoli({ til = 'uz', faol = 0, onTanla, children }) {
  const fi = bekatIndeks(faol);
  const [tanlov, setTanlov] = useState(fi);
  useEffect(() => { setTanlov(fi); }, [fi]);
  const tanla = (i) => { setTanlov(i); if (onTanla) onTanla(i, BEKATLAR[i].id); };
  const b = BEKATLAR[tanlov];
  const teglar = (s) => <span className="sa-yol-teglar">{s.teglar.map((t, j) => <span key={j}>{mt(t, til)}</span>)}</span>;
  return (
    <div className="sa-yol">
      <div className="sa-yol-xarita">
        <svg className="sa-yol-svg" viewBox="0 0 1000 250" aria-hidden="true" focusable="false">
          <path d={YOL.d} className="sa-yol-yelka" />
          <path d={YOL.d} className="sa-yol-asfalt" />
          <path d={YOL.d} className="sa-yol-chiziq" />
          <g transform={'translate(' + YOL.oxir[0] + ' ' + YOL.oxir[1] + ')'} className="sa-yol-marra">
            <path d="M0 0V-38" stroke={ASFALT} strokeWidth="3" strokeLinecap="round" />
            <path d="M0 -38h22v14H0z" fill="#FFFFFF" stroke={ASFALT} strokeWidth="1.5" />
            <path d="M0 -38h5.5v7H0zM11 -38h5.5v7H11zM5.5 -31h5.5v7H5.5zM16.5 -31h5.5v7h-5.5z" fill={ASFALT} />
          </g>
        </svg>
        {BEKATLAR.map((s, i) => (
          <button key={s.id} type="button" className={cx('sa-bekat', i === tanlov && 'on', i === 0 && 'joriy', s.yuqori ? 'yuqori' : 'past', s.oxir && 'oxir')}
            style={{ left: s.x / 10 + '%', top: (s.y / 250) * 100 + '%' }} aria-pressed={i === tanlov} onClick={() => tanla(i)}>
            <span className="sa-bekat-n">{s.oxir ? <Ikon nom="bayroq" /> : i + 1}</span>
            <span className="sa-bekat-yozuv"><b>{mt(s.nom, til)}</b>{s.muddat && <small>{mt(s.muddat, til)}</small>}</span>
          </button>
        ))}
        <span className="sa-yol-siz" style={{ left: BEKATLAR[0].x / 10 + '%', top: (BEKATLAR[0].y / 250) * 100 + '%' }}><Ikon nom="joy" />{mt(S.sizShu, til)}</span>
      </div>
      <div className="sa-yol-izoh" aria-live="polite">
        <span className="sa-yol-izoh-n">{b.oxir ? <Ikon nom="bayroq" /> : tanlov + 1}</span>
        <div key={tanlov} className="sa-yol-izoh-m sa-kir">
          <b>{mt(b.nom, til)}{b.muddat && <small>{mt(b.muddat, til)}</small>}</b>
          <p>{mt(b.izoh, til)}</p>
          {teglar(b)}
        </div>
      </div>
      <ol className="sa-yol-royxat">
        {BEKATLAR.map((s, i) => (
          <li key={s.id} className={cx('sa-yr', i === tanlov && 'on', i === 0 && 'joriy')}>
            <button type="button" className="sa-yb" aria-expanded={i === tanlov} onClick={() => tanla(i)}>
              <span className="sa-bekat-n">{s.oxir ? <Ikon nom="bayroq" /> : i + 1}</span>
              <span className="sa-yb-t"><b>{mt(s.nom, til)}</b>{s.muddat && <small>{mt(s.muddat, til)}</small>}{i === 0 && <em className="sa-yb-siz"><Ikon nom="joy" />{mt(S.sizShu, til)}</em>}</span>
            </button>
            {i === tanlov && <div className="sa-yb-izoh sa-kir"><p>{mt(s.izoh, til)}</p>{teglar(s)}</div>}
          </li>
        ))}
      </ol>
      <div className="sa-yol-raqam">
        {KURS_RAQAM.map((r, i) => <div key={i} className="sa-yol-r"><b>{r.v}</b><span>{mt(r.t, til)}</span></div>)}
      </div>
      {children}
    </div>
  );
}

// ============================================================================
// 7. Maosh taxmini — slider → «Tekshirish» → bitta shkalada taxmin va haqiqiy oraliq → jadval
// ============================================================================
export function MaoshTaxmin({ til = 'uz', taxmin = null, onTugadi }) {
  const [mn, mx] = MAOSH.shkala;
  const [a, b] = MAOSH.javob;
  const [q, setQ] = useState(taxmin != null ? Number(taxmin) : 1500);
  const [ochiq, setOchiq] = useState(taxmin != null);
  const ichida = q >= a && q <= b;
  const p = (v) => (Math.min(mx, Math.max(mn, v)) - mn) / (mx - mn);
  const tekshir = () => { setOchiq(true); if (onTugadi) onTugadi({ taxmin: q, ichida }); };
  const belgilar = [0, 1000, 2000, 3000];
  return (
    <div className={cx('sa-maosh', ochiq && 'ochiq')}>
      <div className="sa-maosh-chap">
        <p className="sa-maosh-savol">{mt(S.maoshSavol, til)}</p>
        <div className="sa-maosh-qiymat"><small>{mt(S.taxminim, til)}</small><b>{dollar(q)}</b><span>{mt(S.oyiga, til)}</span></div>
        <div className="sa-slider" style={{ '--p': p(q) }}>
          <span className="sa-slider-iz" aria-hidden="true" />
          {ochiq && <span className="sa-slider-oraliq" style={{ '--a': p(a), '--b': p(b) }} aria-hidden="true"><em>{oraliq(a, b)}</em></span>}
          <input type="range" min={mn} max={mx} step="50" value={q} disabled={ochiq} aria-label={mt(S.slayderAria, til)} aria-valuetext={dollar(q)}
            onChange={(e) => setQ(Number(e.target.value))} />
          {ochiq && <span className="sa-slider-siz" aria-hidden="true">{mt(S.siz, til)}</span>}
        </div>
        <div className="sa-slider-belgi" aria-hidden="true">{belgilar.map((v) => <span key={v} style={{ '--p': p(v) }}>{dollar(v)}</span>)}</div>
        {!ochiq ? (
          <QTugma className="sa-maosh-btn" onClick={tekshir}>{mt(S.tekshirish, til)}</QTugma>
        ) : (
          <div className={cx('sa-maosh-hukm sa-kir', ichida && 'ok')} role="status">
            <b>{ichida
              ? mt(S.topdingiz, til) + ': ' + mt(S.taxminan, til) + ' ' + oraliq(a, b) + ' ' + mt(S.oyiga, til) + '.'
              : mt(S.taxminingiz, til) + ': ' + dollar(q) + ' · ' + mt(S.haqiqatda, til) + ': ' + mt(S.taxminan, til) + ' ' + oraliq(a, b) + '.'}</b>
            <span>{mt(S.maoshSabab, til)}</span>
          </div>
        )}
      </div>
      <div className={cx('sa-mj', !ochiq && 'yopiq')}>
        <div className="sa-mj-bosh"><b>{mt(S.jadvalSar, til)}</b><span className="sa-mj-manba">{mt(S.manba, til)}</span></div>
        <div className="sa-mj-q sa-mj-sar"><span>{mt(S.daraja, til)}</span><span>{mt(S.ozbekiston, til)}</span><span>{mt(S.aqsh, til)}</span></div>
        {MAOSH.darajalar.map((d, i) => (
          <div key={d.id} className={cx('sa-mj-q', ochiq && 'sa-kir')} style={ochiq ? { animationDelay: 120 + i * 110 + 'ms' } : undefined}>
            <span className="sa-mj-d"><b>{d.nom}</b><small>{mt(d.izoh, til)}</small></span>
            <span className={cx('sa-mj-v', i === 0 && ochiq && 'urgu')}><i>{mt(S.ozbekiston, til)}</i>{ochiq ? oraliq(d.uz[0], d.uz[1]) : '$ ? ? ?'}</span>
            <span className="sa-mj-v"><i>{mt(S.aqsh, til)}</i>{ochiq ? oraliq(d.aqsh[0], d.aqsh[1]) : '$ ? ? ?'}</span>
          </div>
        ))}
        {!ochiq && <div className="sa-mj-yopiq-t">{mt(S.jadvalYopiq, til)}</div>}
      </div>
    </div>
  );
}

// ============================================================================
// 8. Sinf doskasi — proyektor uchun podium; ustoz ism va natijani yozadi
// ============================================================================
const DOSKA_KALIT = 'ccSinovDoska:';
const ISM_MAX = 24;
const NATIJA_MAX = 14;
const doskaToza = (v) => [0, 1, 2].map((i) => {
  const x = Array.isArray(v) && v[i] && typeof v[i] === 'object' ? v[i] : {};
  return { ism: typeof x.ism === 'string' ? x.ism.slice(0, ISM_MAX) : '', natija: typeof x.natija === 'string' ? x.natija.slice(0, NATIJA_MAX) : '' };
});
const bosHarf = (s) => { const t = String(s || '').trim(); return t ? Array.from(t)[0].toUpperCase() : ''; };

export function SinfDoskasi({ til = 'uz', lessonId, kalit = 'doska', natijaOrin }) {
  const k = DOSKA_KALIT + String(lessonId || 'sinov') + ':' + kalit;
  const [q, setQ] = useState(() => doskaToza(lsOqi(k, null)));
  const [tahrir, setTahrir] = useState(false);
  const birinchi = useRef(null);
  useEffect(() => { setQ(doskaToza(lsOqi(k, null))); }, [k]);
  useEffect(() => { if (tahrir && birinchi.current) birinchi.current.focus(); }, [tahrir]);
  const bor = q.some((x) => x.ism.trim() || x.natija.trim());
  const yoz = (i, maydon, v) => {
    const yangi = q.map((x, j) => (j === i ? { ...x, [maydon]: v.slice(0, maydon === 'ism' ? ISM_MAX : NATIJA_MAX) } : x));
    setQ(yangi);
    lsYoz(k, yangi.some((x) => x.ism.trim() || x.natija.trim()) ? yangi : null);
  };
  const tozala = () => { setQ(doskaToza(null)); lsYoz(k, null); };
  const orinNom = (i) => (til === 'ru' ? (i + 1) + mt(S.orin, til) : (i + 1) + mt(S.orin, til));
  return (
    <div className={cx('sa-doska', tahrir && 'tahrir')}>
      <div className="sa-doska-taxta">
        <span className="sa-doska-nom"><Ikon nom="kubok" />{mt(S.sinfDoskasi, til)}</span>
        <div className={cx('sa-podium', !bor && !tahrir && 'bosh')}>
          {!bor && !tahrir && <div className="sa-podium-bosh"><Ikon nom="qalam" />{mt(S.doskaBosh, til)}</div>}
          {[0, 1, 2].map((i) => {
            const x = q[i];
            const tola = !!(x.ism.trim() || x.natija.trim());
            return (
              <div key={i} className={cx('sa-pod', 'o' + (i + 1), tola && 'tola')}>
                <div className="sa-pod-kim">
                  {tahrir ? (
                    <>
                      <input ref={i === 0 ? birinchi : undefined} className="sa-pod-inp" value={x.ism} maxLength={ISM_MAX} placeholder={mt(S.ism, til)}
                        aria-label={orinNom(i) + ': ' + mt(S.ism, til)} onChange={(e) => yoz(i, 'ism', e.target.value)} />
                      <input className="sa-pod-inp kichik" value={x.natija} maxLength={NATIJA_MAX} placeholder={natijaOrin ? mt(natijaOrin, til) : mt(S.natija, til)}
                        aria-label={orinNom(i) + ': ' + mt(S.natija, til)} onChange={(e) => yoz(i, 'natija', e.target.value)} />
                    </>
                  ) : tola ? (
                    <>
                      <span className="sa-pod-avatar sa-kir">{bosHarf(x.ism) || i + 1}</span>
                      <b className="sa-pod-ism" title={x.ism}>{x.ism || '—'}</b>
                      {x.natija && <span className="sa-pod-natija">{x.natija}</span>}
                    </>
                  ) : (
                    <span className="sa-pod-avatar bosh" aria-hidden="true" />
                  )}
                </div>
                <div className="sa-pod-ustun" aria-label={orinNom(i)}><span className="sa-pod-orin">{i + 1}</span></div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="sa-doska-past">
        <span className="sa-doska-sovga"><span className="sa-doska-sovga-i"><Ikon nom="sovga" /></span>{mt(S.sovgaQator, til)}</span>
        <div className="sa-doska-tugma">
          {tahrir && bor && <QTugma ikkinchi className="sa-doska-toza" onClick={tozala}>{mt(S.tozalash, til)}</QTugma>}
          <QTugma ikkinchi={!tahrir} className="sa-doska-yoz" onClick={() => setTahrir(!tahrir)}>{tahrir ? mt(S.tayyor, til) : mt(bor ? S.ozgartirish : S.yozish, til)}</QTugma>
        </div>
      </div>
    </div>
  );
}

// Ustozga eslatma — faqat jonli darsda ustoz ekranida (AI Startup MentorNote, 111-qonun bilan bir xil g'oya). O'quvchiga ko'rinmaydi.
//   <UstozEslatma til live={{ mode }} e={{ v: { uz }, d: { uz }, m: 5 }} />   v — ekran nima uchun · d — ustoz nima qiladi · m — daqiqa
export function UstozEslatma({ til = 'uz', live, e }) {
  const [ochiq, setOchiq] = useState(true);
  if (!e || !live || live.mode !== 'mentor') return null;
  return (
    <div className={cx('sa-ue', ochiq && 'ochiq')}>
      <button type="button" className="sa-ue-bosh" onClick={() => setOchiq(!ochiq)} aria-expanded={ochiq}>
        <Ikon nom="mikrofon" /><b>{mt(S.ustozEslatma, til)}</b>{e.m ? <span className="sa-ue-vaqt">{e.m} {mt(S.daqiqa, til)}</span> : null}
        <span className="sa-ue-och">{ochiq ? mt(S.yopish, til) : mt(S.ochish, til)}</span>
      </button>
      {ochiq && <div className="sa-ue-ich">
        {e.v && <p><b>{mt(S.nimaUchun, til)}</b> {mt(e.v, til)}</p>}
        {e.d && <p><b>{mt(S.siz, til)}</b> {mt(e.d, til)}</p>}
      </div>}
    </div>
  );
}

// SinfDoskasi — oynada (F-1130-02: doska sahifa pastida turganda skroll ko'payib ketdi). Darsda faqat tugma turadi; ustoz proyektorda ochadi.
//   <DoskaTugma til lessonId kalit natijaOrin />   — Esc, fon yoki «×» bilan yopiladi
export function DoskaTugma({ til = 'uz', lessonId, kalit = 'doska', natijaOrin, className }) {
  const [ochiq, setOchiq] = useState(false);
  const yopRef = useRef(null);
  useEffect(() => {
    if (!ochiq) return undefined;
    const k = (e) => { if (e.key === 'Escape') setOchiq(false); };
    window.addEventListener('keydown', k);
    if (yopRef.current) yopRef.current.focus();
    return () => window.removeEventListener('keydown', k);
  }, [ochiq]);
  return (
    <>
      <button type="button" className={cx('sa-doska-ochar', className)} onClick={() => setOchiq(true)}>
        <span className="sa-doska-ochar-i"><Ikon nom="kubok" /></span>
        <span className="sa-doska-ochar-m"><b>{mt(S.sinfDoskasi, til)}</b><small>{mt(S.sovgaQator, til)}</small></span>
      </button>
      {ochiq && typeof document !== 'undefined' && createPortal(
        <div className="sa-doska-oyna" role="dialog" aria-modal="true" aria-label={mt(S.sinfDoskasi, til)} onClick={() => setOchiq(false)}>
          <div className="sa-doska-oyna-ich" onClick={(e) => e.stopPropagation()}>
            <button type="button" ref={yopRef} className="sa-oyna-yop" aria-label={mt(S.yopish, til)} onClick={() => setOchiq(false)}><Ikon nom="yop" /></button>
            <SinfDoskasi til={til} lessonId={lessonId} kalit={kalit} natijaOrin={natijaOrin} />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

// ============================================================================
// 9. Havola va QR — ma'lumot JSON → base64url → «#» dan keyin (serverga bormaydi)
// ============================================================================
const b64urlYoz = (matn) => {
  const b = new TextEncoder().encode(String(matn));
  let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64urlOqi = (kod) => {
  const s = kod.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(s + '==='.slice((s.length + 3) % 4));
  const b = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
  return new TextDecoder('utf-8', { fatal: true }).decode(b);
};

export function havolaYasa(sahifa, data) {
  const yol = String(sahifa || '').replace(/^\/+/, '');
  const havola = SAYT_MANZIL + '/' + yol + '#' + b64urlYoz(JSON.stringify(data == null ? {} : data));
  const uzunlik = havola.length;
  const qr = qrBayt(havola).length <= QR_SIGIM;
  return { havola, uzunlik, qr, ogohlantirish: !qr ? S.qrSigmaydi : uzunlik > HAVOLA_CHEGARA ? S.ogoh : null };
}

export function havolaOqi(manba) {
  try {
    let h = manba == null ? (typeof location !== 'undefined' ? location.hash : '') : String(manba);
    const i = h.indexOf('#');
    if (i >= 0) h = h.slice(i + 1);
    h = h.trim();
    if (!h || !/^[A-Za-z0-9_-]+$/.test(h)) return null;
    const v = JSON.parse(b64urlOqi(h));
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  } catch (_) {
    return null;
  }
}

// QR kod: tashqi kutubxonasiz — bayt rejimi, xatoni tuzatish darajasi M, versiya 1–20 avtomatik (≈660 baytgacha), Reed–Solomon,
// niqob jarima bo'yicha. 1–10 versiya — Foundation DemoDayLesson.jsx dagi qrMatritsa nusxasi (o'sha faylga tegilmagan); 11–20 — standart
// jadvallari qo'shildi (jami kod so'zi, blokdagi tuzatish so'zi, bloklar soni, tekislash belgilari). Sinov: vositalar/asos/sinov.mjs (jsQR).
const QR_JAMI = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085];
const QR_EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
const QR_BLOK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
const QR_TEKIS = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
  [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]];
const QR_MAX_V = 20;
// 20-versiya, M daraja, bayt rejimi: (669 kod so'zi × 8 − 4 bit rejim − 16 bit uzunlik) / 8 = 666 bayt
const QR_SIGIM = Math.floor(((QR_JAMI[QR_MAX_V] - QR_EC[QR_MAX_V] * QR_BLOK[QR_MAX_V]) * 8 - 20) / 8);
const QR_NIQOB = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0];
const gfKop = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 0xFF; };
const rsBoluvchi = (n) => {
  const r = new Array(n).fill(0); r[n - 1] = 1;
  let ildiz = 1;
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { r[j] = gfKop(r[j], ildiz); if (j + 1 < n) r[j] ^= r[j + 1]; } ildiz = gfKop(ildiz, 2); }
  return r;
};
const rsQoldiq = (data, bol) => { const r = new Array(bol.length).fill(0); for (const b of data) { const f = b ^ r.shift(); r.push(0); bol.forEach((c, i) => { r[i] ^= gfKop(c, f); }); } return r; };
const qrBayt = (matn) => Array.from(new TextEncoder().encode(String(matn)));
export function qrMatritsa(matn) {
  const bayt = qrBayt(matn);
  let v = 1;
  for (; v <= QR_MAX_V; v++) { const sig = (QR_JAMI[v] - QR_EC[v] * QR_BLOK[v]) * 8; if (4 + (v < 10 ? 8 : 16) + bayt.length * 8 <= sig) break; }
  if (v > QR_MAX_V) return null;
  const sigBayt = QR_JAMI[v] - QR_EC[v] * QR_BLOK[v];
  const bit = [];
  const yoz = (q, n) => { for (let i = n - 1; i >= 0; i--) bit.push((q >>> i) & 1); };
  yoz(4, 4); yoz(bayt.length, v < 10 ? 8 : 16); bayt.forEach((b) => yoz(b, 8));
  yoz(0, Math.min(4, sigBayt * 8 - bit.length));
  while (bit.length % 8) bit.push(0);
  const kod = [];
  for (let i = 0; i < bit.length; i += 8) kod.push(bit.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let p = 0; kod.length < sigBayt; p++) kod.push(p % 2 ? 0x11 : 0xEC);
  // bloklar: qisqalari oldin, har biriga Reed–Solomon qoldig'i; keyin ustunma-ustun aralashtiriladi
  const nb = QR_BLOK[v], ec = QR_EC[v], qisqaUz = Math.floor(QR_JAMI[v] / nb), qisqaSon = nb - (QR_JAMI[v] % nb);
  const bol = rsBoluvchi(ec), bloklar = [];
  for (let i = 0, k = 0; i < nb; i++) { const d = kod.slice(k, k + qisqaUz - ec + (i < qisqaSon ? 0 : 1)); k += d.length; bloklar.push({ d, e: rsQoldiq(d, bol) }); }
  const oqim = [];
  const maxD = Math.max(...bloklar.map((b) => b.d.length));
  for (let i = 0; i < maxD; i++) bloklar.forEach((b) => { if (i < b.d.length) oqim.push(b.d[i]); });
  for (let i = 0; i < ec; i++) bloklar.forEach((b) => oqim.push(b.e[i]));
  const n = v * 4 + 17;
  const m = Array.from({ length: n }, () => new Array(n).fill(false));
  const f = Array.from({ length: n }, () => new Array(n).fill(false));
  const qoy = (x, y, q) => { m[y][x] = q; f[y][x] = true; };
  for (let i = 0; i < n; i++) { qoy(6, i, i % 2 === 0); qoy(i, 6, i % 2 === 0); }
  const izlovchi = (cx0, cy0) => {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx0 + dx, y = cy0 + dy;
      if (x < 0 || y < 0 || x >= n || y >= n) continue;
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      qoy(x, y, d !== 2 && d !== 4);
    }
  };
  izlovchi(3, 3); izlovchi(n - 4, 3); izlovchi(3, n - 4);
  const tk = QR_TEKIS[v];
  for (let i = 0; i < tk.length; i++) for (let j = 0; j < tk.length; j++) {
    if ((i === 0 && j === 0) || (i === 0 && j === tk.length - 1) || (i === tk.length - 1 && j === 0)) continue;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) qoy(tk[i] + dx, tk[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }
  const format = (mask) => {
    const d = mask; // M darajasi — 00
    let r = d;
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412;
    const g = (i) => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) qoy(8, i, g(i));
    qoy(8, 7, g(6)); qoy(8, 8, g(7)); qoy(7, 8, g(8));
    for (let i = 9; i < 15; i++) qoy(14 - i, 8, g(i));
    for (let i = 0; i < 8; i++) qoy(n - 1 - i, 8, g(i));
    for (let i = 8; i < 15; i++) qoy(8, n - 15 + i, g(i));
    qoy(8, n - 8, true);
  };
  format(0);
  if (v >= 7) {
    let r = v;
    for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
    const b = (v << 12) | r;
    for (let i = 0; i < 18; i++) { const q = ((b >>> i) & 1) === 1, a = n - 11 + (i % 3), c = Math.floor(i / 3); qoy(a, c, q); qoy(c, a, q); }
  }
  let k = 0;
  for (let ong = n - 1; ong >= 1; ong -= 2) {
    if (ong === 6) ong = 5;
    for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) {
      const x = ong - j, y = ((ong + 1) & 2) === 0 ? n - 1 - t : t;
      if (!f[y][x] && k < oqim.length * 8) { m[y][x] = ((oqim[k >>> 3] >>> (7 - (k & 7))) & 1) === 1; k++; }
    }
  }
  const niqob = (mask) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!f[y][x] && QR_NIQOB[mask](x, y)) m[y][x] = !m[y][x]; };
  const jarima = () => {
    let p = 0;
    const qator = (get) => { for (let a = 0; a < n; a++) { let run = 1; for (let b = 1; b <= n; b++) { if (b < n && get(a, b) === get(a, b - 1)) run++; else { if (run >= 5) p += 3 + run - 5; run = 1; } } } };
    qator((a, b) => m[a][b]); qator((a, b) => m[b][a]);
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
    const naqsh = [[1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1]];
    for (let a = 0; a < n; a++) for (let b = 0; b + 11 <= n; b++) for (const q of naqsh) {
      if (q.every((s, i) => (m[a][b + i] ? 1 : 0) === s)) p += 40;
      if (q.every((s, i) => (m[b + i][a] ? 1 : 0) === s)) p += 40;
    }
    let qora = 0;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) qora++;
    return p + Math.floor(Math.abs(qora * 20 - n * n * 10) / (n * n)) * 10;
  };
  let eng = 0, engP = Infinity;
  for (let mask = 0; mask < 8; mask++) { niqob(mask); format(mask); const p = jarima(); if (p < engP) { engP = p; eng = mask; } niqob(mask); }
  niqob(eng); format(eng);
  return { n, v, m };
}

const havolaMatn = (h) => (h && typeof h === 'object' ? String(h.havola || '') : String(h || ''));

// QR rasmi: oq fon, 4 katak hoshiya, qora kataklar — mavzudan qat'i nazar qora-oq (telefon kamerasi o'qiydi)
export function QrKod({ matn, til = 'uz', className }) {
  const t = havolaMatn(matn);
  const q = useMemo(() => (t ? qrMatritsa(t) : null), [t]);
  if (!q) return null;
  const s = q.n + 8;
  let d = '';
  for (let y = 0; y < q.n; y++) for (let x = 0; x < q.n; x++) if (q.m[y][x]) d += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z';
  return (
    <svg className={cx('sa-qr', className)} viewBox={'0 0 ' + s + ' ' + s} shapeRendering="crispEdges" role="img" aria-label={mt(S.qrAria, til)} data-versiya={q.v}>
      <rect width={s} height={s} fill="#FFFFFF" />
      <path d={d} fill="#000000" />
    </svg>
  );
}

const qisqaHavola = (h) => {
  const s = h.replace(/^https?:\/\//, '');
  return s.length > 64 ? s.slice(0, 44) + '…' + s.slice(-14) : s;
};

export function QrKarta({ havola, til = 'uz', sarlavha, izoh }) {
  const h = havolaMatn(havola);
  const ogoh = havola && typeof havola === 'object' ? havola.ogohlantirish : (h.length > HAVOLA_CHEGARA ? S.ogoh : null);
  const sigmaydi = !!h && qrBayt(h).length > QR_SIGIM;
  const [nusxa, setNusxa] = useState(0);
  useEffect(() => { setNusxa(0); }, [h]);
  const v = useMemo(() => { const q = h ? qrMatritsa(h) : null; return q ? q.v : 0; }, [h]);
  const nusxala = async () => {
    try { await navigator.clipboard.writeText(h); setNusxa(1); } catch (_) { setNusxa(2); }
  };
  if (!h) return null;
  return (
    <div className="sa-qrk">
      <div className={cx('sa-qrk-qr', v > 12 ? 'katta' : v > 6 && 'orta', sigmaydi && 'yoq')}>
        {sigmaydi ? <span className="sa-qrk-yoq"><Ikon nom="yop" />{mt(S.qrSigmaydi, til)}</span> : <QrKod matn={h} til={til} />}
        <span className="sa-qrk-burchak" aria-hidden="true"><i /><i /><i /><i /></span>
      </div>
      <div className="sa-qrk-ong">
        <b className="sa-qrk-sar"><span className="sa-qrk-sar-i"><Ikon nom="telefon" /></span>{sarlavha ? mt(sarlavha, til) : mt(S.qrSar, til)}</b>
        <ol className="sa-qrk-qadam"><li>{mt(S.qr1, til)}</li><li>{mt(S.qr2, til)}</li></ol>
        <code className="sa-qrk-havola" title={h}>{qisqaHavola(h)}</code>
        <div className="sa-qrk-tugma">
          <a className="sa-qrk-och" href={h} target="_blank" rel="noopener noreferrer">{mt(S.ochish, til)}<Ikon nom="havola" /></a>
          <QTugma ikkinchi className="sa-qrk-nusxa" onClick={nusxala}><Ikon nom={nusxa === 1 ? 'chek' : 'nusxa'} />{mt(nusxa === 1 ? S.nusxalandi : nusxa === 2 ? S.nusxaXato : S.nusxa, til)}</QTugma>
        </div>
        {ogoh && !sigmaydi && <div className="sa-qrk-ogoh" role="status">{mt(ogoh, til)}</div>}
        {izoh && <p className="sa-qrk-izoh">{mt(izoh, til)}</p>}
      </div>
    </div>
  );
}

// ============================================================================
// 10. Yakun ekrani
// ============================================================================
export function SinovYakun({ til = 'uz', lessonId, bugun = [], vazifalar = 0, children }) {
  const boshqa = SINOV_DARSLAR.filter((d) => d.lessonId !== lessonId).slice(0, 2);
  const korin = Math.min(vazifalar, 12);
  return (
    <div className="sa-yakun">
      <div className="sa-yakun-ustun">
        <section className="sa-yakun-karta">
          <span className="sa-yakun-yorliq">{mt(S.bugunQildim, til)}</span>
          <ul className="sa-yakun-royxat">
            {bugun.slice(0, 3).map((b, i) => (
              <li key={i} className="sa-kir" style={{ animationDelay: i * 120 + 'ms' }}><span className="sa-yakun-chek"><Ikon nom="chek" /></span><span>{mt(b, til)}</span></li>
            ))}
          </ul>
        </section>
        <section className="sa-yakun-coin">
          <div className="sa-yakun-tangalar" aria-hidden="true">
            {korin > 0 ? Array.from({ length: korin }, (_, i) => <span key={i} className="sa-hamyon-chek sa-yakun-chek sa-kir" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>) : <span className="sa-yakun-tanga-bosh" />}
            {vazifalar > korin && <em>+{vazifalar - korin}</em>}
          </div>
          <p><b>{vazifaGap(S.bugunVazifa, vazifalar, til)}</b> {mt(S.coinOladi, til)}</p>
        </section>
      </div>
      <div className="sa-yakun-ustun">
        <span className="sa-yakun-yorliq">{mt(S.boshqaDarslar, til)}</span>
        {boshqa.map((d) => (
          <article key={d.lessonId} className={cx('sa-yakun-dars', 'd-' + d.ikon)}>
            <span className="sa-yakun-dars-i"><Ikon nom={d.ikon} /></span>
            <div><small>{mt(d.yonalish, til)}</small><b>{mt(d.nom, til)}</b><p>{mt(d.gap, til)}</p></div>
          </article>
        ))}
        <div className="sa-yakun-cta"><span className="sa-yakun-cta-i"><Ikon nom="oq" /></span><b>{mt(S.kursgaYozil, til)}</b></div>
        <div className="sa-yakun-ota"><span className="sa-yakun-ota-i"><Ikon nom="uy" /></span><b>{mt(S.otaOna, til)}</b></div>
      </div>
      {children}
    </div>
  );
}

// ============================================================================
// 11. Uslub — darsning <style> blokiga: ${sinovAsosCss(T)}. Hamma klass «sa-» bilan boshlanadi.
// ============================================================================
export const sinovAsosCss = (t = T) => {
  const sb = t.shadowBase || '58, 53, 48';
  const soya = '0 1px 2px rgba(' + sb + ', 0.06), 0 10px 26px -18px rgba(' + sb + ', 0.55)';
  const shrift = "'Manrope', system-ui, sans-serif";
  const mono = "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";
  return `
  /* === SinovAsos · umumiy === */
  .sa-blok, .sa-tadbir, .sa-yol, .sa-maosh, .sa-doska, .sa-qrk, .sa-yakun { width: 100%; min-width: 0; font-family: ${shrift}; color: ${t.ink}; }
  .sa-blok *, .sa-tadbir *, .sa-yol *, .sa-maosh *, .sa-doska *, .sa-qrk *, .sa-yakun *, .sa-hamyon, .sa-hamyon * { box-sizing: border-box; }
  .sa-blok p, .sa-tadbir p, .sa-yol p, .sa-maosh p, .sa-doska p, .sa-qrk p, .sa-yakun p, .sa-yol ol, .sa-yakun ul, .sa-qrk ol, .sa-dars ol { margin: 0; }
  .sa-kir { animation: sa-kir 0.34s ease-out both; }
  @keyframes sa-kir { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes sa-pop { 0% { transform: scale(0.4); opacity: 0; } 70% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); } }
  .sa-ikon { display: block; width: 20px; height: 20px; flex-shrink: 0; }
  .sa-tanga { display: block; width: 20px; height: 20px; flex-shrink: 0; overflow: visible; filter: drop-shadow(0 1px 1px rgba(150, 95, 0, 0.3)); }

  /* === CoinHamyon: sarlavha chip'i === */
  .sa-hamyon { display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 12px 0 5px; border-radius: 999px; background: #E8F6EE; border: 1px solid #BFE3CC; color: #1F5F3A; font: 700 12.5px/1 ${shrift}; white-space: nowrap; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 4px 10px -6px rgba(176, 120, 0, 0.5); }
  .sa-hamyon-t { position: relative; display: inline-flex; width: 22px; height: 22px; }
  .sa-hamyon-chek { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #1F9D5A; color: #FFFFFF; }
  .sa-hamyon-chek svg { width: 15px; height: 15px; }
  .sa-yakun-chek { width: 26px; height: 26px; }
  .sa-yakun-chek svg { width: 17px; height: 17px; }
  .sa-hamyon-tush { position: absolute; inset: 0; animation: sa-tush 0.56s cubic-bezier(0.3, 0.7, 0.4, 1) both; }
  @keyframes sa-tush { 0% { transform: translateY(-24px) rotate(-30deg); opacity: 0; } 30% { opacity: 1; } 70% { transform: translateY(0) rotate(0); opacity: 1; } 84% { transform: translateY(-4px); } 100% { transform: translateY(0); opacity: 0; } }
  .sa-hamyon-n { font-size: 15px; font-weight: 800; color: #3F2B00; font-variant-numeric: tabular-nums; }
  .sa-hamyon-n.bump { animation: sa-bump 0.34s 0.34s ease-out both; }
  @keyframes sa-bump { 0% { transform: scale(1); } 45% { transform: scale(1.35); color: ${t.accent}; } 100% { transform: scale(1); } }
  .sa-hamyon-y { font-weight: 700; opacity: 0.85; }

  /* === CoddyCampBlok: yorliqlar === */
  .sa-blok { display: flex; flex-direction: column; gap: 14px; }
  .sa-yorliqlar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; padding: 6px; background: ${t.paper}; border: 1px solid ${t.line}; border-radius: 16px; box-shadow: ${soya}; }
  .sa-yorliq { position: relative; display: flex; align-items: center; gap: 10px; min-height: 54px; min-width: 0; padding: 8px 12px; border: 0; border-radius: 11px; background: transparent; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: background 0.15s, box-shadow 0.15s; }
  .sa-yorliq:hover { background: ${t.bg}; }
  .sa-yorliq:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-yorliq.on { background: ${t.accentSoft}; box-shadow: inset 0 0 0 1.5px ${t.accent}; }
  .sa-yorliq-ikon { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: ${t.bg}; color: ${t.ink2}; transition: background 0.15s, color 0.15s; }
  .sa-yorliq.on .sa-yorliq-ikon { background: ${t.accent}; color: #FFFFFF; }
  .sa-yorliq-t { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .sa-yorliq-t small { font: 700 10.5px/1.2 ${mono}; letter-spacing: 0.06em; color: ${t.ink2}; }
  .sa-yorliq.on .sa-yorliq-t small { color: ${t.accent}; }
  .sa-yorliq-t b { font-size: 14px; font-weight: 800; line-height: 1.25; }
  .sa-yorliq-chek { position: absolute; top: 6px; right: 6px; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: ${t.ok}; color: #FFFFFF; }
  .sa-yorliq-chek .sa-ikon { width: 12px; height: 12px; stroke-width: 3; }
  .sa-panel { min-width: 0; }

  /* 1 · Ustoz bilan tanishuv: chapda katta savol (proyektorda ko'rinadi), o'ngda 3 savol */
  .sa-ustoz { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
  .sa-ustoz-sahna { position: relative; display: flex; flex-direction: column; justify-content: center; min-height: 300px; padding: 30px 34px; border-radius: 20px; background: linear-gradient(140deg, #FFF6F2 0%, ${t.accentSoft} 100%); border: 1px solid #FBD3C6; overflow: hidden; }
  .sa-ustoz-qoshtirnoq { position: absolute; top: 22px; left: 26px; width: 64px; height: 48px; fill: ${t.accent}; opacity: 0.12; }
  .sa-ustoz-bosh { display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; }
  .sa-ustoz-bosh b { font-size: 22px; font-weight: 800; }
  .sa-ustoz-bosh-k { font-size: 14.5px; font-weight: 600; color: ${t.ink2}; }
  .sa-ustoz-mik { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: ${t.paper}; color: ${t.accent}; box-shadow: 0 10px 24px -12px rgba(255, 79, 40, 0.6); }
  .sa-ustoz-mik .sa-ikon { width: 30px; height: 30px; }
  .sa-ustoz-savol { position: relative; display: flex; flex-direction: column; gap: 16px; }
  .sa-ustoz-n { font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${t.accent}; }
  .sa-ustoz-q { font-size: clamp(22px, 2.6vw, 30px); font-weight: 800; line-height: 1.22; letter-spacing: -0.01em; text-wrap: balance; }
  .sa-ustoz-holat { display: inline-flex; align-items: center; gap: 10px; font-size: 14.5px; font-weight: 700; color: ${t.ink2}; }
  .sa-tolqin { display: inline-flex; align-items: center; gap: 3px; height: 18px; }
  .sa-tolqin i { display: block; width: 3.5px; height: 100%; border-radius: 3px; background: ${t.accent}; transform-origin: center; animation: sa-tolqin 0.9s ease-in-out infinite; }
  .sa-tolqin i:nth-child(2) { animation-delay: 0.15s; } .sa-tolqin i:nth-child(3) { animation-delay: 0.3s; } .sa-tolqin i:nth-child(4) { animation-delay: 0.45s; }
  @keyframes sa-tolqin { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
  .sa-ustoz-royxat { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  .sa-ustoz-btn { display: flex; align-items: center; gap: 12px; min-height: 66px; padding: 12px 16px; border: 1.5px solid ${t.line}; border-radius: 15px; background: ${t.paper}; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; box-shadow: ${soya}; transition: border-color 0.15s, background 0.15s, transform 0.15s; }
  .sa-ustoz-btn:hover { border-color: ${t.accent}; transform: translateX(2px); }
  .sa-ustoz-btn:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-ustoz-btn.on { border-color: ${t.accent}; background: ${t.accentSoft}; }
  .sa-ustoz-btn-n { display: grid; place-items: center; width: 32px; height: 32px; flex-shrink: 0; border-radius: 50%; background: ${t.bg}; font-size: 14px; font-weight: 800; color: ${t.ink2}; }
  .sa-ustoz-btn.on .sa-ustoz-btn-n { background: ${t.accent}; color: #FFFFFF; }
  .sa-ustoz-btn.ok .sa-ustoz-btn-n { background: ${t.ok}; color: #FFFFFF; }
  .sa-ustoz-btn-n .sa-ikon { width: 16px; height: 16px; stroke-width: 3; }
  .sa-ustoz-btn-t { display: flex; flex-direction: column; font-size: 15.5px; font-weight: 700; line-height: 1.35; }
  .sa-ustoz-btn.ok .sa-ustoz-btn-t { color: ${t.ink2}; }
  .sa-ustoz-btn-holat { display: none; align-items: center; gap: 8px; margin-top: 6px; font-size: 13px; font-weight: 700; font-style: normal; color: ${t.accent}; }
  .sa-ustoz-btn-holat .sa-tolqin { height: 14px; }
  .sa-ustoz-izoh { display: flex; align-items: flex-start; gap: 10px; margin-top: auto !important; padding: 12px 14px; border: 1.5px dashed #DCD5C8; border-radius: 14px; font-size: 14px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-ustoz-izoh .sa-ikon { width: 18px; height: 18px; margin-top: 1px; color: ${t.accent}; }

  /* 2 · Dars qanday o'tadi: uch qadamli yo'l */
  .sa-dars { display: flex; flex-direction: column; gap: 16px; padding: 8px 0 2px; }
  .sa-dars-yol { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; padding: 0; list-style: none; }
  .sa-dars-yol::before { content: ''; position: absolute; top: 36px; left: 17%; right: 17%; border-top: 2.5px dashed #D9D2C4; }
  .sa-dars-q { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; min-width: 0; text-align: center; }
  .sa-dars-ikon { position: relative; display: grid; place-items: center; width: 72px; height: 72px; border-radius: 22px; background: ${t.paper}; border: 1px solid ${t.line}; color: ${t.accent}; box-shadow: 0 12px 26px -16px rgba(255, 79, 40, 0.7); }
  .sa-dars-ikon .sa-ikon { width: 32px; height: 32px; }
  .sa-dars-ikon small { position: absolute; top: -8px; right: -10px; padding: 3px 7px; border-radius: 999px; background: ${t.ink}; color: #FFFFFF; font: 700 11px/1 ${mono}; }
  .sa-dars-t { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 104px; padding: 16px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; font-size: 16px; font-weight: 700; line-height: 1.45; box-shadow: ${soya}; text-wrap: balance; }
  .sa-dars-hafta { display: flex; align-items: center; justify-content: center; gap: 12px; align-self: center; padding: 10px 18px 10px 10px; border-radius: 999px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; font-size: 15.5px; }
  .sa-dars-hafta-ikon { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-dars-nuqta { display: inline-flex; gap: 5px; }
  .sa-dars-nuqta i { width: 10px; height: 10px; border-radius: 3px; background: ${t.accent}; }

  /* 3 · Coin do'koni: vitrina + coin izohi + bugungi hamyon */
  .sa-dokon { display: flex; flex-direction: column; gap: 14px; }
  .sa-vitrina { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .sa-sovga { position: relative; display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 10px 12px; border: 1.5px solid ${t.line}; border-radius: 16px; background: #FFFFFF; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s; box-shadow: ${soya}; }
  .sa-sovga:hover { transform: translateY(-3px); box-shadow: 0 18px 30px -20px rgba(${sb}, 0.7); }
  .sa-sovga:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-sovga.on { border-color: ${t.accent}; box-shadow: 0 0 0 3px rgba(255, 79, 40, 0.18), 0 18px 30px -20px rgba(255, 79, 40, 0.7); }
  .sa-sovga-rasm { position: relative; display: block; width: 100%; border-radius: 10px; overflow: hidden; background: #FFFFFF; container-type: inline-size; }
  .sa-sovga-rasm img { display: block; width: 100%; height: 100%; user-select: none; -webkit-user-select: none; }
  .sa-sovga-narx { position: absolute; display: flex; align-items: center; justify-content: center; gap: 0.3em; border-radius: 999px; background: ${t.accent}; color: #FFFFFF; font-size: 6.4cqw; font-weight: 800; letter-spacing: 0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; box-shadow: 0 4px 10px -4px rgba(255, 79, 40, 0.7); }
  .sa-sovga-narx .sa-tanga { width: 1.3em; height: 1.3em; filter: none; }
  .sa-sovga-nom { padding: 0 4px; font-size: 14.5px; font-weight: 800; line-height: 1.3; }
  .sa-sovga-belgi { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: ${t.accent}; color: #FFFFFF; box-shadow: 0 0 0 3px #FFFFFF; animation: sa-pop 0.26s ease-out both; }
  .sa-sovga-belgi .sa-ikon { width: 16px; height: 16px; stroke-width: 3; }
  .sa-dokon-yuqori { display: grid; grid-template-columns: minmax(0, 1fr) 192px; gap: 12px; align-items: stretch; }
  .sa-dokon-hamyon { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; min-width: 0; padding: 14px 14px 16px; border-radius: 16px; background: linear-gradient(180deg, #FFF8E2 0%, #FFEFC4 100%); border: 1.5px dashed ${OLTIN.chet}; text-align: center; }
  .sa-dokon-coin { display: block; width: 118px; max-width: 100%; height: auto; user-select: none; -webkit-user-select: none; }
  .sa-dokon-hamyon-m { font-size: 14px; font-weight: 700; line-height: 1.4; color: ${OLTIN.matn}; }
  .sa-dokon-hamyon-m b { display: inline-block; margin: 0 4px; font-size: 26px; font-weight: 800; line-height: 1; color: #3F2B00; vertical-align: -3px; }
  .sa-dokon-past { display: flex; flex-direction: column; gap: 4px; padding: 12px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
  .sa-dokon-kerak { font-size: 16.5px; font-weight: 800; line-height: 1.35; color: ${t.ink2}; }
  .sa-dokon-kerak.on { color: ${t.ink}; }
  .sa-dokon-kerak b { color: ${t.accent}; white-space: nowrap; }
  .sa-dokon-izoh { font-size: 13.5px; font-weight: 600; line-height: 1.5; color: ${t.ink2}; }

  /* === Tadbirlar (F-1130-02): chapda bo'limlar, o'ngda katta sahna-surat + kichik suratlar qatori === */
  .sa-tadbir { display: flex; flex-direction: column; gap: 12px; }
  .sa-tadbir-tepa { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; color: ${t.ink}; }
  .sa-tadbir-tepa .sa-ikon { width: 20px; height: 20px; color: ${t.accent}; }
  .sa-tadbir-ich { display: grid; grid-template-columns: minmax(0, 470px) minmax(0, 1fr); gap: 16px; align-items: start; }
  .sa-tadbir-ich .sa-sahna { order: -1; }
  .sa-turlar { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
  .sa-tur { display: flex; align-items: center; gap: 11px; width: 100%; padding: 6px 10px; border: 1px solid ${t.line}; border-radius: 14px; background: ${t.paper}; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: border-color 0.15s, background 0.15s, transform 0.15s; }
  .sa-tur:hover { border-color: ${t.accent}; }
  .sa-tur:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-tur.on { border-color: ${t.accent}; background: linear-gradient(100deg, ${t.accentSoft}, ${t.paper}); box-shadow: 0 8px 18px -14px rgba(${sb}, 0.8); }
  .sa-tur-ikon { display: grid; place-items: center; width: 32px; height: 32px; flex-shrink: 0; border-radius: 11px; background: ${t.bg}; color: ${t.accent}; }
  .sa-tur.on .sa-tur-ikon { background: ${t.accent}; color: #FFFFFF; }
  .sa-tur-ikon .sa-ikon { width: 19px; height: 19px; }
  .sa-tur-m { display: flex; flex-direction: column; flex: 1; min-width: 0; line-height: 1.3; }
  .sa-tur-m b { font-size: 14.5px; }
  .sa-tur-m small { font-size: 12px; color: ${t.ink2}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sa-tur-son { font: 700 11.5px ${mono}; color: ${t.ink2}; padding: 2px 7px; border-radius: 8px; background: ${t.bg}; }
  .sa-sahna { position: relative; display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .sa-sahna-bar { position: absolute; top: 10px; left: 12px; right: 12px; z-index: 3; display: flex; gap: 4px; pointer-events: none; }
  .sa-sahna-bar i { flex: 1; height: 3px; border-radius: 2px; background: rgba(255, 255, 255, 0.4); overflow: hidden; position: relative; }
  .sa-sahna-bar i.tola { background: #FFFFFF; }
  .sa-sahna-bar i.yur::after { content: ""; position: absolute; inset: 0; background: #FFFFFF; transform-origin: left; animation: sa-bar 4s linear forwards; }
  @keyframes sa-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .sa-sahna-rasm { position: relative; display: block; width: 100%; height: 222px; padding: 0; border: 0; border-radius: 18px; overflow: hidden; background: ${t.line}; cursor: zoom-in; box-shadow: 0 18px 36px -22px rgba(${sb}, 0.9); }
  .sa-sahna-rasm img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: sa-kenburns 6s ease-out both; user-select: none; -webkit-user-select: none; }
  @keyframes sa-kenburns { from { transform: scale(1.02); } to { transform: scale(1.1); } }
  .sa-sahna-rasm:focus-visible { outline: 3px solid ${t.accent}; outline-offset: 2px; }
  .sa-sahna-yozuv { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; gap: 2px; padding: 40px 16px 12px; background: linear-gradient(180deg, rgba(12, 12, 14, 0) 0%, rgba(12, 12, 14, 0.82) 100%); color: #FFFFFF; text-align: left; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4); }
  .sa-sahna-yozuv small { font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #FFD3C4; }
  .sa-sahna-yozuv b { font-size: clamp(15px, 1.5vw, 19px); font-weight: 800; line-height: 1.3; }
  .sa-sahna-rasm:hover .sa-foto-lupa { opacity: 1; transform: scale(1); }
  .sa-sahna-o { position: absolute; top: 111px; margin-top: -21px; z-index: 3; display: grid; place-items: center; width: 42px; height: 42px; border: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.92); color: ${t.ink}; cursor: pointer; box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.5); }
  .sa-sahna-o.chap { left: 10px; } .sa-sahna-o.ong { right: 10px; }
  .sa-sahna-o .sa-ikon { width: 20px; height: 20px; }
  .sa-sahna-qator { display: flex; gap: 6px; overflow-x: auto; padding: 2px; scrollbar-width: thin; }
  .sa-kichik { flex: 0 0 auto; width: 58px; height: 40px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; background: ${t.line}; cursor: pointer; opacity: 0.72; transition: opacity 0.15s, border-color 0.15s; }
  .sa-kichik img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sa-kichik.on { border-color: ${t.accent}; opacity: 1; }
  .sa-kichik:hover { opacity: 1; }
  .sa-kichik:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-foto-lupa { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: rgba(255, 255, 255, 0.92); color: ${t.ink}; opacity: 0; transform: scale(0.8); transition: opacity 0.18s, transform 0.18s; }
  .sa-foto-lupa .sa-ikon { width: 16px; height: 16px; }
  .sa-foto:hover .sa-foto-lupa, .sa-foto:focus-visible .sa-foto-lupa { opacity: 1; transform: none; }
  /* === KursYoli: yo'l xaritasi === */
  .sa-yol { display: flex; flex-direction: column; gap: 12px; }
  .sa-yol-xarita { position: relative; width: 100%; aspect-ratio: 1000 / 250; border-radius: 18px; border: 1px solid ${t.line}; background-color: ${t.paper}; background-image: radial-gradient(rgba(${sb}, 0.13) 1px, transparent 1.3px); background-size: 16px 16px; box-shadow: ${soya}; }
  .sa-yol-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .sa-yol-yelka { fill: none; stroke: #E4DDD0; stroke-width: 40; stroke-linecap: round; }
  .sa-yol-asfalt { fill: none; stroke: ${ASFALT}; stroke-width: 28; stroke-linecap: round; }
  .sa-yol-chiziq { fill: none; stroke: #FFFFFF; stroke-opacity: 0.85; stroke-width: 2.4; stroke-dasharray: 11 12; stroke-linecap: round; }
  .sa-bekat { position: absolute; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; width: 160px; padding: 0; border: 0; background: none; color: ${t.ink}; font-family: ${shrift}; cursor: pointer; transform: translate(-50%, -21px); }
  .sa-bekat.yuqori { flex-direction: column-reverse; transform: translate(-50%, calc(-100% + 21px)); }
  .sa-bekat.oxir { align-items: flex-end; transform: translate(calc(-100% + 21px), calc(-100% + 21px)); }
  .sa-bekat:focus-visible { outline: none; }
  .sa-bekat:focus-visible .sa-bekat-n { outline: 3px solid ${t.accent}; outline-offset: 3px; }
  .sa-bekat-n { position: relative; display: grid; place-items: center; width: 42px; height: 42px; flex-shrink: 0; border-radius: 50%; background: #FFFFFF; border: 3px solid ${ASFALT}; font-size: 16px; font-weight: 800; color: ${t.ink}; box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.45); transition: transform 0.16s, background 0.16s, border-color 0.16s; }
  .sa-bekat-n .sa-ikon { width: 19px; height: 19px; }
  .sa-bekat:hover .sa-bekat-n { transform: scale(1.08); }
  .sa-bekat.on .sa-bekat-n { background: ${t.accent}; border-color: #FFFFFF; color: #FFFFFF; transform: scale(1.14); box-shadow: 0 0 0 4px rgba(255, 79, 40, 0.28), 0 8px 18px -6px rgba(255, 79, 40, 0.8); }
  .sa-bekat.joriy .sa-bekat-n::after { content: ''; position: absolute; inset: -9px; border-radius: 50%; border: 2px solid ${t.accent}; opacity: 0; animation: sa-halqa 1.8s ease-out infinite; }
  @keyframes sa-halqa { 0% { transform: scale(0.75); opacity: 0.8; } 100% { transform: scale(1.35); opacity: 0; } }
  .sa-bekat-yozuv { display: flex; flex-direction: column; align-items: center; gap: 1px; max-width: 100%; padding: 3px 9px; border-radius: 9px; background: rgba(255, 255, 255, 0.94); text-align: center; line-height: 1.25; box-shadow: 0 2px 8px -4px rgba(${sb}, 0.4); }
  .sa-bekat.oxir .sa-bekat-yozuv { align-items: flex-end; text-align: right; }
  .sa-bekat-yozuv b { font-size: 14.5px; font-weight: 800; }
  .sa-bekat-yozuv small { font-size: 12px; font-weight: 700; color: ${t.ink2}; }
  .sa-bekat.on .sa-bekat-yozuv b { color: ${t.accent}; }
  .sa-yol-siz { position: absolute; z-index: 2; display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px 6px 8px; border-radius: 999px; background: ${t.accent}; color: #FFFFFF; font-size: 12.5px; font-weight: 800; white-space: nowrap; pointer-events: none; transform: translate(-50%, calc(-100% - 30px)); box-shadow: 0 8px 18px -8px rgba(255, 79, 40, 0.9); animation: sa-siz 2.2s ease-in-out infinite; }
  .sa-yol-siz .sa-ikon { width: 15px; height: 15px; }
  .sa-yol-siz::after { content: ''; position: absolute; left: 50%; bottom: -5px; width: 10px; height: 10px; margin-left: -5px; background: ${t.accent}; transform: rotate(45deg); border-radius: 2px; }
  @keyframes sa-siz { 0%, 100% { margin-top: 0; } 50% { margin-top: -4px; } }
  .sa-yol-izoh { display: flex; align-items: flex-start; gap: 14px; min-height: 86px; padding: 12px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
  .sa-yol-izoh-n { display: grid; place-items: center; width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; background: ${t.accent}; color: #FFFFFF; font-size: 16px; font-weight: 800; }
  .sa-yol-izoh-n .sa-ikon { width: 18px; height: 18px; }
  .sa-yol-izoh-m { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
  .sa-yol-izoh-m b { font-size: 16.5px; font-weight: 800; }
  .sa-yol-izoh-m b small, .sa-yb-t small { margin-left: 8px; font-size: 13px; font-weight: 700; color: ${t.ink2}; }
  .sa-yol-izoh-m p, .sa-yb-izoh p { font-size: 15px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-yol-teglar { display: flex; flex-wrap: wrap; gap: 6px; }
  .sa-yol-teglar span { padding: 4px 10px; border-radius: 999px; background: ${t.bg}; border: 1px solid ${t.line}; font-size: 12.5px; font-weight: 700; color: ${t.ink}; }
  .sa-yol-royxat { display: none; position: relative; margin: 0; padding: 0; list-style: none; }
  .sa-yol-raqam { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  .sa-yol-r { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 8px 14px; border-radius: 14px; background: ${t.paper}; border: 1px solid ${t.line}; }
  .sa-yol-r b { font-size: 24px; font-weight: 800; letter-spacing: -0.01em; color: ${t.accent}; font-variant-numeric: tabular-nums; }
  .sa-yol-r span { font-size: 13.5px; font-weight: 700; line-height: 1.3; color: ${t.ink2}; }

  /* === MaoshTaxmin: slider shkalasi = javob shkalasi === */
  .sa-maosh { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 18px; align-items: stretch; }
  .sa-maosh-chap, .sa-mj { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 20px 22px; border-radius: 18px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
  .sa-maosh-savol { font-size: 18px; font-weight: 800; line-height: 1.35; text-wrap: balance; }
  .sa-maosh-qiymat { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; }
  .sa-maosh-qiymat small { flex-basis: 100%; font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-maosh-qiymat b { font-size: 46px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.05; font-variant-numeric: tabular-nums; }
  .sa-maosh-qiymat span { font-size: 15px; font-weight: 700; color: ${t.ink2}; }
  .sa-slider { --r: 15px; position: relative; height: 48px; margin-top: 22px; }
  .sa-slider::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 10px; margin-top: -5px; border-radius: 99px; background: ${t.line}; }
  .sa-slider-iz { position: absolute; left: 0; top: 50%; height: 10px; margin-top: -5px; width: calc(var(--r) + (100% - 2 * var(--r)) * var(--p)); border-radius: 99px; background: linear-gradient(90deg, #FFB8A5, ${t.accent}); }
  .sa-maosh.ochiq .sa-slider-iz { background: linear-gradient(90deg, #D9D3C8, #B9B2A6); }
  .sa-slider input { position: relative; z-index: 2; display: block; width: 100%; height: 48px; margin: 0; padding: 0; background: transparent; cursor: pointer; -webkit-appearance: none; appearance: none; }
  .sa-slider input:disabled { cursor: default; }
  .sa-slider input:focus-visible { outline: none; }
  .sa-slider input::-webkit-slider-runnable-track { height: 48px; background: transparent; border: 0; }
  .sa-slider input::-webkit-slider-thumb { -webkit-appearance: none; width: 30px; height: 30px; margin-top: 9px; border-radius: 50%; background: #FFFFFF; border: 4px solid ${t.accent}; box-shadow: 0 6px 14px -4px rgba(255, 79, 40, 0.7); }
  .sa-slider input:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 5px rgba(255, 79, 40, 0.25); }
  .sa-slider input:disabled::-webkit-slider-thumb { border-color: ${t.ink}; box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.5); }
  .sa-slider input::-moz-range-track { height: 48px; background: transparent; border: 0; }
  .sa-slider input::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #FFFFFF; border: 4px solid ${t.accent}; }
  .sa-slider input:disabled::-moz-range-thumb { border-color: ${t.ink}; }
  .sa-slider-oraliq { position: absolute; z-index: 1; top: 50%; height: 26px; margin-top: -13px; left: calc(var(--r) + (100% - 2 * var(--r)) * var(--a)); width: calc((100% - 2 * var(--r)) * (var(--b) - var(--a))); border-radius: 7px; background: rgba(31, 122, 77, 0.22); border: 2px solid ${t.ok}; animation: sa-pop 0.35s ease-out both; }
  .sa-slider-oraliq em { position: absolute; left: 50%; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 3px 8px; border-radius: 7px; background: ${t.ok}; color: #FFFFFF; font-size: 12.5px; font-weight: 800; font-style: normal; white-space: nowrap; }
  .sa-slider-siz { position: absolute; z-index: 3; top: calc(100% - 4px); left: calc(var(--r) + (100% - 2 * var(--r)) * var(--p)); transform: translateX(-50%); padding: 2px 8px; border-radius: 6px; background: ${t.ink}; color: #FFFFFF; font-size: 11.5px; font-weight: 800; }
  .sa-slider-belgi { position: relative; height: 18px; margin-top: 2px; --r: 15px; }
  .sa-slider-belgi span { position: absolute; left: calc(var(--r) + (100% - 2 * var(--r)) * var(--p)); transform: translateX(-50%); font: 600 12px ${mono}; color: ${t.ink2}; white-space: nowrap; }
  .sa-slider-belgi span:first-child { transform: translateX(calc(-1 * var(--r))); }
  .sa-slider-belgi span:last-child { transform: translateX(calc(-100% + var(--r))); }
  .sa-maosh.ochiq .sa-slider-belgi { margin-top: 18px; }
  .q-btn.sa-maosh-btn { align-self: flex-end; min-height: 44px; margin-top: auto; padding: 11px 26px; }
  .sa-maosh-hukm { display: flex; flex-direction: column; gap: 4px; margin-top: auto; padding: 12px 14px; border-radius: 12px; background: ${SARIQ.fon}; color: ${SARIQ.rang}; font-size: 14px; font-weight: 600; line-height: 1.45; }
  .sa-maosh-hukm b { font-size: 15px; font-weight: 800; }
  .sa-maosh-hukm.ok { background: ${t.okFon}; color: ${t.ok}; }
  .sa-mj { gap: 0; }
  .sa-mj-bosh { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding-bottom: 10px; }
  .sa-mj-bosh b { font-size: 16px; font-weight: 800; }
  .sa-mj-manba { padding: 4px 10px; border-radius: 999px; background: ${t.bg}; border: 1px solid ${t.line}; font-size: 12px; font-weight: 700; color: ${t.ink2}; }
  .sa-mj-q { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 12px; align-items: center; padding: 11px 0; border-top: 1px solid ${t.line}; }
  .sa-mj-sar { padding: 6px 0; font-size: 11.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-mj-sar span:not(:first-child) { min-width: 118px; text-align: right; }
  .sa-mj-d { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .sa-mj-d b { font-size: 15px; font-weight: 800; }
  .sa-mj-d small { font-size: 12.5px; font-weight: 600; line-height: 1.4; color: ${t.ink2}; }
  .sa-mj-v { min-width: 118px; padding: 5px 8px; border-radius: 9px; text-align: right; font-size: 14.5px; font-weight: 800; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .sa-mj-v i { display: none; }
  .sa-mj-v.urgu { background: ${t.okFon}; color: ${t.ok}; box-shadow: inset 0 0 0 1.5px ${t.ok}; }
  .sa-mj.yopiq .sa-mj-v { color: #B8B2A8; letter-spacing: 0.08em; }
  .sa-mj-yopiq-t { margin-top: 10px !important; padding: 10px 12px; border-radius: 10px; background: ${t.bg}; font-size: 13.5px; font-weight: 700; color: ${t.ink2}; text-align: center; }

  /* === SinfDoskasi: podium 2-1-3 === */
  .sa-doska-ochar { display: inline-flex; align-items: center; gap: 12px; min-height: 52px; padding: 8px 18px 8px 10px; border-radius: 16px; border: 1.5px solid ${OLTIN.chet}; background: linear-gradient(180deg, #FFFBEF, ${OLTIN.och}); color: ${t.ink}; font: inherit; cursor: pointer; text-align: left; box-shadow: 0 8px 18px -12px rgba(176, 120, 0, 0.6); transition: transform 0.15s ease, box-shadow 0.15s ease; }
  .sa-doska-ochar:hover { transform: translateY(-1px); box-shadow: 0 12px 22px -12px rgba(176, 120, 0, 0.7); }
  .sa-doska-ochar:focus-visible { outline: 3px solid ${t.accent}; outline-offset: 2px; }
  .sa-doska-ochar-i { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: ${OLTIN.toq}; color: #FFFFFF; flex-shrink: 0; }
  .sa-doska-ochar-i .sa-ikon { width: 19px; height: 19px; }
  .sa-doska-ochar-m { display: flex; flex-direction: column; line-height: 1.25; }
  .sa-doska-ochar-m b { font-size: 15px; }
  .sa-doska-ochar-m small { font-size: 12.5px; color: ${t.ink2}; }
  .sa-ue { margin: 0 0 12px; border-radius: 14px; border: 1px solid #C9D6F5; background: #EEF3FF; color: #1C2B55; font-family: ${shrift}; }
  .sa-ue * { box-sizing: border-box; }
  .sa-ue-bosh { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-align: left; }
  .sa-ue-bosh .sa-ikon { width: 17px; height: 17px; color: #3B5BDB; }
  .sa-ue-bosh b { font-size: 12.5px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #3B5BDB; }
  .sa-ue-vaqt { font: 700 12px ${mono}; padding: 2px 8px; border-radius: 8px; background: #FFFFFF; color: #1C2B55; }
  .sa-ue-och { margin-left: auto; font-size: 12px; font-weight: 700; opacity: 0.7; }
  .sa-ue-ich { display: flex; flex-direction: column; gap: 4px; padding: 0 12px 10px 37px; }
  .sa-ue-ich p { margin: 0; font-size: 14px; line-height: 1.45; }
  .sa-ue-ich b { color: #3B5BDB; }
  .sa-doska-oyna, .sa-doska-oyna * { box-sizing: border-box; }
  .sa-doska-oyna { font-family: ${shrift}; color: ${t.ink}; }
  .sa-doska-oyna { position: fixed; inset: 0; z-index: 80; display: grid; place-items: center; padding: 18px; background: rgba(23, 22, 20, 0.55); animation: sa-fon 0.2s ease; }
  .sa-doska-oyna-ich { position: relative; width: min(820px, 100%); max-height: calc(100dvh - 36px); overflow: auto; border-radius: 22px; background: ${t.bg}; padding: 22px; box-shadow: 0 30px 70px -20px rgba(0, 0, 0, 0.5); }
  .sa-doska-oyna-ich .sa-oyna-yop { position: absolute; top: 12px; right: 12px; z-index: 2; width: 42px; height: 42px; border-radius: 50%; background: ${t.paper}; color: ${t.ink}; border: 1px solid ${t.line}; }
  .sa-doska-oyna-ich .sa-oyna-yop:hover { background: ${t.bg}; }
  .sa-doska-oyna-ich .sa-oyna-yop:focus-visible { outline-color: ${t.accent}; }
  .sa-doska { display: flex; flex-direction: column; gap: 12px; }
  .sa-doska-taxta { position: relative; padding: 14px 18px 0; border-radius: 20px; border: 1px solid ${t.line}; background: radial-gradient(60% 85% at 50% 0%, #FFF0E8 0%, ${t.paper} 72%); box-shadow: ${soya}; overflow: hidden; }
  .sa-doska-nom { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-doska-nom .sa-ikon { width: 18px; height: 18px; color: ${t.accent}; }
  .sa-podium { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: end; gap: 12px; max-width: 660px; margin: 0 auto; padding-top: 6px; }
  .sa-podium-bosh { position: absolute; z-index: 1; top: 34px; left: 50%; display: inline-flex; align-items: center; gap: 9px; max-width: calc(100% - 8px); padding: 10px 16px; border: 1.5px dashed #D9D1C2; border-radius: 999px; background: rgba(255, 255, 255, 0.9); font-size: 15px; font-weight: 700; color: ${t.ink2}; transform: translateX(-50%); white-space: nowrap; }
  .sa-podium-bosh .sa-ikon { width: 18px; height: 18px; color: ${t.accent}; }
  .sa-pod { display: flex; flex-direction: column; align-items: center; gap: 10px; min-width: 0; }
  .sa-pod.o2 { order: -1; }
  .sa-pod-kim { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px; width: 100%; min-height: 122px; }
  .sa-podium.bosh .sa-pod-kim { visibility: hidden; }
  .sa-pod-avatar { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; color: #FFFFFF; font-size: 24px; font-weight: 800; box-shadow: 0 0 0 3px #FFFFFF, 0 8px 16px -8px rgba(0, 0, 0, 0.5); }
  .sa-pod.o1 .sa-pod-avatar { width: 64px; height: 64px; font-size: 27px; background: linear-gradient(160deg, #FFD95C, #E8A400); }
  .sa-pod.o2 .sa-pod-avatar { background: linear-gradient(160deg, #D7DCE3, #9AA3B1); }
  .sa-pod.o3 .sa-pod-avatar { background: linear-gradient(160deg, #EFB685, #BF7740); }
  .sa-pod-avatar.bosh { background: transparent !important; border: 2px dashed #D6D0C4; box-shadow: none; }
  .sa-pod-ism { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 17px; font-weight: 800; }
  .sa-pod.o1 .sa-pod-ism { font-size: 19px; }
  .sa-pod-natija { padding: 3px 11px; border-radius: 999px; background: ${t.ink}; color: #FFFFFF; font-size: 13.5px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .sa-pod-ustun { position: relative; display: flex; justify-content: center; width: 100%; padding-top: 12px; border-radius: 12px 12px 0 0; overflow: hidden; }
  .sa-pod-ustun::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 10px; background: rgba(255, 255, 255, 0.4); }
  .sa-pod.o1 .sa-pod-ustun { height: 128px; background: linear-gradient(180deg, #FFD24D 0%, #F2B705 55%, #D89A00 100%); }
  .sa-pod.o2 .sa-pod-ustun { height: 96px; background: linear-gradient(180deg, #E9EDF2 0%, #C3CAD4 55%, #A6AEBB 100%); }
  .sa-pod.o3 .sa-pod-ustun { height: 70px; background: linear-gradient(180deg, #F2C29A 0%, #DA9158 55%, #BD7339 100%); }
  .sa-pod-orin { font-size: 38px; font-weight: 800; line-height: 1; color: #FFFFFF; text-shadow: 0 2px 0 rgba(0, 0, 0, 0.16); }
  .sa-pod.o3 .sa-pod-orin { font-size: 32px; }
  .sa-pod-inp { width: 100%; max-width: 190px; min-height: 42px; padding: 8px 10px; border: 1.5px solid ${t.line}; border-radius: 11px; background: #FFFFFF; color: ${t.ink}; font: 700 15px ${shrift}; text-align: center; outline: none; transition: border-color 0.15s; }
  .sa-pod-inp.kichik { min-height: 40px; font-size: 14px; }
  .sa-pod-inp:focus { border-color: ${t.accent}; box-shadow: 0 0 0 3px rgba(255, 79, 40, 0.15); }
  .sa-pod-inp::placeholder { color: #A9A39A; font-weight: 600; }
  .sa-doska-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 14px; flex-wrap: wrap; }
  .sa-doska-sovga { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; }
  .sa-doska-sovga-i { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: ${OLTIN.och}; border: 1px solid ${OLTIN.chet}; color: ${OLTIN.toq}; }
  .sa-doska-tugma { display: flex; gap: 8px; margin-left: auto; }
  .sa-doska-tugma .q-btn { min-height: 42px; }

  /* === QR karta === */
  .sa-qr { display: block; width: 100%; height: auto; background: #FFFFFF; }
  .sa-qrk { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 24px; padding: 20px 22px; border-radius: 20px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
  .sa-qrk-qr { position: relative; width: 220px; padding: 14px; border-radius: 16px; background: #FFFFFF; box-shadow: 0 0 0 1px ${t.line}, 0 16px 32px -20px rgba(${sb}, 0.7); }
  .sa-qrk-qr.orta { width: 250px; }
  .sa-qrk-qr.katta { width: 290px; }
  .sa-qrk-qr.yoq { display: grid; place-items: center; aspect-ratio: 1; background: ${SARIQ.fon}; }
  .sa-qrk-yoq { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px; color: ${SARIQ.rang}; font-size: 14px; font-weight: 700; line-height: 1.45; text-align: center; }
  .sa-qrk-yoq .sa-ikon { width: 30px; height: 30px; }
  .sa-qrk-burchak i { position: absolute; width: 22px; height: 22px; border: 3.5px solid ${t.accent}; }
  .sa-qrk-burchak i:nth-child(1) { top: 4px; left: 4px; border-right: 0; border-bottom: 0; border-radius: 8px 0 0 0; }
  .sa-qrk-burchak i:nth-child(2) { top: 4px; right: 4px; border-left: 0; border-bottom: 0; border-radius: 0 8px 0 0; }
  .sa-qrk-burchak i:nth-child(3) { bottom: 4px; left: 4px; border-right: 0; border-top: 0; border-radius: 0 0 0 8px; }
  .sa-qrk-burchak i:nth-child(4) { bottom: 4px; right: 4px; border-left: 0; border-top: 0; border-radius: 0 0 8px 0; }
  .sa-qrk-ong { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
  .sa-qrk-sar { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 800; }
  .sa-qrk-sar-i { display: grid; place-items: center; width: 38px; height: 38px; flex-shrink: 0; border-radius: 11px; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-qrk-qadam { display: flex; flex-direction: column; gap: 6px; padding-left: 22px !important; font-size: 14.5px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-qrk-havola { display: block; padding: 10px 12px; border-radius: 10px; background: ${t.bg}; border: 1px solid ${t.line}; font: 600 12.5px/1.5 ${mono}; color: ${t.ink}; overflow-wrap: anywhere; word-break: break-all; }
  .sa-qrk-tugma { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
  .sa-qrk-tugma .q-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 42px; }
  .sa-qrk-tugma .q-btn .sa-ikon { width: 17px; height: 17px; }
  .sa-qrk-och { display: inline-flex; align-items: center; gap: 7px; min-height: 42px; padding: 10px 14px; border-radius: 11px; color: ${t.accent}; font-size: 14px; font-weight: 700; text-decoration: none; }
  .sa-qrk-och:hover { background: ${t.accentSoft}; }
  .sa-qrk-och .sa-ikon { width: 16px; height: 16px; }
  .sa-qrk-ogoh { padding: 10px 12px; border-radius: 10px; background: ${SARIQ.fon}; color: ${SARIQ.rang}; font-size: 13.5px; font-weight: 700; line-height: 1.45; }
  .sa-qrk-izoh { font-size: 13.5px; font-weight: 600; color: ${t.ink2}; line-height: 1.45; }

  /* === SinovYakun === */
  .sa-yakun { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; align-items: start; }
  .sa-yakun-ustun { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  .sa-yakun-yorliq { font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-yakun-karta { display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; border-radius: 18px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
  .sa-yakun-royxat { display: flex; flex-direction: column; gap: 10px; padding: 0; list-style: none; }
  .sa-yakun-royxat li { display: flex; align-items: flex-start; gap: 11px; font-size: 15.5px; font-weight: 700; line-height: 1.4; }
  .sa-yakun-chek { display: grid; place-items: center; width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: ${t.ok}; color: #FFFFFF; }
  .sa-yakun-chek .sa-ikon { width: 15px; height: 15px; stroke-width: 3; }
  .sa-yakun-coin { display: flex; flex-direction: column; gap: 10px; padding: 16px 18px; border-radius: 18px; background: linear-gradient(135deg, #FFF8E2 0%, #FFEFC4 100%); border: 1px solid ${OLTIN.chet}; }
  .sa-yakun-coin p { font-size: 14.5px; font-weight: 600; line-height: 1.5; color: ${OLTIN.matn}; }
  .sa-yakun-coin p b { display: block; font-size: 17px; font-weight: 800; color: #3F2B00; }
  .sa-yakun-tangalar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 32px; }
  .sa-yakun-tangalar .sa-tanga { width: 30px; height: 30px; }
  .sa-yakun-tangalar .sa-tanga:nth-child(2) { animation-delay: 0.06s; } .sa-yakun-tangalar .sa-tanga:nth-child(3) { animation-delay: 0.12s; } .sa-yakun-tangalar .sa-tanga:nth-child(4) { animation-delay: 0.18s; }
  .sa-yakun-tangalar .sa-tanga:nth-child(5) { animation-delay: 0.24s; } .sa-yakun-tangalar .sa-tanga:nth-child(6) { animation-delay: 0.3s; } .sa-yakun-tangalar .sa-tanga:nth-child(n+7) { animation-delay: 0.36s; }
  .sa-yakun-tangalar em { margin-left: 6px; font-size: 15px; font-weight: 800; font-style: normal; color: ${OLTIN.matn}; }
  .sa-yakun-tanga-bosh { width: 30px; height: 30px; border-radius: 50%; border: 2px dashed ${OLTIN.chet}; }
  .sa-yakun-dars { display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 12px; padding: 14px 16px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
  .sa-yakun-dars-i { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 13px; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-yakun-dars-i .sa-ikon { width: 24px; height: 24px; }
  .sa-yakun-dars div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .sa-yakun-dars small { font-size: 11.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${t.accent}; }
  .sa-yakun-dars b { font-size: 15.5px; font-weight: 800; }
  .sa-yakun-dars p { font-size: 13.5px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-yakun-cta, .sa-yakun-ota { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-radius: 16px; font-size: 16px; font-weight: 800; line-height: 1.35; }
  .sa-yakun-cta { background: ${t.accent}; color: #FFFFFF; box-shadow: 0 16px 30px -18px rgba(255, 79, 40, 0.95); }
  .sa-yakun-cta-i { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.22); }
  .sa-yakun-ota { background: ${t.paper}; border: 1.5px solid ${t.accent}; color: ${t.ink}; }
  .sa-yakun-ota-i { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: ${t.accentSoft}; color: ${t.accent}; }

  /* === Telefon va tor ekran (≤ 760 px): bir ustun === */
  @media (max-width: 760px) {
    .sa-yorliqlar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .sa-yorliq { min-height: 56px; padding: 8px 10px; gap: 8px; }
    .sa-yorliq-ikon { width: 32px; height: 32px; }
    .sa-yorliq-t b { font-size: 13px; }
    .sa-ustoz { grid-template-columns: minmax(0, 1fr); }
    .sa-ustoz-sahna { display: none; }
    .sa-ustoz-btn-holat { display: inline-flex; }
    .sa-ustoz-btn { min-height: 58px; }
    .sa-dars-yol { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .sa-dars-yol::before { top: 30px; bottom: 30px; left: 29px; right: auto; border-top: 0; border-left: 2.5px dashed #D9D2C4; }
    .sa-dars-q { flex-direction: row; align-items: center; gap: 12px; text-align: left; }
    .sa-dars-ikon { width: 60px; height: 60px; flex-shrink: 0; border-radius: 18px; }
    .sa-dars-ikon .sa-ikon { width: 26px; height: 26px; }
    .sa-dars-t { min-height: 0; padding: 12px 14px; font-size: 15px; }
    .sa-dars-hafta { align-self: stretch; justify-content: flex-start; border-radius: 16px; }
    .sa-vitrina { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .sa-sovga { padding: 8px 8px 10px; }
    .sa-sovga-nom { font-size: 13.5px; }
    .sa-dokon-yuqori { display: contents; }
    .sa-dokon-past { order: 1; }
    .sa-dokon-hamyon { order: 2; }
    .sa-dokon-hamyon { flex-direction: row; justify-content: flex-start; gap: 12px; padding: 10px 14px; text-align: left; }
    .sa-dokon-coin { width: 64px; flex-shrink: 0; }
    .sa-dokon-past { padding: 12px 14px; }
    .sa-tadbir-ich { grid-template-columns: minmax(0, 1fr); }
    .sa-sahna-rasm { height: auto; aspect-ratio: 16 / 10; }
    .sa-sahna-o { top: 50%; }
    .sa-sahna { order: -1; }
    .sa-turlar { flex-direction: row; overflow-x: auto; padding-bottom: 4px; }
    .sa-turlar li { flex: 0 0 auto; }
    .sa-tur { width: auto; padding: 7px 10px; }
    .sa-tur-m small, .sa-tur-son { display: none; }
    .sa-foto-lupa { display: none; }
    .sa-oyna { padding: 64px 12px 100px; }
    .sa-oyna-rasm { width: min(calc(var(--w) * 2px), calc(100vw - 24px), calc((100vh - 240px) * var(--w) / var(--h))); }
    .sa-oyna-o { top: auto; bottom: 22px; margin-top: 0; }
    .sa-oyna-o.chap { left: calc(50% - 64px); }
    .sa-oyna-o.ong { right: calc(50% - 64px); }
    .sa-yol-xarita, .sa-yol-izoh { display: none; }
    .sa-yol-royxat { display: flex; flex-direction: column; gap: 4px; }
    .sa-yol-royxat::before { content: ''; position: absolute; left: 10px; top: 20px; bottom: 20px; width: 24px; border-radius: 12px; background: repeating-linear-gradient(180deg, rgba(255, 255, 255, 0.85) 0 9px, transparent 9px 20px) center / 2.4px 100% no-repeat, ${ASFALT}; box-shadow: 0 0 0 5px #E4DDD0; }
    .sa-yr { position: relative; }
    .sa-yb { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 6px 8px 6px 1px; border: 0; border-radius: 14px; background: none; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; }
    .sa-yb:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
    .sa-yb .sa-bekat-n { z-index: 1; }
    .sa-yr.on .sa-yb .sa-bekat-n { background: ${t.accent}; border-color: #FFFFFF; color: #FFFFFF; box-shadow: 0 0 0 4px rgba(255, 79, 40, 0.28); }
    .sa-yb-t { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 0; min-width: 0; }
    .sa-yb-t b { font-size: 16px; font-weight: 800; }
    .sa-yr.on .sa-yb-t b { color: ${t.accent}; }
    .sa-yb-siz { display: inline-flex; align-items: center; gap: 4px; flex-basis: 100%; margin-top: 3px; font-size: 12px; font-weight: 800; font-style: normal; color: ${t.accent}; }
    .sa-yb-siz .sa-ikon { width: 14px; height: 14px; }
    .sa-yb-izoh { display: flex; flex-direction: column; gap: 8px; margin: 0 0 8px 56px; padding: 12px 14px; border-radius: 14px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
    .sa-yb-izoh p { font-size: 14.5px; }
    .sa-yol-raqam { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .sa-yol-r { padding: 9px 12px; }
    .sa-yol-r b { font-size: 21px; }
    .sa-maosh { grid-template-columns: minmax(0, 1fr); }
    .sa-maosh-chap, .sa-mj { padding: 16px; }
    .sa-maosh-qiymat b { font-size: 40px; }
    .sa-mj-sar { display: none; }
    .sa-mj-q { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }
    .sa-mj-d { grid-column: 1 / -1; }
    .sa-mj-v { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 1px; padding: 7px 10px; background: ${t.bg}; text-align: left; }
    .sa-mj-v i { display: block; font-size: 11px; font-weight: 700; font-style: normal; color: ${t.ink2}; }
    .sa-podium { gap: 8px; }
    .sa-podium-bosh { top: 26px; white-space: normal; width: calc(100% - 8px); justify-content: center; text-align: center; border-radius: 16px; font-size: 14px; }
    .sa-pod-kim { min-height: 112px; }
    .sa-pod-avatar { width: 46px; height: 46px; font-size: 20px; }
    .sa-pod.o1 .sa-pod-avatar { width: 52px; height: 52px; font-size: 22px; }
    .sa-pod-ism, .sa-pod.o1 .sa-pod-ism { font-size: 14.5px; }
    .sa-pod-natija { font-size: 12.5px; padding: 2px 8px; }
    .sa-pod.o1 .sa-pod-ustun { height: 104px; }
    .sa-pod.o2 .sa-pod-ustun { height: 78px; }
    .sa-pod.o3 .sa-pod-ustun { height: 58px; }
    .sa-pod-orin { font-size: 30px; }
    .sa-pod.o3 .sa-pod-orin { font-size: 26px; }
    .sa-pod-inp { font-size: 14px; padding: 8px 6px; }
    .sa-doska-sovga { font-size: 14px; }
    .sa-doska-tugma { width: 100%; justify-content: flex-end; }
    .sa-qrk { grid-template-columns: minmax(0, 1fr); justify-items: center; padding: 16px; gap: 16px; }
    .sa-qrk-qr, .sa-qrk-qr.orta, .sa-qrk-qr.katta { width: min(280px, 100%); }
    .sa-qrk-ong { width: 100%; }
    .sa-yakun { grid-template-columns: minmax(0, 1fr); }
  }
  @media (prefers-reduced-motion: reduce) { .sa-sahna-rasm img, .sa-sahna-bar i.yur::after { animation: none !important; } }
  @media (prefers-reduced-motion: reduce) {
    .sa-kir, .sa-hamyon-n.bump, .sa-tolqin i, .sa-yol-siz, .sa-bekat.joriy .sa-bekat-n::after, .sa-oyna, .sa-sovga-belgi, .sa-slider-oraliq { animation: none !important; }
    .sa-hamyon-tush { display: none; }
    .sa-sovga, .sa-foto img, .sa-foto-lupa, .sa-bekat-n, .sa-ustoz-btn, .sa-yorliq, .sa-yorliq-ikon { transition: none !important; }
    .sa-sovga:hover, .sa-ustoz-btn:hover { transform: none; }
    .sa-foto:hover img { transform: scale(1.09); }
  }
  `;
};
