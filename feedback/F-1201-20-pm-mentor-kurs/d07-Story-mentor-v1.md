# Mentor kursi · Mahsulot menejmenti · «User Story va qabul mezonlari» — MD v1

F-ID: F-1201-20 · Sana: 2026-12-02 · Holat: **MATN v1 — QAROR (tavsiya bo'yicha, 01:43 ko'rsatmasi)** · Fidbek: `>> …`
Kursdagi o'rni: Prioritet → (oraliq imtihon) → **shu** → PRD (M31)
Manba: «PM для менторов» 4-dars, 1-yarmi (`manba/matn/04-story-ac-prd.txt`: «Ловушка №3», «Нарисуйте это», «Требование, в котором видно человека», «JTBD — зачем нанимают. Story — что построить», «Готово — это не мнение», Given/When/Then, «История + критерии = заказ», 1-amaliyot).
Rasm: **«Bitta gap — to'rt ekran»** — to'rtta telefon ramkasi (baholar jadvali · o'sish grafigi · darsdagi ishlar lentasi suratlar bilan · svetofor); mezon qo'shilgan sari mos kelmaganlari xiralashib chiqadi, oxirida bittasi qoladi.

## 0. Pasport

| Band | Qiymat |
|---|---|
| Kim uchun | Prioritet darsini o'tgan mentor: yadro va navbat tayyor (RICE g'olibi — haftalik dayjest). |
| Dars oxirida mentor | 1) «men aniq tushuntirdim» tuzog'ini taniydi · 2) story'ni rol, harakat va qiymat bilan yozadi, «o'lik» story'ni ajratadi · 3) JTBD va story farqini biladi: bitta ish — bir nechta story · 4) qabul mezonini ishdan oldin, ha/yo'q bilan tekshiriladigan qilib va chekka holat bilan yozadi · 5) Given/When/Then shaklini qo'llaydi · 6) «qo'shni testi» bilan mezonlarni tekshiradi · 7) AI yig'gan ekranni mezonlar bo'yicha qabul qiladi · 8) uch o'quvchi darsini o'tishga tayyor |
| O'quvchi darslari | **4-Modul, 2-dars** «User Story: kim va nima uchun?» (m3-02, 16 ekran) · **4-Modul, 11-dars** «Qachon «tayyor» deb ayta olamiz?» (m3-10) · **8-Modul, 2-dars** «Bitta gapni uch kishi bir xil tushunadimi?» (m6-02) |
| Misol-ip | Haftalik dayjest story'si va 5 mezoni + chizilgan 6-chi (manba aynan). |
| Hajm | **20 ekran** · 7 bosqich · 2 amaliyot · 4 tekshiruv · 8 savol · ovoz ≈ 17 daq |

---

## A. Darsning tayanchi
- **tuzoq №3** — «men aniq tushuntirdim»: boshingizdagi rasm tashqarida hech kimda yo'q; agent qayta so'ramaydi, o'zi to'qib, ishonch bilan quradi. Talab — ikki xil tushunib bo'lmaydigan gap.
- **User Story** — «[aniq rol] sifatida men [harakat] xohlayman, toki [qiymat]». Eng muhimi — uchinchi bo'lak: usiz natija emas, interfeys buyurtma qilinadi. «O'lik» story: rol yuzsiz («foydalanuvchi»), «toki» bo'sh.
- **JTBD va story** — ish: og'riq darajasi, yechimga bog'liq emas, yillar yashaydi; story: tizim darajasi, bitta ish bir nechta story beradi.
- **qabul mezonlari** — 1) ishdan oldin yoziladi (keyin yozilgani bo'lgan narsaga moslashtiriladi) · 2) «ha / yo'q» bilan tekshiriladi («qulay», «chiroyli», «tez» — mezon emas; «2 soniyada ochiladi» — mezon) · 3) chekka holat: bo'sh, xato, juda ko'p.
- **Given / When / Then** — Berilgan: … → Qachon: … → Unda: … .
- **qo'shni testi** — «Shu mezonlar bo'yicha bitta ham savol bermasdan ishni qabul qila olasizmi?» Yo'q — mezon yetishmaydi.
- **dizayn talab emas, natija** — story va mezonlarda ekran qanday ko'rinishi yozilmaydi.

**Ekranlar:**

| # | Ekran | Tur | Bosqich |
|---|---|---|---|
| 1 | Kirish: bitta gap — qaysi ekranni nazarda tutdim? | Lesson + `act` | — |
| 2 | Tuzoq №3: «Men aniq tushuntirdim» | Lesson | 1 · Tuzoq |
| 3 | User Story: rol, harakat, qiymat | Lesson (asosiy tushuncha) | 2 · Story |
| 4 | Tekshiruv 1 — jonli va o'lik story | MCRetry | 2 |
| 5 | Bitta ish — bir nechta story | Lesson | 2 |
| 6 | Amaliyot 1 — story'ni bo'laklardan yig'ing | Zanjir yig'ish | 2 |
| 7 | Qabul mezonlari: uch qoida | Lesson | 3 · Mezonlar |
| 8 | Given / When / Then | Lesson | 3 |
| 9 | Tekshiruv 2 — tekshirib bo'lmaydigan so'zlar | Hammasini topish | 3 |
| 10 | Story + mezonlar = ikki xil tushunib bo'lmaydigan buyurtma | Lesson | 4 · Buyurtma |
| 11 | Xato qilib ko'ramiz: chekka holat mezonini o'chiramiz | Lesson + `act` | 4 |
| 12 | Tekshiruv 3 — qaysi mezon chekka holat | MCRetry | 4 |
| 13 | Qo'shni testi | Lesson | 4 |
| 14 | AI yig'gan ekran: mezonsiz va mezonlar bilan | Lesson | 5 · AI |
| 15 | Tekshiruv 4 — qaysi mezon «yo'q» | satr bosiladi | 5 |
| 16 | Amaliyot 2 — kartangizda uchta story va mezonlar | Practice | 6 · Kartangiz |
| 17 | Sinfga tayyorgarlik: uch o'quvchi darsi | Lesson | 7 |
| 18 | O'quvchilar xato qiladigan joylar va savollari | Lesson | 7 |
| 19 | O'z-sinov — 8 savol | Screen27 | — |
| 20 | Yakun | Screen28 | — |

---

## 1 · Kirish  ← `Lesson` + `act` (tanlov)
- Kicker: `Kirish` · Eyebrow: `Mentor kursi · Mahsulot menejmenti` · Sarlavha: **«Ota-onaga tushunarli bo'ladigan qulay natijalar sahifasi qil». Men qaysi ekranni nazarda tutdim?**
- Sahna: tepada gap kartasi; ostida to'rtta telefon ramkasi: A baholar jadvali · B o'sish grafigi · C «darsda nima qildik» lentasi suratlar bilan · D svetofor («hammasi yaxshi» yashil doira).
1. **Funksiya tanlandi. Endi uni ==agentga buyurtma qilamiz== — bitta gap bilan**
   Ovoz: «Prioritet darsida dayjest g'olib chiqdi. Endi uni qurish kerak, ko'pincha bu AI agentga buyurtma. Ko'pchilik bitta gap yozadi. Mana shunday gap: ota-onaga tushunarli bo'ladigan qulay natijalar sahifasi qil.»
