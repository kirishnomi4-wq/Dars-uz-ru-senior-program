# Mentor kursi · Mahsulot menejmenti · «JTBD — mahsulot qaysi ishga yollanadi» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: CustDev → **shu** → MVP: eng kichik foydali versiya (M31)
Manba: «PM для менторов» 2-dars, 2-qism (`manba/matn/02-custdev-jtbd.txt` 216–430: «Из фактов — в смысл», Levitt, sut kokteyli, uch qatlam, CoddyCamp keysi, 2-amaliyot, og'riq kartasi).
**Tekshirildi (WebSearch 02.12):** sut kokteyli keysi — Clayton Christensen jamoasi, fast-food tarmog'i; ertalabki xaridorlar uzun, zerikarli yo'lda «bo'sh qo'lni band qilish» uchun olgan; boshqa xaridorlar boshqa vaqtda boshqa ish uchun (masalan, ota-ona farzandiga). **Manbadagi «deyarli yarmi», «40 daqiqa», «20 daqiqa» — asl manbada topilmadi → darsda son yo'q** (HBS Working Knowledge, «Clay Christensen's Milkshake Marketing»; uxdesign.cc). Tony Ulwick bu misolni tanqid qilgan — darsga kirmaydi, eslatmada bir qator.
Rasm: **«Ish va nomzodlar»** — markazda ish gapi, atrofida unga «ariza bergan» nomzodlar (chizilgan buyumlar), ostida uch qatlam.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | CustDev darsini o'tgan mentor: intervyuda fakt va so'zma-so'z iqtibos yig'adi. |
| Dars oxirida mentor | 1) iqtiboslardan insayt chiqaradi: fakt → takror → sabab → ish · 2) ishni mahsulot nomisiz yozadi: «Qachon …, men … xohlayman, toki …» · 3) ishning uch qatlamini ko'radi: funksional, ijtimoiy, emotsional · 4) haqiqiy raqobatchilarni topadi — shu ishga «yollanadigan» hamma narsa, «hech narsa qilmaslik» ham · 5) AI yozgan ish gapini yozuv bilan solishtiradi · 6) to'rt o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **4-Modul, 2-dars** «User Story: kim va nima uchun?» (m3-02, 16 ekran) · **4-Modul, 3-dars** «Bitta natija, uch xil sabab» (m3-17, 17 ekran) · **9-Modul, 3-dars** «Besh suhbatdan qaysi muammo chiqdi?» (m7-03, 17 ekran) · **11-Modul, 4-dars** «O'n intervyudan keyin qaysi g'oya qoladi?» (m9-04, 16 ekran) |
| Til | **ish (job)** — o'quvchi darsida «vazifa» (funksional, ijtimoiy, emotsional vazifa); mentor darsida «ish», chunki «vazifa» uyga vazifa bilan chalkashadi (QAROR, tavsiya). JTBD — Jobs to be Done, «bajarilishi kerak bo'lgan ish». |
| Misol-ip | «Haftalik hisobot» — CustDev yozuvidagi namuna iqtiboslar → ish gapi: «Ota-onalar kechqurun yozganda, men javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin» (manba 3-dars boshidagi «Работа из урока 2»). |
| Hajm | **21 ekran** · 7 bosqich · 2 amaliyot · 4 tekshiruv · 8 savol · ovoz ≈ 18 daq |

---

## A. Darsning tayanchi

- **faktdan ma'noga** — fakt (so'zma-so'z iqtibos) → takror (bir necha odamda) → insayt (gap ortidagi haqiqiy sabab) → ish (JTBD gapi).
- **mahsulotni sotib olishmaydi, uni ishga yollashadi** — odamda ish bor; mahsulot shu ishni bajarishga «yollanadi». Ish yillar davomida o'zgarmaydi, yechimlar kelib-ketadi (Theodore Levitt: «odamlarga parma emas, devordagi teshik kerak»).
- **ish gapi** — «Qachon [vaziyat], men [nima qilishni] xohlayman, toki [natija]». Ichida mahsulot nomi yo'q.
- **uch qatlam** — funksional (ishni bajarish), ijtimoiy (meni qanday ko'rishadi), emotsional (o'zimni qanday his qilaman).
- **raqobatchi** — shu ishga yollanishi mumkin bo'lgan hamma narsa, boshqa sohadan ham; «hech narsa qilmaslik» ham raqobatchi.

