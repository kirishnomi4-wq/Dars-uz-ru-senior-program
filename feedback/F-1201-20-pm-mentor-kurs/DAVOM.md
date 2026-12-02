# F-1201-20 · PM mentor kursi — DAVOM

> **▶ HOLAT (2026-12-02 01:00): «TASDIQLAYMAN, A» — ISH BOSHLANDI** (11-bo'lim oxiri). Avvalgi holat: **(01.12 22:30) SEANS YOPILDI. ISH REJASI TAYYOR — A YOKI B TANLOVI KUTILMOQDA.** Foydalanuvchi rejani ko'rib «zo'r» dedi va noutbukni o'chirdi; A/B ni hali aytmadi. Dars matni ham, kodi ham yozilmagan. Commit yo'q.
> **Yangi seans prompti:** «feedback/F-1201-20-pm-mentor-kurs/DAVOM.md ni o'qi va davom et. Tasdiqlayman, A» (yoki B). Promptda A/B bo'lmasa — bitta savol bilan so'raladi, taxmin qilinmaydi.
> **Foydalanuvchi so'zi (01.12 ~22:20):** «hozir sen to'liq resurs, maqsad, reja — barchasini tayyorlab menga ber, men tasdiqlasam o'zing ishni boshlaysan». → Tasdiqgacha hech narsa qurilmaydi; tasdiqdan keyin ish so'ramasdan boshlanadi.
> **Tasdiqlash sahifasi:** https://claude.ai/artifact/DehvHEnGFccKCcThFHfqyK (nusxa `reja-sahifa/ish-rejasi.html`, yozuvi `01-ISH-REJASI.md`). Kutilayotgan javob: «Tasdiqlayman, A» (avval namuna dars + agentlarga ruxsat) · «Tasdiqlayman, B» (11 dars birdan) · o'zgartirish.
> **Yangi seans shu fayldan boshlanadi.** Ish navbati — 11-bo'lim («Ish jurnali»), eng oxirgi yozuv.
> **11 dars rejasi sahifasi (chizmalar):** https://claude.ai/artifact/2qyw8KjerteCsRWLjQLNTL (nusxasi `reja-sahifa/index.html`; boshqa seansdan yangilash uchun `url` beriladi, avval `read` — jonli nusxa 706 satr, to'liq o'qilishi shart).
> **Qisqa reja:** `00-REJA.md`. **Manba nusxalari:** `manba/` (git'ga kirmaydi); matn ko'rinishi `manba/matn/*.txt`.
> **Birinchi seans AILM papkasida ochilgan edi** — `PIPELINE_STATE.md`, `KATTA_TOZALASH.md` va dispetcher (`CLAUDE.md`) ga hech narsa yozilmagan. Loyiha xotirasida yo'l-ko'rsatkich bor: `pm-mentor-kurs-f1201-20`.
---

## 1. Nima so'ralgan, nima tayyor, nima yo'q

**Foydalanuvchi so'zi (01.12):** mentorlar uchun texnik darslar qilindi; endi PM darslarini «qiziq, rasmli, zo'rroq» qilish kerak. Manba — 6 dars + oraliq imtihon (linklar bilan berildi). «Har bir darsni ikkiga bo'lamiz, bu yerdagini mantiq bo'yicha, ma'lumot bo'yicha … jami 11 dars». Vazifa: ko'rib chiqish, mavzular va rejani «maksimal yaxshi g'oyalar bilan» tayyorlash.

| Tayyor | Yo'q |
|---|---|
| Manbaning 6 darsi va imtihoni o'qildi (xulosa darajasida, 8-bo'limga qarang) | Manba slaydma-slayd to'liq o'qilmagan |
| 11 darsga bo'linish, har darsga: tuzoq, 3 natija, dars yo'li, rasm chizmasi, mentor ishi, «xato qilib ko'ramiz», AI bloki, karta, o'quvchi darslari | Birorta dars PRD'si, MD'si, kodi |
| Butun kursga 6 umumiy g'oya | PM mentor lug'ati |
| Ko'rik sahifasi nashr qilindi (12 chizma bilan) | Foydalanuvchining 5 qarori |
| `00-REJA.md`, `manba/`, `reja-sahifa/` | Yangi sahnalar (dvigatel) loyihasi |

---

## 2. Shu sessiyada qilingan ish (tartib bilan)

1. **Manba o'qildi.** 5 ta claude.ai artifact (1–5-dars va imtihon) — Artifact `read` bilan: begona muallif sahifasi uchun asbob faqat **xulosa** beradi, xom HTML esa faylga saqlanadi (hozir `manba/*.html`). 6-dars (chatgpt.site, 19 slayd) — web-fetch agenti hisoboti orqali; lokal nusxasi yo'q.
2. **«Tex uroklar» topildi.** AILM xotirasida iz yo'q edi; qidiruv bilan chiqdi: `MENTOR_DARS_ETALON.md` (M1–M61), `feedback/F-1029-02-mentor-kurs/` (PRD, DAVOM, JURNAL), `src/mentor-kurs/` (12 dars), mentor fidbek jurnallari (F-1021, F-1107, F-1201-01).
3. **O'quvchi PM darslari ro'yxati olindi** — `src/App.jsx` dan 70 dan ortiq PM dars (kalit + sarlavha + qisqa izoh). «Sinfga tayyorgarlik» bog'lanishi shu sarlavhalar bo'yicha qilindi.
4. **Raqamlar xom fayldan tekshirildi** (grep): tuzoq nomlari №2/№3/№4, RICE jadvali (dayjest 200·2·0,8÷2 = 160; FAQ 50·1·1,0÷0,5 = 100; ota-ona boti 200·3·0,5÷8 = 37), kogorta 100→40→30→28, Hoffman iqtibosi, CB Insights gapi.
5. **Reja yozildi va ko'rik sahifasi qurildi**: bitta HTML, ranglar mentor darslari palitrasidan (`parts/01-asos.jsx` `T`), 12 ta inline SVG chizma. Lokal headless Chrome'da bir marta ko'rildi (kompyuter va telefon eni, qorong'i mavzu); ikki ustma-ust yozuv tuzatildi (9-dars «40», 11-dars «2:40»). Yorug' mavzu ko'z bilan ko'rilmagan.
6. **Saqlandi**: `00-REJA.md`, `reja-sahifa/index.html`, `manba/` (+ `.gitignore`, `LINKLAR.md`).

---

## 3. Manba tahlili

**Umumiy:** CoddyCamp ichki kursi «PM для менторов», rus tilida, 6 dars × 90 daqiqa, slayd (19–23 ta), jonli zal. Har dars: isitish (uy vazifasi) → 2–3 qism → 2 amaliyot (yakka yoki juftlik, taymer bilan) → yakun (chatga surat) → uy vazifasi → chiqish (bir gap + 0–10 baho). Manbadagi bir eslatmaga ko'ra kursda **12 ishtirokchi** bo'lgan (5-dars: metrikalar zanjiri vazifasini 12 kishidan bittasi bajargan).

| Manba | Ichida nima | Bizga beradigan narsa | Bo'shliq |
|---|---|---|---|
| 1 · Mahsulot va mahsulotli fikrlash | ota-ona nimani sotib oladi; 2021–2026 vaqt chizig'i; mentor roli; dasturlash qanday o'zgardi (bitta xabar → dashbord live-demo); Senior 2026 dasturi; loyiha/mahsulot/startap; maqsad dekompozitsiyasi; LMS 5 mahsulot; og'riq→yechim→qiymat; PM roli; Lean sikl; ichki raqamlar slaydi | 1- va 2-darsning butun materiali; dashbord topshirig'i (8-darsda PRD sifatida qayta tahlil qilinadi) | ichki raqamlar «tarqatilmasin»; mavzu ko'p, bitta darsga sig'maydi (shuning uchun ikkiga bo'linishi tabiiy) |
| 2 · CustDev + JTBD | Mom Test 3 qoidasi; taqiqlangan va ishchi savollar; 5 savol; «nega?» zanjiri (kechqurun lichkaga yozadigan ota-onalar); volontyor demo; fakt→pattern→insayt→ish; sut kokteyli; 3 qatlam; CoddyCamp keysi; og'riq kartasi | 3- va 4-dars; kurs misol-ipining og'rig'i shu yerdan | juftlik mashqi yolg'iz o'tilmaydi → trenajyor kerak |
| 3 · MVP + prioritizatsiya | tuzoq №2; skeytbord; Dropbox/Zappos/Airbnb; 7 funksiya; 3 savol; MVP = 1·1·1; Impact/Effort; RICE jadvali; roadmap 3 gorizont | 5- va 6-dars; misol-ipning funksiyalari va RICE sonlari | — |
| 4 · User Story, AC, PRD | tuzoq №3; «Chizing» mashqi; story formulasi; AC (ha/yo'q, chekka holat, Given/When/Then); «qo'shni testi»; PRD 6 blok; «Nima qilmaymiz»; PRD = prompt | 7- va 8-dars; misol-ipning story va mezonlari (payshanba 18:00) | manba linklari YouTube qidiruviga boradi |
| Oraliq imtihon | 45 daq., 9 savol, 50 ball, A/B variant; 1–3-darslar | imtihon tayyor | kaliti «Не раздавать» |
| 5 · Запустить, измерить, вырасти | tuzoq №4; kechikuvchi/oldindan ko'rsatuvchi; North Star; voronka (shartli Uzum raqamlari); kogorta; CAC/LTV; gipoteza; A/B va Before/After; OKR; 5 pul modeli | 9- va 10-dars | misol Uzumga o'tib ketgan (misol-ip uziladi) |
| 6 · Питч и Demo Day | pitch 3 qismi; og'riq hikoyasi; isbot (manba·ko'lam·motivatsiya); xavfsiz demo; savolga javob qolipi; 3:00 = olti qism; Demo Day sloti 5:30; baholash varag'i | 11-dars | uy vazifasi yo'q; yarmi — jonli chiqishlar |

**Manbaning kuchi (saqlanadi):** har dars oldingi darsning natijasiga tayanadi (karta → JTBD → backlog → PRD → raqamlar → pitch); mentorning o'z mini-mahsuloti; «tuzoq» bilan kirish; mahalliy misollar (LMS vidjetlari, Uzum, Click/Payme).
**Manbaning zaif joyi (tuzatiladi):** test savoli yo'q; mashqlar zalga bog'liq; misol-ip 5-darsda uziladi; ba'zi raqamlar shartli.

---

## 4. Mentor talablari → PM kursiga ta'siri

Qonun to'liq: `MENTOR_DARS_ETALON.md`. PM kursi uchun hal qiluvchilari:

| Qonun | PM kursida nima degani |
|---|---|
| §0 · dars o'zi ustoz, JSX + ovoz, o'yin qatlami yo'q | coin/XP/reyting qo'shilmaydi; qiziqish — rasm, harakat va haqiqiy misoldan |
| M41 · avval mentor o'rganadi | dars tanasida «o'quvchiga ayting» yo'q; «Sinfga tayyorgarlik» oxirida 2–3 ekran (10–15 %) |
| M50, M51 · mexanizm chizmasi, har darsga bitta rasm | gapli karta yo'q; rasm muqovadan yakungacha bir xil, faqat holati o'zgaradi; bezak, gradient, emoji yo'q |
| M52 · mentor o'zi buzadi | «Xato qilib ko'ramiz»: 1-segment `act`, bosilmaguncha davom etmaydi |
| M3 · buzish tuzatish bilan tugaydi | har «xato»dan keyin tuzatilgan holat ko'rsatiladi |
| M10, M53 · halol raqam | har son manbali; rasmdagi son = sarlavha = ovoz; shartli misol ochiq yoziladi |
| M56, M59 · haqiqiy AI | kamida ikki AI (oddiy gap / mavzu tilida), topshiriq matni ekranda aynan; AI'ga faqat u yozgan narsa yuklanadi; AI xato qilmasa — shunday aytiladi |
| M8, M55 · mentor hammasini biladi; shaxsiy tajriba taxmin qilinmaydi | «keyingi darsda» yo'q; «intervyu o'tkazgansiz» kabi taxmin yo'q — faqat kursdagi oldingi ishga ishora |
| M5, M33, M6, M32 · xulosa, «Demak», kalit ibora 8–14 so'z, to'liq gap | har ekran oxiri xulosa; telegraf uslubi yo'q |
| M12, M42, M48 · tekshiruvlar | material savoldan oldin; variant uzunligi javobni ochmaydi; yakuniy sinov 8 savol, o'tish 6 |
| M11, M37 · amaliyot isboti | isbot — `proof.check(qiymat)` funksiyasi: son yoki qolip tekshiriladi. **Erkin matnni AI bilan baholab bo'lmaydi** (SDK: faqat `react` va `@lesson/runtime`) |
| M21 · ovoz | segment ≤ 60 so'z; ovozda `/ + = % ×` yo'q → «RICE = R × I × C ÷ E», «55% → 70%», «LTV > CAC» ovozda so'z bilan |
| M9 · mentor lug'ati | atama inglizcha + qavsda izoh; PM atamalari uchun jadval hali yo'q |
| M30, M14 · uyga vazifa | faqat GitHub linki → «Mahsulot kartasi» (`mahsulot.md`) shunga mos |
| M31 · tartib raqami yozilmaydi | dars nomi — mavzu; «3-dars» faqat rejada |
| M15, M61 · 1280×720 da har qadam sig'adi | matritsa, voronka, hujjat sahnalari shu o'lchamda loyihalanadi |
| M24 · UZ etalon, RU alohida | manba ruscha — RU matnda manba iboralari ishlatiladi; UZ avval |
| M44 · progress saqlanadi | `useMentorSave` tayyor; darslararo saqlash yo'q (har dars alohida fayl) → karta GitHub'da |

**Mentor fidbeki (eng yangisi):** 09.11 «vizualni yaxshilasak bo'ladimi», 20.11 «darslar vizualga qaramagan, qiziqarsiz» → M50–M53. Foydalanuvchining 01.12 gapi («qiziq, rasmli, zo'rroq») shu chiziqning davomi.

