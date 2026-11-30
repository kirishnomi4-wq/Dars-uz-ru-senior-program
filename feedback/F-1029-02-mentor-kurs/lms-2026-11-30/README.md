# Mentor darslari — LMS'ga yuklash (12 dars, 30.11.2026)

Bu — saytdagi oxirgi versiya (https://coddycamp-mentor-kurs.vercel.app, 27.11 yangilangan) va 30.11 dagi ovoz tuzatishi.
Har fayl — bitta dars, oddiy `.jsx`. Import faqat `react` va `@lesson/runtime`.

## Yangilanish 30.11 15:59 — faqat 08, 09, 10 qayta yuklanadi

Ovoz matni platforma qoidasiga moslandi:
- **08 CI/CD-1 (ruscha):** 20-ekranda (Проверка 4) noto'g'ri satr bosilganda chiqadigan izohda `<code>` tegi
  ekranda harfma-harf ko'rinardi va ovozga ham ketardi — olib tashlandi.
- **08, 09, 10 (ikkala til):** «CI/CD» ovozga qiyshiq chiziq bilan ketardi (platforma ovoz matnida `/` ni taqiqlaydi).
  Endi ovozga `[English pronunciation] CI CD [end]` bo'lib ketadi. Ekrandagi yozuv o'zgarmagan.

Qolgan 9 darsni qayta yuklash shart emas: ularda faqat dvigatelning yangi qatori bor, u bu darslarda ishlamaydi
(ovoz va ekran avvalgidek). Birinchi yuborilgan nusxasi LMS'da qolaversin.

| № | Fayl | Dars (uz) | Dars (ru) | Ekran | Hajm | md5 (30.11 15:59) |
|---|---|---|---|---:|---:|---|
| 01 | `01-PgIntroMentorLesson.jsx` | PostgreSQL-1 — Siz bilgan Mongo'dan PostgreSQL jadvallariga | PostgreSQL-1 — От знакомой Mongo к таблицам PostgreSQL | 31 | 409 KB | `06b66d78b9f98150b679e46fe891b4af` |
| 02 | `02-PgCrudMentorLesson.jsx` | PostgreSQL-2 — CRUD so'rovlar va Express'dan bazaga | PostgreSQL-2 — CRUD-запросы и из Express в базу | 33 | 460 KB | `1daf065a4cb523455d90620435a67eed` |
| 03 | `03-NestArchMentorLesson.jsx` | NestJS-1 — NestJS arxitekturasi: Module, Controller, Service | NestJS-1 — Архитектура NestJS: Module, Controller, Service | 41 | 511 KB | `9fe0540eac03266a4c071d109de50f38` |
| 04 | `04-NestRepoMentorLesson.jsx` | NestJS-2 — O'quvchi reposi: bitta resurs, Guard va sinfdagi xatolar | NestJS-2 — Репозиторий ученика: один ресурс, Guard и ошибки в классе | 31 | 407 KB | `c77571944fd5419f85f6c7af56f0fc7d` |
| 05 | `05-TgPgMentorLesson.jsx` | Telegraf + PostgreSQL — Buyurtma boti: AI bilan bazaga ko'chiramiz | Telegraf + PostgreSQL — Бот заказов: переносим в базу вместе с AI | 29 | 401 KB | `3e4c8dafa1bb8911bc4521ce07e9ecf8` |
| 06 | `06-JestUnitMentorLesson.jsx` | Jest-1 — OrderBotNest'ga birinchi testlar | Jest-1 — Первые тесты для OrderBotNest | 25 | 394 KB | `12e9da091d9f444328ab0365b1b7d720` |
| 07 | `07-JestEdgeMentorLesson.jsx` | Jest-2 — Xato yo'li: bot noto'g'ri kirishda to'g'ri buziladimi | Jest-2 — Путь ошибки: правильно ли бот ломается на неверном вводе | 26 | 456 KB | `f7efe6d41bd98db4fb261e6a260d2c10` |
| 08 | `08-CiCdIntroMentorLesson.jsx` **(yangilandi)** | CI/CD-1 — Lenta: OrderBotNest'ning testlari har push'da o'zi yuradi | CI/CD-1 — Конвейер: тесты OrderBotNest запускаются сами при каждом push | 25 | 440 KB | `f0d78bae083d06d60923bb8e7a052fc8` |
| 09 | `09-GithubActionsMentorLesson.jsx` **(yangilandi)** | CI/CD-2 — GitHub Actions ichida: qizil run'dan PR'gacha | CI/CD-2 — Внутри GitHub Actions: от красного run до PR | 26 | 865 KB | `d5a784771f8b24e94c2eed0c1094467f` |
| 10 | `10-WsBasicsMentorLesson.jsx` **(yangilandi)** | WebSocket-1 — Jonli panel: server o'zi xabar yuboradi | WebSocket-1 — Живая панель: сервер сам присылает сообщение | 26 | 486 KB | `36fa2148e1430f3faa16e76ecbc56830` |
| 11 | `11-WsReconnectMentorLesson.jsx` | WebSocket-2 — Ulanish uzilsa: buzamiz va tuzatamiz | WebSocket-2 — Если соединение оборвалось: ломаем и чиним | 26 | 659 KB | `f7f36db9b2dc912dadce6107a47a4c78` |
| 12 | `12-WebhookMentorLesson.jsx` | Webhook — To'lov xabari: imzo, takror va rad | Webhook — Сообщение об оплате: подпись, повтор и отказ | 25 | 460 KB | `73143594ce9bca37f2494b3d6636cabf` |

## Ikki til — bitta fayl

Har faylda o'zbekcha va ruscha birga turadi. Tilni LMS o'zi beradi (`lang: 'uz' | 'ru'`).
CRM'da darsning o'zbekcha va ruscha qatori alohida bo'lsa, **ikkalasiga ham shu bitta fayl** yuklanadi.

## Ovoz

- Darsda mp3 yo'q va ovoz uchun alohida fayl yuklanmaydi. Ovozni platforma beradi:
  dars `useAudio(segments)` orqali ovoz matnini yuboradi, LMS uni ElevenLabs bilan o'qiydi.
- Har ovoz matni `[O'zbekcha tallaffuz]` yoki `[Русское произношение]` bilan boshlanadi.
  Inglizcha ibora `[English pronunciation] … [end]` ichida turadi.
- 30.11 tekshiruvi (12 dars × 2 til, ~2900 ovoz matni): til belgisi ✓ · 80 so'zdan uzun yo'q (eng uzuni 68) ·
  ruxsat etilmagan teg yo'q · `/ % + = ×` yo'q (08–10 tuzatilgandan keyin).
- Saytdagi ovoz boshqa: u yerda vaqtincha edge-tts ishlatilgan. LMS'da ovoz ElevenLabs bilan chiqadi.
- **Yuklagandan keyin tekshiring:** bitta darsni o'zbekcha va ruscha ochib, 2–3 ekranini tinglang.
  Ovoz tugagach «Davom» tugmasi ochilishi kerak.

## CRM tekshiruvi chiqarishi mumkin bo'lgan ogohlantirishlar

- Eski Chromium 79 ogohlantirishlari (`.at()`, `:has()` va boshqalar) — yuklashni to'xtatmaydi.
- `09-GithubActionsMentorLesson.jsx` ichida README misoli sifatida
  `https://github.com/.../badge.svg` manzili **matn bo'lib** turadi. Bu manzildan rasm yuklanmaydi.
  CRM uni «tashqi media» deb XATO qilib ko'rsatsa, bizga ayting.
