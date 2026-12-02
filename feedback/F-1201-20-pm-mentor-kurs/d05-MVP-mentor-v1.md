# Mentor kursi · Mahsulot menejmenti · «MVP — eng kichik foydali versiya» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: JTBD → **shu** → Prioritet: RICE va yo'l xaritasi (M31)
Manba: «PM для менторов» 3-dars, 1-qism (`manba/matn/03-mvp-prioritet.txt`: «Ловушка №2», «Каждая версия должна ехать» (Kniberg), «Ни один не начинал с продукта» (Dropbox, Zappos, Airbnb, mentor paneli), «Из работы — в фичелист», «Три вопроса к каждой фиче», 1-amaliyot, «Senior 2026 собрана по этим же правилам»).
Rasm: **«Har versiya yuradi»** — Knibergning ikki yo'lagi (skeytbord → samokat → velosiped → mototsikl → mashina va g'ildirak → rama → kuzov → dvigatel → mashina), ostida foydalanuvchi: kuladi / kutadi.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | JTBD darsini o'tgan mentor: ish gapini yozadi («Ota-onalar kechqurun yozganda, men javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin»). |
| Dars oxirida mentor | 1) MVP'ni chala mahsulotdan ajratadi: u foydalanuvchining ishini bajaradi va gipotezani tekshiradi · 2) Knibergning sxemasini tushuntiradi: har versiya «yuradi» · 3) birinchi versiyalarni biladi: Dropbox videosi, Zappos qo'lda sotuv, Airbnb matraslar · 4) har funksiyani uch savol bilan kesadi · 5) kodsiz tekshirish yo'lini topadi (video, qo'lda xizmat) · 6) AI'ning MVP rejasini kesadi · 7) uch o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **3-Modul, 8-dars** «Dekompozitsiya — ochilish ro'yxati» (m2-07) · **9-Modul, 3-dars** «Besh suhbatdan qaysi muammo chiqdi?» (m7-03) · **6-Modul, 9-dars** «Hammasini birdan chiqaraymi — yoki har hafta bo'lak?» (m4c-02) |
| Misol-ip | «Haftalik hisobot» ish gapi va yettita funksiya (`03-MISOL-IP.md` 5-bo'lim): haftalik avto-dayjest · javob shablonlari · o'quvchi progress sahifasi (bitta link) · ota-ona boti · ovozli hisobotlar · ota-onalar uchun FAQ · chatlar bo'yicha navbatchi. |
| Haqiqiylik | Dropbox, Zappos, Airbnb — manbadagi bayon (son yo'q); Reid Hoffman iqtibosi; Kniberg sxemasi (Henrik Kniberg, «Making sense of MVP», 2016 ⟨TEKSHIR⟩). Dastur misollari (portfolio sayt 2-modulda, Foundation v9'da, Demo Day 11 → 8) — repo'dagi dastur v9 bilan mos (8 Demo Day). |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot · 4 tekshiruv · 8 savol · ovoz ≈ 17 daq |

---

## A. Darsning tayanchi
- **MVP** (minimum viable product) — foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya. MVP — chala mahsulot emas: u kichik, lekin to'liq ishlaydi.
- **har versiya yuradi** — skeytbord → samokat → velosiped: foydalanuvchi birinchi qadamdan foydalanadi va siz har qadamda o'rganasiz; g'ildirak → rama → kuzov: oxirgi qadamgacha foyda nol.
- **uch savol** — 1) funksiya asosiy og'riqni yechadimi? yo'q → «keyin» · 2) gipoteza usiz tekshiriladimi? ha → «keyin» · 3) qo'lda qilsa bo'ladimi? ha → avval qo'lda (Zappos kabi), kod — qo'l yetmay qolganda.
- **MVP formulasi** — bitta ish · bitta foydalanuvchi · bitta stsenariy. Yadroda ko'pi bilan uchta funksiya.
- **tuzoq №2** — og'riq tasdiqlangach «hammasini birdan» qurish: yarim yil «1.0 versiya», charchoq va funksiyalarning yarmi keraksiz.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: og'riq tasdiqlandi — birinchi versiyaga nimalar kiradi? | Lesson + `act` (belgilash) | — |
| 2 | Tuzoq: hammasini birdan qurish | Lesson | 1 · Tuzoq |
| 3 | Har versiya yuradi: skeytbord va g'ildirak | Lesson (asosiy tushuncha) | 2 · MVP |
| 4 | Xato qilib ko'ramiz: bo'laklab quramiz | Lesson + `act` | 2 |
| 5 | Tekshiruv 1 — bu MVP'mi | MCRetry | 2 |
| 6 | Birinchi versiyalar: Dropbox, Zappos, Airbnb | Lesson | 3 · Birinchi versiyalar |
| 7 | Mentorlar paneli va bizning dastur | Lesson | 3 |
| 8 | Tekshiruv 2 — kodsiz tekshirish yo'li | MCRetry | 3 |
| 9 | Ishdan funksiyalar ro'yxatiga | Lesson | 4 · Qaychi |
| 10 | Uch savol | Lesson | 4 |
| 11 | Amaliyot 1 — «Qaychi»: yettita funksiya, yadroda uchtasi | Saralash | 4 |
| 12 | Tuzoqqa qaytamiz: boshidagi belgilaringiz | Lesson | 4 |
| 13 | Tekshiruv 3 — yadrodagi «chiptasiz yo'lovchi»lar | Hammasini topish | 4 |
| 14 | AI'ning MVP rejasi: ikki topshiriq | Lesson | 5 · AI |
| 15 | Tekshiruv 4 — AI rejasidagi ortiqcha funksiya | satr bosiladi | 5 |
| 16 | Amaliyot 2 — kartangizda MVP yadrosi | Practice | 6 · Kartangiz |
| 17 | Sinfga tayyorgarlik: uch o'quvchi darsi | Lesson | 7 · Sinfga tayyorgarlik |
| 18 | O'quvchilar xato qiladigan joylar va savollari | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (belgilash)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Og'riq tasdiqlandi. Yettita funksiyadan qaysilarini birinchi versiyaga olasiz?**
- Sahna: chapda ish gapi kartasi; o'ngda yettita funksiya kartasi, har biri bosilganda «1-versiya» belgisi oladi; «Tayyor» tugmasi. Belgilar saqlanadi (12-ekranda qaytiladi).
1. **Ish gapi tayyor, og'riq tasdiqlandi. ==Endi qurish vaqti==**
   Ovoz: «Oldingi darsda ish gapini yozdingiz: ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin. Og'riq tasdiqlandi. Endi qurish vaqti. Ekranda shu ish uchun yettita funksiya.»
2. **Birinchi versiyaga kiradiganlarini belgilang, keyin ==«Tayyor»ni bosing==**
   Ovoz: «Birinchi versiyaga qaysilari kiradi? Ularni bosib belgilang, keyin tayyor tugmasini bosing. Bu yerda to'g'ri javobni hali aytmayman, dars oxirida shu belgilaringizga qaytamiz.»
   Bosish: «Funksiyalarni belgilab, **«Tayyor»** tugmasini bosing»
