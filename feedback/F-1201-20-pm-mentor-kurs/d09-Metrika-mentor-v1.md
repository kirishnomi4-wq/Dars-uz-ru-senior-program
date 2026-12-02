# Mentor kursi · Mahsulot menejmenti · «Metrikalar: bosh raqam, voronka, qaytish» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: PRD → **shu** → O'sish: pul modeli, gipoteza, tajriba, OKR (M31)
Manba: «PM для менторов» 5-dars, 1–2-qism (`manba/matn/05-metrika-osish.txt`: «Ловушка №4», «Каждый продукт должен зарабатывать», «Отстающие и опережающие», «North Star», «Три уровня», «Две семьи метрик», «Воронка», «Retention», 1-amaliyot). Manbadagi «12 kishidan bittasi» (imtihon) — ichki, darsga kirmaydi. CAC/LTV — O'sish darsida.
**Sonlar:** misol-ip — «Haftalik hisobot», hamma son **shartli** (ekranda «shartli misol» belgisi, M10). Manbadagi Uzum voronkasi va kogortasi (10 000 → … → 750; 100 → 40 → 30 → 28) ko'chirilmaydi; mantiq o'sha.
- Voronka (shartli, bir hafta): yuborildi **200** → ochildi **150** (75 %) → oxirigacha ko'rildi **120** (80 %) → ish linkini bosdi **30** (25 %); oxirigacha 30 ÷ 200 = **15 %**; eng katta yo'qotish — ko'rildi → link.
- Kogorta (shartli): sentyabrda hisobot ola boshlagan **100** oila; ochayotganlar 4-haftada **70**, 8-haftada **55**, 12-haftada **52** — polka 52.
- Amaliyot jadvali: 10 oila, 10 yuborildi, 7 ochildi → **70 %**.
Rasm: **«Voronka va polka»** — chapda to'rt pog'onali voronka (har pog'ona eni — son), o'ngda qaytish egri chizig'i; ostida bosh raqam kartasi.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | PRD darsini o'tgan mentor: PRD'ning «Qanday bilamiz» bloki hozircha qoralama. |
| Dars oxirida mentor | 1) metrikani maqsad va harakatdan ajratadi: kecha uchun qiymati aytiladi, surat, maxraj va davr bor · 2) kechikuvchi va oldindan ko'rsatuvchi metrikani ajratadi · 3) bosh raqam va uchta yordamchini tanlaydi · 4) voronkada konversiyani hisoblaydi va eng katta yo'qotishni topadi · 5) qaytish egri chizig'ini, kogorta va polkani o'qiydi · 6) AI hisoblagan foizlarni jadvaldan tekshiradi · 7) to'rt o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **7-Modul, 11-dars** «Botingiz yaxshi ishlayotganini qaysi raqam aytadi?» (m5-14) · **7-Modul, 12-dars** «Kecha kelgan odam bugun ham keldimi?» (m5-11) · **9-Modul, 6-dars** «Birinchi odam kirganda nimani ko'rasiz?» (m7-06) · **12-Modul, 8-dars** «Foydalanuvchilar qaysi qadamda to'xtab qolyapti?» (m10-08) |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot · 5 tekshiruv · 8 savol · ovoz ≈ 17 daq |

---

