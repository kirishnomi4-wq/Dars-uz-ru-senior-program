// ============================================================
//  MENTOR KURSI — UMUMIY DVIGATEL (parts/01–02), hamma mentor darsi uchun bitta (PRD §9-1).
//  F-1029-02 · ovozli, segment-sinxron dars. YIG'ILGAN FAYL — manba: bo'laklar.
//  Yig'ish: Nest-1 — cat parts/*.jsx > NestArchMentorLesson.jsx;
//           Nest-2 — cat parts/01-asos.jsx parts/02-dvigatel.jsx nest2/parts/*.jsx > NestRepoMentorLesson.jsx.
//  Darsga xos narsa (dars ID'si, loyiha nomi, fayl ro'yxati) dvigatelda EMAS — darsning o'z bo'lagida (MKCFG, 02-dvigatel).
//  Platforma SDK: bitta .jsx, import faqat react + '@lesson/runtime' (LESSON_PROMPT_WITH_UNLOCK.md).
//  Metodika: chapda USTOZ GAPI (faqat hozirgi segment), o'ngda SAHNA; segment = qadam:
//  element kiradi / yoritiladi / xiralashadi; ovoz tugagach «Davom» yonadi.
// ============================================================
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAudio, useSfx, useNextLessonAccess } from '@lesson/runtime';

const UZ = "[O'zbekcha tallaffuz] ";
const RU_MARK = '[Русское произношение] ';

// UZ-RU (F-1030-38). Uch yo'l:
// 1) t(uz, ru) — sahna va dvigateldagi yozuv uchun; faqat render ichida chaqiriladi (modul darajasida EMAS).
// 2) Ekran ma'lumotlari (S, kod satrlari, qadamlar, uyga vazifa) o'zbekcha holicha qoladi; ruschasi parts/08-ru.jsx da
//    ru(obj, {…}) bilan ro'yxatga olinadi. setLang('ru') ildizda bir marta ishlaydi: o'zbekcha nusxa saqlanadi va
//    obyektning O'ZI ruschaga almashtiriladi — shunda S1.plan kabi to'g'ridan o'qiladigan joy ham ruscha bo'ladi.
//    Massivda segment `id` bo'yicha (yoki indeks), obyektda maydon bo'yicha; ruschasi yo'q joy o'zbekcha qoladi.
//    O'zbekcha rejimda hech narsa almashtirilmaydi (ruscha ko'rilgandan keyin qaytsa — nusxadan tiklanadi).
let LANG = 'uz';
const t = (uz, ru) => (LANG === 'ru' && ru != null ? ru : uz);
const RU_OF = new Map();
const UZ_OF = new Map();
const ru = (obj, tr) => { RU_OF.set(obj, tr); return obj; };
// 3) F-1127-30 (M24.3): kod oynasi, terminal va dastur yozuvlari (bot, panel, xato matni) — satr-lug'at. Dars o'z lug'atini
//    09-ru.gen.jsx da ruKod({ line: {uz: ru}, frag: [[uz, ru]] }) bilan beradi (manba ru/kod/<dars>.json).
//    ruT(s) — ruscha satr yoki null: butun satr aniq → vaqt belgisisiz (12:34:56[.789] …) → satr ichidagi bo'laklar (uzunidan qisqasiga).
//    ruL(s) — render paytida (JSX matni). Highlighter o'z HTML'ini manbasi bilan ruHl(fn, src, h) orqali qayd qiladi; html()
//    render paytida (LANG = ru) ruschasini hisoblaydi (hRu) — modul darajasida hisoblangan kod/terminal satrlari ham almashadi.
//    Ma'lumot o'zbekcha qoladi: regex, kalit, satr raqami unga qarab ishlaydi.
const RU_LINE = new Map();
let RU_FRAG = [];
const RU_SRC = new Map();
const RU_HTML = new Map();
function ruKod(dict) {
  Object.keys(dict.line || {}).forEach((k) => { RU_LINE.set(k, dict.line[k]); });
  RU_FRAG = RU_FRAG.concat(dict.frag || []).sort((a, b) => b[0].length - a[0].length);
  RU_HTML.clear();
}
function ruT(s) {
  if (typeof s !== 'string' || !s) return null;
  if (RU_LINE.has(s)) return RU_LINE.get(s);
  const m = /^(\d\d:\d\d:\d\d(?:\.\d+)? )(.*)$/.exec(s);
  if (m && RU_LINE.has(m[2])) return m[1] + RU_LINE.get(m[2]);
  const o = RU_FRAG.reduce((a, p) => (a.indexOf(p[0]) >= 0 ? a.split(p[0]).join(p[1]) : a), s);
  return o !== s ? o : null;
}
function ruL(s) { if (LANG !== 'ru') return s; const r = ruT(s); return r == null ? s : r; }
function ruHl(fn, src, h) { if (typeof h === 'string') RU_SRC.set(h, [fn, src]); return h; }
function hRu(h) {
  if (LANG !== 'ru' || typeof h !== 'string' || !RU_SRC.has(h)) return h;
  if (!RU_HTML.has(h)) { const [fn, src] = RU_SRC.get(h); const r = ruT(src); RU_HTML.set(h, r != null && r !== src ? fn(r) : h); }
  return RU_HTML.get(h);
}
const isPlain = (x) => x && typeof x === 'object' && !React.isValidElement(x);
const snap = (x) => (Array.isArray(x) ? x.map(snap) : isPlain(x) ? Object.keys(x).reduce((o, k) => { o[k] = snap(x[k]); return o; }, {}) : x); // reduce — .oz.jsx Chrome 70 ga mos
function ruMerge(b, r) {
  if (r == null) return b;
  if (!isPlain(r)) return r;
  if (Array.isArray(b)) return b.map((x, i) => ruMerge(x, x && x.id != null && !Array.isArray(r) && r[x.id] !== undefined ? r[x.id] : r[i]));
  if (isPlain(b)) { const o = { ...b }; Object.keys(r).forEach((k) => { o[k] = ruMerge(b[k], r[k]); }); return o; }
  return r;
}
// Ruscha ma'lumot o'zbekchada yo'q joyga tushsa (noto'g'ri indeks, segment id yoki maydon) — jim o'tmasin
function ruCheck(b, r, path) {
  if (!isPlain(r)) return;
  if (!isPlain(b)) { console.error('[ru] o\'zbekchada yo\'q: ' + path); return; }
  Object.keys(r).forEach((k) => {
    if (r[k] == null) return;
    const hit = Array.isArray(b) && !Array.isArray(r) ? (b.find((x) => x && x.id === k) || b[k]) : b[k];
    if (hit === undefined) console.error('[ru] o\'zbekchada yo\'q: ' + path + '.' + k);
    else ruCheck(hit, r[k], path + '.' + k);
  });
}
function setLang(lang) {
  const L = lang === 'ru' ? 'ru' : 'uz';
  if (L === LANG) return;
  RU_OF.forEach((tr, obj) => {
    if (!UZ_OF.has(obj)) { UZ_OF.set(obj, snap(obj)); ruCheck(obj, tr, Array.isArray(obj) ? '[]' : (obj.kicker || obj.title || '{}')); }
    const v = L === 'ru' ? ruMerge(snap(UZ_OF.get(obj)), tr) : snap(UZ_OF.get(obj));
    if (Array.isArray(obj)) obj.splice(0, obj.length, ...v);
    else { Object.keys(obj).forEach((k) => { delete obj[k]; }); Object.assign(obj, v); }
  });
  LANG = L;
}

const T = {
  bg: '#F5F6F8', paper: '#FFFFFF', ink: '#0F1115', ink2: '#4B5162', ink3: '#8A90A2', line: '#E3E6EC',
  accent: '#E2451F', blue: '#0E7FB8', green: '#12805A', yellow: '#B57A00', purple: '#6D3BE4',
  code: '#0F1115', codeInk: '#E8EAF0', codeDim: 'rgba(232,234,240,0.38)', codeHl: 'rgba(226,69,31,0.24)',
  chip: '#EEF0F4', chipLine: '#DDE1E8',
};
const PART = { ctrl: T.blue, svc: T.green, mod: T.yellow };
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const MONO = 'ui-monospace,Menlo,Consolas,monospace';

const CSS = `
.mk-stage,.mk-stage *,.mk-cover,.mk-cover *{box-sizing:border-box}
.mk-stage{height:100vh;width:100%;background:${T.bg};color:${T.ink};font:16px/1.5 ${SANS};display:flex;flex-direction:column;overflow:hidden}
.mk-head{flex:0 0 auto;background:${T.paper};border-bottom:1px solid ${T.line}}
.mk-prog{height:3px;background:${T.line}}
.mk-prog>div{height:100%;background:${T.accent};transition:width .5s}
.mk-chrome{display:flex;justify-content:space-between;align-items:center;padding:10px 28px}
.mk-kicker{font:600 11px/1 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:${T.ink3};display:flex;align-items:center;gap:8px}
.mk-kicker i{width:6px;height:6px;border-radius:50%;background:${T.accent};display:inline-block}
.mk-count{font:700 13px/1 ${MONO};color:${T.ink}}
.mk-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(320px,4fr) 8fr;gap:24px;padding:22px 28px}
@media (min-width:1600px){.mk-panel{font-size:14px}.mk-explorer{font-size:13px}}
@media (max-width:1599px){.mk-ide{grid-template-columns:150px minmax(0,1fr)}.mk-ide .mk-panel{font-size:12px}.mk-ide .mk-explorer{font-size:11.5px}}
.pg-two:has(.mk-ide),.pg-two:has(.mk-panel .mk-ln:nth-of-type(n+10)){grid-template-columns:minmax(0,1fr)}
.mk-pair{font:12.5px/1.4 ${MONO};color:${T.ink3};padding:0 4px}.mk-pair b{font-weight:600}.mk-pair code{font:inherit;color:${T.ink2}}
@media (max-width:900px){.mk-body{grid-template-columns:1fr;grid-template-rows:auto 1fr;gap:14px;padding:14px}}
.mk-ide{display:grid;grid-template-columns:218px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-items:stretch;flex:0 1 auto;max-height:100%;min-height:0;background:#E9ECF1;border:1px solid #D5DAE2;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(15,17,21,.10)}
.mk-ide-bar{grid-column:1/-1;display:flex;align-items:center;gap:7px;padding:8px 14px;background:#DDE1E8;border-bottom:1px solid #D0D5DD;font:600 11px/1 ${MONO};color:${T.ink2};letter-spacing:.04em}
.mk-ide-bar i{width:10px;height:10px;border-radius:50%;display:inline-block}
.mk-ide-bar i:nth-child(1){background:#FF5F57}.mk-ide-bar i:nth-child(2){background:#FEBC2E}.mk-ide-bar i:nth-child(3){background:#28C840}
.mk-ide-bar span{margin-left:10px}
.mk-ide-main{display:flex;flex-direction:column;gap:12px;min-width:0;min-height:0;padding:12px;background:${T.bg};overflow:auto}
.mk-ide-main>*{flex:0 0 auto}
.mk-ide-main>.mk-panel{max-height:none}
.mk-ide .mk-explorer{border:0;border-right:1px solid #D5DAE2;border-radius:0;background:transparent}
.mk-ide .mk-panel{box-shadow:none;border-radius:12px}
.mk-ide .mk-panel{padding-top:0}
.mk-ide .mk-panel .fn{position:sticky;top:0;left:auto;right:auto;display:block;width:max-content;max-width:100%;margin:0 0 8px -20px;padding:6px 14px;background:#24272F;color:${T.codeInk};border-radius:12px 0 10px 0;letter-spacing:.02em;font-size:11.5px;z-index:2}
.mk-ide .mk-panel .fn+div{padding-top:0 !important}
@media (max-width:900px){.mk-ide{grid-template-columns:1fr}}
.mk-explorer{background:#EEF0F4;border:1px solid ${T.line};border-radius:14px;padding:10px 6px 12px;font:12px/1.75 ${MONO};color:${T.ink2};align-self:stretch;overflow:hidden}
.mk-explorer .hd{font:600 10px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${T.ink3};padding:0 8px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mk-explorer .dir{color:${T.ink};font-weight:700;white-space:nowrap}
.mk-explorer .dir,.mk-explorer .fi{position:relative}
.mk-explorer .ig{position:absolute;top:0;bottom:0;width:1px;background:#C3C9D2;pointer-events:none}
.mk-explorer .dir.shut{font-weight:500;color:${T.ink3}}
.mk-explorer .dir .chev{display:inline-block;width:12px;font-size:9px;color:${T.ink3}}
.mk-explorer .fi.mute{opacity:.5}
.mk-codebar{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 12px}
.mk-codebar .what{font-size:15px;color:${T.ink2}}
.mk-codebar .what b{color:${T.ink};font-family:${MONO};font-size:14px}
.mk-codebar .end{margin-left:auto}
.mk-trbtn{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:1.5px solid transparent;border-radius:12px;padding:11px 14px;font:inherit;color:${T.ink};cursor:pointer;transition:border-color .3s,background .3s}
.mk-trbtn:hover{background:#F6F7F9}
.mk-trbtn .q{font-weight:700;font-size:15px}
.mk-trbtn .n{font-size:13px;color:${T.ink3}}
.mk-trbtn .ar{margin-left:auto;font:700 14px/1 ${MONO};color:${T.ink3}}
.mk-trbtn.hot{border-color:${T.accent};animation:mk-pulse 1.4s ease 3}
.mk-trbtn.hot .q{color:${T.accent}}
.mk-trbtn[aria-expanded="true"]{border-bottom-left-radius:0;border-bottom-right-radius:0}
.mk-explorer .fi{display:flex;align-items:center;gap:7px;padding:1px 8px;border-radius:7px;border-left:3px solid transparent;transition:background .3s,opacity .3s;white-space:nowrap}
.mk-explorer .fi i{width:8px;height:8px;border-radius:2px;background:var(--c);flex:0 0 auto}
.mk-explorer .fi.on{background:#fff;border-left-color:${T.accent};color:${T.ink};font-weight:700;box-shadow:0 2px 8px rgba(15,17,21,.08)}
.mk-explorer .fi.clk{cursor:pointer}
.mk-explorer .fi.clk:hover{background:#fff}
.mk-explorer .fi.new{animation:mk-up .45s ease both}
.mk-explorer.big{font-size:14px;line-height:2;padding:14px 10px}
.mk-explorer.big .fi{padding:3px 10px;border-radius:9px}
.mk-explorer.big .fi .d{font:12.5px ${SANS};color:${T.ink3};margin-left:10px;white-space:normal}
.mk-explorer.big .fi.on .d{color:${T.ink2}}
.mk-browser{display:flex;gap:14px;align-items:center;padding:12px 16px}
.mk-browser .url{font:13px ${MONO};padding:6px 12px;border:1px solid ${T.line};border-radius:10px;background:${T.paper}}
.mk-browser .out{font-size:20px;font-weight:800}
.mk-browser .out.er{color:${T.accent}}
.mk-say{display:flex;flex-direction:column;min-height:0}
.mk-eyebrow{font:600 11px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${T.accent};margin:0 0 10px}
.mk-title{font-size:clamp(19px,1.5vw,22px);line-height:1.3;font-weight:600;color:${T.ink2};margin:0 0 14px;letter-spacing:0}
.mk-cap{flex:1;min-height:0;display:flex;flex-direction:column}
.mk-key{font-size:clamp(19px,1.45vw,22px);line-height:1.42;font-weight:500;color:${T.ink};margin:0;letter-spacing:0;animation:mk-up .45s ease both}
.mk-key[data-len="long"]{font-size:clamp(17px,1.3vw,19px)}
.mk-key b{color:${T.accent};font-weight:600}
.mk-key code{font:.88em ${MONO};background:${T.chip};color:${T.ink};border:1px solid ${T.chipLine};padding:1px 7px;border-radius:6px;font-weight:500;white-space:nowrap}
.mk-tr{margin:0;padding:0;list-style:none;display:grid;gap:8px;max-height:52vh;overflow:auto;padding-right:6px}
.mk-input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid ${T.line};border-radius:8px;font:13px/1.4 ${MONO};background:#fff;color:${T.ink}}
.mk-input:focus{outline:2px solid ${T.accent};outline-offset:1px}
.mk-input.need{border-color:${T.accent};animation:mk-glow 1.8s ease-in-out infinite}
.mk-input.need:focus{animation:none}
.mk-modal{position:fixed;inset:0;z-index:50;background:rgba(15,17,21,.45);display:flex;align-items:center;justify-content:center;padding:24px;animation:mk-fade .2s ease both}
.mk-modal .box{background:${T.paper};border-radius:16px;max-width:960px;width:100%;max-height:82vh;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(15,17,21,.35);animation:mk-up .25s ease both}
.mk-modal .hd{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid ${T.line}}
.mk-modal .hd b{font-size:17px;color:${T.accent}}
.mk-modal .hd span{font-size:13px;color:${T.ink3}}
.mk-modal .hd .x{margin-left:auto;width:36px;height:36px;border-radius:10px;border:1px solid ${T.line};background:${T.paper};font-size:16px;cursor:pointer;color:${T.ink}}
.mk-modal .hd .x:hover{border-color:${T.ink}}
.mk-modal .bd{padding:6px 18px 18px;overflow:auto}
.mk-modal .mk-tbl{table-layout:fixed;width:100%}
.mk-modal .mk-tbl td:first-child{width:48%}
.mk-modal .mk-tbl code{white-space:normal;word-break:break-word}
.mk-tr li{font-size:14px;line-height:1.5;color:${T.ink3};padding:6px 10px;border-radius:8px;border-left:3px solid transparent}
.mk-tr li.on{color:${T.ink};background:#FFF7F3;border-left-color:${T.accent}}
.mk-tr li.done{color:${T.ink2}}
.mk-tr code{font:0.92em ${MONO};background:#E3E6EC;border:1px solid #D3D7DF;padding:0 5px;border-radius:5px;color:${T.ink}}
.mk-ask{margin-top:18px;padding:14px 16px;border:1.5px solid ${T.accent};border-radius:12px;background:#FFF7F3;animation:mk-up .4s ease both}
.mk-ask p{margin:0 0 10px;font-weight:600}
.mk-ask .row{display:flex;gap:10px;flex-wrap:wrap}
.mk-ask .res{margin-top:10px;font-size:14px;color:${T.ink2}}
.mk-now{font-size:clamp(17px,1.45vw,21px);line-height:1.6;color:${T.ink};margin:0;animation:mk-up .45s ease both}
.mk-now b{color:${T.accent};font-weight:700}
.mk-now code,.mk-prev code{font:0.92em ${MONO};background:#E3E6EC;border:1px solid #D3D7DF;padding:0 5px;border-radius:5px}
.mk-dots{display:flex;gap:6px;margin:16px 0 0}
.mk-dots i{width:22px;height:4px;border-radius:2px;background:${T.line};display:inline-block;transition:background .3s}
.mk-dots i.on{background:${T.accent}}
.mk-dots i.done{background:${T.ink3}}
.mk-below{margin-top:18px}
.mk-review{margin:14px 0 0;padding:10px 12px;border-radius:10px;background:#EEF0F4;color:${T.ink2};font-size:13.5px;line-height:1.45}
.mk-scene{min-height:0;display:flex;flex-direction:column;justify-content:flex-start;gap:14px;overflow:auto}
.mk-scene:not(.top)>:first-child{margin-top:auto}
.mk-scene:not(.top)>:last-child{margin-bottom:auto}
.mk-scene.top{justify-content:flex-start}
.mk-panel{flex:0 1 auto;max-height:100%;min-height:0;background:${T.code};color:${T.codeInk};border-radius:16px;padding:18px 20px;font:13px/1.55 ${MONO};overflow:auto;position:relative;box-shadow:0 10px 30px rgba(15,17,21,.12)}
.mk-panel .fn{position:absolute;top:10px;right:14px;font-size:11px;color:${T.codeDim};letter-spacing:.06em}
.mk-ln{display:flex;gap:14px;padding:1px 8px;border-radius:6px;white-space:pre;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}
.mk-ln.in{opacity:1;transform:none}
.mk-ln.dim{opacity:.5}
.mk-ln.hl{background:${T.codeHl};box-shadow:inset 3px 0 0 ${T.accent}}
.mk-ln.gone{opacity:1;background:rgba(239,68,68,.22);box-shadow:inset 3px 0 0 #F87171;text-decoration:line-through;text-decoration-color:#F87171;text-decoration-thickness:2px}
.mk-ln.gone,.mk-ln.gone *{color:#FCA5A5!important}
.mk-ln.new{background:rgba(18,128,90,.22);box-shadow:inset 3px 0 0 #86EFAC}
.mk-ln .n{color:${T.codeDim};min-width:2ch;text-align:right;user-select:none}
.mk-ln.wrap{white-space:pre}
.mk-ln.clk{cursor:pointer}
.mk-ln.clk:hover{background:rgba(232,234,240,.08)}
.mk-ln.bad{background:rgba(226,69,31,.28);box-shadow:inset 3px 0 0 #FCA5A5}
.mk-ln.good{background:rgba(18,128,90,.3);box-shadow:inset 3px 0 0 #86EFAC}
.k{color:#C792EA}.s{color:#C3E88D}.d{color:#FFCB6B}.c{color:#82AAFF}.m{color:#89DDFF}.cm{color:#6B7280;font-style:italic}
.p{color:#7DD3FC}.ok{color:#86EFAC}.er{color:#FCA5A5}.wn{color:#FDE68A}
.mk-light{flex:0 1 auto;max-height:100%;min-height:0;background:${T.paper};border:1px solid ${T.line};border-radius:16px;padding:20px;position:relative;overflow:auto}
/* 04.11 · past ekran (1280×720, 1366×768): bo'shliqlar ixcham — shrift deyarli o'zgarmaydi, sahna sig'ishi uchun */
@media (max-height:800px){.mk-body{padding:14px 22px;gap:20px}.mk-scene{gap:10px}.mk-panel{padding:12px 16px;font-size:12.5px;line-height:1.45}.mk-explorer{line-height:1.45;padding:6px 6px 8px}.mk-light{padding:14px}.mk-box{padding:10px 12px}}
.mk-light.fill{flex:1}
.mk-tag{font:600 11px/1 ${MONO};letter-spacing:.08em;color:${T.ink3};text-transform:uppercase;margin:0 0 10px}
.mk-nav{flex:0 0 auto;background:${T.paper};border-top:1px solid ${T.line};padding:12px 28px;display:flex;align-items:center;gap:12px}
.mk-btn{border:1.5px solid ${T.ink};background:${T.ink};color:#fff;border-radius:12px;padding:11px 20px;font:600 15px/1 ${SANS};cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:transform .12s,opacity .3s,background .3s}
.mk-btn:active{transform:scale(.97)}
.mk-btn.ghost{background:transparent;color:${T.ink}}
.mk-btn.soft{background:transparent;color:${T.ink2};border-color:${T.line};font-weight:500}
.mk-btn.sm{padding:7px 12px;font-size:13px;border-radius:9px}
.mk-btn:disabled{opacity:.35;cursor:not-allowed}
.mk-lockhint{margin-left:auto;font-size:13.5px;color:${T.ink2};display:flex;align-items:center;gap:8px}
.mk-lockhint i{width:7px;height:7px;border-radius:50%;background:${T.accent};display:inline-block;animation:mk-pulse 1.6s ease-in-out infinite}
.mk-say.mc>:first-child{margin-top:auto}
.mk-say.mc>:last-child{margin-bottom:auto}
.mk-say.mc .mk-opt{font-size:15px;padding:11px 14px;border-radius:10px;align-items:flex-start}
.mk-opt .l{margin-top:3px}
.mk-opt .t{display:grid;gap:4px;min-width:0}
.mk-opt .why{font-size:13.5px;line-height:1.4;font-weight:500;color:${T.green}}
.mk-opt.bad .why{color:${T.accent}}
.mk-opt.ok{color:${T.ink}}
.mk-opt .why code{font:.92em ${MONO};background:${T.chip};border:1px solid ${T.chipLine};border-radius:5px;padding:0 5px;color:${T.ink}}
.mk-body.mc-split{grid-template-columns:minmax(340px,4fr) minmax(0,8fr);gap:24px}
.mc-after{display:flex;flex-direction:column;gap:12px;overflow:auto}
.mc-after>.mk-panel,.mc-after>.mc-proof{flex:0 0 auto;min-height:0}
.mc-proof{display:flex;flex-direction:column;gap:10px}
.mc-proof>div{display:flex!important;flex-direction:column;gap:10px;flex:0 0 auto;min-height:0}
.mc-proof .mk-panel{flex:0 0 auto;min-height:0;max-height:none}
.mc-proof .mk-rule,.mc-proof .mk-tag,.mc-after>.mk-tag{flex:0 0 auto}
.mc-demak{flex:0 0 auto;min-height:52px;display:flex;align-items:center;gap:6px;font-size:15px;line-height:1.45;color:${T.ink};padding:0 4px}
.mc-demak.on{border-left:3px solid ${T.green};padding-left:12px;animation:mk-up .45s ease both}
.mc-demak b{color:${T.green}}
.mc-demak code{font:.92em ${MONO};background:${T.chip};border:1px solid ${T.chipLine};border-radius:5px;padding:0 5px}
.mk-body.mc-split>.mk-say.mc>:first-child{margin-top:0}
.mk-title.mc-q{font-size:clamp(19px,1.5vw,22px);font-weight:600;color:${T.ink}}
.mc-wait{flex:0 0 auto;border:1.5px dashed ${T.line};border-radius:10px;padding:10px 14px;color:${T.ink3};font-size:13px;background:${T.paper}}
@media (max-width:1000px){.mk-body.mc-split{grid-template-columns:1fr;grid-auto-rows:max-content;overflow:auto}.mk-body.mc-split>.mk-say.mc,.mk-body.mc-split>.mc-after{overflow:visible!important}}
.mk-btn.ready{background:${T.accent};border-color:${T.accent};animation:mk-pulse 1.6s ease-in-out infinite}
.mk-audio{display:flex;align-items:center;gap:6px}
.mk-audio button{background:transparent;border:1px solid ${T.line};border-radius:8px;padding:5px 8px;cursor:pointer;color:${T.ink2};font:12px/1 ${SANS};display:inline-flex;align-items:center;gap:6px}
.mk-audio .live{color:${T.accent};border-color:${T.accent}}
.mk-bars{display:inline-flex;gap:2px;align-items:flex-end;height:12px}
.mk-bars i{width:3px;background:currentColor;border-radius:1px;animation:mk-eq .9s ease-in-out infinite}
.mk-bars i:nth-child(2){animation-delay:.15s}.mk-bars i:nth-child(3){animation-delay:.3s}
.mk-in{opacity:0;transform:translateY(8px);transition:opacity .4s,transform .4s}
.mk-in.on{opacity:1;transform:none}
.mk-in.dim{opacity:.55}
.mk-box{border-radius:14px;padding:12px 14px;background:${T.paper};border:2px solid var(--c);color:${T.ink};transition:opacity .4s,transform .4s,box-shadow .4s}
.mk-box.hl{box-shadow:0 0 0 4px rgba(226,69,31,.16),0 12px 28px rgba(15,17,21,.12)}
.mk-box h4{margin:0 0 4px;font-size:15px;color:var(--c)}
.mk-box p{margin:0;font-size:12.5px;color:${T.ink2};line-height:1.35}
.mk-box code{font:12px ${MONO};color:${T.ink}}
.mk-flow{position:relative;padding-top:26px}
.mk-row{display:grid;grid-template-columns:1fr 44px 1fr 44px 1fr;align-items:stretch}
.mk-arrow{display:flex;align-items:center;justify-content:center;color:${T.line};font-size:22px;transition:color .4s}
.mk-arrow.on{color:${T.accent}}.mk-arrow.back{color:${T.green}}
.mk-dot{position:absolute;top:0;width:16px;height:16px;border-radius:50%;background:${T.accent};box-shadow:0 0 0 6px rgba(226,69,31,.18);transform:translateX(-50%);transition:left .9s cubic-bezier(.4,0,.2,1),opacity .3s,background .3s;opacity:0}
.mk-dot.in{opacity:1}.mk-dot.back{background:${T.green};box-shadow:0 0 0 6px rgba(18,128,90,.18)}
.mk-file{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:8px;font:13px/1.4 ${MONO};color:${T.ink2};transition:opacity .35s,background .35s}
.mk-file.hl{background:#EEF0F4;color:var(--c);font-weight:700}
.mk-file i{width:8px;height:8px;border-radius:2px;background:var(--c,${T.ink3});display:inline-block;flex:0 0 auto}
.mk-plan{display:grid;gap:10px}
.mk-plan div{display:flex;gap:12px;align-items:center;padding:12px 14px;border:1px solid ${T.line};border-radius:12px;background:${T.paper};transition:border-color .3s,box-shadow .3s,opacity .3s}
.mk-plan div.hl{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.12)}
.mk-plan div.dim{opacity:.5}
.mk-plan b{font:700 12px/1 ${MONO};color:${T.accent};min-width:22px}
.mk-opt{display:flex;gap:12px;align-items:center;text-align:left;width:100%;padding:14px 16px;border-radius:12px;border:1.5px solid ${T.line};background:${T.paper};color:${T.ink};font:500 16px/1.35 ${SANS};cursor:pointer;transition:border-color .2s,background .2s,transform .12s,opacity .3s}
.mk-opt:hover:not(:disabled){border-color:${T.ink}}
.mk-opt:disabled{cursor:default}
.mk-opt .l{font:700 12px/1 ${MONO};color:${T.ink3};min-width:18px}
.mk-opt.ok{border-color:${T.green};background:#E3F5EC;color:${T.green}}
.mk-opt.bad{border-color:${T.accent};background:#FFF0EB;color:${T.accent};opacity:.75}
.mk-opt.off{opacity:.45}
.mk-fb{margin-top:14px;padding:14px 16px;border-radius:12px;border-left:4px solid var(--c);background:var(--bg);animation:mk-up .4s ease both}
.mk-fb b{display:block;font:700 11px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--c);margin:0 0 6px}
.mk-card{border:1px solid ${T.line};border-radius:12px;padding:12px 14px;background:${T.paper}}
.mk-card h5{margin:0 0 6px;font-size:13px;color:${T.ink3};font-weight:600;letter-spacing:.04em;text-transform:uppercase}
.mk-rule{border-left:4px solid ${T.accent};background:#FFF0EB;border-radius:10px;padding:12px 14px;font-size:15px;line-height:1.5}
.mk-rule b{color:${T.accent}}
.mk-tbl{width:100%;border-collapse:collapse;font-size:13.5px}
.mk-tbl th,.mk-tbl td{text-align:left;padding:7px 10px;border-bottom:1px solid ${T.line};vertical-align:top}
.mk-tbl th{font:600 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.mk-tbl code{font:12.5px ${MONO};background:#EEF0F4;padding:1px 6px;border-radius:5px;white-space:nowrap}
.mk-tbl tr.hl td{background:#FFF7F3}
.mk-step{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border:1px solid ${T.line};border-radius:12px;background:${T.paper};transition:border-color .3s,box-shadow .3s,opacity .3s}
.mk-step.hl{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.12)}
.mk-step input{width:18px;height:18px;margin-top:3px;accent-color:${T.green}}
.mk-step .t{flex:1;min-width:0}
.mk-step .t b{display:block;font-size:14px;margin-bottom:3px}
.mk-step .cmd{display:inline-flex;gap:6px;align-items:center;margin:3px 12px 3px 0;max-width:100%}
.mk-step .cmd code{overflow-wrap:anywhere}
@media (max-height:760px){.mk-step{padding:7px 10px}.mk-step .t b{margin-bottom:1px}.mk-step .cmd{margin:2px 10px 2px 0}}
.mk-step code{font:12.5px ${MONO};background:#EEF0F4;padding:2px 7px;border-radius:6px}
.mk-step .exp{font-size:12.5px;color:${T.ink3}}
.mk-copy{border:1px solid ${T.line};background:#fff;border-radius:6px;padding:2px 7px;font:11px ${SANS};cursor:pointer;color:${T.ink2}}
.mk-qa{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mk-qa button{text-align:left;border:1px solid ${T.line};border-radius:12px;background:${T.paper};padding:12px 14px;cursor:pointer;font:inherit;color:${T.ink};transition:border-color .3s,box-shadow .3s,opacity .3s}
.mk-qa button.hl{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.12)}
.mk-qa button.dim{opacity:.5}
.mk-qa b{display:block;font-size:14px;margin-bottom:6px}
.mk-qa p{margin:0;font-size:13px;color:${T.ink2};line-height:1.45}
.mk-tree{font:12.5px/1.6 ${MONO};color:${T.ink3}}
.mk-tree div{padding:0 6px;border-radius:5px;transition:background .3s,color .3s}
.mk-tree .g{color:${T.green};background:#E3F5EC}.mk-tree .y{color:${T.yellow};background:#FFF6E2}.mk-tree .r{color:${T.ink2};background:#EFF1F4}
.mk-tree .f{color:${T.ink};font-weight:700}
.mk-cover{height:100vh;display:grid;place-items:center;background:${T.bg};padding:24px;color:${T.ink};font:16px/1.5 ${SANS}}
.mk-cover .card{max-width:760px;width:100%;background:${T.paper};border:1px solid ${T.line};border-radius:20px;padding:36px 40px;box-shadow:0 20px 60px rgba(15,17,21,.08)}
.mk-cover h1{font-size:clamp(24px,2.3vw,30px);line-height:1.15;font-weight:700;margin:8px 0 10px;letter-spacing:-.01em}
.mk-cover p{color:${T.ink2};font-size:17px;line-height:1.55;margin:0 0 22px}
.mk-resume{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.mk-cover p.mk-resume-note{flex-basis:100%;margin:6px 0 0;font-size:14px;color:${T.ink2}}
.mk-cover ul{margin:0 0 26px;padding:0;list-style:none;display:grid;gap:8px;color:${T.ink2};font-size:15px}
.mk-cover li::before{content:"—";color:${T.accent};margin-right:10px}
.mk-req{display:grid;gap:8px}
.mk-req button{display:flex;gap:10px;align-items:center;border:1px solid ${T.line};border-radius:10px;background:${T.paper};padding:9px 12px;cursor:pointer;font:600 13px ${MONO};color:${T.ink};text-align:left;transition:border-color .3s}
.mk-req button.hl{border-color:${T.accent}}
.mk-req .st{font:700 11px ${MONO};padding:2px 7px;border-radius:6px;background:#EEF0F4;color:${T.ink2}}
.mk-req .st.s2{background:#E3F5EC;color:${T.green}}.mk-req .st.s4{background:#FFF0EB;color:${T.accent}}
.mk-req pre{margin:6px 0 0;font:12px/1.45 ${MONO};white-space:pre-wrap;color:${T.ink2}}
/* F-1109-06: mexanizm chizmalari (oqim, yo'lak, vaqt o'qi, jadval) — gapli karta o'rniga */
.z{--ac:#E2451F;--ac2:#FFF5F2;--pg:#336791;--ok:#15803D;--ok2:#DCFCE7;--bad:#DC2626;--bad2:#FEF2F2;--warn:#C2410C;--warn2:#FFEDD5;--blue:#1D4ED8;--blue2:#DBEAFE;--pur:#6D3BE4;--pur2:#EDE9FE;--ink:#1F2937;--ink2:#4B5563;--mut:#6B7280;--line:#D7DCE3;--soft:#F8FAFC;
  display:grid;gap:12px;color:var(--ink);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.z *{box-sizing:border-box}
.z .zm,.z .zm *{font-family:ui-monospace,Menlo,Consolas,monospace}
.z .zm{font-size:13px;color:var(--ink)}
.z-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;display:grid;gap:10px;min-width:0;align-content:start}
.z-h{font:700 13px system-ui,sans-serif;letter-spacing:.01em;color:var(--mut);margin:0}
.z-flow{display:flex;align-items:stretch;gap:0}
.z-flow>.z-st{flex:1 1 0;min-width:0}
.z-ar{flex:0 0 26px;display:flex;align-items:center;justify-content:center;color:#9CA3AF;font-size:20px}
.z-ar.bad{color:var(--bad)}
.z-st{border:1.5px solid var(--line);border-radius:10px;padding:10px;display:grid;gap:5px;align-content:start;background:var(--soft)}
.z-st.ok{border-color:var(--ok);background:#F0FDF4}.z-st.bad{border-color:var(--bad);background:var(--bad2)}.z-st.ac{border-color:var(--ac);background:var(--ac2)}
.z-st.blue{border-color:var(--pg);background:#EFF6FF}.z-st.off{border-style:dashed;background:#fff;color:var(--mut)}
.z-st .ln{font:11.5px ui-monospace,Menlo,Consolas,monospace;color:var(--mut)}
.z-tag{justify-self:start;display:inline-block;font:700 12px system-ui,sans-serif;border-radius:999px;padding:2px 9px;white-space:nowrap}
.z-tag.r{background:var(--bad);color:#fff}.z-tag.g{background:var(--ok2);color:var(--ok)}.z-tag.b{background:var(--blue2);color:var(--blue)}.z-tag.o{background:var(--warn2);color:var(--warn)}.z-tag.n{background:#F1F3F6;color:var(--ink2)}
.z-term{background:#111827;color:#E5E7EB;border-radius:10px;padding:10px 12px;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word}
.z-term .r{color:#FCA5A5}.z-term .g{color:#86EFAC}.z-term .y{color:#FDE68A}.z-term .c{color:#93C5FD}.z-term .m{color:#9CA3AF}
.z-term .hl{background:rgba(226,69,31,.28);border-radius:3px}
.z-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.z-three{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.z-rule{border-left:4px solid var(--ac);background:var(--ac2);border-radius:10px;padding:10px 14px;font-size:15px}
.z-rule b{color:var(--ac)}
.z-k{display:inline;font:13px ui-monospace,Menlo,Consolas,monospace;background:#F1F3F6;border-radius:5px;padding:1px 6px;color:var(--ink)}
.z-mut{color:var(--mut);font-size:13px}
.z-lanes{display:grid;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.z-lanes>div{padding:9px 12px;border-bottom:1px solid #EEF0F3;display:flex;align-items:center;gap:8px;min-height:44px;font-size:14px}
.z-lanes>.hd{font:700 12px system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;background:var(--soft);color:var(--ink2)}
.z-lanes>.rh{font:600 12px ui-monospace,Menlo,Consolas,monospace;color:var(--mut);background:var(--soft)}
.z-tbl{border-collapse:collapse;width:100%;font:13px ui-monospace,Menlo,Consolas,monospace}
.z-tbl th,.z-tbl td{border:1px solid #E5E7EB;padding:5px 9px;text-align:left;color:var(--ink)}
.z-tbl th{background:var(--soft);font-weight:700}
.z-tbl tr.hl td{background:var(--blue2)}.z-tbl tr.bad td{background:var(--bad2);color:#991B1B}.z-tbl tr.ok td{background:#F0FDF4}
.z-svg{display:block;width:100%;height:auto}
.z-svg text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.z-svg .mono{font-family:ui-monospace,Menlo,Consolas,monospace}
.z b,.z strong{color:inherit}
.z .z-st>b{color:var(--ink)}
.z .zm{overflow-wrap:anywhere}
.z code{all:unset;display:inline;font:13px ui-monospace,Menlo,Consolas,monospace;background:#F1F3F6;border-radius:5px;padding:1px 6px;color:var(--ink)}
.z-h .zk,.z-h code{text-transform:none;letter-spacing:0;font:600 12.5px ui-monospace,Menlo,Consolas,monospace;color:var(--ink2)}
.z .mk-in{min-width:0}
.z-st.dim,.z-card.dim{opacity:.45}
.z-card.hl{border-color:#E2451F;box-shadow:0 0 0 3px rgba(226,69,31,.14)}
.z-st.hl{box-shadow:0 0 0 3px rgba(226,69,31,.18)}
.z-st,.z-card,.z-ar,.z-rule,.z-term,.z-tbl tr{transition:opacity .4s,box-shadow .4s,background .4s}
.z .dim{opacity:.4}
.z-band{display:grid;gap:8px;font:700 12px system-ui,sans-serif;text-align:center}
.z-band>div{border-radius:8px;padding:5px 4px}
@keyframes mk-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes mk-fade{from{opacity:0}to{opacity:1}}
@keyframes mk-glow{0%,100%{box-shadow:0 0 0 0 rgba(226,69,31,0)}50%{box-shadow:0 0 0 5px rgba(226,69,31,.16)}}
@keyframes mk-pulse{0%,100%{box-shadow:0 0 0 0 rgba(226,69,31,.35)}50%{box-shadow:0 0 0 8px rgba(226,69,31,0)}}
@keyframes mk-eq{0%,100%{height:4px}50%{height:12px}}
@keyframes mk-route{0%{left:calc((100% - 88px) / 6)}35%{left:50%}55%{left:calc(100% - (100% - 88px) / 6)}80%{left:50%}100%{left:calc((100% - 88px) / 6)}}
`;
function useCss() {
  useEffect(() => {
    let s = document.getElementById('mk-css');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css'; document.head.appendChild(s); }
    if (s.textContent !== CSS) s.textContent = CSS;
  }, []);
}

