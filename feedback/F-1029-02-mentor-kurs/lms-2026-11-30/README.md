# Mentor darslari — LMS'ga yuklash (12 dars, 30.11.2026)

Bu — saytdagi oxirgi versiya (https://coddycamp-mentor-kurs.vercel.app, 27.11 yangilangan).
Har fayl — bitta dars, oddiy `.jsx`. Import faqat `react` va `@lesson/runtime`.

| № | Fayl | Dars (uz) | Dars (ru) | Ekran | Hajm | md5 |
|---|---|---|---|---:|---:|---|
| 01 | `01-PgIntroMentorLesson.jsx` | PostgreSQL-1 — Siz bilgan Mongo'dan PostgreSQL jadvallariga | PostgreSQL-1 — От знакомой Mongo к таблицам PostgreSQL | 31 | 409 KB | `f04eac7170a146d6c547a956cb33af54` |
| 02 | `02-PgCrudMentorLesson.jsx` | PostgreSQL-2 — CRUD so'rovlar va Express'dan bazaga | PostgreSQL-2 — CRUD-запросы и из Express в базу | 33 | 460 KB | `c86d9242940c56d40a3c9a55dda8b91e` |
| 03 | `03-NestArchMentorLesson.jsx` | NestJS-1 — NestJS arxitekturasi: Module, Controller, Service | NestJS-1 — Архитектура NestJS: Module, Controller, Service | 41 | 510 KB | `6960b0d09a7edc490bedc621fd741e8c` |
| 04 | `04-NestRepoMentorLesson.jsx` | NestJS-2 — O'quvchi reposi: bitta resurs, Guard va sinfdagi xatolar | NestJS-2 — Репозиторий ученика: один ресурс, Guard и ошибки в классе | 31 | 407 KB | `079e1dea6c7dd834055df752ad098ec9` |
| 05 | `05-TgPgMentorLesson.jsx` | Telegraf + PostgreSQL — Buyurtma boti: AI bilan bazaga ko'chiramiz | Telegraf + PostgreSQL — Бот заказов: переносим в базу вместе с AI | 29 | 401 KB | `5226742b648a2eff8b28762d5b3b7201` |
| 06 | `06-JestUnitMentorLesson.jsx` | Jest-1 — OrderBotNest'ga birinchi testlar | Jest-1 — Первые тесты для OrderBotNest | 25 | 394 KB | `9ada438ec18e558679e42c1c4345a069` |
| 07 | `07-JestEdgeMentorLesson.jsx` | Jest-2 — Xato yo'li: bot noto'g'ri kirishda to'g'ri buziladimi | Jest-2 — Путь ошибки: правильно ли бот ломается на неверном вводе | 26 | 456 KB | `28f633c56ae193f265f8cb9762bfe0d2` |
| 08 | `08-CiCdIntroMentorLesson.jsx` | CI/CD-1 — Lenta: OrderBotNest'ning testlari har push'da o'zi yuradi | CI/CD-1 — Конвейер: тесты OrderBotNest запускаются сами при каждом push | 25 | 440 KB | `74292f75f923f32b49d76d251b5c218f` |
| 09 | `09-GithubActionsMentorLesson.jsx` | CI/CD-2 — GitHub Actions ichida: qizil run'dan PR'gacha | CI/CD-2 — Внутри GitHub Actions: от красного run до PR | 26 | 865 KB | `71d9de642ee2dfb00a59d197ed120996` |
| 10 | `10-WsBasicsMentorLesson.jsx` | WebSocket-1 — Jonli panel: server o'zi xabar yuboradi | WebSocket-1 — Живая панель: сервер сам присылает сообщение | 26 | 486 KB | `8a2cfbbc7d293e995b3ec5640444fc30` |
| 11 | `11-WsReconnectMentorLesson.jsx` | WebSocket-2 — Ulanish uzilsa: buzamiz va tuzatamiz | WebSocket-2 — Если соединение оборвалось: ломаем и чиним | 26 | 659 KB | `45203d7ba413f03982377e82bc384d81` |
| 12 | `12-WebhookMentorLesson.jsx` | Webhook — To'lov xabari: imzo, takror va rad | Webhook — Сообщение об оплате: подпись, повтор и отказ | 25 | 460 KB | `4a6c3c26512dec9dceba5d46f29acff9` |

## Ikki til — bitta fayl

Har faylda o'zbekcha va ruscha birga turadi. Tilni LMS o'zi beradi (`lang: 'uz' | 'ru'`).
CRM'da darsning o'zbekcha va ruscha qatori alohida bo'lsa, **ikkalasiga ham shu bitta fayl** yuklanadi.

## Ovoz

- Darsda mp3 yo'q va ovoz uchun alohida fayl yuklanmaydi. Ovozni platforma beradi:
  dars `useAudio(segments)` orqali ovoz matnini yuboradi, LMS uni ElevenLabs bilan o'qiydi.
- Har ovoz matni `[O'zbekcha tallaffuz]` yoki `[Русское произношение]` bilan boshlanadi.
  Inglizcha ibora `[English pronunciation] … [end]` ichida turadi.
- Saytdagi ovoz boshqa: u yerda vaqtincha edge-tts ishlatilgan. LMS'da ovoz ElevenLabs bilan chiqadi.
- **Yuklagandan keyin tekshiring:** bitta darsni o'zbekcha va ruscha ochib, 2–3 ekranini tinglang.
  Ovoz tugagach «Davom» tugmasi ochilishi kerak.

## CRM tekshiruvi chiqarishi mumkin bo'lgan ogohlantirishlar

- Eski Chromium 79 ogohlantirishlari (`.at()`, `:has()` va boshqalar) — yuklashni to'xtatmaydi.
- `09-GithubActionsMentorLesson.jsx` ichida README misoli sifatida
  `https://github.com/.../badge.svg` manzili **matn bo'lib** turadi. Bu manzildan rasm yuklanmaydi.
  CRM uni «tashqi media» deb XATO qilib ko'rsatsa, bizga ayting.
