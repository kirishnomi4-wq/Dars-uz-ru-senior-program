#!/usr/bin/env python3
# Sinov darslari QA sayti (F-1130-01): ~/sinov-sayt/coddycamp-sinov → index.html + d01..d03(.html, -ru.html) + korish sahifalari + saytQolip.js + muqovalar.
#   python3 vositalar/sayt/yig.py            → yig'adi (darslar avval: node vositalar/dars.mjs build NN [ru])
#   DEPLOY=1 python3 vositalar/sayt/yig.py   → yig'ib, Vercel'ga chiqaradi (coddycamp-sinov.vercel.app)
import os, shutil, subprocess, html
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.abspath(os.path.join(V, '..', '..', '..'))
OUT = os.path.expanduser('~/sinov-sayt/coddycamp-sinov')
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f != '.vercel':
        p = os.path.join(OUT, f); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
os.makedirs(OUT + '/rasm')
DARS = [
  ('01', "AI'ni o'zim o'rgataman", 'AI', "Bola kamera (yoki chizma) bilan AI'ga «tosh, qaychi, qog'oz»ni o'rgatadi, uni aldab ko'radi va o'z AI'i bilan kompyuterga qarshi o'ynaydi.", "«Mening AI'im» kartasi", 71, 'd05'),
  ('02', "O'yinimni o'zim o'zgartiraman", "O'yin · kod", "Tayyor «Tanga ovchisi» o'yinining kodida 5 ta sozlamani topib o'zgartiradi, o'yinni ataylab buzib ko'radi va sinfda rekord uchun bellashadi.", "O'z o'yini — QR orqali telefonda", 69, 'd04'),
  ('03', 'AI bilan 20 daqiqada saytim', 'Sayt · startap', "G'oya tanlaydi, aniq prompt yozishni o'rganadi, sayt qolipi kodida 4 joyni o'zgartiradi va Kremniy vodiysi kompaniyalari qanday boshlanganini ko'radi.", "O'z sayti — QR orqali telefonda", 66, 'd07'),
]
kart = []
for nn, nom, teg, tavsif, uyga, bola, muqova in DARS:
    d = os.path.join(V, 'dars' + nn)
    shutil.copy(os.path.join(d, 'korik.html'), f'{OUT}/d{nn}.html')
    ru = os.path.exists(os.path.join(d, 'korik-ru.html'))
    if ru: shutil.copy(os.path.join(d, 'korik-ru.html'), f'{OUT}/d{nn}-ru.html')
    subprocess.run(['convert', os.path.join(d, 'surat', muqova + '.png'), '-resize', '760x', '-quality', '82', f'{OUT}/rasm/d{nn}.jpg'], check=True)
    rub = f'<a class="ikki" href="d{nn}-ru.html" lang="ru">По-русски</a>' if ru else ''
    kart.append(f'''<article class="dars">
  <a class="muq" href="d{nn}.html"><img src="rasm/d{nn}.jpg" alt="{html.escape(nom)} — dars ekrani" loading="lazy"></a>
  <div class="ich">
    <p class="teg"><b>{int(nn)}-sinov darsi</b> · {html.escape(teg)}</p>
    <h2>{html.escape(nom)}</h2>
    <p class="tav">{html.escape(tavsif)}</p>
    <dl><div><dt>Davomiyligi</dt><dd>90 daqiqa</dd></div><div><dt>Bola o'zi qiladi</dt><dd>{bola} daqiqa</dd></div><div><dt>Uyga olib ketadi</dt><dd>{html.escape(uyga)}</dd></div></dl>
    <div class="tug"><a class="bir" href="d{nn}.html">Darsni ochish</a>{rub}</div>
  </div>
</article>''')
for f in ('ai.html', 'oyin.html', 'sayt.html'):
    shutil.copy(os.path.join(P, 'src/sinov/korish', f), f'{OUT}/{f}')
shutil.copy(os.path.join(P, 'src/sinov/saytQolip.js'), f'{OUT}/saytQolip.js')
shutil.copy(os.path.join(P, 'src/sinov/rasm/coin.png'), f'{OUT}/rasm/coin.png')
sahifa = open(os.path.join(V, 'sayt', 'index.shablon.html'), encoding='utf8').read().replace('<!--DARSLAR-->', '\n'.join(kart))
open(f'{OUT}/index.html', 'w', encoding='utf8').write(sahifa)
print('yig\'ildi:', OUT, sorted(os.listdir(OUT)))
if os.environ.get('DEPLOY') == '1':
    r = subprocess.run(['npx', '--yes', 'vercel@latest', 'deploy', '--prod', '--yes'], cwd=OUT, capture_output=True, text=True, timeout=300)
    print((r.stdout + r.stderr)[-1500:])
