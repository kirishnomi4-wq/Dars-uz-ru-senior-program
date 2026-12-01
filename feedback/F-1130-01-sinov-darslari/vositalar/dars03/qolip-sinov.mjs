// Sinov 3-dars — saytQolip.js node sinovi (qolip, tekshiruv, namuna javob, link)
import * as Q from '../../../../src/sinov/saytQolip.js';
let ok = 0, jami = 0; const t = (n, s) => { jami++; if (s) ok++; else console.log('XATO:', n); };
for (const M of Q.MAVZULAR) for (let k = 0; k < 3; k++) {
  const s = Q.saytKodi(M.id, k); const L = s.split('\n');
  t(`${M.id}/${k} 39 qator (${L.length})`, L.length === 39);
  t(`${M.id}/${k} eng uzun qator`, Math.max(...L.map(l => l.length)) <= 76);
  const o = Q.saytOqi(s);
  t(`${M.id}/${k} qator raqamlari ${JSON.stringify(o.qator)}`, o.qator.rang === 3 && o.qator.btnFon === 11 && o.qator.rasm === 24 && o.qator.nom === 25 && o.qator.tugma === 27);
  t(`${M.id}/${k} bosh 0/4`, Q.saytTekshir(s).soni === 0);
  const n = Q.namunaKodi(M.id, k); const r = Q.saytTekshir(n);
  t(`${M.id}/${k} namuna 4/4`, r.soni === 4);
  t(`${M.id}/${k} gap`, r.oqi.gap === M.kim[k].gap.uz);
  for (const id of M.rasm) t(`rasm ${id}`, Q.rasmBormi(id) && Q.rasmSvg(id).startsWith('<svg'));
}
const s = Q.saytKodi('football', 0);
const xr = Q.saytTekshir(s.replace('photo.svg', 'bal.svg').replace('gray', 'seagren').replace('Sayt nomi', 'Lions 90 123 45 67').replace('Tugma matni', ''));
t('xato: rasm', /bunday rasm yo'q/.test(xr.rasm.t)); t('xato: rang', /bunday rang yo'q/.test(xr.rang.t)); t('xato: raqam', /telefon raqam/.test(xr.sarlavha.t)); t('xato: tugma bo\'sh', /Tugma matni/.test(xr.tugma.t));
const yo = Q.saytTekshir(s.replace(/<h1>.*<\/h1>/, '').replace(/<a class.*<\/a>/, '').replace(/<img[^>]*>/, '').replace(/:root.*\n/, ''));
t('yo\'q: hammasi', !yo.sarlavha.ok && /topilmadi/.test(yo.sarlavha.t) && /topilmadi/.test(yo.tugma.t) && /topilmadi/.test(yo.rasm.t) && /topilmadi/.test(yo.rang.t));
t('hex rang', Q.saytTekshir(s.replace('gray', '#1e88e5')).rang.ok);
t('GRAY', !Q.saytTekshir(s.replace('gray', 'GRAY')).rang.ok);
t('boshqa mavzu rasmi', Q.saytTekshir(s.replace('photo.svg', 'dutar.svg')).rasm.ok);
// qator qo'shilsa ham raqamlar to'g'ri
const s10 = s.replace('<header>', '<header>\n\n\n\n\n\n\n\n\n\n'); t('10 qator qo\'shildi', Q.saytOqi(s10).qator.nom === 35);
// 16 holat
const seen = new Set(); const g = { mavzu: 'football', kim: 0, nom: 'Yunusobod Tigers', rang: 'seagreen' };
for (let i = 0; i < 16; i++) { const f = { nima: !!(i & 1), kim: !!(i & 2), korinish: !!(i & 4), bolim: !!(i & 8) }; const x = Q.namunaJavob(g, f); seen.add(x); const o = Q.saytOqi(x);
  t(`namuna ${i}`, (f.nima ? o.nom === g.nom : o.nom === 'Kompaniya nomi') && (f.korinish ? o.rang === 'seagreen' : o.rang === 'slategray') && (f.kim ? o.tugma === "Jamoaga qo'shilish" : o.tugma === 'Batafsil') && (f.bolim ? x.includes('class="stats"') : x.includes('Xizmatlarimiz'))); }
t('16 xil', seen.size === 16);
// prompt
const P = Q.promptMatni(g); t(`prompt ~600 (${P.length})`, P.length > 500 && P.length < 700); t('prompt 6 qator', P.split('\n').length === 6);
// link
const d = Q.saytData(Q.namunaKodi('football', 0), g); const L1 = Q.linkYasa(d); const d2 = Q.linkOqi(L1.split('#')[1]);
t('link ikki tomonga', JSON.stringify(d) === JSON.stringify(d2)); t(`link oddiy ${L1.length}`, L1.length < 300);
const eng = { m: 'football', n: 'Ж'.repeat(40), g: 'Ж'.repeat(90), r: '#1e88e5', t: 'Ж'.repeat(24), p: 'headphones' };
const L2 = Q.linkYasa(eng); t(`link eng uzun ${L2.length}`, L2.length <= 600); t('kirill qaytadi', JSON.stringify(Q.linkOqi(L2.split('#')[1])) === JSON.stringify(eng));
t('buzuq hash null', Q.linkOqi('%%%') === null && Q.linkOqi('') === null && Q.linkOqi('eyJ') === null);
const yomon = Q.dataKodi({ m: 'x', n: '<script>alert(1)</script>', g: '<img src=x onerror=alert(1)>', r: 'red;}</style><script>', t: '"><b>', p: '../x' });
t('xss qochirildi', !/<script/i.test(yomon) && !/<img src=x/.test(yomon) && yomon.includes('&lt;script&gt;') && /--main: seagreen;/.test(yomon) && /src="ball\.svg"/.test(yomon));
t("o'zbek apostrof", Q.linkOqi(Q.linkYasa({ n: "O'yin «klub»" }).split('#')[1]).n === "O'yin «klub»");
console.log(`saytQolip: ${ok}/${jami}`, '| link oddiy', L1.length, '· eng uzun', L2.length);
