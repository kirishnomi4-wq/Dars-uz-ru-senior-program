# F-1201-20 · PM mentor kursi — ish rejasi (maqsad · resurslar · reja)

> **Holat (2026-12-01 22:30): TASDIQ KUTILMOQDA.** Foydalanuvchi (01.12 ~22:20): «hozir sen to'liq resurs, maqsad, reja — barchasini tayyorlab menga ber, men tasdiqlasam o'zing ishni boshlaysan».
> **Sahifa (foydalanuvchi shuni o'qiydi):** https://claude.ai/artifact/DehvHEnGFccKCcThFHfqyK — nusxasi `reja-sahifa/ish-rejasi.html` (shu fayl sahifaning qisqa yozuvi; farq chiqsa — sahifa to'g'ri).
> **Kutilayotgan javob:** «Tasdiqlayman, A» (avval namuna dars, agentlarga ruxsat) · «Tasdiqlayman, B» (11 dars birdan) · yoki o'zgartirish. Javobgacha dars matni ham, kod ham yozilmaydi.

## 1. Maqsad
- 11 ta ovozli mentor darsi (mahsulot menejmenti), mentor yolg'iz o'tadi; 6-darsdan keyin oraliq imtihon; oxirida jonli ichki Demo Day.
- Auditoriya: hamma mentorlar, PM'ni umuman bilmaydigan ham («0 mentorlarga ham tushunarli»).
- Har dars oxirida mentor: mavzuni biladi (o'z-sinov 8 dan ≥ 6) · o'z qo'li bilan qilgan (amaliyot isboti + mahsulot kartasi) · mos o'quvchi darslarini o'tishni biladi · sinf savollariga tayyor.
- Kurs oxirida: mentorning o'z mini-mahsuloti kartasi (`mahsulot.md`, GitHub) va 3 daqiqalik pitch.
- Sifat talabi: «qiziq, rasmli, zo'rroq» (mentor fidbeki: texnik darslar «vizualga qaramagan, qiziqarsiz»).
- **Dars «tayyor»:** matn foydalanuvchi tasdig'idan o'tgan · UZ + RU, ovoz bilan, ko'rik saytida · muqovadan oxirigacha avtomatik to'liq o'tish xatosiz, 1280×720 da har qadam sig'adi · har raqam manbali, o'ylab topilgan misol «shartli» · foydalanuvchi saytda ko'rib «bo'ldi» degan · LMS va commit — faqat buyruq bilan.

## 2. Resurslar
| Resurs | Tayyor | Yo'q (shu ishda qilinadi) |
|---|---|---|
| Manba kurs («PM для менторов», 6 dars + imtihon, RU) | 1–5-dars slaydma-slayd o'qildi; nusxa `manba/*.html`, matn `manba/matn/*.txt` (`dev/html2txt.py`) | 6-dars (Pitch) nusxasi — ochiq sahifadan qayta olinadi; ichki raqamlar slaydi va imtihon kaliti darsga chiqmaydi |
| Qonun `MENTOR_DARS_ETALON.md` (M1–M61) | to'liq o'qildi | PM atamalari lug'ati (mentor so'zi · o'quvchi darsi so'zi · ovozda) |
| Dvigatel `src/mentor-kurs/parts/01–02` | `Lesson`, `MCRetry` (above/after/demak), `LineCheck`, `Practice` (isbot), yakuniy sinov, `useMentorSave`, RU mexanizmi | 7 sahna: suhbat · doska · matritsa/kalkulyator · hujjat · grafik · vaqt tasmasi · ekran ramkasi — yangi umumiy bo'lakda (`parts/02p-pm.jsx`), `01–02` ga tegilmaydi |
| O'quvchi darslari (App.jsx) | 11 darsning har biriga mos darslar tanlangan; CustDev uchun m5-08, m7-02, m9-03 ochildi | qolgan darslar uchun — har dars yozilganda |
| Vositalar `feedback/F-1029-02-mentor-kurs/dev/` | generator, `yig.sh`, til tekshiruvi, `sahna-olchov`/`sahna-qadam`, e2e, ovoz, `vercel-deploy.sh` | PM darslari uchun generator nusxasi; `yig.sh` va `src/mentor-kurs/dev/main.jsx` ga yangi qatorlar |
| Reja | 11 dars rejasi + 12 chizma (https://claude.ai/artifact/2qyw8KjerteCsRWLjQLNTL), `00-REJA.md` | — |

**CustDev bo'yicha o'quvchi darslari so'zlari (mentor darsida aynan):** «voqea savoli» (bo'lib o'tgan ishni so'raydi) · «bo'sh savol» (javobidan bo'lib o'tgan ish bilinmaydi) · javob turlari: voqea · va'da · baho/maqtov · «javob savolda» · fikr · «yozuv» = to'ldirilgan shablon (4 qator: Kim bilan · Oxirgi marta nima bo'ldi · O'shanda nima qildi · Nima qiyin bo'ldi) · «harakat belgisi» (m9-03) · «Custdev (customer development)» · o'quvchi darslarida «og'riq» emas, «muammo» (GATE M savoli: mentor darsida «og'riq» + sinfga tayyorgarlikda «o'quvchi darsida — muammo»).

