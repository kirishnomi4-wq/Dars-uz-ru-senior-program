# Mentor kursi · Mahsulot menejmenti · «Prioritet: RICE va yo'l xaritasi» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: MVP → **shu** → (oraliq imtihon) → User Story va qabul mezonlari (M31)
Manba: «PM для менторов» 3-dars, 2-qism (`manba/matn/03-mvp-prioritet.txt`: «Impact / Effort», «RICE: когда фич много и все спорят» (jadval), «Какой инструмент когда», 2-amaliyot, «Три горизонта, ноль дат», uyga vazifa).
**Hisob tekshirildi:** dayjest 200 × 2 × 0,8 ÷ 2 = **160** · FAQ 50 × 1 × 1,0 ÷ 0,5 = **100** · bot 200 × 3 × 0,5 ÷ 8 = **37,5** (manbada 37 — yaxlitlangan; darsda 37,5). Bot ishonchi 1,0 bo'lsa: 200 × 3 × 1,0 ÷ 8 = **75**. Dayjest kuchi 4 hafta bo'lsa: 200 × 2 × 0,8 ÷ 4 = **80**.
Rasm: **«Matritsa va kalkulyator»** — chapda ta'sir/kuch matritsasi (to'rt chorak), o'ngda RICE kalkulyatori (to'rt surgich va ball).

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | MVP darsini o'tgan mentor: yadro (≤ 3) va «keyin» ro'yxatini ajratadi. |
| Dars oxirida mentor | 1) funksiyalarni ta'sir va kuch bo'yicha to'rt chorakka joylaydi · 2) RICE ballini hisoblaydi va har sonning manbasini biladi · 3) past ishonch ballni nega tushirishini va ishonch qayerdan kelishini tushuntiradi · 4) qaysi usul qachon ishlatilishini biladi · 5) sanasiz uch gorizontli yo'l xaritasi tuzadi · 6) AI bergan RICE sonlarini tekshiradi · 7) to'rt o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **4-Modul, 6-dars** «Qaysi ishni birinchi qilasiz?» (m3-05) · **11-Modul, 2-dars** «Beshta g'oyadan qaysi uchtasi qoladi?» (m9-02) · **8-Modul, 12-dars** «Bugun qaysi ish boshlanadi?» (m6-12) · **11-Modul, 6-dars** «Bitiruvgacha nimani qachon qurasiz?» (m9-06) |
| Misol-ip | «Haftalik hisobot»: yadro va «keyin» ro'yxati (5-dars), RICE jadvali (manba). |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot + kalkulyator mashqi · 4 tekshiruv · 8 savol · ovoz ≈ 17 daq |

---

