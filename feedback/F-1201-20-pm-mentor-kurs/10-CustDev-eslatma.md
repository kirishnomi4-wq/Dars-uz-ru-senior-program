# CustDev (namuna dars) — qoralama eslatmalar (01.12, TASDIQLANMAGAN; dars pasporti va matn yozilmagan)

> Bu fayl — birinchi seansda o'ylangan narsalar yo'qolmasligi uchun. Qonun emas, matn emas. Skelet (20 ekran) — `01-ISH-REJASI.md` 4-bo'lim.
> Matn yozishdan OLDIN qayta o'qiladi: `MENTOR_DARS_ETALON.md` (to'liq), `MATN_KORPUS.md` §MENTOR-* (4639–4698-satrlar atrofida), `../F-1029-02-mentor-kurs/08-PostgreSQL2-mentor-v2.md` (MD formati), `manba/matn/02-custdev-jtbd.txt` (manba, 1-qism: 1–215-satrlar).

## Darsning rasmi (bitta, muqovadan yakungacha)
Savol → suhbatdosh → javob turi (uch joy: **maqtov** · **va'da** · **fakt**) → faqat fakt **yozuv**ga tushadi. Rasm ostidagi satrda — hozirgi savol va javob so'zma-so'z. Uch qoida = uch «darvoza» (kimning hayoti · qaysi zamon · kim gapiryapti). Sarlavha, ovoz va rasmda son bir xil («yozuvda N fakt»).
So'zlar o'quvchi darslaridan: «voqea savoli», «bo'sh savol», «va'da», «maqtov» (o'quvchi darsida «baho» ham), «javob savolda», «yozuv». Reja sahifasidagi «xushomad» o'rniga «maqtov» (m7-02: «maqtovni yomon demang — u rost his»).

## Manbadan olinadigan mazmun (2-dars, 1-qism)
- Uch qoida («Спроси маму» / The Mom Test, Rob Fitzpatrick, 2013): suhbatdoshning hayoti, g'oyangiz emas (g'oya suhbat oxirigacha aytilmaydi) · o'tgan zamon, kelajak emas · tinglash, gapirish emas (sizning ulushingiz 20%, deyarli hammasi savol).
- To'rt bo'sh savol: «G'oyam qanday?» (muloyimlik) · «Shunaqasini sotib olarmidingiz?» (kelajak haqida xayol) · «Qancha to'lagan bo'lardingiz?» (taxmin) · «Qo'lda qilish noqulay-a, to'g'rimi?» (javob savolda).
- To'rt ishchi savol: «Oxirgi marta … qanday bo'lganini aytib bering» (aniq fakt) · «Eng qiyini nima bo'ldi?» (og'riqqa olib boradi) · «Hozir qanday hal qilyapsiz?» (aylanma yo'llar = raqobatchilar) · «Bunga qancha vaqt va pul ketdi?» (og'riqning narxi).
- Besh savol (har intervyuning tayanchi): oxirgi marta qachon duch keldingiz · eng qiyini/yoqimsizi · nega qiyin edi, shu sababli nima bo'ldi · qanday hal qilishga urindingiz · o'sha yechimlarning nimasi to'g'ri kelmadi. Manba: aynan shu qolip o'quvchilarga 7-modulda beriladi (bizda m7-02, App.jsx bo'yicha LMS raqami boshqa — tekshirilsin).
- «Nega?» zanjiri (manbadagi misol, haqiqiy iqtibos EMAS — 3A bo'yicha mentor javoblari bilan almashtiriladi): «Ota-onalar kechqurun shaxsiy xabarga yozadi» → nega bezovta qiladi? → «Har biriga farzandi haqida javob yig'ish kerak» → xo'sh? → «Yarim soat chat va LMS'ni varaqlayman» → nega muhim? → «Kech kuyadi — darsga shoshib tayyorlanaman». Haqiqiy og'riq — «qaysar ota-onalar» emas, kuygan kech; uchinchi «nega?»da chiqadi.
- Chuqurlashtiradi: «nega?» xotirjam, besh martagacha · 3 soniya pauza · «batafsilroq aytib bering» · so'zma-so'z yozish. Buzadi: gapni suhbatdosh o'rniga tugatish · «to'g'ri» javobni aytib qo'yish · bahslashish, g'oyani himoya qilish · «ha, qulay»ni eshitib tinchlanish (muloyim «ha» = «yo'q»).
- Uyga vazifa: 3 haqiqiy intervyu (15–20 daqiqa), har biridan kamida 3 so'zma-so'z gap, hukm (tasdiqlandi / qisman / yo'q; «yo'q» ham g'alaba).
- «≈ 10 tadan 4 ta yopilgan startap hech kimga kerak bo'lmagan narsa qurgan» (CB Insights) — **TEKSHIRILMAGAN.** Xotiradan: 2019-yil hisobotida 101 tahlildan 42% «no market need»; 2021-yilgi yangilanishda 35% (birinchi o'rinda pul tugashi, 38%). Asl sahifadan yil va foiz bilan tekshirilmaguncha matnga yozilmaydi.

## O'ylangan mexanikalar
- Kirish tuzog'i (`ask`): «Suhbatni qaysi savoldan boshlaysiz?» — «G'oyam yoqdimi?» · «Bot bo'lsa ishlatarmidingiz?» · «Oxirgi marta qachon yozishdi?».
- Trenajyor (11-ekran): matnli suhbat, har qadamda 2–3 savoldan biri; bo'sh savolga maqtov yoki va'da keladi va qayta tanlanadi; to'g'ri savolga fakt — yozuv to'ladi.
- Xato qilib ko'ramiz (12–13): mentor «G'oyani aytish»ni o'zi bosadi → javoblar maqtov, yozuvda 0 fakt → sabab bir gapda → 13-ekranda to'rt bo'sh savolni topadi, har biri qizildan yashilga, fakt qaytadi.
- AI bloki (14–15): 1-topshiriq oddiy gap («Menda g'oya bor: ota-onalarga har hafta farzandi haqida hisobot yuboradigan bot. Shu g'oyani tekshirish uchun mentorlar bilan intervyuga 7 ta savol yozib ber»); 2-topshiriq uch qoida yozilgan holda. Ikki kichik agent, natija `manba/custdev-ai/` (prompt, javob, XULOSA). AI xato qilmasa — shunday aytiladi.
- Amaliyot 2 isboti: birinchi savol matni — qolip tekshiruvi: «oxirgi» / «o'tgan» / «kecha» bor, «…rmidingiz», «bo'lsa», «yoqdimi», «g'oya» yo'q (m7-02 dagi RE_KELAJAK, RE_GOYA, RE_HA ga o'xshash).
- Dars id taklifi: `mentor-pm-custdev-v1`; papka `src/mentor-kurs/pm03/`; eyebrow «Mentor kursi · Mahsulot menejmenti» (tartib raqami yozilmaydi).

## GATE M da so'raladigan savollar (yig'ilgan)
1. Mentor darsida «og'riq» (o'quvchi darslarida «muammo») — shundaymi, yoki mentor darsida ham «muammo»?
2. Suhbatdosh kim: mentor (manbadagidek) yoki ota-ona?
3. Mentor javoblari kelguncha namuna gaplar «namuna» belgisi bilan — ma'qulmi?
4. Hajm: 20 ekran, ovoz ≈ 25 daqiqa.
