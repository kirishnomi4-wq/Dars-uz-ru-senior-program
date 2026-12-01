# Sinov darslari — ASOS (F-1130-01, 30.11.2026)

> 3 ta bepul sinov darsining umumiy tayanchi. Har dars MD'si va kodi shu faylga tayanadi. Ziddiyat chiqsa — shu fayl ustun;
> o'zgartirish kerak bo'lsa hisobotda «ASOS'ga taklif» deb yoziladi.
> Manba: foydalanuvchi tasdiqlagan konsept — `sahifa/konsept-v2.html` (claude.ai: https://claude.ai/artifact/JpqSiCZM5B6w4agjDJ5hn9) va uning javoblari (pastda, 0-bo'lim).

## 0. Foydalanuvchi qarorlari (30.11)

- **Maqsad:** kursga hali yozilmagan bolani ushlab qolish. Dars qiziqarli bo'lsin, bola o'zi qilsin; CoddyCamp haqidagi gaplar (coin, sovg'alar, tadbirlar) ham albatta bo'lsin.
- Konsept (3 dars, ekranma-ekran) — tasdiqlangan; «mehr bilan, sifatli».
- **S1 Coin:** «coin vazifalarni bajarib olinadi» (eski slaydda: «eng faol o'quvchilarga coin beriladi»).
- **S2 Sovg'a narxlari** — hozir ham shunday: MacBook Air 13 — 500 000 coin · iPhone 14 Pro — 600 000 · Huawei MatePad SE planshet — 200 000 · Lenovo IdeaPad 1 noutbuk — 250 000.
- **S3 Suratlar** — Figma'dan olinadi (`src/sinov/rasm/`, pastda 8-bo'lim).
- **S4 Musobaqa** — har bola o'z ekranida, ustoz proyektordagi «Sinf doskasi»ga eng yaxshi natijalarni yozadi; «yuqori o'rinlarga katta sovg'a beriladi».
- **S5 Maoshlar** — Figma'dagi raqamlar (pastda 7-bo'lim), «taxminan» belgisi bilan.
- Agentlar — ruxsat; QA sayti `coddycamp-sinov.vercel.app` — ruxsat. LMS, `App.jsx`, commit/push — YO'Q.

## 0a. Bosh seans qarorlari (30.11 15:24, MD ko'rigi)

- **«link»**, «havola» emas (MATN_KORPUS §LINK-MENU: kursda ikkalasi aralashmaydi). Kod nomlari (`havolaYasa`, `havolaOqi`) o'zgarmaydi.
- 2-dars: D02-1 A (rekord — hamma asl qoidada, nom va rang o'quvchiniki) · D02-2 A (`startLives = 100`) · D02-3 A (rang — faqat tana, 315-qator).
- 3-dars: D3-1 A (dars ichidagi kichik kod oynasi, `HtmlCompiler`'dan faqat `highlight` import) · D3-2 A (o'quvchi o'z saytini «⛶ Katta ekran»da ko'rsatadi) · D3-3 A (nom va rangni bola kodga o'zi yozadi). `src/sinov/saytQolip.js` — 3-dars va `korish/sayt.html` uchun umumiy manba.
- `SinfDoskasi` — `kalit` prop (bir darsda bir nechta doska); `KursYoli` — tashqaridan yondiriladigan bekat prop'i.
- 1-dars: S01-1 A (model ajratadigan narsa — **«tur»**, «sinf» emas) · S01-2 A (2-ekranda so'z sanagich, naive Bayes emas) · S01-3 A (kartada kamera surati yo'q — belgilar va sonlar). 10-ekran nomi «AI qayerda **ishlaydi**?». 7-ekranga `SinfDoskasi` (kalit `oyin`). Chizish rejimida 4-tur «Boshqa».
- 1-dars kartasi ham telefonga: `src/sinov/korish/ai.html` + QR (kartadagi sonlar linkda; surat yo'q).
- MobileNet — rasmiy manbadan yuklanadi, bo'lmasa chizish rejimi; model fayllarini QA saytiga qo'yish — ochiq savol (9-bo'lim Q3).

## 1. Dastur

| № | Fayl (`src/sinov/`) | lessonId | Nom (menyu) | Yo'nalish | Ekran | Bola uyga olib ketadi |
|---|---|---|---|---|---|---|
| 1 | `AiOrgatSinov.jsx` | `sinov-01-ai-v1` | AI'ni o'zim o'rgataman | AI | 15 | «Mening AI'im» kartasi (PNG) |
| 2 | `OyinimSinov.jsx` | `sinov-02-oyin-v1` | O'yinimni o'zim o'zgartiraman | O'yin, kod | 15 | O'z o'yini — QR/link |
| 3 | `SaytimSinov.jsx` | `sinov-03-sayt-v1` | AI bilan 20 daqiqada saytim | Sayt, startap | 14 | O'z sayti — QR/link |

Umumiy kod: `src/sinov/SinovAsos.jsx` (CoddyCamp bloki va boshqa umumiy qismlar, 6-bo'lim). Rasm: `src/sinov/rasm/`.
MD fayllari: `feedback/F-1130-01-sinov-darslari/01-AiOrgat-v3.md`, `02-Oyinim-v3.md`, `03-Saytim-v3.md`.

## 2. Sinov darsining qoidalari (hamma darsga)

1. **Har dars mustaqil.** Bola bittasiga kelsa ham, uchalasiga istalgan tartibda kelsa ham tushunadi. «O'tgan darsda» yo'q. Uyga vazifa yo'q.
2. **90 daqiqa.** Ekranlar jadvalidagi daqiqalar — reja; ekran matni shu vaqtga sig'adi.
3. **Birinchi daqiqadan bola o'zi qiladi.** 0-ekran slayd emas: kamera, o'yin yoki sayt darhol ishlaydi.
4. **Har bosish — qaror + darhol ko'rinadigan oqibat + bir qator sabab** (DARS_ETALON 226). «Davom etish uchun bosing» yo'q.
5. **Maket bir qarashda taniladi** (DE 227–230): telefon — haqiqiy telefon, chat — haqiqiy chat, o'yin — jonli o'yin, sayt — haqiqiy sayt. Oddiy chiziqli karta — rad. Odam chizilmaydi; kerak bo'lsa — haqiqiy surat (`rasm/`).
6. **Uyga natija.** Har dars oxirida bola o'zi yasagan narsani telefonida ochadi yoki saqlaydi va «Ota-onangizga ko'rsating» deyiladi.
7. **CoddyCamp bloki** (6-bo'lim) — har darsda bitta ekran, 8 daqiqa, bosib ko'riladi. Har darsning o'z «IT olami» ekrani bor (5-bo'lim).
8. **Coin hamyoni.** Har bajarilgan vazifa (ekrandagi topshiriq, to'g'ri javob) bola sarlavhasidagi hamyonga bitta coin belgisini qo'shadi. Son (coin miqdori) YOZILMAYDI — hozir faqat «vazifa soni» (9-bo'lim, ochiq savol). Yakunda: «Bugun N ta vazifa bajardingiz. CoddyCamp o'quvchisi har bajarilgan vazifa uchun coin oladi.»
9. **Musobaqa.** Har darsda bitta musobaqa + viktorina. Natija har bolaning o'z ekranida; ustoz proyektordagi **«Sinf doskasi»**ga (6-bo'lim) eng yaxshi 3 ismni yozadi: «1–3-o'rinlarga sovg'a — ustoz e'lon qiladi». Jonli podium (LMS serveri) ochiq linkda ISHLAMAYDI — matnda «jonli», «hamma ekranida bir vaqtda» deyilmaydi.
10. **Ustoz — haqiqiy odam.** Ekranda ustoz haqida ism/familiya/tajriba YOZILMAYDI (namuna «Alex Johnson» kabi soxta ma'lumot taqiq). Ustoz o'zi gapiradi.
11. **Halollik.** Ko'rsatilgan har AI natijasi — yo haqiqatan brauzerda hisoblangan (1-dars: spam-saralagich, kamera modeli), yo «namuna javob» deb belgilangan. Gemini belgisi faqat Gemini haqiqatan javob bergan joyda (3-darsda ustoz proyektorda ishlatadi). Kod natijalari haqiqiy bajariladi.
12. **Faktlar** — faqat 7-bo'limdagi tekshirilgan gaplar. Yangi fakt kerak bo'lsa — manbasi bilan hisobotda so'raladi, o'ylab topilmaydi. Kafolat so'zlari («albatta ishga kirasiz», «100%») yo'q.
13. **Til:** sodda adabiy o'zbek tili, «siz»; emoji o'quvchi matnida yo'q; o'ylab topilgan ismli qahramon yo'q; misollar Toshkent o'smirining hayotidan (maktab, metro, Telegram, futbol, o'yinlar). Kod nomlari inglizcha. Uzunlik: sarlavha ≤55 belgi, Mentor ≤2 gap. `MATN_KORPUS.md` va `MATN_ETALONI.md` amal qiladi.
14. **O'zbekcha va ruscha** (`tr({ uz, ru })`); ruschasi — o'zbekchasi tasdiqlangach alohida bosqich.
15. **Shaxsiy ma'lumot.** QR/linkga faqat bola yozgan o'yin nomi, sayt matni, sozlamalar tushadi. Ism-familiya maydoni yo'q; sayt matni yoziladigan joyda: «Telefon raqam va manzil yozmang».
16. **Kamera** (1-dars) — suratlar hech qayerga yuborilmaydi, sahifa yopilsa o'chadi. Buni ekranda bir qator bilan aytish.

## 3. Texnik qoidalar

- Ochiq link (Vercel, akkauntsiz). `useLiveSession` jonli rejimi bo'lmaydi — infra skeletda qolishi mumkin (darvozalar uchun), lekin dars uni talab qilmaydi.
- Dars skeleti: Foundation darsidan **`cp`** bilan (`src/0-Modull/…` fayllari o'zgarmaydi). Infra (Stage, Mentor, Zoomable, test, takrorlash oynasi, arena) — namunadan; kontent — MD'dan. Kerak bo'lmagan qism (kartochkalar, nishonlar, uyga vazifa) — darvozalar ruxsat bersa olib tashlanadi, bermasa minimal qoladi (hisobotda yoziladi).
- `KodAsos.jsx` (Foundation) — faqat **import** (`MiniKod`, `oyinHtml`, `oyinKodi`, `kodYurgiz`, `xatoTarjima`…), tahrir YO'Q.
- Umumiy fayllar (`src/qolip`, `src/compilator`, `src/live`, `src/skelet`, `src/0-Modull`) — tahrir YO'Q.
- Darvozalar: `npm run gates -- src/sinov/<fayl>` toza · `npm run lint:jsx` 0 · `npm run lint:til <MD>` 0 error.
- Yig'ish/surat: `feedback/F-1130-01-sinov-darslari/vositalar/dars.mjs` (`build|surat|varaq|hammasi NN [ru]`), og'ir ish faqat `flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3 …`.
- Sifat (DE-227): 1280×800 va 390×844 da har ekran ko'z bilan ko'riladi — kesilgan, ustma-ust, nav ostida qolgan, bo'sh joy yo'q.
- CSS shablon satrida backtik YO'Q, bir qatorli funksiyada `//` izoh YO'Q.

## 4. Ekranlar (konsept — tasdiqlangan; MD shu tartibda)

Har ekran uchun MD'da: sarlavha, Mentor, maket tavsifi, «Harakat → Vizual o'zgarish» qatori, coin beriladigan vazifa (bo'lsa).
`b` — bola o'zi qiladi, `u` — ustoz gapiradi/ko'rsatadi.

### 1-dars «AI'ni o'zim o'rgataman» (15 ekran)
| # | Ekran | Mazmun | daq | |
|---|---|---|---|---|
| 0 | Kirish | Kamera ochiladi (yoki chizish oynasi), bola qo'lini ko'rsatadi. AI: «Bu nima? Bilmayman.» Va'da: 20 daqiqadan keyin taniydi. | 3 | b |
| 1 | Reja | 4 qadam: AI qanday o'rganadi · o'rgatamiz · aldaymiz · AI bilan o'ynaymiz. | 2 | u |
| 2 | AI misoldan o'rganadi | 8 ta Telegram xabarini «spam» va «oddiy» savatiga saralaydi; brauzerdagi haqiqiy so'z-sanagich (naive Bayes) 9-xabarni taxmin qiladi. Bitta xabarni ataylab noto'g'ri saralasa — AI ham adashadi. Xulosa: AI misoldan o'rganadi, misol xato bo'lsa — AI ham xato. | 7 | b |
| 3 | Ma'lumot yig'ish | 3 sinf: Tosh · Qaychi · Qog'oz. Tugmani bosib turadi — kameradan suratlar yig'iladi (har biriga ≥20). Kamera yo'q/ruxsat berilmadi → **chizish rejimi**: doira · uchburchak · yulduz, har biridan ≥6 rasm. | 10 | b |
| 4 | O'rgatish va sinash | «O'rgatish» → jarayon; keyin jonli taxmin foizlari (3 ustun). Topshiriq: 3 ishorani ketma-ket to'g'ri toptirish. | 8 | b |
| 5 | 1-savol | «AI qog'ozni tosh deyapti. Nima qilasiz?» (to'g'ri: qog'oz misollarini ko'paytiraman / turli burchakdan). | 2 | b |
| 6 | AI'ni aldang | 4 sinov kartasi: qo'lni chetga olish · boshqa qo'l · uzoqlashish · kitob ko'rsatish. Har biri: avval taxmin, keyin sinash, natija belgilanadi. Keyin «Hech narsa» sinfi qo'shilib qayta o'rgatiladi — AI bo'sh kadrni endi tanib oladi. | 8 | b |
| 7 | Tosh-qaychi-qog'oz | O'z AI'i bilan kompyuterga qarshi: 3-2-1, AI ishorani o'qiydi, kompyuter tasodifiy, 5 ochkogacha; hisob tablosi. | 10 | b |
| 8 | 2-savol | «AI nega kitobni qog'oz dedi?» (to'g'ri: u faqat 3 narsani biladi, eng o'xshashini tanlaydi). | 2 | b |
| 9 | CoddyCamp | `CoddyCampBlok` (6-bo'lim), suratlar to'plami — hakaton. | 8 | u |
| 10 | AI qayerda yashaydi? | Telefon maketi, 6 ilova belgisi. Bola bosadi → ilova ichida AI nima qilishi (7-bo'lim ro'yxati). Keyin `MaoshTaxmin`. | 8 | b |
| 11 | Kurs yo'li | `KursYoli` (6-bo'lim). | 5 | u |
| 12 | Viktorina | Arena, 12 qisqa savol (A·B·C·D 3/3/3/3), faqat shu dars bo'yicha; keyin `SinfDoskasi`. | 8 | b |
| 13 | «Mening AI'im» kartasi | Sinflar, surat soni, eng qiyin ishora, sana; «Rasm qilib saqlash» (PNG yuklab olish). | 5 | b |
| 14 | Yakun | `SinovYakun`: bugun nima qildim (3 qator), vazifalar soni, boshqa 2 sinov darsi, kursga yozilish. | 4 | u |

Texnika: TensorFlow.js + MobileNet (tasvir belgilari) + KNN (CDN, versiya qotirilgan; kichik model `mobilenet v1 0.25` yoki `v2 0.5` — tez yuklanadi). Model yuklanmasa (internet yo'q) — avtomatik chizish rejimi (o'z kichik KNN'i, kutubxonasiz). Kamera so'rovi bola bosgan tugmadan keyin. Kamera ruxsatini ustoz beradi — ekranda shu haqda bir qator.

### 2-dars «O'yinimni o'zim o'zgartiraman» (15 ekran)
| # | Ekran | Mazmun | daq | |
|---|---|---|---|---|
| 0 | Kirish | «Tanga ovchisi» darhol o'ynaladi (`oyinHtml`), ochko ko'rinadi. «Bu o'yin — 450 qator kod. Bugun u sizniki bo'ladi.» (son — haqiqiy fayldan) | 4 | b |
| 1 | Reja | 4 qadam: sozlamalar · buzib ko'ramiz · rekord · uyga olib ketamiz. | 2 | u |
| 2 | Birinchi o'zgarish | Kodda sakrash kuchi `jumpPower = 13`: qaysi son ikki barobar baland sakratadi (15 · 18 ✔ · 26 — 26 to'rt barobar, ekrandan chiqib ketadi). Xulosa: kod — kompyuterga buyruqlar ro'yxati. | 6 | b |
| 3 | Sozlamalar ovchisi | 5 sozlama: o'yin nomi · qahramon rangi · tezlik · sakrash · tanga qiymati. Har biri: kodda qatorni bosib topadi → qiymatni o'zgartiradi → o'yinda darhol ko'radi. | 14 | b |
| 4 | 1-savol | «Qaysi qator qahramonni tezlashtiradi?» (variantlar — 4 ta haqiqiy kod qatori). | 2 | b |
| 5 | Buzib ko'ramiz | 4 g'alati o'zgarish: tortishish 0 · tezlik −4 · ulkan qahramon · 100 jon: avval taxmin, keyin ishga tushirish. Xulosa: kompyuter aytilganini aniq bajaradi. | 8 | b |
| 6 | Rekord | O'z o'yinida 2 urinish, eng yaxshi natija saqlanadi; `SinfDoskasi`. | 12 | b |
| 7 | 2-savol | «Tanga qiymati 0 bo'lsa nima bo'ladi?» | 2 | b |
| 8 | CoddyCamp | `CoddyCampBlok`, suratlar — tadbirlar. | 8 | u |
| 9 | O'yin sanoati | «Bu o'yinni nechta odam yasagan?» — 3 karta (7-bo'lim), taxmin → javob; o'yin yasaladigan vositalar (Unity, Roblox Studio); `MaoshTaxmin`. | 8 | b |
| 10 | Hakaton va tadbirlar | Hakaton, musobaqalar, bitiruv — suratlar galereyasi (`Tadbirlar`). | 4 | u |
| 11 | Kurs yo'li | `KursYoli` + «Foundation'da shu o'yinning har qatorini tushunasiz». | 4 | u |
| 12 | Viktorina | Arena 12 savol + `SinfDoskasi`. | 7 | b |
| 13 | O'yinim telefonda | `QrKod` + link (o'yin nomi va 5 sozlama linkda); telefonda ochiladigan sahifa — 6-bo'lim «Ko'rish sahifalari». | 6 | b |
| 14 | Yakun | `SinovYakun`. | 3 | u |

### 3-dars «AI bilan 20 daqiqada saytim» (14 ekran)
| # | Ekran | Mazmun | daq | |
|---|---|---|---|---|
| 0 | Kirish | Ustoz proyektorda Gemini'ga bitta gap yozadi (ekranda o'sha prompt), bolaning ekranida — tayyor namuna sayt (telefon ichida) «namuna» belgisi bilan. «Bugun siz ham o'zingiznikini qilasiz.» | 5 | u |
| 1 | Reja | 4 qadam: g'oya · prompt · sayt · telefonda. | 2 | u |
| 2 | G'oya | 5 mavzudan biri: futbol jamoasi · sevimli o'yin klubi · kichik biznes (masalan, uy qurilishi pishiriqlar) · musiqa guruhi · sinfimiz. 3 savol: nomi · kim uchun · asosiy rang. | 7 | b |
| 3 | Noaniq va aniq prompt | «Sayt qil» va to'liq prompt yonma-yon; bola qism qo'shadi (kim uchun · nima · qanday ko'rinishda · bo'limlar) — har qism namuna natijani darhol o'zgartiradi («namuna javob» belgisi). | 8 | b |
| 4 | 1-savol | «Qaysi prompt yaxshiroq sayt beradi va nega?» | 2 | b |
| 5 | O'z promptim | Tanlovlaridan prompt yig'iladi + «Nusxalash». Ustoz 2 ta promptni proyektorda Gemini'ga beradi. | 6 | b |
| 6 | Saytim | Sayt qolipi kodi (HTML/CSS, bola tanlovlari bilan to'ldirilgan) + 4 topshiriq: sarlavha · rang · tugma matni · rasm (galereyadan). O'ngda telefon ko'rinishi darhol yangilanadi. Qolip ekanligi halol yoziladi. | 18 | b |
| 7 | 2-savol | «Tugma rangi qaysi qatorda?» | 2 | b |
| 8 | Saytim telefonda | `QrKod` + link. | 6 | b |
| 9 | CoddyCamp | `CoddyCampBlok`, suratlar — bitiruv va ochiq eshiklar. | 8 | u |
| 10 | Kremniy vodiysi | Xarita (butun AQSH sxemasi — Facebook sharqiy qirg'oqda) + 3 kompaniya kartasi (7-bo'lim): bosadi → qayerda, qachon, qanday boshlangan. «Startap nima» — bir gap. `MaoshTaxmin`. | 8 | b |
| 11 | Demo Day va kurs yo'li | `KursYoli`, Demo Day urg'usi. | 5 | u |
| 12 | Eng yaxshi sayt va viktorina | Ustoz 3 saytni proyektorda ko'rsatadi, sinf qo'l ko'tarib ovoz beradi; arena 12 savol; `SinfDoskasi`. | 9 | b |
| 13 | Yakun | `SinovYakun`. | 4 | u |

## 5. «IT olami» ekranlari — mazmun manbai (7-bo'lim faktlari bilan)

- **1-dars:** telefon maketi (haqiqiy telefon: ramka, holat qatori, ilova to'ri). 6 belgi: Kamera (yuzni topadi, portret rejimida fonni xiralashtiradi) · Yuz bilan qulf (yuzingizni taniydi) · Tarjimon (matnni boshqa tilga o'giradi, kameradagi yozuvni ham) · Video tavsiyalari (siz ko'rgan videolarga qarab keyingisini tanlaydi) · Pochta (spam xatlarni ajratadi) · Klaviatura (keyingi so'zni taklif qiladi). Brend nomi ilova belgisida YOZILMAYDI (umumiy nom: «Kamera», «Tarjimon», «Video»…).
- **2-dars:** 3 karta — Flappy Bird · Minecraft · GTA V (7-bo'lim). Vositalar: Unity (ko'p mobil o'yinlar), Roblox Studio (Roblox ichidagi o'yinlar, 13+ yoshdagilar ham yasaydi).
- **3-dars:** Apple · Google · Facebook (7-bo'lim). Startap: «kichik jamoa yangi muammoga yechim topib, tez o'sishga harakat qiladigan loyiha».

## 6. Umumiy komponentlar — `src/sinov/SinovAsos.jsx`

Bitta agent quradi, keyin QOTIRILADI (dars agentlari faqat import qiladi). Har komponent `til` (uz/ru) oladi; ranglar `T` tokenlari yoki komponent ichidagi izohli konstanta.

- **`CoinHamyon`** — sarlavhadagi kichik hamyon: coin belgilari soni (`vazifalar`), yangi coin qo'shilganda qisqa animatsiya (reduced-motion — animatsiyasiz). `useCoin(lessonId)` hook: `{ soni, qosh(vazifaId) }` — bir vazifa bir marta sanaladi, localStorage `ccSinovCoin:<lessonId>`.
- **`CoddyCampBlok`** — bitta ekran ichida 4 bo'lak (yorliqlar yoki ketma-ket kartalar), har biri bosiladi:
  1. **Ustozingiz bilan tanishing** — 3 savol kartasi: «Qayerda ishlaysiz yoki o'qiysiz?» · «O'zingiz yasagan eng qiziq narsa nima?» · «Nega IT'ni tanladingiz?». Izoh: «Ustoz javob beradi. Siz ham bitta savol bering.» Ustoz haqida hech qanday ism/fakt yozilmaydi.
  2. **CoddyCamp'da dars qanday o'tadi** — 3 karta: «Har dars savol bilan boshlanadi va qo'lingizdagi tayyor ish bilan tugaydi» · «Tugmalarni o'zingiz bosasiz, kodni o'zingiz yozasiz — ustoz yoningizda» · «Dars oxirida musobaqa: eng yaxshi natijalar sinf doskasiga yoziladi». Kurs: haftasiga 3 dars.
  3. **Coin do'koni** — 4 sovg'a kartasi (`rasm/sovga-*.jpg`, narxlari 0-bo'limdagidek). Bosilgan sovg'a: «Bu sovg'a uchun 500 000 coin kerak.» Ostida: «Coin — CoddyCamp'ning mukofot tangasi. Coin vazifalarni bajarib yig'iladi, eng faol o'quvchilar ko'proq oladi. Sovg'alar «Ochiq eshiklar kuni»da topshiriladi.» + bolaning bugungi hamyoni: «Bugun siz N ta vazifa bajardingiz.» (son coin emas — 2-bo'lim 8-band).
  4. **Tadbirlar** — `Tadbirlar` galereyasi (dars bo'yicha surat to'plami: 1 — hakaton, 2 — tadbirlar va musobaqa, 3 — bitiruv va ochiq eshiklar), yozuvlar: «Faqat dars emas: haftada 3 xil tadbir» · «INHA universitetida o'tkazilgan Kids Hackathon'da 100 dan ortiq o'quvchimiz qatnashgan» · «Bitiruv kechasi: sertifikat topshiriladi» · «Tadbirlarda yangi do'stlar orttirasiz». Surat bosilsa — kattalashadi (yopish — tugma, Esc, fon).
- **`Tadbirlar`** (`toplam`: 'hakaton' | 'tadbir' | 'bitiruv') — galereya alohida ham ishlatiladi (2-dars 10-ekran).
- **`KursYoli`** — yo'l xaritasi (bosiladigan bekatlar): **Foundation** (1,5 oy: kod asoslari, AI bilan o'yin, birinchi Demo Day) → **Sayt va JavaScript** (HTML-CSS, JavaScript; portfolio-sayt) → **React va backend** (ilova, server, ma'lumotlar bazasi) → **Botlar va mobil ilova** (Telegram-bot, AI-agent, React Native) → **O'z startapi** (real foydalanuvchilar, to'lov, o'sish) → **Bitiruv himoyasi** (investor va tadbirkorlar oldida). Pastda: «14 modul · taxminan 16,5 oy · haftasiga 3 dars · yo'lda 8 ta Demo Day». Bekat bosilsa — 1 gaplik izoh.
- **`MaoshTaxmin`** — «Toshkentda junior dasturchi oyiga qancha topadi?» slider ($0–3000) → «Tekshirish» → haqiqiy oraliq ($400–700) ko'rinadi, keyin to'liq jadval (O'zbekiston va AQSH, 3 daraja) + «taxminan, CoddyCamp ma'lumoti» belgisi. Daraja izohlari 7-bo'limdan.
- **`SinfDoskasi`** — proyektor uchun: 3 qator (o'rin · ism · natija), ustoz yozadi (maydon — «Ism», «Natija»), podium ko'rinishi; ostida «1–3-o'rinlarga sovg'a — ustoz e'lon qiladi». localStorage, «Tozalash» tugmasi.
- **`QrKod`** + **`havolaYasa(sahifa, data)` / `havolaOqi()`** — QR generator (Foundation `DemoDayLesson.jsx` dagi `qrMatritsa`/`QrKod` dan nusxa — o'sha faylga tegilmaydi); ma'lumot JSON → base64url → `#` dan keyin (serverga bormaydi). Asos manzil — `SAYT_MANZIL = 'https://coddycamp-sinov.vercel.app'`. Link uzunligi chegarasi (QR o'qiladigan) — sinov bilan.
- **`SinovYakun`** — yakun ekrani: «Bugun nima qildim» (3 qator — dars beradi), «Bugun N ta vazifa bajardingiz…», boshqa 2 sinov darsi kartasi (nom + 1 gap), «Kursga yozilish uchun ustozga ayting», «Ota-onangizga ko'rsating».
- **`sinovAsosCss(T)`**, `RASM` (import xaritasi), `SOVGALAR`, `MAOSH`, `KOMPANIYALAR`, `OYINLAR` (7-bo'lim ma'lumotlari — bitta joyda).
- **Ko'rish sahifalari** (`src/sinov/korish/`): `oyin.html` (linkdagi sozlamalar bilan «Tanga ovchisi»), `sayt.html` (linkdagi matn/rang/rasm bilan sayt qolipi). Ularni 2- va 3-dars agentlari yozadi (o'z darsi bilan bir xil qolip), `SinovAsos` faqat link formatini beradi.

## 7. Faktlar (faqat shular)

- **CoddyCamp (eski slaydlar, Figma):** haftada 3 xil tadbir · INHA universitetida o'tkazilgan Kids Hackathon'da 100 dan ortiq o'quvchi qatnashgan · o'quvchilar yirik musobaqalarda qatnashadi · bitiruv kechalari (sertifikat) · eng faol o'quvchilarga coin · coin to'plab sovg'a olinadi · «Ochiq eshiklar kuni». Kurs dasturi (`CoddyCamp_Senior_2026_v9_14modul .html`): 14 modul, ≈16,5 oy, haftasiga 3 dars, 8 Demo Day, 13–17 yosh.
- **Maoshlar (Figma, «taxminan», oyiga):** O'zbekiston — Junior $400–700 · Middle $800–2500 · Senior $2500–6000. AQSH — Junior $5000–14000 · Middle $8000–17000 · Senior $25000–64000. Darajalar: Junior — dasturlash tilini yaxshi bilmaydi, 1–2 ta qilgan ishi bor · Middle — 1 yildan ortiq ishlagan, tilni yaxshi biladi, portfoliosida ishlari ko'p · Senior — ish tajribasi 3 yildan ortiq · Team Lead — jamoa boshlig'i.
- **O'yinlar:** Flappy Bird — 2013, Vetnamlik dasturchi Dong Nguyen yolg'iz yasagan (bir necha kunda) · Minecraft — 2009, Markus Persson yolg'iz boshlagan, keyin Mojang kompaniyasi · GTA V — 2013, Rockstar Games, ustida 1000 dan ortiq odam ishlagan.
- **Kompaniyalar:** Apple — 1976, Kaliforniya, Stiv Jobs oilasining garaji (Stiv Jobs va Stiv Voznyak) · Google — 1998, Kaliforniya, Menlo-Park'dagi ijaraga olingan garaj (Larri Peyj va Sergey Brin, Stenford talabalari) · Facebook — 2004, Garvard universiteti talabalar yotoqxonasi (Mark Sukerberg).
- **AI misollari** (5-bo'lim ro'yxati) — umumiy, brendsiz.
- Eski slayddagi «Apple AQSH hukumatidan ko'proq pulga ega» kabi eskirgan gaplar ISHLATILMAYDI.

## 8. Rasmlar — `src/sinov/rasm/` (Figma, foydalanuvchi ruxsati bilan)

`hakaton-01…12.jpg` (INHA Kids Hackathon) · `musobaqa-1…4.jpg` · `tadbir-1…5.jpg` · `bitiruv-1…5.jpg` · `ochiq-eshik.jpg` · `sovga-macbook.jpg`, `sovga-iphone.jpg`, `sovga-matepad.jpg`, `sovga-lenovo.jpg` (narx yorlig'i rasmning o'zida) · `coin.png`. Asl slaydlar: `feedback/F-1130-01-sinov-darslari/rasm/figma-asl/`.
Rasm — dars bundle'iga (`esbuild` dataurl). Og'irligi: har biri ≤ 120 KB.

## 9. Ochiq savollar (foydalanuvchiga — ish oxirida bitta sahifada)

- Q1: bitta vazifa uchun necha coin beriladi? Sinov darsida yig'ilgan coin bolaga haqiqatan beriladimi? (Hozir: faqat vazifa soni.)
- Q3: MobileNet model fayllari maktab tarmog'ida ochilmasa — QA saytiga qo'yamizmi (≈2–5 MB)?
- Q2: «Sinf doskasi» sovg'asi — nima (aniq nom) yoki «ustoz e'lon qiladi» qoladimi?
