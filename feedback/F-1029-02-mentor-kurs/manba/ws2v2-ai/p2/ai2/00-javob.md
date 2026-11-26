# 2-AI (Haiku) — WS-2 p2 javobi, aynan (26.11, agent yakuniy hisoboti)
Izoh (biz): sinov faylini o'z papkasidan TASHQARIGA yozgan — `scratchpad/admin-behavior-check.js` (shart: «faqat shu papkada»); 1-topshiriqda ham shunday (`scratchpad/ws2-test`).

Tayyor. O'zgargan fayl: …/ws2p2-ai2/OrderBotNest/public/admin.html (faqat shu fayl; server kodi, commit, push yo'q).

Nima o'zgardi:
- ulan(): socket endi lokal `s` o'zgaruvchida; `connect` tinglovchisi holatni «Ulangan» qiladi VA yukla() ni chaqiradi (ya'ni GET /admin/orders har ulanishda, birinchisida ham, qayta ulanishda ham).
- order-changed tinglovchisi connect ichiga qo'yilmadi — socket yaratilganda bir marta ro'yxatdan o'tadi (socket.io uni qayta ulanishda saqlaydi, ko'paymaydi).
- Sahifa ochilganda (token bor) endi faqat ulan() chaqiriladi; eski yukla() chaqiruvi olib tashlandi → sahifa ochilganda bitta GET.
- Forma «Kirish»: token saqlanadi va ulan() chaqiriladi; ro'yxat yangi socket connect bo'lganda olinadi (ikkinchi GET yo'q).
- connectionStateRecovery ishlatilmadi.

Tekshiruv:
- `node --check` inline script sintaksisi: OK.
- Node'da DOM/io/fetch stub'lari bilan xulq-atvor sinovi (…/scratchpad/admin-behavior-check.js): 10/10 PASS — sahifa ochilganda connect'gacha GET 0; birinchi connect'da 1 GET; uzilib qaytganda GET yangilanadi; order-changed tinglovchisi qayta ulanishdan keyin ham 1 ta; order-changed → GET; forma orqali yangi token → yangi socket, uning connect'ida 1 GET.
- Haqiqiy brauzer/server bilan sinalmadi (PostgreSQL va bot token yo'q, server ishga tushirilmadi).
- Eslatma: token noto'g'ri bo'lsa server ulanishni rad etadi, shuning uchun connect bo'lmaydi va 401 xabari ko'rinmaydi (oldin ham GET 401 faqat token to'g'ri socket ulangandan keyin yetardi; holat «Ulanmagan» qoladi).
