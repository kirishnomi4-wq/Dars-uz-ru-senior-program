# F-1201-20 · PM mentor lug'ati (poydevor 1b) — v1, 02.12

> **Nima uchun:** 11 darsda bitta ma'noga bitta so'z (xotira `sinonim-taqiq`). Mentor darsidagi so'z ↔ o'quvchi darsidagi so'z ↔ ovozdagi aytilishi. Sinfga tayyorgarlik ekranlari shu jadvaldan oladi.
> **Qoida manbalari:** `MENTOR_DARS_ETALON.md` M9 (atama inglizcha + qavsda izoh, adabiy «siz»), M21/M49 (ovozda belgi va raqam so'z bilan), M32 (to'liq gap; «jim», «ko'prik», «bu kursda» taqiq), `MATN_ETALONI.md` lug'ati, o'quvchi darslari (grep, 02.12).
> **Holat:** CustDev uchun kerakli qatorlar to'liq; qolgan darslarniki — qoralama (★ — har dars MD'sida tasdiqlanadi). **GATE M savoli** belgisi — foydalanuvchi qaroriga.

## 1. Umumiy (butun kurs)

| Mentor darsida | Birinchi uchraganda izoh | O'quvchi darsida | Ovozda | Izoh |
|---|---|---|---|---|
| mahsulot | odam muammosini hal qiladigan va undan foydalanib turiladigan narsa (bot, sayt, ilova, xizmat) | mahsulot | mahsulot | «loyiha» — bir marta topshiriladigan ish (1-dars) |
| **og'riq** (pain) | odamga haqiqatan vaqt, pul yoki asab yo'qotadigan muammo; u buni hozir ham qandaydir yo'l bilan hal qilishga urinadi | **muammo** | og'riq | **Qaror 02.12 01:06: «og'riq» (tavsiya).** O'quvchi darslarida «og'riq» yo'q (grep: m5-08, m7-02, m9-03 — «muammo»). Manba «боль». Taklif: mentor darsida «og'riq», sinfga tayyorgarlikda «o'quvchi darsida — muammo» |
| foydalanuvchi | mahsulotdan foydalanadigan odam | foydalanuvchi | foydalanuvchi | to'lovchi bilan farqi — 10-dars ★ |
| gipoteza | tekshirilmagan taxmin; tekshirilguncha «bilamiz» deyilmaydi | taxmin / gipoteza ★ | gipoteza | 2-dars ★ |
| PM (product manager) | mahsulot menejeri: NIMA va NEGA qurilishini hal qiladi | — | pi-em / mahsulot menejeri | ovozda «PM» harflab: «pi em» ★ |
| AI Startup kursi | o'quvchilar o'tadigan kurs | — | AI Startup kursi | M32: «bu kursda» taqiq |

## 2. CustDev darsi

