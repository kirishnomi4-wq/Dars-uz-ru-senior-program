# Mentor kursi · Mahsulot menejmenti · «Mahsulot: og'riq → yechim → qiymat» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — CustDev [GATE M] kutilmoqda** (CustDev ko'rigidagi tuzatishlar shu matnga ham supuriladi) · Fidbek: qator yoniga `>> …`
Kursdagi o'rni: **birinchi dars** → PM ishi: maqsaddan mahsulotgacha → CustDev → … (M31: raqam yozilmaydi)
Manba: «PM для менторов» 1-dars, 1-yarmi (`manba/matn/01-mahsulot.txt`, slaydlar 2–15, 18, 21, 23; `04-manba-xarita.md`). 20-slayd (ichki raqamlar) chiqmaydi.
Lug'at: `02-LUGAT.md` · Misol-ip: `03-MISOL-IP.md` · Qarorlar: «og'riq» (o'quvchi darsida «muammo»), «fakt».
Fayl (keyin): `src/mentor-kurs/pm-mahsulot/parts/` · rasm — «Zanjir» (`04b-rasm.jsx`) · yangi umumiy sahna: `Sort` (saralash) — `parts/02p-pm.jsx` ga.

**Belgilar:** ⟨AI⟩ — Gemini javobi kelgach yoziladi · ⟨TEKSHIR⟩ — manba bilan yana solishtiriladi · `==…==` — kalitdagi qizil bo'lak.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | Har qanday mentor, PM'ni umuman bilmasligi mumkin. Kursning birinchi darsi: hech qanday oldingi bilim taxmin qilinmaydi. |
| Dars oxirida mentor | 1) ota-ona kurs uchun aslida nima to'lashini aytadi · 2) dasturlash 2021–2026 yillarda qanday o'zgarganini va endi qaysi ko'nikma qimmatlashganini tushuntiradi · 3) loyiha, mahsulot va startapni ajratadi · 4) har mahsulotni **og'riq → yechim → qiymat → metrika** zanjiriga yoyadi · 5) og'rig'i yo'q funksiyani — «bezak»ni — taniydi · 6) AI taklif qilgan funksiyalarni zanjir bilan tekshiradi · 7) uch o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari (faqat 7-bosqich) | **3-Modul, 2-dars** «Muammodan yechimga» (m2-02, 17 ekran) · **3-Modul, 3-dars** «Muammoni qanday topamiz» (m2-16, 18 ekran) · **9-Modul, 1-dars** «Loyihangiz kimga kerak?» (m7-01, 17 ekran) |
| Misol-ip | «Haftalik hisobot» — manbaning o'z misoli (17-slayd): ota-ona Demo Day'lar orasida farzandining o'sishini ko'rmaydi → haftalik hisobot → xotirjamlik va ishonch. Mashq uchun tanish mahsulot — Yandex Go. |
| Haqiqiylik | Vaqt chizig'i manbadan; yillari tekshiriladi ⟨TEKSHIR⟩ · AI Startup dasturi raqamlari — repo'dagi dastur v9 dan (211 dars, 14 modul, 8 Demo Day, ≈ 17,5 oy; manbada 214 dars — farq GATE M savolida) · Yandex Go zanjirining metrikasi — «taxmin» deb yoziladi (kompaniya ichki raqamini bilmaymiz) |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot · 4 tekshiruv · 8 savol · ovoz ≈ 18 daq · jami ≈ 50–60 daq |

---

## A. Darsning tayanchi

