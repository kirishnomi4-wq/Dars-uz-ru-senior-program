# Topshiriq: sinov darslarining umumiy kodi — `src/sinov/SinovAsos.jsx`

Siz CoddyCamp'ning 3 ta bepul sinov darsi uchun **umumiy komponentlar faylini** yozasiz. Uchala dars uni import qiladi; siz tugatgach fayl QOTIRILADI.
Ish papkasi: `/home/kali/Desktop/internetLesson`; `DIR = feedback/F-1130-01-sinov-darslari`.
**Sifat — qat'iy qonun.** Foydalanuvchi har ekranni o'zi ko'radi va mehr bilan qilinmagan joyni darhol sezadi. Bu bloklar kursga yozilmagan bolani va ota-onani ishontiradi — ular CoddyCamp'ning yuzi. «Ishlaydi» yetmaydi: har karta bir qarashda taniladi, rasmlar chiroyli kesilgan, hech narsa ustma-ust tushmaydi.

## Yozadigan fayllaringiz (faqat shular)
- `src/sinov/SinovAsos.jsx`
- `DIR/vositalar/asos/` — demo sahifa (`demo.jsx`), yig'ish/surat/sinov skriptlari, suratlar.
Tegilmaydi: `src/sinov/rasm/` dagi asl rasmlar (o'qiladi; kerak bo'lsa kichraytirilgan nusxa — faqat `src/sinov/rasm/` ichida yangi nom bilan va hisobotda ayting), `src/0-Modull/*`, `src/qolip`, `src/compilator`, `src/live`, `src/skelet`, `App.jsx`, qonun/jurnal fayllari, `DIR/SINOV-ASOS.md`, memory. Commit yo'q.