2. **To'rtta ekran. ==Men qaysi birini nazarda tutganimni== topib ko'ring**
   Ovoz: «Ekranda shu gap bo'yicha yasalgan to'rtta sahifa: baholar jadvali, o'sish grafigi, darsdagi ishlar lentasi suratlar bilan va svetofor. Men qaysi birini nazarda tutdim? Bittasini bosing.»
   Bosish: «**To'rtta ekrandan birini** bosing»
3. **To'rttalasi ham ==gapga to'liq mos==. Gap to'rt xil tushunildi**
   Ovoz: «Qaysi birini tanlasangiz ham, to'rttalasi ham gapga to'liq mos: tushunarli, qulay va ota-ona uchun. Bitta gap to'rt xil ekran berdi. Agent ham shunday qiladi, lekin u sizdan so'ramaydi va ikkilanmaydi.»
4. **Bugun yetti bosqich: ==story, mezonlar, buyurtma==, AI ekrani va kartangiz**
   Ovoz: «Dars yetti bosqichdan iborat. Talabni ikki xil tushunib bo'lmaydigan qilib yozishni o'rganamiz: User Story va qabul mezonlari. Mezonni ataylab buzib ko'rasiz, AI yig'gan ekranni mezonlar bilan qabul qilasiz va kartangizga uchta story yozasiz. Boshlaymiz.»
