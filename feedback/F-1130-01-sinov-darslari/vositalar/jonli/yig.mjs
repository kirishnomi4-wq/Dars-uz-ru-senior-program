// Jonli sinov yig'masi (F-1130-03): dars lokal dars-api'ga ulangan (__DARS_API_URL__), «self» majburlanmaydi — LiveGate ochiladi.
//   node jonli/yig.mjs <NN>  → jonli/dNN.html ; server: lokal 127.0.0.1:3001, sayt: python3 -m http.server 5310 (shu papkadan)
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const DARSLAR = { '01': { fayl: 'AiOrgatSinov.jsx' }, '02': { fayl: 'OyinimSinov.jsx' }, '03': { fayl: 'SaytimSinov.jsx' } };
const PROJ = '/home/kali/Desktop/internetLesson';
const req = createRequire(PROJ + '/package.json');
const { build } = req('esbuild');
const nn = String(process.argv[2]).padStart(2, '0');
const D = DARSLAR[nn];
const r = await build({
  stdin: { contents: `import React from 'react';import { createRoot } from 'react-dom/client';import L from ${JSON.stringify(PROJ + '/src/sinov/' + D.fayl)};createRoot(document.getElementById('root')).render(React.createElement(L, { lang: 'uz' }));`, resolveDir: PROJ, loader: 'jsx' },
  loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.svg': 'dataurl' }, bundle: true, format: 'iife', jsx: 'automatic', write: false, minify: true, logLevel: 'silent',
  define: { 'process.env.NODE_ENV': '"production"', __DARS_API_URL__: '"http://127.0.0.1:3001"', 'import.meta.env.VITE_LIVE_API_URL': '""' },
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
writeFileSync(new URL(`./d${nn}.html`, import.meta.url), `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>jonli ${nn}</title><style>body{margin:0;background:#F6F4EF}</style><div id="root"></div><script>${js}</script>`);
console.log('yig\'ildi jonli/d' + nn + '.html', (js.length / 1024 | 0) + ' KB');
