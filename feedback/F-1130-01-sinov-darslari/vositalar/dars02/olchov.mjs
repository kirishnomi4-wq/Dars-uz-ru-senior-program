// 2-dars: ekran pastida kesilish o'lchovi — sahifa aylanadimi, oxirgi element nav ostidami (30.11, bosh seans)
import { createRequire } from 'node:module';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const [nn, lid, ...idxs] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
for (const idx of idxs.map(Number)) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(([l, s]) => { localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); localStorage.setItem('ccProgress:' + l, JSON.stringify({ screen: s, answers: {}, earned: [], startedAt: Date.now(), total: ({ 'sinov-01-ai-v1': 14, 'sinov-02-oyin-v1': 14, 'sinov-03-sayt-v1': 14 })[l] || 15, savedAt: Date.now() })); }, [lid, idx]);
  const p = await ctx.newPage();
  await p.goto(`file:///home/kali/Desktop/internetLesson/feedback/F-1130-01-sinov-darslari/vositalar/dars${nn}/sinov.html`);
  await p.waitForTimeout(2500);
  const r = await p.evaluate(() => {
    const se = document.scrollingElement; const els = [...document.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().bottom >= innerHeight - 2 && e.getBoundingClientRect().height < 200);
    const nav = els.sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0];
    const scrollers = [...document.querySelectorAll('*')].filter(e => { const s = getComputedStyle(e); return /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 4; }).map(e => (e.className || e.tagName).toString().slice(0, 40) + ' ' + e.scrollHeight + '/' + e.clientHeight);
    return { body: se.scrollHeight + '/' + innerHeight, navTop: nav ? Math.round(nav.getBoundingClientRect().top) : null, scrollers };
  });
  console.log('ekran', idx + 1, JSON.stringify(r));
  await ctx.close();
}
await b.close();
