# Mentor kursi · Mahsulot menejmenti · «CustDev — intervyuda haqiqat qanday olinadi» — MD v1 (namuna dars)

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **[GATE M] O'TDI 02.12 01:43** (1 · 2 · 3 · 4 · 6 — ma'qul; 5 — «Qiynalyapsizmi?») → qurilmoqda · Fidbek: qator yoniga `>> …`
PRD: `10-CustDev-PRD.md` · Lug'at: `02-LUGAT.md` · Misol-ip: `03-MISOL-IP.md` · Manba: `04-manba-xarita.md` (2-manba, 1-qism)
Fayl (GATE M dan keyin): `src/mentor-kurs/PmCustDevMentorLesson.jsx` · bo'laklar `src/mentor-kurs/pm-custdev/parts/` · dvigatel — umumiy `parts/01–02` + yangi `parts/02p-pm.jsx` (PM sahnalari)
Qonun: `MENTOR_DARS_ETALON.md` M1–M61 · Qarorlar: `DAVOM.md` 7- va 11-bo'lim (02.12 01:06: «og'riq», «fakt», AI — Gemini'da ertalab)

**Belgilar:** ⟨NAMUNA⟩ — manbadagi o'ylab topilgan gap; foydalanuvchi olib beradigan mentor javoblari bilan almashtiriladi (3A) · ⟨AI⟩ — Gemini javobi kelgach yoziladi · `==…==` — kalit gapdagi qizil bo'lak.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | Har qanday mentor, PM'ni umuman bilmasligi mumkin. Kursdagi oldingi ikki darsni o'tgan: mahsulot va og'riq nima, maqsad daraxti. Har atama shu darsda qayta izohlanadi. |
| Dars oxirida mentor | 1) nega mahsulotni qurishdan oldin intervyu qilinadi · 2) uch qoida · 3) bo'sh savolning to'rt turi va har biri qanday javob olib keladi: maqtov, va'da, taxmin, «ha» · 4) besh savol va yozuv · 5) «nega?» zanjiri, pauza, so'zma-so'z yozish; intervyuni buzadigan to'rt odat · 6) AI yozgan savollarni uch qoida bilan tekshiradi · 7) uch o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari (faqat 7-bosqich) | **7-Modul, 8-dars** «Botingizni ishlatgan odamdan nimani so'raysiz?» (m5-08, 16 ekran) · **9-Modul, 2-dars** «Besh odamdan nimani bilib olasiz?» (m7-02, 16 ekran) · **11-Modul, 3-dars** «Ikki g'oyadan qaysi biri odamlarga kerak?» (m9-03, 16 ekran) |
| Kursdagi o'rni | PM ishi: maqsaddan mahsulotgacha → **shu** → JTBD: mahsulot qaysi ishga yollanadi (M31: raqam yozilmaydi) |
| Til | `02-LUGAT.md`: og'riq · voqea savoli · bo'sh savol · maqtov · va'da · taxmin · «javob savolda» · fakt · yozuv · so'zma-so'z · «nega?» zanjiri · pauza · hukm |
| Misol-ip | «Haftalik hisobot» (`03-MISOL-IP.md`): mentor kechqurun ota-onalarning shaxsiy xabarlariga javob yig'adi. Suhbatdosh — mentor («mentor, 2 yil», ismsiz). |
| Haqiqiylik (M10) | CB Insights 2014: 101 yopilgan startap, «no market need» 42 % (WebSearch 02.12) · «The Mom Test», Rob Fitzpatrick, 2013 · suhbatdagi gaplar ⟨NAMUNA⟩ · AI natijasi ⟨AI⟩ |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot (trenajyor, o'z rejangiz) · 4 tekshiruv · 8 savol · ovoz ≈ 20 daq · amaliyot ≈ 15 daq · jami ≈ 1 soat |
| Me'yor | ≤ 5 segment, ovoz ≤ 60 so'z, birinchi gap — oldingi ekrandan (M17), «Xulosa» (M5), «Demak» (M33), kalit 8–14 so'z, to'liq gap (M32) |

---

## A. Darsning tayanchi

**Tushunchalar:**
- **CustDev** (customer development) — mahsulotni qurishdan oldin bo'lajak foydalanuvchi bilan gaplashib, og'riq haqiqiymi, tekshirish. Asosiy asbobi — **intervyu**: bitta odam bilan 15–30 daqiqalik suhbat.
- **og'riq** — odamga haqiqatan vaqt, pul yoki asab yo'qotadigan muammo; u buni hozir ham qandaydir yo'l bilan hal qilishga urinadi.
- **uch qoida** («The Mom Test»): 1) suhbatdoshning hayoti haqida, g'oyangiz haqida emas · 2) o'tgan zamon, kelajak emas · 3) u gapiradi, siz tinglaysiz — javob savol ichida bo'lmaydi.
- **bo'sh savol** → bo'sh javob: g'oya haqida → **maqtov** · kelajak haqida → **va'da** · narx haqida → **taxmin** · javobi ichida turgan savol → **«ha»**.
- **voqea savoli** → **fakt**: kun va qilingan ish. Faqat fakt **yozuv**ga tushadi.
- **besh savol**: oxirgi marta qanday bo'ldi · eng qiyini · nega qiyin, nima bo'ldi · qanday hal qilishga urindi · o'sha yo'lning nimasi to'g'ri kelmadi.
- **«nega?» zanjiri** — birinchi javob odatda sirtqi; haqiqiy og'riq ko'pincha uchinchi «nega?»da chiqadi. **Pauza** — savoldan keyin uch soniya gapirmay kutish. **So'zma-so'z** — suhbatdosh qanday aytgan bo'lsa, shunday.

**Darsning rasmi (M51) — «Savol → javob → yozuv»** (bitta rasm, muqovadan yakungacha; joylashuv, rang, nomlar o'zgarmaydi, faqat holat):
```
┌ SAVOL ───────────────┐   uch darvoza            ┌ SUHBATDOSH · mentor, 2 yil ┐
│ «Ota-ona sizga oxirgi │ → [1 Kimning hayoti?] →  │ 💬 «Kecha, soat to'qqizda… » │
│  marta qachon…»       │   [2 Qaysi zamon?]       └────────────┬───────────────┘
└───────────────────────┘   [3 Kim gapiryapti?]                  ▼
                                          ┌ BO'SH JAVOBLAR ─────────────────────────┐
                                          │ Maqtov │ Va'da │ Taxmin │ «Ha»            │  ← kulrang tokchalar
                                          └─────────────────────────────────────────┘
                                          ┌ YOZUV · Kim: mentor, 2 yil ───────────────┐
                                          │ 1 Oxirgi marta nima bo'ldi   │ «…»        │
                                          │ 2 Eng qiyini                 │            │
                                          │ 3 Nega qiyin, nima bo'ldi    │            │
                                          │ 4 Qanday hal qilishga urindi │            │
                                          │ 5 Nimasi to'g'ri kelmadi     │            │
                                          └──────────────── Yozuvda: 1 fakt ──────────┘
```
- Savol darvozadan o'tolmasa, darvoza qizil yonadi va javob o'z tokchasiga tushadi: 1-darvoza → Maqtov · 2-darvoza → Va'da yoki Taxmin · 3-darvoza → «Ha». Uchala darvozadan o'tsa — javob yashil, yozuvning qatoriga tushadi.
- Rasm ostidagi satrda (M51-3) — hozirgi savol va javob so'zma-so'z: `Savol: … → Javob: … → Yozuvga: …`.
- Hisoblagich «Yozuvda: N fakt» = sarlavha = ovoz (M53).
- Bezak yo'q: mentor darslari palitrasi (`T`), suhbatdosh — matn yorlig'i va gap pufagi (odam rasmi, emoji yo'q).

**Darsning ipi:** tuzoq (qaysi savoldan boshlaysiz) → bir odam, ikki suhbat → nega intervyu → uch qoida → bo'sh va voqea savollari → besh savol → «nega?» zanjiri va tinglash → trenajyor → g'oyani aytib, buzib ko'rasiz → tuzatasiz → AI yozgan savollar → o'z intervyu rejangiz → sinfga tayyorgarlik.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: suhbatni qaysi savoldan boshlaysiz? | Lesson + `act` (tanlov) | — |
| 2 | Bitta odam, ikki suhbat | Lesson (M39) | 1 · Nega intervyu |
| 3 | Odam nega maqtaydi va maqtovga qurilgan mahsulot nima bo'ladi | Lesson | 1 |
| 4 | Uch qoida — uch darvoza | Lesson | 1 |
| 5 | Tekshiruv 1 — «…noqulay-a, to'g'rimi?» | MCRetry | 1 |
| 6 | To'rt bo'sh savol va to'rt voqea savoli | Lesson | 2 · Savollar |
| 7 | Besh savol — har intervyuning tayanchi | Lesson | 2 |
| 8 | Tekshiruv 2 — rejadagi qaysi savol bo'sh | Satr bosiladi (ro'yxat) | 2 |
| 9 | «Nega?» zanjiri: og'riq uchinchi qavatda | Lesson | 3 · Chuqurroq |
| 10 | Pauza, so'zma-so'z va intervyuni buzadigan to'rt odat | Lesson | 3 |
| 11 | Amaliyot 1 — intervyu trenajyori | Trenajyor (yangi) | 3 |
| 12 | Xato qilib ko'ramiz: g'oyani boshida aytamiz | Lesson + `act` (M52) | 4 · Xato qilib ko'ramiz |
| 13 | Tekshiruv 3 — yozuvdagi to'rt bo'sh savol | Hammasini topish (yangi) | 4 |
| 14 | AI yozgan savollar: ikki topshiriq, ikki ro'yxat | Lesson (M56) | 5 · AI yozgan savollar |
| 15 | Tekshiruv 4 — AI ro'yxatidagi bo'sh savol | Satr bosiladi (M59) | 5 |
| 16 | Amaliyot 2 — o'z intervyu rejangiz | Practice | 6 · O'z intervyungiz |
| 17 | Sinfga tayyorgarlik: uch o'quvchi darsi | Lesson | 7 · Sinfga tayyorgarlik |
| 18 | O'quvchilar xato qiladigan joylar va savollari | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Mahsulot g'oyangiz bor. Uni tekshirish uchun suhbatni qaysi savoldan boshlaysiz?**
- Sahna: darsning rasmi, bo'sh holatda: savol kartasi o'rnida «?» (M52-3), yozuv bo'sh, «Yozuvda: 0 fakt». 2-segmentda (`act`, to'g'ri javobsiz tanlov) uchta savol kartasi; tanlangani savol joyiga o'tadi. 3-segmentda uchala savol birin-ketin rasmdan o'tadi. 4-segmentda pastda reja (7 bosqich).
1. **G'oya bor — «==Haftalik hisobot==»: ota-onaga har juma farzandi haqida hisobot o'zi boradi**
   Ovoz: «Assalomu alaykum. Oldingi darslarda mahsulot og'riqdan boshlanishini ko'rdingiz. Bugun bitta g'oya bilan ishlaymiz: Haftalik hisobot. Har juma kechqurun ota-onaga farzandi haqida qisqa hisobot o'zi boradi. G'oya sizga yoqishi mumkin. Lekin u kimgadir haqiqatan kerakmi?»
2. **Siz bir mentor bilan gaplashasiz. ==Birinchi savolni tanlang==**
   Ovoz: «Buni bilish uchun bir mentor bilan gaplashasiz, chunki og'riq mentorniki deb o'ylayapmiz. Ekranda uchta birinchi savol bor. O'zingiz qaysi biridan boshlagan bo'lardingiz? Bittasini tanlang.»
   Bosish: «Rasmdagi **uchta savoldan birini** bosing — u suhbatning birinchi savoli bo'ladi»
   - Variantlar (sahnada, bosiladi): A «Ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi?» · B «Shunday bot bo'lsa, ishlatarmidingiz?» · C «Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi?» (to'g'ri javob yo'q — «Sizning tanlovingiz» belgisi)