// ============================================================
//  DVIGATEL — segment-qadam, sahna qobig'i, umumiy komponentlar
// ============================================================
const html = (s) => ({ __html: hRu(s) }); // F-1127-30: RU da highlighter HTML ruschasi (RU_HTML)
// F-1102-22 (M40): chap panel gapining uzunligi — CSS `.mk-key[data-len]` shu bilan o'lchamni moslaydi (teglarsiz belgi soni)
const lenTag = (s) => {
  if (typeof s !== 'string') return undefined;
  const n = s.replace(/<[^>]+>/g, '').trim().length;
  return n <= 70 ? 'short' : n <= 110 ? 'mid' : 'long';
};
// Ovoz matni so'z bilan («to'rt yuz to'rt»), ekran raqam bilan (404): show berilmagan matn uchun
// Tartib muhim: uzun ibora oldin («ming ikki yuz qirq» → 1240, keyin «ikki yuz» → 200 uni buzmaydi)
const DIGITS = [['ming ikki yuz qirq', '1240'], ["to'rt yuz to'rt", '404'], ["to'rt yuz bir", '401'], ["to'rt yuz uch", '403'], ['ikki yuz bir', '201'], ['besh yuz', '500'], ["to'rt yuz", '400'], ['ikki yuz', '200'], ['uch ming', '3000'], ["to'qson to'qqiz", '99'], ['index nol', 'index [0]'],
  ["o'n birinchi versiya", '11-versiya'], ["o'n-o'n besh", '10–15'], ["o'n marta", '10 marta'], ['ikki-besh', '2–5'], ['yigirma ikki', '22'], ["o'ttizdan oltmishgacha", '30–60'], ["oltmishdan to'qsongacha", '60–90'], ['yigirma', '20'], ["o'ttiz", '30'], ["to'qson", '90']];
