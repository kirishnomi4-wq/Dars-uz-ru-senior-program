// Bitta ekranni kechikib suratga olish (iframe/o'yin yuklanishini kutish) — bosh seans, 30.11
import { createRequire } from 'node:module';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const [nn, lid, idx, kut, chiq, W = '1280', H = '800'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: +W, height: +H } });
await ctx.addInitScript(([l, s]) => { localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); localStorage.setItem('ccProgress:' + l, JSON.stringify({ screen: s, answers: {}, earned: [], startedAt: Date.now(), total: ({ 'sinov-01-ai-v1': 14, 'sinov-02-oyin-v1': 14, 'sinov-03-sayt-v1': 14 })[l] || 15, savedAt: Date.now() })); }, [lid, +idx]);
const p = await ctx.newPage();
const x = []; p.on('pageerror', e => x.push(e.message)); p.on('console', c => { if (c.type() === 'error') x.push(c.text().slice(0, 200)); });
await p.goto(`file:///home/kali/Desktop/internetLesson/feedback/F-1130-01-sinov-darslari/vositalar/dars${nn}/sinov.html`);
await p.waitForTimeout(+kut);
const fr = await p.evaluate(() => [...document.querySelectorAll('iframe')].map(f => { const r = f.getBoundingClientRect(); return `${f.title} ${Math.round(r.width)}x${Math.round(r.height)} srcdoc=${(f.srcdoc || '').length}`; }));
await p.screenshot({ path: chiq });
console.log('iframes:', fr.join(' | '), '\nxatolar:', x.join(' | ') || "yo'q");
await b.close();
