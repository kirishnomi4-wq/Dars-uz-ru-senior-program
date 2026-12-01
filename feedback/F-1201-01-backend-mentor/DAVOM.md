# F-1201-01 — Lead mentor: «Backend: Node-Express + PostgreSQL — darslardagi muammolar» (26.11 PDF)

Manba: `Backend_moduli_muammolar.pdf` (shu papkada). Modul: sayt `m4` bloki = LMS 5-Modul (CRM 75, qatorlar 2462–2477).
Mentor CRM sarlavhalarini ko'rgan — bizning dars nomlari boshqa (`lms/5-M/_CRM_MOSLIK.md`).

## Qaror (01.12 13:1x, foydalanuvchi: «1–6 tavsiyang maqul, toliq halol o'ylab barchasini»)
1. `.env` — 8-amaliyotda parol birinchi kerak bo'lgan joyda (a2) qisqa qadam; 13 promptlari `.env` bilan; 11 matni «allaqachon ishlatdingiz» ga moslanadi. 7-PM darsiga slayd QO'SHILMAYDI.
2. 8↔9 tartib almashadi (8-amaliyot sarlavha izohi ham «API/Postman'dan keyin» degan — asl reja tiklanadi). Dars kalitlari (m4-08/m4-09) o'zgarmaydi.
3. 1↔2 tartib qoladi (2-dars 9-ekrani 1-darsdagi jadvalga tayanadi).
4. Modul o'xshatishi — pochta; 5-darsdagi alohida o'xshatish va 9-darsdagi «ofitsiant» olinadi.
5. 13-amaliyotga «Ulgurmadingizmi?» — tayyor server/baza.
6. 6-dars uy vazifasiga brauzerda SQL muqobili + ustun turlari shpargalkasi.

## Ish ro'yxati (✅ bajarildi · ⬜ navbatda)
- ✅ A. `.env` (13:5x): 8 a2 — .env/.gitignore karta + prompt/qadam/tekshir; 13 a2 — xuddi shunday; 11 s10 mentor — «CRUD amaliyotida baza parolini shu yerga yozgansiz». 10-amaliyotda parol yo'q (8-server ishlatiladi). Kodlar vaqtinchalik PostgreSQL'da (scratchpad, :55432) to'liq sinaldi: 8 — GET/POST 201/PUT/DELETE/404 ✓; 13 — spots/enter 201/exit/404/revenue {total}/CORS ✓.
- ~~eski:~~ `.env`: 8 (TAYYOR + a2 karta/prompt/qadam/tekshir) · 13 (TAYYOR + prompt + qadam) · 11 (matn moslash)
- ✅ A2. 225-qonun supurish: 8 va 13 TAYYOR'da `npm pkg set type=module` yo'q (4-darsda bor)
- ✅ B. (+ «ikki terminal»: 10 a1 da bitta terminal oynasi → ikki alohida terminal rasmi; 10 darvozasi 12/13 → 13/13, tell yiqilishi shu savol edi) 10-dars test: `res.json()` savoli → saytdagi `response.json()`; to'g'ri javob o'rni o'zgarmaydi
- ✅ C. App.jsx + texnik-demo (TexnikDemoApp) tartib; 9 s«ko'prik» «o'tgan darsdagi CRUD» → «PostgreSQL darsidagi»; yo'l-yo'lakay 7 (PmLesson12) «O'tgan darsda uchta narsa» → «Ilova nimani eslab qolsin?» darsida (o'tgan dars SQL edi). LMS_REESTR tartibi — faqat lms-farq.mjs; CRM tartibi — foydalanuvchi. 8↔9: App.jsx tartib + darslar ichidagi «keyingi/oldingi dars» havolalari
- ✅ D. 4: s8 NestJS → «Bugungi so'zlar» (Node.js/npm/Paket/Express; endpoint yo'q — s9 testi), id/o'rin saqlandi; arena NestJS → `node server.js` (kalit 1); kartochka NestJS → Port; ECONNREFUSED kartochkasi → ma'nosi; recap'da NestJS bitta gap (6-Modul). ECONNREFUSED ko'rgazmasi qoldi. 4-dars: NestJS kartasi → bir gap; ECONNREFUSED yodlatilmaydi
- ✅ E. 9: ofitsiant/jo'natma ikki joydan olindi (pochta qoldi). 5: TEGILMADI — «eshik» pochta sahnasining qismi (pochta bo'limidagi eshiklar) va 4-darsdagi endpoint=eshik ko'prigi; tavsiyam o'qimasdan aytilgan edi — foydalanuvchiga aytiladi. Modul darajasida qolgan: 4 do'kon → 5 pochta (4-dars o'xshatishini qayta yozish — alohida qaror). O'xshatish: 5 (eshik?) · 9 (ofitsiant)
- ✅ F. 1: «likes — ko'pga-ko'p» gapi olindi; TableCard + ColDrag nishonlari «raqam / bog'lovchi»; (FK)/(foreign key) qavslari olindi; s15 mentor atamalarni tanishtiradi; Q_LABELS 14 «Bog'lovchi». Yakuniy sxema (s15, s15b), arena, kartochkalar — PK/FK. 1-dars: ko'pga-ko'p (likes) → olib chiqiladi; PK/FK avval oddiy so'z bilan
- ✅ G. 8 (a2, a3) va 13 (a2): «Xato chiqdimi?» (5–6 band, har biri haqiqiy xato matni bilan sinalgan) + «Tayyor kod». 8 va 13: «Tayyor kod» (Gemini'siz) + «Xato chiqsa» ro'yxati
- 🟡 H. 6: s2 da ustun turlari shpargalkasi ✅. Brauzer-SQL: OneCompiler / DB Fiddle — sayt ishlaydi, lekin yosh chegarasi va kirishsiz ishlashi tasdiqlanmadi (shartlar sahifasi 404 / JS) → foydalanuvchi qarori. Uyga vazifa 5-6 — test turi (psql talab qilmaydi); psql — darsdagi amaliyot ekranida. 6-dars: turlar shpargalkasi + uy vazifasi brauzer-SQL muqobili
- ✅ I. 1: mentor so'zlari hammasi kartochkada bor; 3: tranzaksiya, JOIN bor, relyatsion matnda izohli; 4: Port qo'shildi. Kartochkalar (lug'at) — mentor ro'yxati bilan solishtirish (1, 3, 4)
- ✅ J. `CRM_SARLAVHALAR.md` (15 qator taklif + 2471↔2469 tartib + 2473 tekshiruvi) — foydalanuvchi CRM'da qo'lda. CRM sarlavhalari ro'yxati foydalanuvchiga (2462–2477) + 2473 «bo'sh» tekshiruvi (foydalanuvchi)
- ✅ K. Darvozalar 11 fayl HEAD bilan solishtirildi — yangi yiqilish 0; suratlar 1280/390 uz/ru; DARS_ETALON 231; KORPUS §F-1201; KATTA F-1201-01; PIPELINE_STATE yozuvi; lint:prompt toza.

## Qolgan (foydalanuvchi)
1. Brauzer-SQL sayti — tanlov va yosh shartini ko'rish (yoki qo'shmaslik).
2. CRM: sarlavhalar + 2471↔2469 tartib + 2473 «bo'sh»mi.
3. LMS paket (G retsepti): o'zgargan 9 dars — 01,04,06,07,08,09,10,11,13 (+App tartibi). Arena savol matni o'zgargan: 04 (#9), 10 (#5) — QUIZ_LEARN/Learn savollari qayta chiqariladi.
4. KATTA F-1201-01: bridge + mentor kursi — tuzatilsinmi.
5. Commit — buyruq bilan. Darvozalar har fayl + 1280/390 uz/ru suratlar + jurnal + qonun

## Rad etilganlar (sabab bilan)
- #11 «dars bo'sh» — `AuthEnvLesson.jsx` 3401 qator, 12.11 yuklangan (16405/16404). CRM'da ko'rinmasa — CRM muammosi.
- #2/#12 «HTML mashqi qoldig'i» — matn src'da yo'q; `HtmlCompiler` JS rejimida.
- #3 «tranzaksiya tushuntirilmagan» — alohida ekran bor.
- #4 `"type": "module"` olib tashlash — 225-qonun (21.11 mentor so'rovi).
- #1↔#2 tartib — 3-qaror.

## Sinovda topilgan qo'shimcha (mentor PDF'ida yo'q)
- **Express 5** (`npm install express` → 5.3.0): port band bo'lsa `app.listen` qulamaydi — xatoni callback'ga beradi; `() => console.log('Server…')` yozilgan kod «Server ishlayapti» deb jim chiqib ketadi. Tayyor kodda `(err) => { if (err) return console.error(err.message) … }`, promptlarda «xatoni konsolga chiqar».
- **Node 24**: `"type": "module"` siz `import` xato bermaydi — faqat `MODULE_TYPELESS_PACKAGE_JSON` ogohlantirishi. Xato ro'yxati shunga moslandi (eski Node'dagi matn ham aytilgan).
- 8: a1 da `year` ixtiyoriy, a3 POST esa yuboradi → `column "year" … does not exist` — xato ro'yxatiga yechim bilan.
- 13: RU promptda «сумма tolov» (o'zbekcha so'z) → «сумма оплат (fee)»; revenue javob shakli `{ total }` ikki promptda bir xil.
- Darvozalar: tahrirlangan har fayl HEAD nusxasi bilan solishtirildi — yangi yiqilish 0 (tell/emoji/dark yiqilishlari avvaldan bor).

## ▶▶▶ 01.12 ~14:40 — 2-tur (foydalanuvchi: «1) 18+ bo'lsa ham qo'sh · 2) o'zgarganlarni yangi versiyada yuklaymiz · 3) mentor bergan keraklilarni to'liq qo'shib, keyin shoshilmasdan · 4) xo'p»)
- ✅ #5 Routing s16: «CRUD · to'rt method» kartasi (GET/POST/PUT/DELETE · Read/Create/Update/Delete · misol); 1280/390 surat.
- ✅ #3 kartochka: «SQL — relyatsion», «NoSQL — hujjatli» (soni o'zgarmadi). (Tahrirda regex `{ }` ga urildi → esbuild yiqildi → darhol tuzatildi, darvoza OLDIN=HOZIR.)
- ✅ #6 6-dars amaliyoti: «psql o'rnatilmagan bo'lsa — onecompiler.com/postgresql; har «Run» butun SQL'ni boshidan bajaradi».
- ✅ #2/#12 tekshirildi: 2-dars kompilyatori ochib suratga olindi — `app.js` JS topshirig'i; 12-dars KOD_STARTER — JS (`var booking`). HTML mashqi YO'Q.
- ✅ #8 «boshlang'ich papka» = TAYYOR buyruqlari + .env/.gitignore kartasi + Tayyor server.js (bitta `&&` qatori qilinmadi — Windows PowerShell 5.1 da ishlamaydi).
- ✅ 4) Bridge `BridgeTexAvtoIjaraBackend.jsx`: m4-08 patchi (5/6 bo'lak avtomat, 1 qo'lda) — darvoza OLDIN=HOZIR (emoji), `bridge-olchov` TOZA (17 dars · 390 o'lchov; dev-server ENOSPC → scratch build + preview). Fayl untracked (bridge seansi ishi).
- 🟡 4) Mentor kursi PG-2: bitta satr emas — dars m4-08 ni mentorga tushuntiradi («m4-08 dan oldin parol, Postman», `const PASSWORD = 'password'`, `app.listen` xatosiz). Mazmun yangilanishi kerak: MD → `dev/pg2-matn.py` → RU json → `ru-qur.py` → ovoz tekshiruvi → LMS. MENTOR_DARS_ETALON bo'yicha foydalanuvchi tasdig'i bilan — alohida qadam.
- LMS `farq`: o'zgargan 11 dars (01,03,04,05,06,07,08,09,10,11,13), id o'zgargan 0. Server ogohlantirishi — 55 yangi id boshqa loyihalarniki (bridge/foundation/junior/sinov), bizniki emas. Paket — commit'dan keyin.
- Commit uchun toza to'plam: 11 dars + src/App.jsx + src/texnik-demo/TexnikDemoApp.jsx + feedback/F-1201-01-backend-mentor/. DARS_ETALON/MATN_KORPUS/KATTA'da boshqa seanslarning commitsiz o'zgarishlari ham bor — aralashmasin.

