// 2-sinov darsi — QR ko'rish sahifasini yig'adi: src/sinov/korish/oyin.html (React'siz, o'zi yetarli bitta HTML).
// O'yin HTML'i namunadan YIG'ISH VAQTIDA olinadi (fayl nusxasi emas): src/0-Modull/namunaOyin.gen.js → NAMUNA_OYIN_HTML (+ ruscha nusxa, OYIN_RU).
// Namuna o'yin yoki sahifa qolipi o'zgarsa — qayta yig'ing:   node feedback/F-1130-01-sinov-darslari/vositalar/dars02/yig-korish.mjs
// Link formati — SinovAsos.jsx havolaYasa/havolaOqi bilan bir xil: SAYT_MANZIL + '/oyin.html#' + base64url(JSON, UTF-8);
// ma'lumot { v: 1, l: 'uz'|'ru', n?: nom, r: '#RRGGBB', t: tezlik, s: sakrash, q: tanga } — almashtirishlar dars bilan bir xil (OyinimSinov.jsx almashtirlar).
import { writeFileSync } from 'node:fs';
const PROJ = '/home/kali/Desktop/internetLesson';
const m = await import(PROJ + '/src/0-Modull/namunaOyin.gen.js');
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const js = (v) => JSON.stringify(v).replace(/<\//g, '<\\/').split(LS).join('\\u2028').split(PS).join('\\u2029');
// Almashtiriladigan bo'laklar o'yin HTML'ida aynan bir marta uchrashi shart (aks holda sahifa jim buzilardi)
const TOPLAR = ['"TANGA OVCHISI"', 'ctx.fillStyle = "#FF7A1A";\n  box(x, y, w, h, Math.min(10, w / 3));', 'const startSpeed = 4;', 'const jumpPower = 13;', 'const coinValue = 10;'];
const ruKod = (s) => m.OYIN_RU.reduce((a, [u, r]) => a.split(u).join(r), s);
for (const [nom, h] of [['uz', m.NAMUNA_OYIN_HTML], ['ru', m.NAMUNA_OYIN_HTML_RU]]) for (const t0 of TOPLAR) {
  const t = nom === 'ru' ? ruKod(t0) : t0;
  const n = h.split(t).length - 1;
  if (n !== 1) throw new Error(`${nom}: «${t.slice(0, 40)}» ${n} marta uchradi (1 bo'lishi kerak)`);
}
const sahifa = `<!doctype html>
<!-- AVTOMATIK FAYL — qo'lda tahrirlanmaydi. Manba: feedback/F-1130-01-sinov-darslari/vositalar/dars02/yig-korish.mjs (o'yin: src/0-Modull/namunaOyin.gen.js) -->
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#14213D">
<meta name="robots" content="noindex">
<title>Tanga ovchisi</title>
<style>
  html, body { margin: 0; height: 100%; background: #14213D; color: #FFFFFF; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; -webkit-text-size-adjust: 100%; }
  body { display: flex; flex-direction: column; min-height: 100dvh; }
  .bosh { display: flex; align-items: center; justify-content: center; gap: 10px; padding: max(14px, env(safe-area-inset-top)) 16px 10px; }
  .bosh svg { width: 26px; height: 26px; flex-shrink: 0; }
  h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 0.01em; line-height: 1.2; text-align: center; overflow-wrap: anywhere; }
  main { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; padding: 0 0 8px; }
  .maydon { position: relative; width: min(100vw, calc((100dvh - 150px) * 16 / 9)); aspect-ratio: 16 / 9; background: #14213D; }
  iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
  .past { margin: 0; padding: 0 20px max(18px, env(safe-area-inset-bottom)); text-align: center; font-size: 14px; line-height: 1.45; color: #A9B6D3; }
  .xato { margin: 0 16px 10px; padding: 10px 14px; border-radius: 12px; background: rgba(255, 138, 122, 0.16); color: #FFD2CB; font-size: 14px; text-align: center; }
  .xato[hidden] { display: none; }
  @media (orientation: landscape) and (max-height: 520px) {
    .bosh { padding: 6px 16px 4px; } .bosh svg { width: 20px; height: 20px; } h1 { font-size: 16px; }
    .maydon { width: min(100vw, calc((100dvh - 44px) * 16 / 9)); }
    .past { display: none; }
  }
</style>
</head>
<body>
<header class="bosh"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#E3A008"/><circle cx="12" cy="12" r="7.4" fill="#FFD23F"/><ellipse cx="9.6" cy="9.2" rx="2" ry="2.8" fill="#FFF1B0"/></svg><h1 id="nom">Tanga ovchisi</h1></header>
<p class="xato" id="xato" role="status" hidden></p>
<main><div class="maydon"><iframe id="oyin" title="Tanga ovchisi" sandbox="allow-scripts" scrolling="no"></iframe></div></main>
<p class="past" id="past">Sakrash — ekranga tegish. Telefonni yotqizsangiz, o'yin kattaroq ko'rinadi.</p>
<script>
(function () {
  var OYIN = { uz: ${js(m.NAMUNA_OYIN_HTML)}, ru: ${js(m.NAMUNA_OYIN_HTML_RU)} };
  var RU_ALMASH = ${js(m.OYIN_RU)};
  var MATN = {
    uz: { asl: 'Tanga ovchisi', past: "Sakrash — ekranga tegish. Telefonni yotqizsangiz, o'yin kattaroq ko'rinadi.", xato: "Link to'liq emas — asl o'yin ochildi." },
    ru: { asl: 'Охотник за монетами', past: 'Прыжок — касание экрана. Если повернуть телефон, игра станет крупнее.', xato: 'Ссылка неполная — открыта исходная игра.' }
  };
  var ASL = { r: '#FF7A1A', t: 4, s: 13, q: 10 };
  var RANG_TOP = 'ctx.fillStyle = "#FF7A1A";\\n  box(x, y, w, h, Math.min(10, w / 3));';
  // base64url(JSON, UTF-8) — SinovAsos.jsx havolaOqi bilan bir xil; buzuq bo'lsa null
  function b64urlOqi(kod) {
    var s = kod.replace(/-/g, '+').replace(/_/g, '/');
    var bin = atob(s + '==='.slice((s.length + 3) % 4));
    var b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: true }).decode(b);
  }
  function oqi() {
    try {
      var h = (location.hash || '').replace(/^#/, '').trim();
      if (!h) return { bosh: true };
      if (!/^[A-Za-z0-9_-]+$/.test(h)) return null;
      var v = JSON.parse(b64urlOqi(h));
      return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
    } catch (e) { return null; }
  }
  function son(v, a, b, asl) { return typeof v === 'number' && isFinite(v) && v >= a && v <= b ? v : asl; }
  function ruKod(s) { for (var i = 0; i < RU_ALMASH.length; i++) s = s.split(RU_ALMASH[i][0]).join(RU_ALMASH[i][1]); return s; }
  function almashtir(html, top, kod, ru) {
    var t = ru ? ruKod(top) : top, k = ru ? ruKod(kod) : kod;
    var i = html.indexOf(t);
    return i < 0 ? html : html.slice(0, i) + k.replace(/<\\/(script)/gi, '<\\\\/$1') + html.slice(i + t.length);
  }
  var d = oqi();
  var buzuq = d === null;
  var v = (d && !d.bosh) ? d : {};
  var til = v.l === 'ru' ? 'ru' : 'uz';
  var M = MATN[til];
  var nom = String(v.n == null ? '' : v.n).replace(/["\\\\<>\\r\\n]/g, '').slice(0, 18).trim();
  var rang = /^#[0-9A-Fa-f]{6}$/.test(String(v.r || '')) ? String(v.r).toUpperCase() : ASL.r;
  var t = son(v.t, 1, 9, ASL.t), s = son(v.s, 6, 26, ASL.s), q = son(v.q, 0, 100, ASL.q);
  var ru = til === 'ru';
  var html = OYIN[til];
  if (nom) html = almashtir(html, '"TANGA OVCHISI"', '"' + nom + '"', ru);
  if (rang !== ASL.r) html = almashtir(html, RANG_TOP, RANG_TOP.replace(ASL.r, rang), ru);
  if (t !== ASL.t) html = almashtir(html, 'const startSpeed = 4;', 'const startSpeed = ' + t + ';', ru);
  if (s !== ASL.s) html = almashtir(html, 'const jumpPower = 13;', 'const jumpPower = ' + s + ';', ru);
  if (q !== ASL.q) html = almashtir(html, 'const coinValue = 10;', 'const coinValue = ' + q + ';', ru);
  var sarlavha = nom || M.asl;
  document.documentElement.lang = til;
  document.title = sarlavha;
  document.getElementById('nom').textContent = sarlavha;
  document.getElementById('past').textContent = M.past;
  var f = document.getElementById('oyin');
  f.title = sarlavha;
  if (buzuq) { var x = document.getElementById('xato'); x.textContent = M.xato; x.hidden = false; }
  f.srcdoc = html;
})();
  // Link (#…) o'zgarsa — sahifa yangi sozlamalar bilan qayta ochiladi (30.11, bosh seans)
  window.addEventListener('hashchange', function () { location.reload(); });
</script>
</body>
</html>
`;
writeFileSync(PROJ + '/src/sinov/korish/oyin.html', sahifa, 'utf8');
console.log('yozildi: src/sinov/korish/oyin.html', (sahifa.length / 1024).toFixed(0) + ' KB');