**Tushunchalar:**
- **mahsulot** — kimningdir og'rig'ini yechadigan va undan foydalanib turiladigan narsa; u yashaydi, o'lchanadi, o'zgaradi; unga pul, vaqt yoki e'tibor bilan «to'lanadi».
- **loyiha** — boshi va oxiri bor ish: topshirildi — tugadi (diplom sayti, buyurtma bo'yicha lending).
- **startap** — qidiruv rejimi: og'riq ham, yechim ham hali tasdiqlanmagan; sinovlar shu tasdiqlanguncha davom etadi, keyin oddiy biznesga aylanadi.
- **zanjir** — og'riq (kimning, qachon, nima qiyin) → yechim (og'riqni yo'qotadigan eng qisqa yo'l) → qiymat (odam hayotida nima o'zgardi; aynan shunga to'lashadi) → metrika (o'zgarish bo'lganini qaysi son ko'rsatadi).
- **bezak** — og'rig'i yo'q funksiya: «keling, qo'shamiz!» deyiladi, lekin kimning qaysi og'rig'ini yechishini hech kim aytolmaydi. O'quvchi darsida — «egasiz yechim».
- **yangi qimmat ko'nikma** — kodni agent yozadi; odam **nimani** va **nega** qurishni hal qiladi.

**Darsning rasmi — «Zanjir»** (bitta rasm, muqovadan yakungacha):
```
            KIM: ota-ona
              │
┌ OG'RIQ ─────────┐   ┌ YECHIM ─────────┐   ┌ QIYMAT ─────────┐   ┌ METRIKA ────────┐
│ farzandining    │ → │ haftalik hisobot│ → │ xotirjamlik →   │ → │ o'qishni davom  │
│ o'sishini       │   │ (nima o'tildi,  │   │ ishonch →       │   │ ettirgan oilalar│
│ ko'rmaydi       │   │ koin, loyiha)   │   │ davom ettiradi  │   │ ulushi          │
└─────────────────┘   └─────────────────┘   └─────────────────┘   └─────────────────┘
```
- Holatlar: bo'g'in bo'sh («?»), to'lgan, yonib turgan (hozir gapirilayotgani); **bezak** holati — og'riq bo'g'ini olib tashlangan: yechim yolg'iz qoladi va «bezak» muhri bosiladi, qiymat va metrika xira «?» bo'ladi.
- Rasm ostidagi satr: `Og'riq: … → Yechim: … → Qiymat: … → Metrika: …`.

**Darsning ipi:** tuzoq (LMS uchun qaysi g'oyani tanlaysiz) → ota-ona nimani sotib oladi → dasturlash qanday o'zgardi → nima qimmatlashdi → loyiha, mahsulot, startap → zanjir → metrika → g'oyani og'riqsiz qoldirib buzib ko'rasiz → tuzoqqa qaytamiz → tanish mahsulotni yoyasiz → AI g'oyalarini tekshirasiz → o'z mahsulot kartangiz → sinfga tayyorgarlik.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: LMS uchun qaysi g'oyani tanlaysiz? | Lesson + `act` (tanlov) | — |
| 2 | Ota-ona kurs uchun aslida nima to'laydi | Lesson (asosiy tushuncha) | 1 · Nimani sotib olishadi |
| 3 | Besh yilda dasturlash qanday o'zgardi | Lesson | 2 · Nima o'zgardi |
| 4 | Ilgari va hozir: qiymat «kim kod yozadi»dan «kim nimani quradi»ga ko'chdi | Lesson | 2 |
| 5 | Tekshiruv 1 — endi qaysi ko'nikma qimmat | MCRetry | 2 |
| 6 | Loyiha, mahsulot, startap | Lesson | 3 · Loyiha va mahsulot |
| 7 | Tekshiruv 2 — uch tavsifni saralang | Saralash (yangi) | 3 |
| 8 | Zanjir: og'riq → yechim → qiymat | Lesson | 4 · Zanjir |
| 9 | To'rtinchi bo'g'in — metrika | Lesson | 4 |
| 10 | Xato qilib ko'ramiz: og'riqni olib tashlaymiz | Lesson + `act` | 4 |
| 11 | Tuzoqqa qaytamiz: uch g'oya zanjirda | Lesson | 4 |
| 12 | Tekshiruv 3 — beshta g'oyadan bezaklarni toping | Hammasini topish | 4 |
| 13 | Amaliyot 1 — Yandex Go'ni zanjirga yoying | Zanjir yig'ish (yangi) | 5 · Tanish mahsulot |
| 14 | AI taklif qilgan funksiyalar: ikki topshiriq | Lesson | 6 · AI g'oyalari |
| 15 | Tekshiruv 4 — AI ro'yxatidagi bezak | satr bosiladi | 6 |
| 16 | Amaliyot 2 — mahsulot kartangiz | Practice | 6 |
| 17 | Sinfga tayyorgarlik: uch o'quvchi darsi | Lesson | 7 · Sinfga tayyorgarlik |
| 18 | O'quvchilar xato qiladigan joylar va savollari | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **O'quv platformasiga bitta yangi narsa qo'shamiz. Uchta g'oyadan qaysi birini tanlaysiz?**
- Sahna: zanjir rasmi, hamma bo'g'in bo'sh. 2-segmentda uchta g'oya kartasi; tanlangani **yechim** bo'g'iniga tushadi, og'riq bo'g'inida «?» yonadi. 4-segmentda pastda reja.
1. **Kurs shu savoldan boshlanadi: ==mahsulotga nima qo'shish kerak== va buni kim hal qiladi**
   Ovoz: «Assalomu alaykum. Bu mentorlar uchun mahsulot menejmenti kursining birinchi darsi. Avval bitta kichik tajriba qilamiz. Tasavvur qiling, o'quv platformasiga bitta yangi narsa qo'shish imkoni bor. Qaysi birini qo'shasiz?»
2. **Ekranda uchta g'oya. ==O'zingiz qo'shadiganini tanlang==, to'g'ri javob yo'q**
   Ovoz: «Ekranda uchta g'oya bor: koin do'koni uchun yangi sovg'alar, platformaga qorong'i mavzu va ota-onaga har hafta farzandi haqida hisobot. Qaysi birini qo'shgan bo'lardingiz? Bittasini tanlang. Bu yerda to'g'ri yoki noto'g'ri javob yo'q.»
   Bosish: «Rasmdagi **uchta g'oyadan birini** bosing — u zanjirning yechim bo'g'iniga tushadi»
   - Variantlar (sahnada): A «Koin do'koniga yangi sovg'alar» · B «Platformaga qorong'i mavzu» · C «Ota-onaga har hafta farzandi haqida hisobot»
3. **Tanlovingiz yechim bo'g'iniga tushdi. ==Chap tomoni bo'sh==: bu kimning qaysi og'rig'i?**
   Ovoz: «Tanlovingiz rasmda yechim bo'g'iniga tushdi. Endi chap tomonga qarang: og'riq bo'g'ini bo'sh. Bu g'oya kimning qaysi og'rig'ini yechadi? Bu savolga javob bera olmasangiz, g'oya qanchalik chiroyli bo'lmasin, u bezak bo'lib qolishi mumkin. Bugun shuni tekshirishni o'rganamiz.»
4. **Bugun yetti bosqich: ==og'riqdan boshlab mahsulotni ko'rish==, oxirida o'z kartangiz**
   Ovoz: «Dars yetti bosqichdan iborat. Avval ota-ona aslida nimani sotib olishini va dasturlash qanday o'zgarganini ko'ramiz. Keyin loyiha bilan mahsulotni ajratamiz va zanjirni yig'amiz. Zanjirni o'zingiz buzib ko'rasiz, AI g'oyalarini tekshirasiz va o'z mahsulot kartangizni boshlaysiz. Boshlaymiz.»
   - Reja: 01 Nimani sotib olishadi · 02 Nima o'zgardi · 03 Loyiha va mahsulot · 04 Zanjir · 05 Tanish mahsulot · 06 AI g'oyalari va kartangiz · 07 Sinfga tayyorgarlik
- Manba: 1-manba 1–2-slayd (manbadagi isitish o'rniga tuzoq — reja sahifasidagi qaror).

---

## 2 · Ota-ona kurs uchun aslida nima to'laydi  ← `Lesson` (asosiy tushuncha)
- Kicker: `1-bosqich · Nimani sotib olishadi` · Sarlavha: **Ota-ona HTML va CSS'ga emas, farzandining rivojlanishiga pul to'laydi**
- Sahna: zanjir rasmi shu misolda to'ladi: kim — ota-ona; og'riq — «farzandi telefonda vaqtini behuda o'tkazadi, kelajakka tayyor emas»; yechim — dasturlash kursi; qiymat — «fikrlaydigan, kelajakka tayyor bola». 3-segmentda yechim bo'g'ini ichida «dasturlash — vositalardan biri» yozuvi; 4-segmentda qiymat bo'g'ini yonadi.
1. **Ota-ona pul to'laydi. U aslida ==nimani sotib olayotganini== bilasizmi?**
   Ovoz: «Mahsulot haqidagi birinchi savol oddiy: odam nimaga pul to'laydi? Bizda bu ota-ona. U kurs uchun to'laydi. Nima deb o'ylaysiz, u HTML va CSS sotib olyaptimi?»
2. **Ota-onaning og'rig'i: ==telefondagi vaqt== farzandi kelajagiga ishlamayapti**
   Ovoz: «Sinov darsida ota-onalar ko'pincha shunday deydi: telefondagi vaqt farzandimning kelajagiga ishlasin, unga qarshi emas. Mana uning og'rig'i. U kodni emas, farzandi rivojlanishini istaydi. Ota-onaning tasavvurida dasturlash kelajakka chipta va zarur vosita.» · og'riq bo'g'ini
3. **Dasturlash — yechim ichidagi ==vositalardan biri==, maqsad emas**
   Ovoz: «Demak, kurs yechim, dasturlash esa shu yechim ichidagi vositalardan biri. Bugun bu vositalar qatoriga AI agentlar, dizayn va mahsulot fikrlashi ham qo'shilgan. Vosita o'zgarishi mumkin, ota-onaning og'rig'i esa o'zgarmaydi.» · yechim bo'g'ini
4. **Xulosa: odam ==qiymat uchun to'laydi==; bizda qiymat — fikrlaydigan, kelajakka tayyor bola**
   Ovoz: «Xulosa: ota-ona kod uchun emas, qiymat uchun to'laydi: fikrlaydigan, kelajakka tayyor farzand. Bugun har mahsulotni shunday o'qishni o'rganamiz: avval og'riq, keyin yechim, keyin qiymat. Rasmda ko'rgan zanjir butun kurs davomida biz bilan bo'ladi.» · qiymat bo'g'ini
- Manba: 1-manba 3–4-slayd («Не HTML и CSS. Родители приходят развить ребёнка»; iqtibos — manbada «типичный мотив родителя на пробном уроке», ya'ni umumlashtirilgan gap, kimningdir so'zma-so'z gapi emas — ovozda «ko'pincha shunday deydi» deb berilgan).

## 3 · Besh yilda dasturlash qanday o'zgardi  ← `Lesson`
- Kicker: `2-bosqich · Nima o'zgardi` · Sarlavha: **2021 yildan 2026 yilgacha AI kod yozishni qatorma-qator yordamdan butun mahsulotgacha olib keldi**
- Sahna: zanjir rasmi kichrayib tepada qoladi; ostida vaqt tasmasi besh nuqta bilan, segmentma-segment yonadi: 2021 Copilot — AI kod satrini davom ettiradi · 2022 ChatGPT — AI istalgan savolga javob beradi · 2024 agentlar kod yozadi — kichik dasturchi darajasidagi ish daqiqalarda · 2025 «vibe coding» — Andrej Karpathy yangi usulga nom beradi · 2026 agent topshiriq bo'yicha butun mahsulotni bir kechada yig'adi.
1. **Besh yil oldin ==bularning hech biri yo'q edi==; hozir esa har kuni ishlatiladi**
   Ovoz: «Ota-ona rivojlanish uchun to'laydi. Lekin rivojlanish vositalari juda tez o'zgarmoqda. Ekrandagi vaqt tasmasiga qarang. Besh yil oldin bularning hech biri yo'q edi.»
2. **2021 va 2022: avval ==AI kod satrini davom ettirdi==, keyin istalgan savolga javob berdi**
   Ovoz: «Ikki ming yigirma birinchi yilda Copilot chiqdi: AI dasturchi yozayotgan satrni davom ettira boshladi. Bir yildan keyin ChatGPT chiqdi va AI istalgan savolga javob bera boshladi.» · 2021, 2022
3. **2024 va 2025: ==agentlar o'zi kod yoza boshladi==, yangi usul nom oldi**
   Ovoz: «Ikki ming yigirma to'rtinchi yilga kelib agentlar o'zi kod yoza boshladi: kichik dasturchi bir kunda qiladigan ishni daqiqalarda. Ikki ming yigirma beshinchi yilda Andrej Karpathy bu usulga vibe coding deb nom berdi.» · 2024, 2025
4. **Xulosa: 2026 yilda agent ==topshiriq bo'yicha butun mahsulotni== bir kechada yig'adi**
   Ovoz: «Xulosa: bugun agent yaxshi yozilgan topshiriq bo'yicha butun mahsulotni bir kechada yig'a oladi. Demak, kod yozish arzonlashdi. Unda nima qimmatlashdi? Buni keyingi ekranda ikki yo'lni yonma-yon qo'yib ko'ramiz.» · 2026
- Manba: 1-manba 5-slayd (vaqt tasmasi); ⟨TEKSHIR⟩ — yillar: GitHub Copilot texnik ko'rinishi 2021-yil iyun, ChatGPT 2022-yil noyabr, Karpathy «vibe coding» 2025-yil fevral (WebSearch bilan tasdiqlanadi); «kichik dasturchi darajasi» — manbadagi baho, ovozda shunday aytiladi.

## 4 · Ilgari va hozir: qiymat ko'chdi  ← `Lesson`
- Kicker: `2-bosqich · Nima o'zgardi` · Sarlavha: **Ilgari qiymat «kim kod yoza oladi»da edi, hozir «kim nimani va nega qurishni biladi»da**
- Sahna: ikki yo'lak ustma-ust. Ilgari (6–12 oy): G'oya → Texnik topshiriq → Oylar davomida ishlab chiqish → Reliz → «ko'pincha hech kimga kerak emas» (qizil). Hozir (kunlar): Og'riq → Topshiriq (spek) → Agent bir kechada yig'adi → Haqiqiy foydalanuvchilar → Takrorlash (yashil halqa). 4-segmentda zanjir rasmidagi og'riq bo'g'ini yonadi: «Hozir» yo'li aynan shu bo'g'indan boshlanadi.
1. **Ilgari mahsulot ==olti oydan bir yilgacha== qurilardi va ko'pincha hech kimga kerak bo'lmasdi**
   Ovoz: «Avval eski yo'l. G'oya bor edi, undan texnik topshiriq yozilar, keyin oylar davomida dastur yozilar va oxirida reliz bo'lardi. Olti oydan bir yilgacha. Ko'pincha shu reliz hech kimga kerak bo'lmay chiqardi. O'shanda eng qimmat odam kod yoza oladigan odam edi.»
2. **Hozir yo'l ==og'riqdan boshlanadi== va kunlarda o'tadi**
   Ovoz: «Endi yangi yo'l. U g'oyadan emas, og'riqdan boshlanadi. Og'riqdan aniq topshiriq yoziladi, agent uni bir kechada yig'adi, keyin haqiqiy odamlar ishlatib ko'radi va mahsulot qayta-qayta yaxshilanadi. Hammasi oylar emas, kunlar oladi.»
3. **Kod yozishni agent oldi. ==Nimani va nega== qurishni hal qilish odamda qoldi**
   Ovoz: «Ikkala yo'lni solishtiring. Kod yozish qismini endi agent qiladi. Odamda qolgani: nimani qurish kerak va nega. Bozorda kod yozuvchilar emas, mahsulot yaratuvchilar yetishmaydi. Manbadagi bir gap buni yaxshi aytadi: texnik topshiriq bo'yicha ijrochi kasbi o'ldi, mahsulot yaratuvchi kasbi tug'ildi.»
4. **Xulosa: endi qiymat zanjirning boshida — ==to'g'ri og'riqni topish==da**
   Ovoz: «Xulosa: qiymat kod yozishdan nimani va nega qurishni hal qilishga ko'chdi. Rasmda bu og'riq bo'g'ini. Og'riq to'g'ri topilsa, agent qolganini tez quradi. Noto'g'ri topilsa, tez qurilgan narsa ham hech kimga kerak bo'lmaydi.»
- Manba: 1-manba 10-slayd («Разработка: раньше — и сейчас»), 12-slayd («Умерла профессия исполнителя по ТЗ. Родилась профессия создателя продуктов»).

## 5 · Tekshiruv 1 — endi qaysi ko'nikma qimmat  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **Agent topshiriq bo'yicha mahsulotni bir kechada yig'adi. Endi eng qimmat ko'nikma qaysi?**
- Material (`above`): «Hozir» yo'lagi — Og'riq → Topshiriq → Agent → Foydalanuvchilar → Takrorlash; «Agent» bosqichi kulrang «kod yozish — arzonlashdi» yozuvi bilan.
- Ovoz: «Ikki yo'lni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Agent topshiriq bo'yicha mahsulotni bir kechada yig'adi. Shunday dunyoda eng qimmat ko'nikma qaysi? Variantni tanlang.»
- Variantlar (to'g'risi — 3): 1 Kodni agentdan ham tezroq qo'lda yozish · 2 Iloji boricha ko'p framework va tilni bilish · 3 Qaysi og'riq uchun nima qurishni hal qilish · 4 Agentga uzun va chiroyli topshiriq yozish
- To'g'ri (ovoz): «To'g'ri. Kodni agent yozadi, lekin u nimani qurishni o'zi hal qilmaydi. Qaysi og'riq uchun, kim uchun va nima qurish kerakligini odam hal qiladi. Demak, endi eng qimmat narsa to'g'ri og'riqni topib, unga mos yechimni tanlash.» · qisqa: «Agent quradi; nimani va nega qurishni odam hal qiladi.»
- Isbot (`after`): zanjir rasmi — og'riq bo'g'ini yonadi, ostida «Hozir» yo'li shu bo'g'indan boshlanadi.
- Demak: «Endi eng qimmat narsa — to'g'ri og'riqni topib, unga mos yechimni tanlash.»
- Xato izohlari: 1 — «Qo'lda yozish ham kerak, lekin tezlikda agent yutadi; qiymat boshqa joyda.» · 2 — «Tillarni agent ham biladi; u bilmaydigani — nimani qurish kerakligi.» · 4 — «Topshiriqning uzunligi emas, ichidagi og'riq va mezon muhim.»
- Maslahat: «Agent nimani qila olmaydi? Rasmdagi qaysi bo'g'in odamda qoldi?»

---

## 6 · Loyiha, mahsulot, startap  ← `Lesson`
- Kicker: `3-bosqich · Loyiha va mahsulot` · Sarlavha: **Loyiha topshiriladi va tugaydi; mahsulot yashaydi va o'sadi; startap hali qidiradi**
- Sahna: uch ustun, har birida hayot chizig'i: **Loyiha** — boshlanish → topshirish → chiziq uziladi («keyin hech kim qaramaydi») · **Mahsulot** — chiziq davom etadi, ustida foydalanuvchilar, o'lchov, o'zgarish belgilari; «to'lanadi: pul, vaqt yoki e'tibor» · **Startap** — chiziq zigzag: sinov → xulosa → yana sinov, oxirida «tasdiqlandi → biznes». 4-segmentda zanjir rasmi: mahsulotda to'rt bo'g'in to'la, loyihada faqat yechim, startapda og'riq va yechim «?» belgili.
1. **Bir so'z ko'p chalkashadi: ==loyiha va mahsulot== bir narsa emas**
   Ovoz: «Mahsulot so'zi ko'p ishlatiladi, lekin ko'pincha loyiha bilan chalkashtiriladi. Ikkalasi ham kod yozishni talab qiladi, ikkalasi ham ekranda bir xil ko'rinishi mumkin. Farqi ularning hayotida.»
2. **Loyihaning ==boshi va oxiri bor==: topshirildi — tugadi**
   Ovoz: «Loyiha boshlanadi va tugaydi. Diplom uchun sayt, baho uchun lending, buyurtma bo'yicha topshiriq. Topshirildi, baho olindi va undan keyin unga hech kim qaramaydi. Bu yomon emas: har mahsulot ham loyihadan boshlanadi.» · Loyiha
3. **Mahsulot ==yashaydi==: foydalanuvchisi bor, o'lchanadi, o'zgaradi, unga to'lashadi**
   Ovoz: «Mahsulot kimningdir og'rig'ini yechadi va topshirilgandan keyin ham yashaydi. Uning foydalanuvchilari bor, u o'lchanadi va o'zgaradi. Unga to'lashadi: pul bilan, vaqt bilan yoki e'tibor bilan. Startap esa qidiruv rejimi: og'riq ham, yechim ham hali tasdiqlanmagan, sinovlar shu tasdiqlanguncha davom etadi.» · Mahsulot, Startap
4. **Xulosa: mahsulotda ==zanjirning to'rt bo'g'ini ham bor==; loyihada ko'pincha faqat yechim**
   Ovoz: «Xulosa: zanjir rasmiga qarang. Mahsulotda to'rt bo'g'in ham bor: og'riq, yechim, qiymat va metrika. Loyihada ko'pincha faqat yechim bo'ladi. Startapda og'riq va yechim bor, lekin hali so'roq belgisi bilan. Uni tekshirish CustDev darsining mavzusi.»
- Manba: 1-manba 15-slayd («Проект · Продукт · Стартап»; kitob: Marty Cagan, «Inspired»); m7-01 RECAPS («Loyihani «yomon» demang — har mahsulot loyihadan boshlanadi»).

## 7 · Tekshiruv 2 — uch tavsifni saralang  ← Saralash (yangi)
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4 — saralang` · Sarlavha: **Uch tavsif: qaysi biri loyiha, qaysi biri mahsulot, qaysi biri startap?**
- Shart (`task`): «Qoida: loyiha topshiriladi va tugaydi; mahsulot foydalanuvchisi bilan yashaydi va o'lchanadi; startap og'riq va yechimni hali qidiradi. **Tavsifni bosing, keyin uning ustunini bosing.**» · `lockHint`: «Uch tavsifni joyiga qo'ying»
- Ovoz (`q`): «Endi o'zingiz ajrating. Ikkinchi tekshiruv. Ekranda uchta tavsif bor. Har birini loyiha, mahsulot yoki startap ustuniga qo'ying.»
- Kartalar:
  | Tavsif | To'g'ri ustun | Xato bo'lsa izoh |
  |---|---|---|
  | «Bitiruv uchun do'kon sayti qildim: komissiya ko'rdi, baho qo'ydi, sayt boshqa ochilmadi» | Loyiha | «Foydalanuvchisi yo'q, topshirilgandan keyin hech kim ishlatmadi — bu loyiha.» |
  | «Guruh uchun Telegram bot: har kuni 40 ta o'quvchi uy vazifasini shu bot orqali topshiradi, mentor qaysi bosqichda qotishlarini kuzatadi» | Mahsulot | «Har kuni ishlatiladi va o'lchanadi — bu mahsulot.» |
  | «Ota-onalar uchun hisobot g'oyasi: uchta mentor bilan gaplashdik, og'riq hali aniq emas, bu hafta ikkita sinov qilamiz» | Startap | «Og'riq hali tasdiqlanmagan, sinov davom etyapti — bu startap.» |
- To'g'ri (ovoz, `ok`): «To'g'ri. Do'kon sayti topshirildi va tugadi, bu loyiha. Bot har kuni ishlatiladi va o'lchanadi, bu mahsulot. Hisobot g'oyasida og'riq hali tekshirilmoqda, bu startap. Demak, farqni ekranidan emas, hayotidan bilasiz: kim ishlatadi, nima o'lchanadi va nima hali tasdiqlanmagan.»
- Qisqa (`okShort`): «Sayt — loyiha (tugadi) · Bot — mahsulot (ishlatiladi, o'lchanadi) · Hisobot g'oyasi — startap (tekshirilmoqda).»
- Maslahat (`hint`): «Har tavsifda qarang: topshirilgandan keyin uni kimdir ishlatyaptimi? Og'riq tasdiqlanganmi?»
- KOD: yangi `Sort` sahnasi (`parts/02p-pm.jsx`): kartalar va ustunlar, bosish bilan ham ishlaydi (sudrash ixtiyoriy), har xato joylashda izoh; JTBD (iqtiboslarni guruhlash) va MVP («hozir / keyin») darslarida ham ishlatiladi.

---

## 8 · Zanjir: og'riq → yechim → qiymat  ← `Lesson`
- Kicker: `4-bosqich · Zanjir` · Sarlavha: **Har mahsulot uch bo'g'indan o'qiladi: kimning og'rig'i, eng qisqa yechim va odam hayotidagi o'zgarish**
- Sahna: zanjir rasmi «Haftalik hisobot» misolida bo'g'inma-bo'g'in to'ladi; har bo'g'in ostida savol: Og'riq — «Odamga nima xalaqit beradi? Haqiqiy, o'ylab topilmagan» · Yechim — «Og'riqni yo'qotadigan eng qisqa yo'l, «bilganimizning hammasi» emas» · Qiymat — «Odam hayotida nima o'zgardi? Aynan shunga to'lashadi».
1. **Endi butun kurs tayanadigan zanjirni yig'amiz: ==og'riq, yechim, qiymat==**
   Ovoz: «Mahsulotni loyihadan ajratdik. Endi har mahsulotni o'qish usulini yig'amiz. U uch bo'g'inli zanjir: og'riq, yechim va qiymat. Misol uchun platformaning haqiqiy g'oyasini olamiz: ota-onaga haftalik hisobot.»
2. **Og'riq: ota-ona ==Demo Day'lar orasida== farzandining o'sishini ko'rmaydi**
   Ovoz: «Birinchi bo'g'in og'riq. Unda doim kimning og'rig'i ekani aytiladi. Bizda ota-ona: u farzandining o'sishini faqat Demo Day'da ko'radi, oradagi oylarda esa bilmaydi. Og'riq haqiqiy bo'lishi kerak, o'ylab topilgan emas. Buni qanday tekshirishni CustDev darsida o'rganasiz.» · og'riq
3. **Yechim — ==eng qisqa yo'l==: haftalik hisobot, ichida nima o'tilgani, koinlar va loyiha surati**
   Ovoz: «Ikkinchi bo'g'in yechim. Bu og'riqni yo'qotadigan eng qisqa yo'l, qila oladiganimizning hammasi emas. Bizda haftalik hisobot: bu hafta nima o'tildi, nechta koin yig'ildi va loyihaning surati. Mobil ilova ham, katta kabinet ham shart emas.» · yechim
4. **Qiymat — ota-ona hayotidagi o'zgarish: ==xotirjamlik, ishonch==, o'qishni davom ettirish**
   Ovoz: «Uchinchi bo'g'in qiymat: odam hayotida nima o'zgardi. Ota-ona xotirjam bo'ladi, markazga ishonadi va farzandining o'qishini davom ettiradi. Odamlar aynan qiymat uchun to'laydi, hisobotning o'zi uchun emas.» · qiymat
5. **Xulosa: zanjirni ==chapdan o'ngga== o'qing; yechimdan boshlansa, og'riq ko'pincha topilmaydi**
   Ovoz: «Xulosa: har mahsulotni chapdan o'ngga o'qing: kimning qaysi og'rig'i, uni qaysi eng qisqa yo'l yo'qotadi va odam hayotida nima o'zgaradi. G'oya yechimdan boshlansa, unga og'riq keyin qidiriladi va ko'pincha topilmaydi.»
- Manba: 1-manba 18-slayd («Думать от боли, а не от фичи»: Боль — Родитель не видит прогресса ребёнка между Demo Day → Решение — Еженедельный отчёт: что прошли, коины, фото проекта → Ценность — Спокойствие → доверие → продление обучения).

## 9 · To'rtinchi bo'g'in — metrika  ← `Lesson`
- Kicker: `4-bosqich · Zanjir` · Sarlavha: **Qiymat bo'lganini bitta son ko'rsatadi — metrika; usiz zanjir tugamaydi**
- Sahna: zanjirga to'rtinchi bo'g'in qo'shiladi: Metrika — «o'qishni davom ettirgan oilalar ulushi». 3-segmentda bo'g'in ostida kasr ko'rinishi: «keyingi oyga to'lagan oilalar ÷ hisobot olgan oilalar» va «oldin / keyin» ikki ustuncha (raqamsiz, «?» bilan). 4-segmentda to'rt bo'g'in birga yonadi.
1. **Qiymat bo'ldimi? Buni ==his bilan emas, son bilan== bilamiz**
   Ovoz: «Zanjirning uchala bo'g'ini tayyor. Lekin qiymat haqiqatan bo'ldimi, buni qayerdan bilamiz? Ota-ona xotirjam bo'ldi deyish oson. Mahsulotda bunday gap son bilan tekshiriladi. Shuning uchun zanjirga to'rtinchi bo'g'in qo'shamiz: metrika.»
2. **Haftalik hisobot uchun metrika: ==o'qishni davom ettirgan oilalar== ulushi**
   Ovoz: «Haftalik hisobotning qiymati ishonch va o'qishni davom ettirish edi. Demak, metrika shu: hisobot olgan oilalardan qanchasi keyingi oyga ham to'ladi. Bu son o'ssa, qiymat bor. O'zgarmasa, hisobot chiroyli, lekin ota-onaning og'rig'iga tegmagan.»
3. **Metrika ==ikki son bilan== yoziladi: kimlardan qanchasi; va oldin bilan solishtiriladi**
   Ovoz: «Metrikani doim kasr qilib yozing: kimlardan qanchasi. Bizda keyingi oyga to'lagan oilalar hisobot olgan oilalarga bo'linadi. Va bu son hisobotdan oldingi son bilan solishtiriladi. Metrikalarni qanday tanlash va o'qishni kursdagi alohida darsda chuqur ko'rasiz.»
4. **Xulosa: zanjir to'rt bo'g'inli — ==og'riq, yechim, qiymat, metrika==**
   Ovoz: «Xulosa: endi zanjir to'liq: og'riq, yechim, qiymat va metrika. Metrika qiymatni son bilan tekshiradi. Shu to'rt bo'g'in har mahsulotning qisqa pasporti. Uni ishlatishni o'rganish uchun keyingi ekranda zanjirni ataylab buzamiz.»
- Manba: 1-manba 21-slayd (4-savol «Как они измеряют успех?»), 16-slayd (shu shoxning metrikasi — «своевременная оплата»); kasr qoidasi — 5-manba («Метрики вашего продукта — дробями»).

## 10 · Xato qilib ko'ramiz: og'riqni olib tashlaymiz  ← `Lesson` + `act`
- Kicker: `4-bosqich · Zanjir` · Sarlavha: **Og'riq bo'g'ini olib tashlansa, yechim qoladi, lekin uni nima bilan o'lchashni hech kim aytolmaydi**
- Sahna: to'liq zanjir. 0-segmentda og'riq bo'g'inida qizil «✕ Olib tashlash» tugmasi yonadi. Bosilgach: og'riq bo'g'ini bo'shab «?» bo'ladi; yechim yolg'iz qoladi va ustiga «bezak» muhri bosiladi; qiymat va metrika xiralashib «?» bo'ladi. 3-segmentda tuzatish: og'riq qaytadi, zanjir yashil yonadi.
0. **Endi zanjirni o'zingiz buzasiz: ==og'riq bo'g'inini olib tashlang==**
   Ovoz: «To'rt bo'g'inli zanjir tayyor. Endi uni ataylab buzamiz va nima bo'lishini ko'rasiz. Og'riq bo'g'inidagi olib tashlash tugmasini bosing.»
   Bosish: «Og'riq bo'g'inidagi **«✕ Olib tashlash»** tugmasini bosing»
1. **Og'riq yo'q — yechim yolg'iz qoldi: ==hisobot bor, lekin kim uchun?==**
   Ovoz: «Og'riqni olib tashladingiz. Haftalik hisobot joyida turibdi va tashqi ko'rinishi o'zgarmadi. Lekin endi savolga javob yo'q: bu hisobot kim uchun va nima uchun kerak? Qiymat bo'g'ini so'roq belgisiga aylandi.»
2. **Qiymat bo'lmasa, ==metrika ham yo'qoladi==: nimani o'lchashni bilmaysiz**
   Ovoz: «Qiymat noma'lum bo'lsa, metrika ham yo'qoladi. Nimani o'lchaysiz? Hisobot ochilganlar sonini? Lekin ochilsa ham, ota-onaga yordam berdimi, bilib bo'lmaydi. Rasmga qarang: yechim yolg'iz, qolgan bo'g'inlar xira. Bunday funksiyani bezak deyishadi.»
3. **Demak, og'riqsiz funksiya — ==bezak==; tuzatish: avval kimning og'rig'ini yozing**
   Ovoz: «Demak, sabab bitta: zanjirning boshi olib tashlandi. Og'rig'i yo'q funksiya bezak: chiroyli, lekin nima uchun ekani noma'lum. Tuzatish oddiy: og'riqni qaytaramiz va zanjir yana to'liq ishlaydi. Har yangi g'oyada birinchi savol shu: bu kimning qaysi og'rig'ini yechadi?»
- Manba: 1-manba 18-slayd («антипаттерн: «Давайте добавим фичу!» — а какую боль она решает? Нет ответа — это украшение, а не продукт»).

## 11 · Tuzoqqa qaytamiz: uch g'oya zanjirda  ← `Lesson`
- Kicker: `4-bosqich · Zanjir` · Sarlavha: **Boshidagi uch g'oya zanjirda: qaysi birida og'riq bo'g'ini to'ladi?**
- Sahna: uch qisqa zanjir ustma-ust (1-ekrandagi g'oyalar); mentorning 1-ekrandagi tanlovi belgilangan («Sizning tanlovingiz»). A «Koin do'koniga yangi sovg'alar»: og'riq «?» — taxmin: «sovg'alar zerikarli bo'lib qolgandir» (tekshirilmagan) · B «Qorong'i mavzu»: og'riq «?» — hech kim aytmagan · C «Haftalik hisobot»: og'riq to'liq, manbada aytilgan.
1. **Dars boshidagi uchta g'oyani endi ==zanjirga qo'yib tekshiramiz==**
   Ovoz: «Dars boshida uchta g'oyadan birini tanlagan edingiz. Endi uchalasini zanjirga qo'yamiz va har birida og'riq bo'g'ini to'ladimi, ko'ramiz.»
2. **Koin sovg'alari va qorong'i mavzu: ==og'riq bo'g'ini bo'sh== yoki faqat taxmin**
   Ovoz: «Koin do'koniga yangi sovg'alar. Kimning og'rig'i? Balki sovg'alar o'quvchilarga zerikarli bo'lib qolgandir, lekin bu faqat taxmin, hech kim aytmagan. Qorong'i mavzu ham shunday: chiroyli, lekin uni so'ragan og'riq yo'q.»
3. **Haftalik hisobotda zanjir to'liq: ==kim, og'riq, qiymat va metrika== aytilgan**
   Ovoz: «Haftalik hisobotda zanjir to'liq: ota-ona, uning og'rig'i, xotirjamlik va o'qishni davom ettirish, oilalar ulushi. Boshqa ikki g'oya yomon degani emas. Ular uchun avval og'riqni topish kerak.»
4. **Xulosa: g'oyani tanlashdan oldin ==zanjirni to'ldiring==; og'riq taxmin bo'lsa — tekshiring**
   Ovoz: «Xulosa: g'oyani yoqqani uchun emas, zanjiri to'lgani uchun tanlang. Og'riq bo'g'ini bo'sh bo'lsa, bu bezak. Unda faqat taxmin bo'lsa, bu gipoteza va uni tekshirish kerak. Tekshirish usulini CustDev darsida o'rganasiz.»
- Manba: 1-manba 18-slayd; tuzoq — reja sahifasi (1-dars kartasi).

## 12 · Tekshiruv 3 — beshta g'oyadan bezaklarni toping  ← Hammasini topish
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4 — hammasini toping` · Sarlavha: **Platforma uchun beshta g'oya. Og'rig'i aytilmaganlarini — bezaklarni — toping**
- Shart (`task`): «Qoida: mahsulot g'oyasi kimning qaysi og'rig'idan boshlanadi. Bu ro'yxatda uchta g'oyada og'riq umuman aytilmagan. **Har birini bosing.**» · `lockHint`: «Uchta bezakni toping»
- Ovoz (`q`): «Endi o'zingiz toping. Uchinchi tekshiruv. Ekranda platforma uchun beshta g'oya. Uchtasida og'riq umuman aytilmagan, ular bezak. Har birini bosing.»
- Ro'yxat:
  | # | G'oya | Bezakmi | Topilgach |
  |---|---|---|---|
  | 1 | «Profilga 3D avatar qo'shamiz — zamonaviy ko'rinadi» | **ha** | «Kimning og'rig'i? Aytilmagan — bezak» |
  | 2 | «Uyda vazifada qotib qolgan o'quvchi so'rashga odam topolmay tashlab ketadi → 24/7 AI yordamchi» | yo'q | — |
  | 3 | «Bosh sahifaga animatsiyali banner — ko'zni quvontiradi» | **ha** | «Og'riq yo'q, faqat chiroy — bezak» |
  | 4 | «O'quvchi dars havolasini chatlardan qidirib kechikadi → bosh sahifada «darsga qo'shilish» tugmasi» | yo'q | — |
  | 5 | «Reytingga yangi ranglar — raqobat qiziqroq bo'ladi» | **ha** | «Kim, qachon, nima qiyin — yo'q; bezak» |
- Xato bosilsa: 2 — «Bu yerda og'riq bor: o'quvchi uyda qotib qolib, tashlab ketadi.» · 4 — «Bu yerda og'riq bor: havolani qidirib darsga kechikadi.»
- To'g'ri (to'rttasi emas — uchtasi topilgach `ok`): «Uchalasini ham topdingiz. Avatar, banner va reyting ranglari chiroyli, lekin hech birida kimning qaysi og'rig'i aytilmagan. AI yordamchi va darsga qo'shilish tugmasida esa og'riq bor. Demak, g'oyani o'qiganda birinchi navbatda og'riq bo'g'inini qidiring: u bo'sh bo'lsa, g'oya bezak.»
- Maslahat: «Har g'oyada qarang: kim va unga nima xalaqit beryapti, yozilganmi?»
- Manba: 2- va 4-g'oya — 1-manba 17-slayd (LMS vidjetlari: «Mentor yordami 24/7», «Jonli vebinar vidjeti»; og'riqlari manbadan); 1, 3, 5 — biz yozgan namuna.

---

## 13 · Amaliyot 1 — Yandex Go'ni zanjirga yoying  ← Zanjir yig'ish (yangi sahna)
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 5–7 daqiqa` · Sarlavha: **Yandex Go: sakkiz kartadan to'rttasini zanjirning to'g'ri bo'g'iniga qo'ying** · `lockHint`: «Zanjirning to'rt bo'g'inini to'ldiring»
- Sahna: zanjir rasmi bo'sh; pastda 8 karta (aralash). Karta bosilsa — u qaysi bo'g'inga tushishini tanlaysiz (yoki sudraysiz). To'g'ri joy — yashil; xato — karta qaytadi va bir gapli sabab chiqadi. To'rtta to'g'ri karta qo'yilgach zanjir yonadi.
- Kartalar:
  | Karta | Joyi | Xato bo'lsa izoh |
  |---|---|---|
  | «Kechqurun ko'chada taksi kutish: narx noma'lum, haydovchi bilan savdolashish kerak» | Og'riq | — |
  | «Ilovada manzil yoziladi: narx oldindan ko'rinadi, mashina xaritada keladi» | Yechim | — |
  | «Tez va xotirjam yetib borish, narx bo'yicha tortishuv yo'q» | Qiymat | — |
  | «Haftasiga yakunlangan safarlar soni (taxmin)» | Metrika | — |
  | «Ilovaning sariq logotipi» | — (bezak) | «Bu chiroy, hech kimning og'rig'i emas.» |
  | «Haydovchiga yulduzcha qo'yish» | — (yechim ichidagi qism) | «Bu yechimning bir bo'lagi; asosiy yo'l — oldindan narx va xaritadagi mashina.» |
  | «Ilovani yuklab olganlar soni» | — (metrika emas) | «Yuklab olish qiymatni ko'rsatmaydi: odam yetib bordimi — safar soni ko'rsatadi.» |
  | «Haydovchilar ko'p pul topadi» | — (boshqa odamning qiymati) | «Bu haydovchining qiymati; zanjir yo'lovchi uchun yig'ilmoqda.» |
1. **Endi tanish mahsulot: Yandex Go. ==Sakkiz kartadan to'rttasi== zanjirga tushadi**
   Ovoz: «Endi navbat sizga. Tanish mahsulotni zanjirga yoyamiz: Yandex Go. Pastda sakkizta karta bor. Ulardan faqat to'rttasi zanjirga tushadi: og'riq, yechim, qiymat va metrika. Qolganlari chalg'itadi.»
2. **Kartani bosing va bo'g'inni tanlang; xato bo'lsa, ==karta sababi bilan qaytadi==**
   Ovoz: «Kartani bosing va uni qaysi bo'g'inga qo'yishni tanlang. Xato joy tanlasangiz, karta qaytadi va nega mos emasligi yoziladi. Metrika kartasida taxmin degan belgi bor: kompaniyaning ichki raqamini bilmaymiz, bu bizning taxminimiz.»
3. **To'rt bo'g'in to'lmaguncha Davom ochilmaydi. ==Yo'lovchi ko'zi bilan== o'ylang**
   Ovoz: «To'rt bo'g'in to'lmaguncha Davom ochilmaydi. Zanjirni yo'lovchi uchun yig'yapmiz, haydovchi uchun emas. Demak, shu amaliyotdan keyin siz istalgan tanish mahsulotni og'riqdan boshlab to'rt bo'g'inga yoya olasiz va bezakni zanjirdan ajratasiz.»
- Isbot: to'rt bo'g'in to'g'ri (`practiceDone` hisobiga kiradi).
- Manba: 1-manba 21-slayd (amaliyot: «Telegram · Click/Payme · Yandex Go · Uzum»; to'rt savol); karta matnlari — biz yozgan namuna, metrika «taxmin».

---

## 14 · AI taklif qilgan funksiyalar: ikki topshiriq  ← `Lesson`
- Kicker: `6-bosqich · AI g'oyalari va kartangiz` · Sarlavha: **AI bir daqiqada beshta funksiya taklif qiladi. Har birida zanjir bormi — buni siz tekshirasiz**
- Sahna: ikki ustun — topshiriqlar matni aynan; ostida AI ro'yxati, har g'oya yonida to'rt kichik bo'g'in belgisi (to'lgan/bo'sh) ⟨AI⟩.
- **1-topshiriq (aynan, ekranda):** «Bolalar uchun dasturlash o'quv markazining o'quv platformasiga (LMS) qo'shish uchun 5 ta yangi funksiya taklif qil.»
- **2-topshiriq (aynan, ekranda):** «Bolalar uchun dasturlash o'quv markazining o'quv platformasiga (LMS) 5 ta yangi funksiya taklif qil. Har biri uchun zanjirni yoz: kimning og'rig'i (kim, qachon, nima qiyin) → yechim (og'riqni yo'qotadigan eng qisqa yo'l) → qiymat (odam hayotida nima o'zgaradi) → metrika (o'zgarishni qaysi son ko'rsatadi). Og'rig'i aytilmagan funksiya taklif qilma.»
- AI: Gemini, har topshiriq yangi chatda; foydalanuvchi yurgizadi → `manba/mahsulot-ai/1-oddiy.md`, `2-zanjir.md`, `XULOSA.md`.
1. **Yangi bosqich: ==endi g'oyani AI beradi==, sizning ishingiz — zanjir bilan tekshirish**
   Ovoz: «Endi yangi bosqich. O'quvchilar ham, siz ham g'oyani ko'pincha AI'dan so'raysiz. AI bir daqiqada beshta funksiya beradi. Ularning qaysi biri mahsulot, qaysi biri bezak? Sizning ishingiz shuni zanjir bilan tekshirish.»
2. **Birinchi topshiriq oddiy gap bilan: ==platformaga beshta funksiya== taklif qil**
   Ovoz: «Gemini'ga ikki xil topshiriq berdik. Birinchisi oddiy gap bilan, ko'pchilik shunday yozadi: o'quv platformasiga beshta yangi funksiya taklif qil. Ekranda topshiriq aynan va Gemini bergan ro'yxat.» · ⟨AI⟩
3. **Ikkinchisida ==zanjirni o'zimiz so'radik==: har funksiyaga og'riq, yechim, qiymat, metrika**
   Ovoz: «Ikkinchi topshiriqda har funksiya uchun zanjirni so'radik va og'rig'i aytilmagan funksiyani taqiqladik. Ekranda ikkinchi ro'yxat.» · ⟨AI⟩
4. **Natija: ==⟨AI: nechta g'oyada og'riq aytilgan, nechtasi bezak⟩==**
   Ovoz: ⟨AI — natija kelgach: har ro'yxatda nechta g'oyada og'riq bor; og'riq bor, lekin «kim» umumiy («o'quvchilar») bo'lsa — shu ham aytiladi; AI hammasini to'g'ri yozsa — shunday aytiladi⟩
5. **Xulosa: ==zanjirni topshiriqning o'zida so'rang== va baribir og'riqni o'zingiz tekshiring**
   Ovoz: ⟨AI — natijaga qarab; qolip: «Xulosa: AI g'oyani tez beradi, lekin og'riq haqiqiymi, buni bilmaydi. Zanjirni topshiriqning o'zida so'rang va baribir har og'riqni tekshiring: kim aytgan, qachon bo'lgan.»⟩
- Manba: M56 (ikki topshiriq), reja sahifasidan o'zgarish: rejadagi «guruh dashbordi» topshirig'i o'rniga — GATE M savoli 3.

## 15 · Tekshiruv 4 — AI ro'yxatidagi bezak  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4 — qaysi g'oya bezak?` · Sarlavha: **⟨AI⟩ Gemini bergan ro'yxatda og'rig'i aytilmagan g'oya bor. O'sha qatorni bosing**
- Material: AI ro'yxati aynan; tuzatish — biz yozgan zanjir («Tuzatish: biz»).
- Ovoz, to'g'ri, maslahat, Demak — ⟨AI⟩. **AI hamma g'oyada og'riq yozgan bo'lsa:** savol «Qaysi g'oyaning og'rig'i eng aniq (kim, qachon, nima qiyin)?» variantli tekshiruvga aylanadi va «Gemini bu safar bezak bermadi» deyiladi.

## 16 · Amaliyot 2 — mahsulot kartangiz  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **GitHub'da mahsulot kartangiz: o'nta muammo, uchta og'riq nomzodi va bitta zanjir** · `tableAt: 4`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Repo va fayl | GitHub'da yangi repo oching (masalan `mahsulot`), ichida `mahsulot.md` fayli; birinchi qator — `# Mahsulot kartasi` | fayl ochiq |
  | 2 | O'nta muammo | `## Muammolar` bo'limiga atrofingizdagi o'nta muammoni yozing: o'zingiz, o'quvchilar, ota-onalar, hamkasblar. Har biri bir gapda: kim, qachon, nima qiyin | 10 qator |
  | 3 | Og'riq nomzodlari | O'ntadan ikki-uchtasini tanlang — siz yechmoqchi bo'lgan og'riqlar; `## Og'riq nomzodlari` bo'limiga | 2–3 qator |
  | 4 | Zanjir | Bitta nomzod uchun `## Zanjir`: og'riq → yechim → qiymat → metrika, har biri bir gapda | 4 qator |
- Isbot: «Eng kuchli og'riq nomzodingiz bir gapda» · placeholder: «kim, qachon va nima qiyin — bir gapda» · KOD: ≥ 6 so'z va yechim fe'li yo'q — `/(qilamiz|qo'shamiz|yaratamiz|quramiz|bot|ilova|sayt|funksiya)/i` bo'lsa rad. Xato izohi: «Bu gapda yechim bor («bot», «qo'shamiz»…). Og'riq bo'g'inida faqat odam va unga nima xalaqit berishi yoziladi.» · qisqa bo'lsa: «Kim, qachon va nima qiyin — uchalasi bitta gapda bo'lsin.»
- «Qiynalyapsizmi?» (oyna; CustDev GATE M 5-javob):
  | Holat | Yechim |
  |---|---|
  | O'nta muammo topolmayapman | Bir kuningizni eslang: qayerda kutdingiz, nimani qayta-qayta qildingiz, nimadan asabiylashdingiz. O'quvchi va ota-onalar savollari ham muammo manbai |
  | Muammo yozsam, yechim chiqib ketyapti | Gapdan yechimni olib tashlang: «bot kerak» emas, «kim, qachon, nima qiyin» |
  | GitHub'da repo ochish | github.com → New repository → nom → Create; fayl: Add file → Create new file |
  | Isbot qabul qilinmayapti | Ekrandagi izohni o'qing: qaysi so'z yechim ekanini aytadi |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z kartangiz: ==GitHub'da bitta fayl==, kurs oxirigacha shu fayl to'lib boradi**
   Ovoz: «Endi o'z mahsulotingizni boshlaysiz. Kurs davomida har dars bitta faylga bitta bo'lim qo'shadi va oxirida bu fayl pitchga aylanadi. Fayl GitHub'da turadi, uyga vazifani ham shu link bilan topshirasiz. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–2-qadam: repo, fayl va ==o'nta muammo== — har biri bir gapda**
   Ovoz: «Birinchi qadamda GitHub'da yangi repo va ichida mahsulot md faylini oching. Ikkinchi qadamda atrofingizdagi o'nta muammoni yozing: o'zingiz, o'quvchilar, ota-onalar va hamkasblar. Har birida kim, qachon va nima qiyin bo'lsin.»
3. **3–4-qadam: ==og'riq nomzodlari== va bittasi uchun to'liq zanjir; isbot — eng kuchli nomzod**
   Ovoz: «Uchinchi qadamda o'ntadan ikki-uchtasini tanlang: siz yechmoqchi bo'lgan og'riqlar. To'rtinchisida bittasi uchun zanjirni yozing. Isbot maydoniga eng kuchli og'riq nomzodingizni bir gapda yozing. Unda yechim bo'lmasin: na bot, na ilova.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. To'rtala katakcha va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin sizda mahsulot kartasi bor: o'nta muammo, og'riq nomzodlari va bitta to'liq zanjir.»
- Manba: 1-manba 23-slayd (uyga vazifa: 10 muammo, 2–3 og'riq nomzodi); kursning «mahsulot kartasi» g'oyasi (`00-REJA.md` 3-bo'lim, 6-g'oya).

---

## 17 · Sinfga tayyorgarlik: uch o'quvchi darsi  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `3-Modul 2-dars · 3-Modul 3-dars · 9-Modul 1-dars` · Sarlavha: **Uch o'quvchi darsi: og'riqdan yechimga, muammoni topish, loyiha va mahsulot**
- Sahna: uch karta vaqt tasmasi bo'ylab; 4-segmentda so'zlar jadvali.
1. **3-Modul, 2-dars: o'quvchi ==har funksiyani o'z muammosiga== bog'laydi; muammosiz — «egasiz yechim»**
   Ovoz: «Endi sinfga tayyorgarlik, ikki ekran. Uchinchi modul, ikkinchi dars: muammodan yechimga. O'quvchi har funksiyani qaysi muammoga dori ekanini topadi. Muammosi topilmagan funksiyani bu darsda egasiz yechim deyishadi. Bu bizning bezakning o'zi.»
2. **3-Modul, 3-dars: muammoni ==kuzatuv va sharhlardan== topish, o'nta muammo va reyting**
   Ovoz: «Keyingisi uchinchi modul, uchinchi dars: muammoni qanday topamiz. O'quvchi muammoni odamning qilgan ishida va past baholi sharhlarda qidiradi, o'z atrofidan o'nta muammo yozadi va ularni ikki baho bilan saralaydi. Bugungi amaliyotingiz shu ishning mentor varianti.»
3. **9-Modul, 1-dars: ==loyiha va mahsulot farqi==, atrofdan beshta muammo**
   Ovoz: «Uchinchisi to'qqizinchi modul, birinchi dars: loyihangiz kimga kerak. O'quvchi loyiha bilan mahsulotni ajratadi va atrofidan beshta muammo topadi. Bu darsda bir yaxshi gap bor: loyihani yomon demang, har mahsulot loyihadan boshlanadi.»
4. **Xulosa: o'quvchi darsida ==«og'riq» emas, «muammo»==; «bezak» o'rniga «egasiz yechim»**
   Ovoz: «Xulosa: o'quvchi darslarida og'riq emas, muammo deyiladi, bezak o'rniga esa egasiz yechim. Zanjirning o'zi bir xil: kim, muammo, yechim. Sinfda o'quvchi so'zini ishlating, ma'nosi bugungi bilan bir.»
   | Mentor darsida | O'quvchi darsida |
   |---|---|
   | og'riq | muammo |
   | bezak | egasiz yechim |
   | zanjir: og'riq → yechim → qiymat → metrika | kim · muammo · yechim (karta) |
   | loyiha · mahsulot · startap | loyiha · mahsulot |
- Manba: `src/2-Modull/PmLesson4.jsx` (17 ekran; RECAPS 5 «Egasiz yechim»; App.jsx sub: «har bir feature — qaysi og'riqqa dori?»), `src/2-Modull/PmMuammoIzlash.jsx` (18 ekran; `SCREEN_INTENTS` s2, s4, s8, s9), `src/7-Modull/PmProductProblemLesson.jsx` (17 ekran; «Loyihani «yomon» demang — har mahsulot loyihadan boshlanadi»). LMS raqami — App.jsx slug m2/m7 → id 3/9 ⟨TEKSHIR⟩.

## 18 · O'quvchilar xato qiladigan joylar va savollari  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Sarlavha: **Beshta xato va tayyor javoblar — hammasini bugun zanjirda ko'rdingiz**
- Sahna: 5 karta (xato · zanjirda qayer · nima deysiz) + «O'quvchi so'rasa» — 5 ochiladigan karta.
- Kartalar:
  | # | Xato | Zanjirda | Nima deysiz |
  |---|---|---|---|
  | 1 | G'oyani yechimdan boshlaydi: «bot qilaman» | og'riq bo'sh | «Kimning qaysi muammosi? Avval shuni yozing» |
  | 2 | Muammoni yechim bilan yozadi: «menga bot kerak» | og'riqda yechim | «Botni olib tashlang: kim, qachon, nima qiyin?» |
  | 3 | «Hammaga kerak» deydi | kim umumiy | «Aniq bitta odamni ayting: kim, qayerda» |
  | 4 | Muammoni o'ylab topadi, hech kimdan eshitmagan | og'riq taxmin | «Buni kim aytdi yoki qayerda ko'rdingiz?» |
  | 5 | Loyihani «yomon» deb uyaladi | — | «Har mahsulot loyihadan boshlanadi» |
- O'quvchi so'rasa:
  - «AI hammasini yozsa, nega kodni o'zimiz o'rganamiz?» → Uch sabab: kodni tushunmagan odam agentga noaniq topshiriq yozadi va noaniq mahsulot oladi; agent ishonch bilan xato qiladi — uni faqat kodni o'qiy oladigan odam ushlaydi; «buz va tuzat» mashqlari shuning uchun dasturda bor.
  - «Mening saytim mahsulotmi?» → Uni topshirgandan keyin kimdir o'z ishi uchun ishlatadimi? Ishlatsa — mahsulot bo'lib ishlaydi.
  - «Bezakning nimasi yomon, chiroyli-ku?» → Yomon emas, lekin u hech kimning muammosini yechmaydi va nimani o'lchashni bilmaysiz; avval muammo, keyin chiroy.
  - «Metrika nima?» → Muammo yechilganini ko'rsatadigan son: «kimlardan qanchasi».
  - «Startap bilan mahsulot farqi?» → Startapda muammo va yechim hali tekshirilmoqda; tasdiqlangach — oddiy mahsulot va biznes.
1. **Darsda albatta chiqadigan ==beshta xato==; hammasini zanjirda ko'rdingiz**
   Ovoz: «Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan beshta xatoni ko'ramiz va har biriga nima deyishingizni beraman. Hammasini bugun zanjirda ko'rdingiz.»
2. **Yechimdan boshlash va ==muammoni yechim bilan yozish== — ikkalasi og'riq bo'g'inini buzadi**
   Ovoz: «Birinchi xato: o'quvchi g'oyani yechimdan boshlaydi, bot qilaman deydi. Ikkinchisi: muammoni yechim bilan yozadi, menga bot kerak deydi. Ikkalasida ham so'rang: kimning qaysi muammosi, qachon va nima qiyin?» · 1–2-karta
3. **«Hammaga kerak», o'ylab topilgan muammo va ==loyihadan uyalish==**
   Ovoz: «Uchinchisi: hammaga kerak deydi. Aniq bitta odamni so'rang. To'rtinchisi: muammoni o'ylab topadi. Kim aytdi yoki qayerda ko'rdingiz, deb so'rang. Beshinchisi: loyihasini yomon deb uyaladi. Har mahsulot loyihadan boshlanishini ayting.» · 3–5-karta
4. **Xulosa: javobni aytmang — ==«zanjirning qaysi bo'g'ini bo'sh?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchi xato qilsa, to'g'ri javobni darhol aytmang. Zanjirning qaysi bo'g'ini bo'sh, deb so'rang. Ko'pincha o'zi topadi. Pastda o'quvchilarning savollariga tayyor javoblar bor, eng ko'p beriladigani: AI bo'lsa, nega kod o'rganamiz.»
- Manba: 1-manba 12-slayd («Зачем тогда учить код руками?» — uch sabab), 15-slayd, 18-slayd; m7-01 RECAPS.

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar (`FINAL`; to'g'ri o'rinlar 1/2/3/4 — ikkitadan; `s` — qaytiladigan ekran):
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | Ota-ona kurs uchun pul to'laganda aslida nimani sotib oladi? | Farzandi HTML va CSS'ni yodlashini · Farzandining rivojlanishi va kelajakka tayyorligini · Haftasiga uchta darsni o'tkaziladigan joyni · Markazning sertifikati va diplomini olishni | 2 | Odam qiymat uchun to'laydi; dasturlash — vosita. | 2 |
  | 2 | Agent mahsulotni bir kechada yig'adi. Endi nima qimmatlashdi? | Kodni agentdan tezroq qo'lda yozish · Ko'p tillar va freymvorklarni bilish · Agentga uzun va chiroyli topshiriq yozish · Nimani va nega qurishni hal qilish | 4 | Kod arzonlashdi; to'g'ri og'riqni topish qimmatlashdi. | 4 |
  | 3 | «Bitiruv sayti: komissiya baho qo'ydi, keyin hech kim ochmadi». Bu nima? | Loyiha — topshirildi va tugadi · Mahsulot — foydalanuvchisi bilan yashaydi · Startap — og'riqni hali qidiryapti · Bezak — og'rig'i aytilmagan funksiya | 1 | Foydalanuvchisi yo'q, tugagan ish — loyiha. | 6 |
  | 4 | Zanjirning to'g'ri tartibi qaysi? | Yechim → og'riq → metrika → qiymat · Og'riq → qiymat → yechim → metrika · Og'riq → yechim → qiymat → metrika · Metrika → yechim → og'riq → qiymat | 3 | Kimning og'rig'i, eng qisqa yechim, hayotdagi o'zgarish, son. | 8 |
  | 5 | «Platformaga 3D avatar qo'shamiz — zamonaviy ko'rinadi». Zanjirning qaysi bo'g'ini bo'sh? | Yechim — avatar qanday ishlashi aytilmagan · Og'riq — kimning qaysi og'rig'i aytilmagan · Metrika — nechta avatar bo'lishi aytilmagan · Hech biri — zamonaviy ko'rinish qiymatning o'zi | 2 | Og'rig'i yo'q funksiya — bezak. | 10 |
  | 6 | Haftalik hisobot uchun eng to'g'ri metrika qaysi? | Hisobotni ochgan ota-onalar soni · Bir haftada yuborilgan hisobotlar soni · Hisobotdagi suratlar va koinlar soni · Keyingi oyga to'lagan oilalar ulushi | 4 | Qiymat — ishonch va davom ettirish; son shuni ko'rsatsin. | 9 |
  | 7 | Yandex Go zanjirida qaysi karta metrika bo'la oladi? | Haftasiga yakunlangan safarlar soni · Ilovani yuklab olganlar umumiy soni · Haydovchilarning oylik daromadi summasi · Ilova logotipining taniqlilik darajasi | 1 | Yo'lovchi yetib bordi — safar; yuklab olish qiymatni ko'rsatmaydi. | 13 |
  | 8 | O'quvchi: «Menga bot kerak, shuni yozdim — bu muammo». Nima deysiz? | «Yaxshi, endi botning dizaynini chizing» · «Bot kerak emas, sayt qiling» · «Botni olib tashlang: kim, qachon, nima qiyin?» · «Muammo shart emas, bot baribir foydali» | 3 | Muammo bo'g'inida yechim bo'lmaydi. | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 (zanjir) && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: ota-ona nimani sotib oladi, nima qimmatlashdi, loyiha va mahsulot, zanjir, bezak, metrika va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har yangi g'oyada birinchi bo'lib kimning qaysi og'rig'ini yechishini so'raysiz va o'quvchilarga ham shuni o'rgatasiz.»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni zanjir ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha zanjir ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Ota-ona ==kod uchun emas, qiymat uchun== to'laydi; dasturlash — vositalardan biri**
   Ovoz: «Birinchi: ota-ona kod uchun emas, qiymat uchun to'laydi: fikrlaydigan, kelajakka tayyor farzand. Dasturlash shu yechim ichidagi vositalardan biri.»
3. **Kod arzonlashdi: endi ==nimani va nega qurish== eng qimmat**
   Ovoz: «Ikkinchi: besh yilda AI satrni davom ettirishdan butun mahsulotni yig'ishgacha keldi. Kod yozish arzonlashdi, endi eng qimmat narsa nimani va nega qurishni hal qilish.»
4. **Loyiha ==topshiriladi==, mahsulot ==yashaydi==, startap hali qidiradi**
   Ovoz: «Uchinchi: loyiha topshiriladi va tugaydi. Mahsulot yashaydi, o'lchanadi va unga to'lashadi. Startap esa og'riq va yechimni hali qidiradi.»
5. **Zanjir: ==og'riq, yechim, qiymat, metrika== — chapdan o'ngga**
   Ovoz: «To'rtinchi: har mahsulot zanjir bilan o'qiladi: kimning og'rig'i, eng qisqa yechim, hayotdagi o'zgarish va uni ko'rsatadigan son.»
6. **Og'rig'i yo'q funksiya — ==bezak==; AI g'oyalari ham shu savoldan o'tadi**
   Ovoz: «Beshinchi: og'rig'i yo'q funksiya bezak. Har yangi g'oyada, AI bergani ham, birinchi savol: bu kimning qaysi og'rig'ini yechadi?»
7. **Sinf: o'quvchi so'zi — ==«muammo», «egasiz yechim»==; javobni aytmang**
   Ovoz: «Oltinchi: sinfda o'quvchi so'zlarini ishlating: muammo va egasiz yechim. O'quvchi xato qilsa, javobni aytmang, zanjirning qaysi bo'g'ini bo'sh, deb so'rang.»
8. **==Uyga vazifa==: ikki suhbat, o'nta muammo va bitta to'liq zanjir**
   Ovoz: «Uyga vazifa: ikki ota-ona yoki o'quvchidan oxirgi darsdan keyin uyda nima bo'lganini so'rang va so'zma-so'z yozing. O'nta muammoni to'ldiring va eng kuchli og'riq uchun zanjirni tugating. Mahsulot md faylini GitHub'ga chiqarib, linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: zanjir va to'rt savol, loyiha va mahsulot jadvali, bezakni tanish va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band (har band zanjir rasmining bir qismini yoritadi):
  1. Ota-ona kod uchun emas, qiymat uchun to'laydi: fikrlaydigan, kelajakka tayyor farzand. Dasturlash — vositalardan biri.
  2. 2021–2026: AI satrni davom ettirishdan butun mahsulotni yig'ishgacha keldi; qiymat «kim kod yozadi»dan «kim nimani va nega quradi»ga ko'chdi.
  3. Loyiha topshiriladi va tugaydi; mahsulot yashaydi, o'lchanadi, unga to'lashadi; startap og'riq va yechimni hali qidiradi.
  4. Zanjir: og'riq (kimning, qachon, nima qiyin) → yechim (eng qisqa yo'l) → qiymat (hayotdagi o'zgarish) → metrika (kimlardan qanchasi).
  5. Og'rig'i yo'q funksiya — bezak; har g'oyada birinchi savol: bu kimning qaysi og'rig'ini yechadi? AI g'oyalari ham shu savoldan o'tadi.
  6. Sinf: 3-Modul 2- va 3-dars, 9-Modul 1-dars; o'quvchi so'zi — «muammo», «egasiz yechim»; javobni aytmang — «qaysi bo'g'in bo'sh?»
- **Uyga vazifa** (M14, M30): «Ikki ota-ona yoki o'quvchidan oxirgi darsdan keyin uyda nima bo'lganini so'rang: farzand nima haqida gapirdi, nimani ko'rsatdi. Javobni so'zma-so'z yozing va o'zingizdan qo'shmang. Kartangizdagi o'nta muammoni to'ldiring va eng kuchli og'riq nomzodi uchun zanjirni tugating. Hammasini mahsulot md fayliga yozing, GitHub'ga chiqaring va linkni platformadagi uyga vazifaga qo'ying.»
  | # | Qadam | Qayerda | Kutilgan |
  |---|---|---|---|
  | 1 | 2 suhbat: «Oxirgi darsdan keyin uyda nima bo'ldi?» | ota-ona yoki o'quvchi bilan | 2 ta so'zma-so'z javob |
  | 2 | Javoblar | `mahsulot.md` → `## Birinchi suhbatlar` | qo'shtirnoqdagi gaplar |
  | 3 | O'nta muammo va zanjir | `## Muammolar`, `## Og'riq nomzodlari`, `## Zanjir` | 10 + 2–3 + 4 qator |
  | 4 | Topshirish | `git add . && git commit -m "mahsulot kartasi" && git push` → repo linki platformadagi uyga vazifaga | — |
  Vaqt: 40–60 daqiqa. Tekshiruvchi qaraydi: 10 muammo (har birida kim) · og'riq gapida yechim yo'q · zanjirda metrika «kimlardan qanchasi» · 2 ta so'zma-so'z javob.
- **Eslatma (.md):** zanjir va to'rt savol · loyiha / mahsulot / startap jadvali · bezakni tanish (savol) · Yandex Go zanjiri namunasi · AI topshirig'i (2-topshiriq qolipi) · sinfga tayyorgarlik (uch dars, so'zlar, beshta xato) · o'z uyga vazifangiz · o'qish uchun: Marty Cagan «Inspired» (ruschasi «Вдохновлённые»), Eric Ries «The Lean Startup», Andrej Karpathy «Software Is Changing (Again)» ma'ruzasi.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **PM ishi: maqsaddan mahsulotgacha** — katta maqsad qanday qilib kichik mahsulotlarga va ularning metrikalariga bo'linadi».

---

## «KOD» — qurishda (CustDev GATE M dan keyin)
1. Papka `src/mentor-kurs/pm-mahsulot/parts/`; dars id `mentor-pm-mahsulot-v1`; generator — `dev/pm-custdev-matn.py` umumlashtiriladi (MD yo'li va chiqish papkasi argument bilan) + `Saralash` va `Zanjir yig'ish` turlari.
2. Rasm «Zanjir» (`04b-rasm.jsx`): to'rt bo'g'in, «KIM» belgisi, holatlar: bo'sh · to'lgan · yonib turgan · bezak (muhr) · xira «?»; ostida satr. 1280×720 da 3-ekran (vaqt tasmasi) va 4-ekran (ikki yo'lak) bilan birga sig'ishi o'lchanadi.
3. Yangi umumiy sahnalar `parts/02p-pm.jsx`: `Sort` (7-ekran; JTBD va MVP darslarida ham) va `ChainBuild` (13-ekran).
4. `act`: 1-ekran — g'oya kartalari; 10-ekran — «✕ Olib tashlash».
5. EN_PHRASES: «vibe coding», «Software Is Changing», «The Lean Startup», «Inspired», «Demo Day».

## Ochiq savollar ([GATE M])
1. **Hajm:** 20 ekran, ovoz ≈ 18 daqiqa — ma'qulmi?
2. **AI Startup dasturi raqami:** manbada «214 dars, 73 tasi mahsulot darsi», repo'dagi dastur v9 da «211 dars, 14 modul, 8 Demo Day, ≈ 17,5 oy». Darsga raqam kerakmi va qaysi biri? (Hozirgi matnda raqam yo'q.)
3. **AI bloki:** rejada «guruh dashbordi» topshirig'i (manbadagi live-demo) edi; matnda o'rniga «platformaga 5 ta funksiya» (oddiy / zanjir bilan) — darsning o'z mavzusini tekshiradi va natijani 2 daqiqada olsa bo'ladi. Ma'qulmi?
4. **Mentor roli bloki** (manbadagi «AI bilim yetkazishni oldi, pedagogika odamlarda qoldi») darsga kirmadi — faqat «O'quvchi so'rasa»da bir javob. Alohida ekran kerakmi?
5. **Uyga vazifadagi savol:** manbada «Darslarda siz uchun eng qimmatli narsa nima?» (fikr savoli) — CustDev qoidasiga zid bo'lgani uchun voqea savoliga almashtirildi: «Oxirgi darsdan keyin uyda nima bo'ldi?» Ma'qulmi?