const digits = (t) => DIGITS.reduce((acc, [w, d]) => acc.replace(new RegExp(w.replace(/'/g, "['\u2019]"), 'gi'), d), t || '');
// Ovozga ketadigan matn (platforma qoidasi, LESSON_PROMPT_WITH_UNLOCK «Multilingual narration»): host-marker + haqiqiy inglizcha
// IBORALAR `[English pronunciation] … [end]` ichida (terminal xabarlari, atama-iboralar). Yakka atamalar (Controller, route)
// o'ralmaydi — qoida «faqat kerak joyda». Ekranda/«Matn»da teg ko'rinmaydi: voice() faqat useAudio'ga beriladi.
const EN_PHRASES = [
  /Unable to connect to the database/g, /client password must be a string/g, /password authentication failed for user/g,
  /Nest application successfully started/g, /successfully started/g, /Validation failed/g, /Internal server error/g,
  /can't resolve dependencies/g, /invalid controller/g, /Dependency Injection/g, /Hello World/g, /Cannot GET/g,
  /Bad Request/g, /Not Found/g, /does not exist/g, /Potential solutions/g, /Car with id [\w' ]+? not found/g,
  /\b[Bb]ackslash\b/g, // F-1109-01 (M49): `\` belgisi o'z nomi bilan; ko'rik saytida o'zbekcha ovoz uchun tts-server «bekslesh» qiladi
  /\bCI CD\b/g, // F-1130-22: «CI/CD» ovozga «CI CD» bo'lib ketadi (voice ichida) — platforma ovoz matnida «/» ni taqiqlaydi
];
// F-1109-02 (M49): o'quvchi darsi kodi (m4-03, m4a-03, m11-03) ovozga so'z bilan ketadi — raqam bo'lib ketsa «0» «o» harfi
// bo'lib o'qiladi («m4 o uch»). Faqat o'zbekcha ovozda; ekranda va «Matn»da kod o'zgarmaydi.
const SON_UZ = ['nol', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz', "to'qqiz"];
const ON_UZ = ['', "o'n", 'yigirma', "o'ttiz", 'qirq'];
const sonUz = (n) => (n < 10 ? SON_UZ[n] : ON_UZ[Math.floor(n / 10)] + (n % 10 ? ' ' + SON_UZ[n % 10] : ''));
const kodOvoz = (t) => t.replace(/\bm(\d{1,2})(a?)-(\d)(\d)\b/g, (_, m, a, d1, d2) =>
  `em ${sonUz(+m)}${a ? ' a' : ''}, ${d1 === '0' ? 'nol ' + SON_UZ[+d2] : sonUz(+(d1 + d2))}`);
const voice = (t) => {
  const keep = [];
  let out = LANG === 'ru' ? (t || '') : kodOvoz(t || '');
  // F-1130-22: ekranda «CI/CD» qoladi, ovozga qiyshiq chiziqsiz (inglizcha talaffuz EN_PHRASES orqali)
  out = out.replace(/\bCI\/CD\b/g, 'CI CD');
  EN_PHRASES.forEach((re) => { out = out.replace(re, (m) => { keep.push(m); return `\u0000${keep.length - 1}\u0000`; }); });
  return (LANG === 'ru' ? RU_MARK : UZ) + out.replace(/\u0000(\d+)\u0000/g, (_, i) => `[English pronunciation] ${keep[i]} [end]`);
};
// F-1127-30: render paytida (t modul darajasida RU'da o'zbekcha qolardi)
const HELP_ROW = () => [t('Hech biri emas', 'Ничего не подошло'), t("Skrinshot + xato matnini mentor-kurs Telegram guruhiga yuboring; darsni to'xtatmang, keyingi ekranga o'ting", 'Скриншот и текст ошибки отправьте в Telegram-группу курса для менторов; урок не останавливайте, переходите к следующему экрану')];
const vis = (at, beat) => at == null || at <= beat;

// useAudio(segments) → currentId. Qadam faqat oldinga o'sadi. `ask` segmenti: ovoz savol beradi va
// tugma bosilguncha kutadi (waits_for button_click/step) — «o'ylab ko'ring».
// `act` segmenti (F-1120-02): xuddi shunday kutadi, lekin bosiladigan narsa SAHNADA (masalan kodda yonib turgan so'z);
// sahna bosilganda answerAsk(seg.id, 0) chaqiradi, chap panelda act matni ko'rsatma bo'lib turadi.
// `review` (Orqaga bilan qaytilgan ekran, A12): ovoz yo'q, ekran yakuniy holatda; ↺ boshidan — ovoz bilan qayta
function useBeats(segments, review) {
  const segs = useMemo(() => review ? [] : segments.map((s, i) => ({ id: s.id, text: voice(s.text), trigger: i === 0 ? 'on_mount' : 'after_previous', waits_for: s.ask || s.act ? { type: 'button_click', target: 'step' } : s.waits_for })), [segments, review]);
  const audio = useAudio(segs);
  const [beat, setBeat] = useState(review ? segments.length - 1 : 0);
  const [done, setDone] = useState(!!review);
  const [guess, setGuess] = useState({});
  const started = useRef(false);
  useEffect(() => {
    const i = segments.findIndex((s) => s.id === audio.currentId);
    if (i >= 0) { started.current = true; setBeat((b) => Math.max(b, i)); }
  }, [audio.currentId, segments]);
  // Runtime savolda kutyapti, lekin savol segmenti currentId'da ko'rinmay o'tib ketgan bo'lsa (ovoz rad etilgan / juda qisqa) —
  // qadamni o'sha savolga suramiz, aks holda savol chiqmaydi va ekran qotadi
  useEffect(() => {
    if (!audio.waitingFor || audio.currentId) return;
    const k = segments.findIndex((s, i) => i >= beat && (s.ask || s.act));
    if (k >= 0) { started.current = true; setBeat((b) => Math.max(b, k)); }
  }, [audio.waitingFor, audio.currentId, beat, segments]);
  // F-1031-16: oxirgi segment ovozi YUKLANAYOTGANDA ham isPlaying=false bo'ladi — Davom erta ochilmasin:
  // zanjir tugaganini currentId bo'shagani bilan bilamiz (platforma ham, dev shim ham oxirida null qiladi)
  useEffect(() => {
    if (!audio.isPlaying && !audio.waitingFor && !audio.currentId && started.current && beat >= segments.length - 1) setDone(true);
  }, [audio.isPlaying, audio.waitingFor, audio.currentId, beat, segments.length]);
  const stepManual = useCallback(() => { setBeat((b) => { const n = Math.min(b + 1, segments.length - 1); if (n === segments.length - 1) setDone(true); return n; }); }, [segments.length]);
  // «O'ylab ko'ring»: tugma ovoz paytida ham bosiladi; runtime hali kutmayotgan bo'lsa, kutishga o'tganda yuboriladi
  const pendingAsk = useRef(false);
  const answerAsk = useCallback((segId, i) => {
    setGuess((g) => ({ ...g, [segId]: i }));
    if (audio.waitingFor) audio.triggerEvent('button_click', 'step');
    // F-1120-02: ovoz hali YUKLANAYOTGAN bo'lsa (status idle, lekin currentId — shu segment) qo'lda o'tilmaydi:
    // aks holda qadam oldinga ketadi, runtime esa shu segmentda tugmani kutib qoladi va dars ovozsiz qoladi
    else if (audio.muted || (audio.status === 'idle' && audio.currentId !== segId)) stepManual();
    else pendingAsk.current = true;
  }, [audio, stepManual]);
  useEffect(() => { if (audio.waitingFor && pendingAsk.current) { pendingAsk.current = false; audio.triggerEvent('button_click', 'step'); } }, [audio.waitingFor, audio]);
  return { audio, beat, done, stepManual, seg: segments[beat], guess, answerAsk };
}

// ↺ = ekranni BOSHIDAN (ovoz + sahna + qadamlar) — root komponent ekranni qayta o'rnatadi (F-1030-05); onRestart bo'lmasa — hozirgi gap
function AudioChip({ audio, onRestart }) {
  return (
    <div className="mk-audio">
      <button className={audio.isPlaying ? 'live' : ''} onClick={audio.toggleMute} title={audio.muted ? t('Ovozni yoqish', 'Включить звук') : t("Ovozni o'chirish", 'Выключить звук')}>
        {audio.isPlaying ? <span className="mk-bars"><i /><i /><i /></span> : <span>{audio.muted ? '🔇' : '🔈'}</span>}
        {audio.muted ? t("o'chiq", 'выкл.') : (audio.isPlaying ? t('ustoz gapiryapti', 'учитель говорит') : t('ovoz', 'звук'))}
      </button>
      <button onClick={onRestart || audio.replay} title={t('Ekranni boshidan', 'Экран с начала')}>{t('↺ boshidan', '↺ с начала')}</button>
    </div>
  );
}

// lockHint — Davom nega yopiqligini aytadi (UX-1); → / Enter — Davom ochiq bo'lsa keyingi ekran (UX-8; matn maydonida ishlamaydi)
function Stage({ kicker, idx, total, audio, children, onBack, onNext, onRestart, nextReady, nextDisabled, nextLabel, extra, lockHint }) {
  useEffect(() => {
    const onKey = (e) => {
      if (nextDisabled || !onNext || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = document.activeElement; const tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.key === 'Enter' && (tag === 'BUTTON' || tag === 'A'))) return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); onNext(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextDisabled, onNext]);
  return (
    <div className="mk-stage">
      <div className="mk-head">
        <div className="mk-prog"><div style={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
        <div className="mk-chrome">
          <div className="mk-kicker"><i />{kicker}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {audio && <AudioChip audio={audio} onRestart={onRestart} />}
            <span className="mk-count">{String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
      {children}
      <div className="mk-nav">
        {onBack ? <button className="mk-btn ghost" onClick={onBack}>{t('← Orqaga', '← Назад')}</button> : <span />}
        {extra}
        {nextDisabled && lockHint && <span className="mk-lockhint"><i />{lockHint}</span>}
        <button className={`mk-btn${nextReady && !nextDisabled ? ' ready' : ''}`} disabled={!!nextDisabled} style={{ marginLeft: nextDisabled && lockHint ? 12 : 'auto' }} onClick={onNext} title={nextDisabled ? lockHint || '' : t('Davom (→ yoki Enter)', 'Далее (→ или Enter)')}>{nextLabel || t('Davom', 'Далее')} →</button>
      </div>
    </div>
  );
}

// Chap ustun: sarlavha + KALIT IBORA (hozirgi segment) + qadam chiziqchalari + «Matn» (butun transkript) + «o'ylab ko'ring»
function Say({ eyebrow, title, segments, beat, audio, stepManual, below, guess, answerAsk, review }) {
  const now = segments[beat];
  const keyHtml = now.key || now.show || digits(now.text);
  const [tr, setTr] = useState(false);
  const showManual = !review && (audio.muted || (!audio.isPlaying && !audio.waitingFor && beat < segments.length - 1 && audio.status === 'idle' && !now.ask && !now.act));
  const asking = now.ask && guess && guess[now.id] === undefined;
  const prevAsk = beat > 0 && segments[beat - 1].ask ? segments[beat - 1] : null;
  return (
    <div className="mk-say">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div>{eyebrow && <p className="mk-eyebrow">{eyebrow}</p>}<h2 className="mk-title" data-len={lenTag(title)}>{title}</h2></div>
        <button className="mk-btn soft sm" onClick={() => setTr((v) => !v)} title={t("Ustoz gapining to'liq matni", 'Полный текст учителя')}>{tr ? t('Matnni yopish', 'Скрыть текст') : t('Matn', 'Текст')}</button>
      </div>
      <div className="mk-cap">
        {tr ? (
          <ul className="mk-tr">{segments.map((s, i) => <li key={s.id} className={i === beat ? 'on' : (i < beat ? 'done' : '')} dangerouslySetInnerHTML={html(s.show || digits(s.text))} />)}</ul>
        ) : (
          <p className="mk-key" key={now.id} data-len={lenTag(keyHtml)} dangerouslySetInnerHTML={html(keyHtml)} />
        )}
        <div className="mk-dots">{segments.map((s, i) => <i key={s.id} className={i === beat ? 'on' : (i < beat ? 'done' : '')} />)}</div>
        {review && <p className="mk-review">{t("Takrorlash: ekran tayyor holatda, ovozsiz. Ovoz bilan qayta eshitish — tepadagi «↺ boshidan». To'liq matn — «Matn».", 'Повтор: экран в готовом виде, без звука. Послушать заново со звуком — «↺ с начала» вверху. Полный текст — «Текст».')}</p>}
        {now.act && guess && guess[now.id] === undefined && !review && <p className="n1-acthint" dangerouslySetInnerHTML={html(now.act)} />}
        {asking && (
          <div className="mk-ask"><p>{now.ask.q}</p><div className="row">{now.ask.opts.map((o, i) => <button key={i} className="mk-btn ghost sm" onClick={() => answerAsk(now.id, i)}>{o}</button>)}</div></div>
        )}
        {prevAsk && guess && guess[prevAsk.id] !== undefined && (
          <div className="mk-ask" style={{ borderColor: guess[prevAsk.id] === prevAsk.ask.answer ? T.green : T.ink3, background: guess[prevAsk.id] === prevAsk.ask.answer ? '#E3F5EC' : '#F0F2F5' }}>
            <div className="res">{t('Sizning javobingiz:', 'Ваш ответ:')} <b>{prevAsk.ask.opts[guess[prevAsk.id]]}</b> — {guess[prevAsk.id] === prevAsk.ask.answer ? t("to'g'ri", 'верно') : t('aslida: ', 'на самом деле: ') + prevAsk.ask.opts[prevAsk.ask.answer]}</div>
          </div>
        )}
        {showManual && <div style={{ marginTop: 14 }}><button className="mk-btn soft sm" onClick={stepManual}>{t('Keyingi qadam →', 'Следующий шаг →')}</button></div>}
        {below && <div className="mk-below">{below}</div>}
      </div>
    </div>
  );
}

// Kod/terminal paneli: satr `at` qadamida kiradi; `focus` id'lari yoritiladi, qolgani xiralashadi; `onLine` — bosiladigan
// F-1103-04 (03.11, foydalanuvchi «1 qator kod 3 qator bo'lmasin»): kod HECH QACHON o'ralmaydi — `wrap` prop e'tiborsiz (eski chaqiruvlar buzilmasin).
// Uzun qator — darsda Prettier (80 belgi) bilan bo'linadi; sig'masa panel ichida gorizontal skroll.
function CodePanel({ file, lines, beat = 99, focus = [], numbers = true, style, onLine, marks = {} }) {
  const anyFocus = focus.length > 0;
  const ref = useRef(null);
  const focusKey = focus.join('|');
  // Kichik ekran (1280×720 va past): yoritilgan yoki shu qadamda kirgan satr ko'rinib tursin — panelning o'zi yoki
  // eng yaqin aylanadigan konteyner (VS Code oynasining editori / sahna) aylantiriladi; sahifaning o'zi hech qachon
  useEffect(() => {
    const p = ref.current; if (!p) return;
    const hls = Array.from(p.querySelectorAll('.mk-ln.hl'));
    const first = hls[0] || Array.from(p.querySelectorAll('.mk-ln.in')).filter((n) => n.dataset.at === String(beat)).pop();
    if (!first) return;
    const last = hls.length ? hls[hls.length - 1] : first;
    const box = scrollBox(p); if (!box) return;
    const br = box.getBoundingClientRect(), fr = first.getBoundingClientRect(), lr = last.getBoundingClientRect();
    const top = fr.top - br.top + box.scrollTop - 12, bottom = lr.bottom - br.top + box.scrollTop + 12, h = box.clientHeight;
    if (top >= box.scrollTop && bottom <= box.scrollTop + h) return;            // butun blok ko'rinib turibdi
    const want = (bottom - top > h || top < box.scrollTop) ? top : bottom - h; // sig'masa — boshidan; pastga chiqsa — oxirini ko'rsat
    box.scrollTo({ top: Math.max(0, want), behavior: 'smooth' });
  }, [beat, focusKey]);
  return (
    <div className="mk-panel" style={style} ref={ref}>
      {file && <span className="fn">{file}</span>}
      <div style={{ paddingTop: file ? 10 : 0 }}>
        {lines.map((l, i) => {
          const v = vis(l.at, beat);
          const hl = anyFocus && l.id && focus.includes(l.id);
          const mk = marks[i] || '';
          const cls = `mk-ln${v ? ' in' : ''}${hl ? ' hl' : (anyFocus && v && !l.keep ? ' dim' : '')}${l.gone ? ' gone' : ''}${l.neu ? ' new' : ''}${onLine ? ' clk' : ''}${mk ? ' ' + mk : ''}`;
          return <div key={i} className={cls} data-at={l.at} onClick={onLine ? () => onLine(i, l) : undefined}>{numbers && <span className="n">{l.n != null ? l.n : i + 1}</span>}<span dangerouslySetInnerHTML={l.asl ? { __html: l.h } : html(l.h)} /></div>;
        })}
      </div>
    </div>
  );
}

function Block({ at, beat, dim, className = '', style, children }) {
  return <div className={`mk-in${vis(at, beat) ? ' on' : ''}${dim ? ' dim' : ''} ${className}`} style={style} data-at={at}>{children}</div>;
}
// Eng yaqin aylanadigan konteyner (o'zi ham), .mk-stage gacha — sahifa siljimasin (1280×720 da sarlavha tugmalarni yopgan edi)
function scrollBox(el) {
  for (let n = el; n && !(n.classList && n.classList.contains('mk-stage')); n = n.parentElement) {
    const o = getComputedStyle(n).overflowY;
    if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight + 4) return n;
  }
  return null;
}

// Brauzer kartasi: manzil + javob (terminaldan alohida, chunki mentor brauzerda ko'radi)
function Browser({ url, out, er }) {
  return <div className="mk-light mk-browser"><span className="url">{url}</span><span className={`out${er ? ' er' : ''}`}>{out}</span></div>;
}

// Explorer (VS Code) — MENTOR_DARS_ETALON 1-qonun (F-1030-10): loyiha fayli ko'rsatilgan HAR sahnada chapda.
// `files` — shu paytgacha mavjud fayllar (yo'li bilan), `active` — hozir ochiq fayl (yoritiladi), `fresh` — shu qadamda paydo bo'lgan,
// `onOpen` — bosilsa ochiladi (amaliyotda), `big`+`desc` — S5a'dagi katta ko'rinish (vazifa izohi bilan).
// Darsga xos sozlama — har dars o'z bo'lagining boshida to'ldiradi: loyiha nomi (Explorer sarlavhasi), standart fayl ro'yxati,
// qo'shimcha fayl ranglari (kind(f) → rang yoki null; null bo'lsa quyidagi umumiy qoida). Dvigatelda darsga xos qiymat yo'q.
const MKCFG = { root: 'project', files: [], kind: null };
const FILE_KIND = (f) => (MKCFG.kind && MKCFG.kind(f)) || (/\.module\.ts$/.test(f) ? PART.mod : /\.controller\.ts$/.test(f) ? PART.ctrl : /\.service\.ts$/.test(f) ? PART.svc : /main\.ts$/.test(f) ? T.ink2 : T.ink3);
const baseName = (f) => f.split('/').pop();
// F-1031-02: VS Code'dagidek daraja chiziqlari — har ota-papka uchun bitta vertikal chiziq (qaysi fayl qaysi papkada — ko'rinadi).
// shift: fayl qatorida chap ramka 3px (faol fayl belgisi) — chiziq papka qatoridagi bilan bir tekisda tursin.
// step: daraja oralig'i — katta xaritada (big) 18px, oddiy Explorer'da 12px.
const treeGuides = (depth, shift, step) => Array.from({ length: depth }, (_, l) => <b key={'g' + l} className="ig" style={{ left: 12 + l * step - shift }} />);
// F-1031-04: '/' bilan tugagan yozuv — yopiq papka (▸, ichi ochilmaydi; loyihaning to'liq ko'rinishi uchun).
// clickable: berilsa, faqat shu fayllar bosiladi, qolganlari xira turadi (bosilmaydi).
function FileTree({ root = MKCFG.root, files = MKCFG.files, active, onOpen, big, desc, fresh = [], clickable }) {
  const rows = []; const seenDir = new Set(); const step = big ? 18 : 12;
  files.forEach((f) => {
    const shut = f.endsWith('/');
    const parts = (shut ? f.slice(0, -1) : f).split('/'); const name = shut ? null : parts.pop();
    let path = '';
    parts.forEach((d, i) => { path += d + '/'; if (!seenDir.has(path)) { seenDir.add(path); rows.push({ dir: true, depth: i, t: d + '/', shut: shut && i === parts.length - 1 }); } });
    if (!shut) rows.push({ f, name, depth: parts.length, c: FILE_KIND(f) });
  });
  const can = (f) => !!onOpen && (!clickable || clickable.includes(f));
  return <div className={`mk-explorer${big ? ' big' : ''}`}>
    <div className="hd">Explorer · {root}</div>
    {rows.map((r, i) => r.dir
      ? <div key={'d' + i} className={`dir${r.shut ? ' shut' : ''}`} style={{ paddingLeft: 8 + r.depth * step }}>{treeGuides(r.depth, 0, step)}{r.shut && <span className="chev" aria-hidden="true">▸</span>}{r.t}</div>
      : <div key={r.f} className={`fi${r.f === active ? ' on' : ''}${can(r.f) ? ' clk' : ''}${clickable && !can(r.f) && r.f !== active ? ' mute' : ''}${fresh.includes(r.f) ? ' new' : ''}`} style={{ '--c': r.c, paddingLeft: 8 + r.depth * step }} onClick={can(r.f) ? () => onOpen(r.f) : undefined}>
          {treeGuides(r.depth, 3, step)}<i /><span>{r.name}</span>{desc && desc[r.f] && <span className="d">{desc[r.f]}</span>}
        </div>)}
  </div>;
}
// Bitta VS Code oynasi (F-1030-22): sarlavha · chapda Explorer · o'ngda editor (kod panelida fayl yorlig'i — tab)
// className (F-1125-01): «mk-zich» — 1280×720 da zich sahna (CSS_N1, faqat past ekranda)
function Ide({ root = MKCFG.root, files, active, onOpen, fresh, clickable, children, style, className }) {
  return <div className={'mk-ide' + (className ? ' ' + className : '')} style={style}>
    <div className="mk-ide-bar"><i /><i /><i /><span>{root} — Visual Studio Code</span></div>
    <FileTree root={root} files={files} active={active} onOpen={onOpen} fresh={fresh} clickable={clickable} />
    <div className="mk-ide-main">{children}</div>
  </div>;
}

// Oddiy ekran qolipi: Say + sahna. Davom QULF: ovoz tugamaguncha (va `ready` bo'lmaguncha) bosilmaydi — MENTOR_DARS_ETALON 4-qonun (F-1030-01);
// ekran avval to'liq ko'rilgan bo'lsa (p.seen) — qulf yo'q, chunki mentor qaytib kelgan.
function Lesson({ p, S, scene, below, ready, sceneTop }) {
  const b = useBeats(S.segments, p.review);
  const ok = ready ? ready(b) : true;
  const canNext = (b.done && ok) || p.seen;
  // Kichik ekran: sahna sig'masa, shu qadamda paydo bo'lgan oxirgi blok ko'rinishga aylantiriladi (pastda yashirinib qolmasin)
  const sceneRef = useRef(null);
  // Faqat AYNAN shu qadamda paydo bo'lgan blok uchun (aks holda kod panelining yoritish-aylantirishini bosib ketadi)
  useEffect(() => {
    const s = sceneRef.current; if (!s) return;
    const last = Array.from(s.querySelectorAll('.mk-in.on')).filter((n) => n.dataset.at === String(b.beat)).pop(); if (!last) return;
    const box = scrollBox(last.parentElement); if (!box) return;
    const r = last.getBoundingClientRect(), br = box.getBoundingClientRect();
    if (r.bottom > br.bottom) box.scrollTo({ top: box.scrollTop + (r.bottom - br.bottom) + 12, behavior: 'smooth' });
  }, [b.beat]);
  return (
    <Stage kicker={S.kicker} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={b.done && ok} nextDisabled={!canNext} lockHint={!b.done ? t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит') : (S.lockHint || t('Topshiriqni bajaring', 'Выполните задание'))}>
      <div className="mk-body">
        <Say eyebrow={S.eyebrow} title={S.title} segments={S.segments} beat={b.beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} below={below ? below(b) : null} review={p.review} />
        {/* UX-3: hamma ekranda sahna yuqoridan — Davom bosilganda oyna sakramaydi */}
        <div ref={sceneRef} className="mk-scene top" style={{ overflow: 'auto' }} data-top={sceneTop ? 1 : 0}>{scene(b)}</div>
      </div>
    </Stage>
  );
}

// Tekshiruv (tanlov): xato variant yopiladi, to'g'risini topguncha bosadi
// `after` — to'g'ri javobdan keyin ko'rsatiladigan blok (masalan tuzatilgan fayl, 2-qonun, F-1030 qo'shimcha 1)
// F-1103-02 (A varianti): `above` — savoldan oldin ko'rinadigan material (terminal, kod, xabar); `after` — to'g'ri javobdan keyin isbot;
// `demak` — javobdan keyin o'ng ustun ostidagi bitta «Demak, …» gapi. Karta yo'q: sabab variantning ichida (to'g'risi yashil, xatosi qizil).
function MCRetry({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, opts, correct, ok, okShort, wrong, above, after, demak }) {
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount', waits_for: { type: 'option_picked' } }], [q, review]);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [bad, setBad] = useState(stored ? stored.bad || [] : []);
  const [solved, setSolved] = useState(!!(stored && stored.correct));
  const [last, setLast] = useState(stored && stored.correct ? correct : null);
  const pick = (i) => {
    if (solved || bad.includes(i)) return;
    if (bad.length === 0) audio.triggerEvent('option_picked');
    if (i === correct) {
      setSolved(true); setLast(i); sfx.playCorrect();
      onAnswer({ picked: i, correct: true, tries: bad.length + 1, firstTry: bad.length === 0, bad, type: 'mc' });
      setTimeout(() => audio.pushOneOff(voice(ok)), 300);
    } else {
      const nb = [...bad, i]; setBad(nb); setLast(i); sfx.playWrong();
      setTimeout(() => audio.pushOneOff(voice((wrong[i] || t('Unday emas.', 'Не совсем.')) + t(" Yana o'ylab ko'ring.", ' Подумайте ещё раз.'))), 300);
    }
  };
  // F-1102-16: tuzatilgan/haqiqiy natija bloki bo'lsa — ekran BOSHIDAN ikki ustun va joyi qimirlamaydi:
  // chapda savol va variantlar, o'ngda xabar (above) va javobdan keyin uning ostida natija (after).
  // Javobdan keyin variantlar o'z joyida qoladi (to'g'risi yashil, qolgani xira) — hech narsa sakramaydi.
  const split = !!(after || above);
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={solved} nextDisabled={!solved} lockHint={t("To'g'ri javobni toping", 'Найдите верный ответ')}>
      <div className={`mk-body${split ? ' mc-split' : ''}`} style={split ? undefined : { gridTemplateColumns: '1fr', maxWidth: 980, width: '100%', margin: '0 auto' }}>
        {/* UX-5: savol bloki xavfsiz markazda (sig'masa tepasi kesilmaydi), variantlar 18 px */}
        <div className="mk-say mc" style={{ overflow: 'auto', paddingRight: 4 }}>
          <p className="mk-eyebrow">{eyebrow} · {t('1-urinish hisoblanadi', 'считается 1-я попытка')}</p>
          {!split && above}
          <h2 className="mk-title mc-q" data-len={lenTag(title)}>{title}</h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {opts.map((o, i) => {
              let cls = 'mk-opt';
              if (solved) cls += i === correct ? ' ok' : ' off';
              else if (bad.includes(i)) cls += ' bad';
              const why = solved && i === correct ? (okShort || digits(ok)) : (bad.includes(i) ? digits(wrong[i] || '') : null);
              return <button key={i} className={cls} disabled={solved || bad.includes(i)} onClick={() => pick(i)}><span className="l">{String.fromCharCode(65 + i)}</span><span className="t"><span>{o}</span>{why ? <small className="why">{why}</small> : null}</span></button>;
            })}
          </div>
        </div>
        {split && <div className="mk-scene top mc-after">
          {above}
          {solved
            ? (after ? <div className="mc-proof" style={{ animation: 'mk-up .45s ease both' }}>{after}</div> : null)
            : (above ? null : <div className="mc-wait">{t("Javobdan keyin shu yerda haqiqiy natija", 'После ответа здесь — реальный результат')}</div>)}
          {demak ? <div className={`mc-demak${solved ? ' on' : ''}`}>{solved ? <><b>{t('Demak,', 'Значит,')}</b><span>{demak}</span></> : null}</div> : null}
        </div>}
      </div>
    </Stage>
  );
}

// Tekshiruv (qaysi satr xato): kod ko'rsatiladi, mentor satrni bosadi, topguncha bosadi.
// `task` — shart (ekranga xos, F-1030-11); `fixed` — topilgach TUZATILGAN kod (eski satr chizilgan, yangisi yashil) — 2-qonun (F-1030-14);
// `fixedExtra` — tuzatish boshqa faylga ham tegsa; `tree` — Explorer {root, files, active}.
// F-1125-01 (26.11): fixedFile / fixedTag — ixtiyoriy: tuzatilgan panel boshqa fayldan bo'lsa (masalan, o'sha AI'ning 2-topshiriqdagi kodi). Berilmasa — avvalgidek.
function LineCheck({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, file, lines, target, ok, okShort, hint, fixed, fixedExtra, tree, fixedFile, fixedTag }) {
  const targets = Array.isArray(target) ? target : [target];
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount', waits_for: { type: 'option_picked' } }], [q, review]);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [bad, setBad] = useState(stored ? stored.bad || [] : []);
  const [solved, setSolved] = useState(!!(stored && stored.correct));
  const marks = {}; bad.forEach((i) => { marks[i] = 'bad'; }); if (solved) targets.forEach((t) => { marks[t] = 'good'; });
  const onLine = (i, l) => {
    if (solved || bad.includes(i) || !l.h.trim()) return;
    if (bad.length === 0) audio.triggerEvent('option_picked');
    if (targets.includes(i)) { setSolved(true); sfx.playCorrect(); onAnswer({ picked: i, correct: true, tries: bad.length + 1, firstTry: bad.length === 0, bad, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); }
    else { setBad((b) => [...b, i]); sfx.playWrong(); setTimeout(() => audio.pushOneOff(voice(hint)), 300); }
  };
  const showFixed = solved && fixed;
  const panels = showFixed
    ? (<>
        <div className="mk-tag" style={{ color: T.green, margin: 0 }}>{fixedTag || t('Tuzatildi — eski satr chizilgan, yangisi yashil', 'Исправлено — старая строка зачёркнута, новая зелёная')}</div>
        <CodePanel file={fixedFile || file} lines={fixed} />
        {(fixedExtra || []).map((x) => <CodePanel key={x.file} file={x.file} lines={x.lines} />)}
      </>)
    : <CodePanel file={file} lines={lines} onLine={solved ? undefined : onLine} marks={marks} />;
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={solved} nextDisabled={!solved} lockHint={t('Xato satrni toping', 'Найдите строку с ошибкой')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow} · {t('1-urinish hisoblanadi', 'считается 1-я попытка')}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          <p className="mk-now" dangerouslySetInnerHTML={html(task || t('Kodda bitta xato bor. Xato satrni bosing.', 'В коде одна ошибка. Нажмите на строку с ошибкой.'))} />
          {(bad.length > 0 || solved) && (
            <div className="mk-fb" key={bad.length + (solved ? 'ok' : '')} style={{ '--c': solved ? T.green : T.accent, '--bg': solved ? '#E3F5EC' : '#FFF0EB' }}>
              <b>{solved ? t("To'g'ri", 'Верно') : t('Bu satr emas', 'Не эта строка')}</b><span>{solved ? (okShort || digits(ok)) : digits(hint)}</span>
            </div>
          )}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>{tree ? <Ide root={tree.root} files={tree.files} active={tree.active}>{panels}</Ide> : panels}</div>
      </div>
    </Stage>
  );
}

// Amaliyot ekrani: qadamlar (katakcha, nusxalash), «boshqacha chiqsa» jadvali, ixtiyoriy kod ko'rinishi
function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  return <button className="mk-copy" onClick={() => { try { navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1200); } catch (e) {} }}>{ok ? t('nusxalandi', 'скопировано') : t('nusxalash', 'копировать')}</button>;
}
// F-1127-30: RU da ruscha nusxa — hRu bosilgan paytda LANG ga qarab (o'zbekchada o'zgarmaydi). `asl: true` qator —
// mentor haqiqiy loyihaga yozadigan qiymat (test kutgan so'm, tugma matni): ekranda ham, nusxada ham asl holida (CodePanel bilan bir xil)
const plain = (lines) => lines.map((l) => (l.asl ? l.h : hRu(l.h)).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\\`/g, '`').replace(/\\\$/g, '$')).join('\n');
// «Boshqacha chiqdimi?» oynasi (F-1102-12): sahifa ustida, orqa fon xiralashadi; ✕ / tashqarini bosish / Esc — yopadi
function TroubleModal({ rows, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="mk-modal" role="dialog" aria-modal="true" aria-label={t('Boshqacha chiqdimi?', 'Вышло иначе?')} onClick={onClose}>
      <div className="box" onClick={(e) => e.stopPropagation()}>
        <div className="hd">
          <b>{t('Boshqacha chiqdimi?', 'Вышло иначе?')}</b>
          {rows.length > 1 && <span>{t(`${rows.length - 1} ta holat va yechim`, `ситуации и решения: ${rows.length - 1}`)}</span>}
          <button type="button" className="x" aria-label={t('Yopish', 'Закрыть')} onClick={onClose}>✕</button>
        </div>
        <div className="bd"><table className="mk-tbl"><tbody>{rows.map(([a, c]) => <tr key={a}><td><code>{a}</code></td><td>{c}</td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
// Davom QULF: ovoz tugamaguncha + hamma katakcha + isbot to'g'ri bo'lmaguncha (F-1030-01). Kod: har qadam ichida «Kodni ochish» tugmasi,
// sahnada Explorer — fayl bosilsa almashadi (F-1030-12); `code[i].step` — qaysi qadamga tegishli.
function Practice({ p, S, steps, trouble, code, proof, tree }) {
  const b = useBeats(S.segments, p.review);
  const { seg, beat } = b;
  const [checked, setChecked] = useState(p.stored && p.stored.checked ? p.stored.checked : []);
  const [proofVal, setProofVal] = useState(p.stored && p.stored.proof ? p.stored.proof : '');
  // F-1127-30 (3A): ochiq namuna — fayl va qadam; bitta faylga bir necha qadam namunasi tushsa, har tugma o'z qadamini ochadi
  const [open, setOpen] = useState(null);
  const [tOpen, setTOpen] = useState(false); // F-1031-03: «Boshqacha chiqdimi?» jadvali yopiq, bosilganda ochiladi
  const proofOk = !proof || proof.check(proofVal.trim());
  const report = (n, pv) => p.onAnswer({ type: 'practice', checked: n, proof: pv, proofOk: !proof || proof.check(pv.trim()), done: n.length === steps.length && (!proof || proof.check(pv.trim())) });
  const toggle = (i) => { const n = checked.includes(i) ? checked.filter((x) => x !== i) : [...checked, i]; setChecked(n); report(n, proofVal); };
  const onProof = (v) => { setProofVal(v); report(checked, v); };
  const allDone = checked.length === steps.length && proofOk;
  const rows = trouble ? [...trouble, HELP_ROW()] : [HELP_ROW()];
  const cur = code && open ? ((open.step != null && code.find((c) => c.step === open.step)) || code.find((c) => c.file === open.file)) : null;
  return (
    <Stage kicker={S.kicker} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={b.done && allDone} nextDisabled={!(b.done && allDone)} lockHint={!allDone ? (proof ? t("Katakchalar va isbotni to'ldiring", 'Отметьте пункты и заполните подтверждение') : t('Katakchalarni belgilang', 'Отметьте пункты')) : t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say eyebrow={S.eyebrow} title={S.title} segments={S.segments} beat={beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review}
          below={<><div className="mk-card" style={{ background: allDone ? '#E3F5EC' : T.paper, borderColor: allDone ? T.green : T.line }}><h5>{t('Bajarildi', 'Выполнено')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{checked.length} / {steps.length} {t('qadam', 'шагов')}{proof ? (proofOk && proofVal.trim() ? t(' · isbot ✓', ' · подтверждение ✓') : t(' · isbot kutilmoqda', ' · ждём подтверждение')) : ''}{allDone ? (b.done ? t(' — Davom bosing', ' — нажмите «Далее»') : t(' — ovoz tugagach Davom ochiladi', ' — «Далее» откроется после озвучки')) : ''}</div>
            {/* F-1102-20: isbot maydoni to'ldirilmaguncha yumshoq yonib-o'chadi — «shu yerga yozing» ko'rinib tursin */}
            {proof && <div style={{ marginTop: 10 }}><div className="exp" style={{ marginBottom: 4, fontWeight: 700, color: proofOk && proofVal.trim() ? T.green : T.ink }}>{t('Isbot', 'Подтверждение')}: {String(proof.label).replace(/^(Isbot|Подтверждение)\s*:\s*/, '')}</div><input className={`mk-input${proofOk && proofVal.trim() ? '' : ' need'}`} value={proofVal} placeholder={proof.placeholder} onChange={(e) => onProof(e.target.value)} />{proofVal.trim() && !proofOk && <div className="exp" style={{ color: T.accent, marginTop: 4 }}>{proof.wrong}</div>}</div>}
          </div>
          {/* 04.11: «Boshqacha chiqdimi?» chap ustunda — o'ng ustun qadamlarga to'liq qoladi (1280×720 da kesilmasin) */}
          <Block at={S.tableAt} beat={beat}><div className="mk-light mk-trouble" style={{ padding: 0, marginTop: 10 }}>
              <button type="button" className={`mk-trbtn${beat === S.tableAt && !tOpen ? ' hot' : ''}`} aria-haspopup="dialog" aria-expanded={tOpen} onClick={() => setTOpen(true)}>
                <span className="q">{t('Boshqacha chiqdimi?', 'Вышло иначе?')}</span>
                {rows.length > 1 && <span className="n">{t(`${rows.length - 1} ta holat va yechim`, `ситуации и решения: ${rows.length - 1}`)}</span>}
                <span className="ar" aria-hidden="true">↗</span>
              </button>
            </div></Block></>} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          {cur ? (<>
            {/* F-1031-05: qaytish tugmasi oynadan tashqarida, katta — kod ko'rilgach qadamlarga qaytish ko'rinib tursin */}
            <div className="mk-codebar">
              <button className="mk-btn" onClick={() => setOpen(null)}>{t('← Qadamlarga qaytish', '← Назад к шагам')}</button>
              <span className="what">{cur.copy === false ? t('Kod namunasi', 'Образец кода') : t('Kod', 'Код')} · <b>{baseName(cur.file)}</b></span>
              <span className="end">{cur.copy === false ? <span className="mk-tag" style={{ margin: 0, color: T.accent }}>{t("namuna — o'zingiz yozing, nusxalash yo'q", 'образец — напишите сами, без копирования')}</span> : <CopyBtn text={plain(cur.lines)} />}</span>
            </div>
            <Ide files={tree || code.map((c) => c.file)} clickable={code.map((c) => c.file)} active={cur.file} onOpen={(f) => setOpen({ file: f })}>
              <CodePanel file={cur.file} lines={cur.lines} style={{ fontSize: 12.5 }} />
            </Ide>
          </>) : (<>
            <div style={{ display: 'grid', gap: 8 }}>
              {steps.map((s, i) => {
                const c = code ? code.find((x) => x.step === i) : null;
                return (
                <div key={i} className={`mk-step${(seg.hl || []).includes(i) ? ' hl' : ''}`} style={{ opacity: (seg.hl || []).length && !seg.hl.includes(i) ? 0.55 : 1 }}>
                  <input type="checkbox" checked={checked.includes(i)} onChange={() => toggle(i)} />
                  <div className="t"><b>{i + 1}. {s.t}</b>
                    {s.cmds.map((cm) => <div key={cm} className="cmd"><code>{cm}</code><CopyBtn text={cm} /></div>)}
                    {/* 04.11: «Kodni ochish» va «Kutilgan» bitta qatorda (sig'masa o'tadi) — 1280×720 da qadamlar sig'sin */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 12px', margin: c ? '4px 0 2px' : 0 }}>
                      {c && <button className="mk-btn soft sm" style={{ borderColor: T.ink, color: T.ink }} onClick={() => setOpen({ file: c.file, step: c.step })}>{t('Kodni ochish', 'Открыть код')} · {baseName(c.file)}{c.copy === false ? t(' (namuna)', ' (образец)') : ''}</button>}
                      <div className="exp">{t('Kutilgan:', 'Ожидается:')} {s.exp}</div>
                    </div>
                  </div>
                </div>
              ); })}
            </div>
            {/* F-1102-12: jadval sahifa ichida emas — ustida oyna (popup). ✕, tashqarisi yoki Esc yopadi; tugma joyida qoladi */}
            {tOpen && <TroubleModal rows={rows} onClose={() => setTOpen(false)} />}
          </>)}
        </div>
      </div>
    </Stage>
  );
}

// ---------- Progress saqlovi (F-1103-06, 03.11): mentor darsni bo'lib o'tadi ----------
// O'quvchi darslaridagi ccProgress kabi — brauzer xotirasida: ekran, ko'rilgan ekranlar, javoblar.
// Ekranlar soni o'zgargan bo'lsa (dars qayta qurilgan) eski yozuv olinmaydi. startAt (dev) bo'lsa saqlov o'qilmaydi.
// Qaytganda darhol ekranga tushilmaydi: brauzer ovozni faqat bosishdan keyin chaladi — kirish oynasida tugma.
const SAVE_KEY = (id) => `ccMentor:${id}`;
function loadSaved(id, total) {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY(id)) || 'null');
    if (!v || v.v !== 1 || v.total !== total || typeof v.idx !== 'number' || v.idx < 1) return null;
    return v;
  } catch (e) { return null; }
}
function clearSaved(id) { try { localStorage.removeItem(SAVE_KEY(id)); } catch (e) {} }
function useMentorSave({ id, total, startAt, started, idx, answers, seen, setIdx, setAnswers, setSeen, setStarted }) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const saved = useMemo(() => (startAt != null ? null : loadSaved(id, total)), []);
  useEffect(() => {
    if (!started) return;
    try { localStorage.setItem(SAVE_KEY(id), JSON.stringify({ v: 1, total, idx, answers, seen, t: Date.now() })); } catch (e) {}
  }, [started, idx, answers, seen, id, total]);
  const start = useCallback((resume) => {
    if (resume && saved) { setIdx(Math.min(saved.idx, total - 1)); setAnswers(saved.answers || {}); setSeen(saved.seen || {}); }
    else clearSaved(id);
    setStarted(true);
  }, [saved, id, total, setIdx, setAnswers, setSeen, setStarted]);
  return { resume: saved, start };
}
function CoverStart({ onStart, resume }) {
  if (!resume) return <button className="mk-btn ready" onClick={() => onStart(false)}>{t('Boshlash →', 'Начать →')}</button>;
  return (
    <div className="mk-resume">
      <button className="mk-btn ready" onClick={() => onStart(true)}>{t(`${resume.idx + 1}-ekrandan davom etish →`, `Продолжить с ${resume.idx + 1}-го экрана →`)}</button>
      <button className="mk-btn soft" onClick={() => onStart(false)}>{t('Boshidan boshlash', 'Начать сначала')}</button>
      <p className="mk-resume-note">{t(`Oxirgi marta ${resume.idx + 1}-ekrangacha kelgansiz. Javoblaringiz saqlangan.`, `В прошлый раз вы дошли до ${resume.idx + 1}-го экрана. Ответы сохранены.`)}</p>
    </div>
  );
}

// ============================================================
//  DARS RASMI — UMUMIY QISM (F-1120-02, 20.11; qonun M51, M52). Hamma mentor darsiga yig'iladi (dev/yig.sh).
//  Bu yerda: rasm uslubi (CSS, useCssN1 — darsning ildiz komponentida chaqiriladi), N1Fit (qat'iy o'lchamli
//  chizma sahna eniga moslashadi), useLate, useAct (M52: mentor o'zi bosib buzadi), N1Mini, Res.
//  Darsga xos rasm — o'z bo'lagida: Nest darslari — parts/02c-nest.jsx, boshqa dars — <dars>/parts/02b-*.jsx.
//  Ranglar dars ranglari (PART, T); yangi rang yo'q. CSS ichida backtick yo'q (CLAUDE.md).
// ============================================================
const CSS_N1 = `
.n1-fit{position:relative;width:100%;flex:0 0 auto}
.n1-box{position:absolute;top:0;transform-origin:0 0;font:13px/1.4 ${SANS};color:${T.ink}}
.n1-box *{box-sizing:border-box}
.n1-abs{position:absolute}
.n1-tagl{position:absolute;font:600 10.5px/1 ${MONO};letter-spacing:.12em;color:${T.ink3};text-transform:uppercase;white-space:nowrap}
.n1-st{transition:opacity .45s,box-shadow .45s,filter .45s,border-color .45s,background .45s}
.n1-st[data-st="g"]{opacity:.3;filter:grayscale(1)}
.n1-st[data-st="dim"]{opacity:.45}
.n1-st[data-st="off"]{opacity:0;pointer-events:none}
.n1-st[data-st="hl"]{box-shadow:0 0 0 4px rgba(226,69,31,.16),0 14px 30px rgba(15,17,21,.12)}

.n1-br{position:absolute;border-radius:12px;border:1.5px solid #C9CED8;background:${T.paper};overflow:hidden}
.n1-br .top{height:30px;background:#E9ECF1;display:flex;align-items:center;gap:5px;padding:0 9px}
.n1-br .top i{width:7px;height:7px;border-radius:50%;background:#B9BFCB;flex:none}
.n1-br .top span{margin-left:4px;flex:1;min-width:0;background:${T.paper};border-radius:9px;font:500 10px/1.6 ${MONO};padding:0 6px;color:${T.ink2};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.n1-br .bd{position:absolute;left:0;right:0;top:30px;bottom:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:10px}
.n1-br .wait{font-size:12.5px;color:${T.ink3}}
.n1-br .out{font:700 18px/1.25 ${SANS};color:${T.ink};animation:mk-up .4s ease both}
.n1-br .out.code{font:600 11px/1.5 ${MONO};text-align:left;color:${T.green};word-break:break-all;white-space:normal}
.n1-br .out.er{color:#DC2626}
.n1-cap{position:absolute;text-align:center;font-size:11.5px;color:${T.ink3};white-space:nowrap}

.n1-app{position:absolute;border-radius:18px;border:1.5px dashed #C9CED8;background:#FAFBFC}
.n1-mod{position:absolute;border:2px solid ${PART.mod};border-radius:12px;background:#FFFBF0}
.n1-mod .lg{position:absolute;left:12px;top:-9px;background:${T.paper};padding:0 6px;font:700 13px/16px ${SANS};color:${PART.mod};white-space:nowrap}
.n1-mod .lab{position:absolute;right:12px;top:-14px}
.n1-chip{position:absolute;font:500 12px/1.4 ${MONO};background:${T.paper};border:1px solid #E6D6A8;border-radius:7px;padding:4px 8px;white-space:nowrap;color:${T.ink};transition:box-shadow .4s,border-color .4s,opacity .4s}
.n1-chip.hot{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.18)}
.n1-link{position:absolute;width:2px;background:${PART.mod};opacity:0;transition:opacity .4s}
.n1-link.on{opacity:1}

.n1-part{position:absolute;border-radius:14px;background:${T.paper};border:2px solid var(--c);padding:13px 14px}
.n1-part .nm{font:700 16px/1.2 ${SANS};color:var(--c);display:flex;align-items:center;gap:8px;white-space:nowrap}
.n1-part .nm i{width:9px;height:9px;border-radius:3px;background:var(--c);flex:none}
.n1-part .role{font-size:13px;color:${T.ink2};margin-top:5px}
.n1-part .cd{display:inline-block;margin-top:10px;background:${T.code};color:${T.codeInk};font:500 12px/1.4 ${MONO};padding:6px 10px;border-radius:8px;white-space:nowrap}
.n1-part .fl{position:absolute;left:14px;bottom:10px;font:500 11px/1 ${MONO};color:${T.ink3};white-space:nowrap}
.n1-part .lab{position:absolute;right:10px;top:10px}
.n1-lab{display:inline-block;font:700 11.5px/1 ${SANS};color:${T.ink2};background:#F1F3F6;border:1px solid ${T.line};border-radius:999px;padding:5px 9px;white-space:nowrap;animation:mk-up .4s ease both}
.n1-sock{position:absolute;height:34px;border-radius:17px;border:1.5px dashed #A8AFBD;display:flex;align-items:center;justify-content:center;font:700 12.5px/1 ${MONO};color:${T.ink3};background:${T.paper};transition:all .4s}
.n1-sock.er{border:1.5px solid #DC2626;color:#DC2626;background:#FEF2F2}

.n1-exp{position:absolute;border-radius:10px;border:1px solid ${T.line};background:#F0F2F5;display:flex;align-items:center;gap:8px;padding:0 14px;font-size:12.5px;color:${T.ink2};white-space:nowrap;transition:all .45s}
.n1-exp b{color:${T.ink};font-weight:700}
.n1-exp[data-st="hl"]{background:#FFF0EB;border-color:${T.accent};box-shadow:0 0 0 4px rgba(226,69,31,.12)}
.n1-exp[data-st="hl"] b{color:${T.accent}}

.n1-stem{position:absolute;width:0;border-left:2px dotted #C9CED8}
.n1-lanes{position:absolute;border-radius:14px;background:${T.bg}}
.n1-ln{position:absolute;height:2px;background:#D5D9E1}
.n1-lf{position:absolute;height:2px;transition:width .9s cubic-bezier(.4,0,.2,1)}
.n1-lf.r{background:${T.accent}}.n1-lf.g{background:${T.green}}
.n1-stn{position:absolute;width:10px;height:10px;border-radius:50%;background:${T.paper};border:2px solid #B9BFCB;transform:translate(-50%,-50%)}
.n1-lbl{position:absolute;right:14px;font:600 11px/1 ${MONO};color:${T.ink3};white-space:nowrap;transform:translateY(-50%)}
.n1-pk{position:absolute;transform:translate(-50%,-50%);background:${T.accent};color:#fff;font:600 12px/1 ${MONO};padding:6px 11px;border-radius:14px;white-space:nowrap;box-shadow:0 6px 14px rgba(15,17,21,.22);transition:left .9s cubic-bezier(.4,0,.2,1),top .35s,background .3s,opacity .3s;z-index:3}
.n1-pk.grn{background:${T.green}}
.n1-pk.off{opacity:0}
.n1-pk.loop{transition:none;animation:n1-loop 5.2s linear infinite}
@keyframes n1-loop{0%{left:var(--xa);top:var(--y1);background:${T.accent}}44%{left:var(--xc);top:var(--y1);background:${T.accent}}50%{left:var(--xc);top:var(--y2);background:${T.green}}94%{left:var(--xa);top:var(--y2);background:${T.green}}100%{left:var(--xa);top:var(--y1);background:${T.accent}}}
.n1-ro{position:absolute;background:${T.code};border-radius:12px;display:flex;align-items:center;gap:14px;padding:0 16px;transition:opacity .35s;overflow:hidden}
.n1-ro .rf{font:500 11.5px/1 ${MONO};color:#8A90A2;white-space:nowrap}
.n1-ro code{font:500 13px/1.3 ${MONO};color:${T.codeInk};white-space:nowrap}
.n1-ro.off{opacity:0}
.n1-k{color:#C792EA}.n1-s{color:#9ECE6A}.n1-d{color:#E5C07B}.n1-c{color:#7AA2F7}.n1-ok{color:#86EFAC}.n1-er{color:#FCA5A5}

.n1-tok{position:absolute;height:38px;border-radius:19px;background:#E3F5EC;border:2px solid ${T.green};display:flex;align-items:center;justify-content:center;gap:7px;font:700 13px/1 ${SANS};color:${T.green};transform:translate(-50%,-50%);transition:left .9s cubic-bezier(.4,0,.2,1),top .9s cubic-bezier(.4,0,.2,1),opacity .35s,transform .35s;z-index:3;white-space:nowrap}
.n1-tok i{width:8px;height:8px;border-radius:50%;background:${T.green};flex:none}
.n1-tok.off{opacity:0;transform:translate(-50%,-50%) scale(.6)}
.n1-tok.twin{background:transparent;border-style:dashed;opacity:0;transition:opacity .4s;z-index:2}
.n1-tok.twin.on{opacity:.55}
.n1-tok.grey{background:#F3F4F7;border-color:#9AA1B1;color:${T.ink2}}
.n1-tok.grey i{background:#9AA1B1}
.n1-tok.yel{background:#FFFBF0;border-color:${PART.mod};color:${PART.mod};border-style:dashed}
.n1-tok.yel i{background:${PART.mod}}
.n1-box2{position:absolute;border-radius:14px;border:2px solid #9AA1B1;background:#F3F4F7}
.n1-box2 .bl{position:absolute;left:14px;top:12px;font:600 10.5px/1 ${MONO};letter-spacing:.12em;color:${T.ink2};white-space:nowrap}
.n1-box2 .sh{position:absolute;border-radius:19px;border:1.5px dashed #A8AFBD;display:flex;align-items:center;justify-content:center;font:500 11.5px/1 ${MONO};color:${T.ink3};transition:color .3s}
.n1-box2.has .sh{color:transparent}
.n1-box2 .nq{position:absolute;left:14px;right:14px;bottom:12px;font-size:11.5px;line-height:1.35;color:${T.ink2};opacity:0;transition:opacity .4s}
.n1-box2 .nq.on{opacity:1}
.n1-you{position:absolute;font:700 11.5px/1 ${SANS};color:#fff;background:${T.accent};border-radius:10px;padding:5px 9px;white-space:nowrap;opacity:0;transition:opacity .4s;z-index:4}
.n1-you.on{opacity:1}
.n1-ann{position:absolute;font:600 12px/1.3 ${SANS};color:${T.ink2};white-space:nowrap;opacity:0;transition:opacity .4s}
.n1-ann.on{opacity:1}
.n1-ann b{color:${T.accent}}
.n1-tayyor{color:${T.green};transition:opacity .4s}
.n1-line{position:absolute;height:38px;border-radius:9px;background:${T.code};color:${T.codeInk};font:500 12px/1 ${MONO};display:flex;align-items:center;padding:0 10px;white-space:nowrap}
.n1-prm{border-radius:4px;padding:1px 0;transition:background .4s,box-shadow .4s}
.n1-prm.hot{background:rgba(226,69,31,.3);box-shadow:0 0 0 2px rgba(226,69,31,.3)}
.n1-sock.wait{border-color:${T.accent};color:${T.accent};animation:n1-pulse 1.4s ease-in-out infinite}
@keyframes n1-pulse{50%{box-shadow:0 0 0 6px rgba(226,69,31,.14)}}
.n1-svg{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.n1-pth{stroke:#A8AFBD;stroke-width:2;stroke-dasharray:5 5;fill:none;opacity:0;transition:opacity .4s,stroke .4s}
.n1-pth.dash{opacity:1}
.n1-pth.solid{opacity:1;stroke:${T.green};stroke-dasharray:none}
.n1-pth.bad{opacity:1;stroke:#DC2626}
.n1-row{position:absolute;opacity:0;transition:opacity .45s;pointer-events:none}
.n1-row.on{opacity:1}
.n1-row.dim{opacity:.42}
.n1-srch{border:1px solid ${T.line};border-radius:12px;background:#F3F4F7}
.n1-fld{position:absolute;height:34px;border-radius:7px;border:1.5px solid ${T.blue};background:${T.paper};display:flex;align-items:center;gap:8px;padding:0 10px;font:500 13px/1 ${MONO}}
.n1-res{position:absolute;font:700 14px/1.3 ${SANS};color:${T.accent};white-space:nowrap}
.n1-res span{font-weight:500;color:${T.ink2};margin-left:8px}
.n1-exf{position:absolute;border-radius:12px;border:1px solid ${T.line};background:${T.paper};overflow:hidden}
.n1-exf .tb{height:24px;background:#E9ECF1;font:500 10.5px/24px ${MONO};color:${T.ink2};padding:0 10px}
.n1-exf .cl{position:absolute;left:10px;top:34px;font:500 11.5px/1.3 ${MONO};color:${T.ink};white-space:nowrap}
.n1-bn{position:absolute;border-radius:12px;border:1px solid ${T.line};background:${T.paper}}
.n1-bn svg{position:absolute;left:13px;top:12px}
.n1-bn .bt{position:absolute;left:14px;bottom:12px;font:700 13.5px/1.2 ${SANS};color:${T.ink}}

.n1-plan{position:absolute;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}
.n1-plan div{border:1px solid ${T.line};border-radius:10px;background:${T.paper};padding:9px 10px;display:flex;flex-direction:column;gap:6px;transition:border-color .3s,box-shadow .3s,opacity .3s}
.n1-plan div.hl{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.12)}
.n1-plan div.dim{opacity:.45}
.n1-plan b{font:700 11.5px/1 ${MONO};color:${T.accent}}
.n1-plan span{font-size:11.5px;line-height:1.3;color:${T.ink}}

.n1-team{position:absolute;border:1px solid ${T.line};border-radius:12px;background:${T.paper};padding:10px 12px}
.n1-team h6{margin:0 0 6px;font:600 10.5px/1 ${MONO};letter-spacing:.12em;color:${T.ink3};text-transform:uppercase}
.n1-team div{font:500 12px/1.7 ${MONO};color:${T.ink2};white-space:nowrap}
.n1-team div i{display:inline-block;width:7px;height:7px;border-radius:2px;background:var(--c,${T.ink3});margin-right:7px}

.n1-shelf{position:absolute;border-radius:12px;border:1.5px solid ${T.line};background:${T.paper};transition:border-color .4s,box-shadow .4s,opacity .4s}
.n1-shelf .sl{position:absolute;left:12px;top:-9px;background:${T.paper};padding:0 6px;font:600 12px/16px ${MONO};color:${T.ink2};white-space:nowrap}
.n1-shelf.hl{border-color:${T.accent};box-shadow:0 0 0 4px rgba(226,69,31,.12)}
.n1-shelf.dim{opacity:.45}
.n1-shelf .emp{position:absolute;left:14px;top:14px;font:500 12px/1 ${MONO};color:${T.ink3}}
.n1-file{position:absolute;display:flex;align-items:center;gap:7px;font:500 12px/1 ${MONO};color:${T.ink};white-space:nowrap;padding:7px 10px;border-radius:8px;background:${T.paper};border:1px solid ${T.line}}
.n1-file i{width:8px;height:8px;border-radius:2px;background:var(--c);flex:none}
.n1-file.new{border-color:${T.accent};animation:mk-up .45s ease both}
.n1-ghost{position:absolute;display:flex;align-items:center;gap:7px;font:600 12px/1 ${SANS};color:#B91C1C;white-space:nowrap;padding:7px 10px;border-radius:8px;border:1.5px dashed #F2A9A9;background:#FEF2F2;animation:mk-up .45s ease both}
.n1-tree-ln{position:absolute;background:#C9CED8}

.n1-mini{position:absolute;border-radius:12px;border:1px solid ${T.line};background:#FAFBFC}
.n1-badge{position:absolute;height:24px;border-radius:7px;display:flex;align-items:center;padding:0 8px;font:600 11.5px/1 ${MONO};white-space:nowrap;transition:all .4s}
.n1-badge.ok{background:#FFF7E0;color:#8A5A00;border:1px solid #E6D6A8}
.n1-badge.gone{background:transparent;color:#DC2626;border:1.5px dashed #F2A9A9}
.n1-say{position:absolute;font:600 12px/1.3 ${SANS};white-space:nowrap;transition:opacity .4s}
.n1-say.er{color:#DC2626}.n1-say.ok{color:${T.green}}
.n1-res2{position:absolute;display:flex;flex-direction:column;gap:6px}
.n1-res2 div{font:500 11.5px/1 ${MONO};white-space:nowrap;padding:6px 9px;border-radius:7px;background:${T.code};color:${T.codeInk};transition:all .4s}
.n1-res2 b{font-weight:700}
.n1-arr{position:absolute;height:2px;background:${T.green};transition:background .4s}
.n1-arr::after{content:"";position:absolute;right:-1px;top:-4px;border-left:7px solid ${T.green};border-top:5px solid transparent;border-bottom:5px solid transparent;transition:border-color .4s}
.n1-arr.bad{background:repeating-linear-gradient(90deg,#DC2626 0 4px,transparent 4px 8px)}
.n1-arr.bad::after{border-left-color:#DC2626}
.n1-arr.off{opacity:.25}
.n1-pin{position:absolute;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:${T.accent};color:#fff;font:700 11.5px/1 ${SANS};box-shadow:0 0 0 3px #fff;opacity:0;transition:opacity .35s;z-index:5}
.n1-pin.on{opacity:1}
.mk-ln.n1-p1>span:last-child::before,.mk-ln.n1-p2>span:last-child::before,.mk-ln.n1-p3>span:last-child::before{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:50%;background:${T.accent};color:#fff;font:700 10.5px/1 ${SANS};margin-right:7px;vertical-align:1px}
.mk-ln.n1-p1>span:last-child::before{content:"1"}
.mk-ln.n1-p2>span:last-child::before{content:"2"}
.mk-ln.n1-p3>span:last-child::before{content:"3"}
.n1-act{cursor:pointer;border-radius:5px;padding:1px 3px;outline:2px solid #FF8A65;outline-offset:1px;animation:n1-blink 1.3s ease-in-out infinite}
.n1-act:hover{background:rgba(255,138,101,.22)}
@keyframes n1-blink{50%{outline-color:transparent}}
.n1-acthint{margin-top:16px;padding:12px 14px;border:1.5px solid ${T.accent};border-radius:12px;background:#FFF7F3;font-size:15px;line-height:1.45;color:${T.ink};animation:mk-up .4s ease both}
.n1-acthint b{color:${T.accent}}

.n1-kit .st{position:absolute;border-radius:12px;background:${T.paper};border:2px solid var(--c);padding:10px 10px 8px;display:flex;flex-direction:column;gap:6px;transition:opacity .4s,box-shadow .4s}
.n1-kit .st .w{font:700 14px/1.15 ${SANS};color:${T.ink}}
.n1-kit .st .a{font:600 12px/1 ${MONO};color:var(--c)}
.n1-kit .st .v{font-size:11.5px;line-height:1.3;color:${T.ink2}}
.n1-kit .st .f{font:500 10px/1.2 ${MONO};color:${T.ink3};word-break:break-all;opacity:0;transition:opacity .4s}
.n1-kit .st .f.on{opacity:1}
.n1-kit .st.hl{box-shadow:0 0 0 4px rgba(226,69,31,.16),0 14px 30px rgba(15,17,21,.12)}
.n1-kit .st.dim{opacity:.4}
.n1-kit .ar{position:absolute;height:2px;background:#B9BFCB}
.n1-kit .ar::after{content:"";position:absolute;right:-1px;top:-4px;border-left:7px solid #B9BFCB;border-top:5px solid transparent;border-bottom:5px solid transparent}
.n1-kit .no{position:absolute;font:600 11.5px/1.3 ${SANS};color:${T.accent};white-space:nowrap;opacity:0;transition:opacity .4s}
.n1-kit .no.on{opacity:1}

.mk-cover .card.n1-cv{max-width:1120px;padding:0;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);overflow:hidden}
.n1-cv .tx{padding:40px 30px 36px 40px;display:flex;flex-direction:column}
.n1-cv .af{margin:6px 0 10px;font:600 11.5px/1 ${MONO};letter-spacing:.12em;color:${T.ink3};text-transform:uppercase}
.n1-cv ul.ok{margin:0 0 22px;gap:10px}
.n1-cv ul.ok li{display:flex;gap:10px;color:${T.ink};font-size:15.5px;line-height:1.4}
.n1-cv ul.ok li::before{content:"✓";flex:none;width:21px;height:21px;border-radius:50%;background:#E3F5EC;color:${T.green};font:700 12px/21px ${SANS};text-align:center;margin:0}
.n1-cv .tx>.mk-btn{align-self:flex-start}
.n1-cv .meta{margin:auto 0 16px;font-size:13px;line-height:1.5;color:${T.ink3}}
.n1-cv .pic{background:${T.bg};border-left:1px solid ${T.line};display:flex;align-items:center;padding:24px 20px}
@media (max-width:900px){.mk-cover .card.n1-cv{grid-template-columns:1fr}.n1-cv .pic{border-left:0;border-top:1px solid ${T.line}}}
@media (prefers-reduced-motion:reduce){.n1-pk.loop,.n1-sock.wait,.n1-act{animation:none}.n1-box *{transition:none!important}}
/* F-1125-01 (1-savol): 1280×720 da Buzamiz sahnasi — kod, chizma, terminal va xulosa bitta oynaga sig'adi. Faqat Ide className mk-zich bo'lgan ekranlar; 1600 va 1920 o'zgarmaydi. Chizma o'z o'lchamida (kattalashtirilmaydi). */
@media (max-height:920px){.mk-ide.mk-zich .mk-ide-main{gap:8px}}
@media (max-height:760px){
.mk-body:has(.mk-zich){padding-top:8px;padding-bottom:8px}
.mk-ide.mk-zich .mk-ide-bar{padding:6px 12px}
.mk-ide.mk-zich .mk-ide-main{gap:6px;padding:8px}
.mk-ide.mk-zich .mk-panel{font-size:11.5px;line-height:1.26}
.mk-ide.mk-zich .mk-panel .fn{margin-bottom:4px;padding:4px 12px}
.mk-ide.mk-zich .mk-rule{padding:8px 12px;font-size:13.5px;line-height:1.4}
.mk-ide.mk-zich .n1-fit{max-width:520px;margin:0 auto}
}
`;
function useCssN1() {
  useEffect(() => {
    let s = document.getElementById('mk-css-n1');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-n1'; document.head.appendChild(s); }
    if (s.textContent !== CSS_N1) s.textContent = CSS_N1;
  }, []);
}

// Qat'iy o'lchamli chizma (w×h) sahna eniga qarab kattalashadi (max gacha), markazda turadi
function N1Fit({ w, h, max = 1.25, children, style }) {
  const ref = useRef(null);
  const [W, setW] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const f = () => setW(el.clientWidth);
    f();
    if (typeof ResizeObserver === 'undefined') { window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }
    const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect();
  }, []);
  const k = W > 0 ? Math.min(max, W / w) : 1;
  return <div ref={ref} className="n1-fit" style={{ height: Math.round(h * k), ...(style || {}) }}>
    <div className="n1-box" style={{ width: w, height: h, left: Math.max(0, (W - w * k) / 2), transform: `scale(${k})`, visibility: W > 0 ? 'visible' : 'hidden' }}>{children}</div>
  </div>;
}

// Bir qadamdan keyin ms o'tdimi (paket ikkinchi yo'lakka o'tishi, brauzerga javob kelishi uchun)
function useLate(key, ms) {
  const [late, setLate] = useState(false);
  useEffect(() => { setLate(false); const id = setTimeout(() => setLate(true), ms); return () => clearTimeout(id); }, [key, ms]);
  return late;
}

// ---------- 23–26-ekran: «Buzamiz» — kichik rasm (VS Code oynasi ichida, kod va terminal orasida) ----------
// Mentor o'zi buzadi: kodda yonib turgan so'z (data-act) bosiladi → act segmenti tugaydi (dvigatel: answerAsk).
// hit — bosildimi; broken — buzilgan holat ko'rinadimi
function useAct(b, id = 'x') {
  const hit = !!(b.guess && b.guess[id] !== undefined);
  const onClick = (e) => { const el = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (el && !hit && b.answerAsk) b.answerAsk(id, 0); };
  return { hit, onClick };
}
// Balandlik 122 (ramka 8…118): 1280×720 da VS Code oynasiga kod + rasm + terminal sig'sin; kattalashish 1.1 gacha
const N1Mini = ({ h = 122, children }) => <div style={{ background: T.paper, border: `1px solid ${T.line}`, borderRadius: 12, padding: '4px 8px', flex: '0 0 auto' }}><N1Fit w={520} h={h} max={1.1}>{children}</N1Fit></div>;
// code null — natija hali noma'lum (savol berilgan, javob keyingi qadamda): «?»
const Res = ({ rows, left = 404, top = 34 }) => <div className="n1-res2" style={{ left, top }}>{rows.map(([q, code, txt]) => <div key={q}>{q} → <b className={code == null ? '' : code >= 400 ? 'n1-er' : 'n1-ok'}>{code == null ? '?' : code}</b>{txt ? ' ' + txt : ''}</div>)}</div>;

// ============================================================
//  PM SAHNALARI (F-1201-20, PM mentor kursi) — umumiy bo'lak, faqat PM darslariga yig'iladi (texnik darslar yig'ilmaydi).
//  DocCheck — hujjat yoki ro'yxatda bitta satrni bosish (LineCheck'ning qora kod paneli o'rniga oq varaq; tuzatish M2/M36).
//  FindAll  — matnda HAMMA xato joyni topish; har topilgani o'sha zahoti tuzatilgan holatga o'tadi (qizil → yashil).
//  Ikkalasi tekshiruv protokoli bo'yicha: onAnswer({ type: 'mc', correct, tries, firstTry }), ovoz q → ok/hint (MCRetry kabi).
// ============================================================
const CSS_PMX = `
.pmx-doc{background:${T.paper};border:1.5px solid ${T.line};border-radius:16px;box-shadow:0 10px 30px rgba(15,17,21,.08);overflow:hidden}
.pmx-doc .hd{padding:12px 18px;border-bottom:1px solid ${T.line};display:flex;justify-content:space-between;gap:10px;align-items:baseline}
.pmx-doc .hd b{font-size:15px}
.pmx-doc .hd span{font:600 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.pmx-ln{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;width:100%;text-align:left;border:0;border-bottom:1px solid #F0F2F5;background:transparent;padding:12px 18px;font:15px/1.45 ${SANS};color:${T.ink};cursor:pointer;transition:background .25s}
.pmx-ln:last-child{border-bottom:0}
.pmx-ln:hover:not(:disabled){background:#F6F7F9}
.pmx-ln:disabled{cursor:default}
.pmx-ln i{font:700 12px/1.9 ${MONO};color:${T.ink3};font-style:normal}
.pmx-ln.bad{background:#FFF0EB}
.pmx-ln.bad .why{color:${T.accent}}
.pmx-ln .why{display:block;margin-top:4px;font-size:13px;font-weight:600;color:${T.ink2}}
.pmx-ln.off{opacity:.55}
.pmx-ln.gone .tx{color:#B4231B;text-decoration:line-through;text-decoration-thickness:2px}
.pmx-ln.gone{background:#FDE8E4}
.pmx-ln.neu{background:#E3F5EC;animation:mk-up .45s ease both}
.pmx-ln.neu .tx{color:#0B5C40;font-weight:600}
.pmx-ln.neu i{color:${T.green}}
.pmx-ln .who{font:700 11px/1 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.ink3};margin-right:6px}
.pmx-ln .ans{display:block;margin-top:5px;font-size:13.5px;color:${T.ink2};font-style:italic}
.pmx-ln.neu .ans{color:#0B5C40}
.pmx-cnt{display:flex;gap:10px;align-items:center;margin:12px 0 0;font-size:14px;color:${T.ink2}}
.pmx-cnt b{font:700 15px/1 ${MONO};color:${T.ink}}
.pmx-cnt .dots{display:flex;gap:6px}
.pmx-cnt .dots i{width:12px;height:12px;border-radius:50%;background:${T.line};transition:background .3s}
.pmx-cnt .dots i.on{background:${T.green}}
@media (max-height:760px){.pmx-ln{padding:8px 16px;font-size:14px}.pmx-doc .hd{padding:9px 16px}}
`;
function useCssPmx() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pmx');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pmx'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PMX) s.textContent = CSS_PMX;
  }, []);
}

// Hujjatda bitta satr: lines — [{ tx, who? }], target — indeks, fixed — tuzatilgan matn, wrong — {i: izoh}
function DocCheck({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, head, headTag, lines, target, fixed, wrong = {}, ok, okShort, hint, side, demak }) {
  useCssPmx();
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount', waits_for: { type: 'option_picked' } }], [q, review]);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [bad, setBad] = useState(stored ? stored.bad || [] : []);
  const [solved, setSolved] = useState(!!(stored && stored.correct));
  const pick = (i) => {
    if (solved || bad.includes(i)) return;
    if (bad.length === 0) audio.triggerEvent('option_picked');
    if (i === target) { setSolved(true); sfx.playCorrect(); onAnswer({ picked: i, correct: true, tries: bad.length + 1, firstTry: bad.length === 0, bad, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); }
    else { setBad((b) => [...b, i]); sfx.playWrong(); setTimeout(() => audio.pushOneOff(voice((wrong[i] ? wrong[i] + ' ' : '') + hint)), 300); }
  };
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={solved} nextDisabled={!solved} lockHint={t("Bo'sh savolni toping", 'Найдите пустой вопрос')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow} · {t('1-urinish hisoblanadi', 'считается 1-я попытка')}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          <p className="mk-now" dangerouslySetInnerHTML={html(task)} />
          {(bad.length > 0 || solved) && (
            <div className="mk-fb" key={bad.length + (solved ? 'ok' : '')} style={{ '--c': solved ? T.green : T.accent, '--bg': solved ? '#E3F5EC' : '#FFF0EB' }}>
              <b>{solved ? t("To'g'ri", 'Верно') : t('Bu emas', 'Не это')}</b><span dangerouslySetInnerHTML={html(solved ? (okShort || digits(ok)) : digits(hint))} />
            </div>
          )}
          {solved && demak ? <p className="mk-now" style={{ marginTop: 12, fontSize: 16 }}><b>{t('Demak,', 'Значит,')}</b> {demak}</p> : null}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div className="pmx-doc">
            <div className="hd"><b>{head}</b>{headTag ? <span>{headTag}</span> : null}</div>
            {lines.map((l, i) => {
              const isT = i === target;
              const cls = 'pmx-ln' + (solved && isT ? ' gone' : bad.includes(i) ? ' bad' : solved ? ' off' : '');
              return <React.Fragment key={i}>
                <button className={cls} disabled={solved || bad.includes(i)} onClick={() => pick(i)}><i>{i + 1}</i><span><span className="tx">{l.who ? <span className="who">{l.who}</span> : null}{l.tx}</span>{bad.includes(i) && wrong[i] ? <small className="why">{wrong[i]}</small> : null}</span></button>
                {solved && isT ? <div className="pmx-ln neu"><i>{i + 1}</i><span><span className="tx">{fixed}</span></span></div> : null}
              </React.Fragment>;
            })}
          </div>
          {side ? side(solved) : null}
        </div>
      </div>
    </Stage>
  );
}

// Hamma xato joyni topish: items — [{ who, tx, ans?, bad: bool, fix?, fixAns?, why? }]; topilgan har biri darhol tuzatiladi
function FindAll({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, head, headTag, items, ok, okShort, hint, side, demak, lockHint }) {
  useCssPmx();
  const need = items.filter((x) => x.bad).length;
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount', waits_for: { type: 'option_picked' } }], [q, review]);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [found, setFound] = useState(stored && stored.correct ? items.map((x, i) => (x.bad ? i : -1)).filter((i) => i >= 0) : []);
  const [miss, setMiss] = useState(stored ? stored.bad || [] : []);
  const solved = found.length === need;
  const pick = (i) => {
    if (solved || found.includes(i) || miss.includes(i)) return;
    if (found.length === 0 && miss.length === 0) audio.triggerEvent('option_picked');
    if (items[i].bad) {
      const nf = [...found, i]; setFound(nf); sfx.playCorrect();
      if (nf.length === need) { onAnswer({ correct: true, tries: nf.length + miss.length, firstTry: miss.length === 0, bad: miss, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); }
    } else { setMiss((m) => [...m, i]); sfx.playWrong(); setTimeout(() => audio.pushOneOff(voice((items[i].why ? items[i].why + ' ' : '') + hint)), 300); }
  };
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={solved} nextDisabled={!solved} lockHint={lockHint || t('Hammasini toping', 'Найдите все')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow} · {t('1-urinish hisoblanadi', 'считается 1-я попытка')}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          <p className="mk-now" dangerouslySetInnerHTML={html(task)} />
          <div className="pmx-cnt"><span>{t('Topildi:', 'Найдено:')}</span><b>{found.length} / {need}</b><span className="dots">{items.filter((x) => x.bad).map((_, k) => <i key={k} className={k < found.length ? 'on' : ''} />)}</span></div>
          {(miss.length > 0 || solved) && (
            <div className="mk-fb" key={miss.length + (solved ? 'ok' : '')} style={{ '--c': solved ? T.green : T.accent, '--bg': solved ? '#E3F5EC' : '#FFF0EB', marginTop: 12 }}>
              <b>{solved ? t("Hammasi topildi", 'Всё найдено') : t('Bu emas', 'Не это')}</b><span dangerouslySetInnerHTML={html(solved ? (okShort || digits(ok)) : digits(hint))} />
            </div>
          )}
          {solved && demak ? <p className="mk-now" style={{ marginTop: 12, fontSize: 16 }}><b>{t('Demak,', 'Значит,')}</b> {demak}</p> : null}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div className="pmx-doc">
            <div className="hd"><b>{head}</b>{headTag ? <span>{headTag}</span> : null}</div>
            {items.map((x, i) => {
              const fx = found.includes(i);
              const cls = 'pmx-ln' + (fx ? ' neu' : miss.includes(i) ? ' bad' : solved ? ' off' : '');
              return <button key={i} className={cls} disabled={solved || fx || miss.includes(i)} onClick={() => pick(i)}>
                <i>{i + 1}</i>
                <span>
                  <span className="tx"><span className="who">{x.who}</span>{fx ? x.fix : x.tx}</span>
                  {(fx ? x.fixAns : x.ans) ? <span className="ans">{t('Mentor: ', 'Ментор: ')}«{fx ? x.fixAns : x.ans}»</span> : null}
                  {miss.includes(i) && x.why ? <small className="why">{x.why}</small> : null}
                </span>
              </button>;
            })}
          </div>
          {side ? side(found, solved) : null}
        </div>
      </div>
    </Stage>
  );
}

// PM amaliyoti (F-1201-20, CustDev GATE M 5-javob): texnik `Practice` dan farqi — qadamda buyruq emas, ish matni (`do`);
// yordam oynasi nomi «Qiynalyapsizmi?» (texnik darslardagi «Boshqacha chiqdimi?» o'rnida). Dvigatelning o'ziga tegilmaydi.
const PM_HELP_ROW = () => [t('Hech biri emas', 'Ничего не подошло'), t("Skrinshot va savolingiz matnini mentor-kurs Telegram guruhiga yuboring; darsni to'xtatmang, keyingi ekranga o'ting", 'Скриншот и текст вопроса отправьте в Telegram-группу курса для менторов; урок не останавливайте, переходите к следующему экрану')];
function PmHelpModal({ rows, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="mk-modal" role="dialog" aria-modal="true" aria-label={t('Qiynalyapsizmi?', 'Трудно?')} onClick={onClose}>
      <div className="box" onClick={(e) => e.stopPropagation()}>
        <div className="hd">
          <b>{t('Qiynalyapsizmi?', 'Трудно?')}</b>
          <span>{t(`${rows.length} ta holat va yechim`, `ситуации и решения: ${rows.length}`)}</span>
          <button type="button" className="x" aria-label={t('Yopish', 'Закрыть')} onClick={onClose}>✕</button>
        </div>
        <div className="bd"><table className="mk-tbl"><tbody>{rows.map(([a, c]) => <tr key={a}><td><b>{a}</b></td><td>{c}</td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
function PmPractice({ p, S, steps, trouble, proof }) {
  const b = useBeats(S.segments, p.review);
  const { seg, beat } = b;
  const [checked, setChecked] = useState(p.stored && p.stored.checked ? p.stored.checked : []);
  const [proofVal, setProofVal] = useState(p.stored && p.stored.proof ? p.stored.proof : '');
  const [tOpen, setTOpen] = useState(false);
  const verdict = proof ? proof.check(proofVal.trim()) : true; // true | matn (xato izohi)
  const proofOk = verdict === true;
  const report = (n, pv) => { const v = proof ? proof.check(pv.trim()) : true; p.onAnswer({ type: 'practice', checked: n, proof: pv, proofOk: v === true, done: n.length === steps.length && v === true }); };
  const toggle = (i) => { const n = checked.includes(i) ? checked.filter((x) => x !== i) : [...checked, i]; setChecked(n); report(n, proofVal); };
  const onProof = (v) => { setProofVal(v); report(checked, v); };
  const allDone = checked.length === steps.length && proofOk;
  const rows = [...(trouble || []), PM_HELP_ROW()];
  return (
    <Stage kicker={S.kicker} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={b.done && allDone} nextDisabled={!(b.done && allDone)} lockHint={!allDone ? t("Katakchalar va isbotni to'ldiring", 'Отметьте пункты и заполните подтверждение') : t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say eyebrow={S.eyebrow} title={S.title} segments={S.segments} beat={beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review}
          below={<><div className="mk-card" style={{ background: allDone ? '#E3F5EC' : T.paper, borderColor: allDone ? T.green : T.line }}><h5>{t('Bajarildi', 'Выполнено')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{checked.length} / {steps.length} {t('qadam', 'шагов')}{proof ? (proofOk && proofVal.trim() ? t(' · isbot ✓', ' · подтверждение ✓') : t(' · isbot kutilmoqda', ' · ждём подтверждение')) : ''}</div>
            {proof && <div style={{ marginTop: 10 }}><div className="exp" style={{ marginBottom: 4, fontWeight: 700, color: proofOk && proofVal.trim() ? T.green : T.ink }}>{t('Isbot', 'Подтверждение')}: {proof.label}</div><input className={`mk-input${proofOk && proofVal.trim() ? '' : ' need'}`} value={proofVal} placeholder={proof.placeholder} onChange={(e) => onProof(e.target.value)} />{proofVal.trim() && !proofOk && <div className="exp" style={{ color: T.accent, marginTop: 4 }}>{verdict}</div>}</div>}
          </div>
          <Block at={S.tableAt} beat={beat}><div className="mk-light mk-trouble" style={{ padding: 0, marginTop: 10 }}>
            <button type="button" className={`mk-trbtn${beat === S.tableAt && !tOpen ? ' hot' : ''}`} aria-haspopup="dialog" aria-expanded={tOpen} onClick={() => setTOpen(true)}>
              <span className="q">{t('Qiynalyapsizmi?', 'Трудно?')}</span>
              <span className="n">{t(`${rows.length} ta holat va yechim`, `ситуации и решения: ${rows.length}`)}</span>
              <span className="ar" aria-hidden="true">↗</span>
            </button>
          </div></Block></>} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div style={{ display: 'grid', gap: 8 }}>
            {steps.map((s, i) => (
              <div key={i} className={`mk-step${(seg.hl || []).includes(i) ? ' hl' : ''}`} style={{ opacity: (seg.hl || []).length && !seg.hl.includes(i) ? 0.55 : 1 }}>
                <input type="checkbox" checked={checked.includes(i)} onChange={() => toggle(i)} />
                <div className="t"><b>{i + 1}. {s.t}</b><div style={{ fontSize: 14.5, lineHeight: 1.5, color: T.ink2, margin: '2px 0 4px' }}>{s.do}</div><div className="exp">{t('Kutilgan:', 'Ожидается:')} {s.exp}</div></div>
              </div>
            ))}
          </div>
          {tOpen && <PmHelpModal rows={rows} onClose={() => setTOpen(false)} />}
        </div>
      </div>
    </Stage>
  );
}

// ============================================================
//  Saralash (Sort) va Zanjir yig'ish (ChainBuild) — PM darslari uchun umumiy (F-1201-20, 1-dars bilan qurildi; JTBD, MVP,
//  Prioritet, Story, PRD, O'sish, Pitch darslarida ham). Karta tanlanadi → ustun/bo'g'in bosiladi; to'g'ri — joyiga, xato — sababi.
// ============================================================
const CSS_PMS = `
.pms-cols{display:grid;gap:10px}
.pms-col{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;min-height:96px;display:flex;flex-direction:column;gap:6px;transition:border-color .25s,background .25s}
.pms-col.pick{border-color:${T.accent};background:#FFF7F3;cursor:pointer}
.pms-col.pick:hover{box-shadow:0 0 0 3px rgba(226,69,31,.15)}
.pms-col h4{margin:0 0 2px;font:700 12px/1.2 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.ink2}}
.pms-in{background:#E3F5EC;border:1px solid #B8E3CC;color:#0B5C40;border-radius:9px;padding:6px 9px;font-size:13px;line-height:1.35;animation:mk-up .35s ease both}
.pms-pool{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pms-card{background:${T.paper};border:1.5px solid ${T.line};border-radius:11px;padding:8px 11px;font:14px/1.38 ${SANS};color:${T.ink};text-align:left;cursor:pointer;max-width:100%;transition:all .2s}
.pms-card:hover{border-color:${T.ink}}
.pms-card.sel{border-color:${T.accent};box-shadow:0 0 0 3px rgba(226,69,31,.18)}
.pms-card.shake{animation:pm-shake .45s ease;border-color:${T.accent}}
.pms-card.gone{opacity:.35;text-decoration:line-through;cursor:default}
.pms-why{margin-top:10px;border-left:3px solid ${T.accent};background:#FFF0EB;border-radius:0 10px 10px 0;padding:8px 12px;font-size:14px;color:#9A2E12;animation:mk-up .3s ease both}
.pms-hint{font-size:13px;color:${T.ink3};margin-top:8px}
.pmc-row{display:flex;gap:8px;align-items:stretch}
.pmc-slot{flex:1 1 0;min-width:0;background:${T.paper};border:1.5px dashed #CDD2DA;border-radius:14px;padding:10px 12px;min-height:110px;display:flex;flex-direction:column;gap:6px;transition:all .25s}
.pmc-slot h4{margin:0;font:700 12px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.pmc-slot.full{border-style:solid;border-color:${T.green};background:#F3FBF7}
.pmc-slot.full h4{color:${T.green}}
.pmc-slot.pick{border-style:solid;border-color:${T.accent};background:#FFF7F3;cursor:pointer}
.pmc-slot .tx{font-size:14px;line-height:1.38;color:${T.ink};animation:mk-up .35s ease both}
.pmc-ar{align-self:center;color:${T.ink3};font-weight:700}
@keyframes pm-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@media (max-height:760px){.pms-col{min-height:80px;padding:8px 10px}.pmc-slot{min-height:92px}.pms-card{padding:6px 10px;font-size:13.5px}}
`;
function useCssPms() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pms');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pms'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PMS) s.textContent = CSS_PMS;
  }, []);
}
// Umumiy holat: cards — [{ tx, to (ustun/bo'g'in nomi yoki null — chalg'ituvchi), why }]
function usePlace(cards, stored, onDone) {
  const sfx = useSfx();
  const need = cards.filter((c) => c.to).length;
  const [placed, setPlaced] = useState(() => (stored && stored.done ? cards.map((c, i) => (c.to ? i : -1)).filter((i) => i >= 0) : []));
  const [sel, setSel] = useState(null);
  const [why, setWhy] = useState(null);
  const [shake, setShake] = useState(null);
  const [miss, setMiss] = useState(0);
  const solved = placed.length === need;
  const drop = (target) => {
    if (sel == null || solved) return;
    const c = cards[sel];
    if (c.to === target) {
      const np = [...placed, sel]; setPlaced(np); setSel(null); setWhy(null); sfx.playCorrect();
      if (np.length === need) onDone({ tries: need + miss, firstTry: miss === 0 });
    } else {
      setMiss((m) => m + 1); setWhy(c.why || t('Bu yer emas — qoidaga qarang.', 'Не сюда — посмотрите на правило.')); setShake(sel); sfx.playWrong();
      setTimeout(() => setShake(null), 500);
    }
  };
  return { placed, sel, setSel: (i) => { if (!placed.includes(i)) { setSel(i); setWhy(null); } }, drop, why, shake, solved, miss };
}
// Saralash ekrani (tekshiruv yoki amaliyot): chap — shart va natija; o'ng — ustunlar va kartalar
function Sort({ idx, total, onBack, onNext, onRestart, stored, onAnswer, review, kicker, eyebrow, title, q, task, cols, cards, ok, okShort, hint, lockHint, practice }) {
  useCssPms(); useCssPmx();
  const segs = useMemo(() => review ? [] : [{ id: 'q', text: voice(q), trigger: 'on_mount' }], [q, review]);
  const audio = useAudio(segs);
  const pl = usePlace(cards, stored, (r) => { onAnswer(practice ? { type: 'practice', done: true, tries: r.tries } : { correct: true, tries: r.tries, firstTry: r.firstTry, type: 'mc' }); setTimeout(() => audio.pushOneOff(voice(ok)), 300); });
  const done = pl.solved;
  return (
    <Stage kicker={kicker} idx={idx} total={total} audio={audio} onBack={onBack} onNext={onNext} onRestart={onRestart} nextReady={done} nextDisabled={!done} lockHint={lockHint || t('Hammasini joyiga qo\'ying', 'Разложите всё по местам')}>
      <div className="mk-body">
        <div className="mk-say">
          <p className="mk-eyebrow">{eyebrow}</p>
          <h2 className="mk-title" data-len={lenTag(title)}>{title}</h2>
          {task ? <p className="mk-now" dangerouslySetInnerHTML={html(task)} /> : null}
          <div className="pmx-cnt"><span>{t('Joyida:', 'На месте:')}</span><b>{pl.placed.length} / {cards.filter((c) => c.to).length}</b></div>
          {done ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 12 }}><b>{t("To'g'ri", 'Верно')}</b><span dangerouslySetInnerHTML={html(okShort || digits(ok))} /></div> : <p className="pms-hint">{t('Avval kartani, keyin uning ustunini bosing.', 'Сначала нажмите карточку, потом её колонку.')}{hint ? ' ' + hint : ''}</p>}
        </div>
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          <div className="pms-cols" style={{ gridTemplateColumns: `repeat(${cols.length > 4 ? Math.ceil(cols.length / 2) : cols.length},minmax(0,1fr))` }}>
            {cols.map((c) => <div key={c} className={'pms-col' + (pl.sel != null && !done ? ' pick' : '')} onClick={() => pl.drop(c)} role="button" tabIndex={0}>
              <h4>{c}</h4>
              {pl.placed.filter((i) => cards[i].to === c).map((i) => <div key={i} className="pms-in">{cards[i].tx}</div>)}
            </div>)}
          </div>
          {!done ? <div className="pms-pool">{cards.map((c, i) => pl.placed.includes(i) ? null : <button key={i} className={'pms-card' + (pl.sel === i ? ' sel' : '') + (pl.shake === i ? ' shake' : '')} onClick={() => pl.setSel(i)}>{c.tx}</button>)}</div> : null}
          {pl.why ? <div className="pms-why">{pl.why}</div> : null}
        </div>
      </div>
    </Stage>
  );
}
// Zanjir yig'ish (Lesson asosida: ovozli segmentlar + bo'g'inlar); chalg'ituvchi kartalar (to: null) joyga tushmaydi
function ChainBuild({ p, S, slots, cards, picture }) {
  useCssPms();
  const [res, setRes] = useState(p.stored && p.stored.done ? { done: true } : null);
  const pl = usePlace(cards, p.stored, (r) => { setRes({ done: true }); p.onAnswer({ type: 'practice', done: true, tries: r.tries }); });
  const fill = (s) => { const i = pl.placed.find((k) => cards[k].to === s); return i == null ? null : cards[i].tx; };
  return <Lesson p={p} S={S} ready={() => pl.solved || !!res} below={() => (pl.solved || res ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 12 }}><b>{t('Zanjir tayyor', 'Цепочка готова')}</b><span>{t("Hamma bo'g'in to'g'ri joyda.", 'Все звенья на своих местах.')}</span></div> : <p className="pms-hint">{t("Avval kartani, keyin uning bo'g'inini bosing.", 'Сначала нажмите карточку, потом её звено.')}</p>)} scene={() => <>
    {picture ? picture(fill) : null}
    <div className="pmc-row" style={{ marginTop: picture ? 10 : 0 }}>
      {slots.map((s, k) => <React.Fragment key={s}>
        {k ? <span className="pmc-ar">→</span> : null}
        <div className={'pmc-slot' + (fill(s) ? ' full' : '') + (pl.sel != null && !fill(s) ? ' pick' : '')} onClick={() => !fill(s) && pl.drop(s)} role="button" tabIndex={0}>
          <h4>{s}</h4>{fill(s) ? <span className="tx">{fill(s)}</span> : <span className="tx" style={{ color: T.ink3 }}>?</span>}
        </div>
      </React.Fragment>)}
    </div>
    {!pl.solved && !res ? <div className="pms-pool">{cards.map((c, i) => pl.placed.includes(i) ? null : <button key={i} className={'pms-card' + (pl.sel === i ? ' sel' : '') + (pl.shake === i ? ' shake' : '')} onClick={() => pl.setSel(i)}>{c.tx}</button>)}</div> : null}
    {pl.why ? <div className="pms-why">{pl.why}</div> : null}
  </>} />;
}