## 3. Qarorlar (01.12 22:00) — `DAVOM.md` 7-bo'lim
1A bo'linish · 2A mexanizm chizmasi · 3A haqiqiy iqtiboslar · 4A Demo Day bo'ladi · 5A namuna dars — CustDev · hamma mentorlar, 0 dan · muddat «bugun–ertaga, to'xtamasdan, mehr bilan» · ichki raqamlar kiritilmaydi.

## 4. Namuna dars «CustDev» skeleti (20 ekran, ovoz ≈ 25 daq, jami ≈ 1 soat)
| # | Ekran | Turi | Mentor nima qiladi |
|---|---|---|---|
| 1 | Kirish: suhbatni qaysi savoldan boshlaysiz? | Lesson + `ask` | uch savoldan birini tanlaydi |
| 2 | Bitta odam, ikki suhbat | Lesson (M39; darsning rasmi: savol → javob turi → yozuv) | maqtov va fakt farqini rasmda ko'radi |
| 3 | Odam nega maqtaydi; maqtovga qurilgan mahsulot | Lesson | «The Mom Test» misoli; yopilgan startaplar raqami (manba, yil) |
| 4 | Uch qoida | Lesson | rasmda uch darvoza |
| 5 | Tekshiruv 1: bu savolga qanday javob keladi | MCRetry | — |
| 6 | To'rt bo'sh savol va to'rt ishchi savol | Lesson | har savol rasmdan o'tadi |
| 7 | Besh savol — har intervyuning tayanchi | Lesson | yozuv varag'i to'ladi |
| 8 | Tekshiruv 2: rejadagi qaysi savol bo'sh | satr bosiladi | tuzatilgan savolga almashadi |
| 9 | «Nega?» zanjiri | Lesson | uchinchi «nega?»da haqiqiy og'riq |
| 10 | Pauza, so'zma-so'z yozuv, intervyuni buzadigan to'rt odat | Lesson | muloyim «ha» = «yo'q» |
| 11 | Amaliyot 1 · intervyu trenajyori | yangi sahna (suhbat) | har qadamda savol tanlaydi; yozuvda 5 fakt |
| 12 | Xato qilib ko'ramiz: g'oyani aytib qo'yamiz | Lesson + `act` (M52) | o'zi bosadi → yozuvda 0 fakt → tuzatish (M3) |
| 13 | Tekshiruv 3: yozuvdagi to'rt bo'sh savol | yangi: hammasini topish | qizildan yashilga |
| 14 | AI yozgan savollar: ikki topshiriq, ikki natija | Lesson (M56) | haqiqiy AI |
| 15 | Tekshiruv 4: AI ro'yxatidagi bo'sh savol | satr bosiladi (M59) | AI'ning haqiqiy satri |
| 16 | Amaliyot 2 · o'z intervyu rejangiz | Practice | isbot — birinchi savol matni (qolip tekshiruvi) |
| 17 | Sinfga tayyorgarlik: uch o'quvchi darsi | Lesson | xarita va so'zlar |
| 18 | Sinfga tayyorgarlik: xatolar va savollar | Lesson | tayyor javoblar |
| 19 | O'z-sinov: 8 savol | sinov | o'tish 6 |
| 20 | Yakun | yakun | uyga vazifa: 3 haqiqiy intervyu, har biridan 3 so'zma-so'z gap; faqat GitHub linki |

**Texnik eslatmalar (kod bosqichi uchun):** `LineCheck` `CodePanel` ustida (qora kod paneli) va birinchi to'g'ri satrda yopiladi → suhbat/hujjat ko'rinishi va «to'rttasini top» uchun `02p-pm.jsx` da alohida komponent; `MCRetry` va `Practice` o'zgarishsiz yaraydi; `act` segmenti sahnadan `answerAsk(seg.id, 0)` bilan. AI bloki: 1-topshiriq oddiy gap («g'oyam bor … intervyuga savollar yoz»), 2-topshiriq uch qoida bilan; natija `manba/custdev-ai/`.

