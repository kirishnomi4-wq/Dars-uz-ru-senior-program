# Mentor kursi · Mahsulot menejmenti · «PM ishi: maqsaddan mahsulotgacha» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, foydalanuvchi ko'rsatmasi 01:43)**; ochiq savollar oxirida, tavsiya javoblari bilan · Fidbek: `>> …`
Kursdagi o'rni: Mahsulot: og'riq → yechim → qiymat → **shu** → CustDev (M31: raqam yozilmaydi)
Manba: «PM для менторов» 1-dars, 2-yarmi (`manba/matn/01-mahsulot.txt`: 16-slayd «Декомпозиция», 17-slayd «Одна платформа — россыпь маленьких продуктов», 19-slayd «Роль продакт-менеджера», «Lean-цикл»).
Rasm: **«Maqsad daraxti»** (4 qavat). Yangi sahna kerak emas: `Sort` va `ChainBuild` 1-darsdan, `act`, `MCRetry`, `DocCheck`.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | Birinchi darsni o'tgan mentor: zanjirni (og'riq → yechim → qiymat → metrika) va bezakni biladi. |
| Dars oxirida mentor | 1) katta maqsadni qavatma-qavat metrikalar orqali kichik mahsulotlargacha tushiradi · 2) daraxtni pastdan yuqoriga o'qiydi: qaysi vidjet qaysi raqamni siljitadi · 3) LMS'dagi tanish vidjetlarni o'z shoxiga va metrikasiga ulaydi · 4) PM'ning ishini biladi: NIMA va NEGA — PM, QANDAY — muhandislar · 5) gipoteza → tajriba → xulosa siklini qo'llaydi · 6) AI g'oyalarini daraxtga qo'yib tekshiradi · 7) ikki o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari (faqat 7-bosqich) | **2-Modul, 2-dars** «Kim mening foydalanuvchim?» (m1-02, 18 ekran) · **3-Modul, 8-dars** «Dekompozitsiya — ochilish ro'yxati» (m2-07, 18 ekran) |
| Misol | Markazning o'z daraxti (manba 16-slayd) va platformadagi vidjetlar (17-slayd). Raqamlar: manbadagi metrika **nomlari**; ichki qiymatlar (20-slayd) darsga kirmaydi. |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot · 4 tekshiruv · 8 savol · ovoz ≈ 18 daq |

---

## A. Darsning tayanchi

**Tushunchalar:**
- **maqsad daraxti (dekompozitsiya)** — katta maqsad qavatlarga bo'linadi; har qavatning o'z metrikasi bor; eng pastda — kichik mahsulotlar (vidjetlar). Har pastki mahsulot ustidagi metrikani siljitadi va shu bilan bosh maqsadni tortadi.
- **pastdan yuqoriga o'qish** — vidjet ishladi → o'quvchiga qiziq va tushunarli → darsga keldi → ota-ona davom ettirdi → o'quvchi oxirigacha yetdi.
- **PM (product manager)** — NIMA quriladi (va nima qurilmaydi) va NEGA (qaysi og'riq, muvaffaqiyat qaysi son bilan bilinadi); QANDAY — muhandislar. PM boshliq emas: noaniqlikni olib tashlaydigan odam; foydalanuvchi, biznes va texnologiya kesishmasida turadi.
- **Lean sikl** — gipoteza → tajriba → xulosa → yana gipoteza; siklni son tugatadi, his emas.

**Darsning rasmi — «Maqsad daraxti»** (muqovadan yakungacha):
```
                    ┌ O'quvchi o'qishni oxirigacha tugatadi ┐   metrika: oxirigacha yetganlar ulushi
                    └──────────────────┬────────────────────┘
                    ┌ Oydan oyga o'tadi ┐                          qayta to'lov % · ketib qolish %
                    └───────┬───────────┘
          ┌─────────────────┴─────────────────┐
 ┌ Darslarga faol keladi ┐            ┌ Ota-ona natijani ko'radi ┐
 │ davomat               │            │ o'z vaqtida to'lov       │
 └──────┬────────┬───────┘            └────────────┬─────────────┘
  Qiziq bo'lsin  Tushunarli bo'lsin        Natija ko'rinsin
  koin · reyting AI yordamchi · dars       Farzandim bot · Demo Day ·
  streyk · ivent analitikasi · mentor      haftalik hisobot · kurator
  Kahoot         ko'rsatkichlari           qo'ng'irog'i · yo'l xaritasi
```
- Holatlar: qavat yonadi / xiralashadi; **yo'l** — pastki vidjetdan tepaga ketayotgan nuqta; **metrikasiz** holat (10-ekran) — metrika chiplari olib tashlangan: vidjetlar joyida, lekin qaysi biri ishlayotganini ko'rsatadigan son yo'q.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: «o'quvchi kursni tugatsin» — birinchi ish nima? | Lesson + `act` (tanlov) | — |
| 2 | Katta maqsad nega to'g'ridan bajarilmaydi | Lesson (asosiy tushuncha) | 1 · Maqsad |
| 3 | Maqsad daraxti: har qavatning o'z metrikasi | Lesson | 1 |
| 4 | Pastdan yuqoriga o'qish | Lesson | 1 |
| 5 | Tekshiruv 1 — streyk qaysi raqamni birinchi siljitadi | MCRetry | 1 |
| 6 | Platforma — kichik mahsulotlar to'plami | Lesson | 2 · Platformadagi mahsulotlar |
| 7 | Amaliyot 1 — oltita vidjetni shoxiga qo'ying | Saralash | 2 |
| 8 | Xato qilib ko'ramiz: metrikalar qavatini olib tashlaymiz | Lesson + `act` | 2 |
| 9 | Tuzoqqa qaytamiz: birinchi ish — qaysi raqam siljishi kerak | Lesson | 2 |
| 10 | PM nima qiladi: NIMA va NEGA, QANDAY emas | Lesson | 3 · PM ishi |
| 11 | Tekshiruv 2 — PM'ning savoli emas | satr bosiladi | 3 |
| 12 | Lean sikl: gipoteza → tajriba → xulosa | Lesson | 4 · Sikl |
| 13 | Tekshiruv 3 — tajribadan keyin nima | MCRetry | 4 |
| 14 | Yangi g'oya daraxtda: uch qavatli zanjir | Zanjir yig'ish | 4 |
| 15 | AI g'oyalari: daraxtga qo'yib tekshiramiz | Lesson | 5 · AI g'oyalari |
| 16 | Tekshiruv 4 — AI g'oyasi qaysi raqamni siljitadi | satr bosiladi | 5 |
| 17 | Amaliyot 2 — kartangizda maqsad daraxti | Practice | 6 · Kartangiz |
| 18 | Sinfga tayyorgarlik: ikki o'quvchi darsi, xatolar va savollar | Lesson | 7 · Sinfga tayyorgarlik |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

**Qaror (tavsiya bo'yicha):** sinfga tayyorgarlik bitta ekran (ikki o'quvchi darsi qisqa) — M41 «2–3 ekran» chegarasidan kam, lekin darsning 5 %; savollar o'sha ekranda ochiladigan kartalarda.

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Markazning maqsadi: o'quvchi kursni oxirigacha tugatsin. Birinchi ishni qaysi biri deb bilasiz?**
- Sahna: daraxtning faqat tepa tuguni yonib turadi, qolgani bo'sh; 2-segmentda uchta karta; tanlangani tepa tugun ostiga tushadi.
1. **Oldingi darsda bitta funksiyani tekshirdik. ==Bugun — butun markazning maqsadi==**
   Ovoz: «Oldingi darsda bitta funksiyani zanjir bilan tekshirdingiz. Bugun kattaroq savol: markazning maqsadi. Maqsad oddiy eshitiladi: o'quvchi kursni oxirigacha tugatsin. Lekin ertaga ertalab nima qilish kerak?»
2. **Uchta birinchi ish. ==O'zingiz boshlaydiganini tanlang==, to'g'ri javob yo'q**
   Ovoz: «Ekranda uchta variant bor: reytingga yangi sovg'alar qo'shish, darslarni qisqartirish yoki avval qaysi raqam siljishi kerakligini aniqlash. Qaysi biridan boshlagan bo'lardingiz? Bittasini tanlang.»
   Bosish: «Rasmdagi **uchta kartadan birini** bosing — u maqsad ostiga tushadi»
   - Variantlar (sahnada): A «Reytingga yangi sovg'alar qo'shamiz» · B «Darslarni qisqartiramiz» · C «Avval: qaysi raqam siljishi kerak — aniqlaymiz»
3. **Maqsad bilan ish orasida ==bo'sh qavatlar== bor: ish qaysi raqamni siljitadi?**
   Ovoz: «Tanlovingiz maqsad ostiga tushdi. Rasmga qarang: tepa bilan pastki ish orasida bo'sh qavatlar bor. Sovg'alar yoki qisqa darslar maqsadga qanday yetib boradi? Qaysi raqam siljishi kerak? Bu darsda shu bo'sh qavatlarni to'ldiramiz.»
4. **Bugun yetti bosqich: ==maqsad daraxti==, PM ishi, sikl va o'z daraxtingiz**
   Ovoz: «Dars yetti bosqichdan iborat. Avval maqsad daraxtini quramiz va platformadagi tanish vidjetlarni unga ulaymiz. Keyin daraxtni ataylab buzamiz, PM kim ekanini va gipoteza siklini ko'ramiz. AI g'oyalarini tekshirasiz va kartangizga o'z daraxtingizni yozasiz. Boshlaymiz.»
   - Reja: 01 Maqsad · 02 Platformadagi mahsulotlar · 03 PM ishi · 04 Sikl · 05 AI g'oyalari · 06 Kartangiz · 07 Sinfga tayyorgarlik
- Manba: 1-manba 16-slayd; tuzoq — reja sahifasi (2-dars kartasi).

---

## 2 · Katta maqsad nega to'g'ridan bajarilmaydi  ← `Lesson` (asosiy tushuncha)
- Kicker: `1-bosqich · Maqsad` · Sarlavha: **«Oxirigacha tugatsin» — to'g'ri maqsad, lekin unga to'g'ridan qo'l bilan tegib bo'lmaydi**
- Sahna: tepa tugun «O'quvchi o'qishni oxirigacha tugatadi» va uning metrikasi «oxirigacha yetganlar ulushi»; 2-segmentda tugun ostida vaqt chizig'i: «natija oylar o'tib bilinadi» (oylar shkalasi, oxirida «?»); 3-segmentda tugun ikkiga bo'linadi (keyingi qavat xira ko'rinadi).
1. **Maqsadning o'z metrikasi bor: ==oxirigacha yetganlar ulushi==**
   Ovoz: «Bosh maqsad: o'quvchi o'qishni oxirigacha tugatadi. Uning metrikasi ham aniq: o'qishni boshlaganlardan qanchasi oxirigacha yetdi. Birinchi darsdagi qoida shu: metrika kasr bilan yoziladi, kimlardan qanchasi.»