// ============================================================
//  Umumiy dars bo'laklari (1-darsdan boshlab; CustDev o'z nusxasida): pmMkS, PmFinal (o'z-sinov), PmYakun (yakun), PmAiWait.
//  Matn — darsning MDT'sidan (03-matn.gen.jsx); bu yerda faqat qolip.
// ============================================================
const pmSg = (id, key, text, extra = {}) => ({ id, key, text, show: digits(text), ...extra });
const pmMkS = (n, extras = [], more = {}) => {
  const m = MDT[n];
  return { kicker: m.kicker, eyebrow: m.eyebrow, title: m.title, lockHint: m.lockHint, ...more, segments: m.seg.map(([id, key, text, act], i) => pmSg(id, key, text, { ...(act ? { act } : {}), ...(extras[i] || {}) })) };
};
const PM_SON = ['nol', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz'];
function PmFinal({ p, n }) {
  const m = MDT[n], FIN = m.final;
  const st = p.stored || {};
  const segs = useMemo(() => {
    const sc = (st.res || []).filter((x) => x && x.correct).length;
    const text = !st.showResult ? m.v_intro : sc >= 6 ? "Natijangiz saqlangan: sakkizdan " + PM_SON[sc] + ". Dars o'zlashtirilgan, Davom bosing." : "Yaxshi, bir xatoyingizni ko'rib chiqdingiz. Qolgan qizil savollarning ekranlariga ham qayting. Tayyor bo'lgach, Sinovni qayta topshirish tugmasini bosing.";
    return p.review ? [] : [{ id: 'intro', text: voice(text), trigger: 'on_mount' }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [i, setI] = useState(st.i || 0);
  const [res, setRes] = useState(st.res || []);
  const [attempt, setAttempt] = useState(st.attempt || 1);
  const [showResult, setShowResult] = useState(!!st.showResult);
  const q = FIN[i];
  const picked = res[i] ? res[i].picked : null;
  const score = res.filter((x) => x && x.correct).length;
  const finished = res.filter(Boolean).length === FIN.length;
  const save = (patch) => p.onAnswer({ type: 'final', i, res, attempt, showResult, score, total: FIN.length, ...patch });
  const pick = (k) => {
    if (picked !== null) return;
    audio.triggerEvent('option_picked');
    const r = [...res]; r[i] = { picked: k, correct: k === q.c }; setRes(r);
    if (k === q.c) sfx.playCorrect(); else sfx.playWrong();
    const sc = r.filter((x) => x && x.correct).length; save({ res: r, score: sc });
    if (r.filter(Boolean).length === FIN.length) setTimeout(() => audio.pushOneOff(voice(sc >= 6 ? m.v_pass : m.v_fail)), 400);
  };
  const next = () => { if (i < FIN.length - 1) { setI(i + 1); save({ i: i + 1 }); } else { setShowResult(true); save({ showResult: true }); } };
  const retake = () => { setRes([]); setI(0); setShowResult(false); setAttempt(attempt + 1); save({ res: [], i: 0, showResult: false, attempt: attempt + 1, score: 0 }); };
  return (
    <Stage kicker={t("O'z-sinov", 'Самопроверка')} idx={p.idx} total={p.total} audio={audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={finished && showResult} nextDisabled={!(finished && showResult)} lockHint={!finished ? t('Savollarga javob bering', 'Ответьте на вопросы') : t('Natijani oching', 'Откройте результат')}>
      <div className="mk-body" style={{ gridTemplateColumns: '1fr', maxWidth: 980, width: '100%', margin: '0 auto' }}>
        <div className="mk-say mc" style={{ overflow: 'auto', paddingRight: 4 }}>
          {showResult ? (<>
            <p className="mk-eyebrow">{t("O'z-sinov · natija", 'Самопроверка · результат')}{attempt > 1 ? t(` · ${attempt}-urinish`, ` · попытка ${attempt}`) : ''}</p>
            <h2 className="mk-title mc-q" style={{ fontSize: 'clamp(22px,1.9vw,26px)' }}>{score} / {FIN.length} — {score >= 6 ? t("dars o'zlashtirildi", 'урок усвоен') : t("yana bir ko'rib chiqing", 'посмотрите ещё раз')}</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {FIN.map((f, k) => <div key={k} className="mk-card" style={{ display: 'flex', gap: 12, alignItems: 'center', borderColor: res[k] && res[k].correct ? T.green : T.accent }}>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: res[k] && res[k].correct ? T.green : T.accent, minWidth: 22 }}>{res[k] && res[k].correct ? '✓' : '✗'}</span>
                <span style={{ flex: 1, fontSize: 14 }}>{f.q}</span>
                {res[k] && !res[k].correct && p.onGoto && <button className="mk-btn soft sm" onClick={() => p.onGoto(f.s - 1)}>{t(`${f.s}-ekran`, `экран ${f.s}`)}</button>}
              </div>)}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
              {score < 6 && <button className="mk-btn ghost" onClick={retake}>{t('Sinovni qayta topshirish', 'Пройти тест заново')}</button>}
              <span style={{ color: T.ink2, fontSize: 14 }}>{t('Ekranga qaytib «Davom» bossangiz, shu natijaga qaytasiz.', 'Если вернётесь к экрану и нажмёте «Далее», попадёте обратно к этому результату.')}</span>
            </div>
          </>) : (<>
            <p className="mk-eyebrow">{t("O'z-sinov", 'Самопроверка')} · {i + 1} / {FIN.length} · {t("bitta urinish · to'g'ri:", 'одна попытка · верно:')} {score}</p>
            <h2 className="mk-title mc-q">{q.q}</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {q.o.map((o, k) => { let cls = 'mk-opt'; if (picked !== null) { if (k === q.c) cls += ' ok'; else if (k === picked) cls += ' bad'; else cls += ' off'; } return <button key={k} className={cls} disabled={picked !== null} onClick={() => pick(k)}><span className="l">{String.fromCharCode(65 + k)}</span><span>{o}</span></button>; })}
            </div>
            {picked !== null && <div className="mk-fb" style={{ '--c': picked === q.c ? T.green : T.accent, '--bg': picked === q.c ? '#E3F5EC' : '#FFF0EB' }}><b>{picked === q.c ? t("To'g'ri", 'Верно') : t("Noto'g'ri — to'g'risi yashil", 'Неверно — правильный ответ зелёный')}</b><span>{q.e}</span></div>}
            {picked !== null && <div style={{ marginTop: 14 }}><button className="mk-btn ready" onClick={next}>{i < FIN.length - 1 ? t('Keyingi savol →', 'Следующий вопрос →') : t("Natijani ko'rish →", 'Посмотреть результат →')}</button></div>}
          </>)}
        </div>
      </div>
    </Stage>
  );
}
// Yakun: segmentlar MDT[n].seg (a — kirish, b…g — 6 band, h — uyga vazifa, i — eslatma); picture(k) — band k uchun rasm holati
function PmYakun({ p, n, bands, hw, check, cheat, cheatName, next, picture }) {
  useCssPm2Base();
  const completeLesson = useNextLessonAccess();
  const once = useRef(false);
  useEffect(() => { if (once.current) return; once.current = true; completeLesson().catch(() => {}); }, [completeLesson]);
  const m = MDT[n];
  const passed = (p.testScore || 0) >= 6;
  const segments = useMemo(() => m.seg.map(([id, key, text], i) => pmSg(id, i === 0 && !passed ? t("Dars oxiriga yetdingiz — sinovni <b>qayta topshirishni</b> maslahat beraman", null) : key, i === 0 && !passed ? m.alt_a : text)), [passed]);
  const b = useBeats(segments, p.review);
  const id = b.seg.id;
  const phase = id === 'h' ? 'hw' : id === 'i' ? 'note' : 'sum';
  const shown = Math.max(0, Math.min(bands.length, b.beat));
  const cur = bands[Math.max(0, shown - 1)];
  const download = () => { try { const bl = new Blob([cheat], { type: 'text/markdown' }); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = cheatName; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); } catch (e) {} };
  return (
    <Stage kicker={t('Yakun', 'Итог')} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onFinish} onRestart={p.onRestart} nextReady={b.done} nextDisabled={!b.done} nextLabel={t('Darsni yakunlash', 'Завершить урок')} lockHint={t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say title={passed ? t('Barakalla! Endi siz bilasiz', 'Отлично! Теперь вы знаете') : t('Endi siz bilasiz', 'Теперь вы знаете')} segments={segments} beat={b.beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          {phase === 'sum' && (<>
            {picture ? picture(shown) : null}
            <div className="pm-plan" style={{ gridTemplateColumns: `repeat(${bands.length},minmax(0,1fr))` }}>{bands.map((it, i) => <div key={i} className={i === shown - 1 ? 'hl' : i < shown ? '' : 'dim'}><b>0{i + 1}{i < shown - 1 ? ' ✓' : ''}</b>{it.h}</div>)}</div>
            {shown ? <div key={shown} className="mk-light" style={{ padding: '10px 14px', marginTop: 8, fontSize: 14.5, lineHeight: 1.45, animation: 'mk-up .45s ease both' }}>{cur.t}</div> : null}
          </>)}
          {phase === 'hw' && <div className="mk-light" style={{ padding: 16, animation: 'mk-up .45s ease both' }}>
            <div className="mk-tag" style={{ color: T.accent }}>{hw.tag}</div>
            <div style={{ display: 'grid', gap: 8 }}>{hw.rows.map((h, i) => <div key={i} className="mk-step" style={{ animation: `mk-up .4s ${i * 0.12}s ease both` }}><span style={{ fontFamily: MONO, fontWeight: 700, color: T.accent, minWidth: 20 }}>{i + 1}</span><div className="t"><b style={{ marginBottom: 2 }}>{h[0]}</b><div style={{ fontSize: 14, color: T.ink2 }}>{h[1]}</div></div></div>)}</div>
            <div className="mk-rule" style={{ marginTop: 12 }}><b>{t('Tekshiruvchi qaraydi:', 'Проверяющий смотрит:')}</b> {check}</div>
          </div>}
          {phase === 'note' && <div className="mk-light" style={{ padding: 14, animation: 'mk-up .45s ease both' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div className="mk-tag" style={{ margin: 0 }}>{t('Mentor eslatmasi · 1 sahifa', 'Памятка ментора · 1 страница')}</div>
              <div style={{ display: 'flex', gap: 8 }}><CopyBtn text={cheat} /><button className="mk-copy" onClick={download}>{t('yuklab olish (.md)', 'скачать (.md)')}</button></div>
            </div>
            <pre style={{ margin: '10px 0 0', font: `12px/1.5 ${MONO}`, whiteSpace: 'pre-wrap', color: T.ink2, maxHeight: 300, overflow: 'auto' }}>{cheat}</pre>
            {next ? <div className="mk-card" style={{ marginTop: 10, borderColor: T.accent }}><h5 style={{ color: T.accent }}>{next.h || t('Kursdagi keyingi mentor darsi', 'Следующий урок для менторов')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{next.t}</div><div style={{ fontSize: 13.5, color: T.ink2 }}>{next.d}</div></div> : null}
          </div>}
        </div>
      </div>
    </Stage>
  );
}
// AI natijasi kelguncha joy (darsga chiqmaydi — generator ⟨AI⟩ bo'lsa yig'ishni to'xtatadi)
function PmAiWait({ p, kicker, title, prompts }) {
  useCssPm2Base();
  return <Stage kicker={kicker} idx={p.idx} total={p.total} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady nextDisabled={false}>
    <div className="mk-body">
      <div className="mk-say"><p className="mk-eyebrow">{t('Qurilmoqda', 'В работе')}</p><h2 className="mk-title">{title}</h2>
        <p className="mk-now">{t("Bu ekran Gemini'ning haqiqiy javobi kelgach quriladi: topshiriqlar tayyor, javobni o'ylab topmaymiz.", 'Этот экран соберём после настоящего ответа Gemini: задания готовы, ответ не выдумываем.')}</p></div>
      <div className="mk-scene top"><div className="pm-ai">{prompts.map((x, i) => <div key={i}><b>{i + 1}-{t('topshiriq', 'задание')}</b>{x}<div className="wait">{t('Gemini javobi kutilmoqda', 'Ждём ответ Gemini')}</div></div>)}</div></div>
    </div>
  </Stage>;
}
// PmYakun / PmAiWait uchun kerakli umumiy uslub (pm-plan, pm-ai) — CustDev'dagi CSS_PM2 ning bir qismi
const CSS_PMB = `
.pm-plan{display:grid;gap:6px;margin-top:12px}
.pm-plan>div{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 9px;font-size:12px;line-height:1.3;color:${T.ink2};transition:all .35s}
.pm-plan>div b{display:block;font:700 11px/1 ${MONO};color:${T.ink3};margin-bottom:4px}
.pm-plan>div.hl{border-color:${T.accent};color:${T.ink}}.pm-plan>div.hl b{color:${T.accent}}
.pm-plan>div.dim{opacity:.45}
.pm-ai{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pm-ai>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.45}
.pm-ai b{display:block;margin-bottom:6px}
.pm-ai .wait{margin-top:10px;border:1.5px dashed #C9B8F5;background:#F5F0FF;color:#5B2FC4;border-radius:10px;padding:10px 12px;font-weight:600}
`;
function useCssPm2Base() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pmb');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pmb'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PMB) s.textContent = CSS_PMB;
  }, []);
}

// 02.12 07:05 (F-1201-20, 390 px «ENI»): telefonda bitta ustun `1fr` eng keng bolagacha kengayib, variantlar ekran chetidan kesilardi
// (Mahsulot 5: zanjir 491 px → ustun 513 px). Faqat ≤1000 px: ustun ekrandan keng bo'lmaydi, keng rasm o'z joyida yonlama suriladi.
// ≤600 px: sahnadagi yonma-yon (inline grid, .hz) ustunlar ustma-ust (08:10 — Prioritet 6/11, Story 3 da 2-ustun kesilgan edi; 08:50 — .ideas 3 ta variant, .mods 5 model, .scale 440 px tarozi — O'sish 1/2/5/6; 09:05 — zanjir bo'g'inlari 2 ustun, o'qlar yashirin — Pitch 11). zoom emas (Safari), transform.
// Noutbuk (1280/1600) tartibiga tegmaydi. Har ekranda kerak — modul yuklanganda bir marta qo'shiladi.
const CSS_PM_MOBIL = `@media (max-width:1000px){
.mk-body,.mk-body.mc-split{grid-template-columns:minmax(0,1fr)}
.mk-body>.mk-say,.mk-body>.mk-scene{min-width:0}
.mk-body>.mk-scene,.mk-body.mc-split>.mc-after.mc-after{overflow-x:auto!important}
}
@media (max-width:600px){
.mk-scene [style*="grid-template-columns"],.mk-scene .hz,.ideas{grid-template-columns:minmax(0,1fr)!important}
.mods{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.scale{left:50%;transform:translateX(-50%) scale(.78);transform-origin:top center;margin-bottom:-44px!important}
.pmc-row{flex-wrap:wrap}.pmc-row>.pmc-slot{flex:1 1 calc(50% - 4px)}.pmc-row>.pmc-ar{display:none}
}`;
if (typeof document !== 'undefined' && !document.getElementById('mk-css-pm-mobil')) { const s = document.createElement('style'); s.id = 'mk-css-pm-mobil'; s.textContent = CSS_PM_MOBIL; document.head.appendChild(s); }

// ============================================================
//  PM mentor darsi MATNLARI — AVTO: feedback/F-1201-20-pm-mentor-kurs/dev/pm-matn.py (manba: 11-CustDev-mentor-v1.md)
//  QO'LDA TAHRIRLANMAYDI: matn MD'da o'zgaradi, keyin skript qayta yurgiziladi.
// ============================================================
const MDT = {
 "1": {
  "type": "Lesson",
  "kicker": "Kirish",
  "eyebrow": "Mentor kursi · Mahsulot menejmenti",
  "title": "Mahsulot g'oyangiz bor. Uni tekshirish uchun suhbatni qaysi savoldan boshlaysiz?",
  "seg": [
   [
    "a",
    "G'oya bor — «<b>Haftalik hisobot</b>»: ota-onaga har juma farzandi haqida hisobot o'zi boradi",
    "Assalomu alaykum. Oldingi darslarda mahsulot og'riqdan boshlanishini ko'rdingiz. Bugun bitta g'oya bilan ishlaymiz: Haftalik hisobot. Har juma kechqurun ota-onaga farzandi haqida qisqa hisobot o'zi boradi. G'oya sizga yoqishi mumkin. Lekin u kimgadir haqiqatan kerakmi?"
   ],
   [
    "b",
    "Siz bir mentor bilan gaplashasiz. <b>Birinchi savolni tanlang</b>",
    "Buni bilish uchun bir mentor bilan gaplashasiz, chunki og'riq mentorniki deb o'ylayapmiz. Ekranda uchta birinchi savol bor. O'zingiz qaysi biridan boshlagan bo'lardingiz? Bittasini tanlang.",
    "Rasmdagi <b>uchta savoldan birini</b> bosing — u suhbatning birinchi savoli bo'ladi"
   ],
   [
    "c",
    "Ikki savol yoqimli javob berdi, <b>faqat bittasi fakt berdi</b>",
    "Endi uchala savol rasmdan o'tadi. Birinchisiga mentor: zo'r g'oya, deydi. Ikkinchisiga: ha, ishlatardim. Uchinchisiga: kecha soat to'qqizda bir ona yozdi, deydi. Yozuvga faqat uchinchisi tushdi, chunki bu bo'lib o'tgan voqea. Qolgan ikkitasi yoqimli, lekin ulardan hech narsa bilib bo'lmaydi."
   ],
   [
    "d",
    "Bugun shu farqni o'rganasiz: <b>yetti bosqich</b>, ikki amaliyot, oxirida sinfga tayyorgarlik",
    "Bugun shu farqni o'rganasiz. Dars yetti bosqichdan iborat. Avval nega intervyu kerakligini ko'ramiz, keyin savollarni, keyin chuqurroq so'rashni. Intervyuni ataylab buzib, o'zingiz tuzatasiz va AI yozgan savollarni tekshirasiz. Oxirida o'z intervyu rejangizni yozasiz. Shoshilmang: ustoz gapirib bo'lgach Davom ochiladi. Boshlaymiz."
   ]
  ]
 },
 "2": {
  "type": "Lesson",
  "kicker": "1-bosqich · Nega intervyu",
  "title": "Bitta mentor, o'n daqiqa, ikki suhbat: birida yozuv bo'sh, ikkinchisida uchta fakt",
  "seg": [
   [
    "a",
    "Birinchi ekranda bitta savolni ko'rdingiz. Endi <b>bir odam bilan ikki butun suhbat</b>",
    "Birinchi ekranda bitta savolning farqini ko'rdingiz. Endi bir mentor bilan ikkita butun suhbatni solishtiramiz. Ikkalasi ham o'n daqiqa, ikkalasida ham uchta savol. Farqi faqat savollarda."
   ],
   [
    "b",
    "A suhbat g'oyadan boshlandi: maqtov, va'da va «ha» — <b>yozuvda nol fakt</b>",
    "A suhbatda g'oya darhol aytildi. Keyin uchta savol: yoqdimi, ishlatarmidingiz va kechqurun javob yozish noqulay-a, to'g'rimi. Javoblar: zo'r g'oya, ha ishlatardim, ha noqulay. Mentor juda iliq gapirdi, lekin yozuvga bitta ham fakt tushmadi."
   ],
   [
    "c",
    "B suhbatda g'oya aytilmadi: kecha nima bo'ldi, nima qiyin bo'ldi — <b>yozuvda uchta fakt</b>",
    "B suhbatda g'oya umuman aytilmadi. Savollar uning kechagi kuni haqida: ota-ona oxirgi marta qachon yozdi, eng qiyini nima bo'ldi, nega qiyin edi. Endi javoblarda kun, soat va qilingan ish bor. Yozuvda uchta fakt: kechasi besh-oltita xabar, yarim soat qidiruv, darsga tayyorlanmay qolgan kech."
   ],
   [
    "d",
    "Xulosa: g'oya haqida so'rasangiz — maqtov, <b>hayoti haqida so'rasangiz — fakt</b>",
    "Xulosa: bir odam, bir xil vaqt, lekin natija har xil. G'oya haqida so'rasangiz, odam sizning g'oyangizga javob beradi va maqtaydi. Uning hayoti haqida so'rasangiz, o'zi bilan nima bo'lganini aytadi. Mahsulot uchun faqat ikkinchisi kerak. Bugungi darsning hammasi shu farq haqida."
   ]
  ]
 },
 "3": {
  "type": "Lesson",
  "kicker": "1-bosqich · Nega intervyu",
  "title": "Yopilgan 101 startapning 42 foizida sabab bitta: mahsulot hech kimga kerak bo'lmagan",
  "seg": [
   [
    "a",
    "Nega odam maqtaydi? <b>Xafa qilmaslik uchun</b> — bu rost his, lekin fakt emas",
    "A suhbatda mentor nega maqtadi? Yolg'on gapirmadi. U sizni xafa qilmoqchi emas edi. G'oyani eshitgan odam doim shunday qiladi: do'st ham, hamkasb ham, o'z onangiz ham. Maqtov rost his, lekin u bu odam mahsulotni ishlatishini bildirmaydi."
   ],
   [
    "b",
    "CB Insights <b>101 ta yopilgan startapni</b> tahlil qildi: 42 foizida mahsulot kerak bo'lmagan",
    "Bu qanchalik qimmatga tushadi? Ikki ming o'n to'rtinchi yilda CB Insights kompaniyasi yopilgan bir yuz bitta startapning asoschilari yozgan tahlillarini o'rgandi. Eng ko'p sabab yomon kod yoki kuchsiz jamoa emas edi. Qirq ikki foizida mahsulot hech kimga kerak bo'lmagan."
   ],
   [
    "c",
    "Maqtovga ishonib qurilgan mahsulot <b>haftalab kod yozilgandan keyin</b> bo'sh qoladi",
    "Ular qanday adashgan? Ko'pincha xuddi A suhbatdagidek: g'oyani aytishgan, maqtov eshitishgan va qurishga kirishgan. Kod haftalar oladi. Mahsulot tayyor bo'lgach, maqtagan odamlar uni ishlatmaydi. Intervyu esa o'ttiz daqiqa oladi va buni kod yozilishidan oldin ko'rsatadi."
   ],
   [
    "d",
    "Xulosa: g'oyani <b>kod yozishdan oldin, intervyu bilan</b> tekshiring — bu eng arzon joy",
    "Xulosa: g'oya tekshirilguncha bu faqat taxmin. Uni tekshirishning eng arzon joyi kod yozishdan oldin, intervyu. Lekin intervyu ham faqat to'g'ri savol berilsa ishlaydi. Keyingi ekranda shuning uch qoidasini ko'ramiz."
   ]
  ]
 },
 "4": {
  "type": "Lesson",
  "kicker": "1-bosqich · Nega intervyu",
  "title": "Har savol uch darvozadan o'tadi: kimning hayoti, qaysi zamon, kim gapiryapti",
  "seg": [
   [
    "a",
    "Qoidalar Rob Fitzpatrick'ning <b>«The Mom Test»</b> kitobidan: onangiz ham rostini aytadigan savollar",
    "Qoidalarni Rob Fitzpatrick ikki ming o'n uchinchi yilda yozgan kitobidan olamiz: The Mom Test, ya'ni ona testi. Nomining ma'nosi bunday: savol shunday bo'lsinki, sizni maqtashni yaxshi ko'radigan onangiz ham rostini aytsin. Kitobda uchta qoida bor, rasmda ular uchta darvoza."
   ],
   [
    "b",
    "Birinchi darvoza: savol <b>suhbatdoshning hayoti haqida</b>, g'oyangiz haqida emas",
    "Birinchi darvoza: savol suhbatdoshning hayoti haqida bo'ladi, sizning g'oyangiz haqida emas. G'oya suhbat oxirigacha umuman aytilmaydi. «G'oyam yoqdimi?» bu darvozadan o'tolmaydi va maqtov tokchasiga tushadi."
   ],
   [
    "c",
    "Ikkinchi darvoza: <b>o'tgan zamon</b>, kelajak emas. «Ishlatarmidingiz» — xayol, «oxirgi marta» — fakt",
    "Ikkinchi darvoza: o'tgan zamon, kelajak emas. «Ishlatarmidingiz?» degan savolga odam o'zi haqida xayol qiladi va va'da beradi. «Oxirgi marta qanday bo'lgan?» degan savolga esa bo'lib o'tgan voqeani aytadi."
   ],
   [
    "d",
    "Uchinchi darvoza: <b>u gapiradi, siz tinglaysiz</b>; javob savol ichida turmaydi",
    "Uchinchi darvoza: u gapiradi, siz tinglaysiz. Suhbatning ko'pi uning gapi bo'ladi, sizniki esa qisqa savollar. Savol javobni o'zi aytib qo'ysa, masalan «noqulay-a, to'g'rimi?», odam shunchaki «ha» deydi. Bu ham bo'sh javob."
   ],
   [
    "e",
    "Xulosa: uchala darvozadan o'tgan savolgina <b>yozuvga fakt</b> olib keladi",
    "Xulosa: savolni berishdan oldin uni uch darvozadan o'tkazing: bu uning hayoti haqidami, o'tgan zamondami, javobni o'zi aytmaydimi. Uchalasidan o'tsa, javob yozuvga fakt bo'lib tushadi. Birortasidan o'tolmasa, yoqimli, lekin bo'sh javob olasiz."
   ]
  ]
 },
 "5": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 1",
  "eyebrow": "Tekshiruv · 1 / 4",
  "title": "Savol: «Kechqurun ota-onalarga javob yozish noqulay-a, to'g'rimi?» Qanday javob keladi?",
  "q": "Uch darvozani ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Ekranda bitta savol turibdi: kechqurun ota-onalarga javob yozish noqulay-a, to'g'rimi? Bu savolga mentor qanday javob beradi va nega? Variantni tanlang.",
  "ok": "To'g'ri. Savolning o'zi javobni aytib qo'ydi: noqulay. Mentor shunchaki ha deydi va siz yangi hech narsa bilmaysiz. Ekranda o'sha savolning voqea savoliga aylangani: kecha kechqurun ota-onalardan kelgan xabarlarga qanday javob berdingiz? Demak, javob savol ichida tursa, uchinchi darvozadan o'tolmaydi va «ha» olib keladi.",
  "okShort": "Javob savolda: «noqulay-a, to'g'rimi?» → «Ha». Yangi narsa yo'q.",
  "hint": "Savolning oxiriga qarang: «…to'g'rimi?» Javobni kim aytib qo'ydi?",
  "demak": "Javob savol ichida tursa, odam «ha» deydi — savol uchinchi darvozadan o'tolmaydi.",
  "correct": 1,
  "opts": [
   "Fakt — u kechagi kechqurun bo'lgan voqeani aytib beradi",
   "«Ha, noqulay» — javob savolning o'zida aytib qo'yilgan",
   "Va'da — u kelajakda hisobotdan foydalanishini aytadi",
   "Maqtov — u hisobot yuboradigan g'oyani yaxshi deydi"
  ],
  "wrong": {
   "0": "Fakt uchun «kecha qanday bo'ldi?» deb so'rash kerak; bu savol kechani so'ramayapti.",
   "2": "Savolda kelajak yo'q: «hisobot bo'lsa…» deyilmagan.",
   "3": "G'oya bu savolda aytilmagan; maqtov g'oya haqidagi savolga keladi."
  }
 },
 "6": {
  "type": "Lesson",
  "kicker": "2-bosqich · Bo'sh savol va voqea savoli",
  "title": "To'rtta bo'sh savol to'rt xil bo'sh javob beradi; to'rtta voqea savoli — fakt",
  "seg": [
   [
    "a",
    "Intervyuda uchraydigan <b>to'rtta bo'sh savol</b> bor; har biri o'z bo'sh javobini olib keladi",
    "Bitta bo'sh savolni tekshiruvda ko'rdingiz. Aslida intervyuda bunday savollar to'rtta va ular juda tez-tez beriladi. Ularning har biri o'z bo'sh javobini olib keladi. Bularni bilsangiz, o'zingiz ham bermaysiz va o'quvchingizda ham darhol ko'rasiz."
   ],
   [
    "b",
    "«G'oyam yoqdimi?» — <b>maqtov</b>. «Shunday bot bo'lsa, ishlatarmidingiz?» — <b>va'da</b>",
    "Birinchisi: g'oyam yoqdimi? Javob maqtov bo'ladi, chunki odam xafa qilmaydi. Ikkinchisi: shunday bot bo'lsa, ishlatarmidingiz? Javob va'da bo'ladi, chunki odam kelajakdagi o'zi haqida xayol qiladi. Ikkalasi ham ishlatishini bildirmaydi."
   ],
   [
    "c",
    "«Qancha to'lagan bo'lardingiz?» — <b>taxmin</b>. «…noqulay-a, to'g'rimi?» — <b>«ha»</b>",
    "Uchinchisi: bunga qancha to'lagan bo'lardingiz? Javob taxmin bo'ladi: odam hech qachon to'lamagan narsaga son o'ylab topadi. To'rtinchisi tekshiruvdagi savol: noqulay-a, to'g'rimi? Javob «ha», chunki u savolning ichida."
   ],
   [
    "d",
    "To'rt voqea savoli: oxirgi marta, eng qiyini, <b>hozir qanday hal qilyapsiz</b>, qancha ketdi",
    "Endi to'rtta voqea savoli. Oxirgi marta qanday bo'lganini aytib bering: aniq fakt beradi. Eng qiyini nima bo'ldi: og'riqqa olib boradi. Hozir buni qanday hal qilyapsiz: odam topgan yo'llar sizning haqiqiy raqobatchingiz. Bunga qancha vaqt yoki pul ketdi: og'riqning narxini beradi."
   ],
   [
    "e",
    "Xulosa: bo'sh savolni <b>voqea savoliga aylantiring</b> — g'oya o'rniga uning kechagi kuni",
    "Xulosa: bo'sh savol g'oya, kelajak, narx yoki tayyor javob haqida bo'ladi. Voqea savoli esa uning bo'lib o'tgan kuni haqida. Bo'sh savol xayolingizga kelsa, uni o'tgan zamonga aylantiring: ishlatarmidingiz o'rniga, oxirgi marta qanday qildingiz, deb so'rang."
   ]
  ],
  "items": [
   [
    "«G'oyam sizga yoqdimi?»",
    "maqtov",
    "«Oxirgi marta qanday bo'lganini aytib bering»",
    "aniq fakt"
   ],
   [
    "«Shunday bot bo'lsa, ishlatarmidingiz?»",
    "va'da",
    "«Eng qiyini nima bo'ldi?»",
    "og'riqqa yo'l"
   ],
   [
    "«Bunga qancha to'lagan bo'lardingiz?»",
    "taxmin",
    "«Hozir buni qanday hal qilyapsiz?»",
    "odam topgan yo'llar — raqobatchilar"
   ],
   [
    "«…noqulay-a, to'g'rimi?»",
    "«ha»",
    "«Bunga qancha vaqt yoki pul ketdi?»",
    "og'riqning narxi"
   ]
  ]
 },
 "7": {
  "type": "Lesson",
  "kicker": "2-bosqich · Bo'sh savol va voqea savoli",
  "title": "Besh savol yozuvning besh qatorini to'ldiradi; har intervyuni shu tartibda o'tkazing",
  "seg": [
   [
    "a",
    "Har intervyu uchun <b>tayyor besh savol</b> bor; ular yozuvning besh qatoriga mos",
    "Savollarni har safar yangidan o'ylab topish shart emas. Har intervyu uchun tayyor besh savol bor va ular yozuvning besh qatoriga mos. Mavzu o'zgaradi, savollar qolipi o'zgarmaydi. Hozir ularni bizning mentor bilan bir suhbatda ko'ramiz."
   ],
   [
    "b",
    "Birinchi va ikkinchi: <b>oxirgi marta</b> qanday bo'ldi va eng qiyini nima bo'ldi",
    "Birinchi savol: oxirgi marta bunga qachon duch keldingiz, qanday bo'lganini aytib bering. Mentor kechagi xabarni aytdi. Ikkinchi savol: eng qiyini yoki eng yoqimsizi nima bo'ldi. Mentor: o'sha bolani LMS'dan, ishini esa chatdan qidirdim, dedi."
   ],
   [
    "c",
    "Uchinchi, to'rtinchi, beshinchi: nega qiyin edi, <b>qanday hal qilishga urindi</b>, nimasi to'g'ri kelmadi",
    "Uchinchi savol: nega bu qiyin edi, shu sababli nima bo'ldi. To'rtinchisi: buni qanday hal qilishga urindingiz. Beshinchisi: o'sha yo'lning nimasi to'g'ri kelmadi. Mentor guruh chatiga umumiy xabar yozib ko'rgan, lekin ota-onalar baribir shaxsiyga yozgan."
   ],
   [
    "d",
    "«Odatda» deb emas, <b>«oxirgi marta»</b> deb so'rang: «odatda»ga umumiy gap keladi",
    "Bitta nozik joy bor. Odatda qanday bo'ladi, deb so'rasangiz, odam o'rtacha, chiroyli bir gap aytadi: odatda tez javob beraman. Oxirgi marta qanday bo'ldi, deb so'rasangiz, aniq bir kechani eslaydi. Fakt faqat aniq voqeadan chiqadi."
   ],
   [
    "e",
    "Xulosa: besh savol — tayanch; <b>har javob so'zma-so'z</b> o'z qatoriga yoziladi",
    "Xulosa: besh savol har intervyuning tayanchi. Yozuvda beshta qator bor va har javob o'z qatoriga so'zma-so'z yoziladi. Shu qolipning o'zini AI Startup kursidagi o'quvchilaringiz ham oladi, sinfga tayyorgarlik bosqichida buni ko'ramiz."
   ]
  ]
 },
 "8": {
  "type": "DocCheck",
  "kicker": "Tekshiruv 2",
  "eyebrow": "Tekshiruv · 2 / 4 — qaysi savol bo'sh?",
  "title": "Intervyu rejasidagi besh savoldan bittasi bo'sh. O'sha savolni bosing",
  "lines": [
   "Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi?",
   "O'shanda eng qiyini nima bo'ldi?",
   "Hisobot har juma o'zi borsa, bu sizga yordam berarmidi?",
   "Hozir bunday xabarlarga qanday javob beryapsiz?",
   "O'tgan hafta bunga qancha vaqtingiz ketdi?"
  ],
  "target": 2,
  "fixedNote": "3-satr qizil, chizilgan (M36) → yashil: «Buni yengillashtirish uchun nima qilib ko'rgansiz?»",
  "q": "Besh savolni bildingiz, endi o'zingiz tekshiring. Ikkinchi tekshiruv. Ekranda bir mentor yozgan intervyu rejasi. Beshta savoldan bittasi bo'sh: u o'tgan kun haqida emas, kelajak haqida so'rayapti. O'sha savolni bosing.",
  "ok": "To'g'ri. Uchinchi savol hisobot hali yo'q paytda kelajakni so'rayapti: yordam berarmidi. Javob va'da bo'ladi va ichida g'oya ham aytib qo'yilgan. Ekranda tuzatilgan savol: buni yengillashtirish uchun nima qilib ko'rgansiz? Demak, «…armidi», «…bo'lsa» bilan boshlangan savolni o'tgan zamonga aylantiring.",
  "okShort": "3-savol: «…bo'lsa, yordam berarmidi?» — kelajak va g'oya. Javob — va'da.",
  "hint": "Har savolning fe'liga qarang: qaysi biri bo'lib o'tgan ishni emas, bo'ladigan ishni so'rayapti?",
  "task": "Qoida: savol o'tgan zamonda, suhbatdoshning hayoti haqida bo'ladi va javobni o'zi aytmaydi. Bu rejadagi bitta savol kelajak haqida so'rayapti. <b>O'sha savolni bosing.</b>",
  "wrong": {
   "0": "Bu voqea savoli: oxirgi marta, aniq kun.",
   "1": "Bu voqea savoli: o'sha kunning eng qiyin joyi.",
   "3": "Hozirgi yo'lni so'rayapti — odam topgan yechim, fakt.",
   "4": "O'tgan hafta — o'tgan zamon, javobida son bo'ladi."
  }
 },
 "9": {
  "type": "Lesson",
  "kicker": "3-bosqich · Chuqurroq so'rash",
  "title": "Birinchi javob — sirt; haqiqiy og'riq ko'pincha uchinchi «nega?»dan keyin chiqadi",
  "seg": [
   [
    "a",
    "Besh savol fakt beradi, lekin <b>birinchi fakt ko'pincha sirtqi</b> bo'ladi",
    "Besh savol fakt beradi. Lekin birinchi aytilgan fakt ko'pincha sirtqi bo'ladi: odam eng ko'zga tashlanadigan narsani aytadi. Haqiqiy og'riq ostida turadi. Unga yetish uchun bitta oddiy so'z kerak: nega?"
   ],
   [
    "b",
    "«Ota-onalar kechqurun shaxsiy xabarga yozishadi» — <b>nega bu sizni bezovta qiladi?</b>",
    "Mentor aytdi: ota-onalar kechqurun shaxsiy xabarga yozishadi. Shu yerda to'xtab qolsangiz, og'riq — qaysar ota-onalar, deb o'ylaysiz. Xotirjam so'raysiz: nega bu sizni bezovta qiladi? Mentor: har biriga farzandi haqida javob yig'ishim kerak."
   ],
   [
    "c",
    "«Har biriga javob yig'aman» — <b>xo'sh, keyin-chi?</b> — «Yarim soat chat va LMS'ni varaqlayman»",
    "Yana so'raysiz: xo'sh, keyin nima bo'ladi? Mentor: yarim soat chat va LMS'ni varaqlayman. Uchinchi marta: bu nega muhim? Mentor: kechim kuyadi, ertangi darsga shoshib tayyorlanaman."
   ],
   [
    "d",
    "Xulosa: og'riq — qaysar ota-onalar emas, <b>kuygan kech</b>; mahsulot shuni yechishi kerak",
    "Xulosa: haqiqiy og'riq qaysar ota-onalar emas, kuygan kech va tayyorlanmagan dars. Mahsulot ota-onalarni tinchitishi emas, mentorning kechini qaytarishi kerak. «Nega?»ni xotirjam, uch-besh marta so'rang. Odam o'zini so'roq qilinayotgandek his qilmasin: «Qiziq, nega?» deyish ham bo'ladi."
   ]
  ]
 },
 "10": {
  "type": "Lesson",
  "kicker": "3-bosqich · Chuqurroq so'rash",
  "title": "Uch soniya kuting, so'zma-so'z yozing va to'rt odatdan saqlaning",
  "seg": [
   [
    "a",
    "Savoldan keyin <b>uch soniya gapirmay kuting</b> — odam ko'pincha o'zi davom etadi",
    "«Nega?»dan tashqari yana uchta usul bor. Birinchisi pauza. Odam javob berib to'xtagach, uch soniya gapirmay kuting. Bu noqulay tuyuladi, lekin odam ko'pincha o'zi davom etadi va eng muhim gapni aynan shu yerda aytadi. Yana bir yaxshi gap: batafsilroq aytib bering."
   ],
   [
    "b",
    "Javobni <b>so'zma-so'z</b> yozing: qisqartirib yozsangiz, son ham, oqibat ham yo'qoladi",
    "Ikkinchisi so'zma-so'z yozish. Rasmdagi ikki qatorni solishtiring. Siz qisqa yozdingiz: vaqt yetishmaydi. Mentor esa aytdi: yarim soat ketadi, ertangi darsga tayyorlanmay qoldim. Ikkinchisida son ham, oqibat ham bor. Bu gaplar keyin mahsulot hujjatida va pitchda ishlatiladi."
   ],
   [
    "c",
    "Intervyuni <b>to'rt odat buzadi</b>: gapni tugatish, javobni aytish, bahslashish, «ha»dan tinchlanish",
    "Intervyuni to'rtta odat buzadi. Birinchisi odamning gapini u uchun tugatib qo'yish. Ikkinchisi to'g'ri javobni aytib qo'yish. Uchinchisi bahslashish va g'oyangizni himoya qilish. To'rtinchisi muloyim «ha, qulay ekan»ni eshitib tinchlanish. Muloyim «ha» ko'pincha «yo'q» degani."
   ],
   [
    "d",
    "Xulosa: intervyuda <b>siz so'raysiz, kutasiz va yozasiz</b>; gapirish va ishontirish — uning navbati emas",
    "Xulosa: intervyuda sizning ishingiz uchta: so'rash, kutish va so'zma-so'z yozish. Ishontirish ham, g'oyani himoya qilish ham intervyuga kirmaydi. Endi buni o'zingiz qilib ko'rasiz: keyingi ekranda intervyu trenajyori."
   ]
  ]
 },
 "11": {
  "type": "Trainer",
  "kicker": "Amaliyot 1 / 2",
  "eyebrow": "Hozir o'zingizda · 5–7 daqiqa",
  "title": "Mentor bilan intervyu: har qadamda savolni tanlang, yozuvda beshta fakt yig'ing",
  "lockHint": "Yozuvda beshta fakt bo'lsin",
  "seg": [
   [
    "a",
    "Endi siz intervyu qilasiz: <b>har qadamda uchta savol</b>, ulardan bittasini tanlaysiz",
    "Endi navbat sizga. Siz o'sha mentor bilan intervyu o'tkazasiz. Har qadamda pastda uchta savol bor, bittasini tanlaysiz. Mentor savolingizga qarab javob beradi va javob rasmda qayerga tushganini ko'rasiz."
   ],
   [
    "b",
    "Bo'sh savolga bo'sh javob keladi va <b>qadam o'zgarmaydi</b>; voqea savoli yozuvga fakt qo'shadi",
    "Bo'sh savol tanlasangiz, mentor yoqimli, lekin bo'sh javob beradi, rasm sababini ko'rsatadi va siz boshqa savol tanlaysiz. Voqea savoli tanlasangiz, fakt yozuvga tushadi va keyingi qadam ochiladi. Uchinchi qadamda «nega?» tugmasini ham sinab ko'ring."
   ],
   [
    "c",
    "Yozuvda beshta fakt bo'lmaguncha Davom ochilmaydi. <b>Shoshilmasdan, o'ylab tanlang</b>",
    "Yozuvda beshta fakt bo'lmaguncha Davom ochilmaydi. Oxirida ekranda nechta bo'sh savol berganingiz ham chiqadi, bu baho emas, o'zingiz uchun. Demak, shu amaliyotdan keyin siz bo'sh savolni berishdan oldin taniysiz va intervyuni besh savol bilan oxirigacha olib bora olasiz."
   ]
  ]
 },
 "12": {
  "type": "Lesson",
  "kicker": "4-bosqich · Xato qilib ko'ramiz",
  "title": "Suhbat boshida g'oyani aytsangiz, o'sha besh savolga ham yozuv bo'sh qoladi",
  "seg": [
   [
    "x",
    "Ko'pchilik suhbatni g'oyadan boshlaydi — siz ham shunday qiling: «<b>G'oyani aytish</b>»ni bosing",
    "Trenajyorda yozuvingiz to'ldi. Endi uni ataylab buzamiz va xato o'zi qanday ko'rinishini ko'rasiz. Suhbat boshida g'oyani aytamiz, ko'pchilik aynan shunday boshlaydi. Rasmdagi «G'oyani aytish» tugmasini bosing.",
    "Rasmdagi <b>«G'oyani aytish»</b> tugmasini bosing — g'oya suhbat boshida aytiladi"
   ],
   [
    "a",
    "G'oyani aytdingiz — endi mentor <b>sizning g'oyangizga javob bera boshladi</b>",
    "G'oyani aytdingiz. Endi o'sha savollarni beramiz. Mentor oxirgi xabarni eslash o'rniga: ha, bunday bot juda kerak, menga ham yoqardi, deydi. Eng qiyin joyni so'rasangiz: bot bo'lsa hammasi oson bo'lardi, deydi. U endi o'z kechini emas, sizning g'oyangizni gapiryapti."
   ],
   [
    "b",
    "O'zingiz ham sezmay <b>bo'sh savollarga o'tib ketasiz</b>: yoqdimi, ishlatarmidingiz, qancha to'lardingiz",
    "Yana bir narsa bo'ladi. G'oya aytilgach, siz ham uni muhokama qila boshlaysiz: yoqdimi, ishlatarmidingiz, qancha to'lardingiz, noqulay-a, to'g'rimi. Mentor iliq javob beradi, suhbat yaxshi o'tgandek tuyuladi. Rasmga qarang: to'rt tokcha to'la, yozuvda nol fakt."
   ],
   [
    "c",
    "Sabab bitta: g'oya aytilgach, <b>suhbat uning hayotidan sizning g'oyangizga ko'chdi</b>",
    "Demak, sabab bitta: g'oya aytilgan zahoti suhbat uning hayotidan sizning g'oyangizga ko'chdi. Odam sizni xafa qilmaslik uchun maqtaydi va siz shu maqtovni natija deb ketasiz. Tuzatish keyingi ekranda: shu suhbat yozuvidagi bo'sh savollarni o'zingiz topib, voqea savoliga almashtirasiz."
   ]
  ]
 },
 "13": {
  "type": "FindAll",
  "kicker": "Tekshiruv 3",
  "eyebrow": "Tekshiruv · 3 / 4 — to'rttasini toping",
  "title": "Buzilgan suhbat yozuvida to'rtta bo'sh savol bor. Hammasini toping",
  "lockHint": "To'rtta bo'sh savolni toping",
  "q": "G'oya aytilgan suhbatni endi o'zingiz tuzatasiz. Uchinchi tekshiruv. Ekranda o'sha suhbatning yozuvi: oltita gap. To'rttasi bo'sh savol. Har birini bosing. Topilgan savol voqea savoliga almashadi, mentorning javobi esa faktga aylanadi.",
  "ok": "To'rttasini ham topdingiz. Endi yozuvda to'rtta fakt bor va ularning hammasi o'sha bir mentorning o'sha bir kechasi haqida. Bu safar g'oya aytilmadi. Demak, g'oya intervyuning oxirigacha aytilmaydi, aks holda javoblar maqtov va va'daga aylanadi.",
  "hint": "Har savolni uch darvozadan o'tkazing: g'oya bormi, kelajakmi, javob ichidami?",
  "task": "Qoida: savol suhbatdoshning hayoti haqida, o'tgan zamonda bo'ladi va javobni o'zi aytmaydi. Bu yozuvda to'rtta savol qoidani buzgan. <b>Har birini bosing</b> — u voqea savoliga almashadi.",
  "wrong": {
   "0": "Bu salomlashish, savol emas.",
   "5": "Bu ochiq savol: u o'zi gapiradi, javob savolda yo'q. Intervyu oxirida shunday so'rash yaxshi."
  }
 },
 "16": {
  "type": "Practice",
  "kicker": "Amaliyot 2 / 2",
  "eyebrow": "Hozir o'zingizda · 10–15 daqiqa",
  "title": "O'z og'rig'ingiz uchun besh savolli intervyu rejasi va uchta suhbatdosh",
  "seg": [
   [
    "a",
    "Endi o'z og'rig'ingiz uchun: <b>besh savolli reja va uchta suhbatdosh</b>",
    "Trenajyorda tayyor mavzu bor edi. Endi o'z og'rig'ingiz uchun intervyu rejasini yozasiz. Bu mahsulot kartangizning yangi bo'limi bo'ladi: mavzu, besh savol va uchta suhbatdosh. Bunga o'n-o'n besh daqiqa ketadi."
   ],
   [
    "b",
    "1–2-qadam: <code>mahsulot.md</code> da yangi bo'lim va <b>og'riq mavzusi bir gapda</b>",
    "Birinchi qadamda GitHub'dagi mahsulot reponingizda mahsulot md faylini oching. Ikkinchi qadamda intervyu rejasi bo'limini qo'shing va og'riq mavzusini bir gapda yozing: kim, qachon va nimasi qiyin."
   ],
   [
    "c",
    "3–4-qadam: besh savolni <b>uch darvozadan o'tkazing</b>; isbot — birinchi savolingiz",
    "Uchinchi qadamda besh savolni o'z mavzuingizga moslang va har birini uch darvozadan o'tkazing. To'rtinchisida uchta suhbatdoshni yozing. Isbot maydoniga birinchi savolingizni ko'chiring: unda g'oya ham, kelajak ham bo'lmasin."
   ],
   [
    "d",
    "Qiynalsangiz, <b>«Qiynalyapsizmi?»</b> tugmasini bosing — yechimlar oynasi ochiladi",
    "Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. To'rtala katakcha va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin sizda haqiqiy intervyu uchun tayyor reja bor: besh savol va uchta suhbatdosh."
   ]
  ],
  "steps": [
   {
    "t": "Kartani oching",
    "do": "GitHub'dagi mahsulot reponingizda mahsulot.md faylini oching (kursdagi birinchi darsda yaratilgan; yo'q bo'lsa — yangi repo va shu nomli fayl yarating)",
    "exp": "fayl ochiq"
   },
   {
    "t": "Mavzu",
    "do": "## Intervyu rejasi bo'limini qo'shing; birinchi qatorga og'riq nomzodingizni bir gapda yozing: kim, qachon, nima qiyin",
    "exp": "Mavzu: … qatori"
   },
   {
    "t": "Besh savol",
    "do": "Besh savolni o'z mavzuingizga moslab yozing; har birini uch darvozadan o'tkazing: g'oya yo'q · o'tgan zamon · javob savolda emas",
    "exp": "5 ta savol"
   },
   {
    "t": "Suhbatdoshlar",
    "do": "Og'riq egalaridan uchta odamni yozing (ismsiz ham bo'ladi: «mentor, 3 yil»), har biriga 15–20 daqiqa vaqt so'rang",
    "exp": "3 qator"
   }
  ],
  "proof": {
   "label": "Rejangizdagi birinchi savol",
   "placeholder": "birinchi savolingizni shu yerga ko'chiring"
  },
  "trouble": [
   [
    "Og'riq nomzodi yo'q",
    "Atrofingizdagi bitta takrorlanadigan qiyinchilikni oling: kim, qachon, nimasi qiyin. Kursdagi birinchi darsdagi o'nta muammo ro'yxatidan ham olish mumkin"
   ],
   [
    "Savol baribir kelajakka ketyapti",
    "«Oxirgi marta … qanday bo'ldi?» bilan boshlang, keyin «O'shanda nima qildingiz?»"
   ],
   [
    "Suhbatdosh topilmayapti",
    "Og'riq egasini qidiring: hamkasblar, ota-onalar, o'quvchilar; do'st va oila maqtashga moyil — ular oxirgi chora"
   ],
   [
    "Isbot qabul qilinmayapti",
    "Ekrandagi izohni o'qing: qaysi so'z bo'sh savol belgisi ekanini aytadi"
   ]
  ]
 },
 "17": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "eyebrow": "7-Modul 8-dars · 9-Modul 2-dars · 11-Modul 3-dars",
  "title": "Uch o'quvchi darsi: intervyu bir qadamdan boshlanib, o'n odamgacha o'sadi",
  "seg": [
   [
    "a",
    "7-Modul, 8-dars: o'quvchi <b>botini ishlatgan odamdan</b> bo'lib o'tgan ishni so'raydi",
    "Endi sinfga tayyorgarlik, ikki ekran. Intervyu o'quvchi darslarida uch marta chiqadi. Birinchisi yettinchi modul, sakkizinchi dars: botingizni ishlatgan odamdan nimani so'raysiz. O'quvchi o'z botini ko'rsatgan odamdan fikrini emas, botda nima qilganini so'raydi va javobni varaqqa yozadi."
   ],
   [
    "b",
    "9-Modul, 2-dars: <b>voqea savoli, bo'sh savol</b> va to'rt qatorli yozuv; uyga besh intervyu",
    "Ikkinchisi to'qqizinchi modul, ikkinchi dars: besh odamdan nimani bilib olasiz. Bu bugungi darsga eng yaqini: voqea savoli va bo'sh savol, to'rt qatorli yozuv, yettinchi ekranda The Mom Test kitobi, o'ninchi ekranda juftlikda intervyu. Uyga besh intervyu va besh yozuv oladi."
   ],
   [
    "c",
    "11-Modul, 3-dars: ikki g'oya, bir xil savollar; oxirida <b>harakat belgisi</b>",
    "Uchinchisi o'n birinchi modul, uchinchi dars: ikki g'oyadan qaysi biri kerak. O'quvchi ikki g'oya bo'yicha bir xil savollar beradi. G'oya faqat intervyu oxirida aytiladi va odam ish bilan qiziqish ko'rsatadimi, qaraladi, masalan sinab ko'rishga kun belgilaydimi. Buni harakat belgisi deyishadi."
   ],
   [
    "d",
    "Xulosa: o'quvchi darsida «og'riq» emas, <b>«muammo»</b>; qolgan so'zlar bugungi bilan bir xil",
    "Xulosa: uchala darsda ham qoida bugungidek, faqat so'zlar biroz boshqa. O'quvchi darsida og'riq emas, muammo deyiladi, fakt emas, voqea. Maqtov, va'da, javob savolda va yozuv bir xil. Sinfda o'quvchi so'zini ishlating."
   ]
  ]
 },
 "18": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "title": "Olti xato va tayyor javoblar — hammasini bugun rasmda ko'rdingiz",
  "seg": [
   [
    "a",
    "Darsda albatta chiqadigan <b>oltita xato</b>; hammasini bugun rasmda ko'rdingiz",
    "Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan oltita xatoni ko'ramiz. Hammasini bugun rasmda ko'rdingiz, shuning uchun qisqa aytaman va har biriga sinfda nima deyishingizni beraman."
   ],
   [
    "b",
    "G'oya boshida, «ishlatarmidingiz», «odatda» — <b>maqtov, va'da va umumiy gap</b>",
    "Birinchi xato: g'oyani boshida aytadi, unga maqtov keladi. Ikkinchisi: ishlatarmidingiz deb so'raydi va «ha»ni natija deb yozadi, bu va'da. Uchinchisi: odatda deb so'raydi va umumiy gap oladi. Uchalasida ham bitta savol bering: oxirgi marta nima bo'ldi?"
   ],
   [
    "c",
    "«…to'g'rimi?», o'z so'zi bilan yozish va <b>do'stdan so'rash</b>",
    "To'rtinchisi: savolni «to'g'rimi?» bilan tugatadi va javobni o'zi aytib qo'yadi. Beshinchisi: javobni o'z so'zi bilan qisqartirib yozadi. Oltinchisi: faqat do'sti va oilasidan so'raydi. Ular xafa qilmaslik uchun maqtashadi, shuning uchun muammoning egasini toping."
   ],
   [
    "d",
    "Xulosa: o'quvchiga javobni aytmang — <b>«qaysi darvozadan o'tolmadi?»</b> deb so'rang",
    "Xulosa va usul bitta: o'quvchi bo'sh savol yozsa, to'g'ri savolni darhol aytmang. Undan so'rang: bu savol qaysi darvozadan o'tolmadi? Ko'pincha o'zi topadi. Pastda o'quvchi savollariga tayyor javoblar bor."
   ]
  ],
  "cards": [
   [
    "1",
    "G'oyani boshida aytadi",
    "1-darvoza → Maqtov",
    "«G'oyani oxirgacha saqlang: avval uning kechagi kuni»"
   ],
   [
    "2",
    "«Ishlatarmidingiz?» deb so'raydi va «ha»ni natija deb yozadi",
    "2-darvoza → Va'da",
    "«Bu va'da, yozuvga tushmaydi. Oxirgi marta nima qildi?»"
   ],
   [
    "3",
    "«Odatda…» deb so'raydi",
    "umumiy gap",
    "«Aniq bitta kunni so'rang: oxirgi marta»"
   ],
   [
    "4",
    "Savolni «…to'g'rimi?» bilan tugatadi",
    "3-darvoza → «Ha»",
    "«Javobni o'zingiz aytdingiz; savolni ochiq qoldiring»"
   ],
   [
    "5",
    "Javobni o'z so'zi bilan qisqartirib yozadi",
    "yozuv qatori",
    "«U aytganidek yozing — son va oqibat yo'qolmasin»"
   ],
   [
    "6",
    "Do'st va oiladan so'raydi",
    "Maqtov tokchasi",
    "«Muammo egasini toping; do'st xafa qilmaslik uchun maqtaydi»"
   ]
  ]
 },
 "19": {
  "type": "Screen27",
  "kicker": "O'z-sinov",
  "title": "Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz",
  "v_intro": "Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: maqtov, voqea savoli, javob savolda, «nega?», g'oyani qachon aytish, so'zma-so'z, AI va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.",
  "v_pass": "Dars o'zlashtirildi. Endi intervyuda birinchi bo'lib uning kechagi kunini so'raysiz va o'quvchilarga ham shu tartibni o'rgatasiz.",
  "v_fail": "Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.",
  "final": [
   {
    "q": "Mentor g'oyangizni eshitib: «Zo'r g'oya, albatta kerak!» dedi. Bundan nima bilinadi?",
    "o": [
     "U mahsulotni ishlatadi — g'oya tasdiqlandi",
     "Uning hayoti haqida hech narsa — bu maqtov",
     "Uning og'rig'i kuchli — shuning uchun maqtadi",
     "Narxni so'rash vaqti keldi — u tayyor"
    ],
    "c": 1,
    "e": "Maqtov rost his, lekin ishlatishini bildirmaydi.",
    "s": 3
   },
   {
    "q": "Qaysi savol fakt olib keladi?",
    "o": [
     "Ota-ona sizga oxirgi marta qachon yozdi va nima bo'ldi?",
     "Shunday bot bo'lsa, uni har kuni ishlatarmidingiz deb o'ylaysizmi?",
     "Odatda ota-onalar sizga kechqurun ko'p yozadimi?",
     "Bunga oyiga qancha to'lashga tayyor bo'lardingiz?"
    ],
    "c": 0,
    "e": "Aniq bitta kun va qilingan ish — fakt.",
    "s": 6
   },
   {
    "q": "«Kechqurun yozish noqulay-a, to'g'rimi?» savolining kamchiligi?",
    "o": [
     "Kelajak haqida so'ralgan — javob faqat va'da bo'ladi",
     "G'oya aytilgan — javob maqtov bo'ladi",
     "Narx so'ralgan — javob taxmin bo'ladi",
     "Javob savolda — odam shunchaki «ha» deydi"
    ],
    "c": 3,
    "e": "Uchinchi darvoza: siz gapirdingiz, u tasdiqladi.",
    "s": 5
   },
   {
    "q": "Birinchi «nega?»ga javob: «Ota-onalar kechqurun yozishadi». Keyin nima qilasiz?",
    "o": [
     "Og'riq topildi deb hisoblab, keyingi mavzuga o'tasiz",
     "G'oyangizni aytib, fikrini so'raysiz",
     "Xotirjam yana «nega?» deb chuqurroq so'raysiz",
     "Ota-onalarni qaysar deb yozuvga yozasiz"
    ],
    "c": 2,
    "e": "Haqiqiy og'riq ko'pincha uchinchi «nega?»da.",
    "s": 9
   },
   {
    "q": "Nega g'oya intervyu oxirigacha aytilmaydi?",
    "o": [
     "Odam g'oyaga javob bera boshlaydi — maqtov keladi",
     "G'oyani suhbatdosh yoki boshqalar o'g'irlab ketishi mumkin",
     "Intervyu vaqti g'oyani aytishga yetmaydi",
     "Odam g'oyani tushunmay, javob bermaydi"
    ],
    "c": 0,
    "e": "G'oya aytilgach suhbat sizning g'oyangizga ko'chadi.",
    "s": 12
   },
   {
    "q": "Mentor: «Yarim soat ketadi, darsga tayyorlanmay qoldim». Yozuvga qanday yozasiz?",
    "o": [
     "«Vaqt yetishmaydi» — qisqa va aniq",
     "«Yarim soat ketadi, darsga tayyorlanmay qoldim»",
     "«Ota-onalar bilan muammo bor» — umumiy",
     "«Mentor charchagan» — sizning o'z xulosangiz, uning gapi emas"
    ],
    "c": 1,
    "e": "So'zma-so'z: son va oqibat saqlanadi.",
    "s": 10
   },
   {
    "q": "AI'dan intervyu savollari so'raysiz. Eng to'g'ri yo'l?",
    "o": [
     "Oddiy gap bilan so'rab, ro'yxatni tekshirmasdan darhol ishlatish",
     "Uch qoidani topshiriqda yozib, baribir har savolni tekshirish",
     "AI'ga emas, faqat kitobga ishonib, o'zingiz yozish",
     "Savollarni AI'ga yozdirib, g'oyani ham ularga qo'shish"
    ],
    "c": 1,
    "e": "AI tez yozadi; tekshirish — sizning ishingiz.",
    "s": 14
   },
   {
    "q": "O'quvchi «Ishlatarmidingiz?» deb so'rab, «ha» javobini natija deb yozdi. Nima deysiz?",
    "o": [
     "«Yaxshi, endi narxini ham so'rang»",
     "«Do'stingizdan ham so'rang, ikki «ha» bo'ladi»",
     "«Javobni yozuvdan o'chiring, intervyu kerak emas»",
     "«Bu va'da; oxirgi marta nima qilganini so'rang»"
    ],
    "c": 3,
    "e": "Va'da yozuvga tushmaydi — voqea savoliga aylantiring.",
    "s": 18
   }
  ]
 },
 "20": {
  "type": "Screen28",
  "kicker": "Yakun",
  "title": "Endi siz bilasiz",
  "alt_a": "Dars oxiriga yetdingiz. Yakuniy sinovdan olti ball kerak edi, yakunlashdan oldin sinovni qayta topshirishni maslahat beraman. Hozir esa bugungi darsni bir qarashda yig'amiz.",
  "seg": [
   [
    "a",
    "<b>Barakalla!</b> Siz darsni yaxshi o'rgandingiz — bugungi darsni bir qarashda yig'amiz",
    "Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha rasm ustida yig'amiz."
   ],
   [
    "b",
    "Mahsulotdan oldin intervyu: <b>maqtov rost his</b>, lekin fakt emas",
    "Birinchi: mahsulotni qurishdan oldin intervyu qilinadi, chunki yopilgan startaplarning eng ko'p sababi — mahsulot hech kimga kerak bo'lmagani. Maqtov rost his, lekin u odam mahsulotni ishlatishini bildirmaydi."
   ],
   [
    "c",
    "Uch darvoza: <b>uning hayoti, o'tgan zamon</b>, javob savolda emas",
    "Ikkinchi: har savol uch darvozadan o'tadi. U suhbatdoshning hayoti haqida, o'tgan zamonda bo'ladi va javobni o'zi aytmaydi."
   ],
   [
    "d",
    "Bo'sh savol — bo'sh javob: <b>maqtov, va'da, taxmin, «ha»</b>",
    "Uchinchi: g'oya haqidagi savolga maqtov, kelajak haqidagisiga va'da, narx haqidagisiga taxmin, javobi ichidagi savolga «ha» keladi. Yozuvga faqat voqea savolining fakti tushadi."
   ],
   [
    "e",
    "Besh savol va <b>«oxirgi marta»</b>, «odatda» emas",
    "To'rtinchi: besh savol har intervyuning tayanchi: oxirgi marta, eng qiyini, nega va nima bo'ldi, qanday hal qilishga urindi, nimasi to'g'ri kelmadi. Odatda deb emas, oxirgi marta deb so'rang."
   ],
   [
    "f",
    "Chuqurroq: <b>«nega?», pauza, so'zma-so'z</b>; AI savollari ham darvozadan o'tadi",
    "Beshinchi: haqiqiy og'riq ko'pincha uchinchi «nega?»dan keyin chiqadi. Uch soniya kuting va so'zma-so'z yozing. AI yozgan savollarni ham uch darvozadan o'tkazing."
   ],
   [
    "g",
    "Sinf: o'quvchi so'zi — <b>«muammo», «voqea»</b>; javobni aytmang",
    "Oltinchi: sinfda o'quvchi so'zlarini ishlating: muammo va voqea. O'quvchi bo'sh savol yozsa, to'g'risini aytmang, qaysi darvozadan o'tolmadi, deb so'rang."
   ],
   [
    "h",
    "<b>Uyga vazifa</b>: uchta haqiqiy intervyu, har biridan uchta so'zma-so'z gap va hukm",
    "Uyga vazifa: o'z rejangiz bo'yicha uchta haqiqiy intervyu o'tkazing, har biri o'n besh-yigirma daqiqa. G'oyani oxirigacha aytmang. Har biridan kamida uchta gapni so'zma-so'z yozing va og'riq haqida xulosa yozing. Mahsulot md fayliga yozib, linkni platformaga qo'ying."
   ],
   [
    "i",
    "<b>Eslatmani oling</b>, keyin «Darsni yakunlash» tugmasini bosing",
    "Pastda bir sahifalik eslatma: uch qoida, bo'sh savollar jadvali, besh savol, «nega?» zanjiri, AI topshirig'i va sinfga tayyorgarlik. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing."
   ]
  ]
 }
};

