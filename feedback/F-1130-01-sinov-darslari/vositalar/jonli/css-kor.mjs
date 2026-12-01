import { createRequire } from 'node:module';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const { chromium } = req('playwright-core');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
await p.goto('file:///home/kali/Desktop/internetLesson/feedback/F-1130-01-sinov-darslari/vositalar/dars01/sinov.html'); await p.waitForTimeout(1500);
const r = await p.evaluate(() => {
  const d = document.createElement('div'); d.className = 'sa-ustoz ochiq'; d.innerHTML = '<button class="sa-ustoz-bosh"><b>x</b></button><div class="sa-ustoz-ich"><p>y</p></div>';
  document.querySelector('.stage-content').prepend(d);
  const cs = (el) => { const c = getComputedStyle(el); return { display: c.display, dir: c.flexDirection, gtc: c.gridTemplateColumns, align: c.alignItems, w: el.getBoundingClientRect().width }; };
  return { box: cs(d), btn: cs(d.querySelector('button')), ich: cs(d.querySelector('.sa-ustoz-ich')) };
});
console.log(JSON.stringify(r));
await b.close();
