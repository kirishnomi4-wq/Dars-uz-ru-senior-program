// 3-dars oqim sinovi (bosh seans, 30.11): 7-ekran kodini o'zgartirish → telefon saytida ko'rinadi, topshiriqlar ✓, coin;
// 9-ekran link → korish/sayt.html (lokal http) ochiladi va bolaning sarlavhasini ko'rsatadi; buzuq link → xabar.
import { createRequire } from 'node:module';
import { mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const H = '/home/kali/Desktop/internetLesson/feedback/F-1130-01-sinov-darslari/vositalar/dars03';
const LID = 'sinov-03-sayt-v1';
// node oqim.mjs [ru] — ru: sinov-ru.html, ruscha qolip («Название сайта»), link l:'ru' → sayt.html ruscha (F-1130-04)
const RU = process.argv[2] === 'ru';
const L = RU ? { fayl: 'sinov-ru.html', kod: 'Код сайта', nom: 'Название сайта', tugma: 'Текст кнопки', yangiTugma: 'Вступить в команду', davom: /Продолжить/ } : { fayl: 'sinov.html', kod: 'Sayt kodi', nom: 'Sayt nomi', tugma: 'Tugma matni', yangiTugma: "Jamoaga qo'shilish", davom: /Davom etish/ };
const OUT = H + (RU ? '/oqim-ru' : '/oqim'); mkdirSync(OUT, { recursive: true });
const SRV = '/tmp/claude-1000/-home-kali-Desktop-internetLesson/37e7b7d2-cbee-4151-a0bb-8dd0e3a1610d/scratchpad/sinov/srv03';
mkdirSync(SRV, { recursive: true });
cpSync('/home/kali/Desktop/internetLesson/src/sinov/korish/sayt.html', SRV + '/sayt.html');
cpSync('/home/kali/Desktop/internetLesson/src/sinov/saytQolip.js', SRV + '/saytQolip.js');
const srv = spawn('python3', ['-m', 'http.server', '8763', '--bind', '127.0.0.1'], { cwd: SRV, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
let ok = 0, jami = 0; const xato = [];
const t = (nom, shart, izoh = '') => { jami++; if (shart) { ok++; console.log('OK  ', nom, izoh); } else { console.log('XATO', nom, izoh); } };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
// try: init-skript sandbox iframe (telefon sayti) ichida ham ishlaydi — u yerda storage yo'q (01.12: sinov shovqini, dars xatosi emas)
await ctx.addInitScript(([l]) => { try { if (!sessionStorage.getItem('boshlandi')) { localStorage.clear(); sessionStorage.setItem('boshlandi', '1'); } localStorage.setItem('liveSession:' + l, '{"mode":"self"}'); } catch (_) {} }, [LID]);
const p = await ctx.newPage();
p.on('pageerror', e => xato.push(e.message)); p.on('console', c => { if (c.type() === 'error' && !/sandboxed|fonts/.test(c.text())) xato.push(c.text().slice(0, 160)); });
const ekran = async (i) => { await p.evaluate(([l, s]) => localStorage.setItem('ccProgress:' + l, JSON.stringify({ screen: s, answers: {}, earned: [], startedAt: Date.now(), total: 14, savedAt: Date.now() })), [LID, i]); await p.reload(); await p.waitForTimeout(2200); };
await p.goto('file://' + H + '/' + L.fayl); await p.waitForTimeout(1500);
// 7-ekran (idx 6)
await ekran(6);
const ta = p.locator(`textarea[aria-label="${L.kod}"]`);
await ta.waitFor({ timeout: 20000 }).catch(() => {}); // sekin CPU'da yuklanish uzoqroq
t('s7 kod muharriri bor', await ta.count() === 1);
let kod = await ta.inputValue();
t('s7 boshlang\'ich qolip', kod.includes(L.nom) && kod.includes('gray'), `${kod.length} belgi`);
await p.screenshot({ path: OUT + '/s7-a-boshi.png' });
const yangi = kod.replace(L.nom, 'Chilonzor Lions').replace(/--main:\s*gray/, '--main: seagreen').replace(L.tugma, L.yangiTugma).replace('photo.svg', 'ball.svg');
await ta.fill(yangi); await p.waitForTimeout(1500);
await p.screenshot({ path: OUT + '/s7-b-hammasi.png' });
const srcdoc = await p.evaluate(() => [...document.querySelectorAll('iframe')].map(f => f.srcdoc || '').join(' '));
t('s7 telefon saytida yangi sarlavha', srcdoc.includes('Chilonzor Lions'));
t('s7 telefon saytida yangi rang', srcdoc.includes('seagreen'));
const coin = await p.evaluate((l) => { try { return JSON.parse(localStorage.getItem('ccSinovCoin:' + l) || '{}'); } catch (e) { return {}; } }, LID);
t('s7 coin yozildi', JSON.stringify(coin).includes('s6') || JSON.stringify(coin).includes('s7'), JSON.stringify(coin).slice(0, 120));
const nav = await p.locator('.stage-nav button, button').filter({ hasText: L.davom }).last();
t('s7 «Davom etish» ochildi', nav && await nav.isEnabled().catch(() => false));
// 9-ekran (idx 8)
await ekran(8);
await p.screenshot({ path: OUT + '/s9-a.png' });
const link = await p.evaluate(() => { const m = document.body.innerText.match(/https:\/\/coddycamp-sinov\.vercel\.app\/sayt\.html#[A-Za-z0-9_\-]+/); return m ? m[0] : null; });
t('s9 link bor', !!link, link ? link.slice(0, 70) + '… (' + link.length + ')' : '');
const linkTozami = link && !new RegExp(L.nom).test(Buffer.from(link.split('#')[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
t('s9 linkda bolaning sayti (qolip emas)', linkTozami);
if (link) {
  const tp = await ctx.newPage(); await tp.setViewportSize({ width: 390, height: 844 });
  await tp.goto(link.replace('https://coddycamp-sinov.vercel.app', 'http://127.0.0.1:8763')); await tp.waitForTimeout(1500);
  const matn = await tp.evaluate(() => document.body.innerText);
  t('korish: sarlavha ko\'rinadi', matn.includes('Chilonzor Lions'));
  if (RU) { t('korish ru: lang=ru, ruscha bo\'limlar', (await tp.evaluate(() => document.documentElement.lang)) === 'ru' && matn.includes('игроков') && matn.includes('Этот сайт сделан'), matn.replace(/\s+/g, ' ').slice(0, 140)); t('s9 ru: linkda l=ru', /"l":"ru"/.test(Buffer.from(link.split('#')[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString())); }
  await tp.screenshot({ path: OUT + '/korish-tel.png' });
  await tp.goto('http://127.0.0.1:8763/sayt.html#buzuq!!'); await tp.waitForTimeout(1000);
  await tp.screenshot({ path: OUT + '/korish-buzuq.png' });
  t('korish: buzuq link — sahifa ochildi', (await tp.evaluate(() => document.body.innerText.length)) > 10);
}
await b.close(); srv.kill();
console.log(`\n${ok}/${jami} tekshiruv · sahifa xatolari: ${xato.length}${xato.length ? '\n' + xato.join('\n') : ''}`);
