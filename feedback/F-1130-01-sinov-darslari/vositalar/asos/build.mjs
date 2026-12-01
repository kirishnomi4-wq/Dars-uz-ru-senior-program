// SinovAsos ko'rik sahifasini yig'adi: demo.jsx → demo.html (bitta fayl; mentor rasmi va suratlar ichida).
//   node feedback/F-1130-01-sinov-darslari/vositalar/asos/build.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const PROJ = '/home/kali/Desktop/internetLesson';
const BU = dirname(fileURLToPath(import.meta.url));
const req = createRequire(PROJ + '/package.json');
const { build } = req('esbuild');
const res = await build({
  entryPoints: [join(BU, 'demo.jsx')],
  loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.svg': 'dataurl', '.webp': 'dataurl', '.gif': 'dataurl' },
  bundle: true, format: 'iife', jsx: 'automatic', charset: 'utf8', write: false, logLevel: 'warning', minify: true,
  define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env.VITE_LIVE_API_URL': '""' },
});
const page = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SinovAsos — ko'rik sahifasi</title>
<style>body { background: #F6F4EF; }</style>
<div id="root"></div>
<script>${res.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>
`;
writeFileSync(join(BU, 'demo.html'), page, 'utf8');
console.log('demo.html', (page.length / 1024).toFixed(0), 'KB');
