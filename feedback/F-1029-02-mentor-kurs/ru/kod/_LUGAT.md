# F-1127-30 · OrderBotNest yozuvlari — darslararo bir xil ruscha (lug'at)

Bir necha darsda takrorlanadigan dastur yozuvi HAMMA darsda bir xil o'giriladi. Yangi takrorlanuvchi ibora topsangiz — hisobotda yozing
(bu faylni faqat bosh agent to'ldiradi). Manba: Webhook (`ru/kod/wh.json`) — birinchi tuzatilgan dars.

| O'zbekcha (dasturda) | Ruscha |
|---|---|
| ✅ Buyurtma berish (bot tugmasi) | ✅ Оформить заказ |
| Buyurtma #… qabul qilindi! | Заказ #… принят! |
| Ulangan · Ulanmoqda… · Ulanmagan (panel belgisi) | Подключено · Подключается… · Не подключено |
| Buyurtmalar — jonli panel | Заказы — живая панель |
| ustunlar: Mijoz · Telefon · Mahsulotlar · Jami · Holat · To'lov · Vaqt | Клиент · Телефон · Товары · Сумма · Статус · Оплата · Время |
| Yangi (holat) · ✅ To'landi · ❌ Rad etildi | Новый · ✅ Оплачено · ❌ Отклонено |
| Hali buyurtma yo'q | Заказов пока нет |
| panel ochildi — belgi «Ulangan» · ro'yxat: … | панель открыта — значок «Подключено» · список: … |
| brauzer: kadr keldi … · brauzer: WebSocket ochildi | браузер: пришёл кадр … · браузер: WebSocket открыт |
| tugadi — … · jami GET: N | завершено — … · всего GET: N |
| [chiqish kodi: N] · [chiqish kodi: N · 0.2 s] | [код выхода: N] · [код выхода: N · 0.2 s] |
| Server 3000-portda ishlayapti | Сервер работает на порту 3000 |
| `${p.name}: omborda faqat ${p.stock} ta qoldi` | `${p.name}: на складе осталось только ${p.stock}` |
| Mahsulot topilmadi | Товар не найден |
| N so'm (narx) | N сум |
| imzo noto'g'ri · summa mos emas | неверная подпись · сумма не совпадает |
| XATO: (bizning vosita chiqishi) | ОШИБКА: |
| NATIJA: 5/5 ✓ (smoke) | ИТОГ: 5/5 ✓ |
| SURAT … (lenta yozuvi) | СНИМОК … |
| Tasdiqlandi / ✅ Tasdiqlangan (holat) · Yetkazildi · Bekor | Подтверждён / ✅ Подтверждён · Доставлен · Отменён |
| bot tugmalari: ✅ Tasdiqlash · ❌ Bekor | ✅ Подтвердить · ❌ Отменить |
| Token noto'g'ri · Token kiriting · Kirish (tugma) | Неверный токен · Введите токен · Войти |
| LOG [Live] panel ulandi / panel uzildi | панель подключена / панель отключена |
| Telegram bot ulandi | Telegram-бот подключён |
| Salom, X! Bu CoddyCamp do'koni boti. | Здравствуйте, X! Это бот магазина CoddyCamp. |
| Buyurtma uchun telefon raqamingizni yozing (masalan, …): | Для заказа напишите номер телефона (например, …): |
| Buyurtmangiz #N: … | Ваш заказ #N: … |
| 🆕 Yangi buyurtma #N — X, S so'm. | 🆕 Новый заказ #N — X, S сум. |
| bot (tugma javobi): · bot → … | бот (ответ на кнопку): · бот → … |
| X savatga qo'shildi (1 ta). | X — добавлено в корзину (1 шт.). |
| Savat: | Корзина: |
| Buyurtma berilmadi: … | Заказ не оформлен: … |
| live-client: ulanmoqda… · ulangan · ulanmagan | подключается… · подключено · не подключено |
| brauzer: WebSocket yopildi · Offline yoqildi / o'chirildi | браузер: WebSocket закрыт · Offline включён / выключен |
| GET /admin/orders → N ta, eng yangisi #M | GET /admin/orders → N шт., самый новый #M |
| # Server logi · ## Server logi | # Лог сервера · ## Лог сервера |
| buzildi / buzilmadi | сломалось / не сломалось |
| N ta (dona) | N шт. |
| STATUS: 🆕 Yangi · ✅ Tasdiqlangan · 🚚 Yetkazilgan · ❌ Bekor qilingan | 🆕 Новый · ✅ Подтверждён · 🚚 Доставлен · ❌ Отменён |
| admin tugmalari: ✅ Tasdiqlash · ❌ Bekor · 🚚 Yetkazildi | ✅ Подтвердить · ❌ Отменить · 🚚 Доставлено |
| 🛒 Savat · Jami: · Telefon: · Holati: | 🛒 Корзина · Итого: · Телефон: · Статус: |
| M9 · tugagan · Savat bo'sh | M9 · закончился · Корзина пуста |
| Telefon raqami yo'q · Raqam noto'g'ri | Нет телефона · Неверный номер |
| Buyurtma topilmadi: #id · #id allaqachon bekor qilingan | Заказ не найден: #id · #id уже отменён |
| Katalog (1/3-sahifa). Qo'shish uchun mahsulotni bosing: | Каталог (страница 1/3). Нажмите на товар, чтобы добавить: |
| Savat bo'sh. /catalog dan mahsulot tanlang. · Hozircha buyurtma yo'q. | Корзина пуста. Выберите товар в /catalog. · Заказов пока нет. |
| Tushunmadim. /help ni bosing. · Bu buyruq faqat admin uchun. | Не понял. Нажмите /help. · Эта команда только для админа. |
| Telegram ulanmadi: 401 · BOT_TOKEN / DATABASE_URL topilmadi | Telegram не подключился: 401 · … не найден |
| smoke: ortiqcha sotilmadi · ikki marta bir vaqtda bekor — ombor bir marta qaytdi | нет лишних продаж · две одновременные отмены — склад вернулся один раз |
| «Hech biri emas» (Boshqacha chiqdimi? oxirgi qatori — dvigatel) | «Ничего не подошло» |
| AI'ga o'zbekcha berilgan prompt/javob yorlig'i | «(перевод с узбекского)» — AI nega o'zbekcha nom o'ylab topgani tushunarli bo'lsin |
| CI/CD: «CI/CD nima va nega kerak» (o'quvchi darsi nomi) | «CI/CD: что это и зачем» |

O'zgarmaydi (hamma darsda): mahsulot nomi (Kolonka, Klaviatura, Sichqoncha, Quloqchin…), ism (Bobur, Ali…), branch/teg/papka nomi
(`ci-sinov`, `sinov-test-qizil`, `lenta`, `wh-done`), fayl nomi (`3-runs-on-yoq.yml`), bot buyrug'i (`/start`, `/catalog`), callback ma'lumoti,
CLI rejim so'zi (`ikki`, `imzosiz`), identifikator, loyiha kodidagi asl imlo xatosi.
Commit xabari, workflow `name:` qadami, test nomi — erkin matn: kodda ham, log/ro'yxatda ham bir xil o'giriladi.
