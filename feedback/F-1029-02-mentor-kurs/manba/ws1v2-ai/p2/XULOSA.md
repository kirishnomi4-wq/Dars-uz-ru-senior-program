# WebSocket-1 · 2-topshiriq «socket.io tilida» — XULOSA (F-1125-01, 26.11)

Topshiriq: `../p2-prompt.txt` — o'sha vazifa (jonli buyurtmalar paneli), lekin mavzu tilida: socket.io, alohida gateway, token handshake `auth` da (manzilga emas), hodisa faqat konvert `{ orderId, reason }` COMMIT'dan keyin, panel uch holat, ro'yxat token bilan GET. Asos 1-topshiriq bilan bir xil: OrderBotNest `ws1-start` (87a5bb1), git tarixsiz nusxa (`baza` tegi); 1-AI Opus, 2-AI Haiku; bazasiz, Telegram'siz. Javoblar aynan — `ai*/00-javob.md` (1-AI javobi inglizcha keldi).
Biz sinadik: `../../drive-ws1v2-p2.sh` (haqiqiy PostgreSQL 18, bot oqimi `ws1v2-server.cjs`, socket.io klienti `ws1v2-p2-klient.cjs`, panel headless Chrome'da `ws1v2-p2-panel.mjs` — server Ctrl+C, 12 s, qayta yonadi).

| | Oddiy (p1, 04.11) · 1-AI / 2-AI | socket.io tilida (p2, 26.11) · 1-AI / 2-AI |
|---|---|---|
| Hajm (lock'siz) | +855 / +512 satr | 13 fayl +745 −5 / 18 fayl +494 −50 |
| Transport | xom `ws` / xom `ws` | socket.io (namespace `/admin`) / socket.io (standart) |
| Token | URL'da `?token=` / URL'da | `auth.token`; manzildagi token rad (`unauthorized`) / xuddi shu (`UNAUTHORIZED`) |
| Hodisa | butun buyurtma, telefon bilan | `{"orderId":1,"reason":"created"}` / `{"orderId":1,"reason":"NEW_ORDER"}` — COMMIT'dan keyin |
| Ro'yxat GET | — | `/admin/orders` Bearer: tokensiz 401, to'g'ri 200 — ikkalasida |
| Mavjud kod | ikkalasi `order.service.spec.ts` ni o'zgartirdi | 1-AI spec'ga tegmadi (`changes$` OrderService ichida) / 2-AI spec'ga mock + 2 test |
| tsc · test · smoke | ✓ · 35/35 · 5/5 / ✓ · 28/28 · 5/5 | ✓ · 39/39 · 5/5 / ✓ · 36/36 · 5/5 |
| Panel: server o'chdi va yondi | — | «Ulanmoqda…» 15.7 → 28.6 s «Ulangan» ✓ / **«ulanmagan» 15.3 → 31.7 s**, socket.io shu vaqt 4 marta urindi va o'zi ulandi ✗ |

## Saboq
1. Mavzu tilidagi topshiriq p1 dagi uchala savolni yopdi: socket.io, token `auth` da (manzildagi token rad etiladi — sinaldi), hodisada faqat konvert. Ikkala AI'da.
2. **Topilma (2-AI):** `orders-panel.html` 118 — `connect_error` da doim `setState('disconnected')`; ustidagi izoh: «socket o'zi qayta urinmaydi». Server o'chsa socket.io qayta urinadi (`active=true`), panel esa 16 s «ulanmagan» ko'rsatadi — darsdagi qoida bo'yicha bu «klient urinmaydi, tokenni tuzating». Admin sahifani yangilaydi yoki tokenni qayta kiritadi, holbuki hech narsa qilish shart emas edi. 1-AI xuddi shu joyda `socket.active` ni tekshiradi (`ai1/admin.html` 145).
3. Tuzatish yurgizilgan: 118 → `setState(socket.active ? 'connecting' : 'disconnected');` — xuddi shu sinov: «ulanmoqda» 15.7 → 32.1 s «ulangan» (`ai2/06-tuzatish-panel.txt`, diff `ai2/06-tuzatish.diff`). Noto'g'ri tokenda `active=false` (`ai2/03-token.txt`) — «ulanmagan» o'zgarmaydi.
4. Ikkala AI o'zi aytdi: haqiqiy baza va brauzer sinalmagan (2-AI server ishga tushirmagan; 1-AI bazani soxtalagan, panel brauzerda ochilmagan) — 2-AI xatosi aynan shu sinalmagan joyda.

## Halol cheklov
- 2-AI'ning `connect_error` izohi tarmoq xatosini ham «qayta urinmaydi» deydi — bu socket.io 4.8 da noto'g'ri (`ai2/05-panel.txt`: 15.2, 16.5, 21.5, 26.5, 31.5 s polling so'rovlari).
- Panel holati har 200 ms o'qiladi: 0,2 s dan qisqa «ulanmoqda» miltillashlari (16.5 s da ko'rindi) hammasi ham yozilmagan bo'lishi mumkin; uzoq «ulanmagan» oraliqlari — aniq.
- `ai1/04-token-hodisa.txt` dagi «Server logi» bo'sh chiqdi (filtr); bot oqimi `05-panel.txt` da ko'rinadi.
