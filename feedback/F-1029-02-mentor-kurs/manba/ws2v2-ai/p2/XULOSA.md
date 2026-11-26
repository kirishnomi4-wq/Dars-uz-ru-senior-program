# WebSocket-2 · 2-topshiriq «socket.io tilida» — XULOSA (F-1125-01, 26.11)

Topshiriq: `../p2-prompt.txt` — o'sha shikoyat, mavzu tilida: ro'yxat `connect` da (birinchi va har qayta ulanishda) `GET /admin/orders` bilan; sahifa ochilganda bitta GET (alohida chaqiruv qolmasin); `order-changed` tinglovchisi `connect` ichida emas; `connectionStateRecovery` ga tayanma; faqat `public/admin.html`. Asos 1-topshiriq bilan bir xil: OrderBotNest `ws2-start` (fb8b8b4), git tarixsiz nusxa; 1-AI Opus, 2-AI Haiku. Javoblar aynan — `ai*/00-javob.md`.
Biz sinadik: `../../drive-ws2v2-p2.sh` (04.11 qolipi: PostgreSQL 18, `ws2v2-server.cjs` navbat0, panel `ws2v2-panel.mjs` — har GET sanaladi, proksi).

| | Oddiy (p1, 04.11) · 1-AI / 2-AI | socket.io tilida (p2, 26.11) · 1-AI / 2-AI |
|---|---|---|
| Fayl | `admin.html` + README (+22 −3) / `admin.html` (+8 −1) | `admin.html` (+8 −3) / `admin.html` (+13 −9) |
| `connect` → `yukla()` | ✓ / ✓ | ✓ / ✓ |
| Alohida `yukla()` (ochilish va «Kirish») | **qoldi** — ochilishda 2 GET: GET (1) WebSocket'dan OLDIN, GET (2) `connect` da / **qoldi** — xuddi shu | olib tashlandi — ochilishda 1 GET (WebSocket ochilgach) / xuddi shu |
| Server qayta yondi, #2 navbatda (navbat0) | #2 ro'yxatda (hodisa kelmagan) ✓ / ✓ | ✓ / ✓ (`p2/ai*/01`) |
| 2 qayta ulanish → 1 hodisa | — | 1 GET / 1 GET (`02-takror`) — tinglovchi ko'paymadi |
| Tarmoq uzildi (proksi) | — | qayta ulangach #1 ro'yxatda / xuddi shu (`03-tarmoq`) |
| Noto'g'ri token | — | «Ulanmagan», «Token noto'g'ri», 1 GET (401) / xuddi shu (`04-notogri`) |
| O'z sinovi | Chrome + JSON baza / jsdom, papkadan tashqarida | Chrome + xotiradagi servis, 8/8, eski kodda yiqilishini ham ko'rsatdi / Node stub'lar 10/10, **yana papkadan tashqarida** (`scratchpad/admin-behavior-check.js`) |

## Saboq
1. Mavzu tilidagi topshiriqda ikkalasi tuzatishni to'liq qildi; 1-topshiriqda qolgan ortiqcha so'rov yo'qoldi.
2. **Topilma (1-topshiriq, 2-AI):** `admin-p1-tiklangan.html` (ws2-start + `ai2/diff.patch`) 110 `yukla();` — sahifa saqlangan token bilan ochilganda WebSocket ochilishidan oldin GET; `connect` (93) yana so'raydi → ochilishda 2 GET (`ai2/01-qayta-ishga.txt`: 05.167 GET (1) → 05.208 WebSocket ochildi → 05.214 GET (2)). AI `connect` ga `yukla()` qo'shdi, lekin endi keraksiz bo'lgan eski chaqiruvni olib tashlamadi (104 «Kirish» da ham xuddi shu). Darsning o'z yechimida (`ws2-done`) olib tashlangan. 1-AI ham xuddi shunday (`ai1/01`: 18.938 GET (1) → 18.963 WebSocket → 18.965 GET (2)).
3. 2-topshiriqda o'sha AI shu satrlarni o'zi olib tashladi — ochilishda 1 GET (`p2/ai2/02-takror.txt`: 05.969 WebSocket ochildi → 05.977 GET (1)); qayta yongach #2 ro'yxatda (`p2/ai2/01`).
4. Zarari kichik (ortiqcha so'rov, ikki joy bir ishni qiladi) — xato emas, «nima ortiqcha qoldi» savoli (18-ekran 4-savoli: «nima ortiqcha qo'shildi»); darsda shunday aytiladi.

## Halol cheklov
- 1-topshiriq fayli diff'dan tiklangan (`patch` toza qo'llandi), AI nusxasi 04.11 da saqlanmagan.
- 1-AI ning p2 dagi «ikki GET ketma-ket kelsa eskisi yangisini bosishi mumkin» degan ogohlantirishi — bizning sinovlarda chiqmadi (1-topshiriqda u «so'rov raqami» bilan yopgan edi).