2. **Muammo: bu son ==oylar o'tib== bilinadi va hech kim uni to'g'ridan siljitolmaydi**
   Ovoz: «Lekin bu sonda ikki qiyinchilik bor. Birinchisi, u oylar o'tib bilinadi: kurs bir yildan ortiq davom etadi. Ikkinchisi, hech bir mentor yoki dasturchi ertaga ertalab shu sonni to'g'ridan o'zgartira olmaydi. Unga ta'sir qiladigan narsalar pastroqda.»
3. **Yechim: maqsadni ==qavatlarga bo'lish==; har qavat — kichikroq va tezroq ko'rinadigan son**
   Ovoz: «Shuning uchun katta maqsad qavatlarga bo'linadi. Har qavatda kichikroq maqsad va tezroq ko'rinadigan son bo'ladi. Eng pastda esa siz bugun qura oladigan kichik mahsulotlar turadi. Buni dekompozitsiya deyishadi, oddiy so'z bilan — maqsad daraxti.»
4. **Xulosa: katta maqsadga ==pastki qavatlar orqali== yetiladi; har qavatda son bo'lishi shart**
   Ovoz: «Xulosa: katta maqsad to'g'ri, lekin unga to'g'ridan qo'l bilan tegib bo'lmaydi. U qavatlarga bo'linadi, har qavatning o'z soni bo'ladi va eng pastda qurilishi mumkin bo'lgan mahsulotlar turadi. Keyingi ekranda markazning haqiqiy daraxtini ko'ramiz.»
- Manba: 1-manba 16-slayd («Глобальная цель: ученик доходит до конца обучения · доля дошедших до конца»).

## 3 · Maqsad daraxti: har qavatning o'z metrikasi  ← `Lesson`
- Kicker: `1-bosqich · Maqsad` · Sarlavha: **Markaz daraxti: tugatish → oyma-oy davom → darsga kelish va ota-ona → qiziq, tushunarli, natija ko'rinadi**
- Sahna: daraxt qavatma-qavat ochiladi; har tugunda metrika chipi.
1. **Ikkinchi qavat: o'quvchi ==oydan oyga o'tadi==; son — qayta to'lov va ketib qolish**
   Ovoz: «Daraxtning ikkinchi qavati: o'quvchi oydan oyga o'tadi. Uning soni ikki xil o'qiladi: keyingi oyga to'laganlar foizi va ketib qolganlar foizi. Ketib qolishni ingliz tilida churn deyishadi, bu so'z kursda ko'p uchraydi.»
2. **Uchinchi qavat ikki shox: ==darsga faol kelish== va ==ota-ona natijani ko'rishi==**
   Ovoz: «Oydan oyga o'tish ikki narsaga bog'liq. Birinchi shox: o'quvchi darslarga faol keladi, soni davomat. Ikkinchi shox: ota-ona natijani ko'radi, soni o'z vaqtida qilingan to'lov. Ikkalasi ham kerak: bola qiziqsa, lekin ota-ona natija ko'rmasa, o'qish baribir to'xtaydi.»
3. **Pastki qavat: ==qiziq bo'lsin, tushunarli bo'lsin, natija ko'rinsin== — va ularning mahsulotlari**
   Ovoz: «Eng pastki qavatda uchta savol: o'quvchiga qiziqmi, tushunarlimi va ota-onaga natija ko'rinyaptimi. Har savolning ostida kichik mahsulotlar turadi: koin, reyting va streyk; AI yordamchi va dars analitikasi; haftalik hisobot, Demo Day va Farzandim bot.»
4. **Xulosa: daraxtda ==har qavat ustidagi raqamni== siljitadi; bo'sh qavat bo'lmaydi**
   Ovoz: «Xulosa: daraxt to'rt qavatli. Har pastki qavat o'zidan yuqoridagi raqamni siljitadi va shu yo'l bilan bosh maqsadni tortadi. Har tugunda son bor. Endi bu daraxtni qanday o'qishni ko'ramiz.»