**Darsning rasmi — «Ish va nomzodlar»:**
```
     [banan]        [donut]
            ╲      ╱
   ┌ ISH ─────────────────────────────┐
   │ Qachon …,                        │       ← ish gapi (uch bo'lak, har biri o'z rangida)
   │ men … xohlayman,                 │
   │ toki ….                          │
   └──────────────────────────────────┘
            ╱      ╲
   [shokolad]       [kokteyl ✓ yollandi]
   ── funksional ── ijtimoiy ── emotsional ──   ← uch qatlam chizig'i
```
- Nomzodlar — oddiy chizilgan buyumlar (banan, donut, shokolad, stakan va naycha; krossovka; repetitor, shaxmat, futbol to'pi, divan — «o'zi o'tib ketar»). Logotip yo'q.
- Holatlar: nomzod yollandi (yashil), rad etildi (xira, sababi bilan), **toraygan** holat — ish gapiga mahsulot nomi yozilsa, faqat o'sha turdagi nomzodlar qoladi, qolganlari yo'qoladi.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: CoddyCamp'ning raqobatchisi kim? | Lesson + `act` | — |
| 2 | Faktdan ma'noga: fakt → takror → insayt → ish | Lesson (asosiy tushuncha) | 1 · Faktdan ma'noga |
| 3 | Amaliyot 1 — sakkizta iqtibosni guruhlang | Saralash | 1 |
| 4 | Parma emas, teshik: mahsulot ishga yollanadi | Lesson | 2 · Ish |
| 5 | Ish gapi: qachon, men … xohlayman, toki | Lesson | 2 |
| 6 | Tekshiruv 1 — qaysi gap ish, qaysi biri yechim | MCRetry | 2 |
| 7 | Sut kokteyli: ertalabki ish | Lesson | 3 · Sut kokteyli |
| 8 | Bir mahsulot — ikki ish | Lesson | 3 |
| 9 | Uch qatlam: o'smir nega krossovka so'raydi | Lesson | 4 · Uch qatlam |
| 10 | Tekshiruv 2 — oltita gapni qatlamlarga ajrating | Saralash | 4 |
| 11 | Ota-ona markazni qaysi ishga yollaydi | Lesson | 5 · Bizning keys |
| 12 | Xato qilib ko'ramiz: ish gapiga mahsulot nomini yozamiz | Lesson + `act` | 5 |
| 13 | Tekshiruv 3 — beshta gapdan yashirin yechimlarni toping | Hammasini topish | 5 |
| 14 | Mentorning ish gapini yig'ing | Zanjir yig'ish | 5 |
| 15 | AI yozgan ish gapi: iqtiboslar yozuvda bormi | Lesson | 6 · AI |
| 16 | Tekshiruv 4 — AI keltirgan iqtibos | satr bosiladi | 6 |
| 17 | Amaliyot 2 — og'riq kartasi: xulosa, insaytlar, ish gapi | Practice | 6 |
| 18 | Sinfga tayyorgarlik: to'rt o'quvchi darsi | Lesson | 7 · Sinfga tayyorgarlik |
| 19 | O'quvchilar xato qiladigan joylar va savollari | Lesson | 7 |
| 20 | O'z-sinov — 8 savol | Screen27 | — |
| 21 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Ota-ona farzandini qayerga beradi? CoddyCamp'ning raqobatchisi kim deb o'ylaysiz?**
- Sahna: rasm markazida bo'sh ish kartasi «?»; 2-segmentda uchta tanlov kartasi; 3-segmentda atrofda nomzodlar paydo bo'ladi: boshqa IT kurs, ingliz tili repetitori, shaxmat to'garagi, futbol, matematika olimpiadasi, divan («o'zi o'tib ketar»).
1. **CustDev'da faktlar yig'dingiz. ==Bugun ulardan ma'no chiqaramiz== — va raqobatchini topamiz**
   Ovoz: «Oldingi darsda intervyuda faktlar va so'zma-so'z gaplar yig'dingiz. Bugun ulardan ma'no chiqaramiz. Avval bitta savol: ota-ona farzandini qayerga beradi? Markazimizning raqobatchisi kim?»
2. **Uchta javob. ==O'zingizniki deganini tanlang==, to'g'ri javob yo'q**
   Ovoz: «Ekranda uchta javob bor: boshqa IT kurs, YouTube'dagi bepul darslar yoki futbol, repetitor va o'zi o'tib ketar degan qaror. Qaysi birini tanlaysiz? Bittasini bosing.»
   Bosish: «Rasmdagi **uchta javobdan birini** bosing»
   - Variantlar (sahnada): A «Boshqa IT kurs» · B «YouTube'dagi bepul darslar» · C «Futbol, repetitor va «o'zi o'tib ketar»»
3. **Ota-onaning ro'yxati ==ancha keng==: shaxmat, futbol, repetitor va hech narsa qilmaslik**
   Ovoz: «Rasmga qarang. Ota-ona tanlayotgan ro'yxat ancha keng: ingliz tili repetitori, shaxmat, futbol, olimpiada va hatto hech narsa qilmaslik, o'zi o'tib ketar degan qaror. Nega ular bir ro'yxatda? Chunki ular hammasi bitta ishga da'vogar. Bugun shu ishni topishni o'rganamiz.»
4. **Bugun yetti bosqich: ==fakt, ish, sut kokteyli, uch qatlam== va o'z ish gapingiz**
   Ovoz: «Dars yetti bosqichdan iborat. Avval faktlardan ma'no chiqaramiz, keyin ish gapini yozishni o'rganamiz. Mashhur sut kokteyli keysini ko'ramiz, ishning uch qatlamini va markazimiz keysini. Oxirida AI yozgan ish gapini tekshirasiz va og'riq kartangizni to'ldirasiz. Boshlaymiz.»
- Manba: 2-manba «Кейс · Наш главный пользователь» (nomzodlar ro'yxati aynan: «Репетитор английского · Шахматная секция · Футбол · Матем. олимпиады · Оставить как есть — «само пройдёт» · CoddyCamp»).

---

## 2 · Faktdan ma'noga: fakt → takror → insayt → ish  ← `Lesson` (asosiy tushuncha)
- Kicker: `1-bosqich · Faktdan ma'noga` · Sarlavha: **Bitta iqtibos — fakt; bir necha odamda takrorlansa — belgi; ortidagi sabab — insayt; undan ish gapi tug'iladi**
- Sahna: to'rt pog'onali yo'lak; har segmentda bittasi to'ladi: Fakt «"Hammasi tushunarlimi?" deb so'rayman — bosh irg'ashadi. Amaliyotda esa to'xtab qolishadi» → Takror «to'rt mentordan uchtasi shuni aytdi» → Insayt «sukut — tushunish emas: "tushunarlimi?" savoli ishlamaydi» → Ish «Dars o'tayotganimda kim haqiqatan qotib qolganini ko'rmoqchiman, toki u so'nib qolmasidan oldin yordam beray». Yorliq: «manbadagi namuna».
1. **Intervyular fakt berdi. Endi savol: ==ular bilan nima qilamiz?==**
   Ovoz: «Intervyular sizga faktlar va so'zma-so'z gaplar berdi. Lekin ro'yxatdagi gaplar hali mahsulot emas. Ular bilan nima qilish kerak? Manbadagi misolni olamiz: mentorlar bilan suhbat.»
2. **Fakt — ==so'zma-so'z iqtibos==; takror — bir xil gap bir necha odamda**
   Ovoz: «Birinchi pog'ona fakt: bir mentor aytdi, hammasi tushunarlimi deb so'rayman, bosh irg'ashadi, amaliyotda esa to'xtab qolishadi. Ikkinchi pog'ona takror: to'rt mentordan uchtasi xuddi shuni aytdi. Bitta gap tasodif bo'lishi mumkin, takror esa belgi.»
3. **Insayt — ==gap ortidagi sabab==: sukut tushunish degani emas**
   Ovoz: «Uchinchi pog'ona insayt, ya'ni gap ortidagi haqiqiy sabab. Bu yerda u shunday: o'quvchining sukut qilishi tushunish degani emas, tushunarlimi degan savol ishlamaydi. Bitta insayt o'n sahifa konspektdan qimmat.»
4. **Xulosa: insayt ==ish gapiga== aylanadi: kim qotib qolganini so'nmasidan oldin ko'rish**
   Ovoz: «Xulosa: insaytdan ish gapi chiqadi: dars o'tayotganimda kim haqiqatan qotib qolganini ko'rmoqchiman, toki u so'nib qolmasidan oldin yordam beray. Manbaga ko'ra, mentorlar uchun guruh paneli aynan shu gapdan tug'ilgan. Ish gapini qanday yozishni ikkinchi bosqichda ko'ramiz.»
- Manba: 2-manba «Часть 2 · Из фактов — в смысл» (to'rt pog'ona aynan; «3 из 4 менторов» — manbadagi misol, haqiqiy o'lchov deb aytilmaydi).

## 3 · Amaliyot 1 — sakkizta iqtibosni guruhlang  ← Saralash
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **CustDev yozuvlaridan sakkizta gap: ularni uchta takrorga ajrating** · `lockHint`: «Sakkiz gapni joyiga qo'ying»
- Shart (`task`): «Qoida: bir xil sababni aytgan gaplar bitta guruhga tushadi — bu takror. **Har gapni o'z ustuniga qo'ying.**»
- Ovoz (`q`): «Endi o'zingiz qiling. Ekranda uchta mentor intervyusidan sakkizta gap. Ularni uchta takrorga ajrating: vaqt ketadi, umumiy xabar ishlamaydi va ma'lumot har joyda.»
- Ustunlar: «Kechqurun vaqt ketadi» · «Umumiy xabar ishlamaydi» · «Ma'lumot har joyda sochilgan»
- Kartalar ⟨NAMUNA⟩:
  | Gap | Ustun |
  |---|---|
  | «Kechasi besh-oltita ota-ona yozadi, yarim soat ketadi.» | Vaqt ketadi |
  | «Ertangi darsga tayyorlanmay qoldim.» | Vaqt ketadi |
  | «Javob yozib bo'lgunimcha soat o'n bir bo'ladi.» | Vaqt ketadi |
  | «Guruh chatiga juma kuni umumiy xabar yozib ko'rdim.» | Umumiy xabar ishlamaydi |
  | «Ota-ona umumiy xabarni emas, o'z farzandini so'raydi.» | Umumiy xabar ishlamaydi |
  | «Baribir shaxsiyga yozishdi.» | Umumiy xabar ishlamaydi |
  | «Bolani LMS'dan, ishini chatdan qidiraman.» | Ma'lumot sochilgan |
  | «Davomat bir joyda, vazifalar boshqa joyda.» | Ma'lumot sochilgan |
- To'g'ri (ovoz, `ok`): «To'g'ri. Uchta takror chiqdi: kechqurun vaqt ketadi, umumiy xabar ishlamaydi va ma'lumot sochilgan. Eng ko'p gap birinchisida. Demak, insaytni bitta gapdan emas, takrorlangan guruhdan chiqaring.»
- Isbot: sakkiz karta joyida (`practiceDone`).

---

## 4 · Parma emas, teshik: mahsulot ishga yollanadi  ← `Lesson`
- Kicker: `2-bosqich · Ish` · Sarlavha: **Odamlarga parma emas, devordagi teshik kerak: mahsulotni sotib olishmaydi, uni ishga yollashadi**
- Sahna: rasm markazida ish kartasi «devorga teshik ochish»; nomzodlar: parma (yollandi), yopishqoq ilgak (keyin), devorga yelim. 3-segmentda vaqt chizig'i: ish — yillar bo'yi bir xil chiziq; yechimlar — qisqa bo'laklar (parma, ilgak…).
1. **Takrordan insayt chiqardingiz. Endi ==insaytni ish== deb yozish usuli**
   Ovoz: «Takrorlangan gaplardan insayt chiqardingiz. Endi insaytni ish deb yozamiz. Buning ortida bitta g'oya turadi va u eski. Garvard professori Theodore Levitt shunday degan: odamlarga parma kerak emas, ularga devordagi teshik kerak.»
2. **Parma — ==yechim==, teshik — ==ish==. Odam parmani teshik uchun «yollaydi»**
   Ovoz: «Parma — yechim, teshik — ish. Odam parmani ish uchun yollaydi, xuddi xodimni yollagandek. Bu nazariya ingliz tilida Jobs to be Done, qisqacha JTBD deb ataladi: bajarilishi kerak bo'lgan ish.»
3. **Ish ==yillar davomida o'zgarmaydi==; yechimlar keladi va ketadi**
   Ovoz: «Ish yillar davomida bir xil qoladi: devorga rasm ilish kerak. Yechimlar esa almashadi: bugun parma, ertaga yopishqoq ilgak. Mahsulotni yechimga emas, ishga qarab qursangiz, ertangi yechimni ham o'zingiz topasiz.»
4. **Xulosa: «nimani yaxshilaymiz?» emas, ==«bizni qaysi ishga yollashdi?»== deb so'rang**
   Ovoz: «Xulosa: odam mahsulotni ishga yollaydi. Shuning uchun asosiy savol mahsulotni qanday yaxshilash emas, uni qaysi ishga yollashgani. Bu ishni qanday yozishni keyingi ekranda ko'ramiz.»
- Manba: 2-manba «Продукт не покупают. Его нанимают на работу» (Levitt iqtibosi va ilgak misoli aynan).

## 5 · Ish gapi: qachon, men … xohlayman, toki  ← `Lesson`
- Kicker: `2-bosqich · Ish` · Sarlavha: **Ish gapi uch bo'lakdan iborat: qachon (vaziyat), men nima xohlayman (motivatsiya), toki (natija)**
- Sahna: ish kartasi uch rangli bo'lakda to'ladi (misol — 2-ekrandagi mentor gapi): Qachon «dars o'tayotganimda» · men … xohlayman «kim haqiqatan qotib qolganini ko'rishni» · toki «u so'nib qolmasidan oldin yordam beray». 4-segmentda pastda qizil chiziqli qoida: «ichida mahsulot nomi yo'q».
1. **Ish gapining qolipi: ==«Qachon …, men … xohlayman, toki …»==**
   Ovoz: «Ish gapi bitta qolip bilan yoziladi: qachon, men nimani xohlayman, toki. Uchta bo'lak: vaziyat, motivatsiya va natija. Mentor misolini shu qolipga qo'yamiz.»
2. **Qachon — ==vaziyat==: aniq payt, aniq joy**
   Ovoz: «Birinchi bo'lak qachon, ya'ni vaziyat: dars o'tayotganimda. Vaziyat ishni aniq qiladi. Bir odamning ertalab va kechqurun ishi boshqa-boshqa bo'lishi mumkin, buni sut kokteyli keysida ko'rasiz.»
3. **Men … xohlayman — ==motivatsiya==; toki — ==natija==, odam hayotidagi o'zgarish**
   Ovoz: «Ikkinchi bo'lak: men kim haqiqatan qotib qolganini ko'rishni xohlayman. Uchinchisi natija: toki u so'nib qolmasidan oldin yordam beray. Natija birinchi darsdagi qiymatga o'xshaydi: odam hayotida nima o'zgaradi.»
4. **Xulosa: ish gapida ==mahsulot nomi bo'lmaydi== — panel, bot, ilova yo'q**
   Ovoz: «Xulosa: ish gapi uch bo'lak va ichida mahsulot nomi yo'q. Panel, bot yoki ilova degan so'z kirsa, bu endi ish emas, yashirin yechim. Nega bu xavfli ekanini beshinchi bosqichda o'zingiz ko'rasiz. Imkon bo'lsa, gapni suhbatdoshning o'z so'zlari bilan yozing.»
- Manba: 2-manba «Формула работы: Когда я ситуация, я хочу мотивация, чтобы результат»; 2-amaliyot «словами респондента, не своими · в формуле нет названия продукта».

## 6 · Tekshiruv 1 — qaysi gap ish, qaysi biri yechim  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **To'rt gapdan qaysi biri ish gapi — ichida yechim yo'q?**
- Material (`above`): bo'sh ish kartasi, uch bo'lak belgisi bilan.
- Ovoz: «Ish gapining qolipini ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Ekranda to'rtta gap. Qaysi biri ish gapi, ya'ni ichida yechim yo'q? Variantni tanlang.»
- Variantlar (to'g'risi — 3): 1 Qachon ota-onalar yozsa, men Telegram botda tayyor javob tugmasini xohlayman, toki tez javob beray · 2 Men mentorlar uchun ota-onalar paneli bo'lishini xohlayman, toki hammasi bir joyda va qulay bo'lsin · 3 Qachon ota-onalar kechqurun yozsa, men daqiqalarda javob bermoqchiman, toki kechim o'zimniki bo'lsin · 4 Qachon kechqurun vaqt kam bo'lsa, men ilovada hammasini ko'rmoqchiman, toki hammasi tezroq va osonroq bo'lsin
- To'g'ri (ovoz): «To'g'ri. Uchinchi gapda vaziyat, motivatsiya va natija bor, lekin mahsulot nomi yo'q. Qolganlarida bot, panel yoki ilova yashiringan, ya'ni ish emas, tayyor yechim. Demak, ish gapida yechim so'zi bo'lsa, u ish emas.» · qisqa: «3-gap: vaziyat · motivatsiya · natija; bot, panel, ilova yo'q.»
- Isbot (`after`): ish kartasi uchinchi gap bilan to'ladi, uch bo'lak rangli.
- Demak: «Ish gapida yechim so'zi bo'lsa, u ish emas.»
- Xato izohlari: 1 — «“Telegram botda tayyor javob tugmasi” — yechim; ish undan oldin keladi.» · 2 — «“Panel” — yechim, “qulay bo'lsin” esa natija emas.» · 4 — «“Ilovada” — yechim; natija ham noaniq.»
- Maslahat: «Har gapda mahsulot nomini qidiring: bot, panel, ilova…»

---

## 7 · Sut kokteyli: ertalabki ish  ← `Lesson`
- Kicker: `3-bosqich · Sut kokteyli` · Sarlavha: **Fast-food tarmog'i kokteylni yaxshilashga urindi — sotuv o'zgarmadi; savol almashgach, ish topildi**
- Sahna: rasm — markazda ish kartasi «uzun, zerikarli yo'l: bo'sh qo'limni band qil, tushlikkacha to'q tut»; nomzodlar: banan, donut, shokolad batonchigi, kokteyl (yollandi). 1-segmentda chap tomonda so'rovnoma kartasi «quyuqroqmi? shirinroqmi? arzonroqmi?» va sotuv chizig'i tekis.
1. **Kokteyl sotuvini oshirmoqchi bo'lishdi: ==«quyuqroq? shirinroq? arzonroq?»==**
   Ovoz: «Endi JTBD'ning eng mashhur keysi. Fast-food tarmog'i sut kokteyli sotuvini oshirmoqchi bo'ldi. Xaridorlardan so'rashdi: quyuqroq qilaylikmi, shirinroqmi, arzonroqmi? Javoblar bo'yicha kokteyl yaxshilandi, lekin sotuv deyarli o'zgarmadi.»
2. **Clayton Christensen jamoasi savolni almashtirdi: ==«qachon va nima uchun olishadi?»==**
   Ovoz: «Keyin Clayton Christensen jamoasi savolni almashtirdi: kokteylni qanday yaxshilash emas, uni qachon va nima uchun olishadi. Ma'lum bo'ldiki, ko'p xaridor uni erta tongda, yolg'iz, mashinaga olib ketar ekan.»
3. **Ish: ==uzun, zerikarli yo'l==, bo'sh qo'lni band qilish va tushlikkacha to'q turish**
   Ovoz: «Ularning ishi shunday edi: oldinda uzun, zerikarli yo'l bor, bo'sh qo'limni band qil va tushlikkacha to'q tut. Quyuq kokteyl ingichka naychadan uzoq ichiladi va bitta qo'lda turadi. Bu ishga u juda mos keldi.»
4. **Xulosa: haqiqiy raqobatchilar — ==banan, donut, shokolad==, boshqa kokteyl emas**
   Ovoz: «Xulosa: bu ishda kokteylning raqobatchilari boshqa kokteyllar emas edi. Banan tez tugaydi, donutdan qo'l yopishadi va rul ham, shokolad nonushtaga uyat. Savol yaxshilashdan ishga o'tganda, raqobatchilar ham, yaxshilash yo'li ham boshqa bo'lib chiqdi.»
- Manba: 2-manba «Милкшейк, которого нанимали на работу» (raqobatchilar va sabablari aynan); asl keys — Christensen (HBS Working Knowledge). **Son yo'q:** manbadagi «почти половина», «40 минут», «20 минут» tasdiqlanmadi (yuqoriga qarang).

## 8 · Bir mahsulot — ikki ish  ← `Lesson`
- Kicker: `3-bosqich · Sut kokteyli` · Sarlavha: **O'sha kokteyl kunning boshqa vaqtida butunlay boshqa ishga yollanadi**
- Sahna: rasmning ikki nusxasi yonma-yon: «ERTALAB · haydovchi» (ish: yo'lni o'tkazish; katta, quyuq kokteyl) va «KUNDUZI YOKI KECHQURUN · ota-ona» (ish: farzandiga «ha» deyish, yaxshi ota-ona bo'lish; kichik kokteyl).
1. **Boshqa vaqtda kokteylni ==ota-ona farzandi uchun== olardi**
   Ovoz: «Christensen jamoasi yana bir narsani ko'rdi. Kunning boshqa vaqtida xuddi shu kokteylni ota-onalar farzandi uchun olishardi. Mahsulot bir xil, lekin ish butunlay boshqa.»
2. **Bu ish: ==farzandiga «ha» deyish== va o'zini yaxshi ota-ona his qilish**
   Ovoz: «Bu ish: ota-ona farzandiga bir marta ha deydi va o'zini yaxshi ota-ona his qiladi. Bu ishga katta, uzoq ichiladigan kokteyl yaramaydi: bola uni tugatolmaydi. Kichigi kerak.»
3. **Bitta mahsulotni ==ikki ish uchun yaxshilab bo'lmaydi== — avval ishni tanlang**
   Ovoz: «Endi ko'ring: ertalabki ish uchun kokteyl quyuqroq va kattaroq bo'lishi kerak, ikkinchi ish uchun kichikroq. Ishni bilmasdan yaxshilasangiz, ikkalasini ham buzishingiz mumkin. Shuning uchun avval ish tanlanadi, keyin yechim.»
4. **Xulosa: ==vaziyat ishni belgilaydi==; bitta mahsulot — bir necha ish, har biriga o'z yechim**
   Ovoz: «Xulosa: ish gapidagi qachon bo'lagi bejiz emas, vaziyat ishni belgilaydi. Bitta mahsulot bir necha ishga yollanishi mumkin va har ishning o'z yechimi bor. Intervyuda shuning uchun odatda emas, oxirgi marta deb so'raymiz.»
- Manba: 2-manba 5-band («Вечером тот же шейк нанимают на другую работу: папа хочет сказать сыну «да» … Один продукт — две работы»); asl keysda — «kunning boshqa vaqtida, ota-ona farzandi uchun».

---

## 9 · Uch qatlam: o'smir nega krossovka so'raydi  ← `Lesson`
- Kicker: `4-bosqich · Uch qatlam` · Sarlavha: **Ishning uch qatlami bor: funksional — nima qiladi, ijtimoiy — qanday ko'rinadi, emotsional — nima his qiladi**
- Sahna: chizilgan krossovka (logotipsiz) va uch qatlamli halqa; har segmentda bitta qatlam yonadi: Funksional «jismoniy tarbiyada qulay, oyoq charchamaydi» · Ijtimoiy «o'zinikilar orasida o'ziniki, sinfda «oq qarg'a» emas» · Emotsional «ishonch: «men yaxshiman»».
1. **O'smir ota-onasidan ==mashhur brend krossovkasini== so'raydi. Nima uchun?**
   Ovoz: «Ish bitta qatlamdan iborat emas. Bir misol: o'smir ota-onasidan mashhur brend krossovkasini so'raydi. Oddiy krossovka ham bor. Nega aynan shu? Javob uch qatlamda.»
2. **Funksional: ==qulay, oyoq charchamaydi==; ijtimoiy: ==sinfda o'ziniki==**
   Ovoz: «Birinchi qatlam funksional: jismoniy tarbiyada qulay, oyoq charchamaydi. Ikkinchisi ijtimoiy: u o'zinikilar orasida o'ziniki bo'lmoqchi, sinfda oq qarg'a bo'lmasin.»
3. **Emotsional qatlam: ==ishonch==, «men yaxshiman» degan ichki his**
   Ovoz: «Uchinchisi emotsional: ishonch, men yaxshiman degan his. Oddiy krossovka faqat birinchi qatlamni bajaradi. Shuning uchun o'smir unga rozi bo'lmaydi.»
4. **Xulosa: kuchli mahsulot ==uchala qatlamni== yopadi; o'quvchi darsida bular — uch xil vazifa**
   Ovoz: «Xulosa: kuchli mahsulot uchala qatlamni yopadi. Ish gapini yozganda har qatlamni so'rang: nima qiladi, meni qanday ko'rishadi, o'zimni qanday his qilaman. O'quvchi darsida bu uchtasi funksional, ijtimoiy va emotsional vazifa deb ataladi.»
- Manba: 2-manba «У работы три слоя · Зачем подросток просит кроссовки Nike?» (qatlamlar aynan). Brend nomi ovozda aytilmaydi («mashhur brend»), rasm logotipsiz — QAROR (tavsiya): o'quvchi darsida ham brend nomi shart emas.

## 10 · Tekshiruv 2 — oltita gapni qatlamlarga ajrating  ← Saralash
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4 — saralang` · Sarlavha: **Ota-onaning oltita gapi: har birini funksional, ijtimoiy yoki emotsional qatlamga qo'ying**
- Shart (`task`): «Qoida: funksional — ish bajariladi; ijtimoiy — boshqalar qanday ko'radi; emotsional — odam o'zini qanday his qiladi. **Har gapni o'z ustuniga qo'ying.**»
- Ovoz (`q`): «Qatlamlarni ko'rdingiz, tekshiring. Ikkinchi tekshiruv. Ekranda ota-onaning oltita gapi. Har birini o'z qatlamiga qo'ying.»
- Kartalar:
  | Gap | Qatlam |
  |---|---|
  | «Bola telefonda emas, foydali ish bilan band bo'lsin» | Funksional |
  | «Kompyuterda o'zi biror narsa qila olsin» | Funksional |
  | «Qarindoshlarga farzandimning loyihasini ko'rsataman» | Ijtimoiy |
  | «Boshqa ota-onalar oldida uyalmay» | Ijtimoiy |
  | «Kelajagi uchun xotirjamman» | Emotsional |
  | «U bilan faxrlanaman» | Emotsional |
- To'g'ri (ovoz, `ok`): «To'g'ri. Band bo'lishi va o'zi qila olishi — funksional, qarindoshlar va boshqa ota-onalar — ijtimoiy, xotirjamlik va faxr — emotsional. Demak, bitta ota-onaning ishida uchala qatlam bor va kuchli dars uchalasiga javob beradi.»
- Qisqa (`okShort`): «Ish bajariladi — funksional · boshqalar ko'radi — ijtimoiy · his — emotsional.»
- Maslahat (`hint`): «Gapda kim bor? Faqat bola — funksional; boshqa odamlar — ijtimoiy; ota-onaning o'zi his qilsa — emotsional.»
- Manba: gaplar — 2-manba CoddyCamp keysidan («спокоен за будущее», «я хороший родитель») va biz yozgan namuna.

---

## 11 · Ota-ona markazni qaysi ishga yollaydi  ← `Lesson`
- Kicker: `5-bosqich · Bizning keys` · Sarlavha: **«Farzandim soatlab telefonda — men bu vaqtni rivojlanishga yo'naltirmoqchiman, toki u kelajakka tayyor bo'lsin»**
- Sahna: rasm markazida ota-onaning ish gapi (uch bo'lak), ostida ikki qatlam belgisi (emotsional «kelajak uchun xotirjam», ijtimoiy «men yaxshi ota-onaman»); atrofda nomzodlar: CoddyCamp, ingliz tili repetitori, shaxmat, futbol, matematika olimpiadasi, divan «o'zi o'tib ketar».
1. **Endi o'zimizga qaytamiz: ==ota-ona markazni qaysi ishga== yollaydi?**
   Ovoz: «Sut kokteylidan o'zimizga qaytamiz. Birinchi darsda ota-ona kod emas, rivojlanish sotib oladi, degan edik. Endi buni ish gapi bilan yozamiz.»
2. **Ish gapi: farzand ==soatlab telefonda== — vaqt rivojlanishga ishlasin, toki u kelajakka tayyor bo'lsin**
   Ovoz: «Qachon farzandim soatlab telefonda o'tirsa, men bu vaqtni rivojlanishga yo'naltirmoqchiman, toki u kelajakka tayyor bo'lsin va men u bilan faxrlanay. Oxirida ikki qatlam bor: emotsional, kelajak uchun xotirjamlik, va ijtimoiy, yaxshi ota-ona bo'lish.»
3. **Bu ishga ==kimlar da'vogar==: repetitor, shaxmat, futbol va «o'zi o'tib ketar»**
   Ovoz: «Endi kirishdagi savolga javob. Bu ishga markazimizdan tashqari ingliz tili repetitori, shaxmat, futbol, olimpiada va hech narsa qilmaslik ham da'vogar. Ular hammasi bitta ishni bajarishga ariza bergan nomzodlar.»
4. **Xulosa: raqobatchi — ==shu ishga yollanadigan hamma==; dars futbolni ham, «o'zi o'tib ketar»ni ham yutishi kerak**
   Ovoz: «Xulosa: raqobatchilar faqat boshqa IT kurslar emas, shu ishga yollanishi mumkin bo'lgan hamma. Shuning uchun har darsimiz futbolni ham, o'zi o'tib ketar degan qarorni ham yutishi kerak. Bu siz o'tadigan har darsga tegishli.»
- Manba: 2-manba «На какую работу родитель нанимает CoddyCamp?» (ish gapi va nomzodlar aynan; «Поэтому урок должен выигрывать и у футбола, и у «само пройдёт»»).

## 12 · Xato qilib ko'ramiz: ish gapiga mahsulot nomini yozamiz  ← `Lesson` + `act`
- Kicker: `5-bosqich · Bizning keys` · Sarlavha: **Ish gapiga mahsulot nomi kirsa, nomzodlar ro'yxati torayadi va haqiqiy raqobatchilar ko'rinmay qoladi**
- Sahna: 11-ekrandagi rasm. 0-segmentda ish gapining «men … xohlayman» bo'lagi yonida «✎ Mahsulot nomini yozish» tugmasi. Bosilgach bo'lak almashadi: «men farzandimni dasturlash kursiga bermoqchiman»; nomzodlardan faqat «boshqa IT kurs» va «YouTube darslari» qoladi; futbol, shaxmat, repetitor, divan xiralashib chiqib ketadi. 3-segmentda tuzatish: bo'lak qaytadi, nomzodlar qaytadi.
0. **Endi buzasiz: ish gapiga ==mahsulot nomini yozing==**
   Ovoz: «Ish gapi tayyor. Endi uni ataylab buzamiz. Ko'pchilik shunday yozadi. Ish gapidagi mahsulot nomini yozish tugmasini bosing.»
   Bosish: «Ish gapidagi **«✎ Mahsulot nomini yozish»** tugmasini bosing»
1. **Gap ==«dasturlash kursiga bermoqchiman»== bo'ldi — ro'yxatda faqat IT kurslar qoldi**
   Ovoz: «Bo'lak almashdi: men farzandimni dasturlash kursiga bermoqchiman. Rasmga qarang: nomzodlardan faqat boshqa IT kurslar va YouTube darslari qoldi. Futbol, shaxmat, repetitor va o'zi o'tib ketar ro'yxatdan chiqib ketdi.»
2. **Xavf: ==haqiqiy raqobatchilarni ko'rmay qolasiz== — ota-ona esa ularni tanlaydi**
   Ovoz: «Xavf shu yerda. Siz faqat IT kurslar bilan raqobat qilyapman deb o'ylaysiz, ota-ona esa farzandini futbolga yoki hech qayerga bermaslikka qaror qiladi. Siz buni ko'rmaysiz, chunki ish gapingiz ularni ro'yxatdan chiqarib yuborgan.»
3. **Demak, ish gapida mahsulot nomi bo'lsa — ==ro'yxat torayadi==; tuzatish: yechimni gapdan oling**
   Ovoz: «Demak, sabab bitta: ish gapiga yechim kirdi. Tuzatish: mahsulot nomini olib tashlab, ota-ona nimani xohlashini yozing. Rasmda nomzodlar qaytdi. Ish gapi qanchalik yechimsiz bo'lsa, raqobatni shunchalik to'g'ri ko'rasiz.»
- Manba: reja sahifasi (4-dars «Xato qilib ko'ramiz»), 2-manba 2-amaliyot («в формуле нет названия продукта»).

## 13 · Tekshiruv 3 — beshta gapdan yashirin yechimlarni toping  ← Hammasini topish
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4 — hammasini toping` · Sarlavha: **Beshta ish gapi: ichida yechim yashiringanlarini toping** · `lockHint`: «Uchta yashirin yechimni toping»
- Shart (`task`): «Qoida: ish gapida mahsulot, funksiya yoki texnologiya nomi bo'lmaydi. Bu ro'yxatda uchta gapda yechim yashiringan. **Har birini bosing.**»
- Ovoz (`q`): «Endi o'zingiz toping. Uchinchi tekshiruv. Ekranda beshta ish gapi. Uchtasida yechim yashiringan. Har birini bosing.»
- Ro'yxat:
  | # | Gap | Yechim bormi | Topilgach |
  |---|---|---|---|
  | 1 | «Qachon dars tugasa, men o'quvchilarga Kahoot o'tkazmoqchiman, toki ular qiziqsin» | **ha** — Kahoot | «Qachon dars tugasa, men har kim nimani tushunganini bilmoqchiman, toki keyingi darsni to'g'ri boshlay» |
  | 2 | «Qachon uy vazifasida qotib qolsam, men darhol javob olmoqchiman, toki vazifani tashlab ketmay» | yo'q | — |
  | 3 | «Qachon ota-ona so'rasa, men unga mobil ilovada hisobot ko'rsatmoqchiman, toki tinchlansin» | **ha** — mobil ilova | «Qachon ota-ona so'rasa, men unga farzandining haftasini bir qarashda ko'rsatmoqchiman, toki u xotirjam bo'lsin» |
  | 4 | «Qachon guruhda bir necha bola orqada qolsa, men AI chat-botni ishlatmoqchiman, toki vaqt tejalsin» | **ha** — AI chat-bot | «Qachon guruhda bir necha bola orqada qolsa, men ularga alohida yetib bormoqchiman, toki hech kim so'nib qolmasin» |
  | 5 | «Qachon dars kechqurun bo'lsa, men kunduzi charchoqni yig'ib olmoqchiman, toki darsda diqqatim tarqalmasin» | yo'q | — |
- Xato bosilsa: 2 — «Bu ish gapi: vaziyat, motivatsiya, natija; yechim nomi yo'q.» · 5 — «Bu ish gapi: yechim nomi yo'q.»
- To'g'ri (`ok`): «Uchalasini topdingiz. Kahoot, mobil ilova va AI chat-bot — tayyor yechimlar. Ularni olib tashlaganingizda ish ko'rindi: kim nimani tushunganini bilish, haftani bir qarashda ko'rsatish, orqada qolganlarga yetib borish. Demak, ish gapidagi har mahsulot nomini olib tashlang va uning o'rniga odam nimani xohlashini yozing.»
- Maslahat: «Har gapda brend, ilova yoki texnologiya nomini qidiring.»

## 14 · Mentorning ish gapini yig'ing  ← Zanjir yig'ish
- Kicker: `5-bosqich · Bizning keys` · Sarlavha: **CustDev intervyusidagi mentor: uning ish gapini uch bo'lakdan yig'ing** · `lockHint`: «Uch bo'lakni to'ldiring»
- Sahna: ish kartasi uch bo'sh joy bilan: Qachon · men … xohlayman · toki; pastda 7 karta.
- Kartalar:
  | Karta | Joyi | Xato bo'lsa izoh |
  |---|---|---|
  | «ota-onalar kechqurun shaxsiy xabarga yozganda» | Qachon | — |
  | «javobni soatlab emas, daqiqalarda bermoqchiman» | men … xohlayman | — |
  | «kechim o'zimniki bo'lib qolsin» | toki | — |
  | «Telegram bot qilmoqchiman» | — | «Bu yechim; ish gapida yechim bo'lmaydi.» |
  | «ota-onalar kamroq yozsin» | — | «Bu mentorning emas, ota-onaning xatti-harakati; natija mentor hayotida bo'lsin.» |
  | «hisobot chiroyli bo'lsin» | — | «Chiroy natija emas; mentor hayotida nima o'zgaradi?» |
  | «har doim» | — | «Vaziyat aniq bo'lsin: qachon, qayerda.» |
1. **Endi siz: CustDev'dagi mentorning ==ish gapini yig'ing==**
   Ovoz: «Endi o'zingiz yig'asiz. CustDev'dagi mentor intervyusini eslang: kechqurun ota-onalar yozadi, yarim soat ketadi, kech kuyadi. Pastda yettita bo'lak. Uchtasi ish gapiga tushadi.»
2. **Bo'lakni bosing va joyini tanlang; ==yechim va boshqa odamning istagi== qaytadi**
   Ovoz: «Bo'lakni bosing va joyini tanlang. Ikki tuzoqqa e'tibor bering: yechim bo'lagi va boshqa odamning xohishi. Natija mentorning o'z hayotida bo'lishi kerak.»
3. **Uch bo'lak to'lmaguncha Davom ochilmaydi. ==Demak, bu gap — keyingi darslarning kirish nuqtasi==**
   Ovoz: «Uch bo'lak to'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin sizda Haftalik hisobotning ish gapi bor. Keyingi darslarda MVP va funksiyalar aynan shu gapdan tanlanadi.»
- Isbot: uch bo'lak to'g'ri (`practiceDone` hisobiga).
- Manba: 3-manba «Работа из урока 2: Когда родители пишут по вечерам, я хочу отвечать минутами, а не часами, чтобы вечер оставался моим» (aynan); `03-MISOL-IP.md`.

---

## 15 · AI yozgan ish gapi: iqtiboslar yozuvda bormi  ← `Lesson` (M56, M59)
- Kicker: `6-bosqich · AI` · Sarlavha: **AI'ga intervyu yozuvini berib, ish gapini so'raymiz. U keltirgan har iqtibos yozuvda so'zma-so'z bormi?**
- Sahna: chapda yozuv (CustDev'dagi besh qatorli yozuv, ⟨NAMUNA⟩), o'ngda ikki AI javobi; har iqtibos yonida belgi: yozuvda bor (yashil) / yo'q (qizil) ⟨AI⟩.
- **1-topshiriq (aynan):** «Mana bitta intervyu yozuvi: [yozuv]. Shu intervyudan JTBD yoz.»
- **2-topshiriq (aynan):** «Mana bitta intervyu yozuvi: [yozuv]. Ish gapini «Qachon …, men … xohlayman, toki …» shaklida yoz. Ichida mahsulot nomi bo'lmasin. Har bo'lak uchun yozuvdan so'zma-so'z iqtibos keltir va funksional, ijtimoiy, emotsional qatlamlarni ajrat.»
- `[yozuv]` — `03-MISOL-IP.md` 4-bo'lim, besh qator so'zma-so'z (haqiqiy mentor javoblari kelsa — o'shalar).
- AI: Gemini, foydalanuvchi yurgizadi → `manba/jtbd-ai/`.
1. **Yangi bosqich: ==AI yozuvdan ish gapini== chiqaradi, siz iqtiboslarni tekshirasiz**
   Ovoz: «Endi yangi bosqich. AI'ga intervyu yozuvini berib, ish gapini so'raymiz. AI tez yozadi va ko'pincha iqtibos ham keltiradi. Sizning ishingiz: keltirilgan har iqtibos yozuvda so'zma-so'z bormi, tekshirish.»
2. **Birinchi topshiriq oddiy gap bilan: ==«shu intervyudan JTBD yoz»==**
   Ovoz: «Birinchi topshiriq oddiy: shu intervyudan JTBD yoz. Ekranda yozuv, topshiriq aynan va Gemini javobi.» · ⟨AI⟩
3. **Ikkinchisi: ==qolip, yechimsiz, har bo'lakka iqtibos== va qatlamlar**
   Ovoz: «Ikkinchi topshiriqda qolipni berdik, mahsulot nomini taqiqladik va har bo'lakka yozuvdan iqtibos so'radik.» · ⟨AI⟩
4. **Natija: ==⟨AI: nechta iqtibos yozuvda bor, nechtasi o'ylab topilgan⟩==**
   Ovoz: ⟨AI⟩
5. **Xulosa: AI keltirgan ==iqtibosni yozuvdan toping==; topilmasa — bu AI'ning gapi, suhbatdoshniki emas**
   Ovoz: ⟨AI — qolip: «Xulosa: AI keltirgan har iqtibosni yozuvdan toping. Topilmasa, bu suhbatdoshning emas, AI'ning gapi va uni ish gapiga asos qilib bo'lmaydi.»⟩

## 16 · Tekshiruv 4 — AI keltirgan iqtibos  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4` · Sarlavha: **⟨AI⟩ Gemini javobidagi qaysi iqtibos yozuvda yo'q? O'sha qatorni bosing**
- ⟨AI⟩; hamma iqtibos yozuvda bo'lsa — «qaysi bo'lakda mahsulot nomi bor» yoki «qaysi qatlam noto'g'ri ajratilgan» — AI'ning haqiqiy javobiga qarab; xato bo'lmasa — «Gemini bu safar to'g'ri ishladi» deyiladi.

## 17 · Amaliyot 2 — og'riq kartasi: xulosa, insaytlar, ish gapi  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Kartangizga: og'riq bo'yicha xulosa, uch-beshta insayt iqtiboslari bilan va bitta ish gapi** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Takrorlar | CustDev uyga vazifasidagi intervyulardan gaplarni guruhlang; ikki va undan ko'p odamda takrorlanganlarini ajrating | 2–4 guruh |
  | 2 | Insaytlar | `mahsulot.md` → `## Insaytlar`: 3–5 ta, har biri ostida so'zma-so'z iqtibos | 3–5 band |
  | 3 | Xulosa | `## Og'riq xulosasi`: tasdiqlandi · qisman · tasdiqlanmadi + bir gap sabab | 1 qator |
  | 4 | Ish gapi | `## Ish`: «Qachon …, men … xohlayman, toki …» — suhbatdosh so'zlari bilan, mahsulot nomisiz; ostida uch qatlam | 1 gap + 3 qator |
- Isbot: «Ish gapingiz» · placeholder: «Qachon …, men … xohlayman, toki …» · KOD: `/qachon/i` va `/(xohlay|istay|-moqchiman|moqchiman)/i` va `/toki/i` bo'lsin, `/(bot|ilova|sayt|platforma|panel|funksiya|telegram)/i` bo'lmasin. Xato izohlari: «Uch bo'lak kerak: qachon, men … xohlayman, toki.» · «Gapda yechim bor («bot», «ilova»…). Uni olib tashlang: odam nimani xohlaydi?»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Intervyular hali yo'q | CustDev uyga vazifasini avval bajaring; hozircha Haftalik hisobot misoli bilan yozing va karta bo'limini keyin yangilang |
  | Takror chiqmadi | Har odam boshqa gap aytsa — og'riq tasdiqlanmagan yoki suhbatdoshlar har xil; xulosa «qisman», keyingi intervyuni bir xil odamlar bilan |
  | Ish gapiga yechim kirib ketyapti | Yechim so'zini o'chirib, «u nima uchun kerak?» deb so'rang — javob ish bo'ladi |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z og'rig'ingiz: ==takrorlar, insaytlar, xulosa va ish gapi==**
   Ovoz: «Endi o'z og'rig'ingiz bilan ishlaysiz. CustDev uyga vazifasidagi intervyularingizni oling. Kartangizda bugun to'rt narsa paydo bo'ladi: takrorlar, insaytlar, og'riq bo'yicha xulosa va ish gapi. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–3-qadam: ==guruhlang, insayt yozing== va og'riq haqida xulosa chiqaring**
   Ovoz: «Avval gaplarni guruhlang va takrorlanganlarini ajrating. Keyin uch-beshta insaytni yozing, har birining ostida so'zma-so'z iqtibos bo'lsin. Uchinchi qadamda og'riq haqida xulosa: tasdiqlandi, qisman yoki tasdiqlanmadi. Tasdiqlanmadi ham natija: haftalar tejaldi.»
3. **4-qadam: ==ish gapi== suhbatdosh so'zlari bilan; isbot — shu gap**
   Ovoz: «To'rtinchi qadamda ish gapini yozing: qachon, men nimani xohlayman, toki. Imkon qadar suhbatdosh so'zlari bilan va mahsulot nomisiz. Ostiga uch qatlamni belgilang. Isbot maydoniga ish gapingizni ko'chiring.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda tekshirilgan og'riq va undan chiqqan ish gapi bor.»
- Manba: 2-manba «Карточка вашей боли» (xulosa, 3–5 insayt iqtibos bilan, 1 JTBD) va 2-amaliyot.

---

## 18 · Sinfga tayyorgarlik: to'rt o'quvchi darsi  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `4-Modul 2- va 3-dars · 9-Modul 3-dars · 11-Modul 4-dars` · Sarlavha: **To'rt o'quvchi darsi: hikoya, uch vazifa, besh suhbatdan muammo va o'n intervyudan g'oya**
- Sahna: to'rt karta; 4-segmentda so'zlar jadvali.
1. **4-Modul, 2-dars: User Story ==«Men … sifatida …»== — kim va nima uchun**
   Ovoz: «Endi sinfga tayyorgarlik. To'rtinchi modul, ikkinchi dars: User Story, kim va nima uchun. O'quvchi hikoyani natija bilan yozishni o'rganadi. Bu ish gapining yaqin qarindoshi: ish nima uchun yollanishini, hikoya esa nima qurilishini aytadi. User Story'ni kursdagi alohida mentor darsida chuqur ko'rasiz.»
2. **4-Modul, 3-dars: ==«Bitta natija, uch xil sabab»== — funksional, ijtimoiy, emotsional vazifa**
   Ovoz: «To'rtinchi modul, uchinchi dars: bitta natija, uch xil sabab. Bu bugungi uch qatlamning o'zi, faqat o'quvchi darsida ular funksional, ijtimoiy va emotsional vazifa deb ataladi.»
3. **9-Modul 3-dars va 11-Modul 4-dars: ==sanoq va takror== — besh va o'n intervyudan bitta muammo**
   Ovoz: «To'qqizinchi modul, uchinchi dars: besh suhbatdan qaysi muammo chiqdi. O'quvchi gaplarni sanaydi va bitta muammoni tanlaydi. O'n birinchi modul, to'rtinchi dars: o'n intervyudan keyin qaysi g'oya qoladi, takrorlangan javoblar bilan. Bugungi birinchi amaliyot shu ishning mentor varianti.»
4. **Xulosa: o'quvchi darsida ==«ish» emas, «vazifa»==; takror — «sanoq»**
   Ovoz: «Xulosa: o'quvchi darsida ish so'zi o'rniga vazifa ishlatiladi, takror o'rniga sanoq. Sinfda o'quvchi so'zini ishlating, ma'nosi bugungi bilan bir xil.»
   | Mentor darsida | O'quvchi darsida |
   |---|---|
   | ish (JTBD) | vazifa (JTBD) |
   | funksional · ijtimoiy · emotsional qatlam | funksional · ijtimoiy · emotsional vazifa |
   | takror | sanoq, takrorlangan javob |
   | og'riq | muammo |
- Manba: `src/pm/PmUserStoryLesson.jsx` (16), `src/pm/PmJtbdLesson.jsx` (17; «Uch savol — uch tur»), `src/7-Modull/PmInterviewMvpLesson.jsx` (17; «Bitta yozuv — bir odamning gapi», «Muammo gapi qiyinchilikni aytadi»), `src/9-Modull/PmFinalIdeaLesson.jsx` (16; «Takrorlangan javob», «Harakat belgisi»); App.jsx sub: m3-17 «funksional, ijtimoiy, emotsional vazifa (JTBD)». LMS raqami: slug m3/m7/m9 → id 4/9/11.

## 19 · O'quvchilar xato qiladigan joylar va savollari  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Sarlavha: **Beshta xato va tayyor javoblar — hammasini bugun ko'rdingiz**
- Kartalar:
  | # | Xato | Nima deysiz |
  |---|---|---|
  | 1 | Vazifa gapiga ilova nomini yozadi | «Ilovani olib tashlang: odam nimani xohlaydi?» |
  | 2 | Bitta gapdan xulosa chiqaradi | «Bu gap nechta odamda takrorlandi?» |
  | 3 | Iqtibosni o'z so'zi bilan yozadi | «U aynan nima dedi?» |
  | 4 | Raqobatchi faqat o'xshash ilova deydi | «Odam hozir bu ishni nima bilan qiladi? Hech narsa qilmasa-chi?» |
  | 5 | Faqat funksional vazifani yozadi | «Boshqalar uni qanday ko'radi? U o'zini qanday his qiladi?» |
- O'quvchi so'rasa:
  - «Raqobatchimiz yo'q, bunaqa ilova hali yo'q» → Ish bor ekan, raqobatchi ham bor: odam hozir uni boshqacha qilyapti yoki umuman qilmayapti; ikkalasi ham raqobatchi.
  - «Ijtimoiy va emotsional farqi?» → Ijtimoiyda boshqa odamlar bor (qanday ko'rishadi); emotsionalda faqat odamning o'zi (nima his qiladi).
  - «Nechta odam takrorlasa yetadi?» → Qat'iy son yo'q; besh suhbatda ikki-uch odam bir xil gapni aytsa — belgi; kurs darslarida besh va o'n intervyu.
  - «Ish gapini o'zim o'ylab topsam bo'ladimi?» → Taxmin sifatida — ha, lekin uni intervyu iqtiboslari bilan tekshirasiz.
1. **Darsda albatta chiqadigan ==beshta xato== va har biriga bitta savol**
   Ovoz: «To'rt o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan beshta xato va har biriga beradigan savolingiz.»
2. **Ilova nomi, ==bitta gapdan xulosa== va o'z so'zi bilan iqtibos**
   Ovoz: «Birinchi xato: vazifa gapiga ilova nomini yozadi, odam nimani xohlaydi, deb so'rang. Ikkinchisi: bitta gapdan xulosa chiqaradi, bu gap nechta odamda takrorlandi, deb so'rang. Uchinchisi: iqtibosni o'z so'zi bilan yozadi, u aynan nima dedi, deb so'rang.» · 1–3
3. **Faqat o'xshash ilova raqobatchi va ==faqat funksional vazifa==**
   Ovoz: «To'rtinchisi: raqobatchi deb faqat o'xshash ilovani aytadi. Odam hozir bu ishni nima bilan qiladi, hech narsa qilmasa-chi, deb so'rang. Beshinchisi: faqat funksional vazifani yozadi, qolgan ikki qatlamni so'rang.» · 4–5
4. **Xulosa: javobni aytmang — ==«odam aslida nimani xohlaydi?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchiga javobni darhol aytmang, odam aslida nimani xohlaydi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor.»

---

## 20 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | To'rt mentordan uchtasi bir xil gapni aytdi. Bu nima? | Takror — belgi, undan insayt qidiramiz · Fakt — bitta gap, hali ma'nosi yo'q · Ish gapi — qolipga tayyor holda · Yechim — mahsulotni qurish vaqti keldi | 1 | Takrordan insayt chiqadi. | 2 |
  | 2 | Levitt: «odamlarga parma emas, …» kerak. Nima? | Arzonroq va kuchliroq parma kerak · Devordagi teshik kerak — ish · Parmaning yangi brendi kerak · Ta'mirchi chaqirish xizmati kerak | 2 | Parma — yechim, teshik — ish. | 4 |
  | 3 | Qaysi gap ish gapi? | Qachon yozishsa, men Telegram botda javob tugmasini xohlayman, toki tez javob beray · Men ota-onalar paneli bo'lishini xohlayman, toki hammasi bir joyda va qulay bo'lsin · Qachon kechqurun yozishsa, men daqiqalarda javob bermoqchiman, toki kechim o'zimniki bo'lsin · Qachon vaqt kam bo'lsa, men ilovada hammasini ko'rmoqchiman, toki hammasi tezroq va osonroq bo'lsin | 3 | Yechim nomi yo'q, uch bo'lak bor. | 6 |
  | 4 | Ertalabki kokteylning haqiqiy raqobatchisi kim edi? | Boshqa tarmoqning arzonroq kokteyli · Qahvaxonadagi shirin sut kokteyli · Uydagi muzlatgichdagi qatiq · Banan, donut, shokolad batonchigi | 4 | Shu ishga yollanadigan hamma. | 7 |
  | 5 | «Qarindoshlarga farzandimning loyihasini ko'rsataman» — qaysi qatlam? | Funksional — bola biror ishni bajaradi · Emotsional — o'zi nima his qiladi · Ijtimoiy — boshqalar qanday ko'radi · Hech qaysi — bu yechim | 3 | Boshqa odamlar — ijtimoiy. | 10 |
  | 6 | Ish gapiga «dasturlash kursi» yozildi. Nima bo'ladi? | Raqobatchilar ro'yxati torayadi, futbol va «o'zi o'tib ketar» ko'rinmaydi · Gap aniqroq bo'ladi, raqobatchilar soni kamayadi va dars ham yaxshilanadi · Hech narsa — mahsulot nomi ish gapini faqat aniqroq qiladi · Ota-ona markazni tezroq tanlaydi, chunki nomi aniq yozilgan | 1 | Yechim ish gapini toraytiradi. | 12 |
  | 7 | AI ish gapiga iqtibos keltirdi, lekin u yozuvda yo'q. Nima qilasiz? | Ishonasiz, AI iqtibosni bilib keltirgan · Iqtibosni o'zingiz yozuvga qo'shib qo'yasiz · AI'dan ko'proq iqtibos so'raysiz · Uni asos qilmaysiz — bu AI'ning gapi | 4 | Iqtibos faqat yozuvdan. | 15 |
  | 8 | O'quvchi: «Raqobatchimiz yo'q, bunaqa ilova hali yo'q». Nima deysiz? | «Odam hozir bu ishni nima bilan qiladi?» · «Unda tezroq ishga tushiring, birinchi bo'lasiz» · «Raqobatchi bo'lmasa, hamma sizniki» · «Boshqa davlatdagi ilovani toping» | 1 | Hech narsa qilmaslik ham raqobatchi. | 19 |
- `passed = ball ≥ 6 && Amaliyot 1 && 14-ekran && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: takror, ish, ish gapi, sut kokteyli, qatlamlar, AI iqtiboslari va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har mahsulotda birinchi bo'lib so'raysiz: bizni qaysi ishga yollashdi va shu ishga yana kim da'vogar?»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 21 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni ish kartasi ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha ish kartasi va nomzodlar ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Faktdan ma'noga zinapoya bo'ylab: ==fakt, takror, insayt va ish==**
   Ovoz: «Birinchi: bitta iqtibos fakt, bir necha odamda takrorlansa belgi, ortidagi sabab insayt va undan ish gapi tug'iladi.»
3. **Mahsulotni ==ishga yollashadi==; ish o'zgarmaydi, yechimlar almashadi**
   Ovoz: «Ikkinchi: odamlarga parma emas, devordagi teshik kerak. Mahsulotni sotib olishmaydi, uni ishga yollashadi. Ish yillar davomida o'zgarmaydi, yechimlar esa kelib-ketadi.»
4. **Ish gapi: ==qachon, men … xohlayman, toki== — mahsulot nomisiz**
   Ovoz: «Uchinchi: ish gapi uch bo'lakdan iborat: vaziyat, motivatsiya va natija. Ichida bot, panel yoki ilova bo'lmaydi.»
5. **==Vaziyat ishni belgilaydi==: bitta kokteyl — ikki ish**
   Ovoz: «To'rtinchi: ertalab kokteyl zerikarli yo'lni o'tkazishga yollanadi, kunduzi esa ota-onaga farzandiga ha deyish uchun. Avval ishni tanlang, keyin mahsulotni yaxshilang.»
6. **Uch qatlam va ==raqobatchilar==: shu ishga yollanadigan hamma**
   Ovoz: «Beshinchi: ishning funksional, ijtimoiy va emotsional qatlami bor. Raqobatchi esa shu ishga yollanadigan hamma, futbol ham, o'zi o'tib ketar degan qaror ham.»
7. **Sinf: o'quvchi so'zi — ==«vazifa»==; javobni aytmang**
   Ovoz: «Oltinchi: o'quvchi darslarida ish emas, vazifa deyiladi. O'quvchi xato qilsa, javobni aytmang, odam aslida nimani xohlaydi, deb so'rang.»
8. **==Uyga vazifa==: ish gapini ikki odamda tekshirish va beshta raqobatchi**
   Ovoz: «Uyga vazifa: ish gapingizni yana ikki odam bilan tekshiring, ularga besh savolni bering va gaplarini solishtiring. Ish uchun beshta raqobatchini yozing, bittasi hech narsa qilmaslik bo'lsin, va linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: faktdan ishgacha zinapoya, ish gapi qolipi, uch qatlam, raqobatchilar va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) fakt → takror → insayt → ish · 2) mahsulotni ishga yollashadi; ish o'zgarmaydi, yechimlar almashadi · 3) ish gapi: qachon, men … xohlayman, toki — mahsulot nomisiz · 4) vaziyat ishni belgilaydi: bitta kokteyl — ikki ish · 5) uch qatlam va raqobatchilar — shu ishga yollanadigan hamma, «o'zi o'tib ketar» ham · 6) sinf: «vazifa», «sanoq»; «odam aslida nimani xohlaydi?»
- **Uyga vazifa:** «Kartangizdagi ish gapini yana ikki odam bilan tekshiring: ularga ish gapini emas, besh savolni bering va gaplari ish gapingizga mos keladimi, solishtiring. Mos kelmasa, ish gapini yangilang. Ish uchun beshta raqobatchini yozing, bittasi «hech narsa qilmaslik» bo'lsin. GitHub'ga chiqarib, linkni platformadagi uyga vazifaga qo'ying.» Vaqt: 40–60 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **MVP — eng kichik foydali versiya** — ish gapidan eng kichik ishlaydigan mahsulotni qanday kesib olasiz».

---

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **«ish» va «vazifa»** — mentor darsida «ish» (uyga vazifa bilan chalkashmasin), sinfga tayyorgarlikda o'quvchi so'zi «vazifa».
2. **Sut kokteyli sonlari** — darsda yo'q (asl manbada tasdiqlanmadi).
3. **Brend nomi** — krossovka keysida ovozda «mashhur brend», rasm logotipsiz.
4. **Hajm 21 ekran** — qabul (sut kokteyli ikki ekran — darsning eng qiziq joyi).
