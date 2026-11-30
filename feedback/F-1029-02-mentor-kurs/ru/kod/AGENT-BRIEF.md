# F-1127-30 — agent topshirig'i: mentor darsida RU rejimdagi o'zbekcha qoldiqni yo'qotish

Repo: `/home/kali/Desktop/internetLesson`. Mentor kursi darslari `src/mentor-kurs/`. Har dars bo'laklardan yig'iladi
(`feedback/F-1029-02-mentor-kurs/dev/yig.sh` ni o'qing — qaysi bo'laklar qaysi faylga kiradi). Dars UZ + RU bitta faylda; RU rejimi `?lang=ru`.

## Muammo va qaror (foydalanuvchi tasdiqlagan, o'zgartirmang)
RU rejimda o'zbekcha matn ko'rinadi: kod izohlari, kod ichidagi xabarlar, terminal chiqishi, test nomlari, bot xabari, admin-panel yozuvlari,
ruscha gap ichidagi «To'landi» kabi so'zlar. Qaror «A»:
- **Hammasi ruscha**: kod izohi (`// …`, `# …`), kod ichidagi xabar/log matni, terminal chiqishi, Jest test nomi (`it('…')` va `✓ …` satri),
  bot va panel yozuvi, AI'ga prompt, ruscha matn ichidagi o'zbekcha UI so'zi. Kod ichidagi xabar va terminaldagi o'sha xabar **bir xil** o'giriladi.
- **Asl yozuv qavsda** faqat mentor o'z ekrani/fayli bilan solishtiradigan joyda: amaliyot qadamidagi «Ожидается» (`steps.N.exp`), «Получилось иначе?»
  jadvali (`trouble`), uyga vazifadagi mavjud test/README nomi. Namuna: `в панели «Оплачено» (на экране: To'landi)`, `«неверная подпись» (в терминале: imzo noto'g'ri)`.
- **O'zgarmaydi**: mentor teradigan buyruq va uning so'zlari (`npm run pay -- 1 ikki`, CLI rejim nomlari — birinchi uchragan joyda ruscha matnda
  qavsda ma'nosi: «ikki (дважды)»), fayl/papka/teg/branch nomi, kod identifikatori (o'zgaruvchi, funksiya, ustun, SQL alias, JSON maydon nomi,
  enum qiymat), bazadagi qiymat (mahsulot nomi «Kolonka», «Klaviatura», ism «Bobur»), o'quvchi loyihasidagi nomlar (`X-Imzo` kabi), hex/hash.
- Uslub: «Вы», dasturlash atamalari inglizcha (Controller, route, Service, gateway…). Pul birligi `so'm` → `сум`. O'zbekcha versiya **bitta belgiga ham o'zgarmasligi shart**.

## Mexanizm (allaqachon dvigatelda — Webhook darsi namuna, `wh/` ni o'qing)
- Dvigatel `src/mentor-kurs/parts/01-asos.jsx` (M24-8 bloki): `ruKod(dict)`, `ruT(s)`, `ruL(s)`, `ruHl(fn, src, h)`, `hRu(h)`; `02-dvigatel.jsx` da `html()` → `hRu`.
  `ruL(s)` — render paytida (JSX ichida). Highlighter o'z HTML'ini `ruHl(fn, src, fn(src))` bilan qayd qiladi, `html()` render paytida ruschasini qo'yadi —
  shuning uchun modul darajasida hisoblangan kod/terminal satrlari ham ishlaydi. Ma'lumot o'zbekcha qoladi (regex, `lineN`, filtrlar unga qarab ishlaydi).
- Namuna: `src/mentor-kurs/wh/parts/04-yordam.jsx` — `tsLine/tsH`, `mdH/mdLine`, `liveLine/liveH` (rang o'zbekcha asl satrdan, ko'rsatish ruscha),
  panel (`PCOLS_RU`, `ruL(st.belgi)`, `ruL(c)`), `AiReply` (`ruL(prompt)`); `wh/parts/07-s18-s25.jsx` — `WRAP20` (o'ralgan HTML ham `ruHl`).
  Sizning darsingizdagi highlighter va o'rovchi yordamchilarni xuddi shunday qiling (nomlari boshqacha bo'lishi mumkin — hammasini toping).
