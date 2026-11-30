#!/usr/bin/env python3
"""RU kod-lug'ati (F-1127-30, M24.3) — 1-qadam: darsning kod/terminal ma'lumotidagi o'zbekcha satrlarni topadi.
Ishlatish (repo ildizidan): python3 feedback/F-1029-02-mentor-kurs/dev/ru-kod-skan.py <dars-papka> [--yangila]
- Manba: src/mentor-kurs/<d>/parts/03b-kod.gen.jsx (`const X = <json>;` — kod fayllari `lines[].t`, terminal `KOD_OUT_*`, panel holatlari).
- O'zbekcha belgisi: o'/g' apostrofli so'z yoki ingliz lug'atida (/usr/share/dict/words) yo'q lotin so'z, istisno — ru/kod/_ok.txt
  (texnik so'zlar, ismlar). Har satr butunligicha (aniq moslik) olinadi.
- --yangila: ru/kod/<d>.json dagi "line" lug'atiga yangi satrlarni bo'sh ("") qo'shadi, eskisiga tegmaydi; endi yo'q satrlarni ko'rsatadi.
Natija: tarjimasiz satrlar soni (0 bo'lishi shart) — ru-qur.py lug'atni 09-ru.gen.jsx ga RU_LINE sifatida yozadi."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
d = sys.argv[1]
RU = ROOT / 'feedback/F-1029-02-mentor-kurs/ru/kod'
src = (ROOT / f'src/mentor-kurs/{d}/parts/03b-kod.gen.jsx').read_text()
ENG = set(w.strip().lower() for w in open('/usr/share/dict/words', encoding='utf-8', errors='ignore'))
OK = set((RU / '_ok.txt').read_text().split()) if (RU / '_ok.txt').exists() else set()
TOK = re.compile(r"[A-Za-zʻ’'`]+")
UZAP = re.compile(r"^[A-Za-z]*[oOgG][ʻ’'`][a-z]+")
ENGCONTR = re.compile(r"[’'](s|t|re|ve|ll|d|m)$", re.I)
def susp(w):
  w0 = w.strip("ʻ’'`")
  if len(w0) < 2: return False
  if UZAP.match(w0) and not ENGCONTR.search(w0): return True
  if re.search(r"[a-z][A-Z]", w0): return False
  lw = w0.lower()
  if re.search(r"[ʻ’'`]", lw): return not ENGCONTR.search(lw) and lw.split("'")[0] not in OK
  if lw in ENG or lw in OK: return False
  for suf in ('s', 'es', 'ed', 'ing', 'er', 'ly', 'ies'):
    if lw.endswith(suf) and (lw[:-len(suf)] in ENG or lw[:-len(suf)] + 'e' in ENG or lw[:-len(suf)] + 'y' in ENG): return False
  return True
def strings(x):
  if isinstance(x, str): yield x
  elif isinstance(x, list):
    for y in x: yield from strings(y)
  elif isinstance(x, dict):
    for k, y in x.items():
      if k not in ('file', 'tag'): yield from strings(y)
found = {}
for m in re.finditer(r'^const (\w+) = (.*?);$', src, re.S | re.M):
  name, body = m.group(1), m.group(2)
  if body.lstrip()[:1] not in '{["': continue  # `const KOD = {SIG: KOD_SIG…}` agregatori JSON emas — json.loads o'tkazib yuboradi (tgpg da KOD o'zi ma'lumot)
  try: val = json.loads(body)
  except Exception: continue
  for s in strings(val):
    for line in s.split('\n'):
      if line.strip() and any(susp(t) for t in TOK.findall(line)):
        found.setdefault(line, name)
f = RU / f'{d}.json'
cur = json.loads(f.read_text()) if f.exists() else {'line': {}, 'frag': []}
miss = [l for l in found if not cur['line'].get(l)]
gone = [l for l in cur['line'] if l not in found]
if '--yangila' in sys.argv:
  for l in found: cur['line'].setdefault(l, '')
  RU.mkdir(parents=True, exist_ok=True)
  f.write_text(json.dumps(cur, ensure_ascii=False, indent=1) + '\n')
if '--tokens' in sys.argv:  # istisno ro'yxatini to'ldirish uchun: ushlangan so'zlar chastotasi
  import collections
  c = collections.Counter(t.strip("ʻ’'`").lower() for l in found for t in TOK.findall(l) if susp(t))
  print(' '.join(f'{w}({n})' for w, n in c.most_common())); sys.exit()
print(f"{d}: o'zbekcha satr {len(found)} · tarjimasiz {len(miss)} · lug'atda ortiqcha {len(gone)}")
for l in miss[:400]: print('  ·', found[l], '|', l[:150])
