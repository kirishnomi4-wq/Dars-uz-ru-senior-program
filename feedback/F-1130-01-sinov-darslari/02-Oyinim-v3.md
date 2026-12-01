# Sinov darslari · 2-sinov darsi «O'yinimni o'zim o'zgartiraman» — MD v3

Fayl: `src/sinov/OyinimSinov.jsx` · lessonId `sinov-02-oyin-v1` · saqlash kaliti `ccCode:sinov-02-oyin-v1:ish` (✎ kod 30.11: `ccSinov:` preview-keys darvozasidan o'tmaydi) · coin `ccSinovCoin:sinov-02-oyin-v1` (SinovAsos useCoin) · 15 ekran · 90 daqiqa · o'zbekcha (ruscha — o'zbekchasi tasdiqlangach)
Fidbek: qator yoniga `>> …` yozing. Tasdiqlangach (GATE M) kod shu matndan quriladi. Kod hali yozilmagan.
Asos: `SINOV-ASOS.md` (F-1130-01) — 2-bo'lim qoidalari, 4-bo'lim 2-dars jadvali (15 ekran, tartib va mazmun), 5-bo'lim (IT olami), 6-bo'lim (umumiy komponentlar — matni u yerda, bu yerda qayta yozilmaydi), 7-bo'lim (faktlar).
O'yin: «Tanga ovchisi» — `src/0-Modull/namuna-oyin/tanga-ovchisi.uz.html` (Foundation namuna o'yini, tegilmaydi). Darsdagi har kod qatori, qator raqami va qiymat shu fayldan; har o'zgarishning oqibati o'yinning haqiqiy kodini node'da bajarib tekshirildi (pastda, A-8).

---

## A. Darsning tayanchi

1. **O'quvchi roli:** bu darsda o'quvchi o'yin egasi — tayyor o'yin kodida kerakli qatorni o'zi topadi, qiymatni o'zi o'zgartiradi va natijani darhol o'yinda ko'radi. Kodni yozish shart emas — o'qish va o'zgartirish yetadi.
2. **Sinov darsi qoidalari (ASOS 2):** dars mustaqil — oldingi darsga ishora yo'q; uyga vazifa, kartochkalar, nishonlar yo'q · 0-ekrandan bola o'zi o'ynaydi · har bosish — qaror + darhol oqibat + bitta qator sabab ·
   har bajarilgan vazifa sarlavhadagi hamyonga bitta coin belgisi qo'shadi (son yozilmaydi) · dars oxirida o'z o'yini telefonida ochiladi va «Ota-onangizga ko'rsating» deyiladi.
3. **Bugungi asosiy fikr:** «Kod — kompyuter aniq bajaradigan buyruqlar. Kerakli qatorni topsam, o'yinni o'zim o'zgartiraman.»
4. **Atamalar (bir ma'no — bir so'z):**
   | So'z | Ma'nosi darsda | Izoh |
   |---|---|---|
   | kod | kompyuter bajaradigan buyruqlar; bu o'yinda — 450 qator | 0-ekranda kod oynasi sarlavhasida «450 qator» |
   | qator | kodning bitta satri; raqami chapda | darsdagi raqamlar — `tanga-ovchisi.html` faylining haqiqiy raqamlari |
   | sozlama | o'yinning bitta xususiyatini belgilaydigan qiymat: nom, rang, tezlik, sakrash kuchi, tanga qiymati | 0-ekrandan («20–26-qatorlar — o'yin sozlamalari»); beshtasi QR linkka yoziladi |
   | sakrash kuchi · tezlik · tanga qiymati · tortishish · jon | prozada o'zbekcha; kodda `jumpPower` · `startSpeed` · `coinValue` · `gravity` · `startLives` | kod nomlari inglizcha (korpus 181) |
   | ochko | o'yindagi hisob | testdagi «ball» bilan aralashmaydi |
   | rang kodi | `#FF7A1A` — kompyuter rangni shunday yozadi | 3-ekranda, rang kvadratchasi bilan |
   | piksel · kadr | ekrandagi eng kichik nuqta (o'yin maydoni 640 × 360 piksel) · o'yin rasmining bitta yangilanishi (soniyasiga 60 marta, 113-qator izohi) | 2–3-ekranlar (o'lchagich, tezlik), 5-ekran sabablari |
   | link · QR kod | o'yin ochiladigan manzil va uni telefon kamerasi o'qiydigan rasm | korpus §LINK-MENU bo'yicha — «link» |
   | vazifa · coin | bajarilgan har vazifa — hamyonda bitta coin belgisi | 6-bo'lim `CoinHamyon` |
   | Sinf doskasi | ustoz proyektorda eng yaxshi 3 natijani yozadigan joy | «jonli», «hamma ekranida» deyilmaydi |
5. **Metafora — yo'q.** O'yin — darsning o'zi.
6. **Misol-ip:** bitta o'yin — «Tanga ovchisi»: qahramon yuguradi, toshdan sakrab o'tadi, tanga yig'adi. 0-ekranda — asl o'yin; 2–3-ekranlarda u o'quvchining o'yiniga aylanadi (nomi, rangi, tezligi, sakrashi, tanga qiymati);
   5-ekranda shu o'yin ataylab buziladi; 6-ekranda shu o'yinda rekord; 13-ekranda shu o'yin telefonda. Boshqa o'yin faqat 9-ekranda (IT olami — haqiqiy mashhur o'yinlar).
7. **Haqiqiy qatorlar (o'yin fayli, 450 qator):**
   | Qator | Kod | Darsda |
   |---|---|---|
   | 20 | `const playerName = "  zip ";` | qahramon ismi (o'zgartirilmaydi — ism-familiya maydoni yo'q, ASOS 2.15) |
   | 21 | `const gravity = 0.7;` | tortishish — 5-ekran |
   | 22 | `const jumpPower = 13;` | sakrash kuchi — 2, 3-ekran |
   | 23 | `const coinValue = 10;` | tanga qiymati — 3, 7-ekran |
   | 24 | `const startSpeed = 4;` | tezlik — 3, 4, 5-ekran |
   | 25 | `const startLives = 3;` | jon — 5-ekran |
   | 38 | `const hero = { x: 70, y: 260, size: 36, speedY: 0, lives: startLives, onGround: true };` | qahramon kattaligi — 5-ekran |
   | 315 | `ctx.fillStyle = "#FF7A1A";` (drawHero ichida) | qahramon tanasining rangi — 3-ekran. **Rang sozlamalar ichida emas, o'yinni chizadigan qismda.** Shu rang 377-qatorda «Boshlash» tugmasida ham bor — almashtirish faqat 315-qatorga tegadi |
   | 371 | `text("TANGA OVCHISI", 320, 106, 24, "#14213D", "center");` | o'yin nomi — boshlash kartochkasi sarlavhasi, 3-ekran |
   | 130 · 134–136 | `score = score + coinValue;` · `if (score >= level * 50 && speed < 9) {` … `speed = speed + 0.5;` | tanga ochkosi va har 50 ochkoda tezlashish — 3, 4, 7-ekran |
   | 446 | `canvas.addEventListener("pointerdown", press);` | telefonda sakrash — ekranga tegish (13-ekran) |
   O'yin kodi 450 qator: 16–181-qatorlar — o'yin qoidalari (166 qator; Foundation darslari shu qismni o'qiydi), 183–447 — o'yinni chizadigan qism. ASOS'dagi «166 qator kod» — faqat qoidalar qismi; darsda butun fayl ko'rinadi, shuning uchun «450 qator».
8. **Tekshirilgan oqibatlar (o'yinning haqiqiy kodi node'da bajarildi, 60 kadr = 1 soniya):**
   - Sakrash balandligi (`gravity` 0.7): `jumpPower` 9 → 53 piksel · 13 → 114 · 15 → 153 · 18 → 223 (2 barobarga yaqin) · 20 → 276 · 26 → 470 (4,1 barobar; eng yuqori nuqtasi ekran chetidan 210 piksel tepada — qahramon ekrandan chiqib ketadi).
     Sakrash kuchi ikki barobar bo'lsa, balandlik to'rt barobar: qahramon ikki barobar tez va ikki barobar uzoq ko'tariladi. Shuning uchun ASOS'dagi «12 → 24: ikki barobar baland» bu kodda to'g'ri emas — ikki barobar balandlik 13 → 18 da (darsda sonlar o'yin formulasidan butunga yaxlitlab chiqadi: 114, 153, 223, 276, 470).
   - `gravity = 0`: sakragan qahramon har kadrda 13 piksel ko'tarilaveradi (60 kadrdan keyin y = −520) va qaytmaydi; qayta sakray olmaydi; toshlar unga tegmaydi — jon 3, o'yin tugamaydi, ochko 0.
   - `startSpeed = -4`: tangalar (810…1320) va toshlar (700, 1050) o'ngga ketadi — 60 soniyadan keyin x ≈ 15 000; birortasi ham ekranga kirmaydi, o'yin tugamaydi; yer va tepaliklar teskari suriladi (`move = frame * speed`).
   - `size: 150`: qahramon sakramasdan ham tepadagi va pastdagi tangalarni oladi (o'yin o'zi o'ynaganda: 7 tadan 7 tasi, 6,6 soniyada), lekin toshdan sakrab o'ta olmaydi — sakrashning 12 xil paytida ham toshga tegdi; o'yin ≈ 7 soniyada tugaydi.
   - `startLives = 100`: 344–349-qatorlar 100 ta jon belgisini chizadi — ular qatori tepani butunlay egallab, «Ochko» va «ZIP · 1-daraja» yorliqlarini yopadi; ekranga 26 tasi sig'adi.
   - `coinValue = 0`: tanga olinadi va yo'qoladi, ochko 0 da qoladi, o'yin tezlashmaydi (daraja 1, tezlik 4), «+0» yozuvi chiqmaydi.
   - `coinValue`: 5 ta tangadan keyin — 10 → tezlik 4,5 · 25 → 5 · 50 → 6,5 · 100 → 9 (har 50 ochkoda tezlik 0,5 ga oshadi, 9 gacha).
   - `startSpeed`: 2…9 — o'yin ishlaydi; 12 — toshlar juda tez, o'yin o'zi o'ynaganda ham 9 soniyada tugaydi (shuning uchun tanlov 2 · 4 · 6 · 8).
   - Toshdan o'tish (tosh oldidagi 31 xil sakrash payti, 4 piksel oralig'ida): `jumpPower` 9 — 2 tasida · 13 — 16 tasida · 18 — 29 tasida.
   - `startLives = 0` (tanlanmadi): «Boshlash» bosilsa, o'yin bitta kadrda boshlanib tugaydi va kartochka o'zgarmaydi — ekranda hech narsa bo'lmagandek ko'rinadi.

## Darsning ipi va bitta vizual

- **Hook:** o'quvchi tayyor o'yinni o'ynaydi — keyin uning kodini ko'radi va qaysi son nimani boshqarishini topadi.
- **Ip:** o'ynash → bitta son (sakrash) → beshta sozlama: o'yin o'quvchiniki → g'alati sonlar bilan buzib ko'rish → o'z o'yinida rekord → IT olami (o'yinni kim yasaydi) → telefonda o'z o'yini.
- **Bitta vizual — «O'yin va uning kodi»** (0, 2, 3, 5, 6, 13-ekranlar):
  - *O'yin oynasi* — brauzer oynasi ko'rinishida: sarlavha qatori (uch rangli nuqta, o'yin nomi — o'quvchi o'zgartirgach uning nomi; o'ngda ⛶ va ↻ «Qaytadan ishga tushirish»), ichida 16:9 o'yin maydoni.
    O'yinning o'z ko'rinishi (kod chizadi): och ko'k osmon, quyosh, bulutlar, ikki qavat yashil tepalik, jigarrang yer; to'q sariq qahramon (ko'zlari va oyoqlari bor), sariq tangalar, kulrang toshlar;
    tepada uchta oq yorliq — «Ochko: N» (tanga belgisi bilan), «ZIP · 1-daraja», uchta qizil jon belgisi. Boshlash kartochkasi: «TANGA OVCHISI» · «Tezlik: 4 · Har tanga: 10 ochko · Jon: 3» · «Qahramon: ZIP» · «▶ Boshlash» · «Sakrash: bo'sh joy yoki ekranni bosing».
    Tugash kartochkasi: «O'yin tugadi» · «Ochko: N · Rekord: N» · medal (Oltin — 150 dan, Kumush — 80 dan, Bronza) · «↻ Qaytadan». O'yin ustida bosishni to'sadigan qatlam yo'q (DE-230).
  - *Kod oynasi* — qorong'i oyna (Foundation kod oynasi ranglari): sarlavha qatori (uch rangli nuqta, `tanga-ovchisi.html`, o'ngda «450 qator»), haqiqiy qator raqamlari, rangli kod.
    Bosiladigan qator — sichqoncha ustida och fon; to'g'ri qator — chap chetida yashil chiziq va och yashil fon; xato bosilgan qator — qizil yonib o'chadi; o'quvchi o'zgartirgan qiymat — sariq fon.
    Rang kodi oldida kichik rang kvadratchasi (VS Code kabi kod dasturlaridagidek). Kod oynasi butun faylni ko'rsatadi; kerakli joyga o'zi suriladi.
  - *Telefon maketi* (1, 13-ekran; DE-227): qora ramka, yon tugmalar, holat qatori (soat, kamera oroli, signal, batareya), brauzer manzil qatori `coddycamp-sinov.vercel.app`, ichida o'yin sahifasi.
  - Odam chizilmaydi.

---

## 0 · Kirish  ← QKirish · 4 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: bola birinchi daqiqadan o'ynaydi; keyin o'yinni o'zgartirish uchun «hammasini qayta yozish» emas, kodda bitta sonni topish yetishini o'zi tanlaydi.
- Eyebrow: Kirish
- Sarlavha: **Bu o'yinni o'zgartirish uchun nima qilasiz?** (43)
- Mentor: Avval o'ynab ko'ring: ekranni yoki bo'sh joy tugmasini bossangiz, qahramon sakraydi. Keyin javobni tanlang — o'yin kodi ochiladi.
- Maket: chapda katta o'yin oynasi «Tanga ovchisi» — boshlash kartochkasi bilan (o'quvchi o'zi o'ynaydi). O'ngda savol va uchta variant; tanlovdan keyin variantlar ostida kod oynasi ochiladi.
- Savol: Qahramon balandroq sakrashi kerak. Nima qilasiz?
  1. O'yin kodini boshidan qayta yozib chiqaman
  2. Kodda kerakli sonni topib, o'zgartiraman ✔
  3. Internetdan boshqa o'yin yuklab olaman
- **Harakat → Vizual o'zgarish:**
  - «▶ Boshlash» (o'yin ichida) → o'yin boshlanadi; uch marta toshga tegsa — tugash kartochkasi. O'yin oynasi ostida: «Birinchi natijangiz: 40 ochko» (son — o'yin yuborgan haqiqiy ochko). Sabab: «Musobaqada shu natijani yangisi bilan solishtirasiz.»
  - variant tanlanadi → o'ngda kod oynasi ochiladi (`tanga-ovchisi.html` · 450 qator), 19–26-qatorlar ko'rinadi, 20–26-qatorlar sariq ramkaga olinadi (qaysi biri sakrash — aytilmaydi, uni 2-ekranda o'quvchi o'zi topadi); ostida yorliq «20–26-qatorlar — o'yin sozlamalari».
- Javob — 2: **Aynan!** Kerakli son kod boshidagi sozlamalarda turibdi. Bugun bu o'yin sizniki bo'ladi: nomi, rangi va qoidalari. (≤120)
- Javob — 1: **Qiziq fikr!** Qayta yozish shart emas — bitta son yetadi. Bugun bu o'yin sizniki bo'ladi: nomi, rangi va qoidalari.
- Javob — 3: **Qiziq fikr!** Yangi o'yin kerak emas — shu kodning o'zi yetadi. Bugun bu o'yin sizniki bo'ladi: nomi, rangi va qoidalari.
- Ballsiz (hook). Tugma: Davom etish
- **Coin:** `s0-oyin` — o'yinni bir marta oxirigacha o'ynadi (o'yin «tugadi» xabarini yubordi). Savol uchun coin yo'q.

## 1 · Reja  ← QReja · 2 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: dars oxirida qo'lda nima bo'lishini ko'rsatadi — telefonda ochiladigan o'z o'yini.
- Eyebrow: Reja
- Sarlavha: **Bugun bu o'yinni o'zingizniki qilasiz** (37)
- Mentor: Dars oxirida o'yin telefoningizda ochiladi — o'zgartirgan har narsangiz bilan.
- Chap — «Dars oxirida»: telefon maketi (DE-227), ichida o'yin sahifasi: tepada o'yin nomi o'rnida kulrang uzuq chiziq ostida «O'yiningiz nomi», ostida o'yin o'zi o'ynab turadi — qahramon ko'k rangda (rang ham o'zgarishini ko'rsatadi).
  Telefon ostida: «Nomi, rangi va sozlamalari — sizniki».
- O'ng — «Bugungi 4 qadam» (bosilmaydi):
  - 01 · Sozlamalarni kodda toping va o'zgartiring · `sozlama`
  - 02 · O'yinni ataylab buzib ko'ring · `buzib ko'ramiz`
  - 03 · O'z o'yiningizda rekord qo'ying · `Sinf doskasi`
  - 04 · O'yinni telefoningizga oling · `QR kod`
- **Harakat → Vizual o'zgarish:** bosiladigan qaror yo'q (reja ekrani); telefondagi o'yin o'zi o'ynab turadi — qahramon sakraydi, ochko oshadi.
- Tugma: Boshlaymiz →
- **Coin:** yo'q.

## 2 · Birinchi o'zgarish  ← QTushuncha (qator topish → son tanlash) · 6 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: birinchi o'zgarish — kodda qatorni o'zi topadi, sonni o'zi tanlaydi, o'yin darhol boshqacha sakraydi. «Ikki barobar» maqsadi bolani taxmin qildiradi: ko'pchilik 26 ni tanlaydi va qahramon ekrandan uchib chiqadi.
- Eyebrow: Birinchi o'zgarish · sakrash
- Sarlavha: **Qaysi son qahramonni ikki barobar baland sakratadi?** (51)
- Mentor: O'yin sozlamalari kodning 20–26-qatorlarida turibdi. Avval sakrash qatorini bosing, keyin yangi sonni tanlang — o'yin o'sha zahoti qayta boshlanadi.
- Maket: chapda kod oynasi — 19–26-qatorlar (har qator bosiladi; telefonda qator balandligi ≥ 40 px). O'ngda o'yin oynasi (o'yin o'zi o'ynaydi: tosh yaqinlashganda o'zi sakraydi; o'quvchi ham bosib sakrata oladi)
  va uning ostida **balandlik o'lchagichi** — ikkita gorizontal ustun: «Asl: 114 piksel» va «Hozir: …», yonida kulrang belgi «O'yin maydoni balandligi — 360 piksel».
- 1-qadam — savol kod oynasi ustida: «Qaysi qator qahramonni sakratadi?»
- **Harakat → Vizual o'zgarish — 1-qadam (qator):** qator bosiladi →
  - 22-qator ✔ → qator yashil yonadi; ostida: «22-qator — sakrash kuchi: `jumpPower`. Son qancha katta bo'lsa, qahramon shuncha baland sakraydi.» → 2-qadam ochiladi.
  - boshqa qator → qator qizil yonib o'chadi; ostida o'sha qatorning ma'nosi va «Boshqa qatorni bosing.» (19–26-qatorlar jadvali — pastda, 3-ekran bilan umumiy).
- 2-qadam — savol: «13 o'rniga qaysi son qahramonni ikki barobar baland sakratadi?» → uchta son tugmasi: **15** · **18** · **26**
- **Harakat → Vizual o'zgarish — 2-qadam (son):** son tanlanadi → 22-qatordagi son yangisiga almashadi (sariq fon), o'yin o'sha zahoti shu son bilan qayta boshlanadi, o'lchagichda «Hozir» ustuni o'sadi + natija va sabab:
  - 15 → «Balandroq, lekin ikki barobar emas: 114 → 153 piksel.» Sabab: «Kattaroq son tanlang.»
  - 18 ✔ → «Deyarli ikki barobar: 114 → 223 piksel.» Sabab: «Kompyuter sakrashni 22-qatordagi son bilan hisoblaydi: yangi son — yangi balandlik.»
  - 26 → «To'rt barobar: 114 → 470 piksel — qahramon ekrandan chiqib ketdi.» Sabab: «Son ikki barobar bo'lsa, qahramon ikki barobar tez va ikki barobar uzoq ko'tariladi: 2 × 2 = 4. Kichikroq son tanlang.»
  - o'lchagichda 26 ning ustuni 360 chizig'idan o'tib ketadi (chiziqdan tashqari qismi uzuq).
- Xulosa (18 tanlangach): Kod — kompyuter bajaradigan buyruqlar. Bitta son o'zgardi — kompyuter o'yinni yangi son bilan o'ynadi. (≤110)
- Tugma (pastki): Qahramonni ikki barobar baland sakrating → Davom etish
- **Coin:** `s2-sakrash` — 22-qator topildi va 18 tanlandi.

## 3 · Sozlamalar ovchisi  ← QTushuncha (5 karta: qator topish → qiymat) · 14 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: darsning asosiy ishi — o'quvchi besh sozlamaning qatorini kodda o'zi topadi va o'z o'yinini yasaydi. Nom va rang sozlamalar ichida emas — ularni o'yinni chizadigan qismdan topadi.
- Eyebrow: Sozlamalar ovchisi
- Sarlavha: **O'yinning 5 sozlamasini kodda toping va o'zgartiring** (52)
- Mentor: Har sozlamaning qatorini kodda o'zingiz toping. Nom va rang kodning pastki qismida — o'yinni chizadigan qatorlarda.
- Maket: chapda besh karta (ustma-ust ro'yxat; telefonda — bir qatorda kichik tugmalar): **O'yin nomi** · **Qahramon rangi** · **Tezlik** · **Sakrash** · **Tanga qiymati** —
  har kartada holat: bo'sh doira yoki ✓ va hozirgi qiymat («Tezlik · 6 ✓»). Sakrash kartasi 2-ekrandan ✓ bilan keladi («Sakrash · 18 ✓»), uni yana o'zgartirish mumkin.
  O'rtada kod oynasi — tanlangan kartaning qatorlari atrofiga o'zi suriladi; ostida qiymat tanlash joyi. O'ngda o'yin oynasi — o'quvchining hamma sozlamalari bilan (beshtasi birga).
  Ekranning tepasida holat qatori: «Sozlamalar: N / 5».
- Har karta bir xil yo'l: karta bosiladi → kod oynasi shu joyga suriladi va savol chiqadi → o'quvchi qatorni bosadi → to'g'ri qator yonadi va qiymat tanlash ochiladi → qiymat tanlanadi → qator o'zgaradi, o'yin qayta boshlanadi, kartada ✓.
- **Karta 1 · O'yin nomi** — kod oynasi 364–374-qatorlarda. Savol: «O'yin nomi kodning qaysi qatorida?»
  - 371 ✔ → «371-qator — boshlash kartochkasining sarlavhasi. Qo'shtirnoq ichidagi matn ekranga chiqadi.» → maydon «Yangi nom» (≤ 18 belgi, sanagich «12 / 18», ipucha «Mushuk sakraydi»).
  - Yozgan sari 371-qatordagi qo'shtirnoq ichi o'zgaradi; yozish to'xtagach (0,6 s) o'yin qayta yuklanadi — boshlash kartochkasida yangi nom, o'yin oynasi sarlavhasida ham.
  - Xato holatlar: bo'sh — «Nom bo'sh — o'yiningiz nomini yozing.» (o'yinda asl nom qoladi) · `"` yozilsa — «" belgisi matnni kodda yopib qo'yadi va o'yin ishlamay qoladi — u olib tashlandi.» · `\`, `<`, `>` — «\, < va > belgilari nomga yozilmaydi.»
  - Xato qatorlar: 364 — «364-qator — shart: o'yin bir marta o'ynalganmi. Bu qatorda yozuv yo'q.» · 365 — «365-qator — o'yin tugaganda chiqadigan «O'yin tugadi».» · 366 — «366-qator — ochko va rekord yozuvi.» ·
    367–368 — «Bu qator medal ostidagi sariq shaklni chizadi.» · 369 — «369-qator — medal yozuvi.» · 370 — «370-qator — «aks holda»: o'yin hali o'ynalmagan bo'lsa, pastdagi qatorlar ishlaydi.» ·
    372 — «372-qator — tezlik, tanga va jon yozuvi.» · 373 — «373-qator — qahramon ismi: u 20-qatordan olinadi.» · 374 — «374-qator — shartning oxiri.» (har biridan keyin «Boshqa qatorni bosing.»)
  - O'yin bu kartada o'zi o'ynamaydi — boshlash kartochkasi ko'rinib turadi (nom shu kartochkada).
- **Karta 2 · Qahramon rangi** — kod oynasi 312–320-qatorlarda (drawHero). Savol: «Qahramon tanasi qaysi qatorda bo'yaladi?» Yo'riq: «Rang kodi oldidagi kvadratchaga qarang.»
  - 315 ✔ → «315-qator — qahramon tanasining rangi: `#FF7A1A` — to'q sariq.» → rang tugmalari (doira + nomi): **to'q sariq** (asl) · **ko'k** `#2563EB` · **binafsha** `#7C3AED` · **qizil** `#DC2626` · **pushti** `#EC4899` · **firuza** `#0D9488` · **Boshqa rang** (rang tanlagich).
  - Rang tanlanadi → 315-qatorda yangi rang kodi va kvadratcha, o'yin qayta boshlanadi (o'zi o'ynaydi — qahramon yangi rangda yuguradi). Sabab: «`#2563EB` — ko'k rangning kodi. Tepadagi och chiziq va oyoqlar to'q sariq qoldi — ular 317 va 312-qatorlarda.»
    («Boshqa rang»da: «`#A1B2C3` — siz tanlagan rangning kodi.» + o'sha ikkinchi gap; asl rang qayta tanlansa: «Asl rang — to'q sariq.»)
  - Xato qatorlar: 312 — «312-qator — oyoqlar rangi.» · 313–314 — «Bu qator oyoqni chizadi; rangi tepadagi qatorda.» · 316 — «316-qator — tanani chizadi; rangi tepadagi qatorda.» · 317 — «317-qator — tananing tepasidagi och chiziq rangi.» ·
    318 — «318-qator — o'sha och chiziqni chizadi.» · 319 — «319-qator — ko'zlar oqi.» · 320 — «320-qator — ko'zlarni chizadi.»
- **Karta 3 · Tezlik** — kod oynasi 19–26-qatorlarda. Savol: «O'yin boshidagi tezlik qaysi qatorda?»
  - 24 ✔ → «24-qator — o'yin boshidagi tezlik: toshlar va tangalar har kadrda (soniyasiga 60 marta) shuncha piksel suriladi.» → son tugmalari: **2** · **4** (asl) · **6** · **8**
  - Son tanlanadi → 24-qator o'zgaradi, o'yin qayta boshlanadi (o'zi o'ynaydi). Sabab: 2 — «Asl tezlikning yarmi: toshlar sekin keladi.» · 6 — «Bir yarim barobar tez.» · 8 — «Ikki barobar tez: sakrashga ulgurish qiyinlashadi.» · 4 — «Asl tezlik.»
  - Xato qatorlar — 19–26 jadvali (pastda).
- **Karta 4 · Sakrash** — 2-ekranda bajarilgan bo'lsa, karta ochiq: 22-qator yashil, hozirgi son tanlangan. Son tugmalari: **9** · **13** (asl) · **15** · **18** · **20** — har birida o'lchagich va 2-ekrandagi qatorlar
  (9 — «Pastroq: 114 → 53 piksel. Toshdan faqat juda aniq paytda sakrasangiz o'tasiz.» · 13 — «Asl sakrash: 114 piksel.» · 15 — «1,3 barobar: 114 → 153 piksel.» · 18 — «Deyarli ikki barobar: 114 → 223 piksel.» · 20 — «2,4 barobar: 114 → 276 piksel — qahramon ekranning tepasidan biroz chiqadi.»; ✎ kod 30.11: 15 va 18 da 2-ekrandagi «Kattaroq son tanlang» kabi maslahat yo'q — bu kartada «ikki barobar» maqsadi yo'q). Kartani ochish uchun ham sakrash qatorini topish kerak (2-ekranda topilgan bo'lsa — ochiq).
- **Karta 5 · Tanga qiymati** — kod oynasi 19–26-qatorlarda. Savol: «Bitta tanga necha ochko berishi qaysi qatorda?»
  - 23 ✔ → «23-qator — bitta tanga necha ochko berishi.» → son tugmalari: **1** · **10** (asl) · **25** · **50** · **100**
  - Son tanlanadi → 23-qator o'zgaradi, o'yin qayta boshlanadi (o'zi o'ynaydi; tanga olinganda «+25» chiqadi). Sabab: 1 — «Har tanga +1: ochko sekin o'sadi.» · 10 — «Asl qiymat: har tanga +10.» · 25 — «Har tanga +25.» · 50 — «Har tanga +50.» · 100 — «Har tanga +100.» va
    hammasiga ikkinchi qator: «Har 50 ochkoda o'yin tezlashadi (134-qator) — tanga qimmat bo'lsa, o'yin ham tezroq qiyinlashadi.» (1 va 10 da bu qator yo'q.)
- **19–26-qatorlar jadvali** (2 va 3-ekranda xato bosilganda; har biridan keyin «Boshqa qatorni bosing.»):
  19 — «19-qator — izoh: kompyuter uni bajarmaydi, u odam uchun yozilgan.» · 20 — «20-qator — qahramon ismi: ekranning tepasida «ZIP» bo'lib chiqadi.» · 21 — «21-qator — tortishish: sakragan qahramonni yerga qaytaradi.» ·
  22 — «22-qator — sakrash kuchi.» · 23 — «23-qator — bitta tanga necha ochko berishi.» · 24 — «24-qator — o'yin boshidagi tezlik.» · 25 — «25-qator — jonlar soni: tepadagi 3 ta qizil belgi.» · 26 — «26-qator — yer chizig'i: qahramon shu chiziqda turadi.»
- **Harakat → Vizual o'zgarish (umumiy):** qator bosiladi → to'g'ri bo'lsa yashil yonadi va qiymat tanlash ochiladi, xato bo'lsa qizil yonib o'chadi + o'sha qator ma'nosi; qiymat tanlanadi → kod qatori sariq fonda yangi qiymat bilan,
  o'yin o'sha zahoti hamma sozlamalar bilan qayta boshlanadi, kartada ✓ va qiymat, hamyonga coin tushadi, ostida bir qator sabab. Asl qiymat qayta tanlansa — karta ✓ ni yo'qotmaydi, lekin coin faqat birinchi o'zgarishda.
- Xulosa (beshala karta ✓ bo'lgach; son — haqiqiy): Har sozlama — kodda bitta qator. Siz 5 ta qiymatni almashtirdingiz, qolgan 445 qator o'zgarmadi. (≤110)
- Tugma (pastki): Sozlamalarni o'zgartiring (N/5) → Davom etish
- **Coin:** `s3-nom` (nom asl nomdan boshqa va bo'sh emas) · `s3-rang` (rang `#FF7A1A` dan boshqa) · `s3-tezlik` (4 dan boshqa) · `s3-tanga` (10 dan boshqa). Sakrash — 2-ekrandagi `s2-sakrash`.

## 4 · 1-savol  ← QTest · 2 daqiqa · b
- Savol: **Qaysi qatordagi son o'yinni boshidanoq tezroq qiladi?**
- Variantlar:
  - A · `const gravity = 0.7;`
  - B · `speed = speed + 0.5;`
  - C · `const startSpeed = 4;` ✔
  - D · `const jumpPower = 13;`
- To'g'ri izohi: `startSpeed` — o'yin boshidagi tezlik: kodda u 24-qatorda turibdi.
- Xato izohlari: A — `gravity` — tortishish: qahramonni yerga qaytaradi. · B — Bu qator o'yinni har 50 ochkoda tezlashtiradi, boshida emas. · D — `jumpPower` — sakrash kuchi, tezlik emas.
- **Harakat → Vizual o'zgarish:** variant tanlanadi → to'g'ri variant yashil, tanlangan xato variant qizil; ostida izoh; to'g'ri bo'lsa hamyonga coin tushadi.
- **Coin:** `s4-savol` — to'g'ri javob.

## 5 · Buzib ko'ramiz  ← QTushuncha (bashorat → ishga tushirish, 4 karta) · 8 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: kompyuter «bu son g'alati» deb o'ylamaydi — aytilganini aniq bajaradi. Bola har o'zgarishning oqibatini avval o'zi taxmin qiladi, keyin haqiqiy o'yinda ko'radi.
- Eyebrow: Tajriba · buzib ko'ramiz
- Sarlavha: **Kodga g'alati son yozilsa, o'yin nima qiladi?** (45)
- Mentor: To'rtta g'alati o'zgarish tayyor. Har biriga avval taxminingizni tanlang — keyin o'yin o'sha qator bilan ishga tushadi.
- Maket: chapda kartalar ro'yxati «Tajriba · N/4» (raqam + qisqa nom; o'tilgani ✓, joriysi rangli), uning ostida joriy karta: o'zgargan kod qatori ikki ko'rinishda — eski (ustidan chizilgan) va yangi (sariq fon), savol va uchta taxmin tugmasi.
  O'ngda o'yin oynasi (o'quvchining nomi va rangi bilan; qolgan sozlamalar asl — natija hamma uchun bir xil chiqsin; sarlavhasida tajriba nomi). ✎ kod 30.11: o'ng ustundagi alohida kod qatori olib tashlandi — 1280×800 da pastki navigatsiya ostiga tushardi; o'zgargan qator chapdagi kartada (raqami, eski va yangi ko'rinishi) turadi.
- Kartalar (tartibda; har birida to'g'ri taxmin boshqa o'rinda):
  1. **Tortishish 0** — 21-qator `const gravity = 0.7;` → `const gravity = 0;`. Savol: «Tortishish 0 bo'lsa, sakragan qahramon nima qiladi?»
     - A · Osmonga uchib ketadi, qaytib tushmaydi ✔ · B · Joyidan qimirlamaydi, umuman sakramaydi · C · Oydagidek sekin, asta-sekin qo'nadi
     - Haqiqatda: «Qahramon osmonga uchib ketdi va qaytmadi. O'yin tugamaydi ham: toshlar unga yetmaydi.»
     - Sabab: «116-qator har kadrda tezlikka tortishishni qo'shadi. Tortishish 0 — tezlik o'zgarmaydi, qahramon to'xtamay ko'tarilaveradi.»
  2. **Minus tezlik** — 24-qator `const startSpeed = 4;` → `const startSpeed = -4;`. Savol: «Tezlik minus 4 bo'lsa, o'yinda nima bo'ladi?»
     - A · Qahramon ikki barobar tez yugura boshlaydi · B · O'yin olami teskari tomonga suriladi ✔ · C · Kompyuter xato beradi, o'yin to'xtaydi
     - Haqiqatda: «Yer va tepaliklar teskari suriladi — qahramon orqaga yugurayotgandek. Tosh ham, tanga ham kelmaydi.»
     - Sabab: «127 va 150-qatorlar narsalarni har kadrda tezlikka teng masofaga suradi: x − (−4) = x + 4. Minus son — teskari yo'nalish.»
  3. **Ulkan qahramon** — 38-qator `size: 36` → `size: 150`. Savol: «Qahramon 150 kattalikda bo'lsa, nima bo'ladi?»
     - A · Ekranga sig'maydi, o'yin ochilmaydi · B · Faqat kattalashadi, qolgani o'zgarmaydi · C · Hamma tangani oladi, toshdan o'tolmaydi ✔
     - Haqiqatda: «Ulkan qahramon hamma tangani oldi, lekin toshdan o'ta olmadi — o'yin 7 soniyada tugadi.»
     - Sabab: «Sakrash kuchi o'sha-o'sha 13, qahramon esa 4 barobardan keng: havoda turganida toshning ustidan o'tib ulgurmaydi.»
  4. **Yuz jon** — 25-qator `const startLives = 3;` → `const startLives = 100;`. Savol: «Jon 100 ta bo'lsa, o'yin tepasida nima bo'ladi?»
     - A · Tepada faqat «100» degan son chiqadi · B · Jon belgilari tepani to'ldirib, ochkoni yopadi ✔ · C · Hech narsa o'zgarmaydi, uchta belgi qoladi
     - Haqiqatda: «Jon belgilari butun tepani egalladi va ochkoni yopdi. Ekranga 26 tasigina sig'di.»
     - Sabab: «344–349-qatorlar har jon uchun bitta belgi chizadi. Sig'adimi-yo'qmi — kompyuter tekshirmaydi.»
- **Harakat → Vizual o'zgarish:** taxmin tanlanadi → o'yin o'sha zahoti yangi qator bilan ishga tushadi (o'zi o'ynaydi; 1-kartada birinchi tosh oldida o'zi sakraydi);
  karta ostida natija qutisi: «Taxminingiz: … · Haqiqatda: …» (mos kelsa — yashil ✓, kelmasa — neytral, jazo yo'q), bitta qator sabab va «Keyingisi — yuqoridagi «2 · Minus tezlik» tajribasi.»; ro'yxatda o'tilgan karta ✓, keyingisi yonib turadi.
  ✎ kod 30.11: avtomatik o'tish (1,2 s) olib tashlandi — natija va sabab o'qilmay qolardi; keyingi tajribani o'quvchi yorliqdan o'zi ochadi.
  O'yin oynasidagi ↻ — shu tajribani boshidan ko'rsatadi (1-kartada qahramon uchib ketgach kerak bo'ladi).
- Xulosa (4/4 dan keyin): Kompyuter yozilganini aniq bajaradi — son g'alati bo'lsa ham. Kodni tekshirish — uni yozgan odamning ishi. (≤110)
- Tugma (pastki): Taxminingizni tanlang (N/4) → Davom etish
- **Coin:** `s5-gravity` · `s5-tezlik` · `s5-katta` · `s5-jon` — har tajriba bajarilgach (taxmin to'g'ri bo'lishi shart emas).

## 6 · Rekord  ← QNatija (o'yin + urinishlar + `SinfDoskasi`) · 12 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: darsdagi musobaqa — har kim o'z ekranida, bir xil qoidada ikki marta o'ynaydi; ustoz eng yaxshi uchta natijani Sinf doskasiga yozadi.
- Eyebrow: Musobaqa · rekord
- Sarlavha: **Ikki urinishda eng yaxshi natijangizni qo'ying** (46)
- Mentor: Musobaqada hamma bir xil qoidada o'ynaydi, nom va rang — sizniki. Ikki urinishning eng yaxshisini ustozga ayting — u sinf doskasiga yozadi.
- Maket: chapda katta o'yin oynasi (o'quvchi o'zi o'ynaydi; sarlavhada o'quvchining o'yin nomi). O'ngda «Urinishlar» paneli: «Musobaqa qoidasi: tezlik 4 · sakrash 13 · tanga 10», holat («Mashq — hisobga olinmaydi» yoki «1-urinish»),
  urinishlar jadvali (1-urinish · 2-urinish — ochko va medal), «Eng yaxshi natijangiz» katta raqam, ostida «Dars boshida: 40 ochko» (0-ekrandagi birinchi natija). Pastda, butun kenglikda — `SinfDoskasi` (ustoz yozadi).
- Holatlar va tugmalar:
  - boshida — **Mashq**: o'yin istalgancha o'ynaladi, natija yozilmaydi. Tugma: **1-urinishni boshlash**
  - 1-urinish — o'yin qayta yuklanadi (boshlash kartochkasi bilan); o'yin tugagach: «1-urinish: 70 ochko · Bronza medal» → tugma **2-urinishni boshlash**
  - 2-urinish — xuddi shunday; tugagach: «Eng yaxshi natijangiz: 90 ochko · Kumush medal» + «Natijangizni ustozga ayting.»
- **Harakat → Vizual o'zgarish:**
  - «1-urinishni boshlash» → panelda holat «1-urinish» ga o'tadi, o'yin qayta yuklanadi. Sabab qatori: «Endi o'yin tugaganda ochko yoziladi.»
  - urinish tugadi → jadval qatoriga yoziladi (ochko va o'yin bergan medal), «Eng yaxshi natijangiz» yangilanadi; dars boshidagidan ko'p bo'lsa: «Dars boshidagidan 50 ochko ko'p.», kam bo'lsa: «Dars boshida 40 edi — mashq rejimida yana o'ynab ko'ring.» (sonlar — haqiqiy)
  - ikkala urinish tugagach — o'yin yana mashq rejimida (natija o'zgarmaydi), panelda ✓.
- `SinfDoskasi` — ustoz yozadi (6-bo'lim matni; kalit — `rekord`, natija ustuni «Ochko»).
- Tugma (pastki): Ikki urinishni o'ynang (N/2) → Davom etish
- **Coin:** `s6-rekord` — ikki urinish o'ynaldi.

## 7 · 2-savol  ← QTest · 2 daqiqa · b
- Savol: **Kodda `const coinValue = 0;` bo'lsa, tanga olinganda nima bo'ladi?**
- Variantlar:
  - A · Tangalar ekranda umuman chiqmaydi
  - B · Tanga yo'qoladi, ochko 0 da qoladi ✔
  - C · O'yin xato berib, to'xtab qoladi
  - D · Har tanga baribir 10 ochko beradi
- To'g'ri izohi: Tanga olinadi, lekin ochkoga har safar 0 qo'shiladi: `score = score + coinValue;`.
- Xato izohlari: A — Tangani boshqa qator yasaydi; 23-qator faqat ochkoni beradi. · C — 0 ham son — kod ishlayveradi, xato chiqmaydi. · D — Ochko 23-qatordagi sondan olinadi — endi u 0.
- **Harakat → Vizual o'zgarish:** 4-ekrandagidek.
- **Coin:** `s7-savol` — to'g'ri javob.

## 8 · CoddyCamp  ← `CoddyCampBlok` (toplam: `tadbir`) · 8 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: CoddyCamp hayoti — ustoz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar (6-bo'lim; matn komponentda).
- Eyebrow: CoddyCamp
- Sarlavha: **CoddyCamp'da o'qish qanday o'tadi?** (34)
- Mentor: Avval ustozingizga bitta savol bering. Keyin coin do'konida sovg'a tanlang — unga qancha coin kerakligini ko'rasiz.
- Maket va matn: `CoddyCampBlok` (to'rt bo'lak — 6-bo'lim; bu darsda suratlar to'plami — tadbirlar va musobaqa). Coin do'konidagi «Bugun siz N ta vazifa bajardingiz» — shu darsning hamyonidan.
- **Harakat → Vizual o'zgarish:** komponentniki — bo'lak bosiladi → kartalar ochiladi; sovg'a bosiladi → ramka va «Bu sovg'a uchun 500 000 coin kerak.»; surat bosiladi → kattalashadi.
- **Coin:** yo'q (bosib ko'riladigan ekran).

## 9 · O'yin sanoati  ← QTushuncha (3 karta: taxmin → javob) + `MaoshTaxmin` · 8 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: IT olami — kichik o'yinni bitta odam yasay oladi, katta o'yinni minglab odam yasaydi; o'yin qaysi dasturda yasaladi; dasturchi qancha topadi. Faktlar — 7-bo'lim.
- Eyebrow: IT olami · o'yinlar
- Sarlavha: **Mashhur o'yinni nechta odam yasagan?** (36)
- Mentor: Har o'yin kartasida avval taxminingizni tanlang — keyin haqiqiy javob ochiladi. Oxirida dasturchi maoshini ham taxmin qilib ko'rasiz.
- Maket: uchta o'yin kartasi (yonma-yon; telefonda ustma-ust) — har birining tepasida o'yin uslubidagi chizma (kod bilan chizilgan, o'yindan olingan rasm emas; logotip yo'q): 
  - **Flappy Bird · 2013** — moviy osmon, sariq qush, ikki juft yashil quvur.
  - **Minecraft · 2009** — kubik bloklardan tepalik (o't, tuproq, tosh), kvadrat quyosh.
  - **GTA V · 2013** — kechki shahar: baland binolar, palma, ko'chada mashina.
  Har kartada savol «Nechta odam yasagan?» va uchta tugma: **1 kishi** · **10 kishi** · **1000 dan ortiq**.
  Kartalar ostida qator «O'yinlar qaysi dasturda yasaladi?» — uchta kichik yozuv (bosilmaydi):
  - **Unity** — ko'p mobil o'yinlar shu dasturda yasaladi.
  - **Roblox Studio** — Roblox ichidagi o'yinlar shu yerda yasaladi; ularni 13 yosh va undan katta o'smirlar ham yasaydi.
  - **«Tanga ovchisi»** — brauzerning o'zida, JavaScript'da: bugun siz o'zgartirgan kod.
  Eng pastda — `MaoshTaxmin` (6-bo'lim).
- **Harakat → Vizual o'zgarish:** tugma tanlanadi → kartaning orqa tomoni ochiladi (aylanadi; reduced-motion — darhol): katta son va fakt; taxmin mos bo'lsa «Topdingiz.», bo'lmasa «Taxminingiz: 10 kishi.»
  - Flappy Bird: **1 kishi.** «Vetnamlik dasturchi Dong Nguyen uni yolg'iz, bir necha kunda yasagan.»
  - Minecraft: **1 kishi boshlagan.** «Markus Persson uni yolg'iz boshlagan, keyin Mojang kompaniyasi bo'lib o'sgan.»
  - GTA V: **1000 dan ortiq.** «Rockstar Games kompaniyasida o'yin ustida 1000 dan ortiq odam ishlagan.»
  - `MaoshTaxmin` — komponentniki (slider → «Tekshirish» → oraliq va jadval).
- Xulosa (3/3 dan keyin, kartalar ostida; son — haqiqiy): 3 tadan N tasini topdingiz. Kichik o'yinni bitta odam yasay oladi, katta o'yinni minglab odam birga yasaydi. (≤110)
- Tugma (pastki): O'yinlarga taxminingizni tanlang (N/3) → Davom etish
- **Coin:** `s9-taxmin` — uchala o'yinga taxmin tanlandi (to'g'ri bo'lishi shart emas).

## 10 · Hakaton va tadbirlar  ← `Tadbirlar` · 4 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: darsdan tashqari hayot — suratlar galereyasi; matn kam, ustoz o'zi gapiradi. 8-ekrandagi «tadbirlar va musobaqa» suratlari bu yerda takrorlanmaydi.
- Eyebrow: CoddyCamp · tadbirlar
- Sarlavha: **Darsdan tashqari: hakaton va bitiruv kechasi** (44)
- Mentor: Suratlar — CoddyCamp o'quvchilarining tadbirlaridan. Qaysi biriga borishni xohlardingiz?
- Maket: `Tadbirlar toplam="hakaton" hammasi` (SinovAsos, 2-dars 10-ekran uchun yozilgan rejim): chapda to'rt yozuv — fakt qatorlari («Faqat dars emas: haftada 3 xil tadbir» · «INHA universitetida o'tkazilgan Kids Hackathon'da 100 dan ortiq o'quvchimiz qatnashgan» · «Bitiruv kechasi: sertifikat topshiriladi» · «Tadbirlarda yangi do'stlar orttirasiz»), o'ngda foto-devor.
  ✎ kod 30.11: o'z yorliqlarim va fakt qatorim olib tashlandi — komponentning yozuvlari aynan shu faktlarni beradi va to'plamni almashtiradi (takror bo'lmasin).
- **Harakat → Vizual o'zgarish:** yozuv bosiladi → foto-devor o'sha to'plamga almashadi (hakaton · tadbir · bitiruv); surat bosiladi → kattalashadi (yopish — ×, Esc, fon; ←/→).
- **Coin:** yo'q.

## 11 · Kurs yo'li  ← `KursYoli` · 4 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: bugungi ish kursning qayeriga to'g'ri kelishi — Foundation darslarida aynan shu o'yin kodi qatorma-qator o'qiladi.
- Eyebrow: Kurs yo'li
- Sarlavha: **Foundation'da shu o'yin kodini qatorma-qator o'qiysiz** (53)
- Mentor: Kursning birinchi bosqichi — Foundation. Unda AI bilan o'z o'yiningizni yasaysiz va uni Demo Day'da ko'rsatasiz.
- Maket: `KursYoli` (6-bo'lim; «Siz shu yerdasiz» — Foundation boshi). Uning ustida ingichka tasma — bugungi ish (son va qatorlar — haqiqiy):
  «O'yiningizda kodning 5 qatori o'zgardi: 22 · 23 · 24 · 315 · 371. Foundation'da qolgan qatorlari ham o'qiladi.»
- **Harakat → Vizual o'zgarish:** komponentniki — bekat bosiladi → 1 gaplik izoh; tasmadagi qator raqami bosilsa — kichik oynada o'sha qator kodi (o'quvchining qiymati bilan).
- **Coin:** yo'q.

## 12 · Viktorina  ← Arena (12 savol) + `SinfDoskasi` · 7 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: darsning ikkinchi musobaqasi — 12 qisqa savol faqat bugungi o'yin bo'yicha; ustoz eng yaxshi uchta natijani Sinf doskasiga yozadi.
- Eyebrow: Viktorina
- Sarlavha: **Bugungi o'yin bo'yicha 12 savol** (31)
- Mentor: Savollar faqat bugungi darsdan. Natijangizni ustozga ayting — eng yaxshi uchtasi sinf doskasiga yoziladi.
- CODE STRIKE kapsulasi (bosilsa arena ochiladi; ostidagi yozuv «12 savol · har biriga 15 soniya») — savollar pastda («Viktorina»). Ostida `SinfDoskasi` (kalit — `viktorina`, natija ustuni «Ball»).
- **Harakat → Vizual o'zgarish:** arena qolipi — variant tanlanadi → to'g'ri/xato rangi, ball; oxirida natija kartasi.
- **Coin:** `s12-viktorina` — 12 savolga javob berildi.

## 13 · O'yinim telefonda  ← `QrKod` + link · 6 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: uyga natija — o'quvchi o'z o'yinini telefonida ochadi; linkda faqat o'yin nomi va 5 sozlama.
- Eyebrow: Uyga olib ketamiz
- Sarlavha: **O'yiningizni telefoningizda oching** (34)
- Mentor: Telefon kamerasini QR kodga qarating va chiqqan linkni oching. O'yinni ota-onangizga ko'rsating — ular ham o'ynab ko'rsin.
- Maket: chapda `QrKarta` (SinovAsos): QR, sarlavhasida o'yin nomi, ikki qadam («Telefon kamerasini QR kodga qarating.» · «Chiqqan linkni bosing — sahifa ochiladi.»), qisqa link, **Ochish** va **Linkni nusxalash**, izoh «Linkda faqat o'yin nomi va sozlamalar bor — ism va telefon raqami yo'q.»;
  uning ostida sozlamalar qatori (kichik yorliqlar): «Nom: Mushuk sakraydi · Rang ■ · Tezlik 6 · Sakrash 18 · Tanga 25».
  O'ngda telefon maketi (DE-227) — ichida telefonda ochiladigan sahifa: tepada o'yin nomi, ostida o'yin (o'zi o'ynab turadi), pastda «Sakrash — ekranga tegish. Telefonni yotqizsangiz, o'yin kattaroq ko'rinadi.»
  Ostida savol: «Telefoningizda ochildimi?» — **Ha, ochildi** · **Ochilmadi**
- **Harakat → Vizual o'zgarish:**
  - «Ha, ochildi» → tugma yashil, telefon maketi ostida «Tayyor: o'yin telefoningizda. Ota-onangizga ko'rsating!» (✎ kod 30.11: QR kartaning o'z rangi o'zgarmaydi — u qotirilgan komponent)
  - «Ochilmadi» → savol ostida yordam ochiladi: «QR kodni kamera to'liq ko'rsin — telefonni 20–30 sm uzoqroq tuting.» · «Telefonda internet yoqilganini tekshiring.» ·
    «Bo'lmasa — «Linkni nusxalash»ni bosing va linkni Telegram'da o'zingizga yuboring: uyda ochasiz.» Ostida yana **Ha, ochildi** tugmasi.
  - «Linkni nusxalash» (QrKarta) → tugmada «Nusxalandi»; nusxalab bo'lmasa — «Linkni belgilab, nusxalang» (SinovAsos matni).
- **Coin:** `s13-telefon` — «Ha, ochildi» bosildi.

## 14 · Yakun  ← `SinovYakun` · 3 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: bugun nima qilgani — bolaning o'z ishi, uch qator; vazifalar soni, boshqa ikki sinov darsi, kursga yozilish (komponentda).
- Eyebrow: Yakun
- Sarlavha: **Bugun o'yinni o'zingizniki qildingiz** (36)
- Mentor: Rahmat! Savolingiz bo'lsa, hozir ustozdan so'rang.
- `SinovYakun` — «Bugun nima qildim» (o'quvchi ishidan yig'iladi; qavs ichidagilar — haqiqiy qiymat):
  1. **O'zgartirdim** — «{o'yin nomi}» o'yinining {N} ta sozlamasini: {nomi, rangi, tezligi, sakrash kuchi, tanga qiymati — faqat o'zgartirganlari}
  2. **Buzib ko'rdim** — {4} ta g'alati son bilan: kompyuter har birini aynan bajardi
  3. **Rekord qo'ydim** — {90} ochko; o'yinim endi telefonimda
  Qolgani — komponentniki («Bugun N ta vazifa bajardingiz. CoddyCamp o'quvchisi har bajarilgan vazifa uchun coin oladi.», boshqa ikki sinov darsi, «Kursga yozilish uchun ustozga ayting», «Ota-onangizga ko'rsating»). Tepada qolip yakuni: «Testlar: N/2» va sarlavha; Mentor — CTA o'rnida.
- **Harakat → Vizual o'zgarish:** komponentniki (boshqa sinov darsi kartasi bosilsa — uning nomi va bir gapi).
- **Coin:** yo'q.

---

## Coin vazifalari (16 ta)
| Ekran | Vazifa id | Qachon |
|---|---|---|
| 0 | `s0-oyin` | o'yin bir marta oxirigacha o'ynaldi |
| 2 | `s2-sakrash` | 22-qator topildi va 18 tanlandi |
| 3 | `s3-nom` · `s3-rang` · `s3-tezlik` · `s3-tanga` | har sozlama asl qiymatdan boshqa qiymatga o'zgardi |
| 4 | `s4-savol` | 1-savolga to'g'ri javob |
| 5 | `s5-gravity` · `s5-tezlik` · `s5-katta` · `s5-jon` | har tajribada taxmin tanlandi va o'yin ishga tushdi |
| 6 | `s6-rekord` | ikki urinish o'ynaldi |
| 7 | `s7-savol` | 2-savolga to'g'ri javob |
| 9 | `s9-taxmin` | uchala o'yinga taxmin tanlandi |
| 12 | `s12-viktorina` | 12 savolga javob berildi |
| 13 | `s13-telefon` | «Ha, ochildi» |

## Qisqa takrorlash oynalari (har ballik test — 3 karta)
- **1 — Tezlik kodda** (1-savol): `const startSpeed = 4;` — o'yin boshidagi tezlik. · `speed = speed + 0.5;` — har 50 ochkoda o'yin tezlashadi. · `const jumpPower = 13;` — sakrash kuchi, tezlik emas.
- **2 — Tanga qiymati** (2-savol): `const coinValue = 10;` — bitta tanga necha ochko berishi. · `score = score + coinValue;` — tanga olinganda ochkoga qo'shiladi. · Qiymat 0 bo'lsa, tanga yo'qoladi, ochkoga esa 0 qo'shiladi.

## Viktorina (12 savol, to'g'ri javob A·B·C·D — 3/3/3/3)
1. Qahramon balandroq sakrashi uchun qaysi son o'zgaradi? — **A `jumpPower` ✔** · B `coinValue` · C `startSpeed` · D `startLives`
2. `const coinValue = 25;` — bitta tanga necha ochko beradi? — A 10 ochko · **B 25 ochko ✔** · C 50 ochko · D 0 ochko
3. Siz yozgan o'yin nomi ekranda qayerda chiqadi? — A Ochko yonida, tepada · B Qahramonning ustida · **C Boshlash kartochkasida ✔** · D O'yin tugagach, pastda
4. Tortishish 0 bo'lsa, sakragan qahramon nima qiladi? — A Odatdagidek yerga tushadi · B Joyidan qimirlamaydi · C Sekin-asta pastga tushadi · **D Uchib ketadi, qaytmaydi ✔**
5. Kodda g'alati son turibdi. Kompyuter nima qiladi? — **A Uni aynan bajaradi ✔** · B Xatoni o'zi tuzatadi · C Qatorni o'tkazib yuboradi · D Ustozdan so'rab bajaradi
6. Qahramon rangi kodda qayerda yozilgan? — A Kod boshidagi sozlamalarda · **B O'yinni chizadigan qatorlarda ✔** · C Rang kodda yo'q, u rasmda · D O'yin nomi yozilgan qatorda
7. Tezlik minus 4 bo'ldi. O'yinda nima bo'ladi? — A Qahramon ikki barobar tezlashadi · B Kompyuter xato berib to'xtaydi · **C Olam teskari tomonga suriladi ✔** · D Hech narsa o'zgarmaydi
8. Jon 100 ta bo'lsa, o'yin tepasida nima bo'ladi? — A «100» degan son chiqadi · B Hech narsa o'zgarmaydi · C Jon belgilari ko'rinmaydi · **D Jon belgilari ochkoni yopadi ✔**
9. Sakrash kuchi 13 dan 26 ga oshdi. Qahramon qanchalik baland sakraydi? — **A To'rt barobar baland ✔** · B Ikki barobar baland · C Avvalgidek baland · D Ikki barobar past
10. Telefonda qahramonni qanday sakratasiz? — A Telefonni silkitib · **B Ekranga tegib ✔** · C Ovoz chiqarib · D Yon tugmani bosib
11. Flappy Bird'ni nechta odam yasagan? — A 1000 dan ortiq odam · B O'nta dasturchi · **C Bitta dasturchi ✔** · D Yuzta dasturchi
12. GTA V ustida nechta odam ishlagan? — A Bitta dasturchi · B O'nta dasturchi · C Yuzta dasturchi · **D 1000 dan ortiq ✔**
(Taqsimot: A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12.)

---

## Savollar (GATE M) — qaror 30.11: D02-1 A · D02-2 A · D02-3 A (MD qabul qilindi)
- **D02-1 · Rekord (6-ekran) qaysi sozlamalarda o'ynaladi?** → **A**. ASOS: «O'z o'yinida 2 urinish». Lekin 3-ekrandan keyin har kimning o'yini boshqa: `coinValue = 100` qo'ygan o'quvchi bir xil o'yinda 10 barobar ko'p ochko oladi, `startSpeed = 2` — o'yin oson; `jumpPower = 18` bilan toshdan o'tish ham osonlashadi (sinovda tosh oldidagi 31 xil sakrash paytining 29 tasida o'tdi, 13 bilan — 16 tasida).
  - A (tavsiya): **hamma bir xil qoidada — tezlik 4, sakrash 13, tanga 10 (asl); nom va rang — o'quvchiniki.** Sinf doskasidagi natijalar solishtiriladi; o'z sozlamalari telefonga ketadi.
  - B: har kim o'z sozlamalari bilan (ASOS matni) — o'yin o'zinikiroq, lekin doskadagi ochkolar teng emas.
- **D02-2 · «Buzib ko'ramiz»ning 4-o'zgarishi.** → **A**. ASOS misolida «tanga qiymati 0» bor, lekin aynan shu 2-savolda (7-ekran) so'raladi — 5-ekranda ko'rsatilsa, 2-savol takrorga aylanadi.
  - A (tavsiya): **`startLives = 100`** — yuzta jon belgisi tepani to'ldirib, ochkoni yopadi (tekshirildi); «tanga qiymati 0» 2-savolda o'quvchi o'zi o'ylab topadigan savol bo'lib qoladi.
  - B: ASOS'dagidek `coinValue = 0`; 2-savol shu tajribani eslatadi.
- **D02-3 · Qahramon rangi qaysi qatorlarda o'zgaradi?** → **A**. Kodda qahramon uch rangda: tana `#FF7A1A` (315), tepadagi och chiziq `#FFA24D` (317), oyoqlar `#C2410C` (312).
  - A (tavsiya): **faqat tana (315-qator)** — bitta qator, bitta qaror; och chiziq va oyoqlar to'q sariq qoladi va ekranda shu haqda bir qator bor (ko'k qahramon to'q sariq kepka va oyoq kiyimida ko'rinadi).
  - B: rang tanlanganda uch qator birga o'zgaradi (tana, uning och va to'q tusi — dars hisoblaydi; kod oynasida uchala qator yonadi) — qahramon yaxlit bir rangda, lekin «bitta rang — uch qator».

## KOD
- **Fayl** `src/sinov/OyinimSinov.jsx` — skelet Foundation darsidan `cp` (ASOS 3): Stage, Mentor, Zoomable, QTest, takrorlash oynasi, arena; kartochka, nishon, uyga vazifa — darvozalar ruxsat bersa olib tashlanadi. `LESSON_META.lessonId = 'sinov-02-oyin-v1'`.
  Sarlavhada `CoinHamyon` (`useCoin('sinov-02-oyin-v1')` → `{ soni, qosh(id) }`). Umumiy: `SinovAsos.jsx` — `CoddyCampBlok`, `Tadbirlar`, `KursYoli`, `MaoshTaxmin`, `SinfDoskasi`, `QrKod`, `havolaYasa`/`havolaOqi`, `SinovYakun`, `OYINLAR` (9-ekran faktlari — shu ro'yxatdan), `SAYT_MANZIL`.
- **Import (tahrirsiz):** `../0-Modull/KodAsos.jsx` — `oyinHtml`, `kodTokenlar`, `KOD_RANG`; `../0-Modull/namunaOyin.gen.js` — `NAMUNA_OYIN_HTML`, `NAMUNA_OYIN_HTML_RU` (kod oynasi butun faylni ko'rsatadi, 450 qator; `NAMUNA_OYIN_KOD` — faqat 166 qator, bu darsga yetmaydi).
- **O'yin holati — bitta manba** `oyinim = { nom, rang, tezlik, sakrash, tanga }` (boshlang'ich: `null, '#FF7A1A', 4, 13, 10`). Almashtirish ro'yxati (`almashtir`) shundan yig'iladi; har bo'lak o'yin HTML'ida aynan bir marta uchraydi (node bilan tekshirildi):
  - nom: `'"TANGA OVCHISI"'` → `'"' + nom + '"'` (ru: `oyinHtml` o'zi `ruKod` bilan `"ОХОТНИК ЗА МОНЕТАМИ"` ni topadi — ruscha kodda ham bir marta)
  - rang: `'ctx.fillStyle = "#FF7A1A";\n  box(x, y, w, h, Math.min(10, w / 3));'` → o'sha matn, rang almashgan (377-qatordagi tugma rangi tegilmaydi; D02-3 B tanlansa — 312 va 317 ham)
  - tezlik `'const startSpeed = 4;'` · sakrash `'const jumpPower = 13;'` · tanga `'const coinValue = 10;'` → yangi son
  - 5-ekran: `'const gravity = 0.7;'` → `0` · `'const startSpeed = 4;'` → `-4` · `'const hero = { x: 70, y: 260, size: 36,'` → `size: 150,` · `'const startLives = 3;'` → `100` (ustiga faqat nom va rang)
  - 6-ekran: faqat nom va rang (D02-1 A); B tanlansa — hammasi.
  Kod oynasi matni = `almashtir` qo'llangan `NAMUNA_OYIN_HTML` (o'quvchi ko'rgan kod va ishlayotgan o'yin bitta matndan). Qator raqamlari matn bo'yicha topiladi (qo'lda yozilmaydi); o'yin fayli o'zgarsa — yig'ishda xato.
- **`KodOyna`** (shu darsda): `kod`, `oraliq` ([boshi, oxiri] — ko'rinadigan qatorlar, ichida aylanadi, butun fayl), `bosiladi` (qator → `onQator(n)`), `togri`, `ozgargan` (sariq fon), `rangKvadrat` (hex oldida kvadratcha: `/#[0-9A-Fa-f]{6}/`).
  Ranglar `KOD_RANG`, tokenlar `kodTokenlar`. Telefonda qator ≥ 40 px, gorizontal aylanish faqat kod oynasi ichida. Xato qator — qizil 0,6 s; reduced-motion — darhol.
- **`OyinOyna`**: `iframe srcDoc={oyinHtml({ almashtir, demo, til })}` `sandbox="allow-scripts"`, `key` har o'zgarishda +1 (`const` — qayta yuklash shart). Sarlavhada nom (`oyinim.nom || 'Tanga ovchisi'`), ⛶ (DE-230; telefonda yo'q), ↻.
  Bo'sh joy tugmasi sahifani siljitmaydi (o'yin `preventDefault` qiladi — fokus iframe ichida). Ochko: `message` hodisasi, `e.data.manba === 'tanga-ovchisi'` va `e.source === iframe.contentWindow`; demo rejimdagi xabarlar vazifaga sanalmaydi.
  Rejimlar: 0 — qo'lda · 1 — demo · 2, 3 (tezlik, rang, sakrash, tanga), 5 — demo · 3 (nom kartasi) — qo'lda (boshlash kartochkasi ko'rinsin) · 6 — qo'lda · 13 (maket ichida) — demo.
- **Sakrash o'lchagichi** — `sakrashBalandligi(J, g = 0.7)`: o'yinning o'z formulasi bilan sanaladi (`v = -J; y = 0; har kadrda v += g; y += v`; eng kichik `y`) → 9: 53 · 13: 114 · 15: 153 · 18: 222 · 20: 276 · 26: 470 (node'da o'yin kodi bilan bir xil chiqdi).
  O'lchagich shkalasi 0–480, 360 da kulrang chiziq «O'yin maydoni balandligi».
- **3-ekran nom maydoni:** `"`, `\`, `<`, `>`, qator uzilishi olib tashlanadi (har biriga o'z xabari); ≤ 18 belgi; `trim` dan keyin bo'sh — o'yinda asl nom, xabar. Yozish to'xtagach 600 ms da qayta yuklash. O'zbekcha apostrof ruxsat.
  Rang: 6 tugma + `<input type="color">`; qiymat `/^#[0-9A-Fa-f]{6}$/` bo'lmasa — qo'llanmaydi.
- **5-ekran:** karta tartibi 1–4; taxmin tugmalari MD'dagi tartibda, har kartada uchta (to'g'ri: A, B, C, B). Taxmin tanlangach o'yin yuklanadi, natija qutisi va sabab; 1,2 s dan keyin keyingi karta (reduced-motion — darhol).
  Natija va sabab matnlari qotirilgan — chunki kod va qiymat qotirilgan (A-8 dagi node tekshiruvi; sinov skriptida takrorlanadi).
- **6-ekran:** holat `{ rejim: 'mashq' | 'u1' | 'u2' | 'tugadi', urinishlar: [] }`; urinish — tugma bosilgandan keyingi birinchi «tanga-ovchisi» xabari (`score`). Medal — o'yindagi `medal()` chegaralari (150 · 80). `SinfDoskasi` kaliti `rekord`, 12-ekranda `viktorina`.
- **13-ekran:** `havolaYasa('oyin.html', { v: 1, l: til, n: nom, r: rang, t: tezlik, s: sakrash, q: tanga })` (nom bo'sh bo'lsa `n` yo'q). Uzunlik ≈ 130 belgi — QR oson o'qiladi (umumiy sinov 600 gacha).
  «Linkni nusxalash» — `navigator.clipboard.writeText`, xato bo'lsa link matni `select()`.
- **Ko'rish sahifasi** `src/sinov/korish/oyin.html` (shu dars agenti yozadi): `havolaOqi()` → qiymatlar tekshiriladi (nom ≤ 18 va filtr · rang hex · tezlik 1–9 · sakrash 6–26 · tanga 0–100; tashqarisi — asl qiymat) →
  sahifa: tepada o'yin nomi (`<title>` ham), ostida o'yin (`iframe srcdoc`, sahifa enicha, 16:9), pastda «Sakrash — ekranga tegish. Telefonni yotqizsangiz, o'yin kattaroq ko'rinadi.» Telefonda sakrash ishlaydi: o'yin `canvas` ga `pointerdown` bog'langan (446-qator), `touch-action: manipulation`.
  Link buzuq yoki bo'sh — asl o'yin va bir qator «Link to'liq emas — asl o'yin ochildi.» Til — `l` (yo'q bo'lsa uz).
- **Saqlash** `ccCode:sinov-02-oyin-v1:ish` (✎ kod: `ccSinov:` prefiksi preview-keys darvozasida yo'q; `ccCode:` — bor): `{ oyinim, birinchiOchko, s2: { qator, son }, s3: { tanlangan }, s5: { [karta]: taxmin }, rekord: { urinishlar }, s9: { [oyin]: taxmin }, telefon }` — sahifa yangilansa, o'yin va natijalar joyida.
  Har `localStorage` murojaati `try/catch` ichida (yopiq bo'lsa — dars xotirasiz ishlayveradi).
- **14-ekran:** `SinovYakun bugun={[…3 qator…]}` — qatorlar saqlangan holatdan yig'iladi: 1 — o'zgargan sozlamalar ro'yxati (bo'sh bo'lsa: «**O'ynadim** — «Tanga ovchisi» o'yinini va kodini ko'rdim»); 2 — tajribalar soni; 3 — rekord bor bo'lsa ochko, yo'q bo'lsa «**Telefonimga oldim** — o'z o'yinimni».
- **Chegaraviy holatlar:** o'yin xabari kelmasa (iframe bloklangan) — 0-ekran coini o'tkaziladi, 6-ekranda «O'yin natijasi kelmadi — ↻ bilan qayta oching»; kod oynasi va o'yin bir balandlikda, 1280×800 da pastki navigatsiya (≈80 px) ostiga tushmaydi;
  390×844 da hamma narsa bir ustunda: 3-ekranda kartalar — bir qatorda kichik tugmalar, kod oynasi 9–11 qator ko'rinadi.
- **Tekshiruv (sinov skripti, node + playwright-core):** har almashtirish bo'lagi bir marta topiladi (uz va ru); 5-ekranning to'rt oqibati va sakrash balandliklari o'yin kodini bajarib qayta tekshiriladi (sinov papkasidagi skriptda, A-8 dagi raqamlar bilan);
  QR → link → `havolaOqi` → ko'rish sahifasidagi o'yin sozlamalari (nom, rang, tezlik) haqiqatan qo'llangani; coin bir vazifani ikki marta sanamaydi.
- **Ruscha:** hammasi `tr({ uz, ru })`; kod nomlari ikkala tilda bir xil; o'yin — `oyinHtml({ til })` (qator raqamlari ikkala tilda bir xil — `ru-almash.mjs` qoidasi).
- **Darvozalar:** `npm run gates -- src/sinov/OyinimSinov.jsx` · `npm run lint:jsx` · `npm run lint:til` · DE-227/228/230: 15 ekran 1280×800 va 390×844, holatlar — tanlovdan oldin/keyin, 3-ekranning har kartasi, 5-ekranning to'rt tajribasi, 6-ekran urinishlari, 13-ekran ochildi/ochilmadi.
