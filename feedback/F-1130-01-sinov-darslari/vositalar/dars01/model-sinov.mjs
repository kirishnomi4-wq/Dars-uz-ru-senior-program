// MobileNet shu kompyuterdan haqiqatan yuklanadimi — qaysi manzillardan (F-1130-01, 1-dars).
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const html = `<!doctype html><meta charset="utf-8"><body><script>
const yukla = (src) => new Promise((ok, x) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => x(new Error('skript ' + src)); document.head.appendChild(s); });
window.natija = (async () => { const t0 = performance.now();
  await yukla('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
  await yukla('https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js');
  const t1 = performance.now();
  const net = await mobilenet.load({ version: 1, alpha: 0.25 });
  const t2 = performance.now();
  const c = document.createElement('canvas'); c.width = c.height = 112; const g = c.getContext('2d'); g.fillStyle = '#c96'; g.fillRect(20, 20, 70, 70);
  const e = net.infer(c, true); const d = e.shape; const v = await e.data(); e.dispose();
  return { skript_ms: Math.round(t1 - t0), model_ms: Math.round(t2 - t1), shape: d, backend: tf.getBackend(), v0: v[0] };
})().catch(e => ({ xato: String(e) }));
</script>`;
writeFileSync('/tmp/claude-1000/-home-kali-Desktop-internetLesson/37e7b7d2-cbee-4151-a0bb-8dd0e3a1610d/scratchpad/model.html', html);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const p = await b.newPage();
const sorovlar = [];
p.on('request', r => sorovlar.push(r.url().slice(0, 140)));
p.on('response', r => { if (r.status() >= 300) sorovlar.push('  ↳ ' + r.status() + ' ' + r.url().slice(0, 100)); });
await p.goto('file:///tmp/claude-1000/-home-kali-Desktop-internetLesson/37e7b7d2-cbee-4151-a0bb-8dd0e3a1610d/scratchpad/model.html');
const n = await p.evaluate(() => window.natija);
console.log(JSON.stringify(n));
console.log([...new Set(sorovlar)].join('\n'));
await b.close();
