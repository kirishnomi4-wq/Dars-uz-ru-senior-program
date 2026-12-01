// Sinov darslari (F-1130-01, 30.11; Foundation vositasidan) — yig'ish → suratlar → varaqlar.
//   node dars.mjs build <NN> [til=uz]     → dars<NN>/korik.html (boshidan ochiladi) + dars<NN>/sinov.html (progress tozalanmaydi)
//   node dars.mjs surat <NN> [til=uz]     → dars<NN>/surat/d01…d16.png (1280×800) + m01…m16.png (390×844) + sahifa xatolari
//   node dars.mjs varaq <NN>              → dars<NN>/varaq-d1…d4.png (2×2) + varaq-m1, m2.png (8×1) — ko'z ko'rigi uchun
//   node dars.mjs hammasi <NN>            → uchalasi ketma-ket
// Og'ir qism (surat) — chaqiruvchi `flock /tmp/sinov-chrome.lock nice -n 19 taskset -c 0-3` bilan o'raydi.
import { createRequire } from 'node:module';
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const PROJ = '/home/kali/Desktop/internetLesson';
const HERE = dirname(fileURLToPath(import.meta.url));
const req = createRequire(PROJ + '/package.json');
export const DARSLAR = {
  '01': { fayl: 'AiOrgatSinov.jsx', lid: 'sinov-01-ai-v1', nom: "AI'ni o'zim o'rgataman", ekran: 14 },
  '02': { fayl: 'OyinimSinov.jsx', lid: 'sinov-02-oyin-v1', nom: "O'yinimni o'zim o'zgartiraman", ekran: 14 },
  '03': { fayl: 'SaytimSinov.jsx', lid: 'sinov-03-sayt-v1', nom: 'AI bilan 20 daqiqada saytim', ekran: 14 },
};

// Google Fonts — diskdagi kesh orqali (28.11 22:50: tarmoq uzilganda surat «waiting for fonts» da qotardi).
// Birinchi so'rov tarmoqdan olinadi va .shrift-kesh/ ga yoziladi; keyin diskdan. Tarmoq yo'q va keshda yo'q — bo'sh javob (zaxira shrift), qotmaydi.
import { createHash } from 'node:crypto';
const KESH = HERE + '/.shrift-kesh';
export async function shriftKesh(ctx) {
  mkdirSync(KESH, { recursive: true });
  await ctx.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, async (route) => {
    const url = route.request().url();
    const f = KESH + '/' + createHash('sha1').update(url).digest('hex');
    try {
      if (existsSync(f)) { const m = JSON.parse(readFileSync(f + '.json', 'utf8')); return route.fulfill({ status: 200, headers: { 'content-type': m.ct, 'access-control-allow-origin': '*' }, body: readFileSync(f) }); }
      const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 8000);
      const r = await fetch(url, { signal: ac.signal, headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' } }); clearTimeout(t);
      const buf = Buffer.from(await r.arrayBuffer()); const ct = r.headers.get('content-type') || 'application/octet-stream';
      if (r.ok) { writeFileSync(f, buf); writeFileSync(f + '.json', JSON.stringify({ url, ct })); }
      return route.fulfill({ status: r.status, headers: { 'content-type': ct, 'access-control-allow-origin': '*' }, body: buf });
    } catch (e) { return route.fulfill({ status: 200, headers: { 'content-type': url.includes('googleapis') ? 'text/css' : 'font/woff2' }, body: '' }); }
  });
}

const MENTOR_URL = 'https://go.coddycamp.uz/uploads/media_library/c7b711619071c92bef604c7ad68380dd.png';

