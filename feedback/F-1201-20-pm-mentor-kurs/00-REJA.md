# F-1201-20 · Mentor kursi — Mahsulot menejmenti (PM): 11 dars rejasi

> **Holat (2026-12-01 22:30):** REJA tayyor, **5 qarorning hammasi A** (4-bo'lim). To'liq ish rejasi (maqsad · resurslar · jadval) — `01-ISH-REJASI.md`, sahifa https://claude.ai/artifact/DehvHEnGFccKCcThFHfqyK — **foydalanuvchi tasdig'i kutilmoqda**. Dars matni ham, kodi ham yozilmagan. Commit yo'q.
> **Ko'rik sahifasi:** https://claude.ai/artifact/2qyw8KjerteCsRWLjQLNTL — nusxasi `reja-sahifa/index.html`. Har darsning to'liq tafsiloti (3 natija, dars yo'li, mentor o'zi qiladi, xato qilib ko'ramiz, AI bloki, kartaga qo'shiladi, rasm chizmasi) **shu sahifada**; bu fayl — qisqa xarita.
> **Qonun:** `MENTOR_DARS_ETALON.md` (M1–M61). **Jarayon:** `feedback/F-1029-02-mentor-kurs/PRD-mentor-kurs.md` §7 (manba → haqiqiy yurgizish → MD v3 → [GATE M] → kod → ko'rik → RU → yopish).
> **Manba:** 6 ta jonli 90 daqiqalik dars + oraliq imtihon (CoddyCamp, «PM для менторов», rus tilida) — `manba/` (git'ga kirmaydi), linklar `manba/LINKLAR.md`.
> **To'liq holat, jarayon tahlili va ish bosqichlari:** `DAVOM.md` (shu papkada) — yangi seans o'sha fayldan boshlanadi.
> **Yangi seans prompti:** «feedback/F-1201-20-pm-mentor-kurs/DAVOM.md ni o'qi va davom et»

## 1. Vazifa (foydalanuvchi, 01.12)

Mentorlar uchun texnik darslar qilindi; endi PM darslari — «qiziq, rasmli, zo'rroq». Manbadagi har dars mantiq (ma'lumot) bo'yicha ikkiga bo'linadi, jami 11 dars. Mentorlar talabi — texnik darslarda yig'ilgan qonunlar.

## 2. Bo'linish — 11 dars

Tartib raqami faqat reja uchun (M31: dars ichida yozilmaydi). Hajm taxmini: 22–26 ekran, ovoz 30–35 daqiqa, jami ~1 soat (PG-1 PRD o'lchovi).

| # | Dars | Manba | Darsning rasmi (M51) | Tuzoq (kirish) | Sinfga tayyorgarlik (o'quvchi darslari) |
|---|---|---|---|---|---|
| 1 | Mahsulot: og'riq → yechim → qiymat | 1-dars, 1-yarmi | uch bo'g'inli zanjir + loyiha/mahsulot chizig'i | «Keling, funksiya qo'shamiz!» | m7-01 · m2-02 · m2-16 |
| 2 | PM ishi: maqsaddan mahsulotgacha | 1-dars, 2-yarmi | maqsad daraxti | «Maqsad katta, darhol funksiya tanlaymiz» | m1-02 · m2-07 |
| 3 | CustDev: intervyuda haqiqat qanday olinadi | 2-dars, 1-qism | savol → xushomad / va'da / fakt | «G'oyam sizga yoqdimi?» | m5-08 · m7-02 · m9-03 |
| 4 | JTBD: mahsulot qaysi ishga yollanadi | 2-dars, 2-qism | ish gapi va nomzodlar (sut kokteyli) | «Raqobatchimiz — boshqa IT kurs» | m3-02 · m3-17 · m7-03 · m9-04 |
| 5 | MVP: eng kichik foydali versiya | 3-dars, 1-qism | skeytbord sxemasi (Kniberg) | «Og'riq tasdiqlandi, hammasini quramiz» (manba: №2) | m2-07 · m7-03 · m4c-02 |
| 6 | Prioritet: RICE va yo'l xaritasi | 3-dars, 2-qism | matritsa + RICE (160 / 100 / 37) + 3 gorizont | «Eng qiziq funksiyadan boshlaymiz» | m3-05 · m9-02 · m6-12 · m9-06 |
| — | **Oraliq imtihon** (darsga kirmaydi; 1–6-darslar) | imtihon fayli | — | — | — |
| 7 | User Story va qabul mezonlari | 4-dars, 1-yarmi | bitta gap → to'rt ekran → bitta ekran | «Men aniq tushuntirdim» (manba: №3) | m3-02 · m3-10 · m6-02 |
| 8 | PRD: bir sahifa — agentga tayyor topshiriq | 4-dars, 2-yarmi | olti blokli sahifa → agent → ekran | «Hujjat — vaqt yo'qotish» | m6-02 · m9-05 · m10-03 |
| 9 | Metrikalar: bosh raqam, voronka, qaytish | 5-dars, 1–2-qism | voronka + qaytish egri chizig'i | «Ishga tushdi. Ishlayaptimi?» (manba: №4) | m5-14 · m5-11 · m7-06 · m10-08 |
| 10 | O'sish: pul modeli, gipoteza, tajriba, OKR | 5-dars, 3-qism (+ CAC/LTV 2-qismdan) | tajriba halqasi + oldin/keyin + 5 pul modeli | «Uch kunda farq ko'rindi, g'olib aniq» | m8-01 · m8-04 · m11-01 · m11-02 |
| 11 | Pitch va Demo Day | 6-dars, to'liq | 3 daqiqalik pitch tasmasi + Demo Day sloti | «Pitch — funksiyalar ro'yxati» | m1-12 · m7-12 · m10-12 · m12-01 · m12-08 |

**Manbadan bitta chetlanish:** CAC/LTV manbada 5-dars 2-qismida; bu yerda pul modeli bilan birga 10-darsga ko'chirilgan (9-dars = «ko'rish», 10-dars = «harakat»; o'quvchi dasturida ham m11-01 va m11-02 yonma-yon).

## 3. Butun kursga umumiy oltita g'oya

1. **Bitta mahsulot, 11 dars** — «Haftalik hisobot» (og'riq: ota-onalar kechqurun mentorning shaxsiy xabariga yozadi). Manbada 2–4-darslarda bor, 5–6-darslarda Uzum misoliga o'tgan; ip oxirigacha tortiladi.
2. **Har dars tuzoqdan boshlanadi** — mentor avval o'zi tanlaydi, keyin dars ochadi. Manbada raqamlangan uchta tuzoq (№2, №3, №4).
3. **Bitta rasm, mentor uning ichida** (M50, M51, M52) — bosadi, sudraydi, son kiritadi.
4. **«Xato qilib ko'ramiz»** — «Buzamiz»ning PM'dagi ko'rinishi: kod emas, qaror buziladi; oqibat ekranda, keyin tuzatish (M3).
5. **AI yozadi, mentor tekshiradi** (M56, M59) — har darsda ikki haqiqiy AI (oddiy gap / mavzu tilida topshiriq); natija o'ylab topilmaydi. 8-darsda markaziy: bir gap · to'liq PRD · «Nima qilmaymiz»siz PRD.
6. **Mahsulot kartasi** — mentorning o'z mini-mahsuloti: GitHub'da `mahsulot.md`, har dars bitta bo'lim; 11-darsda pitchga aylanadi. Topshirish — faqat GitHub linki (M30).

Jonli darsdan yolg'iz darsga: juftlik intervyusi → trenajyor + 3 haqiqiy intervyu (uyga); volontyor demosi → yozuvda taqiqlangan savollarni bosib topish; chatga surat → karta (GitHub linki); test savoli yo'q → har darsda tekshiruvlar + 8 savolli o'z-sinov (yangidan yoziladi).

## 4. Qarorlar — hammasi A (foydalanuvchi, 2026-12-01 22:00)

| # | Savol | A (tavsiya) | B |
|---|---|---|---|
| 1 | Bo'linish | 5 dars ikkiga + Pitch bitta = 11; imtihon alohida, 6-darsdan keyin | Pitch ham ikkiga, boshqa juftlik birlashadi |
| 2 | Rasm yo'nalishi | sahifadagi chizmalar kabi: mexanizm rasmi, dars ranglari, bezaksiz, katta va jonli | + qahramonlar va chizilgan sahnalar |
| 3 | «Haftalik hisobot» iqtiboslari | haqiqiy: foydalanuvchi 3–5 mentor/ota-onadan javob olib beradi (savollarni biz tayyorlaymiz) | shartli, ekranda ochiq yoziladi |
| 4 | Jonli ichki Demo Day | bo'ladi, 11-darsdan keyin 60–90 daqiqa | bo'lmaydi |
| 5 | Birinchi (etalon) dars | 3-dars «CustDev» — eng ko'p yangi sahna | tartib bo'yicha, 1-darsdan |

**Javob: 1A · 2A · 3A · 4A · 5A.** Qo'shimcha: darslarni hamma mentorlar o'tadi — PM'ni umuman bilmaydigan mentorga ham tushunarli bo'lishi shart; muddat — bugun–ertaga, to'xtamasdan, sifat bilan.

## 5. Manbada tuzatiladigan joylar

- 4-dars oxiridagi bir nechta link YouTube qidiruviga olib boradi → aniq linklar.
- 1-darsdagi «markaz o'zini o'lchaydi» slaydi — ichki raqamlar, «tarqatilmasin» → darsga kirmaydi (sayt ochiq: coddycamp-mentor-kurs.vercel.app). Foydalanuvchi boshqacha desa — o'zgaradi.
- Imtihon kaliti «Не раздавать» → darsga ham, saytga ham chiqmaydi.
- 5–6-darslardagi Uzum raqamlari shartli (manbada ham shunday) → ekranda «shartli» (M10).
- CB Insights raqami («no market need») → dars yozilganda manbadan yil va foiz bilan.
- 6-darsda uy vazifasi yo'q → karta + bir haftalik tekshiruv va'dasi.

## 6. Dvigatelga yangi sahnalar

Tekshiruv turlari tayyor (`MCRetry`, `LineCheck`, `Practice`, yakuniy sinov). Yangi sahnalar: **Suhbat** (yozuv, satr bosiladi) · **Doska** (kartalar sudraladi) · **Matritsa va kalkulyator** · **Hujjat** (story/mezon/PRD, satr bosiladi, qizil → yashil — M36) · **Grafik** (voronka, egri chiziq, ustun) · **Vaqt tasmasi** · **Ekran ramkasi** (AI yig'gan haqiqiy ekran). Darsga xos rasm — o'z bo'lagida (`<dars>/parts/02b-…`), dvigatelga yozilmaydi (M51 texnik).

## 7. Keyingi qadam (qarorlardan keyin)

1. Etalon dars uchun manba yig'ish: manbaning to'liq matni (`manba/`), mos o'quvchi darslari (App.jsx `comp:`), AI bloklari uchun haqiqiy yurgizishlar (`manba/*-ai/`), 3-qaror A bo'lsa — intervyu savollari foydalanuvchiga.
2. Dars PRD (Ilova A shabloni, ½ sahifa) → MD v3 (har ekran, har ovoz gapi, har tekshiruv) → **[GATE M]**.
3. Kod — faqat GATE M dan keyin.
