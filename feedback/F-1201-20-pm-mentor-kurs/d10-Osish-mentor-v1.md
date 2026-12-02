# Mentor kursi · Mahsulot menejmenti · «O'sish: pul modeli, gipoteza, tajriba, OKR» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: Metrikalar → **shu** → Pitch va Demo Day (M31)
Manba: «PM для менторов» 5-dars, 3-qism + 2-qismdan CAC/LTV (`manba/matn/05-metrika-osish.txt`: «Две семьи метрик» (CAC, LTV, LTV > CAC ×3), «Гипотеза — это предложение с числом», A/B va Before/After, uch tuzoq, «OKR: цель — словами», «Пять моделей», 2-amaliyot).
**Sonlar:** gipoteza misoli (55 % → 70 %, «10 tadan 6 tasi») va OKR misoli (78 → 85 %, 55 → 70 %, 4 → 0) — manbadan aynan, manbada ham namuna. CAC/LTV — shartli birlikda (pul emas): xarajat 1 000 ÷ 10 kelgan = CAC 100; oylik chek 50 × 8 oy = LTV 400; LTV ÷ CAC = 4. Ikki narsani birdan o'zgartirish misoli: 55 → 72 % (shartli).
Rasm: **«Tajriba halqasi»** — gipoteza → tajriba → natija → xulosa aylanasi; markazida «oldin / keyin» ikki ustun.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | Metrikalar darsini o'tgan mentor: bosh raqam, voronka, eng teshik qadam. |
| Dars oxirida mentor | 1) besh pul modelini va «kim to'laydi»ni biladi; foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish · 2) CAC, LTV va LTV > CAC qoidasini tushuntiradi · 3) gipotezani son bilan yozadi · 4) A/B test va «oldin / keyin»dan o'z guruhiga mosini tanlaydi; uch tuzoqni biladi · 5) OKR yozadi: maqsad so'z bilan, natijalar son bilan, tashabbuslar alohida · 6) AI yozgan OKR'da tashabbusni natijadan ajratadi · 7) to'rt o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **10-Modul, 1-dars** «Bir oyda qaysi raqamni o'stirasiz?» (m8-01) · **10-Modul, 4-dars** «Ikki variantdan qaysi biri yaxshiroq ishlaydi?» (m8-04) · **13-Modul, 1-dars** «Bitta foydalanuvchi sizga qanchaga tushadi?» (m11-01) · **13-Modul, 2-dars** «Mahsulotingiz qanday pul topadi?» (m11-02) |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot · 5 tekshiruv · 8 savol · ovoz ≈ 17 daq |

---

## A. Darsning tayanchi
- **besh pul modeli** — obuna (muntazam to'lov: markaz, mashg'ulotlar) · tranzaksiya (har buyurtmadan foiz yoki qat'iy summa: ta'mirchi chaqirish, tushlik, marketpleys) · freemium (asosi bepul, qo'shimchasi pullik; koin va streyk — monetizatsiya emas, ushlab qolish) · B2B (tashkilot to'laydi: maktab, uy-joy xizmati, avtoservis) · reklama (foydalanuvchi ≠ mijoz; ehtiyot: mahsulot reklamachiga xizmat qila boshlaydi).
- **foydalanuvchi va to'lovchi** — bola va ota-ona kabi boshqa bo'lsa, mahsulotda ikki ish bor va ikkalasiga oldindan ko'rsatuvchi metrika kerak.
- **bitta foydalanuvchi iqtisodi** — CAC (jalb qilish narxi) = xarajat ÷ kelganlar; LTV (umrbod qiymat) = chek × muddat; mahsulot LTV > CAC bo'lganda yuradi, odatda uch barobar. Jalb qilish — qimmat va tashqi; ushlab qolish — arzon va sizniki.
- **gipoteza** — «Agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki [intervyudan sabab]».
- **A/B test** — yarmiga eski, yarmiga yangi; bitta farq, bitta metrika; har shoxda yuzlab odam va kamida ikki hafta. **Oldin / keyin** — ikki hafta eski, ikki hafta yangi; zaifroq (mavsum, tasodif), lekin «yordam berdi shekilli»dan yaxshi; 12 o'quvchili guruh uchun yagona yo'l.
- **uch tuzoq** — ikki narsani birdan o'zgartirish · uch kunda to'xtatish · besh kishidan xulosa.
- **OKR** — maqsad (Objective) so'z bilan; 2–4 natija (Key Results) son bilan: hozir → maqsad, hammasi oldindan ko'rsatuvchi; tashabbuslar alohida, natija emas; ufq — chorak, tekshiruv — har hafta 5 daqiqa. «Sonsiz maqsad — shior. Maqsadsiz son — hisobot.»

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: uch kunda farq ko'rindi — g'olib aniqmi? | Lesson + `act` | — |
| 2 | Besh pul modeli | Lesson (asosiy tushuncha) | 1 · Pul |
| 3 | Foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish | Lesson | 1 |
| 4 | Tekshiruv 1 — Haftalik hisobotda kim to'laydi | MCRetry | 1 |
| 5 | Bitta foydalanuvchi: CAC va LTV | Lesson | 2 · Bir foydalanuvchi |
| 6 | Tekshiruv 2 — mahsulot yuradimi | MCRetry | 2 |
| 7 | Gipoteza — son bilan gap | Lesson | 3 · Gipoteza |
| 8 | Amaliyot 1 — gipotezani bo'laklardan yig'ing | Zanjir yig'ish | 3 |
| 9 | A/B test va «oldin / keyin» | Lesson | 4 · Tajriba |
| 10 | Uch tuzoq | Lesson | 4 |
| 11 | Xato qilib ko'ramiz: ikki narsani birdan o'zgartiramiz | Lesson + `act` | 4 |
| 12 | Tekshiruv 3 — 12 o'quvchili guruh uchun qaysi usul | MCRetry | 4 |
| 13 | OKR: maqsad so'z bilan, natijalar son bilan | Lesson | 5 · OKR |
| 14 | Tekshiruv 4 — natija va tashabbusni ajrating | Saralash | 5 |
| 15 | AI yozgan OKR | Lesson | 6 · AI |
| 16 | Tekshiruv 5 — AI OKR'idagi tashabbus | satr bosiladi | 6 |
| 17 | Amaliyot 2 — kartangizda pul modeli, gipoteza va OKR | Practice | 6 |
| 18 | Sinfga tayyorgarlik: to'rt o'quvchi darsi, xatolar va savollar | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Yangi hisobot sarlavhasi uch kunda besh ota-onada yaxshi natija berdi. G'olib aniqmi?**
- Sahna: ikki ustun «eski sarlavha · yangi sarlavha» — yangisi baland (shartli: «3 kun · 5 ota-ona · ochish +20 %»); uchta tanlov kartasi: A «Yangisini darhol hammaga yoqamiz» · B «Yana ikki hafta kutamiz» · C «Yana bitta narsani ham o'zgartirib, kuchaytiramiz».
1. **Metrikalar darsida eng teshik qadamni topdingiz. ==Endi uni tuzatamiz va isbotlaymiz==**
   Ovoz: «Metrikalar darsida eng teshik qadamni topdingiz. Endi uni tuzatamiz va tuzatish yordam berganini isbotlaymiz. Bir misol: hisobot sarlavhasi o'zgartirildi va uch kunda besh ota-onada yaxshi natija chiqdi.»
