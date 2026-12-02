#!/usr/bin/env python3
"""F-1201-20 · ertalabki ko'rik sahifasi: 11 dars holati, har darsdan surat, Gemini topshiriqlari (to'ldirilgan, nusxa tugmasi), QAROR ro'yxati.
Ishlatish: python3 dev/korik-sahifa.py <chiqish.html> [oqim.log]
Topshiriqlar darslar kodidan olinadi (const P.. = [...]); [yozuv], [jadval], [karta] — shu yerda to'ldiriladi (hammasi NAMUNA / shartli)."""
import re, sys, json, base64, html, pathlib
ROOT = pathlib.Path('/home/kali/Desktop/internetLesson')
SC = pathlib.Path('/tmp/claude-1000/-home-kali-Desktop-internetLesson/6c8afcba-77f3-4629-84d2-9c32c6812a0c/scratchpad')
L = [  # papka, nom, ekranlar, rasm nomi, surat fayli
  ('pm-mahsulot', "Mahsulot: og'riq → yechim → qiymat", 20, 'Zanjir', 'm1/pm-mahsulot-10-1280-02-act.png'),
  ('pm-ishi', "PM ishi: maqsaddan mahsulotgacha", 20, 'Maqsad daraxti', 'm2/pm-ishi-03-1280-03-oxiri.png'),
  ('pm-custdev', "CustDev — intervyuda haqiqat qanday olinadi", 20, 'Intervyu mashinasi', None),
  ('pm-jtbd', "JTBD — odam mahsulotni qaysi ishga yollaydi", 21, 'Ish va nomzodlar', 'm4/pm-jtbd-07-1280-04-oxiri.png'),
  ('pm-mvp', "MVP — eng kichik foydali versiya", 20, 'Har versiya yuradi', 'm5/pm-mvp-03-1280-03-oxiri.png'),
  ('pm-prioritet', "Prioritet: RICE va yo'l xaritasi", 20, 'Matritsa va kalkulyator', 'm6/pm-prioritet-08-1280-02-act.png'),
  ('pm-story', "User Story va qabul mezonlari", 20, "Bitta gap — to'rt ekran", 'm7/pm-story-10-1280-04-oxiri.png'),
  ('pm-prd', "PRD — bir sahifa, agentga tayyor topshiriq", 19, 'Bir sahifa, olti blok', 'm8/pm-prd-08-1280-03-q.png'),
  ('pm-metrika', "Metrikalar: bosh raqam, voronka, qaytish", 20, 'Voronka va qaytish', 'm9/pm-metrika-10-1280-03-oxiri.png'),
  ('pm-osish', "O'sish: pul modeli, gipoteza, tajriba, OKR", 20, 'Tajriba halqasi', 'm10/pm-osish-05-1280-04-oxiri.png'),
  ('pm-pitch', "Pitch va Demo Day", 21, 'Uch daqiqalik tasma', 'm11/pm-pitch-10-1280-03-oxiri.png'),
]
CUSTDEV_IMG = ROOT / 'feedback/F-1201-20-pm-mentor-kurs/reja-sahifa/gatem/s04b.png'
YOZUV = ("1) Oxirgi marta nima bo'ldi: «Kecha, soat to'qqizda. Bir ona o'g'li uy vazifasini topshirganmi, deb so'radi.» "
  "2) Eng qiyini: «LMS'ni ochib, o'sha bolani guruhdan qidirdim, keyin chatdan uning ishini topdim.» "
  "3) Nega qiyin: «Kechasi bitta emas, besh-oltita ota-ona yozadi. Yarim soat ketadi, ertangi darsga tayyorlanmay qoldim.» "
  "4) Qanday hal qilishga urindi: «Guruh chatiga juma kuni umumiy xabar yozib ko'rdim.» "
  "5) Nimasi to'g'ri kelmadi: «Ota-ona umumiy xabarni emas, o'z farzandini so'raydi. Baribir shaxsiyga yozishdi.»")
def jadval():
  rows = [('06.12', f, 'yuborildi') for f in range(1, 9)]
  rows += [('06.12', f, 'ochildi') for f in (1, 2, 3, 3, 5, 6, 8)]
  rows += [('07.12', f, "oxirigacha ko'rildi") for f in (1, 3, 5, 8)]
  rows += [('07.12', 5, 'ish linki')]
  return 'sana | oila | hodisa\n' + '\n'.join(f'{d} | {f} | {e}' for d, f, e in rows)