## A. Darsning tayanchi
- **ta'sir / kuch matritsasi** — vertikal: og'riqqa ta'sir; gorizontal: kuch (necha hafta ish). To'rt chorak: **tez yutuq** (ta'sir yuqori, kuch kam — hozir qilinadi; ko'pincha qo'lda ish va shablonlar) · **katta garov** (ta'sir yuqori, qimmat — o'ylab rejalanadi, qadamlarga bo'linadi) · **mayda ish** (oson, lekin kam o'zgartiradi — bo'sh vaqtda) · **vaqt tuzog'i** (qimmat va foydasiz — qilinmaydi; «vau» funksiyalar ko'pincha shu yerga tushadi).
- **RICE** (Intercom) = Reach × Impact × Confidence ÷ Effort: **qamrov** (bir davrda nechta odamga tegadi) × **ta'sir** (og'riqqa kuchi: 0,5 · 1 · 2 · 3) × **ishonch** (baholarga ishonch: 50–100 %) ÷ **kuch** (odam-hafta).
- **ishonch qayerdan** — 100 % — o'lchangan son; 80 % — bir necha intervyuda takrorlangan; 50 % — taxmin (Intercom amaliyoti; manbada faqat «50–100 %»).
- **usul tanlash** — matritsa: tez, ko'z bilan, o'zingiz uchun, rejalash yig'ilishida, sinfda; RICE: o'ndan ortiq funksiya va bahs. Freymvork din emas: did haqidagi bahsni faktlar haqidagi suhbatga aylantirish usuli.
- **yo'l xaritasi — uch gorizont, sana yo'q** — Hozir (MVP yadrosi; chiqish mezoni — tirik odam sinab ko'rdi) · Keyin (ishlaganini kuchaytirish; mezon — metrika siljidi) · Keyinroq (katta garovlar va «ajoyib bo'lardi»; har sikldan keyin qayta ko'riladi, yarmi hech qachon chiqmaydi — bu g'alaba). Yo'l xaritasi — sanalar va'dasi emas, gipotezalarni tekshirish tartibi.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: eng qiziq funksiyadan boshlaymizmi? | Lesson + `act` | — |
| 2 | Nega tartib kerak: «kim qattiqroq gapirsa» | Lesson | 1 · Nega tartib |
| 3 | Ta'sir va kuch: to'rt chorak | Lesson (asosiy tushuncha) | 2 · Matritsa |
| 4 | Amaliyot 1 — oltita funksiyani matritsaga joylang | Saralash | 2 |
| 5 | RICE: to'rt son va bitta ball | Lesson | 3 · RICE |
| 6 | Hisoblaymiz: dayjest, FAQ, bot | Lesson | 3 |
| 7 | Tekshiruv 1 — FAQ 100 ball, lekin yadroda emas | MCRetry | 3 |
| 8 | Xato qilib ko'ramiz: botning ishonchini 1,0 qilamiz | Lesson + `act` | 3 |
| 9 | Ishonch qayerdan keladi | Lesson | 3 |
| 10 | Kalkulyator mashqi — dayjestga 4 hafta ketsa | RICE kalkulyatori (yangi) | 3 |
| 11 | Qaysi usul qachon | Lesson | 4 · Usul tanlash |
| 12 | Tekshiruv 2 — 14 funksiya va bahs | MCRetry | 4 |
| 13 | Yo'l xaritasi: uch gorizont, sana yo'q | Lesson | 5 · Yo'l xaritasi |
| 14 | Tekshiruv 3 — oltita ishni gorizontlarga qo'ying | Saralash | 5 |
| 15 | AI bergan RICE sonlari: qayerdan olingan | Lesson | 6 · AI |
| 16 | Tekshiruv 4 — AI'ning asossiz soni | satr bosiladi | 6 |
| 17 | Amaliyot 2 — kartangizda matritsa, RICE va yo'l xaritasi | Practice | 6 |
| 18 | Sinfga tayyorgarlik: to'rt o'quvchi darsi, xatolar va savollar | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **Uchta funksiya: ota-ona boti, FAQ va haftalik dayjest. Qaysi biridan boshlaysiz?**
- Sahna: uch karta (bot — eng «qiziq» ko'rinishda, yorqin; FAQ — oddiy; dayjest — oddiy). Tanlangan karta yuqoriga chiqadi. 3-segmentda har karta ostida RICE ball ochiladi: bot 37,5 · FAQ 100 · dayjest 160.
1. **MVP yadrosi va «keyin» ro'yxati tayyor. ==Endi tartib==: nimadan boshlaymiz?**
   Ovoz: «Oldingi darsda MVP yadrosini ajratdingiz va keyin ro'yxatini tuzdingiz. Endi tartib kerak: qaysi biridan boshlaymiz? Ekranda uchta funksiya: ota-ona boti, savol-javoblar sahifasi va haftalik dayjest.»
2. **Birinchi qaysi biri? ==O'zingiz tanlang==, to'g'ri javob yo'q**
   Ovoz: «Siz qaysi biridan boshlagan bo'lardingiz? Bittasini bosing. Ko'pchilik botni tanlaydi: u eng qiziq va zamonaviy ko'rinadi.»
   Bosish: «**Uchta kartadan birini** bosing — u birinchi navbatga chiqadi»
3. **Son bilan hisoblasak: ==bot 37,5, FAQ 100, dayjest 160==**
   Ovoz: «Endi shu uchtasini bitta usul bilan hisoblaymiz. Ekranda natija: bot o'ttiz yetti yarim, savol-javoblar yuz, dayjest bir yuz oltmish. Qiziq bot zerikarli dayjestga yutqazdi. Nega shunday chiqdi, bugun bilib olasiz.»
4. **Bugun yetti bosqich: ==matritsa, RICE, ishonch, yo'l xaritasi== va kartangiz**
   Ovoz: «Dars yetti bosqichdan iborat. Ikki usulni o'rganamiz: tez matritsa va son bilan RICE. Ishonch qayerdan kelishini ko'ramiz, yo'l xaritasini sanasiz tuzamiz, AI sonlarini tekshirasiz va kartangizni to'ldirasiz. Boshlaymiz.»
- Manba: 3-manba RICE jadvali («Вау-бот проиграл скучному дайджесту»); tuzoq — reja sahifasi (6-dars).

## 2 · Nega tartib kerak: «kim qattiqroq gapirsa»  ← `Lesson`
- Kicker: `1-bosqich · Nega tartib` · Sarlavha: **Tartibsiz jamoada navbatdagi funksiyani eng baland ovoz tanlaydi**
- Sahna: jamoa stoli chizmasi: uch pufak «bot zo'r!», «FAQ oson!», «dayjest kerak!»; ovoz balandligi o'lchagichi; 3-segmentda pufaklar ostiga ikki usul kartasi: matritsa va RICE.
1. **Hammasini birdan qurmaymiz. Demak, ==navbat kerak== — kim uni belgilaydi?**
   Ovoz: «MVP darsida hammasini birdan qurmaslikka kelishdik. Demak, funksiyalar navbat bilan quriladi. Bu navbatni kim belgilaydi?»
2. **Ko'p jamoada — ==eng baland ovoz== yoki eng qiziq g'oya**
   Ovoz: «Ko'p jamoada navbatni eng baland ovoz belgilaydi: kim ishonch bilan gapirsa, o'sha yutadi. Yoki eng qiziq g'oya tanlanadi. Ikkinchi darsda metrikasiz daraxtda xuddi shunday bo'lgan edi.»
3. **PM'ning ishi: bahsni ==did haqida emas, faktlar haqida== qilish**
   Ovoz: «PM'ning ishi bu bahsni did haqidagi suhbatdan faktlar haqidagi suhbatga aylantirish. Buning uchun ikki usul bor: ta'sir va kuch matritsasi va RICE hisobi.»
4. **Xulosa: navbatni ==usul bilan== belgilang; usul bahsni to'xtatmaydi, uni faktga aylantiradi**
   Ovoz: «Xulosa: navbatni usul bilan belgilang. Usul bahsni o'chirmaydi, uni faktlar haqida qiladi: kim qattiqroq gapirdi emas, qaysi funksiya ko'proq odamga, kuchliroq va arzonroq yordam beradi.»
- Manba: 3-manba «RICE … Числа дисциплинируют и убирают «кто громче»», «Фреймворк — не религия».

## 3 · Ta'sir va kuch: to'rt chorak  ← `Lesson` (asosiy tushuncha)
- Kicker: `2-bosqich · Matritsa` · Sarlavha: **Ta'sir va kuch matritsasi: tez yutuq, katta garov, mayda ish va vaqt tuzog'i**
- Sahna: rasm — matritsa (vertikal o'q «og'riqqa ta'sir ↑», gorizontal «kuch: haftalar →»); har segmentda bitta chorak yonadi va unga misol karta tushadi.
1. **Ikki o'q: ==og'riqqa ta'sir== va ==kuch==, ya'ni necha hafta ish**
   Ovoz: «Birinchi usul oddiy matritsa. Vertikal o'q: funksiya og'riqqa qanchalik ta'sir qiladi. Gorizontal o'q: unga qancha kuch ketadi, ya'ni necha hafta ish. O'n daqiqada butun ro'yxatning rasmi chiqadi.»
2. **Tez yutuq: ==ta'sir katta, kuch kam== — hozir qilinadi; katta garov — o'ylab, qadamlab**
   Ovoz: «Yuqori chap burchak tez yutuq: ta'sir katta, kuch kam. Bular hozir qilinadi, ko'pincha bu qo'lda ish va shablonlar. Yuqori o'ng katta garov: ta'sir katta, lekin qimmat. Uni o'ylab rejalashtiring va qadamlarga bo'ling.» · tez yutuq, katta garov
3. **Mayda ish va ==vaqt tuzog'i==: «vau» funksiyalar ko'pincha shu yerga tushadi**
   Ovoz: «Pastki chap mayda ish: oson, lekin kam o'zgartiradi. Bo'sh vaqtda qilinadi, undan oldin emas. Pastki o'ng vaqt tuzog'i: qimmat va foydasiz, qilinmaydi. Vau deydigan funksiyalar ko'pincha aynan shu yerga tushadi.» · mayda ish, vaqt tuzog'i
4. **Xulosa: matritsaning kuchi — ==bahs tekislikda ko'rinadi==**
   Ovoz: «Xulosa: matritsada har funksiyaning joyi bor va istalgan bahs tekislikda ko'rinadi: kimdir uni yuqoriga, kimdir pastga qo'yadi va nega, deb so'raladi. O'quvchilarning to'rtinchi modulida ham shu usul bor.»
- Manba: 3-manba «Impact / Effort: карта за десять минут» (choraklar va izohlari aynan).

## 4 · Amaliyot 1 — oltita funksiyani matritsaga joylang  ← Saralash (4 ustun)
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **Haftalik hisobotning oltita funksiyasi: har birini o'z choragiga qo'ying** · `lockHint`: «Oltita kartani joyiga qo'ying»
- Shart (`task`): «Qoida: ta'sir — ota-onaning «farzandim qanday?» og'rig'iga; kuch — necha hafta ish. **Har kartani o'z choragiga qo'ying.**»
- Ovoz (`q`): «Endi o'zingiz joylang. Oltita funksiyani matritsaning to'rt choragiga qo'ying. Ta'sir ota-onaning o'z farzandi haqidagi savoliga, kuch esa necha hafta ishga qarab.»
- Kartalar:
  | Karta | Chorak | Izoh |
  |---|---|---|
  | Javob shablonlari (bir kunlik ish) | Tez yutuq | «Kam kuch, kechki javobni darhol qisqartiradi.» |
  | Haftalik dayjest, avval qo'lda | Tez yutuq | «Ta'siri katta; qo'lda boshlansa kuch kam.» |
  | Ota-ona boti (8 hafta) | Katta garov | «Ta'siri katta, lekin qimmat — qadamlarga bo'linadi.» |
  | Ota-onalar uchun FAQ | Mayda ish | «Oson, lekin o'z farzandi haqidagi savolga javob bermaydi.» |
  | Ovozli hisobotlar | Vaqt tuzog'i | «Qimmat (ovoz yozish, montaj), matndan ko'p foyda bermaydi.» |
  | Animatsiyali video-hisobot | Vaqt tuzog'i | «Vau, lekin qimmat; og'riqni matn ham yechadi.» |
- To'g'ri (`ok`): «To'g'ri. Shablonlar va qo'lda dayjest tez yutuq, bot katta garov, savol-javoblar mayda ish, ovozli va animatsiyali hisobot vaqt tuzog'i. Demak, vau funksiyalar ko'pincha qimmat va og'riqqa ozgina qo'shadi.»
- Isbot: oltita karta joyida (`practiceDone`).
- Izoh: «8 hafta» — manbadagi RICE kuchi (E = 8); qolgan kuch bahosi — namuna.

---

## 5 · RICE: to'rt son va bitta ball  ← `Lesson`
- Kicker: `3-bosqich · RICE` · Sarlavha: **RICE = qamrov × ta'sir × ishonch ÷ kuch: funksiyalar ko'p va hamma bahslashganda**
- Sahna: rasm — o'ngdagi kalkulyator: to'rt surgich birin-ketin yonadi, har biri yonida o'lchov birligi.
1. **Funksiya ko'p va bahs qizisa — ==RICE==: to'rtta son, bitta ball**
   Ovoz: «Matritsa tez, lekin ko'z bilan qo'yiladi. Funksiya o'ndan ko'p bo'lsa va jamoa bahslashsa, sonlar kerak. Ikkinchi usul RICE, uni Intercom kompaniyasi o'ylab topgan. U to'rtta sondan bitta ball chiqaradi.»
2. **R — ==qamrov==: bir oyda nechta odamga tegadi; I — ==ta'sir==: 0,5 dan 3 gacha**
   Ovoz: «Birinchi son qamrov: funksiya bir davrda, masalan bir oyda, nechta odamga tegadi. Ikkinchisi ta'sir: og'riqqa qanchalik kuchli. U to'rt qiymatdan biri: yarim, bir, ikki yoki uch.» · R, I
3. **C — ==ishonch==: baholarga qanchalik ishonamiz; E — ==kuch==: odam-haftalar**
   Ovoz: «Uchinchisi ishonch: oldingi ikki bahoga qanchalik ishonamiz, ellikdan yuz foizgacha. To'rtinchisi kuch: nechta odam-hafta ish ketadi. Kuch bo'luvchida turadi: qancha qimmat bo'lsa, ball shuncha past.» · C, E
4. **Xulosa: ball ==ko'proq odamga, kuchliroq, ishonchliroq va arzonroq== funksiyani tepaga chiqaradi**
   Ovoz: «Xulosa: RICE qamrov, ta'sir va ishonchni ko'paytirib, kuchga bo'ladi. Ko'proq odamga, kuchliroq, ishonchliroq va arzonroq yordam beradigan funksiya tepaga chiqadi. Endi manbadagi uch funksiyani hisoblaymiz.»
- Manba: 3-manba «RICE = Reach × Impact × Confidence ÷ Effort» (o'lchovlar aynan); ovozda belgilar yo'q (M21).

## 6 · Hisoblaymiz: dayjest, FAQ, bot  ← `Lesson`
- Kicker: `3-bosqich · RICE` · Sarlavha: **Dayjest 160, savol-javoblar 100, bot 37,5: «vau» bot zerikarli dayjestga yutqazdi**
- Sahna: kalkulyator har segmentda bitta funksiya qiymatlariga o'tadi; ostida jadval qatorlari to'lib boradi:
  | Funksiya | Qamrov | Ta'sir | Ishonch | Kuch | RICE |
  |---|---|---|---|---|---|
  | Haftalik dayjest | 200 | 2 | 0,8 | 2 | **160** |
  | FAQ | 50 | 1 | 1,0 | 0,5 | **100** |
  | Ota-ona boti | 200 | 3 | 0,5 | 8 | **37,5** |
1. **Dayjest: ==ikki yuz oila==, ta'sir ikki, ishonch sakson foiz, ikki hafta — 160**
   Ovoz: «Avval dayjest. Qamrov ikki yuz oila, ta'sir ikki, ishonch sakson foiz, kuch ikki odam-hafta. Ikki yuzni ikkiga, keyin nol butun sakkizga ko'paytirib, ikkiga bo'lamiz: bir yuz oltmish.»
2. **Savol-javoblar: ==ellik odam==, ta'sir bir, ishonch yuz foiz, yarim hafta — 100**
   Ovoz: «Savol-javoblar sahifasi. Qamrov ellik, chunki uni hamma ham ochmaydi. Ta'sir bir, ishonch yuz foiz, kuch yarim hafta. Natija yuz. Kuch juda kam bo'lgani uchun ball baland chiqdi.»
3. **Bot: ta'sir ==eng yuqori, uch==, lekin ishonch ellik foiz va sakkiz hafta — 37,5**
   Ovoz: «Ota-ona boti. Qamrov ikki yuz, ta'siri eng yuqori, uch. Lekin ishonch ellik foiz: buni hech kim so'ramagan. Kuch esa sakkiz hafta. Natija o'ttiz yetti yarim. Manbada o'ttiz yetti deb yaxlitlangan.»
4. **Xulosa: botni ==past ishonch va katta kuch== yiqitdi; RICE aynan shunday kashfiyotlar uchun**
   Ovoz: «Xulosa: botning ta'siri eng katta edi, lekin uni past ishonch va katta kuch yiqitdi. Vau bot zerikarli dayjestga yutqazdi. RICE aynan shunday kashfiyotlar uchun bor: his bilan bot tanlanardi.»
- Manba: 3-manba RICE jadvali (sonlar aynan; 37 → 37,5 aniq hisob).

## 7 · Tekshiruv 1 — FAQ 100 ball, lekin yadroda emas  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **Savol-javoblar RICE'da ikkinchi — 100 ball. Lekin MVP darsida u yadroga kirmadi. Qaysi biri to'g'ri?**
- Material (`above`): RICE jadvali va 5-darsdagi yadro kartasi (dayjest, shablonlar, progress sahifasi).
- Ovoz: «Hisobni ko'rdingiz, endi bir ziddiyatni tekshiramiz. Birinchi tekshiruv. Savol-javoblar RICE bo'yicha ikkinchi, yuz ball. Lekin MVP darsida u yadroga kirmagan edi. Qaysi biri to'g'ri? Variantni tanlang.»
- Variantlar (to'g'risi — 3): 1 RICE to'g'ri — yadroni ball bo'yicha qayta tuzish kerak · 2 MVP darsi xato — savol-javoblar asosiy og'riqni yechadi · 3 Ikkalasi: ball arzonlikdan baland, lekin og'riqqa tegmaydi · 4 Hech biri — RICE va MVP bir-biriga umuman aloqasiz usullar
- To'g'ri (ovoz): «To'g'ri. Savol-javoblar arzonligi uchun baland ball oldi, lekin ota-ona umumiy emas, o'z farzandi haqida so'raydi, shuning uchun asosiy og'riqqa tegmaydi. Demak, RICE ball — signal, qaror emas: uni ish gapi va og'riq bilan birga o'qing.» · qisqa: «Arzon — ball baland; lekin og'riqqa tegmaydi. Ball — signal.»
- Isbot (`after`): FAQ qatori: E = 0,5 yonida «arzon», I = 1 yonida «og'riqqa kuchsiz»; ostida CustDev iqtibosi «Ota-ona umumiy xabarni emas, o'z farzandini so'raydi».
- Demak: «RICE ball — signal, qaror emas: uni og'riq bilan birga o'qing.»
- Xato izohlari: 1 — «Ball bilan yadro tuzilsa, arzon, lekin og'riqqa tegmaydigan funksiyalar kiradi.» · 2 — «CustDev yozuvi: ota-ona o'z farzandini so'raydi — umumiy javob yechmaydi.» · 4 — «Ikkalasi bitta ro'yxat ustida ishlaydi; ular bir-birini to'ldiradi.»
- Maslahat: «FAQ'ning qaysi soni ballni ko'tardi? U ota-onaning qaysi savoliga javob beradi?»

## 8 · Xato qilib ko'ramiz: botning ishonchini 1,0 qilamiz  ← `Lesson` + `act`
- Kicker: `3-bosqich · RICE` · Sarlavha: **Bitta son o'zgarsa, bot ikki barobar ko'tariladi: 37,5 dan 75 ga. Bu ishonch qayerdan?**
- Sahna: kalkulyator bot qiymatlarida; ishonch surgichi yonida «0,5 → 1,0» tugmasi yonib turadi. Bosilgach ball 37,5 → 75 animatsiya bilan; jadvalda bot ikki pog'ona ko'tariladi. 2-segmentda surgich ostida savol pufagi: «Bu 100 % nechta intervyudan?» — javob «0». 3-segmentda ishonch 0,5 ga qaytadi.
0. **Bot hammaga yoqadi. ==Ishonchini yuz foiz qiling== va ballni ko'ring**
   Ovoz: «Bot ko'pchilikka yoqadi, uni yuqoriga chiqargisi keladi. Buning oson yo'li bor. Ishonch surgichidagi tugmani bosing: ellik foiz yuz foizga o'zgaradi.»
   Bosish: «Ishonch surgichi yonidagi **«0,5 → 1,0»** tugmasini bosing»
1. **Ball ==ikki barobar== bo'ldi: 37,5 dan 75 ga; bot ikki pog'ona ko'tarildi**
   Ovoz: «Ishonchni yuz foiz qildingiz. Ball ikki barobar o'sdi: o'ttiz yetti yarimdan yetmish beshga. Bot endi savol-javoblarga yaqinlashdi. Bitta son, va navbat o'zgardi.»
2. **Savol: bu yuz foiz ==nechta intervyudan==? Javob — nol**
   Ovoz: «Endi savol bering: bu yuz foiz ishonch qayerdan? Nechta ota-ona bot so'ragan? CustDev yozuvlarida bot haqida birorta gap yo'q. Demak, son o'ylab topildi, chunki botni yoqtirdik.»
3. **Demak, RICE ==o'ylab topilgan son bilan aldanadi==; tuzatish: ishonch manbasi yozilmasa — 50 %**
   Ovoz: «Demak, sabab bitta: ishonch dalilsiz ko'tarildi. RICE faqat sonlar halol bo'lsa ishlaydi. Tuzatish: ishonch yonida doim manbasi yoziladi, manba bo'lmasa, ellik foiz qoladi. Rasmda ball o'ttiz yetti yarimga qaytdi.»
- Manba: reja sahifasi (6-dars «Xato qilib ko'ramiz»); hisob: 200 × 3 × 1,0 ÷ 8 = 75.

## 9 · Ishonch qayerdan keladi  ← `Lesson`
- Kicker: `3-bosqich · RICE` · Sarlavha: **Ishonchning uch darajasi: 100 % — o'lchangan son, 80 % — intervyularda takror, 50 % — taxmin**
- Sahna: uch pog'onali shkala; har pog'onada misol: 100 % «o'tgan oyda 200 oila guruhlarda edi — ro'yxatdan sanalgan» · 80 % «to'rt mentordan uchtasi kechki xabarlarni aytdi» · 50 % «bot kerak deb o'ylaymiz». Bot va dayjest ishonchi shkalada joylanadi.
1. **Ishonch — ==his emas==: u sonlar qayerdan olinganini bildiradi**
   Ovoz: «Ishonch eng ko'p aldanadigan son. U his emas: u qamrov va ta'sir sonlari qayerdan olinganini bildiradi. Intercom amaliyotida uchta daraja bor.»
2. **Yuz foiz — ==o'lchangan son==; sakson foiz — ==intervyularda takrorlangan==**
   Ovoz: «Yuz foiz: son o'lchangan, masalan guruhlardagi oilalar ro'yxatdan sanalgan. Sakson foiz: intervyularda takrorlangan, masalan to'rt mentordan uchtasi kechki xabarlarni aytgan. Dayjestning saksoni shundan.»
3. **Ellik foiz — ==taxmin==: hech kim aytmagan, biz o'ylayapmiz**
   Ovoz: «Ellik foiz: taxmin. Hech kim aytmagan yoki o'lchamagan, biz shunday o'ylayapmiz. Botning ellik foizi shu: uni so'ragan ota-ona yo'q.»
4. **Xulosa: ishonch yoniga ==manbasini yozing==: o'lchov, intervyu yoki taxmin**
   Ovoz: «Xulosa: RICE jadvalida ishonch yoniga doim manbasini yozing: o'lchov, intervyu yoki taxmin. Shunda jamoa sonlar ustida emas, dalillar ustida bahslashadi.»
- Manba: 3-manba («Confidence — уверенность в оценках: 50–100%»); daraja nomlari — Intercom RICE amaliyoti (100 % high · 80 % medium · 50 % low) — manbada yo'q, mentor uchun qo'shimcha.

## 10 · Kalkulyator mashqi — dayjestga 4 hafta ketsa  ← RICE kalkulyatori (yangi sahna)
- Kicker: `3-bosqich · RICE` · Sarlavha: **Aniqroq baho chiqdi: dayjestga ikki emas, to'rt hafta ketadi. Ball nechaga tushadi?** · `lockHint`: «Kalkulyatorda hisoblab, ballni yozing»
- Sahna: kalkulyator dayjest qiymatlarida (200 · 2 · 0,8 · 2 = 160); mentor kuch surgichini o'zi suradi; ball jonli o'zgaradi; pastda isbot maydoni «Yangi ball».
1. **Endi siz: kuch ==ikki haftadan to'rt haftaga== chiqdi. Surgichni suring**
   Ovoz: «Endi kalkulyator sizning qo'lingizda. Aniqroq baho chiqdi: dayjestga ikki emas, to'rt hafta ketadi. Kuch surgichini to'rtga suring va ball qanday o'zgarishini ko'ring.»
2. **Ballni ==isbot maydoniga== yozing; keyin boshqa surgichlarni ham sinab ko'ring**
   Ovoz: «Yangi ballni pastdagi isbot maydoniga yozing. Keyin boshqa surgichlarni ham sinab ko'ring: qamrovni yoki ishonchni o'zgartirsangiz, ball qanday o'zgaradi.»
3. **Kuch ikki barobar — ball ikki barobar past. ==Demak, kuch bahosi ham halol bo'lsin==**
   Ovoz: «Ball to'g'ri bo'lmaguncha Davom ochilmaydi. Demak, shu mashqdan keyin siz RICE'ni o'zingiz hisoblaysiz va har sonning ballga qanday ta'sir qilishini bilasiz: kuch bahosi ham ishonch kabi halol bo'lishi kerak.»
- Isbot: «Yangi ball» · KOD: `/^\s*80([.,]0+)?\s*$/`; xato: «Formula: qamrov × ta'sir × ishonch ÷ kuch. 200 × 2 × 0,8 ni 4 ga bo'ling.»
- Manba: 200 × 2 × 0,8 ÷ 4 = 80 (tekshirildi).

---

## 11 · Qaysi usul qachon  ← `Lesson`
- Kicker: `4-bosqich · Usul tanlash` · Sarlavha: **Matritsa — tez, ko'z bilan, o'zingiz uchun; RICE — o'ndan ortiq funksiya va bahs uchun**
- Sahna: ikki ustun: matritsa (soat «10 daqiqa», «o'zingiz uchun · yig'ilish · sinf») va RICE (jadval, «10+ funksiya · bahs · jamoa»); 3-segmentda ostida gap: «Freymvork din emas».
1. **Ikki usulni bildingiz. Endi savol: ==qachon qaysi biri== ishlatiladi?**
   Ovoz: «Endi ikkala usulni bilasiz. Qachon qaysi biri? Ikkalasini har doim ishlatish shart emas.»
2. **Matritsa — ==o'n daqiqa==: o'zingiz uchun, rejalash yig'ilishida, bolalar bilan darsda**
   Ovoz: «Matritsa tez va ko'z bilan qo'yiladi: o'zingiz o'ylaganda, rejalash yig'ilishida, bolalar bilan darsda. O'n daqiqada butun ro'yxatning rasmi chiqadi.»
3. **RICE — funksiya ==o'ndan ko'p== va jamoa bahslashganda: sonlar intizom beradi**
   Ovoz: «RICE funksiya o'ndan ko'p bo'lsa va jamoa bahslashsa ishlatiladi. Sonlar intizom beradi va kim qattiqroq gapirsa degan holatni olib tashlaydi.»
4. **Xulosa: ==freymvork din emas== — did bahsini faktlar suhbatiga aylantirish usuli**
   Ovoz: «Xulosa: freymvork din emas. Matritsa ham, RICE ham did haqidagi bahsni faktlar haqidagi suhbatga aylantirish usuli. Vaziyatga mos birini tanlang.»
- Manba: 3-manba «Какой инструмент когда» (aynan).

## 12 · Tekshiruv 2 — 14 funksiya va bahs  ← `MCRetry`
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4`
- Sarlavha: **Jamoada 14 funksiya, uch kishi bahslashyapti, har kim o'zinikini «eng muhim» deydi. Qaysi usul?**
- Material (`above`): 14 kartali ro'yxat va uchta bahs pufagi.
- Ovoz: «Usullarni ko'rdingiz, tekshirib olaylik. Ikkinchi tekshiruv. Jamoada o'n to'rtta funksiya va uch kishi bahslashyapti. Qaysi usul kerak? Variantni tanlang.»
- Variantlar (to'g'risi — 2): 1 Matritsa — o'n daqiqada ko'z bilan joylab, bahsni tugatamiz · 2 RICE — son va manba bilan bahsni faktga aylantiramiz · 3 Ovoz berish — ko'pchilik tanlagani birinchi bo'ladi · 4 Rahbar o'zi hal qiladi — bahsga vaqt ketmasin
- To'g'ri (ovoz): «To'g'ri. O'ndan ko'p funksiya va bahs RICE'ning aynan vaziyati: har kim o'z sonini va uning manbasini aytadi. Demak, funksiya ko'p va bahs qizigan bo'lsa, ko'z bilan emas, son va manba bilan qaror qiling.» · qisqa: «10+ funksiya va bahs — RICE, sonlar manbasi bilan.»
- Isbot (`after`): 14 qatorli RICE jadvali (ballari bilan), yuqoridagi uchtasi belgilangan.
- Demak: «Funksiya ko'p va bahs bo'lsa — son va manba bilan qaror qiling.»
- Xato izohlari: 1 — «Matritsa tez, lekin 14 ta va bahsda ko'z bilan qo'yish yana bahs tug'diradi.» · 3 — «Ovoz — yana did; eng baland ovoz o'rniga eng ko'p ovoz.» · 4 — «Rahbar qarori ham his; PM ishi — faktlar.»
- Maslahat: «Funksiya nechta? Jamoa nimadan bahslashyapti — did yoki fakt?»

---

## 13 · Yo'l xaritasi: uch gorizont, sana yo'q  ← `Lesson`
- Kicker: `5-bosqich · Yo'l xaritasi` · Sarlavha: **Yo'l xaritasi — sanalar va'dasi emas, gipotezalarni tekshirish tartibi: Hozir, Keyin, Keyinroq**
- Sahna: uch ustun; Haftalik hisobot funksiyalari joylanadi: Hozir — qo'lda dayjest, shablonlar, progress sahifasi (chiqish mezoni: «tirik ota-ona sinab ko'rdi») · Keyin — avtomatik dayjest (mezon: «metrika siljidi») · Keyinroq — ota-ona boti, ovozli hisobot (har sikldan keyin qayta ko'riladi).
1. **Navbat tayyor. Endi uni ==vaqt bo'ylab== qo'yamiz — lekin sanasiz**
   Ovoz: «Navbat tayyor. Endi uni vaqt bo'ylab qo'yamiz, bu yo'l xaritasi. Muhim farq bor: bizning yo'l xaritamizda sana yo'q, uchta gorizont bor: hozir, keyin va keyinroq.»
2. **Hozir — ==MVP yadrosi==; chiqish mezoni: tirik odam sinab ko'rdi**
   Ovoz: «Hozir ustunida MVP yadrosi: qo'lda dayjest, shablonlar va progress sahifasi. Bu ustundan chiqish mezoni: tirik ota-ona yoki mentor uni sinab ko'rdi, qo'lda yoki bitta ekranda.»
3. **Keyin — ==ishlaganini kuchaytirish==; keyinroq — katta garovlar, yarmi hech qachon chiqmaydi**
   Ovoz: «Keyin ustunida ishlagan narsani kuchaytiramiz, masalan dayjestni avtomatik qilamiz. Mezon: metrika siljidi. Keyinroq ustunida katta garovlar va ajoyib bo'lardi degan g'oyalar. Ular har sikldan keyin qayta ko'riladi va yarmi hech qachon chiqmaydi. Bu g'alaba.»
4. **Xulosa: sanalar ==ma'lumot paydo bo'lganda== keladi; hozircha — tekshirish tartibi**
   Ovoz: «Xulosa: yo'l xaritasi sanalar va'dasi emas, gipotezalarni qaysi tartibda tekshirishimiz. Sanalar ma'lumot paydo bo'lganda keladi. Kurs bo'yicha rejangiz shu: keyingi darslargacha birinchi qadam ishga tushgan bo'lsin.»
- Manba: 3-manba «Три горизонта, ноль дат» (ustunlar, mezonlar va gaplar aynan).

## 14 · Tekshiruv 3 — oltita ishni gorizontlarga qo'ying  ← Saralash (3 ustun)
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4 — saralang` · Sarlavha: **Mentorlar uchun «Yordam tugmasi» mahsuloti: oltita ishni Hozir, Keyin va Keyinroq ustunlariga qo'ying**
- Shart (`task`): «Qoida: Hozir — MVP yadrosi, tirik odam sinashi uchun; Keyin — ishlaganini kuchaytirish; Keyinroq — katta garovlar. **Har kartani o'z ustuniga qo'ying.**»
- Ovoz (`q`): «Endi o'zingiz qo'ying. Uchinchi tekshiruv. Ish: o'quvchi uyda qotib qolganda yordam olsin. Oltita ishni uchta gorizontga qo'ying.»
- Kartalar:
  | Karta | Ustun |
  |---|---|
  | Vazifa ichida «Yordam» tugmasi — birinchi hafta mentor qo'lda javob beradi | Hozir |
  | Bir xil savollarga tayyor javoblar | Hozir |
  | Tugma bosilganda AI darhol javob beradi (tugma ishlagani isbotlangach) | Keyin |
  | Qaysi vazifada ko'p qotishlarini ko'rsatadigan hisobot | Keyin |
  | Ovozli AI ustoz, har o'quvchi uchun | Keyinroq |
  | Ota-onaga har qotishda bildirishnoma | Keyinroq |
- To'g'ri (`ok`): «To'g'ri. Hozir — qo'lda javob beriladigan tugma va tayyor javoblar, ular og'riqni darhol tekshiradi. Keyin — AI javobi va hisobot, tugma ishlagani isbotlangach. Keyinroq — ovozli ustoz va ota-onaga bildirishnoma. Demak, yuqori ustunga o'tish sana bilan emas, mezon bilan bo'ladi.»
- Maslahat (`hint`): «Har karta uchun so'rang: bu gipotezani hozir tekshiradimi yoki faqat ishlaganini kuchaytiradimi?»

---

## 15 · AI bergan RICE sonlari: qayerdan olingan  ← `Lesson`
- Kicker: `6-bosqich · AI` · Sarlavha: **AI uchta funksiyaga RICE ballini bir zumda beradi. Har sonning manbasi bormi?**
- Sahna: ikki ustun — topshiriqlar aynan; ostida AI jadvali; har sonning yonida belgi: «manba bor (intervyu/o'lchov)» yoki «o'ylab topilgan» ⟨AI⟩.
- **1-topshiriq (aynan):** «Uchta funksiya uchun RICE hisoblab ber: ota-onalarga haftalik dayjest, ota-onalar uchun FAQ sahifasi, ota-onalar uchun Telegram bot. O'quv markazida 200 ta oila bor.»
- **2-topshiriq (aynan):** «Uchta funksiya uchun RICE hisoblab ber: ota-onalarga haftalik dayjest, FAQ sahifasi, Telegram bot. Ma'lumotlar: markazda 200 ta oila; intervyuda 4 mentordan 3 tasi kechki shaxsiy xabarlarni aytgan; bot haqida hech kim gapirmagan; FAQ haqida ham. Har son uchun manbasini yoz: berilgan ma'lumot, intervyu yoki taxmin. Taxmin bo'lsa, ishonchni 50% dan oshirma.»
- AI: Gemini (foydalanuvchi yurgizadi) → `manba/rice-ai/`.
1. **Yangi bosqich: ==AI sonlarni beradi==, siz ularning manbasini tekshirasiz**
   Ovoz: «Endi yangi bosqich. AI RICE'ni bir zumda hisoblaydi. Lekin sakkizinchi ekranni eslang: bitta o'ylab topilgan son navbatni o'zgartiradi. Sizning ishingiz: har sonning manbasini tekshirish.»
2. **Birinchi topshiriq: ==faqat funksiyalar va oilalar soni==**
   Ovoz: «Birinchi topshiriqda faqat funksiyalarni va oilalar sonini berdik. Ekranda Gemini jadvali.» · ⟨AI⟩
3. **Ikkinchisida ==intervyu ma'lumoti va «manbasini yoz»== sharti**
   Ovoz: «Ikkinchi topshiriqda intervyu ma'lumotini ham berdik va har son uchun manbasini yozishni, taxminda ishonchni ellik foizdan oshirmaslikni so'radik.» · ⟨AI⟩
4. **Natija: ==⟨AI: nechta son manbasiz, bot ishonchi qancha⟩==**
   Ovoz: ⟨AI⟩
5. **Xulosa: AI'ning RICE jadvalini ==manba ustunisiz qabul qilmang==**
   Ovoz: ⟨AI — qolip: «Xulosa: AI jadvali chiroyli va aniq ko'rinadi, lekin sonlar qayerdan olingan, buni siz tekshirasiz. Manba ustunisiz RICE jadvalini qabul qilmang.»⟩

## 16 · Tekshiruv 4 — AI'ning asossiz soni  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4` · Sarlavha: **⟨AI⟩ Gemini jadvalidagi qaysi son manbasiz? O'sha qatorni bosing**
- ⟨AI⟩; hamma son asosli bo'lsa — «qaysi funksiya birinchi bo'ladi va nega» variantli tekshiruvga aylanadi.

---

## 17 · Amaliyot 2 — kartangizda matritsa, RICE va yo'l xaritasi  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Kartangizga: matritsa, top-3 uchun RICE manbasi bilan, uch gorizont va birinchi qadam** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Matritsa | `## Matritsa`: MVP darsidagi funksiyalarni to'rt chorakka yozing; kamida bittasi «vaqt tuzog'i»da | 4 chorak |
  | 2 | RICE | `## RICE`: top-3 uchun jadval; har sonning yonida manbasi (o'lchov / intervyu / taxmin) | 3 qator |
  | 3 | Yo'l xaritasi | `## Yo'l xaritasi`: Hozir · Keyin · Keyinroq, har ustunda chiqish mezoni | 3 ustun |
  | 4 | Birinchi qadam | `## Birinchi qadam`: nimani, kim uchun, qo'lda yoki bitta ekranda ishga tushirasiz | 1–2 qator |
- Isbot: «Top-1 funksiyangizning RICE bali» · placeholder: «kalkulyatordagi kabi — faqat son» · KOD: `/^\s*\d+([.,]\d+)?\s*$/`; xato: «Faqat son yozing — kalkulyatordagi kabi.»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | Qamrovni bilmayman | Taxminiy son yozing va ishonchni 50 % qo'ying; manbasi — «taxmin» |
  | Ta'sirni qanday baholayman | Og'riqqa: 3 — juda kuchli, 2 — kuchli, 1 — o'rta, 0,5 — kam |
  | Hamma funksiya «vaqt tuzog'i»dan tashqarida | Eng qimmat va eng kam og'riqqa tegadiganini toping — u tuzoq |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z mahsulotingiz: ==matritsa, RICE, yo'l xaritasi== va birinchi qadam**
   Ovoz: «Endi o'z mahsulotingiz uchun. MVP darsidagi funksiyalaringizni matritsaga qo'ying, eng yaxshi uchtasiga RICE hisoblang, yo'l xaritasini uch gorizontda tuzing va birinchi qadamni tanlang. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–2-qadam: matritsa — ==kamida bittasi tuzoqda==; RICE — har son yonida manba**
   Ovoz: «Birinchi qadamda matritsa: kamida bitta funksiyani halol vaqt tuzog'iga qo'ying. Ikkinchisida RICE: har sonning yoniga manbasini yozing, o'lchov, intervyu yoki taxmin.»
3. **3–4-qadam: ==uch gorizont mezonlari bilan== va bitta birinchi qadam; isbot — top-1 ball**
   Ovoz: «Uchinchi qadamda hozir, keyin va keyinroq ustunlari, har birida chiqish mezoni. To'rtinchisida birinchi qadam: nimani kim uchun ishga tushirasiz. Isbot maydoniga birinchi funksiyangizning RICE ballini yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda navbat va uni tekshirish tartibi bor.»

---

## 18 · Sinfga tayyorgarlik: to'rt o'quvchi darsi, xatolar va savollar  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `4-Modul 6-dars · 11-Modul 2-dars · 8-Modul 12-dars · 11-Modul 6-dars` · Sarlavha: **To'rt o'quvchi darsi: birinchi ish, uchta g'oya, bugungi ish va bitiruvgacha yo'l**
- Xatolar: 1 «Eng qiziq»ini birinchi qo'yadi → «Nechta odam so'raydi va qancha vaqt oladi?» · 2 RICE'da sonni o'ylab topadi → «Bu son qayerdan?» · 3 Yo'l xaritasiga sana qo'yadi → «Sanani nima tasdiqlaydi? Avval mezon» · 4 Ballni qaror deb biladi → «Bu muammoga tegadimi?»
- O'quvchi so'rasa: «RICE'ni har doim hisoblash shartmi?» → Yo'q: kam funksiyada matritsa yetadi · «Ta'sirni qanday aniq bilaman?» → Aniq bilmaysiz — shuning uchun ishonch bor; intervyu ko'tarsa, ishonch o'sadi · «Keyinroq ustunidagilar qachon chiqadi?» → Ehtimol hech qachon; har sikldan keyin qayta qaraladi.
1. **4-Modul, 6-dars: ==«Qaysi ishni birinchi qilasiz?»== — nechta odam so'raydi va qancha vaqt oladi**
   Ovoz: «Endi sinfga tayyorgarlik. To'rtinchi modul, oltinchi dars: qaysi ishni birinchi qilasiz. O'quvchi ikki savol bilan saralaydi: nechta odam so'raydi va qancha vaqt oladi. Bu bizning matritsaning o'quvchi varianti.»
2. **11-Modul, 2- va 6-dars: ==RICE bahosi va RICE bo'yicha yo'l xaritasi==**
   Ovoz: «O'n birinchi modul, ikkinchi dars: beshta g'oyadan qaysi uchtasi qoladi, saralash va RICE bahosi bilan. Shu modulning oltinchi darsi: bitiruvgacha nimani qachon qurasiz, RICE bo'yicha yo'l xaritasi.»
3. **8-Modul, 12-dars: ==hozir, uch oydan keyin, olti oydan keyin== — o'quvchi gorizontlari**
   Ovoz: «Sakkizinchi modul, o'n ikkinchi dars: bugun qaysi ish boshlanadi. O'quvchi ishlarni hozir, uch oydan keyin va olti oydan keyin ustunlariga qo'yadi. Bizning gorizontlarda sana yo'q, o'quvchi darsida esa oylar bor: shuni oldindan biling.»
4. **Xulosa: javobni aytmang — ==«bu son qayerdan?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchi eng qiziq g'oyani birinchi qo'ysa yoki sonni o'ylab topsa, javobni aytmang. Bu son qayerdan, deb so'rang. Xatolar va o'quvchi savollariga tayyor javoblar pastda.»
- Manba: App.jsx (m3-05 «Nechta odam so'raydi va qancha vaqt oladi»; m9-02 «saralash va RICE bahosi»; m6-12 «hozir, uch oydan keyin, olti oydan keyin»; m9-06 «RICE bo'yicha roadmap»). LMS raqami: slug m3/m9/m6 → id 4/11/8.

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | «Ta'sir katta, kuch kam» — qaysi chorak? | Tez yutuq — darhol, hozir qilinadi · Katta garov — qadamlarga bo'linadi · Mayda ish — bo'sh vaqtda qilinadi · Vaqt tuzog'i — umuman qilinmaydi | 1 | Ta'sir ↑, kuch ↓. | 3 |
  | 2 | RICE formulasi qaysi? | Qamrov + ta'sir + ishonch + kuch · Qamrov × ta'sir × ishonch ÷ kuch · Ta'sir ÷ kuch × qamrov ÷ ishonch · Kuch × ishonch ÷ qamrov × ta'sir | 2 | Kuch — bo'luvchi. | 5 |
  | 3 | Qamrov 200, ta'sir 2, ishonch 0,8, kuch 2. RICE? | 80 — chunki kuch ikki barobar ko'p · 400 — ishonch hisobga olinmaydi · 160 — chunki 200 × 2 × 0,8 ÷ 2 · 320 — kuch ko'paytiriladi | 3 | Manbadagi dayjest. | 6 |
  | 4 | Bot ishonchi 0,5 dan 1,0 ga ko'tarildi. Birinchi savol? | Ball qancha o'sdi — rostdan ikki barobarmi? · Bot qachon tayyor bo'ladi? · Bot qancha turadi? · Bu ishonch nechta intervyudan olingan? | 4 | Ishonch — dalil, his emas. | 8 |
  | 5 | 50 % ishonch nimani bildiradi? | Son o'lchangan, lekin uning yarmi xato chiqqan · Intervyularda yarmi tasdiqlagan · Taxmin — hech kim aytmagan, o'lchanmagan · Ta'sir yarim baholangan | 3 | 100 — o'lchov, 80 — takror, 50 — taxmin. | 9 |
  | 6 | 14 funksiya va qizg'in bahs. Qaysi usul? | RICE — sonlar va har birining manbasi bilan · Matritsa — ko'z bilan, o'n daqiqada · Ovoz berish — ko'pchilik hal qiladi · Rahbar qarori — bahsga vaqt yo'q | 1 | 10+ va bahs — RICE. | 12 |
  | 7 | Bizning yo'l xaritasida sanalar qachon paydo bo'ladi? | Darhol — reja sanasiz bo'lmaydi · Har ustun uchun bir oydan · Faqat Keyinroq ustunida · Ma'lumot paydo bo'lganda | 4 | Avval mezon, keyin sana. | 13 |
  | 8 | O'quvchi RICE'da «qamrov 1000» yozdi, sinfda 25 kishi. Nima deysiz? | «Yaxshi, katta son — kuchli g'oya» · «Bu son qayerdan? Kim sanagan?» · «Uni 100 ga kamaytiring» · «Qamrovni umuman yozmang» | 2 | Son manbasi so'raladi. | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 && kalkulyator (10) && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: matritsa, RICE va uning hisobi, ishonch, usul tanlash, yo'l xaritasi va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har bahsda birinchi bo'lib so'raysiz: bu son qayerdan olingan?»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni matritsa va kalkulyator ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha matritsa va kalkulyator ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Navbatni ==usul bilan== belgilang: bahs did haqida emas, fakt haqida**
   Ovoz: «Birinchi: tartibsiz jamoada navbatni eng baland ovoz tanlaydi. PM'ning ishi bahsni did haqida emas, faktlar haqida qilish.»
3. **Matritsa: ==tez yutuq, katta garov, mayda ish, vaqt tuzog'i==**
   Ovoz: «Ikkinchi: ta'sir va kuch matritsasi to'rt chorakka bo'linadi. Vau funksiyalar ko'pincha vaqt tuzog'iga tushadi.»
4. **RICE: ==qamrov, ta'sir, ishonch va kuch==; dayjest 160, FAQ 100, bot 37,5**
   Ovoz: «Uchinchi: RICE to'rt sondan bitta ball beradi. Hisobda zerikarli dayjest vau botdan yutdi, chunki botning ishonchi past va kuchi katta.»
5. **Ishonch — ==manba==; ball — signal, qaror emas**
   Ovoz: «To'rtinchi: yuz foiz o'lchov, sakson foiz intervyularda takror, ellik foiz taxmin. Ballni og'riq bilan birga o'qing, savol-javoblar kabi arzon funksiya ham baland chiqishi mumkin.»
6. **Yo'l xaritasi: ==hozir, keyin, keyinroq==; sana yo'q, mezon bor**
   Ovoz: «Beshinchi: yo'l xaritasi sanalar va'dasi emas, gipotezalarni tekshirish tartibi. Yuqori ustunga mezon bilan o'tiladi.»
7. **Sinf: o'quvchiga ==«bu son qayerdan?»== deb so'rang; javobni aytmang**
   Ovoz: «Oltinchi: sinfda o'quvchi qiziq g'oyani birinchi qo'yadi yoki sonni o'ylab topadi. Javobni aytmang, bu son qayerdan, deb so'rang.»
8. **==Uyga vazifa==: og'riq egasi funksiyalarni o'zi tartiblaydi**
   Ovoz: «Uyga vazifa: funksiyalar ro'yxatingizni bitta og'riq egasiga ko'rsating va muhimlik bo'yicha tartiblashini so'rang. Natijani RICE ishonchiga qo'shing va linkni platformaga qo'ying. Jasurlar uchun: yadrodan bitta ekranni agent bilan yig'ing.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: matritsa, RICE formulasi va hisobi, ishonch darajalari, yo'l xaritasi va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) navbatni usul bilan — bahs did haqida emas, fakt haqida · 2) matritsa: tez yutuq, katta garov, mayda ish, vaqt tuzog'i · 3) RICE = qamrov × ta'sir × ishonch ÷ kuch; dayjest 160 · FAQ 100 · bot 37,5 · 4) ishonch — manba: 100 o'lchov, 80 takror, 50 taxmin; ball — signal, qaror emas · 5) yo'l xaritasi: hozir · keyin · keyinroq, sana yo'q, mezon bor · 6) sinf: «bu son qayerdan?»
- **Uyga vazifa:** «Funksiyalar ro'yxatingizni bitta og'riq egasiga ko'rsating va ularni muhimlik bo'yicha tartiblashini so'rang: tartiblash «yoqdimi?» savolidan kamroq aldaydi. Yana so'rang: «nima yetishmayapti?». Natijani kartangizdagi RICE ishonchiga qo'shing. Jasurlar uchun: MVP yadrosini AI agentga berib, bitta ekran yig'ing va skrinshotini kartaga qo'ying. GitHub'ga chiqarib, linkni platformadagi uyga vazifaga qo'ying.» Vaqt: 40–60 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **User Story va qabul mezonlari** — tanlangan funksiyani agent «o'zicha» emas, siz o'ylagandek qurishi uchun qanday buyurtma beriladi».
- Eslatma: oraliq imtihon shu darsdan keyin (1–6-darslar) — kurs tartibida alohida.

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **37 → 37,5** — darsda aniq hisob, «manbada yaxlitlangan» deb aytiladi.
2. **Ishonch darajalari** (100/80/50) — Intercom amaliyotidan; manbada faqat oraliq — mentor uchun foydali, qo'shildi.
3. **Kalkulyator mashqi** (10-ekran) — yangi sahna `RiceCalc` (surgichlar, jonli ball); 8-ekranda ham ishlatiladi.
