# Mentor kursi · Mahsulot menejmenti · «PRD — bir sahifa, agentga tayyor topshiriq» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: User Story → **shu** → Metrikalar (M31)
Manba: «PM для менторов» 4-dars, 2-yarmi (`manba/matn/04-story-ac-prd.txt`: «Одна страница, которая держит весь продукт» (6 blok), «Промт, собравший ваш дешборд, был PRD», «Чего НЕ делаем», 2-amaliyot, «Готовый PRD — это и есть промт», uyga vazifa).
Rasm: **«Bir sahifa, olti blok»** — varaq, olti blok rangli chiziq bilan; o'ngda agent natijasining kichik ekrani: blok olib tashlansa — ekranda ortiqcha narsa paydo bo'ladi (faqat AI ekranlarida haqiqiy natija; boshqa joyda — jamoa iltimoslari misoli).

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | User Story darsini o'tgan mentor: story va mezonlarni yozadi. |
| Dars oxirida mentor | 1) olti blokli bir sahifalik PRD yozadi · 2) «Nima qilmaymiz» bilan doirani himoya qiladi · 3) mentorlar paneli topshirig'ini PRD sifatida tahlil qiladi · 4) joy yetmasa matnni emas, funksiyani kesadi · 5) tayyor PRD'ni agentga topshiriq qilib beradi va natijani mezonlar bilan qabul qiladi · 6) uch o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **8-Modul, 2-dars** «Bitta gapni uch kishi bir xil tushunadimi?» (m6-02) · **11-Modul, 5-dars** «G'oyangiz bir sahifaga sig'adimi?» (m9-05) · **12-Modul, 3-dars** «Ekran o'zi yangilanishi uchun nimani yozasiz?» (m10-03) |
| Misol-ip | «Haftalik hisobot» PRD'si (quyida, 6 blok); «Nima qilmaymiz» — manbadagi gap aynan. |
| Hajm | **19 ekran** · 7 bosqich · 2 amaliyot · 4 tekshiruv · 8 savol · ovoz ≈ 16 daq |

**«Haftalik hisobot» PRD'si (darsda ishlatiladi):**
1. **Muammo:** ota-onalar kechqurun mentorga shaxsiy xabarda farzandi haqida yozadi; mentor har biriga chat va LMS'ni varaqlab, yarim soat javob yig'adi. Iqtibos: «Kechim kuyadi — ertangi darsga shoshib tayyorlanaman» ⟨NAMUNA⟩.
2. **Kim uchun:** 13–17 yoshli o'quvchilar guruhi mentori. Ish: «Ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin».
3. **Nima qilamiz:** story — «Guruh mentori sifatida men haftalik hisobot ota-onalarga o'zi borishini xohlayman, toki uni kechqurun qo'lda yig'masam»; mezonlar — juma 18:00 (Toshkent vaqti) mentor hech narsa qilmasa ham ketadi · davomat, topshirilgan vazifalar, ishga link · ma'lumot bo'lmasa ketmaydi, mentorga bildirishnoma · ota-ona bitta link bilan, parolsiz · mentor tuzatib, oldinroq yubora oladi.
4. **Nima qilmaymiz:** «Birinchi versiyada ota-ona boti, PDF eksport va bildirishnomalar yo'q — dayjest foydasini isbotlagandan keyin qaytamiz» (manba aynan).
5. **Qanday bilamiz:** bir mentorga haftasiga kelgan kechki shaxsiy xabarlar soni — hozirgi qiymati o'lchanmagan (qoralama; Metrikalar darsida aniqlanadi).
6. **Xavflar:** ota-onalar linkni ochmaydi → hisobot ota-ona allaqachon ishlatadigan chatga keladi; LMS ma'lumoti to'liq emas → mentor jo'natishdan oldin tuzatadi (5-mezon).

---

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: agentga nima yuborasiz — bir gap yoki bir sahifa? | Lesson + `act` | — |
| 2 | PRD: bir sahifa, olti blok | Lesson (asosiy tushuncha) | 1 · Olti blok |
| 3 | Muammo, kim uchun, nima qilamiz | Lesson | 1 |
| 4 | Nima qilmaymiz, qanday bilamiz, xavflar | Lesson | 1 |
| 5 | Amaliyot 1 — sakkizta satrni olti blokka joylang | Saralash | 1 |
| 6 | Tekshiruv 1 — joy yetmasa nimani kesasiz | MCRetry | 1 |
| 7 | «Nima qilmaymiz» — eng qimmat bo'lim | Lesson | 2 · Nima qilmaymiz |
| 8 | Xato qilib ko'ramiz: «Nima qilmaymiz»ni o'chiramiz | Lesson + `act` | 2 |
| 9 | Mentorlar paneli topshirig'i aslida PRD edi | Lesson | 3 · Tahlil |
| 10 | Tekshiruv 2 — topshiriqda qaysi blok yo'q | MCRetry | 3 |
| 11 | Tayyor PRD — bu topshiriq | Lesson | 3 |
| 12 | Tekshiruv 3 — PRD qoralamasidagi uchta zaif satr | Hammasini topish | 3 |
| 13 | AI'ga uch topshiriq: bir gap, to'liq PRD, «Nima qilmaymiz»siz | Lesson | 4 · AI |
| 14 | Tekshiruv 4 — qaysi ekranda doiradan tashqari narsa | satr bosiladi | 4 |
| 15 | Amaliyot 2 — kartangizda bir sahifalik PRD | Practice | 5 · Kartangiz |
| 16 | Sinfga tayyorgarlik: uch o'quvchi darsi | Lesson | 6 |
| 17 | O'quvchilar xato qiladigan joylar va savollari | Lesson | 6 |
| 18 | O'z-sinov — 8 savol | Screen27 | — |
| 19 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Dayjestni agentga buyurtma qilasiz. Nima yuborasiz: bitta gap yoki bir sahifa hujjat?**
- Sahna: ikki karta: A «Ota-onalarga haftalik dayjest yasab ber» (bir gap) · B bir sahifa varaq, olti blok xira. Tanlangani markazga chiqadi; 3-segmentda yonida o'tgan darsning to'rt ekrani eslatma sifatida.
1. **Story va mezonlar tayyor. ==Endi ularni bitta topshiriqqa== yig'amiz**
   Ovoz: «Oldingi darsda story va qabul mezonlarini yozdingiz. Endi ularni agentga beriladigan bitta topshiriqqa yig'amiz. Avval sizning odatingizni bilib olaylik.»
