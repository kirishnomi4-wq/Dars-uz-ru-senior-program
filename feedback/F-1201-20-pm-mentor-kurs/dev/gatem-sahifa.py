#!/usr/bin/env python3
"""F-1201-20 · CustDev MD v1 → GATE M ko'rik sahifasi (reja-sahifa/gatem.html). Matn MD'dan avtomatik — qo'lda ko'chirilmaydi.
Ishlatish (repo ildizidan): python3 -I feedback/F-1201-20-pm-mentor-kurs/dev/gatem-sahifa.py
Suratlar: reja-sahifa/gatem/sNN*.png (dev/surat-pm.mjs bilan olingan haqiqiy render, 1280×720).
"""
import html, re, sys
from pathlib import Path
import markdown

D = Path(__file__).resolve().parents[1]
MD = D / '11-CustDev-mentor-v1.md'
OUT = D / 'reja-sahifa/gatem.html'
IMG = D / 'reja-sahifa/gatem'
src = MD.read_text()

def strip_m(s):
  # ichki qonun havolalari (M51, M10 …) sahifada ko'rsatilmaydi — foydalanuvchiga izohsiz raqam berilmaydi
  s = re.sub(r'\s*\((?:M\d+[\w\-–]*(?:[,;]\s*)?)+[^)]*\)', '', s)
  s = re.sub(r'\s*\(M\d+[^)]*\)', '', s)
  return s

def inline(s):
  s = html.escape(s, quote=False)
  s = re.sub(r'==(.+?)==', r'<mark>\1</mark>', s)
  s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
  s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
  s = s.replace('⟨NAMUNA⟩', '<span class="nam">namuna</span>').replace('⟨AI⟩', '<span class="ai">AI javobi kutilmoqda</span>')
  return s

def md(s):
  s = s.replace('⟨NAMUNA⟩', '<span class="nam">namuna</span>').replace('⟨AI⟩', '<span class="ai">AI javobi kutilmoqda</span>')
  s = re.sub(r'==(.+?)==', r'<mark>\1</mark>', s)
  h = markdown.markdown(s, extensions=['tables', 'fenced_code'])
  return h.replace('<table>', '<div class="scroll"><table>').replace('</table>', '</table></div>')

TYPE_UZ = {'Lesson': 'Tushuntirish', 'MCRetry': 'Tekshiruv · variant', 'satr bosiladi': 'Tekshiruv · satr bosiladi', 'Hammasini topish': 'Tekshiruv · hammasini topish',
           'Trenajyor': 'Amaliyot · trenajyor', 'Practice': 'Amaliyot', 'Screen27': "O'z-sinov", 'Screen28': 'Yakun'}
SHOTS = {1: [('s01.png', "Kirish: tanlovdan keyin — uchala savol rasmdan o'tgan")], 2: [('s02a.png', "A suhbat: g'oya bilan, yozuv bo'sh"), ('s02b.png', 'B suhbat va xulosa kartalari')],
         4: [('s04a.png', "Ikkinchi darvoza: «ishlatarmidingiz» → va'da"), ('s04b.png', "Xulosa: voqea savoli uchala darvozadan o'tdi")], 5: [('s05a.png', 'Javobdan oldin'), ('s05b.png', "To'g'ri javobdan keyin: tuzatilgan savol")],
         8: [('s08.png', "Ikki xato bosish va to'g'ri javobdan keyin")], 11: [('s11a.png', "Trenajyor: bo'sh savol tanlandi — javob tokchaga"), ('s11b.png', 'Trenajyor tugadi: yozuvda 5 fakt')],
         12: [('s12a.png', "Mentor o'zi bosadigan «G'oyani aytish»"), ('s12b.png', "Bosgandan keyin: yozuvda 0 fakt")], 13: [('s13.png', "To'rttasi topilgan: har biri voqea savoliga almashgan")]}

