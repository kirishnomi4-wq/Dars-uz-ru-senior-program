# Sinov darslari — LMS paketi (F-1130-03, 01.12.2026; RU qo'shildi — F-1130-04, 01.12 01:40)

AI Startup darslari bilan bir xil texnologiya: LMS ustozni «mentor», bolani «student» qilib ochadi (liveToken),
jonli dars — dars-api (dars-api.coddycamp.uz). Suratlar — CRM media (go.coddycamp.uz/uploads/media_library/…).

| Fayl | lesson_id | Dars | md5 |
|---|---|---|---|
| AiOrgatSinov.jsx | sinov-01-ai-v1 | AI'ni o'zim o'rgataman | 0bbdf45910d5 |
| OyinimSinov.jsx | sinov-02-oyin-v1 | O'yinimni o'zim o'zgartiraman | 5f9046e2cfcb |
| SaytimSinov.jsx | sinov-03-sayt-v1 | AI bilan 20 daqiqada saytim | f5f01a679cc7 |

Har fayl ikki tilli (uz + ru): LMS qaysi tilda ochsa, dars shu tilda.

## AVVAL SHART — server (yuklashdan OLDIN)
Server katalogiga 3 ta yangi lesson_id qo'shildi (`server/data/lesson-catalog.json`). Katalogda yo'q dars ochilmaydi.
1. Commit (foydalanuvchi buyrug'i bilan).
2. `! bash scripts/sync-dars-api.sh main` → GitLab deploy job ▶ → health `catalog` soni +3.

## Keyin — CRM
3 ta faylni CRM'da tanlangan bo'limga yuklash (joyni foydalanuvchi aytadi). Yuklovchi seans: `YUKLASH_PROTOKOLI.md`.

## Tekshirilgan
- `smoke-lms` 3/3 «Hammasi ishlaydi» (yig'ilgan fayl brauzerda; 01.12 01:40 RU bilan qayta yig'ilgan — `CHROME=/usr/bin/google-chrome`).
- Jonli: lokal dars-api, ustoz + 2 o'quvchi — har dars 11/11 (PIN, qulf, ustoz eslatmasi, test statistikasi, CODE STRIKE lobby/savol).
- LMS ichida sinalmagan: kamera ruxsati (LMS iframe) — ishlamasa dars chizish rejimiga o'tadi.
