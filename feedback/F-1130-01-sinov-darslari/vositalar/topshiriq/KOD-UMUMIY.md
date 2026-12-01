# Topshiriq (umumiy qism): sinov darsi KODI — MD v3 dan

Siz o'zingiz yozgan (va bosh seans ko'rib qabul qilgan) MD bo'yicha sinov darsining kodini yozasiz. Ish papkasi: `/home/kali/Desktop/internetLesson`; `DIR = feedback/F-1130-01-sinov-darslari`.
**Sifat — qat'iy qonun.** Bu dars kursga yozilmagan bolani ushlab qolishi kerak. Foydalanuvchi har ekranni o'zi ko'radi va mehr bilan qilinmagan joyni darhol sezadi: oddiy chiziqli karta, oq quti, kesilgan matn, nav ostida qolgan tugma — rad. Har maket bir qarashda taniladi (telefon — haqiqiy telefon, o'yin — jonli o'yin, sayt — haqiqiy sayt). Tez emas — sifatli.

## Yozadigan fayllaringiz (faqat shular)
- `src/sinov/<DARS FAYLI>` (sizga berilgan).
- 2-dars: `src/sinov/korish/oyin.html` · 3-dars: `src/sinov/korish/sayt.html` (QR ko'rish sahifasi, quyida).
- `DIR/vositalar/dars<NN>/` ichidagi sinov skriptlari va suratlar.
- O'z MD faylingiz — faqat kod bilan matn orasida farq chiqsa, MD'ni haqiqatga moslab (hisobotda yozing).
Tegilmaydi: `src/sinov/SinovAsos.jsx` (QOTIRILGAN — faqat import; kamchilik bo'lsa hisobotda yozing, o'zingiz tuzatmang), `src/sinov/rasm/` (o'qiladi), boshqa darslar, `src/0-Modull/*` (faqat import: `KodAsos.jsx`), `src/qolip`, `src/compilator`, `src/live`, `src/skelet`, `App.jsx`, `LMS_REESTR.json`, `DIR/vositalar/dars.mjs` (umumiy vosita — o'zgartirish kerak bo'lsa hisobotda), `SINOV-ASOS.md`, qonun/jurnal fayllari, memory. Commit yo'q.

## Avval o'qing
1. `DIR/SINOV-ASOS.md` (to'liq) va o'z MD'ingiz — **manba-haqiqat**: ekranlar tartibi va matnlar so'zma-so'z shundan.
2. `src/sinov/SinovAsos.jsx` — eksportlar va proplar (fayl boshidagi izoh). `CoddyCampBlok`, `Tadbirlar`, `KursYoli`, `MaoshTaxmin`, `SinfDoskasi`, `QrKod`/`havolaYasa`/`havolaOqi`, `CoinHamyon`/`useCoin`, `SinovYakun` — QAYTA YOZMANG, import qiling; uslubi uchun `<style>` ga `${sinovAsosCss(T)}`.
3. Namuna dars (asos) — pastda «Asos». `src/0-Modull/KodAsos.jsx` — kerakli qismlar (`oyinHtml`, `oyinKodi`, `MiniKod`, `kodYurgiz`, `xatoTarjima`) import qilinadi.
4. `DARS_ETALON.md` — «226-QONUN» … «230-QONUN». `konveyer/QURISH_KARTASI.md` — T, P, S. `konveyer/2-QURUVCHI.md`.
5. Foundation kod topshirig'i — tajriba va tuzoqlar: `feedback/F-1125-50-foundation/vositalar/topshiriq/KOD-UMUMIY.md` (kod oynasi kelishuvi, sifat qoidalari, tekshiruv tartibi — shu yerda ham amal qiladi; Foundation'ga xos qismlar — KodXaritasi, BugunSozlar, `m0-NN` — bu yerda yo'q).

## Asos
- **1-dars:** `cp src/0-Modull/AlgoritmLesson.jsx src/sinov/AiOrgatSinov.jsx` · **2-dars:** `cp src/0-Modull/AiOyinLesson.jsx src/sinov/OyinimSinov.jsx` · **3-dars:** `cp src/0-Modull/AiOyinLesson.jsx src/sinov/SaytimSinov.jsx`. Asl fayllar tegilmaydi. 3000+ qatorli faylni bir marta o'qing, keyin `grep -n` / `sed -n` bilan ishlang.
- Infra namunadan qoladi (Stage, Mentor, Zoomable, `QuestionScreen`, `RecapOverlay`, arena/`QuizArena`, progress saqlovi, `onFinished`/`sealPayload`). Sinov darsida YO'Q: kartochkalar, nishonlar, uyga vazifa, «Yangi kelganlar uchun», KodXaritasi/BugunSozlar — darvozalar ruxsat bersa to'liq olib tashlang (o'lik kod qolmasin); darvoza talab qilsa — minimal qoldiring va hisobotda yozing. Podium o'rnida — `SinfDoskasi`.
- Kontent qatlami MD bo'yicha: `LESSON_META` (lessonId, lessonTitle), `SCREEN_META`, `INLINE_KEYS`, `RECAPS`, `QUIZ_BANK` (12, 3/3/3/3), ekran komponentlari, yakun (`SinovYakun`), eksport nomi, CSS.
- **Coin:** sarlavhada `CoinHamyon`; MD'dagi har «Coin:» vazifasi bajarilganda `qosh('<id>')`.
- Matnlar MD'dan so'zma-so'z. Ruscha — keyingi bosqich: hozir `tr({ uz: … })`.
- Rasmlar faqat `src/sinov/rasm/` (import) yoki chizilgan SVG/CSS. Tashqi rasm URL yo'q.
- Ranglar: `T.*` tokenlari yoki izohli konstanta. Tugma — `QTugma`/`QChip` yoki «// qolip-maket: klass» izohi bilan.
- **CSS shablon satri ichida (izohda ham) backtik YO'Q. Bir qatorli funksiya ichida `//` izoh YO'Q.** Emoji o'quvchi matnida yo'q. E'lon qilinmagan o'zgaruvchi yo'q.

## Darsga xos texnika
- **1-dars (kamera AI):** TensorFlow.js + MobileNet + KNN — CDN'dan dinamik yuklash (`<script>` qo'shish, versiya qotirilgan: `@tensorflow/tfjs@4.x`, `@tensorflow-models/mobilenet@2.1.1`, `@tensorflow-models/knn-classifier@1.2.6` — mavjud versiyalarni npm/jsdelivr'dan tekshiring), yuklanayotganda chiroyli holat, xato/internet yo'q → avtomatik chizish rejimi (kutubxonasiz kichik KNN: rasm 16×16 ga keltirilib, eng yaqin qo'shnilar). Kamera so'rovi faqat tugma bosilgandan keyin; ruxsat berilmasa — chizish rejimi taklifi. Spam saralagich (2-ekran) — haqiqiy so'z-sanagich (naive Bayes) brauzerda. «Mening AI'im» kartasi — `<canvas>` → PNG yuklab olish.
  Sinov: playwright `args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']` (soxta kamera) — yig'ish/o'rgatish/taxmin quvuri ishlashini tekshiring; chizish rejimini sichqoncha harakati bilan to'liq sinang (3 shakl × 6 rasm → o'rgatish → yangi shakl to'g'ri taniladi).
- **2-dars (o'yin):** o'yin — `oyinHtml({ almashtir, … })` (KodAsos) `iframe srcdoc` da; sozlama o'zgarsa o'yin darhol qayta yuklanadi. Kod ko'rinishi — haqiqiy o'yin kodi qatorlari (`oyinKodi`). Ochko — o'yinning `postMessage` xabaridan. **Ko'rish sahifasi** `src/sinov/korish/oyin.html`: o'zi yetarli bitta HTML (React'siz) — `#` dagi ma'lumotni `havolaOqi` bilan bir xil formatda o'qiydi (base64url JSON), o'yinni shu sozlamalar bilan ochadi; telefonda to'liq ekran, sakrash — ekranga tegish; buzuq havola → chiroyli xabar. O'yin HTML'i namunadan yig'ish vaqtida olinadi (fayl nusxasi emas — `yig` skripti; qanday qilishni hisobotda yozing).
- **3-dars (sayt):** kod oynasi — `src/compilator/HtmlCompiler.jsx`; sayt qolipi bola tanlovlaridan to'ldiriladi; 4 topshiriq tekshiruvi haqiqiy (manbada nima o'zgargani). **Ko'rish sahifasi** `src/sinov/korish/sayt.html`: havoladagi matn/rang/rasm bilan o'sha qolip, telefonbop; matn xavfsiz chiqariladi (HTML sifatida emas — `textContent`).

## Tekshiruv (topshirishdan oldin, tartib bilan)
Og'ir brauzer ishi — faqat o'z navbatingizda: **1-dars** `flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 …` · **2-dars** `flock /tmp/sinov-chrome-2.lock nice -n 19 taskset -c 4-7 …` · **3-dars** `flock /tmp/sinov-chrome-3.lock nice -n 19 taskset -c 8-11 …`.
1. `nice -n 19 npm run gates -- src/sinov/<DARS FAYLI>` — hamma darvoza toza (N/N); `nice -n 19 npm run lint:jsx` — sizning faylingiz bo'yicha 0.
2. `QUIZ_BANK` 3/3/3/3.
3. `cd DIR/vositalar && <navbat> node dars.mjs hammasi <NN>` → `dars<NN>/surat/d01…`, `m01…`, varaqlar; **sahifa xatosi 0**.
4. **Ko'z ko'rigi (majburiy):** varaqlarni va shubhali ekranlarning to'liq suratini `Read` bilan oching — bir qarashda taniladimi, kesilgan/ustma-ust/toshgan, nav ostida qolgan, bo'sh joy, telefon ko'rinishi. Topilganni tuzatib qayta oling (maks 3 aylanish).
5. **Oqim sinovi** `DIR/vositalar/dars<NN>/oqim.mjs` (playwright-core, `/usr/bin/google-chrome`; namuna — `feedback/F-1125-50-foundation/vositalar/dars15/oqim.mjs` yoki `dars3/oqim.mjs`): har interaktiv ekranni haqiqatan bosib/yozib o'ting — tanlovdan keyingi, xato va yakuniy holatlar suratini oling (`dars<NN>/oqim/*.png`, 1280×800; eng muhim 4 holat 390×844 da ham), `Read` bilan ko'ring. QR: chizilgan QR → jsQR (`feedback/F-1125-50-foundation/vositalar/dars17/qr-sinov.mjs` usuli) → havola → ko'rish sahifasi ochiladi va to'g'ri ko'rinadi (surat).
6. Sadoqat: MD'dagi har ekran matni kodda bormi — farqlar ro'yxati.

## Hisobot (250 so'zgacha)
Fayl(lar) · darvozalar N/N · lint:jsx · sahifa xatolari · oqim sinovi natijasi · ko'z ko'rigida tuzatilgan nuqsonlar · QOLGAN nuqsonlar (aniq: ekran, o'lcham, nima) · MD o'zgarishlari · SinovAsos'ga takliflar · eng muhim 6 surat yo'li.