## A. Darsning tayanchi
- **tuzoq №4** — «Ishga tushdi. Ishlayaptimi?» — «Ha, shekilli». Sonsiz mahsulotda faqat his bor va his doim muallif tarafida.
- **metrika** — kecha uchun qiymatini aytish mumkin bo'lgan son: surat ÷ maxraj · davr. Maxrajsiz — sanagich; kecha qiymati yo'q — maqsad.
- **uch daraja** — maqsad (yo'nalish, sanalmaydi: «o'quvchilar faol») · metrika (son: «o'z vaqtida topshirilgan uy vazifalari: 64 % bu hafta») · harakat (sonni siljitishi kerak bo'lgan ish: «darsning boshida uy vazifasini ko'rib chiqish»).
- **pul topish** — mahsulot pul topishi kerak: to'g'ridan yoki ushlab qolish orqali (koin o'quvchiga hech narsa turmaydi, lekin u vazifa qiladi → qoladi → markaz keyingi oyni oladi).
- **kechikuvchi va oldindan ko'rsatuvchi** — pul, uzaytirish, bitiruvgacha yetish — kech keladi; davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar, darsdan qolgandan keyin qaytdimi — bugun ko'rinadi va mentor ularga ta'sir qiladi.
- **bosh raqam (North Star)** — qiymat yashaydigan bitta oldindan ko'rsatuvchi son (Airbnb — bron qilingan kechalar, Spotify — tinglangan daqiqalar); pul emas; ostida 3–5 yordamchi.
- **voronka** — qadam konversiyasi = keyingi ÷ oldingi; oxirigacha = oxirgi ÷ birinchi; eng teshik qadam tuzatiladi.
- **qaytish (retention)** — kogorta: bir vaqtda boshlaganlar guruhi; egri chiziq tushadi va polkaga chiqadi; polka balandligi — mahsulot qiymati; uni reklama emas, mahsulot va mentor ko'taradi. Churn — teskarisi: ketganlar ÷ bo'lganlar.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: ishga tushdi — ishlayaptimi? | Lesson + `act` | — |
| 2 | Tuzoq №4: his doim muallif tarafida | Lesson (asosiy tushuncha) | 1 · Metrika nima |
| 3 | Maqsad, metrika, harakat | Lesson | 1 |
| 4 | Xato qilib ko'ramiz: maxrajni olib tashlaymiz | Lesson + `act` | 1 |
| 5 | Tekshiruv 1 — oltita gapdan metrika emaslarini toping | Hammasini topish | 1 |
| 6 | Har mahsulot pul topishi kerak — lekin pul kech keladi | Lesson | 2 · Kech va oldindan |
| 7 | Kechikuvchi va oldindan ko'rsatuvchi | Lesson | 2 |
| 8 | Tekshiruv 2 — qaysi biri oldindan ko'rsatuvchi | MCRetry | 2 |
| 9 | Bosh raqam va uchta yordamchi | Lesson | 3 · Bosh raqam |
| 10 | Voronka: odamlar qayerda yo'qoladi | Lesson | 4 · Voronka |
| 11 | Amaliyot 1 — hodisalar jadvalidan konversiya | Hisob (jadval + isbot) | 4 |
| 12 | Tekshiruv 3 — eng katta yo'qotish qadami | satr bosiladi | 4 |
| 13 | Qaytish: kogorta va polka | Lesson | 5 · Qaytish |
| 14 | Tekshiruv 4 — polkani nima ko'taradi | MCRetry | 5 |
| 15 | AI hisoblagan foizlar: surati va maxraji qayerdan | Lesson | 6 · AI |
| 16 | Tekshiruv 5 — AI'ning noto'g'ri maxraji | satr bosiladi | 6 |
| 17 | Amaliyot 2 — kartangizda bosh raqam, voronka va o'lchov jadvali | Practice | 6 |
| 18 | Sinfga tayyorgarlik: to'rt o'quvchi darsi, xatolar va savollar | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Haftalik hisobot ikki haftadan beri ishlayapti. Ishlayaptimi? Javobingizni tanlang**
- Sahna: telefon ramkasida hisobot; uchta javob kartasi: A «Ha — ota-onalarga yoqdi» · B «Ko'p odam kirdi» · C «Hozircha bilmayman». 3-segmentda har kartaga savol: «Kechagi qiymati qancha?» — A va B ostida «?», C ostida «to'g'ri boshlanish».
1. **PRD bo'yicha birinchi qadam ishga tushdi. ==Endi asosiy savol==: ishlayaptimi?**
   Ovoz: «Oldingi darsda PRD yozdingiz va agent birinchi qadamni yig'di. Tasavvur qiling, haftalik hisobot ikki haftadan beri ishlayapti. Endi asosiy savol: u ishlayaptimi?»
2. **Uchta javob. ==O'zingiz shunday deysiz== deganini tanlang**
   Ovoz: «Ekranda uchta javob: ha, ota-onalarga yoqdi; ko'p odam kirdi; hozircha bilmayman. Rahbaringiz so'rasa, qaysi birini aytgan bo'lardingiz? Bittasini bosing.»
   Bosish: «**Uchta javobdan birini** bosing»
3. **Har javobga bitta savol: ==kechagi qiymati qancha?==**
   Ovoz: «Endi har javobga bitta savol beramiz: kechagi qiymati qancha? Yoqdi degan gapning kechagi qiymati yo'q. Ko'p odam ham qancha ekanini aytmaydi. Bilmayman esa halol boshlanish: bugun shuni bilishni o'rganamiz.»
4. **Bugun yetti bosqich: ==metrika, bosh raqam, voronka, qaytish==, AI va kartangiz**
   Ovoz: «Dars yetti bosqichdan iborat. Avval metrika nimaligi va uning uch darajasi, keyin kechikuvchi va oldindan ko'rsatuvchi sonlar. Bosh raqamni tanlaymiz, voronkada odamlar qayerda yo'qolishini va ular qaytadimi, ko'ramiz. Oxirida AI hisobini tekshirasiz va kartangizni to'ldirasiz.»
- Manba: 5-manba «Ловушка №4 · «Запустили. Работает?» — «Ну… вроде да»»; tuzoq — reja sahifasi (9-dars).

## 2 · Tuzoq №4: his doim muallif tarafida  ← `Lesson` (asosiy tushuncha)
- Kicker: `1-bosqich · Metrika nima` · Sarlavha: **Metrika — kecha uchun qiymatini aytish mumkin bo'lgan son; qolgani maqsad va istak**
- Sahna: chapda «his» pufagi «yaxshi ishlayapti shekilli» (muallif tomonida tarozi), o'ngda son kartasi «Kecha: ochilgan hisobotlar 150 ÷ 200 = 75 % (shartli)». 3-segmentda kasr kartasi: surat · maxraj · davr.
1. **Kursdagi ==to'rtinchi tuzoq==: u mahsulot ishga tushgandan keyin keladi**
   Ovoz: «Bu kursning to'rtinchi tuzog'i va u ishga tushgandan keyin keladi. Ishlayaptimi, degan savolga ko'pincha ha, shekilli, deb javob berishadi. Sonsiz mahsulotda faqat his bor.»
2. **His ==doim muallif tarafida==: o'z mahsulotingiz yaxshi ishlayotgandek tuyuladi**
   Ovoz: «Muammo shundaki, his doim muallif tarafida. O'z mahsulotingiz har doim yaxshi ishlayotgandek tuyuladi: siz uni yaxshi ko'rasiz va ishlatayotgan bir-ikki odamni eslaysiz. Ishlatmaganlarni esa ko'rmaysiz.»
3. **Metrika — ==kasr==: surat, maxraj va davr; kechagi qiymati aytiladi**
   Ovoz: «Metrika bu kecha uchun qiymatini aytish mumkin bo'lgan son. U kasr: surat, maxraj va davr. Masalan, kecha yuborilgan ikki yuz hisobotdan bir yuz ellik tasi ochildi, yetmish besh foiz. Bu son shartli misol.»
4. **Xulosa: «ishlayaptimi?»ga ==his bilan emas, kechagi son bilan== javob beriladi**
   Ovoz: «Xulosa: ishlayaptimi degan savolga his bilan emas, kechagi son bilan javob beriladi. Kecha uchun qiymatini ayta olmasangiz, bu hali metrika emas. Bu son bilan maqsad va harakatni chalkashtirmaslik kerak, keyingi ekranda shuni ko'ramiz.»
- Manba: 5-manba («Без числа у продукта нет ответа … только ощущение. А ощущение всегда на стороне автора. Метрика — это число, которое вы можете назвать за вчера»).

## 3 · Maqsad, metrika, harakat  ← `Lesson`
- Kicker: `1-bosqich · Metrika nima` · Sarlavha: **Uch daraja: maqsad — yo'nalish, metrika — son, harakat — sonni siljitishi kerak bo'lgan ish**
- Sahna: uch qavatli karta: Maqsad «O'quvchilar faol» (sanab bo'lmaydi) → Metrika «O'z vaqtida topshirilgan uy vazifalari: 64 % bu hafta» (shartli) → Harakat «Darsning boshida uy vazifasini ko'rib chiqish»; 4-segmentda ikki test: «kecha qiymati?» va «maxraj?».
1. **Hamma chalkashtiradigan ==uchta daraja==: maqsad, metrika va harakat**
   Ovoz: «Metrika haqida eng ko'p chalkashlik shu yerda: uchta daraja bitta narsa deb o'ylanadi. Ular maqsad, metrika va harakat.»
2. **Maqsad — ==yo'nalish==: «o'quvchilar faol». Uni sanab bo'lmaydi**
   Ovoz: «Maqsad yo'nalish: o'quvchilar faol bo'lsin. U muhim, lekin sanalmaydi: kecha o'quvchilar qanchalik faol edi, deb so'rab bo'lmaydi.»
3. **Metrika — son, ==harakat== — uni siljitishi kerak bo'lgan ish**
   Ovoz: «Metrika son: bu hafta o'z vaqtida topshirilgan uy vazifalari oltmish to'rt foiz. U har hafta bir xil, bahssiz sanaladi. Harakat esa shu sonni siljitishi kerak bo'lgan ish: darsning boshida uy vazifasini ko'rib chiqish. Harakat aynan shu son bilan tekshiriladi.»
4. **Xulosa: ikki test — ==kecha qiymati bormi, maxraj bormi==; yo'q bo'lsa — maqsad yoki sanagich**
   Ovoz: «Xulosa: ikki test bor. Kecha uchun qiymatini ayta olasizmi? Yo'q bo'lsa, bu maqsad. Maxraj bormi? Yo'q bo'lsa, bu sanagich, metrika emas. Ikkinchi testni hozir o'zingiz buzib ko'rasiz.»
- Manba: 5-manba «Три уровня, которые все смешивают» (misollar aynan: «Ученики вовлечены», «ДЗ в срок: 64% за неделю», «Разбор ДЗ в начале урока»; «Тест на метрику…»).

## 4 · Xato qilib ko'ramiz: maxrajni olib tashlaymiz  ← `Lesson` + `act`
- Kicker: `1-bosqich · Metrika nima` · Sarlavha: **«40 ta uy vazifasi topshirildi» — maxrajsiz bu son yaxshimi yoki yomonmi, hech kim aytolmaydi**
- Sahna: kasr kartasi «40 ÷ 48 = 83 %»; maxraj yonida «✕ Maxrajni olib tashlash» tugmasi. Bosilgach: «40 ta» qoladi; yonida ikki guruh: «12 o'quvchi, 4 vazifa — 48 tadan 40» va «20 o'quvchi, 4 vazifa — 80 tadan 40»; ikkalasida ham «40». 3-segmentda maxraj qaytadi: 83 % va 50 %.
0. **Hisobotda «40 ta uy vazifasi topshirildi» deyiladi. ==Maxrajni olib tashlang==**
   Ovoz: «Ko'p hisobotda shunday gap bor: bu hafta qirqta uy vazifasi topshirildi. Ekranda u kasr bilan yozilgan. Maxraj yonidagi olib tashlash tugmasini bosing va nima qolishini ko'ring.»
   Bosish: «Maxraj yonidagi **«✕ Maxrajni olib tashlash»** tugmasini bosing»
1. **«40 ta» qoldi. Ikki guruhga qarang: ==bir xil son, butunlay boshqa holat==**
   Ovoz: «Qirqta qoldi. Endi ikki guruhga qarang. Birinchisida o'n ikki o'quvchi va to'rtta vazifa, qirqta yaxshi natija. Ikkinchisida yigirma o'quvchi, qirqta esa yarmi. Son bir xil, holat butunlay boshqa.»
2. **Maxrajsiz son ==yaxshimi yoki yomonmi==, aytib bo'lmaydi — bu sanagich**
   Ovoz: «Maxrajsiz son yaxshimi yoki yomonmi, hech kim aytolmaydi. Bu sanagich: u faqat o'sadi va doim yaxshi ko'rinadi. Shuning uchun hisobotlarda sanagichlar ko'p uchraydi.»
3. **Demak, ==maxraj qaytadi==: 48 dan 40 — 83 %, 80 dan 40 — 50 %**
   Ovoz: «Demak, sabab bitta: maxraj olib tashlandi. Tuzatish: maxraj qaytdi. Birinchi guruhda qirq sakkizdan qirq, sakson uch foiz. Ikkinchisida saksondan qirq, ellik foiz. Endi qaysi guruhga yordam kerakligi ko'rinadi.»
- Manba: reja sahifasi (9-dars «Xato qilib ko'ramiz»); 5-manba «Нет знаменателя — это счётчик, не метрика». Hisob: 40 ÷ 48 = 83,3 %, 40 ÷ 80 = 50 %.

## 5 · Tekshiruv 1 — oltita gapdan metrika emaslarini toping  ← Hammasini topish
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 5 — hammasini toping` · Sarlavha: **Oltita gapdan uchtasi metrika emas: maqsad yoki sanagich. Ularni toping** · `lockHint`: «Uchta gapni toping»
- Shart (`task`): «Qoida: metrika — surat ÷ maxraj · davr, kecha uchun qiymati aytiladi. **Metrika bo'lmaganlarini bosing** — ular metrikaga aylanadi.»
- Ovoz (`q`): «Endi o'zingiz toping. Birinchi tekshiruv. Ekranda oltita gap. Uchtasi metrika emas: maqsad yoki sanagich. Ularni bosing.»
- Ro'yxat:
  | # | Gap | Metrika emasmi | Aylanadi |
  |---|---|---|---|
  | 1 | «Darslarga qiziqish» | **ha** — maqsad | «Davomat: kelganlar ÷ kelishi kerak bo'lganlar · hafta» |
  | 2 | «O'z vaqtida topshirilgan uy vazifalari ÷ berilgan vazifalar · hafta» | yo'q | — |
  | 3 | «Ota-onalar mamnun» | **ha** — maqsad | «Haftalik hisobotni ochgan ota-onalar ÷ hisobot olganlar · hafta» |
  | 4 | «Jami 1 200 ta topshirilgan vazifa» | **ha** — sanagich | «Topshirilgan ÷ berilgan · hafta» |
  | 5 | «5+ kun faol bo'lmagan o'quvchilar ÷ guruhdagilar · bugun» | yo'q | — |
  | 6 | «Darsdan qolgandan keyin keyingi darsga kelganlar ÷ qolganlar · oy» | yo'q | — |
- To'g'ri (`ok`): «Uchalasini topdingiz. Qiziqish va mamnunlik maqsad, ularning kechagi qiymati yo'q. Jami ming ikki yuz esa sanagich, maxraji yo'q. Ular metrikaga aylandi: davomat, ochilgan hisobotlar ulushi va topshirilgan vazifalar ulushi. Demak, har gapni ikki testdan o'tkazing: kecha qiymati va maxraj.»
- Maslahat: «Har gapga ikki savol: kecha nechchi edi? Nimaga bo'linadi?»
- Manba: 5-manba («Так писали на экзамене … Так это становится метрикой» — mazmun; bizning misollar).

---

## 6 · Har mahsulot pul topishi kerak — lekin pul kech keladi  ← `Lesson`
- Kicker: `2-bosqich · Kech va oldindan` · Sarlavha: **Mahsulot pul topishi kerak — to'g'ridan yoki ushlab qolish orqali; lekin pul eng oxirida keladi**
- Sahna: zanjir: koin → o'quvchi vazifa qiladi → qoladi → markaz keyingi oyni oladi; 3-segmentda vaqt chizig'i: pul oy oxirida, o'zgartirish kech.
1. **Pul topmaydigan mahsulot — ==sevimli ish==: muallifning g'ayrati tugaguncha yashaydi**
   Ovoz: «Metrikadan oldin bitta qoida. Har mahsulot pul topishi kerak. Aks holda u sevimli ish: muallifning g'ayrati yoki birovning budjeti tugaguncha yashaydi, keyin foydasi bilan birga yopiladi.»
2. **Pul topish — bu ==foydalanuvchidan pul olish== emas: koin o'quvchiga hech narsa turmaydi**
   Ovoz: «Pul topish foydalanuvchidan pul olish degani emas. Koin o'quvchiga bir so'm ham turmaydi. Lekin u vazifa qiladi, o'quvchi qoladi va markaz keyingi oyni oladi. Pul ushlab qolish orqali keladi.»
3. **Har funksiyaga savol: ==to'g'ridan yoki ushlab qolish orqali== pulga qanday aylanadi?**
   Ovoz: «Shuning uchun har funksiyaga bitta savol: bu to'g'ridan yoki ushlab qolish orqali pulga qanday aylanadi? Javob bo'lmasa, funksiya keyin ro'yxatiga.»
4. **Xulosa: pulning ==yoqimsiz xususiyati== bor — u eng oxirida keladi**
   Ovoz: «Xulosa: mahsulot pul topishi kerak, lekin pulning yoqimsiz xususiyati bor: u eng oxirida keladi. Pul kelganda biror narsani o'zgartirishga kech bo'ladi. Keyingi ekranda bu nimani anglatishini ko'ramiz.»
- Manba: 5-manba «Каждый продукт должен зарабатывать» (aynan).

## 7 · Kechikuvchi va oldindan ko'rsatuvchi  ← `Lesson`
- Kicker: `2-bosqich · Kech va oldindan` · Sarlavha: **Pul — kechikuvchi metrika; boshqarish faqat oldindan ko'rsatuvchilar bilan mumkin**
- Sahna: ikki ustun: Kechikuvchi (oylik tushum · uzaytirish va to'lovlar · bitiruvgacha yetganlar · Demo Day bahosi) va Oldindan ko'rsatuvchi (shu haftalik davomat · o'z vaqtida vazifa · 5+ kun faol bo'lmaganlar · darsdan qolgach qaytdimi); 3-segmentda zanjir: «o'z vaqtida vazifa ↑ shu hafta → keyingi hafta keldi → ota-ona natijani ko'radi → bir oydan keyin uzaytirish».
1. **Kechikuvchi: ==tushum, uzaytirish, bitiruv== — natijani juda kech ko'rsatadi**
   Ovoz: «Kechikuvchi metrikalar natijani ko'rsatadi, lekin kech: oylik tushum, uzaytirish va to'lovlar, bitiruvgacha yetganlar. Ular bir oydan keyin keladi va o'zgartiradigan narsa qolmaydi: o'quvchi allaqachon ketgan.»
2. **Oldindan ko'rsatuvchi: ==davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar== — bugun ko'rinadi**
   Ovoz: «Oldindan ko'rsatuvchi metrikalar bugun ko'rinadi va ularga mentor ta'sir qiladi: shu haftalik davomat, o'z vaqtida topshirilgan vazifa, besh kundan ortiq faol bo'lmaganlar, darsdan qolgandan keyin qaytdimi.»
3. **Biri ikkinchisini tortadi: ==bu hafta vazifa → keyingi hafta keldi → uzaytirish==**
   Ovoz: «Ular bir-birini tortadi: bu hafta vazifani o'z vaqtida topshirdi, keyingi hafta darsga keldi, ota-ona natijani ko'rdi, bir oydan keyin uzaytirdi. Faqat pulga qarash orqa ko'zgu bilan mashina haydash bilan barobar.»
4. **Xulosa: boshqarish ==faqat oldindan ko'rsatuvchilar bilan==; mentorlar panelida ham ular birinchi**
   Ovoz: «Xulosa: boshqarish faqat oldindan ko'rsatuvchi sonlar bilan mumkin. Shuning uchun mentorlar guruh panelida birinchi bo'lib faollik, vazifalar va faollik pasayishi turadi. Bular siz har hafta ta'sir qiladigan sonlar.»
- Manba: 5-manba «Деньги — отстающая метрика. Управлять можно только опережающими» (ro'yxatlar va zanjir aynan).

## 8 · Tekshiruv 2 — qaysi biri oldindan ko'rsatuvchi  ← `MCRetry`
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 5`
- Sarlavha: **Haftalik hisobot uchun qaysi son oldindan ko'rsatuvchi — bugun ko'rinadi va unga ta'sir qilsa bo'ladi?**
- Material (`above`): to'rt son kartasi, belgisiz.
- Ovoz: «Ikki turni ko'rdingiz, tekshirib olaylik. Ikkinchi tekshiruv. Haftalik hisobot uchun to'rtta son. Qaysi biri oldindan ko'rsatuvchi? Variantni tanlang.»
- Variantlar (to'g'risi — 1): 1 Shu hafta hisobotni ochgan ota-onalar ÷ hisobot olganlar · 2 Keyingi oyga to'lagan oilalar ÷ hisobot olgan oilalar · 3 Bitiruvgacha yetgan o'quvchilar ÷ boshlagan o'quvchilar · 4 Markazning shu chorakdagi tushumi, so'mda, oldingi chorak bilan
- To'g'ri (ovoz): «To'g'ri. Hisobotni ochish shu haftaning o'zida ko'rinadi va unga ta'sir qilsa bo'ladi: vaqtni, kanalni, sarlavhani o'zgartirish mumkin. To'lov, bitiruv va tushum kechikuvchi: ular oylar o'tib keladi. Demak, mahsulotni bugun ko'rinadigan son bilan boshqaring.» · qisqa: «Hisobotni ochish — bu hafta ko'rinadi; qolganlari — oylar o'tib.»
- Isbot (`after`): zanjir: «hisobot ochildi (bu hafta) → ota-ona natijani ko'rdi → keyingi oyga to'lov (oy oxiri)».
- Demak: «Mahsulotni bugun ko'rinadigan son bilan boshqaring.»
- Xato izohlari: 2 — «To'lov oy oxirida — kechikuvchi.» · 3 — «Bitiruv — bir yildan ortiq.» · 4 — «Tushum — eng kech keladigan son.»
- Maslahat: «Qaysi son shu haftaning o'zida o'zgaradi?»

---

## 9 · Bosh raqam va uchta yordamchi  ← `Lesson`
- Kicker: `3-bosqich · Bosh raqam` · Sarlavha: **Bosh raqam — qiymat yashaydigan bitta son; pul emas; ostida uch-beshta yordamchi**
- Sahna: chapda misollar: Airbnb «bron qilingan kechalar», Spotify «tinglangan daqiqalar» (logotipsiz, chizilgan buyumlar: to'shak va naushnik); o'ngda «Haftalik hisobot» kartasi: bosh raqam «ochilgan hisobotlar ÷ yuborilganlar · hafta», yordamchilar «mentorga kechki shaxsiy xabarlar · hafta», «ish linkini bosganlar ÷ ochganlar · hafta», «mentor tuzatib yuborganlar ÷ hammasi · hafta».
1. **Oldindan ko'rsatuvchilar ko'p. ==Bittasi qolganlaridan muhimroq== — bosh raqam**
   Ovoz: «Oldindan ko'rsatuvchi sonlar ko'p. Ular orasida bittasi qolganlaridan muhimroq: foydalanuvchi uchun qiymat aynan shu sonda yashaydi. Uni bosh raqam, inglizcha North Star deyishadi.»
2. **Airbnb — ==bron qilingan kechalar==, Spotify — ==tinglangan daqiqalar==; hech birida tushum emas**
   Ovoz: «Airbnb'da bosh raqam bron qilingan kechalar, Spotify'da tinglangan daqiqalar. Hech birida tushum emas. Pul bosh raqamning natijasi: kechalar komissiya beradi, daqiqalar obuna beradi.»
3. **Haftalik hisobotning bosh raqami: ==ota-onalar ochgan hisobotlar ulushi==, haftasiga**
   Ovoz: «Haftalik hisobotda qiymat ota-ona hisobotni ochib, farzandi haftasini ko'rganda paydo bo'ladi. Demak, bosh raqam: ochilgan hisobotlar yuborilganlarga bo'linadi, haftasiga. Ostida uchta yordamchi: mentorga kechki xabarlar, ish linkini bosganlar va mentor tuzatib yuborganlari.»
4. **Xulosa: bosh raqam ==bitta, qiymat haqida, pul emas==; yordamchilar uni tushuntiradi**
   Ovoz: «Xulosa: bosh raqam bitta, u foydalanuvchi uchun qiymat haqida va biznes bilan birga o'sadi. Yordamchilar uni tushuntiradi: bosh raqam tushsa, qaysi qismda muammo ekanini ko'rsatadi. O'quvchilaringiz buni yettinchi modulda o'rganadi.»
- Manba: 5-manba «North Star: число, в котором живёт ценность» (Airbnb, Spotify aynan; «одна · про ценность для пользователя, не про деньги · растёт вместе с бизнесом · 3–5 поддерживающих»). Manbadagi CoddyCamp nomzodi («за неделю пришли на все уроки и сдали ДЗ») — 18-ekranda o'quvchi savoliga javobda.

---

## 10 · Voronka: odamlar qayerda yo'qoladi  ← `Lesson`
- Kicker: `4-bosqich · Voronka` · Sarlavha: **Voronka: har qadamda kimdir yo'qoladi; eng teshik qadam tuzatiladi — hammasi emas**
- Sahna: rasm — voronka (shartli): Yuborildi 200 → Ochildi 150 (75 %) → Oxirigacha ko'rildi 120 (80 %) → Ish linkini bosdi 30 (25 %); oxirgi qadam qizil «eng katta yo'qotish — o'sish nuqtasi»; ostida «oxirigacha: 30 ÷ 200 = 15 %». Yorliq «shartli misol».
1. **Bosh raqam tushsa, ==qayerda yo'qolishini== qanday bilamiz? Voronka bilan**
   Ovoz: «Bosh raqam tushsa, odamlar qayerda yo'qolayotganini qanday bilamiz? Buning uchun voronka bor. Haftalik hisobotning voronkasi to'rt qadam. Sonlar shartli misol.»
2. **Qadam konversiyasi: ==keyingi ÷ oldingi==. Ikki yuzdan bir yuz ellik — 75 %**
   Ovoz: «Har qadamning konversiyasi keyingi son oldingisiga bo'linadi. Ikki yuz hisobot yuborildi, bir yuz ellik tasi ochildi, yetmish besh foiz. Ochilganlardan bir yuz yigirma tasi oxirigacha ko'rildi, sakson foiz.»
3. **Eng katta yo'qotish: ==ko'rildi → link==, yigirma besh foiz. Oxirigacha — o'n besh foiz**
   Ovoz: «Oxirigacha ko'rganlardan faqat o'ttiz kishi ish linkini bosdi, yigirma besh foiz. Bu eng katta yo'qotish. Butun voronka bo'yicha esa ikki yuzdan o'ttiz, o'n besh foiz.»
4. **Xulosa: ==eng teshik qadamni== tuzating: balki ish linki hisobotning eng pastida**
   Ovoz: «Xulosa: hamma qadamni birdan tuzatmang, eng teshigini tuzating. Bizda bu ish linki: balki u hisobotning eng pastida va ko'rinmaydi. Sizning guruhingizda ham voronka bor: darsga keldi, amaliyotni boshladi, vazifani ochdi, topshirdi, o'z vaqtida topshirdi.»
- Manba: 5-manba «Воронка: где теряются люди» (formula va «чинят не всё сразу, а самый дырявый шаг»; guruh voronkasi aynan); sonlar — bizning shartli misol (200 → 150 → 120 → 30).

## 11 · Amaliyot 1 — hodisalar jadvalidan konversiya  ← Hisob (jadval + isbot)
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **O'nta oilaning hodisalar jadvali: «ochildi» qadamining konversiyasini hisoblang** · `lockHint`: «Konversiyani hisoblab yozing»
- Sahna: jadval «sana · oila · hodisa» (shartli): 10 ta «yuborildi», 7 ta «ochildi» (oilalar 1, 2, 3, 5, 6, 8, 10), 3 ta «ish linki» (2, 5, 8); hodisalarni saralash tugmasi (oila bo'yicha / hodisa bo'yicha); isbot maydoni «Ochildi ÷ yuborildi, foizda».
1. **Endi siz: haqiqiy ishda son ==hodisalar jadvalidan== hisoblanadi**
   Ovoz: «Endi o'zingiz hisoblaysiz. Haqiqiy ishda sonlar tayyor kelmaydi, ular hodisalar jadvalidan hisoblanadi: sana, kim va nima qildi. Ekranda o'nta oilaning bir haftalik jadvali, shartli misol.»
2. **Ochilganlarni sanang va ==yuborilganlarga bo'ling==; natijani foizda yozing**
   Ovoz: «Yuborildi hodisalarini va ochildi hodisalarini sanang. Ochilganlarni yuborilganlarga bo'ling va natijani foizda isbot maydoniga yozing. Saralash tugmasi sanashni osonlashtiradi.»
3. **Foiz to'g'ri bo'lmaguncha Davom ochilmaydi. ==Demak, sonni o'zingiz jadvaldan chiqarasiz==**
   Ovoz: «Foiz to'g'ri bo'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz konversiyani o'zingiz jadvaldan hisoblaysiz va surati hamda maxraji qayerdan kelganini bilasiz.»
- Isbot: KOD `/^\s*70\s*%?\s*$/`; xato: «Ochildi hodisalari soni ÷ yuborildi hodisalari soni × 100.»

## 12 · Tekshiruv 3 — eng katta yo'qotish qadami  ← satr bosiladi
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 5 — qaysi qadam?` · Sarlavha: **Guruh voronkasi: qaysi qadamda eng ko'p o'quvchi yo'qoladi? O'sha qadamni bosing**
- Shart (`task`): «Qoida: qadam konversiyasi = keyingi ÷ oldingi; eng kichigi — eng katta yo'qotish. **O'sha qadamni bosing.**»
- Ovoz (`q`): «Voronkani ko'rdingiz, endi tekshiring. Uchinchi tekshiruv. Ekranda guruh voronkasi, besh qadam. Qaysi qadamda eng ko'p o'quvchi yo'qoladi? O'sha qadamni bosing.»
- Ro'yxat (shartli, bir hafta, guruh 12 o'quvchi):
  1. Darsga keldi — 12
  2. Amaliyotni boshladi — 11 (92 %)
  3. Uy vazifasini ochdi — 10 (91 %)
  4. **Topshirdi — 5 (50 %)** ← eng katta yo'qotish
  5. O'z vaqtida topshirdi — 4 (80 %)
- Tuzatilgan (`fixed`): 4-qatorga izoh «ochgan, lekin topshirmagan — vazifada qotib qolishmoqda? → «Yordam» tugmasi (5-dars)».
- To'g'ri (ovoz, `ok`): «To'g'ri. Vazifani ochgan o'ntadan faqat beshtasi topshirdi, ellik foiz. Boshqa qadamlar sakson foizdan yuqori. O'quvchilar vazifani ochadi, lekin qotib qoladi. Demak, eng kichik konversiyali qadamni toping va ishni o'sha yerdan boshlang.»
- Qisqa (`okShort`): «Ochdi → topshirdi: 10 dan 5, 50 % — eng kichik.»
- Maslahat (`hint`): «Har qadamni oldingisiga bo'ling: qaysi foiz eng kichik?»
- Xato bosilsa: 2 — «11 ÷ 12 = 92 % — yo'qotish kam.» · 3 — «10 ÷ 11 = 91 %.» · 5 — «4 ÷ 5 = 80 %.» · 1 — «Bu birinchi qadam, konversiyasi yo'q.»

---

## 13 · Qaytish: kogorta va polka  ← `Lesson`
- Kicker: `5-bosqich · Qaytish` · Sarlavha: **Qaytish egri chizig'i tushadi va polkaga chiqadi: polka balandligi — mahsulot qiymati**
- Sahna: rasm — egri chiziq (shartli): 100 → 4-hafta 70 → 8-hafta 55 → 12-hafta 52 (polka); 3-segmentda lug'at kartasi: DAU/WAU/MAU · D1/D7/D30 · churn; 4-segmentda guruh varianti: «haftalik qaytish = bu hafta kelganlar ÷ o'tgan hafta kelganlar».
1. **Voronka — ==bir marta== o'tish. Odam ==qaytadimi==? Buni qaytish ko'rsatadi**
   Ovoz: «Voronka bir marta o'tishni ko'rsatadi. Lekin mahsulot uchun muhimroq savol: odam qaytadimi? Buni qaytish, inglizcha retention ko'rsatadi.»
2. **Kogorta: ==bir vaqtda boshlaganlar==. Sentyabrda yuz oila — o'n ikki haftadan keyin ellik ikki**
   Ovoz: «Qaytish kogorta bilan o'lchanadi, ya'ni bir vaqtda boshlaganlar guruhi bilan. Sentyabrda yuz oila hisobot ola boshladi. To'rt haftadan keyin yetmishtasi hali ochadi, sakkiz haftada ellik besh, o'n ikki haftada ellik ikki. Sonlar shartli.»
3. **Egri chiziq tushadi va ==polkaga chiqadi==: polka — qolganlar**
   Ovoz: «Egri chiziq avval tushadi, keyin polkaga chiqadi: ellik besh, ellik ikki. Polka mahsulotda qolganlar. Polka balandligi mahsulot qiymati. Ketganlar ulushi churn deyiladi.»
4. **Xulosa: polkani ==reklama emas, mahsulot va mentor== ko'taradi; guruhda — haftalik qaytish**
   Ovoz: «Xulosa: polkani reklama emas, mahsulot va mentor ko'taradi. Sizning guruhingizda qaytish shunday o'lchanadi: bu hafta kelganlar o'tgan hafta kelganlarga bo'linadi. Darsdan qolgandan keyin qaytdimi, bu sizning eng muhim qaytish soningiz.»
- Manba: 5-manba «Retention: вернулся ли человек» (mantiq, lug'at va guruh varianti aynan: «Retention недели = пришли на этой ÷ пришли на прошлой. Ваш D7 — вернулся ли ученик после пропуска»); sonlar — bizning shartli kogorta.

## 14 · Tekshiruv 4 — polkani nima ko'taradi  ← `MCRetry`
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 5`
- Sarlavha: **Hisobotning polkasi 52 da. Uni ko'tarish uchun eng to'g'ri qadam qaysi?**
- Material (`above`): egri chiziq, polka 52.
- Ovoz: «Polkani ko'rdingiz, tekshirib olaylik. To'rtinchi tekshiruv. Hisobotning polkasi ellik ikkida. Uni ko'tarish uchun eng to'g'ri qadam qaysi? Variantni tanlang.»
- Variantlar (to'g'risi — 3): 1 Yangi oilalarni ko'proq jalb qilish uchun katta reklama kampaniyasi berish · 2 Hisobotni har kuni yuborib, ota-onaga ko'proq eslatish · 3 Ketgan oilalardan sababini so'rab, hisobot qiymatini tuzatish · 4 Polkani yashirib, faqat birinchi haftani ko'rsatish
- To'g'ri (ovoz): «To'g'ri. Polka qolganlar haqida, uni yangi odamlar ko'tarmaydi. Ketganlardan nega ketganini so'rash va hisobotni qimmatliroq qilish kerak, masalan ish linkini tepaga chiqarish. Demak, polkani mahsulot qiymati ko'taradi, reklama emas.» · qisqa: «Polka — qolganlar; ketganlardan so'rab, qiymatni tuzatamiz.»
- Isbot (`after`): egri chiziq ikkinchi kogorta bilan (qiymat tuzatilgach) — polka yuqoriroq (shartli, raqamsiz).
- Demak: «Polkani mahsulot qiymati ko'taradi, reklama emas.»
- Xato izohlari: 1 — «Reklama yangi odam olib keladi, polkani emas.» · 2 — «Ko'p eslatma — ko'pincha ko'proq ketish.» · 4 — «Bu o'zingizni aldash.»
- Maslahat: «Polka kimlar haqida — kelganlarmi yoki qolganlarmi?»

---

## 15 · AI hisoblagan foizlar: surati va maxraji qayerdan  ← `Lesson`
- Kicker: `6-bosqich · AI` · Sarlavha: **Hodisalar jadvali ikki AI'ga: konversiyani hisoblash so'raladi. Har foizning surati va maxrajini jadvaldan tekshiramiz**
- Sahna: chapda jadval (20 qator, shartli), o'ngda AI javoblari; har foiz yonida «surat ✓/✗ · maxraj ✓/✗» ⟨AI⟩.
- **1-topshiriq (aynan):** «Mana hodisalar jadvali: [jadval]. Konversiyani hisoblab ber.»
- **2-topshiriq (aynan):** «Mana hodisalar jadvali: [jadval]. Voronka: yuborildi → ochildi → oxirigacha ko'rildi → ish linki. Har qadam konversiyasini keyingi ÷ oldingi deb hisobla, har biri uchun surat va maxrajni oilalar soni bilan yoz; bitta oila bir xil hodisani ikki marta qilsa, bir marta sana.»
- `[jadval]` — 20 qatorli shartli jadval: 8 oila, bitta oila «ochildi» ni ikki marta qilgan (takror — tuzoq).
- AI: Gemini (foydalanuvchi yurgizadi) → `manba/metrika-ai/`.
1. **Yangi bosqich: ==AI foizni bir zumda== hisoblaydi — siz surat va maxrajni tekshirasiz**
   Ovoz: «Endi yangi bosqich. Hodisalar jadvalini AI'ga beramiz va konversiyani so'raymiz. AI foizni bir zumda beradi. Sizning ishingiz: har foizning surati va maxraji jadvalda nimaga to'g'ri kelishini tekshirish.»
2. **Birinchi topshiriq oddiy gap bilan: ==«konversiyani hisoblab ber»==**
   Ovoz: «Birinchi topshiriq oddiy: konversiyani hisoblab ber. Jadvalda bitta tuzoq bor: bir oila hisobotni ikki marta ochgan. Ekranda Gemini javobi.» · ⟨AI⟩
3. **Ikkinchisida ==qadamlar, formula va takror qoidasi== berildi**
   Ovoz: «Ikkinchi topshiriqda voronka qadamlarini, keyingi bo'lingan oldingi formulasini va takrorni bir marta sanash qoidasini berdik.» · ⟨AI⟩
4. **Natija: ==⟨AI: takror ikki marta sanaldimi, qaysi maxraj noto'g'ri⟩==**
   Ovoz: ⟨AI⟩
5. **Xulosa: AI foizini ==jadvaldan qayta sanamasdan== qabul qilmang**
   Ovoz: ⟨AI — qolip: «Xulosa: AI foizi aniq ko'rinadi, lekin surat va maxraj nima ekanini u aytmasa, uni jadvaldan qayta sanang. Takror va noto'g'ri maxraj — eng ko'p uchraydigan xato.»⟩

## 16 · Tekshiruv 5 — AI'ning noto'g'ri maxraji  ← satr bosiladi
- Kicker: `Tekshiruv 5` · Eyebrow: `Tekshiruv · 5 / 5` · Sarlavha: **⟨AI⟩ Gemini hisobidagi qaysi qator noto'g'ri? O'sha qatorni bosing**
- ⟨AI⟩; hammasi to'g'ri bo'lsa — «qaysi qadam eng katta yo'qotish» tekshiruviga aylanadi va «Gemini bu safar to'g'ri hisobladi» deyiladi.

---

## 17 · Amaliyot 2 — kartangizda bosh raqam, voronka va o'lchov jadvali  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Kartangizga: bosh raqam kasr bilan, uchta yordamchi, to'rt qadamli voronka va o'lchov jadvali** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Bosh raqam | `mahsulot.md` → `## Metrikalar`: surat ÷ maxraj · davr | 1 qator |
  | 2 | Yordamchilar | Uchta, har biri kasr bilan, hammasi oldindan ko'rsatuvchi | 3 qator |
  | 3 | Voronka | To'rt qadam va qayerda eng katta yo'qotish kutilishi | 4 qadam |
  | 4 | O'lchov jadvali | `## O'lchov`: «sana · kim · hodisa» ustunli jadval; son qayerdan olinadi (mahsulot hodisasi / jadval / qo'lda) | jadval |
- Isbot: «Bosh raqamingiz» · placeholder: «surat ÷ maxraj · davr» · KOD: `/(÷|\/|ulush|dan)/` va `/(kun|hafta|oy)/i`; xato: «Kasr va davr kerak: masalan «ochilgan ÷ yuborilgan · hafta».»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Bosh raqam pulga o'xshab ketyapti | Foydalanuvchi uchun qiymat qachon paydo bo'ladi? Shu lahzani sanang |
  | Maxraj topilmayapti | «Kimlardan?» deb so'rang: hamma foydalanuvchilar, olganlar, ochganlar… |
  | Mahsulot hali yo'q, son yo'q | O'lchov rejasini yozing: qaysi hodisa, qayerga, kim sanaydi |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z mahsulotingiz: ==bosh raqam, yordamchilar, voronka== va o'lchov**
   Ovoz: «Endi o'z mahsulotingiz uchun. PRD'dagi qanday bilamiz blokini haqiqiy qilamiz: bosh raqam, uchta yordamchi, voronka va o'lchov jadvali. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–2-qadam: bosh raqam ==kasr va davr bilan==; uchta oldindan ko'rsatuvchi**
   Ovoz: «Birinchi qadamda bosh raqam: surat, maxraj va davr. Ikkinchisida uchta yordamchi, har biri kasr bilan va hammasi bugun ko'rinadigan sonlar.»
3. **3–4-qadam: ==to'rt qadamli voronka== va «sana, kim, hodisa» jadvali; isbot — bosh raqam**
   Ovoz: «Uchinchi qadamda to'rt qadamli voronka va eng katta yo'qotishni qayerda kutayotganingiz. To'rtinchisida o'lchov jadvali: sana, kim va hodisa. Isbot maydoniga bosh raqamingizni kasr va davr bilan yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin siz ishlayaptimi degan savolga kechagi son bilan javob bera olasiz.»

---

## 18 · Sinfga tayyorgarlik: to'rt o'quvchi darsi, xatolar va savollar  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `7-Modul 11- va 12-dars · 9-Modul 6-dars · 12-Modul 8-dars` · Sarlavha: **To'rt o'quvchi darsi: bosh raqam, qaytganlar, birinchi odam va to'xtagan qadam**
- Xatolar: 1 Sanagich («100 ta foydalanuvchi») → «Kimlardan?» · 2 Maqsadni metrika deydi («qiziq bo'lsin») → «Kecha qiymati qancha edi?» · 3 Bosh raqam — pul → «Foydalanuvchi uchun qiymat qayerda?» · 4 Hamma qadamni birdan tuzatadi → «Qaysi qadam eng teshik?»
- O'quvchi so'rasa: «Markazning bosh raqami nima?» → Manbadagi nomzod: haftada hamma darsga kelgan va vazifani topshirgan o'quvchilar · «Kelganlar va qaytganlar farqi?» → Kelgan — birinchi marta; qaytgan — kechagi kelgan bugun ham keldimi (7-Modul 12-dars) · «Sonlar qayerdan olinadi?» → Mahsulot hodisalari jadvalidan: sana, kim, nima qildi (9-Modul 6-dars — analitikani ulash).
1. **7-Modul, 11-dars: ==bitta bosh raqam va uchta yordamchi==; 12-dars — kelganlar va qaytganlar**
   Ovoz: «Endi sinfga tayyorgarlik. Yettinchi modul, o'n birinchi dars: botingiz yaxshi ishlayotganini qaysi raqam aytadi, bitta bosh raqam va uchta yordamchi. O'n ikkinchi dars: kecha kelgan odam bugun ham keldimi, kelganlar va qaytganlar ikki xil son.»
2. **9-Modul, 6-dars: ==birinchi odam kirganda nimani ko'rasiz== — analitikani ulash**
   Ovoz: «To'qqizinchi modul, oltinchi dars: birinchi odam kirganda nimani ko'rasiz. O'quvchi nimani o'lchashni hal qiladi va analitikani ulaydi. Bugungi o'lchov jadvali, sana, kim va hodisa, shu darsning asosi.»
3. **12-Modul, 8-dars: ==qaysi qadamda to'xtab qolyapti== — voronka, gipoteza va tuzatish**
   Ovoz: «O'n ikkinchi modul, sakkizinchi dars: foydalanuvchilar qaysi qadamda to'xtab qolyapti. Qadamlar bo'yicha sanoq, gipoteza va shu darsda tuzatish. Bu bugungi voronka va eng teshik qadam qoidasi.»
4. **Xulosa: to'rt savol bilan yordam bering: ==kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?==**
   Ovoz: «Xulosa: sinfda to'rtta xato ko'p chiqadi: sanagich, maqsad, pulga qaratilgan bosh raqam va hamma qadamni birdan tuzatish. To'rtta savol bilan yordam bering: kimlardan, kecha qancha, qiymat qayerda va qaysi qadam eng teshik. Javobni o'zingiz aytmang.»
- Manba: App.jsx (m5-14, m5-11, m7-06, m10-08 sarlavha va sub); LMS: slug m5/m7/m10 → id 7/9/12.

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | Metrika nima? | Mahsulot haqida rahbarga aytiladigan har qanday yaxshi gap · Kecha uchun qiymati aytiladigan son: surat ÷ maxraj, davr bilan · Jamoa erishmoqchi bo'lgan katta yo'nalish va orzu · Hisobotdagi eng katta son — masalan, jami foydalanuvchilar | 2 | Kasr va davr. | 2 |
  | 2 | «Jami 1 200 ta topshirilgan vazifa» — bu nima? | Bosh raqam — qiymat yashaydigan son · Oldindan ko'rsatuvchi metrika · Sanagich — maxraji yo'q · Kechikuvchi metrika | 3 | Maxrajsiz son faqat o'sadi. | 4 |
  | 3 | Qaysi biri oldindan ko'rsatuvchi? | Oylik tushum, so'mda · Bitiruvgacha yetganlar ulushi · Keyingi oyga to'lagan oilalar · Shu haftalik davomat | 4 | Bugun ko'rinadi, ta'sir qilsa bo'ladi. | 7 |
  | 4 | Bosh raqam haqida qaysi gap to'g'ri? | Bitta, qiymat haqida, pul emas · Doim tushum — biznes uchun eng muhimi · Uch-beshta, hammasi teng muhim · Faqat investorlar uchun hisoblanadi | 1 | Ostida 3–5 yordamchi. | 9 |
  | 5 | 200 yuborildi, 150 ochildi. «Ochildi» konversiyasi? | 25 % — chunki 50 tasi ochilmadi · 75 % — 150 ÷ 200 · 133 % — 200 ÷ 150 · 15 % — oxirigacha konversiya | 2 | Keyingi ÷ oldingi. | 10 |
  | 6 | Voronkada nimani birinchi tuzatasiz? | Birinchi qadamni — u eng katta son · Hamma qadamni birdan, teng ravishda · Oxirgi qadamni — u eng muhim · Konversiyasi eng kichik qadamni | 4 | Eng teshik qadam. | 12 |
  | 7 | Qaytish egri chizig'idagi polka nimani bildiradi? | Mahsulotda qolganlarni — qiymat balandligi · Reklama kampaniyasining samarasi tugaganini · Yangi kelganlar sonini · Server yuklamasining chegarasini | 1 | Polka — qolganlar. | 13 |
  | 8 | O'quvchi: «Botimda 100 ta foydalanuvchi bor — yaxshi ishlayapti». Nima deysiz? | «Zo'r, 100 — katta son» · «Kimlardan 100 ta va kecha nechta ishlatdi?» · «Endi uni 200 taga yetkazishga harakat qiling» · «Foydalanuvchi sanash shart emas» | 2 | Maxraj va davr so'raladi. | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: metrika, sanagich, kechikuvchi va oldindan ko'rsatuvchi, bosh raqam, voronka, polka va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi ishlayaptimi degan savolga his bilan emas, kechagi son bilan javob berasiz.»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni voronka ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha voronka va qaytish chizig'i ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **To'rtinchi tuzoq: his muallif tarafida; metrika — ==kechagi qiymati bor kasr==**
   Ovoz: «Birinchi: his doim muallif tarafida. Metrika kecha uchun qiymati aytiladigan son: surat, maxraj va davr.»
3. **Maqsad, metrika, harakat; ==maxrajsiz son — sanagich==**
   Ovoz: «Ikkinchi: maqsad yo'nalish, metrika son, harakat esa sonni siljitishi kerak bo'lgan ish. Maxrajsiz son sanagich: u faqat o'sadi va hech narsani aytmaydi.»
4. **Pul — ==kechikuvchi==; boshqarish — oldindan ko'rsatuvchilar bilan**
   Ovoz: «Uchinchi: pul eng oxirida keladi. Mahsulotni bugun ko'rinadigan son bilan boshqaring: davomat, o'z vaqtida vazifa, faol bo'lmaganlar.»
5. **==Bosh raqam== — bitta, qiymat haqida, pul emas; ostida yordamchilar**
   Ovoz: «To'rtinchi: bosh raqam qiymat yashaydigan bitta son. Haftalik hisobotda bu ochilgan hisobotlar ulushi, ostida uchta yordamchi.»
6. **Voronka — ==eng teshik qadam==; qaytish — polkani mahsulot ko'taradi**
   Ovoz: «Beshinchi: voronkada konversiya keyingini oldingiga bo'lib hisoblanadi va eng teshik qadam tuzatiladi. Qaytish chizig'idagi polkani reklama emas, mahsulot va mentor ko'taradi.»
7. **Sinf: to'rt savol — ==kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?==**
   Ovoz: «Oltinchi: sinfda o'quvchiga to'rt savol bering: kimlardan, kecha qancha, qiymat qayerda va qaysi qadam. Javobni o'zingiz aytmang.»
8. **==Uyga vazifa==: bir hafta o'lchash va eng teshik qadamni topish**
   Ovoz: «Uyga vazifa: bir hafta o'lchov jadvaliga hodisalarni yozing. Mahsulot bo'lmasa, guruhingiz voronkasini oling. Hafta oxirida konversiyalarni hisoblang, eng teshik qadamni belgilang va linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: metrika testlari, kechikuvchi va oldindan ko'rsatuvchi, bosh raqam, voronka, polka va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) tuzoq №4: his muallif tarafida; metrika — kecha qiymati, surat ÷ maxraj · davr · 2) maqsad · metrika · harakat; maxrajsiz — sanagich · 3) pul — kechikuvchi; boshqarish — oldindan ko'rsatuvchilar bilan · 4) bosh raqam — bitta, qiymat haqida; 3–5 yordamchi · 5) voronka: keyingi ÷ oldingi, eng teshik qadam; qaytish: kogorta, polka — mahsulot va mentor ko'taradi · 6) sinf: kimlardan? kecha qancha? qaysi qadam?
- **Uyga vazifa:** «Bir hafta o'lchang: kartangizdagi o'lchov jadvaliga har kuni hodisalarni yozing (mahsulotingiz bo'lmasa — guruhingiz voronkasi: keldi → boshladi → ochdi → topshirdi). Hafta oxirida bosh raqam va to'rt qadam konversiyasini hisoblang va eng teshik qadamni belgilang. GitHub'ga chiqarib, linkni platformadagi uyga vazifaga qo'ying.» Vaqt: hafta davomida, hisob — 30 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **O'sish: pul modeli, gipoteza, tajriba, OKR** — eng teshik qadamni qanday tuzatish va bu yordam berganini qanday isbotlash».

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **Misol-ip va sonlar** — Haftalik hisobot, hamma son shartli; Uzum sonlari ko'chirilmadi (`03-MISOL-IP.md` qarori).
2. **Haftalik hisobot bosh raqami** — «ochilgan ÷ yuborilgan · hafta» (qiymat lahzasi); manbada bu mahsulot uchun bosh raqam berilmagan — biz tanladik.
3. **CAC/LTV** — O'sish darsida (00-REJA qarori).
4. **Imtihondagi «12 dan 1» gapi** — ichki, darsga kirmaydi.