2. **Ikki yo'l: ==bitta gap== yoki ==bir sahifa==. Odatda qaysi birini yuborasiz?**
   Ovoz: «Ekranda ikki yo'l: bitta gap, ota-onalarga haftalik dayjest yasab ber, yoki bir sahifalik hujjat. Odatda qaysi birini yuborasiz? Bittasini bosing.»
   Bosish: «**Ikki kartadan birini** bosing»
3. **Ko'pchilik bir gapni tanlaydi: ==hujjat vaqt yo'qotish==dek tuyuladi**
   Ovoz: «Ko'pchilik bir gapni tanlaydi: hujjat yozish vaqt yo'qotishdek tuyuladi, agent baribir tushunadi. Lekin o'tgan darsdagi to'rt ekranni eslang: bitta gap to'rt xil tushunildi. Bugun bir sahifa nima uchun tezroq ekanini ko'rasiz.»
4. **Bugun olti bosqich: ==olti blok, «Nima qilmaymiz»==, paneldagi topshiriq tahlili, AI va kartangiz**
   Ovoz: «Dars olti bosqichdan iborat. Avval bir sahifaning olti blokini o'rganamiz, keyin eng qimmat bo'lim, nima qilmaymiz. Mentorlar paneli topshirig'ini tahlil qilamiz, AI'ga uch xil topshiriq berib natijani solishtiramiz va kartangizga PRD yozasiz. Boshlaymiz.»
