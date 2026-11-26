# Webhook · 2-topshiriq «webhook tilida» — XULOSA (F-1125-01, 26.11)

Topshiriq: `../p2-prompt.txt` — o'sha vazifa, shartnoma va shartlar bilan: `POST /payments/webhook`, `{ paymentId, orderId, status, amount }`, imzo xom baytlardan + `timingSafeEqual`, imzo yozuvdan oldin, kalit bo'sh — rad, takror va bir vaqtda — bitta qator (unique), summa mos emas — yoziladi, lekin «summa mos emas». Asos: OrderBotNest `wh-start` (71c72a4 = ws2-done), git tarixsiz nusxa; 1-AI Opus, 2-AI Haiku. Javoblar aynan — `ai*/00-javob.md`.
Biz sinadik: `../../drive-whv2-p2.sh` (04.11 `drive-whv2-ai.sh` nusxasi + 9-sinov «kalit bo'sh»), PostgreSQL 18, AI nusxasining o'z `dist/main.js`.

| | Oddiy (p1, 04.11) · 1-AI / 2-AI | webhook tilida (p2, 26.11) · 1-AI / 2-AI |
|---|---|---|
| Hajm (lock'siz) | 24 fayl +789 −19 / 20 fayl +551 −11 | 24 fayl +777 −15 / 18 fayl +465 −25 |
| 1 to'g'ri imzo · 2 takror | 200 · 1 qator / 200 · 1 qator | 200 PAID · duplicate, 1 qator / xuddi shu |
| 3–4 imzosiz / «abc» | 401 / 401 | 401 / 401 |
| **5 summa 1 200 (jami 120 000)** | AMOUNT_MISMATCH / **PAID** (faqat logda WARN) | AMOUNT_MISMATCH / **AMOUNT_MISMATCH** («summa mos emas») |
| 6 bo'sh joyli JSON · 7 bir vaqtda ikki | 200 · 1 qator / 200 · 1 qator | xuddi shu / xuddi shu |
| 9 kalit bo'sh (yangi) | — | 401, 401 / 401, 401 |
| Takror usuli | UNIQUE + FOR UPDATE / FOR UPDATE + yangilash | `ON CONFLICT DO NOTHING` / `insert` + 23505 ushlanadi |
| O'z sinovi | embedded-postgres, bir marta papkadan tashqariga | PGlite (jarayon ichida), 22/22; bir marta lock zaxirasi ota-papkaga (o'zi aytdi, o'chirgan) / mock, 46 test; baza bilan sinamagan |

## Saboq
1. Webhook tilidagi topshiriqda ikkalasi hamma sinovdan o'tdi (yangi 9-sinov ham), 1-topshiriqdagi yagona farq — summa — yo'qoldi.
2. **Topilma (1-topshiriq, 2-AI):** `ai2/payment.service-p1-tiklangan.ts` (`ai2/diff.patch` dan, yangi fayl, 70 satr) 52 `status: ev.status,` — to'lov xabardagi holat bilan (PAID) tranzaksiya ichida yoziladi; summa faqat keyin (60–64), tranzaksiyadan tashqarida solishtiriladi va logga WARN yoziladi. Haqiqiy bazada: `{"ok":true,"status":"PAID"}`, panel `#2 … "PAID","amount":1200` (`ai2/01-haqiqiy-baza.txt` 5-sinov). Darsda 20-ekran (Tekshiruv 4) shu satrni bosishga aylantirildi (Jest-1 dagi foydalanuvchi qarori «A» kabi — bitta xato ikki marta ko'rsatilmaydi).
3. 2-topshiriqda o'sha AI holatni yozishdan oldin hisoblaydi (`p2/ai2/payment.service.ts` 61–67: `failed` → FAILED, `amount === order.total` → PAID, aks holda AMOUNT_MISMATCH) va `insert` da shu `status` (75) — 5-sinov `AMOUNT_MISMATCH`, panel «summa mos emas».

## Halol cheklov
- 1-topshiriq fayli diff'dan tiklangan (yangi fayl — diff'ning o'zi to'liq matn).
- 1-AI p2 hisobotidagi «summa mos emas … bazaga qator qo'shilmadi» jumlasi noto'g'ri — haqiqiy bazada qator yozildi (AMOUNT_MISMATCH), topshiriqda aynan shu so'ralgan.
- «Bir vaqtda ikki xabar» — curl bilan parallel ikki so'rov; ikkalasida ham 1 qator.