// ============================================================
//  Darsning rasmi (M51): «Savol → uch darvoza → javob → yozuv». Bitta rasm muqovadan yakungacha; joylashuv,
//  rang va nomlar o'zgarmaydi — faqat holat. Qat'iy quti 760×456, sahna eniga N1Fit bilan moslashadi.
//  Holat (props): q — savol matni; a — javob; kind — 'fakt' | tokcha kaliti | 'umumiy' | null; gates — [0|1|2 → 'ok'|'bad'|undefined];
//  trays — { maqtov: matn, … } (tokchaga tushgan javob); rows — 5 ta matn yoki null; hot — 'row:N' | 'tray:k' (shu qadamda tushgan joy);
//  idea — savol kartasida «g'oya aytildi» belgisi; tag — rasm tepasidagi kichik izoh.
// ============================================================
const CSS_PM = `
.pm-pic{position:absolute;inset:0;font:14px/1.35 ${SANS};color:${T.ink}}
.pm-card{position:absolute;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 14px;box-shadow:0 6px 18px rgba(15,17,21,.06);transition:border-color .35s,background .35s,opacity .35s}
.pm-lbl{font:600 10.5px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${T.ink3};margin:0 0 7px;display:flex;justify-content:space-between;gap:8px}
.pm-q{font-size:15px;font-weight:600;line-height:1.38}
.pm-q.none{color:${T.ink3};font-size:26px;font-weight:700}
.pm-card.pm-ok{border-color:${T.green}}
.pm-card.pm-bad{border-color:${T.accent}}
.pm-card.idea{background:#FFF7F3}
.pm-bub{position:relative;background:#F0F2F5;border-radius:12px;padding:7px 10px;font-size:13.5px;line-height:1.34;animation:mk-up .4s ease both}
.pm-bub.pm-ok{background:#E3F5EC;color:#0B5C40}
.pm-bub.pm-bad{background:#FFF0EB;color:#9A2E12}
.pm-gates{position:absolute;display:grid;gap:7px}
.pm-gate{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:999px;border:1.5px solid ${T.line};background:${T.paper};font-size:12.5px;font-weight:600;color:${T.ink2};white-space:nowrap;transition:all .35s}
.pm-gate b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${T.chip};font:700 11px/1 ${MONO};color:${T.ink2}}
.pm-gate.pm-ok{border-color:${T.green};color:${T.green}}
.pm-gate.pm-ok b{background:${T.green};color:#fff}
.pm-gate.pm-bad{border-color:${T.accent};color:${T.accent};animation:pm-shake .45s ease}
.pm-gate.pm-bad b{background:${T.accent};color:#fff}
.pm-gate.pm-dim{opacity:.45}
@keyframes pm-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.pm-ar{position:absolute;height:2px;background:${T.line}}
.pm-ar::after{content:'';position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:7px solid ${T.line};border-right:0}
.pm-trays{position:absolute;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.pm-tray{background:#EEF0F4;border:1.5px dashed #CDD2DA;border-radius:12px;padding:7px 10px;height:78px;overflow:hidden;transition:all .35s}
.pm-tray .n{font:700 12px/1 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:${T.ink3}}
.pm-tray .v{margin-top:5px;font-size:12px;line-height:1.25;color:${T.ink2};overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.pm-tray.full{background:#FFF0EB;border-style:solid;border-color:#F3B9A6}
.pm-tray.full .n{color:${T.accent}}
.pm-tray.hot{box-shadow:0 0 0 3px rgba(226,69,31,.22);animation:mk-up .35s ease both}
.pm-rec{position:absolute;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;overflow:hidden;box-shadow:0 6px 18px rgba(15,17,21,.06)}
.pm-rec .hd{display:flex;justify-content:space-between;align-items:center;padding:9px 14px;border-bottom:1px solid ${T.line};font:600 11px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:${T.ink3}}
.pm-rec .hd b{font:700 13px/1 ${SANS};letter-spacing:0;text-transform:none;color:${T.ink}}
.pm-rec .hd b.g{color:${T.green}}
.pm-row{display:grid;grid-template-columns:28px 196px minmax(0,1fr);align-items:center;gap:10px;padding:0 14px;height:40px;border-bottom:1px solid #F0F2F5;transition:background .35s}
.pm-row:last-child{border-bottom:0}
.pm-row i{font:700 11px/1 ${MONO};color:${T.ink3};font-style:normal}
.pm-row .k{font-size:12.5px;font-weight:600;color:${T.ink2}}
.pm-row .v{font-size:13px;line-height:1.3;color:${T.ink3};overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.pm-row.on .v{color:${T.ink};font-style:italic}
.pm-row.on i{color:${T.green}}
.pm-row.hot{background:#E3F5EC}
.pm-row.dim{opacity:.4}
.pm-nam{font:600 10px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.yellow};background:#FFF6E0;border:1px solid #F1DDA8;border-radius:999px;padding:3px 8px}
.pm-strip{margin-top:10px;background:${T.code};color:${T.codeInk};border-radius:10px;padding:9px 14px;font:12.5px/1.45 ${MONO};display:flex;gap:8px;flex-wrap:wrap;align-items:baseline}
.pm-strip .l{color:${T.codeDim}}
.pm-strip .g{color:#7EE2B8}
.pm-strip .r{color:#FF9F86}
.pm-act{cursor:pointer;border:2px solid ${T.accent} !important;animation:mk-pulse 1.4s ease infinite}
.pm-act:hover{background:#FFF7F3}
.pm-qs{display:grid;gap:10px;margin-top:12px}
.pm-qbtn{display:flex;gap:12px;align-items:flex-start;text-align:left;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px;font:15px/1.4 ${SANS};color:${T.ink};cursor:pointer;transition:all .25s}
.pm-qbtn:hover:not(:disabled){border-color:${T.ink}}
.pm-qbtn .l{flex:0 0 auto;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:${T.chip};font:700 12px/1 ${MONO};color:${T.ink2}}
.pm-qbtn.pm-ok{border-color:${T.green};background:#E3F5EC}
.pm-qbtn.pm-bad{border-color:${T.accent};background:#FFF0EB}
.pm-qbtn.pm-off{opacity:.45}
.pm-qbtn small{display:block;margin-top:4px;font-size:13px;font-weight:600}
.pm-qbtn.pm-ok small{color:${T.green}}.pm-qbtn.pm-bad small{color:${T.accent}}
.pm-sum{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.pm-sum>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px}
.pm-sum b{display:block;font-size:15px;margin-bottom:4px}
.pm-sum .a b{color:${T.accent}}.pm-sum .b b{color:${T.green}}
.pm-sum span{font-size:13.5px;color:${T.ink2}}
.pm-plan{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:12px}
.pm-plan>div{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 9px;font-size:12px;line-height:1.3;color:${T.ink2};transition:all .35s}
.pm-plan>div b{display:block;font:700 11px/1 ${MONO};color:${T.ink3};margin-bottom:4px}
.pm-plan>div.hl{border-color:${T.accent};color:${T.ink}}.pm-plan>div.hl b{color:${T.accent}}
.pm-plan>div.dim{opacity:.45}
@media (max-height:760px){.pm-strip{margin-top:6px;padding:6px 12px;font-size:12px}.pm-qs{gap:7px;margin-top:8px}.pm-qbtn{padding:9px 12px;font-size:14px}.pm-sum{margin-top:8px}.pm-plan{margin-top:8px}}
`;
function useCssPm() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pm');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pm'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PM) s.textContent = CSS_PM;
  }, []);
}