## Avval o'qing
1. `DIR/SINOV-ASOS.md` — **to'liq**; ayniqsa 0, 2, 6, 7, 8-bo'limlar (komponentlar ro'yxati va ularning matnlari shu yerda).
2. `src/0-Modull/KodAsos.jsx` — umumiy fayl qanday yozilgani (eksportlar, `til`, `kodAsosCss(T)`, izohlar) — shunga o'xshatib yozing. Demo namunasi: `feedback/F-1125-50-foundation/vositalar/kodasos/` (demo.jsx, yig'ish va sinov skriptlari).
3. `src/qolip/index.jsx`, `src/qolip/QOLIP.md`, `src/qolip/tokens.js` — `qolipRang('tex')` (Foundation darslari palitrasi — sinov darslari ham shu), `QTugma`, `QChip`.
4. `src/0-Modull/DemoDayLesson.jsx` — `qrMatritsa` / `QrKod` (≈698–830-qatorlar) va QR sinovi `feedback/F-1125-50-foundation/vositalar/dars17/qr-sinov.mjs` (jsQR). QR kodini NUSXA qiling (o'sha faylga tegmang).
5. `src/0-Modull/YangiKelganlar.jsx` — kichik umumiy komponent namunasi (oyna, Esc, `…Css(T)`).
6. `DARS_ETALON.md` — «226-QONUN» … «230-QONUN» (grep). `konveyer/QURISH_KARTASI.md` — T va S qatorlari.

## Nima quriladi
`SINOV-ASOS.md` 6-bo'limdagi hamma eksport: `CoinHamyon` + `useCoin`, `CoddyCampBlok` (4 bo'lak), `Tadbirlar`, `KursYoli`, `MaoshTaxmin`, `SinfDoskasi`, `QrKod` + `havolaYasa` / `havolaOqi`, `SinovYakun`, `sinovAsosCss(T)`, `RASM`, `SOVGALAR`, `MAOSH`, `KOMPANIYALAR`, `OYINLAR`, `SAYT_MANZIL`.
- Matnlar — ASOS'dan so'zma-so'z (o'zbekcha). Ruscha maydonlar ham yozilsin (`{ uz, ru }`) — bu umumiy fayl, ruschasini ham siz berasiz: tabiiy rus tili, «вы», CoddyCamp terminlari: «коин», «ментор» emas — «преподаватель» (ASOS «ustoz»). Har ikki tildagi matn bir xil ma'noda.
- Har komponent dars ekrani ichiga joylashadi: o'zining sarlavhasi bo'lmasligi mumkin (sarlavha va Mentor — darsda). Komponent eni 100% gacha cho'ziladi, 1280×800 ekranda pastki navigatsiya (≈80 px) bilan birga sig'adi; 390×844 da bir ustunga tushadi, gorizontal toshish yo'q, bosiladigan joy ≥ 40 px.
- **Rasmlar:** `import x from './rasm/….jpg'` (esbuild/vite dataurl). Galereya — haqiqiy foto-devor/karusel (yumaloq burchak, nozik soya, yozuv rasm ostida yoki pastki gradient ustida), bosilsa kattalashadi. Sovg'a kartalari — do'kon vitrinasidek (rasm, nom, narx chip'i, tanlanganda ramka). Coin — `rasm/coin.png` yoki chizilgan tanga (oltin gradient, ichida belgi).
- **KursYoli** — haqiqiy yo'l xaritasi (bekatlar chiziqda, joriy «Siz shu yerdasiz» — Foundation boshi), bosiladigan bekat → izoh. Matnli ro'yxat EMAS.
- **MaoshTaxmin** — slider + «Tekshirish»; javob ko'ringach taxmin bilan haqiqiy oraliq bitta shkalada (taxmin nuqtasi va oraliq polosasi), keyin jadval.
- **SinfDoskasi** — podium (2-1-3 balandlikdagi ustunlar), ustoz ism/natija yozadi; bo'sh holat chiroyli («Ustoz natijalarni shu yerga yozadi»). Sovg'a qatori.
- **CoinHamyon** — sarlavha chip'i: tanga + vazifa soni; `qosh` bo'lganda tanga «tushadi» (≤600 ms).
- **SinovYakun** — `props`: `bugun` (3 qator), `lessonId`, `boshqaDarslar` (avtomatik: 3 darsdan joriysidan tashqari ikkitasi, nom + 1 gap — matnini o'zingiz yozing ASOS 1- va 4-bo'limdan).
- **havolaYasa(sahifa, data)** → `SAYT_MANZIL + '/' + sahifa + '#' + base64url(JSON)`; `havolaOqi()` → obyekt yoki null (buzuq hash — null, xato bermaydi). UTF-8 to'g'ri (o'zbek apostrofi, kirill). Uzunlik ≤ 600 belgi bo'lmasa — xato emas, ogohlantirish qaytaring.
- Ranglar: `T.*` (qolip) yoki izohli konstanta. Emoji o'quvchi matnida yo'q. CSS shablon satrida backtik YO'Q; bir qatorli funksiyada `//` izoh YO'Q. `prefers-reduced-motion` — animatsiyasiz.

## Tekshiruv (topshirishdan oldin)
1. `nice -n 19 npm run gates -- src/sinov/SinovAsos.jsx` — qaysi darvozalar o'tdi/qaysi yordamchi fayl uchun ma'nosiz (masalan dars skeleti talab qilinadigan) — hisobotga aniq. `nice -n 19 npm run lint:jsx` — 0.
2. Sinov skripti (`DIR/vositalar/asos/sinov.mjs`, node + playwright-core `/usr/bin/google-chrome`): QR → jsQR o'qiydi → havola bilan teng (3 xil uzunlikdagi ma'lumot, o'zbekcha va ruscha matn bilan); `havolaOqi` buzuq hash'da null; `useCoin` bir vazifani ikki marta sanamaydi; SinfDoskasi saqlaydi/tozalaydi; MaoshTaxmin oqimi. Natija N/N.
3. Demo sahifa (`demo.jsx` — har komponent alohida bo'limda, uz va ru) → suratlar 1280×800 va 390×844 (og'ir ish: `flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 …`), holatlar: CoddyCampBlok har 4 bo'lagi, coin do'koni tanlangan, galereya kattalashgan, KursYoli bekat ochiq, MaoshTaxmin javobdan keyin, SinfDoskasi bo'sh va to'ldirilgan, QR, SinovYakun. **Hamma suratni `Read` bilan ko'z bilan ko'ring** — kesilgan, ustma-ust, xira, bo'sh joy, telefonda toshish → tuzating, qayta oling (maks 3 aylanish).

## Hisobot (250 so'zgacha)
Fayl · eksportlar ro'yxati (imzolar bilan, bir qatordan) · darvozalar · sinov N/N · suratlar papkasi va eng muhim 6 surat yo'li · qolgan nuqsonlar · ASOS'ga takliflar.