3. **Tanlovingiz saqlandi. Bugun uni ==uch savol bilan qayta kesasiz==**
   Ovoz: «Tanlovingiz saqlandi. Ko'pchilik bu yerda besh-oltita funksiyani belgilaydi, chunki hammasi kerakdek tuyuladi. Bugun bu ro'yxatni uch savol bilan kesishni o'rganasiz va oxirida o'z belgilaringizni tekshirasiz.»
4. **Bugun yetti bosqich: ==tuzoq, MVP, birinchi versiyalar, qaychi== va kartangiz**
   Ovoz: «Dars yetti bosqichdan iborat. Avval tuzoq va MVP nimaligi, keyin mashhur kompaniyalarning birinchi versiyalari. So'ng funksiyalarni qaychi bilan kesasiz, AI rejasini tekshirasiz va kartangizga MVP yadrosini yozasiz. Boshlaymiz.»
- Manba: tuzoq — reja sahifasi (5-dars); funksiyalar — 3-manba «Из работы — в фичелист».

## 2 · Tuzoq: hammasini birdan qurish  ← `Lesson`
- Kicker: `1-bosqich · Tuzoq` · Sarlavha: **Og'riq tasdiqlangach hammasini birdan qurgisi keladi — mahsulotlarning ikkinchi yarmi shu yerda halok bo'ladi**
- Sahna: vaqt chizig'i «1.0 versiya, hamma funksiyalar bilan»: 6 oy davomida qurilish (to'ldirilgan bo'laklar), oxirida ikki natija: «charchoq» va funksiyalar paneli — yarmi kulrang «hech kim ishlatmaydi». 4-segmentda ostida qoida kartasi: «Avval — og'riqni yechadigan eng kichik narsa».
1. **CustDev birinchi tuzoqdan qutqardi. Endi ==ikkinchi tuzoq== keladi**
   Ovoz: «CustDev bilan birinchi tuzoqdan o'tdingiz: hech kimga kerak bo'lmagan narsani qurmaysiz. Og'riq tasdiqlandi. Endi ikkinchi tuzoq keladi va u ham xavfli: hammasini birdan qurish.»
2. **Yarim yil ==«1.0 versiya, hammasi bilan»== — charchoq va yarmi keraksiz funksiya**
   Ovoz: «Ko'p jamoa shunday qiladi: yarim yil davomida barcha funksiyalari bor birinchi versiyani quradi. Charchaydi, mahsulot chiqqach esa funksiyalarning yarmi hech kimga kerak emasligi bilinadi. Manba buni mahsulotlar halok bo'ladigan ikkinchi joy deydi.»
3. **Sabab shu: ==foydalanuvchidan o'rganish== yarim yil oxirigacha kechikadi**
   Ovoz: «Sabab oddiy. Yarim yil davomida birorta foydalanuvchi hech narsa ishlatmaydi, demak, siz hech narsa o'rganmaysiz. Qaysi funksiya kerak, qaysi biri yo'q, buni faqat odamlar ishlatganda bilasiz.»
4. **Xulosa: avval ==og'riqni yechadigan eng kichik narsa==, qolgani — keyin**
   Ovoz: «Xulosa: og'riq tasdiqlangach ham hammasini birdan qurmang. Avval og'riqni yechadigan eng kichik narsani chiqaring va odamlar ishlatayotganini ko'ring. Bu eng kichik narsa MVP deyiladi.»
- Manba: 3-manba «Ловушка №2» (aynan mazmun).

## 3 · Har versiya yuradi: skeytbord va g'ildirak  ← `Lesson` (asosiy tushuncha)
- Kicker: `2-bosqich · MVP` · Sarlavha: **MVP — foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya**
- Sahna: rasm — ikki yo'lak. Yuqori «Shunday»: skeytbord → samokat → velosiped → mototsikl → mashina; har bosqich ostida odam yuradi (tabassum). Pastki «Bunday emas»: g'ildirak → rama → kuzov → dvigatel → mashina; ostida odam kutib turadi (oxirgi bosqichgacha). Segmentlar bilan yo'laklar navbatma-navbat yonadi.
1. **Ish: ==A nuqtadan B nuqtaga yetish==. Ikki xil qurish yo'lini solishtiramiz**
   Ovoz: «Ikkinchi bosqich, MVP. Henrik Kniberg chizgan bitta rasm buni yaxshi tushuntiradi. Foydalanuvchining ishi: A nuqtadan B nuqtaga yetish. Mashina qurish uchun ikki yo'l bor.»
2. **Pastki yo'l: g'ildirak, rama, kuzov — ==oxirgacha foydalanib bo'lmaydi==**
   Ovoz: «Pastki yo'l: avval g'ildirak, keyin rama, keyin kuzov, keyin dvigatel. Har qadamda ish qilinyapti, lekin foydalanuvchi to'rt qadam davomida hech narsa bilan yura olmaydi. U kutadi, siz esa hech narsa o'rganmaysiz.»
3. **Yuqori yo'l: skeytbord, samokat, velosiped — ==birinchi qadamdan yuradi==**
   Ovoz: «Yuqori yo'l: avval skeytbord. Bu mashina emas, lekin odam unda yuradi. Keyin samokat, velosiped, mototsikl. Har versiya ishni bajaradi va har versiyadan keyin siz odamdan nimani yaxshilash kerakligini bilasiz.»
4. **Xulosa: MVP — ==kichik, lekin yuradi==; chala mahsulot emas, qiymatning kichik mashinasi**
   Ovoz: «Xulosa: MVP foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya. U chala mahsulot emas: skeytbord kichik, lekin yuradi. Mashinaning g'ildiragi esa katta ish, lekin u bilan yurib bo'lmaydi.»
- Manba: 3-manba «Каждая версия должна ехать», «MVP — минимальная версия, которая уже выполняет работу пользователя и проверяет гипотезу. MVP ≠ сырой недопродукт»; sxema muallifi — Henrik Kniberg.

## 4 · Xato qilib ko'ramiz: bo'laklab quramiz  ← `Lesson` + `act`
- Kicker: `2-bosqich · MVP` · Sarlavha: **Haftalik hisobotni bo'laklab quramiz: to'rt qadamning uchtasida mentor hech narsadan foydalana olmaydi**
- Sahna: Haftalik hisobot uchun ikki tartib kartasi: «Bo'laklab» (1 baza → 2 dizayn → 3 yuborish tizimi → 4 hisobot tayyor) va «Har versiya yuradi» (1 bitta guruhga qo'lda yozilgan hisobot → 2 shablon → 3 avtomatik yig'ish → 4 hamma guruhlar). 0-segmentda «Bo'laklab» kartasidagi «▶ Shu tartibda qurish» tugmasi yonadi. Bosilgach qadamlar birin-ketin o'tadi: har qadam ostida mentor holati — 1–3 «hali hech narsa yo'q · kechqurun yana yarim soat», 4 «nihoyat». 3-segmentda tuzatish: ikkinchi tartib — birinchi qadamdan «bu juma bitta guruh ota-onalari hisobot oldi».
0. **Endi haftalik hisobotni quramiz: ==«Bo'laklab» tartibini tanlang== va natijani ko'ring**
   Ovoz: «Endi buni haftalik hisobotda sinab ko'ramiz. Ekranda ikki tartib bor. Ko'pchilik birinchisini tanlaydi: avval baza, keyin dizayn, keyin yuborish tizimi. Shu tartibdagi tugmani bosing.»
   Bosish: «**«Bo'laklab»** kartasidagi **«▶ Shu tartibda qurish»** tugmasini bosing»