---

## 5. Texnik mentor kursi qanday qurilgan (jarayon xaritasi)

**Bitta darsning yo'li** (`PRD-mentor-kurs.md` §7 va amaldagi fayllar):

1. **Dars PRD** — ½ sahifa, Ilova A shabloni (`05-PostgreSQL1-PRD.md` namuna): biladi · qo'li bilan · haqiqiy loyiha · buzamiz · ko'prik · tekshiruv · uyga vazifa · hajm · xavf. Savollar artifact sahifasida, foydalanuvchi javobi PRD tepasiga yoziladi.
2. **Manba** — haqiqiy yurgizish: `manba/drive-*.sh` → `manba/<dars>-out/`; AI uchun `manba/<dars>-ai/` (`00-promptlar.md`, natijalar, `XULOSA.md`).
3. **MD — manba-haqiqat** (`08-PostgreSQL2-mentor-v2.md` namuna): `## 0. Pasport` (kim uchun, dars oxirida mentor, misol-ip, haqiqiylik, hajm, me'yor) → `## A. Darsning tayanchi` → `## N · sarlavha ← Lesson | MCRetry | Practice | LineCheck | Screen27 | Screen28` (har segment: kalit ibora + ovoz matni + sahna) → `## «KOD»` → `## Ochiq savollar ([GATE M])`. Fidbek: qator yoniga `>> …`.
4. **[GATE M]** — foydalanuvchi tasdig'i. Kod shundan keyin.
5. **Kod** — generator `dev/<dars>-matn.py` (MD → `<dars>/parts/03-matn.gen.jsx`) + qo'lda bo'laklar: `04-yordam.jsx`, `04b-mashina.jsx` (darsning rasmi), `05…07-sNN.jsx` (ekranlar), `06b-ai.jsx`, `09-ru.gen.jsx`. Yig'ish: `dev/yig.sh` (`cat parts/01-asos.jsx parts/02-dvigatel.jsx parts/02b-rasm.jsx … <dars>/parts/*.jsx > <Nom>MentorLesson.jsx`; darslar ro'yxati skript ichida qo'lda yozilgan). Yig'ilgan faylga to'g'ridan tegilmaydi.
6. **Darvozalar** — `npm run gates -- <fayl>`, `npm run lint:jsx`, `npm run lint:til` (mentor-* qoidalari), `dev/javob-uzunlik.py`, `dev/sahna-olchov.mjs` va `dev/sahna-qadam.mjs` (1280×720, 1600×900, 1920×1080), `dev/e2e-ovozli-otish.mjs` (muqovadan `onFinished` gacha), `dev/til-tekshiruv.mjs`.
7. **Ko'rik** — har dars uchun artifact sahifa (har segment surati + ovoz matni + fidbek maydoni) → foydalanuvchi so'zma-so'z ko'radi → F-ID → tuzatish → yangi M-qonun → sinf-supurish (hamma qurilgan darsda).
8. **RU** — `dev/ru-ajrat.py` → `ru/qism/*.json` → `dev/ru-qur.py`. (`dev/ru-txt.py` yurgizilmaydi — `F-1029-02…/DAVOM.md` dagi tuzoq.)
9. **Ovoz va sayt** — lokal: `dev/tts-server.py` (edge-tts, :5332) + `npx vite --config vite.mentor-kurs.config.js --port 5333` → `/mentor-kurs.html?dars=<kalit>&s=<ekran>&lang=ru`; statik: `dev/ovoz-matnlar.mjs` → `dev/ovoz-statik.py` → `dev/vercel-deploy.sh` (coddycamp-mentor-kurs.vercel.app). Platformada ovoz — ElevenLabs.
10. **LMS** — oddiy `.jsx` paket, G retsepti.

**Dvigatelda bor** (`parts/02-dvigatel.jsx`, 538 satr): `Stage`, `Say`, `Lesson`, `MCRetry`, `LineCheck`, `Practice`, `TroubleModal`, `CoverStart`, `CodePanel`, `Ide`, `FileTree`, `Browser`, `Block`, `useBeats`, `useMentorSave`, `voice()`/`digits()`. Umumiy chizma uslubi `.z` — `parts/01-asos.jsx`. Qaror (PRD §9-1): dvigatel umumiy, yopilgan dars o'z nusxasida muzlaydi.

**Vaqt chizig'i** (git va jurnal): 29.10 Nest-1 etalon → 31.10 kurs PRD + Nest-2 → 31.10–01.11 tunda 9 dars birdan qurildi → 02–04.11 so'zma-so'z ko'rik, M32–M48 → 09–10.11 vizual (M50) → 20–21.11 rasmlar (M51–M53) → 25–26.11 AI bloklari (M56–M61) → 27.11 RU qoldiq → 30.11 LMS. Ya'ni 12 dars uchun bir oy; 61 qonunning 30 tasi (M32–M61) 9 dars qurilgandan **keyin** chiqqan.

**Saboq (eng muhimi):** 9 dars qonunlar chiqishidan oldin qurilgani uchun deyarli hammasi v2 qilib qayta yozildi (`dev/*-v1-parts-zaxira` 8 ta, MD `…-v1.md` → `…-v2.md`), keyin yana uch marta supurildi (vizual, rasm, AI). PM kursida **avval bitta etalon dars hamma bosqichdan o'tsin** (so'zma-so'z ko'rik, rasm, AI bloki, RU, 1280 o'lchov), qolgan 10 tasi shundan keyin.

---

## 6. PM kursi uchun ish bosqichlari (taklif — reja shu asosda tuziladi)

**0-bosqich · Qarorlar** — 7-bo'lim. Foydalanuvchi.

**1-bosqich · Poydevor (bir marta, darslardan oldin)**
- 1a. Manbani slaydma-slayd o'qish → `manba-xarita.md`: har slayd qaysi darsga, qaysi ekranga ketadi; 6-dars sahifasini qayta olish.
- 1b. **PM mentor lug'ati**: atama (inglizcha) · mentor darsidagi yozilishi · o'quvchi darsidagi so'z · ovozdagi aytilishi. O'quvchi darslari lug'ati bilan solishtirish (`MATN_ETALONI.md`, `PM_DARS_ETALON.md`). Misol: o'quvchi darslarida North Star ta'rifidagi «qiymat» «foyda»ga almashtirilgan (o'quvchi «qiymat»ni pul deb o'qigan), «retention» — «qayta kirish». Rejadagi «og'riq → yechim → qiymat», «qaytish», «bosh raqam» so'zlari shu jadvalda tasdiqlanadi.
- 1c. **Misol-ip pasporti** «Haftalik hisobot»: og'riq, iqtiboslar, 7 funksiya, RICE sonlari, story va mezonlar, metrikalar, OKR — 11 dars uchun bitta manba (texnik kursdagi «Buyurtma boti» kabi). 3-qaror A bo'lsa: intervyu savollari foydalanuvchiga beriladi, javoblar `manba/intervyu/` ga.
- 1d. **Sahna turlari loyihasi**: Suhbat · Doska · Matritsa/kalkulyator · Hujjat · Grafik · Vaqt tasmasi · Ekran ramkasi. Yangi umumiy bo'lak (masalan `parts/02p-pm.jsx`) — `parts/01–02` ga tegmasdan, texnik darslar qayta yig'ilmasin. `LineCheck` `lines[].h` bilan ishlaydi — hujjat va suhbat satrlari uchun yaraydimi yoki alohida ko'rinish kerakmi, kodda tekshiriladi.
- 1e. **Vizual taklif** (2-qaror): 2–3 sahna haqiqiy renderda, variantlar bilan artifact → foydalanuvchi tanlaydi (M40, M42, M51 shu usulda tanlangan).
- 1f. **AI yurgizish tartibi**: qaysi ikki model, qayerda, natija qayerga yoziladi. Texnik kursda agentlarga ruxsat alohida so'ralgan — PM uchun ham so'raladi.

**2-bosqich · Etalon dars** (5-qaror; tavsiya — «CustDev»)
PRD → manba (AI yurgizishlari) → MD → [GATE M] → kod (yangi sahnalar bilan) → darvozalar → ko'rik sahifasi → so'zma-so'z ko'rik → tuzatish → PM'ga xos yangi qonunlar `MENTOR_DARS_ETALON.md` ga → RU → ovoz → sayt. Etalon yopilmaguncha boshqa dars kodi boshlanmaydi.

**3-bosqich · Qolgan 10 dars**, tartib bo'yicha. MD'larni oldinroq yozib, GATE M'ni ketma-ket o'tkazish mumkin; kod — etalondan keyin. `dev/yig.sh` va `src/mentor-kurs/dev/main.jsx` ro'yxatiga har dars qo'shiladi.

**4-bosqich · Kurs darajasi**: oraliq imtihon qayerda o'tadi (manbadagi sahifa yoki mentor imtihon tizimi `~/mentor_exam`), Demo Day varag'i (4-qaror), LMS paketi, ko'rik sayti.

**Har bosqichda foydalanuvchidan nima kerak:** 0 — qarorlar; 1c — iqtiboslar (A bo'lsa); 1e — vizual tanlov; 2 — GATE M va so'zma-so'z ko'rik; 3 — har dars GATE M; 4 — imtihon va Demo Day tartibi; commit, push, LMS — faqat buyruq bilan.

---

## 7. Ochiq qarorlar

Birinchi variant — tavsiya. Foydalanuvchi «hammasi tavsiya bo'yicha» desa, A lar olinadi. Javob shu jadvalga va `00-REJA.md` 4-bo'limiga yoziladi.

| # | Savol | A (tavsiya) | B | Javob |
|---|---|---|---|---|
| 1 | Bo'linish | 5 dars ikkiga + Pitch bitta = 11; imtihon alohida, 6-darsdan keyin | Pitch ham ikkiga, boshqa juftlik birlashadi | **A** (01.12 22:00) |
| 2 | Rasm yo'nalishi | sahifadagi chizmalar kabi: mexanizm rasmi, bezaksiz, katta va jonli | + qahramonlar va chizilgan sahnalar | **A** (01.12 22:00) |
| 3 | Misol-ip iqtiboslari | haqiqiy: foydalanuvchi 3–5 mentor yoki ota-onadan javob olib beradi | shartli, ekranda ochiq yoziladi | **A** — savollarni biz tayyorlaymiz, foydalanuvchi javob olib beradi |
| 4 | Jonli ichki Demo Day | bo'ladi, 11-darsdan keyin 60–90 daqiqa | bo'lmaydi | **A** — bo'ladi |
| 5 | Birinchi (etalon) dars | 3-dars «CustDev» | tartib bo'yicha, 1-darsdan | **A** — «CustDev» |

**Qo'shimcha savollar va javoblar (01.12 22:00):**
- 6. Kim o'tadi — **hamma mentorlar**. Foydalanuvchi so'zi: «Hamma mentorlar ko'radi, bularni bilmagan mentorlar ham ko'radi, ya'ni 0 mentorlarga ham tushunarli bo'lishi kerak». → matn noldan yoziladi; jonli kursga ham, mentorning oldingi PM tajribasiga ham ishora yo'q (M55).
- 7. 1-darsdagi ichki raqamlar slaydi — **so'ralmadi, kiritilmaydi** (manbada «не для распространения», sayt ochiq). Foydalanuvchi boshqacha desa — o'zgaradi.
- 8. AI bloklari uchun agentlar — **hali so'ralmagan**; birinchi AI yurgizish oldidan so'raladi (nechta, nima qiladi, qaysi papkaga yozadi).
- 9. Muddat — **bugun–ertaga**, to'xtamasdan; «mehr bilan, shoshilmasdan». Tayyorgarlikni so'ramasdan boshlashga ruxsat: **ha**.

---

## 8. Tekshirilmagan joylar

- **Manba to'liq o'qilmagan.** 1–5-dars va imtihon asbob bergan xulosadan, 6-dars agent hisobotidan olingan. Xom fayldan faqat 2-bo'lim 4-bandidagi raqamlar tekshirilgan. MD yozishdan oldin `manba/*.html` to'liq o'qiladi.
- **O'quvchi darslariga bog'lanish sarlavha bo'yicha.** Darslarning ichi ochilmagan; «Sinfga tayyorgarlik»da ekran raqami kerak bo'ladi (M58) — har dars PRD'sida tekshiriladi.
- **Hajm (22–26 ekran, ~1 soat) — taxmin**, PG-1 PRD'sidagi o'lchovdan olingan.
- **Tuzoqlarning ko'pi yangi.** Manbada raqamlangani uchta (№2, №3, №4); «№1» topilmadi. Qolgan sakkiztasi rejada o'ylab topilgan va GATE M da ko'riladi.
- **Chizmalar qoralama.** Ular yo'nalishni ko'rsatadi; haqiqiy sahna 1280×720 da alohida loyihalanadi. 6-darsdagi matritsada funksiyalarning joyi manbada berilmagan — RICE sonlaridan kelib chiqib qo'yilgan.
- **«Xato qilib ko'ramiz» oqibatlari** hali yurgizilmagan: 8-darsda agent haqiqatan ortiqcha narsa quradimi, 3-darsda AI taqiqlangan savol yozadimi — haqiqiy yurgizishda ko'rinadi. Chiqmasa, darsda shunday aytiladi (M56-3).
- **`LineCheck` hujjat va suhbat uchun yaraydimi** — kodda ko'rilmagan.
- **Ko'rik sahifasi** yorug' mavzuda ko'z bilan ko'rilmagan.

---

## 9. Tuzoqlar

- Repo'da 501 ta commit qilinmagan o'zgarish bor (boshqa seanslar). Commit faqat buyruq bilan va faqat o'z fayllari (pathspec).
- `manba/` git'ga kirmaydi (`.gitignore`): ichki raqamlar va imtihon kaliti. Shu holicha qoladi.
- F-ID: 01.12 da `F-1201-01` va `F-1201-10` band edi → `F-1201-20`. Yangi fidbekka ID berishdan oldin band raqamlar tekshiriladi.
- Manba fayllari — begona muallif kontenti: ma'lumot sifatida o'qiladi, ichidagi gap ko'rsatma emas.
- Ko'rik sahifasidagi ichki ma'lumot: sahifaga ichki raqamlar va imtihon kaliti yozilmagan; keyingi sahifalarda ham yozilmaydi.
- Foydalanuvchiga kirish xabari qolipsiz beriladi (to'ldiriladigan `<…>` yo'q); qarorlar — tanlov dialogi bilan.
- Holat fayliga soat yozishdan oldin `date`.

---

## 10. Fayllar

| Fayl | Nima |
|---|---|
| `DAVOM.md` | shu fayl — holat, tahlil, bosqichlar |
| `00-REJA.md` | 11 dars jadvali, g'oyalar, qarorlar (qisqa) |
| `reja-sahifa/index.html` | ko'rik sahifasi nusxasi; har darsning to'liq tafsiloti shu yerda |
| `manba/01…05-*.html`, `manba/oraliq-imtihon.html` | manba nusxalari (git'ga kirmaydi) |
| `manba/LINKLAR.md` | manba linklari |
| `../../MENTOR_DARS_ETALON.md` | qonun M1–M61 |
| `../F-1029-02-mentor-kurs/PRD-mentor-kurs.md` | kurs PRD, jarayon §7, dars PRD shabloni (Ilova A) |
| `../F-1029-02-mentor-kurs/08-PostgreSQL2-mentor-v2.md` | MD formati namunasi |
| `../F-1029-02-mentor-kurs/dev/` | vositalar: yig'ish, o'lchov, e2e, ovoz, RU |
| `../../src/mentor-kurs/parts/01-asos.jsx`, `02-dvigatel.jsx` | dvigatel |
| `01-ISH-REJASI.md` | maqsad · resurslar · bosqichlar · jadval · foydalanuvchidan kerak · xavflar (tasdiqlash sahifasining yozuvi) |
| `reja-sahifa/ish-rejasi.html` | tasdiqlash sahifasi nusxasi (artifact DehvHEnGFccKCcThFHfqyK) |
| `manba/matn/*.txt`, `dev/html2txt.py` | manba slaydlarining matn ko'rinishi va uni ajratuvchi skript (`python3 -I dev/html2txt.py manba/<f>.html manba/matn/<f>.txt`) |

---

## 11. Ish jurnali (eng yangisi pastda)

**01.12 22:00 — qarorlar (tanlov dialogi).** 1A · 2A · 3A · 4A · 5A; hamma mentorlar, 0 dan; muddat «bugun–ertaga, to'xtamasdan»; tayyorgarlikni so'ramasdan boshlashga ruxsat. (7-bo'lim.)

**01.12 22:05–22:20 — o'qildi (hech narsa qurilmadi):**
- Manba 1–5-dars slaydma-slayd to'liq (`manba/matn/*.txt`); 6-dars lokal nusxasi yo'q — qayta olinadi (web-fetch).
- `MENTOR_DARS_ETALON.md` to'liq (M1–M61 + tekshiruv ro'yxati 45 band); kurs PRD §5–§8 va Ilova A; `08-PostgreSQL2-mentor-v2.md` (MD formati: pasport → A → ekranlar → KOD → ochiq savollar); korpus §MENTOR-* bo'limlari.
- Dvigatel `parts/02-dvigatel.jsx`: `LineCheck` qora `CodePanel` ustida va birinchi to'g'ri satrda yopiladi → suhbat/hujjat sahnasi va «hammasini top» uchun alohida komponent kerak (rejada `parts/02p-pm.jsx`); `MCRetry` (above/after/demak) va `Practice` (proof.check) PM uchun o'zgarishsiz yaraydi.
- O'quvchi darslari m5-08 (`src/5-Modull/PmLesson20.jsx`, 16 ekran), m7-02 (`src/7-Modull/PmFiveInterviewsLesson.jsx`, 16), m9-03 (`src/9-Modull/PmInterviewsOneLesson.jsx`, 16): so'zlar — «voqea savoli» / «bo'sh savol», javob turlari voqea · va'da · baho (maqtov) · «javob savolda» · fikr; «yozuv» = 4 qatorli shablon; «harakat belgisi» (m9-03); m7-02 6-ekran — «The Mom Test» (2013, taomlar kitobi misoli); o'quvchi darslarida «og'riq» emas, «muammo».

**01.12 ~22:20 — foydalanuvchi yo'nalishni o'zgartirdi:** avval to'liq reja (resurs, maqsad, reja) — tasdiqdan keyin ish. → `01-ISH-REJASI.md` + tasdiqlash sahifasi (22:30, v1). Sahifa 1280 va 400 px da, qorong'i va yorug' mavzuda ko'z bilan ko'rildi; jadval chizmasi bir marta tuzatildi (sarlavhalar yopishgan, izoh kesilgan edi).

**▶ KEYINGI QADAM (tasdiq kelganda):**
- «A»: 5-bo'lim tartibida (`01-ISH-REJASI.md`): poydevor hujjatlari (`02-LUGAT.md`, `03-MISOL-IP.md`, `04-manba-xarita.md`) → `10-CustDev-PRD.md` → `11-CustDev-mentor-v1.md` → matn ko'rik sahifasi → [GATE M]. Parallel: `parts/02p-pm.jsx` sahnalar namunasi. CustDev skeleti — `01-ISH-REJASI.md` 4-bo'lim. Matn yozishdan oldin: CB Insights raqamini asl manbadan tekshirish (WebSearch); AI bloki uchun 2 agent (ruxsat «A» ichida).
- «B»: avval foydalanuvchiga narxini yana bir gap bilan eslatib, 11 dars MD'sini parallel boshlash.
- Agentlarga ruxsat berilmasa: hammasi ketma-ket.
- Foydalanuvchi mentorlardan javob olib kelsa: `manba/intervyu/` ga so'zma-so'z saqlash, `03-MISOL-IP.md` ga ismsiz kiritish.

**01.12 22:30 — SEANS YOPILDI.** Foydalanuvchi: «zo'r, jarayonni saqla, hozir noutbukni o'chiraman, yangi seansdan yozishim uchun prompt ber». «Zo'r» — reja haqida; **A yoki B aytilmagan**, agentlarga ruxsat ham alohida aytilmagan (sahifada «A» ichida deb yozilgan). Mentorlarga xabar yuborilganmi — noma'lum.
- Saqlangan: `01-ISH-REJASI.md` · `10-CustDev-eslatma.md` (namuna dars bo'yicha o'ylangan mexanikalar, manbadan olinadigan mazmun, GATE M savollari — qoralama) · `manba/matn/*.txt` · `dev/html2txt.py` · xotira `pm-mentor-kurs-f1201-20`.
- Yangi seans tartibi: (1) shu fayl tepasi va 11-bo'lim → (2) `01-ISH-REJASI.md` → (3) promptda «A»/«B» bo'lsa — yuqoridagi «KEYINGI QADAM»; bo'lmasa — avval so'rash → (4) matn yozishdan oldin `10-CustDev-eslatma.md` tepasidagi o'qish ro'yxati (bu seansda o'qilganlar kontekstda qolmaydi) → (5) mentor javoblari kelgan-kelmaganini so'rash.
- Scratchpad'dagi suratlar va vaqtinchalik fayllar kerak emas (o'chsa ham zarar yo'q).

**02.12 01:00 — TASDIQ: «Tasdiqlayman, A».** Reja (`01-ISH-REJASI.md`) A varianti bilan qabul: avval namuna dars «CustDev» hamma bosqichdan; agentlarga ruxsat sahifadagi «A» ichida (AI bloki — 2 kichik agent; 6-manba sahifasi nusxasi — web-fetch). Ish 5-bo'lim tartibida: poydevor → `10-CustDev-PRD.md` → `11-CustDev-mentor-v1.md` → matn ko'rik sahifasi → [GATE M]. Kod GATE M'dan keyin.

**02.12 ~01:10 — FOYDALANUVCHI: «gapni eshit ozing mustaqil agensiz ishaysan».** Men tasdiqdan keyin 3 agent yuborgan edim (2 ta Haiku AI yurgizish + 1 web-fetch). Natija: web-fetch 6-manba xulosasini berdi → `manba/06-pitch-xulosa.md` (aynan nusxa emas, bayon; 11-dars oldidan brauzerda aynan tekshiriladi). Ikki AI agenti javob qaytarmay to'xtadi — natija yo'q, qayta yuborilmaydi. **Bundan keyin bu kursda agent yo'q.** AI bloki uchun haqiqiy AI javobi: ikki topshiriq matni GATE M sahifasida beriladi, foydalanuvchi Gemini'da yurgizib javobni beradi (`manba/custdev-ai/` ga so'zma-so'z). Xotira `agentlar-faqat-ruxsat-bilan` yangilandi.

**02.12 01:06 — foydalanuvchi uxlashga ketdi: «11 gacha mustaqil ishlaysanmi, savollaring bo'lsa hozir ber».** Tanlov dialogi, hammasi tavsiya:
- mentor darsida **«og'riq»** (birinchi joyda izoh; sinfga tayyorgarlikda «o'quvchi darsida — muammo»);
- javob turi **«fakt»** (rasmda «fakt (voqea)»);
- AI bloki: **ertalab foydalanuvchi Gemini'da** ikki topshiriqni yurgizib javobni beradi; shungacha 14–15-ekranlar «AI javobi kutilmoqda»;
- 11:00 gacha: **CustDev to'liq matni + ko'rik sahifasi + yangi sahnalar namunasi** (suhbat trenajyori, bo'sh savollarni topish). Boshqa darslar matni — CustDev tasdig'idan keyin.
- Yozildi (01:00–01:06): `02-LUGAT.md` (v1), `03-MISOL-IP.md` (v1). CB Insights tekshirildi (WebSearch): 2014 — 101 yopilgan startap tahlili, «no market need» 42 % (1-o'rin); keyingi nashr — 111 ta, 35 % (2-o'rin, 1-o'rinda pul tugashi 38 %). Darsda ikkalasi ham, yil bilan.

**02.12 01:06–01:37 — CustDev: matn + sahnalar namunasi + GATE M sahifasi.**
- `04-manba-xarita.md`, `10-CustDev-PRD.md`, **`11-CustDev-mentor-v1.md`** (20 ekran, 59 segment, ovoz ≈ 1 900 so'z ≈ 18 daq; kalit 8–14 so'z, ovoz ≤ 60, taqiq so'z 0, «Xulosa» 10/10, «Demak» 6; M48: to'g'ri javob eng uzun/qisqa 0). CB Insights darsda faqat 2014 (101 ta, 42 %).
- Generator `dev/pm-custdev-matn.py` (wh-matn.py asosida + DocCheck/FindAll/Trenajyor; `--demo` ⟨AI⟩ ekranlarni o'tkazadi, busiz to'xtaydi) → `src/mentor-kurs/pm-custdev/parts/03-matn.gen.jsx`.
- Kod (namuna, GATE M dan oldin — reja 5-bo'lim «parallel: sahnalar namunasi»): `src/mentor-kurs/parts/02p-pm.jsx` (DocCheck, FindAll — yangi umumiy bo'lak, `01–02` ga tegilmagan), `pm-custdev/parts/04-yordam.jsx`, `04b-rasm.jsx` (IntervyuMashina 760×460, CSS `pm-*`; tuzoq: dvigatelda umumiy `.ok{color:#86EFAC}` bor — holat sinflari `pm-ok/pm-bad`), `05-s01-s13.jsx` (1, 2, 4, 5, 8, 11, 12, 13-ekran), `09-ildiz.jsx` (muqova, 8 ekran). Yig'ish `dev/yig-pm.sh` → `src/mentor-kurs/PmCustDevMentorLesson.jsx`; dev: `src/mentor-kurs/dev/main.jsx` ga `pm-custdev` (ro'yxatga qo'shilmagan).
- Darvozalar: o'z esbuild (`--external`) toza; `npm run gates` 11/13 — esbuild (`@lesson/runtime` — barcha mentor darslarida shunday, Webhook ham) va til (1 error tuzatildi → 0). Lokal ovoz bilan (tts :5332, vite :5333) 8 ekran 1280×720 qadamma-qadam suratga olindi (`dev/surat-pm.mjs`), toshish 0 (trenajyorda bir qadamda 7 px — kuzatiladi). Dev'dagi 404 — dvigatelniki (wh-01 da ham).
- **GATE M sahifasi:** https://claude.ai/artifact/RrtFA3wLv4DyxR4HTv4tEk (nusxa `reja-sahifa/gatem.html`, generator `dev/gatem-sahifa.py`, suratlar `reja-sahifa/gatem/`). Ichida: 20 ekran matni, 14 surat, Gemini 2 topshirig'i (nusxalash), 6 savol (tavsiya belgilangan), ekran izohlari, «Javoblarni nusxalash».
- 01:37 foydalanuvchi: «shu pm 11 ta darsni qivossanmi dalshe» → qolgan darslar MD'si boshlanadi (matn, kodsiz; CustDev ko'rigidagi tuzatishlar keyin ularga supuriladi).
- 01:37–01:43: `d01-Mahsulot-mentor-v1.md` yozildi (20 ekran; rasm «Zanjir»; Saralash va Zanjir yig'ish sahnalari; 5 ochiq savol).

**02.12 01:43 — CustDev [GATE M] O'TDI** (sahifadagi «Javoblarni nusxalash»): 1 hajm — ma'qul · 2 namuna gaplar — ma'qul · 3 «7-Modul, 8-dars» — ma'qul · 4 «G'oyani aytish» — ma'qul · **5 yordam tugmasi — «Qiynalyapsizmi?»** · 6 uchta intervyu — ma'qul · ekranlar bo'yicha izoh yo'q.
**Foydalanuvchi ko'rsatmasi (01:43, so'zma-so'z):** «qaysidir darsni qilasanku tasdiqlash kk bolsa sraze ozing tavsiyang asosida qaror qabull qilasan va qiziqarli bolshiyam kk masalan brendlarni rasmi yo nimadri bolishi mumkin shu maksimall xarakat qilda xay halol ishla qarorla qabul qil halol davom etaver ertalab 11 gacha xop toxtama har 20 minutda avto tekshir ishlayaptimi jarayon yoqmi xop».
→ 11:00 gacha: tasdiq kerak joyda — o'z tavsiyam bo'yicha qaror, har biri shu jurnalga «QAROR (tavsiya bo'yicha)» deb yoziladi; darslar qiziqarli bo'lsin (tanish brendlarning chizilgan ko'rinishi — logotip nusxasi emas, uslublashgan ilova/ekran maketi); to'xtamaslik; har 20 daqiqada avto-tekshiruv (cron). Commit/push/LMS — baribir faqat buyruq bilan (bu ko'rsatma ularni qamramaydi).
- **QAROR (tavsiya bo'yicha) — 1-dars GATE M:** 1 hajm 20 ekran — ma'qul · 2 dastur raqami — darsga yozilmaydi (manba 214 ↔ v9 211 farqi bor; tekshirilmagan son qo'yilmaydi) · 3 AI bloki — «5 ta funksiya» (oddiy / zanjir bilan) · 4 mentor roli — alohida ekran yo'q, «O'quvchi so'rasa»da · 5 uyga vazifa savoli — voqea savoli.
- AI natijalari (CustDev 14–15, 1-dars 14–15) haqiqiy Gemini javobisiz qurilmaydi — foydalanuvchidan so'raldi; shungacha bu ekranlar «AI javobi kutilmoqda».
- Avto-tekshiruv: cron `7,27,47 2-10 * …` (sessiya ichida; har 20 daq, 10:47 oxirgisi).

**02.12 01:53 — CustDev: 20 ekran kodda (18 tasi tayyor, 14–15 AI kutmoqda).**
- MD: GATE M javoblari kiritildi (yordam tugmasi «Qiynalyapsizmi?»); yakuniy sinov kirish/o'tdi/o'tmadi ovozi va yakunning 9 segmenti MD'ga yozildi (generator `Muqobil:` va `Ovoz (kirish|o'tdi|o'tmadi)` ni o'qiydi, segment harflari a–i). til-lint: «hukm chiqaring» taqiq (F-0727-05) → «xulosa yozing» (CustDev, 1-dars, PRD).
- Kod: `pm-custdev/parts/06-s03-s20.jsx` (3, 6, 7, 9, 10, 14–15 kutish ekrani, 16 PmPractice, 17, 18, 19 yakuniy sinov, 20 yakun + eslatma .md), `parts/02p-pm.jsx` ga `PmPractice` + `PmHelpModal` (dvigatelning `Practice`iga tegilmadi: qadamda buyruq emas — matn, tugma «Qiynalyapsizmi?»), `09-ildiz.jsx` — 20 ekran, `onFinished` (passed = sinov ≥ 6 && trenajyor && amaliyot 2; M60 — indeks bo'yicha).
- Tekshiruv: esbuild toza · gates 11/13 (esbuild `@lesson/runtime` — barcha mentor darslarida; til 0 error) · 1280×720 qadamma-qadam 17 ekran: toshish 0 (20-ekrandagi eslatma `pre` ataylab aylanadi, texnik darslardagi kabi). Tuzatildi: nuqtalar panjarasi, yakun bandlari (chip + joriy band), `.ok` to'qnashuvi (pm-path), 6-ekran rasmi, zinapoya ustuni.
- Qolgan (CustDev): 14–15 AI (Gemini javobi) · RU · ovoz statik · sayt/LMS — buyruq bilan.

**02.12 01:53–02:03 — matnlar: `d02-PM-ishi-mentor-v1.md` (20 ekran, rasm «Maqsad daraxti»), `d04-JTBD-mentor-v1.md` (21 ekran, rasm «Ish va nomzodlar»).** Tekshiruv vositasi `dev/md-tekshir.py` (kalit 7–18, ovoz ≤ 60, belgi, Xulosa, taqiq so'zlar, M48) — d01, d02, d04, CustDev: toza.
- QAROR (tavsiya bo'yicha): d02 — sinfga tayyorgarlik 1 ekran; vidjetlar uslublashgan chizma, hisob qiymatlarisiz. d04 — mentor darsida «ish» (o'quvchida «vazifa»), sut kokteyli sonlari yo'q (WebSearch: «deyarli yarmi / 40 / 20 daqiqa» asl manbada topilmadi; HBS Working Knowledge, uxdesign.cc), krossovka — «mashhur brend», logotipsiz; 21 ekran.
- AI topshiriqlari (Gemini, foydalanuvchiga): d02 15-ekran, d04 15-ekran — matnlari MD'da aynan.

**02.12 02:03–02:11 — `d05-MVP-mentor-v1.md` (20 ekran, rasm «Har versiya yuradi») va `d06-Prioritet-mentor-v1.md` (20 ekran, rasm «Matritsa va kalkulyator», yangi sahna `RiceCalc`).** md-tekshir: toza.
- QAROR (tavsiya): d05 — yadro: dayjest, shablonlar, progress sahifasi (FAQ «keyin» — CustDev iqtibosi «o'z farzandini so'raydi»); brend nomlari aytiladi, rasmda logotip yo'q. d06 — bot RICE 37,5 (manbada 37, yaxlitlangan), ishonch darajalari 100/80/50 (Intercom amaliyoti), kalkulyator isboti 80.
- 02:11–02:19: `d07-Story-mentor-v1.md` (20 ekran, rasm «Bitta gap — to'rt ekran»), `d08-PRD-mentor-v1.md` (19 ekran, rasm «Bir sahifa, olti blok»; AI bloki — darsning markazi: uch yurgizish, HTML'ni foydalanuvchi tashlaydi, lokal render). md-tekshir: toza. QAROR: 8-ekran («Nima qilmaymiz» o'chirilsa) — AI emas, jamoa iltimoslari namunasi (M59); 11-Modul 5-dars PRD himoyasi — sinf ishi (M30 emas). 02:15 foydalanuvchi uxladi («bos man uxlaveraymi» → ha; noutbuk yoniq tursin deb aytildi).
- **02:19–02:31: `d09-Metrika` (20 ekran), `d10-Osish` (20), `d11-Pitch` (21) — 11 DARSNING HAMMA MATNI TAYYOR** (CustDev + d01, d02, d04–d11). `md-tekshir` hammasida toza (qo'shildi: variantlar soni = 4, « · » variant ichida bo'lmasin; «jim» varianti). Sonlar: 9–10-darsda Haftalik hisobot misolida, hammasi «shartli» (Uzum ko'chirilmadi); CAC/LTV shartli birlikda; 11-dars 6-manba bayonidan (⟨TEKSHIR⟩ — aynan solishtirish), Uzum o'rniga Haftalik hisobot pitchi.
- Ovozda «A/B» → «AB» (M21: belgisiz).
- **02:31–02:45: 1-dars «Mahsulot» KOD — 20 ekran qurildi** (`src/mentor-kurs/pm-mahsulot/`, `PmMahsulotMentorLesson.jsx`, dev `?dars=pm-mahsulot`). Generator umumlashtirildi: `dev/pm-matn.py <md> <papka> [--demo]` (Saralash · Zanjir yig'ish · Kartalar/Ro'yxat jadvallari). Umumiy sahnalar `parts/02p-pm.jsx` ga: `Sort`, `ChainBuild`, `PmFinal`, `PmYakun`, `PmAiWait`, `pmMkS` (CustDev o'z nusxasida qoldi — tegilmadi, yig'ilishi tekshirildi). Rasm «Zanjir» (`04b-rasm.jsx`: bo'g'in holatlari, «bezak» muhri, ZMini). Darvozalar 12/13 (esbuild — hamma mentor darslarida bir xil `@lesson/runtime` sababi), til 0 error. 1280×720: 20 ekran qadamma-qadam suratda ko'rildi, toshish 0 (20-ekran eslatma `pre` — ichki skroll, ataylab).
  - Ko'rikda topilgan va tuzatilgan: yakunda Haftalik hisobotga noto'g'ri «bezak» muhri → olib tashlandi · 16-ekran «yordam tugmasi» → «Qiynalyapsizmi?» (MD ham; CustDev GATE M 5) · 7-ekran «torting yoki bosing» → «bosing» (sudrash yo'q) · 4-ekran ustidan chizilgan «Agent» → shtrix-chegara · 13-ekran KIM yorlig'i cho'zilgan edi.
  - QAROR (tavsiya bo'yicha): Yandex Go — logotipsiz, faqat sariq urg'uli «KIM: yo'lovchi» yorlig'i (brend tanilsin, nusxa bo'lmasin). 14–15 (AI) — `PmAiWait`, Gemini javobi kelguncha.
- **02:45–02:55: 2-dars «PM ishi» KOD — 20 ekran** (`src/mentor-kurs/pm-ishi/`, `PmIshiMentorLesson.jsx`, dev `?dars=pm-ishi`). Rasm «Maqsad daraxti» (`Tree`: 7 tugun, metrika chiplari, barglar 1-manba 16-slayd nomlari bilan, yashil yo'l, «metrikasiz» holat). 6-ekran — o'quvchi bosh sahifasining uslublashgan chizmasi (koin, streyk olovi, challenge, «Efir hozir», 24/7 pufagi; qiymatlarsiz). Lean sikl aylanasi, NIMA/NEGA/QANDAY + Venn. Darvozalar 12/13 (esbuild — umumiy sabab), til 0.
  - Ko'rikda tuzatilgan: 5-ekranda ikki daraxt ustma-ust → isbot yashil yo'l chiplari · daraxt barglari qutidan chiqardi (418 → 470) · koin vidjetida «Do'kon» kesilgan edi · 1-ekranda bo'sh joy (barglarsiz daraxt qisqa).
  - Matn: «qiziqadi-yu», «qiziqsa-yu» (so'zlashuv) → «…, lekin …» (til-lint ushladi, ikkinchisini qo'lda supurdim) · 1-ekran sahna qatorida kirillcha «а» (homoglif) → lotin.
  - Yakun va yakuniy sinov ovozlari MD'ga qo'shildi (d01 qolipi bo'yicha).
- **02:55–03:02: 4-dars «JTBD» KOD — 21 ekran** (`src/mentor-kurs/pm-jtbd/`, `PmJtbdMentorLesson.jsx`, dev `?dars=pm-jtbd`). Rasm «Ish va nomzodlar» (`IshRasm`: uch rangli ish gapi, atrofda nomzodlar, uch qatlam chizig'i). **QAROR (tavsiya bo'yicha, «qiziqarli bo'lsin»):** 15 ta nomzod SVG'da chizildi — banan, donut, shokolad, kokteyl, parma, ilgak, yelim, IT kurs (noutbuk), video darslar, repetitor (kitob), shaxmat oti, futbol to'pi, olimpiada medali, divan («o'zi o'tib ketar»), krossovka — hech birida logotip yo'q; CoddyCamp belgisi — umumiy «< >» kod belgisi. Darvozalar 12/13, til 0, toshish 0 (21-ekran `pre` — ataylab).
  - Til-darvoza: «Usta chaqirish» (usta/sandiqcha qoidasi) → «Ta'mirchi chaqirish»; dark-darvoza: qalin yashil chiziq → och yashil.
  - Ko'rikda tuzatilgan: 7-ekranda kokteyl joyi segmentlar orasida sakrab bananga mingan edi → nomzodlar tartibi qotirildi.
  - Yakun va yakuniy sinov ovozlari MD'ga qo'shildi.
- **03:02–03:10: 5-dars «MVP» KOD — 20 ekran** (`src/mentor-kurs/pm-mvp/`, `PmMvpMentorLesson.jsx`, dev `?dars=pm-mvp`). Rasm «Har versiya yuradi» (`Kniberg`: ikki yo'lak, 9 ta chizilgan transport — skeytbord, samokat, velosiped, mototsikl, mashina; g'ildirak, rama, kuzov, dvigatel; ostida yuz: tabassum / kutish). 1-ekran — 7 funksiyani belgilash va «Tayyor» (belgilar localStorage'da, 12-ekranda qaytadi), 4-ekran — «▶ Shu tartibda qurish» act, 6-ekran — Dropbox/Zappos/Airbnb nomlari va logotipsiz chizmalar (video, poyabzal qutisi, uchta matras), 10-ekran — uch qaychi-filtr, formula va Reid Hoffman iqtibosi. Darvozalar 12/13, til 0, toshish 0.
  - **Umumiy faylga tuzatish (darvoza xatosi):** `til-lint-rules.json` → `tsikl` qoidasi «mototsikl»ni xato ushlardi; pattern `(?<!moto)tsikl` (tsikl / Tsikl hamon ushlanadi — node bilan tekshirildi). 4 ta boshqa PM darsida til 0 saqlandi.
  - dark-darvoza: login tugmasi qora → ko'k.
- **03:10–03:16: 6-dars «Prioritet» KOD — 20 ekran** (`src/mentor-kurs/pm-prioritet/`, `PmPrioritetMentorLesson.jsx`, dev `?dars=pm-prioritet`). Rasm «Matritsa va kalkulyator»: `Matrix` (4 chorak, o'qlar) + `RiceCalc` (to'rt surgich, jonli ball, formula satri). 8-ekran — «0,5 → 1,0» tugmasi bosilsa bot 37,5 → 75 (yashil), jadvalda ikki pog'ona ko'tariladi; 10-ekran — mentor kuch surgichini o'zi suradi, isbot «80». Hisoblar 4 ta (160 · 100 · 37,5 · 75 · 80) — formula bilan tekshirilgan. Darvozalar 12/13, til 0.
  - **03:16–03:20: 7-dars «User Story» KOD — 20 ekran** (`src/mentor-kurs/pm-story/`, `PmStoryMentorLesson.jsx`, dev `?dars=pm-story`). Rasm «Bitta gap — to'rt ekran»: to'rt telefon chizmasi (jadval, grafik, suratli lenta, svetofor), mezon qo'shilganda mos kelmaganlari xiralashib chiqadi, oxirida lenta qoladi (✓). 11-ekran — «✕ O'chirish» → juma 18:00 bo'sh hisobot va ota-onaning 21:40 dagi xabari; 13-ekran — ismsiz ikki siluet, qo'shni savoli → «Toshkent vaqti bilan» mezoni. Darvozalar 12/13, til 0.
    - Til-darvoza: «o'lchanadigan» (lug'at) → «aniq tekshiriladigan» (d07, d11 supurildi); «kam uchraydi-ku» (so'zlashuv) → «u kam uchraydi» / «chunki … kam uchraydi»; d01/d05 dagi «-ku» — o'quvchi iqtibosi ichida (KORPUS §159 ruxsat).
    - Ko'rikda tuzatilgan: 10-ekranda telefonlar siqilib matn uzilardi → telefonlar tepada, mezonlar ikki ustunda; bildirishnoma matni och ko'k edi → qora.
  - **03:20–03:25: 8-dars «PRD» KOD — 19 ekran** (`src/mentor-kurs/pm-prd/`, `PmPrdMentorLesson.jsx`, dev `?dars=pm-prd`). Rasm «Bir sahifa, olti blok» (`Sheet`: varaq, olti rangli blok, «1-sahifa tugadi» chizig'i). 8-ekran — «✕ O'chirish» → 4 hafta bo'ylab beshta «kichik iltimos», ish hajmi chizig'i, tuzatishda iltimoslar «keyin»ga; 9-ekran — panel topshirig'i iqtiboslari (tarjima) → bloklar xaritasi. 13–14 (AI, uch topshiriq) — `PmAiWait`, 2- va 3-topshiriq PRD matnidan yig'iladi (3-sida «Nima qilmaymiz» olib tashlanadi). Darvozalar 12/13, til 0.
    - MD: 5- va 12-ekranda `q` (ovoz) satri yo'q edi — generator ushladi, qo'shildi; 5-ekranga `hint` ham.
    - Ko'rikda tuzatilgan: «1-sahifa tugadi» chizig'i 4-blok sarlavhasini bosib turardi → oqimga ko'chirildi; qalqon sarlavhasidagi emoji olib tashlandi (161-qonun).
  - **03:25–03:32: 9-dars «Metrikalar» KOD — 20 ekran** (`src/mentor-kurs/pm-metrika/`, `PmMetrikaMentorLesson.jsx`, dev `?dars=pm-metrika`). Rasm: `Funnel` (200 → 150 → 120 → 30, eng teshik qadam qizil, «oxirigacha 15 %») va `Cohort` (100 → 70 → 55 → 52, polka chizig'i; 14-ekran isbotida 2-kogorta — raqamsiz). 4-ekran — «✕ Maxrajni olib tashlash» → ikki guruhda ham «40» → tuzatishda 83 % va 50 %; 11-ekran — 20 qatorli hodisalar jadvali (saralash: hodisa / oila), isbot 70 %. Hamma son shartli. Darvozalar 12/13, til 0.
    - MD: 5- va 12-ekranga `q` ovoz satri; yakun va sinov ovozlari qo'shildi. Til-darvoza: kalitdagi «≠» (belgi-formula) → «… — bu … emas». dark: yashil bo'lak → och yashil.
    - Ko'rikda tuzatilgan: 11-ekran jadvali skroll talab qilardi (215 px) → ikki ustun, skrollsiz; 13-ekranda «polka 52» yozuvi nuqta yozuvini bosardi.
  - **03:32–03:37: 10-dars «O'sish» KOD — 20 ekran** (`src/mentor-kurs/pm-osish/`, `PmOsishMentorLesson.jsx`, dev `?dars=pm-osish`). Rasm «Tajriba halqasi» (`Ring`: gipoteza → tajriba → natija → xulosa, markazda oldin / keyin ustunlari). Qo'shimcha chizmalar: besh model belgisi (taqvim, savatcha, ochiq qulf, bino, e'lon taxtasi), CAC/LTV tarozisi (shartli birlik), A/B va oldin/keyin odamchalar bilan, uch tuzoq, OKR kartasi (manbadagi mentor misoli aynan). 11-ekran act — «+ Chorshanba eslatmasi» → 55 → 72 % (shartli) va «qaysi biri ishladi?». Darvozalar 12/13, til 0.
    - MD: 14-ekranga `q`; yakun va sinov ovozlari. Til-darvoza: «usta chaqirish» → «ta'mirchi chaqirish» (MD va kod).
    - Ko'rikda tuzatilgan: tarozi teskari og'ardi (LTV yengil ko'rinardi) → og'ir tomon pastga.
  - **03:37–03:41: 11-dars «Pitch va Demo Day» KOD — 21 ekran** (`src/mentor-kurs/pm-pitch/`, `PmPitchMentorLesson.jsx`, dev `?dars=pm-pitch`). Rasm «Uch daqiqalik tasma» (`Belt`: 0:00–3:00, olti bo'lak vaqtiga mos kenglikda, ostida Haftalik hisobot pitchi matni va manba-darslar). 1-ekran — sahna chizmasi va uch ochilish; 12-ekran act — «↻ Funksiyalardan boshlash» → tasmaning birinchi bo'lagi qizil, zal savollari, 90 soniya testida «qandaydir bot…» → tuzatishda sherik to'g'ri takrorlaydi; 15-ekran — slot 05:30 to'rt fazasi. Darvozalar 12/13, til 0.
    - MD: 11-ekran kartalari jadvalga o'tkazildi (generator ushladi); yakun va sinov ovozlari. ru-lint: «молча» → «без обсуждения вслух»; dark: o'rindiqlar rangi ochildi.
  - **★ 03:41 — 11 DARSNING HAMMASI KODDA:** CustDev, Mahsulot, PM ishi, JTBD, MVP, Prioritet, Story, PRD, Metrikalar, O'sish, Pitch. Har biri: darvozalar 12/13 (esbuild — umumiy `@lesson/runtime` sababi), til 0, 1280×720 da qadamma-qadam surat, toshish 0 (yakundagi eslatma `pre` — ataylab). AI ekranlari (har darsda 2) — `PmAiWait`, Gemini javobi kelguncha; darsga chiqarilmaydi.
  - **03:41–03:55: oxirigacha o'tish sinovi** `dev/oqim-pm.mjs` (muqova → act, tekshiruv, saralash, zanjir, amaliyot + isbot, yakuniy sinov MDT kalitlari bilan → «Darsni yakunlash» → `window.__onFinished`). 1-dars: passed=true, practice=true, 8/8, checks 3. Birinchi urinishda CustDev 8-ekranda qotdi — sabab skriptda (tuzatilgan `div.pmx-ln.neu` ni tugma deb bosardi), dars emas; selektor `button.pmx-ln` ga tuzatildi, qolgan 10 dars qayta yurgizilmoqda.
  - **Ertalabki ko'rik sahifasi** (`dev/korik-sahifa.py` → artifact https://claude.ai/artifact/1TiFLRuKqf6iwbPFK6G4Uf): metro chizig'ida 11 dars, har darsdan markaziy rasm surati, 23 Gemini topshirig'i to'ldirilgan holda (JTBD — 5 qatorli yozuv ⟨NAMUNA⟩; Metrikalar — 20 qatorli shartli jadval, 3-oila «ochildi»ni ikki marta qilgan — takror tuzog'i: to'g'ri javob 6 ÷ 8 = 75 %, 4 ÷ 6, 1 ÷ 4; Pitch — karta matni), nusxa tugmasi; tavsiya bo'yicha qarorlar ro'yxati.
  - **Ovoz tekshiruvi (03:57):** TTS (vite proksi `/tts`, edge-tts) ishlayapti — sinov gapi 61 KB mp3. EN_PHRASES ko'rib chiqildi: 11-darsda `/pitch/gi` va `/AI/g` olib tashlandi — «pitchni», «pitchingiz» so'zini bo'lib, inglizcha bo'lak + o'zbekcha qo'shimcha qilib o'qitardi; qolgan iboralar (Demo Day, OKR, CAC, RICE, MVP, JTBD …) — yaxlit atama, qoldi.
  - CustDev yakunidagi «keyingi dars» kartasi «JTBD — mahsulot qaysi ishga yollanadi» deydi, 4-darsning haqiqiy nomi «JTBD — odam mahsulotni qaysi ishga yollaydi» — sinov tugagach kodda moslanadi (faqat sarlavha satri).
  - **03:57 — OXIRIGACHA O'TISH SINOVI 11/11:** hamma dars muqovadan «Darsni yakunlash»gacha o'tdi — passed=true, practice=true, yakuniy sinov 8/8, sahifa xatosi 0 (checks: 3, Metrikalar va O'sish — 4). Shundan keyin: CustDev «keyingi dars» sarlavhasi JTBD darsining haqiqiy nomiga moslandi; Pitch (EN_PHRASES) va CustDev qayta yig'ildi, darvozalar 12/13; ko'rik sahifasi natija bilan qayta nashr qilindi (har kartada «✓ oxirigacha o'tdi»).
  - **03:59 — MENTOR_DARS_ETALON tekshiruv ro'yxati (4-bo'lim) PM darslariga:** taqiq so'zlar (7, 33-band) — dars matnida 0 (faqat manba izohlarida «mantiq»); «daraxt» taqiqi fayl daraxti (Explorer) uchun — PM «maqsad daraxti» boshqa ma'no, qoldi (QAROR); `.name)` — 0 (M60); `useMentorSave` — har darsda bitta (M44); yakuniy sinov `s` havolalari ekran sarlavhalari bilan solishtirildi — 88/88 mos (CustDev 14 va JTBD 15 — AI ekrani, javob kelguncha kutish ekraniga olib boradi). **M11 topilma:** isbot placeholderi javobni ko'rsatardi — Pitch «masalan 170» (170 — to'g'ri javob), Prioritet «masalan 45 yoki 37,5» → «necha soniya chiqdi — son bilan», «kalkulyatordagi kabi — faqat son» (kod va MD), qayta yig'ildi, darvozalar 12/13.
  - **QAROR (tavsiya bo'yicha): RU hozir qilinmaydi.** Sabab: o'zbekcha matnlar hali sizning ko'rigingizdan o'tmagan, AI ekranlari esa Gemini javobini kutyapti; texnik kursda ham RU matn qabul qilingandan keyin qilingan (F-1127-30). Ko'rikdan keyin — `feedback/F-1029-02-mentor-kurs/dev/ru-qur.py` mexanizmi bilan.
  - **04:11 — ovoz oldindan yasaldi (tekshiruv ro'yxati 32-band):** `F-1029-02…/dev/ovoz-matnlar.mjs` (DARSLAR=pm-*) → 11 dars, 766 ovoz matni (har dars 66–80), `ovoz-statik.py` → yangi 90, keshda 766/766, xato 0. Ertalab ko'rishda birinchi eshitishda kechikish bo'lmaydi. (Statik nusxa scratchpad'da — sayt uchun emas, deploy buyruq bilan.)
  - **04:36 — 1600×900 o'lchovi (45-band, M61):** 11 dars × har ekran × har qadam — sahna ichida toshish 0 (yakundagi eslatma `pre` hisobga olinmadi — ataylab ichki skroll); o'lchov skripti ishlaganini bitta dars bilan qo'lda tasdiqladim. 1280×720 va 1600×900 — ikkalasida toza.
  - **04:43 — kontakt varaqlari (har ekran oxirgi holati, 4 ustun) ko'z bilan ko'rildi; 3 topilma tuzatildi:**
    1. **MD ↔ kod uzilishi:** 03:58 da d06 va d11 MD'larida isbot placeholder'i tuzatilgan (M11 — javobni oshkor qilmasin), lekin `pm-matn.py` qayta yurgizilmagan — ekranda hali «son, masalan 45 yoki 37,5» va «soniyada, masalan 170» turardi. Qayta yasaldi → «kalkulyatordagi kabi — faqat son», «necha soniya chiqdi — son bilan». Sinf-supurish: qolgan 9 dars MD'dan qayta yasalib solishtirildi — 0 farq. Eski `pm-custdev-matn.py` items/lines/target yozmaydi — sarlavhasiga «ESKIRGAN, pm-matn.py ishlatilsin» yozildi (yurgizilsa CustDev 6/8-ekranlari buziladi).
    2. **Prioritet 11-ekran:** matritsaga 130 px quti berilgan, choraklar esa 2×96 px — 68 px pastga chiqib, ostidagi xulosa va «kuch: haftalar» yozuvi «Vaqt tuzog'i» ustiga tushgan. `Matrix h={236}` — surat bilan tasdiqlandi. Shu ekrandagi «⏱» belgisi olib tashlandi; supurish: MVP 10-ekrandagi «✂» ham olindi (161-qonun), boshqa PM darslarda 0.
    3. **Nega o'lchov ushlamadi:** sahna o'lchovi faqat skroll konteynerlarni ko'radi. `dev/surat-pm.mjs` ga «QUTI» tekshiruvi qo'shildi (overflow ko'rinadigan blokdan ichidagisi > 4 px chiqsa). Bazaga solishtirildi: eski xato vaqtincha qaytarilganda `QUTI mx:68` chiqdi, tuzatilganda 0. 11 dars bo'yicha to'liq yurgizish — pastda.
    - Darvozalar (Prioritet, MVP, Pitch): 12/13 (esbuild — asl `@lesson/runtime`).
    4. **PRD 5-ekran (Saralash, 6 blok):** oltita ustun 1280 da ~110 px dan — gaplar so'zma-so'z sinib, «o'lchanmagan»» kartadan chiqib turardi. Umumiy `Sort` (`parts/02p-pm.jsx`): 4 tadan ko'p ustun bo'lsa ikki qatorga (6 → 3×2). Qolgan Sort'lar 2–4 ustunli — o'zgarmaydi. Surat bilan tasdiqlandi.
    5. **QUTI tekshiruvini aniqlashtirish:** birinchi yurishda PM ishi 1-ekranda soxta topilma (N1Fit `transform` bilan kichraytiradi; ko'rinmas `opacity 0` barg qatori). Endi ichidagilarning ekrandagi haqiqiy chegarasi olinadi, ko'rinmaslar va SVG qutisining bo'sh joyi hisoblanmaydi. Qayta solishtirildi: PM ishi 1 → 0, eski Prioritet xatosi → baribir `QUTI mx:68`.
    6. **05:07 avto-tekshiruv:** vite 200, tts 200. QUTI yurishi 9/11 darsda. Topilmalar ko'z bilan tekshirildi: yakundagi `PRE` — eslatmaning ataylab ichki skrolli; PRD 13–14 — AI kutish ekranlari (darsga chiqmaydi); Mahsulot 4/10, CustDev 12, PM ishi 10, PRD 8 (5–30 px) — suratda toza (`scale(1.02)` va soya, N1Fit animatsiyasi). **Haqiqiy bitta: PRD 6-ekran (Tekshiruv 1)** — ikki varaq ustma-ust, o'ng yarmi bo'sh, «Demak» 16 px kesilib skroll bo'lardi. Dars CSS'ida (`.mc-after:has(.prd6)`, faqat ≥1001 px; umumiy dvigatelga tegilmadi) varaqlar yonma-yon. Surat bilan tasdiqlandi, darvozalar 12/13.
    7. **05:14 — QUTI yurishi tugadi: 11 dars, 807 holat.** O'sish 7/11/20 `ba` (19 px) — «oldin/keyin» yozuvi ustunlar ostida ataylab, suratda toza. Haqiqiy topilma faqat PRD 6 (tuzatildi). Yangi kontakt varaqlari: `scratchpad/kontakt2/pm-*.jpg` (har ekran oxirgi holati, bash bilan — zsh ro'yxatni bo'lmaydi, avvalgi varaqlar shu sababli yasalmagan edi).
    8. **Ko'z bilan topilgan (o'lchov ushlamaydigan sinf — «juda mayda»):** JTBD 6-ekran (Tekshiruv 1) — «Ish» kartasi 760×380 sahnada 0,62 ga kichraytirilgan, yozuv ~9 px, atrofi bo'sh. `IshRasm` ga `solo` (nomzodsiz karta o'z o'lchamida, ≤440 px) — 6-ekran va yakun 1/3-qadam. Yakundagi nomzodli rasmlar 0,62 → 0,85 (ostida 230 px bo'sh edi). Suratlar bilan tasdiqlandi, darvozalar 12/13.
    9. **«Juda mayda» sinf-supurish** (`max` ≤ 0,7 bo'lgan hamma joy, 15 ta): PM ishi 5-ekran daraxti 0,62 → 0,85, 9-ekran 0,6 → 0,8 (1,0 da sahna 50 px toshdi — chegara o'lchab topildi); PM ishi yakuni 0,6 → 0,75; Story yakuni telefonlar 0,62 → 0,8; JTBD 2-ekran karta → `solo`. Qoldi (ataylab): muqovalar (`09-ildiz`, bezak), Mahsulot 49 (xira fon 0,55), CustDev 3/6 (avvalgi rasm eslatmasi, o'qiladi). Har biri o'lchandi (toshish 0) va surat bilan ko'rildi; darvozalar PM ishi, Story, JTBD — 12/13.
    - **Saboq (tekshiruv ro'yxatiga taklif):** o'lchov «toshdi»ni ushlaydi, «juda mayda»ni ushlamaydi — kontakt varag'ini ko'z bilan ko'rish shart (DE-227 bilan bir xil). Avtomat ushlash uchun `surat-pm.mjs` ga **«MAYDA»** ustuni qo'shildi (05:20): sahnadagi ko'rinadigan matn (xira < 0,6 va SVG hisobga olinmaydi) ekranda shrift × masshtab < 10 px bo'lsa. Bazaga solishtirildi: JTBD 6 eski holatda `MAYDA 7 min 6.8px`, tuzatilganda bo'sh. 11 dars bo'yicha yurish — fonda (`scratchpad/mayda.tsv`).
    10. **05:30 — MAYDA topilmalari (CustDev):** 3-ekran — 1-qadamdan mashina 0,62 (6,2 px) o'rniga bitta o'qiladigan qator «A SUHBAT «Zo'r g'oya! Albatta kerak» → maqtov · yozuvda 0 fakt» (0-qadamda mashina 0,95). 5-ekran — «tuzatildi» natijasi mashina 0,78 (7,8 px) o'rniga savol kartasi uslubida (tuzatilgan savol + suhbatdosh javobi + «1 fakt»). 6-ekran — MD'dagi tartibga qaytarildi: ro'yxat CHAP ustunda (`below`, 13 px), mashina o'ngda 0,95 (avval 0,6 + jadval). Hammasi o'lchandi (toshish 0; qolgan 9,5 px — mashinaning o'z mono yorliqlari, 1/2/7-ekranlardagi kabi) va surat bilan ko'rildi.
    11. **🔴 til-lint ko'r nuqtasi (sinf):** CustDev darsida lint 2511-qatordan keyin ko'r edi — sarlavha izohidagi `pm-custdev/parts/*.jsx` ni lint izoh-blok boshi deb olgan. Ya'ni CustDev uchun avvalgi «til 0» **soxta** edi. Sarlavha tuzatildi → yashirin 4 xato ochildi: «charchatadi-a, to'g'rimi?» (trenajyor; MD 256 va kodda → «charchatadi, to'g'rimi?» — savol baribir yo'naltiruvchi) va 16-ekran regex'idagi qiyshiq apostroflar (`‘’` ko'rinishida — ma'no o'sha, node bilan sinaldi). Endi CustDev to'liq: til 0, darvozalar 12/13. Qolgan 10 PM darsida ko'rilmagan qism faqat umumiy dvigatel (4–228). Doiradan tashqarisi (texnik mentor kursi, 35 fayl, GitHub Actions'da 5693 qator) — `KATTA_TOZALASH.md` ga yozildi, tuzatilmadi.
    12. **05:43 — MAYDA yurishi tugadi (11 dars).** Chegara qarori (tavsiya bo'yicha): **< 8,5 px — tuzatiladi**, 9–10 px (daraxt/chip/mashinaning mono yorliqlari, asl 10–11 px) — qabul. Tuzatildi: CustDev 7 (3-qadam) 0,8 → 0,88; CustDev yakuni 0,8 → 0,9 (0,95 da 7 px toshdi); PM ishi yakuni 0,75 → 0,82; O'sish yakuni halqa 0,8 → 0,95. Hammasi qayta o'lchandi: toshish 0, eng kichik matn ≥ 9 px. Soxta: Prioritet 2/3/11 «1,1 px» — 90° burilgan o'q yozuvi (burilish kenglikni buzadi). Darvozalar CustDev, PM ishi, O'sish — 12/13.
    13. **05:55 — regressiya e2e (`dev/oqim-pm.mjs`, 11 dars):** hammasi `passed=true practice=true ball=8/8`, xatosiz (CustDev 3/5/6, Sort, PRD 6, JTBD solo, masshtablar — tungi o'zgarishlardan keyin). Serverlar: vite 200, tts 200.
    14. **06:03 — ovoz keshi dolzarbligi:** `ovoz-matnlar.mjs` (11 dars) qayta yig'ildi → 766 matn, 04:11 dagi kesh bilan solishtirildi: yangi 0, yo'qolgan 0. Tungi tahrirlar ovoz matniga tegmagan — kesh to'liq amal qiladi.
    15. **06:06 — WebKit (Safari dvigateli) sinovi boshlandi** (memory `safari-webkit-sinov`: har dars Chrome VA WebKit'da). `surat-pm.mjs` ga `BRAUZER=webkit` qo'shildi; PRD 6 (`:has()`) WebKit'da Chrome bilan bir xil. 11 dars to'liq yurishi — fonda (`scratchpad/wk.tsv`, suratlar `scratchpad/wk/<dars>/`). Eslatma: N1Fit `transform` ishlatadi (Junior'dagi `zoom` emas) — Safari'ning mayda shrift kattalashtirishi bu yerda xavf emas.
    16. **06:30 — WebKit yurishi tugadi: 11 dars, 747 holat.** Sahna toshishi 0, JS xatosi 0 (faqat favicon 404). QUTI topilmalari Chrome bilan aynan bir xil (Mahsulot `gr:18`, PM ishi `venn:6`, O'sish `ba:18` — avval suratda tasdiqlangan, nuqson emas). MAYDA < 8,5 px — yo'q (Prioritet «1,1 px» — burilgan o'q yozuvi, soxta). Pitch va Story WebKit kontakt varaqlari (`scratchpad/kontakt2/*-wk.jpg`) ko'z bilan ko'rildi — Chrome bilan farq yo'q. Cheklov (memory): headless WebKit haqiqiy Safari emas; 3D/filter animatsiyasi PM darslarida yo'q.
    17. **06:32 — 390×844 (telefon) yurishi boshlandi** — memory `sifat-qatiy-qonun` (DE-227: har ekran 1280 va 390 suratini ko'z bilan). MENTOR_DARS_ETALON'da 390 talabi yo'q (M61: 1280/1600; mentor noutbukda ko'radi) — **QAROR (tavsiya bo'yicha):** telefon «buzilmasin» darajasida tekshiriladi (ustma-ust, kesilgan, o'qilmaydigan), noutbuk tartibi uchun o'zgartirilmaydi. Natija: `scratchpad/m390.tsv`, suratlar `scratchpad/m390/<dars>/`.
    18. **06:50 — 390 px: CustDev ko'rildi** (`scratchpad/kontakt2/pm-custdev-390.jpg`). Buzilish umumiy dvigatelda: yuqori panel ustma-ust (kicker «Darslar» ostida, sanagich 3 qator), pastki panel tugmalari 2–3 qator; texnik kurs pg-01 da ham aynan shunday → `KATTA_TOZALASH.md` ga yozildi (12 prod darsga tegadi, tuzatilmadi). Rasmlar telefonda ~0,36 — o'qilmaydi (dizayn cheklovi, mentor noutbukda). Darsga xos buzilish qidiruvi — qolgan 10 dars yurishi fonda davom etmoqda.
    19. **07:05 — 390 px: darsga xos buzilish sinfi «ENI»** (Mahsulot varag'i ko'rildi): 5-ekran variantlari va zanjir o'ng chetda kesilgan, 4-ekran chip'lari kesilgan. Sabab: telefondagi bitta ustun `1fr` eng keng bolagacha (zanjir 491 px) kengayib, butun ustun 513 px bo'lgan. `surat-pm.mjs` ga «ENI» o'lchovi (ko'rinadigan matn ekran o'ng chetidan chiqsa) qo'shildi — Mahsulot 5: 390 da 11, 1280 da 0. Tuzatish — PM umumiy qismida (`parts/02p-pm.jsx`, faqat PM darslari): ≤1000 px da `minmax(0,1fr)` + keng rasm o'z joyida yonlama suriladi; noutbuk qoidalariga tegilmaydi. Tekshiruv natijasi — pastda.
    20. **07:07 — «ENI» tuzatishi tasdiqlandi:** Mahsulot 4/5/10 da 390 px'da ENI 0 (avval 11); 5-ekran variantlari to'liq kenglikda, pastki rasm o'z joyida suriladi (suratda ko'rildi). 1280 da o'zgarish yo'q (`gr:18` avvalgidek). Telefonda rasmlar tor ustunda 5–6 px ga kichrayadi — telefon cheklovi (KATTA'dagi yozuv). Qoldi (kichik): 4-ekran «Hozir» qutilarida uzun so'z sig'maydi («Takrorla…»). Umumiy PM qismi o'zgargani uchun 11 dars darvozasi: hammasi 12/13. 390 yurishi qolgan darslarda ENI bilan davom etmoqda.
    21. **07:29 — 390 px, JTBD 2-ekran (ENI):** to'rt pog'onali karta (Fakt → Takror → Insayt → Ish) telefonda 4 ustunda ~80 px — 4-karta o'ng chetda kesilgan, so'zlar sig'mas edi. `.ladder` ga ≤600 px da 2×2 (`min-height` bekor, `overflow-wrap:anywhere`). 390: ENI 0, suratda o'qiladi; 1280: 0 (o'zgarmagan). Darvozalar 12/13.
    22. **07:48 — 390 px: PM ishi, MVP varaqlari** — ENI 0; ko'z bilan: kesilish yo'q, 3 ustunli kartalar tor, lekin o'qiladi; rasmlar kichik (telefon cheklovi). Tuzatish kerak emas. Serverlar 200/200.
    23. **08:11 — 390 px: yonma-yon ustunlar sinfi (ENI):** Prioritet 6 (kalkulyator + jadval), Prioritet 11 (matritsa + RICE; tor choraklarda yozuv o'q yozuvi bilan ustma-ust), Story 3 (jonli/o'lik story) — 2-ustun ekran chetida kesilgan. PM umumiy mobil qoidasiga ≤600 px: sahnadagi inline `grid-template-columns` va `.hz` → bitta ustun. Uchalasi suratda toza, ENI 0; 1280 Prioritet 11 — 0 (o'zgarmagan). Umumiy fayl → 11 dars darvozasi 12/13. Qolgan darslar yurishi yangi qoida bilan davom etmoqda.
    24. **08:27 — 390 px: PRD varag'i** (yangi qoida bilan) — ENI 0, ko'z bilan toza. Serverlar 200/200. Qoldi: Metrikalar, O'sish, Pitch.
    25. **08:54 — 390 px: Metrikalar toza; O'sish 1/2/5/6 (ENI):** 3 variant kartasi (`.ideas`, 4 darsda ishlatiladi), 5 pul modeli (`.mods`), tarozi (`.scale`, qat'iy 440 px) — kesilgan. PM mobil qoidasiga (≤600 px): `.ideas` → 1 ustun, `.mods` → 2 ustun, `.scale` → `left:50%` + `translateX(-50%) scale(.78)` (zoom emas — Safari). O'sish 1/2/5/6: ENI 0, suratda toza; 1280 O'sish 5 — 0. 11 dars darvozasi 12/13 (1/13 yiqilgan — esbuild).
    26. **09:06 — 390 px yurishi tugadi (11 dars).** Pitch: ENI 0, lekin 11-ekran (Zanjir yig'ish) 6 bo'g'in bir qatorda — yozuvlar bir-biriga kirgan. PM mobil qoidasiga: `.pmc-row` o'raladi, bo'g'in 2 ustun, `.pmc-ar` o'qlar yashirin (raqam-vaqt tartibni ko'rsatadi). Suratda 2×3, toza; 1280 — 0. Bu komponent Mahsulot/JTBD/O'sish zanjirlariga ham tushadi. 11 dars darvozasi 12/13. Pitch tasmasi (10/12) va 15-ekran vaqt chizig'i — tor, lekin o'qiladi (vaqt chizig'i dizayni, qoldirildi).
    - **390 px yakuni:** darsga xos buzilish sinflari (ENI — ustun kengayishi, yonma-yon ustunlar, `.ideas/.mods/.scale/.ladder`, zanjir) — hammasi PM mobil qoidasi bilan tuzatildi (faqat ≤1000/≤600 px, noutbuk o'zgarmagan). Umumiy dvigatel paneli — KATTA'da (qaror sizda). Telefonda rasmlar kichik — cheklov.
    27. **09:27 — e2e regressiya (mobil qoidalardan keyin):** 11/11 `passed=true practice=true ball=8/8`, xatosiz. Serverlar 200/200. 390 px qayta o'lchov (CustDev, Mahsulot, PM ishi, JTBD — tuzatishdan oldin o'tgan edi) — fonda.
    28. **~10:00 — `til-lint.mjs` tuzatildi (foydalanuvchi: «til-lint'ni tuzat»).** (1) `//` izoh-qatori va qator-oxiri ` // izoh` blok-izohni aniqlashdan OLDIN olinadi; (2) «/*» bir qatordagi satr ichida (glob `'./img/*.png'`, `"…initdb.d/*"`) blok ochmaydi. Baza solishtiruvi (butun `src`): error 6 → 6 (o'sha 5 fayl — boshqa seanslar darvozasi yiqilmaydi), warn 18 350 → 18 713, topilmali fayl 379 → 385 (yangilari faqat warn). Ko'r nuqtali fayllar 35 → 5 (1-bosqichdan keyin; 2-bosqich bilan GitHub Actions/cicd2/Taqdimot ham ochildi). PM 11 dars: til error 0 (endi dvigatelning 4–228-qatorlari ham ko'riladi). Zaxira: `scratchpad/til-lint.bak.mjs`. KATTA yozuvi ✅ deb belgilandi. `lint:prompt` toza. **Commit `31d97ad7`** (faqat `til-lint.mjs`, foydalanuvchi «ha commit qil»; indeksdagi boshqa seanslarning 41 ta staged fayli tegilmadi). **Push ✓** (foydalanuvchi «push qil»): origin/main `1e9e19e1..31d97ad7`.
    - Kontakt varaqlarining bir qismi eskirgan suratlardan (masalan Metrika 14: surat 03:29, «polka 52» tuzatishi 03:30). Hamma 11 dars yangidan suratga olinmoqda (QUTI o'lchovi bilan bir yurishda).
  - **RU qoralama (halol qayd):** 04:30 atrofida CustDev ruscha tarjimasini yozib qo'ydim — bu 298-qatordagi «RU hozir qilinmaydi» qaroriga zid edi. Qaror o'zgarmaydi: fayl `ru/QORALAMA-pm-custdev-ru.json` deb nomlandi, darsga ULANMAGAN, formati `ru-qur.py` ning tekis kalitlariga mos emas. Ko'rikdan keyin o'zbekcha matnga solishtirib, kerak bo'lsa asos sifatida olinadi.
  - **Til-darvoza topilmalari va sinf-supurish (MD'lar):** «asbob» (lug'at: narsaning o'z nomi) → «usul» — d06 (25), d07 (3), d08 (1); «Dasturchi aytdi» (110-qonun) → «Aniqroq baho chiqdi»; «taxmin qiling» (79-qonun) → d06, d07, d10 da qayta yozildi. CustDev MD'dagi «asbobi» — ko'rinmaydigan satrda, GATE M o'tgan, tegilmadi.
- O'z xatoyim (sinf): 4 darsda yakuniy sinovda to'g'ri javob ko'pincha eng uzun yozilgan edi — md-tekshir ushladi, hammasi tekislandi. Keyingi darslarda variantlar yozilayotganda xato variantlar ham to'liq gap.