const GATES = () => [t('Kimning hayoti?', 'Чья жизнь?'), t('Qaysi zamon?', 'Какое время?'), t('Kim gapiryapti?', 'Кто говорит?')];
// Rasm: 760×456
function IntervyuMashina({ q, a, kind, gates = [], trays = {}, rows = [], hot, idea, actQ, onAct, namuna = true, max = 1.15 }) {
  const facts = rows.filter(Boolean).length;
  const cardCls = kind === 'fakt' ? ' pm-ok' : kind ? ' pm-bad' : '';
  return (
    <N1Fit w={760} h={460} max={max}>
      <div className="pm-pic">
        <div className={'pm-card' + cardCls + (idea ? ' idea' : '') + (actQ ? ' pm-act' : '')} style={{ left: 0, top: 0, width: 300, height: 120 }} onClick={actQ ? onAct : undefined} data-act={actQ ? 1 : undefined}>
          <div className="pm-lbl"><span>{t('Savol · siz', 'Вопрос · вы')}</span>{idea ? <span style={{ color: T.accent }}>{t("g'oya aytildi", 'идея сказана')}</span> : null}</div>
          {actQ ? <div className="pm-q" style={{ color: T.accent }}>{actQ}</div> : q ? <div className="pm-q" key={q}>{q}</div> : <div className="pm-q none">?</div>}
        </div>
        <div className="pm-ar" style={{ left: 304, top: 60, width: 20 }} />
        <div className="pm-gates" style={{ left: 330, top: 8, width: 150 }}>
          {GATES().map((g, i) => <div key={i} className={'pm-gate' + (gates[i] ? ' pm-' + gates[i] : '')}><b>{i + 1}</b>{g}</div>)}
        </div>
        <div className="pm-ar" style={{ left: 484, top: 60, width: 18 }} />
        <div className={'pm-card' + (kind === 'fakt' ? ' pm-ok' : '')} style={{ left: 506, top: 0, width: 254, height: 120 }}>
          <div className="pm-lbl"><span>{t('Suhbatdosh', 'Собеседник')}</span><span>{KIM()}</span></div>
          {a ? <div key={a} className={'pm-bub' + (kind === 'fakt' ? ' pm-ok' : kind ? ' pm-bad' : '')}>«{a}»</div> : <div className="pm-bub" style={{ color: T.ink3 }}>…</div>}
        </div>
        <div className="pm-trays" style={{ left: 0, top: 134, width: 760 }}>
          {TRAYS().map((x) => <div key={x.k} className={'pm-tray' + (trays[x.k] ? ' full' : '') + (hot === 'tray:' + x.k ? ' hot' : '')}>
            <div className="n">{x.n}</div>
            <div className="v">{trays[x.k] ? '«' + trays[x.k] + '»' : t("bo'sh javob", 'пустой ответ')}</div>
          </div>)}
        </div>
        <div className="pm-rec" style={{ left: 0, top: 220, width: 760, height: 240 }}>
          <div className="hd"><span>{t('Yozuv · kim: ', 'Запись · кто: ') + KIM()}</span><span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>{namuna ? <span className="pm-nam">{t('namuna gaplar', 'пример реплик')}</span> : null}<b className={facts ? 'g' : ''}>{t('Yozuvda: ', 'В записи: ') + facts + t(' fakt', ' факт.')}</b></span></div>
          {ROWS().map((k, i) => <div key={i} className={'pm-row' + (rows[i] ? ' on' : '') + (hot === 'row:' + i ? ' hot' : '')}>
            <i>{i + 1}</i><span className="k">{k}</span><span className="v">{rows[i] ? '«' + rows[i] + '»' : '—'}</span>
          </div>)}
        </div>
      </div>
    </N1Fit>
  );
}
// Rasm ostidagi qora satr (M51-3): hozirgi savol → javob → qayerga tushdi
function PmStrip({ q, a, to, ok }) {
  if (!q) return null;
  return <div className="pm-strip"><span className="l">{t('Savol:', 'Вопрос:')}</span><span>{q}</span><span className="l">→</span><span className={ok ? 'g' : 'r'}>«{a}»</span><span className="l">→</span><span className={ok ? 'g' : 'r'}>{to}</span></div>;
}
const trayName = (k) => (TRAYS().find((x) => x.k === k) || { n: t('umumiy gap', 'общая фраза') }).n;
// Bo'sh javob → darvozalar holati: to'xtagan darvozagacha ok, o'zi bad
const gatesFor = (kind) => kind === 'fakt' ? ['ok', 'ok', 'ok'] : kind ? [0, 1, 2].map((i) => (i < GATE_OF[kind] ? 'ok' : i === GATE_OF[kind] ? 'bad' : 'dim')) : [];

// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «CustDev — intervyuda haqiqat qanday olinadi» (namuna dars, F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/11-CustDev-mentor-v1.md ([GATE M] kutilmoqda — hozircha sahnalar namunasi)
//  Misol-ip: «Haftalik hisobot» (03-MISOL-IP.md). Suhbatdagi gaplar — NAMUNA (manbadagi sahna), mentorlar javobi kelgach almashadi.
//  Yig'ish: feedback/F-1201-20-pm-mentor-kurs/dev/yig-pm.sh → PmCustDevMentorLesson.jsx
//    (cat parts/01-asos.jsx parts/02-dvigatel.jsx parts/02b-rasm.jsx parts/02p-pm.jsx pm-custdev/parts/ dagi hamma fayl; izohda yulduzcha-slesh yozilmaydi — til-lint uni izoh-blok boshi deb, keyingi qatorlarni ko'rmay qoladi)
// ============================================================
const LESSON_ID = 'mentor-pm-custdev-v1';
const LESSON_TITLE = "CustDev — intervyuda haqiqat qanday olinadi";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";

const sg = (id, key, text, extra = {}) => ({ id, key, text, show: digits(text), ...extra });
// MDT segmenti: [id, kalit-HTML, ovoz, act?] — act bo'lsa segment sahnadagi bosishni kutadi (M52)
const mkS = (n, extras = [], more = {}) => {
  const m = MDT[n];
  return { kicker: m.kicker, eyebrow: m.eyebrow, title: m.title, lockHint: m.lockHint, ...more, segments: m.seg.map(([id, key, text, act], i) => sg(id, key, text, { ...(act ? { act } : {}), ...(extras[i] || {}) })) };
};
DIGITS.unshift(['qirq ikki foiz', '42 %'], ['bir yuz bitta', '101'], ["ikki ming o'n to'rtinchi yilda", '2014-yilda'], ["ikki ming o'n uchinchi yilda", '2013-yilda'],
  ["o'n besh-yigirma", '15–20'], ['besh-oltita', '5–6 ta'], ['uch-besh marta', '3–5 marta'], ['uch soniya', '3 soniya']);
EN_PHRASES.unshift(/The Mom Test/g, /customer development/gi, /How to Talk to Users/g, /CB Insights/g, /no market need/gi);

// Yozuvning besh qatori — besh savol (7-ekran); suhbatdosh — ismsiz mentor
const ROWS = () => [t("Oxirgi marta nima bo'ldi", 'Что было в последний раз'), t('Eng qiyini', 'Самое трудное'), t("Nega qiyin, nima bo'ldi", 'Почему трудно, что случилось'), t('Qanday hal qilishga urindi', 'Как пытался решить'), t("Nimasi to'g'ri kelmadi", 'Что не подошло')];
const KIM = () => t('mentor, 2 yil', 'ментор, 2 года');
// NAMUNA (03-MISOL-IP.md 4-bo'lim): voqea savollari va javoblari — har biri yozuvning o'z qatoriga
const VQ = () => [
  { q: t("Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi?", 'Когда родитель в последний раз писал вам в личку? Что было в тот день?'), a: t("Kecha, soat to'qqizda. Bir ona o'g'li uy vazifasini topshirganmi, deb so'radi.", 'Вчера, в девять вечера. Одна мама спросила, сдал ли сын домашку.') },
  { q: t("O'shanda eng qiyini nima bo'ldi?", 'Что тогда было самым трудным?'), a: t("LMS'ni ochib, o'sha bolani guruhdan qidirdim, keyin chatdan uning ishini topdim.", 'Открыл LMS, искал этого ученика в группе, потом нашёл его работу в чате.') },
  { q: t("Nega bu qiyin edi? Shu sababli nima bo'ldi?", 'Почему это было трудно? Что из-за этого случилось?'), a: t("Kechasi bitta emas, besh-oltita ota-ona yozadi. Yarim soat ketadi, ertangi darsga tayyorlanmay qoldim.", 'Вечером пишут не один, а пять-шесть родителей. Уходит полчаса, к завтрашнему уроку не подготовился.') },
  { q: t("Buni yengillashtirish uchun nima qilib ko'rgansiz?", 'Что вы пробовали, чтобы стало легче?'), a: t("Guruh chatiga juma kuni umumiy xabar yozib ko'rdim.", 'Пробовал в пятницу писать общее сообщение в чат группы.') },
  { q: t("O'sha usulning nimasi to'g'ri kelmadi?", 'Что в этом способе не подошло?'), a: t("Ota-ona umumiy xabarni emas, o'z farzandini so'raydi. Baribir shaxsiyga yozishdi.", 'Родитель спрашивает не общее, а про своего ребёнка. Всё равно писали в личку.') },
];
// Bo'sh savollarning to'rt turi → to'rt tokcha (6-ekran); darvoza: qaysi qoida buzildi
const TRAYS = () => [
  { k: 'maqtov', n: t('Maqtov', 'Похвала'), g: 0 },
  { k: 'vada', n: t("Va'da", 'Обещание'), g: 1 },
  { k: 'taxmin', n: t('Taxmin', 'Догадка'), g: 1 },
  { k: 'ha', n: t('«Ha»', '«Да»'), g: 2 },
];
const BQ = () => ({
  maqtov: { q: t("Ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi?", 'Хочу сделать бота, который шлёт родителям отчёт. Вам нравится моя идея?'), a: t("Zo'r g'oya! Albatta kerak.", 'Отличная идея! Точно нужна.') },
  vada: { q: t("Shunday bot bo'lsa, ishlatarmidingiz?", 'Если будет такой бот, пользовались бы?'), a: t('Ha, ishlatardim.', 'Да, пользовался бы.') },
  taxmin: { q: t("Bunga oyiga qancha to'lagan bo'lardingiz?", 'Сколько бы вы платили за это в месяц?'), a: t("Bilmadim… yigirma ming bo'lsa ham mayli.", 'Не знаю… пусть даже двадцать тысяч.') },
  ha: { q: t("Kechqurun ota-onalarga javob yozish noqulay-a, to'g'rimi?", 'Отвечать родителям по вечерам неудобно, правда?'), a: t('Ha, noqulay.', 'Да, неудобно.') },
});
// Darvozalar: qaysi tokcha qaysi darvozada to'xtaydi
const GATE_OF = { maqtov: 0, vada: 1, taxmin: 1, ha: 2, umumiy: 1 };