2. **Ekranda uch yo'l bor. ==O'zingiz qaysi birini== tanlagan bo'lardingiz?**
   Ovoz: «Ekranda uch yo'l: yangisini darhol hammaga yoqish, yana ikki hafta kutish yoki yana bitta narsani o'zgartirib, kuchaytirish. Siz qaysi birini tanlaysiz? Bittasini bosing.»
   Bosish: «**Uch yo'ldan birini** bosing»
3. **Uch kun va besh kishi — ==g'olibni aytish uchun juda kam==; bu manbadagi tuzoqlar**
   Ovoz: «Ko'pchilik birinchi yoki uchinchisini tanlaydi. Lekin uch kun va besh kishi g'olibni aytish uchun juda kam, ikkinchi narsani qo'shish esa natijani chalkashtiradi. Bu manbadagi uchta tuzoq va bugun ularni aniq ko'rasiz.»
4. **Bugun yetti bosqich: ==pul, bir foydalanuvchi iqtisodi, gipoteza, tajriba, OKR==**
   Ovoz: «Dars yetti bosqichdan iborat. Avval mahsulot qanday pul topishi va bitta foydalanuvchi qanchaga tushishi. Keyin gipoteza, tajriba va uning tuzoqlari, so'ng OKR. Oxirida AI OKR'ini tekshirasiz va kartangizni to'ldirasiz.»
- Manba: tuzoq — reja sahifasi (10-dars «Uch kunda farq ko'rindi, g'olib aniq»); sonlar shartli.

---

