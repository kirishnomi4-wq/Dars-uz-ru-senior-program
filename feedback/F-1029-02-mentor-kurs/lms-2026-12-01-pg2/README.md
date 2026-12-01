# Mentor kursi — LMS yangilanishi: faqat PostgreSQL-2 (01.12.2026 · F-1201-01)

**Sabab:** o'quvchi darsi m4-08 «Praktika: Backend CRUD — AvtoIjara» lead mentor fidbeki bilan o'zgardi
(parol endi `.env` da + dotenv, «Xato chiqdimi?» va «Tayyor kod», dars API va Postman darsidan KEYIN keladi).
PG-2 mentor darsi shu o'quvchi darsini tasvirlaydi — o'sha joylar yangilandi.

## Yuklanadigan fayl — BITTA
| Bo'lim | Fayl | Eski md5 (LMS'da) | Yangi md5 | Ekran |
|---|---|---|---|---|
| 1. PostgreSQL | `mentor-darslar/1. PostgreSQL/02. PostgreSQL so'rovlar - CRUD + AI bilan.jsx` | `1daf065a4cb523455d90620435a67eed` | `b4898ecb16253673f998214b61a72179` | 33 (o'zgarmadi) |

Mavjud qatorda (uz va ru) faqat JSX fayl almashadi. Sarlavha, tartib, holat o'zgarmaydi. Qolgan 11 mentor darsiga TEGILMAYDI.
Yuklangach: faylni qayta yuklab olib md5 ni solishtiring.

## Nima o'zgardi (faqat o'quvchi darsi haqidagi gaplar; mentorning o'z amaliyoti, kod va testlar o'zgarmadi)
- **30-ekran** (m4-06 · m4-08 xaritasi): m4-08 kartasi — «server.js Gemini'dan yoki «Tayyor kod»; parol .env faylida»; ovozda «API va Postman darsidan keyin keladi».
  «To'rt farq»: «port band «ishlayapti»» o'rniga «.env o'qilmasa — client password must be a string». «Darsdan oldin»: «sinf paroli — o'quvchi uni .env ga yozadi».
- **31-ekran** (olti holat): 4-karta yechimi — «.env (DB_PASSWORD, DB_NAME) va import 'dotenv/config'; sinf paroli»; ovozda «env faylda qidiring».
- **33-ekran** (Yakun): 6-xulosa va eslatma varag'i — yangi tartib va `.env`.
- uz va ru bir xil o'zgargan (RU tarjima kalitlari 462/464, avvalgidek).

## Tekshiruv
- Matn MD'dan generator bilan (`dev/pg2-matn.py`): 5 kalit o'zgardi, kalit soni 464 = 464. RU `ru-qur.py` (ru-txt.py yurgizilmadi).
- `yig.sh` vaqtinchalik papkaga: qolgan 11 dars baytma-bayt bir xil, faqat PG-2 farq qiladi.
- esbuild ✓ · lint:jsx 0 · lint:prompt 0 · ovoz matni: o'zgargan segmentlar 38–61 so'z (≤80), `/` va teg yo'q.
- Ekran suratlari: 30, 31, 33 — 1280 uz/ru, 390 uz; konsol xatosi 0.
