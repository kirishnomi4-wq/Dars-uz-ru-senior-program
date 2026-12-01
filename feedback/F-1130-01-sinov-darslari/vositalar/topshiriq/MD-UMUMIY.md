# Topshiriq (umumiy qism): sinov darsi uchun MD v3

Siz CoddyCamp'ning **bepul sinov darsi** (kursga hali yozilmagan 13–17 yoshli Toshkent o'smiri) uchun MD v3 yozasiz — o'quvchi ko'radigan HAR so'z, har ekran. Kod shu matndan quriladi.
Darsning maqsadi — bola qiziqib, kursga qaytib kelishi. U birinchi daqiqadan o'zi qiladi, oxirida o'zi yasagan narsani telefonida olib ketadi va CoddyCamp hayotini (coin, sovg'alar, tadbirlar, kurs yo'li) bosib ko'radi.
Ish papkasi: `/home/kali/Desktop/internetLesson`; `DIR = feedback/F-1130-01-sinov-darslari`.
**Yozadigan fayllaringiz faqat ikkita:** `DIR/<FAYL>` (dars MD'si) va `DIR/vositalar/md-natija/<NN>.json` (xulosa). Boshqa hech narsa tahrirlanmaydi (`.jsx`, `SINOV-ASOS.md`, qonun/jurnal fayllari, `App.jsx`, memory). Commit yo'q. Brauzer yurgizilmaydi.

## Avval o'qing (taxmin emas)
1. `DIR/SINOV-ASOS.md` — **to'liq**. Bosh hujjat: qarorlar, qoidalar, sizning darsingiz ekranlari jadvali (4-bo'lim — tartib va mazmun tasdiqlangan), IT olami (5), umumiy komponentlar (6 — ularning matni u yerda yozilgan, siz QAYTA YOZMAYSIZ, faqat «`CoddyCampBlok` (toplam: …)» deb ko'rsatasiz), faktlar (7 — faqat shular), rasmlar (8).
2. `konveyer/1-MD.md` — MD v3 formati, qolip turlari, tekshiruv ro'yxati.
3. Format namunalari (tuzilishi, uzunligi, ohangiga taqlid qiling): `feedback/F-1125-50-foundation/15-AiOyin-v3.md` (prompt, o'yin, kod oynasi), `feedback/F-1125-50-foundation/01-Algoritm-v3.md` (kodsiz interaktiv dars), `feedback/F-1125-50-foundation/arxiv-dastur-2511/YAKUNIY-02-AiThink.md` (AI darsi, kodga o'tgan va tasdiqlangan).
4. `MATN_KORPUS.md` (katta — grep bilan): «§JIDDIY», «§KIRISH-JAVOB», «§SARLAVHA-TA'RIF», «§BOSILADIGAN-NOM», «§QAROR-CHORLOV», «§PROMPT-HIMOYA», «229. «ASBOB»», «230. BITTA DARSDA», «231. NOM ICHIDAGI», «181», va oxiridagi F-1129-01 bloki (§CHI-SAVOL, §NECHCHI, §EGA, §MUROJAAT, §TAKROR-FE'L, §KALKA, §QO'SHIMCHA-ULANISHI).
5. `DARS_ETALON.md` — «226-QONUN» … «230-QONUN». `konveyer/QURISH_KARTASI.md` — T va P qatorlari.
6. Darsingizga xos manbalar — sizga berilgan xabarda.

## Majburiy qoidalar
- **Ekranlar** — SINOV-ASOS 4-bo'limdagi jadval, AYNAN shu tartib va mazmun. Chetlashish kerak bo'lsa — «Savollar»da sabab bilan.
- **Har ekran** MD'da: `## N · Nom  ← qolip turi` · daqiqa · Sarlavha (≤55 belgi, qavsda soni) · Mentor (≤2 gap, sarlavhani takrorlamaydi) · **Maket** (nimalar chiziladi: qurilma ramkasi, holat qatori, tugmalar, material, ranglar — bir qarashda taniladigan haqiqiy narsa) · **Harakat → Vizual o'zgarish** (bola nimani bosadi/yozadi → ekranda nima o'zgaradi → bir qator sabab) · ekrandagi HAR yozuv (tugma, yorliq, izoh, xato/yakun xabari) · **Coin:** qaysi bajarilgan vazifa hamyonga belgi qo'shadi (vazifa id: `s<ekran>-<qisqa>`). «Davom etish uchun bosing» turidagi ma'nosiz tugma yo'q.
- **Halollik.** AI natijasi — yo brauzerda haqiqatan hisoblanadi, yo «namuna javob» deb yoziladi. Gemini belgisi faqat ustoz proyektorda Gemini'ni haqiqatan ishlatadigan joyda. Kod natijasi haqiqiy (kod bo'lsa — `node -e` bilan tekshiring).
- **Faktlar** — faqat SINOV-ASOS 7-bo'lim. Brend nomi soxta xabarda/ilova belgisida yo'q.
- **Matn.** Sodda adabiy o'zbek tili, «siz»; bolalarcha jonlantirish yo'q; o'ylab topilgan ismli qahramon yo'q («o'quvchi», «ustoz», «do'stingiz»); misollar Toshkent o'smiri hayotidan (maktab, metro, Telegram, futbol, o'yinlar, kino). Emoji yo'q. Kafolat so'zlari yo'q («albatta», «100%», «darrov ishga kirasiz»). Sotuv ohangi yo'q — CoddyCamp haqida faktlar va bolaning o'z tajribasi gapiradi.
- **Testlar.** 2 ta ballik savol (4 variant, uzunligi teng, kalit so'z faqat to'g'rida emas; to'g'ri izohi bitta qisqa gap; xato izohi ≤60). Har ballik test uchun qisqa takrorlash oynasi — 3 karta. Viktorina (arena) — 12 qisqa savol, faqat shu dars bo'yicha, to'g'ri javob o'rni: A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12.
- **Uyga vazifa, kartochkalar, nishonlar — YO'Q** (sinov darsi). Yakun — `SinovYakun`: «Bugun nima qildim» — 3 qator (qalin fe'l bilan, bolaning o'z ishi).
- **Musobaqa** — ASOS 2-bo'lim 9-band («Sinf doskasi»; «jonli», «hamma ekranida» deyilmaydi).
- Oxirida: «## Savollar» — faqat haqiqiy ochiq qarorlar (0–3 ta), tavsiya birinchi; «## KOD» — kod uchun eslatmalar (komponentlar, holatlar, tekshiruv qoidalari, chegaraviy holatlar, saqlash kaliti `ccSinov:<lessonId>`).

## Yozgach
1. `cd /home/kali/Desktop/internetLesson && nice -n 19 npm run lint:til DIR/<FAYL>` — 0 error bo'lmaguncha tuzating; warn'larni ham imkon qadar.
2. O'z-o'zini tekshirish (natijasi hisobotga): ekranlar soni va tartibi ASOS bilan bir xil · har ekranda Maket va «Harakat → Vizual» bor · viktorina 3/3/3/3 · sarlavhalar ≤55 · faktlar faqat 7-bo'limdan · «o'tgan darsda» yo'q · kod natijalari `node` da tekshirildi.
3. `DIR/vositalar/md-natija/<NN>.json`: `{ "nn": "<NN>", "nom": "…", "fayl": "…", "ekranlar": <son>, "lint_toza": true|false, "xulosa": "<3–5 gap>", "savollar": [ … ], "coin_vazifalar": ["s2-saralash", …], "shubhalar": ["…"], "asosga_taklif": ["…"] }`.

## Yakuniy javobingiz (qisqa, 150 so'zgacha)
Fayl yo'li · ekranlar soni · lint natijasi · coin vazifalari soni · eng muhim 2–3 shubha · ASOS'ga takliflar.
Keyingi bosqichda (MD ko'rilgach) xuddi shu darsning KODINI ham siz yozasiz — shuning uchun «## KOD» bo'limini o'zingiz uchun aniq yozing.
