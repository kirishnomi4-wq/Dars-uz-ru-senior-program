#!/usr/bin/env python3
"""PM mentor kursi (F-1201-20): har dars MD'si (manba-haqiqat) → src/mentor-kurs/<papka>/parts/03-matn.gen.jsx.
Umumiy generator (pm-custdev-matn.py dan): python3 dev/pm-matn.py <md fayl> <src papka nomi> [--demo]
Qo'shimcha turlar: Saralash (Sort) · Zanjir yig'ish (Chain) · Hisob / RICE kalkulyatori (Calc); «Kartalar», «Ro'yxat» jadvallari va raqamli ro'yxat MDT ga.
Asos: feedback/F-1029-02-mentor-kurs/dev/wh-matn.py (texnik kurs generatori) + PM ekran turlari:
  «satr bosiladi» (DocCheck) · «Hammasini topish» (FindAll) · «Trenajyor» · Practice (qadamda buyruq emas — «do» matni).
Ishlatish (repo ildizidan): python3 feedback/F-1201-20-pm-mentor-kurs/dev/pm-custdev-matn.py [--demo]
  --demo — ⟨AI⟩ belgili ekranlar (AI natijasi hali yo'q) o'tkazib yuboriladi; busiz ⟨AI⟩ bo'lsa yig'ish TO'XTAYDI.
Segment: «N. **kalit ==qizil==**» + «Ovoz: «…»» (+ ixtiyoriy «Bosish: «…»» — sahnada bosiladigan act segmenti, M52).
Qo'lda tahrirlanmaydi: matn o'zgarsa — MD tahrirlanadi va skript qayta yurgiziladi.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
MD = (ROOT / 'feedback/F-1201-20-pm-mentor-kurs' / ARGS[0]) if ARGS else ROOT / 'feedback/F-1201-20-pm-mentor-kurs/11-CustDev-mentor-v1.md'
OUT = ROOT / 'src/mentor-kurs' / (ARGS[1] if len(ARGS) > 1 else 'pm-custdev') / 'parts/03-matn.gen.jsx'
DEMO = '--demo' in sys.argv

def code_html(s):
  s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
  return re.sub(r'`([^`]+)`', r'<code>\1</code>', s)

def plain(s):
  return re.sub(r'\*\*(.+?)\*\*', r'\1', re.sub(r'`([^`]+)`', r'\1', s))

def bold_html(s):
  return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', code_html(s))

def key_html(sid, key):
  if '==' not in key:
    sys.exit(f'qizil bo\'lak yo\'q (==…==): {sid} → {key!r}')
  key = re.sub(r'==(.+?)==', '\x01\\1\x02', key)
  return code_html(key).replace('\x01', '<b>').replace('\x02', '</b>')

def table_rows(block, ncols, skip_first=('#', 'Holat', 'Chiqdi')):
  rows = []
  for line in block.split('\n'):
    m = re.match(r'^\s*\|(.+)\|\s*$', line)
    if not m:
      if rows: break
      continue
    cells = [c.strip() for c in m.group(1).split('|')]
    if len(cells) != ncols or all(re.fullmatch(r'-+', c) for c in cells): continue
    if rows == [] and cells[0] in skip_first: continue
    rows.append(cells)
  return rows

src = MD.read_text()
chunks = re.split(r'\n## (\d+) · ', src)
screens, skipped = {}, []
for i in range(1, len(chunks), 2):
  n = int(chunks[i]); body = chunks[i + 1].split('\n## ')[0]
  if '⟨AI' in body:
    if DEMO: skipped.append(n); continue
    sys.exit(f'{n}-ekran: ⟨AI⟩ — Gemini natijasi hali yozilmagan (manba/custdev-ai/). Demo uchun: --demo')
  head = body.split('\n')[0]
  typ = head.split('←')[1].strip() if '←' in head else ''
  typ = re.sub(r'`', '', typ)
  kind = ('MCRetry' if typ.startswith('MCRetry') else 'DocCheck' if typ.startswith('satr bosiladi') else 'FindAll' if typ.startswith('Hammasini topish')
          else 'Trainer' if typ.startswith('Trenajyor') else 'Sort' if typ.startswith('Saralash') else 'Chain' if typ.startswith('Zanjir') else 'Calc' if (typ.startswith('Hisob') or typ.startswith('RICE')) else 'Practice' if typ.startswith('Practice') else 'Screen27' if typ.startswith('Screen27')
          else 'Screen28' if typ.startswith('Screen28') else 'Lesson')
  sc = {'type': kind}
  m = re.search(r'^- Kicker: `([^`]+)`(?: · Eyebrow: `([^`]+)`)?(?: · Sarlavha: \*\*(.+)\*\*)?', body, re.M)
  if m:
    sc['kicker'] = m.group(1)
    if m.group(2): sc['eyebrow'] = m.group(2)
    if m.group(3): sc['title'] = plain(m.group(3))
  if 'title' not in sc:
    m = re.search(r'^- Sarlavha: \*\*(.+?)\*\*', body, re.M)
    if m: sc['title'] = plain(m.group(1))
  ml = re.search(r"`lockHint`: «(.+?)»", body)
  if ml: sc['lockHint'] = plain(ml.group(1))
  segs = []
  for sm in re.finditer(r'^(\d)\. \*\*(.+?)\*\*\s*\n\s+Ovoz: «(.+?)»(?= ·|\s*$)', body, re.M):
    k = int(sm.group(1)); sl = 'x' if k == 0 else 'abcdefghi'[k - 1]
    seg = [sl, key_html(f'{n}{sl}', sm.group(2)), sm.group(3)]
    ma = re.match(r'[^\n]*\n\s+Bosish: «(.+?)»\s*$', body[sm.end():], re.M)
    if ma: seg.append(bold_html(ma.group(1)))
    elif k == 0: sys.exit(f'{n}x: «Bosish: «…»» satri yo\'q')
    mu = re.match(r'[^\n]*\n\s+Muqobil: «(.+?)»\s*$', body[sm.end():], re.M)
    if mu: sc['alt_' + sl] = mu.group(1)
    segs.append(seg)
  if segs: sc['seg'] = segs
  def grab(label):
    mm = re.search(r'^- ' + label + r'[^:\n]*: «(.+?)»(?=\s*·\s|\s*$)', body, re.M)
    return mm.group(1) if mm else None
  def table_all(label):
    mm = re.search(r'^- ' + label + r'[^\n]*:\n((?:\s*\|.*\n)+)', body, re.M)
    if not mm: return None
    rows = []
    for line in mm.group(1).split('\n'):
      m2 = re.match(r'^\s*\|(.+)\|\s*$', line)
      if not m2: continue
      cells = [plain(c.strip()) for c in m2.group(1).split('|')]
      if all(re.fullmatch(r'-+', c) for c in cells): continue
      rows.append(cells)
    return rows[1:] if rows else None
  for lbl, kk in (('Kartalar', 'cards'), ("Ro'yxat", 'items')):
    tt = table_all(lbl)
    if tt: sc[kk] = tt
  mlist = re.search(r"^- Ro'yxat[^\n]*:\n((?:  \d\. .*\n)+)", body, re.M)
  if mlist:
    sc['lines'] = [plain(re.sub(r'\s*←.*$', '', re.sub(r'^  \d\. ', '', l))) for l in mlist.group(1).strip('\n').split('\n')]
    sc['target'] = next((i for i, l in enumerate(mlist.group(1).strip('\n').split('\n')) if '←' in l), None)
  mf = re.search(r"^- Tuzatilgan \(`fixed`\): (.+)$", body, re.M)
  if mf: sc['fixedNote'] = plain(mf.group(1))
  if kind in ('MCRetry', 'DocCheck', 'FindAll', 'Sort', 'Chain', 'Calc'):
    sc['q'] = grab(r'Ovoz')
    sc['ok'] = grab(r"To'g'ri \(")
    ms = re.search(r"· qisqa: «(.+?)»\s*$", body, re.M) or re.search(r"^- Qisqa \(`okShort`\): «(.+?)»(?=\s*·\s|\s*$)", body, re.M)
    if ms: sc['okShort'] = code_html(ms.group(1))
    mh = re.search(r"^- Maslahat[^:\n]*: «(.+?)»(?=\s*·\s|\s*$)", body, re.M)
    if mh: sc['hint'] = plain(mh.group(1))
    mt = re.search(r"^- Shart \(`task`\): «(.+?)»(?=\s*·\s|\s*$)", body, re.M)
    if mt: sc['task'] = bold_html(mt.group(1))
    md = re.search(r"^- Demak: «(.+?)»\s*$", body, re.M)
    if md: sc['demak'] = code_html(md.group(1))
    mv = re.search(r"^- Variantlar \(to'g'risi — (\d)\): (.+)$", body, re.M)
    if mv:
      sc['correct'] = int(mv.group(1)) - 1
      sc['opts'] = [plain(re.sub(r'^\d ', '', o)) for o in mv.group(2).split(' · ')]
    mw = re.search(r"^- (?:Xato izohlari|Xato bosilsa[^:]*): (.+)$", body, re.M)
    if mw:
      sc['wrong'] = {int(a) - 1: plain(b) for a, b in re.findall(r'(\d) — «(.+?)»(?=\s*·\s|\s*$)', mw.group(1))}
  if kind == 'Practice':
    mq = re.search(r'^- Qadamlar:\n((?:\s*\|.*\n)+)', body, re.M)
    if mq:
      sc['steps'] = [{'t': plain(r[1]), 'do': plain(r[2]), 'exp': plain(r[3])} for r in table_rows(mq.group(1), 4)]
    mp = re.search(r"^- Isbot: «(.+?)» · placeholder: «(.+?)»", body, re.M)
    if mp: sc['proof'] = {'label': plain(mp.group(1)), 'placeholder': plain(mp.group(2))}
    mtr = re.search(r'^- «(?:Boshqacha chiqdimi|Qiynalyapsizmi)\?»[^\n]*:\n((?:\s*\|.*\n)+)', body, re.M)
    if mtr:
      sc['trouble'] = [[plain(r[0]), plain(r[1])] for r in table_rows(mtr.group(1), 2) if not r[0].startswith('Hech biri emas')]
  for lbl, kk in (('kirish', 'v_intro'), ("o'tdi", 'v_pass'), ("o'tmadi", 'v_fail')):
    mo = re.search(r"^- Ovoz \(" + lbl + r"\): «(.+?)»\s*$", body, re.M)
    if mo: sc[kk] = mo.group(1)
  if kind == 'Screen27':
    fin = []
    for row in re.findall(r'^  \| (\d) \| (.+?) \| (.+?) \| (\d) \| (.+?) \| (\d+) \|$', body, re.M):
      fin.append({'q': plain(row[1]), 'o': [plain(x) for x in row[2].split(' · ')], 'c': int(row[3]) - 1, 'e': plain(row[4]), 's': int(row[5])})
    sc['final'] = fin
  screens[n] = sc

def _walk(v):
  if isinstance(v, dict): return [x for vv in v.values() for x in _walk(vv)]
  if isinstance(v, list): return [x for vv in v for x in _walk(vv)]
  return [v]
bad = []
for n, sc in screens.items():
  for x in _walk(sc):
    if isinstance(x, str) and x.count('«') != x.count('»'): bad.append(f'{n}: yopilmagan « — {x[:70]}')
  if sc['type'] in ('Lesson', 'Practice', 'Trainer', 'Chain') and not sc.get('seg'): bad.append(f'{n}: segment yo\'q')
  if sc['type'] == 'Practice' and not (sc.get('steps') and sc.get('proof') and sc.get('trouble')): bad.append(f'{n}: amaliyot to\'liq emas')
  if sc['type'] == 'MCRetry' and not (sc.get('q') and sc.get('ok') and sc.get('opts') and sc.get('demak')): bad.append(f'{n}: MC to\'liq emas')
  if sc['type'] in ('DocCheck', 'FindAll') and not (sc.get('q') and sc.get('ok') and sc.get('task') and sc.get('hint')): bad.append(f'{n}: {sc["type"]} to\'liq emas')
  if sc['type'] in ('Sort', 'Chain') and not sc.get('cards'): bad.append(f'{n}: {sc["type"]} — Kartalar jadvali yo\'q')
  if sc['type'] == 'Screen27' and len(sc.get('final', [])) != 8: bad.append(f'{n}: FINAL {len(sc.get("final", []))}')
  for s in sc.get('seg', []):
    if len(s[2].split()) > 60: bad.append(f'{n}{s[0]}: ovoz {len(s[2].split())} so\'z (>60)')
    w = len(re.sub(r'<[^>]+>', '', s[1]).split())
    if w < 7 or w > 18: bad.append(f'{n}{s[0]}: kalit {w} so\'z (M6: 7–18)')
    if re.search(r'[/+=%×]', s[2]): bad.append(f'{n}{s[0]}: ovozda belgi (M21)')
  if sc['type'] == 'Lesson' and sc.get('seg') and n != 1 and sc['seg'][0][0] != 'x' and not re.sub(r'<[^>]+>', '', sc['seg'][-1][1]).startswith('Xulosa'):
    bad.append(f'{n}: oxirgi segment «Xulosa» emas (M5)')
_qs = [(f'{n}', sc['opts'], sc['correct']) for n, sc in screens.items() if sc.get('opts')] + [(f'sinov {i + 1}', q['o'], q['c']) for sc in screens.values() for i, q in enumerate(sc.get('final', []))]
_L = lambda o: [len(x) for x in o]
_long = [n for n, o, c in _qs if _L(o)[c] == max(_L(o)) and _L(o).count(max(_L(o))) == 1]
_short = [n for n, o, c in _qs if _L(o)[c] == min(_L(o)) and _L(o).count(min(_L(o))) == 1]
if len(_long) > len(_qs) // 4: bad.append(f"M48: to'g'risi eng uzun {len(_long)} > {len(_qs) // 4}: {', '.join(_long)}")
if len(_short) > len(_qs) // 4: bad.append(f"M48: to'g'risi eng qisqa {len(_short)} > {len(_qs) // 4}: {', '.join(_short)}")
if bad: sys.exit('\n'.join(bad))

OUT.parent.mkdir(parents=True, exist_ok=True)
js = json.dumps(screens, ensure_ascii=False, indent=1)
OUT.write_text(
  '\n// ============================================================\n'
  f'//  PM mentor darsi MATNLARI — AVTO: feedback/F-1201-20-pm-mentor-kurs/dev/pm-matn.py (manba: {MD.name})\n'
  '//  QO\'LDA TAHRIRLANMAYDI: matn MD\'da o\'zgaradi, keyin skript qayta yurgiziladi.\n'
  '// ============================================================\n'
  f'const MDT = {js};\n')
types = {}
for sc in screens.values(): types[sc['type']] = types.get(sc['type'], 0) + 1
print(f'yozildi: {OUT.relative_to(ROOT)} · ekran {len(screens)} · segment {sum(len(s.get("seg", [])) for s in screens.values())} · {types}' + (f' · ⟨AI⟩ o\'tkazildi: {skipped}' if skipped else ''))
print(f"M48: savollar {len(_qs)} · to'g'risi yagona eng uzun {len(_long)} {_long} · eng qisqa {len(_short)} {_short}")
