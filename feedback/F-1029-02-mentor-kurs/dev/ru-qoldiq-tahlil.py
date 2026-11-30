#!/usr/bin/env python3
# RU qoldiq tahlili (F-1127-30, M24-8): ru-qoldiq-yig.mjs chiqishidagi lotin so'zlardan inglizcha lug'atda yo'qlarini ajratadi.
# python3 dev/ru-qoldiq-tahlil.py <chiqish>/*.json   (natija joriy papkaga)  → tokenlar.tsv (so'z · soni · darslar) va satrlar.tsv (dars · ekran · satr · shubhali so'zlar)
import json, re, sys, collections
ENG = set(w.strip().lower() for w in open('/usr/share/dict/words', encoding='utf-8', errors='ignore'))
OK = set(open(__import__('os').path.join(__import__('os').path.dirname(__file__), '..', 'ru', 'kod', '_ok.txt')).read().split())  # texnik so'zlar, ismlar
TOK = re.compile(r"[A-Za-zʻ’'`]+")
UZAP = re.compile(r"^[A-Za-z]*[oOgG][ʻ’'`][a-z]+")
ENGCONTR = re.compile(r"[’'](s|t|re|ve|ll|d|m)$", re.I)
def susp(w):
    w0 = w.strip("ʻ’'`")
    if len(w0) < 2: return None
    if UZAP.match(w0) and not ENGCONTR.search(w0): return w0
    if re.search(r"[a-z][A-Z]", w0): return None  # camelCase
    lw = w0.lower()
    if re.search(r"[ʻ’'`]", lw):
        base = re.split(r"[ʻ’'`]", lw)[0]
        if ENGCONTR.search(lw): return None
        # o'zbekcha qo'shimcha: Controller'da, route'lar
        return w0 if base else None
    if lw in ENG or lw in OK: return None
    # inglizcha ko'plik / -ed / -ing / -er
    for suf in ('s', 'es', 'ed', 'ing', 'er', 'ly', 'ies'):
        if lw.endswith(suf) and (lw[: -len(suf)] in ENG or lw[: -len(suf)] + 'e' in ENG or lw[: -len(suf)] + 'y' in ENG): return None
    return w0
tok = collections.Counter(); tokd = collections.defaultdict(set); rows = []
for f in sys.argv[1:]:
    d = json.load(open(f))
    items = [(k, x) for k, v in d['screens'].items() for x in v] + [('tts:' + str(s), x) for s, x in d['tts']]
    seen = set()
    for scr, line in items:
        if scr.startswith('tts:'):
            line = re.sub(r"\[[^\]]*\]", ' ', line)  # ovoz belgilari, [English pronunciation]… [end]
        bad = [w for w in (susp(t) for t in TOK.findall(re.sub(r"[\w.-]*_[\w.-]*", " ", line))) if w]  # snake_case identifikator — kod nomi
        # kirill bor satrda faqat lotin so'z kirib qolganmi — baribir hisoblaymiz
        if bad:
            key = (d['dars'], line)
            for w in bad: tok[w.lower()] += 1; tokd[w.lower()].add(d['dars'])
            if key in seen: continue
            seen.add(key); rows.append((d['dars'], scr, line, ' · '.join(dict.fromkeys(bad))))
with open('tokenlar.tsv', 'w') as o:
    for w, c in tok.most_common(): o.write(f"{w}\t{c}\t{','.join(sorted(tokd[w]))}\n")
with open('satrlar.tsv', 'w') as o:
    for r in rows: o.write('\t'.join(r) + '\n')
print('tokenlar', len(tok), 'satrlar', len(rows))