async function build(nn, til) {
  const D = DARSLAR[nn];
  const { build: esb } = req('esbuild');
  const res = await esb({
    stdin: { contents: `import React from 'react';import { createRoot } from 'react-dom/client';import Lesson from ${JSON.stringify(PROJ + '/src/sinov/' + D.fayl)};
createRoot(document.getElementById('root')).render(React.createElement(Lesson, { lang: ${JSON.stringify(til)} }));`, resolveDir: PROJ, sourcefile: 'e.jsx', loader: 'jsx' },
    loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.svg': 'dataurl', '.webp': 'dataurl', '.gif': 'dataurl' },
    bundle: true, format: 'iife', jsx: 'automatic', charset: 'utf8', write: false, logLevel: 'silent', minify: true,
    define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env.VITE_LIVE_API_URL': '""' },
  });
  const js = res.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  const mentor = 'data:image/png;base64,' + readFileSync(HERE + '/mentor-avatar-160.png').toString('base64');
  const sahifa = (pre) => {
    const h = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${D.nom} — CoddyCamp sinov darsi</title>
<style>body { margin: 0; background: #F6F4EF; }</style>
<div id="root"></div>
<script>${pre}</script>
<script>${js}</script>
`.split(MENTOR_URL).join(mentor);
    if (/go\.coddycamp\.uz(?!\/uploads\/media_library\/)/.test(h)) throw new Error('tashqi rasm qoldi'); // F-1130-03: CRM media linklari ruxsat
    return h;
  };
  const self = `try { localStorage.setItem('liveSession:${D.lid}', '{"mode":"self"}'); } catch (e) {}`;
  const toza = `try { localStorage.setItem('liveSession:${D.lid}', '{"mode":"self"}'); for (const k of Object.keys(localStorage)) { if (k === 'ccProgress:${D.lid}' || k.startsWith('ccCode:${D.lid}')) localStorage.removeItem(k); } } catch (e) {}`;
  const dir = `${HERE}/dars${nn}`;
  mkdirSync(dir, { recursive: true });
  const suf = til === 'uz' ? '' : '-' + til;
  writeFileSync(`${dir}/korik${suf}.html`, sahifa(toza), 'utf8');
  writeFileSync(`${dir}/sinov${suf}.html`, sahifa(self), 'utf8');
  console.log(`build ${nn} (${til}): ${(js.length / 1024).toFixed(0)} KB → ${dir}/korik${suf}.html, sinov${suf}.html`);
}

async function surat(nn, til) {
  const D = DARSLAR[nn];
  const { chromium } = req('playwright-core');
  const dir = `${HERE}/dars${nn}`;
  const suf = til === 'uz' ? '' : '-' + til;
  const html = `${dir}/sinov${suf}.html`;
  if (!existsSync(html)) throw new Error('avval build: ' + html);
  const out = `${dir}/surat${suf}`;
  mkdirSync(out, { recursive: true });
  const N = D.ekran;
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
  const xatolar = [];
  for (const [W, H, m] of [[1280, 800, 'd'], [390, 844, 'm']]) {
    for (let idx = 0; idx < N; idx++) {
      const ctx = await b.newContext({ viewport: { width: W, height: H } });
      await shriftKesh(ctx);
      await ctx.addInitScript(([l, s, n]) => { try { localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); localStorage.setItem('ccProgress:' + l, JSON.stringify({ screen: s, answers: {}, earned: [], startedAt: Date.now(), total: n, savedAt: Date.now() })); } catch (e) { /* sandbox iframe — storage yo'q */ } }, [D.lid, idx, N]);
      const p = await ctx.newPage();
      p.on('pageerror', e => xatolar.push(`${m}${idx + 1} ${e.message}`));
      p.on('console', c => { if (c.type() === 'error') xatolar.push(`${m}${idx + 1} console ${c.text().slice(0, 160)}`); });
      await p.goto('file://' + html, { waitUntil: 'domcontentloaded' });
      await p.waitForTimeout(1800);
      await p.screenshot({ path: `${out}/${m}${String(idx + 1).padStart(2, '0')}.png`, timeout: 60000 });
      // sahifa viewport'dan uzunmi (pastda yashiringan narsa) — o'lchov
      const olchov = await p.evaluate(() => ({ sh: document.documentElement.scrollHeight, ih: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
      if (olchov.sw > olchov.iw + 1) xatolar.push(`${m}${idx + 1} GORIZONTAL TOSHISH ${olchov.sw} > ${olchov.iw}`);
      await ctx.close();
    }
  }
  await b.close();
  console.log(`surat ${nn}: ${out}`);
  console.log(xatolar.length ? 'XATOLAR:\n' + xatolar.join('\n') : "sahifa xatosi yo'q");
}

function varaq(nn, til) {
  const suf = til === 'uz' ? '' : '-' + til;
  const D = DARSLAR[nn];
  const dir = `${HERE}/dars${nn}`, out = `${dir}/surat${suf}`;
  const f = (m, i) => `${out}/${m}${String(i).padStart(2, '0')}.png`;
  const ids = Array.from({ length: D.ekran }, (_, i) => i + 1);
  for (let v = 0; v * 4 < ids.length; v++) {
    const bo = ids.slice(v * 4, v * 4 + 4).map(i => f('d', i)).filter(existsSync);
    if (bo.length) execFileSync('montage', [...bo, '-tile', '2x2', '-geometry', '800x500+4+4', '-background', '#222', `${dir}/varaq${suf}-d${v + 1}.png`]);
  }
  for (let v = 0; v * 8 < ids.length; v++) {
    const bo = ids.slice(v * 8, v * 8 + 8).map(i => f('m', i)).filter(existsSync);
    if (bo.length) execFileSync('montage', [...bo, '-tile', '8x1', '-geometry', '234x506+3+3', '-background', '#222', `${dir}/varaq${suf}-m${v + 1}.png`]);
  }
  console.log(`varaq ${nn}: ${dir}/varaq${suf}-d*.png, varaq${suf}-m*.png`);
}

const [cmd, nnArg, til = 'uz'] = process.argv.slice(2);
const nn = String(nnArg || '').padStart(2, '0');
if (!DARSLAR[nn] || !['build', 'surat', 'varaq', 'hammasi'].includes(cmd)) { console.log('node dars.mjs build|surat|varaq|hammasi <NN> [til]'); process.exit(2); }
if (cmd === 'build' || cmd === 'hammasi') await build(nn, til);
if (cmd === 'surat' || cmd === 'hammasi') await surat(nn, til);
if (cmd === 'varaq' || cmd === 'hammasi') varaq(nn, til);