| Mentor darsida | Birinchi uchraganda izoh | O'quvchi darsida | Ovozda | Manba (o'quvchi darsi / manba) |
|---|---|---|---|---|
| **CustDev** (customer development) | mahsulotni qurishdan oldin bo'lajak foydalanuvchi bilan gaplashib, og'riq haqiqiymi — tekshirish | «Custdev (customer development)» | kastdev | m7-02; manba «CustDev» |
| intervyu | bitta odam bilan 15–30 daqiqalik suhbat: siz so'raysiz, u o'z hayotidan aytadi | intervyu · suhbat | intervyu | m7-02, m5-08 («suhbat») |
| suhbatdosh | intervyu berayotgan odam | odam · suhbatdosh | suhbatdosh | — |
| **voqea savoli** | bo'lib o'tgan ishni so'raydigan savol; javobida kun va qilingan ish bo'ladi | voqea savoli | voqea savoli | m7-02 RECAPS 3 (aynan) |
| **bo'sh savol** | javobidan bo'lib o'tgan ish bilinmaydigan savol: g'oya haqida, kelajak haqida, narx taxmini, javobi ichida turgan savol | bo'sh savol | bo'sh savol | m7-02, m9-03. Manba «запрещённые вопросы» → mentor darsida ham **bo'sh savol** (bitta so'z; «taqiqlangan savol» ishlatilmaydi) |
| ishchi savol | — | — | — | ❌ ishlatilmaydi → **voqea savoli** (sinonim taqiq) |
| **maqtov** | g'oyaga aytilgan yoqimli gap («zo'r g'oya!»); rost his, lekin fakt emas | maqtov · baho | maqtov | m7-02 RECAPS 7 «maqtadi»; «xushomad» ❌ (reja sahifasida edi) |
| **va'da** | kelajak haqidagi javob («ishlatardim», «sotib olardim») | va'da | va'da | m7-02 RECAPS 3 |
| **taxmin** | «qancha to'lardingiz?» kabi savolga o'ylab aytilgan son | — | taxmin | manba «гадание» |
| **«javob savolda»** | savol javobni o'zi aytib qo'ygan («…, to'g'rimi?»): odam shunchaki «ha» deydi | javob savolda | javob savolda | m7-02, m5-08, m9-03 (aynan) |
| **fakt** | suhbatdosh hayotida bo'lib o'tgan, kun va ish bilan aytilgan voqea | voqea | fakt | **Qaror 02.12 01:06: «fakt» (tavsiya)** — mentor darsida «fakt» (manba «факт»), o'quvchi darsida «voqea» — rasmda «fakt (voqea)» |
| **yozuv** | intervyudan keyin to'ldirilgan varaq: har savolga suhbatdosh aytgan gap so'zma-so'z | yozuv (4 qatorli shablon, m7-02) · varaq (m5-08) | yozuv | m7-02: Kim bilan · Oxirgi marta nima bo'ldi · O'shanda nima qildi · Nima qiyin bo'ldi |
| so'zma-so'z (iqtibos) | suhbatdosh qanday aytgan bo'lsa, shunday yozilgan gap, qo'shtirnoqda | «u aytganidek» | so'zma-so'z | m7-02 HW_QADAM; manba «дословно» |
| **besh savol** | har intervyuning tayanchi (manba «шпаргалка») | shablondagi savollar | besh savol | «shpargalka» ❌ — o'zbek o'quvchiga «shpargalka» = imtihon kirdikori |
| **«nega?» zanjiri** | javobdan keyin xotirjam «nega?» deb so'rash, 3–5 marta; haqiqiy og'riq odatda uchinchisida chiqadi | — | «nega» zanjiri | manba «Боль лежит на третьем «почему»» |
| pauza | savoldan keyin 3 soniya gapirmay kutish — odam o'zi davom etadi | — | pauza | M32: «jim» so'zi ovozda ❌ → «gapirmay kutish», «pauza» |
| harakat belgisi | intervyu oxirida odam so'z bilan emas, ish bilan ko'rsatgan qiziqish (masalan, sinab ko'rishga kun belgiladi) | harakat belgisi | harakat belgisi | m9-03 (aynan); CustDev darsida faqat sinfga tayyorgarlikda |
| «The Mom Test» | Rob Fitzpatrick kitobi, 2013; ruschasi «Спроси маму» | «The Mom Test» (m7-02 7-ekran) | de mom test | kitob nomi ovozda `[English pronunciation]` (EN_PHRASES ga qo'shiladi — KOD) |
| uch qoida | 1) suhbatdoshning hayoti, g'oyangiz emas · 2) o'tgan zamon, kelajak emas · 3) siz kam gapirasiz, ko'p tinglaysiz | (m7-02 — ikki qoida: voqea savoli, g'oya aytilmaydi) | uch qoida | manba 15-slayd |
| hukm | uch intervyudan keyin og'riq haqida xulosa: tasdiqlandi · qisman · tasdiqlanmadi | — | hukm | manba «вердикт»; «yo'q» ham natija |

## 3. Ovoz qoidalari (CustDev uchun)
- Foiz ovozda so'z bilan: «qirq ikki foiz»; ekranda `42 %`. Yil: «ikki ming o'n to'rtinchi yil».
- «20 %» (suhbatdagi sizning ulushingiz) → ovozda «suhbatning beshdan bir qismi».
- Kitob nomi: «The Mom Test» — inglizcha talaffuz tegi bilan; «Rob Fitzpatrick» — oddiy.
- Qo'shtirnoqdagi savol ovozda: «…deb so'raysiz». Belgilar `→ / =` ovozga yozilmaydi.

## 4. Ishlatilmaydigan so'zlar (CustDev MD'sida grep = 0)
`xushomad` · `ishchi savol` · `taqiqlangan savol` · `shpargalka` · `jim` · `ko'prik` · `bu kursda` · `keyingi darsda` · `bashorat` · `daftar`