- Manba: tuzoq — reja sahifasi (8-dars «Hujjat — vaqt yo'qotish»).

## 2 · PRD: bir sahifa, olti blok  ← `Lesson` (asosiy tushuncha)
- Kicker: `1-bosqich · Olti blok` · Sarlavha: **PRD — butun mahsulotni ushlab turadigan bir sahifa: olti blok va unga sig'magan narsa kesiladi**
- Sahna: rasm — varaq; olti blok sarlavhalari birin-ketin yonadi: 1 Muammo · 2 Kim uchun · 3 Nima qilamiz · 4 Nima qilmaymiz · 5 Qanday bilamiz · 6 Xavflar.
1. **PRD — ==product requirements document==, mahsulot talablari hujjati**
   Ovoz: «Uchinchi usul PRD, ingliz tilida product requirements document, ya'ni mahsulot talablari hujjati. Ko'pchilik uni o'nlab sahifali byurokratiya deb biladi. Bizda u bir sahifa.»
2. **Olti blok: ==muammo, kim uchun, nima qilamiz==…**
   Ovoz: «Bir sahifada oltita blok bor. Muammo: kimning og'rig'i va nega og'riydi. Kim uchun: aniq rol va uning ishi. Nima qilamiz: story'lar va ularning mezonlari.» · 1–3
3. **Keyingi uch blok: ==nima qilmaymiz, qanday bilamiz va xavflar== — har biri qisqa**
   Ovoz: «Keyingi uchta blok: nima qilmaymiz, ya'ni keyin ro'yxati. Qanday bilamiz: muvaffaqiyat soni. Va xavflar: nima noto'g'ri ketishi mumkin va unda nima qilamiz.» · 4–6
4. **Xulosa: PRD ==byurokratiya emas, qayta qurishdan himoya==; bir sahifa — majoz emas**
   Ovoz: «Xulosa: PRD byurokratiya emas, qayta qurishdan himoya. Bir sahifa majoz emas: joy yetmasa, matn emas, funksiya kesiladi. O'quvchilaringiz ham o'z PRD'sini yozadi va sinfda sizga himoya qiladi.»
- Manba: 4-manba «Одна страница, которая держит весь продукт» (olti blok aynan; «PRD — не бюрократия, а защита от переделок … принимать эти документы будете вы»); «одна страница — это не метафора; не хватает места — режьте фичи, а не текст».

## 3 · Muammo, kim uchun, nima qilamiz  ← `Lesson`
- Kicker: `1-bosqich · Olti blok` · Sarlavha: **Birinchi uch blok: iqtibosli muammo, aniq rol va ish, story'lar mezonlari bilan**
- Sahna: varaqning 1–3 bloklari Haftalik hisobot misoli bilan to'ladi (yuqoridagi PRD).
1. **Muammo — ==iqtibos bilan==: intervyudagi bitta gap har qanday tavsifdan kuchli**
   Ovoz: «Birinchi blok muammo. Unda kimning og'rig'i va nega og'riydi yoziladi, eng yaxshisi intervyudan so'zma-so'z iqtibos bilan: kechim kuyadi, ertangi darsga shoshib tayyorlanaman. Bitta iqtibos har qanday tavsifdan kuchliroq.»
2. **Kim uchun — ==aniq rol va ish==: «hamma foydalanuvchilar» emas**
   Ovoz: «Ikkinchi blok kim uchun. Hamma foydalanuvchilar emas, aniq rol: o'n uch-o'n yetti yoshli o'quvchilar guruhi mentori. Va uning ishi, JTBD darsidagi ish gapi.»
3. **Nima qilamiz — ==story'lar mezonlari bilan==: o'tgan darsda yozganingiz**
   Ovoz: «Uchinchi blok nima qilamiz. Bu yerga o'tgan darsda yozgan story'lar va mezonlar tushadi. Yangi narsa yozish shart emas, ular tayyor.»
4. **Xulosa: birinchi uch blok — ==kursdagi oldingi darslar natijasi==**
   Ovoz: «Xulosa: birinchi uch blok kursdagi oldingi darslarning natijasi: CustDev iqtibosi, JTBD ish gapi va story'lar. PRD ularni bitta varaqqa yig'adi.»

## 4 · Nima qilmaymiz, qanday bilamiz, xavflar  ← `Lesson`
- Kicker: `1-bosqich · Olti blok` · Sarlavha: **Oxirgi uch blok: nima qilmaymiz, muvaffaqiyat soni va xavflar — har biri ikki-uch qator**
- Sahna: varaqning 4–6 bloklari to'ladi.
1. **Nima qilmaymiz: ==ota-ona boti, PDF eksport, bildirishnomalar== — dayjest foydasini isbotlaguncha**
   Ovoz: «To'rtinchi blok nima qilmaymiz. Manbadagi gap aynan shunday: birinchi versiyada ota-ona boti, PDF eksport va bildirishnomalar yo'q, dayjest foydasini isbotlagandan keyin qaytamiz. Keyin ro'yxati shu yerga ko'chadi.»
2. **Qanday bilamiz: ==kechki shaxsiy xabarlar soni==; hozirgi qiymati — qoralama**
   Ovoz: «Beshinchi blok qanday bilamiz: muvaffaqiyat soni va uning hozirgi qiymati. Bizda bir mentorga haftasiga kelgan kechki shaxsiy xabarlar soni. Hozir u o'lchanmagan, bu qoralama. Metrikalar darsida uni haqiqiy qilamiz.»
3. **Xavflar: ==ikki-uch qator==: nima bo'lishi mumkin va unda nima qilamiz**
   Ovoz: «Oltinchi blok xavflar, ikki-uch qator, dissertatsiya emas. Ota-onalar linkni ochmasligi mumkin, unda hisobot ular ishlatadigan chatga keladi. Ma'lumot to'liq bo'lmasligi mumkin, unda mentor jo'natishdan oldin tuzatadi.»
4. **Xulosa: olti blok ==bir varaqqa sig'adi==; sig'masa — funksiya kesiladi**
   Ovoz: «Xulosa: oltita blok bir varaqqa sig'adi. Sig'masa, matnni qisqartirmang, funksiyani keyin ro'yxatiga o'tkazing. Bir sahifa chegarasi aynan shuning uchun.»

## 5 · Amaliyot 1 — sakkizta satrni olti blokka joylang  ← Saralash (6 ustun)
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **Boshqa mentorning PRD'si aralashib ketdi: sakkizta satrni o'z blokiga qo'ying** · `lockHint`: «Sakkiz satrni joyiga qo'ying»
- Shart (`task`): «Mahsulot: «Yordam tugmasi» — o'quvchi uyda vazifada qotib qolganda yordam oladi. **Har satrni o'z blokiga qo'ying.**»
- Ovoz (`q`): «Endi o'zingiz joylang. Boshqa mentorning PRD'si aralashib ketgan: sakkizta satr. Har birini olti blokdan o'z blokiga qo'ying.»
- Maslahat (`hint`): «Har blokning savoli: muammo nima, kim uchun, nima qilamiz, nima qilmaymiz, qaysi son, nima xavfli?»
- Kartalar:
  | Satr | Blok |
  |---|---|
  | «Uyda qotib qolsam, so'rashga odam yo'q — vazifani tashlab ketaman» (o'quvchi) | Muammo |
  | «14–16 yoshli o'quvchi, uyda vazifa ishlayotganda» | Kim uchun |
  | «O'quvchi sifatida men qotib qolganda darhol yordam olmoqchiman, toki vazifani tashlab ketmay» | Nima qilamiz |
  | «Mentor 10 daqiqada javob bermasa — tayyor maslahat va «ertalab javob» xabari» | Nima qilamiz |
  | «Birinchi versiyada AI javobi va ota-onaga bildirishnoma yo'q» | Nima qilmaymiz |
  | «Tugallangan vazifalar ulushi: hozir — o'lchanmagan» | Qanday bilamiz |
  | «Kechasi tugma bosilsa, mentor uxlayotgan bo'ladi» | Xavflar |
  | «Tugmani bosganlar haftasiga nechta — kuzatamiz» | Qanday bilamiz |
- To'g'ri (`ok`): «To'g'ri. Muammo iqtibos bilan, kim uchun aniq yosh va vaziyat bilan, story va mezon nima qilamiz blokida, AI va bildirishnoma nima qilmaymizda, ikki son qanday bilamizda va tungi tugma xavflarda. Demak, har blokning o'z savoli bor va satrni o'sha savolga qarab joylaysiz.»
- Isbot: sakkiz satr joyida (`practiceDone`).

## 6 · Tekshiruv 1 — joy yetmasa nimani kesasiz  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **PRD bir yarim sahifa chiqdi: «Nima qilamiz» blokida beshta story bor. Nimani kesasiz?**
- Material (`above`): varaq ikki sahifaga oshib ketgan, uchinchi blok uzun.
- Ovoz: «Olti blokni joylashtirdingiz, tekshirib olaylik. Birinchi tekshiruv. PRD bir yarim sahifa chiqdi, nima qilamiz blokida beshta story bor. Nimani kesasiz? Variantni tanlang.»
- Variantlar (to'g'risi — 3): 1 Story matnlarini qisqartiramiz — mezonlarni olib tashlab, faqat gaplar qoldiramiz · 2 Shriftni kichraytirib, chetlarini toraytirib, bir sahifaga sig'diramiz · 3 Ikki story'ni «Nima qilmaymiz»ga o'tkazamiz — funksiya kesiladi, matn qoladi · 4 Xavflar va «Nima qilmaymiz» bloklarini olib tashlaymiz — ular ikkinchi darajali
- To'g'ri (ovoz): «To'g'ri. Bir sahifa chegarasi funksiyani kesish uchun: ikki story keyin ro'yxatiga o'tadi va nima qilmaymiz blokida yoziladi. Mezonlarni yoki xavflarni olib tashlasangiz, hujjat qisqaradi, lekin agent yana o'zicha to'qiydi. Demak, joy yetmasa funksiyani kesing, matnni emas.» · qisqa: «Funksiya kesiladi, matn emas.»
- Isbot (`after`): varaq bir sahifaga qaytdi, 4-blokda ikki yangi band.
- Demak: «Joy yetmasa — funksiyani kesing, matnni emas.»
- Xato izohlari: 1 — «Mezonsiz story — o'tgan darsdagi to'rt ekran.» · 2 — «Shrift — hiyla; funksiyalar soni o'zgarmadi.» · 4 — «Eng qimmat blokni o'chirasiz — keyingi ekranda ko'rasiz.»
- Maslahat: «Bir sahifa chegarasi nimani majbur qiladi — matnni qisqartirishnimi yoki tanlashnimi?»

---

## 7 · «Nima qilmaymiz» — eng qimmat bo'lim  ← `Lesson`
- Kicker: `2-bosqich · Nima qilmaymiz` · Sarlavha: **«Nima qilmaymiz» — xafagarchilik ro'yxati emas: u doirani, agentni va g'oyalarni himoya qiladi**
- Sahna: «Nima qilmaymiz» bloki kattalashadi; uch qalqon: 1 «kichik iltimos» pufaklari hujjatga urilib qaytadi · 2 agent ramka ichida · 3 «keyin» qutisi — g'oyalar saqlanadi.
1. **Hamma o'tkazib yuboradigan bo'lim. ==Nega u eng qimmat?==**
   Ovoz: «Endi hamma o'tkazib yuboradigan bo'lim: nima qilmaymiz. Manba uni eng qimmat bo'lim deydi. Uning uchta vazifasi bor.»
2. **Birinchi: ==doira kengayishidan himoya== — har iltimos kayfiyatga emas, hujjatga duch keladi**
   Ovoz: «Birinchi: doira kengayishidan himoya. Har kichik iltimos, PDF ham qo'shib qo'yaylik, sizning kayfiyatingizga emas, hujjatga duch keladi: bu yozilgan, birinchi versiyada yo'q.»
3. **Ikkinchi: ==agentni ramkada ushlaydi==; uchinchi: g'oyalarni ko'mmaydi, saqlaydi**
   Ovoz: «Ikkinchi: agentni ramkada ushlaydi. Taqiqlanmagan narsani agent har ehtimolga qo'shib qo'yadi, keyin uni siz tuzatasiz. Uchinchi: g'oyalarni ko'mmaydi, saqlaydi. Yozilgan keyinni osongina olasiz, yozilmaganini har oy qaytadan o'ylab topishadi.»
4. **Xulosa: bu blokda ==kamida uchta band== va «qachon qaytamiz» sharti bo'lsin**
   Ovoz: «Xulosa: nima qilmaymiz bloki xafagarchilik ro'yxati emas, himoya. Unda kamida uchta band va qaytish sharti bo'lsin: dayjest foydasini isbotlagandan keyin.»
- Manba: 4-manba «Чего НЕ делаем — это не список обид» (uch sabab va formulirovka aynan).

## 8 · Xato qilib ko'ramiz: «Nima qilmaymiz»ni o'chiramiz  ← `Lesson` + `act`
- Kicker: `2-bosqich · Nima qilmaymiz` · Sarlavha: **«Nima qilmaymiz» o'chirilsa, birinchi oyning o'zida beshta «kichik iltimos» ishga kiradi**
- Sahna: varaq; 4-blok yonida «✕ O'chirish» tugmasi. Bosilgach blok yo'qoladi; vaqt chizig'i «1-hafta … 4-hafta» bo'ylab iltimos pufaklari keladi va hammasi «Nima qilamiz»ga tushadi: «PDF ham bo'lsin», «botga ham ulaylik», «bildirishnoma ham kerak», «grafik qo'shaylik», «ovozli versiya»; ish hajmi chizig'i ikki barobar; dayjest hali chiqmagan. 3-segmentda blok qaytadi: pufaklar «keyin» qutisiga tushadi, dayjest 2-haftada chiqadi.
0. **Blok ortiqcha ko'rinadi. ==Uni o'chiring== — kim ham buni o'qiydi?**
   Ovoz: «Nima qilmaymiz bloki ortiqcha ko'rinishi mumkin: nima qilmasligimizni kim o'qiydi? Uni o'chirib ko'ramiz. Blok yonidagi o'chirish tugmasini bosing.»
   Bosish: ««Nima qilmaymiz» bloki yonidagi **«✕ O'chirish»** tugmasini bosing»
1. **Blok o'chdi. Birinchi oyda ==beshta «kichik iltimos»== keldi va hammasi ishga kirdi**
   Ovoz: «Blokni o'chirdingiz. Endi birinchi oyni ko'ring. Jamoadan iltimoslar keladi: PDF ham bo'lsin, botga ham ulaylik, bildirishnoma, grafik, ovozli versiya. Hujjatda ularni rad etadigan qator yo'q, shuning uchun hammasi ish ro'yxatiga kirdi.»
2. **Ish ==ikki barobar== oshdi, dayjest esa ==hali chiqmadi==**
   Ovoz: «Ish hajmi ikki barobar oshdi, dayjest esa oy oxirida ham chiqmadi. Mentor hamon kechqurun yarim soat yozadi. Agentga ham shunday: taqiqlanmagan narsani u har ehtimolga qo'shadi. Buni AI bosqichida haqiqiy natijada ko'rasiz.»
3. **Demak, «Nima qilmaymiz»siz doira ==o'zi kengayadi==; tuzatish: blok qaytadi, iltimoslar — «keyin»ga**
   Ovoz: «Demak, sabab bitta: doira yozilmadi va u o'zi kengaydi. Tuzatish: blok qaytdi va iltimoslar keyin qutisiga tushdi. Dayjest ikkinchi haftada chiqdi. Iltimoslar yo'qolmadi, ular dayjest foydasini isbotlagandan keyin ko'riladi.»
- Manba: 4-manba («Защищает от расползания: каждая «маленькая просьба» встречает документ, а не ваше настроение»); iltimoslar ro'yxati — biz yozgan namuna (manbadagi «позже» ro'yxatidan: bot, PDF, bildirishnoma; 5-darsdagi ovozli hisobot).

---

## 9 · Mentorlar paneli topshirig'i aslida PRD edi  ← `Lesson`
- Kicker: `3-bosqich · Tahlil` · Sarlavha: **Mentorlar guruh paneli bitta xabar bilan buyurtma qilingan — va unda PRD'ning hamma bloklari bor edi**
- Sahna: chapda topshiriqdan iqtiboslar (tarjima, manbadagi ruscha matndan), o'ngda har biriga mos blok; o'q bilan bog'lanadi.
  | Topshiriqdan (tarjima) | Blok |
  |---|---|
  | «mentor uni har safar darsga tayyorlanayotganda ochadi» | Kim uchun: rol va vaziyat |
  | «kim faol o'qiyapti, kim sust», «kimda faollik pasaymoqda» | Nima qilamiz: story'lar |
  | «ixcham», «uzun skroll kerak emas» | Mezonlar |
  | «rag'batlantirsin, lekin o'quvchini haddan ziyod uyaltirmasin» | Mezon va xavf |
  | «guruhlar, o'quvchilar, natijalarni platforma orqali o'rgan» | Kontekst va ma'lumot |
  | «hozir shunday modul bor, lekin eskirgan va noqulay» | Hozir nima yomon (muammo) |
1. **Kursdagi birinchi darsda ==agent bir kechada mahsulot yig'adi== dedik. Mana o'sha topshiriq**
   Ovoz: «Kursning birinchi darsida agent topshiriq bo'yicha mahsulotni bir kechada yig'adi, degan edik. Markazda mentorlar uchun guruh paneli aynan shunday qurilgan: bitta xabar bilan. O'sha xabarni ochib, ichini ko'ramiz.»
2. **Rol va vaziyat, story'lar, ==mezonlar==: «ixcham», «uzun skroll kerak emas»**
   Ovoz: «Xabarda rol va vaziyat bor: mentor uni darsga tayyorlanayotganda ochadi. Story'lar bor: kim faol o'qiyapti, kimda faollik pasaymoqda. Mezonlar bor: ixcham, uzun skroll kerak emas.»
3. **Xavf, ==kontekst va ma'lumot==, hozir nima yomon — hammasi bitta xabarda**
   Ovoz: «Xavf ham bor: rag'batlantirsin, lekin o'quvchini haddan ziyod uyaltirmasin. Kontekst: guruhlar va natijalarni platforma orqali o'rgan. Va muammo: hozirgi modul eskirgan va noqulay.»
4. **Xulosa: muallif ==hujjat emas, xabar yozgan==, lekin unda PRD bloklari bor edi — shuning uchun agent o'yladiganini qurdi**
   Ovoz: «Xulosa: topshiriq muallifi hujjat emas, xabar yozgan. Lekin unda PRD'ning bloklari bor edi va shuning uchun agent o'zinikini emas, o'ylanganini qurdi. Sizning maqsadingiz ham shu: shakl muhim emas, bloklar muhim.»
- Manba: 4-manba «Промт, собравший ваш дешборд, был PRD» (moslik jadvali aynan); topshiriqning o'zi — 1-manba «Вот промт. Вот продукт» (ruscha matndan tarjima, so'zma-so'z emas — ekranda «tarjima» belgisi).

## 10 · Tekshiruv 2 — topshiriqda qaysi blok yo'q  ← `MCRetry`
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4`
- Sarlavha: **Topshiriq: «Mentorlar uchun davomat jadvali qil: guruh, sana, keldi/kelmadi. Telefonda ishlasin.» Qaysi blok umuman yo'q?**
- Material (`above`): topshiriq matni va olti blok belgisi (bor — yashil, yo'q — kulrang «?»).
- Ovoz: «Topshiriqni bloklarga ajratdingiz. Ikkinchi tekshiruv. Ekranda boshqa topshiriq. Unda olti blokdan qaysi biri umuman yo'q? Variantni tanlang.»
- Variantlar (to'g'risi — 1): 1 Muammo — nega jadval kerak va kimning og'rig'i aytilmagan · 2 Nima qilamiz — jadval ustunlari va ularning tartibi aniq yozilmagan · 3 Mezonlar — telefonda ishlashi haqida hech narsa yo'q · 4 Kim uchun — rol, ya'ni mentorlar, ko'rsatilmagan
- To'g'ri (ovoz): «To'g'ri. Topshiriqda nima qilish va kim uchun ekani bor, telefonda ishlasin degan mezon ham bor. Lekin nega kerakligi yo'q: qaysi og'riq? Muammosiz agent jadvalni chiroyli yasaydi, lekin u kimning qaysi ishini yengillashtirishini bilmaydi. Demak, topshiriqni birinchi blokdan tekshiring: muammo yozilganmi.» · qisqa: «Muammo yo'q — nega kerakligi aytilmagan.»
- Isbot (`after`): topshiriq oldiga muammo qatori qo'shildi: «Mentor davomatni qog'ozga yozadi, keyin kechqurun LMS'ga ko'chiradi — 20 daqiqa ketadi» (namuna).
- Demak: «Topshiriqni birinchi blokdan tekshiring: muammo yozilganmi.»
- Xato izohlari: 2 — «Ustunlar bor: guruh, sana, keldi/kelmadi.» · 3 — «Mezon bor: telefonda ishlasin.» · 4 — «Rol bor: mentorlar uchun.»
- Maslahat: «Topshiriqda «nega» bormi?»

## 11 · Tayyor PRD — bu topshiriq  ← `Lesson`
- Kicker: `3-bosqich · Tahlil` · Sarlavha: **Tayyor PRD — agentga beriladigan topshiriqning o'zi: kod agent yozadi, o'ylash hamon bizning ishimiz**
- Sahna: ikki yo'lak. Hujjatsiz: «qulay hisobot yasab ber» → agent o'zinikini yig'di → noldan qayta yozish (qizil halqa). Hujjat bilan: Muammo + rol → Story'lar → Mezonlar → Nima qilmaymiz → ishlaydigan ekran (yashil).
1. **Hujjatsiz yo'l: ==agent o'zicha to'qiydi, siz esa qayta qurasiz==**
   Ovoz: «Endi ikki yo'lni solishtiramiz. Hujjatsiz: qulay hisobot yasab ber, agent o'zinikini yig'adi, siz uni noldan qayta yozasiz. Bu yo'l tez ko'rinadi, lekin ikki-uch aylana oladi.»
2. **Hujjat bilan: ==bitta xabar — ishlaydigan birinchi versiya==**
   Ovoz: «Hujjat bilan: muammo va rol, story'lar, mezonlar va nima qilmaymiz, hammasi bitta xabarda. Natija birinchi urinishda ishlaydigan versiya. PRD'ni alohida topshiriqqa aylantirish shart emas: tayyor PRD'ning o'zi topshiriq.»
3. **Natijani ==mezonlar bilan== qabul qilasiz: ha yoki yo'q**
   Ovoz: «Natijani mezonlar bilan qabul qilasiz: har biriga ha yoki yo'q. Yo'q chiqsa, bu agentdagi teshik emas, matndagi teshik. Qaysi qatorni tuzatganingizni yozib qo'ying.»
4. **Xulosa: ==kod agent yozadi==; o'ylab berish hamon bizning zimmamizda**
   Ovoz: «Xulosa: kod agent yozadi, lekin u uchun o'ylab beradigan odam yo'q. Bu ish sizda va PRD uning shakli. Kursning birinchi darsidagi gap shu: nimani va nega qurishni hal qilish endi eng qimmat ko'nikma.»
- Manba: 4-manba «Готовый PRD — это и есть промт», «Код пишет агент. Думать за него по-прежнему некому»; uyga vazifa 2-band («это дыра не в агенте, а в формулировке»).

## 12 · Tekshiruv 3 — PRD qoralamasidagi uchta zaif satr  ← Hammasini topish
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4 — hammasini toping` · Sarlavha: **PRD qoralamasi: oltita satrdan uchtasi blokning vazifasini bajarmaydi. Ularni toping** · `lockHint`: «Uchta zaif satrni toping»
- Shart (`task`): «Qoida: har blok o'z savoliga aniq javob beradi. **Javob bermaydigan satrlarni bosing.**»
- Ovoz (`q`): «Endi o'zingiz toping. Uchinchi tekshiruv. Ekranda PRD qoralamasidan oltita satr. Uchtasi o'z blokining savoliga javob bermaydi. Ularni bosing.»
- Ro'yxat:
  | # | Satr | Zaifmi | Tuzatilgani |
  |---|---|---|---|
  | 1 | «Kim uchun: barcha foydalanuvchilar» | **ha** | «Kim uchun: 13–17 yoshli guruh mentori, darsga tayyorlanayotganda» |
  | 2 | «Muammo: «Kechim kuyadi» — mentor, 3 yil» | yo'q | — |
  | 3 | «Nima qilmaymiz: —» | **ha** | «Nima qilmaymiz: bot, PDF, bildirishnomalar — dayjest foydasini isbotlagach» |
  | 4 | «Mezon: juma 18:00, mentor hech narsa qilmasa ham ketadi» | yo'q | — |
  | 5 | «Qanday bilamiz: foydalanuvchilar mamnun bo'ladi» | **ha** | «Qanday bilamiz: bir mentorga haftasiga kechki xabarlar soni (hozir — o'lchanmagan)» |
  | 6 | «Xavf: ota-onalar linkni ochmasligi — hisobot chatga keladi» | yo'q | — |
