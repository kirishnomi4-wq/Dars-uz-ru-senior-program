# Sinov darsi · 3 «AI bilan 20 daqiqada saytim» — MD v3

Fayl: `src/sinov/SaytimSinov.jsx` · lessonId `sinov-03-sayt-v1` · 14 ekran · 90 daqiqa · o'zbekcha (ruscha — o'zbekchasi tasdiqlangach, alohida bosqich)
Fidbek: qator yoniga `>> …` yozing. Tasdiqlangach (GATE M) kod shu matndan quriladi. Kod hali yozilmagan.
Asos: `SINOV-ASOS.md` — 4-bo'lim (3-dars jadvali, 14 ekran — tartib va mazmun shu yerdan), 2-bo'lim (sinov qoidalari), 5-bo'lim (IT olami), 6-bo'lim (umumiy komponentlar — ularning matni bu yerda qayta yozilmaydi), 7-bo'lim (faktlar — faqat shular).
G'oya va ohang manbasi: `F-1125-50-foundation/arxiv-dastur-2511/01-BirinchiSayt-v3.md` (matn · ko'rinish · harakat, aniq topshiriq), `05-AniqPrompt-v3.md` (prompt qismlari), `15-AiOyin-v3.md` 5-ekrani (qism qo'shiladi → namuna javob darhol o'zgaradi).

---

## A. Darsning tayanchi

1. **O'quvchi roli (110):** bu darsda o'quvchi — startapchi. Sayt g'oyasini o'zi tanlaydi (mavzu, nom, kim uchun, rang), AI'ga aniq prompt yozadi va sayt kodida to'rt joyni o'zi o'zgartiradi.
   Kodni Gemini yozadi — buni ustoz proyektorda haqiqatan ko'rsatadi (0- va 5-ekran). Har bolaning ekranida esa tayyor **sayt qolipi** — bu halol aytiladi (6-ekran).
2. **Sinov darsi qoidalari (ASOS 2):** dars mustaqil — «o'tgan darsda» yo'q · uyga vazifa, kartochkalar va nishonlar yo'q · birinchi daqiqadan bola o'zi bosadi (0-ekranda telefon ichidagi sayt ishlaydi) ·
   har bosish — qaror, darhol oqibat va bir qator sabab (DE-226) · dars oxirida bola o'z saytini telefonida ochadi (8-ekran) va «Ota-onangizga ko'rsating» deyiladi ·
   sarlavhada **coin hamyoni** (`CoinHamyon`) — har bajarilgan vazifa bitta coin belgisini qo'shadi, coin soni yozilmaydi (pastdagi 12-band) · musobaqa — «Sinf doskasi» (ASOS 2-bo'lim 9-band; «jonli», «hamma ekranida» deyilmaydi).
3. **Bugungi asosiy fikr:** «AI aytilganini yasaydi — g'oyamni aniq prompt qilib yozaman, keyin kodda kerakli joyni o'zim o'zgartiraman.»
4. **Atamalar (bir ma'no — bir so'z):**
   | So'z | Ma'nosi darsda | Izoh |
   |---|---|---|
   | prompt | AI'ga yoziladigan topshiriq | 0-ekrandagi karta sarlavhasida ta'rif bilan birinchi marta; keyin faqat «prompt» |
   | noaniq prompt · aniq prompt | «Sayt qil» · to'rt qismi bor prompt | 3-ekrandan |
   | qism | promptning to'rt bo'lagidan biri: **nima** · **kim uchun** · **qanday ko'rinishda** · **bo'limlar** | 3-ekrandan; ranglari dars bo'yi bir xil (yashil va qizil emas — ular to'g'ri/xato uchun) |
   | nima | qanday sayt: nomi va mavzusi | «Nima: «Chilonzor Lions» — maktab futbol jamoasi uchun sayt.» |
   | kim uchun | saytni kim ochadi | sarlavha ostidagi gap va tugma shularga qaratiladi |
   | qanday ko'rinishda | rang, shakl, telefonga mosligi | — |
   | bo'limlar | saytda nima va qayerda turadi | tepa qism, 3 ta raqam, oxirgi bo'lim |
   | namuna javob | dars ichida chizilgan javob — Gemini'ning haqiqiy javobi emas | 3-ekran; har doim shu yorliq bilan |
   | eskiz | sayt g'oyasining qalam bilan chizilgan ko'rinishi | faqat 2-ekran |
   | sayt qolipi | dars beradigan tayyor sayt kodi: hamma o'quvchida bir xil, mavzusi va gapi g'oyadan | 6-ekran; «qolip» deb ham ataladi, boshqa ma'noda ishlatilmaydi |
   | kod · teg | sayt kodi (HTML va CSS) · `<h1>`, `<a>`, `<img>` kabi qavsli nom | kod nomlari inglizcha |
   | asosiy rang | koddagi `--main` qiymati | 6-ekran; «rang» topshirig'i |
   | link · QR kod | saytni ochadigan manzil · telefon kamerasi o'qiydigan katak rasm | §LINK-MENU: dasturlash so'zi — «link» |
   | startap · Demo Day | 10- va 11-ekranda — ASOS 5 va 7 so'zlari bilan | — |
   | vazifa · coin | ekrandagi bajarilgan ish · CoddyCamp'ning mukofot tangasi | hamyonda belgi bor, son yo'q |
5. **Metafora — yo'q.** Sayt — darsning o'zi.
6. **Misol-ip:** bitta sayt — o'quvchining o'z sayti (5 mavzudan biri). Namuna mavzu — futbol jamoasi «Chilonzor Lions» (0-, 1-, 4-, 7-ekran va «mavzu tanlanmagan» holat).
   Ikkinchi misol yo'q: 10-ekran — IT olami, 9-ekran — umumiy CoddyCamp bloki.