3. **Ikki savol yoqimli javob berdi, ==faqat bittasi fakt berdi==**
   Ovoz: «Endi uchala savol rasmdan o'tadi. Birinchisiga mentor: zo'r g'oya, deydi. Ikkinchisiga: ha, ishlatardim. Uchinchisiga: kecha soat to'qqizda bir ona yozdi, deydi. Yozuvga faqat uchinchisi tushdi, chunki bu bo'lib o'tgan voqea. Qolgan ikkitasi yoqimli, lekin ulardan hech narsa bilib bo'lmaydi.»
   - Rasm: A → 1-darvoza qizil → «Maqtov» tokchasi: «Zo'r g'oya! Albatta kerak.» · B → 2-darvoza qizil → «Va'da»: «Ha, ishlatardim.» · C → uchala darvoza yashil → yozuv 1-qator: «Kecha, soat to'qqizda. Bir ona o'g'li uy vazifasini topshirganmi, deb so'radi.» ⟨NAMUNA⟩ · «Yozuvda: 1 fakt»
4. **Bugun shu farqni o'rganasiz: ==yetti bosqich==, ikki amaliyot, oxirida sinfga tayyorgarlik**
   Ovoz: «Bugun shu farqni o'rganasiz. Dars yetti bosqichdan iborat. Avval nega intervyu kerakligini ko'ramiz, keyin savollarni, keyin chuqurroq so'rashni. Intervyuni ataylab buzib, o'zingiz tuzatasiz va AI yozgan savollarni tekshirasiz. Oxirida o'z intervyu rejangizni yozasiz. Shoshilmang: ustoz gapirib bo'lgach Davom ochiladi. Boshlaymiz.»
   - Reja: 01 Nega intervyu · 02 Bo'sh savol va voqea savoli · 03 Chuqurroq so'rash · 04 Xato qilib ko'ramiz · 05 AI yozgan savollar · 06 O'z intervyu rejangiz · 07 Sinfga tayyorgarlik
- Manba: 2-manba 1–2-slayd; gaplar `03-MISOL-IP.md` 4-bo'lim ⟨NAMUNA⟩.

---

## 2 · Bitta odam, ikki suhbat  ← `Lesson` (M39)
- Kicker: `1-bosqich · Nega intervyu` · Sarlavha: **Bitta mentor, o'n daqiqa, ikki suhbat: birida yozuv bo'sh, ikkinchisida uchta fakt**
- Sahna: rasm ikki nusxada yonma-yon (A · B), bir xil suhbatdosh. Segmentlar bilan har nusxada uchta savol birin-ketin o'tadi. A: yozuv bo'sh, uch tokcha to'ladi. B: yozuvda uch qator.
1. **Birinchi ekranda bitta savolni ko'rdingiz. Endi ==bir odam bilan ikki butun suhbat==**
   Ovoz: «Birinchi ekranda bitta savolning farqini ko'rdingiz. Endi bir mentor bilan ikkita butun suhbatni solishtiramiz. Ikkalasi ham o'n daqiqa, ikkalasida ham uchta savol. Farqi faqat savollarda.»
2. **A suhbat g'oyadan boshlandi: maqtov, va'da va «ha» — ==yozuvda nol fakt==**
   Ovoz: «A suhbatda g'oya darhol aytildi. Keyin uchta savol: yoqdimi, ishlatarmidingiz va kechqurun javob yozish noqulay-a, to'g'rimi. Javoblar: zo'r g'oya, ha ishlatardim, ha noqulay. Mentor juda iliq gapirdi, lekin yozuvga bitta ham fakt tushmadi.»
3. **B suhbatda g'oya aytilmadi: kecha nima bo'ldi, nima qiyin bo'ldi — ==yozuvda uchta fakt==**
   Ovoz: «B suhbatda g'oya umuman aytilmadi. Savollar uning kechagi kuni haqida: ota-ona oxirgi marta qachon yozdi, eng qiyini nima bo'ldi, nega qiyin edi. Endi javoblarda kun, soat va qilingan ish bor. Yozuvda uchta fakt: kechasi besh-oltita xabar, yarim soat qidiruv, darsga tayyorlanmay qolgan kech.»
4. **Xulosa: g'oya haqida so'rasangiz — maqtov, ==hayoti haqida so'rasangiz — fakt==**
   Ovoz: «Xulosa: bir odam, bir xil vaqt, lekin natija har xil. G'oya haqida so'rasangiz, odam sizning g'oyangizga javob beradi va maqtaydi. Uning hayoti haqida so'rasangiz, o'zi bilan nima bo'lganini aytadi. Mahsulot uchun faqat ikkinchisi kerak. Bugungi darsning hammasi shu farq haqida.»