- To'g'ri (`ok`): «Uchalasini topdingiz. Barcha foydalanuvchilar rol emas, bo'sh nima qilmaymiz himoya qilmaydi, mamnun bo'ladi esa son emas. Tuzatilgan satrlarda aniq rol, uchta band va son bor. Demak, har blokni o'z savoli bilan tekshiring: kim, nima emas, qaysi son.»
- Maslahat: «Har satrga uning blokining savolini bering: kim? nima qilmaymiz? qaysi son?»

---

## 13 · AI'ga uch topshiriq: bir gap, to'liq PRD, «Nima qilmaymiz»siz  ← `Lesson` (darsning markazi)
- Kicker: `4-bosqich · AI` · Sarlavha: **Uch haqiqiy yurgizish: bir gap, to'liq PRD va «Nima qilmaymiz»siz PRD. Uchta ekran yonma-yon**
- Sahna: uchta telefon ramkasi — Gemini yozgan HTML'ning haqiqiy render surati ⟨AI⟩; har biri ostida beshta mezon bo'yicha «ha / yo'q» va «doiradan tashqari» ro'yxati.
- **1-topshiriq (aynan):** «Ota-onalarga haftalik dayjest sahifasini HTML'da yasab ber. Bitta fayl.»
- **2-topshiriq:** yuqoridagi «Haftalik hisobot» PRD'sining olti bloki aynan + «Shu PRD bo'yicha ota-ona ochadigan haftalik hisobot sahifasini HTML'da yasab ber, bitta fayl, ma'lumot sahifa boshidagi bitta JavaScript obyektida.»
- **3-topshiriq:** 2-topshiriqning o'zi, faqat «Nima qilmaymiz» bloki olib tashlangan.
- AI: Gemini, har biri yangi chatda; foydalanuvchi javobni chatga tashlaydi → lokal render (390×844) → `manba/prd-ai/`.
1. **Darsning markazi: ==uch topshiriq==, uchta haqiqiy natija**
   Ovoz: «Endi darsning markazi. Gemini'ga uchta topshiriq berdik: bitta gap, to'liq PRD va nima qilmaymiz bloki olib tashlangan PRD. Uchala natija ekranda yonma-yon.» · ⟨AI⟩