## ▶▶▶ 01.12 ~15:55 — commit + paket (foydalanuvchi: «ha boshla»; Chrome'ni yuklovchiga o'zi ochadi)
- Commit `18138759` — faqat 16 fayl (11 dars + App.jsx + TexnikDemoApp + shu papka). Boshqa seanslarning 41 staged fayli tegilmadi. esbuild 13/13, lint:jsx 0, vite build ✓.
- Paket `yuklash-2026-12-01-prod/` — 11 dars (5-Modul, bo'lim 75), smoke-lms ✓, smoke-preview 11/11, md5 11/11. `--majbur`: 19 commitsiz fayl boshqa seanslarniki (bridge/sinov/skelet/tekshiruv + katalog) — m4 darslari va live/qolip/compilator ularni import qilmaydi (grep).
- Server SHART EMAS: 11 id prod katalogida bor (health 6f9d1be5, catalog 183); «KERAK» — boshqa loyihalarning 55 id'si. README boshiga yozildi; muhrla `--server`siz.
- Learn: `codestrike-savollar --yoz` → faqat 04 va 10 o'zgardi (172/172 tekshir). `LEARN.md`: Learn 3202 (uz 10 / ru 22) va 3208 (uz 6 / ru 18) — joyida tahrir (« » yo'q).
- Navbat: yuklovchi (Chrome) → `yuklangan.csv` → `node scripts/lms-farq.mjs muhrla yuklash-2026-12-01-prod/yuklangan.csv --kim <seans>` → commit (reestr+jurnal+codestrike-savollar, buyruq bilan). CRM: 2471↔2469 tartib + sarlavhalar (foydalanuvchi). Keyin mentor PG-2.