7. **Mavzular — 5 ta** (2-ekran; qolip, prompt va namuna javob shu jadvaldan yig'iladi; kod nomlari inglizcha):
   | id | Karta nomi · bir qator | Nom (ipucha) | Tavsif (promptda) | Kim uchun → sarlavha ostidagi gap | Raqamlar (sayt) · promptda | Oxirgi bo'lim (`#more`) | Namuna: tugma · rasm · rang |
   |---|---|---|---|---|---|---|---|
   | `football` | Futbol jamoasi · maktab jamoasi uchun | Chilonzor Lions | maktab futbol jamoasi | jamoaga qo'shilmoqchi bo'lgan maktabdoshlar → «Jamoamizga yangi o'yinchilar kerak!» · o'yinlarimizni kuzatadigan muxlislar → «O'yinlarimiz jadvali va natijalari shu yerda.» · biz bilan o'ynamoqchi bo'lgan jamoalar → «O'rtoqlik o'yiniga chaqiring — biz tayyormiz!» | 14 o'yinchi · 9 g'alaba · 2 kubok · «o'yinchilar, g'alabalar va kuboklar soni» | «Qanday qo'shilish mumkin?» · «Har shanba 10:00 da maktab stadioniga keling.» | «Jamoaga qo'shilish» · `ball` · `seagreen` |
   | `games` | O'yin klubi · sevimli o'yin muxlislari uchun | Piksel klubi | sevimli o'yinlar klubi | bir xil o'yinni yaxshi ko'radigan sinfdoshlar → «Har juma darsdan keyin birga o'ynaymiz.» · turnirga tayyorlanayotgan o'yinchilar → «Har oy kichik turnir: jamoa tuzing!» · o'yinni endi boshlayotganlar → «Yangi boshlovchilarga birinchi qadamni ko'rsatamiz.» | 25 a'zo · 6 turnir · 3 jamoa · «a'zolar, turnirlar va jamoalar soni» | «Klubga qanday kirish mumkin?» · «Har juma darsdan keyin informatika xonasiga keling.» | «Klubga qo'shilish» · `gamepad` · `blueviolet` |
   | `bakery` | Kichik biznes · uy pishiriqlari | Asal kulcha | uy pishiriqlari sotadigan kichik biznes | mahalladagi oilalar → «Bayram dasturxoni uchun uy pishiriqlari.» · tug'ilgan kunga tort izlayotganlar → «Tug'ilgan kun tortini oldindan buyurtma qiling.» · choyga shirinlik olmoqchi bo'lganlar → «Choyga yangi pechenye va kulchalar — har kuni.» | 12 xil pishiriq · 1 kunda tayyor · 50+ buyurtma · «pishiriq turlari, tayyorlash muddati va buyurtmalar soni» | «Qanday buyurtma berish mumkin?» · «Buyurtmani bir kun oldin bering — ertasiga tayyor.» | «Buyurtma berish» · `cake` · `chocolate` |
   | `band` | Musiqa guruhi · guruh va uning qo'shiqlari | Metro sadosi | maktab musiqa guruhi | maktab konsertiga keladiganlar → «Maktab konsertida yangi qo'shiqlarimizni ijro etamiz!» · guruhga qo'shilmoqchi bo'lgan musiqachilar → «Guruhimizga barabanchi va gitarachi kerak!» · qo'shiqlarimizni tinglaydigan do'stlar → «Yangi qo'shiqlarimizni birinchi bo'lib tinglang.» | 4 a'zo · 8 qo'shiq · 3 konsert · «a'zolar, qo'shiqlar va konsertlar soni» | «Qanday qo'shilish mumkin?» · «Har chorshanba musiqa xonasida mashq qilamiz.» | «Guruhga qo'shilish» · `guitar` · `crimson` |
   | `myclass` | Sinfimiz · sinf hayoti va yutuqlari | 7-B sinf | maktabdagi sinfimiz | sinfdoshlar va ustozlar → «Sinfimiz yangiliklari, tadbirlari va yutuqlari.» · ota-onalar → «Sinfimiz hayoti: tadbirlar va yutuqlar.» · maktabga yangi kelgan o'quvchilar → «Yangi keldingizmi? Sinfimiz bilan tanishing!» | 28 o'quvchi · 6 to'garak · 2 kubok · «o'quvchilar, to'garaklar va kuboklar soni» | «Keyingi tadbir» · «Juma kuni sinf soatida — bilimlar viktorinasi.» | «Tadbirlarni ko'rish» · `school` · `royalblue` |
   Mavzu ichidagi raqamlar va gaplar — namuna sayt matni (sayt ichidagi olam, T-008); haqiqiy jamoa yoki biznes emas.
8. **Rasmlar to'plami — 30 ta chizilgan SVG + bitta bo'sh rasm** (emoji emas, surat emas). Uslub: 120×120, oq doira fonida (sarlavhaning rangli fonida ham yaqqol ko'rinadi), 3–5 rang, ingichka to'q chiziq, soyasiz yassi rasm. Kodda nomi: `ball.svg` (fayl emas — dars rasmni nomi bo'yicha qo'yadi, KOD).
   | Mavzu | Rasm (kod nomi — nima chizilgan) |
   |---|---|
   | `football` | `ball` — to'p: oq shar, o'rtada qora beshburchak va chetlarida yarim beshburchaklar, ostida kulrang soya · `cup` — oltin kubok: ikki dasta, qisqa oyoq, to'q taglik, kosada oq yaltirash · `goal` — darvoza: oq ramka, orqasida kulrang to'r katakchalari, pastda yashil maysa · `shirt` — forma: qizil futbolka, oq yoqa va yeng cheti, ko'kragida oq «10» · `whistle` — kumushrang hushtak, qora ip halqasi · `boots` — butsa: qora oyoq kiyim, yonida uchta oq chiziq, tagida kulrang shiplar |
   | `games` | `gamepad` — geympad: to'q kulrang korpus, chapda «+» tugma, o'ngda to'rt rangli doira tugma · `knight` — shaxmat oti: oq ot boshi, qora yol va ko'z, yumaloq taglik · `dice` — ikki oq zar: birida 5, birida 3 nuqta, biroz qiyshiq · `crown` — oltin toj: uch tishli, tishlarda qizil, ko'k, yashil tosh · `star` — sariq besh qirrali yulduz va to'rtta qisqa nur · `cube` — rangli kubik-boshqotirma: uch yog'i ko'rinadi, har yog'ida 3×3 rangli katak |
   | `bakery` | `cake` — ikki qavatli tort: jigarrang biskvit, pushti krem, tepada uchta sham · `cookie` — pechenye: och jigarrang doira, shokolad bo'lakchalari · `cupcake` — kapkeyk: chiziqli qog'oz qolip, oq krem, tepada qizil gilos · `bread` — tandir non: oltinrang, o'rtasida nuqtali naqsh halqasi · `teapot` — oq choynak ko'k paxta naqshi bilan, yonida piyola · `basket` — to'qilgan jigarrang savat, ichidan non va pechenye chetlari |
   | `band` | `guitar` — gitara: sariq-jigarrang korpus, qora dumaloq teshik, uzun dasta, oltita tor · `drum` — baraban: qizil yon devor, oq parda, ustida ikki tayoqcha · `mic` — mikrofon: kumush to'r bosh, qora dasta, kichik tayanch · `note` — ikki qo'shilgan to'q ko'k nota · `headphones` — quloqchin: qora yoy, ikki qizil yostiqcha · `dutar` — dutor: noksimon yog'och korpus, juda uzun ingichka dasta, ikki tor, boshida qoziqchalar |
   | `myclass` | `school` — maktab binosi: g'isht rang, uchburchak tom, tepada soat va bayroqcha, eshik va derazalar · `book` — ochiq kitob: oq sahifalarda kulrang qatorlar, ko'k muqova cheti · `pencil` — sariq qalam: pushti o'chirg'ich, uchlangan grafit · `globe` — globus: ko'k shar, yashil quruqliklar, yoysimon tayanch · `board` — sinf doskasi: yashil, jigarrang ramka, oq bo'r bilan «2+2=4» · `backpack` — ko'k maktab ryukzagi: old cho'ntak, ikki tasma |
   | (bo'sh) | `photo` — qolipdagi boshlang'ich rasm: kulrang doira, ichida oq tog' cho'qqilari va quyosh konturi (rasm o'rni belgisi) |
9. **Ranglar — 6 ta** (2-ekran tanlovi; kodda CSS rang nomi — inglizcha, ostida o'zbekcha nomi): Yashil `seagreen` · Ko'k `royalblue` · Qizil `crimson` · Shokolad `chocolate` · Binafsha `blueviolet` · Pushti `deeppink`.
   Oltalasida oq yozuv o'qiladi (sarlavha foni). 6-ekranda boshqa CSS rang nomi yoki `#1e88e5` kabi kod ham qabul qilinadi.
10. **Sayt qolipi — 39 qator** (6-ekran boshlang'ich kodi; `football`, birinchi «kim uchun»). O'zgaradigan to'rt joy: **3-qator** `gray` (rang) · **24-qator** `photo.svg` (rasm) · **25-qator** «Sayt nomi» (sarlavha) · **27-qator** «Tugma matni» (tugma).
    Mavzu tanlovidan 1-qatordagi tavsif, 26-qatordagi gap, 31–33 raqamlar va 37–38 oxirgi bo'lim keladi; qolgan qatorlar beshala mavzuda bir xil.
    ```html
    <!-- Sayt qolipi · mavzu: maktab futbol jamoasi -->
    <style>
      :root { --main: gray; }
      body { margin: 0; font-family: Arial, sans-serif; text-align: center; }
      header { background: var(--main); color: white; padding: 32px 20px; }
      .pic { width: 120px; height: 120px; }
      h1 { font-size: 32px; margin: 10px 0 6px; }
      header p { font-size: 17px; margin: 0 0 22px; }
      .btn {
        display: inline-block; padding: 14px 28px; border-radius: 30px;
        background: white;
        color: var(--main);
        font-weight: bold; text-decoration: none;
      }
      .stats { display: flex; gap: 10px; padding: 18px; }
      .stats div, #more { background: #eef1f6; border-radius: 14px; }
      .stats div { flex: 1; padding: 12px 4px; color: #555; }
      .stats b { display: block; font-size: 26px; color: var(--main); }
      #more { margin: 0 18px 24px; padding: 16px; }
      #more:target { outline: 3px solid var(--main); }
    </style>

    <header>
      <img class="pic" src="photo.svg" alt="Rasm">
      <h1>Sayt nomi</h1>
      <p>Jamoamizga yangi o'yinchilar kerak!</p>
      <a class="btn" href="#more">Tugma matni</a>
    </header>

    <section class="stats">
      <div><b>14</b>o'yinchi</div>
      <div><b>9</b>g'alaba</div>
      <div><b>2</b>kubok</div>
    </section>

    <section id="more">
      <h2>Qanday qo'shilish mumkin?</h2>
      <p>Har shanba 10:00 da maktab stadioniga keling.</p>
    </section>
    ```
    To'ldirilgan namuna (0-ekran, 1-ekran) — xuddi shu kod: 3-qator `seagreen`, 24 `ball.svg`, 25 «Chilonzor Lions», 27 «Jamoaga qo'shilish».
    Tugma `#more` ga olib boradi va oxirgi bo'lim asosiy rangdagi ramka bilan belgilanadi (`:target`) — skriptsiz, haqiqiy HTML va CSS.
11. **Haqiqiy natijalar (`node` bilan tekshirildi, 30.11):** 5 mavzu × 3 «kim uchun» = 15 qolip — har biri 39 qator, eng uzun qator 76 belgigacha; qator raqamlari (3, 5, 9, 11, 24, 25, 26, 27) hammasida bir xil ·
    boshlang'ich qolipda 4 topshiriqdan 0 tasi bajarilgan, namuna qiymatlar bilan — 4/4 · sarlavha, rang, tugma, rasm va gap koddan to'g'ri o'qiladi (15/15) ·
    3-ekran namuna javobi: 4 qismdan 16 holat — 16 xil sayt kodi, har holatda nom, rang, tugma va bo'limlar kutilgandek ·
    link uzunligi: oddiy sayt — 220 belgi, eng uzun holat (sarlavha 40, gap 90, tugma 24 belgi — kirill harflari bilan) — 547 belgi (ASOS: QR uchun 600 gacha).
12. **Coin vazifalari (13 ta; har biri bir marta sanaladi — `useCoin`):**
    `s2-goya` g'oya to'liq (mavzu, nom, kim uchun, rang) · `s3-prompt` to'rt qism qo'shildi · `s4-savol` 1-savol birinchi urinishda to'g'ri · `s5-tekshir` proyektordagi sayt 4 savol bo'yicha tekshirildi ·
    `s6-sarlavha` · `s6-rang` · `s6-tugma` · `s6-rasm` — kodda to'rt joy · `s7-savol` 2-savol birinchi urinishda to'g'ri · `s8-telefon` sayt telefonda ochildi yoki link nusxalandi ·
    `s10-vodiy` uch kompaniya kartasiga javob berildi · `s11-bekat` «qaysi bekat» savoliga javob berildi · `s12-viktorina` viktorina oxirigacha yechildi.
    0, 1, 9 va 13-ekranlarda coin yo'q (ustoz ko'rsatadi yoki vazifa yo'q).

## Darsning ipi va bitta vizual

- **Hook:** ustoz proyektorda Gemini'ga bitta gap yozadi — bolaning ekranida o'sha turdagi sayt telefon ichida ishlaydi; bola uni bosib ko'radi va AI nima berishini taxmin qiladi.
- **Ip:** g'oya (eskiz) → noaniq va aniq prompt (namuna javob) → o'z prompti (ustoz proyektorda Gemini'ga beradi, bola natijani tekshiradi) → sayt qolipi kodida 4 joy → saytim telefonda (QR) →
  CoddyCamp → Kremniy vodiysi → kurs yo'li → eng yaxshi sayt va viktorina → yakun.
- **Bitta vizual — «Telefondagi sayt»:** telefon maketi va ichida sayt (qolipdan yig'ilgan haqiqiy HTML). 0, 1, 3 (namuna javob ichida), 6, 8, 12-ekranlar shu vizualni ishlatadi; 2-ekranda — uning qalam eskizi.
- **Maket olami (DE-227/228):**
  - *Telefon* — qora ramka, yon tugmalar, soya; holat qatori (soat 10:24, kamera oroli, signal, batareya); brauzer manzil qatori (qulf belgisi, manzil «saytim»; 8-ekranda haqiqiy manzil `coddycamp-sinov.vercel.app`);
    ichida sayt 360 px kenglikdagidek chiziladi va telefon ekraniga kichraytiriladi (matn telefonda qanday bo'lsa, shunday). Sayt ichida aylanadi.
  - *Kod oynasi* — qorong'i oyna (Foundation kod oynasi ranglari): sarlavha qatori (uch rangli nuqta, fayl nomi `index.html`, yonida yorliq «sayt qolipi»), qator raqamlari, rangli HTML/CSS.
    O'zgartiriladigan joy — sariq uzuq tagchiziq; o'zgargach — yashil tagchiziq.
  - *AI suhbat oynasi* (3-ekran) — sarlavhada umumiy AI belgisi (to'rt qirrali uchqun), nom «AI yordamchi», burchakda yorliq **«Namuna javob»**; «Siz» pufagi o'ngda (prompt), AI pufagi chapda (bir gap + telefon ko'rinishidagi sayt); pastda yozuv joyi «Xabar yozing…». Gemini belgisi yo'q.
  - *Prompt kartasi* (0, 5-ekran) — haqiqiy yozuv maydoni ko'rinishida: oq maydon, ichida matn, o'ngda yuborish tugmasi (strelka). Brend belgisi yo'q.
  - *Eskiz* (2-ekran) — och ko'k katak qog'oz, ustida qalam bilan chizilgandek telefon konturi va sayt bloklari.
  - *Xarita* (10-ekran) — sxematik: AQSH konturi bitta och rangda, ikki okean, «Kremniy vodiysi» hududi, uchta raqamli pin.
  - Odam chizilmaydi. Kompaniya logotiplari chizilmaydi.

---

## 0 · Kirish  ← QKirish · 5 daqiqa · u (bola telefondagi saytni bosadi va taxmin qiladi)
🧑‍🏫 Bu ekran nima uchun: birinchi daqiqada bola tayyor saytni o'z qo'li bilan bosadi, ustoz esa proyektorda Gemini bitta aniq gapdan sayt kodini yozishini ko'rsatadi.
- Eyebrow: Kirish
- Sarlavha: **Gemini bitta gapdan nima yasaydi?** (33)
- Mentor: Ustoz hozir proyektorda Gemini'ga shu promptni yuboradi. Javob kelguncha o'z taxminingizni belgilang va o'ngdagi telefonda namuna saytni bosib ko'ring.
- **Maket:**
  - Chap — prompt kartasi. Sarlavha: «Prompt — AI'ga yoziladigan topshiriq». Ostida kichik yorliq: «Ustoz proyektorda Gemini'ga yuboradi». Ichida — yozuv maydoni (oq, yumaloq burchak, o'ngda yuborish tugmasi), unda ustozning prompti (bir gap):
    «Maktabimiz futbol jamoasi «Chilonzor Lions» uchun bitta HTML faylda, telefonda chiroyli ko'rinadigan sayt qil: tepada rasm, jamoa nomi va «Jamoaga qo'shilish» tugmasi, ostida o'yinchilar, g'alabalar va kuboklar soni bo'lsin.»
    Kartadan pastda — «Taxminingiz:» va uch variant (radio).
  - O'ng — telefon (A-maket), ustida yorliq «Namuna sayt — darsdagi tayyor qolip». Ichida to'ldirilgan qolip (A-10): yashil (`seagreen`) sarlavha qismi, oq doirada to'p rasmi, «Chilonzor Lions»,
    «Jamoamizga yangi o'yinchilar kerak!», oq yumaloq tugma «Jamoaga qo'shilish»; ostida uchta kulrang karta «14 o'yinchi · 9 g'alaba · 2 kubok», oxirida «Qanday qo'shilish mumkin?» bloki.
- Variantlar («Taxminingiz:»):
  1. Maslahat beradi — kodni o'zim yozaman
  2. Sayt kodini yozadi — uni ochsa bo'ladi ✔
  3. Faqat rasm chizadi — kod bo'lmaydi
- **Harakat → Vizual o'zgarish:**
  - telefondagi «Jamoaga qo'shilish» bosiladi → sayt pastga suriladi va «Qanday qo'shilish mumkin?» bloki yashil ramka bilan belgilanadi. Telefon ostidagi doimiy qator: «Tugmani bosing — sayt pastki bo'limiga o'tadi. Buni kod qiladi.»
  - variant tanlanadi → javob chiqadi; telefon tepasida ikki yorliq paydo bo'ladi — **Sayt** · **Kod** — va «Kod» o'zi ochiladi: shu saytning kodi (39 qator, kod oynasi `index.html`),
    to'rt joy sariq uzuq tagchiziq bilan: 3-qator `seagreen` · 24-qator `ball.svg` · 25-qator «Chilonzor Lions» · 27-qator «Jamoaga qo'shilish». Kod ostida: «Bugun shu to'rt joyni o'zingiz o'zgartirasiz.»
    «Sayt» yorlig'i — yana sayt (o'quvchi xohlagancha almashtiradi).
- Javob — 2: **Aynan!** Gemini kodni yozadi — natijani proyektorda ko'ring. Bugun siz ham o'zingiznikini qilasiz. (96)
- Javob — 1: **Qiziq fikr!** Kodni ham Gemini yozadi — proyektorga qarang. Bugun siz ham o'zingiznikini qilasiz. (95)
- Javob — 3: **Qiziq fikr!** Gemini sayt kodini ham yozadi — proyektorga qarang. Bugun siz ham o'zingiznikini qilasiz. (101)
- Ballsiz (hook). **Coin:** yo'q. Tugma: Davom etish

## 1 · Reja  ← QReja · 2 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: dars oxirida bolaning qo'lida nima bo'lishini ko'rsatadi — o'z sayti va uni telefonda ochadigan QR kod.
- Eyebrow: Reja
- Sarlavha: **Bugun sayt yasab, uni telefonda ochasiz** (39)
- Mentor: Kod yozishni bilmasangiz ham bo'ladi: qaysi qatorni o'zgartirishni dars ko'rsatadi. Saytga g'oyani esa o'zingiz tanlaysiz.
- **Maket:**
  - Chap — «Dars oxirida»: telefon, ichida to'ldirilgan namuna sayt (0-ekrandagi), ustida yorliq «Namuna». Telefon yonida kichik karta: tepada sokin QR skelet (uzuq ramkali kvadrat, ichida «QR kod» yozuvi) va ostida «Link va QR kod — saytni telefonda ochish uchun».
  - O'ng — «Bugungi 4 qadam» (bosilmaydi):
    - 01 · Sayt g'oyasini tanlang: mavzu, nom, rang · `g'oya`
    - 02 · Gemini uchun aniq prompt yozing · `prompt`
    - 03 · Sayt kodida 4 joyni o'zgartiring · `sayt`
    - 04 · Saytni telefonda oching · `QR kod`
- **Harakat → Vizual o'zgarish:** bu ekranda bosiladigan narsa faqat «Boshlaymiz»; qadamlar kirishda bittadan pastdan chiqadi (reduced-motion — darhol). Ustoz ekranni o'zi tushuntiradi (u).
- **Coin:** yo'q. Tugma: Boshlaymiz →

## 2 · G'oya  ← QTushuncha (tanlov → eskiz darhol o'zgaradi) · 7 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: sayt g'oyadan boshlanadi — bola mavzu, nom, kim uchun va rangni o'zi tanlaydi va har tanlov eskizda darhol ko'rinadi; prompt va sayt shu tanlovlardan yig'iladi.
- Eyebrow: G'oya
- Sarlavha: **Sayt g'oyasi: mavzu, nom, kim uchun va rang** (43)
- Mentor: Beshta mavzudan birini tanlang va uchta savolga javob bering. Tanlovlaringiz o'ngdagi eskizga darhol tushadi.
- **Maket:**
  - Chap — tanlov kartasi:
    - «Mavzu» — 5 kichik karta (ikki qatorda; har birida mavzuning birinchi rasmi, nomi va bir qatori — A-7): Futbol jamoasi · O'yin klubi · Kichik biznes · Musiqa guruhi · Sinfimiz.
    - «1 · Nomi» — yozish maydoni, ipucha mavzuning nom namunasi («Chilonzor Lions»), 24 belgigacha. Maydon ostida doimiy qator: «Telefon raqam va manzil yozmang — sayt linkini olgan har kim ko'radi.»
    - «2 · Kim uchun» — mavzuning uchta varianti — tugmalar (A-7; masalan: «jamoaga qo'shilmoqchi bo'lgan maktabdoshlar»).
    - «3 · Asosiy rang» — 6 rang doirasi (A-9), har birining ostida o'zbekcha nomi.
    - Mavzu tanlanmaguncha 1–3 savollar xira, ustida «Avval mavzuni tanlang».
  - O'ng — «Eskiz»: och ko'k katak qog'oz, ustida qalam bilan chizilgandek telefon konturi; ichida sayt bloklari uzuq chiziqli to'rtburchaklar bilan, kulrang qalam yozuvlari:
    «rasm?» · «nom?» · «kim uchun?» · «tugma» · uchta kichik katak «raqam». Sarlavha bloki bo'sh (rang yo'q).
- **Harakat → Vizual o'zgarish** (har tanlov — eskizda o'sha joy qalam chizig'i bilan chiziladi, ≈0,6 s; reduced-motion — darhol; eskiz ostida bitta qator sabab):
  - mavzu → «rasm?» o'rnida mavzu rasmining qalam konturi, uchta katak ostida raqam yorliqlari («o'yinchi · g'alaba · kubok»). Sabab: «Mavzu tanlandi — rasm va raqamlar shunga mos.»
    Mavzu almashtirilsa, «Kim uchun» tanlovi tozalanadi (variantlar boshqa), nom va rang qoladi.
  - nom (har harf) → «nom?» o'rnida yozilgan nom, katta qalam harflari bilan. Sabab: «Nom — saytning sarlavhasi bo'ladi.»
  - kim uchun → «kim uchun?» o'rnida sarlavha ostidagi gap (A-7), o'ng chetda strelka bilan qalam izohi «kim uchun: maktabdoshlar». Sabab: «Sarlavha ostidagi gap shu odamlarga qaratiladi.»
  - rang → sarlavha bloki tanlangan rangdagi marker bilan bo'yaladi (shtrixli). Sabab: «Asosiy rang — sarlavha foni va tugma yozuvi shu rangda.»
  - Nom maydoni xatolari (maydon ostida, qizil ramka bilan): «Nom juda qisqa — kamida 2 ta harf yozing.» · nomda ketma-ket 7 tadan ko'p raqam bo'lsa: «Nomda telefon raqamga o'xshash son bor — uni olib tashlang.»
- Xulosa (to'rttasi tanlangach, eskiz ostida): G'oya tayyor. Endi uni Gemini'ga qanday aytishni ko'rasiz. (58)
- **Coin:** `s2-goya` — mavzu, nom (2+ belgi, raqamsiz), kim uchun va rang tanlangach.
- Tugma (pastki): G'oyani to'ldiring → Davom etish

## 3 · Noaniq va aniq prompt  ← QTushuncha (tajriba: qism qo'shiladi → namuna javob darhol o'zgaradi) · 8 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: AI aytilmagan narsani o'zicha tanlaydi — bola to'rt qismni bittadan qo'shib, har biri saytning qaysi joyini o'zgartirishini o'zi ko'radi.
- Eyebrow: Tajriba · prompt
- Sarlavha: **Promptning har qismi saytni qanday o'zgartiradi?** (48)
- Mentor: Chapdagi prompt — faqat «Sayt qil». O'ngdagisiga qismlarni bittadan qo'shing va namuna javob qanday o'zgarishiga qarang.
- **Maket:** tepada to'rt tugma (har biri o'z rangida, ostida kichik izoh) — **+ Nima** (qanday sayt) · **+ Kim uchun** (saytni kim ochadi) · **+ Qanday ko'rinishda** (rang va shakl) · **+ Bo'limlar** (saytda nima turadi).
  Ostida ikki ustun — ikki AI suhbat oynasi (A-maket, yorliq «Namuna javob»), sarlavhalari: «Noaniq prompt» · «Aniq prompt»:
  - «Siz» pufagi — prompt. Chapda doim «Sayt qil.»; o'ngda boshida «Sayt qil.», ostiga qo'shilgan qismlar qator-qator tushadi (rangli yorlig'i bilan; pufak balandligi oldindan 5 qatorga ajratilgan — joylashuv sakramaydi).
  - AI pufagi — bir gap va telefon ko'rinishidagi sayt (qolipdan yig'iladi — KOD). Chapdagi sayt o'zgarmaydi; o'ngdagisi har qismda o'zgaradi.
  - Ikkala oyna ostida (umumiy chiziq): «Namuna javob — Gemini'ning haqiqiy javobi emas. Haqiqiy javob har safar boshqacha chiqadi.»
  - Telefonda (390 px): ikki yorliq — **Noaniq** · **Aniq** (boshida «Aniq» ochiq), tugmalar tepada.
- Qismlar (2-ekrandagi tanlovlardan; 2-ekran to'ldirilmagan bo'lsa — A-7 dagi `football` namunasi, birinchi «kim uchun», `seagreen`):
  | Qism | Promptga tushadigan qator | Tugma ostida — qo'shilmaguncha (kulrang) | Qo'shilgach (✓) |
  |---|---|---|---|
  | Nima | Nima: «{nom}» — {tavsif} uchun sayt. | Nom va rasmni Gemini tanladi: «Kompaniya nomi» | Nom va rasm sizniki: «{nom}» |
  | Kim uchun | Kim uchun: {kim uchun}. | Gap va tugma hammaga: «Batafsil» | Gap va tugma ularga: «{namuna tugma}» |
  | Qanday ko'rinishda | Qanday ko'rinishda: telefonda chiroyli, asosiy rang — {rang}, tugma katta va yumaloq. | Rangni Gemini tanladi: kulrang-ko'k | Rang — {rang}, tugma yumaloq |
  | Bo'limlar | Bo'limlar: tepada rasm, nom va tugma; ostida {raqamlar}; oxirida «{oxirgi bo'lim}». | Bo'limni Gemini tanladi: «Xizmatlarimiz» | 3 ta raqam va «{oxirgi bo'lim}» |
- Namuna javob — sayt qismlardan yig'iladi (16 holat, A-11):
  - Nima yo'q: sarlavha «Kompaniya nomi», rasm — bo'sh rasm (`photo`), sarlavha tepasida menyu qatori «Bosh sahifa · Biz haqimizda · Aloqa». Nima bor: {nom} va mavzuning birinchi rasmi, menyu yo'q.
  - Kim uchun yo'q: gap «Saytimizga xush kelibsiz!», tugma «Batafsil». Bor: A-7 dagi gap va namuna tugma.
  - Qanday ko'rinishda yo'q: asosiy rang kulrang-ko'k (`slategray`), tugma kichik va to'rtburchak. Bor: tanlangan rang, katta yumaloq tugma.
  - Bo'limlar yo'q: sarlavhadan keyin faqat «Xizmatlarimiz — Sifat · Tezlik · Ishonch» bloki. Bor: uchta raqam va mavzuning oxirgi bo'limi.
  - AI pufagidagi gap: Nima yo'q — «Mana sayt. Nomi, rangi va bo'limlarini o'zim tanladim.»; Nima bor — «Mana «{nom}» sayti.» (chapdagi oynada doim birinchisi).
- **Harakat → Vizual o'zgarish:** qism tugmasi bosiladi → qator «Siz» pufagiga tushadi (yorliq rangi bilan bir lahza yonadi), o'ngdagi telefonda sayt darhol yangilanadi va o'zgargan joy shu rangda bir lahza yonadi; tugma ostidagi kulrang holat ✓ natijaga aylanadi + bitta qator sabab:
  - Nima: «Endi Gemini qanday sayt ekanini biladi — nom va rasm sizniki.»
  - Kim uchun: «Endi Gemini saytni kim ochishini biladi — gap va tugma ularga qaratildi.»
  - Qanday ko'rinishda: «Endi Gemini rangni va shaklni biladi — sayt siz tanlagan rangda.»
  - Bo'limlar: «Endi Gemini saytda nima turishini biladi — o'zicha «Xizmatlar» qo'shmadi.»
  - Qo'shilgan qism qayta bosilmaydi; tartib ixtiyoriy.
- Xulosa (4/4 dan keyin, oynalar ostidagi chiziq o'rnida): Gemini aytilmaganini o'zicha tanlaydi. To'rt qism aytilsa — sayt sizniki. (73)
- **Coin:** `s3-prompt` — to'rt qism qo'shilgach.
- Tugma: Qismlarni qo'shing (N/4) → Davom etish

## 4 · 1-savol  ← QTest · 2 daqiqa · b
- Savol: **«Sayt qil» va «Futbol jamoamiz sayti: maktabdoshlar uchun, yashil rangda, 3 bo'limli». Qaysi biri yaxshiroq sayt beradi va nega?**
- Variantlar:
  - A · Birinchisi — Gemini o'zi eng yaxshisini tanlaydi
  - B · Ikkinchisi — unda nima, kim uchun va rang aytilgan ✔
  - C · Birinchisi — qisqa prompt tezroq javob oladi
  - D · Ikkinchisi — unda so'zlar ko'proq va uzunroq
- **Maket:** test kartasi (skelet `QTest`): savol, to'rt variant; ostida izoh joyi.
- **Harakat → Vizual o'zgarish:** variant bosiladi → to'g'ri bo'lsa variant yashil va izohi chiqadi; xato bo'lsa qizil, xato izohi va «Qisqa takrorlash» oynasi (3 karta, pastda) — yopilgach qayta tanlanadi.
- To'g'ri izohi: Gemini aytilganini yasaydi: qanday sayt, kim uchun va qanday rangda.
- Xato izohlari: A — Aytilmaganini Gemini o'zicha tanlaydi — sizniki chiqmaydi. (58) · C — Tezlik emas — kerakli sayt chiqishi muhim. (42) · D — Uzunlik emas — kerakli qismlar borligi muhim. (45)
- **Coin:** `s4-savol` — birinchi urinishda to'g'ri javob.

## 5 · O'z promptim  ← QTushuncha (prompt kartasi + proyektordagi javobni tekshirish) · 6 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: bolaning g'oyasi to'liq promptga aylanadi; ustoz ikki o'quvchining promptini proyektorda haqiqiy Gemini'ga beradi, bola esa natija promptga mosligini o'zi tekshiradi.
- Eyebrow: Amaliyot · prompt
- Sarlavha: **G'oyangizdan yig'ilgan aniq prompt** (34)
- Mentor: Prompt g'oyangizdan yig'ildi: rangli so'zni bossangiz, tanlovni o'zgartirasiz. Ustoz ikki o'quvchining promptini proyektorda Gemini'ga yuboradi.
- **Maket:**
  - Chap — prompt kartasi (yozuv maydoni ko'rinishida), sarlavha «Promptingiz» va o'ngda **Nusxalash**. Ichida olti qator (har qism o'z rangli yorlig'i bilan; ichidagi rangli so'zlar — 2-ekran tanlovlari, uzuq tagchiziqli, bosiladi):
    ```
    Sayt qil.
    Nima: «{nom}» — {tavsif} uchun bitta sahifali sayt.
    Kim uchun: {kim uchun}.
    Qanday ko'rinishda: telefonda chiroyli ko'rinsin; asosiy rang — {rang} ({rang kodi}); tugma katta va yumaloq; matn o'zbek tilida.
    Bo'limlar: tepada rasm, nom, qisqa gap va «{namuna tugma}» tugmasi; ostida 3 ta raqamli karta ({raqamlar}); oxirida «{oxirgi bo'lim}» bo'limi.
    Talablar: faqat bitta HTML fayl, CSS shu faylning ichida, kutubxonasiz; rasm o'rniga oddiy SVG chiz; telefon raqam va manzil yozma; kodni bitta blokda to'liq ber.
    ```
    Namuna (`football`, «Yunusobod Tigers», birinchi «kim uchun», yashil): «Nima: «Yunusobod Tigers» — maktab futbol jamoasi uchun bitta sahifali sayt.» … «ostida 3 ta raqamli karta (o'yinchilar, g'alabalar va kuboklar soni); oxirida «Qanday qo'shilish mumkin?» bo'limi.» — jami ≈600 belgi.
    Karta ostida: «Talablar — tayyor qator: kod bitta faylda bo'lishini va saytga shaxsiy ma'lumot yozilmasligini aytadi.»
    Undan pastda kulrang qator: «Proyektorda ustoz shu ekranni ochadi va o'quvchining tanlovlarini shu so'zlarda belgilaydi — prompt o'sha zahoti yig'iladi.»
  - O'ng — karta «Proyektordagi saytni tekshiring», yorliq «Gemini javobi · proyektorda» (bu yerda Gemini haqiqatan javob beradi). To'rt savol, har birida **Ha** · **Yo'q**:
    1. Sarlavhada promptdagi nom bormi?
    2. Sarlavha ostidagi gap «kim uchun»dagi odamlarga qaratilganmi?
    3. Asosiy rang promptdagidekmi?
    4. Promptdagi bo'limlar bormi: raqamlar va oxirgi bo'lim?
    Tepasida ikki yorliq: **1-sayt** · **2-sayt** (ustoz ikki promptni yuboradi).
- **Harakat → Vizual o'zgarish:**
  - rangli so'z bosiladi → uning ostida 2-ekrandagi variantlar (nom — yozish maydoni) → tanlangach promptdagi qator yangilanadi va bir lahza yonadi; 2-ekrandagi tanlov ham shunga o'zgaradi (bitta g'oya).
  - **Nusxalash** → tugma o'rnida «Nusxalandi ✓» (2 soniya); prompt brauzerda saqlanadi (uyda ham ishlatsa bo'ladi).
  - Ha / Yo'q → savol qatori yashil ✓ yoki sariq «—» belgisini oladi; to'rttasiga javob berilgach, karta ostida natija:
    - 4 / 4: «Gemini promptdagi to'rt qismni ham bajardi — aniq prompt shunday ishlaydi.»
    - kamroq: «Gemini 4 qismdan N tasini bajardi. {birinchi «Yo'q» qism} bajarilmagan — Gemini'ga alohida yoziladi: «{qism}ni promptdagidek qil, qolgani o'zgarmasin».»
      Qism nomlari: 1 — «Sarlavha» / «Sarlavhani» · 2 — «Gap» / «Sarlavha ostidagi gapni» · 3 — «Rang» / «Asosiy rangni» · 4 — «Bo'limlar» / «Bo'limlarni».
  - **2-sayt** yorlig'i → savollar bo'sh holda; 1-sayt natijasi yorliqda qoladi: «1-sayt: 3 / 4».
  - Kichik matnli tugma **Proyektorda sayt yo'q** → savollar o'rnida: «Ustoz saytni keyinroq ko'rsatadi — darsni davom ettiring.» (Davom etish hech qachon qulflanmaydi — bu qadam ustozga bog'liq.)
- **Coin:** `s5-tekshir` — birinchi sayt to'rt savol bo'yicha tekshirilgach.
- Tugma: Davom etish

## 6 · Saytim  ← QKod (topshiriqlar + kod oynasi + telefon) · 18 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: darsning asosiy ishi — bola sayt qolipi kodida to'rt joyni o'zi o'zgartiradi va har harfdan keyin telefonda o'z saytini ko'radi; qolip ekanligi halol aytiladi.
- Eyebrow: Amaliyot · kod
- Sarlavha: **Sayt kodida 4 joyni o'zgartiring** (32)
- Mentor: Bu — dars beradigan sayt qolipi: mavzusi va gapi g'oyangizdan olingan. Har o'zgarishdan keyin o'ngdagi telefon darhol yangilanadi.
- **Maket** (1280×800 — uch ustun bir balandlikda, ichki aylanish; 390 px — tepada topshiriqlar, ostida yorliqlar **Kod** · **Telefon**, kod o'zgarsa «Telefon» yorlig'ida nuqta):
  - Chap — «Topshiriqlar» (4 karta: raqam doirasi, qalin nom, yo'riq, holat qatori), ostida «Rasmlar» galereyasi va **Yordam** (yig'iq).
  - O'rta — kod oynasi `index.html` · yorliq «sayt qolipi», o'ngda ikkinchi darajali tugma **Qolipni qaytarish**. Boshlang'ich kod — A-10 qolipi (mavzu va «kim uchun» gapi 2-ekrandan). To'rt joy sariq uzuq tagchiziq bilan.
    Kod ostida bir qator: «Bu qolip HTML va CSS'da yozilgan. Gemini kodi ham shunday teglardan iborat: `<h1>`, `<a>`, `<img>`, `<style>`.»
  - O'ng — telefon (A-maket), manzil qatorida «saytim»; ichida sayt — kod har o'zgargandan 0,3 soniya keyin yangilanadi. Telefon ostida: «Telefon ko'rinishi · har o'zgarishda yangilanadi».
- **Topshiriqlar** (holat qatori — haqiqiy qiymat bilan; ✓ faqat tekshiruvdan keyin):
  1. **Sarlavha** — «25-qatorda `<h1>` ichidagi «Sayt nomi» o'rniga saytingiz nomini yozing.» Yonida yorliq «G'oyangizda: «{nom}»».
     - Xato: «`<h1>` da hali «Sayt nomi» turibdi — saytingiz nomini yozing» · «`<h1>` topilmadi — `<h1>` va `</h1>` teglarini o'chirmang» · «Sarlavha 40 belgidan uzun (N) — qisqaroq yozing» ·
       «Sarlavhada telefon raqamga o'xshash son bor — uni olib tashlang: sayt linkini olgan har kim ko'radi»
     - To'g'ri: «Sarlavha: «Yunusobod Tigers» ✓»
  2. **Rang** — «3-qatorda `gray` o'rniga asosiy rangni yozing.» Yonida yorliq «G'oyangizda: `seagreen`» va 6 rang doirasi (A-9, nomi bilan).
     - Xato: «`--main` hali `gray` — rang nomini yozing, masalan `seagreen`» · «`seagren` — bunday rang yo'q. Ro'yxatdagi nomlardan birini yozing» · «`--main` qatori topilmadi — 3-qatorni qolipdagidek qaytaring: `:root { --main: gray; }`»
     - To'g'ri: «Asosiy rang: `seagreen` ✓»
  3. **Tugma** — «27-qatorda «Tugma matni» o'rniga o'z yozuvingizni yozing.»
     - Xato: «Tugmada hali «Tugma matni» turibdi — o'z yozuvingizni yozing» · «Tugma topilmadi — `<a class="btn" …>` qatorini o'chirmang» · «Tugma yozuvi 24 belgidan uzun (N) — qisqaroq yozing» · raqam — sarlavhadagidek
     - To'g'ri: «Tugma: «Jamoaga qo'shilish» ✓»
  4. **Rasm** — «24-qatorda `photo.svg` o'rniga galereyadagi rasm nomini yozing.»
     - Xato: «Rasm hali `photo.svg` — galereyadan nom tanlang, masalan `cup.svg`» · «`bal.svg` — bunday rasm yo'q. Galereyadagi nomlardan birini yozing» · «`<img>` topilmadi — `<img class="pic" …>` qatorini o'chirmang»
     - To'g'ri: «Rasm: `cup.svg` — kubok ✓»
- **Rasmlar galereyasi:** mavzuning 6 rasmi (A-8), 3×2 to'r; har karta: rasm, ostida kod nomi (`cup.svg`) va o'zbekcha nomi («kubok»).
- **Harakat → Vizual o'zgarish:**
  - kodda yozish → 0,3 soniyadan keyin telefondagi sayt yangilanadi; topshiriq holati qayta tekshiriladi. Topshiriq birinchi marta bajarilganda: karta yashil bo'ladi, kod joyidagi tagchiziq yashilga o'tadi, hamyonga coin uchadi va karta ostida bitta qator sabab:
    - Sarlavha: «Sarlavha o'zgardi — matn `<h1>` teglari orasida turadi.»
    - Rang: «Rang o'zgardi — `--main` bir joyda yozilgan, uni sarlavha foni, tugma yozuvi va raqamlar ishlatadi.»
    - Tugma: «Tugma yozuvi o'zgardi — u `<a>` teglari orasida turadi.»
    - Rasm: «Rasm almashdi — sayt rasmni `src` dagi nomga qarab oladi.»
  - galereyadagi rasm bosiladi → nomi nusxalanadi, kod 24-qatorga suriladi va `photo.svg` joyi yonadi; karta ostida: «`cup.svg` nusxalandi — 24-qatorda `photo.svg` o'rniga qo'ying.» (rasm almashgan bo'lsa — o'sha nom o'rniga)
  - rang doirasi bosiladi → nomi nusxalanadi, kod 3-qatorga suriladi: «`seagreen` nusxalandi — 3-qatorda `gray` o'rniga qo'ying.»
  - telefondagi sayt tugmasi bosiladi → sayt oxirgi bo'limga suriladi (0-ekrandagidek).
  - **Qolipni qaytarish** → tasdiq: «Kod boshlang'ich holatga qaytadi, o'zgarishlaringiz o'chadi.» · **Qaytarish** · **Bekor qilish**. Qaytarilsa — bajarilgan coin'lar qoladi, topshiriq holatlari qayta hisoblanadi.
  - Kodda boshqa joy ham o'zgartirilsa (raqamlar, gap) — telefonda ko'rinadi; telefonga link bilan faqat to'rt joy, gap va mavzu ketadi (8-ekranda yoziladi).
- Yordam (yig'iq): «Matn — teglar orasida: `<h1>Sayt nomi</h1>`. Rang — `--main:` dan keyingi so'z, nuqtali vergulgacha. Rasm — qo'shtirnoq ichidagi nom: qo'shtirnoqlarni o'chirmang. Kod buzilsa, «Qolipni qaytarish» uni boshlang'ich holatga qaytaradi.»
- Tekshiruv (topshiriqlar ostida, haqiqiy son bilan): «Bajarildi: 2 / 4 — rang va rasm qoldi» → to'rttasi bajarilgach: «Saytingiz tayyor: «{nom}» ✓ Saqlandi».
- Xulosa (4/4, topshiriqlar ostida): Matn HTML'da, rang CSS'da. Gemini kodida ham shu joylarni topib, o'zingiz o'zgartirasiz. (88)
- **Coin:** `s6-sarlavha` · `s6-rang` · `s6-tugma` · `s6-rasm` — har biri o'z topshirig'i birinchi marta bajarilganda.
- Tugma: Avval 4 joyni o'zgartiring → Davom etish

## 7 · 2-savol  ← QTest · 2 daqiqa · b
- Savol: **Tugma foni oq. Uni sariq qilmoqchisiz. Qolipning qaysi qatorini o'zgartirasiz?**
- Savol ostida — qolipdan kichik kod parchasi (kod oynasi, haqiqiy qator raqamlari bilan):
  ```
   3    :root { --main: gray; }
   5    header { background: var(--main); color: white; padding: 32px 20px; }
   9    .btn {
  10      display: inline-block; padding: 14px 28px; border-radius: 30px;
  11      background: white;
  12      color: var(--main);
  ⋯
  27    <a class="btn" href="#more">Tugma matni</a>
  ```
- Variantlar:
  - A · 3-qator
  - B · 5-qator
  - C · 11-qator ✔
  - D · 27-qator
- **Maket:** test kartasi (skelet `QTest`): savol, kod parchasi, to'rt variant.
- **Harakat → Vizual o'zgarish:** variant bosiladi → parchada shu qator yonadi (to'g'ri — yashil, xato — qizil) va izoh chiqadi; xato bo'lsa «Qisqa takrorlash» oynasi (3 karta) — yopilgach qayta tanlanadi.
- To'g'ri izohi: Tugma foni — `.btn { }` ichidagi `background` qatorida.
- Xato izohlari: A — `--main` — asosiy rang: sarlavha foni va tugma yozuvi. (54) · B — Bu — sarlavha qismining foni, tugmaniki emas. (45) · D — Bu — HTML qatori: tugma yozuvi, rangi emas. (43)
- **Coin:** `s7-savol` — birinchi urinishda to'g'ri javob.

## 8 · Saytim telefonda  ← QNatija (QR + link + telefon) · 6 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: bola o'zi yasagan saytni o'z telefonida ochadi — dars natijasi uyga ketadi; link ochiq ekani va unga nima yozilishi shu yerda aytiladi.
- Eyebrow: Natija · telefonda
- Sarlavha: **Saytingizni telefonda oching** (28)
- Mentor: Telefon kamerasini QR kodga qarating — sayt brauzerda ochiladi. Linkni olgan har kim saytni ko'radi, shuning uchun unda faqat sayt matni bor.
- **Maket:**
  - Chap — `QrKod` (katta, oq kartada), ostida link (bir qatorda, oxiri «…» bilan qisqartirilgan) va ikki tugma: **Telefonimda ochildi** · **Linkni nusxalash**.
    Ostida kichik qator: «Ota-onangiz ham o'z telefonida skanerlashi mumkin.»
  - Kartaning pastida — «Linkda nima bor»: Mavzu · Sarlavha · Sarlavha ostidagi gap · Asosiy rang (rang doirasi bilan) · Tugma · Rasm (kichik rasm bilan) — har biri haqiqiy qiymati bilan.
    Ostida: «Link hech qayerga yuborilmaydi: sayt ma'lumoti linkning o'zida turadi.»
  - O'ng — telefon (A-maket), manzil qatorida `coddycamp-sinov.vercel.app`; ichida — link ochadigan sahifaning o'zi (KOD: `korish/sayt.html`).
- **Harakat → Vizual o'zgarish:**
  - **Telefonimda ochildi** → tugma o'rnida «✓ Saytingiz telefoningizda» va telefon maketi bir lahza yonadi. Sabab: «Sayt linkning o'zidan yig'ildi — internetda alohida saqlanmagan.»
  - **Linkni nusxalash** → «Link nusxalandi ✓» (2 soniya).
  - Sayt maydonlarida telefon raqamga o'xshash son bo'lsa (ketma-ket 7 tadan ko'p raqam yoki «+998») → QR o'rnida ogohlantirish: «Sarlavhada telefon raqamga o'xshash son bor — uni olib tashlang: link ochiq.» va tugma **Kodga qaytish** (6-ekranga).
  - 6-ekran to'liq bajarilmagan bo'lsa → QR baribir hozirgi kod bilan yasaladi, ustida: «2 ta joy hali qolipda: tugma, rasm — o'zgartirsangiz, link ham yangilanadi.» va **Kodga qaytish**.
  - Sayt kodi umuman yo'q bo'lsa (6-ekran ochilmagan) → g'oyadan yig'ilgan qolip (nom va rang — 2-ekrandan, tugma va rasm — mavzu namunasi) va ustida «Bu — g'oyangizdan yig'ilgan namuna. Kodda 4 joyni o'zgartirsangiz, shu yerda o'z saytingiz chiqadi.»
- **Coin:** `s8-telefon` — **Telefonimda ochildi** yoki **Linkni nusxalash** bosilganda (bittasi).
- Tugma: Davom etish

## 9 · CoddyCamp  ← `CoddyCampBlok` (toplam: 'bitiruv') · 8 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: CoddyCamp hayoti — ustoz bilan tanishuv, darslar qanday o'tishi, coin do'koni va tadbirlar (bitiruv va ochiq eshiklar suratlari); bola bo'laklarni o'zi bosib ko'radi.
- Eyebrow: CoddyCamp
- Sarlavha: **CoddyCamp'da o'qish qanday o'tadi?** (34)
- Mentor: Ustozingiz bilan tanishing va to'rt bo'limni bosib ko'ring. Coin do'konida bugun nechta vazifa bajarganingiz ham turibdi.
- **Maket va matn:** `CoddyCampBlok` (toplam: 'bitiruv') — matnlari ASOS 6-bo'limda, bu yerda qayta yozilmaydi. Coin do'konidagi «Bugun siz N ta vazifa bajardingiz.» — shu darsning `useCoin` soni.
- **Harakat → Vizual o'zgarish:** komponent ichida (bo'lak yorlig'i → bo'lak ochiladi; sovg'a → narxi; surat → kattalashadi).
- **Coin:** yo'q. Tugma: Davom etish

## 10 · Kremniy vodiysi  ← QTushuncha (xarita + 3 karta: taxmin → fakt) + `MaoshTaxmin` · 8 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: IT olami — dunyodagi katta kompaniyalar ham bir-ikki kishidan, garaj yoki yotoqxonadan boshlangan; startap nima ekani bir gapda; keyin dasturchi maoshi.
- Eyebrow: IT olami
- Sarlavha: **Mashhur kompaniyalar qayerda boshlangan?** (40)
- Mentor: Har kartada avval o'z taxminingizni belgilang — xaritada kompaniya boshlangan joy yonadi. Oxirida Toshkentda dasturchi qancha topishini taxmin qilasiz.
- **Maket:**
  - Chap — xarita (sxematik): AQSH konturi soddalashtirilgan, bitta och rangda, shtatlar chizilmaydi; chapda «Tinch okeani», o'ngda «Atlantika okeani» (ko'k fon, yozuvi);
    g'arbiy qirg'oqda, San-Fransisko ko'rfazi yonida yashil oval va yozuv «Kremniy vodiysi» — ichida 1 va 2-pin; shimoli-sharqda 3-pin, yozuvi «Garvard»; burchakda kompas belgisi (Sh ↑). Masshtab yo'q.
    Pinlar raqamli doiralar; joriy karta pini kattaroq va yonib turadi.
  - O'ng — kompaniya kartasi (bittadan, «Kompaniya · N/3»): kompaniya nomi, yil yorlig'i, savol «Qayerda boshlangan?» va uch tugma: **Garajda** · **Katta ofisda** · **Talabalar yotoqxonasida**.
    Javobdan keyin kartaning pastki qismida kichik chizma (garaj eshigi yoki yotoqxona binosi — oddiy SVG) va fakt.
- Kartalar (faktlar — ASOS 7, so'zma-so'z ma'noda):
  1. **Apple** · 1976 — to'g'ri: Garajda. Fakt: «1976-yil, Kaliforniya. Stiv Jobs va Stiv Voznyak Stiv Jobs oilasining garajida boshlagan.»
  2. **Google** · 1998 — to'g'ri: Garajda. Fakt: «1998-yil, Kaliforniya, Menlo-Park. Stenford talabalari Larri Peyj va Sergey Brin ijaraga olingan garajda boshlagan.»
  3. **Facebook** · 2004 — to'g'ri: Talabalar yotoqxonasida. Fakt: «2004-yil. Mark Sukerberg Garvard universiteti talabalar yotoqxonasida boshlagan.»
- **Harakat → Vizual o'zgarish:** tugma bosiladi → to'g'ri bo'lsa tugma yashil, xato bo'lsa qizil va to'g'risi yashil; xaritada shu pin yonadi va yoniga kompaniya nomi chiqadi; karta pastida chizma va fakt + bitta qator:
  to'g'ri — «Topdingiz.» · xato — «Aslida — garajda.» / «Aslida — talabalar yotoqxonasida.». Keyingi karta pastdan kiradi (≈0,65 s; reduced-motion — darhol). Xaritadagi pin bosilsa — o'sha karta ochiladi (javob berilgan bo'lsa — fakt bilan).
- Uch kartadan keyin (karta o'rnida): «3 tadan N tasini topdingiz.» va ostida:
  «Startap — kichik jamoa yangi muammoga yechim topib, tez o'sishga harakat qiladigan loyiha. Bu uch kompaniya ham bir-ikki kishidan boshlangan.»
- Ostida (to'liq kenglikda; uch karta tugagach unga ≈0,4 s keyin silliq suriladi): `MaoshTaxmin` — matni va oqimi ASOS 6-bo'limda.
- **Coin:** `s10-vodiy` — uch kartaga javob berilgach.
- Tugma: Kartalarga javob bering (N/3) → Davom etish

## 11 · Demo Day va kurs yo'li  ← `KursYoli` + qaror kartasi · 5 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: kurs qayerga olib borishi — bekatlar, 8 ta Demo Day va bitiruv himoyasi; bola bugungi saytining kursdagi joyini o'zi topadi.
- Eyebrow: Kurs yo'li
- Sarlavha: **Kurs yo'li: saytdan o'z startapingizgacha** (41)
- Mentor: Bekatni bossangiz, u yerda nima qilinishini ko'rasiz. Pastda — bugungi saytingiz qaysi bekatga yaqinligini toping.
- **Maket:** tepada `KursYoli` (to'liq kenglik; matni ASOS 6-bo'limda). Ostida ikki karta yonma-yon (telefonda — ketma-ket):
  - Chap — «Demo Day»: «Demo Day — o'z loyihangizni boshqalar oldida ko'rsatadigan kun. Kurs yo'lida — 8 ta Demo Day, birinchisi Foundation'da. Yo'l oxirida — bitiruv himoyasi: investor va tadbirkorlar oldida.»
  - O'ng — savol kartasi: «Bugun yasagan saytingiz — kursning qaysi bekati ishi?» · **Foundation** · **Sayt va JavaScript** · **Botlar va mobil ilova**.
- **Harakat → Vizual o'zgarish:** variant bosiladi → `KursYoli` da o'sha bekat yonadi va kartada javob:
  - Sayt va JavaScript (to'g'ri): «Aynan: bu bekatda HTML-CSS va JavaScript o'rganib, portfolio-sayt qilasiz.»
  - Foundation: «Foundation — kod asoslari va AI bilan o'yin. Sayt — keyingi bekatda.»
  - Botlar va mobil ilova: «Bu bekatda — Telegram-bot va mobil ilova. Sayt — undan oldin.»
  - xato javobdan keyin to'g'ri bekat ham belgilanadi; qayta tanlash mumkin.
- **Coin:** `s11-bekat` — savolga birinchi javob berilganda.
- Tugma: Davom etish

## 12 · Eng yaxshi sayt va viktorina  ← musobaqa + arena (12 savol) + `SinfDoskasi` · 9 daqiqa · b
🧑‍🏫 Bu ekran nima uchun: darsning musobaqasi — sinf uchta saytga ovoz beradi, keyin har bola viktorinani o'z ekranida yechadi; ustoz eng yaxshi natijalarni «Sinf doskasi»ga yozadi.
- Eyebrow: Musobaqa
- Sarlavha: **Eng yaxshi sayt va viktorina** (28)
- Mentor: Ustoz uchta saytni ko'rsatadi — har kim bir marta qo'l ko'taradi. Keyin 12 savollik viktorina: natijangiz o'z ekraningizda chiqadi.
- **Maket** — ekran ichida uch bosqich, tepada bosqich yorliqlari «1 · Ovoz · 2 · Viktorina · 3 · Sinf doskasi» (joriysi rangli):
  1. **Ovoz:** chapda telefon — bolaning saqlangan sayti va **⛶ Katta ekranda ochish**; o'ngda «Ovoz berish qoidasi»:
     1. Ustoz uchta saytni ko'rsatadi — har biriga yarim daqiqa
     2. Har kim faqat bir marta qo'l ko'taradi — o'z saytiga emas
     3. Eng ko'p ovoz olgan saytni ustoz e'lon qiladi
     Ostida asosiy tugma **Viktorinani boshlash**. Saqlangan sayt yo'q bo'lsa — g'oyadan yig'ilgan namuna va «Bu — namuna. Kodda 4 joyni o'zgartirsangiz, shu yerda o'z saytingiz chiqadi.»
  2. **Viktorina:** arena (Foundation namunasidagi), 12 savol — pastdagi ro'yxat; har savoldan keyin to'g'ri javob va ball o'z ekranida.
     Oxirida: «Viktorina natijangiz: N / 12» va **Sinf doskasiga o'tish**.
  3. **Sinf doskasi:** `SinfDoskasi` (matni ASOS 6-bo'limda) — ustoz eng yaxshi uch natijani yozadi.
- **Harakat → Vizual o'zgarish:** ⛶ → sayt ekranga sig'adigan darajada kattalashadi (DE-230; yopish — ×, Esc, fon); bosqich tugmasi → keyingi bosqich pastdan kiradi, yorliqlarda oldingisi ✓ oladi; arena ichida — namunadagi oqim.
- **Coin:** `s12-viktorina` — 12 savol oxirigacha yechilgach (ballidan qat'i nazar).
- Tugma: Avval viktorinani yeching → Davom etish

## 13 · Yakun  ← `SinovYakun` · 4 daqiqa · u
🧑‍🏫 Bu ekran nima uchun: bola bugun o'zi nima qilganini uch qatorda ko'radi, bajargan vazifalari sonini biladi va qolgan ikki sinov darsi hamda kursga yozilish haqida eshitadi.
- Eyebrow: Yakun
- Sarlavha (6-ekran 4/4 bo'lsa): **Bugun AI bilan o'z saytingizni yasadingiz** (41) · aks holda: **Bugun sayt yasash yo'lini o'tdingiz** (34)
- Mentor: Saytingiz linki telefoningizda. Uni bugun ota-onangizga oching va tugmasini bostiring.
- **Maket:** `SinovYakun` komponenti (ASOS 6) — matnlari u yerda; dars faqat `bugun` qatorlarini beradi.
- `SinovYakun` props — `bugun` (uch qator, qalin fe'l bilan; qiymatlar — bolaning o'z ishi):
  1. **Yozdim** — «{nom}» uchun aniq prompt: nima, kim uchun, ko'rinish va bo'limlar.
  2. **O'zgartirdim** — sayt kodida 4 joyni: sarlavha, rang, tugma va rasm.
     (4 tadan kam bo'lsa — haqiqiy son va bajarilganlari: «sayt kodida 2 ta joyni: sarlavha va rang.»; hech biri bo'lmasa: **Ko'rdim** — sayt kodida qaysi qator nimani o'zgartirishini.)
  3. **Ochdim** — saytimni telefonda, QR kod orqali. (`s8-telefon` bo'lmasa: **Oldim** — saytim linkini: uni istalgan telefonda ochsa bo'ladi.)
  `lessonId` — `sinov-03-sayt-v1`; boshqa ikki dars kartasi, vazifalar soni, «Kursga yozilish uchun ustozga ayting», «Ota-onangizga ko'rsating» — komponentda (ASOS 6).
- **Harakat → Vizual o'zgarish:** komponent ichida (boshqa dars kartasi — nomi va bir gap; tugmalar).
- **Coin:** yo'q. Tugmalar: komponentniki (Qaytadan · Yakunlash ✓).

---

## Qisqa takrorlash oynalari (har ballik test — 3 karta)
- **1 — Aniq prompt** (4-ekran, 1-savol): Nima — qanday sayt: nomi va mavzusi. · Kim uchun — saytni kim ochadi: maktabdoshlar, muxlislar, mijozlar. · Qanday ko'rinishda va bo'limlar — rang, shakl va saytda nima turishi.
- **2 — Kodda qayerda** (7-ekran, 2-savol): Matn — HTML'da, teglar orasida: `<h1>Chilonzor Lions</h1>`. · Rang — CSS'da: `background` — fon, `color` — yozuv rangi. · Qavs oldidagi nom qismni aytadi: `.btn { … }` — tugma, `header { … }` — sarlavha qismi.

## Viktorina (arena, 12 savol; to'g'ri javob A·B·C·D — 3/3/3/3)
1. AI'ga yoziladigan topshiriq nima deb ataladi? — **A Prompt ✔** · B Kod · C Sayt · D Link
2. «Sayt qil» promptini olgan Gemini nima qiladi? — A Sizdan savollar so'rab kutadi · **B Rang va nomni o'zicha tanlaydi ✔** · C Hech qanday javob bermaydi · D Aynan sizning g'oyangizni topadi
3. Promptdagi «Kim uchun» qismi nimani aytadi? — A Saytning asosiy rangini · B Saytda qaysi bo'limlar borligini · **C Saytni kimlar ochib o'qishini ✔** · D Saytni kim yasab berishini
4. Sarlavha matni kodda qayerda turadi? — A `<style>` va `</style>` orasida · B `--main:` so'zidan keyin · C `.btn {` va `}` orasida · **D `<h1>` va `</h1>` orasida ✔**
5. `--main: seagreen;` qatori nimani o'zgartiradi? — **A Saytning asosiy rangini ✔** · B Sarlavhadagi matnni · C Tugmadagi yozuvni · D Saytdagi rasmni
6. Tugma yozuvi kodda qayerda turadi? — A `:root { }` qatorida · **B `<a class="btn">` ichida ✔** · C `<img>` tegining ichida · D `header { }` qatorida
7. Saytga rasm qaysi teg bilan qo'yiladi? — A `<h1>` · B `<p>` · **C `<img>` ✔** · D `<a>`
8. Sayt telefonda qanday ochiladi? — A Kodni telefonga qayta yozib · B Kompyuterdan sim orqali o'tkazib · C Telefonga maxsus ilova o'rnatib · **D QR kodni kamera bilan skanerlab ✔**
9. Sayt matniga nimani yozmaysiz? — **A Telefon raqam va manzilni ✔** · B Jamoa yoki guruh nomini · C Tugma uchun yozuvni · D Sevimli rangingiz nomini
10. Apple qayerda boshlangan? — A Talabalar yotoqxonasida · **B Oila uyining garajida ✔** · C Katta ofis binosida · D Universitet zalida
11. Startap nima? — A Ko'p yillik katta va eski kompaniya · B Faqat o'yin yasaydigan katta studiya · **C Tez o'sishga harakat qiladigan loyiha ✔** · D Dasturchilar o'qiydigan maxsus maktab
12. Gemini sayt kodini berdi. Birinchi nima qilasiz? — A Darhol hammaga yuboraman · B Yangi prompt yozib qo'yaman · C Kodni o'chirib tashlayman · **D Ochib, promptga solishtiraman ✔**
(Taqsimot: A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12.)

## Uyga vazifa, kartochkalar, nishonlar — yo'q (sinov darsi, ASOS 2)

---

## Savollar (GATE M)
- **D3-1 · 6-ekran kod oynasi: dars ichidagi kichik kod oynasi yoki `HtmlCompiler` oynasi?** ASOS 4: «O'ngda telefon ko'rinishi darhol yangilanadi» — kod, topshiriqlar va telefon bir ekranda bo'lishi kerak; `HtmlCompiler` esa to'liq ekranli alohida oyna (o'z natija paneli bilan).
  - A (tavsiya): **dars ichidagi kichik kod oynasi** — `HtmlCompiler` dan faqat `highlight` import qilinadi (umumiy fayl tegilmaydi); kod, 4 topshiriq va telefon bitta ekranda, har harfdan 0,3 soniya keyin telefon yangilanadi; ichida aylanadi, 1280×800 ga sig'adi.
  - B: Foundation 4- va 15-darslardagidek — ekranda topshiriqlar va telefon, **Kod oynasini ochish** → `HtmlCompiler` (to'liq ekran; tekshiruv shartlari — `requirements`); telefon oyna yopilgach yangilanadi.
- **D3-2 · 12-ekran: uchta sayt proyektorga qanday chiqadi?** Sayt bolaning brauzerida va linkida; proyektor kompyuterida yo'q.
  - A (tavsiya): **ustoz chaqirgan o'quvchi o'z kompyuterida saytini «⛶ Katta ekranda» ochadi, sinf yonida ko'radi** (sinfda ekranni proyektorga ulash bo'lsa — o'sha kompyuter ulanadi). Qo'shimcha ish yo'q.
  - B: ustoz o'quvchining QR kodini o'z telefonida skanerlaydi va telefon ekranini proyektorga chiqaradi (ulash simi yoki ekranni uzatish kerak).
  - C: ustoz proyektor kompyuterida o'quvchining tanlovlari va 4 o'zgarishini 6-ekranga yozadi (har saytga ≈1 daqiqa).
- **D3-3 · 6-ekran qolipi: nom va rang g'oyadan avtomatik tushmaydi** (ASOS 4: «bola tanlovlari bilan to'ldirilgan»). Agar hammasi to'ldirilsa, «sarlavha» va «rang» topshiriqlari bajarilgan holda boshlanadi.
  - A (tavsiya): **qolipda mavzu (raqamlar, oxirgi bo'lim, rasmlar) va «kim uchun» gapi — g'oyadan; sarlavha, rang, tugma, rasm — qolip qiymatlari** («Sayt nomi», `gray`, «Tugma matni», `photo.svg`).
    Bola g'oyasidagi nom va rangni kodga o'zi yozadi (topshiriq yonida yorliq) — kulrang qolip uning qo'lida rangli saytga aylanadi.
  - B: nom va rang ham g'oyadan tushadi; topshiriqlar: sarlavha ostidagi gap · boshqa rang sinab ko'rish · tugma · rasm (ASOS'dagi «sarlavha» topshirig'i — gapga almashadi).

## KOD
- **Fayllar:** `src/sinov/SaytimSinov.jsx` (dars) · `src/sinov/saytQolip.js` (dars va ko'rish sahifasi uchun bitta manba: `MAVZULAR`, `RANGLAR`, `RASMLAR` (30 SVG + `photo`), `saytKodi(mavzu, kim, qiymat)`, `saytHujjat(kod)`, `saytOqi(kod)`, `saytTekshir(kod)`, `namunaJavob(…, bayroqlar)`, `promptYig(goya)`, `saytData(kod, goya)`) ·
  `src/sinov/korish/sayt.html` (+ kichik skript) — ASOS 6 «Ko'rish sahifalari». Skelet — Foundation darsidan `cp` (ASOS 3); umumiy fayllar faqat import: `SinovAsos.jsx` (`CoinHamyon`, `useCoin`, `CoddyCampBlok`, `KursYoli`, `MaoshTaxmin`, `SinfDoskasi`, `QrKod`, `havolaYasa`, `havolaOqi`, `SinovYakun`, `sinovAsosCss`, `KOMPANIYALAR`),
  `HtmlCompiler.jsx` dan `highlight` (D3-1 A bo'lsa), `KodAsos.jsx` dan `KOD_RANG`. Ballik ekranlar — 4, 7; arena — 12-ekran ichida; takrorlash oynalari — 2 ta. Kartochka, nishon, uyga vazifa qismlari skeletdan olinadi (darvozalar ruxsat bersa; bo'lmasa — minimal, hisobotda).
- **Holat va saqlash:** bitta kalit `ccSinov:sinov-03-sayt-v1` → `{ goya: { mavzu, nom, kim, rang }, prompt, tekshir: [[…4], […4]], kod, kodHolat: { sarlavha, rang, tugma, rasm }, vodiy: [...], bekat, viktorina, telefon }`. Har o'qish/yozish `try/catch` (saqlash yopiq bo'lsa ham dars ishlaydi).
  Coin — `useCoin('sinov-03-sayt-v1').qosh('s6-rang')` (A-12 ro'yxati; bir vazifa — bir marta, `SinovAsos` o'zi kuzatadi). `s4-savol`, `s7-savol` — faqat birinchi urinish to'g'ri bo'lsa (ball bilan bir qoida).
- **Telefon ichidagi sayt** (0, 1, 3, 6, 8, 12-ekran) — `iframe srcDoc={saytHujjat(kod)}`, `sandbox=""` (skript yo'q — qolip HTML va CSS), 360 px kenglikda chiziladi va `transform: scale()` bilan telefon ekraniga sig'diriladi; ⛶ (DE-230) faqat 12-ekranda.
  `saytHujjat(kod)` = `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>` + kod (rasm nomlari almashtirilgan) + `</body></html>`.
  Rasm: `src="(nom).svg"` → `RASMLAR[nom]` (data URI); ro'yxatda yo'q nom — o'zgarmaydi (brauzerda singan rasm va «Rasm» yozuvi — topshiriq xabari sababini aytadi). `#more` linki iframe ichida ishlaydi (hujjat ichidagi o'tish).
- **0-ekran:** to'ldirilgan qolip (`football`, kim 0, `seagreen`, «Chilonzor Lions», «Jamoaga qo'shilish», `ball`). Tanlovdan keyin «Sayt · Kod» yorliqlari; kod — `highlight(kod, 'html')`, faqat o'qish, 3, 24, 25, 27-qatorlarda sariq tagchiziq (qator raqamlari `saytKodi` dan qidirib topiladi, qo'lda yozilmaydi).
  Telefondagi tugma bosilganini dars kuzatmaydi (`sandbox=""` — skript yo'q): oqibat saytning o'zida (`#more` ga o'tish va `:target` ramkasi), sabab — telefon ostidagi doimiy qator. Telefon ustida bosishni to'sadigan qatlam yo'q (DE-230.3).
- **2-ekran:** eskiz — SVG (katak fon `pattern`, qalam chizig'i — `stroke-dasharray` animatsiyasi ≤0,6 s, reduced-motion — darhol); har mavzu rasmining kontur varianti — o'sha SVG `fill: none; stroke: …`. Nom: `trim`, 2–24 belgi; `"`, `<`, `>`, `\` va qator uzilishi olib tashlanadi; raqam tekshiruvi `/(\+?\d[\d\s()-]{5,}\d)/` (7+ belgili raqam ketma-ketligi).
  Mavzu almashsa `kim` = null. To'rttasi to'lsa — `s2-goya`, xulosa.
- **3-ekran:** `namunaJavob(mavzu, kim, rang, nom, { nima, kim, korinish, bolim })` — `saytKodi` ustiga almashtirishlar (A-11: 16 holat sinaldi); g'oya bo'sh bo'lsa — `football` namunasi. Ikki oyna — `AiSuhbat` naqshida (KodAsos'dagi `AiSuhbat` kod bloki uchun; bu yerda pufak ichida telefon — o'z kichik komponenti `SuhbatSayt`). Pufak balandligi qat'iy (5 qator joy) — joylashuv sakramaydi.
- **5-ekran:** `promptYig(goya)` — 6 qator (A-namuna ≈600 belgi); rangli so'z → popover (2-ekran variantlari, bitta `goya` holati). «Nusxalash» — `navigator.clipboard` → zaxira `textarea` + `execCommand('copy')`. Tekshiruv — ikki sayt × 4 javob (`'ha' | 'yoq' | null`), natija matni birinchi «yoq» qismdan.
- **6-ekran (D3-1 A):** o'z kichik kod oynasi `SaytKod`: shaffof `textarea` rangli qatorlar ustida (`highlight(src, 'html')`; KodAsos `MiniKod` naqshi, lekin ishga tushirish va konsol yo'q), qator raqamlari, `spellcheck=false`, Tab — 2 bo'sh joy; telefonda qator balandligi ≥ 24 px.
  Tagchiziqlar — `saytOqi` topgan joylar (qiymat o'zgarsa yashil). Tekshiruv (`saytTekshir`, brauzerda `DOMParser` bilan; node sinovida regex varianti 15/15):
  - sarlavha: birinchi `h1` → `textContent.trim()`; bo'sh / «Sayt nomi» / >40 / raqam → xato.
  - rang: `--main` qiymati (`/--main\s*:\s*([^;}\n]+)/`); `gray`/`grey` → «hali»; `CSS.supports('color', v)` false → «bunday rang yo'q».
  - tugma: `a.btn` → `textContent.trim()`; bo'sh / «Tugma matni» / >24 / raqam → xato.
  - rasm: birinchi `img` `src`; `photo.svg` → «hali»; `/^([a-z]+)\.svg$/` va nom `RASMLAR` da (30 tasining istalgani) → to'g'ri; boshqasi → «bunday rasm yo'q».
  Xabarlardagi qator raqamlari (3, 24, 25, 27) — joriy koddan topiladi (bola qator qo'shsa ham to'g'ri raqam). Qiymat 40 belgidan uzun bo'lsa xabarda kesiladi («…»).
  Tekshiruv va telefon — 300 ms kechikish bilan (har harfda emas). «Qolipni qaytarish» — `saytKodi(goya.mavzu, goya.kim)`; coin'lar o'chmaydi. 4/4 — `kod` saqlanadi, «✓ Saqlandi».
- **7-ekran:** parcha — `saytKodi` boshlang'ichidan 3, 5, 9–12, 27-qatorlar (raqamlar koddan); to'g'ri javob — `background: white;` qatori raqami (hozir 11).
- **8-ekran:** `saytData(kod, goya)` → `{ m: mavzu, n: sarlavha, g: gap, r: rang, t: tugma, p: rasm }` (gap — 90 belgigacha, rang `CSS.supports` dan o'tmasa — mavzu rangi, rasm ro'yxatda bo'lmasa — `photo`); `havolaYasa('sayt.html', data)` (ASOS 6);
  uzunlik ogohlantirishi bo'lsa — hisobotga (A-11 bo'yicha eng ko'pi 547). Raqam tekshiruvi `n`, `g`, `t` da — QR o'rniga ogohlantirish. O'ngdagi telefon — `saytHujjat(saytKodi(…data))` (link ochadigan sahifa bilan bir xil quriladi).
- **`korish/sayt.html`:** `havolaOqi()` → null bo'lsa: «Link buzilgan yoki to'liq ko'chirilmagan.» (oq sahifa emas). Bor bo'lsa — **har maydon tekshiriladi va qochiriladi** (matn — `textContent`/HTML-escape; rang — `CSS.supports`, bo'lmasa mavzu rangi; rasm va mavzu — faqat ro'yxatdan) — link orqali skript kiritib bo'lmasin.
  Sahifa = sayt (to'liq ekran, telefonga mos); pastda kichik qator «Bu sayt CoddyCamp sinov darsida yasalgan.» (bosilmaydi, sayt ustiga tushmaydi). `<title>` — sayt sarlavhasi.
- **10-ekran:** `KOMPANIYALAR` (SinovAsos, ASOS 7) — kartadagi fakt matni shu yerdan; javob varianti kalitlari: `garaj` · `ofis` · `yotoqxona`. Xarita — o'z SVG'i (AQSH konturi — soddalashtirilgan 30–40 nuqtali ko'pburchak; pin koordinatalari: vodiy ≈ g'arbiy qirg'oq o'rtasi, Garvard ≈ shimoli-sharq).
  Uch kartadan keyin `MaoshTaxmin` ga silliq surish (~400 ms, P-051).
- **11-ekran:** `KursYoli` ga tashqaridan «yondiriladigan bekat» kerak (`belgi` prop) — `SinovAsos` da bo'lmasa, bekat karta ichida nomi bilan ko'rsatiladi (umumiy faylga tegilmaydi; hisobotda ASOS'ga taklif).
- **12-ekran:** bosqichlar holati `ovoz → viktorina → doska`; arena — skelet namunasidagi `QUIZ_BANK` (12 savol, ✔ o'rni 3/3/3/3 — `npm run gates` tekshiradi); jonli server yo'q (ASOS 3) — natija faqat o'z ekranida. `SinfDoskasi` — komponentning o'zi.
- **13-ekran:** `SinovYakun bugun={[…3]} lessonId="sinov-03-sayt-v1"` — qatorlar holatdan yig'iladi (son va nomlar haqiqiy; 4/4, 1–3, 0 holatlari).
- **Chegaraviy holatlar (sinov skriptida):** g'oya bo'sh holda 3, 5, 6, 8-ekranlar (`football` namunasi) · nomda raqam · rang — noto'g'ri nom, hex, `GRAY` · rasm — boshqa mavzu nomi (qabul), yo'q nom · bola `<h1>` ni o'chirgan · kodga 10 qator qo'shilgan (qator raqamlari xabarlarda to'g'ri) ·
  juda uzun sarlavha (40+) · link — eng uzun holat · `korish/sayt.html` — buzuq hash, `<script>` li sarlavha · saqlash yopiq brauzer · qayta kirishda hamma holat tiklanadi.
- **Ruscha:** hammasi `tr({ uz, ru })`; kod nomlari (`--main`, `.btn`, `ball.svg`) ikkala tilda bir xil; qolip ichidagi o'zbekcha matnlar (gap, raqam yorliqlari, oxirgi bo'lim, «Sayt nomi», «Tugma matni») ruscha qolipda ruscha (`MAVZULAR` da `{ uz, ru }`).
- **Darvozalar:** `npm run gates -- src/sinov/SaytimSinov.jsx` · `npm run lint:jsx` 0 · `npm run lint:til feedback/F-1130-01-sinov-darslari/03-Saytim-v3.md` 0 error · CSS shablon satrida backtik yo'q, bir qatorli funksiyada `//` izoh yo'q.
  Ko'z ko'rigi (DE-227/228/230): 14 ekran 1280×800 va 390×844, har holat — 0 (tanlovdan oldin/keyin, «Kod» yorlig'i), 2 (bo'sh/to'liq eskiz), 3 (0/4, 2/4, 4/4), 5 (1-sayt 4/4, 2-sayt 3/4), 6 (0/4, xato holatlari, 4/4, telefon yorlig'i), 8 (QR, raqam ogohlantirishi, namuna), 10 (karta, fakt, MaoshTaxmin), 12 (uch bosqich, ⛶).
