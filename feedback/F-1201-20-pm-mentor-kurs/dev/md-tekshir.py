#!/usr/bin/env python3
"""F-1201-20 · PM mentor darsi MD'sini qoidalar bo'yicha tekshirish (generatorsiz, har dars uchun).
Ishlatish: python3 dev/md-tekshir.py d01-Mahsulot-mentor-v1.md [boshqa.md …]
Tekshiradi: kalit 7–18 so'z (M6), ovoz ≤ 60 so'z va belgisiz (M21), Lesson oxiri «Xulosa» (M5), «Demak» soni (M33),
taqiq so'zlar (M32, M9, lug'at), til-lint «hukm chiqaring», M48 (to'g'ri javob yagona eng uzun/qisqa ≤ ¼).
"""
import re, sys
TAQIQ = [" jim,", " jim;", "jim ", 'xushomad', 'ishchi savol', 'taqiqlangan savol', 'shpargalka', ' jim ', "ko'prik", 'bu kursda', 'keyingi darsda', 'bashorat', 'daftar', 'ichkari', 'qoqila', 'hukm chiqar', 'hukm bering', "o'z so'zingiz bilan"]
for path in sys.argv[1:]:
  s = open(path, encoding='utf-8').read()
  bad, nseg, words = [], 0, 0
  blocks = re.split(r'\n## (\d+) · ', s)
  qs = []
  for i in range(1, len(blocks), 2):
    n = blocks[i]; b = blocks[i + 1].split('\n## ')[0]
    typ = b.split('\n')[0]
    segs = re.findall(r'^(\d)\. \*\*(.+?)\*\*\s*\n\s+Ovoz: (.+)$', b, re.M)
    for k, key, ov in segs:
      nseg += 1
      w = len(re.sub(r'[=`*]', '', key).split())
      if w < 7 or w > 18: bad.append(f'{n}.{k} kalit {w} so\'z')
      m = re.match(r'«(.+)»', ov)
      if m:
        t = m.group(1); words += len(t.split())
        if len(t.split()) > 60: bad.append(f'{n}.{k} ovoz {len(t.split())} so\'z')
        if re.search(r'[/+=%×]', t): bad.append(f'{n}.{k} ovozda belgi')
    if '`Lesson`' in typ and segs and n not in ('1',) and 'act' not in typ.split('←')[1]:
      if not re.sub(r'[=`*]', '', segs[-1][1]).startswith('Xulosa'): bad.append(f'{n} oxirgi segment Xulosa emas')
    mv = re.search(r"^- Variantlar \(to'g'risi — (\d)\): (.+)$", b, re.M)
    if mv: qs.append((n, [re.sub(r'^\d ', '', o) for o in mv.group(2).split(' · ')], int(mv.group(1)) - 1))
    for row in re.findall(r'^  \| (\d) \| (.+?) \| (.+?) \| (\d) \| (.+?) \| (\d+) \|$', b, re.M):
      qs.append((f'sinov {row[0]}', row[2].split(' · '), int(row[3]) - 1))
  low = s.lower()
  for w in TAQIQ:
    for m in re.finditer(re.escape(w), low):
      a = s.rfind('\n', 0, m.start()); line = s[a + 1:a + 90].strip()
      if not line.startswith('|') and 'taqiq' not in line.lower() and '❌' not in line: bad.append(f'taqiq «{w.strip()}»: {line[:60]}')
  for n, o, c in qs:
    if len(o) != 4: bad.append(f'{n}: variantlar {len(o)} ta (4 kerak; « · » variant ichida bo\'lmasin)')
  L = lambda o: [len(x) for x in o]
  lng = [n for n, o, c in qs if L(o)[c] == max(L(o)) and L(o).count(max(L(o))) == 1]
  sht = [n for n, o, c in qs if L(o)[c] == min(L(o)) and L(o).count(min(L(o))) == 1]
  if len(lng) > len(qs) // 4: bad.append(f'M48 eng uzun {len(lng)}/{len(qs)}: {lng}')
  if len(sht) > len(qs) // 4: bad.append(f'M48 eng qisqa {len(sht)}/{len(qs)}: {sht}')
  print(f'== {path}: segment {nseg} · ovoz {words} so\'z ≈ {round(words / 106)} daq · savol {len(qs)} · «Demak,» {s.count("Demak,")}')
  for x in bad: print('  ✗', x)
  if not bad: print('  ✓ toza')
