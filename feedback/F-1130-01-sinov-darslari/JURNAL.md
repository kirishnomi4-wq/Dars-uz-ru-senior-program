# F-1130-01 · Sinov darslari — JURNAL

## 2026-11-30 14:20–14:57 · Figma tahlili → konsept → tasdiq → qurilish boshlandi

**Foydalanuvchi (14:05):** «bugungi ishimiz sinov darslari, 3 ta sinov darsi bor ekan, Chrome'ni och, Figma'dan Senior Program'ga kir… shu 3 ta darsni zo'r qilib qurishimiz kerak, boshqacha, maksimal — bolani ushlab qolishimiz kerak».
**Figma** (Senior Program → UZB → Foundation, 1–3-qator): 20/16/11 slayd; bola o'zi ishlaydigani 5 ta (monkeytype, typeracer, `console.log`, Kahoot/Blooket). Nuqsonlar: ma'ruza, uyga natija yo'q, ustoz slaydi namuna («Alex Johnson»), takror, o'zbekcha sahifada ruscha matn, eskirgan fakt. Saqlanadi: tadbirlar, hakaton, bitiruv, coin va sovg'alar, maoshlar.
**Konsept v1** (reja + 9 savol) → foydalanuvchi: «qiziqarli bo'lsin, coin va boshqa tushuntirishlar ham bo'lsin; avval qanday ko'rayotganingni ko'rsat» → **konsept v2**: 3 dars ekranma-ekran (15/15/14, 90 daq, bola 71/69/66 daq), asosiy ekran maketlari, CoddyCamp bloki, texnik tomoni.
**Javoblar (14:40):** coin — vazifalarni bajarib olinadi · sovg'a narxlari — hozirgiday · Figma suratlari — olinsin · musobaqa — sinf doskasi, yuqori o'rinlarga katta sovg'a · maoshlar — Figma'dagidek. Agentlar va QA sayti — ruxsat.
**Qilindi:** Figma'dan 11 slayd yuqori o'lchamda (Chrome, ko'rish rejimi, zoom+surat) → 32 ta kesilgan surat `src/sinov/rasm/`; `SINOV-ASOS.md`; topshiriqlar; `vositalar/dars.mjs` (Foundation vositasidan, ekran soni darsdan); 4 agent yuborildi (umumiy komponentlar + 3 MD).
**Qaror:** coin soni yozilmaydi — faqat bajarilgan vazifa soni (bitta vazifa necha coin ekanligi noma'lum — savol Q1).

## 01.12 01:40 — F-1130-04 RU (uchala dars + saytQolip + korish sahifalari)
- Nima: «ruschani boshla», keyin «kechasi mustaqil ishla, shu URL'ga yangila». 1353 `{ uz }` satr + ~80 oddiy satr ruschaga; spam/qolip/ko'rish sahifalari tilga moslandi (tafsilot — DAVOM.md «▶▶▶ 01.12 01:40»).
- Hukm: gates 13/13 ×3 · uz regressiya 26/26, 38/38, 10/10 · ru 3-dars 12/12, spam ru ✓, ai.html ru ✓ · ru suratlar ko'z bilan ko'rildi · saytda ru 3/3 xato 0 · LMS smoke 3/3.
- Qidirildi (sinf-supurish): tr() tashqarisidagi o'zbekcha literal — 3 dars, uzqoldiq skaneri: qolgani faqat soxta signal (jsx uz qiymatlari).
- Muhrlanmadi: bu fidbek emas (tarjima) — qonun/korpusga yangi band yo'q. Vosita: `vositalar/ru-yoq.mjs` (tpl ichki `${…}` endi aynan qoladi).
