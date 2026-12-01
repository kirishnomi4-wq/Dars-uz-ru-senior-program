// Ruschasi YO'Q { uz: … } obyektlari uchun ish-ro'yxati va qo'yish (F-1130-04, sinov darslari RU).
// ru-wl.mjs faqat { uz, ru } juftliklarini ko'radi; bu darslar o'zbekcha-birinchi yozilgan — ko'p joyda `ru` kaliti umuman yo'q.
//   node ru-yoq.mjs <fayl> <wl.json>              → items: [{ id, line, kind, uz }]  (uz — manbadagi aynan qiymat)
//   node ru-yoq.mjs --apply <fayl> <wl.json> <tr.json>   → har id uchun `, ru: <qiymat>` qo'shiladi (uz tegilmaydi)
//   tr.json: { "<id>": "<ru>" } — str/tpl uchun oddiy matn (qo'shtirnoqni vosita qo'yadi); jsx/expr uchun to'liq JS ifoda (masalan "<>…</>").
// Tekshiruv: node tools/ru-gate.mjs <base> <fayl> → TENG.
import { readFileSync, writeFileSync } from 'node:fs';
import { scan, M } from '/home/kali/Desktop/internetLesson/tools/ru-gate.mjs';

function valueEnd(sc, i) {
  const { src, strings, elems, pairs } = sc;
  const c = src[i];
  if (c === '`') {
    let j = i + 1;
    while (j < src.length) {
      if (src[j] === '\\') { j += 2; continue; }
      if (src[j] === '`') return { end: j + 1, kind: 'tpl' };
      if (src[j] === '$' && src[j + 1] === '{') { let d = 1, k = j + 2; while (k < src.length && d) { if (src[k] === '{') d++; else if (src[k] === '}') d--; k++; } j = k; continue; }
      j++;
    }
    return null;
  }
  if (c === '"' || c === "'") {
    const s = strings.find((x) => x.start === i);
    return s ? { end: s.end + 1, kind: 'str' } : null;
  }
  if (c === '<') { const e = elems.get(i); return e ? { end: e, kind: 'jsx' } : null; }
  if (c === '(') { const close = pairs.get(i); if (close == null) return null; return { end: close + 1, kind: 'expr' }; }
  return null;
}

export function items(src) {
  const sc = scan(src);
  const out = [];
  const re = /\buz\s*:\s*/g;
  let m;
  while ((m = re.exec(src))) {
    const k = m.index;
    if (sc.mode[k] !== M.CODE) continue;
    const prev = src.slice(Math.max(0, k - 2), k);
    if (!/[{,\s]/.test(prev.slice(-1))) continue;
    let i = m.index + m[0].length;
    const v = valueEnd(sc, i);
    if (!v) continue;
    let j = v.end; while (/\s/.test(src[j])) j++;
    // { uz: X } — keyin to'g'ridan-to'g'ri yopuvchi qavs (yoki vergul + yopuvchi) bo'lsa — ru yo'q
    let j2 = j; if (src[j2] === ',') { j2++; while (/\s/.test(src[j2])) j2++; }
    if (src[j2] !== '}') continue;
    const line = src.slice(0, k).split('\n').length;
    out.push({ id: `${line}:${v.kind}:${i}`, line, kind: v.kind, pos: i, end: v.end, uz: src.slice(i, v.end) });
  }
  return out;
}

const args = process.argv.slice(2);
if (args[0] === '--apply') {
  const [, fayl, wlf, trf] = args;
  let src = readFileSync(fayl, 'utf8');
  const wl = JSON.parse(readFileSync(wlf, 'utf8'));
  const tr = JSON.parse(readFileSync(trf, 'utf8'));
  const cur = items(src);
  const byKey = new Map(cur.map((x) => [x.uz + '@' + x.line, x]));
  let qoydi = 0, yoq = 0, xato = 0;
  const qoyish = [];
  for (const it of wl.items) {
    const t = tr[it.id];
    if (t == null) { yoq++; continue; }
    const c = byKey.get(it.uz + '@' + it.line) || cur.find((x) => x.uz === it.uz && Math.abs(x.line - it.line) < 3);
    if (!c) { xato++; console.log('TOPILMADI', it.id); continue; }
    let val;
    if (it.kind === 'str') val = JSON.stringify(t).replace(/^"|"$/g, '"');
    else if (it.kind === 'tpl') val = '`' + t + '`'; // ichki `${…}` shablonlari aynan qoladi
    else val = t;
    if (it.kind === 'str' && c.uz.startsWith("'") && !t.includes("'")) val = "'" + t.replace(/\\/g, '\\\\') + "'";
    qoyish.push({ at: c.end, txt: ', ru: ' + val });
  }
  qoyish.sort((a, b) => b.at - a.at).forEach((q) => { src = src.slice(0, q.at) + q.txt + src.slice(q.at); qoydi++; });
  writeFileSync(fayl, src);
  console.log(`qo'yildi: ${qoydi} · tarjimasiz: ${yoq} · XATO: ${xato}`);
} else {
  const [fayl, out] = args;
  const it = items(readFileSync(fayl, 'utf8')).map(({ pos, end, ...r }) => r);
  writeFileSync(out, JSON.stringify({ fayl, items: it }, null, 1));
  const k = {}; it.forEach((x) => { k[x.kind] = (k[x.kind] || 0) + 1; });
  console.log(`${fayl}: ruschasiz ${it.length} ta`, JSON.stringify(k));
}
