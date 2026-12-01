# F-1201-01 — CRM «Backend: Node-Express + PostgreSQL» (modul 75): sarlavhalar va tartib

Lead mentor CRM qatorlaridagi sarlavhalarni ko'rgan. Ular dars ichidagi nomlardan farq qiladi va e'tirozlarning bir qismi
(#2, #3, #7, #12, #15) faqat shu sarlavhalarga tegishli. Bularni CRM'da **qo'lda** o'zgartirish kerak — kodda emas.
Taklif: CRM sarlavhasi = dars ichidagi nom (LMS_REESTR.json `nom_uz` / `nom_ru`).

## 1. Tartib o'zgarishi (8 ↔ 9)
CRM'da **2471 «API va Postman»** qatori **2469 «CRUD backend'da»** qatoridan OLDIN tursin
(amaliyot Postman, `req.body`, 201 ni ishlatadi — ular API darsida tushuntiriladi).

## 2. Sarlavhalar (yangi tartibda)
| # | CRM qatori | Hozir CRM'da (uz) | Taklif uz | Taklif ru | Mentor |
|---|---|---|---|---|---|
| 1 | 2462 | JSON va jadvallar: ma'lumot qayerda yashaydi? | Ma'lumot va bog'lanishlar: JSON, jadval, sxema | Данные и связи: JSON, таблицы, схема | — |
| 2 | 2463 | Data model: nimani saqlayman va nega? | Ilova nimani eslab qolsin? | Что приложению запомнить? | **#2** |
| 3 | 2464 | SQL yoki NoSQL: nega PostgreSQL? (ru ham o'zbekcha) | SQL vs NoSQL — nega PostgreSQL | SQL vs NoSQL — почему PostgreSQL | **#3** |
| 4 | 2465 | Node.js va Express: birinchi serverim | Node.js — birinchi serveringiz | Node.js — первый сервер | — |
| 5 | 2466 | Routing: so'rovlarni manzilga yo'naltiraman | Routing: server so'rovni qanday topadi | Роутинг: как сервер находит запрос | — |
| 6 | 2467 | PostgreSQL so'rovlari: baza bilan gaplashaman | PostgreSQL so'rovlar — CRUD + AI bilan | Запросы PostgreSQL — CRUD + ИИ | — |
| 7 | 2468 | .env va xavfsizlik: himoya — bu ishonch | Sinfdoshingiz sahifangizni ochsa, nimani ko'radi? | Что увидит одноклассник, открыв вашу страницу? | **#7** — sarlavha darsda yo'q `.env` ni va'da qilardi |
| 8 | **2471** | API va Postman: front backend bilan qanday gaplashadi? | API va Postman — front backend bilan qanday gaplashadi | API и Postman — как фронт говорит с бэком | **#9** tartib |
| 9 | **2469** | CRUD backend'da: Express + PostgreSQL | Praktika: Backend CRUD — AvtoIjara | Практика: Backend CRUD — AvtoIjara | **#8** tartib |
| 10 | 2472 | Fullstack: frontni backendga ulayman | Praktika: Fullstack ulash — AvtoIjara | Практика: Fullstack связка — AvtoIjara | — |
| 11 | 2473 | JWT va autentifikatsiya: kim kirishi mumkin? | Autentifikatsiya va .env — login, JWT, maxfiy kalitlar | Аутентификация и .env — логин, JWT, секреты | **#11** — pastga qarang |
| 12 | 2474 | Baza sxemasi — PRD hujjatining bir qismi | Ilova nimani yozib qoladi? | Что приложение записывает? | **#12** — darsda «PRD» so'zi yo'q |
| 13 | 2475 | Loyiha kuni: React + Node.js + PostgreSQL | Praktika: Loyiha kuni — AvtoStoyanka | Практика: Проектный день — AvtoStoyanka | — |
| 14 | 2476 | Fidbek: sinfdoshlar fikri bo'yicha tuzataman | Praktika: Feedback bilan yaxshilash — AvtoStoyanka | Практика: Доработка по фидбеку — AvtoStoyanka | — |
| 15 | 2477 | Arxitektura sxemasi — vizual питч (kirill so'z) | «Qanday ishlaydi?» deb so'rashsa | Если спросят: «Как это работает?» | **#15** |

## 3. #11 «JWT darsi bo'sh» — CRM'da ko'rish kerak
Bizda dars to'liq: `src/4-Modull/AuthEnvLesson.jsx` (21 ekran), 12.11 da `11-AuthEnvLesson-v7.jsx` yuklangan,
CRM yozuvlari **16405 (uz)** va **16404 (ru)**. Mentor 2473-qatorni bo'sh ko'rgan bo'lsa: shu qatorda «JSX dars
(Lesson Runner)» yozuvlari bormi, faylmi yoki bo'sh yozuvmi — CRM'da ochib qarash kerak. Natijasini aytsangiz,
qayta yuklash paketini tayyorlayman.