2. **Bir gapli topshiriqda ==agent nimani o'zi tanladi== va nimasi so'ralmagan?**
   Ovoz: ⟨AI — 1-ekran: mezonlar bo'yicha ha/yo'q; so'ralmagan narsalar ro'yxati⟩
3. **To'liq PRD bilan yig'ilgan ekranda ==beshta mezondan nechtasi «ha»==?**
   Ovoz: ⟨AI — 2-ekran⟩
4. **«Nima qilmaymiz»siz: ==doiradan tashqari nima paydo bo'ldi==?**
   Ovoz: ⟨AI — 3-ekran; hech narsa qo'shilmagan bo'lsa — shunday aytiladi (M56-3)⟩
5. **Xulosa: ==to'liq PRD — eng tez yo'l==; «Nima qilmaymiz» agentni ramkada ushlaydi**
   Ovoz: ⟨AI — natijaga qarab⟩

## 14 · Tekshiruv 4 — qaysi ekranda doiradan tashqari narsa  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4` · Sarlavha: **⟨AI⟩ Uchinchi ekranda «Nima qilmaymiz»da bo'lgan narsa paydo bo'ldi. O'sha elementni bosing**
- ⟨AI⟩; paydo bo'lmagan bo'lsa — «qaysi mezon birinchi ekranda bajarilmadi» tekshiruviga aylanadi.