def screen_html(n, title, typ, body):
  lines = body.split('\n')
  out, segs, i = [], [], 0
  while i < len(lines):
    m = re.match(r'^(\d)\. \*\*(.+?)\*\*\s*$', lines[i])
    if m:
      key, voice, bos, rest = m.group(2), '', '', []
      i += 1
      while i < len(lines) and (lines[i].startswith('   ') or lines[i].strip() == ''):
        l = lines[i][3:] if lines[i].startswith('   ') else lines[i]
        mv = re.match(r'^Ovoz: «(.+)»(.*)$', l)
        mb = re.match(r'^Bosish: «(.+)»\s*$', l)
        if mv: voice = mv.group(1); tail = mv.group(2).strip(' ·')
        elif mb: bos = mb.group(1)
        elif l.strip(): rest.append(l)
        if lines[i].strip() == '' and i + 1 < len(lines) and not lines[i + 1].startswith('   '): break
        i += 1
      seg = f'<div class="seg"><p class="key">{inline(strip_m(key))}</p>'
      if bos: seg += f'<p class="bos">Mentor bosadi: {inline(bos)}</p>'
      seg += f'<p class="voice">{inline(strip_m(voice)) if voice else ""}</p>'
      if rest: seg += '<div class="extra">' + md(strip_m('\n'.join(rest))) + '</div>'
      seg += '</div>'
      segs.append(seg)
      out.append(f'\n<!--SEG{len(segs) - 1}-->\n')
      continue
    out.append(lines[i]); i += 1
  text = '\n'.join(out)
  h = md(strip_m(text))
  for k, s in enumerate(segs): h = h.replace(f'<!--SEG{k}-->', s).replace(f'<p><!--SEG{k}--></p>', s)
  shots = ''.join(f'<figure><img src="gatem/{f}" alt="{html.escape(c)}" loading="lazy"><figcaption>{html.escape(c)}</figcaption></figure>' for f, c in SHOTS.get(n, []) if (IMG / f).exists())
  tkey = next((v for k, v in TYPE_UZ.items() if typ.startswith(k)), typ)
  live = '<span class="live">ishlaydigan namunada bor</span>' if n in SHOTS else ''
  return (f'<section class="scr" id="e{n}"><header><span class="no">{n}</span><div><h3>{inline(strip_m(title))}</h3>'
          f'<p class="meta"><span class="ty">{html.escape(tkey)}</span>{live}</p></div></header>'
          + (f'<div class="shots">{shots}</div>' if shots else '') + f'<div class="body">{h}</div>'
          f'<label class="fb"><span>{n}-ekran bo\'yicha izohingiz</span><textarea id="fb{n}" rows="2" placeholder="Bo\'sh qoldirsangiz — bu ekran ma\'qul"></textarea></label></section>')

# bo'laklar
head, rest = src.split('\n## 0. Pasport', 1)
pasport, rest = rest.split('\n## A. Darsning tayanchi', 1)
tayanch, rest = rest.split('\n**Darsning rasmi', 1)
_, rest = rest.split('**Darsning ipi:**', 1)
ipi, rest = rest.split('\n', 1)
screens_part, tail = rest.split('\n## «KOD»', 1)
_, savollar = tail.split('## Ochiq savollar ([GATE M])', 1)
blocks = re.split(r'\n## (\d+) · ', screens_part)
scr_html, nav = [], []
for i in range(1, len(blocks), 2):
  n = int(blocks[i]); b = blocks[i + 1]
  first, body = b.split('\n', 1)
  title, typ = (first.split('←') + [''])[:2]
  typ = typ.replace('`', '').strip()
  body = re.sub(r'\n---\s*$', '', body.strip())
  scr_html.append(screen_html(n, title.strip(), typ, body))
  nav.append(f'<a href="#e{n}" class="{"has" if n in SHOTS else ""}">{n}</a>')
segn = len(re.findall(r'^\d\. \*\*', screens_part, re.M))
words = sum(len(m.split()) for m in re.findall(r'Ovoz: «(.+)»', screens_part))
qs = [q for q in re.findall(r'^\d\. (.+)$', savollar.strip(), re.M)]

P1 = re.search(r"\*\*1-topshiriq \(aynan, ekranda\):\*\* «(.+?)»\n", src).group(1)
P2 = re.search(r"\*\*2-topshiriq \(aynan, ekranda\):\*\* «(.+?)»\n", src).group(1)