- Gaplar: A — `03-MISOL-IP.md` 4-bo'lim «bo'sh savollar» (maqtov, va'da, «ha»); B — 1–3-qatorlar ⟨NAMUNA⟩.

## 3 · Odam nega maqtaydi va maqtovga qurilgan mahsulot nima bo'ladi  ← `Lesson`
- Kicker: `1-bosqich · Nega intervyu` · Sarlavha: **Yopilgan 101 startapning 42 foizida sabab bitta: mahsulot hech kimga kerak bo'lmagan**
- Sahna: rasm chapga kichrayadi; o'ngda yo'l chizmasi — «G'oya → Intervyu (30 daqiqa) → Kod (haftalar) → Mahsulot → Foydalanuvchi». 2-segmentda 101 nuqtali panjara: 42 tasi qizil («no market need»). 3-segmentda «Maqtov» tokchasidan yo'lga o'q: intervyu bosqichi chetlab o'tiladi, yo'l oxirida «foydalanuvchi yo'q». 4-segmentda xulosa: intervyu bosqichi yashil yonadi.
1. **Nega odam maqtaydi? ==Xafa qilmaslik uchun== — bu rost his, lekin fakt emas**
   Ovoz: «A suhbatda mentor nega maqtadi? Yolg'on gapirmadi. U sizni xafa qilmoqchi emas edi. G'oyani eshitgan odam doim shunday qiladi: do'st ham, hamkasb ham, o'z onangiz ham. Maqtov rost his, lekin u bu odam mahsulotni ishlatishini bildirmaydi.»
2. **CB Insights ==101 ta yopilgan startapni== tahlil qildi: 42 foizida mahsulot kerak bo'lmagan**
   Ovoz: «Bu qanchalik qimmatga tushadi? Ikki ming o'n to'rtinchi yilda CB Insights kompaniyasi yopilgan bir yuz bitta startapning asoschilari yozgan tahlillarini o'rgandi. Eng ko'p sabab yomon kod yoki kuchsiz jamoa emas edi. Qirq ikki foizida mahsulot hech kimga kerak bo'lmagan.» · panjara
3. **Maqtovga ishonib qurilgan mahsulot ==haftalab kod yozilgandan keyin== bo'sh qoladi**
   Ovoz: «Ular qanday adashgan? Ko'pincha xuddi A suhbatdagidek: g'oyani aytishgan, maqtov eshitishgan va qurishga kirishgan. Kod haftalar oladi. Mahsulot tayyor bo'lgach, maqtagan odamlar uni ishlatmaydi. Intervyu esa o'ttiz daqiqa oladi va buni kod yozilishidan oldin ko'rsatadi.»
4. **Xulosa: g'oyani ==kod yozishdan oldin, intervyu bilan== tekshiring — bu eng arzon joy**
   Ovoz: «Xulosa: g'oya tekshirilguncha bu faqat taxmin. Uni tekshirishning eng arzon joyi kod yozishdan oldin, intervyu. Lekin intervyu ham faqat to'g'ri savol berilsa ishlaydi. Keyingi ekranda shuning uch qoidasini ko'ramiz.»
- Manba: 2-manba 3-slayd; CB Insights «The Top 20 Reasons Startups Fail» (2014, 101 post-mortem, «No market need» 42 %) — WebSearch 02.12 (inc.com, fortune.com, cdn.shopify.com PDF). Keyingi nashr (111 ta, 35 %, 2-o'rin) — darsga yozilmadi, faqat eslatmada (agar foydalanuvchi xohlasa).

## 4 · Uch qoida — uch darvoza  ← `Lesson`
- Kicker: `1-bosqich · Nega intervyu` · Sarlavha: **Har savol uch darvozadan o'tadi: kimning hayoti, qaysi zamon, kim gapiryapti**
- Sahna: rasm katta, darvozalar birin-ketin yonadi; har darvoza ostida bitta misol savol o'tadi (o'tolmasa — qizil va tokchaga, o'tsa — yashil).
1. **Qoidalar Rob Fitzpatrick'ning ==«The Mom Test»== kitobidan: onangiz ham rostini aytadigan savollar**
   Ovoz: «Qoidalarni Rob Fitzpatrick ikki ming o'n uchinchi yilda yozgan kitobidan olamiz: The Mom Test, ya'ni ona testi. Nomining ma'nosi bunday: savol shunday bo'lsinki, sizni maqtashni yaxshi ko'radigan onangiz ham rostini aytsin. Kitobda uchta qoida bor, rasmda ular uchta darvoza.»
2. **Birinchi darvoza: savol ==suhbatdoshning hayoti haqida==, g'oyangiz haqida emas**
   Ovoz: «Birinchi darvoza: savol suhbatdoshning hayoti haqida bo'ladi, sizning g'oyangiz haqida emas. G'oya suhbat oxirigacha umuman aytilmaydi. «G'oyam yoqdimi?» bu darvozadan o'tolmaydi va maqtov tokchasiga tushadi.» · 1-darvoza
3. **Ikkinchi darvoza: ==o'tgan zamon==, kelajak emas. «Ishlatarmidingiz» — xayol, «oxirgi marta» — fakt**
   Ovoz: «Ikkinchi darvoza: o'tgan zamon, kelajak emas. «Ishlatarmidingiz?» degan savolga odam o'zi haqida xayol qiladi va va'da beradi. «Oxirgi marta qanday bo'lgan?» degan savolga esa bo'lib o'tgan voqeani aytadi.» · 2-darvoza
4. **Uchinchi darvoza: ==u gapiradi, siz tinglaysiz==; javob savol ichida turmaydi**
   Ovoz: «Uchinchi darvoza: u gapiradi, siz tinglaysiz. Suhbatning ko'pi uning gapi bo'ladi, sizniki esa qisqa savollar. Savol javobni o'zi aytib qo'ysa, masalan «noqulay-a, to'g'rimi?», odam shunchaki «ha» deydi. Bu ham bo'sh javob.» · 3-darvoza
5. **Xulosa: uchala darvozadan o'tgan savolgina ==yozuvga fakt== olib keladi**
   Ovoz: «Xulosa: savolni berishdan oldin uni uch darvozadan o'tkazing: bu uning hayoti haqidami, o'tgan zamondami, javobni o'zi aytmaydimi. Uchalasidan o'tsa, javob yozuvga fakt bo'lib tushadi. Birortasidan o'tolmasa, yoqimli, lekin bo'sh javob olasiz.»
- Manba: 2-manba 4-slayd («Об их жизни, не о вашей идее · О прошлом, не о будущем · Слушать, а не говорить»). Manbadagi «sizning ulushingiz 20 %» — kitobdagi aniq son emas, shuning uchun ovozda son yo'q.

## 5 · Tekshiruv 1 — «…noqulay-a, to'g'rimi?»  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **Savol: «Kechqurun ota-onalarga javob yozish noqulay-a, to'g'rimi?» Qanday javob keladi?**
- Material (`above`, M42): rasm, savol kartasi shu savol bilan, darvozalar hali yonmagan; javob o'rnida «?».
- Ovoz: «Uch darvozani ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Ekranda bitta savol turibdi: kechqurun ota-onalarga javob yozish noqulay-a, to'g'rimi? Bu savolga mentor qanday javob beradi va nega? Variantni tanlang.»
- Variantlar (to'g'risi — 2): 1 Fakt — u kechagi kechqurun bo'lgan voqeani aytib beradi · 2 «Ha, noqulay» — javob savolning o'zida aytib qo'yilgan · 3 Va'da — u kelajakda hisobotdan foydalanishini aytadi · 4 Maqtov — u hisobot yuboradigan g'oyani yaxshi deydi
- To'g'ri (ovoz): «To'g'ri. Savolning o'zi javobni aytib qo'ydi: noqulay. Mentor shunchaki ha deydi va siz yangi hech narsa bilmaysiz. Ekranda o'sha savolning voqea savoliga aylangani: kecha kechqurun ota-onalardan kelgan xabarlarga qanday javob berdingiz? Demak, javob savol ichida tursa, uchinchi darvozadan o'tolmaydi va «ha» olib keladi.» · qisqa: «Javob savolda: «noqulay-a, to'g'rimi?» → «Ha». Yangi narsa yo'q.»
- Isbot (`after`): rasm — 3-darvoza qizil, «Ha» tokchasida «Ha, noqulay.»; ostida tuzatilgan savol yashil: «Kecha kechqurun ota-onalardan kelgan xabarlarga qanday javob berdingiz?» → yozuv 1-qatorda fakt ⟨NAMUNA⟩.
- Demak: «Javob savol ichida tursa, odam «ha» deydi — savol uchinchi darvozadan o'tolmaydi.»
- Xato izohlari: 1 — «Fakt uchun «kecha qanday bo'ldi?» deb so'rash kerak; bu savol kechani so'ramayapti.» · 3 — «Savolda kelajak yo'q: «hisobot bo'lsa…» deyilmagan.» · 4 — «G'oya bu savolda aytilmagan; maqtov g'oya haqidagi savolga keladi.»
- Maslahat: «Savolning oxiriga qarang: «…to'g'rimi?» Javobni kim aytib qo'ydi?»

---

## 6 · To'rt bo'sh savol va to'rt voqea savoli  ← `Lesson`
- Kicker: `2-bosqich · Bo'sh savol va voqea savoli` · Sarlavha: **To'rtta bo'sh savol to'rt xil bo'sh javob beradi; to'rtta voqea savoli — fakt**
- Sahna: rasm; chap tomonda ikki ustunli ro'yxat yig'iladi — «Bo'sh savol → javob» va «Voqea savoli → nima beradi». Har segmentda savollar rasmdan o'tadi va tokchaga yoki yozuvga tushadi.
1. **Intervyuda uchraydigan ==to'rtta bo'sh savol== bor; har biri o'z bo'sh javobini olib keladi**
   Ovoz: «Bitta bo'sh savolni tekshiruvda ko'rdingiz. Aslida intervyuda bunday savollar to'rtta va ular juda tez-tez beriladi. Ularning har biri o'z bo'sh javobini olib keladi. Bularni bilsangiz, o'zingiz ham bermaysiz va o'quvchingizda ham darhol ko'rasiz.»
2. **«G'oyam yoqdimi?» — ==maqtov==. «Shunday bot bo'lsa, ishlatarmidingiz?» — ==va'da==**
   Ovoz: «Birinchisi: g'oyam yoqdimi? Javob maqtov bo'ladi, chunki odam xafa qilmaydi. Ikkinchisi: shunday bot bo'lsa, ishlatarmidingiz? Javob va'da bo'ladi, chunki odam kelajakdagi o'zi haqida xayol qiladi. Ikkalasi ham ishlatishini bildirmaydi.» · Maqtov, Va'da
3. **«Qancha to'lagan bo'lardingiz?» — ==taxmin==. «…noqulay-a, to'g'rimi?» — ==«ha»==**
   Ovoz: «Uchinchisi: bunga qancha to'lagan bo'lardingiz? Javob taxmin bo'ladi: odam hech qachon to'lamagan narsaga son o'ylab topadi. To'rtinchisi tekshiruvdagi savol: noqulay-a, to'g'rimi? Javob «ha», chunki u savolning ichida.» · Taxmin, «Ha»
4. **To'rt voqea savoli: oxirgi marta, eng qiyini, ==hozir qanday hal qilyapsiz==, qancha ketdi**
   Ovoz: «Endi to'rtta voqea savoli. Oxirgi marta qanday bo'lganini aytib bering: aniq fakt beradi. Eng qiyini nima bo'ldi: og'riqqa olib boradi. Hozir buni qanday hal qilyapsiz: odam topgan yo'llar sizning haqiqiy raqobatchingiz. Bunga qancha vaqt yoki pul ketdi: og'riqning narxini beradi.» · yozuvga 4 fakt
5. **Xulosa: bo'sh savolni ==voqea savoliga aylantiring== — g'oya o'rniga uning kechagi kuni**
   Ovoz: «Xulosa: bo'sh savol g'oya, kelajak, narx yoki tayyor javob haqida bo'ladi. Voqea savoli esa uning bo'lib o'tgan kuni haqida. Bo'sh savol xayolingizga kelsa, uni o'tgan zamonga aylantiring: ishlatarmidingiz o'rniga, oxirgi marta qanday qildingiz, deb so'rang.»
- Ro'yxat (sahnada):
  | Bo'sh savol | Javob | Voqea savoli | Nima beradi |
  |---|---|---|---|
  | «G'oyam sizga yoqdimi?» | maqtov | «Oxirgi marta qanday bo'lganini aytib bering» | aniq fakt |
  | «Shunday bot bo'lsa, ishlatarmidingiz?» | va'da | «Eng qiyini nima bo'ldi?» | og'riqqa yo'l |
  | «Bunga qancha to'lagan bo'lardingiz?» | taxmin | «Hozir buni qanday hal qilyapsiz?» | odam topgan yo'llar — raqobatchilar |
  | «…noqulay-a, to'g'rimi?» | «ha» | «Bunga qancha vaqt yoki pul ketdi?» | og'riqning narxi |
- Manba: 2-manba 5-slayd (4 + 4 savol, aynan mazmun).

## 7 · Besh savol — har intervyuning tayanchi  ← `Lesson`
- Kicker: `2-bosqich · Bo'sh savol va voqea savoli` · Sarlavha: **Besh savol yozuvning besh qatorini to'ldiradi; har intervyuni shu tartibda o'tkazing**
- Sahna: rasm; har segmentda savol kartasi almashadi va yozuvning navbatdagi qatori to'ladi. 4-segmentda yon tomonda juft karta: «Odatda…» → umumiy gap (kulrang) · «Oxirgi marta…» → fakt (yashil).
1. **Har intervyu uchun ==tayyor besh savol== bor; ular yozuvning besh qatoriga mos**
   Ovoz: «Savollarni har safar yangidan o'ylab topish shart emas. Har intervyu uchun tayyor besh savol bor va ular yozuvning besh qatoriga mos. Mavzu o'zgaradi, savollar qolipi o'zgarmaydi. Hozir ularni bizning mentor bilan bir suhbatda ko'ramiz.»
2. **Birinchi va ikkinchi: ==oxirgi marta== qanday bo'ldi va eng qiyini nima bo'ldi**
   Ovoz: «Birinchi savol: oxirgi marta bunga qachon duch keldingiz, qanday bo'lganini aytib bering. Mentor kechagi xabarni aytdi. Ikkinchi savol: eng qiyini yoki eng yoqimsizi nima bo'ldi. Mentor: o'sha bolani LMS'dan, ishini esa chatdan qidirdim, dedi.» · 1–2-qator ⟨NAMUNA⟩
3. **Uchinchi, to'rtinchi, beshinchi: nega qiyin edi, ==qanday hal qilishga urindi==, nimasi to'g'ri kelmadi**
   Ovoz: «Uchinchi savol: nega bu qiyin edi, shu sababli nima bo'ldi. To'rtinchisi: buni qanday hal qilishga urindingiz. Beshinchisi: o'sha yo'lning nimasi to'g'ri kelmadi. Mentor guruh chatiga umumiy xabar yozib ko'rgan, lekin ota-onalar baribir shaxsiyga yozgan.» · 3–5-qator ⟨NAMUNA⟩
4. **«Odatda» deb emas, ==«oxirgi marta»== deb so'rang: «odatda»ga umumiy gap keladi**
   Ovoz: «Bitta nozik joy bor. Odatda qanday bo'ladi, deb so'rasangiz, odam o'rtacha, chiroyli bir gap aytadi: odatda tez javob beraman. Oxirgi marta qanday bo'ldi, deb so'rasangiz, aniq bir kechani eslaydi. Fakt faqat aniq voqeadan chiqadi.»
5. **Xulosa: besh savol — tayanch; ==har javob so'zma-so'z== o'z qatoriga yoziladi**
   Ovoz: «Xulosa: besh savol har intervyuning tayanchi. Yozuvda beshta qator bor va har javob o'z qatoriga so'zma-so'z yoziladi. Shu qolipning o'zini AI Startup kursidagi o'quvchilaringiz ham oladi, sinfga tayyorgarlik bosqichida buni ko'ramiz.» · «Yozuvda: 5 fakt»
- Manba: 2-manba 6-slayd («Шпаргалка: 5 вопросов любого интервью» — aynan); «odatda»: m7-02 RECAPS 7, 3-karta («Unga umumiy javob keladi, «oxirgi marta» savoliga esa voqea»).

## 8 · Tekshiruv 2 — rejadagi qaysi savol bo'sh  ← satr bosiladi (ro'yxat)
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4 — qaysi savol bo'sh?` · Sarlavha: **Intervyu rejasidagi besh savoldan bittasi bo'sh. O'sha savolni bosing**
- Shart (`task`): «Qoida: savol o'tgan zamonda, suhbatdoshning hayoti haqida bo'ladi va javobni o'zi aytmaydi. Bu rejadagi bitta savol kelajak haqida so'rayapti. **O'sha savolni bosing.**»
- Ovoz (`q`): «Besh savolni bildingiz, endi o'zingiz tekshiring. Ikkinchi tekshiruv. Ekranda bir mentor yozgan intervyu rejasi. Beshta savoldan bittasi bo'sh: u o'tgan kun haqida emas, kelajak haqida so'rayapti. O'sha savolni bosing.»
- Ro'yxat (hujjat ko'rinishida, «Intervyu rejasi · mavzu: ota-onalarning shaxsiy xabarlari»):
  1. Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi?
  2. O'shanda eng qiyini nima bo'ldi?
  3. **Hisobot har juma o'zi borsa, bu sizga yordam berarmidi?** ← bo'sh
  4. Hozir bunday xabarlarga qanday javob beryapsiz?
  5. O'tgan hafta bunga qancha vaqtingiz ketdi?
- Tuzatilgan (`fixed`): 3-satr qizil, chizilgan (M36) → yashil: «Buni yengillashtirish uchun nima qilib ko'rgansiz?»
- To'g'ri (ovoz, `ok`): «To'g'ri. Uchinchi savol hisobot hali yo'q paytda kelajakni so'rayapti: yordam berarmidi. Javob va'da bo'ladi va ichida g'oya ham aytib qo'yilgan. Ekranda tuzatilgan savol: buni yengillashtirish uchun nima qilib ko'rgansiz? Demak, «…armidi», «…bo'lsa» bilan boshlangan savolni o'tgan zamonga aylantiring.»
- Qisqa (`okShort`): «3-savol: «…bo'lsa, yordam berarmidi?» — kelajak va g'oya. Javob — va'da.»
- Maslahat (`hint`): «Har savolning fe'liga qarang: qaysi biri bo'lib o'tgan ishni emas, bo'ladigan ishni so'rayapti?»
- Xato bosilsa (satrga izoh): 1 — «Bu voqea savoli: oxirgi marta, aniq kun.» · 2 — «Bu voqea savoli: o'sha kunning eng qiyin joyi.» · 4 — «Hozirgi yo'lni so'rayapti — odam topgan yechim, fakt.» · 5 — «O'tgan hafta — o'tgan zamon, javobida son bo'ladi.»
- KOD: `LineCheck` qora kod paneliga bog'langan va birinchi to'g'ri satrda yopiladi → ro'yxat/hujjat ko'rinishi `02p-pm.jsx` da (`DocCheck`), tuzatilgan satr M2/M36 qoidasi bilan.

---

## 9 · «Nega?» zanjiri: og'riq uchinchi qavatda  ← `Lesson`
- Kicker: `3-bosqich · Chuqurroq so'rash` · Sarlavha: **Birinchi javob — sirt; haqiqiy og'riq ko'pincha uchinchi «nega?»dan keyin chiqadi**
- Sahna: rasmda yozuvning 3-qatori ochilib, pastga zinapoya bo'ladi: har «nega?» bir pog'ona; pog'onada javob pufagi. Chap chetda chuqurlik o'lchagichi: 1 · 2 · 3. 4-segmentda 3-pog'onadagi gap qizil-yashil «og'riq» belgisi bilan yonadi; 1-pog'onadagi «qaysar ota-onalar» xiralashadi.
- Yorliq sahnada: «⟨NAMUNA⟩ — manbadagi namuna suhbat; mentorlarning haqiqiy javoblari kelgach almashtiriladi.»
1. **Besh savol fakt beradi, lekin ==birinchi fakt ko'pincha sirtqi== bo'ladi**
   Ovoz: «Besh savol fakt beradi. Lekin birinchi aytilgan fakt ko'pincha sirtqi bo'ladi: odam eng ko'zga tashlanadigan narsani aytadi. Haqiqiy og'riq ostida turadi. Unga yetish uchun bitta oddiy so'z kerak: nega?»
2. **«Ota-onalar kechqurun shaxsiy xabarga yozishadi» — ==nega bu sizni bezovta qiladi?==**
   Ovoz: «Mentor aytdi: ota-onalar kechqurun shaxsiy xabarga yozishadi. Shu yerda to'xtab qolsangiz, og'riq — qaysar ota-onalar, deb o'ylaysiz. Xotirjam so'raysiz: nega bu sizni bezovta qiladi? Mentor: har biriga farzandi haqida javob yig'ishim kerak.» · 1–2-pog'ona
3. **«Har biriga javob yig'aman» — ==xo'sh, keyin-chi?== — «Yarim soat chat va LMS'ni varaqlayman»**
   Ovoz: «Yana so'raysiz: xo'sh, keyin nima bo'ladi? Mentor: yarim soat chat va LMS'ni varaqlayman. Uchinchi marta: bu nega muhim? Mentor: kechim kuyadi, ertangi darsga shoshib tayyorlanaman.» · 3-pog'ona
4. **Xulosa: og'riq — qaysar ota-onalar emas, ==kuygan kech==; mahsulot shuni yechishi kerak**
   Ovoz: «Xulosa: haqiqiy og'riq qaysar ota-onalar emas, kuygan kech va tayyorlanmagan dars. Mahsulot ota-onalarni tinchitishi emas, mentorning kechini qaytarishi kerak. «Nega?»ni xotirjam, uch-besh marta so'rang. Odam o'zini so'roq qilinayotgandek his qilmasin: «Qiziq, nega?» deyish ham bo'ladi.»
- Manba: 2-manba 7-slayd («Живой пример: цепочка «почему» · боль ментора» — manbada «разыграйте голосом», ya'ni sahna) ⟨NAMUNA⟩.

## 10 · Pauza, so'zma-so'z va intervyuni buzadigan to'rt odat  ← `Lesson`
- Kicker: `3-bosqich · Chuqurroq so'rash` · Sarlavha: **Uch soniya kuting, so'zma-so'z yozing va to'rt odatdan saqlaning**
- Sahna: rasmda yozuvning bir qatori ikki variantda: «Siz yozgansiz: vaqt yetishmaydi» (kulrang) ↔ «U aytgan: «Yarim soat ketadi, ertangi darsga tayyorlanmay qoldim»» (yashil). 4-segmentda to'rt odat — rasmning qaysi qismini buzishi bilan: gapni tugatib qo'yish → javob pufagini siz to'ldirasiz · to'g'ri javobni aytib qo'yish → 3-darvoza · bahslashish → suhbatdosh gapirishdan to'xtaydi · muloyim «ha»dan tinchlanish → «Ha» tokchasi.
1. **Savoldan keyin ==uch soniya gapirmay kuting== — odam ko'pincha o'zi davom etadi**
   Ovoz: ««Nega?»dan tashqari yana uchta usul bor. Birinchisi pauza. Odam javob berib to'xtagach, uch soniya gapirmay kuting. Bu noqulay tuyuladi, lekin odam ko'pincha o'zi davom etadi va eng muhim gapni aynan shu yerda aytadi. Yana bir yaxshi gap: batafsilroq aytib bering.»
2. **Javobni ==so'zma-so'z== yozing: qisqartirib yozsangiz, son ham, oqibat ham yo'qoladi**
   Ovoz: «Ikkinchisi so'zma-so'z yozish. Rasmdagi ikki qatorni solishtiring. Siz qisqa yozdingiz: vaqt yetishmaydi. Mentor esa aytdi: yarim soat ketadi, ertangi darsga tayyorlanmay qoldim. Ikkinchisida son ham, oqibat ham bor. Bu gaplar keyin mahsulot hujjatida va pitchda ishlatiladi.»
3. **Intervyuni ==to'rt odat buzadi==: gapni tugatish, javobni aytish, bahslashish, «ha»dan tinchlanish**
   Ovoz: «Intervyuni to'rtta odat buzadi. Birinchisi odamning gapini u uchun tugatib qo'yish. Ikkinchisi to'g'ri javobni aytib qo'yish. Uchinchisi bahslashish va g'oyangizni himoya qilish. To'rtinchisi muloyim «ha, qulay ekan»ni eshitib tinchlanish. Muloyim «ha» ko'pincha «yo'q» degani.»
4. **Xulosa: intervyuda ==siz so'raysiz, kutasiz va yozasiz==; gapirish va ishontirish — uning navbati emas**
   Ovoz: «Xulosa: intervyuda sizning ishingiz uchta: so'rash, kutish va so'zma-so'z yozish. Ishontirish ham, g'oyani himoya qilish ham intervyuga kirmaydi. Endi buni o'zingiz qilib ko'rasiz: keyingi ekranda intervyu trenajyori.»
- Manba: 2-manba 7-slayd («Копает глубже» / «Убивает интервью» — aynan mazmun); yozuv qatori ⟨NAMUNA⟩.

## 11 · Amaliyot 1 — intervyu trenajyori  ← Trenajyor (yangi sahna)
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 5–7 daqiqa` · Sarlavha: **Mentor bilan intervyu: har qadamda savolni tanlang, yozuvda beshta fakt yig'ing** · `lockHint`: «Yozuvda beshta fakt bo'lsin»
- Sahna: darsning rasmi interaktiv. Har qadamda pastda uchta savol tugmasi (bitta voqea savoli, ikkita bo'sh — har qadamda boshqa turdagi). Bosilgan savol rasmdan o'tadi:
  - bo'sh savol → darvoza qizil, javob tokchaga, ostida bir qator sabab («G'oya aytildi — maqtov») va «Boshqa savolni tanlang»; qadam o'zgarmaydi;
  - voqea savoli → javob yozuvning qatoriga, keyingi qadam.
  - 3-qadamda «nega?» qo'shimcha tugmasi: bosilsa, qatorga chuqurroq gap qo'shiladi (9-ekrandagi zanjir).
  - Oxirida: «Yozuvda: 5 fakt» yashil + «Bo'sh javoblar: N ta» (nechta bo'sh savol berilgani — mentor o'zini ko'radi).
- Qadamlar (`03-MISOL-IP.md` 4-bo'lim) ⟨NAMUNA⟩:
  | # | Voqea savoli (✔) | Bo'sh savol 1 | Bo'sh savol 2 |
  |---|---|---|---|
  | 1 | Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi? | Ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi? (maqtov) | Odatda ota-onalar sizga ko'p yozishadimi? (umumiy gap) |
  | 2 | O'shanda eng qiyini nima bo'ldi? | Shunday bot bo'lsa, ishlatarmidingiz? (va'da) | Bunday xabarlar charchatadi, to'g'rimi? («ha») |
  | 3 | Nega bu qiyin edi? Shu sababli nima bo'ldi? (+ «nega?») | Bunga oyiga qancha to'lagan bo'lardingiz? (taxmin) | Ota-onalar juda talabchan-a? («ha») |
  | 4 | Buni yengillashtirish uchun nima qilib ko'rgansiz? | Hisobot o'zi borsa, vaqtingiz tejalarmidi? (va'da) | Guruh chatiga yozish yaxshi yo'l-a, to'g'rimi? («ha») |
  | 5 | O'sha usulning nimasi to'g'ri kelmadi? | Botni qanday rangda qilsam yoqadi? (g'oya — maqtov) | Kelajakda boshqa usul sinab ko'rarmidingiz? (va'da) |
1. **Endi siz intervyu qilasiz: ==har qadamda uchta savol==, ulardan bittasini tanlaysiz**
   Ovoz: «Endi navbat sizga. Siz o'sha mentor bilan intervyu o'tkazasiz. Har qadamda pastda uchta savol bor, bittasini tanlaysiz. Mentor savolingizga qarab javob beradi va javob rasmda qayerga tushganini ko'rasiz.»
2. **Bo'sh savolga bo'sh javob keladi va ==qadam o'zgarmaydi==; voqea savoli yozuvga fakt qo'shadi**
   Ovoz: «Bo'sh savol tanlasangiz, mentor yoqimli, lekin bo'sh javob beradi, rasm sababini ko'rsatadi va siz boshqa savol tanlaysiz. Voqea savoli tanlasangiz, fakt yozuvga tushadi va keyingi qadam ochiladi. Uchinchi qadamda «nega?» tugmasini ham sinab ko'ring.»
3. **Yozuvda beshta fakt bo'lmaguncha Davom ochilmaydi. ==Shoshilmasdan, o'ylab tanlang==**
   Ovoz: «Yozuvda beshta fakt bo'lmaguncha Davom ochilmaydi. Oxirida ekranda nechta bo'sh savol berganingiz ham chiqadi, bu baho emas, o'zingiz uchun. Demak, shu amaliyotdan keyin siz bo'sh savolni berishdan oldin taniysiz va intervyuni besh savol bilan oxirigacha olib bora olasiz.»
- Isbot: trenajyorning o'zi (5 fakt) — `practiceDone` hisobiga kiradi (KOD).
- Manba: 2-manba 9-slayd (juftlik mashqi → yolg'iz trenajyor), gaplar ⟨NAMUNA⟩.

---

## 12 · Xato qilib ko'ramiz: g'oyani boshida aytamiz  ← `Lesson` + `act` (M52)
- Kicker: `4-bosqich · Xato qilib ko'ramiz` · Sarlavha: **Suhbat boshida g'oyani aytsangiz, o'sha besh savolga ham yozuv bo'sh qoladi**
- Sahna: trenajyordagi rasm, yozuvda 5 fakt (11-ekran natijasi). 1-segmentda savol kartasi o'rnida qizil chegarali tugma «G'oyani aytish» yonib turadi (`n1-act`); javob o'rnida «…». Bosilgach: savol kartasida «Men ota-onalarga har juma hisobot yuboradigan bot qilmoqchiman», yozuv tozalanadi; keyingi segmentlarda savollar qayta o'tadi va javoblar tokchalarga tushadi; «Yozuvda: 0 fakt».
0. **Ko'pchilik suhbatni g'oyadan boshlaydi — siz ham shunday qiling: «==G'oyani aytish==»ni bosing**
   Ovoz: «Trenajyorda yozuvingiz to'ldi. Endi uni ataylab buzamiz va xato o'zi qanday ko'rinishini ko'rasiz. Suhbat boshida g'oyani aytamiz, ko'pchilik aynan shunday boshlaydi. Rasmdagi «G'oyani aytish» tugmasini bosing.»
   Bosish: «Rasmdagi **«G'oyani aytish»** tugmasini bosing — g'oya suhbat boshida aytiladi»
1. **G'oyani aytdingiz — endi mentor ==sizning g'oyangizga javob bera boshladi==**
   Ovoz: «G'oyani aytdingiz. Endi o'sha savollarni beramiz. Mentor oxirgi xabarni eslash o'rniga: ha, bunday bot juda kerak, menga ham yoqardi, deydi. Eng qiyin joyni so'rasangiz: bot bo'lsa hammasi oson bo'lardi, deydi. U endi o'z kechini emas, sizning g'oyangizni gapiryapti.» · javoblar Maqtov va Va'da tokchalariga
2. **O'zingiz ham sezmay ==bo'sh savollarga o'tib ketasiz==: yoqdimi, ishlatarmidingiz, qancha to'lardingiz**
   Ovoz: «Yana bir narsa bo'ladi. G'oya aytilgach, siz ham uni muhokama qila boshlaysiz: yoqdimi, ishlatarmidingiz, qancha to'lardingiz, noqulay-a, to'g'rimi. Mentor iliq javob beradi, suhbat yaxshi o'tgandek tuyuladi. Rasmga qarang: to'rt tokcha to'la, yozuvda nol fakt.» · yozuv yozuvi «0 fakt»
3. **Sabab bitta: g'oya aytilgach, ==suhbat uning hayotidan sizning g'oyangizga ko'chdi==**
   Ovoz: «Demak, sabab bitta: g'oya aytilgan zahoti suhbat uning hayotidan sizning g'oyangizga ko'chdi. Odam sizni xafa qilmaslik uchun maqtaydi va siz shu maqtovni natija deb ketasiz. Tuzatish keyingi ekranda: shu suhbat yozuvidagi bo'sh savollarni o'zingiz topib, voqea savoliga almashtirasiz.»
- Rasm (bosilgandan keyin, `03-MISOL-IP.md` 4-bo'lim) ⟨NAMUNA⟩: Maqtov «Ha, bunday bot juda kerak, menga ham yoqardi.» · Va'da «Bot bo'lsa, hammasi oson bo'lardi.» · Taxmin «Yigirma ming bo'lsa ham mayli.» · «Ha» «Ha, noqulay.»
- Manba: 2-manba 8-slayd (volontyor demo, 1-raund «катастрофа»).

## 13 · Tekshiruv 3 — yozuvdagi to'rt bo'sh savol  ← Hammasini topish (yangi sahna)
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4 — to'rttasini toping` · Sarlavha: **Buzilgan suhbat yozuvida to'rtta bo'sh savol bor. Hammasini toping**
- Shart (`task`): «Qoida: savol suhbatdoshning hayoti haqida, o'tgan zamonda bo'ladi va javobni o'zi aytmaydi. Bu yozuvda to'rtta savol qoidani buzgan. **Har birini bosing** — u voqea savoliga almashadi.» · `lockHint`: «To'rtta bo'sh savolni toping»
- Ovoz (`q`): «G'oya aytilgan suhbatni endi o'zingiz tuzatasiz. Uchinchi tekshiruv. Ekranda o'sha suhbatning yozuvi: oltita gap. To'rttasi bo'sh savol. Har birini bosing. Topilgan savol voqea savoliga almashadi, mentorning javobi esa faktga aylanadi.»
- Yozuv (chapda suhbat, o'ngda rasm: tokchalar to'la, yozuv bo'sh; har topilganda bitta javob tokchadan yozuvga ko'chadi):
  | # | Siz | Bo'shmi | Almashadi (yashil) | Mentor javobi (yangi) |
  |---|---|---|---|---|
  | 1 | Assalomu alaykum, vaqt ajratganingiz uchun rahmat. | yo'q (salom) | — | — |
  | 2 | Men ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi? | **ha** — g'oya, maqtov | Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? | «Kecha, soat to'qqizda…» |
  | 3 | Shunday bot bo'lsa, ishlatarmidingiz? | **ha** — kelajak, va'da | O'shanda eng qiyini nima bo'ldi? | «LMS'ni ochib, bolani qidirdim…» |
  | 4 | Kechqurun javob yozish noqulay-a, to'g'rimi? | **ha** — javob savolda | Nega bu qiyin edi? Shu sababli nima bo'ldi? | «Yarim soat ketadi…» |
  | 5 | Bunga oyiga qancha to'lagan bo'lardingiz? | **ha** — narx, taxmin | Buni yengillashtirish uchun nima qilib ko'rgansiz? | «Guruh chatiga umumiy xabar yozdim…» |
  | 6 | Yana nima qo'shmoqchisiz? | yo'q (ochiq, uning gapi) | — | — |
- Xato bosilsa: 1 — «Bu salomlashish, savol emas.» · 6 — «Bu ochiq savol: u o'zi gapiradi, javob savolda yo'q. Intervyu oxirida shunday so'rash yaxshi.»
- To'g'ri (har topilganda qisqa ovoz yo'q — faqat sahna; to'rttasi topilgach `ok`): «To'rttasini ham topdingiz. Endi yozuvda to'rtta fakt bor va ularning hammasi o'sha bir mentorning o'sha bir kechasi haqida. Bu safar g'oya aytilmadi. Demak, g'oya intervyuning oxirigacha aytilmaydi, aks holda javoblar maqtov va va'daga aylanadi.»
- Isbot: rasm — tokchalar bo'sh, «Yozuvda: 4 fakt» yashil (M3: buzish → tuzatish → natija).
- Maslahat: «Har savolni uch darvozadan o'tkazing: g'oya bormi, kelajakmi, javob ichidami?»
- Manba: 12-ekran suhbati; 2-manba 8-slayd («Задача зала: посчитать запрещённые вопросы»).

---

## 14 · AI yozgan savollar: ikki topshiriq, ikki ro'yxat  ← `Lesson` (M56)
- Kicker: `5-bosqich · AI yozgan savollar` · Sarlavha: **AI intervyu savollarini bir daqiqada yozadi. Ularni uch darvozadan o'tkazish — sizning ishingiz**
- Sahna: ikki ustun — «1-topshiriq · oddiy gap» va «2-topshiriq · uch qoida bilan»; har ustunda topshiriq matni aynan (yuqorida), ostida AI ro'yxati (7 savol), har savol yonida uch darvoza belgisi (yashil/qizil). Pastda hisob: «1-ro'yxat: N bo'sh · 2-ro'yxat: M bo'sh» ⟨AI⟩.
- **1-topshiriq (aynan, ekranda):** «Menda g'oya bor: ota-onalarga har hafta farzandi haqida hisobot yuboradigan Telegram bot. Shu g'oyani tekshirish uchun mentorlar bilan intervyu qilmoqchiman. Intervyuga 7 ta savol yozib ber.»
- **2-topshiriq (aynan, ekranda):** «CustDev intervyusi uchun savollar yoz. Suhbatdosh — o'quv markazidagi mentor. Mavzu: ota-onalar mentorga shaxsiy xabar yozganda nima bo'ladi. Mening g'oyam — ota-onalarga har hafta farzandi haqida hisobot yuboradigan bot, lekin intervyuda uni tekshirmoqchiman. Uch qoidaga amal qil: 1. Suhbatdoshning hayoti haqida so'ra, g'oyamni aytma va g'oya haqida fikr so'rama. 2. Faqat bo'lib o'tgan voqealar haqida so'ra: kelajak haqida, «…bo'larmidi», «…ishlatarmidingiz» kabi savol yo'q. 3. Savol javobni o'zi aytib qo'ymasin («noqulay-a, to'g'rimi?» kabi emas). 7 ta savol yoz.»
- AI: Gemini (gemini.google.com), har topshiriq yangi chatda, 02.12 ertalab foydalanuvchi yurgizadi → `manba/custdev-ai/1-oddiy.md`, `2-qoida.md` (so'zma-so'z), `XULOSA.md` (har savol × 3 darvoza, biz qo'ygan baho).
1. **Yangi bosqich: ==endi savolni AI yozadi==, sizning ishingiz — uni tekshirish**
   Ovoz: «Endi yangi bosqich va u boshqa ko'nikma. O'quvchilar ham, siz ham savollarni ko'pincha AI'dan so'raysiz. AI bir daqiqada yozadi. Lekin bu savollar haqiqatan fakt olib keladimi? Sizning ishingiz endi yozish emas, tekshirish.»
2. **Birinchi topshiriq ==oddiy gap bilan==: g'oyani aytdik va yetti savol so'radik**
   Ovoz: «Gemini'ga ikki xil topshiriq berdik. Birinchisi oddiy gap bilan, ko'pchilik shunday yozadi: g'oyam bor, mentorlar bilan intervyu qilmoqchiman, yetti savol yozib ber. Ekranda topshiriq aynan va Gemini yozgan yetti savol.» · ⟨AI⟩
3. **Ikkinchi topshiriqda ==uch qoidani o'zimiz yozdik==: hayoti, o'tgan zamon, javob savolda emas**
   Ovoz: «Ikkinchi topshiriqda xuddi shu mavzuga uch qoidani ham yozdik: g'oyani aytma, faqat bo'lib o'tgan voqealarni so'ra, javobni savolda aytma. Ekranda ikkinchi ro'yxat.» · ⟨AI⟩
4. **Natija: ==⟨AI: 1-ro'yxatda N ta, 2-ro'yxatda M ta bo'sh savol⟩==**
   Ovoz: ⟨AI — natija kelgach: har ro'yxatda nechta bo'sh savol, qaysi darvozada; AI xato qilmasa — «Gemini bu safar bo'sh savol yozmadi» deb ochiq aytiladi (M56-3)⟩
5. **Xulosa: AI'ga ==uch qoidani topshiriqning o'zida== yozing va baribir har savolni tekshiring**
   Ovoz: ⟨AI — natijaga qarab; qolip: «Xulosa: AI savolni tez yozadi, lekin qoidani siz bilasiz. Uch qoidani topshiriqning o'zida yozing va baribir har savolni uch darvozadan o'tkazing. Keyingi ekranda AI'ning haqiqiy savolini o'zingiz tekshirasiz.»⟩
- Manba: M56 (ikki topshiriq: oddiy gap / mavzu tilida), M59 (AI'ga faqat u yozgan narsa yuklanadi).

## 15 · Tekshiruv 4 — AI ro'yxatidagi bo'sh savol  ← satr bosiladi (M59)
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4 — qaysi savol bo'sh?` · Sarlavha: **⟨AI⟩ Gemini yozgan ro'yxatda bo'sh savol bor. O'sha savolni bosing**
- Material: AI ro'yxati **aynan** (`manba/custdev-ai/1-oddiy.md` yoki `2-qoida.md`), raqamlari bilan; sarlavhada qaysi topshiriq ekani.
- Tuzatilgan (`fixed`): bo'sh savol qizil, chizilgan → yashil voqea savoli (biz yozgan tuzatish — «Tuzatish: biz», M59-2).
- Ovoz, to'g'ri, maslahat, Demak — ⟨AI⟩ natijasi kelgach. **Agar ikkala ro'yxatda ham bo'sh savol bo'lmasa:** ekran «Qaysi savol eng ko'p fakt beradi?» variantli tekshiruvga aylanadi (AI'ning haqiqiy savollari variant sifatida) va matnda «Gemini bu safar xato qilmadi» deyiladi (M56-3, M56 qo'shimchasi 26.11: xato o'ylab topilmaydi).

---

## 16 · Amaliyot 2 — o'z intervyu rejangiz  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **O'z og'rig'ingiz uchun besh savolli intervyu rejasi va uchta suhbatdosh** · `tableAt: 4`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Kartani oching | GitHub'dagi mahsulot reponingizda `mahsulot.md` faylini oching (kursdagi birinchi darsda yaratilgan; yo'q bo'lsa — yangi repo va shu nomli fayl yarating) | fayl ochiq |
  | 2 | Mavzu | `## Intervyu rejasi` bo'limini qo'shing; birinchi qatorga og'riq nomzodingizni bir gapda yozing: kim, qachon, nima qiyin | `Mavzu: …` qatori |
  | 3 | Besh savol | Besh savolni o'z mavzuingizga moslab yozing; har birini uch darvozadan o'tkazing: g'oya yo'q · o'tgan zamon · javob savolda emas | 5 ta savol |
  | 4 | Suhbatdoshlar | Og'riq egalaridan uchta odamni yozing (ismsiz ham bo'ladi: «mentor, 3 yil»), har biriga 15–20 daqiqa vaqt so'rang | 3 qator |
- Isbot: «Rejangizdagi birinchi savol» · placeholder: «birinchi savolingizni shu yerga ko'chiring» · KOD (qolip): o'tgan zamon belgisi bor — `/(oxirgi|o'tgan|kecha|qachon|bo'lgan|qildingiz|bo'ldi)/i` · va bo'sh savol belgisi yo'q — `/(rmidingiz|rmidi|armidi|bo'lsa|yoqdimi|yoqadimi|g'oya|to'lagan bo'lar|to'g'rimi|-a[,?])/i` · uzunligi ≥ 25 belgi. Xato izohlari: kelajak belgisi bo'lsa — «Savolda kelajak bor («…armidi», «bo'lsa»). Uni «oxirgi marta … qanday bo'ldi?» bilan boshlang.» · g'oya so'zi bo'lsa — «Savolda g'oya aytilgan. Uni olib tashlang: savol uning hayoti haqida bo'lsin.» · o'tgan zamon yo'q bo'lsa — «Savol bo'lib o'tgan voqeani so'rasin: «oxirgi marta», «kecha», «qachon».»
- «Qiynalyapsizmi?» (M34 oynasi; GATE M 5-javob — texnik darslardagi «Boshqacha chiqdimi?» o'rnida):
  | Holat | Yechim |
  |---|---|
  | Og'riq nomzodi yo'q | Atrofingizdagi bitta takrorlanadigan qiyinchilikni oling: kim, qachon, nimasi qiyin. Kursdagi birinchi darsdagi o'nta muammo ro'yxatidan ham olish mumkin |
  | Savol baribir kelajakka ketyapti | «Oxirgi marta … qanday bo'ldi?» bilan boshlang, keyin «O'shanda nima qildingiz?» |
  | Suhbatdosh topilmayapti | Og'riq egasini qidiring: hamkasblar, ota-onalar, o'quvchilar; do'st va oila maqtashga moyil — ular oxirgi chora |
  | Isbot qabul qilinmayapti | Ekrandagi izohni o'qing: qaysi so'z bo'sh savol belgisi ekanini aytadi |
  | Hech biri emas | Skrinshot va savolingiz matni — mentor-kurs Telegram guruhiga |
1. **Endi o'z og'rig'ingiz uchun: ==besh savolli reja va uchta suhbatdosh==**
   Ovoz: «Trenajyorda tayyor mavzu bor edi. Endi o'z og'rig'ingiz uchun intervyu rejasini yozasiz. Bu mahsulot kartangizning yangi bo'limi bo'ladi: mavzu, besh savol va uchta suhbatdosh. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–2-qadam: `mahsulot.md` da yangi bo'lim va ==og'riq mavzusi bir gapda==**
   Ovoz: «Birinchi qadamda GitHub'dagi mahsulot reponingizda mahsulot md faylini oching. Ikkinchi qadamda intervyu rejasi bo'limini qo'shing va og'riq mavzusini bir gapda yozing: kim, qachon va nimasi qiyin.»
3. **3–4-qadam: besh savolni ==uch darvozadan o'tkazing==; isbot — birinchi savolingiz**
   Ovoz: «Uchinchi qadamda besh savolni o'z mavzuingizga moslang va har birini uch darvozadan o'tkazing. To'rtinchisida uchta suhbatdoshni yozing. Isbot maydoniga birinchi savolingizni ko'chiring: unda g'oya ham, kelajak ham bo'lmasin.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. To'rtala katakcha va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin sizda haqiqiy intervyu uchun tayyor reja bor: besh savol va uchta suhbatdosh.»
- KOD: yordam tugmasi «Qiynalyapsizmi? — N ta holat va yechim ↗» (GATE M 5).

---

## 17 · Sinfga tayyorgarlik: uch o'quvchi darsi  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `7-Modul 8-dars · 9-Modul 2-dars · 11-Modul 3-dars` · Sarlavha: **Uch o'quvchi darsi: intervyu bir qadamdan boshlanib, o'n odamgacha o'sadi**
- Sahna: uch karta chapdan o'ngga (vaqt tasmasi bo'ylab): har kartada sarlavha, ekranlar soni, o'quvchi nima qiladi, «siz qo'shasiz». 4-segmentda pastda so'zlar jadvali (mentor darsi ↔ o'quvchi darsi).
1. **7-Modul, 8-dars: o'quvchi ==botini ishlatgan odamdan== bo'lib o'tgan ishni so'raydi**
   Ovoz: «Endi sinfga tayyorgarlik, ikki ekran. Intervyu o'quvchi darslarida uch marta chiqadi. Birinchisi yettinchi modul, sakkizinchi dars: botingizni ishlatgan odamdan nimani so'raysiz. O'quvchi o'z botini ko'rsatgan odamdan fikrini emas, botda nima qilganini so'raydi va javobni varaqqa yozadi.»
2. **9-Modul, 2-dars: ==voqea savoli, bo'sh savol== va to'rt qatorli yozuv; uyga besh intervyu**
   Ovoz: «Ikkinchisi to'qqizinchi modul, ikkinchi dars: besh odamdan nimani bilib olasiz. Bu bugungi darsga eng yaqini: voqea savoli va bo'sh savol, to'rt qatorli yozuv, yettinchi ekranda The Mom Test kitobi, o'ninchi ekranda juftlikda intervyu. Uyga besh intervyu va besh yozuv oladi.»
3. **11-Modul, 3-dars: ikki g'oya, bir xil savollar; oxirida ==harakat belgisi==**
   Ovoz: «Uchinchisi o'n birinchi modul, uchinchi dars: ikki g'oyadan qaysi biri kerak. O'quvchi ikki g'oya bo'yicha bir xil savollar beradi. G'oya faqat intervyu oxirida aytiladi va odam ish bilan qiziqish ko'rsatadimi, qaraladi, masalan sinab ko'rishga kun belgilaydimi. Buni harakat belgisi deyishadi.»
4. **Xulosa: o'quvchi darsida «og'riq» emas, ==«muammo»==; qolgan so'zlar bugungi bilan bir xil**
   Ovoz: «Xulosa: uchala darsda ham qoida bugungidek, faqat so'zlar biroz boshqa. O'quvchi darsida og'riq emas, muammo deyiladi, fakt emas, voqea. Maqtov, va'da, javob savolda va yozuv bir xil. Sinfda o'quvchi so'zini ishlating.»
   | Mentor darsida | O'quvchi darsida |
   |---|---|
   | og'riq | muammo |
   | fakt | voqea |
   | voqea savoli · bo'sh savol · maqtov · va'da · «javob savolda» · yozuv | xuddi shunday |
   | besh savol | shablondagi savollar (9-Modul 2-dars: to'rt qator) |
   | g'oya oxirigacha aytilmaydi | 11-Modul 3-dars: g'oya oxirida — harakat belgisi uchun |
- Manba: `src/5-Modull/PmLesson20.jsx` (`SCREEN_META` 16, `SCREEN_INTENTS` s4, s9), `src/7-Modull/PmFiveInterviewsLesson.jsx` (16; s6 = 7-ekran «The Mom Test», s9 = 10-ekran juftlik; `HW_QADAM` 5 intervyu), `src/9-Modull/PmInterviewsOneLesson.jsx` (16; harakat belgisi, 341-satr); LMS raqami — `src/App.jsx` slug m5/m7/m9 → id 7/9/11 (xotira `app-modul-raqamlari-lms`). M58: «N-ekran» = `SCREEN_META` indeksi + 1.

## 18 · O'quvchilar xato qiladigan joylar va savollari  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Sarlavha: **Olti xato va tayyor javoblar — hammasini bugun rasmda ko'rdingiz**
- Sahna: 6 karta (xato · rasmda qaysi joy · nima deysiz) segment bilan yonadi; pastda «O'quvchi so'rasa» — 5 ochiladigan karta (ovozsiz).
- Kartalar:
  | # | Xato | Rasmda | Nima deysiz |
  |---|---|---|---|
  | 1 | G'oyani boshida aytadi | 1-darvoza → Maqtov | «G'oyani oxirgacha saqlang: avval uning kechagi kuni» |
  | 2 | «Ishlatarmidingiz?» deb so'raydi va «ha»ni natija deb yozadi | 2-darvoza → Va'da | «Bu va'da, yozuvga tushmaydi. Oxirgi marta nima qildi?» |
  | 3 | «Odatda…» deb so'raydi | umumiy gap | «Aniq bitta kunni so'rang: oxirgi marta» |
  | 4 | Savolni «…to'g'rimi?» bilan tugatadi | 3-darvoza → «Ha» | «Javobni o'zingiz aytdingiz; savolni ochiq qoldiring» |
  | 5 | Javobni o'z so'zi bilan qisqartirib yozadi | yozuv qatori | «U aytganidek yozing — son va oqibat yo'qolmasin» |
  | 6 | Do'st va oiladan so'raydi | Maqtov tokchasi | «Muammo egasini toping; do'st xafa qilmaslik uchun maqtaydi» |
- O'quvchi so'rasa:
  - «Do'stim zo'r g'oya dedi-ku!» → Bu rost his, lekin u ishlatishini bildirmaydi. Undan oxirgi marta shu muammoga qachon duch kelganini so'rang.
  - «G'oyani umuman aytmaymizmi?» → Aytamiz, intervyu oxirida. 11-Modul 3-darsda shu joyda harakat belgisini qidirasiz: odam sinab ko'rishga kun belgilaydimi.
  - «Odam yolg'on gapirsa-chi?» → Bo'lib o'tgan voqea haqida yolg'on gapirish qiyin: kun, soat va qilingan ishni so'rang.
  - «Nechta intervyu yetadi?» → Bitta gap — tasodif bo'lishi mumkin; bir xil gap bir necha odamda takrorlansa — belgi. Shuning uchun uyga besh intervyu.
  - «AI savol yozib bersa bo'ladimi?» → Bo'ladi. Lekin har savolni uch darvozadan o'tkazing (14-ekran).
1. **Darsda albatta chiqadigan ==oltita xato==; hammasini bugun rasmda ko'rdingiz**
   Ovoz: «Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan oltita xatoni ko'ramiz. Hammasini bugun rasmda ko'rdingiz, shuning uchun qisqa aytaman va har biriga sinfda nima deyishingizni beraman.»
2. **G'oya boshida, «ishlatarmidingiz», «odatda» — ==maqtov, va'da va umumiy gap==**
   Ovoz: «Birinchi xato: g'oyani boshida aytadi, unga maqtov keladi. Ikkinchisi: ishlatarmidingiz deb so'raydi va «ha»ni natija deb yozadi, bu va'da. Uchinchisi: odatda deb so'raydi va umumiy gap oladi. Uchalasida ham bitta savol bering: oxirgi marta nima bo'ldi?» · 1–3-karta
3. **«…to'g'rimi?», o'z so'zi bilan yozish va ==do'stdan so'rash==**
   Ovoz: «To'rtinchisi: savolni «to'g'rimi?» bilan tugatadi va javobni o'zi aytib qo'yadi. Beshinchisi: javobni o'z so'zi bilan qisqartirib yozadi. Oltinchisi: faqat do'sti va oilasidan so'raydi. Ular xafa qilmaslik uchun maqtashadi, shuning uchun muammoning egasini toping.» · 4–6-karta
4. **Xulosa: o'quvchiga javobni aytmang — ==«qaysi darvozadan o'tolmadi?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchi bo'sh savol yozsa, to'g'ri savolni darhol aytmang. Undan so'rang: bu savol qaysi darvozadan o'tolmadi? Ko'pincha o'zi topadi. Pastda o'quvchi savollariga tayyor javoblar bor.»
- Manba: m7-02 RECAPS (3, 5, 7), `HW_QADAM`; m9-03 (harakat belgisi, «Do'stingiz g'oyangizni maqtadi — bu harakat belgisimi?»); 2-manba 7-slayd.

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar (`FINAL`; to'g'ri o'rinlar 1/2/3/4 — ikkitadan; `s` — qaytiladigan ekran):
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | Mentor g'oyangizni eshitib: «Zo'r g'oya, albatta kerak!» dedi. Bundan nima bilinadi? | U mahsulotni ishlatadi — g'oya tasdiqlandi · Uning hayoti haqida hech narsa — bu maqtov · Uning og'rig'i kuchli — shuning uchun maqtadi · Narxni so'rash vaqti keldi — u tayyor | 2 | Maqtov rost his, lekin ishlatishini bildirmaydi. | 3 |
  | 2 | Qaysi savol fakt olib keladi? | Ota-ona sizga oxirgi marta qachon yozdi va nima bo'ldi? · Shunday bot bo'lsa, uni har kuni ishlatarmidingiz deb o'ylaysizmi? · Odatda ota-onalar sizga kechqurun ko'p yozadimi? · Bunga oyiga qancha to'lashga tayyor bo'lardingiz? | 1 | Aniq bitta kun va qilingan ish — fakt. | 6 |
  | 3 | «Kechqurun yozish noqulay-a, to'g'rimi?» savolining kamchiligi? | Kelajak haqida so'ralgan — javob faqat va'da bo'ladi · G'oya aytilgan — javob maqtov bo'ladi · Narx so'ralgan — javob taxmin bo'ladi · Javob savolda — odam shunchaki «ha» deydi | 4 | Uchinchi darvoza: siz gapirdingiz, u tasdiqladi. | 5 |
  | 4 | Birinchi «nega?»ga javob: «Ota-onalar kechqurun yozishadi». Keyin nima qilasiz? | Og'riq topildi deb hisoblab, keyingi mavzuga o'tasiz · G'oyangizni aytib, fikrini so'raysiz · Xotirjam yana «nega?» deb chuqurroq so'raysiz · Ota-onalarni qaysar deb yozuvga yozasiz | 3 | Haqiqiy og'riq ko'pincha uchinchi «nega?»da. | 9 |
  | 5 | Nega g'oya intervyu oxirigacha aytilmaydi? | Odam g'oyaga javob bera boshlaydi — maqtov keladi · G'oyani suhbatdosh yoki boshqalar o'g'irlab ketishi mumkin · Intervyu vaqti g'oyani aytishga yetmaydi · Odam g'oyani tushunmay, javob bermaydi | 1 | G'oya aytilgach suhbat sizning g'oyangizga ko'chadi. | 12 |
  | 6 | Mentor: «Yarim soat ketadi, darsga tayyorlanmay qoldim». Yozuvga qanday yozasiz? | «Vaqt yetishmaydi» — qisqa va aniq · «Yarim soat ketadi, darsga tayyorlanmay qoldim» · «Ota-onalar bilan muammo bor» — umumiy · «Mentor charchagan» — sizning o'z xulosangiz, uning gapi emas | 2 | So'zma-so'z: son va oqibat saqlanadi. | 10 |
  | 7 | AI'dan intervyu savollari so'raysiz. Eng to'g'ri yo'l? | Oddiy gap bilan so'rab, ro'yxatni tekshirmasdan darhol ishlatish · Uch qoidani topshiriqda yozib, baribir har savolni tekshirish · AI'ga emas, faqat kitobga ishonib, o'zingiz yozish · Savollarni AI'ga yozdirib, g'oyani ham ularga qo'shish | 2 | AI tez yozadi; tekshirish — sizning ishingiz. | 14 |
  | 8 | O'quvchi «Ishlatarmidingiz?» deb so'rab, «ha» javobini natija deb yozdi. Nima deysiz? | «Yaxshi, endi narxini ham so'rang» · «Do'stingizdan ham so'rang, ikki «ha» bo'ladi» · «Javobni yozuvdan o'chiring, intervyu kerak emas» · «Bu va'da; oxirgi marta nima qilganini so'rang» | 4 | Va'da yozuvga tushmaydi — voqea savoliga aylantiring. | 18 |
- `passed = ball ≥ 6 && trenajyor 5 fakt && amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: maqtov, voqea savoli, javob savolda, «nega?», g'oyani qachon aytish, so'zma-so'z, AI va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi intervyuda birinchi bo'lib uning kechagi kunini so'raysiz va o'quvchilarga ham shu tartibni o'rgatasiz.»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»
- Uzunlik (M48): KOD bosqichida `dev/javob-uzunlik.py` bilan tekshiriladi; to'g'ri javob yagona eng uzun ≤ 2, yagona eng qisqa ≤ 2.

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz** · tartib M13.
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni bir qarashda yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha rasm ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Mahsulotdan oldin intervyu: ==maqtov rost his==, lekin fakt emas**
   Ovoz: «Birinchi: mahsulotni qurishdan oldin intervyu qilinadi, chunki yopilgan startaplarning eng ko'p sababi — mahsulot hech kimga kerak bo'lmagani. Maqtov rost his, lekin u odam mahsulotni ishlatishini bildirmaydi.»
3. **Uch darvoza: ==uning hayoti, o'tgan zamon==, javob savolda emas**
   Ovoz: «Ikkinchi: har savol uch darvozadan o'tadi. U suhbatdoshning hayoti haqida, o'tgan zamonda bo'ladi va javobni o'zi aytmaydi.»
4. **Bo'sh savol — bo'sh javob: ==maqtov, va'da, taxmin, «ha»==**
   Ovoz: «Uchinchi: g'oya haqidagi savolga maqtov, kelajak haqidagisiga va'da, narx haqidagisiga taxmin, javobi ichidagi savolga «ha» keladi. Yozuvga faqat voqea savolining fakti tushadi.»
5. **Besh savol va ==«oxirgi marta»==, «odatda» emas**
   Ovoz: «To'rtinchi: besh savol har intervyuning tayanchi: oxirgi marta, eng qiyini, nega va nima bo'ldi, qanday hal qilishga urindi, nimasi to'g'ri kelmadi. Odatda deb emas, oxirgi marta deb so'rang.»
6. **Chuqurroq: ==«nega?», pauza, so'zma-so'z==; AI savollari ham darvozadan o'tadi**
   Ovoz: «Beshinchi: haqiqiy og'riq ko'pincha uchinchi «nega?»dan keyin chiqadi. Uch soniya kuting va so'zma-so'z yozing. AI yozgan savollarni ham uch darvozadan o'tkazing.»
7. **Sinf: o'quvchi so'zi — ==«muammo», «voqea»==; javobni aytmang**
   Ovoz: «Oltinchi: sinfda o'quvchi so'zlarini ishlating: muammo va voqea. O'quvchi bo'sh savol yozsa, to'g'risini aytmang, qaysi darvozadan o'tolmadi, deb so'rang.»
8. **==Uyga vazifa==: uchta haqiqiy intervyu, har biridan uchta so'zma-so'z gap va hukm**
   Ovoz: «Uyga vazifa: o'z rejangiz bo'yicha uchta haqiqiy intervyu o'tkazing, har biri o'n besh-yigirma daqiqa. G'oyani oxirigacha aytmang. Har biridan kamida uchta gapni so'zma-so'z yozing va og'riq haqida xulosa yozing. Mahsulot md fayliga yozib, linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: uch qoida, bo'sh savollar jadvali, besh savol, «nega?» zanjiri, AI topshirig'i va sinfga tayyorgarlik. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band (har band rasmning bir qismini yoritadi):
  1. Mahsulotdan oldin intervyu: yopilgan startaplarning eng ko'p sababi — mahsulot kerak bo'lmagan (CB Insights, 2014, 42 %). Maqtov — rost his, lekin fakt emas.
  2. Uch qoida — uch darvoza: uning hayoti, g'oyangiz emas · o'tgan zamon · u gapiradi, javob savolda emas.
  3. Bo'sh savol → bo'sh javob: g'oya → maqtov · kelajak → va'da · narx → taxmin · «…to'g'rimi?» → «ha». Voqea savoli → fakt → yozuv.
  4. Besh savol: oxirgi marta · eng qiyini · nega, nima bo'ldi · qanday hal qilishga urindi · nimasi to'g'ri kelmadi. «Odatda» emas — «oxirgi marta».
  5. Chuqurroq: «nega?» 3–5 marta · uch soniyalik pauza · so'zma-so'z; buzadi: gapni tugatish, javobni aytish, bahslashish, muloyim «ha». AI savollari ham uch darvozadan o'tadi.
  6. Sinf: 7-Modul 8-dars · 9-Modul 2-dars · 11-Modul 3-dars; o'quvchi so'zi — «muammo», «voqea»; javobni aytmang — «qaysi darvozadan o'tolmadi?»
- **Uyga vazifa** (M14, M30): «O'z intervyu rejangiz bo'yicha uchta haqiqiy intervyu o'tkazing, har biri o'n besh-yigirma daqiqa. G'oyani oxirigacha aytmang. Har intervyudan kamida uchta gapni so'zma-so'z yozing. Oxirida og'riq haqida xulosa yozing: tasdiqlandi, qisman yoki tasdiqlanmadi. Tasdiqlanmadi ham natija. Hammasini mahsulot md fayliga yozing, GitHub'ga chiqaring va linkni platformadagi uyga vazifaga qo'ying.»
  | # | Qadam | Qayerda | Kutilgan |
  |---|---|---|---|
  | 1 | 3 intervyu, 15–20 daqiqa, besh savol + «nega?» | og'riq egalari bilan | g'oya oxirigacha aytilmagan |
  | 2 | Har intervyudan ≥ 3 so'zma-so'z gap | `mahsulot.md` → `## Intervyular` (har intervyu: kim, sana, gaplar) | 9+ qo'shtirnoqli gap |
  | 3 | Hukm | `## Hukm`: tasdiqlandi · qisman · tasdiqlanmadi + bir gap sabab | bitta so'z + sabab |
  | 4 | Topshirish | `git add . && git commit -m "intervyular" && git push` → repo linki platformadagi uyga vazifaga | — |
  Vaqt: 1,5–2 soat (intervyular). Tekshiruvchi qaraydi: 3 intervyu · har birida ≥ 3 so'zma-so'z gap · savollarda g'oya va kelajak yo'q · hukm sababi bilan.
- **Eslatma (.md):** uch qoida · bo'sh savol → javob jadvali · besh savol · «nega?» zanjiri, pauza, so'zma-so'z · to'rt buzuvchi odat · AI topshirig'i (2-topshiriq qolipi) · sinfga tayyorgarlik (uch dars, so'zlar jadvali, olti xato) · o'z uyga vazifangiz · o'qish uchun: «The Mom Test» (Rob Fitzpatrick, 2013; ruschasi «Спроси маму») · Y Combinator ma'ruzasi «How to Talk to Users» (Eric Migicovsky).
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **JTBD — mahsulot qaysi ishga yollanadi** — intervyudagi faktlardan odam mahsulotni qaysi ishga «yollashi»ni topasiz».

---

## «KOD» — qurishda (GATE M dan keyin)
1. **Papka:** `src/mentor-kurs/pm-custdev/parts/` (`03-matn.gen.jsx` — generator, `04-yordam.jsx`, `04b-rasm.jsx` — darsning rasmi, `05…07-sNN.jsx` — ekranlar, `06b-ai.jsx`, `09-ru.gen.jsx`); yig'ish `dev/yig.sh` ga qator, `src/mentor-kurs/dev/main.jsx` ga kalit `pm-custdev`. Dars id: `mentor-pm-custdev-v1`. Eyebrow: «Mentor kursi · Mahsulot menejmenti».
2. **Yangi umumiy bo'lak `parts/02p-pm.jsx`** (texnik darslar yig'ilmaydi — `01–02` ga tegilmaydi): `DocCheck` (hujjat/ro'yxat, bitta satr bosiladi, `fixed` M2/M36), `FindAll` (hammasini topish, har topilganda almashtirish, lockHint), `Trainer` (qadam × 3 savol, tokchalar, yozuv, «nega?»), `Shelves`/`Gates` rasm primitivlari. Darsga xos rasm (`IntervyuMashina`) — `pm-custdev/parts/04b-rasm.jsx` (M51 texnik).
3. **Generator** `dev/pm-custdev-matn.py` — `08-PostgreSQL2` generatori nusxasi: `==…==`, `Demak:`, ⟨NAMUNA⟩ belgisi ekranda «namuna» yorlig'iga aylanadi, ⟨AI⟩ bo'lsa yig'ish to'xtaydi (AI natijasisiz qurilmaydi).
4. **`act`** (MD'da «Bosish: «…»» satri): 1-ekran — uchta savol kartasidan biri (`answerAsk(seg.id, i)`, to'g'ri javobsiz: tanlangani rasmda birinchi o'tadi); 12-ekran — «G'oyani aytish» tugmasi (`answerAsk(seg.id, 0)`).
5. **EN_PHRASES**: «The Mom Test», «How to Talk to Users», «customer development», «no market need» — ovozda inglizcha talaffuz.
6. **`practiceDone`**: trenajyor (5 fakt) + 16-ekran isboti; M60 — ekran turi `S.name` bilan aniqlanmaydi.
7. **O'lchov:** `sahna-olchov.mjs` / `sahna-qadam.mjs` 1280×720, 1600×900, 1920×1080 (UZ/RU) — trenajyor va «hammasini topish» birinchi navbatda (M61).

## Ochiq savollar ([GATE M])
1. **Hajm:** 20 ekran, ovoz ≈ 24 daqiqa, jami ≈ 1 soat — ma'qulmi?
2. **⟨NAMUNA⟩ gaplar:** mentorlar javobi kelguncha manbadagi gaplar ekranda «namuna» yorlig'i bilan turadi; javoblar kelgach almashtiriladi — ma'qulmi? (Mentorlarga savollar yuborildimi?)
3. **O'quvchi darslari nomi:** ekranda «7-Modul, 8-dars» (LMS raqami) + sarlavha; ichki kod (m5-08) faqat MD'da — ma'qulmi? (Texnik kursda «m4-06» yozilgan edi.)
4. **12-ekran** «Xato qilib ko'ramiz» — mentor «G'oyani aytish»ni o'zi bosadi, keyin 13-ekranda to'rt savolni topib tuzatadi — ma'qulmi?
5. **16-ekrandagi yordam tugmasi** — texnik darslardagidek «Boshqacha chiqdimi?» qolsinmi yoki bu darsda «Qiynalyapsizmi?»
6. **Uyga vazifa:** uchta haqiqiy intervyu (1,5–2 soat) — mentor uchun og'ir emasmi?