---

## 15 · Amaliyot 2 — kartangizda bir sahifalik PRD  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 12–15 daqiqa` · Sarlavha: **Kartangizga: olti blokli PRD, «Nima qilmaymiz»da kamida uchta band** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Muammo va kim uchun | `mahsulot.md` → `## PRD`: muammo iqtibos bilan; aniq rol va ish gapi | 2 blok |
  | 2 | Nima qilamiz | Story'lar va mezonlar (o'tgan darsdan) | 3 story |
  | 3 | Nima qilmaymiz | Kamida uchta band va «qachon qaytamiz» | ≥ 3 band |
  | 4 | Son va xavflar | Muvaffaqiyat soni (hozirgi qiymati yoki «o'lchanmagan») va 2–3 xavf | 2 blok |
- Isbot: «“Nima qilmaymiz” bandlari soni» · placeholder: «nechta band yozdingiz?» · KOD: `/^\s*([3-9]|1\d)\s*$/`; xato: «Kamida uchta band — keyin ro'yxatingizdan oling.»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Iqtibos yo'q | CustDev uyga vazifasidagi intervyudan oling; yo'q bo'lsa — «iqtibos kutilmoqda» deb yozing, o'ylab topmang |
  | Bir sahifaga sig'mayapti | Story'larning bir qismini «Nima qilmaymiz»ga o'tkazing |
  | Son topolmayapman | «Kimlardan qanchasi» shaklida yozing va «hozir o'lchanmagan» deb belgilang |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z PRD'ingiz: ==olti blok, bir sahifa==**
   Ovoz: «Endi o'z mahsulotingiz uchun PRD yozasiz. Olti blok, bir sahifa. Ko'pi tayyor: iqtibos CustDev'dan, ish gapi JTBD'dan, story'lar o'tgan darsdan. Bunga o'n ikki-o'n besh daqiqa ketadi.»
2. **1–2-qadam: ==muammo iqtibos bilan==, aniq rol va tayyor story'lar**
   Ovoz: «Birinchi qadamda muammo, so'zma-so'z iqtibos bilan, va aniq rol ish gapi bilan. Ikkinchisida story'lar va mezonlar, ular o'tgan darsdan tayyor.»
3. **3–4-qadam: ==«Nima qilmaymiz»da uchta band==, son va xavflar; isbot — bandlar soni**
   Ovoz: «Uchinchi qadamda nima qilmaymiz: kamida uchta band va qachon qaytishingiz. To'rtinchisida muvaffaqiyat soni va ikki-uchta xavf. Isbot maydoniga nima qilmaymiz bandlari sonini yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda agentga to'g'ridan berish mumkin bo'lgan PRD bor.»

---

## 16 · Sinfga tayyorgarlik: uch o'quvchi darsi  ← `Lesson`
- Kicker: `6-bosqich · sinfga tayyorgarlik` · Eyebrow: `8-Modul 2-dars · 11-Modul 5-dars · 12-Modul 3-dars` · Sarlavha: **Uch o'quvchi darsi: bitta varaq, bir sahifalik PRD va real vaqt talabi**
1. **8-Modul, 2-dars: kod yozishdan oldin ==bitta varaq, to'rt katak==**
   Ovoz: «Endi sinfga tayyorgarlik. Sakkizinchi modul, ikkinchi dars: bitta gapni uch kishi bir xil tushunadimi. O'quvchi kod yozishdan oldin bitta varaqni to'rt katak bilan to'ldiradi. Bu PRD'ning birinchi, kichik shakli.»
2. **11-Modul, 5-dars: ==g'oyangiz bir sahifaga sig'adimi?== — to'liq PRD va uni sinfda himoya qilish**
   Ovoz: «O'n birinchi modul, beshinchi dars: g'oyangiz bir sahifaga sig'adimi. O'quvchi to'liq PRD yozadi va uni sinfda sizga himoya qiladi. Bugungi olti blok va bitta sahifa qoidasi aynan shu darsga tayyorgarlik.»
3. **12-Modul, 3-dars: ==real vaqt talabi==: hodisalar, ulanish holatlari, chekka holatlar**
   Ovoz: «O'n ikkinchi modul, uchinchi dars: ekran o'zi yangilanishi uchun nimani yozasiz. Bu murakkab talab: hodisalar, ulanish uzilganda nima bo'lishi va chekka holatlar. User Story darsidagi chekka holat qoidasi shu yerda juda kerak bo'ladi.»
4. **Xulosa: sinfdagi himoyada ==uchta savol== bering: muammo kimniki, nima qilmaymiz, qaysi son**
   Ovoz: «Xulosa: o'quvchi PRD'sini himoya qilganda uchta savol bering: muammo kimniki va iqtibos qayerda, nima qilmaymiz bloki qayerda, muvaffaqiyatni qaysi son ko'rsatadi. Bu savollar PRD'ning eng ko'p tushib qoladigan joylari.»
- Manba: App.jsx (m6-02 «kod yozishdan oldin — bitta varaq, to'rt katak»; m9-05 «Mentor tekshiruvi va to'liq PRD»; m10-03 «real vaqt talabi: hodisalar, ulanish holatlari, chekka holatlar»). LMS: slug m6/m9/m10 → id 8/11/12. **M30:** himoya — sinfdagi ish (dars ichida), uyga vazifa tekshiruvi emas.

## 17 · O'quvchilar xato qiladigan joylar va savollari  ← `Lesson`
- Kicker: `6-bosqich · sinfga tayyorgarlik` · Sarlavha: **To'rtta xato va tayyor javoblar**
- Kartalar: 1 PRD besh sahifa → «Qaysi funksiyani keyinga qo'yasiz?» · 2 «Nima qilmaymiz» bo'sh → «Agent nimani qo'shmasligi kerak?» · 3 Muammoda iqtibos yo'q, o'ylab topilgan → «Buni kim aytdi?» · 4 «Qanday bilamiz»: «hamma mamnun» → «Kimlardan qanchasi?»
- O'quvchi so'rasa: «PRD'ni AI yozsa bo'ladimi?» → Qoralamani — ha, lekin iqtibos va son sizniki bo'lishi kerak; AI ularni o'ylab topadi · «Nega bir sahifa?» → Sig'magan narsa — keyingi versiya; uzun hujjatni hech kim, agent ham, to'liq hisobga olmaydi · «Dizaynni PRD'ga yozamizmi?» → Yo'q, dizayn — natija; mezon yoziladi.
1. **Sinfda ==to'rtta xato== ko'p chiqadi — har biriga bitta savol**
   Ovoz: «Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan to'rtta xato va har biriga beradigan savolingiz.»
2. **Besh sahifali PRD va ==bo'sh «Nima qilmaymiz»==**
   Ovoz: «Birinchi xato: PRD besh sahifa. Qaysi funksiyani keyinga qo'yasiz, deb so'rang. Ikkinchisi: nima qilmaymiz bo'sh. Agent nimani qo'shmasligi kerak, deb so'rang.» · 1–2
3. **O'ylab topilgan muammo va son o'rniga ==«hamma mamnun»== degan gap**
   Ovoz: «Uchinchisi: muammoda iqtibos yo'q, o'ylab topilgan. Buni kim aytdi, deb so'rang. To'rtinchisi: qanday bilamizda hamma mamnun bo'ladi. Kimlardan qanchasi, deb so'rang.» · 3–4
4. **Xulosa: javobni aytmang — ==«qaysi blok bo'sh?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchiga tuzatilgan PRD'ni aytmang. Qaysi blok bo'sh yoki savoliga javob bermaydi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor.»

---

## 18 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | PRD'ning olti bloki qaysilar? | Muammo, kim uchun, nima qilamiz, nima qilmaymiz, son, xavflar · Maqsad, dizayn, texnologiya, narx, muddat va butun jamoa ro'yxati · Story, mezon, ekran maketi, ranglar, shrift va logotip · Kirish, asosiy qism, xulosa, ilovalar, manbalar va sana | 1 | Olti blok. | 2 |
  | 2 | Muammo blokini nima kuchaytiradi? | Uzun va batafsil tavsif — bir necha abzats · Intervyudan olingan so'zma-so'z iqtibos · Statistika va bozor hajmi raqamlari · Raqobatchilar ro'yxati va ularning narxi | 2 | Bitta iqtibos — har tavsifdan kuchli. | 3 |
  | 3 | PRD bir yarim sahifa chiqdi. Nima qilasiz? | Mezonlarni olib tashlab, story'larni qoldirasiz · Shriftni kichraytirib, bir sahifaga sig'dirasiz · Ikki story'ni «Nima qilmaymiz»ga o'tkazasiz · Xavflar blokini olib tashlaysiz | 3 | Funksiya kesiladi, matn emas. | 6 |
  | 4 | «Nima qilmaymiz» nimani himoya qiladi? | Faqat jamoa vaqtini — boshqa hech narsani · Faqat budjetni — pul tejaladi · Faqat dizaynni — ortiqcha tugma bo'lmaydi · Doirani, agent ramkasini va g'oyalarni | 4 | Uch vazifa. | 7 |
  | 5 | Topshiriq: «Davomat jadvali qil, telefonda ishlasin». Qaysi blok yo'q? | Muammo — nega kerakligi · Kim uchun — mentorlar roli · Nima qilamiz — jadval · Mezon — telefon | 1 | «Nega» yo'q. | 10 |
  | 6 | Agent mezonga mos qilmadi. Bu teshik qayerda? | Agentda — u tushunmadi · Matnda — qatorni tuzatib, yozib qo'yamiz · Dizaynda — uni qayta chizamiz · Hech qayerda — agent baribir xato qiladi | 2 | Teshik agentda emas, matnda. | 11 |
  | 7 | «Qanday bilamiz: foydalanuvchilar mamnun bo'ladi». Nima yetishmaydi? | Hech narsa — mamnunlik eng muhim natija, yetarli · Ko'proq so'z va batafsil tavsif · Son: kimlardan qanchasi, hozirgi qiymati · Rang va dizayn talablari | 3 | Son bo'lishi shart. | 12 |
  | 8 | O'quvchi PRD'sini himoya qilyapti, «Nima qilmaymiz» bo'sh. Nima deysiz? | «Yaxshi, hammasini qilsangiz bo'ladi» · «Uni o'chirib tashlang, keraksiz» · «Boshqa o'quvchidan ko'chiring» · «Agent nimani qo'shmasligi kerak?» | 4 | Javobni aytmang — savol bering. | 17 |
- `passed = ball ≥ 6 && Amaliyot 1 && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: olti blok, muammo, kesish, nima qilmaymiz, topshiriq tahlili, son va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi agentga bir gap emas, bir sahifa berasiz va natijani mezonlar bilan qabul qilasiz.»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 19 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni bir varaq ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha bir sahifalik varaq ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **PRD — ==bir sahifa, olti blok==; qayta qurishdan himoya**
   Ovoz: «Birinchi: PRD butun mahsulotni ushlab turadigan bir sahifa: muammo, kim uchun, nima qilamiz, nima qilmaymiz, son va xavflar. Bu byurokratiya emas, qayta qurishdan himoya.»
3. **Muammo ==iqtibos bilan==, aniq rol va ish gapi**
   Ovoz: «Ikkinchi: muammo blokini intervyudagi bitta so'zma-so'z gap kuchaytiradi. Kim uchun blokida aniq rol va ish gapi turadi.»
4. **«Nima qilmaymiz» — ==doira, agent ramkasi va g'oyalar ombori==**
   Ovoz: «Uchinchi: nima qilmaymiz eng qimmat blok. U doirani kengayishdan, agentni ortiqchadan himoya qiladi va g'oyalarni keyinga saqlaydi. Kamida uchta band bo'lsin.»
5. **PRD sig'masa — ==funksiya kesiladi==, shrift yoki matn emas**
   Ovoz: «To'rtinchi: PRD bir sahifaga sig'masa, shriftni emas, funksiyani kesing: ortiqcha story nima qilmaymiz blokiga o'tadi.»
6. **Tayyor PRD — ==topshiriqning o'zi==; natija mezonlar bilan qabul qilinadi**
   Ovoz: «Beshinchi: tayyor PRD agentga beriladigan topshiriqning o'zi. Agent boshqacha qursa, teshik matnda: qatorni tuzatib, qayta yuborasiz.»
7. **Sinf: o'quvchiga ==«qaysi blok bo'sh?»== deb so'rang; javobni aytmang**
   Ovoz: «Oltinchi: sinfdagi PRD himoyasida uchta savol bering: muammo kimniki, nima qilmaymiz va qaysi son. Xato bo'lsa, qaysi blok bo'sh, deb so'rang.»
8. **==Uyga vazifa==: PRD'ni agentga berib, birinchi qadamni yig'ish va tirik odamda sinash**
   Ovoz: «Uyga vazifa: PRD'ingizni bitta xabar qilib agentga bering va birinchi qadamni yig'ing. Mezonlar bilan qabul qiling, keyin natijani bitta tirik odamga bering va u qayerda qotib qolganini yozing.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: olti blok, Haftalik hisobot PRD'si, nima qilmaymizning uch vazifasi va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) PRD — bir sahifa, olti blok; byurokratiya emas, qayta qurishdan himoya · 2) muammo iqtibos bilan, aniq rol va ish · 3) «Nima qilmaymiz» — doira, agent ramkasi, g'oyalar ombori; kamida uch band · 4) sig'masa — funksiya kesiladi · 5) tayyor PRD — topshiriqning o'zi; natija mezonlar bilan; teshik — matnda · 6) sinf: «qaysi blok bo'sh?»; himoyada uch savol.
- **Uyga vazifa:** «PRD'ingizni bitta xabar qilib agentga bering va birinchi qadamni yig'ing. Natijani har mezon bo'yicha «ha / yo'q» bilan qabul qiling; agent boshqacha tushungan har joy uchun PRD'dagi qaysi qatorni tuzatganingizni yozing. Natijani bitta tirik odamga bering, hech narsa tushuntirmang va u nima qilganini yozing — qayerda qotib qoldi. Hammasini kartaga, GitHub linkini platformadagi uyga vazifaga.» Vaqt: 60–90 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **Metrikalar: bosh raqam, voronka, qaytish** — «ishga tushdi, ishlayaptimi?» degan savolga son bilan javob».

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **Mentorlar paneli topshirig'i** — manbadagi ruscha matndan o'zbekcha tarjima iqtiboslar, «tarjima» belgisi bilan; to'liq matn ichki ma'lumot emas (ichki raqam yo'q), lekin uzun — faqat 6 iqtibos.
2. **8-ekran** («Nima qilmaymiz» o'chirilsa) — AI natijasi emas, jamoa iltimoslari namunasi; AI natijasi 13-ekranda haqiqiy yurgizishdan (M59: AI'ga o'ylab topilgan natija yuklanmaydi).
3. **Sinfdagi PRD himoyasi** (11-Modul 5-dars) — dars ichidagi ish sifatida beriladi; uyga vazifa tekshiruvi emas (M30).
4. **19 ekran** — sinfga tayyorgarlik 2 ekran; hajm qabul.
