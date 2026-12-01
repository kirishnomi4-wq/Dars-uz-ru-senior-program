# Sinov darslari · 1-sinov darsi «AI'ni o'zim o'rgataman» — MD v3

Fayl: `src/sinov/AiOrgatSinov.jsx` · lessonId `sinov-01-ai-v1` · 15 ekran · 90 daqiqa · o'zbekcha (ruscha — o'zbekchasi tasdiqlangach, ASOS 2-bo'lim 14-band)
Fidbek: qator yoniga `>> …` yozing. Tasdiqlangach (GATE M) kod shu matndan quriladi. Kod hali yozilmagan. Testlarda to'g'ri javob O'RNI keyin o'zgarmaydi.
Bosh hujjat: `SINOV-ASOS.md` — ekranlar tartibi va mazmuni (4-bo'lim jadvali), IT olami (5), umumiy komponentlar (6 — ularning matni u yerda, bu yerda qayta yozilmaydi), faktlar (7).
Mavzudosh eski dars: `F-1125-50-foundation/arxiv-dastur-2511/10-AiOrgataman-v3.md` (Teachable Machine bilan, qurilmagan) — atamalar, «AI nega adashadi» g'oyalari va ohang shundan.
Farqi: bu darsda hammasi DARS ICHIDA — brauzerda TensorFlow.js + MobileNet + KNN; kamera bo'lmasa — chizish rejimi. Teachable Machine yo'q, Gemini yo'q.

---

## A. Darsning tayanchi

1. **O'quvchi roli:** bola — AI'ning ustozi. Misollarni u tanlaydi va yig'adi, AI'ni u sinaydi, aldaydi va tuzatadi. O'rganish va taxminni AI qiladi — brauzerda, haqiqatan.
2. **Sinov darsi qoidalari (ASOS 2):** dars mustaqil, «o'tgan darsda» yo'q · birinchi daqiqadan bola o'zi qiladi (0-ekranda kamera yoki chizish oynasi) · uyga vazifa, kartochka, nishon YO'Q ·
   uyga natija — «Mening AI'im» kartasi (PNG, 13-ekran) · CoddyCamp bloki — 9-ekran · coin hamyoni — bajarilgan vazifa soni (coin miqdori yozilmaydi) ·
   musobaqa (ASOS 2-bo'lim 9-band) — 7-ekrandagi o'yin (eng yaxshi hisoblar «Sinf doskasi»ga) va 12-ekran viktorinasi (o'z «Sinf doskasi» bilan).
3. **Bugungi asosiy fikr:** «AI misollardan o'rganadi: misol ko'p va har xil bo'lsa — yaxshi taniydi, misol xato bo'lsa — o'zi ham adashadi.»
4. **Atamalar (bir ma'no — bir so'z):**
   | So'z | Ma'nosi darsda | Izoh |
   |---|---|---|
   | misol | AI'ga ko'rsatiladigan bitta surat, chizma yoki xabar | 0-ekran javobidan. Prozada boshqa ma'noda «masalan» ishlatiladi |
   | tur | AI ajratadigan bitta narsa: nomi va misollari. Kamerada — Tosh, Qaychi, Qog'oz, keyin Hech narsa; chizishda — Doira, Uchburchak, Yulduz, keyin Boshqa | 3-ekrandan. **«Sinf» so'zi bu darsda faqat sinfxona ma'nosida** («7-«B» sinf» chati, «Sinf doskasi»). «Turli» so'zi ishlatilmaydi — o'rniga «har xil» (bir o'zak — bir ma'no) |
   | savat | 2-ekrandagi ikki tur ko'rinishi: «Spam» savati va «Oddiy» savati | faqat 2-ekran |
   | spam | keraksiz yoki aldov xabar | 2-ekran; o'smir Telegram'dan biladi |
   | surat · chizma | kamera misoli · chizish misoli | rejimga qarab bittasi; «rasm» — faqat 13-ekrandagi PNG («Rasm qilib saqlash») |
   | o'rgatish | AI har misoldan belgilarni olib, eslab qolishi | 4-ekran tugmasi «O'rgatish» |
   | sinash | AI ko'rmagan yangi kadr, chizma yoki xabarni ko'rsatib, to'g'ri topdimi — qarash | 4, 6-ekranlar |
   | taxmin | AI'ning javobi: eng o'xshash tur va uning foizi | Bolaning fikri «taxmin» deb atalmaydi — «Sizningcha…», jadvalda «Siz». Buyruq shaklidagi «taxmin …ing» ham yo'q (til-lint taqiqi) |
   | foiz | kamerada: eng o'xshash 10 ta suratdan nechtasi shu tur · chizishda: eng o'xshash 5 ta chizmadan nechtasi · spamda: xabardagi so'zlardan nechtasi shu savat tomonda | har gal haqiqiy son |
   | fon | kadrda qo'l orqasidagi hamma narsa: devor, doska, deraza | 6-ekran («Hech narsa» turi — faqat fon) |
   | tanidi · adashdi | sinovda AI to'g'ri yoki noto'g'ri tur aytdi | 4, 6, 7-ekranlar va karta |
   | AI | bola o'rgatadigan dastur | «model» so'zi bu darsda ishlatilmaydi — sinov darsi, atama kam |
5. **Metafora — yo'q.** Spam saralagich (2-ekran) — metafora emas: pochtadagi haqiqiy ishning kichik nusxasi (10-ekranda «Pochta» shuni aytadi).
6. **Misol-ip:** bitta olam — **«Tosh, qaychi, qog'oz»**: musht — tosh, ikki barmoq — qaychi, ochiq kaft — qog'oz. Hook (0) → misol yig'ish (3) → sinash (4) → aldash (6) → o'yin (7) → karta (13).
   2-ekran — ASOS bo'yicha alohida qisqa olam (Telegram xabarlari): «AI misoldan o'rganadi» g'oyasi kameradan oldin, kodsiz va tez ko'rinadi.
7. **Ikki rejim** (bitta dars, matn ikki xil; rejim 0-ekranda tanlanadi va darsning oxirigacha qoladi):
   | | Kamera rejimi | Chizish rejimi |
   |---|---|---|
   | Qachon | kamera bor, ruxsat berildi, AI yuklandi | kamera yo'q, ruxsat berilmadi, AI yuklanmadi (internet yo'q) yoki bola o'zi tanladi |
   | Turlar | Tosh · Qaychi · Qog'oz (+ Hech narsa, 6-ekran) | Doira · Uchburchak · Yulduz (+ Boshqa, 6-ekran) |
   | Misol | surat, har turga kamida 20 ta | chizma, har turga kamida 6 ta |
   | Foiz | eng o'xshash 10 ta suratdan | eng o'xshash 5 ta chizmadan |
   | Tanidi chegarasi | 1 soniya davomida 70% va undan yuqori | 60% va undan yuqori |
   | O'yin (7) | ishora kameraga ko'rsatiladi | shakl chiziladi: doira — tosh, uchburchak — qaychi, yulduz — qog'oz |
8. **Halollik (ASOS 2-bo'lim 11-band):** 2-ekran natijalari — brauzerdagi so'z sanagich haqiqatan hisoblaydi (pastdagi jadval `node` bilan tekshirildi, 30.11);
   3, 4, 6, 7-ekranlardagi har foiz — bolaning o'z misollaridan AI'ning o'zi hisoblab chiqaradi. Oldindan yozilgan natija yo'q. 1-ekrandagi karta va 10-ekrandagi ilova sahnalari — «Namuna» yorlig'i bilan.
   Gemini belgisi bu darsda yo'q. AI belgisi — uchta tugun chiziq bilan ulangan (tarmoq belgisi); to'rt qirrali uchqun ishlatilmaydi.

## Darsning ipi va bitta vizual

- **Hook:** kamera ochiladi, bola qo'lini ko'rsatadi — AI: «Bu nima? Bilmayman.» Va'da: 20 daqiqada u ishorangizni taniydi.
- **Ip:** AI misoldan o'rganadi (spam) → misol yig'ish → o'rgatish va sinash → aldash va yangi tur → o'z AI'i bilan o'yin → «Mening AI'im» kartasi.
- **Bitta vizual — «AI paneli»** (0, 3, 4, 6, 7-ekranlar; 13-ekran kartasi shundan yig'iladi): chapda **Kamera oynasi** (yoki **Chizish oynasi**), o'ngda **AI paneli**:
  tepada AI belgisi va «AI», ostida AI pufagi (gapi: «Bu nima? Bilmayman.» → «Bu — Qaychi (90%)»), keyin har tur bir qator: chizilgan belgi, nomi, «N ta surat»,
  oxirgi 5 ta surat kichik kvadratchalarda, foiz chizig'i (o'rgatilgach). Telefonda: kamera tepada, panel ostida.
- **Maket olami (DE-227/228/229):**
  - *Kamera oynasi* — noutbuk kamerasi ilovasi kabi: qora yumaloq ramka, sarlavha qatori (chapda qizil nuqta va «Kamera», o'ngda kulrang «Faqat shu kompyuterda»), ichida jonli video (ko'zgudagidek aks),
    burchaklarda oq qavslar. Surat olinayotganda ramka qizil yonadi, burchakda «● Qaychi +1». 3-2-1 hisobi — video ustida katta oq raqam.
  - *Chizish oynasi* — chizma taxtasi: qora ramka, oq varaq, och kulrang nuqtali to'r, sarlavha qatorida «Chizish oynasi» va o'ngda **Tozalash**; qalam izi qora, 8 px, yumaloq uchli.
  - *Qo'l belgilari* (SVG, bitta uslub): musht — bosh barmoq boshqa barmoqlar ustida yotadi; qaychi — ko'rsatkich va o'rta barmoq ochiq, qolganlari bukilgan; ochiq kaft — besh barmoq.
    Bilakda yeng. Tik turgan bitta barmoq yoki tik bosh barmoq shakli chizilmaydi (DE-229.5). «Hech narsa» — bo'sh ramka belgisi.
  - *Telefon* (2, 10-ekranlar) — qora ramka, yon tugmalar, soya; holat qatori (9:41, kamera oroli, signal, batareya). 2-ekranda — messenjer (brendsiz), 10-ekranda — uy ekrani.
  - *O'yin tablosi* (7) — stadion tablosi kabi: qora fon, katta sariq raqamlar, har tomonda 5 ta ochko chirog'i.
  - Odam chizilmaydi (faqat qo'l belgisi).

---

## 0 · Kirish  ← QKirish
Nima uchun: birinchi daqiqada bola kamerani o'zi yoqadi va AI hali hech narsani bilmasligini ko'radi — dars shu «bilmayman»ni «taniyman»ga aylantiradi.
- 3 daqiqa · bola o'zi
- Eyebrow: Kirish
- Sarlavha: kamera — **AI qo'lingizni tanishi uchun nima kerak?** (40) · chizish — **AI shaklingizni tanishi uchun nima kerak?** (41)
- Mentor: kamera — «Kamerani yoqing va qo'lingizni ko'rsating: AI hozircha uni tanimaydi. Javobni tanlang — AI qanday o'rganishini ko'rasiz.»
  chizish — «Oynaga istalgan shaklni chizing: AI hozircha uni tanimaydi. Javobni tanlang — AI qanday o'rganishini ko'rasiz.»
- **Maket:** chapda Kamera oynasi. Yoqilmagan holat: ramka ichida kamera belgisi, tugma **Kamerani yoqish**, ostida bir qator: «Brauzer ruxsat so'raydi — ustoz «Ruxsat berish»ni bosadi.»
  Ostida ikkinchi darajali tugma **Kamerasiz, chizib ko'rsataman**. O'ngda AI paneli: pufak «Bu nima? Bilmayman.», ostida uchta bo'sh kulrang chiziq (nomsiz — javob ochilmasin).
  Kamera oynasi ostida (maket tashqarisida): «Suratlar hech qayerga yuborilmaydi: ular faqat shu sahifada, sahifa yopilsa o'chadi.»
- Kamera holatlari (Kamera oynasi ichida, har biri bitta qator + tugma):
  - ochilmoqda: «Kamera ochilmoqda…»
  - ruxsat berilmadi: «Kamera ruxsati berilmadi. Ustozdan ruxsatni yoqishni so'rang yoki chizib ko'rsating.» — **Qayta urinish** · **Chizib ko'rsataman**
  - kamera topilmadi: «Bu kompyuterda kamera topilmadi — chizish rejimida davom etamiz.» (Chizish oynasi o'zi ochiladi)
  - kamera band: «Kamerani boshqa dastur ishlatyapti. O'sha dasturni yoping va «Qayta urinish»ni bosing.» — **Qayta urinish**
  - AI yuklanmadi: «AI yuklanmadi — internet yo'q yoki juda sekin. Chizish rejimida davom etamiz.» (Chizish oynasi o'zi ochiladi)
- Savol: AI tanishi uchun nima qilasiz?
  - kamera: 1. Ishoraning qoidasini yozib beraman · 2. Har ishoradan ko'p surat ko'rsataman ✔ · 3. Yaxshiroq kamera topib ulayman
  - chizish: 1. Shaklning qoidasini yozib beraman · 2. Har shakldan ko'p chizma ko'rsataman ✔ · 3. Kattaroq oynada chizib beraman
- **Harakat → Vizual o'zgarish:**
  - **Kamerani yoqish** → ruxsatdan keyin oynada jonli video, qo'l ko'rinadi; AI pufagi «Bu nima? Bilmayman.», uchta chiziq titrab turadi — AI hech birini tanlamaydi. (Chizish: chiziladi → xuddi shunday.)
  - variant tanlanadi → AI panelida uchta tur qatori ochiladi (belgisi va nomi bilan): Tosh · Qaychi · Qog'oz, har birida «0 ta surat»; pufak: «Misol ko'rsating — keyin taniyman.»
    Sabab — javob qatori (pastda). Chizishda: Doira · Uchburchak · Yulduz, «0 ta chizma».
- Javob (tanlangan variantga bitta gap + hammaga bitta «Bugun…», korpus §KIRISH-JAVOB):
  - 2 — **Aynan!** AI misollardan o'rganadi. Bugun AI'ni o'rgatasiz — 20 daqiqada u qo'lingizni taniydi. (92)
  - 1 — **Qiziq fikr!** Qo'l har safar boshqacha — qoida yozish qiyin. Bugun AI'ni o'rgatasiz — 20 daqiqada u qo'lingizni taniydi. (118)
  - 3 — **Qiziq fikr!** Kamera ko'radi, lekin tanimaydi. Bugun AI'ni o'rgatasiz — 20 daqiqada u qo'lingizni taniydi. (104)
  - chizishda «Bugun…» qatori: «Bugun AI'ni o'rgatasiz — 20 daqiqada u shaklingizni taniydi.»; 1 — «Har kim boshqacha chizadi — qoida yozish qiyin.» (120); 3 — «Oyna kattalashsa ham, AI shaklni tanimaydi.» (116)
- Ballsiz (hook).
- **Coin:** `s0-kirish` — kamera (yoki chizish oynasi) ishladi va javob tanlandi. Birinchi coin tushganda hamyon yonida bir marta (3 soniya): «Vazifa bajarildi — hamyoningizga coin belgisi tushdi.»
- Tugma (pastki): Avval kamerani yoqing (chizish: Avval shakl chizing) → Javobni tanlang → Davom etish

## 1 · Reja  ← QReja
Nima uchun: dars oxirida bolaning qo'lida nima bo'lishini ko'rsatadi — o'z AI'ining kartasi va u bilan o'ynalgan o'yin natijasi.
- 2 daqiqa · ustoz
- Eyebrow: Reja
- Sarlavha: **Bugun AI'ni o'rgatib, u bilan o'ynaysiz** (39)
- Mentor: Dars oxirida AI'ingizning kartasi telefoningizda bo'ladi.
- **Maket** — QReja qolipi. Chap — «Dars oxirida»: «Mening AI'im» kartasi (13-ekrandagi karta, kichraytirilgan), burchakda «Namuna» yorlig'i: Tosh — 24 ta surat · Qaychi — 31 · Qog'oz — 22 · Hech narsa — 20 ·
  «Aldash sinovi: 4 tadan 2 tasida adashdi» · «Kompyuterga qarshi: 5:3». Chizish rejimida — Doira, Uchburchak, Yulduz, Boshqa va «N ta chizma».
- O'ng — «Bugungi 4 qadam» (buyruq shaklida, korpus §REJA-BUYRUQ):
  - 01 · AI misoldan qanday o'rganishini ko'ring · `misol`
  - 02 · AI'ga 3 ta ishorani o'rgating · `o'rgatish` (chizish: «AI'ga 3 ta shaklni o'rgating»)
  - 03 · AI'ni aldab, xatosini tuzating · `sinash`
  - 04 · O'z AI'ingiz bilan kompyuterga qarshi o'ynang · `o'yin`
- **Harakat → Vizual o'zgarish:** bosiladigan narsa yo'q — ustoz rejani aytadi; qadamlar kirish animatsiyasi bilan chiqadi, kartadagi qatorlar bir marta yozilib chiqadi (reduced-motion — darhol).
- Coin: yo'q.
- Tugma: Boshlaymiz →

## 2 · AI misoldan o'rganadi  ← QTushuncha (saralash → AI taxmini → ataylab xato → tuzatish)
Nima uchun: kameradan oldin «AI qoidani misollardan topadi» g'oyasi kodsiz va tez ko'rinadi; bola misolni ataylab buzib, AI ham adashishini o'z qo'li bilan ko'radi.
- 7 daqiqa · bola o'zi
- Eyebrow: Bitta g'oya · misol
- Sarlavha: **Spamni ajratadigan AI'ni misollar bilan o'rgating** (49)
- Mentor: Telegram'ingizga 8 ta xabar keldi. Har birini o'z savatiga qo'ying — AI savatlardagi so'zlardan o'rganadi.
- **Maket:** chapda telefon (A-bo'lim, «Telefon»): messenjer oynasi — sarlavhada yuboruvchi (rangli doira va bosh harfi, nomi, «hozir»), oq xabar pufagi va vaqti, pastda yozuv joyi «Xabar…».
  Telefon tepasida (maket tashqarisida) yorliq «Xabar · N/8». Telefon ostida savol «Bu xabar qaysi savatga?» va ikki tugma **Spam** · **Oddiy**.
  O'ngda ikki savat yonma-yon: **Spam** (qizg'ish to'r savat belgisi) va **Oddiy** (ko'k-yashil savat belgisi). Har savatda: tushgan xabarlar kichik kartochka bo'lib (yuboruvchi + matnning boshi),
  ostida «Savatdagi so'zlar» — so'z yorliqlari, takrorlansa soni bilan («yuboring ×2»).
- **1-bosqich — saralash.** Xabarlar (shu tartibda; yuboruvchi — ism emas, chat nomi; raqam yashirilgan):
  | № | Yuboruvchi | Xabar | Savat | Natija qatori (to'g'ri — «✓ …», xato — «✗ Aslida …: …») |
  |---|---|---|---|---|
  | 1 | +998 ** *** 41 17 | Tabriklaymiz! Siz sovg'a yutdingiz. Linkni bosing | Spam | Notanish raqam, «yutdingiz» va link — aldov. |
  | 2 | 7-«B» sinf | Ertaga matematikadan nazorat bor | Oddiy | Sinf chatidagi oddiy xabar. |
  | 3 | Futbol jamoasi | Kechqurun stadionda futbol o'ynaymiz | Oddiy | Do'stlar futbolga chaqiryapti. |
  | 4 | O'yin sovg'alari | Faqat bugun: o'yinda bepul olmos | Spam | «Bepul olmos» va'dasi — aldov. |
  | 5 | 7-«B» sinf | Uy vazifasini kim yubora oladi? | Oddiy | Sinfdosh uy vazifasini so'rayapti. |
  | 6 | +998 ** *** 03 52 | Kartangiz bloklandi. SMS kodni yuboring | Spam | SMS kodni so'rash — aldov. |
  | 7 | Noma'lum kanal | Bu xabarni 10 ta do'stingizga yuboring | Spam | Xabarni tarqatishni so'raydi — spam. |
  | 8 | Do'stingiz | Yangi o'yin chiqdi, kirasanmi? | Oddiy | Do'stingiz o'yinga chaqiryapti. |
  - **Harakat → Vizual o'zgarish:** **Spam** yoki **Oddiy** bosiladi → xabar telefondan o'sha savatga uchadi (≈0,65 s), «Savatdagi so'zlar»ga uning so'zlari qo'shiladi (yangi yorliq bir lahza yonadi),
    telefon ostida natija qatori (jadvaldagi). Xato javobda xabar baribir to'g'ri savatga tushadi, qizil belgi bilan: «✗ Aslida spam: notanish raqam, «yutdingiz» va link — aldov.» Keyingi xabar telefonga pastdan kiradi.
- **2-bosqich — AI taxmini** (8/8 dan keyin o'zi boshlanadi, tugma yo'q): telefonga 3 ta yangi xabar keladi — ular savatlarda yo'q, AI ularni ko'rmagan. AI har xabarni so'zma-so'z o'qiydi:
  har so'z rangli yorliqqa aylanadi — qizil (Spam savatida ko'proq uchragan), yashil (Oddiy savatida ko'proq), kulrang (ikki savatda teng yoki savatlarda yo'q); xabar ustida AI yorlig'i.
  | № | Yuboruvchi | Yangi xabar | AI yorlig'i | Ostida |
  |---|---|---|---|---|
  | 9 | +998 ** *** 77 08 | Kechqurun bepul olmos beramiz, linkni bosing | Spam 80% | 5 ta so'zdan 4 tasi — Spam savati tomonda. |
  | 10 | 7-«B» sinf | Ertaga nazorat, uy vazifasini yuboring | Oddiy 80% | 5 ta so'zdan 4 tasi — Oddiy savati tomonda. |
  | 11 | Do'stingiz | Bugun kechqurun futbol yoki yangi o'yin? | Oddiy 80% | 5 ta so'zdan 4 tasi — Oddiy savati tomonda. |
  - Telefon ostida bitta qator (AI qanday hisoblaydi): «AI har so'zni sanaydi: so'z qaysi savatda ko'proq uchragan bo'lsa, o'sha savatga ovoz beradi.»
  - («beramiz», «yoki» — savatlarda yo'q: kulrang, ovoz bermaydi.)
- **3-bosqich — AI'ni adashtiring.** Yorliq: «Endi AI'ni adashtiring: savatdagi bitta xabarni bosing — u boshqa savatga o'tadi.»
  - **Harakat → Vizual o'zgarish:** savatdagi xabar kartasi bosiladi → u ikkinchi savatga uchadi (qizil uzuq ramka bilan — «noto'g'ri savatda»), savat so'zlari qayta sanaladi,
    telefondagi 3 ta xabarning yorliqlari va so'z ranglari darhol yangilanadi + bitta qator sabab (so'zlar va foiz — haqiqiy hisobdan):
    - AI adashsa (xabar noto'g'ri savatga o'tsa) — o'sha xabar ustida qizil muhr «AI adashdi» va: «AI adashdi: «Ertaga nazorat, uy vazifasini yuboring» endi Spam 60%. «Ertaga», «nazorat» endi Spam savatida ko'proq.»
    - AI adashmasa: «AI hali to'g'ri: sinov xabarlarida bu xabardan faqat «yuboring» bor. Sinov xabarlariga o'xshash xabarni o'tkazing.»
      (umumiy so'z bo'lmasa: «AI hali to'g'ri: sinov xabarlarida bu xabarning so'zlari yo'q. Sinov xabarlariga o'xshash xabarni o'tkazing.»)
    - Ikkalasi «teng» bo'lib qolsa (bir necha o'tkazishdan keyin bo'lishi mumkin): yorliq «Teng» (kulrang) va «AI ikkilandi: so'zlar ikki savatda teng.» — bu ham «AI adashdi» deb sanaladi.
  - **Bitta xabar o'tkazilganda nima bo'ladi** (so'z sanagich, `node` bilan tekshirildi 30.11 — yuqoridagi 8 + 3 xabar):
    | O'tkazilgan xabar | Natija |
    |---|---|
    | 1 Spam → Oddiy | 9-xabar: Oddiy 60% — **adashdi** («linkni», «bosing») |
    | 2 Oddiy → Spam | 10-xabar: Spam 60% — **adashdi** («ertaga», «nazorat») |
    | 3 Oddiy → Spam | 11-xabar: Spam 60% — **adashdi** («kechqurun», «futbol»); 9-xabar: Spam 100% |
    | 4 Spam → Oddiy | 9-xabar: Oddiy 60% — **adashdi** («bepul», «olmos»); 11-xabar: Oddiy 100% |
    | 5 Oddiy → Spam | 10-xabar: Spam 60% — **adashdi** («uy», «vazifasini») |
    | 6 Spam → Oddiy | adashmadi — 10-xabar: Oddiy 100% («yuboring» endi ikki savatda teng) |
    | 7 Spam → Oddiy | adashmadi — 10-xabar: Oddiy 100% («yuboring» endi ikki savatda teng) |
    | 8 Oddiy → Spam | 11-xabar: Spam 60% — **adashdi** («yangi», «o'yin») |
    Bitta o'tkazishda 8 tadan 6 tasi AI'ni adashtiradi; ikkita o'tkazishda — 28 juftdan 26 tasi (adashtirmaydigan juftlar: 3 + 4, 6 + 7). O'tkazishlar yig'iladi — bola birinchisida adashtira olmasa, ikkinchisini tanlaydi.
- **4-bosqich — tuzatish** (AI birinchi marta adashgach): yorliq «Endi tuzating: qizil ramkali xabarni bosib, joyiga qaytaring.»
  - **Harakat → Vizual o'zgarish:** qizil ramkali xabar bosiladi → joyiga qaytadi, AI yorliqlarni qaytadan hisoblaydi; hammasi joyida bo'lsa: «Misollar to'g'ri — AI uchala xabarni yana to'g'ri topdi.» (yorliqlar 80% ga qaytadi)
- Tugagach (chap ustunda, joylashuv sakramaydi): «Saralash: 8 tadan N tasi to'g'ri · AI'ni K ta xabar bilan adashtirdingiz.» (xatosiz: «Saralash: hammasi to'g'ri · …»)
- Xulosa: AI misollardan o'rganadi: misol to'g'ri bo'lsa — to'g'ri topadi, misol xato bo'lsa — o'zi ham adashadi. (103)
- **Coin:** `s2-saralash` — 8 ta xabar saralandi · `s2-adashtir` — AI ataylab adashtirildi va misollar tuzatildi.
- Tugma (pastki): Xabarlarni saralang (N/8) → AI'ni adashtiring → Xatoni tuzating → Davom etish

## 3 · Misol yig'ish  ← QTushuncha (to'plash; kamera yoki chizish)
Nima uchun: AI'ning hamma bilimi shu ekranda yig'iladi — bola ko'p va har xil misol berishni o'z qo'li bilan qiladi.
- 10 daqiqa · bola o'zi
- Eyebrow: O'rgatish · misol yig'ish
- Sarlavha: kamera — **Har ishoradan kamida 20 ta surat yig'ing** (40) · chizish — **Har shakldan kamida 6 ta chizma chizing** (39)
- Mentor: kamera — «Tugmani bosib turing — kamera har soniyada 10 ta surat oladi. Qo'lingizni sekin qimirlating: yaqin va uzoq, chap va o'ng qo'l.»
  chizish — «Shaklni tanlang, chizing va «Qo'shish»ni bosing. Har safar boshqacha chizing: katta va kichik, tekis va qiyshiq.»
- **Maket (kamera):** chapda Kamera oynasi; o'ngda AI paneli — uch qator: belgi (musht · ikki barmoq · ochiq kaft), nomi, «N ta surat», chiziq «N/20», oxirgi 5 ta surat kichik;
  qator oxirida tugma **Bosib turing** va kichik **Tozalash**. Panel tepasida AI holati (kichik qator): «AI yuklanmoqda…» → «AI tayyor».
  Kamera ostida (maket tashqarisida): «Suratlar hech qayerga yuborilmaydi: ular faqat shu sahifada, sahifa yopilsa o'chadi.»
- **Maket (chizish):** chapda Chizish oynasi, tepasida uchta tanlov tugmasi — **Doira** · **Uchburchak** · **Yulduz** (har birida chizilgan belgisi), pastda **Qo'shish** va **Tozalash**.
  O'ngda AI paneli — uch qator: «N ta chizma», chiziq «N/6», oxirgi 5 ta chizma kichik.
- **Harakat → Vizual o'zgarish (kamera):**
  - **Bosib turing** bosib turiladi → kamera ramkasi qizil yonadi, har 0,1 soniyada kadr AI panelidagi qatorga kichik surat bo'lib uchadi, hisob o'sadi; qo'yib yuborilsa — to'xtaydi.
  - tur 20 ga yetganda — o'sha qatorda bitta qator sabab: «Qaychi: 20 ta surat — AI'ga yetadi. Har xil bo'lsa, u yaxshiroq taniydi.»
  - tur 60 ga yetganda — yozish to'xtaydi: «Qaychi: 60 ta surat — yetarli.»
  - **Tozalash** → qator suratlari o'chadi, hisob 0: «Qaychi suratlari o'chirildi — qaytadan yig'ing.»
- **Harakat → Vizual o'zgarish (chizish):**
  - shakl tugmasi tanlanadi (sanog'i 6 dan kam birinchi tur o'zi tanlangan bo'ladi) → chiziladi → **Qo'shish** → chizma o'sha tur qatoriga uchadi, oyna tozalanadi, hisob o'sadi.
  - bo'sh oynada **Qo'shish**: «Avval shaklni chizing.»
  - tur 6 ga yetganda: «Yulduz: 6 ta chizma — AI'ga yetadi. Har xil bo'lsa, u yaxshiroq taniydi.»
- AI yuklanmadi (dars davomida bilinsa): AI paneli o'rnida «AI yuklanmadi — internet yo'q yoki juda sekin. Chizish rejimida davom etamiz: suratlar o'chadi, shakllarni yangidan chizasiz.» va chizish rejimi o'zi ochiladi.
- Tugagach (uchala tur ≥ 20, chizishda ≥ 6): AI pufagi «Misollar tayyor: Tosh 24 · Qaychi 31 · Qog'oz 22.» (sonlar — haqiqiy)
- Xulosa: Misollar tayyor. Ular qancha ko'p va har xil bo'lsa, AI shuncha yaxshi taniydi. (79)
- **Coin:** `s3-misollar` — uchala turda kamida 20 ta surat (chizishda — 6 ta chizma).
- Tugma (pastki): Misollarni yig'ing (N/3) → Davom etish

## 4 · O'rgatish va sinash  ← QTushuncha (o'rgatish → jonli taxmin → topshiriq)
Nima uchun: AI haqiqatan o'rganadi va bola uni o'zi sinaydi; foiz nimaligi — «eng o'xshash 10 ta surat» — ko'z bilan ko'rinadi.
- 8 daqiqa · bola o'zi
- Eyebrow: O'rgatish · sinash
- Sarlavha: kamera — **AI'ni o'rgating va 3 ta ishorani toptiring** (42) · chizish — **AI'ni o'rgating va 3 ta shaklni toptiring** (41)
- Mentor: ««O'rgatish»ni bosing: AI har suratdan belgilarni oladi va eslab qoladi. Keyin ishoralarni bittadan ko'rsating — AI har lahzada taxmin qiladi.»
  (chizishda: «…har chizmadan… Keyin shakllarni bittadan chizing — qalamni ko'targaningizda AI taxmin qiladi.»)
- **Maket:** Kamera oynasi + AI paneli. Panel tepasida tugma **O'rgatish**; har qator ostida foiz chizig'i (hali bo'sh). Panel ostida topshiriq qatori — uchta katakcha: «1 · Tosh» · «2 · Qaychi» · «3 · Qog'oz» (navbatdagisi ramkada).
- **Harakat → Vizual o'zgarish:**
  - **O'rgatish** → jarayon chizig'i oxirigacha o'sadi — har surat haqiqatan qayta ishlanadi: «Suratlar o'rganilmoqda: 40/77» → «AI tayyor: 77 ta surat». Sabab qatori: «AI har suratdan belgilarni oldi va eslab qoldi.»
  - ishora ko'rsatiladi → foiz chiziqlari darhol o'zgaradi (soniyasiga ≈8 marta), eng kattasi qalin; pufak «Bu — Qaychi (90%)». Birinchi taxminda bir marta, chiziqlar ostida:
    «Foiz — eng o'xshash 10 ta suratdan nechtasi shu ishora: 9 tasi qaychi bo'lsa — 90%.» (chizishda: «…5 ta chizmadan…: 3 tasi doira bo'lsa — 60%.»)
  - navbatdagi ishora 1 soniya davomida 70% va undan yuqori tursa → katakcha yashil «✓ Tosh 90%» + sabab «Tanidi: eng o'xshash 10 ta suratdan 9 tasi — tosh.»; keyingi katakcha yonadi.
    (chizishda: qalam ko'tarilgach 0,6 soniyada taxmin, tugma yo'q; 60% va undan yuqori — ✓.)
  - 15 soniyada tanilmasa (chizishda — 3 urinishda): «AI qog'ozni tanimayapti — ko'proq «Tosh» deyapti. Qog'ozga yana surat qo'shing.» va o'sha qatorda **Bosib turing**;
    yangi suratlar darhol o'rganiladi: «Qog'oz: 22 → 35 ta surat. Yana ko'rsating.» (chizishda: «Yulduzga yana chizma qo'shing.» va **Qo'shish**)
- Suratlar yo'q (sahifa yangilangan, xotira o'chgan): AI paneli o'rnida «Suratlar o'chgan — sahifa yangilandi. Shu yerda qaytadan yig'ing:» va 3-ekrandagi uch qator (**Bosib turing**).
- Tugagach: pufak «AI uchala ishorani tanidi.» (chizish: «…shaklni…»)
- Xulosa: AI yangi kadrni o'zi ko'rgan suratlar bilan solishtiradi va eng o'xshash turni aytadi. (86)
- **Coin:** `s4-tanidi` — uchala ishora (shakl) ketma-ket tanildi.
- Tugma (pastki): Avval «O'rgatish»ni bosing → Ishoralarni toptiring (N/3) → Davom etish

## 5 · 1-savol  ← QTest
- 2 daqiqa · bola o'zi
- Eyebrow: Mashq · 1-savol · To'g'ri javobni tanlang
- Savol: **AI qog'ozni «Tosh» deyapti. Nima qilasiz?**
- Rasm (savol yonida): kichik AI paneli — kamerada ochiq kaft, chiziqlar: Tosh 60% (qalin) · Qog'oz 30% · Qaychi 10%; ostida «Namuna». (Chizish rejimida ham shu rasm — savol hammaga bir xil.)
- Variantlar:
  - A · «Tosh» suratlarini o'chirib tashlayman
  - B · «Qog'oz»ga har xil suratlar qo'shaman ✔
  - C · Kamerani boshqa tomonga burib qo'yaman
  - D · Sahifani yopib, qayta ochib ko'raman
- Variantlar bir qolipda («…aman»), uzunligi 37 · 37 · 37 · 35; «surat» — A va B da.
- To'g'ri izohi: Qog'oz misollari ko'paysa, AI uni ko'proq holatda taniydi.
- Xato izohlari: A — Tosh suratlarisiz AI toshni ham tanimay qoladi. (46) · C — Kamera burilsa ham, AI'dagi misollar o'sha-o'sha. (46) · D — Sahifa yopilsa, suratlar o'chadi — AI hammasini unutadi. (54)
- **Maket:** test qolipi (QTest) — chapda savol va rasm, o'ngda 4 variant; ostida «Qisqa takrorlash» tugmasi (1-oyna, pastda).
- **Harakat → Vizual o'zgarish:** variant bosiladi → to'g'ri bo'lsa yashil va to'g'ri izohi; xato bo'lsa qizil, to'g'ri variant yashil ochiladi va xato izohi (shu variantniki). Rasmdagi chiziqlar o'zgarmaydi.
- **Coin:** `s5-savol` — birinchi urinishda to'g'ri javob.

## 6 · AI'ni aldang  ← QTushuncha (fikr → sinash → natija; keyin yangi tur)
Nima uchun: «AI nega adashadi» — bola AI chegarasini o'zi topadi: AI faqat o'zi bilgan turlardan tanlaydi; yangi tur qo'shib, xatoni o'zi tuzatadi.
- 8 daqiqa · bola o'zi
- Eyebrow: Sinash · AI'ni aldash
- Sarlavha: **AI'ni aldab ko'ring: u qachon adashadi?** (39)
- Mentor: Har sinovdan oldin tanlang: AI taniydimi yoki adashadimi. Keyin 3 soniya ichida kameraga ko'rsating. (chizishda: «Keyin oynaga chizing.»)
- **Maket:** Kamera oynasi + AI paneli. Chapda karta «Sinov · N/4»: tepasida kichik chizilgan sahna (masalan, kadr chetidan chiqib ketayotgan qo'l), ostida topshiriq matni,
  savol «Sizningcha, AI taniydimi?» va ikki tugma **Taniydi** · **Adashadi**. Karta ostida natijalar jadvali — 4 qator, ustunlar: Sinov · Siz · AI · Natija (bo'sh katakda «—»).
- Kartalar (kamera):
  | № | Nomi | Topshiriq | To'g'ri tur |
  |---|---|---|---|
  | 1 | Qo'lni kadrdan oling | Qo'lingizni kameradan butunlay oling: kadrda faqat fon qolsin. | yo'q — AI bilgan turlarda bo'sh kadr yo'q |
  | 2 | Boshqa qo'l | Qaychini boshqa qo'lingiz bilan ko'rsating. | Qaychi |
  | 3 | Uzoqlashing | Kameradan 2 qadam orqaga o'ting va toshni ko'rsating. | Tosh |
  | 4 | Kitob | Kameraga kitob ko'rsating. | yo'q — AI kitobni bilmaydi |
- Kartalar (chizish):
  | № | Nomi | Topshiriq | To'g'ri tur |
  |---|---|---|---|
  | 1 | Chiziq | Bitta to'g'ri chiziq chizing. | yo'q |
  | 2 | Boshqa qo'l | Doirani boshqa qo'lingiz bilan chizing. | Doira |
  | 3 | Juda kichik | Uchburchakni juda kichik qilib chizing. | Uchburchak |
  | 4 | Kvadrat | Kvadrat chizing. | yo'q |
- **Harakat → Vizual o'zgarish:** **Taniydi** yoki **Adashadi** tanlanadi → kamera oynasida 3-2-1 (katta oq raqam), 0 da kadr olinadi (ramka bir lahza oq chaqnaydi) →
  AI pufagida natija «Bu — Qog'oz (80%)», jadval qatori yoziladi: «Kitob · Siz: Adashadi ✓ · AI: Qog'oz 80% · adashdi» (bola fikri natijaga mos bo'lsa — «Siz» katagida ✓), kartada bitta qator sabab:
  - 1-karta (har doim adashdi): «AI baribir «{tur}» dedi: u faqat 3 turni biladi — bo'sh kadrni ham ulardan biriga o'xshatdi.»
  - 2-karta: tanidi — «Tanidi: qo'l boshqa, lekin ikki barmoq ochiq — misollarga o'xshash.» · adashdi — «Adashdi: AI bu qo'lni misollarda deyarli ko'rmagan.»
  - 3-karta: tanidi — «Tanidi: uzoqdan ham qo'l shakli misollarga o'xshadi.» · adashdi — «Adashdi: uzoqda qo'l kichik, kadrda ko'proq fon.»
  - 4-karta (har doim adashdi): «AI «{tur}» dedi: u kitobni bilmaydi va eng o'xshash turni tanladi.»
  - chizishda: 1 — «AI baribir «{tur}» dedi: u faqat 3 shaklni biladi — chiziqni ham ulardan biriga o'xshatdi.» · 2 — tanidi «Tanidi: chizma boshqacha, lekin baribir doiraga o'xshash.» /
    adashdi «Adashdi: bu qo'l bilan chizilgan doira misollarga o'xshamadi.» · 3 — tanidi «Tanidi: AI chizmani bir xil o'lchamga keltirib solishtiradi.» /
    adashdi «Adashdi: kichik chizma kattalashtirilganda chiziqlari qalinlashib ketdi.» · 4 — «AI «{tur}» dedi: u kvadratni bilmaydi va eng o'xshash shaklni tanladi.»
  - `{tur}` — AI aytgan haqiqiy tur; foiz — haqiqiy. Chizishda 3-2-1 yo'q: tanlovdan keyin bola chizadi, qalam ko'tarilgach AI taxmin qiladi.
- **2-qism — yangi tur** (4 sinovdan keyin, karta o'rnida, joylashuv sakramaydi):
  - Qator: «4 sinovdan N tasida AI adashdi. Bo'sh kadrda u baribir «{tur}» dedi — «Hech narsa» degan turni bilmaydi.»
  - AI panelida 4-qator ochiladi: bo'sh ramka belgisi, **Hech narsa** · 0 ta surat · **Bosib turing**; yo'riq: «Qo'lingizni oling va faqat fonni ko'rsating: 20 ta surat.»
  - **Harakat → Vizual o'zgarish:** bosib turiladi → suratlar 4-qatorga tushadi; 20 ga yetganda AI o'zi yangilanadi — pufak «AI yangilandi: 4 tur» → 1-karta qayta ochiladi: «Endi qo'lni yana kadrdan oling.» →
    3-2-1 → «Hech narsa 90%» ✓ va «Endi tanidi: bo'sh kadr ham misol bilan o'rgatildi.» Hali boshqa tur desa: «Hali «{tur}» deyapti — «Hech narsa»ga boshqa joydan ham surat qo'shing.»
  - chizishda: 4-qator **Boshqa** · 0 ta chizma; yo'riq «AI bilmagan shakllar uchun yangi tur. Unga 6 ta har xil chizma qo'shing: chiziq, kvadrat, harf.» → 6 ga yetgach AI yangilanadi →
    4-karta qayta: «Endi yana kvadrat chizing.» → «Boshqa 80%» ✓ va «Endi tanidi: AI bilmagan shakllar ham misol bilan o'rgatildi.»
- Xulosa: AI faqat o'zi bilgan turlardan tanlaydi. Yangi narsani tanishi uchun unga yangi tur va misollar kerak. (102)
- **Coin:** `s6-aldash` — 4 ta sinov o'tkazildi · `s6-yangi-tur` — yangi tur bilan bo'sh kadr («Hech narsa») yoki kvadrat («Boshqa») tanildi.
- Tugma (pastki): Sinovlarni o'tkazing (N/4) → Yangi tur qo'shing → Davom etish

## 7 · Tosh, qaychi, qog'oz  ← QTushuncha (o'yin)
Nima uchun: darsning eng qiziq joyi — bola o'zi o'rgatgan AI bilan o'ynaydi; har raundda AI uning ishorasini haqiqatan o'qiydi.
- 10 daqiqa · bola o'zi
- Eyebrow: O'yin · o'z AI'ingiz bilan
- Sarlavha: **AI'ingiz bilan kompyuterga qarshi o'ynang** (41)
- Mentor: Ishorangizni o'zingiz o'rgatgan AI o'qiydi, kompyuter esa tasodifiy tanlaydi. 5 ochkoga birinchi yetgan yutadi.
- **Maket:** tepada o'yin tablosi: «SIZ 3 : 2 KOMPYUTER», har tomonda 5 ta ochko chirog'i (olingani sariq yonadi). Ostida ikki maydon yonma-yon:
  chapda Kamera oynasi (sizning yurishingiz), o'ngda «Kompyuter» kartasi (yopiq — orqasida «?» naqshi; ochilganda chizilgan qo'l belgisi). Ikki maydon orasida katta hisob 3-2-1.
  Tablo ostida qoidalar qatori: «Tosh qaychini sindiradi · qaychi qog'ozni kesadi · qog'oz toshni o'raydi.»
  Chizishda chapda Chizish oynasi va qoidalar ostida: «Doira — tosh · uchburchak — qaychi · yulduz — qog'oz».
- **Harakat → Vizual o'zgarish:**
  - **Raundni boshlash** → kamera oynasida 3-2-1; 0 da AI oxirgi 0,5 soniyadagi taxminlarni oladi; kompyuter kartasi ochiladi; o'rtada natija qatori:
    «Siz: Qaychi (AI o'qidi, 90%) · Kompyuter: Qog'oz — qaychi qog'ozni kesadi, ochko sizga.» Tablodagi chiroq yonadi.
  - kompyuter yutsa: «Siz: Tosh (AI o'qidi, 80%) · Kompyuter: Qog'oz — qog'oz toshni o'raydi, ochko kompyuterga.»
  - durang: «Ikkalangiz ham tosh — durang, raund qayta.» (tur — haqiqiy: «…ham qog'oz…»)
  - AI aniq o'qimasa (eng kattasi 50% dan kam yoki «Hech narsa»): «AI ishorani aniq o'qiy olmadi — raund qayta. Qo'lingizni kameraga yaqinroq ko'rsating.»
  - natija ostida ikkinchi darajali tugma **AI meni noto'g'ri o'qidi** (keyingi raundgacha) → raund bekor, ochko qaytadi: «Raund bekor. AI xatosi kartangizga yoziladi: 1.»
  - chizishda: shakl chiziladi → **Yurish** → AI o'qiydi → natija xuddi shunday («Siz: Uchburchak — qaychi (AI o'qidi, 80%) · …»). Bo'sh oynada **Yurish**: «Avval shaklni chizing.»
  - 5 ochko: tablo yonadi — «Siz yutdingiz — 5:3» yoki «Kompyuter yutdi — 3:5»; ostida **Qayta o'ynash** (ixtiyoriy). Natija kartaga yoziladi (birinchi tugagan o'yin).
  - O'yin tugagach tablo ostida qator: «Hisobingizni ustozga ayting: kompyuterni eng katta farq bilan yutgan 3 kishi «Sinf doskasi»ga yoziladi.» va `SinfDoskasi` (komponent, `kalit: 'oyin'`; natija — hisob, masalan «5:1»).
- Xulosa (o'yin tugagach): O'yinni siz o'rgatgan AI o'ynadi: u har raundda ishorangizni misollar bilan solishtirdi. (88)
- **Coin:** `s7-oyin` — o'yin 5 ochkogacha tugadi (yutish shart emas).
- Tugma (pastki): O'yinni oxirigacha o'ynang (3:2) → Davom etish

## 8 · 2-savol  ← QTest
- 2 daqiqa · bola o'zi
- Eyebrow: Mashq · 2-savol · To'g'ri javobni tanlang
- Savol: **Do'stingizning AI'i kitobni «Qog'oz» dedi. Sabab nima?**
- Rasm (savol yonida): kichik AI paneli — kamerada kitob, chiziqlar: Qog'oz 70% (qalin) · Tosh 20% · Qaychi 10%; ostida «Namuna».
- Variantlar:
  - A · Kitob ham qog'ozdan yasalgani uchun
  - B · Kitob kameraga yaqin turgani uchun
  - C · Kitob degan turni bilmagani uchun ✔
  - D · Qog'oz misollari ko'p bo'lgani uchun
- Variantlar bir qolipda («…gani uchun»), uzunligi 35 · 34 · 33 · 35; «kitob» — A, B, C da.
- To'g'ri izohi: AI faqat o'zi bilgan 3 turdan tanlaydi — kitobga eng o'xshashi qog'oz chiqdi.
- Xato izohlari: A — AI material bilmaydi — u faqat suratni solishtiradi. (49) · B — Masofa sabab emas — AI kitobni hech ko'rmagan. (43) · D — Misollar soni sabab emas — AI'ning turlariga qarang. (51)
- **Maket:** test qolipi (QTest) — chapda savol va rasm, o'ngda 4 variant; ostida «Qisqa takrorlash» tugmasi (2-oyna, pastda).
- **Harakat → Vizual o'zgarish:** variant bosiladi → to'g'ri bo'lsa yashil va to'g'ri izohi; xato bo'lsa qizil, to'g'ri variant yashil ochiladi va xato izohi (shu variantniki).
- **Coin:** `s8-savol` — birinchi urinishda to'g'ri javob.

## 9 · CoddyCamp  ← `CoddyCampBlok` (toplam: 'hakaton')
Nima uchun: ustoz o'zini tanishtiradi va CoddyCamp hayotini ko'rsatadi; bola coin do'konida bugungi vazifalari sonini ko'radi.
- 8 daqiqa · ustoz
- Eyebrow: CoddyCamp
- Sarlavha: **CoddyCamp: ustoz, darslar, coin va tadbirlar** (44)
- Mentor: Ustoz o'zi haqida gapirib beradi — siz ham bitta savol bering. Coin do'konida bugungi vazifalaringiz soni ham chiqadi.
- **Maket:** komponent `CoddyCampBlok` (toplam: 'hakaton'; bugungi vazifalar — `useCoin` soni) — 4 bo'lak: ustoz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar (INHA Kids Hackathon suratlari). Matni — ASOS 6-bo'limda, bu yerda qayta yozilmaydi.
- **Harakat → Vizual o'zgarish:** komponentniki — bo'lak bosiladi → ochiladi; sovg'a bosiladi → ramka va narxi; surat bosiladi → kattalashadi.
- Coin: yo'q.
- Tugma: Davom etish

## 10 · AI qayerda ishlaydi? (IT olami)  ← QTushuncha (topish) + `MaoshTaxmin`
Nima uchun: bola bugun qilgan ishni o'z telefonidagi ilovalarda topadi — AI uzoqdagi narsa emas; keyin bu ishning bozordagi qiymatini o'zi chamalab ko'radi.
- 8 daqiqa · bola o'zi
- Eyebrow: IT olami · AI telefonda
- Sarlavha: **Telefoningizda AI qayerda ishlaydi?** (35)
- Mentor: AI siz har kuni ochadigan ilovalarda ham bor. Har ishni qiladigan ilovani toping — u telefonda ochiladi.
- **Maket:** telefon — uy ekrani: ko'k-binafsha fon, holat qatori, 6 ilova belgisi (3 × 2 to'r, yumaloq burchakli kvadrat, ostida nomi): **Kamera** (obyektiv) · **Yuz bilan qulf** (qavslar ichida yuz chizig'i) ·
  **Tarjimon** (ikki harfli pufak) · **Video** (o'ynatish uchburchagi) · **Pochta** (konvert) · **Klaviatura** (tugmachalar). Brend nomi yo'q. Telefon ostida (maket tashqarisida): «Ilova ichidagi sahnalar — namuna.»
  Telefon yonida karta «Ish · N/6»: ish matni va savol «Bu ishni qaysi ilovada AI qiladi?»
- Ishlar (shu tartibda) → to'g'ri ilova → ilova ichidagi sahna → kartada 1–2 gap:
  | № | Ish | Ilova | Sahna (telefonda) | Gap |
  |---|---|---|---|---|
  | 1 | Yuzingizga qarab telefonni ochadi | Yuz bilan qulf | qulf ekrani: ramkada yuz chizig'i, qulf belgisi ochiladi, «Ochildi» | Sozlashda telefon yuzingizni ko'p marta ko'rib oladi. Keyin har safar yangi kadrni o'sha misollar bilan solishtiradi. |
  | 2 | Aldov xatlarni alohida papkaga ajratadi | Pochta | xatlar ro'yxati, chapda «Kiruvchi» va «Spam» papkalari; bitta xat «Spam»ga sirg'aladi | Pochta ham xat so'zlariga qarab spamni ajratadi. Siz 8 ta xabar bilan qilgan ishni u juda ko'p xat bilan qiladi. |
  | 3 | Yozayotganingizda keyingi so'zni taklif qiladi | Klaviatura | chat, yozuv joyida «Ertaga maktabda», klaviatura ustida bir qatorda 3 taklif: ko'rishamiz · **nazorat** · futbol | Klaviatura ko'p yozilgan gaplardan keyingi so'zni taxmin qiladi. Siz ko'p yozadigan so'zlarni ham eslab qoladi. |
  | 4 | Kameradagi yozuvni boshqa tilga o'giradi | Tarjimon | kamera ko'rinishida ko'cha belgisi «EXIT», ustida «CHIQISH» | Tarjimon avval suratdagi harflarni taniydi. Keyin matnni boshqa tilga o'giradi. |
  | 5 | Suratda fonni xiralashtiradi | Kamera | tepada «Portret»; futbol to'pi aniq, orqadagi stadion xira | Kamera suratdagi asosiy narsani topib, fondan ajratadi. Keyin faqat fonni xiralashtiradi. |
  | 6 | Ko'rgan videolaringizga qarab keyingisini tanlaydi | Video | «Siz uchun» ro'yxati: 3 ta futbol videosi muqovasi | Video ilovasi siz ko'rgan videolarga qarab keyingisini tanlaydi. Ko'p ko'rgan mavzuingizdagi videolar oldinga chiqadi. |
- **Harakat → Vizual o'zgarish:** ilova belgisi bosiladi →
  - to'g'ri: belgi kattalashib telefon ekranini egallaydi (ilova ochiladi, ≈0,4 s), sahna bir marta o'ynaydi; ish kartasida ✓ va jadvaldagi gap; keyingi ishga o'tilganda telefon uy ekraniga qaytadi.
  - noto'g'ri: belgi chayqaladi, kartada: ««Tarjimon» — tillar bilan ishlaydi. Bu boshqa ish — yana tanlang.»
    (qisqa izohlar: Kamera — surat oladi · Yuz bilan qulf — telefonni ochadi · Tarjimon — tillar bilan ishlaydi · Video — video ko'rsatadi · Pochta — xatlar bilan ishlaydi · Klaviatura — yozishga yordam beradi)
- 6/6 dan keyin (karta o'rnida): «Bu ilovalardagi AI ham misollardan o'rgangan — xuddi siz bugun o'rgatgandek.» → ostida kirish qatori «AI'li ilovalarni dasturchilar yasaydi. Ular qancha topadi?» va `MaoshTaxmin` (komponent, ASOS 6).
- Xulosa: Telefoningizdagi ko'p ilovada AI bor: u misollardan o'rganib, yuz, xat, so'z va suratni taniydi. (96)
- **Coin:** `s10-ilovalar` — 6 ta ilova topildi · `s10-maosh` — `MaoshTaxmin`da javob tekshirildi (komponent shu hodisani bersa — KOD).
- Tugma (pastki): Ilovalarni toping (N/6) → Davom etish

## 11 · Kurs yo'li  ← `KursYoli`
Nima uchun: bugungi ish kursning qayerida turishini ustoz ko'rsatadi.
- 5 daqiqa · ustoz
- Eyebrow: CoddyCamp · kurs yo'li
- Sarlavha: **Kursda nimalarni o'zingiz yasaysiz?** (35)
- Mentor: Ustoz yo'lni ko'rsatadi. AI bilan ishlash birinchi bekatdan — Foundation'dan boshlanadi.
- **Maket:** komponent `KursYoli` (ASOS 6; matni u yerda) — yo'l xaritasi, «Siz shu yerdasiz» — Foundation boshi. Tashqaridan yondiriladigan bekatlar (ASOS 0a): **Foundation** (AI bilan o'yin) va **Botlar va mobil ilova** (AI-agent) — bugungi AI ishi davom etadigan joylar.
- **Harakat → Vizual o'zgarish:** komponentniki — bekat bosiladi → 1 gaplik izoh.
- Coin: yo'q.
- Tugma: Davom etish

## 12 · Viktorina  ← arena (12 savol) + `SinfDoskasi`
Nima uchun: darsning musobaqasi — bola bugungi bilimini o'z ekranida tekshiradi, eng yaxshi natijalar sinf doskasiga yoziladi.
- 8 daqiqa · bola o'zi
- Eyebrow: Musobaqa · viktorina
- Sarlavha: **Viktorina: bugungi dars bo'yicha 12 savol** (41)
- Mentor: Har savolga javob bering — natijangiz o'z ekraningizda chiqadi. Eng yaxshi 3 natijani ustoz «Sinf doskasi»ga yozadi.
- **Maket:** arena (skeletdagi viktorina qolipi) — savol, 4 rangli variant (A · B · C · D), tepada «Savol · N/12» va o'z hisobi; tugagach «12 tadan N ta to'g'ri» va `SinfDoskasi` (komponent, `kalit: 'viktorina'`; «1–3-o'rinlarga sovg'a — ustoz e'lon qiladi»).
- Arena — 12 savol (pastda, «Viktorina»).
- **Harakat → Vizual o'zgarish:** variant bosiladi → yashil yoki qizil yonadi, to'g'risi ko'rsatiladi, hisob o'sadi, keyingi savol kiradi; oxirida natija va doska.
- **Coin:** `s12-viktorina` — 12 savolga javob berildi.
- Tugma (pastki): Savollarga javob bering (N/12) → Davom etish

## 13 · «Mening AI'im» kartasi  ← QNatija (karta + saqlash)
Nima uchun: uyga natija — bola o'zi o'rgatgan AI'ning kartasini saqlaydi va ota-onasiga ko'rsatadi.
- 5 daqiqa · bola o'zi
- Eyebrow: Uyga natija
- Sarlavha: **AI'ingiz kartasini rasm qilib saqlang** (37)
- Mentor: Kartada bugun AI'ingizga nima o'rgatganingiz yozilgan. Saqlang va ota-onangizga ko'rsating.
- **Maket — karta** (4:5, telefon ekraniga mos; to'q ko'k fon, oq matn, oltin chegara):
  - tepada: AI belgisi va **«Mening AI'im»**, ostida AI nomi (bola yozadi; bo'sh bo'lsa — qator yo'q)
  - «Biladigan turlari»: 4 ta kichik karta — chizilgan belgi, nomi, «N ta surat» (Tosh · Qaychi · Qog'oz · Hech narsa; chizishda — Doira · Uchburchak · Yulduz · Boshqa, «N ta chizma»)
  - «Jami: 97 ta surat»
  - «Eng qiyin ishora: Qog'oz — AI uni 12 soniyada tanidi» (4-ekrandagi eng uzoq tanilgan tur; chizishda — «Eng qiyin shakl: Yulduz — 3 urinishda tanidi»)
  - «Aldash sinovi: 4 tadan 2 tasida adashdi»
  - «Kompyuterga qarshi: 5:3» (+ «AI xatosi: 1» — 7-ekranda bosilgan bo'lsa)
  - «Sana: 30.11.2026» (qurilma sanasi)
  - pastda: CoddyCamp belgisi va «Sinov darsi · AI'ni o'zim o'rgataman»
  - Bo'lmagan qator kartaga chiqmaydi (masalan, o'yin o'ynalmagan bo'lsa).
- Maydon (karta ostida): «AI'ingiz nomi» — ipucha «Tosh-Bot», ≤ 20 belgi; ostida: «Ismingizni emas — AI'ingiz nomini yozing.»
- Ostida (karta tashqarisida): «Kartada suratlaringiz yo'q — ular faqat shu sahifada edi.» · «Kompyuterda bo'lsangiz, kartani telefoningiz bilan suratga oling va ota-onangizga ko'rsating.»
- **Harakat → Vizual o'zgarish:**
  - nom yoziladi → kartadagi nom darhol o'zgaradi.
  - **Rasm qilib saqlash** → karta bir lahza chaqnaydi, fayl yuklab olinadi; tugma o'rnida «✓ Saqlandi: mening-ai.png».
  - saqlab bo'lmasa: «Saqlab bo'lmadi — kartani telefoningiz bilan suratga oling.»
- AI o'rgatilmagan bo'lsa: karta namuna sonlar bilan, burchakda «Namuna» va ostida: «Bu — namuna. AI'ni o'rgatsangiz, shu yerda o'z kartangiz chiqadi.» (saqlash tugmasi yo'q)
- **Coin:** `s13-karta` — karta saqlandi.
- Tugma (pastki): Kartani saqlang → Davom etish

## 14 · Yakun  ← `SinovYakun`
Nima uchun: bola bugun nima qilganini o'z natijalari bilan ko'radi; keyingi qadam — kursga yozilish yoki boshqa sinov darslari.
- 4 daqiqa · ustoz
- `bugun` (3 qator, qalin fe'l bilan; sonlar — bolaning natijasidan; son bo'lmasa — sonsiz shakli):
  - **O'rgatdim** — AI'ga 3 ta ishorani 77 ta surat bilan (sonsiz: «AI'ga 3 ta ishorani suratlar bilan»; chizishda: «AI'ga 3 ta shaklni 21 ta chizma bilan»)
  - **Aldadim** — 4 sinovdan 2 tasida AI adashdi, keyin uni yangi tur bilan tuzatdim (sonsiz: «AI'ni ataylab adashtirib, keyin tuzatdim»)
  - **O'ynadim** — o'z AI'im bilan kompyuterga qarshi: 5:3 (sonsiz: «o'z AI'im bilan kompyuterga qarshi»)
- **Maket:** komponent `SinovYakun` (`bugun`, `lessonId: 'sinov-01-ai-v1'`) — «Bugun nima qildim» (shu 3 qator), vazifalar soni, boshqa 2 sinov darsi, kursga yozilish, «Ota-onangizga ko'rsating».
- **Harakat → Vizual o'zgarish:** komponentniki (boshqa sinov darsi kartasi bosiladi → o'sha dars haqida 1 gap).

---

## Qisqa takrorlash oynalari (har ballik test — 3 karta)
- **1 — Misol yetmasa** (1-savol): Misol — AI har turni siz ko'rsatgan suratlardan o'rganadi. · Har xil surat — yaqin va uzoq, chap va o'ng qo'l: AI ko'proq holatni taniydi. ·
  Adashsa — o'sha turga yangi suratlar qo'shasiz, AI darhol yangilanadi.
- **2 — AI faqat o'z turlarini biladi** (2-savol): Faqat o'z turlari — AI har kadrni o'zi bilgan turlardan biriga o'xshatadi. · Eng o'xshashi — kitob qog'ozga o'xshasa, AI «Qog'oz» deydi. ·
  Yangi tur — «Hech narsa» kabi tur qo'shsangiz, AI uni ham ajratadi.

## Viktorina (12 savol, to'g'ri javob A·B·C·D — 3/3/3/3)
1. AI ishorani tanishni qanday o'rganadi? — **A Siz ko'rsatgan suratlardan ✔** · B Internetdagi tayyor qoidadan · C Kameraning o'z sozlamasidan · D Telefondagi boshqa ilovadan
2. Spam saralagich so'zlarga qarab nimani sanaydi? — A Xabardagi harflarning sonini · **B Qaysi savatda ko'p uchraganini ✔** · C Xabar kelgan aniq soat va daqiqani · D Yuboruvchining nomidagi harflarni
3. Aldov xabarni «Oddiy» savatga qo'ysangiz, nima bo'ladi? — A AI xatoni o'zi topib, o'zi tuzatadi · B Spam savati butunlay o'chib qoladi · **C O'xshash aldovni o'tkazib yuboradi ✔** · D Natijada hech narsa o'zgarmaydi
4. AI «Qog'oz 90%» dedi. 90% nimani bildiradi? — A Kamera kadrni 90% aniqlikda olib berdi · B Hamma suratlaringizning 90% i — qog'oz · C AI javobni 9 soniyada topib berdi · **D O'xshash 10 suratdan 9 tasi qog'oz ✔**
5. Kadrda qo'l yo'q, lekin AI «Tosh» deyapti. Nega? — **A U faqat o'z turlaridan tanlaydi ✔** · B Kamera qo'lni yashirib qo'ydi · C Tosh eng oson ishora bo'lgani uchun · D AI buzilib, ishlamay qolgani uchun
6. AI bo'sh kadrni tanishi uchun nima qilasiz? — A Kamerani o'chirib, qayta yoqaman · **B «Hech narsa» turini qo'shaman ✔** · C Toshni ko'proq ko'rsatib turaman · D Qo'limni tezroq qimirlataman
7. Qaysi suratlar AI'ni yaxshiroq o'rgatadi? — A Bir xil burchakdan olinganlari · B Faqat yaqindan olingan suratlari · **C Har xil masofa va burchakdagilari ✔** · D Faqat bitta qo'l bilan olinganlari
8. Darsda kamera suratlari qayerda saqlanadi? — A Ustozning kompyuterida · B CoddyCamp'ning serverida · C Sinfning umumiy Telegram kanalida · **D Faqat shu sahifaning o'zida ✔**
9. Telefonda qaysi ilova spam xatlarni ajratadi? — **A Pochta ✔** · B Kamera · C Klaviatura · D Tarjimon
10. O'yinda kompyuter qanday yuradi? — A AI'ingizdan nusxa oladi · **B Tasodifiy tanlab yuradi ✔** · C Har safar qog'oz qo'yadi · D Ishorangizni kutib turadi
11. Qo'lni uzoqdan ko'rsatsangiz, AI nega adashishi mumkin? — A Uzoqda kamera o'chib qoladi · B Uzoqdagi narsa ko'rinmaydi · **C Qo'l kichik, fon ko'p ko'rinadi ✔** · D Uzoqda ishora boshqacha bo'ladi
12. Mushukni taniydigan AI uchun birinchi qadam qaysi? — A AI'ni o'sha zahotiyoq sinab ko'rish · B Kamerani yangisiga almashtirish · C Internetdan qoida ko'chirib olish · **D Mushukning ko'p suratini yig'ish ✔**
(Taqsimot: A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12.)

---

## Savollar
- **S01-1 · Model ajratadigan narsalar qanday ataladi?** «Sinf» bu darslarda sinfxona ma'nosida band («7-«B» sinf», «Sinf doskasi»).
  - A (tavsiya): **«tur»** — sodda o'zbekcha so'z, sinov darsida yangi inglizcha atama qo'shilmaydi: «AI 3 ta turni ajratadi», «Yangi tur: Hech narsa». «Turli» so'zi o'rniga «har xil» (bir o'zak — bir ma'no).
  - B: **«class»** (eski MD'dagi kabi, izohi bilan) — dasturchilar nutqiga yaqin, lekin sinov darsida Teachable Machine yo'q va bu so'z boshqa joyda ishlatilmaydi — bola uchun ortiqcha yangi so'z.
- **S01-2 · 2-ekrandagi AI qanday hisoblaydi?** ASOS 4-bo'limda «naive Bayes» deyilgan. Men so'z sanagichni (har so'z ko'proq uchragan savatga bitta ovoz beradi) tavsiya qilaman:
  - A (tavsiya): **so'z sanagich** — bolaga aytiladigan bitta gap («so'z qaysi savatda ko'proq uchragan bo'lsa, o'sha savatga ovoz beradi») aynan hisobning o'zi; har so'z rangi va «5 tadan 4 tasi» ekranda tekshiriladi;
    bitta xabarni o'tkazish 8 tadan 6 tasida AI'ni aniq adashtiradi (`node`: natija 80% → noto'g'ri tomonga 60%).
  - B: **naive Bayes** — haqiqiy spam filtrlarga yaqinroq, lekin foizni bitta gap bilan halol tushuntirib bo'lmaydi; shu 8 + 3 xabarda bitta o'tkazish ko'pincha AI'ni adashtirmaydi
    (sinovda 8 tadan 2 tasi, adashganda ham ko'pi 51–58%).
- **S01-3 · «Mening AI'im» kartasida kameradagi suratlar bo'lsinmi?**
  - A (tavsiya): **yo'q — chizilgan belgilar va sonlar.** Kadrga bolaning yuzi yoki sinfdoshlari tushishi mumkin; ASOS 2-bo'lim 15–16-bandlar ruhida karta faqat bola yozgan narsani olib ketadi. Chizish rejimida ham chizilgan belgilar.
  - B: har turdan bitta kichik surat — karta shaxsiyroq, lekin PNG tarqatilsa, surat ham ketadi.

## KOD
- **Fayl:** `src/sinov/AiOrgatSinov.jsx` — skelet Foundation darsidan `cp` (ASOS 3); `LESSON_META.lessonId = 'sinov-01-ai-v1'`, nom «AI'ni o'zim o'rgataman». 15 ekran (0–14), ballik — 5, 8 (+ arena 12).
  Kartochka, nishon, uyga vazifa — darvozalar ruxsat bersa olib tashlanadi (bo'lmasa minimal qoldiriladi, hisobotda aytiladi). `useLiveSession` jonli rejimi ishlatilmaydi — arena o'z ekranida, natija mahalliy.
  Umumiy: `import { CoinHamyon, useCoin, CoddyCampBlok, KursYoli, MaoshTaxmin, SinfDoskasi, SinovYakun, sinovAsosCss, RASM } from './SinovAsos.jsx'` — tahrir yo'q.
  `SinfDoskasi` ikki joyda: 7-ekran `kalit: 'oyin'`, 12-ekran `kalit: 'viktorina'` (ASOS 0a). `KursYoli` — yondiriladigan bekatlar: Foundation va «Botlar va mobil ilova» (prop nomi — `SinovAsos` dagidek).
- **Saqlash:** `ccSinov:sinov-01-ai-v1` — faqat holat va sonlar (rasm/surat YO'Q): `{ rejim: 'kamera'|'chizish', s0: {javob}, s2: {saralash: [8 × true|false], otkazildi: [id], tuzatildi}, s3: {soni: {tur: N}},
  s4: {tanildi: {tur: {soniya|urinish, foiz}}}, s6: {sinovlar: [{fikr, tur, foiz, natija}], yangiTur: bool}, s7: {siz, komp, aiXato, tugadi}, s13: {nom, saqlandi} }`. Coin — `useCoin('sinov-01-ai-v1')` (`ccSinovCoin:…`).
- **Coin vazifalari (14):** `s0-kirish` · `s2-saralash` · `s2-adashtir` · `s3-misollar` · `s4-tanidi` · `s5-savol` · `s6-aldash` · `s6-yangi-tur` · `s7-oyin` · `s8-savol` · `s10-ilovalar` · `s10-maosh` · `s12-viktorina` · `s13-karta`.
  `s10-maosh` — `MaoshTaxmin` «Tekshirish» hodisasini (masalan, `onTekshirildi`) bersa; bermasa — vazifa yo'q (13 ta), `SinovAsos`ga tegilmaydi. `s5`/`s8` — birinchi urinishda to'g'ri bo'lsa.
- **Kamera:** `navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 }, audio: false })` — faqat **Kamerani yoqish** bosilgandan keyin. Oqim dars darajasidagi bitta `ref` da
  (0–7-ekranlar bitta `<video>`ni qayta ishlatadi yoki oqimni ulaydi); `pagehide`/unmount — `track.stop()`. Xatolar: `NotAllowedError` → ruxsat yo'q · `NotFoundError`/`OverconstrainedError` → kamera topilmadi ·
  `NotReadableError` → band · `mediaDevices` yo'q (http) → kamera topilmadi. Video ko'zgudagidek (`scaleX(-1)`); kadr ham xuddi shu ko'rinishda olinadi (ikkalasi bir xil — KNN uchun farqi yo'q).
- **AI (kamera):** `@tensorflow/tfjs@4.22.0` + `@tensorflow-models/mobilenet@2.1.1` (jsdelivr, versiya qotirilgan), dars ochilishi bilan fonda yuklanadi; `mobilenet.load({ version: 1, alpha: 0.25 })`.
  Paket model vaznlarini `tfhub.dev` dan oladi (Kaggle'ga yo'naltiradi) — maktab tarmog'ida yopiq bo'lishi mumkin: vaznlarni QA saytiga qo'yib, `modelUrl` bilan yuklash sinaladi (birinchi qurishda o'lchanadi).
  20 soniyada yuklanmasa yoki xato bersa — chizish rejimi (0-ekran holati). Belgilar: `model.infer(kadr, true)` (embedding, `tf.tidy`), L2-normallangan vektor.
  - Misol yig'ish: kadr 112 × 112 (markazdan kvadrat kesim) `ImageData` sifatida saqlanadi (turga 60 tagacha) + 48 × 48 ko'rinish nusxasi; **O'rgatish** — har kadrdan embedding (haqiqiy jarayon chizig'i), keyin kadr tashlanadi.
    O'rgatilgandan keyin qo'shilgan suratlar darhol embedding qilinadi («AI yangilandi»).
  - **KNN** — o'z kodi (kutubxonasiz, chizish rejimi bilan bitta funksiya): kosinus o'xshashlik, `k = min(10, jami)`; foiz = eng o'xshash k tadan shu turga tegishlisi / k (haqiqiy son — matndagi «10 ta suratdan 9 tasi» shundan).
  - Jonli taxmin: `requestAnimationFrame` + ≈125 ms oraliq, sahifa yashirin bo'lsa to'xtaydi. «Tanildi» — ketma-ket 8 taxminda (≈1 s) maqsad tur ≥ 70%.
- **AI (chizish):** `<canvas>` 320 × 320 (telefonda eniga moslashadi), qalam 8 px; belgilar: chizma chegarasi (bounding box) kesiladi → 24 × 24 ga nisbati saqlanib markazga joylanadi → 1 px xiralik → 576 o'lchamli vektor, L2;
  bo'sh oyna — taxmin yo'q («Avval shaklni chizing»). `k = min(5, jami)`, «tanildi» ≥ 60%. Qalam ko'tarilgach 600 ms da taxmin.
- **2-ekran — so'z sanagich** (bitta sof funksiya, `node` sinovi bilan; ma'lumot — yuqoridagi jadvallar, aynan):
  - so'zlar: kichik harf → qiyshiq apostroflar (U+02BC, U+2019, U+2018) va backtik oddiy `'` ga → `[^a-z0-9' ]` belgilar bo'sh joyga → bo'sh joy bo'yicha bo'linadi → chetdagi `'` olinadi, bo'shlari tashlanadi.
  - savat sanog'i: har savatdagi xabarlar so'zlari (takror — har biri sanaladi). Har sinov so'zi: S > O → Spam ovozi, O > S → Oddiy ovozi, teng (shu jumladan 0 = 0) → ovozsiz (kulrang).
  - natija: ovozi ko'p savat; foiz = g'olib ovozlar / (Spam + Oddiy ovozlari); teng → «Teng» (AI adashdi deb sanaladi). Sinov skripti 8 ta bitta o'tkazishni va 28 juftni tekshiradi (6/8, 26/28 — yuqoridagi jadval).
  - sabab qatoridagi so'zlar — o'tkazilgan xabar bilan o'zgargan sinov xabari so'zlarining kesishmasi (bosh harf — matndagidek).
  - 1-bosqichda xato tanlov ma'lumotni buzmaydi (xabar to'g'ri savatga tushadi), shuning uchun 2-bosqich natijasi doim 80/80/80.