- Manba: 4-manba «Нарисуйте это» (gap va to'rt ekran turi aynan: «список оценок таблицей · график роста · лента «что делали на уроке» с фото · светофор»).

## 2 · Tuzoq №3: «Men aniq tushuntirdim»  ← `Lesson`
- Kicker: `1-bosqich · Tuzoq` · Sarlavha: **«Men aniq tushuntirdim» — yo'q: rasm faqat sizning boshingizda, tashqarida hech kimda yo'q**
- Sahna: chapda bosh siluetida aniq rasm (bitta ekran), o'ngda o'sha gap va agent — to'rt ekranning bittasini «ishonch bilan» tanlaydi (bu safar boshqasini). 3-segmentda qoida kartasi.
1. **Gapni yozgan odam ==o'z rasmini ko'radi==; o'qigan odam — o'zinikini**
   Ovoz: «Nega bunday bo'ldi? Gapni yozgan odamning boshida aniq rasm bor va unga gap aniqdek tuyuladi. O'qigan odam esa o'z rasmini chizadi. Gap ikki rasmni ko'chirmaydi.»
2. **Agent ==qayta so'ramaydi==: bo'sh joyni o'zi to'ldiradi va ishonch bilan quradi**
   Ovoz: «Odam hech bo'lmasa qayta so'raydi: qanaqa sahifa? Agent so'ramaydi. U bo'sh joyni o'zi to'ldiradi va natijani ishonch bilan ko'rsatadi. Siz esa olgan narsangiz kutganingiz emasligini faqat oxirida bilasiz.»
3. **Bu ==uchinchi tuzoq==: o'ylangan fikr hali talab emas**
   Ovoz: «Kursda bu uchinchi tuzoq, ishga tushirishdan oldingi oxirgisi. Birinchisi hech kimga kerak bo'lmagan narsani qurish, ikkinchisi hammasini birdan qurish edi. Uchinchisi: fikrni talab deb o'ylash.»
4. **Xulosa: talab — ==ikki xil tushunib bo'lmaydigan== gap**
   Ovoz: «Xulosa: boshdagi fikr hali talab emas. Talab shunday yoziladiki, uni ikki xil tushunib bo'lmaydi. Bunga ikki usul yordam beradi: User Story va qabul mezonlari.»
- Manba: 4-manba «Ловушка №3» (aynan mazmun).

## 3 · User Story: rol, harakat, qiymat  ← `Lesson` (asosiy tushuncha)
- Kicker: `2-bosqich · Story` · Sarlavha: **User Story — talab ichida odam ko'rinadi: aniq rol, harakat va qiymat**
- Sahna: story kartasi uch rangli bo'lakda to'ladi; 3-segmentda yonida «o'lik» story kartasi qizil chegara bilan.
1. **Qolip: ==«[rol] sifatida men [harakat] xohlayman, toki [qiymat]»==**
   Ovoz: «Birinchi usul User Story, ya'ni foydalanuvchi hikoyasi. Qolipi: kim sifatida men nimani xohlayman, toki qanday qiymat olay. Uchta bo'lak: aniq rol, harakat va qiymat.»
2. **Jonli story: guruh mentori, ==juma kuni o'zi ketadigan hisobot==, kechqurun qo'lda yig'masdan**
   Ovoz: «Jonli misol: guruh mentori sifatida men ota-onalarga hisobot juma kuni o'zi ketishini xohlayman, toki uni kechqurun qo'lda yig'masam. Rol aniq, harakat aniq va qiymat mentor hayotida.»
3. **O'lik story: ==«foydalanuvchi sifatida eksport tugmasi, toki eksport bo'lsin»==**
   Ovoz: «O'lik misol: foydalanuvchi sifatida men eksport tugmasini xohlayman, toki eksport bo'lsin. Rol yuzsiz, toki bo'lagi bo'sh, uni tekshirib bo'lmaydi. Bu talab emas, interfeys buyurtmasi.»
4. **Xulosa: eng muhimi — ==«toki» bo'lagi==; usiz natija emas, tugma buyurtma qilinadi**
   Ovoz: «Xulosa: story'ning eng muhim bo'lagi uchinchisi, toki. Usiz siz natijani emas, interfeysni buyurtma qilasiz. O'quvchilaringiz buni to'rtinchi modulda o'rganadi.»
- Manba: 4-manba «Требование, в котором видно человека» (formula, jonli va o'lik misol aynan).

## 4 · Tekshiruv 1 — jonli va o'lik story  ← `MCRetry`
- Kicker: `Tekshiruv 1` · Eyebrow: `Tekshiruv · 1 / 4`
- Sarlavha: **To'rt story'dan qaysi biri jonli — rol aniq va «toki» bo'lagi bo'sh emas?**
- Material (`above`): story qolipi uch bo'lak bilan.
- Ovoz: «Story qolipini ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Ekranda to'rtta story. Qaysi biri jonli: roli aniq va toki bo'lagi bo'sh emas? Variantni tanlang.»
- Variantlar (to'g'risi — 4): 1 Foydalanuvchi sifatida men hisobot sahifasini xohlayman, toki hisobot sahifasi bo'lsin · 2 Ota-ona sifatida men qulay ilovani xohlayman, toki hammasi qulay va tushunarli bo'lsin · 3 Mentor sifatida men ko'k tugma va katta shriftni xohlayman, toki sahifa chiroyli va zamonaviy bo'lsin · 4 Ota-ona sifatida men farzandim haftasini bir link bilan ochmoqchiman, toki xotirjam bo'lay
- To'g'ri (ovoz): «To'g'ri. To'rtinchi story'da rol aniq, harakat aniq va toki bo'lagida ota-ona hayotidagi qiymat bor: xotirjamlik. Qolganlarida rol yuzsiz, qiymat bo'sh yoki ekranning ko'rinishi buyurtma qilingan. Demak, story'ni toki bo'lagidan tekshiring.» · qisqa: «Rol aniq, «toki» — ota-onaning xotirjamligi.»
- Isbot (`after`): to'rtinchi story uch rangli kartada.
- Demak: «Story'ni «toki» bo'lagidan tekshiring: unda odam hayotidagi qiymat bo'lsin.»
- Xato izohlari: 1 — «Rol yuzsiz, «toki» harakatni takrorlaydi.» · 2 — ««Qulay va tushunarli» — tekshirib bo'lmaydi.» · 3 — «Ko'rinish buyurtma qilingan, qiymat yo'q.»
- Maslahat: «Har story'ning oxiriga qarang: «toki»dan keyin odam hayotida nima o'zgaradi?»

## 5 · Bitta ish — bir nechta story  ← `Lesson`
- Kicker: `2-bosqich · Story` · Sarlavha: **Ish — og'riq darajasi, yillar yashaydi; story — tizim darajasi: bitta ishdan bir nechta story chiqadi**
- Sahna: tepada ish gapi (JTBD darsidan); undan uchta o'q pastga — uch story kartasi: mentor juma avto-hisobot · ota-ona bitta link bilan ochadi · mentor jo'natishdan oldin tuzatadi.
1. **JTBD va story ==ko'p chalkashadi==: ikkalasida ham «toki» bor**
   Ovoz: «JTBD darsidagi ish gapi ham, story ham toki bilan tugaydi, shuning uchun ular ko'p chalkashadi. Farqi darajada.»
2. **Ish — ==og'riq darajasi==: yechimga bog'liq emas, yillar yashaydi**
   Ovoz: «Ish og'riq darajasida turadi: ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman. U yechimga bog'liq emas va yillar davomida o'zgarmaydi.»
3. **Story — ==tizim darajasi==: mentor, ota-ona va yana mentor — uchta story**
   Ovoz: «Story tizim darajasida: nimani qurish kerak. Bitta ishdan bir nechta story chiqadi. Mentor juma kuni avto-hisobot xohlaydi. Ota-ona hisobotni bitta link bilan ochmoqchi. Mentor jo'natishdan oldin matnni tuzatmoqchi.»
4. **Xulosa: ==ish bitta, story'lar ko'p==; story'lar ishga xizmat qiladi**
   Ovoz: «Xulosa: ish bitta, story'lar ko'p. Har story o'sha bitta ishga xizmat qiladi va uni bitta foydalanuvchi qadamida ko'rsatadi.»
- Manba: 4-manba «JTBD — зачем нанимают. Story — что построить» (uch story aynan).

## 6 · Amaliyot 1 — story'ni bo'laklardan yig'ing  ← Zanjir yig'ish
- Kicker: `Amaliyot 1 / 2` · Eyebrow: `Hozir o'zingizda · 3–5 daqiqa` · Sarlavha: **Ota-ona uchun story: yettita bo'lakdan uchtasini to'g'ri joyga qo'ying** · `lockHint`: «Uch bo'lakni to'ldiring»
- Kartalar:
  | Karta | Joyi | Xato bo'lsa izoh |
  |---|---|---|
  | «Guruhdagi o'quvchining ota-onasi» | Rol | — |
  | «farzandimning haftasini bitta link bilan, parolsiz ochmoqchiman» | Harakat | — |
  | «uning o'qishi haqida xotirjam bo'lay» | Qiymat (toki) | — |
  | «Foydalanuvchi» | — | «Yuzsiz rol: kim ekani bilinmaydi.» |
  | «ko'k tugmali chiroyli sahifa» | — | «Bu ko'rinish, harakat emas.» |
  | «sahifa bo'lsin» | — | «Bo'sh qiymat: harakatni takrorlaydi.» |
  | «mobil ilova yuklab olmoqchiman» | — | «Bu yechim; ota-ona ilova emas, natija xohlaydi.» |
1. **Endi navbat sizga: ==ota-ona story'sini== yettita bo'lakdan yig'asiz**
   Ovoz: «Endi o'zingiz yig'asiz. Ota-ona uchun story: rol, harakat va qiymat. Pastda yettita bo'lak, uchtasi to'g'ri.»
2. **Bo'lakni bosing va joyini tanlang; ==yuzsiz rol va ko'rinish== qaytadi**
   Ovoz: «Bo'lakni bosing va joyini tanlang. Xato bo'lsa, bo'lak sababi bilan qaytadi. Yuzsiz rolga, ko'rinish buyurtmasiga va bo'sh qiymatga e'tibor bering.»
3. **Uch bo'lak to'lmaguncha Davom ochilmaydi. ==Demak, story'ni o'qib, kim va nega ekanini== bilasiz**
   Ovoz: «Uch bo'lak to'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz story'ni o'qib, kim va nega ekanini darhol ko'rasiz va o'lik story'ni tanib olasiz.»
- Isbot: uch bo'lak (`practiceDone`).

---

## 7 · Qabul mezonlari: uch qoida  ← `Lesson`
- Kicker: `3-bosqich · Mezonlar` · Sarlavha: **«Tayyor» — fikr emas, ro'yxat: ishdan oldin yoziladi, «ha / yo'q» bilan tekshiriladi, chekka holatni o'z ichiga oladi**
- Sahna: rasm — to'rt telefon; ostida uch qoida kartasi birin-ketin; 2-segmentda «qulay» so'zi chizilib, «2 soniyada ochiladi» yoziladi.
1. **Story nimani qurishni aytadi. ==Qachon tayyor==? Buni mezonlar aytadi**
   Ovoz: «Story nimani qurish kerakligini aytadi. Lekin ish qachon tayyor? Bu fikr emas, ro'yxat bo'lishi kerak. Bu ro'yxat qabul mezonlari deyiladi. Uchta qoidasi bor.»
2. **Birinchi: ==ishdan oldin== yoziladi; keyin yozilgani bo'lganiga moslashtiriladi**
   Ovoz: «Birinchi qoida: mezonlar ishdan oldin yoziladi. Ish tugagach yozilgan mezon doim tayyor bo'lgan narsaga moslashtiriladi va hech narsani tekshirmaydi.»
3. **Ikkinchi: ==«ha» yoki «yo'q»==: «qulay», «chiroyli», «tez» — mezon emas**
   Ovoz: «Ikkinchi qoida: mezon ha yoki yo'q bilan tekshiriladi. Qulay, chiroyli, tez degan so'zlar mezon emas, ularni har kim o'zicha tushunadi. Ikki soniyada ochiladi — mezon. Uchinchi qoida: chekka holat. Ma'lumot bo'sh bo'lsa, xato bo'lsa, juda ko'p bo'lsa nima bo'ladi?»
4. **Xulosa: ==ishdan oldin, ha yoki yo'q, chekka holat bilan== — uch qoida**
   Ovoz: «Xulosa: qabul mezonlari ishdan oldin yoziladi, ha yoki yo'q bilan tekshiriladi va chekka holatni o'z ichiga oladi. Chekka holat sizga tanish: texnik darslardagi buzib, tuzatib ko'rishning o'zi.»
- Manba: 4-manba «Готово — это не мнение. Это чек-лист» (uch qoida va «Открывается за 2 секунды» aynan).

## 8 · Given / When / Then  ← `Lesson`
- Kicker: `3-bosqich · Mezonlar` · Sarlavha: **Murakkab holat uchun shakl: Berilgan … → Qachon … → Unda …**
- Sahna: uch qatorli karta birin-ketin to'ladi: Berilgan «o'quvchining bu haftada birorta mashg'uloti yo'q» → Qachon «juma soat 18:00 bo'ladi» → Unda «xat ketmaydi, mentor bildirishnoma ko'radi»; 4-segmentda telefon ramkasida mentor bildirishnomasi.
1. **Chekka holatni yozishning qulay shakli: ==Given, When, Then==**
   Ovoz: «Chekka holatni yozish uchun qulay shakl bor: Given, When, Then, ya'ni berilgan, qachon va unda. U uchta qatorda vaziyatni, voqeani va natijani aytadi.»
2. **Berilgan: o'quvchining ==bu haftada birorta mashg'uloti yo'q==**
   Ovoz: «Berilgan: o'quvchining bu haftada birorta mashg'uloti yo'q, masalan kasal bo'lgan. Bu boshlang'ich vaziyat.»
3. **Qachon: ==juma soat 18:00==. Unda: xat ketmaydi, mentor bildirishnoma ko'radi**
   Ovoz: «Qachon: juma, soat o'n sakkiz bo'ldi. Unda: ota-onaga xat ketmaydi, mentor esa bildirishnoma ko'radi. Bo'sh hisobot ota-onani tinchlantirmaydi, aksincha, xavotirga soladi.»
4. **Xulosa: Given/When/Then ==chekka holatni bitta tushunishga== majbur qiladi**
   Ovoz: «Xulosa: Given, When, Then shakli chekka holatni faqat bitta tushunishga majbur qiladi. Hamma mezonni shunday yozish shart emas, faqat murakkablarini.»
- Manba: 4-manba «Формат для сложных случаев Given / When / Then» (aynan misol).

## 9 · Tekshiruv 2 — tekshirib bo'lmaydigan so'zlar  ← Hammasini topish
- Kicker: `Tekshiruv 2` · Eyebrow: `Tekshiruv · 2 / 4 — hammasini toping` · Sarlavha: **Olti mezondan uchtasini «ha / yo'q» bilan tekshirib bo'lmaydi. Ularni toping** · `lockHint`: «Uchta mezonni toping»
- Shart (`task`): «Qoida: mezon «ha» yoki «yo'q» bilan tekshiriladi. **Tekshirib bo'lmaydiganlarini bosing** — ular aniq tekshiriladigan mezonga almashadi.»
- Ovoz (`q`): «Endi o'zingiz toping. Ikkinchi tekshiruv. Ekranda oltita mezon. Uchtasini ha yoki yo'q bilan tekshirib bo'lmaydi. Ularni bosing.»
- Ro'yxat:
  | # | Mezon | Tekshirib bo'lmaydimi | Almashadi |
  |---|---|---|---|
  | 1 | «Sahifa tez ochiladi» | **ha** | «Sahifa telefonda 2 soniyada ochiladi» |
  | 2 | «Ichida davomat, topshirilgan vazifalar va ishga link bor» | yo'q | — |
  | 3 | «Dizayn chiroyli va zamonaviy» | **ha** | «Matn telefonda gorizontal aylantirishsiz o'qiladi» |
  | 4 | «Ota-ona bitta link bilan, parolsiz ochadi» | yo'q | — |
  | 5 | «Mentor uchun qulay» | **ha** | «Mentor matnni jo'natishdan oldin tuzatib, oldinroq yubora oladi» |
  | 6 | «Juma 18:00 da mentor hech narsa qilmasa ham ketadi» | yo'q | — |
- To'g'ri (`ok`): «Uchalasini topdingiz. Tez, chiroyli va qulay so'zlarini har kim o'zicha tushunadi. O'rniga aniq tekshiriladigan mezonlar keldi: ikki soniya, gorizontal aylantirishsiz va tuzatib oldinroq yuborish. Demak, mezonda sifat so'zi bo'lsa, uni son yoki aniq harakat bilan almashtiring.»
- Maslahat: «Ikki kishi shu mezon bo'yicha bahslasha oladimi? Bahslasha olsa — mezon emas.»

---

## 10 · Story + mezonlar = ikki xil tushunib bo'lmaydigan buyurtma  ← `Lesson`
- Kicker: `4-bosqich · Buyurtma` · Sarlavha: **Story va beshta mezon: to'rt ekrandan bittasi qoladi**
- Sahna: rasm — to'rt telefon; mezonlar birin-ketin qo'shiladi va mos kelmagan ekran xiralashib chiqadi: «ichida davomat, vazifalar, ishga link» → grafik va svetofor chiqadi; «bitta link bilan, parolsiz» → (ilova kerak bo'lgan) jadval chiqadi; qoladi — haftalik ro'yxat. Chizilgan oltinchi mezon «xat chiroyli va qulay bo'lsin» qizil chiziq bilan.
1. **Dayjest story'si ==va mezonlari== — endi buyurtma to'liq**
   Ovoz: «Endi ikkala usulni birlashtiramiz. Dayjest story'si: guruh mentori sifatida men haftalik hisobot ota-onalarga o'zi borishini xohlayman, toki uni kechqurun qo'lda yig'masam. E'tibor bering: unda sahifa qanday ko'rinishi haqida bitta so'z yo'q.»
2. **Mezonlar: ==juma 18:00, davomat va vazifalar, bitta link==, mentor tuzatadi**
   Ovoz: «Mezonlar: juma soat o'n sakkizda mentor hech narsa qilmasa ham ketadi. Ichida davomat, topshirilgan vazifalar va ishga link. Ma'lumot bo'lmasa, ketmaydi va mentorga bildirishnoma. Ota-ona bitta link bilan, parolsiz ochadi. Mentor matnni tuzatib, oldinroq yubora oladi.»
3. **Har mezon ==bir ekranni chiqarib yubordi==; oltinchisi chizilgan — tekshirib bo'lmaydi**
   Ovoz: «Rasmga qarang: har mezon mos kelmagan ekranni chiqarib yubordi va bittasi qoldi. Oltinchi mezon, xat chiroyli va qulay bo'lsin, chizilgan. Uning bo'yicha ishni qabul qilib bo'lmaydi: bu istak, mezon emas.»
4. **Xulosa: dizayn ==talab emas, natija==; tekshirib bo'lmaydigan istak ro'yxatga kirmaydi**
   Ovoz: «Xulosa: story va mezonlar birga ikki xil tushunib bo'lmaydigan buyurtma beradi. Dizayn talab emas, natija. Tekshirib bo'lmaydigan istak mezonlar ro'yxatiga kirmaydi.»
- Manba: 4-manba «История + критерии = заказ, который нельзя понять двояко» (story va 5 + 1 mezon aynan).

## 11 · Xato qilib ko'ramiz: chekka holat mezonini o'chiramiz  ← `Lesson` + `act`
- Kicker: `4-bosqich · Buyurtma` · Sarlavha: **Chekka holat mezoni o'chirilsa, kasal bo'lgan bolaning ota-onasiga bo'sh hisobot ketadi**
- Sahna: mezonlar ro'yxati; «Ma'lumot bo'lmasa — ketmaydi, mentorga bildirishnoma» qatori yonida «✕ O'chirish» tugmasi yonadi. Bosilgach: telefon ramkasida juma 18:00 hisobot «Bu hafta: davomat — 0 · vazifalar — 0 · ish — yo'q», ota-ona pufagi «Nima bo'ldi?!», mentorga kechqurun xabar keladi. 3-segmentda mezon qaytadi: hisobot ketmaydi, mentor bildirishnomasi.
0. **Mezonlar uzun ko'rinadi. ==Chekka holatni o'chiring== — u kam uchraydi**
   Ovoz: «Mezonlar ro'yxati uzun ko'rinyapti. Ko'pchilik chekka holatni olib tashlaydi, chunki bunday hafta kam uchraydi. Ma'lumot bo'lmasa degan mezon yonidagi o'chirish tugmasini bosing.»
   Bosish: «Chekka holat mezoni yonidagi **«✕ O'chirish»** tugmasini bosing»
1. **Bola bir hafta kasal edi. Juma 18:00 da ota-onaga ==bo'sh hisobot ketdi==**
   Ovoz: «Mezonni o'chirdingiz. Endi tasavvur qiling: bola bir hafta kasal bo'ldi. Juma soat o'n sakkizda ota-onaga hisobot ketdi: davomat nol, vazifalar nol, ish yo'q.»
2. **Ota-ona ==xavotirga tushdi== va mentorga kechqurun yozdi — og'riq qaytdi**
   Ovoz: «Ota-ona xavotirga tushdi va kechqurun mentorga yozdi: nima bo'ldi? Hisobot ota-onani tinchlantirish va mentorning kechini qaytarish uchun edi. Chekka holatda u teskarisini qildi.»
3. **Demak, ==chekka holat mezoni== ro'yxatning eng qimmat qatori; tuzatish: mezon qaytadi**
   Ovoz: «Demak, sabab bitta: chekka holat yozilmadi va agent uni o'zicha hal qildi, bo'sh xat yubordi. Tuzatish: mezon qaytdi, endi ma'lumot bo'lmasa xat ketmaydi va mentor bildirishnoma oladi. Rasmda shunday.»
- Manba: reja sahifasi (7-dars «Xato qilib ko'ramiz»); mezon — 4-manba.

## 12 · Tekshiruv 3 — qaysi mezon chekka holat  ← `MCRetry`
- Kicker: `Tekshiruv 3` · Eyebrow: `Tekshiruv · 3 / 4`
- Sarlavha: **«O'quvchi qotib qolganda yordam» story'si uchun qaysi mezon chekka holat haqida?**
- Material (`above`): story kartasi «O'quvchi sifatida men vazifada qotib qolganda darhol yordam olmoqchiman, toki vazifani tashlab ketmay».
- Ovoz: «Chekka holat qanchalik muhimligini ko'rdingiz. Uchinchi tekshiruv. Ekranda o'quvchi story'si. Qaysi mezon chekka holat haqida? Variantni tanlang.»
- Variantlar (to'g'risi — 2): 1 «Yordam» tugmasi har vazifa sahifasida, pastki o'ng burchakda katta va ko'rinadigan bo'lib turadi · 2 Mentor 10 daqiqada javob bermasa, o'quvchiga «ertalab javob» xabari va tayyor maslahat chiqadi · 3 Javob vazifaning o'zi ostida, o'quvchi sahifadan chiqmasdan va qayta yuklamasdan ko'rinadi · 4 Tugma bosilganda mentor telefoniga bildirishnoma ketadi
- To'g'ri (ovoz): «To'g'ri. Mentor javob bermagan holat chekka holat: odatda yordam keladi, lekin kech yoki dam olish kuni kelmasligi mumkin. Mezon shu holatda nima bo'lishini aytadi. Demak, chekka holatni so'rang: hech kim javob bermasa, ma'lumot bo'lmasa yoki juda ko'p bo'lsa nima bo'ladi?» · qisqa: «Mentor javob bermasa nima bo'ladi — chekka holat.»
- Isbot (`after`): Given/When/Then: Berilgan — mentor 10 daqiqa javob bermadi → Qachon — o'quvchi kutmoqda → Unda — «ertalab javob» xabari va maslahat.
- Demak: «Chekka holat: hech kim javob bermasa, ma'lumot bo'lmasa, juda ko'p bo'lsa.»
- Xato izohlari: 1 — «Bu odatiy holat: tugma qayerda turishi.» · 3 — «Odatiy yo'l: javob qayerda ko'rinishi.» · 4 — «Odatiy yo'l: bildirishnoma ketishi.»
- Maslahat: «Qaysi mezon «agar … bo'lmasa» degan holatni aytadi?»

## 13 · Qo'shni testi  ← `Lesson`
- Kicker: `4-bosqich · Buyurtma` · Sarlavha: **Qo'shni testi: shu mezonlar bo'yicha bitta ham savol bermasdan ishni qabul qila olasizmi?**
- Sahna: ikki odam (chizilgan siluet, ismsiz): «yozgan» va «qabul qiladigan»; qabul qiluvchining qo'lida mezonlar ro'yxati, har qatorda «✓ / ?»; 2-segmentda «?» chiqqan qator: «juma 18:00 — qaysi soat mintaqasida?» → yangi mezon qo'shiladi: «Toshkent vaqti bilan».
1. **Mezonlar yozildi. Ular ==yetarlimi?== Buni boshqa odam tekshiradi**
   Ovoz: «Mezonlar yozildi. Lekin ular yetarlimi? Buni yozgan odam tekshira olmaydi, chunki uning boshida rasm bor. Tekshiruvni boshqa odam qiladi. Manbada bu qo'shni testi deyiladi.»
2. **Savol bitta: shu mezonlar bo'yicha ==bitta ham savol bermasdan== qabul qila olasizmi?**
   Ovoz: «Qo'shningizga mezonlarni bering va so'rang: shu ro'yxat bo'yicha bitta ham savol bermasdan ishni qabul qila olasizmi? Agar u so'rasa, masalan, juma o'n sakkiz qaysi vaqt bo'yicha, demak mezon yetishmayapti.»
3. **Har savol — ==yangi mezon==: «Toshkent vaqti bilan» qo'shildi**
   Ovoz: «Har savol yangi mezonga aylanadi. Bizning misolda: Toshkent vaqti bilan. Agent ham xuddi shu savolga duch keladi, lekin u so'ramaydi, o'zi taxmin qiladi.»
4. **Xulosa: qo'shni savol bermasa — ==buyurtma tayyor==; savol bersa — mezon qo'shing**
   Ovoz: «Xulosa: qo'shni bitta ham savol bermasdan qabul qila olsa, buyurtma tayyor. Savol bersa, javobini mezon qilib qo'shing. Agentga yozishdan oldin shu testni o'zingiz ham o'tkazing.»
- Manba: 4-manba 1-amaliyot «Тест соседа» (aynan savol); soat mintaqasi misoli — biz qo'shgan.

---

## 14 · AI yig'gan ekran: mezonsiz va mezonlar bilan  ← `Lesson`
- Kicker: `5-bosqich · AI` · Sarlavha: **Bitta story ikki AI'ga: biri mezonsiz, biri besh mezon bilan. Ikkala ekranni mezonlar bo'yicha qabul qilamiz**
- Sahna: ikki telefon ramkasi — AI yozgan HTML'ning haqiqiy render surati ⟨AI⟩; o'ngda beshta mezon, har ekran uchun «ha / yo'q».
- **1-topshiriq (aynan):** «Ota-onalar uchun farzandining haftalik natijalari sahifasini HTML'da yasab ber. Bitta fayl bo'lsin.»
- **2-topshiriq (aynan):** «Ota-onalar uchun farzandining haftalik natijalari sahifasini HTML'da yasab ber, bitta fayl. Story: guruhdagi o'quvchining ota-onasi sifatida men farzandimning haftasini bitta link bilan ochmoqchiman, toki uning o'qishi haqida xotirjam bo'lay. Qabul mezonlari: 1) ichida davomat, topshirilgan vazifalar va ishga link bor; 2) parol so'ramaydi; 3) telefonda gorizontal aylantirishsiz o'qiladi; 4) hafta ma'lumoti bo'lmasa, «bu hafta mashg'ulot bo'lmadi, mentor siz bilan bog'lanadi» degan yozuv chiqadi; 5) ma'lumotni sahifa boshidagi bitta JavaScript obyektidan oladi.»
- AI: Gemini (foydalanuvchi yurgizadi, javobni chatga tashlaydi) → HTML lokal render qilinadi (390×844 va 1280) → `manba/story-ai/`.
1. **Yangi bosqich: ==AI ekranni yig'adi==, siz uni mezonlar bilan qabul qilasiz**
   Ovoz: «Endi yangi bosqich. Ota-ona sahifasini AI yig'adi, siz uni qabul qilasiz. Ikki topshiriq berdik: birinchisi bitta gap, ikkinchisi story va beshta mezon bilan.»
2. **Birinchi ekran: ==mezonsiz== — qaysi mezonlar «ha»?**
   Ovoz: «Birinchi ekranni beshta mezon bo'yicha tekshiramiz: har biriga ha yoki yo'q.» · ⟨AI⟩
3. **Ikkinchi ekran: ==mezonlar bilan== — beshtadan nechtasi «ha»?**
   Ovoz: «Ikkinchi ekran mezonlar bilan yig'ilgan. Yana beshta mezon, har biriga ha yoki yo'q.» · ⟨AI⟩
4. **Natija: ==⟨AI: 1-ekran N/5, 2-ekran M/5; qaysi mezon yo'q⟩==**
   Ovoz: ⟨AI⟩
5. **Xulosa: AI'ga ==mezonlar bilan buyurtma bering== va natijani faqat mezonlar bilan qabul qiling**
   Ovoz: ⟨AI — qolip: «Xulosa: mezonsiz buyurtmada agent o'zi tanlaydi va siz faqat oxirida bilasiz. Mezonlar bilan buyurtma bering va natijani his bilan emas, mezonlar bo'yicha ha yoki yo'q bilan qabul qiling.»⟩

## 15 · Tekshiruv 4 — qaysi mezon «yo'q»  ← satr bosiladi
- Kicker: `Tekshiruv 4` · Eyebrow: `Tekshiruv · 4 / 4` · Sarlavha: **⟨AI⟩ Ikkinchi ekranda beshta mezondan qaysi biri bajarilmadi? O'sha qatorni bosing**
- ⟨AI⟩; hammasi bajarilgan bo'lsa — «birinchi ekranda qaysi mezon bajarilmadi» tekshiruviga aylanadi; ikkalasi ham to'liq bo'lsa — shunday aytiladi.

---

## 16 · Amaliyot 2 — kartangizda uchta story va mezonlar  ← `Practice`
- Kicker: `Amaliyot 2 / 2` · Eyebrow: `Hozir o'zingizda · 10–15 daqiqa` · Sarlavha: **Kartangizga: MVP yadrosi uchun uchta story, asosiysiga 4–6 mezon, bittasi chekka holat** · `tableAt: 3`
- Qadamlar:
  | # | Qadam | Nima qilasiz | Kutilgan |
  |---|---|---|---|
  | 1 | Story'lar | `mahsulot.md` → `## Story'lar`: yadrodagi har funksiyaga bitta story — rol, harakat, toki | 3 story |
  | 2 | Mezonlar | Asosiy story'ga 4–6 mezon, har biri «ha / yo'q» bilan | 4–6 qator |
  | 3 | Chekka holat | Kamida bitta mezon: bo'sh, xato yoki juda ko'p — imkon bo'lsa Given/When/Then | 1 qator |
  | 4 | Qo'shni testi | Mezonlarni bir hamkasbga bering; uning har savolini mezon qilib qo'shing | savollar soni |
- Isbot: «Asosiy story'dagi mezonlar soni» · placeholder: «nechta mezon yozdingiz?» · KOD: `/^\s*[4-6]\s*$/`; xato: «Asosiy story'ga 4–6 mezon — kam bo'lsa qo'shing, ko'p bo'lsa story'ni bo'ling.»
- «Qiynalyapsizmi?»:
  | Holat | Yechim |
  |---|---|
  | «Toki» bo'lagini yozolmayapman | JTBD darsidagi ish gapining «toki»sini oling — story uning bir qadami |
  | Mezonda «qulay», «tez» chiqib ketyapti | Son yoki aniq harakatga almashtiring: «2 soniyada», «parolsiz», «bitta link bilan» |
  | Chekka holat o'ylab topilmayapti | Uch savol: ma'lumot bo'lmasa? xato bo'lsa? juda ko'p bo'lsa? |
  | Hech biri emas | Skrinshot va savolingiz — mentor-kurs Telegram guruhiga |
1. **Endi o'z mahsulotingiz: ==uchta story== va asosiysiga mezonlar**
   Ovoz: «Endi o'z mahsulotingiz bilan. MVP yadrosidagi har funksiyaga bitta story yozasiz va asosiysiga mezonlar qo'shasiz. Bunga o'n-o'n besh daqiqa ketadi.»
2. **1–3-qadam: story'lar, ==to'rt-oltita mezon==, bittasi chekka holat**
   Ovoz: «Birinchi qadamda uchta story: rol, harakat va toki. Ikkinchisida asosiy story'ga to'rt-oltita mezon, har biri ha yoki yo'q bilan. Uchinchisida chekka holat: ma'lumot bo'lmasa, xato bo'lsa yoki juda ko'p bo'lsa.»
3. **4-qadam: ==qo'shni testi==; isbot — asosiy story'dagi mezonlar soni**
   Ovoz: «To'rtinchi qadamda qo'shni testi: mezonlarni bir hamkasbingizga bering va uning har savolini mezon qilib qo'shing. Isbot maydoniga asosiy story'dagi mezonlar sonini yozing.»
4. **Qiynalsangiz, ==«Qiynalyapsizmi?»== tugmasini bosing — yechimlar oynasi ochiladi**
   Ovoz: «Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda agentga beriladigan aniq buyurtma bor.»

---

## 17 · Sinfga tayyorgarlik: uch o'quvchi darsi  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Eyebrow: `4-Modul 2-dars · 4-Modul 11-dars · 8-Modul 2-dars` · Sarlavha: **Uch o'quvchi darsi: kim va nima uchun, qachon «tayyor», bitta gapni uch kishi**
1. **4-Modul, 2-dars: ==User Story — kim va nima uchun==; hikoyada natija shart**
   Ovoz: «Endi sinfga tayyorgarlik. To'rtinchi modul, ikkinchi dars: User Story, kim va nima uchun. O'quvchi hikoyada natija shartligini, natija harakatni takrorlamasligini va hikoya imkoniyat so'rovi emasligini o'rganadi.»
2. **4-Modul, 11-dars: ==«Qachon tayyor deb ayta olamiz?»== — ishni qabul qilish shartlari**
   Ovoz: «To'rtinchi modul, o'n birinchi dars: qachon tayyor deb ayta olamiz. Bu bugungi qabul mezonlari. O'quvchi ishni qabul qilish shartlarini yozadi.»
3. **8-Modul, 2-dars: ==bitta gapni uch kishi== — kod yozishdan oldin bitta varaq, to'rt katak**
   Ovoz: «Sakkizinchi modul, ikkinchi dars: bitta gapni uch kishi bir xil tushunadimi. Bu bugungi kirishdagi to'rt ekranning o'quvchi varianti: kod yozishdan oldin bitta varaq to'ldiriladi.»
4. **Xulosa: o'quvchi so'zi — ==«hikoya», «qabul shartlari»==; ma'nosi bugungi bilan bir**
   Ovoz: «Xulosa: o'quvchi darslarida story hikoya deb, qabul mezonlari esa ishni qabul qilish shartlari deb ataladi. Ma'nosi bugungi bilan bir xil, sinfda o'quvchi so'zlarini ishlating.»
- Manba: `src/pm/PmUserStoryLesson.jsx` (16; «Hikoyada NATIJA shart», «NATIJA harakatni takrorlamasin», «Hikoya — imkoniyat-so'rovi emas»); App.jsx m3-10 «ishni qabul qilish shartlari», m6-02 «kod yozishdan oldin — bitta varaq, to'rt katak». LMS: slug m3/m6 → id 4/8.

## 18 · O'quvchilar xato qiladigan joylar va savollari  ← `Lesson`
- Kicker: `7-bosqich · sinfga tayyorgarlik` · Sarlavha: **To'rtta xato va tayyor javoblar — hammasini bugun ko'rdingiz**
- Kartalar: 1 Natija harakatni takrorlaydi («toki sahifa bo'lsin») → «Bu bilan kimning hayotida nima o'zgaradi?» · 2 Rol — «foydalanuvchi» → «Aniq kim?» · 3 Shartda «chiroyli», «qulay» → «Ikki kishi bahslasha oladimi?» · 4 Chekka holat yo'q → «Ma'lumot bo'lmasa nima bo'ladi?»
- O'quvchi so'rasa: «Mezonni ishdan keyin yozsam-chi?» → Unda u bo'lgan narsaga moslashadi va hech narsani tekshirmaydi · «Dizaynni qayerga yozamiz?» → Story va mezonlarda emas; dizayn — natija, talab emas · «AI'ga story yozish shartmi?» → AI so'ramaydi, o'zi to'qiydi; story va mezonlar — uning yagona aniq yo'riqnomasi.
1. **Sinfda albatta chiqadigan ==to'rtta xato== va har biriga bitta savol**
   Ovoz: «Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan to'rtta xato va har biriga beradigan savolingiz.»
2. **Birinchi ikkitasi: natija harakatni takrorlaydi va ==rol yuzsiz== bo'ladi**
   Ovoz: «Birinchi xato: natija harakatni takrorlaydi, toki sahifa bo'lsin. Bu bilan kimning hayotida nima o'zgaradi, deb so'rang. Ikkinchisi: rol foydalanuvchi. Aniq kim, deb so'rang.» · 1–2
3. **Shartda ==«chiroyli», «qulay»== va chekka holat yo'q**
   Ovoz: «Uchinchisi: shartda chiroyli yoki qulay so'zi. Ikki kishi bu bo'yicha bahslasha oladimi, deb so'rang. To'rtinchisi: chekka holat yo'q. Ma'lumot bo'lmasa nima bo'ladi, deb so'rang.» · 3–4
4. **Xulosa: javobni aytmang — ==«buni ikki xil tushunsa bo'ladimi?»== deb so'rang**
   Ovoz: «Xulosa va usul bitta: o'quvchiga to'g'ri shartni aytmang. Buni ikki xil tushunsa bo'ladimi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor.»

---

## 19 · O'z-sinov — 8 savol  ← `Screen27`
- Kicker: `O'z-sinov` · Sarlavha: **Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz**
- Savollar:
  | # | Savol | Variantlar | ✔ | Izoh | s |
  |---|---|---|---|---|---|
  | 1 | Nega «qulay natijalar sahifasi qil» — talab emas? | Uni to'rt xil tushunsa bo'ladi va agent o'zi tanlaydi · Unda texnologiya ko'rsatilmagan, shuning uchun agent tushunmaydi · Juda qisqa — talab kamida besh gap bo'ladi · Ota-onalar so'ramagan, shuning uchun noto'g'ri | 1 | Talab — ikki xil tushunib bo'lmaydigan gap. | 2 |
  | 2 | Story'ning eng muhim bo'lagi qaysi? | Rol — kim uchun ekani yozilgani uchun · «Toki» — odam hayotidagi qiymat · Harakat — nima qilinishi aniq · Uchala bo'lak teng, farqi yo'q | 2 | Usiz interfeys buyurtma qilinadi. | 3 |
  | 3 | Ish (JTBD) va story farqi? | Ish — tizim darajasi, story — og'riq · Farqi yo'q, bitta narsaning ikki xil nomi, xolos · Ish — og'riq, bitta; story — tizim, ko'p · Story — yillar, ish — bir sprint | 3 | Bitta ish — ko'p story. | 5 |
  | 4 | Qaysi biri qabul mezoni? | Sahifa tez, qulay va muammosiz ochiladi · Dizayn zamonaviy va chiroyli · Mentor uchun qulay bo'ladi · Sahifa telefonda 2 soniyada ochiladi | 4 | «Ha / yo'q» bilan tekshiriladi. | 9 |
  | 5 | Mezonlar qachon yoziladi? | Ishdan oldin — keyingisi moslashadi · Ish tugagach — natijani ko'rib, unga qarab · Agent birinchi versiyani berganda · Ota-ona sahifani ochgandan keyin | 1 | Keyin yozilgan mezon tekshirmaydi. | 7 |
  | 6 | Chekka holat mezoni o'chirilsa nima bo'ldi? | Hech narsa — bunday hafta juda kam bo'ladi, xavotir yo'q · Kasal bolaning ota-onasiga bo'sh hisobot ketdi · Hisobot umuman ketmay qoldi · Mentor hamma xatni qo'lda yozdi | 2 | Agent chekka holatni o'zicha hal qildi. | 11 |
  | 7 | Qo'shni mezonlarni o'qib: «18:00 qaysi vaqt bo'yicha?» dedi. Nima qilasiz? | Tushuntirib berasiz, mezon o'zgarmaydi · Savolni e'tiborsiz qoldirasiz · Agent baribir tushunadi deysiz · Javobni yangi mezon qilib qo'shasiz | 4 | Har savol — yangi mezon. | 13 |
  | 8 | O'quvchi: «Foydalanuvchi sifatida men sahifa xohlayman, toki sahifa bo'lsin». Nima deysiz? | «Yaxshi, endi uning dizaynini chizing» · «Aniq kim va hayotida nima o'zgaradi?» · «Sahifa o'rniga ilova yozing» · «Uni qisqartiring» | 2 | Yuzsiz rol, bo'sh «toki». | 18 |
- `passed = ball ≥ 6 && Amaliyot 1 && Amaliyot 2 isbot bilan`.
- Ovoz (kirish): «Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: talab, story, ish va story farqi, mezonlar, chekka holat, qo'shni testi va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.»
- Ovoz (o'tdi): «Dars o'zlashtirildi. Endi har buyurtmada birinchi bo'lib so'raysiz: buni ikki xil tushunsa bo'ladimi?»
- Ovoz (o'tmadi): «Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.»

## 20 · Yakun  ← `Screen28`
- Kicker: `Yakun` · Sarlavha: **Endi siz bilasiz**
- Segmentlar (ovoz; 1-segmentning o'tmagan holati — «Muqobil»):
1. **==Barakalla!== Siz darsni yaxshi o'rgandingiz — bugungi darsni to'rt ekran ustida yig'amiz**
   Ovoz: «Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha to'rtta ekran ustida yig'amiz.»
   Muqobil: «Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.»
2. **Uchinchi tuzoq: ==fikr hali talab emas==; agent so'ramaydi, to'qiydi**
   Ovoz: «Birinchi: men aniq tushuntirdim degan gap tuzoq. Rasm faqat sizning boshingizda, agent esa qayta so'ramaydi, bo'sh joyni o'zi to'ldiradi.»
3. **Story: ==aniq rol, harakat va «toki»== — odam hayotidagi qiymat**
   Ovoz: «Ikkinchi: story'da odam ko'rinadi: aniq rol, harakat va toki bo'lagida qiymat. Usiz natija emas, tugma buyurtma qilinadi.»
4. **==Ish bitta, story'lar ko'p==; story'lar ishga xizmat qiladi**
   Ovoz: «Uchinchi: ish og'riq darajasida va yillar yashaydi. Story esa tizim darajasida, bitta ishdan bir nechta story chiqadi.»
5. **Mezon: ==ishdan oldin, ha yoki yo'q, chekka holat bilan==**
   Ovoz: «To'rtinchi: tayyor degani fikr emas, ro'yxat. Mezon ishdan oldin yoziladi, ha yoki yo'q bilan tekshiriladi va chekka holatni o'z ichiga oladi.»
6. **==Qo'shni testi==; dizayn — natija, talab emas**
   Ovoz: «Beshinchi: hamkasb mezonlar bo'yicha bitta ham savol bermasdan qabul qila olsa, buyurtma tayyor. Har savol yangi mezon bo'ladi.»
7. **Sinf: o'quvchi so'zlari ==«hikoya», «qabul shartlari»==; javobni aytmang**
   Ovoz: «Oltinchi: o'quvchi darslarida hikoya va qabul shartlari deyiladi. Xato bo'lsa, javobni aytmang, buni ikki xil tushunsa bo'ladimi, deb so'rang.»
8. **==Uyga vazifa==: asosiy story bo'yicha AI ekran yig'adi, siz mezonlar bilan qabul qilasiz**
   Ovoz: «Uyga vazifa: asosiy story va mezonlarni AI agentga bering va bitta ekran yig'ing. Har mezon bo'yicha ha yoki yo'q qo'ying, yo'q chiqqanlarida nima yetishmaganini yozing va linkni platformaga qo'ying.»
9. **==Eslatmani oling==, keyin «Darsni yakunlash» tugmasini bosing**
   Ovoz: «Pastda bir sahifalik eslatma: story qolipi, mezonlarning uch qoidasi, Given When Then, qo'shni testi va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing.»
- Xulosa 6 band: 1) tuzoq №3: fikr — talab emas; agent so'ramaydi, to'qiydi · 2) story: aniq rol, harakat, «toki» — qiymat · 3) ish bitta, story'lar ko'p · 4) mezon: ishdan oldin, ha/yo'q, chekka holat; Given/When/Then · 5) qo'shni testi; dizayn — natija, talab emas · 6) sinf: «hikoya», «qabul shartlari»; «ikki xil tushunsa bo'ladimi?»
- **Uyga vazifa:** «Kartangizdagi asosiy story va mezonlarni AI agentga bering va bitta ekran yig'ing. Ekranni har mezon bo'yicha «ha / yo'q» bilan qabul qiling; «yo'q» chiqqan har mezon uchun nima yetishmaganini yozing — mezonmi yoki agentmi. Skrinshot va jadvalni kartaga qo'ying, GitHub linkini platformadagi uyga vazifaga.» Vaqt: 40–60 daqiqa.
- Keyingi dars kartasi: «Kursdagi keyingi mentor darsi: **PRD — bir sahifa, agentga tayyor topshiriq** — story'lar, «nima qilmaymiz» va metrika bitta varaqda».

## Ochiq savollar — QAROR (tavsiya bo'yicha, 02.12)
1. **AI bloki** — Gemini HTML yozadi, foydalanuvchi javobni chatga tashlaydi, men lokal render qilib suratga olaman (rejadagi «ikki haqiqiy ekran»).
2. **Soat mintaqasi misoli** (13-ekran) — manbada yo'q, qo'shni testini ko'rsatish uchun qo'shildi.
3. **Odam siluetlari** (13-ekran) — ismsiz, qahramon emas (xotira: personaj taqiq).
