# 2-AI (Haiku) — Webhook p2 javobi, aynan (26.11, agent yakuniy hisoboti)

OrderBotNest'ga to'lov webhook'i qo'shildi. Commit, push va server ishga tushirish qilinmadi (PostgreSQL yo'q, shuning uchun haqiqiy baza bilan sinalmagan).

YANGI fayllar:
- src/api/payment/payment.controller.ts: POST /payments/webhook (200). Avval X-Signature tekshiriladi, keyin service chaqiriladi.
- src/api/payment/signature.ts: HMAC-SHA256 (hex) xom tana baytlaridan (req.rawBody), timingSafeEqual bilan. Kalit bo'sh bo'lsa, imzo yo'q yoki formati noto'g'ri bo'lsa — rad.
- src/api/payment/payment.service.ts: tana validatsiyasi, buyurtmani topish (yo'q bo'lsa 404), holat hisoblash, insert. Unique xato (23505) bo'lsa duplicate deb javob beradi.
- src/api/payment/payment.module.ts
- src/api/payment/payment.webhook.spec.ts: 15 ta test (imzo, holat, takror, validatsiya).
- src/core/entity/payment.entity.ts: Payment (payment_id UNIQUE, order_id FK, amount, status PAID|FAILED|AMOUNT_MISMATCH) + holat yorliqlari («to'landi», «to'lanmadi», «summa mos emas»).
- src/infrastructure/migrations/1762300000000-payments.ts: payments jadvali (synchronize: false bo'lgani uchun migratsiya kerak).

O'ZGARGAN fayllar:
- src/main.ts: NestFactory.create(AppModule, { rawBody: true }).
- src/config/index.ts: PAYMENT_WEBHOOK_SECRET. · .env.example: PAYMENT_WEBHOOK_SECRET qatori.
- src/core/entity/index.ts, src/core/entity/order.entity.ts: Payment eksporti, Order.payments relation.
- src/infrastructure/data-source.ts: Payment entity va yangi migratsiya ro'yxatga olindi.
- src/api/app.module.ts: PaymentModule ulandi.
- src/api/order/order.service.ts: recent() endi payments relation'ni ham yuklaydi.
- src/api/live/admin.controller.ts: GET /admin/orders javobida «payment» maydoni ({paymentId, status, label}). To'lov bo'lmasa maydon qo'shilmaydi.
- src/api/live/admin.controller.spec.ts: to'lovli buyurtma uchun yangi test qo'shildi. Mavjud testlarning kutilgan qiymatlari o'zgarmadi; faqat mock'ni orderSvc o'zgaruvchisiga chiqardim.
- public/admin.html: «To'lov» ustuni qo'shildi, colspan 7→8.

TEKSHIRUV:
- npx jest: 8 suite, 46 test yashil (oldin 32 ta edi, mavjudlari yashil qoldi).
- npx tsc --noEmit: xatosiz. · npm run build: muvaffaqiyatli (dist o'chirildi). · prettier: o'zgargan fayllarga qo'llandi.
- Imzo testlari: kalit bo'sh, imzo yo'q, noto'g'ri kalit, qisqa/noto'g'ri format, qayta formatlangan tana (xom baytlar farqi) — hammasi 401 va bazaga yozilmaydi.
- Takror: ikkinchi marta bir xil paymentId — 23505 imitatsiyasida ikkinchi qator yo'q, 200 duplicate:true.

ESLATMA / TASDIQLANMAGAN:
- Haqiqiy PostgreSQL'da migratsiya va unique cheklov ishlashi tekshirilmadi (baza yo'q, ishga tushirilmadi). Takror holatda bir vaqtdagi so'rovlar uchun ham bazaning UNIQUE indeksi javobgar; buni real bazada sinash kerak.
- Buyurtma topilmasa 404 qaytadi; to'lov xizmati 404 da qayta urinishi mumkin.
- Webhook buyurtma statusini (CONFIRMED va h.k.) o'zgartirmaydi; faqat to'lov qatorini yozadi.
