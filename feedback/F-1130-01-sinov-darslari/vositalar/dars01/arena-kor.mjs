// Viktorina (arena) ekranini bosib ko'rish: boshlash → 1-savol → javob (bosh seans, F-1130-02 11-band tashxisi)
import { createRequire } from 'node:module';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const [nn, lid, idx, chiq] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript(([l, s]) => { try { localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); localStorage.setItem('ccProgress:' + l, JSON.stringify({ screen: s, answers: {}, earned: [], startedAt: Date.now(), total: 15, savedAt: Date.now() })); } catch (e) {} }, [lid, +idx]);
const p = await ctx.newPage(); const x = []; p.on('pageerror', e => x.push(e.message));
await p.goto(`file:///home/kali/Desktop/internetLesson/feedback/F-1130-01-sinov-darslari/vositalar/dars${nn}/sinov.html`); await p.waitForTimeout(2500);
await p.screenshot({ path: chiq + '-0.png' });
await p.getByText('Boshlash', { exact: true }).first().click().catch(e => x.push('boshlash topilmadi'));
await p.waitForTimeout(4500); await p.screenshot({ path: chiq + '-1.png' });
const btn = p.locator('button').filter({ hasText: /^[A-D]/ }).first();
await p.locator('.qz-opt, .arena-opt, [class*="opt"]').first().click().catch(() => {});
await p.waitForTimeout(1500); await p.screenshot({ path: chiq + '-2.png' });
console.log('xatolar:', x.join(' | ') || "yo'q");
await b.close();