Q_OPTS = [
  ("Hajm: 20 ekran, ovoz ≈ 20 daqiqa, jami ≈ 1 soat", ["Ma'qul", "Qisqartirish kerak", "Ko'paytirish kerak"]),
  ("Namuna gaplar: mentorlar javobi kelguncha manbadagi gaplar «namuna» yorlig'i bilan turadi, javob kelgach almashtiriladi", ["Ma'qul", "Hozirdanoq boshqacha"]),
  ("O'quvchi darslari ekranda: «7-Modul, 8-dars» + sarlavha; ichki kod (m5-08) faqat ichki hujjatda", ["Ma'qul", "Kod ham ekranda (m5-08)"]),
  ("«Xato qilib ko'ramiz»: mentor «G'oyani aytish»ni o'zi bosadi, keyin keyingi ekranda to'rt savolni topib tuzatadi", ["Ma'qul", "Boshqacha"]),
  ("16-ekrandagi yordam tugmasi nomi", ["«Qiynalyapsizmi?»", "«Boshqacha chiqdimi?» (texnik darslardagidek)"]),
  ("Uyga vazifa: uchta haqiqiy intervyu (1,5–2 soat)", ["Ma'qul", "Ikkita intervyu", "Bitta intervyu"]),
]
q_html = ''.join(
  f'<fieldset class="q" id="q{k + 1}"><legend><b>{k + 1}.</b> {html.escape(t)}</legend><div class="opts">'
  + ''.join(f'<label><input type="radio" name="q{k + 1}" value="{html.escape(o)}"{" checked" if j == 0 else ""}><span>{html.escape(o)}{" — tavsiya" if j == 0 else ""}</span></label>' for j, o in enumerate(opts))
  + f'</div><input class="note" id="qn{k + 1}" type="text" placeholder="Izoh (ixtiyoriy)"></fieldset>' for k, (t, opts) in enumerate(Q_OPTS))

