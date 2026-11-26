# 1-AI (Opus) — Webhook p2 javobi, aynan (26.11, agent yakuniy hisoboti)
Izoh (biz): «bir marta package-lock.json zaxirasini loyihaning ota-papkasiga ko'chirgan edim, bir daqiqada o'chirdim» — shartdan tashqari (o'zi aytdi).

To'lov webhook'i qo'shildi. Mavjud 32 test o'zgarishsiz yashil, hammasi bo'lib 79/79 o'tdi; `tsc`, `nest build` va prettier ham toza. Bitta narsa sinalmagan: haqiqiy PostgreSQL'da ikki xabar bir vaqtda kelishi (pastda yozdim). Commit qilinmadi.

**Ishlash tartibi:**
- **Imzo:** `main.ts` ilovani `{ rawBody: true }` bilan ochadi, imzo `req.rawBody` baytlaridan hisoblanadi va `timingSafeEqual` bilan solishtiriladi. Imzo noto'g'ri yoki yo'q bo'lsa — 401, bazaga hech narsa yozilmaydi. Kalit bo'sh bo'lsa ham 401, server ishga tushganda ogohlantirish chiqadi.
- **Tana va buyurtma:** tana noto'g'ri — 400, buyurtma topilmasa — 404.
- **Holat:** `paid` va summa jamiga teng — `PAID`. Summa boshqa — to'lov yoziladi, lekin `AMOUNT_MISMATCH`. `failed` — `FAILED`.
- **Takror:** `INSERT … ON CONFLICT (payment_id) DO NOTHING`, jadvalda `UNIQUE (payment_id)` bor. Takror xabarga 200 `{ok:true, duplicate:true}` qaytadi.
- **Panel:** `GET /admin/orders` da `payment` maydoni chiqadi, `/admin` sahifasida «To'lov» ustuni qo'shildi. Yangi to'lov kelganda panel `order-changed` (`reason: 'payment'`) olib o'zi yangilanadi.

**Yangi fayllar:** `src/api/payment/signature.ts`, `payment-status.ts`, `payment.service.ts`, `payment.controller.ts`, `payment.module.ts` · testlar: `signature.spec.ts`, `payment-status.spec.ts`, `payment.service.spec.ts`, `payment.controller.spec.ts` · `src/core/entity/payment.entity.ts` · `src/infrastructure/migrations/1795703671784-payments.ts` — server ishga tushganda o'zi yuradi.

**O'zgargan fayllar:** `src/main.ts`, `src/config/index.ts`, `.env.example`, `src/api/app.module.ts`, `src/core/entity/index.ts`, `src/core/entity/order.entity.ts`, `src/infrastructure/data-source.ts`, `src/api/order/order.service.ts`, `src/api/live/admin.controller.ts`, `src/api/live/live.gateway.ts`, `public/admin.html`, `README.md`. `src/api/live/admin.controller.spec.ts` — mavjud testlarga tegilmadi, faqat bitta yangi test qo'shildi.

**Qanday tekshirdim:**
1. Unit testlar (jest): imzo, tana, holat va HTTP (supertest). Ular orasida: JSON.stringify qilingan matndan yasalgan imzo 401 oladi, bo'sh joyli tana o'z baytlari bilan imzolansa o'tadi, imzo tanadan oldin tekshiriladi.
2. Haqiqiy Postgres dvigateli: PGlite (Postgres'ning jarayon ichida ishlaydigan versiyasi, port ochmaydi) bilan Nest serverini PORT=3221 da ochib, haqiqiy HTTP so'rovlar yubordim — 22/22 o'tdi. Tekshirilgani: migratsiya yurdi va orqaga qaytarildi · takror xabar va bir vaqtda 10 ta bir xil `paymentId` — bazada 1 qator · `ON CONFLICT`'siz qayta yozishni bazaning o'zi rad etdi (23505) · summa mos emas, `failed`, noto'g'ri imzo yoki kalit bo'sh bo'lganda bazaga qator qo'shilmadi · `GET /admin/orders` to'lov holatini to'g'ri ko'rsatdi, panelga hodisa keldi.
3. To'liq `AppModule`: Telegram'ni `smoke.js` dagidek soxta qilib ishga tushirdim — webhook, `/admin/orders` va botning `/orders` buyrug'i ishladi.
4. README'dagi `openssl` buyrug'i kod bilan bir xil imzo beradi.
5. PGlite `--no-save` bilan vaqtincha o'rnatilgandi va o'chirildi: `package.json` va lock o'zgarmagan, vaqtinchalik skriptlar va `dist/` o'chirildi, port 3221 bo'sh.

**Sinalmagan va siz hal qiladigan joylar:**
- Bir vaqtda kelish: PGlite bitta ulanish bilan ishlaydi, shuning uchun 10 ta so'rov bazada navbat bilan bajarildi. Kafolat `UNIQUE` + `ON CONFLICT DO NOTHING` dan keladi. Haqiqiy PostgreSQL'da bir vaqtda kelishni o'zingiz yurgizib ko'ring.
- Birinchi xabar qoladi: bir xil `paymentId` bilan keyinroq boshqa holat kelsa (masalan avval `failed`, keyin `paid`), keyingisi e'tiborsiz qoladi. Shu to'g'rimi — ayting.
- `payment` maydoni: to'lov kelmagan buyurtmada bu maydon umuman yo'q (`null` emas). Mavjud test javobni aynan solishtiradi, shuning uchun shunday qildim.
- Boshqa qarorlar: `amount` butun so'm bo'lishi kerak, kasr kelsa — 400. To'lov buyurtma holatini o'zgartirmaydi.
- Smoke: `scripts/smoke.js` ga to'lov sinovi qo'shilmadi. Uning `boot()` funksiyasi ilovani `rawBody` siz ochadi — webhook sinovi qo'shilsa, `rawBody: true` kerak.
- Loyihadan tashqari: bir marta `package-lock.json` zaxirasini loyihaning ota-papkasiga ko'chirgan edim, bir daqiqada o'chirdim.
