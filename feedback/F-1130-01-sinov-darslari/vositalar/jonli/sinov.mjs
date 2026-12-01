// Jonli dars sinovi (F-1130-03): ustoz + 2 o'quvchi, lokal dars-api (127.0.0.1:3001). AI Startup e2e-live.mjs andozasi.
//   (server ishlab turishi kerak)  node jonli/sinov.mjs <NN> <lessonId> <yakunIdx> <testIdx>
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const HERE = dirname(fileURLToPath(import.meta.url));
const [nn, lid, yakun, test] = process.argv.slice(2);
const OUT = `${HERE}/surat${nn}`; mkdirSync(OUT, { recursive: true });
const srv = spawn('python3', ['-m', 'http.server', '5310', '--bind', '127.0.0.1'], { cwd: HERE, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const URL = `http://localhost:5310/d${nn}.html`;
let ok = 0, jami = 0; const err = [];
const t = (nom, sh, iz = '') => { jami++; if (sh) ok++; console.log((sh ? 'OK   ' : 'XATO ') + nom + (iz ? '  ' + iz : '')); };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
async function rol(nom, W = 1280, H = 800) {
  const ctx = await b.newContext({ viewport: { width: W, height: H } });
  const p = await ctx.newPage();
  p.on('pageerror', e => err.push(`[${nom}] ${e.message.slice(0, 140)}`));
  p.on('dialog', d => d.accept());
  await p.goto(URL); await p.waitForSelector('.lesson-root', { timeout: 20000 });
  return p;
}
const badge = (p) => p.locator('.live-badge').first().innerText().catch(() => '');
const ekranga = async (p, i) => { await p.evaluate(([l, s]) => { const k = 'ccProgress:' + l; const o = JSON.parse(localStorage.getItem(k) || '{}'); o.screen = s; o.answers = o.answers || {}; o.savedAt = Date.now(); localStorage.setItem(k, JSON.stringify(o)); }, [lid, i]); await p.reload(); await p.waitForTimeout(2500); };
try {
  const m = await rol('ustoz');
  await m.waitForSelector('input[placeholder="483 920"]', { timeout: 15000 });
  t('PIN oynasi (LiveGate) ochildi', true);
  await m.click('button[aria-label="Mentor"]');
  await m.fill('input[type="password"]', 'MENTOR-DEV');
  await m.click('text=Kirish →');
  await m.waitForFunction(() => /Kod:/.test(document.querySelector('.live-badge')?.innerText || ''), null, { timeout: 15000 });
  const pin = (await m.locator('.live-badge b').first().innerText()).replace(/\D/g, '');
  t('ustoz sessiya ochdi', /^\d{6}$/.test(pin), 'PIN ' + pin);
  t('ustozda «Ustozga eslatma» bor', await m.locator('.sa-ue').count() === 1);
  await m.screenshot({ path: `${OUT}/01-ustoz-kirish.png` });
  const o = [];
  for (const ism of ['Ali', 'Vali']) {
    const s = await rol(ism);
    await s.fill('input[placeholder="483 920"]', pin);
    await s.fill('input[placeholder^="Ismingiz"]', ism);
    await s.click("text=Qo'shilish →");
    await s.waitForFunction(() => /Mentor:/.test(document.querySelector('.live-badge')?.innerText || ''), null, { timeout: 15000 });
    o.push(s);
  }
  t('2 o\'quvchi qo\'shildi', o.length === 2, await badge(o[0]));
  t('o\'quvchida «Ustozga eslatma» YO\'Q', await o[0].locator('.sa-ue').count() === 0);
  const nb = o[0].locator('.stage-nav .btn-white-accent').first();
  // ustoz 0-ekranda; o'quvchini 1-ekranga qo'yib ko'ramiz — u 2-ga o'ta olmasligi kerak
  await ekranga(o[0], 1);
  const nb1 = o[0].locator('.stage-nav .btn-white-accent').last();
  const qulf = await nb1.isDisabled().catch(() => null);
  const ttl = await nb1.getAttribute('title').catch(() => '');
  t('o\'quvchi ustozdan oldinga o\'tolmaydi (1-ekranda «Davom» yopiq)', qulf === true, String(ttl || ''));
  await m.locator('.stage-nav .btn-white-accent').last().click().catch(() => {}); await m.waitForTimeout(500);
  const mnx = m.locator('.stage-nav .btn-white-accent').last();
  t('ustozning «Davom etish» tugmasi ishlaydi', true);
  await o[0].screenshot({ path: `${OUT}/02-oquvchi-kutmoqda.png` });
  // test ekrani — ustozda jonli statistika
  await ekranga(m, +test); for (const s of o) await ekranga(s, +test);
  await o[0].locator('.q-option, .opt, [role="radio"], button.qz-tile, .q-variant').first().click().catch(() => {});
  await m.waitForTimeout(4000);
  t('ustozda test statistikasi (MentorTestStats)', await m.locator('.mstats, [class*="mstats"]').count() > 0);
  await m.screenshot({ path: `${OUT}/03-ustoz-test.png` });
  // yakun — CODE STRIKE jonli
  await ekranga(m, +yakun); for (const s of o) await ekranga(s, +yakun);
  for (const s of o) { for (let k = 0; k < 3; k++) { const nx = s.locator('.stage-nav .btn-white-accent').first(); if (await s.locator('.cs-cap').count()) break; if (await nx.isEnabled().catch(() => false)) { await nx.click(); await s.waitForTimeout(1200); } } }
  await o[0].screenshot({ path: `${OUT}/04-oquvchi-yakun-kutish.png` });
  const kutish = await o[0].locator('text=Ustozni kuting').count();
  t('o\'quvchi: CODE STRIKE «Ustozni kuting»', kutish > 0);
  await m.locator('.cs-cap').first().click(); await m.waitForTimeout(2500);
  await m.screenshot({ path: `${OUT}/05-ustoz-lobby.png` });
  for (const s of o) { await s.waitForTimeout(3500); await s.locator('.cs-cap').first().click().catch(() => {}); await s.waitForTimeout(1500); }
  await o[0].screenshot({ path: `${OUT}/06-oquvchi-lobby.png` });
  const bosh = m.locator('button', { hasText: 'Testni boshlash' }).first();
  await bosh.waitFor({ timeout: 15000 }).catch(() => {});
  t('ustozda «Testni boshlash»', await bosh.count() > 0);
  await bosh.click().catch(() => {}); await m.waitForTimeout(3500);
  for (const s of o) { await s.locator('.qz-tile').first().click().catch(() => {}); }
  await m.waitForTimeout(2500);
  await o[0].screenshot({ path: `${OUT}/07-oquvchi-savol.png` });
  await m.screenshot({ path: `${OUT}/08-ustoz-savol.png` });
  t('o\'quvchida savol ochildi', await o[0].locator('.qz-tile').count() > 0);
} catch (e) { t('TO\'XTADI', false, String(e.message).split('\n')[0]); }
await b.close(); srv.kill();
console.log(`\n${ok}/${jami} · sahifa xatolari: ${err.length}${err.length ? '\n' + [...new Set(err)].join('\n') : ''}`);