- Lug'at: `feedback/F-1029-02-mentor-kurs/ru/kod/<dars>.json` = `{"line": {"uz satr": "ru satr"}, "frag": [["uz bo'lak", "ru bo'lak"]]}`. `line` — butun satr aniq
  (bosh bo'shliq/chekinish AYNAN saqlansin); `frag` — satr ichidagi takrorlanuvchi ibora (vaqt belgili log, sahna JSX'dagi qisqa satr). Satr o'zgarmasa
  qiymat = kalitning o'zi (tekshirildi degani). Namuna: `ru/kod/wh.json`.
  - `python3 feedback/F-1029-02-mentor-kurs/dev/ru-kod-skan.py <dars> --yangila` — `03b-kod.gen.jsx` dagi o'zbekcha satrlarni lug'atga bo'sh qo'shadi;
    keyin hammasini to'ldiring; `ru-kod-skan.py <dars>` → «tarjimasiz 0» bo'lishi shart. `03b-kod.gen.jsx` yo'q darsda (pg1, pg2, nest) kod sahna bo'laklarida —
    lug'atga qo'lda yozing yoki mavjud `ru(…)`/`08-ru.jsx` yo'lini ishlating (o'sha darsdagi uslubga qarang).
  - `python3 feedback/F-1029-02-mentor-kurs/dev/ru-qur.py <dars>` — lug'atni `09-ru.gen.jsx` ga `ruKod(…)` qilib yozadi (`09-ru.gen.jsx` QO'LDA tahrirlanmaydi).