// ============================================================
//  1 · Kirish — qaysi savoldan boshlaysiz (act: uchta savoldan biri bosiladi, to'g'ri javobsiz tanlov)
// ============================================================
const PLAN1 = () => [t('Nega intervyu', 'Зачем интервью'), t("Bo'sh savol va voqea savoli", 'Пустой вопрос и вопрос о событии'), t("Chuqurroq so'rash", 'Спрашивать глубже'), t("Xato qilib ko'ramiz", 'Ошибаемся нарочно'), t('AI yozgan savollar', 'Вопросы от AI'), t('O\'z intervyu rejangiz', 'Ваш план интервью'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const FIRST3 = () => { const b = BQ(); return [{ ...b.maqtov, kind: 'maqtov' }, { ...b.vada, kind: 'vada' }, { q: t('Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi?', 'Когда родитель в последний раз писал вам в личку?'), a: VQ()[0].a, kind: 'fakt' }]; };
const S1 = mkS(1);
function Screen1(p) {
  return <Lesson p={p} S={S1} below={(b) => {
    const F = FIRST3(), pick = b.guess && b.guess.b;
    if (b.beat < 1) return null;
    const res = b.beat >= 2 || p.review;
    return <div className="pm-qs">
      {F.map((x, i) => {
        const cls = 'pm-qbtn' + (res ? (x.kind === 'fakt' ? ' pm-ok' : ' pm-bad') : '') + (!res && pick != null && pick !== i ? ' pm-off' : '');
        return <button key={i} className={cls} disabled={res || pick != null} onClick={() => b.answerAsk('b', i)}><span className="l">{'ABC'[i]}</span><span>{x.q}{res ? <small>{x.kind === 'fakt' ? t('→ fakt, yozuvga tushdi', '→ факт, попал в запись') : '→ ' + trayName(x.kind)}{pick === i ? t(' · sizning tanlovingiz', ' · ваш выбор') : ''}</small> : null}</span></button>;
      })}
    </div>;
  }} scene={(b) => {
    const F = FIRST3(), pick = b.guess && b.guess.b;
    const res = b.beat >= 2 || p.review;
    const cur = res ? F[2] : pick != null ? F[pick] : null;
    return <>
      <IntervyuMashina q={cur ? cur.q : null} a={res ? cur.a : null} kind={res ? 'fakt' : null} gates={res ? gatesFor('fakt') : []}
        trays={res ? { maqtov: F[0].a, vada: F[1].a } : {}} rows={res ? [F[2].a] : []} hot={res ? 'row:0' : null} />
      {res && b.beat < 3 ? <PmStrip q={F[2].q} a={F[2].a} to={t('yozuv · 1-qator', 'запись · строка 1')} ok /> : null}
      {b.beat >= 3 ? <div className="pm-plan">{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Bitta odam, ikki suhbat (M39): A — g'oya bilan (yozuv bo'sh), B — voqea savollari (3 fakt)
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const B = BQ(), V = VQ();
    const A = beat === 1;
    const st = beat === 0 ? {} : A
      ? { q: B.ha.q, a: B.ha.a, kind: 'ha', gates: gatesFor('ha'), trays: { maqtov: B.maqtov.a, vada: B.vada.a, ha: B.ha.a }, rows: [], idea: true, hot: 'tray:ha' }
      : { q: V[2].q, a: V[2].a, kind: 'fakt', gates: gatesFor('fakt'), trays: {}, rows: [V[0].a, V[1].a, V[2].a], hot: 'row:2' };
    return <>
      <div className="mk-tag" style={{ margin: '0 0 8px' }}>{beat === 0 ? t("Bir mentor · o'n daqiqa · uchta savol", 'Один ментор · десять минут · три вопроса') : A ? t("A suhbat — g'oya boshida aytildi", 'Разговор A — идея сказана в начале') : t("B suhbat — g'oya aytilmadi", 'Разговор B — идея не прозвучала')}</div>
      <IntervyuMashina {...st} max={0.95} />
      {beat >= 3 ? <div className="pm-sum">
        <div className="a"><b>{t('A suhbat: yozuvda 0 fakt', 'Разговор A: в записи 0 фактов')}</b><span>{t("maqtov, va'da va «ha» — iliq, lekin bo'sh", 'похвала, обещание и «да» — тепло, но пусто')}</span></div>
        <div className="b"><b>{t('B suhbat: yozuvda 3 fakt', 'Разговор B: в записи 3 факта')}</b><span>{t("5–6 ta xabar · yarim soat qidiruv · tayyorlanmagan dars", '5–6 сообщений · полчаса поиска · неподготовленный урок')}</span></div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Uch qoida — uch darvoza: har segmentda bitta misol savol darvozalardan o'tadi
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const B = BQ(), V = VQ();
    const steps = [null, ['maqtov', B.maqtov], ['vada', B.vada], ['ha', B.ha], ['fakt', V[0]]];
    const cur = steps[Math.min(beat, 4)];
    const trays = {}; if (beat >= 1) trays.maqtov = B.maqtov.a; if (beat >= 2) trays.vada = B.vada.a; if (beat >= 3) trays.ha = B.ha.a;
    return <>
      <IntervyuMashina q={cur ? cur[1].q : null} a={cur ? cur[1].a : null} kind={cur ? cur[0] : null} gates={cur ? gatesFor(cur[0]) : []}
        trays={trays} rows={beat >= 4 ? [V[0].a] : []} hot={cur ? (cur[0] === 'fakt' ? 'row:0' : 'tray:' + cur[0]) : null} />
      {cur ? <PmStrip q={cur[1].q} a={cur[1].a} to={cur[0] === 'fakt' ? t('yozuv · fakt', 'запись · факт') : trayName(cur[0]) + t(' — yozuvga tushmaydi', ' — в запись не попадает')} ok={cur[0] === 'fakt'} /> : null}
    </>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — «…noqulay-a, to'g'rimi?» (M42: material savoldan oldin, isbot javobdan keyin)
// ============================================================
function Screen5(p) {
  const m = MDT[5], B = BQ();
  const FIX = t('Kecha kechqurun ota-onalardan kelgan xabarlarga qanday javob berdingiz?', 'Как вы вчера вечером отвечали на сообщения от родителей?');
  const above = <div className="pmx-doc" style={{ padding: '14px 18px', flex: '0 0 auto' }}><div className="pm-lbl"><span>{t('Savol · siz', 'Вопрос · вы')}</span></div><div className="pm-q" style={{ fontSize: 17 }}>{B.ha.q}</div><div className="pm-bub" style={{ marginTop: 10, color: T.ink3 }}>{t('Suhbatdosh: … ?', 'Собеседник: … ?')}</div></div>;
  const after = <div>
    <div className="mk-tag" style={{ color: T.green, margin: 0 }}>{t("Tuzatildi: voqea savoli — yozuvga fakt tushdi", 'Исправлено: вопрос о событии — в запись попал факт')}</div>
    {/* 02.12 05:35: mashina 0,78 da 7,8 px edi (MAYDA) — yuqoridagi savol kartasi uslubida: tuzatilgan savol va yozuvga tushgan fakt */}
    <div className="pmx-doc" style={{ padding: '14px 18px', marginTop: 8, borderColor: T.green }}><div className="pm-lbl"><span>{t('Savol · siz', 'Вопрос · вы')}</span></div><div className="pm-q" style={{ fontSize: 17 }}>{FIX}</div>
      <div className="pm-bub" style={{ marginTop: 10 }}>{t('Suhbatdosh', 'Собеседник')}: «{VQ()[0].a}»</div>
      <div style={{ marginTop: 10, fontSize: 14, color: T.green, fontWeight: 700 }}>{t('Yozuvga tushdi: 1 fakt — kun, soat va qilingan ish', 'В запись попал 1 факт — день, время и сделанное дело')}</div></div>
  </div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  8 · Tekshiruv 2 — rejadagi bo'sh savol (DocCheck: oq varaq, satr bosiladi, tuzatish M2/M36)
// ============================================================
const PLAN8 = () => [
  t("Ota-ona sizga oxirgi marta qachon shaxsiy xabar yozdi? O'sha kuni nima bo'ldi?", 'Когда родитель в последний раз писал вам в личку? Что было в тот день?'),
  t("O'shanda eng qiyini nima bo'ldi?", 'Что тогда было самым трудным?'),
  t('Hisobot har juma o\'zi borsa, bu sizga yordam berarmidi?', 'Если бы отчёт сам уходил каждую пятницу, это бы вам помогло?'),
  t('Hozir bunday xabarlarga qanday javob beryapsiz?', 'Как вы сейчас отвечаете на такие сообщения?'),
  t("O'tgan hafta bunga qancha vaqtingiz ketdi?", 'Сколько времени у вас на это ушло на прошлой неделе?'),
];
function Screen8(p) {
  const m = MDT[8];
  return <DocCheck {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} head={t('Intervyu rejasi', 'План интервью')} headTag={t('mavzu: ota-onalarning shaxsiy xabarlari', 'тема: личные сообщения родителей')}
    lines={PLAN8().map((tx) => ({ tx }))} target={2} fixed={t("Buni yengillashtirish uchun nima qilib ko'rgansiz?", 'Что вы пробовали, чтобы стало легче?')} wrong={m.wrong || {}} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  11 · Amaliyot 1 — intervyu trenajyori: 5 qadam × 3 savol; bo'sh savol → tokcha, voqea savoli → yozuv
// ============================================================
const TRAIN = () => { const V = VQ(); return [
  [{ k: 'maqtov', q: t("Ota-onalarga hisobot yuboradigan bot qilmoqchiman. G'oyam sizga yoqdimi?", 'Хочу сделать бота с отчётами родителям. Вам нравится идея?'), a: t("Zo'r g'oya! Albatta kerak.", 'Отличная идея! Точно нужна.') }, { k: 'fakt', ...V[0] }, { k: 'umumiy', q: t('Odatda ota-onalar sizga ko\'p yozishadimi?', 'Обычно родители вам много пишут?'), a: t('Ha, odatda ko\'p yozishadi.', 'Да, обычно пишут много.') }],
  [{ k: 'vada', q: t("Shunday bot bo'lsa, ishlatarmidingiz?", 'Если будет такой бот, пользовались бы?'), a: t('Ha, ishlatardim.', 'Да, пользовался бы.') }, { k: 'ha', q: t("Bunday xabarlar charchatadi, to'g'rimi?", 'Такие сообщения утомляют, правда?'), a: t('Ha, charchatadi.', 'Да, утомляют.') }, { k: 'fakt', ...V[1] }],
  [{ k: 'fakt', ...V[2] }, { k: 'taxmin', q: t("Bunga oyiga qancha to'lagan bo'lardingiz?", 'Сколько бы вы платили за это в месяц?'), a: t("Bilmadim… yigirma ming bo'lsa ham mayli.", 'Не знаю… пусть даже двадцать тысяч.') }, { k: 'ha', q: t('Ota-onalar juda talabchan-a?', 'Родители очень требовательные, да?'), a: t("Ha, ba'zilari.", 'Да, некоторые.') }],
  [{ k: 'vada', q: t("Hisobot o'zi borsa, vaqtingiz tejalarmidi?", 'Если отчёт будет уходить сам, вы бы сэкономили время?'), a: t('Ha, albatta tejalardi.', 'Да, конечно сэкономил бы.') }, { k: 'fakt', ...V[3] }, { k: 'ha', q: t("Guruh chatiga yozish yaxshi yo'l-a, to'g'rimi?", 'Писать в чат группы — хороший способ, правда?'), a: t('Ha, yaxshi.', 'Да, хороший.') }],
  [{ k: 'vada', q: t("Kelajakda boshqa usul sinab ko'rarmidingiz?", 'В будущем попробовали бы другой способ?'), a: t("Ha, sinab ko'rardim.", 'Да, попробовал бы.') }, { k: 'maqtov', q: t('Botni qanday rangda qilsam yoqadi?', 'В каком цвете сделать бота, чтобы вам понравилось?'), a: t("Ko'k rang chiroyli bo'ladi.", 'Синий будет красиво.') }, { k: 'fakt', ...V[4] }],
]; };
const WHY11 = () => ({ maqtov: t("G'oya aytildi — javob maqtov. Boshqa savolni tanlang.", 'Названа идея — ответ похвала. Выберите другой вопрос.'), vada: t("Kelajak haqida — javob va'da. Boshqa savolni tanlang.", 'О будущем — ответ обещание. Выберите другой вопрос.'), taxmin: t('Narx haqida — javob taxmin. Boshqa savolni tanlang.', 'О цене — ответ догадка. Выберите другой вопрос.'), ha: t("Javob savolda — u shunchaki «ha» dedi. Boshqa savolni tanlang.", 'Ответ в вопросе — он просто сказал «да». Выберите другой вопрос.'), umumiy: t("«Odatda» — umumiy gap, aniq kun yo'q. Boshqa savolni tanlang.", '«Обычно» — общая фраза, нет конкретного дня. Выберите другой вопрос.') });
const NEGA11 = () => ({ q: t('Nega bu muhim?', 'Почему это важно?'), a: t('Kechim kuyadi — ertangi darsga shoshib tayyorlanaman.', 'Вечер сгорает — к завтрашнему уроку готовлюсь впопыхах.') });
const S11 = mkS(11);
function Screen11(p) {
  const done0 = !!(p.stored && p.stored.done) || p.review;
  const [st, setSt] = useState(() => done0 ? { step: 5, rows: VQ().map((x) => x.a), trays: {}, last: null, empties: p.stored ? p.stored.empties || 0 : 0, nega: false, tried: [] } : { step: 0, rows: [], trays: {}, last: null, empties: 0, nega: false, tried: [] });
  const sfx = useSfx();
  const steps = TRAIN();
  const choose = (o) => {
    if (st.step >= 5) return;
    if (o.k === 'fakt') {
      const rows = [...st.rows]; rows[st.step] = o.a; sfx.playCorrect();
      const n = { ...st, step: st.step + 1, rows, last: { ...o, row: st.step }, tried: [] };
      setSt(n);
      if (n.step === 5) p.onAnswer({ type: 'practice', done: true, empties: n.empties });
    } else {
      sfx.playWrong();
      setSt({ ...st, trays: o.k === 'umumiy' ? st.trays : { ...st.trays, [o.k]: o.a }, last: { ...o }, empties: st.empties + 1, tried: [...st.tried, o.q] });
    }
  };
  const nega = () => { const rows = [...st.rows]; rows[2] = rows[2] + ' ' + NEGA11().a; setSt({ ...st, rows, nega: true, last: { k: 'fakt', q: NEGA11().q, a: NEGA11().a, row: 2 } }); };
  const L = st.last;
  return <Lesson p={p} S={S11} ready={() => st.step >= 5} below={() => (
    <div style={{ marginTop: 6 }}>
      {st.step < 5 ? <>
        <div className="mk-tag" style={{ margin: '10px 0 0' }}>{t('Qadam ', 'Шаг ') + (st.step + 1) + ' / 5 · ' + t('savolni tanlang', 'выберите вопрос')}</div>
        <div className="pm-qs">{steps[st.step].map((o, i) => {
          const tr = st.tried.includes(o.q);
          return <button key={st.step + ':' + i} className={'pm-qbtn' + (tr ? ' pm-bad' : '')} disabled={tr} onClick={() => choose(o)}><span className="l">{'ABC'[i]}</span><span>{o.q}{tr ? <small>{WHY11()[o.k]}</small> : null}</span></button>;
        })}</div>
        {st.step === 3 && !st.nega ? <button className="mk-btn soft sm" style={{ marginTop: 10 }} onClick={nega}>{t('«Nega?» — chuqurroq so\'rash', '«Почему?» — спросить глубже')}</button> : null}
      </> : <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 12 }}><b>{t('Intervyu tugadi', 'Интервью закончено')}</b><span>{t("Yozuvda 5 fakt. Bo'sh savollar: ", 'В записи 5 фактов. Пустых вопросов: ') + st.empties}</span></div>}
    </div>
  )} scene={() => <>
    <IntervyuMashina q={L ? L.q : null} a={L ? L.a : null} kind={L ? L.k : null} gates={L ? gatesFor(L.k) : []} trays={st.trays} rows={st.rows}
      hot={L ? (L.k === 'fakt' ? 'row:' + L.row : L.k !== 'umumiy' ? 'tray:' + L.k : null) : null} max={1.05} />
    {L ? <PmStrip q={L.q} a={L.a} to={L.k === 'fakt' ? t('yozuv · ', 'запись · ') + (L.row + 1) + t('-qator', '-я строка') : L.k === 'umumiy' ? t("umumiy gap — yozuvga tushmaydi", 'общая фраза — в запись не попадает') : trayName(L.k) + t(' — yozuvga tushmaydi', ' — в запись не попадает')} ok={L.k === 'fakt'} /> : null}
  </>} />;
}

// ============================================================
//  12 · Xato qilib ko'ramiz — g'oyani boshida aytamiz (M52: mentor o'zi bosadi; M3: tuzatish 13-ekranda)
// ============================================================
const S12 = mkS(12);
const IDEA12 = () => t("Men ota-onalarga har juma hisobot yuboradigan bot qilmoqchiman.", 'Я хочу сделать бота, который каждую пятницу отправляет родителям отчёт.');
const BROKE12 = () => ({ maqtov: t('Ha, bunday bot juda kerak, menga ham yoqardi.', 'Да, такой бот очень нужен, мне бы понравился.'), vada: t("Bot bo'lsa, hammasi oson bo'lardi.", 'С ботом всё было бы легко.'), taxmin: t("Yigirma ming bo'lsa ham mayli.", 'Пусть даже двадцать тысяч.'), ha: t('Ha, noqulay.', 'Да, неудобно.') });
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const K = BROKE12();
    if (!hit) return <IntervyuMashina q={null} rows={VQ().map((x) => x.a)} actQ={t("G'oyani aytish ▸", 'Сказать идею ▸')} onAct={() => b.answerAsk('x', 0)} />;
    const trays = b.beat >= 2 ? K : { maqtov: K.maqtov, vada: K.vada };
    return <>
      <IntervyuMashina q={IDEA12()} a={b.beat >= 2 ? K.ha : K.maqtov} kind={b.beat >= 2 ? 'ha' : 'maqtov'} gates={gatesFor(b.beat >= 2 ? 'ha' : 'maqtov')} trays={trays} rows={[]} idea hot={b.beat >= 2 ? 'tray:ha' : 'tray:maqtov'} />
      <PmStrip q={IDEA12()} a={K.maqtov} to={t("Yozuvda: 0 fakt — suhbat g'oyaga ko'chdi", "В записи: 0 фактов — разговор ушёл в идею")} />
    </>;
  }} />;
}

// ============================================================
//  13 · Tekshiruv 3 — buzilgan suhbat yozuvidagi to'rt bo'sh savol (FindAll; har topilgani voqea savoliga almashadi)
// ============================================================
const ITEMS13 = () => { const B = BQ(), V = VQ(), K = BROKE12(); return [
  { who: t('Siz:', 'Вы:'), tx: t('Assalomu alaykum, vaqt ajratganingiz uchun rahmat.', 'Здравствуйте, спасибо, что нашли время.'), bad: false, why: t('Bu salomlashish, savol emas.', 'Это приветствие, а не вопрос.') },
  { who: t('Siz:', 'Вы:'), tx: B.maqtov.q, ans: K.maqtov, bad: true, fix: V[0].q, fixAns: V[0].a },
  { who: t('Siz:', 'Вы:'), tx: B.vada.q, ans: K.vada, bad: true, fix: V[1].q, fixAns: V[1].a },
  { who: t('Siz:', 'Вы:'), tx: t("Kechqurun javob yozish noqulay-a, to'g'rimi?", 'Отвечать вечером неудобно, правда?'), ans: K.ha, bad: true, fix: V[2].q, fixAns: V[2].a },
  { who: t('Siz:', 'Вы:'), tx: B.taxmin.q, ans: K.taxmin, bad: true, fix: V[3].q, fixAns: V[3].a },
  { who: t('Siz:', 'Вы:'), tx: t('Yana nima qo\'shmoqchisiz?', 'Что ещё хотите добавить?'), bad: false, why: t("Bu ochiq savol: u o'zi gapiradi, javob savolda yo'q. Intervyu oxirida shunday so'rash yaxshi.", 'Это открытый вопрос: говорит он сам, ответа в вопросе нет. В конце интервью так спрашивать хорошо.') },
]; };
function Screen13(p) {
  const m = MDT[13];
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('Suhbat yozuvi', 'Запись разговора')} headTag={t("g'oya boshida aytilgan", 'идея сказана в начале')}
    items={ITEMS13()} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  CustDev — qolgan ekranlar (GATE M O'TDI 02.12 01:43): 3, 6, 7, 9, 10, 14–15 (AI — natija kutilmoqda), 16–20.
//  Matn — MDT (MD v1 dan generator); sahna yozuvlari va namuna gaplar — 04-yordam.jsx (VQ, BQ) va shu fayl.
// ============================================================
const CSS_PM2 = `
.pm-dots{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pm-dots i{width:13px;height:13px;border-radius:50%;background:${T.line};transition:background .4s}
.pm-dots i.r{background:${T.accent}}
.pm-dotcap{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-top:10px;font-size:14px;color:${T.ink2}}
.pm-dotcap b{font-size:30px;line-height:1;color:${T.accent};font-weight:800}
.pm-path{display:flex;align-items:stretch;gap:8px;margin-top:12px}
.pm-path>div{flex:1 1 0;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.3;transition:all .35s}
.pm-path>div b{display:block;font-size:14px;margin-bottom:2px}
.pm-path>div span{color:${T.ink3}}
.pm-path>i{align-self:center;color:${T.ink3};font-style:normal}
.pm-path>div.pm-skip{opacity:.35;border-style:dashed}
.pm-path>div.pm-ok{border-color:${T.green};background:#E3F5EC}
.pm-path>div.pm-bad{border-color:${T.accent};background:#FFF0EB}
.pm-pair2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pm-pair2>div{border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4;border:1.5px solid ${T.line};background:${T.paper}}
.pm-pair2 b{display:block;font-size:12px;font-family:${MONO};letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px}
.pm-pair2 .g{border-color:${T.green};background:#E3F5EC}.pm-pair2 .g b{color:${T.green}}
.pm-pair2 .r{border-color:#F3B9A6;background:#FFF0EB}.pm-pair2 .r b{color:${T.accent}}
.pm-tbl2{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:10px;background:${T.paper};border-radius:12px;overflow:hidden}
.pm-tbl2 td,.pm-tbl2 th{padding:7px 10px;border-bottom:1px solid #F0F2F5;text-align:left;vertical-align:top}
.pm-tbl2 th{font:600 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3};padding-top:10px}
.pm-tbl2 tr{transition:opacity .35s}
.pm-tbl2 tr.dim{opacity:.25}
.pm-l6{display:grid;gap:6px;margin-top:4px}
.pm-l6>div{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:6px 10px;font-size:13px;line-height:1.3;transition:opacity .35s}
.pm-l6>div.dim{opacity:.25}
.pm-l6>div>div{display:flex;gap:6px;align-items:baseline;transition:opacity .35s}
.pm-l6 i{font-style:normal;color:${T.ink3}}
.pm-l6 b{font-weight:700;flex:0 0 auto;max-width:48%}
.pm-l6 b.r{color:${T.accent}}
.pm-l6 b.g{color:${T.green}}
.pm-tbl2 .r{color:${T.accent};font-weight:600}.pm-tbl2 .g{color:${T.green};font-weight:600}
.pm-stairs{position:relative;background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 16px 16px}
.pm-stair{display:grid;grid-template-columns:190px minmax(0,1fr);gap:12px;align-items:start;margin-top:12px;transition:opacity .4s}
.pm-stair .w{font:700 12px/1.3 ${MONO};color:${T.ink3};padding-top:9px}
.pm-stair .w em{display:block;font-style:normal;color:${T.accent}}
.pm-stair .bb{background:#F0F2F5;border-radius:12px;padding:10px 14px;font-size:15.5px;line-height:1.4}
.pm-stair.pain .bb{background:#FFF0EB;color:#9A2E12;font-weight:600;box-shadow:0 0 0 2px #F3B9A6}
.pm-stair.surf .bb{text-decoration:line-through;text-decoration-color:${T.ink3};color:${T.ink3}}
.pm-stair.off{opacity:0}
.pm-four{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pm-four>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.4;transition:all .35s}
.pm-four>div b{display:block;font-size:14.5px;margin-bottom:3px;color:${T.accent}}
.pm-four>div span{color:${T.ink3};font-size:12.5px}
.pm-pause{display:flex;align-items:center;gap:12px;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:12px 14px}
.pm-pause .bar{flex:1;height:10px;border-radius:999px;background:${T.line};overflow:hidden}
.pm-pause .bar i{display:block;height:100%;background:${T.green};animation:pm-fill 3s linear both}
@keyframes pm-fill{from{width:0}to{width:100%}}
@media (prefers-reduced-motion:reduce){.pm-pause .bar i{animation:none;width:100%}}
.pm-verbs{display:flex;gap:10px;margin-top:10px}
.pm-verbs>div{flex:1;text-align:center;background:${T.ink};color:#fff;border-radius:12px;padding:12px 8px;font-weight:700;font-size:16px}
.pm-cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.pm-cards3>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.4;transition:all .35s}
.pm-cards3>div.on{border-color:${T.accent};box-shadow:0 6px 18px rgba(226,69,31,.10)}
.pm-cards3>div.dim{opacity:.45}
.pm-cards3 .lv{font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.accent}}
.pm-cards3 h4{margin:6px 0 4px;font-size:15px;line-height:1.3}
.pm-cards3 .n{font-size:12px;color:${T.ink3}}
.pm-cards3 ul{margin:6px 0 0;padding-left:16px;color:${T.ink2}}
.pm-err{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.pm-err>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.35;transition:all .35s}
.pm-err>div.on{border-color:${T.accent}}
.pm-err>div.dim{opacity:.35}
.pm-err b{display:block;font-size:13.5px;margin-bottom:3px}
.pm-err .w{color:${T.ink3};font-size:12px}
.pm-err .s{display:block;margin-top:5px;color:${T.green};font-weight:600}
.pm-qa{margin-top:10px;display:grid;gap:6px}
.pm-qa details{background:${T.paper};border:1px solid ${T.line};border-radius:10px;padding:8px 12px;font-size:13.5px}
.pm-qa summary{cursor:pointer;font-weight:600}
.pm-qa p{margin:6px 0 2px;color:${T.ink2}}
.pm-ai{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pm-ai>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.45}
.pm-ai b{display:block;margin-bottom:6px}
.pm-ai .wait{margin-top:10px;border:1.5px dashed #C9B8F5;background:#F5F0FF;color:#5B2FC4;border-radius:10px;padding:10px 12px;font-weight:600}
@media (max-height:760px){.pm-stair{margin-top:6px}.pm-stair .bb{padding:7px 10px;font-size:13.5px}.pm-cards3>div{padding:10px 12px}.pm-err>div{padding:7px 9px}}
`;
function useCssPm2() {
  useEffect(() => {
    let s = document.getElementById('mk-css-pm2');
    if (!s) { s = document.createElement('style'); s.id = 'mk-css-pm2'; document.head.appendChild(s); }
    if (s.textContent !== CSS_PM2) s.textContent = CSS_PM2;
  }, []);
}

// ============================================================
//  3 · Odam nega maqtaydi — CB Insights 2014: 101 yopilgan startap, 42 % «no market need»
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const B = BQ();
    return <>
      {/* 02.12 05:30: 1-qadamdan mashina 0,62 da 6 px yozuv berardi (MAYDA) — o'rniga o'qiladigan bitta qator */}
      {beat === 0 ? <IntervyuMashina q={B.maqtov.q} a={B.maqtov.a} kind="maqtov" gates={gatesFor('maqtov')} trays={{ maqtov: B.maqtov.a }} rows={[]} idea hot="tray:maqtov" max={0.95} />
        : <div className="mk-light" style={{ padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap', fontSize: 15 }}><b style={{ color: T.ink3, fontSize: 12, fontFamily: MONO, letterSpacing: '.08em' }}>{t('A SUHBAT', 'РАЗГОВОР А')}</b><span>«{B.maqtov.a.replace(/[.]$/, '')}»</span><span style={{ color: T.ink3 }}>→</span><b style={{ color: T.accent }}>{t('maqtov', 'похвала')}</b><span style={{ color: T.ink3 }}>·</span><span>{t('yozuvda 0 fakt', 'в записи 0 фактов')}</span></div>}
      {beat >= 1 ? <div className="mk-light" style={{ padding: '10px 14px', marginTop: 10, animation: 'mk-up .45s ease both' }}>
        <div className="pm-dotcap"><span>{t('CB Insights, 2014: yopilgan 101 startapning asoschilari yozgan tahlillar', 'CB Insights, 2014: разборы 101 закрытого стартапа от их основателей')}</span><b>42 %</b></div>
        <div className="pm-dots">{Array.from({ length: 101 }, (_, i) => <i key={i} className={i < 42 ? 'r' : ''} />)}</div>
        <div style={{ fontSize: 13, color: T.ink2, marginTop: 6 }}>{t("Qizil — eng ko'p sabab: «no market need», mahsulot hech kimga kerak bo'lmagan", 'Красные — самая частая причина: «no market need», продукт никому не был нужен')}</div>
      </div> : null}
      {beat >= 2 ? <div className="pm-path" style={{ animation: 'mk-up .45s ease both' }}>
        <div><b>{t("G'oya", 'Идея')}</b><span>{t('taxmin', 'догадка')}</span></div><i>→</i>
        <div className={beat >= 3 ? 'pm-ok' : 'pm-skip'}><b>{t('Intervyu', 'Интервью')}</b><span>{t('30 daqiqa', '30 минут')}</span></div><i>→</i>
        <div className={beat >= 3 ? '' : 'pm-bad'}><b>{t('Kod', 'Код')}</b><span>{t('haftalar', 'недели')}</span></div><i>→</i>
        <div className={beat >= 3 ? 'pm-ok' : 'pm-bad'}><b>{t('Foydalanuvchi', 'Пользователь')}</b><span>{beat >= 3 ? t('og\'riq tekshirilgan', 'боль проверена') : t('maqtagan, lekin ishlatmaydi', 'хвалил, но не пользуется')}</span></div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  6 · To'rt bo'sh savol va to'rt voqea savoli — rasm + yig'iladigan jadval
// ============================================================
const S6 = mkS(6);
const T6 = () => [
  [BQ().maqtov.q.split('. ').pop(), t('maqtov', 'похвала'), t('Oxirgi marta qanday bo\'lganini aytib bering', 'Расскажите, как было в последний раз'), t('aniq fakt', 'конкретный факт')],
  [BQ().vada.q, t("va'da", 'обещание'), t("Eng qiyini nima bo'ldi?", 'Что было самым трудным?'), t("og'riqqa yo'l", 'путь к боли')],
  [BQ().taxmin.q, t('taxmin', 'догадка'), t('Hozir buni qanday hal qilyapsiz?', 'Как вы решаете это сейчас?'), t('topgan yo\'llari — raqobatchilar', 'обходные пути — конкуренты')],
  [t("…noqulay-a, to'g'rimi?", '…неудобно, правда?'), t('«ha»', '«да»'), t('Bunga qancha vaqt yoki pul ketdi?', 'Сколько времени или денег ушло?'), t("og'riqning narxi", 'цена боли')],
];
function Screen6(p) {
  // 02.12 05:35 (MAYDA: mashina 0,6 da 6 px): MD bo'yicha ro'yxat CHAP ustunda yig'iladi, rasm o'ngda to'liq o'lchamda
  const st6 = (beat) => { const B = BQ(), V = VQ();
    const trays = {}; if (beat >= 1) { trays.maqtov = B.maqtov.a; trays.vada = B.vada.a; } if (beat >= 2) { trays.taxmin = B.taxmin.a; trays.ha = B.ha.a; }
    const cur = beat === 1 ? ['vada', B.vada] : beat === 2 ? ['ha', B.ha] : beat >= 3 ? ['fakt', V[0]] : null;
    return { B, V, trays, cur, shownB: beat >= 2 ? 4 : beat >= 1 ? 2 : 0 }; };
  return <Lesson p={p} S={S6}
    below={(b) => { const { shownB } = st6(b.beat); const beat = b.beat; return <div className="pm-l6">{T6().map((r, i) => <div key={i} className={i < shownB || beat >= 3 ? '' : 'dim'}>
      <div><span>«{r[0]}»</span><i>→</i><b className="r">{r[1]}</b></div>
      <div style={{ opacity: beat >= 3 ? 1 : 0.12 }}><span>«{r[2]}»</span><i>→</i><b className="g">{r[3]}</b></div>
    </div>)}</div>; }}
    scene={({ beat }) => { const { B, V, trays, cur } = st6(beat);
      return <IntervyuMashina q={cur ? cur[1].q : null} a={cur ? cur[1].a : null} kind={cur ? cur[0] : null} gates={cur ? gatesFor(cur[0]) : []} trays={trays} rows={beat >= 3 ? [V[0].a, V[1].a] : []} hot={cur ? (cur[0] === 'fakt' ? 'row:0' : 'tray:' + cur[0]) : null} max={0.95} />; }} />;
}

// ============================================================
//  7 · Besh savol — yozuvning besh qatori; «odatda» va «oxirgi marta»
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => {
    const V = VQ();
    const n = beat === 0 ? 0 : beat === 1 ? 2 : 5;
    const last = n ? V[n - 1] : null;
    return <>
      <IntervyuMashina q={last ? last.q : null} a={last ? last.a : null} kind={last ? 'fakt' : null} gates={last ? gatesFor('fakt') : []} rows={V.slice(0, n).map((x) => x.a)} hot={n ? 'row:' + (n - 1) : null} max={beat === 3 ? 0.88 : 0.95} />
      {beat === 3 ? <div className="pm-pair2" style={{ animation: 'mk-up .45s ease both' }}>
        <div className="r"><b>{t('«Odatda…»', '«Обычно…»')}</b>«{t('Odatda tez javob beraman.', 'Обычно отвечаю быстро.')}» — {t("o'rtacha, chiroyli gap; fakt yo'q", 'средняя, красивая фраза; факта нет')}</div>
        <div className="g"><b>{t('«Oxirgi marta…»', '«В последний раз…»')}</b>«{V[0].a}» — {t('aniq kun va ish', 'конкретный день и дело')}</div>
      </div> : null}
    </>;
  }} />;
}

// ============================================================
//  9 · «Nega?» zanjiri — yozuvning 3-qatori zinapoya bo'lib ochiladi (NAMUNA)
// ============================================================
const S9 = mkS(9);
const NEGA9 = () => [
  [t('Javob', 'Ответ'), '', t('Ota-onalar kechqurun shaxsiy xabarga yozishadi.', 'Родители пишут в личку по вечерам.')],
  [t('1-«nega?»', '1-е «почему?»'), t('Nega bu sizni bezovta qiladi?', 'Почему это вас беспокоит?'), t('Har biriga farzandi haqida javob yig\'ishim kerak.', 'Каждому нужно собрать ответ про его ребёнка.')],
  [t('2-«nega?»', '2-е «почему?»'), t('Xo\'sh, keyin nima bo\'ladi?', 'И что дальше?'), t('Yarim soat chat va LMS\'ni varaqlayman.', 'Полчаса листаю чаты и LMS.')],
  [t('3-«nega?»', '3-е «почему?»'), t('Bu nega muhim?', 'Почему это важно?'), t('Kechim kuyadi — ertangi darsga shoshib tayyorlanaman.', 'Вечер сгорает — к завтрашнему уроку готовлюсь впопыхах.')],
];
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const shown = beat === 0 ? 1 : beat === 1 ? 2 : 4;
    return <div className="pm-stairs">
      <div className="pm-lbl"><span>{t('Yozuv · 3-qator: nega qiyin, nima bo\'ldi', 'Запись · строка 3: почему трудно, что случилось')}</span><span className="pm-nam">{t('namuna suhbat', 'пример разговора')}</span></div>
      {NEGA9().map((r, i) => <div key={i} className={'pm-stair' + (i >= shown ? ' off' : '') + (beat >= 3 && i === 3 ? ' pain' : '') + (beat >= 3 && i === 0 ? ' surf' : '')} style={{ marginLeft: i * 34 }}>
        <div className="w">{r[0]}{r[1] ? <em>«{r[1]}»</em> : null}</div>
        <div className="bb">«{r[2]}»</div>
      </div>)}
      {beat >= 3 ? <div style={{ marginTop: 12, fontSize: 14, color: T.ink2, animation: 'mk-up .45s ease both' }}><b style={{ color: T.accent }}>{t("Haqiqiy og'riq:", 'Настоящая боль:')}</b> {t("kuygan kech va tayyorlanmagan dars — «qaysar ota-onalar» emas", 'сгоревший вечер и неподготовленный урок — не «навязчивые родители»')}</div> : null}
    </div>;
  }} />;
}

// ============================================================
//  10 · Pauza, so'zma-so'z va to'rt odat
// ============================================================
const S10 = mkS(10);
const ODAT10 = () => [
  [t('Gapni tugatib qo\'yish', 'Закончить фразу за него'), t('javobni siz yozib qo\'yasiz', 'ответ пишете вы сами')],
  [t('To\'g\'ri javobni aytish', 'Подсказать «правильный» ответ'), t('3-darvoza: javob savolda', 'ворота 3: ответ в вопросе')],
  [t('Bahslashish, g\'oyani himoya', 'Спорить, защищать идею'), t('u gapirishdan to\'xtaydi', 'он перестаёт говорить')],
  [t('Muloyim «ha»dan tinchlanish', 'Успокоиться от вежливого «да»'), t('«Ha» tokchasi — ko\'pincha «yo\'q»', 'полка «Да» — часто это «нет»')],
];
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => <div style={{ display: 'grid', gap: 10 }}>
    <div className="pm-pause" style={{ opacity: beat === 0 ? 1 : 0.5 }}><b style={{ whiteSpace: 'nowrap' }}>{t('Pauza · 3 soniya', 'Пауза · 3 секунды')}</b><div className="bar"><i key={beat === 0 ? 'p' : 'x'} /></div><span style={{ fontSize: 13, color: T.ink2 }}>{t('u o\'zi davom etadi', 'он продолжит сам')}</span></div>
    {beat >= 1 ? <div className="pm-pair2" style={{ marginTop: 0, opacity: beat === 1 || beat === 3 ? 1 : 0.5, animation: 'mk-up .45s ease both' }}>
      <div className="r"><b>{t('Siz yozgansiz', 'Вы записали')}</b>«{t('Vaqt yetishmaydi.', 'Не хватает времени.')}»</div>
      <div className="g"><b>{t('U aytgan', 'Он сказал')}</b>«{t('Yarim soat ketadi, ertangi darsga tayyorlanmay qoldim.', 'Уходит полчаса, к завтрашнему уроку не подготовился.')}»</div>
    </div> : null}
    {beat >= 2 ? <div className="pm-four" style={{ marginTop: 0, animation: 'mk-up .45s ease both' }}>{ODAT10().map((o, i) => <div key={i} style={{ opacity: beat === 2 ? 1 : 0.55 }}><b>{i + 1}. {o[0]}</b><span>{o[1]}</span></div>)}</div> : null}
    {beat >= 3 ? <div className="pm-verbs">{[t('So\'rash', 'Спросить'), t('Kutish', 'Подождать'), t('So\'zma-so\'z yozish', 'Записать дословно')].map((v) => <div key={v}>{v}</div>)}</div> : null}
  </div>} />;
}

// ============================================================
//  14–15 · AI bloki — Gemini natijasi kelguncha joy (darsga chiqmaydi; generator ⟨AI⟩ da to'xtaydi)
// ============================================================
const P14 = ["Menda g'oya bor: ota-onalarga har hafta farzandi haqida hisobot yuboradigan Telegram bot. Shu g'oyani tekshirish uchun mentorlar bilan intervyu qilmoqchiman. Intervyuga 7 ta savol yozib ber.",
  "CustDev intervyusi uchun savollar yoz. Suhbatdosh — o'quv markazidagi mentor. Mavzu: ota-onalar mentorga shaxsiy xabar yozganda nima bo'ladi. Mening g'oyam — ota-onalarga har hafta farzandi haqida hisobot yuboradigan bot, lekin intervyuda uni tekshirmoqchiman. Uch qoidaga amal qil: 1. Suhbatdoshning hayoti haqida so'ra, g'oyamni aytma va g'oya haqida fikr so'rama. 2. Faqat bo'lib o'tgan voqealar haqida so'ra: kelajak haqida, «…bo'larmidi», «…ishlatarmidingiz» kabi savol yo'q. 3. Savol javobni o'zi aytib qo'ymasin («noqulay-a, to'g'rimi?» kabi emas). 7 ta savol yoz."];
function ScreenAiWait(p, n) {
  return <Stage kicker={n === 14 ? t('5-bosqich · AI yozgan savollar', '5-й этап · вопросы от AI') : t('Tekshiruv 4', 'Проверка 4')} idx={p.idx} total={p.total} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady nextDisabled={false}>
    <div className="mk-body">
      <div className="mk-say"><p className="mk-eyebrow">{t('Qurilmoqda', 'В работе')}</p><h2 className="mk-title">{n === 14 ? t("AI yozgan savollar: ikki topshiriq, ikki ro'yxat", 'Вопросы от AI: два задания, два списка') : t("AI ro'yxatidagi bo'sh savol", 'Пустой вопрос в списке AI')}</h2>
        <p className="mk-now">{t("Bu ekran Gemini'ning haqiqiy javobi kelgach quriladi: topshiriqlar tayyor, javobni o'ylab topmaymiz.", 'Этот экран соберём после настоящего ответа Gemini: задания готовы, ответ не выдумываем.')}</p></div>
      <div className="mk-scene top"><div className="pm-ai">{P14.map((x, i) => <div key={i}><b>{i + 1}-{t('topshiriq', 'задание')} · {i ? t('uch qoida bilan', 'с тремя правилами') : t('oddiy gap bilan', 'обычными словами')}</b>{x}<div className="wait">{t('Gemini javobi kutilmoqda', 'Ждём ответ Gemini')}</div></div>)}</div></div>
    </div>
  </Stage>;
}
function Screen14(p) { return ScreenAiWait(p, 14); }
function Screen15(p) { return ScreenAiWait(p, 15); }

// ============================================================
//  16 · Amaliyot 2 — o'z intervyu rejangiz (PmPractice, «Qiynalyapsizmi?»)
// ============================================================
const S16 = mkS(16, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const RE16_PAST = /(oxirgi|o['\u2018\u2019`]tgan|kecha|qachon|bo['\u2018\u2019`]lgan|qildingiz|bo['\u2018\u2019`]ldi)/i;
const RE16_FUT = /(rmidingiz|rmidi|armidi|bo['\u2018\u2019`]lsa|yoqdimi|yoqadimi|to['\u2018\u2019`]lagan bo['\u2018\u2019`]lar|to['\u2018\u2019`]g['\u2018\u2019`]rimi|-a[,?])/i;
const RE16_IDEA = /g['\u2018\u2019`]oya/i;
const PROOF16 = {
  get label() { return t('Rejangizdagi birinchi savol', 'Первый вопрос вашего плана'); },
  get placeholder() { return t('birinchi savolingizni shu yerga ko\'chiring', 'скопируйте сюда ваш первый вопрос'); },
  check: (v) => {
    if (v.length < 25) return t("Savolni to'liq yozing: kim bilan, qachon, nima bo'ldi.", 'Напишите вопрос полностью: с кем, когда, что случилось.');
    if (RE16_FUT.test(v)) return t("Savolda kelajak yoki tayyor javob bor («…armidi», «bo'lsa», «to'g'rimi»). Uni «oxirgi marta … qanday bo'ldi?» bilan boshlang.", 'В вопросе будущее или готовый ответ («…бы», «если», «правда?»). Начните с «в последний раз … как было?».');
    if (RE16_IDEA.test(v)) return t("Savolda g'oya aytilgan. Uni olib tashlang: savol uning hayoti haqida bo'lsin.", 'В вопросе названа идея. Уберите её: вопрос — о его жизни.');
    if (!RE16_PAST.test(v)) return t("Savol bo'lib o'tgan voqeani so'rasin: «oxirgi marta», «kecha», «qachon».", 'Вопрос должен спрашивать о прошедшем: «в последний раз», «вчера», «когда».');
    return true;
  },
};
function ScreenP16(p) {
  const m = MDT[16];
  return <PmPractice p={p} S={S16} steps={m.steps} trouble={m.trouble} proof={PROOF16} />;
}

// ============================================================
//  17 · Sinfga tayyorgarlik: uch o'quvchi darsi
// ============================================================
const S17 = mkS(17);
const L17 = () => [
  { lv: t('7-Modul · 8-dars', '7-й модуль · урок 8'), h: t("Botingizni ishlatgan odamdan nimani so'raysiz?", 'Что спросить у человека, который пользовался вашим ботом?'), n: t('16 ekran · m5-08', '16 экранов · m5-08'), li: [t("fikr emas, botda nima qilganini so'raydi", 'спрашивает не мнение, а что делал в боте'), t('javob varaqqa yoziladi', 'ответ записывается на лист')] },
  { lv: t('9-Modul · 2-dars', '9-й модуль · урок 2'), h: t('Besh odamdan nimani bilib olasiz?', 'Что вы узнаете у пяти человек?'), n: t('16 ekran · m7-02', '16 экранов · m7-02'), li: [t("voqea savoli va bo'sh savol; to'rt qatorli yozuv", 'вопрос о событии и пустой вопрос; запись из четырёх строк'), t("7-ekran — «The Mom Test», 10-ekran — juftlikda intervyu", 'экран 7 — «The Mom Test», экран 10 — интервью в парах'), t('uyga: besh intervyu', 'дома: пять интервью')] },
  { lv: t('11-Modul · 3-dars', '11-й модуль · урок 3'), h: t("Ikki g'oyadan qaysi biri odamlarga kerak?", 'Какая из двух идей нужна людям?'), n: t('16 ekran · m9-03', '16 экранов · m9-03'), li: [t("ikki g'oya, bir xil savollar", 'две идеи, одинаковые вопросы'), t("g'oya oxirida — harakat belgisi", 'идея в конце — знак действия')] },
];
const W17 = () => [[t("og'riq", 'боль'), t('muammo', 'проблема')], [t('fakt', 'факт'), t('voqea', 'событие')], [t("voqea savoli · bo'sh savol · maqtov · va'da · «javob savolda» · yozuv", 'вопрос о событии · пустой вопрос · похвала · обещание · «ответ в вопросе» · запись'), t('xuddi shunday', 'так же')], [t("g'oya oxirigacha aytilmaydi", 'идею не называем до конца'), t("11-Modul 3-dars: g'oya oxirida — harakat belgisi uchun", '11-й модуль, урок 3: идея в конце — ради знака действия')]];
function Screen17(p) {
  return <Lesson p={p} S={S17} scene={({ beat }) => <>
    <div className="pm-cards3">{L17().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 3 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 3 ? <table className="pm-tbl2" style={{ animation: 'mk-up .45s ease both' }}><thead><tr><th>{t('Mentor darsida', 'В уроке ментора')}</th><th>{t("O'quvchi darsida", 'В уроке ученика')}</th></tr></thead><tbody>{W17().map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="g">{r[1]}</td></tr>)}</tbody></table> : null}
  </>} />;
}

// ============================================================
//  18 · O'quvchilar xato qiladigan joylar va savollari
// ============================================================
const S18 = mkS(18);
const E18 = () => [
  [t("G'oyani boshida aytadi", 'Называет идею в начале'), t('1-darvoza → Maqtov', 'ворота 1 → Похвала'), t("G'oyani oxirgacha saqlang: avval uning kechagi kuni", 'Сохраните идею до конца: сначала его вчерашний день')],
  [t("«Ishlatarmidingiz?» va «ha»ni natija deb yozadi", '«Пользовались бы?» и записывает «да» как результат'), t("2-darvoza → Va'da", "ворота 2 → Обещание"), t('Bu va\'da, yozuvga tushmaydi. Oxirgi marta nima qildi?', 'Это обещание, в запись не идёт. Что он сделал в последний раз?')],
  [t('«Odatda…» deb so\'raydi', 'Спрашивает «обычно…»'), t('umumiy gap', 'общая фраза'), t('Aniq bitta kunni so\'rang: oxirgi marta', 'Спросите про один конкретный день: в последний раз')],
  [t('Savolni «…to\'g\'rimi?» bilan tugatadi', 'Заканчивает вопрос «…правда?»'), t('3-darvoza → «Ha»', 'ворота 3 → «Да»'), t('Javobni o\'zingiz aytdingiz; savolni ochiq qoldiring', 'Ответ вы сказали сами; оставьте вопрос открытым')],
  [t("Javobni o'z so'zi bilan qisqartiradi", 'Сокращает ответ своими словами'), t('yozuv qatori', 'строка записи'), t('U aytganidek yozing — son va oqibat yo\'qolmasin', 'Пишите, как он сказал, — чтобы не пропали цифры и последствия')],
  [t("Do'st va oiladan so'raydi", 'Спрашивает друзей и семью'), t('Maqtov tokchasi', 'полка Похвала'), t("Muammo egasini toping; do'st xafa qilmaslik uchun maqtaydi", 'Найдите владельца проблемы; друг хвалит, чтобы не обидеть')],
];
const QA18 = () => [
  [t("«Do'stim zo'r g'oya dedi-ku!»", '«Друг же сказал — отличная идея!»'), t("Bu rost his, lekin u ishlatishini bildirmaydi. Undan oxirgi marta shu muammoga qachon duch kelganini so'rang.", 'Это искреннее чувство, но оно не значит, что он будет пользоваться. Спросите, когда он в последний раз сталкивался с этой проблемой.')],
  [t("«G'oyani umuman aytmaymizmi?»", '«Идею вообще не говорим?»'), t("Aytamiz, intervyu oxirida. 11-Modul 3-darsda shu joyda harakat belgisini qidirasiz: odam sinab ko'rishga kun belgilaydimi.", 'Говорим, в конце интервью. В 11-м модуле, уроке 3, именно здесь ищем знак действия: назначит ли человек день, чтобы попробовать.')],
  [t("«Odam yolg'on gapirsa-chi?»", '«А если человек соврёт?»'), t("Bo'lib o'tgan voqea haqida yolg'on gapirish qiyin: kun, soat va qilingan ishni so'rang.", 'О прошедшем событии врать трудно: спросите день, время и что он сделал.')],
  [t('«Nechta intervyu yetadi?»', '«Сколько интервью достаточно?»'), t("Bitta gap — tasodif bo'lishi mumkin; bir xil gap bir necha odamda takrorlansa — belgi. Shuning uchun uyga besh intervyu.", 'Одна фраза может быть случайностью; если одно и то же повторяют несколько человек — это сигнал. Поэтому дома пять интервью.')],
  [t("«AI savol yozib bersa bo'ladimi?»", '«Можно, чтобы AI написал вопросы?»'), t("Bo'ladi. Lekin har savolni uch darvozadan o'tkazing.", 'Можно. Но каждый вопрос проведите через трое ворот.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1, 2] : beat === 2 ? [3, 4, 5] : null;
    return <>
      <div className="pm-err">{E18().map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[0]}</b><span className="w">{e[1]}</span><span className="s">«{e[2]}»</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol (texnik darslardagi yakuniy sinov qolipi; matn MDT[19])
// ============================================================
const FINAL = MDT[19].final;
const SON = ['nol', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz'];
function Screen19(p) {
  const st = p.stored || {};
  const segs = useMemo(() => {
    const sc = (st.res || []).filter((x) => x && x.correct).length;
    const text = !st.showResult ? MDT[19].v_intro : sc >= 6 ? "Natijangiz saqlangan: sakkizdan " + SON[sc] + ". Dars o'zlashtirilgan, Davom bosing." : "Yaxshi, bir xatoyingizni ko'rib chiqdingiz. Qolgan qizil savollarning ekranlariga ham qayting. Tayyor bo'lgach, Sinovni qayta topshirish tugmasini bosing.";
    return p.review ? [] : [{ id: 'intro', text: voice(text), trigger: 'on_mount' }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const audio = useAudio(segs);
  const sfx = useSfx();
  const [i, setI] = useState(st.i || 0);
  const [res, setRes] = useState(st.res || []);
  const [attempt, setAttempt] = useState(st.attempt || 1);
  const [showResult, setShowResult] = useState(!!st.showResult);
  const q = FINAL[i];
  const picked = res[i] ? res[i].picked : null;
  const score = res.filter((x) => x && x.correct).length;
  const finished = res.filter(Boolean).length === FINAL.length;
  const save = (patch) => p.onAnswer({ type: 'final', i, res, attempt, showResult, score, total: FINAL.length, ...patch });
  const pick = (k) => {
    if (picked !== null) return;
    audio.triggerEvent('option_picked');
    const r = [...res]; r[i] = { picked: k, correct: k === q.c }; setRes(r);
    if (k === q.c) sfx.playCorrect(); else sfx.playWrong();
    const sc = r.filter((x) => x && x.correct).length; save({ res: r, score: sc });
    if (r.filter(Boolean).length === FINAL.length) setTimeout(() => audio.pushOneOff(voice(sc >= 6 ? MDT[19].v_pass : MDT[19].v_fail)), 400);
  };
  const next = () => { if (i < FINAL.length - 1) { setI(i + 1); save({ i: i + 1 }); } else { setShowResult(true); save({ showResult: true }); } };
  const retake = () => { setRes([]); setI(0); setShowResult(false); setAttempt(attempt + 1); save({ res: [], i: 0, showResult: false, attempt: attempt + 1, score: 0 }); };
  return (
    <Stage kicker={t("O'z-sinov", 'Самопроверка')} idx={p.idx} total={p.total} audio={audio} onBack={p.onBack} onNext={p.onNext} onRestart={p.onRestart} nextReady={finished && showResult} nextDisabled={!(finished && showResult)} lockHint={!finished ? t('Savollarga javob bering', 'Ответьте на вопросы') : t('Natijani oching', 'Откройте результат')}>
      <div className="mk-body" style={{ gridTemplateColumns: '1fr', maxWidth: 980, width: '100%', margin: '0 auto' }}>
        <div className="mk-say mc" style={{ overflow: 'auto', paddingRight: 4 }}>
          {showResult ? (<>
            <p className="mk-eyebrow">{t("O'z-sinov · natija", 'Самопроверка · результат')}{attempt > 1 ? t(` · ${attempt}-urinish`, ` · попытка ${attempt}`) : ''}</p>
            <h2 className="mk-title mc-q" style={{ fontSize: 'clamp(22px,1.9vw,26px)' }}>{score} / {FINAL.length} — {score >= 6 ? t("dars o'zlashtirildi", 'урок усвоен') : t("yana bir ko'rib chiqing", 'посмотрите ещё раз')}</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {FINAL.map((f, k) => <div key={k} className="mk-card" style={{ display: 'flex', gap: 12, alignItems: 'center', borderColor: res[k] && res[k].correct ? T.green : T.accent }}>
                <span style={{ fontFamily: MONO, fontWeight: 700, color: res[k] && res[k].correct ? T.green : T.accent, minWidth: 22 }}>{res[k] && res[k].correct ? '✓' : '✗'}</span>
                <span style={{ flex: 1, fontSize: 14 }}>{f.q}</span>
                {res[k] && !res[k].correct && p.onGoto && <button className="mk-btn soft sm" onClick={() => p.onGoto(f.s - 1)}>{t(`${f.s}-ekran`, `экран ${f.s}`)}</button>}
              </div>)}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
              {score < 6 && <button className="mk-btn ghost" onClick={retake}>{t('Sinovni qayta topshirish', 'Пройти тест заново')}</button>}
              <span style={{ color: T.ink2, fontSize: 14 }}>{t('Ekranga qaytib «Davom» bossangiz, shu natijaga qaytasiz.', 'Если вернётесь к экрану и нажмёте «Далее», попадёте обратно к этому результату.')}</span>
            </div>
          </>) : (<>
            <p className="mk-eyebrow">{t("O'z-sinov", 'Самопроверка')} · {i + 1} / {FINAL.length} · {t("bitta urinish · to'g'ri:", 'одна попытка · верно:')} {score}</p>
            <h2 className="mk-title mc-q">{q.q}</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {q.o.map((o, k) => { let cls = 'mk-opt'; if (picked !== null) { if (k === q.c) cls += ' ok'; else if (k === picked) cls += ' bad'; else cls += ' off'; } return <button key={k} className={cls} disabled={picked !== null} onClick={() => pick(k)}><span className="l">{String.fromCharCode(65 + k)}</span><span>{o}</span></button>; })}
            </div>
            {picked !== null && <div className="mk-fb" style={{ '--c': picked === q.c ? T.green : T.accent, '--bg': picked === q.c ? '#E3F5EC' : '#FFF0EB' }}><b>{picked === q.c ? t("To'g'ri", 'Верно') : t("Noto'g'ri — to'g'risi yashil", 'Неверно — правильный ответ зелёный')}</b><span>{q.e}</span></div>}
            {picked !== null && <div style={{ marginTop: 14 }}><button className="mk-btn ready" onClick={next}>{i < FINAL.length - 1 ? t('Keyingi savol →', 'Следующий вопрос →') : t("Natijani ko'rish →", 'Посмотреть результат →')}</button></div>}
          </>)}
        </div>
      </div>
    </Stage>
  );
}

// ============================================================
//  20 · Yakun (M13, M14, M30) — rasm ustida 6 band, uyga vazifa, eslatma
// ============================================================
const SUM20 = () => [
  { k: 'b', get h() { return t("Nega intervyu", null); }, t: t("Mahsulotdan oldin intervyu: yopilgan startaplarning eng ko'p sababi — mahsulot kerak bo'lmagan (CB Insights, 2014, 42 %). Maqtov — rost his, lekin fakt emas.", null), pic: { kind: 'maqtov', tray: 'maqtov' } },
  { k: 'c', get h() { return t("Uch darvoza", null); }, t: t("Uch qoida — uch darvoza: uning hayoti, g'oyangiz emas · o'tgan zamon · u gapiradi, javob savolda emas.", null), pic: { kind: 'fakt' } },
  { k: 'd', get h() { return t("Bo'sh savol", null); }, t: t("Bo'sh savol → bo'sh javob: g'oya → maqtov · kelajak → va'da · narx → taxmin · «…to'g'rimi?» → «ha». Voqea savoli → fakt → yozuv.", null), pic: { kind: 'ha', tray: 'ha' } },
  { k: 'e', get h() { return t("Besh savol", null); }, t: t("Besh savol: oxirgi marta · eng qiyini · nega, nima bo'ldi · qanday hal qilishga urindi · nimasi to'g'ri kelmadi. «Odatda» emas — «oxirgi marta».", null), pic: { kind: 'fakt', rows: 5 } },
  { k: 'f', get h() { return t("Chuqurroq", null); }, t: t("Chuqurroq: «nega?» 3–5 marta · uch soniyalik pauza · so'zma-so'z; buzadi: gapni tugatish, javobni aytish, bahslashish, muloyim «ha». AI savollari ham uch darvozadan o'tadi.", null), pic: { kind: 'fakt', rows: 5 } },
  { k: 'g', get h() { return t("Sinf", null); }, t: t("Sinf: 7-Modul 8-dars · 9-Modul 2-dars · 11-Modul 3-dars; o'quvchi so'zi — «muammo», «voqea»; javobni aytmang — «qaysi darvozadan o'tolmadi?»", null), pic: { kind: 'fakt', rows: 5 } },
];
const HW20 = () => [
  [t("3 intervyu, 15–20 daqiqa: besh savol + «nega?»", null), t("og'riq egalari bilan; g'oya oxirigacha aytilmaydi", null)],
  [t("Har intervyudan kamida 3 ta so'zma-so'z gap", null), t('mahsulot.md → ## Intervyular (kim, sana, gaplar)', null)],
  [t('Hukm', null), t("## Hukm: tasdiqlandi · qisman · tasdiqlanmadi + bir gap sabab", null)],
  [t('Topshirish', null), 'git add . && git commit -m "intervyular" && git push → ' + t('repo linki platformadagi uyga vazifaga', null)],
];
const CHEAT20 = `# CustDev — intervyuda haqiqat qanday olinadi (mentor eslatmasi)

## Uch qoida — uch darvoza
1. Suhbatdoshning hayoti haqida, g'oyangiz haqida emas (g'oya intervyu oxirigacha aytilmaydi).
2. O'tgan zamon, kelajak emas («oxirgi marta», «odatda» emas).
3. U gapiradi, siz tinglaysiz — javob savol ichida turmaydi.

## Bo'sh savol → bo'sh javob
| Bo'sh savol | Javob | Voqea savoli o'rniga |
|---|---|---|
| G'oyam sizga yoqdimi? | maqtov | Oxirgi marta qanday bo'lganini aytib bering |
| Shunday bot bo'lsa, ishlatarmidingiz? | va'da | Eng qiyini nima bo'ldi? |
| Bunga qancha to'lagan bo'lardingiz? | taxmin | Hozir buni qanday hal qilyapsiz? |
| …noqulay-a, to'g'rimi? | «ha» | Bunga qancha vaqt yoki pul ketdi? |

## Besh savol (har intervyuning tayanchi)
1. Oxirgi marta bunga qachon duch keldingiz? Qanday bo'lganini aytib bering.
2. Eng qiyini yoki eng yoqimsizi nima bo'ldi?
3. Nega bu qiyin edi? Shu sababli nima bo'ldi?
4. Buni qanday hal qilishga urindingiz?
5. O'sha yo'lning nimasi to'g'ri kelmadi?

## Chuqurroq
- «Nega?» — xotirjam, 3–5 marta; haqiqiy og'riq ko'pincha uchinchisida.
- Pauza 3 soniya — odam o'zi davom etadi. «Batafsilroq aytib bering».
- So'zma-so'z yozing: son va oqibat yo'qolmasin.
- Buzadi: gapni tugatib qo'yish · to'g'ri javobni aytish · bahslashish · muloyim «ha»dan tinchlanish.

## AI'ga topshiriq (qolip)
CustDev intervyusi uchun savollar yoz. Suhbatdosh — … . Mavzu: … . Uch qoidaga amal qil: 1) hayoti haqida so'ra, g'oyamni aytma; 2) faqat bo'lib o'tgan voqealar; 3) savol javobni aytib qo'ymasin. 7 ta savol yoz.
→ Baribir har savolni uch darvozadan o'tkazing.

## Sinfga tayyorgarlik
- 7-Modul 8-dars «Botingizni ishlatgan odamdan nimani so'raysiz?» · 9-Modul 2-dars «Besh odamdan nimani bilib olasiz?» · 11-Modul 3-dars «Ikki g'oyadan qaysi biri odamlarga kerak?»
- O'quvchi so'zi: og'riq → muammo · fakt → voqea.
- Javobni aytmang — «bu savol qaysi darvozadan o'tolmadi?» deb so'rang.

## O'z uyga vazifangiz
3 haqiqiy intervyu (15–20 daq.) · har biridan ≥ 3 so'zma-so'z gap · hukm (tasdiqlandi / qisman / tasdiqlanmadi) · mahsulot.md → GitHub → link platformadagi uyga vazifaga.

## O'qish uchun
Rob Fitzpatrick, «The Mom Test» (2013; ruschasi «Спроси маму») · Y Combinator, «How to Talk to Users» (Eric Migicovsky).
`;
function Screen20(p) {
  const completeLesson = useNextLessonAccess();
  const once = useRef(false);
  useEffect(() => { if (once.current) return; once.current = true; completeLesson().catch(() => {}); }, [completeLesson]);
  const passed = (p.testScore || 0) >= 6;
  const segments = useMemo(() => MDT[20].seg.map(([id, key, text], i) => sg(id, i === 0 && !passed ? t("Dars oxiriga yetdingiz — sinovni <b>qayta topshirishni</b> maslahat beraman", null) : key, i === 0 && !passed ? MDT[20].alt_a : text)), [passed]);
  const b = useBeats(segments, p.review);
  const id = b.seg.id;
  const phase = id === 'h' ? 'hw' : id === 'i' ? 'note' : 'sum';
  const shown = Math.max(0, Math.min(6, b.beat));
  const cur = SUM20()[Math.max(0, shown - 1)];
  const B = BQ(), V = VQ();
  const pic = shown ? cur.pic : { kind: 'fakt', rows: 3 };
  const sheet = CHEAT20;
  const download = () => { try { const bl = new Blob([sheet], { type: 'text/markdown' }); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'custdev-mentor-eslatma.md'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); } catch (e) {} };
  return (
    <Stage kicker={t('Yakun', 'Итог')} idx={p.idx} total={p.total} audio={b.audio} onBack={p.onBack} onNext={p.onFinish} onRestart={p.onRestart} nextReady={b.done} nextDisabled={!b.done} nextLabel={t('Darsni yakunlash', 'Завершить урок')} lockHint={t("Ustoz gapirib bo'lgach ochiladi", 'Откроется, когда учитель договорит')}>
      <div className="mk-body">
        <Say title={passed ? t('Barakalla! Endi siz bilasiz', 'Отлично! Теперь вы знаете') : t('Endi siz bilasiz', 'Теперь вы знаете')} segments={segments} beat={b.beat} audio={b.audio} stepManual={b.stepManual} guess={b.guess} answerAsk={b.answerAsk} review={p.review} />
        <div className="mk-scene top" style={{ overflow: 'auto' }}>
          {phase === 'sum' && (<>
            <IntervyuMashina q={pic.kind === 'fakt' ? V[2].q : pic.kind === 'ha' ? B.ha.q : B.maqtov.q} a={pic.kind === 'fakt' ? V[2].a : pic.kind === 'ha' ? B.ha.a : B.maqtov.a} kind={pic.kind} gates={gatesFor(pic.kind)} trays={pic.tray ? { [pic.tray]: (pic.tray === 'ha' ? B.ha : B.maqtov).a } : {}} rows={V.slice(0, pic.rows || 0).map((x) => x.a)} hot={pic.tray ? 'tray:' + pic.tray : pic.rows ? 'row:' + (pic.rows - 1) : null} max={0.9} />
            <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(6,minmax(0,1fr))' }}>{SUM20().map((it, i) => <div key={it.k} className={i === shown - 1 ? 'hl' : i < shown ? '' : 'dim'}><b>0{i + 1}{i < shown - 1 ? ' ✓' : ''}</b>{it.h}</div>)}</div>
            {shown ? <div key={shown} className="mk-light" style={{ padding: '10px 14px', marginTop: 8, fontSize: 14.5, lineHeight: 1.45, animation: 'mk-up .45s ease both' }}>{cur.t}</div> : null}
          </>)}
          {phase === 'hw' && <div className="mk-light" style={{ padding: 16, animation: 'mk-up .45s ease both' }}>
            <div className="mk-tag" style={{ color: T.accent }}>{t('Uyga vazifa · 1,5–2 soat (intervyular)', 'Домашнее задание · 1,5–2 часа (интервью)')}</div>
            <div style={{ display: 'grid', gap: 8 }}>{HW20().map((h, i) => <div key={i} className="mk-step" style={{ animation: `mk-up .4s ${i * 0.12}s ease both` }}><span style={{ fontFamily: MONO, fontWeight: 700, color: T.accent, minWidth: 20 }}>{i + 1}</span><div className="t"><b style={{ marginBottom: 2 }}>{h[0]}</b><div style={{ fontSize: 14, color: T.ink2 }}>{h[1]}</div></div></div>)}</div>
            <div className="mk-rule" style={{ marginTop: 12 }}><b>{t('Tekshiruvchi qaraydi:', 'Проверяющий смотрит:')}</b>{t(" 3 intervyu · har birida ≥ 3 so'zma-so'z gap · savollarda g'oya va kelajak yo'q · hukm sababi bilan.", null)}</div>
          </div>}
          {phase === 'note' && <div className="mk-light" style={{ padding: 14, animation: 'mk-up .45s ease both' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div className="mk-tag" style={{ margin: 0 }}>{t('Mentor eslatmasi · 1 sahifa', 'Памятка ментора · 1 страница')}</div>
              <div style={{ display: 'flex', gap: 8 }}><CopyBtn text={sheet} /><button className="mk-copy" onClick={download}>{t('yuklab olish (.md)', 'скачать (.md)')}</button></div>
            </div>
            <pre style={{ margin: '10px 0 0', font: `12px/1.5 ${MONO}`, whiteSpace: 'pre-wrap', color: T.ink2, maxHeight: 300, overflow: 'auto' }}>{sheet}</pre>
            <div className="mk-card" style={{ marginTop: 10, borderColor: T.accent }}><h5 style={{ color: T.accent }}>{t('Kursdagi keyingi mentor darsi', 'Следующий урок для менторов')}</h5><div style={{ fontSize: 15, fontWeight: 700 }}>{t('JTBD — odam mahsulotni qaysi ishga yollaydi', 'JTBD — на какую работу человек нанимает продукт')}</div><div style={{ fontSize: 13.5, color: T.ink2 }}>{t("Intervyudagi faktlardan odam mahsulotni qaysi ishga «yollashi»ni topasiz", 'Из фактов интервью найдёте, на какую «работу» человек нанимает продукт')}</div></div>
          </div>}
        </div>
      </div>
    </Stage>
  );
}

// ============================================================
//  Muqova va ildiz. GATE M O'TDI (02.12 01:43): 20 ekran. 14–15 (AI) — Gemini natijasi kelguncha «kutilmoqda» ekrani (darsga chiqmaydi).
// ============================================================
function Cover({ onStart, resume }) {
  return (
    <div className="mk-cover"><div className="card n1-cv">
      <div className="tx">
        <p className="mk-eyebrow">{t(EYEBROW, 'Курс для менторов · Продуктовый менеджмент')}</p>
        <h1>{t(LESSON_TITLE, 'CustDev — как получить правду на интервью')}</h1>
        <p className="af">{t('Bu darsdan keyin siz', 'После этого урока вы')}</p>
        <ul className="ok">
          {t(["intervyuni uch qoida bilan o'tkazasiz va bo'sh savolni berishdan oldin taniysiz", "«nega?» bilan haqiqiy og'riqqa yetasiz va javobni so'zma-so'z yozasiz", "AI yozgan savollarni tekshirasiz va o'quvchilarning intervyu darslarini o'tishga tayyor bo'lasiz"],
            ['проводите интервью по трём правилам и узнаёте пустой вопрос до того, как его задали', 'через «почему?» доходите до настоящей боли и записываете ответ дословно', 'проверяете вопросы от AI и готовы вести уроки учеников про интервью']).map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="meta">{t("Ovozli dars · taxminan 1 soat · Kerak: GitHub'dagi mahsulot reponingiz (mahsulot.md)", 'Урок со звуком · около 1 часа · Нужно: ваш репозиторий продукта на GitHub (mahsulot.md)')}</p>
        <CoverStart onStart={onStart} resume={resume} />
      </div>
      <div className="pic"><IntervyuMashina q={VQ()[2].q} a={VQ()[2].a} kind="fakt" gates={gatesFor('fakt')} trays={{ maqtov: BQ().maqtov.a, vada: BQ().vada.a }} rows={VQ().slice(0, 3).map((x) => x.a)} max={1} /></div>
    </div></div>
  );
}
const SCREENS = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen12, Screen13, Screen14, Screen15, ScreenP16, Screen17, Screen18, Screen19, Screen20];
const PRACTICE_IDX = [SCREENS.indexOf(Screen11), SCREENS.indexOf(ScreenP16)]; // M60: havola bo'yicha, nom bo'yicha emas
export default function PmCustDevMentorLesson({ studentName, lang = 'uz', onFinished, startAt }) {
  setLang(lang);
  useCss();
  useCssN1();
  useCssPm();
  useCssPmx();
  useCssPm2();
  const total = SCREENS.length;
  const [started, setStarted] = useState(startAt != null);
  const [idx, setIdx] = useState(Math.min(Math.max(0, startAt || 0), total - 1));
  const [answers, setAnswers] = useState({});
  const [returnTo, setReturnTo] = useState(null);
  const [seen, setSeen] = useState({});
  const [rev, setRev] = useState(0);
  const [mode, setMode] = useState('live');
  const sv = useMentorSave({ id: LESSON_ID, total, startAt, started, idx, answers, seen, setIdx, setAnswers, setSeen, setStarted });
  const startTime = useRef(Date.now());
  const finished = useRef(false);
  const onAnswer = useCallback((payload) => setAnswers((a) => ({ ...a, [idx]: payload })), [idx]);
  const goto = useCallback((to) => { setMode('live'); setReturnTo(idx); setIdx(Math.max(0, Math.min(to, total - 1))); }, [idx, total]);
  const finish = () => {
    if (finished.current) return; finished.current = true;
    const vals = Object.values(answers);
    const checks = vals.filter((a) => a && a.type === 'mc');
    const fin = vals.find((a) => a && a.type === 'final');
    const score = fin ? fin.score : 0, totalQ = FINAL.length;
    const practiceDone = PRACTICE_IDX.every((k) => answers[k] && answers[k].done);
    onFinished && onFinished({
      lessonId: LESSON_ID, lessonTitle: LESSON_TITLE,
      durationSec: Math.floor((Date.now() - startTime.current) / 1000),
      totalQuestions: totalQ, correctAnswers: score, scorePercent: Math.round((score / totalQ) * 100), passed: score >= 6 && practiceDone, testPassed: score >= 6,
      finalAttempts: fin ? fin.attempt : 0,
      checks: checks.map((c) => ({ firstTry: c.firstTry, tries: c.tries })),
      practiceDone,
      answers: Object.entries(answers).map(([i, a]) => ({ screen: Number(i) + 1, ...a })),
    });
  };
  const next = () => { setMode('review'); setSeen((s) => ({ ...s, [idx]: true })); if (returnTo != null) { const r = returnTo; setReturnTo(null); setIdx(r); } else setIdx((i) => Math.min(i + 1, total - 1)); };
  const restart = useCallback(() => { setMode('live'); setRev((r) => r + 1); }, []);
  if (!started) return <Cover onStart={sv.start} resume={sv.resume} />;
  const S = SCREENS[idx];
  const fin = Object.values(answers).find((a) => a && a.type === 'final');
  return <S key={`${idx}:${rev}`} idx={idx} total={total} lang={lang} stored={answers[idx]} testScore={fin ? fin.score : 0} seen={!!seen[idx]} review={mode === 'review' && !!seen[idx]} onAnswer={onAnswer} onNext={next} onBack={idx > 0 ? () => { setMode('review'); setIdx((i) => i - 1); } : null} onFinish={finish} onGoto={goto} onRestart={restart} />;
}