## 5. Ish bosqichlari
1. **Poydevor:** `02-LUGAT.md` · `03-MISOL-IP.md` («Haftalik hisobot» pasporti) · `04-manba-xarita.md` · yangi sahnalar namunasi (`parts/02p-pm.jsx` + demo).
2. **Namuna dars «CustDev»:** `10-CustDev-PRD.md` → `11-CustDev-mentor-v1.md` → **[GATE M]** → AI yurgizish → kod (`src/mentor-kurs/pm03/parts/`) → darvozalar → ko'rik sayti (ovoz) → so'zma-so'z ko'rik → tuzatish → yangi M-qonunlar → RU.
3. **Qolgan 10 dars:** MD → GATE M → kod → darvozalar → sayt (kod — namuna dars ko'rigidan keyin).
4. **Kurs darajasi:** imtihon joyi · Demo Day varag'i · LMS paketi (G retsepti).

## 6. Jadval (A varianti — tavsiya)
| Qachon | Nima | Foydalanuvchidan |
|---|---|---|
| 01.12 tun | poydevor · CustDev matni · sahnalar namunasi (boshlanishi) | mentorlarga xabar yuborish |
| 02.12 ertalab | — | CustDev matnini tasdiqlash (20–30 daq) |
| 02.12 kun | CustDev kodi, ovoz, sayt · parallel: qolgan 10 dars matni | matnlarni navbat bilan tasdiqlash |
| 02.12 kech | **namuna dars saytda + 10 dars matni o'qishga tayyor** | namuna darsni saytda ko'rish (~1 soat) |
| 03–05.12 | qolgan 10 dars kodi (kuniga 3–4) | ko'rik |
| 06.12 | RU, ovoz, LMS paketi | LMS buyrug'i |

**B varianti:** 11 dars birinchi versiyada 02.12 kechgacha; narxi — namuna dars ko'rigidan keyingi har tuzatish 11 darsga qayta yoziladi (texnik kursda shunday bo'lgan), ekran tekshiruvi/ovoz/RU ulgurmaydi.
**Halol cheklov:** 11 darsni ertagacha to'liq sifatda tugatib bo'lmaydi (texnik kursning 12 darsi bir oy olgan).

## 7. Foydalanuvchidan kerak
1. Rejani tasdiqlash, A yoki B.
2. Agentlarga ruxsat: (1) har dars AI bloki — 2 kichik agent, faqat topshiriq matni, loyiha fayllariga tegmaydi; (2) 10 dars matni — bir vaqtda 5 tagacha, faqat shu papkaga yozadi; (3) kod — bir vaqtda 3 tagacha, har biri bitta dars papkasida. Ruxsat bo'lmasa — hammasi ketma-ket, jadval ~2 barobar uzayadi.
3. 3–5 mentordan haqiqiy javob (xabar matni — sahifada va pastda).
4. Har dars matnini tasdiqlash (11 × 20–30 daq) · namuna darsni saytda ko'rish.
5. Commit, push, LMS — buyruq bilan.

**Mentorlarga xabar (g'oya aytilmaydi — dars o'rgatadigan qoida):**
> Assalomu alaykum. Mentorlar uchun yangi dars tayyorlayapmiz va sizning haqiqiy tajribangiz kerak. Beshta savol bor. Javobni ovozli xabar yoki matn bilan yuborsangiz bo'ladi. To'g'ri yoki noto'g'ri javob yo'q: qanday bo'lgan bo'lsa, shunday ayting.
> 1. Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'lganini aytib bering.
> 2. O'shanda eng qiyin yoki eng yoqimsiz joyi nima bo'ldi?
> 3. Nega bu qiyin edi? Shu sababli nima bo'ldi?
> 4. Buni yengillashtirish uchun nima qilib ko'rgansiz?
> 5. O'sha usullarning nimasi to'g'ri kelmadi?
> Ismingiz darsda yozilmaydi.

Javoblar `manba/intervyu/` ga saqlanadi (git'ga kirmaydi); darsda ismsiz («mentor, N yil»).

## 8. Xavflar
- Javoblar kechiksa — manbadagi misol «namuna» belgisi bilan, kelgach almashtiriladi; og'riq tasdiqlanmasa — misol-ip javoblarga qarab tuzatiladi va foydalanuvchiga aytiladi.
- AI xato qilmasa — darsda shunday aytiladi (M56-3).
- Yangi sahna 1280×720 ga sig'masa — joylashuv o'zgaradi, matn emas (M61).
- Namuna dars — rejadagi 3-dars; 1–2-darslarga faqat qisqa ishora, ular yozilganda moslanadi.
- Erkin matnni dars ichida AI bilan baholab bo'lmaydi (SDK: faqat `react`, `@lesson/runtime`) → isbot son yoki qolip.
- CB Insights raqami tekshirilmagan — matn yozilganda asl manbadan (yil, foiz); topilmasa raqam yozilmaydi.
- 6-manba dars sahifasi yopilishi mumkin — birinchi navbatda nusxa olinadi.
- Repo'da boshqa seanslarning ~500 commit qilinmagan o'zgarishi — faqat o'z fayllari, commit faqat buyruq bilan (pathspec).