- Manba: 1-manba 16-slayd (to'liq daraxt; «Коины, Лидерборд, Страйк, Ивенты, Kahoot · ИИ-помощник, Запись на суппорт, ИИ-бот в Telegram, Аналитика уроков, Показатели учеников ментора · Farzandim bot, Demo Day, Кураторский обзвон, Еженедельный отчёт, Роадмап обучения»).

## 4 · Pastdan yuqoriga o'qish  ← `Lesson`
- Kicker: `1-bosqich · Maqsad` · Sarlavha: **Daraxtni pastdan o'qing: vidjet ishladi → qiziq → darsga keldi → ota-ona davom ettirdi → oxirigacha yetdi**
- Sahna: «Streyk» bargidan nuqta tepaga yuradi; har tugun o'tilganda yonadi va metrikasi yashil bo'ladi.
1. **Daraxt tepadan quriladi, lekin ==pastdan yuqoriga o'qiladi==**
   Ovoz: «Daraxtni tepadan pastga qurdik. Endi uni teskari, pastdan yuqoriga o'qiymiz. Har mahsulot uchun shunday tekshiruv bo'ladi: u ishlasa, yuqorida nima o'zgaradi?»
2. **Streyk ishladi: o'quvchi ==har kuni kiradi== — darsga qiziqib keladi**
   Ovoz: «Misol uchun streyk: ketma-ket kunlar seriyasi, o'quvchi uni uzgisi kelmaydi. Streyk ishlasa, o'quvchi har kuni kiradi va darsga qiziqib keladi. Davomat ko'tariladi.» · barg → «qiziq» → «darsga keladi»
3. **Davomat o'sdi → ==oydan oyga o'tadi== → oxirigacha yetadi**
   Ovoz: «Darsga muntazam kelgan o'quvchi oyni tugatadi va keyingi oyga o'tadi. Oyma-oy o'tganlar ko'paysa, oxirigacha yetganlar ulushi ham o'sadi. Kichik streyk shu yo'l bilan bosh maqsadga ishlaydi.» · tepagacha
4. **Xulosa: har vidjet uchun ==yo'lni tepagacha ayta olish== kerak; yo'l uzilsa — bezak**
   Ovoz: «Xulosa: har vidjet uchun yo'lni tepagacha ayta olish kerak: u qaysi raqamni, keyin qaysi raqamni siljitadi. Yo'l biror qavatda uzilsa, bu birinchi darsdagi bezakning o'zi: mahsulot bor, maqsadga yo'li yo'q.»
- Manba: 1-manba 16-slayd («Читается снизу вверх: виджет сработал → ученику интересно и понятно → пришёл → родитель продлил → дошёл до конца»).

## 5 · Tekshiruv 1 — streyk qaysi raqamni birinchi siljitadi  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **Streyk ishga tushdi. Daraxt bo'yicha u qaysi raqamni birinchi bo'lib siljitadi?**
- Material (`above`): daraxt, «Streyk» bargi yonib turadi, yuqoridagi metrikalar «?» bilan.
- Ovoz: «Pastdan o'qishni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Streyk ishga tushdi. Daraxt bo'yicha u qaysi raqamni birinchi bo'lib siljitadi? Variantni tanlang.»
- Variantlar (to'g'risi — 2): 1 Oxirigacha yetganlar ulushi — bosh maqsad soni · 2 Davomat — o'quvchi darsga muntazam keladi · 3 O'z vaqtida to'lov — ota-ona natijani ko'radi · 4 Ketib qolish foizi — oydan oyga o'tish
- To'g'ri (ovoz): «To'g'ri. Streyk «qiziq bo'lsin» shoxida, uning ustida davomat turadi. Oxirigacha yetish ham o'zgaradi, lekin oylar o'tib va boshqa narsalar bilan birga. Demak, vidjetni avval o'zidan bir qavat yuqoridagi son bilan tekshiring, bosh maqsad soni bilan emas.» · qisqa: «Streyk → davomat (bir qavat yuqori); bosh maqsad soni — oylar o'tib.»
- Isbot (`after`): daraxt — Streyk → «qiziq» → «davomat» yo'li yashil.
- Demak: «Vidjetni o'zidan bir qavat yuqoridagi son bilan tekshiring.»
- Xato izohlari: 1 — «Bosh maqsad oylar o'tib o'zgaradi va unga ko'p narsa ta'sir qiladi; birinchi siljiydigan son yaqinroqda.» · 3 — «To'lov — ota-ona shoxining soni; streyk o'quvchi shoxida.» · 4 — «Ketib qolish ikki qavat yuqorida; birinchi o'zgaradigan son undan pastda.»
- Maslahat: «Streyk qaysi shoxda? Uning ustidagi birinchi tugunning sonini toping.»

---

## 6 · Platforma — kichik mahsulotlar to'plami  ← `Lesson`
- Kicker: `2-bosqich · Platformadagi mahsulotlar` · Sarlavha: **Platformadagi har vidjet — bitta og'riqqa javob va o'z soni; hech biri chiroy uchun qo'yilmagan**
- Sahna: o'quvchi bosh sahifasining chizilgan ko'rinishi (uslublashgan, haqiqiy skrinshot emas): koin hisoblagichi va do'kon tugmasi, olovli streyk, oylik challenge chizig'i, «Efir hozir · darsga qo'shilish» tugmasi, «Mentor yordami 24/7» chat pufagi. Har segmentda vidjet yonida karta: og'riq → son.
  | Vidjet | Og'riq | Son |
  |---|---|---|
  | Koin + do'kon | uy vazifasi — «zerikarli majburiyat» | uy vazifasini topshirganlar foizi |
  | Streyk | o'quvchi bo'lib-bo'lib, darsdan oldin shug'ullanadi | muntazamlik |
  | Oylik challenge | g'ayrat oy o'rtasida so'nadi | oydagi faol kunlar |
  | Jonli dars vidjeti | darsni unutadi, linkni chatlardan qidiradi | darsga yetib kelish |
  | Mentor yordami 24/7 | uyda vazifada qotib qoladi, so'rashga odam yo'q, tashlaydi | tugallangan vazifalar ulushi |
1. **O'quvchi platformasining bosh sahifasi — ==beshta kichik mahsulot==**
   Ovoz: «Endi daraxtning eng pastki qavatini yaqindan ko'ramiz. Ekranda o'quvchi platformasining bosh sahifasi. Unda beshta vidjet bor va har biri alohida kichik mahsulot.»
2. **Koin va streyk: ==zerikarli uy vazifasi== va bo'lib-bo'lib shug'ullanish**
   Ovoz: «Koin va do'kon: o'quvchi uchun uy vazifasi zerikarli majburiyat edi, endi vazifa koin keltiradi, koin do'konda sarflanadi. Soni: uy vazifasini topshirganlar foizi. Streyk: o'quvchi darsdan oldin bo'lib-bo'lib o'tirardi, endi seriyani uzgisi kelmaydi. Soni: muntazamlik.»
3. **Challenge, jonli dars va AI yordam: ==g'ayrat so'nishi, unutish, qotib qolish==**
   Ovoz: «Oylik challenge: g'ayrat oy o'rtasida so'nadi, oylik maqsad uni ushlab turadi. Jonli dars vidjeti: o'quvchi darsni unutib, linkni chatlardan qidiradi, endi bitta tugma. Mentor yordami: uyda vazifada qotib qolgan o'quvchi so'rashga odam topolmay tashlab ketardi.»
4. **Xulosa: har vidjetning ==og'rig'i va soni aytilgan==; daraxtda ularning joyi bor**
   Ovoz: «Xulosa: platformadagi har vidjet bitta og'riqqa javob va har birining o'z soni bor. Hech biri chiroy uchun qo'yilmagan. Diqqat qiling: bularning deyarli hammasi qiziq va tushunarli shoxida, ya'ni sizning sinfdagi ishingiz turgan joyda.»
- Manba: 1-manba 17-slayd («Каждый виджет — ответ на конкретную боль из дерева. Ни один не появился «для красоты»»; og'riq va metrikalar aynan; «почти всё на этом экране двигает ветку «интересно / понятно» — ту самую, где работаете вы»). Vidjet ko'rinishi — uslublashgan chizma; manbadagi hisob qiymatlari (koin soni, streyk rekordi) ko'chirilmaydi.

## 7 · Amaliyot 1 — oltita vidjetni shoxiga qo'ying  ← Saralash
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **Oltita mahsulot: har birini daraxtning o'z shoxiga qo'ying** · `lockHint`: «Oltita kartani joyiga qo'ying»
- Shart (`task`): «Qoida: «qiziq bo'lsin» — o'quvchini qaytib kelishga undaydi; «tushunarli bo'lsin» — qotib qolganda yordam beradi; «natija ko'rinsin» — ota-onaga o'sishni ko'rsatadi. **Har kartani o'z ustuniga qo'ying.**»
- Ovoz (`q`): «Endi o'zingiz ulang. Ekranda oltita mahsulot va daraxtning uchta pastki shoxi. Har mahsulotni o'z shoxiga qo'ying.»
- Kartalar:
  | Karta | Shox | Xato bo'lsa izoh |
  |---|---|---|
  | Koin + do'kon | Qiziq bo'lsin | «Koin vazifaga qaytaradi — bu qiziqish.» |
  | Streyk | Qiziq bo'lsin | «Seriyani uzgisi kelmaydi — bu qiziqish.» |
  | AI yordamchi | Tushunarli bo'lsin | «Qotib qolganda tushuntiradi.» |
  | Dars analitikasi | Tushunarli bo'lsin | «Mentor qaysi mavzu tushunilmaganini ko'radi.» |
  | Haftalik hisobot | Natija ko'rinsin | «Ota-ona o'sishni ko'radi.» |
  | Demo Day | Natija ko'rinsin | «Farzand loyihasini ota-onaga ko'rsatadi.» |
- To'g'ri (ovoz, `ok`): «To'g'ri. Koin va streyk qaytib kelishga undaydi, AI yordamchi va dars analitikasi tushunishga yordam beradi, haftalik hisobot va Demo Day ota-onaga natijani ko'rsatadi. Demak, har mahsulotning daraxtda bitta aniq joyi va ustida bitta soni bor.»
- Isbot: oltita karta joyida (`practiceDone` hisobiga).
- Manba: 1-manba 16-slayd (shoxlar va ularning mahsulotlari).

## 8 · Xato qilib ko'ramiz: metrikalar qavatini olib tashlaymiz  ← `Lesson` + `act`
- Kicker: `2-bosqich · Platformadagi mahsulotlar` · Sarlavha: **Metrikalar olib tashlansa, vidjetlar joyida qoladi, lekin qaysi biri ishlayotganini hech kim aytolmaydi**
- Sahna: to'liq daraxt; «✕ Metrikalarni olib tashlash» tugmasi. Bosilgach: hamma son chiplari yo'qoladi, tugunlar kulrang; pastda beshta vidjet joyida, ustida savol pufaklari «ishlayaptimi?». 3-segmentda tuzatish: sonlar qaytadi, bitta yo'l yashil yonadi.
0. **Endi daraxtni buzasiz: ==metrikalar qavatini== olib tashlang**
   Ovoz: «Daraxt to'liq. Endi uni ataylab buzamiz. Metrikalarni olib tashlash tugmasini bosing va nima qolishini ko'ring.»
   Bosish: «Daraxt ostidagi **«✕ Metrikalarni olib tashlash»** tugmasini bosing»
1. **Vidjetlar joyida, ==sonlar yo'q==: qaysi biri ishlayapti?**
   Ovoz: «Metrikalarni olib tashladingiz. Rasmga qarang: beshta vidjet joyida, daraxt ham bor. Endi savol bering: qaysi vidjet ishlayapti, qaysi biri yo'q? Javob berib bo'lmaydi, chunki hech narsa o'lchanmayapti.»
2. **Natijada ==har tortishuv his bilan== hal bo'ladi: kim qattiqroq gapirsa**
   Ovoz: «Shunday jamoada har tortishuv his bilan hal bo'ladi: kimdir streyk zo'r deydi, kimdir koin yaxshiroq deydi va kim qattiqroq gapirsa, o'sha yutadi. Keyingi funksiyani tanlash ham shunday bo'ladi. Bu birinchi darsdagi bezakning daraxtdagi ko'rinishi.»
3. **Demak, sonsiz daraxt — ==yo'l xaritasi emas, ro'yxat==; tuzatish: har tugunga son qaytadi**
   Ovoz: «Demak, sabab bitta: sonlar olib tashlandi. Sonsiz daraxt yo'l xaritasi emas, shunchaki vidjetlar ro'yxati. Tuzatish: har tugunga son qaytadi va endi har vidjet uchun aytish mumkin: u o'zidan yuqoridagi sonni siljitdimi yoki yo'qmi.»
- Manba: reja sahifasi (2-dars «Xato qilib ko'ramiz»).

## 9 · Tuzoqqa qaytamiz: birinchi ish — qaysi raqam siljishi kerak  ← `Lesson`
- Kicker: `2-bosqich · Platformadagi mahsulotlar` · Sarlavha: **Dars boshidagi savol: «oxirigacha tugatsin» maqsadi uchun birinchi ish — sonni topish**
- Sahna: 1-ekrandagi uchta karta daraxt yonida; mentorning tanlovi belgilangan. A «sovg'alar» — «qiziq» shoxiga ulanadi, lekin qaysi son past ekani bilinmaydi; B «darslarni qisqartirish» — hech qaysi shoxga aniq ulanmaydi; C «sonni aniqlash» — daraxt bo'ylab yuradi: qaysi qavatda son eng past.
1. **Dars boshidagi uchta tanlovni endi ==daraxtga qo'yib tekshiramiz==**
   Ovoz: «Dars boshida birinchi ishni tanlagan edingiz. Endi uchala variantni daraxtga qo'yamiz.»
2. **Sovg'alar va qisqa darslar: ==qaysi son past ekanini bilmasdan== tanlangan ish**
   Ovoz: «Reytingga sovg'alar qiziqish shoxiga tegadi, lekin muammo aynan qiziqishdami, bilmaymiz. Balki o'quvchilar qiziqadi, lekin vazifada qotib qoladi. Darslarni qisqartirish esa hech qaysi shoxga aniq ulanmaydi.»
3. **To'g'ri birinchi ish: ==daraxt bo'ylab yurib==, qaysi qavatda son eng past ekanini topish**
   Ovoz: «Birinchi ish shu: daraxt bo'ylab tepadan pastga yurish va qaysi qavatda son eng past ekanini topish. Masalan, davomat yaxshi, lekin ota-ona natijani ko'rmayapti. Unda ish natija ko'rinsin shoxida bo'ladi va sovg'alar yordam bermaydi.»
4. **Xulosa: ==avval son, keyin mahsulot==; yechim eng zaif qavatdan tanlanadi**
   Ovoz: «Xulosa: katta maqsadda birinchi ish yechim emas, son. Daraxt bo'ylab eng zaif qavatni toping va yechimni o'sha yerdan tanlang. Shunda har yangi mahsulot bosh maqsadga ishlaydi.»
- Manba: 1-manba 16-slayd («Какой продукт из этого дерева делать первым — на уроке 3» — mentor darsida MVP va prioritet alohida darslar; bu yerda faqat «avval son» qoidasi).

---

## 10 · PM nima qiladi: NIMA va NEGA, QANDAY emas  ← `Lesson`
- Kicker: `3-bosqich · PM ishi` · Sarlavha: **PM nima qurilishini va nega qurilishini hal qiladi; qanday qurishni muhandislar hal qiladi**
- Sahna: uch ustun «NIMA · NEGA · QANDAY» (QANDAY xira, ustida «muhandislar»); 3-segmentda uch doira kesishmasi: foydalanuvchi · biznes · texnologiya, markazda «PM».
1. **Daraxtni kim quradi va undan ==kim mahsulot tanlaydi==? Bu PM ishi**
   Ovoz: «Daraxtni qurish va undan keyingi mahsulotni tanlash alohida kasb. Uni mahsulot menejeri, qisqacha PM deyishadi. Kursning nomi ham shundan. PM nima qiladi?»
2. **NIMA — nima quramiz va ==nimani qurmaymiz==; NEGA — qaysi og'riq va qaysi son**
   Ovoz: «PM ikki savolga javob beradi. Nima: nimani quramiz va, ko'pincha muhimrog'i, nimani qurmaymiz. Nega: qaysi og'riqni yechamiz va muvaffaqiyatni qaysi son bilan bilamiz. Bu ikki savol daraxtda bor: og'riq va son.»
3. **QANDAY — muhandislarniki. PM ==boshliq emas==: u noaniqlikni olib tashlaydi**
   Ovoz: «Uchinchi savol, qanday qurish, muhandislarniki: qaysi texnologiya, qaysi baza, qaysi kod. PM ularning boshlig'i emas. U foydalanuvchi, biznes va texnologiya kesishgan joyda turadi va jamoa uchun noaniqlikni olib tashlaydi.»
4. **Xulosa: PM ishi — ==nima va nega==; bugun bu ishni AI'li jamoada har kim qiladi**
   Ovoz: «Xulosa: PM nima va nega savollariga javob beradi, qanday — muhandislarniki. Birinchi darsda ko'rdingiz: agent kod yozadigan dunyoda nima va nega eng qimmat savollar. Shuning uchun o'quvchilaringiz ham bu ishni o'rganadi.»
- Manba: 1-manba 19-slayd («ЧТО что строим — и что не строим · ЗАЧЕМ какую боль решаем, как поймём успех · КАК — это инженеры. PM не начальник, а тот, кто снимает неопределённость · пользователь, бизнес, технологии»).

## 11 · Tekshiruv 2 — PM'ning savoli emas  ← satr bosiladi
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4 — qaysi savol PM'niki emas?` · Sarlavha: **Rejalashtirish uchrashuvidagi beshta savoldan bittasi PM'niki emas. O'sha savolni bosing**
- Shart (`task`): «Qoida: PM nima quriladi va nega quriladi, degan savollarga javob beradi; qanday quriladi — muhandislar. **QANDAY haqidagi savolni bosing.**»
- Ovoz (`q`): «PM ishini ko'rdingiz, endi tekshiring. Ikkinchi tekshiruv. Ekranda rejalashtirish uchrashuvidagi beshta savol. Bittasi qanday qurish haqida, ya'ni muhandislarniki. O'sha savolni bosing.»
- Ro'yxat («Uchrashuv · haftalik hisobot»):
  1. Haftalik hisobot kimning qaysi og'rig'ini yechadi?
  2. Birinchi versiyaga nima kirmaydi?
  3. **Hisobotlarni PostgreSQL'da saqlaymizmi yoki MongoDB'da?** ← muhandislarniki
  4. Muvaffaqiyatni qaysi son ko'rsatadi?
  5. Daraxtning qaysi shoxiga tegadi?
- Tuzatilgan (`fixed`): 3-satr — «Bu savolni muhandislarga qoldiramiz; PM so'raydi: hisobot qachon va kimga borishi kerak?»
- To'g'ri (ovoz, `ok`): «To'g'ri. Qaysi bazada saqlash qanday qurish haqida, buni muhandislar hal qiladi. Qolgan to'rttasi nima va nega: og'riq, nima kirmaydi, son va daraxtdagi joyi. Demak, PM qanday savolini o'zi hal qilmaydi, u nima va nega savollarini aniq qilib beradi.»
- Qisqa (`okShort`): «3: PostgreSQL yoki MongoDB — QANDAY, muhandislarniki.»
- Maslahat (`hint`): «Qaysi savol texnologiya haqida? Unda og'riq ham, son ham yo'q.»
- Xato bosilsa: 1 — «Og'riq — NEGA savoli, PM'niki.» · 2 — «Nima kirmaydi — NIMA savoli, PM'niki.» · 4 — «Muvaffaqiyat soni — NEGA savoli, PM'niki.» · 5 — «Daraxtdagi joy — NEGA savoli, PM'niki.»

---

## 12 · Lean sikl: gipoteza → tajriba → xulosa  ← `Lesson`
- Kicker: `4-bosqich · Sikl` · Sarlavha: **PM mahsulotni bir marta qurib qo'ymaydi: gipoteza, tajriba, xulosa — va yana boshidan**
- Sahna: aylana: Gipoteza → Tajriba → Xulosa → (yana) Gipoteza; har segmentda haftalik hisobot misoli aylana ichida: gipoteza «Hisobot olgan oilalar keyingi oyga ko'proq to'laydi» · tajriba «ikki guruhga 4 hafta hisobot, ikki guruhga yo'q» · xulosa «ikki guruhning to'lov ulushini solishtiramiz». 4-segmentda meta-misol: «Kurs ham gipoteza: siz baho berasiz — darslar yaxshilanadi».
1. **Daraxtdan tanlangan mahsulot ==hali gipoteza==: u sonni siljitishi kerak, lekin siljitadimi?**
   Ovoz: «Daraxtdan eng zaif qavatni topdik va u yerga mahsulot tanladik. Lekin bu hali gipoteza: mahsulot sonni siljitishi kerak, ammo siljitadimi, bilmaymiz. PM buni sikl bilan tekshiradi.»
2. **Gipoteza va tajriba: ==«hisobot olgan oilalar ko'proq to'laydi»== — ikki guruhda sinab ko'ramiz**
   Ovoz: «Gipoteza son bilan yoziladi: hisobot olgan oilalar keyingi oyga ko'proq to'laydi. Tajriba: to'rt hafta davomida ikki guruhga hisobot yuboriladi, ikki guruhga yuborilmaydi. Shunda farqni ko'rish mumkin.»
3. **Xulosa ==son bilan== chiqariladi; natija qanday bo'lsa ham, keyingi gipoteza tug'iladi**
   Ovoz: «Xulosa: ikki guruhning to'lov ulushi solishtiriladi. Farq bo'lsa, hisobot qoladi va kengayadi. Farq bo'lmasa, bu ham natija: og'riq boshqa joyda ekan, keyingi gipoteza tuziladi. Sikl shunday aylanadi.»
4. **Xulosa: mahsulot ==sikl bilan o'sadi==; bu kursning o'zi ham sikl — sizning bahoingiz uning tajribasi**
   Ovoz: «Xulosa: mahsulot bir marta qurilmaydi, gipoteza, tajriba va xulosa sikli bilan o'sadi. Bu kursning o'zi ham shunday: har dars gipoteza, sizning fikringiz tajriba natijasi va keyingi darslar shu bilan yaxshilanadi.»
- Manba: 1-manba 19-slayd («Lean-цикл: Гипотеза → Эксперимент → Выводы ↺ … Мета-пример: новая программа — гипотеза школы»; kitob: Eric Ries, «The Lean Startup»). Tajriba misoli — biz yozgan namuna (raqamsiz).

## 13 · Tekshiruv 3 — tajribadan keyin nima  ← `MCRetry`
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4`
- Sarlavha: **To'rt haftadan keyin hisobot olgan va olmagan guruhlarda to'lov ulushi bir xil chiqdi. Keyingi qadam?**
- Material (`above`): aylana, «Tajriba» bo'lagi tugagan, ikki ustun: «hisobot bilan» va «hisobotsiz» — balandligi bir xil (raqamsiz, «bir xil» yozuvi).
- Ovoz: «Siklni ko'rdingiz, tekshirib olaylik. Uchinchi tekshiruv. To'rt haftadan keyin ikki guruhda to'lov ulushi bir xil chiqdi. Keyingi qadam qaysi? Variantni tanlang.»
- Variantlar (to'g'risi — 4): 1 Hisobotni chiroyliroq va rangliroq qilib, yana to'rt hafta kutish · 2 Tajribani muvaffaqiyatli deb e'lon qilib, hammaga yoqish · 3 Natijani yashirib, boshqa sonni qidirib topish · 4 Xulosani yozib, og'riq boshqa joyda deb yangi gipoteza tuzish
- To'g'ri (ovoz): «To'g'ri. Farq yo'q ham natija: hisobot bu og'riqni yechmadi. Xulosa yoziladi va daraxtdan keyingi zaif joy olinadi. Demak, sikl son bilan tugaydi va har natija, kutilmagani ham, keyingi gipotezani beradi.» · qisqa: «Farq yo'q — natija; xulosa yoziladi, yangi gipoteza.»
- Isbot (`after`): aylana — «Xulosa» → «Gipoteza» o'qi yonadi, yangi gipoteza kartasi: «Ota-ona hisobotni ochmayapti — kanal noto'g'ri» (namuna).
- Demak: «Sikl son bilan tugaydi: har natija keyingi gipotezani beradi.»
- Xato izohlari: 1 — «Chiroy sonni siljitmadi; bu yana bezak.» · 2 — «Son farq ko'rsatmadi — muvaffaqiyat deyish halol emas.» · 3 — «Qulay sonni qidirish — o'zingizni aldash; xulosa bor sondan chiqadi.»
- Maslahat: «Siklning qaysi bosqichi tugadi? Undan keyin nima keladi?»

## 14 · Yangi g'oya daraxtda: uch qavatli zanjir  ← Zanjir yig'ish
- Kicker: `4-bosqich · Sikl` · Sarlavha: **Yangi g'oya: «darsdan keyin uch daqiqalik takrorlash». Uni shox → son → mahsulot zanjiriga qo'ying** · `lockHint`: «Uch bo'g'inni to'ldiring»
- Sahna: daraxtning pastki qismi; uch bo'sh joy: Shox · Son · Mahsulot; pastda 6 karta.
- Kartalar:
  | Karta | Joyi | Xato bo'lsa izoh |
  |---|---|---|
  | «Tushunarli bo'lsin» | Shox | — |
  | «Uy vazifasini birinchi urinishda topshirganlar ulushi» | Son | — |
  | «Darsdan keyin 3 daqiqalik takrorlash testi» | Mahsulot | — |
  | «Qiziq bo'lsin» | — | «Takrorlash qiziqtirish uchun emas, tushunish uchun.» |
  | «Takrorlashni ochganlar soni» | — | «Ochish tushunishni ko'rsatmaydi; vazifa natijasi ko'rsatadi.» |
  | «Natija ko'rinsin» | — | «Bu ota-ona shoxi; takrorlash o'quvchi uchun.» |
1. **Endi siz: yangi g'oya ==daraxtning qaysi joyiga== tushadi?**
   Ovoz: «Endi siz yangi g'oyani daraxtga qo'yasiz. G'oya: darsdan keyin uch daqiqalik takrorlash testi. Pastda oltita karta. Uchtasi zanjirga tushadi: shox, son va mahsulot.»
2. **Kartani bosing va joyini tanlang; ==son shoxga mos== bo'lishi kerak**
   Ovoz: «Kartani bosing va joyini tanlang. Xato bo'lsa, karta sababi bilan qaytadi. Sonni tanlashda ehtiyot bo'ling: u takrorlash ochilganini emas, o'quvchi tushunganini ko'rsatishi kerak. Son bizning taxminimiz.»
3. **Uch bo'g'in to'lmaguncha Davom ochilmaydi. ==Demak, har g'oya daraxtdagi joyi bilan== keladi**
   Ovoz: «Uch bo'g'in to'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz har yangi g'oya uchun daraxtdagi shoxini va uni tekshiradigan sonni aytib bera olasiz.»
- Isbot: uch bo'g'in to'g'ri (`practiceDone` hisobiga).

---

## 15 · AI g'oyalari: daraxtga qo'yib tekshiramiz  ← `Lesson`
- Kicker: `5-bosqich · AI g'oyalari` · Sarlavha: **AI «kursni tugatish»ni oshirish uchun g'oyalar beradi. Har biri daraxtning qaysi soniga tegadi?**
- Sahna: ikki ustun — topshiriqlar aynan, ostida AI ro'yxati; har g'oya yonida daraxt belgisi: qaysi shox, qaysi son (yo'q bo'lsa «?») ⟨AI⟩.
- **1-topshiriq (aynan):** «Bolalar uchun dasturlash o'quv markazida o'quvchilar kursni oxirigacha tugatishi uchun 5 ta g'oya ber.»
- **2-topshiriq (aynan):** «Bolalar uchun dasturlash o'quv markazida maqsad: o'quvchilar kursni oxirigacha tugatsin. Maqsad daraxti: tugatish ← oydan oyga o'tish ← (darsga faol kelish, ota-ona natijani ko'rishi) ← (qiziq bo'lsin, tushunarli bo'lsin, natija ko'rinsin). 5 ta g'oya ber. Har biri uchun yoz: daraxtning qaysi shoxiga tegadi, qaysi sonni siljitadi (kimlardan qanchasi), qaysi og'riqni yechadi.»
- AI: Gemini (foydalanuvchi yurgizadi) → `manba/pm-ishi-ai/`.
1. **Yangi bosqich: ==AI g'oya beradi==, siz uning daraxtdagi yo'lini tekshirasiz**
   Ovoz: «Endi yangi bosqich. AI'dan kursni tugatishni oshirish uchun g'oya so'raymiz. AI bir daqiqada beshta g'oya beradi. Sizning ishingiz: har g'oyaning daraxtdagi yo'lini topish, qaysi shox va qaysi son.»
2. **Birinchi topshiriq oddiy gap bilan: ==beshta g'oya ber==**
   Ovoz: «Gemini'ga ikki xil topshiriq berdik. Birinchisi oddiy gap bilan: o'quvchilar kursni tugatishi uchun beshta g'oya ber. Ekranda topshiriq aynan va Gemini bergan ro'yxat.» · ⟨AI⟩
3. **Ikkinchisida ==daraxtni o'zimiz berdik== va har g'oyaga shox, son, og'riq so'radik**
   Ovoz: «Ikkinchi topshiriqda daraxtning o'zini yozdik va har g'oya uchun shoxi, soni va og'rig'ini so'radik. Ekranda ikkinchi ro'yxat.» · ⟨AI⟩
4. **Natija: ==⟨AI: nechta g'oyada son va og'riq aytilgan⟩==**
   Ovoz: ⟨AI — natija kelgach⟩
5. **Xulosa: AI'ga ==daraxtni topshiriqning o'zida== bering va baribir son haqiqiymi, tekshiring**
   Ovoz: ⟨AI — natijaga qarab; qolip: «Xulosa: daraxtsiz so'ralgan g'oyalar ko'pincha chiroyli ro'yxat bo'ladi. Daraxtni topshiriqning o'zida bering va baribir har g'oyaning sonini tekshiring: u kimlardan qanchasi deb yozilganmi.»⟩

## 16 · Tekshiruv 4 — AI g'oyasi qaysi raqamni siljitadi  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4` · Sarlavha: **⟨AI⟩ Gemini ro'yxatidagi qaysi g'oyaning daraxtda yo'li yo'q? O'sha qatorni bosing**
- ⟨AI⟩ natija kelgach; hamma g'oyaning yo'li bo'lsa — «qaysi g'oyaning soni eng aniq» variantli tekshiruvga aylanadi va «Gemini bu safar yo'lsiz g'oya bermadi» deyiladi.

---

## 17 · Amaliyot 2 — kartangizda maqsad daraxti  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Mahsulot kartangizga: maqsad, son va mahsulot zanjiri, birinchi gipoteza** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Maqsad | `mahsulot.md` ga `## Maqsad daraxti`; birinchi qator — og'riq nomzodingiz yechilsa, qaysi katta maqsad yaqinlashadi | 1 qator |
  | 2 | Son | Shu maqsadning soni: kimlardan qanchasi | 1 qator |
  | 3 | Mahsulot | Sonni siljitadigan eng kichik mahsulot va u qaysi oraliq sonni birinchi siljitishi | 2 qator |
  | 4 | Gipoteza | `## Gipoteza`: «Agar …, unda … soni … dan … ga o'zgaradi, chunki …» — va uni qanday tajriba bilan tekshirasiz | 2 qator |
- Isbot: «Maqsadingizning soni» · placeholder: «kimlardan qanchasi — bir gapda» · KOD: `/(ulush|foiz|%|soni|nechta|qanchasi|dan)/i` va ≥ 4 so'z; xato: «Son kasr bo'lsin: kimlardan qanchasi (masalan, «hisobot olgan oilalardan keyingi oyga to'laganlar ulushi»).»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Katta maqsadni topolmayapman | Og'riq yechilsa, kimning hayotida nima o'zgaradi? Shu o'zgarish ko'p odamda bo'lsa — maqsad |
  | Son o'ylab topilyapti | «Kimlardan qanchasi» shaklida yozing; bilmasangiz — «hozir noma'lum, o'lchash rejasi: …» |
  | Mahsulot katta chiqyapti | Bitta sonni siljitadigan eng kichik narsani qoldiring; qolganini «keyin» ro'yxatiga |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z daraxtingiz: ==maqsad, son va mahsulot== — bitta zanjir**
   Ovoz: «Endi kartangizga o'z daraxtingizni yozasiz. Birinchi darsdagi og'riq nomzodingizdan boshlang: u yechilsa, qaysi katta maqsad yaqinlashadi va uni qaysi son ko'rsatadi? Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–3-qadam: maqsad, ==kasr bilan son== va eng kichik mahsulot**
   Ovoz: «Birinchi qadamda maqsadni, ikkinchisida uning sonini kasr bilan yozing. Uchinchisida sonni siljitadigan eng kichik mahsulotni va u birinchi bo'lib qaysi oraliq sonni siljitishini yozing.»
3. **4-qadam: ==birinchi gipotezangiz== va tajriba; isbot — maqsad soni**
   Ovoz: «To'rtinchi qadamda birinchi gipotezani yozing: agar shunday qilsak, bu son shunchadan shunchaga o'zgaradi, chunki. Qanday tajriba bilan tekshirishingizni ham qo'shing. Isbot maydoniga maqsadingizning sonini yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda og'riqdan maqsadgacha yo'l va birinchi tekshiriladigan gipoteza bor.»

---

## 18 · Sinfga tayyorgarlik: ikki o'quvchi darsi, xatolar va savollar  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `2-Modul 2-dars · 3-Modul 8-dars` · Sarlavha: **Ikki o'quvchi darsi: «kim mening foydalanuvchim» va ochilish ro'yxati**
- Sahna: ikki karta + to'rt xato kartasi + «O'quvchi so'rasa» (ochiladigan).
- Xatolar: 1 «Hamma uchun» — foydalanuvchi aniq emas → «Bitta aniq odamni ayting» · 2 Ro'yxatga hammasini yozadi → «Birinchi versiyaga nima kirmaydi?» · 3 Sonsiz maqsad («ko'p odam ishlatsin») → «Kimlardan qanchasi?» · 4 Bezak vidjet («chiroyli bo'lsin») → «Qaysi shox va qaysi son?»
- O'quvchi so'rasa: «PM dasturchimi?» → Yo'q: PM nima va nega qurishni hal qiladi, dasturchi qanday quradi; kichik jamoada bitta odam ikkalasini qiladi · «Nega birinchi versiya kichik?» → Tezroq tekshirish uchun: gipoteza haftalarda emas, kunlarda tekshiriladi · «Daraxtni kim chizadi?» → Jamoa birga; PM uni yangilab turadi.
1. **2-Modul, 2-dars: ==«Kim mening foydalanuvchim?»== — «hamma uchun» degan sayt hech kim uchun**
   Ovoz: «Endi sinfga tayyorgarlik. Ikkinchi modul, ikkinchi dars: kim mening foydalanuvchim. O'quvchi sayt aniq odamlar uchun ochilishini o'rganadi: hamma uchun degan sayt hech kim uchun. Bu daraxtning eng boshi: kimning og'rig'i.»
2. **3-Modul, 8-dars: ==ochilish ro'yxati== — katta rejani bo'laklab, birinchi versiyaga kiradiganini tanlash**
   Ovoz: «Uchinchi modul, sakkizinchi dars: dekompozitsiya, ochilish ro'yxati. O'quvchi katta rejani bo'laklarga bo'ladi va birinchi versiyaga nima kirishini, nima kirmasligini tanlaydi. Bu bugungi daraxtning o'quvchi varianti.»
3. **To'rt xato: ==«hamma uchun», hammasi ro'yxatda, sonsiz maqsad, bezak vidjet==**
   Ovoz: «Sinfda to'rt xato ko'p chiqadi. Foydalanuvchi hamma bo'lsa, bitta aniq odamni so'rang. Ro'yxatga hammasi yozilsa, nima kirmaydi, deb so'rang. Maqsadda son bo'lmasa, kimlardan qanchasi, deb so'rang. Chiroyli vidjet uchun: qaysi shox va qaysi son?»
4. **Xulosa: o'quvchiga javobni aytmang — ==«bu qaysi sonni siljitadi?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchi g'oya aytsa, to'g'ri javobni darhol aytmang, bu qaysi sonni siljitadi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor.»
- Manba: `src/1-Modull/PmLesson1.jsx` (18 ekran; «Sayt aniq odamlar uchun ochiladi», ««Hamma uchun» — hech kim uchun», «Birinchi savol — KIM»), `src/2-Modull/PmLesson5.jsx` (18 ekran; «Birinchi versiyaga nima kiradi», «Nega aynan uchta»); LMS raqami — App.jsx slug m1/m2 → id 2/3.

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar (`FINAL`; to'g'ri o'rinlar 1/2/3/4 — ikkitadan):
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | Nega «oxirigacha tugatsin» maqsadini to'g'ridan siljitib bo'lmaydi? | Soni oylar o'tib bilinadi, unga pastki qavatlar ta'sir qiladi · Bu maqsadni faqat markaz rahbari o'zgartira oladi, mentor esa yo'q · Bu maqsadning soni yo'q, uni hech qachon o'lchab bo'lmaydi · Bu maqsad ota-onalarga tegishli, o'quvchilarga aloqasi yo'q | 1 | Katta maqsad qavatlarga bo'linadi. | 2 |
  | 2 | Daraxt qanday o'qiladi? | Tepadan pastga: avval maqsad yoziladi, keyin vidjet tanlanadi · Pastdan yuqoriga: vidjet → qiziq → keldi → davom etdi · Chapdan o'ngga: avval o'quvchi, keyin ota-ona shoxi · Faqat eng pastki qavat: vidjetlarning o'zi muhim | 2 | Har vidjetning yo'li tepagacha aytiladi. | 4 |
  | 3 | Streyk ishga tushdi. Birinchi qaysi son o'zgaradi? | Oxirigacha yetganlar ulushi — bosh maqsad · Ketib qolish foizi — oyma-oy o'tish · Davomat — o'quvchi darsga keladi · O'z vaqtida to'lov — ota-ona shoxi | 3 | Bir qavat yuqoridagi son. | 5 |
  | 4 | Daraxtdan metrikalar olib tashlansa nima bo'ladi? | Vidjetlar ishlamay qoladi va o'chib ketadi · O'quvchilar platformaga kirolmay qoladi · Jamoa tezroq ishlaydi, chunki o'lchash kerak emas · Qaysi vidjet ishlayotganini aytib bo'lmaydi | 4 | Sonsiz daraxt — ro'yxat. | 8 |
  | 5 | Qaysi savolga PM javob bermaydi? | Ma'lumotni qaysi bazada saqlaymiz? · Birinchi versiyaga nima kirmaydi? · Qaysi og'riqni yechamiz? · Muvaffaqiyatni qaysi son ko'rsatadi? | 1 | QANDAY — muhandislar. | 11 |
  | 6 | Tajribada farq chiqmadi. Halol keyingi qadam? | Natijani yashirib, qulayroq son topish · Xulosa yozib, yangi gipoteza tuzish · Tajribani muvaffaqiyatli deb e'lon qilish · Mahsulotni chiroyliroq qilib kutish | 2 | Farq yo'q ham natija. | 13 |
  | 7 | «Darsdan keyin takrorlash testi» uchun eng to'g'ri son? | Takrorlash sahifasini ochgan o'quvchilarning umumiy soni · Takrorlashdagi savollar soni · Vazifani birinchi urinishda topshirganlar ulushi · Takrorlash sahifasida o'tkazilgan o'rtacha vaqt, daqiqada | 3 | Son tushunishni ko'rsatsin. | 14 |
  | 8 | O'quvchi: «Mening saytim hamma uchun». Nima deysiz? | «Yaxshi, hamma uchun bo'lsa, ko'proq odam ishlatadi» · «Faqat o'zingiz uchun qiling» · «Hamma uchun ham yomon emas, shunday qoldiring» · «Bitta aniq odamni ayting: kim, qayerda?» | 4 | Hamma uchun — hech kim uchun. | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 (saralash) && 14-ekran zanjiri && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: maqsad va qavatlar, pastdan o'qish, metrikalar, PM ishi, sikl va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har yangi g'oyada birinchi bo'lib so'raysiz: bu daraxtning qaysi sonini siljitadi?»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni daraxt ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha maqsad daraxti ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Katta maqsad ==qavatlarga bo'linadi==; har qavatning o'z soni bor**
   Ovoz: «Birinchi: katta maqsadga to'g'ridan qo'l bilan tegib bo'lmaydi. U qavatlarga bo'linadi va har qavatda kichikroq, tezroq ko'rinadigan son turadi.»
3. **Daraxt ==pastdan yuqoriga== o'qiladi: vidjetdan bosh maqsadgacha**
   Ovoz: «Ikkinchi: daraxt pastdan o'qiladi. Vidjet ishladi, o'quvchiga qiziq va tushunarli bo'ldi, darsga keldi, ota-ona davom ettirdi va o'quvchi oxirigacha yetdi.»
4. **Platformadagi ==har vidjet — bitta og'riq va bitta son==**
   Ovoz: «Uchinchi: platformadagi har vidjet bitta og'riqqa javob va o'z soni bilan keladi. Hech biri chiroy uchun qo'yilmagan.»
5. **Sonsiz daraxt — ==ro'yxat==; birinchi ish — eng zaif qavatni topish**
   Ovoz: «To'rtinchi: sonlar olib tashlansa, daraxt oddiy ro'yxatga aylanadi. Shuning uchun birinchi ish mahsulot emas, qaysi qavatda son eng past ekanini topish.»
6. **PM — ==nima va nega==; sikl: gipoteza, tajriba, xulosa**
   Ovoz: «Beshinchi: PM nima qurilishini va nega qurilishini hal qiladi, qanday qurishni muhandislar. Mahsulot esa sikl bilan o'sadi: gipoteza, tajriba va son bilan xulosa.»
7. **Sinf: ==«hamma uchun» emas, aniq odam==; «bu qaysi sonni siljitadi?»**
   Ovoz: «Oltinchi: sinfda o'quvchidan aniq bitta odamni so'rang. Xato qilsa, javobni aytmang, bu qaysi sonni siljitadi, deb so'rang.»
8. **==Uyga vazifa==: daraxt, gipoteza va bitta vidjetning yo'li**
   Ovoz: «Uyga vazifa: kartangizdagi maqsad daraxtini tugating, gipotezani son bilan yozing va qanday tekshirishingizni qo'shing. Platformadagi bitta vidjetning daraxtdagi yo'lini tepagacha yozing va linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: markaz daraxti, pastdan o'qish, PM'ning uch savoli, sikl va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) katta maqsad qavatlarga bo'linadi, har qavatda son · 2) daraxt pastdan o'qiladi: vidjet → qiziq/tushunarli → keldi → davom etdi → yetdi · 3) platformadagi har vidjet — bitta og'riq va bitta son · 4) sonsiz daraxt — ro'yxat; birinchi ish — eng zaif qavatni topish · 5) PM: nima va nega; qanday — muhandislar; sikl: gipoteza → tajriba → xulosa · 6) sinf: «hamma uchun» emas, aniq odam; «bu qaysi sonni siljitadi?»
- **Uyga vazifa:** «Kartangizdagi maqsad daraxtini tugating: maqsad, son, oraliq son va mahsulot. Gipotezangizni «agar …, unda … dan … ga, chunki …» shaklida yozing va uni qanday tajriba bilan tekshirishingizni qo'shing. Platformadagi beshta vidjetdan bittasini tanlab, uning daraxtdagi yo'lini tepagacha yozing. GitHub'ga chiqarib, linkni platformadagi uyga vazifaga qo'ying.» Vaqt: 30–40 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **CustDev — intervyuda haqiqat qanday olinadi** — daraxtdagi og'riq haqiqiymi, odamlarning o'zidan qanday bilasiz».

---

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **Hajm 20 ekran** — qabul (1-dars bilan bir xil o'lcham).
2. **Sinfga tayyorgarlik bitta ekran** — qabul: ikki o'quvchi darsi qisqa, xato va savollar shu ekranda.
3. **Vidjetlar ko'rinishi** — haqiqiy skrinshot emas, uslublashgan chizma (foydalanuvchi: «qiziqarli bo'lsin, brendlar rasmi bo'lishi mumkin»); hisob qiymatlari ko'chirilmaydi.
4. **Tajriba misoli** (hisobot bilan/hisobotsiz guruhlar) — raqamsiz namuna; 9- va 10-darslarda son bilan qayta ko'riladi.