## ▶▶▶ 01.12 ~16:15 — LMS'ga chiqdi ✅
- Yuklovchi (Chrome): 11 dars, 22/22 qator md5 mos (CRM'dan qayta yuklab), Active, tartib/til tegilmagan. Learn 4/4 joyida: 3202 → 18712 (uz 10) · 18724 (ru 22); 3208 → 18852 (uz 6) · 18864 (ru 18); qayta ochib solishtirildi.
- `muhrla … --kim F-1201-01-backend-mentor` (--serversiz) → reestr 172, jurnal qatori @18138759; `farq` 172/172 o'zgarmagan.
- Jurnal diff'ida 21.11 F-1121-01 qatori ham bor (o'sha kuni yuklangan, commit qilinmay qolgan) — haqiqiy tarix.
- Commit kutadi (buyruq bilan): LMS_REESTR.json · LMS_DEPLOY_JURNAL.md · codestrike-savollar (04, 10, ROYXAT) · shu DAVOM.
- Qoldi: CRM 2471↔2469 tartib + sarlavhalar (foydalanuvchi) · mentor PG-2 (alohida, tasdiq bilan).

## ▶▶▶ 01.12 ~16:40 — mentor kursi PG-2 moslandi (foydalanuvchi: «barchasiga ruxsat, to'liq bitiraylik»)
- Commit `0fd8c4e8` — LMS muhri (reestr, jurnal, Learn JSON). Push — foydalanuvchi `!` bilan (xotira qoidasi).
- PG-2 (`PgCrudMentorLesson.jsx`) — faqat o'quvchi darsi m4-08 haqidagi gaplar: 30-ekran (m4-08 kartasi, «to'rt farq», «darsdan oldin»), 31-ekran (4-karta «Parol/baza» yechimi + ovoz), 33-ekran (6-xulosa + eslatma). Mentorning o'z amaliyoti (21-ekran, `parolni yozing`) TEGILMADI — u mentorga Pool'ni o'rgatadi, haqiqiy chiqishlar `pg2-out` ga bog'langan.
- Zanjir: MD → `pg2-matn.py` (5 kalit) → `ru-ajrat.py` (464=464) → `ru/qism/pg2-2.json` 5 kalit + `ru/pg2-sahna.js` 8 joy → `ru-qur.py` (462/464) → `yig.sh` vaqtinchalik papkaga (11 dars teng, faqat PG-2 farq). `ru-txt.py` yurgizilmadi.
- esbuild ✓ · lint:jsx 0 · lint:prompt 0 · ovoz 38–61 so'z, `/` yo'q · suratlar 30/31/33 — 1280 uz/ru, 390 uz, konsol 0.
- LMS paketi: `feedback/F-1029-02-mentor-kurs/lms-2026-12-01-pg2/` (zip + README; md5 `1daf065a…` → `b4898ecb…`) — foydalanuvchi mentor yuklovchisiga beradi.
- Mentor kursi DAVOM.md boshqa seans tahririda (commitsiz) — unga yozilmadi; shu yozuv yetadi.
- Qoldi (foydalanuvchi): push · CRM 2471↔2469 + sarlavhalar · PG-2 zip'ni mentor yuklovchisiga.