page = f'''<title>CustDev · matn tasdig'i</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
/* VOICE work: tasdiqlash uchun o'qiladigan hujjat
   IDEA mentor darsining o'zi: ekranlar shu darsning haqiqiy suratlari bilan, yozuv varag'i kabi tartib
   PICTURE birinchi ekranda trenajyorning haqiqiy surati
   COLOUR mentor darslari palitrasi: kulrang-oq zamin, qora siyoh, qizil #E2451F urg'u, yashil #12805A fakt
   TYPE Inter 800 sarlavha + Inter matn
   LAYOUT kompyuterda: chapda xulosa va «sizdan kerak», o'ngda surat; telefonda ustma-ust */
:root{{color-scheme:light dark;--bg:light-dark(#F5F6F8,#111317);--paper:light-dark(#FFFFFF,#1A1D23);--ink:light-dark(#0F1115,#ECEEF2);--ink2:light-dark(#4B5162,#B4BAC6);--ink3:light-dark(#8A90A2,#7D8494);--line:light-dark(#E3E6EC,#2B2F38);--acc:#E2451F;--accs:light-dark(#FFF0EB,#3A1D15);--ok:light-dark(#12805A,#4CC795);--oks:light-dark(#E3F5EC,#143326);--warn:light-dark(#B57A00,#E2B54D);--warns:light-dark(#FFF6E0,#33290F)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip;margin:0}}
.band{{padding-block:clamp(24px,3.5vw,48px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}}
.wrap{{max-width:1240px;margin:0 auto}}
h1{{font-size:clamp(30px,4vw,46px);line-height:1.06;letter-spacing:-.02em;font-weight:800;margin:0 0 14px}}
h2{{font-size:clamp(22px,2.4vw,28px);letter-spacing:-.01em;margin:0 0 12px}}
.top{{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:32px;align-items:start}}
.lead{{font-size:18px;color:var(--ink2);margin:0 0 18px}}
.figs{{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 18px}}
.figs div{{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:10px 14px}}
.figs b{{display:block;font-size:24px;font-weight:800;white-space:nowrap}}
.figs span{{font-size:13px;color:var(--ink2)}}
.need{{background:var(--paper);border:1.5px solid var(--acc);border-radius:14px;padding:14px 18px}}
.need h3{{margin:0 0 8px;font-size:17px;color:var(--acc)}}
.need ol{{margin:0;padding-left:20px}}.need li{{margin:4px 0}}
.need a{{color:inherit}}
.hero img{{width:100%;border-radius:14px;border:1px solid var(--line);box-shadow:0 18px 40px rgba(15,17,21,.12);display:block}}
.hero p{{font-size:13px;color:var(--ink3);margin:8px 0 0}}
.prompt{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}}
.pc{{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}}
.pc b{{font-size:15px}}
.pc pre{{margin:0;white-space:pre-wrap;font:14px/1.5 Inter,system-ui,sans-serif;background:var(--bg);border-radius:10px;padding:12px;color:var(--ink)}}
button{{font:600 14px Inter,system-ui,sans-serif;border-radius:10px;border:1.5px solid var(--ink);background:var(--paper);color:var(--ink);padding:9px 14px;cursor:pointer;min-height:40px}}
button.pri{{background:var(--acc);border-color:var(--acc);color:#fff}}
button:focus-visible,textarea:focus-visible,input:focus-visible{{outline:2px solid var(--acc);outline-offset:2px}}
.steps{{margin:10px 0 0;color:var(--ink2);font-size:15px}}
.nav{{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(6px);border-bottom:1px solid var(--line)}}
.nav .wrap{{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding-block:8px}}
.nav a{{display:inline-grid;place-items:center;min-width:34px;height:34px;border-radius:9px;border:1px solid var(--line);background:var(--paper);color:var(--ink);text-decoration:none;font-weight:600;font-size:14px}}
.nav a.has{{border-color:var(--ok);color:var(--ok)}}
.nav .lg{{font-size:13px;color:var(--ink3);margin-left:6px}}
.nav .go{{margin-left:auto}}
.pas{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}}
.pas .card{{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px 18px}}
.scroll{{overflow-x:auto}}
table{{border-collapse:collapse;width:100%;font-size:14px;margin:8px 0}}
th,td{{text-align:left;vertical-align:top;padding:7px 9px;border-bottom:1px solid var(--line)}}
th{{color:var(--ink2);font-weight:600}}
code{{overflow-wrap:anywhere;font:.9em ui-monospace,Menlo,Consolas,monospace;background:var(--bg);border:1px solid var(--line);border-radius:5px;padding:0 4px}}
mark{{background:none;color:var(--acc);font-weight:600}}
.nam{{font-size:12px;font-weight:700;color:var(--warn);background:var(--warns);border-radius:999px;padding:1px 8px;white-space:nowrap}}
.ai{{font-size:12px;font-weight:700;color:#6D3BE4;background:color-mix(in srgb,#6D3BE4 14%,transparent);border-radius:999px;padding:1px 8px;white-space:nowrap}}
.scr{{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:18px 20px;margin:0 0 18px;scroll-margin-top:64px}}
.scr header{{display:flex;gap:14px;align-items:flex-start;margin-bottom:10px}}
.scr .no{{flex:0 0 auto;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--ink);color:var(--paper);font-weight:800;font-size:17px}}
.scr h3{{margin:0;font-size:20px;line-height:1.3}}
.meta{{margin:4px 0 0;display:flex;gap:8px;flex-wrap:wrap}}
.ty{{font-size:13px;color:var(--ink2)}}
.live{{font-size:12px;font-weight:700;color:var(--ok);background:var(--oks);border-radius:999px;padding:1px 9px}}
.shots{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin:4px 0 12px}}
.shots figure{{margin:0}}
.shots img{{width:100%;border-radius:10px;border:1px solid var(--line);display:block}}
.shots figcaption{{font-size:13px;color:var(--ink3);margin-top:5px}}
.body>ul{{padding-left:20px;color:var(--ink2);font-size:15px}}
.body>ul li{{margin:3px 0}}
.seg{{border-left:3px solid var(--acc);padding:8px 0 8px 14px;margin:12px 0}}
.seg .key{{margin:0;font-size:17px;font-weight:600;line-height:1.4}}
.seg .voice{{margin:6px 0 0;font-size:15.5px;color:var(--ink2)}}
.seg .voice::before{{content:"Ovoz: ";font-weight:600;color:var(--ink3)}}
.seg .bos{{margin:6px 0 0;font-size:14px;color:var(--acc);font-weight:600}}
.seg .extra{{font-size:14px;color:var(--ink2)}}
.fb{{display:grid;gap:6px;margin-top:12px;font-size:14px;color:var(--ink2)}}
textarea,.note{{width:100%;font:16px/1.4 Inter,system-ui,sans-serif;border:1.5px solid var(--line);border-radius:10px;padding:9px 11px;background:var(--bg);color:var(--ink)}}
.q{{border:1px solid var(--line);border-radius:14px;background:var(--paper);padding:14px 16px;margin:0 0 12px}}
.q legend{{font-weight:600;padding:0 4px}}
.opts{{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}}
.opts label{{display:flex;gap:8px;align-items:center;border:1.5px solid var(--line);border-radius:10px;padding:8px 12px;cursor:pointer;min-height:44px}}
.opts label:has(input:checked){{border-color:var(--acc);background:var(--accs)}}
.out{{position:sticky;bottom:0;background:var(--paper);border-top:1px solid var(--line);padding-block:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))}}
.out .wrap{{display:flex;gap:12px;align-items:center;flex-wrap:wrap}}
.out span{{color:var(--ink2);font-size:14px}}
@media(max-width:860px){{.top,.prompt,.pas{{grid-template-columns:1fr}}}}
@media(max-width:600px){{table{{font-size:13px}}th,td{{padding:6px 4px}}.scr{{padding:14px}}}}
</style>

<div class="band"><div class="wrap top">
  <div>
    <h1>CustDev — namuna dars matni tayyor</h1>
    <p class="lead">20 ekranning to'liq matni yozildi: har ekran, har ovoz gapi, har tekshiruv. Yangi sahnalardan 8 tasi kodda ishlaydi va suratlari shu sahifada. Matn tasdiqlansa, darsning qolgan qismi quriladi.</p>
    <div class="figs"><div><b>20</b><span>ekran</span></div><div><b>{segn}</b><span>ovoz qadami</span></div><div><b>≈ {round(words / 106)} daq</b><span>ovoz</span></div><div><b>8 / 20</b><span>ekran ishlaydi</span></div></div>
    <div class="need"><h3>Sizdan kerak</h3><ol>
      <li><a href="#gemini">Gemini'da ikkita topshiriq</a> — javobni nusxalab chatga tashlang (2–3 daqiqa).</li>
      <li><a href="#savollar">Oltita savolga javob</a> — tavsiya oldindan belgilangan.</li>
      <li>Ekranlar ostiga izoh (kerak bo'lsa), keyin pastdagi <b>«Javoblarni nusxalash»</b>.</li>
    </ol></div>
  </div>
  <div class="hero"><img src="gatem/s11a.png" alt="Intervyu trenajyori: bo'sh savol tanlanganda javob tokchaga tushadi, voqea savoli yozuvga fakt qo'shadi"><p>Trenajyor (11-ekran), haqiqiy render 1280×720. Suhbatdagi gaplar — namuna: mentorlar javobi kelgach almashtiriladi.</p></div>
</div></div>

<nav class="nav"><div class="wrap">{''.join(nav)}<span class="lg">yashil — ishlaydigan namunada bor</span><a class="go" href="#savollar" style="width:auto;padding:0 12px">Savollar ↓</a></div></nav>

<div class="band" id="gemini"><div class="wrap">
  <h2>Ertalab: Gemini'da ikkita topshiriq</h2>
  <p class="steps">gemini.google.com da <b>har birini yangi chatda</b> yozing (avvalgi suhbat ta'sir qilmasin). Javobni to'liq nusxalab, chatga «1-javob: …», «2-javob: …» deb tashlang. 14–15-ekranlar shu javoblardan quriladi; AI bo'sh savol yozmasa ham — darsda shunday aytiladi.</p>
  <div class="prompt">
    <div class="pc"><b>1-topshiriq · oddiy gap bilan</b><pre id="p1">{html.escape(P1)}</pre><button data-copy="p1">Nusxalash</button></div>
    <div class="pc"><b>2-topshiriq · uch qoida bilan</b><pre id="p2">{html.escape(P2)}</pre><button data-copy="p2">Nusxalash</button></div>
  </div>
</div></div>

<div class="band" style="padding-top:0"><div class="wrap">
  <h2>Pasport va darsning tayanchi</h2>
  <div class="pas"><div class="card">{md(strip_m(pasport))}</div><div class="card">{md(strip_m(tayanch))}<p><b>Darsning ipi:</b> {inline(ipi.strip())}</p><figure style="margin:10px 0 0"><img src="gatem/s00.png" alt="Muqova va darsning rasmi" style="width:100%;border-radius:10px;border:1px solid var(--line)"><figcaption style="font-size:13px;color:var(--ink3);margin-top:5px">Muqova va darsning rasmi: savol → uch darvoza → javob → yozuv</figcaption></figure></div></div>
</div></div>

<div class="band" style="padding-top:0"><div class="wrap">
  <h2>Ekranlar</h2>
  {''.join(scr_html)}
</div></div>

<div class="band" id="savollar"><div class="wrap">
  <h2>Oltita savol</h2>
  {q_html}
</div></div>

<div class="out"><div class="wrap" style="padding-left:max(5vw,16px);padding-right:max(5vw,16px)"><button class="pri" id="copyAll">Javoblarni nusxalash</button><span id="st">Savollar va ekran izohlari bitta matn bo'lib nusxalanadi — chatga qo'ying.</span></div></div>

<script>
{{
const $ = (s) => document.querySelector(s);
const copy = async (txt, btn) => {{ try {{ await navigator.clipboard.writeText(txt); const o = btn.textContent; btn.textContent = 'Nusxalandi ✓'; setTimeout(() => {{ btn.textContent = o; }}, 1600); }} catch (e) {{ btn.textContent = 'Nusxalab bo\\'lmadi — matnni belgilab oling'; }} }};
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => copy(document.getElementById(b.dataset.copy).textContent, b)));
const KEY = 'gatem-custdev-v1';
let saved = {{}}; try {{ saved = JSON.parse(localStorage.getItem(KEY) || '{{}}'); }} catch (e) {{}}
document.querySelectorAll('textarea,.note').forEach((el) => {{ if (saved[el.id]) el.value = saved[el.id]; el.addEventListener('input', () => {{ saved[el.id] = el.value; try {{ localStorage.setItem(KEY, JSON.stringify(saved)); }} catch (e) {{}} }}); }});
document.querySelectorAll('input[type=radio]').forEach((el) => {{ if (saved[el.name] === el.value) el.checked = true; el.addEventListener('change', () => {{ saved[el.name] = el.value; try {{ localStorage.setItem(KEY, JSON.stringify(saved)); }} catch (e) {{}} }}); }});
$('#copyAll').addEventListener('click', (ev) => {{
  const L = ['CustDev MD v1 — GATE M javoblari:'];
  document.querySelectorAll('.q').forEach((q, i) => {{ const c = q.querySelector('input:checked'); const n = q.querySelector('.note').value.trim(); L.push((i + 1) + '. ' + (c ? c.value : '—') + (n ? ' — ' + n : '')); }});
  const fb = [...document.querySelectorAll('textarea')].filter((t) => t.value.trim());
  L.push(fb.length ? 'Ekranlar bo\\'yicha:' : 'Ekranlar bo\\'yicha izoh yo\\'q — matn ma\\'qul.');
  fb.forEach((t) => L.push('>> ' + t.id.slice(2) + '-ekran: ' + t.value.trim()));
  copy(L.join('\\n'), ev.currentTarget);
}});
}}
</script>
'''
OUT.write_text(page)
print(f'yozildi: {OUT} · ekran {len(scr_html)} · segment {segn} · ovoz so\'zi {words} · savol {len(qs)} (sahifada {len(Q_OPTS)})')