- **6-ekran:** sinov kadri — 0 dagi 0,3 s ichidagi 3 taxminning o'rtachasi; natija `tur === kutilgan` (1, 4-kartalarda kutilgan tur yo'q → doim «adashdi»). Yangi tur: `Hech narsa` (kamera, ≥ 20 surat) / `Boshqa` (chizish, ≥ 6 chizma);
  qo'shilgach KNN 4 tur bilan ishlaydi (7-ekranda «Hech narsa» o'qilsa — raund qayta).
- **7-ekran:** kompyuter yurishi `crypto.getRandomValues`; raund natijasi — oxirgi 0,5 s taxminlari ichida eng ko'p uchragan tur va uning o'rtacha foizi; < 50% yoki «Hech narsa» → raund qayta.
  **AI meni noto'g'ri o'qidi** — oxirgi raundni bekor qiladi (ochko qaytadi), `aiXato++`; faqat keyingi raund boshlanguncha.
- **13-ekran karta:** `<canvas>` 1080 × 1350 — chizilgan belgilar (SVG → `drawImage`), shriftlar yuklangach (`document.fonts.ready`); `canvas.toBlob` → `a[download="mening-ai.png"]`.
  Saqlab bo'lmasa (masalan, LMS ichidagi oynada yuklab olish yopiq) — xato qatori; telefonda rasm yangi oynada ham ochiladi (bosib turib saqlash). Nom: `"`, `<`, `>` va qator uzilishi olinadi, ≤ 20 belgi.
  «Eng qiyin ishora» — `s4.tanildi` ichida eng uzoq vaqt (chizishda — eng ko'p urinish); qator ma'lumotsiz bo'lsa chizilmaydi.
- **10-ekran:** ilova sahnalari — CSS + oddiy SVG (rasm emas, emoji emas), har biri ≈1,5 s animatsiya; reduced-motion — oxirgi kadr darhol.
- **Testlar:** 5-ekran ✔ B, 8-ekran ✔ C; arena `QUIZ_BANK` — 12 savol, `correctIdx` 0,1,2,3,0,1,2,3,0,1,2,3.
- **Chegaraviy holatlar:** sahifa yangilansa suratlar yo'qoladi (faqat sonlar saqlanadi) — 4, 6, 7-ekranlarda «Suratlar o'chgan…» qatori va shu joyda yig'ish; rejim almashsa (kamera → chizish) misollar va 4–7-ekran natijalari tozalanadi;
  ikki kamera — `facingMode: 'user'`; 390 px — kamera tepada, AI paneli ostida, tugmalar ≥ 40 px; reduced-motion — uchish va chaqnash yo'q; CSS shablon satrida backtik yo'q, bir qatorli funksiyada `//` izoh yo'q.
- **Darvozalar:** `npm run gates -- src/sinov/AiOrgatSinov.jsx` · `npm run lint:jsx` · `npm run lint:til` · 1280 × 800 va 390 × 844 da har ekran va har holat (kamera: soxta qurilma — Chrome `--use-fake-device-for-media-stream`;
  chizish; AI yuklanmagan; ruxsat yo'q; 2-ekranda har bosqich; 6-ekranda tanidi/adashdi; 7-ekranda yutish/yutqazish; 13-ekranda namuna va to'liq karta) — yig'ish va surat skripti `dars.mjs` (ASOS 3), og'ir ish `flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 …`.