1. **Baza, dizayn, yuborish tizimi — ==uch qadam davomida mentor hamon yarim soat== yozadi**
   Ovoz: «Siz bo'laklab qurishni tanladingiz. Birinchi qadam baza, ikkinchisi dizayn, uchinchisi yuborish tizimi. Uchala qadam davomida mentor kechqurun hamon yarim soat ota-onalarga javob yozadi. U hech narsadan foydalanmaydi, siz esa hisobot kerakmi, hali bilmaysiz.»
2. **To'rtinchi qadamda hisobot chiqadi — ==va endi bilinadi==: ota-onalar uni ochadimi?**
   Ovoz: «Faqat to'rtinchi qadamda hisobot chiqadi va shundagina birinchi savolga javob olasiz: ota-onalar uni ochadimi, kechki xabarlar kamayadimi? Agar javob yo'q bo'lsa, uch qadam ish behuda ketgan.»
3. **Demak, bo'laklab qurishda ==o'rganish oxiriga suriladi==; tuzatish: birinchi qadamda — qo'lda hisobot**
   Ovoz: «Demak, sabab bitta: foydalanuvchi oxirgi qadamgacha hech narsani ishlata olmadi. Tuzatish ikkinchi tartibda: birinchi qadamda bitta guruhga hisobot qo'lda yoziladi. Shu juma ota-onalar hisobot oladi va siz natijani darhol ko'rasiz.»
- Manba: reja sahifasi (5-dars «Xato qilib ko'ramiz»); ikkinchi tartib — 3-manba mentor paneli misolidagi mantiq («один промт и одна группа»).

## 5 · Tekshiruv 1 — bu MVP'mi  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **Birinchi versiya: ota-ona kabinetining login sahifasi tayyor, ichida hali hech narsa yo'q. Bu MVP'mi?**
- Material (`above`): login sahifasining chizilgan ko'rinishi (ikki maydon va tugma), ostida «Kabinet: tez orada».
- Ovoz: «Skeytbord va g'ildirakni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Birinchi versiyada ota-ona kabinetining kirish sahifasi tayyor, ichida hali hech narsa yo'q. Bu MVP'mi? Variantni tanlang.»
- Variantlar (to'g'risi — 2): 1 Ha — eng kichik versiya, ishning birinchi bo'lagi tayyor · 2 Yo'q — bu g'ildirak: hech kimning ishi bajarilmaydi · 3 Ha — kirish sahifasi har mahsulotda bo'ladi, demak MVP aynan shu · 4 Yo'q — MVP'da dizayn va hamma funksiyalar bo'lishi kerak
- To'g'ri (ovoz): «To'g'ri. Kirish sahifasi bilan ota-ona hech narsa bilmaydi, mentor esa hamon kechqurun yozadi. Bu g'ildirak: ish qilingan, lekin yurib bo'lmaydi. Demak, MVP'ni bo'lagi bilan emas, bajarilgan ish bilan o'lchang.» · qisqa: «Login — g'ildirak: ish bajarilmadi, o'rganish yo'q.»
- Isbot (`after`): rasm — pastki yo'lakda «g'ildirak» yonadi; yonida skeytbord varianti: «shu juma bitta guruhga qo'lda yozilgan hisobot».
- Demak: «MVP bo'lagi bilan emas, bajarilgan ish bilan o'lchanadi.»
- Xato izohlari: 1 — «Bo'lak tayyor, lekin hech kimning ishi bajarilmadi.» · 3 — «Login odatiy, lekin u ishni bajarmaydi.» · 4 — «MVP kichik; hamma funksiya — bu tuzoq №2.»
- Maslahat: «Bu versiya bilan ota-ona yoki mentor nimaga erishadi?»

---

## 6 · Birinchi versiyalar: Dropbox, Zappos, Airbnb  ← `Lesson`
- Kicker: `3-bosqich · Birinchi versiyalar` · Sarlavha: **Mashhur kompaniyalarning hech biri mahsulotdan boshlamagan: video, qo'lda sotuv va uchta matras**
- Sahna: uch karta — har birida chizilgan buyum (logotipsiz): ekranda ijro tugmasi (video), poyabzal qutisi va qo'l (qo'lda), havo to'shagi (matras); ostida «tekshirilgan gipoteza».
1. **Skeytbord nazariyada oson. ==Haqiqiy kompaniyalar== qanday boshlagan?**
   Ovoz: «Skeytbord nazariyada oson ko'rinadi. Endi bugun hamma biladigan kompaniyalar qanday boshlaganini ko'ramiz. Ularning hech biri to'liq mahsulotdan boshlamagan.»
2. **Dropbox: sinxronizatsiya emas, ==«qanday ishlaydi» videosi==; kutish ro'yxati bir kechada to'ldi**
   Ovoz: «Dropbox fayllarni sinxronlash tizimini qurishdan oldin uch daqiqalik video olgan: bu qanday ishlaydi. Kutish ro'yxatiga yozilganlar bir kechada keskin ko'paygan. Talab bir qator kodsiz tekshirilgan.»
3. **Zappos: asoschi ==do'kondagi poyabzalni suratga olgan==; buyurtma kelsa, borib sotib olgan**
   Ovoz: «Zappos asoschisi qo'shni do'konlardagi poyabzallarni suratga olib, saytga qo'ygan. Buyurtma kelsa, do'konga borib sotib olgan va o'zi jo'natgan. Odamlar poyabzalni internetdan sotib oladimi, degan savol omborsiz tekshirilgan.»
4. **Xulosa: Airbnb ==o'z uyidagi uchta matras== bilan boshlagan; har biri bitta savolni tekshirgan**
   Ovoz: «Xulosa: Airbnb asoschilari konferensiya kunlarida o'z uylaridagi havo to'shaklarini ijaraga berishgan va saytni ikki kunda yasashgan. Notanish odam notanishning uyida yashaydimi? Yashar ekan. Uchala misolda birinchi versiya bitta savolni tekshirgan.»
- Manba: 3-manba «Ни один не начинал с продукта» (aynan bayon; «3-минутный ролик», «лист ожидания взорвался за ночь», «три матраса», «сайт слепили за пару дней»). Son ovozda faqat manbadagisi.

