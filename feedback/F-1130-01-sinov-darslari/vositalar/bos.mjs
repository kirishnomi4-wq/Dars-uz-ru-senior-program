// Bitta ekranni ochib, matn bo'yicha ketma-ket bosib, surat olish (bosh seans, F-1130-02 ko'riklari)
//   node bos.mjs <NN> <lessonId> <ekranIdx> <chiqish.png> <W> <H> [bosiladigan matn ...]
import { createRequire } from 'node:module';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const [nn, lid, idx, chiq, W, H, ...bosish] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: +W, height: +H } });
await ctx.addInitScript(([l, s]) => { try { localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); localStorage.setItem('ccProgress:' + l, JSON.stringify({ screen: s, answers: {}, earned: [], startedAt: Date.now(), total: ({ 'sinov-01-ai-v1': 14, 'sinov-02-oyin-v1': 14, 'sinov-03-sayt-v1': 14 })[l] || 15, savedAt: Date.now() })); } catch (e) {} }, [lid, +idx]);
const p = await ctx.newPage(); const x = []; p.on('pageerror', e => x.push(e.message));
await p.goto(`file:///home/kali/Desktop/internetLesson/feedback/F-1130-01-sinov-darslari/vositalar/dars${nn}/sinov.html`); await p.waitForTimeout(2200);
for (const t of bosish) { await (t.startsWith('=') ? p.getByText(t.slice(1), { exact: true }) : p.getByText(t, { exact: false })).first().click().catch(() => x.push('topilmadi: ' + t)); await p.waitForTimeout(900); }
await p.screenshot({ path: chiq });
console.log('xatolar:', x.join(' | ') || "yo'q");
await b.close();