- Ruscha matn manbalari: `feedback/F-1029-02-mentor-kurs/ru/qism/<dars>-*.json` (kalit → ruscha), `ru/<dars>-sahna.js` (sahna ro'yxatlari, uyga vazifa, eslatma).
  Yangi kalit kerak bo'lsa (o'zbekchada bor, ruschasi yo'q) — `ru/<dars>-uz.json` ga ham o'zbekcha qiymati bilan qo'shiladi (Webhook `8.steps.2.cmd.0` kabi).
- Sahna bo'laklaridagi (`04…08`) qo'lda yozilgan dastur yozuvi: `{ruL("…")}` bilan o'rang yoki `t(uz, ru)` ning RU argumentini tuzating.
  `t()` modul darajasida (render tashqarisida) chaqirilsa RU'da o'zbekcha qoladi — getter yoki funksiya qiling (Webhook `PAY` badge getter namunasi).
  Eski izohlar «tarjima qilinmaydi / loyihadagidek» desa — yangilang.

## Amaliyot kodi — haqiqiy loyihaga yoziladigan qiymat (27.11 qo'shimcha, MUHIM)
Mentor amaliyotda kodni o'z OrderBotNest nusxasiga yozadi yoki «Nusxalash» bilan ko'chiradi. U yerda dastur o'zbekcha qiymat qaytaradi
(`som()` → `"120 000 so'm"`, klaviatura `'🛒 Savat'`, holat `'🆕 Yangi'`…). Amaliyot kod namunasidagi **qiymati haqiqiy dastur chiqishiga teng bo'lishi
shart bo'lgan satr** (testdagi `toBe(...)`/`toEqual(...)` kutilgan qiymat, haqiqiy funksiya qaytaradigan matn bilan solishtiriladigan joy)
ruschaga o'girilsa — mentorning testi yiqiladi. Shunday satrga qator obyektida `asl: true` qo'ying: dvigatel (`CodePanel`, `plain()`) uni
ekranda ham, nusxada ham asl holida chiqaradi. Izoh satri va test nomi (`it('…')`) — ruscha qoladi. «Nusxalash» endi RU da ruscha nusxa beradi
(`plain()` → `hRu`), `asl` satrdan tashqari — ekrandagi bilan bir xil. Faqat amaliyot (mkPractice `code`) va mentor o'zi yozadigan namunaga tegishli;
tushuntirish ekranlaridagi kod — odatdagidek ruscha.

## Tartib (har dars uchun)
1. Boshlang'ich ro'yxat: `/tmp/claude-1000/-home-kali-Desktop-internetLesson/887d377e-71fd-4945-9a09-499d3852f50c/scratchpad/ru-qoldiq/hammasi/satrlar.tsv`
   (ustunlar: dars · ekran · satr · shubhali so'zlar; `tts:N` — ovoz matni). Faqat o'z darsingiz qatorlari.
2. Lug'at + highlighter + sahna + ruscha matn tuzatishlari.
3. Yig'ish — FAQAT o'z darsingizni, avval vaqtinchalik faylga, esbuild o'tsa ko'chiring (boshqa agentlar parallel ishlayapti, `yig.sh` ni YURGIZMANG):
   `cd src/mentor-kurs && cat <yig.sh dagi o'sha dars bo'laklari> > $T/<Fayl>.jsx && npx esbuild $T/<Fayl>.jsx --loader:.jsx=jsx --log-level=error >/dev/null && cp $T/<Fayl>.jsx <Fayl>.jsx`
   Keyin: `npx oxlint -c oxlint-undef.json -A all -D no-undef src/mentor-kurs/<Fayl>.jsx` (0) va `npm run lint:jsx -- src/mentor-kurs/<Fayl>.jsx` (toza) va
   `npm run gates -- src/mentor-kurs/<Fayl>.jsx` (12/13 kutiladi: esbuild `@lesson/runtime` importi doim yiqiladi — boshqasi yiqilsa tuzating).
4. Muzlatilgan nusxa: `npx vite build --config vite.mentor-kurs.config.js --outDir $T/dist --emptyOutDir` va `npx vite preview --config vite.mentor-kurs.config.js --outDir $T/dist --port <PORT> --strictPort`
   (fonda). Preview'ni o'chirishda `pkill -f` ISHLATMANG (o'z qobig'ingizni o'ldiradi) — PID'ni `ss -ltnp | grep :<PORT>` dan olib `kill`.
5. RU qoldiq: `BASE=http://localhost:<PORT> nice -n 19 node feedback/F-1029-02-mentor-kurs/dev/ru-qoldiq-yig.mjs <dars-kaliti> $T/ru-<dars>.json` (~10 daqiqa),
   keyin `cd $T && python3 /home/kali/Desktop/internetLesson/feedback/F-1029-02-mentor-kurs/dev/ru-qoldiq-tahlil.py $T/ru-<dars>.json` → `satrlar.tsv`.
   Qolgan har satr faqat «O'zgarmaydi» yoki «qavsda asl yozuv» turidan bo'lishi kerak. Qolganini tuzating va qaytadan. `ru/kod/_ok.txt` ga TEGMANG.
6. UZ o'zgarmaganligi: asl (o'zgarishdan oldingi) nusxa `http://localhost:5336` da ishlayapti. Ikkala nusxada `LANGX=uz` bilan `ru-qoldiq-yig.mjs` yurgizing va
   solishtiring: butun dars bo'yicha matnlar to'plami (`screens` hamma qiymatlari) va `tts` matnlari — «oldin bor, keyin yo'q» = 0 VA «keyin bor, oldin yo'q» = 0.
   Farq chiqsa, avval o'sha yurishni qaytaring (yuk ostida qadam o'tkazib yuborilishi mumkin) — haqiqiy farq bo'lsa tuzating.
7. Ovozli to'liq o'tish: `cd feedback/F-1029-02-mentor-kurs && DARS=<dars-kaliti> BASE=http://localhost:<PORT> node dev/e2e-ovozli-otish.mjs 1280 720 ru` va `… uz` —
   `onFinished` da `passed:true`, `xatolar: []` (TTS server :5332 ishlayapti).
8. Ekran: `DARS=<dars-kaliti> TIL=ru BASE=http://localhost:<PORT> node dev/sahna-olchov.mjs 1280x720` — toshish UZ'dagidan oshmasin (UZ bilan solishtiring).
9. 3–4 ta muhim ekranning RU suratini oling va ko'zingiz bilan qarang (kod oynasi, terminal, panel/bot, amaliyot).

## Cheklovlar
- Faqat ruxsat berilgan fayllar: o'z darsingiz papkasi `src/mentor-kurs/<papka>/parts/`, o'z yig'ilgan dars fayli `src/mentor-kurs/<Fayl>.jsx`,
  `feedback/F-1029-02-mentor-kurs/ru/kod/<papka>.json`, `ru/qism/<papka>-*.json`, `ru/<papka>-sahna.js`, `ru/<papka>-uz.json` (faqat yangi kalit uchun).
  Sizga qo'shimcha ruxsat berilgan umumiy fayl bo'lsa — topshiriqda aytilgan.
- TEGILMAYDI: `parts/01-asos.jsx`, `parts/02-dvigatel.jsx`, `parts/02b-rasm.jsx`, `parts/02e-bot.jsx` (ular allaqachon `ruL` qiladi: bot chat, badge, qadam nomi, note —
  faqat lug'atga satr qo'shing), `dev/*` skriptlar, `ru/kod/_ok.txt`, `MENTOR_DARS_ETALON.md`, JURNAL/DAVOM, boshqa darslar, OrderBotNest repo.
  Dvigatelda o'zgarish kerak bo'lsa — qilmang, hisobotda yozing.
- Commit, push, deploy YO'Q. Vaqtinchalik fayllar faqat `$T` = sizga berilgan scratchpad papkasida.
- Tarjima sifati: tabiiy ruscha, qisqa; kod satrida chekinish va tirnoq/backtick turi o'zgarmaydi; `${…}` o'rinbosarlar joyida.

## Hisobot (qisqa, oxirida)
Har dars: lug'at satrlari soni · tahrirlangan fayllar · RU qoldiq oxirgi holati (qolgan satrlar turi bo'yicha) · UZ solishtiruv (0/0) · e2e ru/uz natijasi ·
sahna-olchov · surat yo'llari · hal bo'lmagan yoki shubhali joylar (dvigatel kerak bo'lsa ham).
