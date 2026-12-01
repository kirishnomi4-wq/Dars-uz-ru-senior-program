// Rasmlar to'plami — 31 SVG bitta varaqda (ko'z ko'rigi uchun)
import * as Q from '../../../../src/sinov/saytQolip.js';
import { createRequire } from 'node:module'; import { writeFileSync, mkdirSync } from 'node:fs';
const req = createRequire('/home/kali/Desktop/internetLesson/package.json');
const ids = [...Q.RASM_IDLAR, 'photo'];
const fonlar = ['#2E8B57', '#8A2BE2', '#D2691E', '#DC143C', '#4169E1', '#808080'];
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;font:13px Arial;background:#fff;display:grid;grid-template-columns:repeat(6,150px);gap:6px;padding:10px}div{display:flex;flex-direction:column;align-items:center;padding:8px;border-radius:10px}img{width:120px;height:120px}</style>`
  + ids.map((id, i) => `<div style="background:${fonlar[Math.floor(i / 6)]}"><img src="${Q.rasmUrl(id)}"><b style="color:#fff">${id}</b></div>`).join('');
mkdirSync('surat', { recursive: true }); writeFileSync('rasmlar.html', html);
const { chromium } = req('playwright-core');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const p = await b.newPage({ viewport: { width: 940, height: 1050 } });
await p.goto('file://' + process.cwd() + '/rasmlar.html'); await p.waitForTimeout(400);
await p.screenshot({ path: 'surat/rasmlar.png', fullPage: true }); await b.close(); console.log('surat/rasmlar.png');