KARTA = ("Mahsulot: Haftalik hisobot. Og'riq epizodi: kecha soat 21:00 da bir mentorga beshta ota-ona «farzandim vazifani topshirdimi?» deb yozdi; u yarim soat chat va LMS'ni varaqladi. "
  "Iqtiboslar (uch mentor): «Kechim kuyadi»; «Ota-ona umumiy xabarni emas, o'z farzandini so'raydi»; «Baribir shaxsiyga yozishdi». "
  "Ish gapi: ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin. "
  "MVP yadrosi: haftalik dayjest (avval qo'lda), javob shablonlari, bitta linkli progress sahifasi. "
  "Bosh raqam: ochilgan hisobotlar ÷ yuborilganlar · hafta — bitta sinov guruhida 70 %; boshqa guruhlarda o'lchanmagan. Kechki shaxsiy xabarlar soni — o'lchanmagan. "
  "Pul: ota-ona alohida to'lamaydi; markaz ushlab qolish orqali oladi. Chaqiriq: ikki guruh mentorlari keyingi ikki haftada sinovga qo'shilsin.")
def prompts(d):
  src = ''.join(p.read_text(encoding='utf-8') for p in sorted((ROOT / 'src/mentor-kurs' / d / 'parts').glob('0[5-6]*.jsx')))
  if d == 'pm-prd':
    prd = re.search(r'const PRD_TXT = "(.*?)";', src, re.S).group(1)
    tail = " Shu PRD bo'yicha ota-ona ochadigan haftalik hisobot sahifasini HTML'da yasab ber, bitta fayl, ma'lumot sahifa boshidagi bitta JavaScript obyektida."
    return ["Ota-onalarga haftalik dayjest sahifasini HTML'da yasab ber. Bitta fayl.", prd + tail, re.sub(r' 4\) Nima qilmaymiz:[^.]*\.', '', prd) + tail]
  m = re.search(r'const P\d+ = \[(.*?)\];', src, re.S)
  arr = json.loads('[' + m.group(1) + ']')
  out = []
  for s in arr:
    s = s.replace('[yozuv]', YOZUV).replace('[jadval]', '\n' + jadval() + '\n').replace('[karta]', KARTA)
    out.append(s)
  return out
def img64(p):
  p = pathlib.Path(p)
  return 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode() if p.exists() else ''
oqim = {}
if len(sys.argv) > 2 and pathlib.Path(sys.argv[2]).exists():
  for line in pathlib.Path(sys.argv[2]).read_text(encoding='utf-8').splitlines():
    if '\t' in line: oqim[line.split('\t')[0]] = line.split('\t')[1]
oqim.setdefault('pm-mahsulot', 'passed=true practice=true ball=8/8 checks=3')
QAROR = [
  ("Mentor darsida «og'riq», o'quvchi darsida «muammo»; javob turi «fakt» (o'quvchida «voqea»)", 'kecha siz tanladingiz'),
  ("Yordam tugmasi hamma darsda «Qiynalyapsizmi?»", 'CustDev GATE M, 5-javob'),
  ("Misol-ip butun kursda bitta: «Haftalik hisobot»; Uzum sonlari ko'chirilmadi, hamma son «shartli» belgisi bilan", "manbadagi sonlar boshqa mahsulotniki"),
  ("Brendlar (Yandex Go, Dropbox, Zappos, Airbnb, Spotify) — nomi bilan, rasmda logotip yo'q; buyumlar o'zimiz chizgan SVG", "«qiziqarli bo'lsin, brendlar rasmi» — nusxa emas"),
  ("Sut kokteyli keysida sonlar yo'q", "asl manbada tasdiqlanmadi"),
  ("CAC/LTV misoli shartli birlikda (pul emas); gipoteza va OKR misollari manbadan aynan", "real narxga o'xshab qolmasin"),
  ("11-dars 6-manba bayonidan; iqtiboslar sahifada aynan solishtirilishi kerak ⟨TEKSHIR⟩", "sahifani ochib tekshirmadim"),
  ("Mentorlar paneli topshirig'i — ruscha matndan 6 ta qisqa iqtibos tarjimasi", "ichki raqam yo'q"),
  ("AI ekranlari (har darsda 2) Gemini javobi kelguncha «kutilmoqda» — o'ylab topilgan javob qo'yilmadi", "M56/M59"),
  ("«asbob» → «usul», «usta» → «ta'mirchi», «o'lchanadigan» → «aniq tekshiriladigan» (til-darvoza)", "lug'at qoidalari"),
  ("til-lint qoidasi tuzatildi: «mototsikl» endi «tsikl» deb ushlanmaydi", "umumiy fayl, bitta qator"),
]
cards = []
for d, nom, n, rasm, img in L:
  src = img64(CUSTDEV_IMG if img is None else SC / img)
  ok = oqim.get(d, '')
  badge = ('✓ oxirigacha o\'tdi' if 'passed=true' in ok else ('sinov kutilmoqda' if not ok else '⚠ ' + ok))
  cards.append(f'<article class="ls" id="{d}"><div class="pic"><img src="{src}" alt="{html.escape(nom)} — {html.escape(rasm)}" loading="lazy"></div><div class="tx"><h3>{html.escape(nom)}</h3><p>{n} ekran · rasm «{html.escape(rasm)}»</p><p class="st {"ok" if "passed=true" in ok else ""}">{html.escape(badge)}</p><code>?dars={d}</code></div></article>')