## 2 · Besh pul modeli  ← `Lesson` (asosiy tushuncha)
- Kicker: `1-bosqich · Pul` · Sarlavha: **Mahsulot besh yo'l bilan pul topadi: obuna, tranzaksiya, freemium, B2B va reklama**
- Sahna: beshta karta, har birida chizilgan belgi (taqvim, savatcha, ochiq qulf, bino, e'lon taxtasi) va misollar; har segmentda bir-ikki karta yonadi.
1. **Metrikalar darsida dedik: ==har mahsulot pul topishi kerak==. Qanday yo'llar bilan?**
   Ovoz: «Metrikalar darsida har mahsulot pul topishi kerak, degan edik. Endi qanday yo'llar bilan. Manba beshta modelni ko'rsatadi.»
2. **Obuna — ==muntazam to'lov==; tranzaksiya — ==har buyurtmadan== foiz yoki summa**
   Ovoz: «Birinchisi obuna: odam muntazam to'laydi, masalan o'quv markazi yoki sport mashg'ulotlari. Ikkinchisi tranzaksiya: har buyurtmadan foiz yoki qat'iy summa, masalan ta'mirchi chaqirish, tushlik yetkazish yoki marketpleys.» · obuna, tranzaksiya
3. **Freemium — ==asosi bepul==; B2B — ==tashkilot to'laydi==; reklama — foydalanuvchi mijoz emas**
   Ovoz: «Uchinchisi freemium: asosi bepul, qo'shimchasi pullik. Diqqat: koin va streyk monetizatsiya emas, ushlab qolish. To'rtinchisi B2B: tashkilot to'laydi, masalan maktab yoki avtoservis. Beshinchisi reklama: foydalanuvchi mijoz emas, ehtiyot bo'ling, mahsulot reklamachiga xizmat qila boshlaydi.» · freemium, B2B, reklama
4. **Xulosa: model — ==«kim to'laydi?»== degan savolga javob**
   Ovoz: «Xulosa: pul modeli kim to'laydi degan savolga javob. Har mahsulot uchun shu savoldan boshlang. Javob ba'zan kutilmagan bo'ladi, keyingi ekranda shuni ko'ramiz.»
- Manba: 5-manba «Пять моделей — и ваши продукты» (misollar va izohlar aynan; «Коины и страйк — не монетизация, а удержание»; «Пользователь ≠ клиент»).

## 3 · Foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish  ← `Lesson`
- Kicker: `1-bosqich · Pul` · Sarlavha: **Foydalanuvchi va to'lovchi boshqa odam bo'lsa, mahsulotda ikki ish bor — ikkalasiga ham son kerak**
- Sahna: ikki odam belgisi (bola · ota-ona) — «ishlatadi / to'laydi»; har birining ishi va oldindan ko'rsatuvchi soni; 3-segmentda Haftalik hisobot: uch rol — mentor (ishlatadi), ota-ona (oladi), markaz (to'laydi).
1. **Markazda ==bola ishlatadi, ota-ona to'laydi==. Bu ikki xil odam**
   Ovoz: «O'quv markazida bola darsda o'tiradi, ota-ona esa to'laydi. Bu ikki xil odam va ularning ishi ham ikki xil.»
2. **Ikki ish — ==ikki son==: bolaga qiziqish va tushunish, ota-onaga ko'rinadigan natija**
   Ovoz: «Bolaning ishi: qiziq va tushunarli bo'lsin. Ota-onaning ishi: farzandi o'sayotganini ko'rsin. Mahsulot ikkalasini bajarishi kerak va ikkalasiga oldindan ko'rsatuvchi son kerak: bolaga davomat, ota-onaga hisobotni ochish.»
3. **Haftalik hisobotda ==uch rol==: mentor ishlatadi, ota-ona oladi, markaz to'laydi**
   Ovoz: «Haftalik hisobotda esa uch rol bor. Mentor uni ishlatadi, ota-ona hisobotni oladi, to'laydigan esa markaz. Ota-ona hisobot uchun alohida pul to'lamaydi, lekin u o'qishni davom ettirgani uchun markaz pul oladi.»
4. **Xulosa: ==kim ishlatadi, kim to'laydi== — alohida yozing; har biriga o'z soni**
   Ovoz: «Xulosa: kim ishlatadi va kim to'laydi, ikkalasini alohida yozing va har biriga o'z oldindan ko'rsatuvchi sonini qo'ying. Kim to'laydi va nega bu muhim, degan savolga javob shu.»
- Manba: 5-manba («Если пользователь и плательщик — разные люди, как ребёнок и родитель, у продукта две работы и нужны опережающие метрики для обоих» — reja sahifasi bayoni); Haftalik hisobot rollari — `03-MISOL-IP.md`.

## 4 · Tekshiruv 1 — Haftalik hisobotda kim to'laydi  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 5`
- Sarlavha: **Haftalik hisobot: ota-ona alohida to'lamaydi. Mahsulot pulni qaysi yo'l bilan topadi?**
- Material (`above`): uch rol kartasi (mentor · ota-ona · markaz).
- Ovoz: «Modellarni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Haftalik hisobot uchun ota-ona alohida pul to'lamaydi. U pulni qaysi yo'l bilan topadi? Variantni tanlang.»
- Variantlar (to'g'risi — 2): 1 Reklama — hisobot ichiga boshqa kurslar e'loni qo'yiladi · 2 Ushlab qolish — ota-ona o'qishni davom ettiradi, markaz to'laydi · 3 Tranzaksiya — har ochilgan hisobot uchun ota-onadan kichik to'lov · 4 Freemium — hisobotning to'liq versiyasi ota-onaga pullik bo'ladi
- To'g'ri (ovoz): «To'g'ri. Hisobot o'zi pul olmaydi. Ota-ona farzandi o'sishini ko'radi, ishonadi va o'qishni davom ettiradi, markaz keyingi oyni oladi. To'lovchi markaz, foydalanuvchi mentor. Demak, pul to'g'ridan emas, ushlab qolish orqali ham keladi va buni son bilan ko'rsatish kerak.» · qisqa: «Ushlab qolish orqali: ota-ona davom ettiradi, markaz oladi.»
- Isbot (`after`): zanjir «hisobot ochildi → ota-ona ishondi → keyingi oy to'landi».
- Demak: «Pul to'g'ridan emas, ushlab qolish orqali ham keladi.»
- Xato izohlari: 1 — «Reklama ota-onaning ishonchini buzadi; mahsulot reklamachiga xizmat qiladi.» · 3 — «Har ochishga to'lov — ochishni kamaytiradi, ya'ni bosh raqamni.» · 4 — «Pullik to'liq hisobot — og'riq yechilmaydi, ota-ona yana mentorga yozadi.»
- Maslahat: «Hisobot ochilsa, markazga keyin nima bo'ladi?»

---

## 5 · Bitta foydalanuvchi: CAC va LTV  ← `Lesson`
- Kicker: `2-bosqich · Bir foydalanuvchi` · Sarlavha: **Mahsulot yuradi, agar bitta odam keltiradigan pul (LTV) uni jalb qilish narxidan (CAC) ko'p bo'lsa**
- Sahna: tarozi: chap pallada CAC «xarajat 1 000 ÷ 10 kelgan = 100», o'ng pallada LTV «oylik 50 × 8 oy = 400»; 3-segmentda «LTV ÷ CAC = 4» — yashil; ostida «shartli birlik». 4-segmentda ikki oila: jalb qilish (voronka, tashqi, qimmat) va ushlab qolish (qaytish, sizniki, arzon).
1. **Bitta foydalanuvchi ==qanchaga tushadi va qancha keltiradi==?**
   Ovoz: «Pul modeli tanlandi. Endi bitta foydalanuvchi iqtisodi: u bizga qanchaga tushadi va qancha keltiradi? Buni ikki son ko'rsatadi. Sonlar shartli birlikda.»
2. **CAC — ==jalb qilish narxi==: xarajat kelganlar soniga bo'linadi**
   Ovoz: «Birinchisi CAC, jalb qilish narxi. Reklama va sinov darslariga ming birlik sarflandi va o'n kishi keldi. Mingni o'nga bo'lamiz: bitta odam yuz birlikka tushdi.»
3. **LTV — ==umrbod qiymat==: oylik chek muddatga ko'paytiriladi; LTV CAC'dan ko'p bo'lsin**
   Ovoz: «Ikkinchisi LTV, odam qolgan vaqt davomida keltiradigan pul. Oylik chek ellik, o'rtacha sakkiz oy qoladi: to'rt yuz. LTV CAC'dan to'rt barobar ko'p. Odatda kamida uch barobar bo'lsa, mahsulot yuradi.»
4. **Xulosa: jalb qilish ==qimmat va tashqi==, ushlab qolish ==arzon va sizniki==**
   Ovoz: «Xulosa: LTV'ni oshirishning eng arzon yo'li odamni uzoqroq ushlab qolish. Jalb qilish qimmat va tashqi, marketingda yashaydi. Ushlab qolish arzon va sizniki: u mahsulotda va mentorning ishida yashaydi.»
- Manba: 5-manba «Две семьи метрик: привлечение и удержание» (CAC, LTV formulalari va «LTV > CAC, обычно ×3», «Привлечение — дорогое и внешнее. Удержание — дешёвое и ваше» aynan); sonlar — shartli birlik (biz).

## 6 · Tekshiruv 2 — mahsulot yuradimi  ← `MCRetry`
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 5`
- Sarlavha: **Xarajat 600 birlik, 4 kishi keldi; oylik chek 30, o'rtacha 5 oy. Mahsulot yuradimi?**
- Material (`above`): tarozi, sonlar bo'sh joyda.
- Ovoz: «Ikki sonni ko'rdingiz, hisoblab ko'ring. Ikkinchi tekshiruv. Xarajat olti yuz birlik, to'rt kishi keldi. Oylik chek o'ttiz, o'rtacha besh oy. Mahsulot yuradimi? Variantni tanlang.»
- Variantlar (to'g'risi — 4): 1 Ha — LTV 150, bu ancha katta son, demak yuradi · 2 Ha — CAC 150 va LTV 150, teng bo'lsa yetadi · 3 Bilib bo'lmaydi — buning uchun oylik tushum kerak · 4 Yo'q — CAC 150, LTV 150: uch barobar emas, teng
- To'g'ri (ovoz): «To'g'ri. Olti yuzni to'rtga bo'lsak, CAC bir yuz ellik. O'ttizni beshga ko'paytirsak, LTV ham bir yuz ellik. Bir odam qancha keltirsa, shuncha sarflanadi, foyda yo'q. Demak, mahsulotni ushlab qolish bilan uzaytiring yoki jalb qilishni arzonlashtiring.» · qisqa: «CAC 600 ÷ 4 = 150; LTV 30 × 5 = 150 — teng, yurmaydi.»
- Isbot (`after`): tarozi teng; ostida ikki yo'l: «muddat 5 → 10 oy» (LTV 300) yoki «CAC 150 → 75».
- Demak: «LTV CAC'dan kamida uch barobar ko'p bo'lsin; teng — foyda yo'q.»
- Xato izohlari: 1 — «LTV o'zi katta yoki kichik emas — CAC bilan solishtiriladi.» · 2 — «Teng bo'lsa — foyda nol, xarajat qoplanmaydi.» · 3 — «Ikkala son berilgan: hisoblasa bo'ladi.»
- Maslahat: «CAC = xarajat ÷ kelganlar; LTV = chek × oy. Ikkalasini solishtiring.»

---

## 7 · Gipoteza — son bilan gap  ← `Lesson`
- Kicker: `3-bosqich · Gipoteza` · Sarlavha: **Gipoteza — son bilan gap: «Agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki [intervyudan sabab]»**
- Sahna: rasm — tajriba halqasi; markazdagi «oldin / keyin» ustunlari: 55 % → 70 % (manbadagi misol); gipoteza kartasi to'rt rangli bo'lakda.
1. **Metrikani qanday siljitamiz? ==Avval gipoteza==, keyin tajriba**
   Ovoz: «Endi metrikani qanday siljitish. Avval gipoteza yoziladi, keyin tajriba bilan tekshiriladi. Ikkinchi darsda gipoteza, tajriba va xulosa siklini ko'rdingiz. Bugun gipotezani son bilan yozamiz.»
2. **Qolip: ==agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki==**
   Ovoz: «Qolip shunday: agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki va sabab. Sabab o'ylab topilmaydi, u intervyudan olinadi.»
3. **Manba misoli: ==uy vazifasini darsning boshida ko'rish== — 55 % dan 70 % ga**
   Ovoz: «Manbadagi misol: agar uy vazifasini darsning birinchi o'n daqiqasida ko'rib chiqsak, o'z vaqtida topshirish ellik besh foizdan yetmish foizga chiqadi, chunki o'n o'quvchidan oltitasi nima berilganini unutaman, darsdan oldin eslayman, degan.»
4. **Xulosa: ==to'rt bo'lak==: harakat, metrika, A dan B ga, sabab; birortasi yo'q — bu hali taxmin**
   Ovoz: «Xulosa: gipotezada to'rt bo'lak bor: harakat, metrika, A dan B ga o'zgarish va intervyudan sabab. Birortasi tushib qolsa, bu hali tekshiriladigan gipoteza emas, oddiy taxmin.»
- Manba: 5-manba «Гипотеза — это предложение с числом» (formula va misol aynan).

## 8 · Amaliyot 1 — gipotezani bo'laklardan yig'ing  ← Zanjir yig'ish
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **Haftalik hisobot gipotezasi: yettita bo'lakdan to'rttasini to'g'ri joyga qo'ying** · `lockHint`: «To'rt bo'lakni to'ldiring»
- Kartalar:
  | Karta | Joyi | Xato bo'lsa izoh |
  |---|---|---|
  | «Ish linkini hisobotning eng tepasiga chiqarsak» | Agar … qilsak | — |
  | «ish linkini bosganlar ulushi» | Metrika | — |
  | «25 % dan 40 % ga» (shartli) | A dan B ga | — |
  | «Metrikalar darsidagi voronkada ko'rildi → link qadami eng teshik edi» | chunki | — |
  | «hisobot chiroyliroq bo'ladi» | — | «Bu son emas va metrika emas.» |
  | «ko'p o'sadi» | — | «A va B son bilan bo'lsin.» |
  | «menimcha, shunday bo'lishi kerak» | — | «Sabab — ma'lumot yoki intervyudan, «menimcha» emas.» |
1. **Endi siz: Metrikalar darsidagi ==eng teshik qadam== uchun gipoteza yig'asiz**
   Ovoz: «Endi navbat sizga. Metrikalar darsida eng teshik qadam topildi: hisobotni ko'rganlarning faqat to'rtdan biri ish linkini bosgan. Shu qadam uchun gipotezani yig'ing. Pastda yettita bo'lak, to'rttasi to'g'ri.»
2. **Kartani bosing va joyini tanlang; ==«ko'p o'sadi»== va «menimcha» qaytadi**
   Ovoz: «Kartani bosing va joyini tanlang. Xato bo'lsa, karta sababi bilan qaytadi. Sonsiz o'zgarish va menimcha degan sabab gipotezaga kirmaydi.»
3. **To'rt bo'lak to'lmaguncha Davom ochilmaydi. ==Demak, gipoteza tekshiriladigan gap==**
   Ovoz: «To'rt bo'lak to'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz gipotezani tekshirib bo'ladigan gap qilib yozasiz: harakat, metrika, sonlar va sabab bilan.»
- Isbot: to'rt bo'lak (`practiceDone`). Sonlar shartli.

---

## 9 · A/B test va «oldin / keyin»  ← `Lesson`
- Kicker: `4-bosqich · Tajriba` · Sarlavha: **A/B test — yarmiga eski, yarmiga yangi; odam kam bo'lsa — «oldin / keyin»**
- Sahna: chapda A/B: odamlar ikki shoxga bo'linadi (har shoxda «yuzlab», kalendar «≥ 2 hafta»); o'ngda oldin/keyin: bitta guruh, vaqt chizig'i «2 hafta eski · 2 hafta yangi»; 3-segmentda 12 kishilik guruh belgisi.
1. **Gipoteza bor. Endi ==tajriba==: uni qanday tekshiramiz?**
   Ovoz: «Gipoteza tayyor. Endi tajriba. Ikki usul bor: AB test va oldin-keyin.»
2. **A/B: ==yarmiga eski, yarmiga yangi==; bitta farq, bitta metrika, yuzlab odam va ikki hafta**
   Ovoz: «AB testda odamlarning yarmi eski variantni, yarmi yangisini oladi. Bitta farq, bitta metrika. Lekin hajm kerak: har shoxda yuzlab odam va kamida ikki hafta. Aks holda farq tasodif bo'lishi mumkin.»
3. **Odam kam bo'lsa — ==oldin / keyin==: ikki hafta eski, ikki hafta yangi**
   Ovoz: «Odam kam bo'lsa, oldin-keyin usuli: ikki hafta eski usulda, ikki hafta yangi usulda, metrika bir xil. U AB'dan zaifroq: mavsum yoki tasodif ta'sir qiladi. Lekin yordam berdi shekilli degandan ancha yaxshi.»
4. **Xulosa: 12 o'quvchili guruhda ==yagona yo'l — oldin / keyin==**
   Ovoz: «Xulosa: o'n ikki o'quvchili guruh uchun AB test mumkin emas, odam juda kam. Sizning yo'lingiz oldin-keyin. O'quvchilaringiz AB testni o'ninchi modulda o'rganadi.»
- Manba: 5-manba («A/B-тест … Нужен объём: сотни людей на ветку и минимум две недели. Мало людей? Before / After … Для группы из 12 учеников — единственный способ»).

## 10 · Uch tuzoq  ← `Lesson`
- Kicker: `4-bosqich · Tajriba` · Sarlavha: **Tajribaning uch tuzog'i: ikki narsani birdan o'zgartirish, uch kunda to'xtatish, besh kishidan xulosa**
- Sahna: uch ogohlantirish kartasi, har biri kichik chizma bilan: ikki tutqich birdan · kalendarda 3 kun · beshta odam belgisi.
1. **Kirishdagi tanlovni eslang: ==uch kun, besh kishi va ikkinchi o'zgarish==**
   Ovoz: «Kirishdagi tanlovni eslang: uch kun, besh ota-ona va yana bir narsani o'zgartirish taklifi. Bu manbadagi uchta tuzoqning hammasi.»
2. **Birinchi: ==ikki narsani birdan== o'zgartirish — qaysi biri ishladi, bilinmaydi**
   Ovoz: «Birinchi tuzoq: ikki narsani birdan o'zgartirish. Natija o'zgaradi, lekin qaysi o'zgarish sababchi ekanini aytib bo'lmaydi. Buni hozir o'zingiz ko'rasiz.»
3. **Ikkinchi: ==uch kunda to'xtatish==; uchinchi: ==besh kishidan xulosa==**
   Ovoz: «Ikkinchi tuzoq: uch kunda to'xtatish. Birinchi kunlar odatda boshqacha, yangilik qiziq. Uchinchisi: besh kishidan xulosa. Beshta odamda yigirma foiz farq bitta odamning tasodifi bo'lishi mumkin.»
4. **Xulosa: ==bitta farq, yetarli vaqt, yetarli odam==; yetmasa — natijani «belgi» deng, «isbot» emas**
   Ovoz: «Xulosa: tajribada bitta farq, yetarli vaqt va yetarli odam bo'lsin. Yetmasa, natijani halol ayting: bu belgi, isbot emas, keyingi tajriba kerak.»
- Manba: 5-manba («ловушка: менять две вещи сразу · остановить через 3 дня · выводы по 5 пользователям»).

## 11 · Xato qilib ko'ramiz: ikki narsani birdan o'zgartiramiz  ← `Lesson` + `act`
- Kicker: `4-bosqich · Tajriba` · Sarlavha: **Ikki o'zgarish birdan: natija 72 % ga chiqdi, lekin qaysi biri ishlaganini hech kim aytolmaydi**
- Sahna: tajriba kartasi: «uy vazifasini darsning boshida ko'rib chiqish»; yonida «+ Chorshanba kuni eslatma ham qo'shish» tugmasi yonadi. Bosilgach: ikki tutqich birga; ustunlar 55 % → 72 % (shartli); ustiga ikki savol pufagi «darsdagi ko'rib chiqishmi? eslatmami?». 3-segmentda tuzatish: ikki tajriba ketma-ket — avval bittasi, keyin ikkinchisi.
0. **Natijani tezroq kuchaytirmoqchimiz: ==chorshanba eslatmasini ham qo'shing== va kuting**
   Ovoz: «Gipoteza: darsning boshida uy vazifasini ko'rib chiqish. Natijani kuchaytirmoqchimiz va bir vaqtda chorshanba kuni eslatma ham qo'shamiz. Eslatma qo'shish tugmasini bosing.»
   Bosish: «**«+ Chorshanba kuni eslatma ham qo'shish»** tugmasini bosing»
1. **Ikki hafta o'tdi: o'z vaqtida topshirish ==55 % dan 72 % ga== chiqdi**
   Ovoz: «Ikki narsani birdan o'zgartirdingiz. Ikki haftadan keyin o'z vaqtida topshirish ellik besh foizdan yetmish ikki foizga chiqdi. Sonlar shartli. Yaxshi natija. Lekin endi savol bering: buni nima qildi?»
2. **Darsdagi ko'rib chiqishmi yoki eslatma? ==Aytib bo'lmaydi==**
   Ovoz: «Darsdagi ko'rib chiqishmi yoki chorshanba eslatmasimi? Aytib bo'lmaydi. Balki faqat eslatma ishladi va darsning o'n daqiqasi behuda ketyapti. Keyingi guruhda nimani qoldirishni bilmaysiz.»
3. **Demak, ==bitta tajribada bitta farq==; tuzatish: avval biri, keyin ikkinchisi**
   Ovoz: «Demak, sabab bitta: ikki o'zgarish bir tajribaga tushdi. Tuzatish: avval ikki hafta faqat darsdagi ko'rib chiqish, keyin ikki hafta eslatma. Sekinroq, lekin har biri haqida aniq bilasiz.»
- Manba: reja sahifasi (10-dars «Xato qilib ko'ramiz»); tashabbuslar — 5-manba OKR misolidan («Разбор ДЗ в начале урока», «Напоминание в среду»); 72 % — shartli.

## 12 · Tekshiruv 3 — 12 o'quvchili guruh uchun qaysi usul  ← `MCRetry`
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 5`
- Sarlavha: **Guruhingizda 12 o'quvchi. Darsning boshida vazifani ko'rib chiqish ishlaydimi — qanday tekshirasiz?**
- Material (`above`): 12 kishilik guruh belgisi va gipoteza kartasi.
- Ovoz: «Tuzoqlarni ko'rdingiz, tekshirib olaylik. Uchinchi tekshiruv. Guruhingizda o'n ikki o'quvchi. Darsning boshida vazifani ko'rib chiqish ishlaydimi, qanday tekshirasiz? Variantni tanlang.»
- Variantlar (to'g'risi — 3): 1 A/B test — oltitasiga ko'rib chiqamiz, oltitasiga yo'q · 2 Bir hafta sinab, o'quvchilardan yoqdimi deb so'raymiz · 3 Ikki hafta eski usul, ikki hafta yangi, bitta metrika · 4 Uch kunlik natijaga qarab darhol qaror qilamiz
- To'g'ri (ovoz): «To'g'ri. O'n ikki kishi A/B uchun juda kam, oltita odamda farq tasodif bo'ladi. Oldin-keyin: ikki hafta eski, ikki hafta yangi, metrika bir xil, o'z vaqtida topshirish. Demak, kichik guruhda oldin-keyin va bitta metrika — eng halol yo'l.» · qisqa: «12 kishi — oldin / keyin, 2 + 2 hafta, bitta metrika.»
- Isbot (`after`): vaqt chizig'i 2 + 2 hafta va ikki ustun.
- Demak: «Kichik guruhda — oldin / keyin va bitta metrika.»
- Xato izohlari: 1 — «Oltitadan oltitaga — hajm yo'q, farq tasodif.» · 2 — «Yoqdimi — his; metrika kerak.» · 4 — «Uch kun — tuzoq №2.»
- Maslahat: «Guruhda nechta odam? A/B uchun nechta kerak edi?»

---

## 13 · OKR: maqsad so'z bilan, natijalar son bilan  ← `Lesson`
- Kicker: `5-bosqich · OKR` · Sarlavha: **OKR: bitta maqsad so'z bilan, 2–4 natija son bilan, tashabbuslar alohida**
- Sahna: OKR kartasi (manbadagi mentor misoli): O «Guruhim Demo Day'gacha to'liq tarkibda yetib boradi»; KR «Davomat 78 % → 85 %» · «O'z vaqtida vazifa 55 % → 70 %» · «Ketma-ket 3 darsni qoldirib, qo'ng'iroqsiz qolganlar: 4 → 0»; alohida quti «Tashabbuslar: darsning boshida vazifani ko'rib chiqish · 2-qoldirishdan keyin ota-onaga qo'ng'iroq · chorshanba eslatmasi»; 4-segmentda to'rt qoida.
1. **Gipotezalar ko'p. Ularni ==bir chorakka== qanday yig'amiz? OKR bilan**
   Ovoz: «Gipotezalar va tajribalar ko'p bo'ladi. Ularni bir chorakka yig'ish uchun OKR ishlatiladi: maqsad va asosiy natijalar. Manbadagi mentor misolini olamiz.»
2. **Maqsad — ==so'z bilan==: «Guruhim Demo Day'gacha to'liq tarkibda yetib boradi»**
   Ovoz: «Maqsad so'z bilan yoziladi va ilhom beradi: guruhim Demo Day'gacha to'liq tarkibda yetib boradi. Maqsadda son yo'q, u yo'nalish.»
3. **Natijalar — ==son bilan, hozir va maqsad==; tashabbuslar — alohida, natija emas**
   Ovoz: «Natijalar son bilan: davomat yetmish sakkizdan sakson besh foizga, o'z vaqtida vazifa ellik beshdan yetmishga, uch darsni ketma-ket qoldirib qo'ng'iroqsiz qolganlar to'rttadan nolga. Tashabbuslar alohida: darsning boshida ko'rib chiqish, ota-onaga qo'ng'iroq, eslatma. Ular natija emas.»
4. **Xulosa: ==sonsiz maqsad — shior, maqsadsiz son — hisobot==; tashabbus o'zgaradi, natija yo'q**
   Ovoz: «Xulosa: bitta maqsad, ikki-to'rtta natija, hammasi oldindan ko'rsatuvchi va hozir hamda maqsad bilan. Tashabbuslar o'zgarishi mumkin, natijalar o'zgarmaydi. Ufq chorak, tekshiruv har hafta besh daqiqa. Sonsiz maqsad shior, maqsadsiz son hisobot.»
- Manba: 5-manba «OKR: цель — словами, результаты — числами» (misol, to'rt qoida va yakuniy gap aynan).

## 14 · Tekshiruv 4 — natija va tashabbusni ajrating  ← Saralash (2 ustun)
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 5 — saralang` · Sarlavha: **Boshqa mentorning OKR qoralamasi: oltita qatorni «Natija» va «Tashabbus»ga ajrating**
- Shart (`task`): «Qoida: natija — metrika, hozir → maqsad; tashabbus — natijani siljitishi kerak bo'lgan ish. **Har qatorni o'z ustuniga qo'ying.**»
- Ovoz (`q`): «OKR qoidalarini ko'rdingiz, endi ajrating. To'rtinchi tekshiruv. Ekranda boshqa mentorning OKR qoralamasidan oltita qator. Har birini natija yoki tashabbus ustuniga qo'ying.»
- Kartalar:
  | Qator | Ustun |
  |---|---|
  | «Davomat 70 % → 85 %» | Natija |
  | «Har juma ota-onalarga hisobot yuborish» | Tashabbus |
  | «5+ kun faol bo'lmaganlar: 3 → 0» | Natija |
  | «Darsda Kahoot o'tkazish» | Tashabbus |
  | «Hisobotni ochgan ota-onalar 50 % → 75 %» | Natija |
  | «Qoldirgan o'quvchiga shaxsan yozish» | Tashabbus |
- To'g'ri (`ok`): «To'g'ri. Uchta son natija: davomat, faol bo'lmaganlar va hisobotni ochish, hammasi hozir va maqsad bilan. Hisobot yuborish, Kahoot va shaxsan yozish tashabbus: ular natijani siljitishi kerak. Demak, qatorda fe'l bo'lsa — tashabbus, son va o'q bo'lsa — natija.»
- Maslahat: «Qatorda son va «→» bormi yoki qilinadigan ish?»

---

## 15 · AI yozgan OKR  ← `Lesson`
- Kicker: `6-bosqich · AI` · Sarlavha: **AI'dan «guruh Demo Day'ga to'liq yetib borsin» maqsadi uchun OKR so'raymiz. Natijalar o'rnida tashabbus bormi?**
- Sahna: ikki ustun — topshiriqlar aynan, ostida AI OKR'lari; har KR yonida belgi «son → son» yoki «ish (tashabbus)» ⟨AI⟩.
- **1-topshiriq (aynan):** «Men o'quv markazida mentorman. Maqsadim: guruhim Demo Day'gacha to'liq tarkibda yetib borsin. Shu maqsad uchun OKR yozib ber.»
- **2-topshiriq (aynan):** «Men o'quv markazida mentorman, guruhimda 12 o'quvchi. Shu chorak uchun OKR yoz. Maqsad (so'z bilan): guruhim Demo Day'gacha to'liq tarkibda yetib boradi. 2–4 ta Key Result: har biri metrika, hozirgi qiymat → maqsad qiymat, hammasi oldindan ko'rsatuvchi (davomat, uy vazifasi, faollik kabi); pul yoki tushum emas. Tashabbuslarni alohida ro'yxatda yoz, ularni Key Result qilma.»
- AI: Gemini (foydalanuvchi yurgizadi) → `manba/okr-ai/`.
1. **Yangi bosqich: ==AI OKR yozadi==, siz natijani tashabbusdan ajratasiz**
   Ovoz: «Endi yangi bosqich. AI'dan guruh Demo Day'gacha to'liq yetib borsin degan maqsad uchun OKR so'raymiz. Sizning ishingiz: AI natija deb yozgan qatorlarda son bormi yoki ular tashabbusmi, tekshirish.»
2. **Birinchi topshiriq oddiy gap bilan: ==«OKR yozib ber»==**
   Ovoz: «Birinchi topshiriqda faqat maqsadni berdik va OKR yozib ber dedik. Ekranda Gemini javobi.» · ⟨AI⟩
3. **Ikkinchisida ==qoidalar==: hozir → maqsad, oldindan ko'rsatuvchi, tashabbus alohida**
   Ovoz: «Ikkinchi topshiriqda guruh hajmini va qoidalarni berdik: har natija hozir va maqsad bilan, oldindan ko'rsatuvchi, pul emas, tashabbuslar alohida.» · ⟨AI⟩
4. **Natija: ==⟨AI: nechta KR aslida tashabbus, nechtasi sonsiz⟩==**
   Ovoz: ⟨AI⟩
5. **Xulosa: AI OKR'ida ==har natijada son va o'q== bormi, tekshiring**
   Ovoz: ⟨AI — qolip: «Xulosa: AI OKR'i chiroyli ko'rinadi, lekin natijalar ko'pincha tashabbus yoki sonsiz bo'ladi. Har natijada son va hozirdan maqsadga o'q bormi, tekshiring.»⟩

## 16 · Tekshiruv 5 — AI OKR'idagi tashabbus  ← satr bosiladi
- Kicker: `Tekshiruv 5` · Eyebrow: `Tekshiruv · 5 / 5` · Sarlavha: **⟨AI⟩ Gemini «Key Result» deb yozgan qaysi qator aslida tashabbus? O'sha qatorni bosing**
- ⟨AI⟩; tashabbus bo'lmasa — «qaysi KR kechikuvchi metrika» yoki «qaysi KR'da hozirgi qiymat yo'q» tekshiruviga; hammasi to'g'ri bo'lsa — shunday aytiladi.

---

## 17 · Amaliyot 2 — kartangizda pul modeli, gipoteza va OKR  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Kartangizga: pul modeli va kim to'laydi, bitta gipoteza, OKR ikki natija bilan** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Pul | `mahsulot.md` → `## Pul`: besh modeldan biri; kim ishlatadi, kim to'laydi; to'g'ridan yoki ushlab qolish orqali | 2–3 qator |
  | 2 | Gipoteza | `## Gipoteza`: agar …, unda … metrikasi … dan … ga, chunki … + qanday tekshirasiz (A/B yoki oldin / keyin) | 2 qator |
  | 3 | OKR | `## OKR`: maqsad so'z bilan + 2 natija «hozir → maqsad»; pul natija emas | 3 qator |
  | 4 | Tashabbuslar | OKR ostida alohida: 2–3 tashabbus | 2–3 qator |
- Isbot: «Birinchi natijangiz (KR)» · placeholder: «metrika: hozir → maqsad» · KOD: `/\d+\s*%?\s*(→|->|dan)\s*\d+/`; xato: «Natija son bilan: hozirgi qiymat → maqsad (masalan «55 % → 70 %»).»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Hozirgi qiymatni bilmayman | Bir hafta o'lchang (Metrikalar darsi uyga vazifasi); hozircha «o'lchanmagan → maqsad» deb yozing |
  | Natija o'rniga ish yozilyapti | Fe'lni olib tashlang: bu ish nimani siljitadi? Shu son — natija |
  | Kim to'lashi noaniq | Foydalanuvchi va to'lovchini alohida yozing; markaz ichidagi mahsulotda — ushlab qolish orqali |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z mahsulotingiz: ==pul, gipoteza va OKR==**
   Ovoz: «Endi o'z mahsulotingiz uchun. Pul modeli va kim to'lashi, bitta gipoteza va ikki natijali OKR. Bular pitchingizda raqamlar bo'limi bo'ladi. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–2-qadam: ==kim to'laydi== va gipoteza son va sabab bilan**
   Ovoz: «Birinchi qadamda pul: modelni tanlang, kim ishlatadi va kim to'laydi. Ikkinchisida gipoteza: harakat, metrika, A dan B ga va intervyudan sabab, qanday tekshirishingiz bilan.»
3. **3–4-qadam: OKR — ==maqsad va ikki natija==; tashabbuslar alohida; isbot — birinchi natija**
   Ovoz: «Uchinchi qadamda OKR: maqsad so'z bilan va ikki natija hozirdan maqsadga. Pul natija emas, u kechikuvchi. To'rtinchisida tashabbuslar alohida ro'yxatda. Isbot maydoniga birinchi natijangizni yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin mahsulotingizning raqamlari pitchga tayyor.»

---

## 18 · Sinfga tayyorgarlik: to'rt o'quvchi darsi, xatolar va savollar  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `10-Modul 1- va 4-dars · 13-Modul 1- va 2-dars` · Sarlavha: **To'rt o'quvchi darsi: bir oylik raqam, A/B test, bir foydalanuvchi narxi va besh model**
- Xatolar: 1 OKR natijasiga ish yozadi → «Bu ish qaysi sonni siljitadi?» · 2 A/B'ni besh do'stida qiladi → «Nechta odam kerak edi?» · 3 Ikki narsani birdan o'zgartiradi → «Qaysi biri ishladi?» · 4 «Reklama bilan pul topamiz» → «Unda mijozingiz kim — foydalanuvchimi yoki reklamachi?»
- O'quvchi so'rasa: «Pul natija bo'la oladimi?» → Yo'q, u kech keladi; natija — oldindan ko'rsatuvchi son · «Gipotezam tasdiqlanmadi — yomonmi?» → Yo'q, bu natija: keyingi gipoteza aniqroq bo'ladi · «LTV'ni qanday bilaman, hali hech kim to'lamagan?» → Taxminiy son yozing va yoniga «taxmin» deb belgilang; birinchi to'lovlardan keyin yangilang.
1. **10-Modul, 1-dars: ==bir oyda qaysi raqamni o'stirasiz== — bosh raqam, OKR va birinchi tajriba**
   Ovoz: «Endi sinfga tayyorgarlik. O'ninchi modul, birinchi dars: bir oyda qaysi raqamni o'stirasiz. O'quvchi bosh raqam, OKR va birinchi tajribani yozadi. Bugungi OKR qoidalari shu darsning asosi.»
2. **10-Modul, 4-dars: ==ikki variantdan qaysi biri yaxshiroq== — gipoteza va A/B test**
   Ovoz: «O'ninchi modul, to'rtinchi dars: ikki variantdan qaysi biri yaxshiroq ishlaydi. Gipoteza va AB test, B varianti shu darsda ishga tushadi. Uch tuzoqni, ayniqsa besh kishidan xulosani, o'quvchiga oldindan ayting.»
3. **13-Modul, 1–2-dars: ==bir foydalanuvchi narxi== va ==besh pul modeli==**
   Ovoz: «O'n uchinchi modul, birinchi dars: bitta foydalanuvchi sizga qanchaga tushadi, jalb qilish narxi va keltiradigan pul. Ikkinchi dars: mahsulotingiz qanday pul topadi, besh model. Bugungi CAC, LTV va kim to'laydi savoli.»
4. **Xulosa: to'rt savol bilan yordam bering: ==qaysi sonni siljitadi? nechta odam? qaysi biri ishladi? kim to'laydi?==**
   Ovoz: «Xulosa: sinfda to'rt xato ko'p chiqadi va to'rt savol yordam beradi: bu ish qaysi sonni siljitadi, nechta odam kerak edi, qaysi biri ishladi va kim to'laydi. Javobni o'zingiz aytmang.»
- Manba: App.jsx (m8-01 «bosh raqam, OKR va birinchi tajriba»; m8-04 «gipoteza va A/B test — B varianti bugun ishga tushadi»; m11-01 «jalb qilish narxi va foydalanuvchi keltiradigan pul»; m11-02 «besh model…»). LMS: slug m8/m11 → id 10/13.

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | Koin va streyk qaysi biri? | Freemium monetizatsiyasi — pullik qo'shimcha · Reklama modeli — homiylar to'laydi · Tranzaksiya — har vazifadan to'lov · Ushlab qolish — pul ular orqali keladi | 4 | Monetizatsiya emas. | 2 |
  | 2 | Bola ishlatadi, ota-ona to'laydi. Nima kerak? | Faqat ota-onaning soni — chunki pulni u to'laydi · Ikki ish va ikkalasiga oldindan ko'rsatuvchi son · Faqat bolaning soni — u ishlatadi · Bitta umumiy tushum soni yetarli | 2 | Ikki rol — ikki ish. | 3 |
  | 3 | CAC 200, LTV 400. Mahsulot yuradimi? | Ha — LTV CAC'dan katta, bu yetarli · Ha — har odam ikki barobar ko'proq beradi · Yetarli emas — odatda kamida uch barobar · Bilib bo'lmaydi — tushum kerak | 3 | ×3 qoidasi. | 5 |
  | 4 | Qaysi gap gipoteza? | Hisobotni chiroyliroq va rangliroq qilsak, hammasi yaxshi bo'ladi · Agar linkni tepaga chiqarsak, bosish 25 % dan 40 % ga, chunki … · Ota-onalarga hisobot yoqadi, menimcha · Link ko'proq bosilishi kerak | 2 | Harakat, metrika, A → B, sabab. | 7 |
  | 5 | 12 o'quvchili guruhda qaysi tajriba? | A/B — oltita va oltita · Bir haftada so'rovnoma · Uch kunlik natija bo'yicha qaror · Oldin / keyin — 2 + 2 hafta | 4 | Kichik guruh — oldin / keyin. | 9 |
  | 6 | Ikki narsa birdan o'zgardi, natija o'sdi. Muammo? | Qaysi biri ishlaganini aytib bo'lmaydi · Natija juda tez o'sdi, ishonib bo'lmaydi · O'quvchilar charchab qoladi · Hech qanday muammo yo'q | 1 | Bitta tajriba — bitta farq. | 11 |
  | 7 | Qaysi qator OKR natijasi (KR)? | Har juma hisobot yuborish · Darsda Kahoot o'tkazish · Davomat 70 % → 85 % · Qoldirganga shaxsan yozish | 3 | Son va o'q — natija. | 14 |
  | 8 | O'quvchi: «A/B testni 5 do'stimda qildim, B yutdi». Nima deysiz? | «Zo'r, B'ni hammaga qo'ying» · «Nechta odam kerak edi va qancha vaqt?» · «Yana besh do'stingizda takrorlab ko'ring» · «A/B shart emas» | 2 | Hajm va vaqt. | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: pul modellari, kim to'laydi, CAC va LTV, gipoteza, tajriba, OKR va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har o'zgarishni gipoteza deb yozasiz va uni bitta farq bilan, yetarli vaqt davomida tekshirasiz.»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni tajriba halqasi ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha tajriba halqasi ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Besh pul modeli va ==«kim to'laydi?»==; foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish**
   Ovoz: «Birinchi: obuna, tranzaksiya, freemium, B2B va reklama. Har mahsulot uchun kim to'laydi deb so'rang. Foydalanuvchi va to'lovchi boshqa bo'lsa, mahsulotda ikki ish bor.»
3. **Bitta foydalanuvchi: ==CAC va LTV==; LTV kamida uch barobar ko'p bo'lsin**
   Ovoz: «Ikkinchi: CAC — xarajat kelganlarga bo'linadi, LTV — chek muddatga ko'paytiriladi. LTV CAC'dan odatda uch barobar ko'p bo'lsin. Ushlab qolish arzon va sizniki.»
4. **Gipoteza — ==son bilan gap==: harakat, metrika, A dan B ga, sabab**
   Ovoz: «Uchinchi: gipotezada to'rt bo'lak bor: harakat, metrika, A dan B ga o'zgarish va intervyudan sabab. Birortasi bo'lmasa, bu hali taxmin.»
5. **Tajriba: ==AB test yoki oldin va keyin==; uch tuzoqdan saqlaning**
   Ovoz: «To'rtinchi: AB test uchun yuzlab odam va ikki hafta kerak. Kichik guruhda oldin va keyin usuli. Ikki narsani birdan o'zgartirmang, uch kunda to'xtatmang, besh kishidan xulosa chiqarmang.»
6. **OKR: ==maqsad so'z bilan, natijalar son bilan==, tashabbuslar alohida**
   Ovoz: «Beshinchi: OKR'da bitta maqsad so'z bilan, ikki-to'rtta natija son bilan, tashabbuslar alohida. Sonsiz maqsad shior, maqsadsiz son hisobot.»
7. **Sinf: to'rt savol — ==qaysi son? nechta odam? qaysi biri ishladi? kim to'laydi?==**
   Ovoz: «Oltinchi: sinfda to'rt savol bering: bu ish qaysi sonni siljitadi, nechta odam kerak edi, qaysi biri ishladi va kim to'laydi.»
8. **==Uyga vazifa==: gipotezani oldin va keyin usulida boshlash va OKR'ning birinchi tekshiruvi**
   Ovoz: «Uyga vazifa: gipotezangizni oldin va keyin usulida boshlang: ikki hafta eski usuldagi sonni yozing, keyin bitta o'zgarish kiriting. Guruhingiz OKR'ining birinchi haftalik tekshiruvini qiling va linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: besh model, CAC va LTV, gipoteza qolipi, tajribaning uch tuzog'i, OKR va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) besh pul modeli; «kim to'laydi?»; foydalanuvchi ≠ to'lovchi — ikki ish · 2) CAC = xarajat ÷ kelganlar; LTV = chek × muddat; LTV > CAC ×3; ushlab qolish — arzon va sizniki · 3) gipoteza: agar X — Y A dan B ga, chunki · 4) A/B — hajm va vaqt; kichik guruh — oldin / keyin; uch tuzoq · 5) OKR: maqsad so'z bilan, 2–4 natija son bilan, tashabbuslar alohida · 6) sinf: qaysi son? nechta odam? qaysi biri ishladi? kim to'laydi?
- **Uyga vazifa:** «Gipotezangizni oldin / keyin usulida boshlang: ikki hafta eski usuldagi sonni yozing, keyin bitta o'zgarishni kiriting. Guruhingiz uchun OKR'ning birinchi haftalik tekshiruvini qiling: uchta son — davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar — kasr bilan. Kartaga yozib, GitHub linkini platformadagi uyga vazifaga qo'ying.» Vaqt: 30–40 daqiqa + ikki hafta kuzatish.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **Pitch va Demo Day** — og'riqdan raqamlargacha yig'ilgan kartangizni uch daqiqalik hikoyaga aylantirish».

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **CAC/LTV sonlari** — shartli birlik (pul emas), real narxga o'xshab qolmasin.
2. **Gipoteza va OKR misollari** — manbadan aynan (manbaning o'zida namuna).
3. **Haftalik hisobot pul yo'li** — ushlab qolish orqali (markaz to'laydi); manbada bu mahsulot uchun yozilmagan — biz tanladik.