## 7 · Mentorlar paneli va bizning dastur  ← `Lesson`
- Kicker: `3-bosqich · Birinchi versiyalar` · Sarlavha: **Mentorlar paneli ham bitta topshiriq va bitta guruhdan boshlangan; AI Startup dasturi ham shu qoida bilan qurilgan**
- Sahna: chapda «bitta topshiriq → bitta guruh → ishlasa — hamma guruhlarga» o'qi; o'ngda dastur misollari: portfolio sayt 2-modulda («o'quvchining skeytbordi»), Foundation moduli v9'da («fidbekdan keyin»), Demo Day 11 → 8 («kesish ham kerak»).
1. **Birinchi darsda guruh paneli haqida eshitdingiz: ==u bitta guruhdan boshlangan==**
   Ovoz: «Bu qoida bizda ham ishlaydi. Mentorlar uchun guruh paneli bitta topshiriq va bitta guruh bilan boshlangan, butun markaz bilan emas. Bitta guruhda ishlasa, keyin hammasiga yoyiladi.»
2. **O'quvchilar dasturida: ==ikkinchi modulda portfolio sayt== — o'quvchining skeytbordi**
   Ovoz: «AI Startup dasturi ham shunday qurilgan. O'quvchi o'n yetti oydan keyin emas, ikkinchi modulda o'z subdomenida ishlaydigan portfolio sayt chiqaradi. Bu uning skeytbordi.»
3. **Foundation ==fidbekdan keyin qo'shilgan==, Demo Day'lar soni ==o'n birdan sakkizga== tushirilgan**
   Ovoz: «Foundation moduli guruhlarning notekis boshlanishi haqidagi fidbekdan keyin qo'shilgan, xuddi intervyudan keyin funksiya qo'shilgandek. Demo Day'lar soni o'n birdan sakkizga kesilgan: kamroq, lekin har biri voqea.»
4. **Xulosa: dastur ham ==mahsulot==: unda ham keyin ro'yxati, MVP va kesilgan narsalar bor**
   Ovoz: «Xulosa: o'quvchilarga o'tadigan dasturning o'zi ham mahsulot. Unda ham keyin ro'yxati, birinchi versiya va kesilgan narsalar bor. Siz bu qoidani tirik misol ichida o'qitasiz.»
- Manba: 3-manba «CoddyCamp — менторский дешборд … MVP = один промт и одна группа», «Senior 2026 собрана по этим же правилам» (aynan); repo dastur v9: 8 Demo Day ✓.

## 8 · Tekshiruv 2 — kodsiz tekshirish yo'li  ← `MCRetry`
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4`
- Sarlavha: **Gipoteza: «ota-onalar haftalik hisobotni o'qiydi va kechki savollar kamayadi». Eng tez tekshirish yo'li?**
- Material (`above`): ish gapi va gipoteza kartasi.
- Ovoz: «Birinchi versiyalarni ko'rdingiz, tekshirib olaylik. Ikkinchi tekshiruv. Gipoteza: ota-onalar haftalik hisobotni o'qiydi va kechki savollar kamayadi. Eng tez tekshirish yo'li qaysi? Variantni tanlang.»
- Variantlar (to'g'risi — 1): 1 Bir guruhga juma kuni hisobotni qo'lda yozib yuborish · 2 Avval ota-ona ilovasini qurib, uni App Store'ga chiqarish va kutish · 3 Hamma guruhlar uchun avtomatik tizimni darhol qurish · 4 Ota-onalardan «hisobot kerakmi?» deb so'rovnoma olish
- To'g'ri (ovoz): «To'g'ri. Bir guruhga qo'lda yozilgan hisobot shu juma chiqadi. Bir-ikki haftada ota-onalar o'qiydimi va kechki xabarlar kamaydimi, ko'rasiz. Demak, kodni qo'l yetmay qolganda yozing: avval Zappos kabi qo'lda tekshiring.» · qisqa: «Qo'lda, bitta guruhda, shu juma — Zappos usuli.»
- Isbot (`after`): kalendar: «juma — 1-hisobot · keyingi juma — 2-hisobot · kechki xabarlar sanog'i».
- Demak: «Kod — qo'l yetmay qolganda; avval qo'lda tekshiring.»
- Xato izohlari: 2 — «Ilova — oylar; gipotezani esa bir haftada tekshirsa bo'ladi.» · 3 — «Bu hammasini birdan qurish — tuzoq №2.» · 4 — ««Kerakmi?» — kelajak haqidagi savol, javobi va'da (CustDev).»
- Maslahat: «Qaysi yo'lda shu hafta natija ko'rasiz?»

---

## 9 · Ishdan funksiyalar ro'yxatiga  ← `Lesson`
- Kicker: `4-bosqich · Qaychi` · Sarlavha: **Ish gapidan funksiyalar ro'yxati chiqadi — bu bosqichda yomon g'oya yo'q, kesish keyin**
- Sahna: chapda ish gapi; o'ngda yettita funksiya kartasi birin-ketin chiqadi (ikonkalar oddiy chizma): haftalik avto-dayjest · javob shablonlari · progress sahifasi (bitta link) · ota-ona boti · ovozli hisobotlar · FAQ · chatlar bo'yicha navbatchi.
1. **Ish gapini ==funksiyalarga yoyamiz==: bu ishni nima bajarishi mumkin?**
   Ovoz: «Endi o'z ishimizga qaytamiz. Ish gapi: ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin. Bu ishni nima bajarishi mumkin? Avval hammasini yozamiz.»
2. **Yettita g'oya: ==dayjest, shablonlar, progress sahifasi==, bot, ovozli hisobot, FAQ, navbatchi**
   Ovoz: «Yettita g'oya chiqdi: haftalik avto-dayjest, javob shablonlari, o'quvchi progress sahifasi bitta link bilan, ota-ona boti, ovozli hisobotlar, ota-onalar uchun savol-javoblar sahifasi va chatlar bo'yicha navbatchi.»
3. **Ro'yxat manbasi: ==intervyu insaytlari va birinchi darsdagi o'nta muammo==**
   Ovoz: «Ro'yxat ikki manbadan yig'iladi: intervyudagi insaytlardan va birinchi darsdagi o'nta muammo hamda yechim g'oyalaridan. Bu bosqichda yomon g'oya yo'q, ro'yxatni kesmaymiz.»
4. **Xulosa: avval ==hammasini yozing==, kesishni keyingi ekrandagi uch savolga qoldiring**
   Ovoz: «Xulosa: ish gapidan funksiyalar ro'yxati chiqadi va avval hammasi yoziladi. Kesish keyin, bitta qoida bilan emas, uchta savol bilan.»
- Manba: 3-manba «Из работы — в фичелист» (ish gapi va yettita funksiya aynan).

## 10 · Uch savol  ← `Lesson`
- Kicker: `4-bosqich · Qaychi` · Sarlavha: **Har funksiyaga uch savol: asosiy og'riqni yechadimi, gipoteza usiz tekshiriladimi, qo'lda qilsa bo'ladimi**
- Sahna: uch qaychi-filtr; har segmentda bitta funksiya filtrdan o'tadi: FAQ → 1-savolda «keyin» («ota-ona umumiy emas, o'z farzandini so'raydi» — CustDev yozuvidan); ovozli hisobot → 2-savolda «keyin»; haftalik dayjest → 3-savolda «avval qo'lda». 4-segmentda MVP formulasi kartasi va Reid Hoffman iqtibosi.
1. **Birinchi savol: ==asosiy og'riqni yechadimi?== Yo'q bo'lsa — «keyin», chiroyli bo'lsa ham**
   Ovoz: «Birinchi savol: funksiya asosiy og'riqni yechadimi? Masalan, savol-javoblar sahifasi. CustDev yozuvini eslang: ota-ona umumiy xabarni emas, o'z farzandini so'raydi. Umumiy savol-javob asosiy og'riqqa tegmaydi. Keyin ro'yxatiga.»
2. **Ikkinchi savol: ==gipoteza usiz tekshiriladimi?== Ha bo'lsa — «keyin»**
   Ovoz: «Ikkinchi savol: gipotezani bu funksiyasiz tekshirsa bo'ladimi? Ovozli hisobot yoqimli, lekin hisobot o'qiladimi degan savolni matnli hisobot ham tekshiradi. Demak, ovozli hisobot keyin. MVP bitta savolga javob beradi, hammasiga emas.»
3. **Uchinchi savol: ==qo'lda qilsa bo'ladimi?== Ha bo'lsa — avval qo'lda, kod keyin**
   Ovoz: «Uchinchi savol: qo'lda qilsa bo'ladimi? Haftalik dayjestni birinchi haftalarda mentor o'zi yozishi mumkin, Zappos kabi. Kod qo'l yetmay qolganda yoziladi. Funksiya yadroda qoladi, lekin kodsiz boshlanadi.»
4. **Xulosa: MVP — ==bitta ish, bitta foydalanuvchi, bitta stsenariy==; yadroda ko'pi bilan uchta funksiya**
   Ovoz: «Xulosa: MVP formulasi bitta ish, bitta foydalanuvchi, bitta stsenariy. Yadroda ko'pi bilan uchta funksiya. LinkedIn asoschisi Reid Hoffman aytganidek: birinchi versiyangizdan uyalmasangiz, juda kech chiqargansiz.»
- Manba: 3-manba «Три вопроса к каждой фиче» (savollar va Hoffman iqtibosi aynan; «MVP = 1 работа · 1 пользователь · 1 сценарий»); FAQ sababi — CustDev namunasidagi gap (`03-MISOL-IP.md`).

## 11 · Amaliyot 1 — «Qaychi»: yettita funksiya, yadroda uchtasi  ← Saralash
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 5–7 daqiqa` · Sarlavha: **Yettita funksiyani «Yadro» va «Keyin»ga ajrating; yadroda ko'pi bilan uchta joy** · `lockHint`: «Yettita kartani joyiga qo'ying»
- Shart (`task`): «Qoida: uch savol — asosiy og'riq, gipoteza, qo'lda. Yadroda ko'pi bilan uchta joy. **Har kartani o'z ustuniga qo'ying.**»
- Ovoz (`q`): «Endi qaychi sizning qo'lingizda. Yettita funksiyani yadro va keyin ustunlariga ajrating. Yadroda ko'pi bilan uchta joy bor.»
- Kartalar:
  | Karta | Ustun | Izoh (xato bo'lsa / to'g'ri bo'lsa) |
  |---|---|---|
  | Haftalik avto-dayjest | Yadro | «Ota-ona o'z farzandi haqida o'zi oladi — asosiy og'riq. Birinchi haftalar qo'lda.» |
  | Javob shablonlari | Yadro | «Kechki javoblar daqiqalarga tushadi — asosiy og'riq.» |
  | Progress sahifasi (bitta link) | Yadro | «Bitta link bilan javob — og'riqqa to'g'ridan.» |
  | Ota-ona boti | Keyin | «Katta ish; gipotezani dayjest ham tekshiradi.» |
  | Ovozli hisobotlar | Keyin | «Yoqimli, lekin gipotezani matn ham tekshiradi.» |
  | Ota-onalar uchun FAQ | Keyin | «Ota-ona umumiyni emas, o'z farzandini so'raydi.» |
  | Chatlar bo'yicha navbatchi | Keyin | «Odam kerak, gipotezani tekshirmaydi.» |
- To'g'ri (ovoz, `ok`): «To'g'ri. Yadroda uchta: dayjest, javob shablonlari va bitta linkli progress sahifasi, ularning hammasi ota-onaning o'z farzandi haqidagi savoliga javob beradi. Qolgan to'rttasi keyin. Demak, yadro asosiy og'riqqa to'g'ridan tegadigan uchtadan oshmaydi.»
- Isbot: to'g'ri joylashuv (`practiceDone`). Qo'shimcha belgi: yadro kartalarida «qo'lda boshlash mumkin» belgisi (dayjest).
- Manba: 3-manba 1-amaliyot («ядро ≤ 3 фич», «круто было бы» = «позже»).

## 12 · Tuzoqqa qaytamiz: boshidagi belgilaringiz  ← `Lesson`
- Kicker: `4-bosqich · Qaychi` · Sarlavha: **1-ekrandagi belgilaringiz: nechtasi yadroda qoldi, nechtasi kesildi?**
- Sahna: 1-ekrandagi belgilar (saqlangan) 11-ekrandagi natija bilan yonma-yon: «Siz belgilagan: N ta» → «Yadro: 3 ta»; kesilganlar qizil chiziq bilan, har biri yonida qaysi savolda kesilgani. Belgi bo'lmasa — «Siz hech narsa belgilamadingiz» holati.
1. **Dars boshida ==birinchi versiyaga== nechta funksiya belgilagandingiz?**
   Ovoz: «Dars boshida birinchi versiyaga funksiyalarni belgilagan edingiz. Endi o'sha ro'yxatni qaychidan keyingi yadro bilan solishtiramiz.»
2. **Kesilganlarning har biri ==qaysi savolda== kesilganini ko'ring**
   Ovoz: «Ekranda belgilaringiz. Qizil chiziq bilan kesilganlari yadroga kirmadi va har birining yonida qaysi savolda kesilgani yozilgan: asosiy og'riq, gipoteza yoki qo'lda qilish.»
3. **Ko'p belgilash — ==tabiiy==: hammasi kerakdek tuyuladi; qaychi his bilan emas, savol bilan ishlaydi**
   Ovoz: «Ko'p funksiya belgilagan bo'lsangiz, bu tabiiy: har biri kerakdek tuyuladi. Qaychi his bilan emas, uchta savol bilan ishlaydi. Keyin ro'yxati axlat qutisi emas, intizom: u funksiyalar keyingi versiyada qayta ko'riladi.»
4. **Xulosa: ==«ajoyib bo'lardi» — «keyin» degani==; yadro uchtadan oshmaydi**
   Ovoz: «Xulosa: ajoyib bo'lardi degan funksiya keyin ro'yxatiga tushadi. Yadro uchtadan oshmaydi va har biri asosiy og'riqqa tegadi. Bu qoidani o'quvchilar bilan ham shu so'zlar bilan ishlating.»
- Manba: 3-manba «Demo Day: 11 → 8 … «Позже» — это не мусорка, это дисциплина»; 1-amaliyot.

## 13 · Tekshiruv 3 — yadrodagi «chiptasiz yo'lovchi»lar  ← Hammasini topish
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4 — hammasini toping` · Sarlavha: **Boshqa mentorning MVP yadrosi: oltita funksiyadan uchtasi asosiy og'riqqa tegmaydi. Ularni toping** · `lockHint`: «Uchta ortiqcha funksiyani toping»
- Shart (`task`): «Qoida: yadroda faqat asosiy og'riqni yechadigan funksiya qoladi. Ish: «O'quvchi uyda vazifada qotib qolganda, men darhol yordam olmoqchiman, toki vazifani tashlab ketmay». **Ortiqchalarini bosing.**»
- Ovoz (`q`): «Endi o'zingiz toping. Uchinchi tekshiruv. Boshqa mentor o'quvchilar uchun MVP yadrosini yozgan, unda oltita funksiya. Uchtasi asosiy og'riqqa tegmaydi. Ularni bosing.»
- Ro'yxat:
  | # | Funksiya | Ortiqchami | Topilgach |
  |---|---|---|---|
  | 1 | Vazifa ichida «Yordam» tugmasi — mentor yoki AI javobi | yo'q | — |
  | 2 | Profil uchun avatar va ramkalar | **ha** | «Qotib qolishga tegmaydi — keyin» |
  | 3 | Qotib qolgan joyga mos qisqa video-maslahat | yo'q | — |
  | 4 | Haftalik reyting jadvali | **ha** | «Qiziqish shoxi; bu ishning og'rig'i emas — keyin» |
  | 5 | Bir xil savollar uchun tayyor javoblar | yo'q | — |
  | 6 | Ota-onaga SMS-bildirishnoma | **ha** | «Boshqa foydalanuvchi; MVP — bitta foydalanuvchi» |
- Xato bosilsa: 1 — «Bu aynan og'riqqa: qotib qolganda yordam.» · 3 — «Qotgan joyga yordam — og'riqqa.» · 5 — «Tez javob — og'riqqa.»
- To'g'ri (`ok`): «Uchalasini topdingiz. Avatar va reyting boshqa shoxga, qiziqishga tegadi; SMS esa boshqa foydalanuvchi, ota-ona uchun. Yadroda uchta qoldi va hammasi qotib qolgan o'quvchiga yordam. Demak, yadroni ish gapi bilan tekshiring: har funksiya aynan shu odamning aynan shu og'rig'iga tegadimi.»
- Maslahat: «Ish gapini qayta o'qing: kim va qachon? Funksiya shu odamga, shu paytda yordam beradimi?»
- Manba: 3-manba 1-amaliyot («зал ищет фичу-безбилетника: какая не снимает боль?»); ish va funksiyalar — 2-dars LMS vidjetlari (24/7 yordam) asosida biz yozgan namuna.

---

## 14 · AI'ning MVP rejasi: ikki topshiriq  ← `Lesson`
- Kicker: `5-bosqich · AI` · Sarlavha: **AI'dan MVP rejasini so'raymiz. Rejada nechta funksiya bor va qaysilari yadroga kirmaydi?**
- Sahna: ikki ustun, topshiriqlar aynan; ostida AI rejasi, funksiyalar soni katta raqam bilan; har funksiya yonida uch savol belgilari ⟨AI⟩.
- **1-topshiriq (aynan):** «Ota-onalar o'quv markazidagi mentorlarga kechqurun shaxsiy xabarda farzandi haqida ko'p yozishadi. Shu muammo uchun MVP rejasini tuzib ber.»
- **2-topshiriq (aynan):** «Ish gapi: «Ota-onalar kechqurun yozganda, men (mentor) javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin». Shu ish uchun MVP rejasini tuz. Shartlar: bitta ish, bitta foydalanuvchi, bitta stsenariy; yadroda ko'pi bilan 3 funksiya; har funksiya uchun yoz: asosiy og'riqni qanday yechadi va uni birinchi haftada kodsiz, qo'lda qilsa bo'ladimi. Qolgan g'oyalarni «keyin» ro'yxatiga yoz.»
- AI: Gemini (foydalanuvchi yurgizadi) → `manba/mvp-ai/`.
1. **Yangi bosqich: ==AI reja yozadi==, siz funksiyalarni sanaysiz va kesasiz**
   Ovoz: «Endi yangi bosqich. AI'dan MVP rejasini so'raymiz. AI tez va chiroyli reja yozadi. Sizning ishingiz: undagi funksiyalarni sanash va uch savol bilan kesish.»
2. **Birinchi topshiriq oddiy gap bilan: ==«MVP rejasini tuzib ber»==**
   Ovoz: «Birinchi topshiriq oddiy gap bilan: muammo aytilgan, MVP rejasini tuzib ber. Ekranda Gemini rejasi va undagi funksiyalar soni.» · ⟨AI⟩
3. **Ikkinchisida ==ish gapi, formula va uchta joy== sharti**
   Ovoz: «Ikkinchi topshiriqda ish gapini, bitta ish, bitta foydalanuvchi, bitta stsenariy formulasini va yadroda uchta joy shartini berdik.» · ⟨AI⟩
4. **Natija: ==⟨AI: 1-rejada N funksiya, 2-rejada M; qaysilari kesiladi⟩==**
   Ovoz: ⟨AI⟩
5. **Xulosa: ==shartni topshiriqning o'zida== bering va baribir har funksiyani uch savoldan o'tkazing**
   Ovoz: ⟨AI — qolip: «Xulosa: shartsiz so'ralsa, AI ko'pincha hammasini birdan rejalashtiradi. Formula va uchta joy shartini topshiriqda bering va baribir har funksiyani uch savoldan o'tkazing.»⟩

## 15 · Tekshiruv 4 — AI rejasidagi ortiqcha funksiya  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4` · Sarlavha: **⟨AI⟩ Gemini rejasida asosiy og'riqqa tegmaydigan funksiya bor. O'sha qatorni bosing**
- ⟨AI⟩; ortiqcha bo'lmasa — «qaysi funksiyani qo'lda boshlasa bo'ladi» variantli tekshiruvga aylanadi.

---

## 16 · Amaliyot 2 — kartangizda MVP yadrosi  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Kartangizga: funksiyalar ro'yxati, uch savol, yadro va kodsiz tekshirish yo'li** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Ro'yxat | `mahsulot.md` → `## Funksiyalar`: ish gapingizdan 8–12 funksiya | 8–12 qator |
  | 2 | Uch savol | Har funksiya yoniga: og'riq? · gipotezasiz? · qo'lda? | belgilar |
  | 3 | Yadro | `## MVP yadrosi`: ko'pi bilan 3 funksiya; qolgani `## Keyin` | ≤ 3 qator |
  | 4 | Kodsiz yo'l | `## Birinchi hafta`: yadrodan nima qo'lda qilinadi, kim uchun, qaysi sonni kuzatasiz | 2–3 qator |
- Isbot: «Yadrodagi funksiyalar soni» · placeholder: «yadroda nechta funksiya bor?» · KOD: `/^\s*[123]\s*$/`; xato: «Yadroda ko'pi bilan uchta funksiya bo'ladi. Qolganini «Keyin»ga o'tkazing.»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Hammasi yadroga kerakdek tuyuladi | Har birini birinchi savoldan o'tkazing: ish gapidagi og'riqqa to'g'ridan tegadimi? |
  | Qo'lda qilib bo'lmaydigan funksiya | Unda eng kichik kodli variantini toping: bitta guruh, bitta sahifa |
  | Ish gapi hali yo'q | JTBD darsidagi 2-amaliyotni avval bajaring |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z mahsulotingiz: ==ro'yxat, qaychi, yadro== va birinchi hafta**
   Ovoz: «Endi o'z mahsulotingiz bilan ishlaysiz. Ish gapingizdan sakkiz-o'n ikkita funksiya yozing, har birini uch savoldan o'tkazing va yadroni ajrating. Oxirida birinchi haftada nima qo'lda qilinishini yozasiz. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–3-qadam: ro'yxat, ==uch savol== va ko'pi bilan uchtalik yadro**
   Ovoz: «Birinchi qadamda funksiyalar ro'yxati. Ikkinchisida har funksiya yoniga uch savol javobi. Uchinchisida yadro: ko'pi bilan uchta, qolgani keyin ro'yxatiga.»
3. **4-qadam: ==birinchi hafta qo'lda==; isbot — yadrodagi funksiyalar soni**
   Ovoz: «To'rtinchi qadamda birinchi hafta rejasi: yadrodan nima qo'lda qilinadi, kim uchun va qaysi sonni kuzatasiz. Isbot maydoniga yadrodagi funksiyalar sonini yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda MVP yadrosi va uni kodsiz tekshirish rejasi bor.»

---

## 17 · Sinfga tayyorgarlik: uch o'quvchi darsi  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `3-Modul 8-dars · 9-Modul 3-dars · 6-Modul 9-dars` · Sarlavha: **Uch o'quvchi darsi: ochilish ro'yxati, besh suhbatdan bitta muammo va har hafta bo'lak**
1. **3-Modul, 8-dars: ==ochilish ro'yxati== — birinchi versiyaga nima kiradi**
   Ovoz: «Endi sinfga tayyorgarlik. Uchinchi modul, sakkizinchi dars: dekompozitsiya, ochilish ro'yxati. O'quvchi katta rejani bo'laklab, birinchi versiyaga kiradiganini va kirmaydiganini tanlaydi. Bu bugungi qaychining o'quvchi varianti.»
2. **9-Modul, 3-dars: ==qilamiz, keyin, qilmaymiz== — besh suhbatdan bitta muammo**
   Ovoz: «To'qqizinchi modul, uchinchi dars: besh suhbatdan qaysi muammo chiqdi. O'quvchi muammoni tanlab, funksiyalarni qilamiz, keyin va qilmaymiz ustunlariga ajratadi. Ustunlar nomi bizning yadro va keyindan bir oz farq qiladi, ma'nosi bir.»
3. **6-Modul, 9-dars: ==hammasini birdan yoki har hafta bo'lak== — kim tez-tez chiqarsa, o'sha oldin biladi**
   Ovoz: «Oltinchi modul, to'qqizinchi dars: hammasini birdan chiqaraymi yoki har hafta bo'lak. Darsning asosiy fikri: kim tez-tez chiqarsa, o'sha oldin biladi. Bu skeytbord qoidasining o'zi.»
4. **Xulosa: o'quvchi darsida ==«yadro» o'rniga «qilamiz»==, «keyin» — «keyin», «qilmaymiz» ham bor**
   Ovoz: «Xulosa: o'quvchi darsida yadro o'rniga qilamiz deyiladi, keyin ro'yxati xuddi shunday, yana qilmaymiz ustuni ham bor. Sinfda o'quvchi so'zini ishlating.»
- Manba: App.jsx (m2-07 «Dekompozitsiya — ochilish ro'yxati: katta rejani bo'laklab, MVP va backlog qilish»; m7-03 «sanoq, bitta muammo, qilamiz / keyin / qilmaymiz»; m4c-02 «kim tez-tez chiqarsa, o'sha oldin biladi»); LMS raqami: slug m2/m7/m4c → id 3/9/6 (m4c — 6-Modul ichida, n 9).

## 18 · O'quvchilar xato qiladigan joylar va savollari  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Sarlavha: **To'rtta xato va tayyor javoblar — hammasini bugun qaychida ko'rdingiz**
- Kartalar: 1 Hammasini «qilamiz»ga qo'yadi → «Bu asosiy muammoni yechadimi? Usiz tekshirib bo'ladimi?» · 2 MVP'ni «xom, chala» deb tushunadi → «Skeytbord kichik, lekin yuradi» · 3 Avval dizayn va login quradi → «Bu g'ildirak: kim undan foydalanadi?» · 4 «Keyin»ni o'chirib yuboradi → «Keyin — axlat emas, keyingi versiya».
- O'quvchi so'rasa: «MVP uyat-ku, chiroyli emas» → Hoffman: uyalmasangiz — kech chiqargansiz; chiroy keyingi versiyada · «Qo'lda qilish — aldash emasmi?» → Yo'q: odam xizmatni oladi; siz uni kim bajarayotganini emas, xizmat kerakmi — tekshiryapsiz · «Nega uchta?» → Uchtadan ko'pi bitta savolni tekshirishga xalaqit beradi; m2-07 darsida ham «Nega aynan uchta» ekrani bor.
1. **Darsda albatta chiqadigan ==to'rtta xato== va har biriga bitta savol**
   Ovoz: «Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan to'rtta xato va har biriga beradigan savolingiz.»
2. **Hammasi «qilamiz»da va ==MVP — chala mahsulot== degan fikr**
   Ovoz: «Birinchi xato: hamma funksiya qilamiz ustunida. Bu asosiy muammoni yechadimi va usiz tekshirib bo'ladimi, deb so'rang. Ikkinchisi: MVP xom, chala narsa deb o'ylaydi. Skeytbordni eslating: kichik, lekin yuradi.» · 1–2
3. **Avval dizayn va kirish sahifasi, keyin ==«keyin» ro'yxatini o'chirish==**
   Ovoz: «Uchinchisi: avval dizayn va kirish sahifasini quradi. Bu g'ildirak, undan kim foydalanadi, deb so'rang. To'rtinchisi: keyin ro'yxatini o'chirib yuboradi. Keyin axlat qutisi emas, keyingi versiya, deb ayting.» · 3–4
4. **Xulosa: javobni aytmang — ==«bu bilan kim, nimani qila oladi?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchiga javobni darhol aytmang. Bu versiya bilan kim nimani qila oladi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor.»

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | MVP nima? | Ishni bajaradigan, gipotezani tekshiradigan eng kichik versiya · Hali ishlamaydigan, lekin chiroyli chizilgan to'liq birinchi maket · Hamma funksiyalari bor, faqat dizayni sodda versiya · Investorga ko'rsatish uchun tayyorlangan taqdimot | 1 | Kichik, lekin yuradi. | 3 |
  | 2 | Kniberg sxemasida g'ildirak → rama → kuzov yo'lining xatosi? | Juda sekin, chunki qismlar ko'p va har biri alohida quriladi · Oxirgacha foydalanuvchi hech narsa ishlata olmaydi · Mashina oxirida qimmat chiqadi · Skeytbord mashinadan arzon | 2 | O'rganish oxiriga suriladi. | 3 |
  | 3 | Zappos birinchi versiyasi nimani tekshirdi? | Poyabzal omborini qanday qurish va to'ldirishni · Saytning dizayni yoqadimi, yo'qmi · Odamlar poyabzalni internetdan sotib oladimi · Yetkazib berish qancha vaqt olishini | 3 | Qo'lda sotuv — savol omborsiz tekshirildi. | 6 |
  | 4 | Funksiya asosiy og'riqni yechmaydi, lekin chiroyli. Qayerga? | Yadroga — chiroy ham foydalanuvchiga kerak · Qilmaymiz — o'chirib tashlaymiz · Qo'lda — birinchi hafta mentor qiladi · Keyin — keyingi versiyada qayta ko'riladi | 4 | Birinchi savol: og'riq. | 10 |
  | 5 | Nega FAQ «Haftalik hisobot» yadrosiga kirmadi? | Ota-ona umumiyni emas, o'z farzandini so'raydi · FAQ yozish juda qiyin, qimmat va uzoq vaqt oladi · FAQ'ni hech kim o'qimaydi · FAQ ota-onalar uchun emas | 1 | CustDev yozuvidagi gap. | 10 |
  | 6 | Haftalik hisobot gipotezasini eng tez qanday tekshirasiz? | Ota-ona ilovasini qurib, uni do'konga chiqarish · Bir guruhga juma kuni qo'lda hisobot yuborish · Hamma guruhlarga avtomatik tizim · «Kerakmi?» deb so'rovnoma | 2 | Qo'lda, shu hafta. | 8 |
  | 7 | Yadroda nechta funksiya bo'ladi? | Iloji boricha ko'p — foydalanuvchi tanlaydi · Aniq beshta — tajriba shuni ko'rsatadi · Ko'pi bilan uchta — bitta savolni tekshirish · Bitta ham shart emas — qo'lda qilinadi | 3 | Formula: 1 · 1 · 1, ≤ 3. | 10 |
  | 8 | O'quvchi: «MVP'm uyat, chiroyli emas». Nima deysiz? | «Avval dizaynni tugating, keyin chiqaring» · «Uyat bo'lsa, chiqarmang» · «Chiroyli shablon oling» · «Uyalmasangiz — kech chiqargansiz» | 4 | Hoffman iqtibosi. | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: MVP, Kniberg sxemasi, birinchi versiyalar, qaychi, yadro va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har yangi g'oyada birinchi bo'lib so'raysiz: eng kichik yuradigan versiyasi qaysi?»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni ikki yo'lak ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha skeytbord va g'ildirak yo'laklari ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Ikkinchi tuzoq: ==hammasini birdan qurish== — yarim yil va yarmi keraksiz**
   Ovoz: «Birinchi: og'riq tasdiqlangach hammasini birdan qurgisi keladi. Yarim yil o'tadi va funksiyalarning yarmini hech kim ishlatmaydi.»
3. **MVP — ==kichik, lekin yuradi==: ishni bajaradi va gipotezani tekshiradi**
   Ovoz: «Ikkinchi: MVP foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya. Skeytbord yuradi, g'ildirak esa yo'q.»
4. **Dropbox, Zappos, Airbnb — ==kodsiz birinchi versiyalar==**
   Ovoz: «Uchinchi: mashhur kompaniyalar mahsulotdan emas, video, qo'lda sotuv va uchta matrasdan boshlagan. Har biri bitta savolni tekshirgan.»
5. **Qaychi: ==og'riq, gipotezasiz, qo'lda== — uch savol**
   Ovoz: «To'rtinchi: har funksiyaga uch savol: asosiy og'riqni yechadimi, gipoteza usiz tekshiriladimi va qo'lda qilsa bo'ladimi.»
6. **Formula: ==bitta ish, bitta foydalanuvchi, bitta stsenariy==; yadro uchtadan oshmaydi**
   Ovoz: «Beshinchi: yadroda ko'pi bilan uchta funksiya. Ajoyib bo'lardi degani keyin degani, keyin ro'yxati esa intizom.»
7. **Sinf: o'quvchi so'zlari ==«qilamiz, keyin, qilmaymiz»==; javobni aytmang**
   Ovoz: «Oltinchi: o'quvchi darslarida qilamiz, keyin va qilmaymiz deyiladi. O'quvchi xato qilsa, bu bilan kim nimani qila oladi, deb so'rang.»
8. **==Uyga vazifa==: yadrodan bitta funksiyani qo'lda ishga tushirish**
   Ovoz: «Uyga vazifa: kartangizdagi yadrodan bitta funksiyani bu hafta qo'lda ishga tushiring va kamida uchta odamga xizmatni bering. Nima bo'lganini va qaysi sonni kuzatganingizni yozing va linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: ikki yo'lak, birinchi versiyalar, uch savol, formula va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) tuzoq №2 — hammasini birdan qurish · 2) MVP — ishni bajaradigan va gipotezani tekshiradigan eng kichik versiya; har versiya yuradi · 3) Dropbox, Zappos, Airbnb — kodsiz birinchi versiyalar · 4) uch savol: og'riq · gipotezasiz · qo'lda · 5) formula 1 · 1 · 1, yadro ≤ 3; «keyin» — intizom · 6) sinf: «qilamiz / keyin / qilmaymiz»; «bu bilan kim nimani qila oladi?»
- **Uyga vazifa:** «Kartangizdagi MVP yadrosidan bitta funksiyani bu hafta qo'lda ishga tushiring: kamida uchta odamga xizmatni qo'lda bering. Har biri bilan nima bo'lganini va qaysi sonni kuzatganingizni yozing. GitHub'ga chiqarib, linkni platformadagi uyga vazifaga qo'ying.» Vaqt: hafta davomida, yozuv — 30 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **Prioritet: RICE va yo'l xaritasi** — yadro va «keyin» ro'yxatidan nimani qachon qurishni son bilan tanlash».

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **Yadro tarkibi** (dayjest, shablonlar, progress sahifasi) — manbada yadro aytilmagan; tanlov CustDev yozuvidagi «o'z farzandini so'raydi» gapiga tayanadi va 6-darsdagi RICE (FAQ 100 ball, lekin yadroda emas) bilan ziddiyat emas, balki dars: RICE ball — yagona signal emas.
2. **Brendlar** (Dropbox, Zappos, Airbnb, LinkedIn) — nomlari aytiladi, rasmda logotip yo'q, buyumlar chiziladi.
3. **Kniberg sxemasi yili** ⟨TEKSHIR⟩ — matnda yil yo'q.