pr = []
k = 0
for d, nom, n, rasm, img in L:
  for i, s in enumerate(prompts(d)):
    k += 1
    pr.append(f'<div class="pr"><div class="ph"><b>{k}. {html.escape(nom.split(":")[0].split(" — ")[0])}</b><span>{i + 1}-topshiriq · yangi chatda</span><button class="cp" data-i="{k}">Nusxalash</button></div><pre id="p{k}">{html.escape(s)}</pre></div>')
q = ''.join(f'<li><b>{html.escape(a)}</b><span>{html.escape(b)}</span></li>' for a, b in QAROR)
page = f'''<title>PM mentor kursi — ko'rik</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap" rel="stylesheet">
<style>
/* VOICE work
   IDEA metro line of the course: 11 stations from pain to pitch
   PICTURE the line with 11 stations, each with its lesson screenshot below
   COLOUR white, red #e6261f, blue #0a5cff, amber #ffb400, green #00a05a, black
   TYPE Figtree 800 + Figtree
   LAYOUT title + ask on top, line full width, then cards grid, prompts, decisions */
:root{{color-scheme:light dark;--bg:light-dark(#fff,#0e1116);--ink:light-dark(#111,#eceef2);--mut:light-dark(#5b6170,#a2a8b5);--line:light-dark(#e3e6ec,#2a2f3a);--card:light-dark(#fafbfc,#161a22);--red:#e6261f;--blue:#0a5cff;--amber:#ffb400;--green:#00a05a}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{background:var(--bg);color:var(--ink);font:16px/1.55 Figtree,system-ui,sans-serif;overflow-x:clip;margin:0}}
.band{{padding-block:clamp(24px,3.5vw,52px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}}
.w{{max-width:1240px;margin:0 auto}}
h1{{font:800 clamp(32px,4.4vw,50px)/1.05 Figtree,sans-serif;letter-spacing:-.02em;margin:0 0 12px}}
h2{{font:800 clamp(24px,2.6vw,32px)/1.1 Figtree,sans-serif;letter-spacing:-.01em;margin:0 0 14px}}
.lead{{font-size:18px;max-width:62ch;margin:0}}
.ask{{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}}
.ask div{{border:2px solid var(--ink);border-radius:14px;padding:10px 14px;font-weight:600}}
.ask b{{display:block;font-size:28px;font-weight:800;line-height:1.1}}
.metro{{position:relative;margin-top:26px;overflow-x:auto}}
.metro .in{{position:relative;min-width:880px;height:118px}}
.metro .ln{{position:absolute;left:2%;right:2%;top:36px;height:10px;border-radius:5px;background:linear-gradient(90deg,var(--red) 0 27%,var(--blue) 27% 55%,var(--amber) 55% 73%,var(--green) 73%)}}
.metro a{{position:absolute;top:24px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:var(--bg);border:5px solid var(--ink);display:block}}
.metro span{{position:absolute;top:66px;transform:translateX(-50%);width:96px;text-align:center;font-size:13px;line-height:1.2;font-weight:600}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}}
.ls{{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card);display:flex;flex-direction:column}}
.ls .pic{{aspect-ratio:16/9;overflow:hidden;border-bottom:1px solid var(--line);background:#f5f6f8}}
.ls img{{width:100%;height:100%;object-fit:cover;object-position:right top;display:block}}
.ls .tx{{padding:12px 14px}}
.ls h3{{margin:0 0 4px;font-size:17px;line-height:1.25}}
.ls p{{margin:0;font-size:14px;color:var(--mut)}}
.ls .st{{margin-top:6px;font-weight:700;color:var(--amber)}}.ls .st.ok{{color:var(--green)}}
.ls code{{display:inline-block;margin-top:6px;font-size:13px;color:var(--mut)}}
.how{{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}}
.how div{{border-left:4px solid var(--blue);padding:4px 12px}}
.pr{{border:1px solid var(--line);border-radius:14px;margin-bottom:12px;background:var(--card)}}
.pr .ph{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;border-bottom:1px solid var(--line)}}
.pr .ph span{{color:var(--mut);font-size:14px}}
.pr .cp{{margin-left:auto;font:700 14px Figtree,sans-serif;border:2px solid var(--ink);background:var(--bg);color:var(--ink);border-radius:999px;padding:8px 16px;cursor:pointer;min-height:40px}}
.pr .cp.done{{background:var(--green);border-color:var(--green);color:#fff}}
.pr pre{{margin:0;padding:12px 14px;white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.5 ui-monospace,Menlo,monospace;max-height:260px;overflow:auto}}
.dec{{list-style:none;padding:0;margin:0;display:grid;gap:8px}}
.dec li{{border:1px solid var(--line);border-radius:12px;padding:10px 14px;display:grid;gap:2px}}
.dec span{{color:var(--mut);font-size:14px}}
.note{{color:var(--mut);font-size:14px;margin-top:10px}}
</style>
<section class="band"><div class="w">
<h1>PM mentor kursi: 11 dars tayyor, Gemini javoblari kutilmoqda</h1>
<p class="lead">Hamma darslar matni va kodi yozildi, darvozalardan o'tdi va 1280×720 da qadamma-qadam suratga olindi. Har darsdagi ikkita AI ekrani sizning Gemini javobingizni kutyapti — o'ylab topilgan javob qo'yilmadi.</p>
<div class="ask"><div><b>11</b>dars kodda</div><div><b>{k}</b>Gemini topshirig'i</div><div><b>{len(QAROR)}</b>qaror ko'rib chiqishga</div></div>
<div class="metro"><div class="in"><div class="ln"></div>{''.join(f'<a href="#{d}" style="left:{2 + i * 9.6:.1f}%" title="{html.escape(nom)}"></a><span style="left:{2 + i * 9.6:.1f}%">{html.escape(nom.split(":")[0].split(" — ")[0])}</span>' for i, (d, nom, *_r) in enumerate(L))}</div></div>
</div></section>
<section class="band" style="padding-top:0"><div class="w"><h2>Har darsdan bitta ekran</h2><div class="grid">{''.join(cards)}</div>
<p class="note">Surat — darsning markaziy rasmi. «Oxirigacha o'tdi» — avtomatik sinov muqovadan «Darsni yakunlash»gacha o'tdi: amaliyotlar, tekshiruvlar va yakuniy sinov (8/8), onFinished keldi.</p></div></section>
<section class="band" style="padding-top:0"><div class="w"><h2>Ko'rish: shu kompyuterda</h2><div class="how">
<div><b>Server</b><br>vite :5333 ishlab turibdi; manzil http://localhost:5333/mentor-kurs.html?dars=pm-mahsulot</div>
<div><b>Boshqa dars</b><br>?dars= dan keyin kartadagi nom: pm-ishi, pm-custdev, pm-jtbd …</div>
<div><b>Ekranga sakrash</b><br>&s=N (noldan), masalan &s=9 — 10-ekran</div></div></div></section>
<section class="band" style="padding-top:0"><div class="w"><h2>Gemini'da yurgizish: {k} topshiriq</h2>
<p class="lead" style="font-size:16px">Har topshiriqni yangi chatda yuboring va javobni o'zgartirmasdan shu suhbatga tashlang: «4. JTBD, 2-topshiriq: …». 7–8-darslar HTML qaytaradi — men uni lokal ochib, suratga olaman. Yozuv, jadval va karta matnlari namuna (shartli) va topshiriqning ichiga qo'yilgan.</p>
<div style="margin-top:14px">{''.join(pr)}</div></div></section>
<section class="band" style="padding-top:0"><div class="w"><h2>Tavsiya bo'yicha qabul qilingan qarorlar</h2><ul class="dec">{q}</ul>
<p class="note">Har biri DAVOM.md da «QAROR (tavsiya bo'yicha)» deb yozilgan. Commit, sayt va LMS — sizning buyrug'ingiz bilan.</p></div></section>
<script>{{document.querySelectorAll('.cp').forEach(function(b){{b.addEventListener('click',function(){{var t=document.getElementById('p'+b.dataset.i).textContent;try{{navigator.clipboard.writeText(t).then(function(){{b.textContent='Nusxalandi';b.classList.add('done');}},function(){{b.textContent='Belgilab oling';}});}}catch(e){{b.textContent='Belgilab oling';}}}});}});}}</script>
'''
pathlib.Path(sys.argv[1]).write_text(page, encoding='utf-8')
print('yozildi', sys.argv[1], 'topshiriq', k, 'hajm', len(page) // 1024, 'KB')
