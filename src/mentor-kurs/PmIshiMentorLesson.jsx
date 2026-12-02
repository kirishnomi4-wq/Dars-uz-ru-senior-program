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
//  PM mentor darsi MATNLARI — AVTO: feedback/F-1201-20-pm-mentor-kurs/dev/pm-matn.py (manba: d02-PM-ishi-mentor-v1.md)
//  QO'LDA TAHRIRLANMAYDI: matn MD'da o'zgaradi, keyin skript qayta yurgiziladi.
// ============================================================
const MDT = {
 "1": {
  "type": "Lesson",
  "kicker": "Kirish",
  "eyebrow": "Mentor kursi · Mahsulot menejmenti",
  "title": "Markazning maqsadi: o'quvchi kursni oxirigacha tugatsin. Birinchi ishni qaysi biri deb bilasiz?",
  "seg": [
   [
    "a",
    "Oldingi darsda bitta funksiyani tekshirdik. <b>Bugun — butun markazning maqsadi</b>",
    "Oldingi darsda bitta funksiyani zanjir bilan tekshirdingiz. Bugun kattaroq savol: markazning maqsadi. Maqsad oddiy eshitiladi: o'quvchi kursni oxirigacha tugatsin. Lekin ertaga ertalab nima qilish kerak?"
   ],
   [
    "b",
    "Uchta birinchi ish. <b>O'zingiz boshlaydiganini tanlang</b>, to'g'ri javob yo'q",
    "Ekranda uchta variant bor: reytingga yangi sovg'alar qo'shish, darslarni qisqartirish yoki avval qaysi raqam siljishi kerakligini aniqlash. Qaysi biridan boshlagan bo'lardingiz? Bittasini tanlang.",
    "Rasmdagi <b>uchta kartadan birini</b> bosing — u maqsad ostiga tushadi"
   ],
   [
    "c",
    "Maqsad bilan ish orasida <b>bo'sh qavatlar</b> bor: ish qaysi raqamni siljitadi?",
    "Tanlovingiz maqsad ostiga tushdi. Rasmga qarang: tepa bilan pastki ish orasida bo'sh qavatlar bor. Sovg'alar yoki qisqa darslar maqsadga qanday yetib boradi? Qaysi raqam siljishi kerak? Bu darsda shu bo'sh qavatlarni to'ldiramiz."
   ],
   [
    "d",
    "Bugun yetti bosqich: <b>maqsad daraxti</b>, PM ishi, sikl va o'z daraxtingiz",
    "Dars yetti bosqichdan iborat. Avval maqsad daraxtini quramiz va platformadagi tanish vidjetlarni unga ulaymiz. Keyin daraxtni ataylab buzamiz, PM kim ekanini va gipoteza siklini ko'ramiz. AI g'oyalarini tekshirasiz va kartangizga o'z daraxtingizni yozasiz. Boshlaymiz."
   ]
  ]
 },
 "2": {
  "type": "Lesson",
  "kicker": "1-bosqich · Maqsad",
  "title": "«Oxirigacha tugatsin» — to'g'ri maqsad, lekin unga to'g'ridan qo'l bilan tegib bo'lmaydi",
  "seg": [
   [
    "a",
    "Maqsadning o'z metrikasi bor: <b>oxirigacha yetganlar ulushi</b>",
    "Bosh maqsad: o'quvchi o'qishni oxirigacha tugatadi. Uning metrikasi ham aniq: o'qishni boshlaganlardan qanchasi oxirigacha yetdi. Birinchi darsdagi qoida shu: metrika kasr bilan yoziladi, kimlardan qanchasi."
   ],
   [
    "b",
    "Muammo: bu son <b>oylar o'tib</b> bilinadi va hech kim uni to'g'ridan siljitolmaydi",
    "Lekin bu sonda ikki qiyinchilik bor. Birinchisi, u oylar o'tib bilinadi: kurs bir yildan ortiq davom etadi. Ikkinchisi, hech bir mentor yoki dasturchi ertaga ertalab shu sonni to'g'ridan o'zgartira olmaydi. Unga ta'sir qiladigan narsalar pastroqda."
   ],
   [
    "c",
    "Yechim: maqsadni <b>qavatlarga bo'lish</b>; har qavat — kichikroq va tezroq ko'rinadigan son",
    "Shuning uchun katta maqsad qavatlarga bo'linadi. Har qavatda kichikroq maqsad va tezroq ko'rinadigan son bo'ladi. Eng pastda esa siz bugun qura oladigan kichik mahsulotlar turadi. Buni dekompozitsiya deyishadi, oddiy so'z bilan — maqsad daraxti."
   ],
   [
    "d",
    "Xulosa: katta maqsadga <b>pastki qavatlar orqali</b> yetiladi; har qavatda son bo'lishi shart",
    "Xulosa: katta maqsad to'g'ri, lekin unga to'g'ridan qo'l bilan tegib bo'lmaydi. U qavatlarga bo'linadi, har qavatning o'z soni bo'ladi va eng pastda qurilishi mumkin bo'lgan mahsulotlar turadi. Keyingi ekranda markazning haqiqiy daraxtini ko'ramiz."
   ]
  ]
 },
 "3": {
  "type": "Lesson",
  "kicker": "1-bosqich · Maqsad",
  "title": "Markaz daraxti: tugatish → oyma-oy davom → darsga kelish va ota-ona → qiziq, tushunarli, natija ko'rinadi",
  "seg": [
   [
    "a",
    "Ikkinchi qavat: o'quvchi <b>oydan oyga o'tadi</b>; son — qayta to'lov va ketib qolish",
    "Daraxtning ikkinchi qavati: o'quvchi oydan oyga o'tadi. Uning soni ikki xil o'qiladi: keyingi oyga to'laganlar foizi va ketib qolganlar foizi. Ketib qolishni ingliz tilida churn deyishadi, bu so'z kursda ko'p uchraydi."
   ],
   [
    "b",
    "Uchinchi qavat ikki shox: <b>darsga faol kelish</b> va <b>ota-ona natijani ko'rishi</b>",
    "Oydan oyga o'tish ikki narsaga bog'liq. Birinchi shox: o'quvchi darslarga faol keladi, soni davomat. Ikkinchi shox: ota-ona natijani ko'radi, soni o'z vaqtida qilingan to'lov. Ikkalasi ham kerak: bola qiziqsa, lekin ota-ona natija ko'rmasa, o'qish baribir to'xtaydi."
   ],
   [
    "c",
    "Pastki qavat: <b>qiziq bo'lsin, tushunarli bo'lsin, natija ko'rinsin</b> — va ularning mahsulotlari",
    "Eng pastki qavatda uchta savol: o'quvchiga qiziqmi, tushunarlimi va ota-onaga natija ko'rinyaptimi. Har savolning ostida kichik mahsulotlar turadi: koin, reyting va streyk; AI yordamchi va dars analitikasi; haftalik hisobot, Demo Day va Farzandim bot."
   ],
   [
    "d",
    "Xulosa: daraxtda <b>har qavat ustidagi raqamni</b> siljitadi; bo'sh qavat bo'lmaydi",
    "Xulosa: daraxt to'rt qavatli. Har pastki qavat o'zidan yuqoridagi raqamni siljitadi va shu yo'l bilan bosh maqsadni tortadi. Har tugunda son bor. Endi bu daraxtni qanday o'qishni ko'ramiz."
   ]
  ]
 },
 "4": {
  "type": "Lesson",
  "kicker": "1-bosqich · Maqsad",
  "title": "Daraxtni pastdan o'qing: vidjet ishladi → qiziq → darsga keldi → ota-ona davom ettirdi → oxirigacha yetdi",
  "seg": [
   [
    "a",
    "Daraxt tepadan quriladi, lekin <b>pastdan yuqoriga o'qiladi</b>",
    "Daraxtni tepadan pastga qurdik. Endi uni teskari, pastdan yuqoriga o'qiymiz. Har mahsulot uchun shunday tekshiruv bo'ladi: u ishlasa, yuqorida nima o'zgaradi?"
   ],
   [
    "b",
    "Streyk ishladi: o'quvchi <b>har kuni kiradi</b> — darsga qiziqib keladi",
    "Misol uchun streyk: ketma-ket kunlar seriyasi, o'quvchi uni uzgisi kelmaydi. Streyk ishlasa, o'quvchi har kuni kiradi va darsga qiziqib keladi. Davomat ko'tariladi."
   ],
   [
    "c",
    "Davomat o'sdi → <b>oydan oyga o'tadi</b> → oxirigacha yetadi",
    "Darsga muntazam kelgan o'quvchi oyni tugatadi va keyingi oyga o'tadi. Oyma-oy o'tganlar ko'paysa, oxirigacha yetganlar ulushi ham o'sadi. Kichik streyk shu yo'l bilan bosh maqsadga ishlaydi."
   ],
   [
    "d",
    "Xulosa: har vidjet uchun <b>yo'lni tepagacha ayta olish</b> kerak; yo'l uzilsa — bezak",
    "Xulosa: har vidjet uchun yo'lni tepagacha ayta olish kerak: u qaysi raqamni, keyin qaysi raqamni siljitadi. Yo'l biror qavatda uzilsa, bu birinchi darsdagi bezakning o'zi: mahsulot bor, maqsadga yo'li yo'q."
   ]
  ]
 },
 "5": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 1",
  "eyebrow": "Tekshiruv · 1 / 4",
  "title": "Streyk ishga tushdi. Daraxt bo'yicha u qaysi raqamni birinchi bo'lib siljitadi?",
  "q": "Pastdan o'qishni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Streyk ishga tushdi. Daraxt bo'yicha u qaysi raqamni birinchi bo'lib siljitadi? Variantni tanlang.",
  "ok": "To'g'ri. Streyk «qiziq bo'lsin» shoxida, uning ustida davomat turadi. Oxirigacha yetish ham o'zgaradi, lekin oylar o'tib va boshqa narsalar bilan birga. Demak, vidjetni avval o'zidan bir qavat yuqoridagi son bilan tekshiring, bosh maqsad soni bilan emas.",
  "okShort": "Streyk → davomat (bir qavat yuqori); bosh maqsad soni — oylar o'tib.",
  "hint": "Streyk qaysi shoxda? Uning ustidagi birinchi tugunning sonini toping.",
  "demak": "Vidjetni o'zidan bir qavat yuqoridagi son bilan tekshiring.",
  "correct": 1,
  "opts": [
   "Oxirigacha yetganlar ulushi — bosh maqsad soni",
   "Davomat — o'quvchi darsga muntazam keladi",
   "O'z vaqtida to'lov — ota-ona natijani ko'radi",
   "Ketib qolish foizi — oydan oyga o'tish"
  ],
  "wrong": {
   "0": "Bosh maqsad oylar o'tib o'zgaradi va unga ko'p narsa ta'sir qiladi; birinchi siljiydigan son yaqinroqda.",
   "2": "To'lov — ota-ona shoxining soni; streyk o'quvchi shoxida.",
   "3": "Ketib qolish ikki qavat yuqorida; birinchi o'zgaradigan son undan pastda."
  }
 },
 "6": {
  "type": "Lesson",
  "kicker": "2-bosqich · Platformadagi mahsulotlar",
  "title": "Platformadagi har vidjet — bitta og'riqqa javob va o'z soni; hech biri chiroy uchun qo'yilmagan",
  "seg": [
   [
    "a",
    "O'quvchi platformasining bosh sahifasi — <b>beshta kichik mahsulot</b>",
    "Endi daraxtning eng pastki qavatini yaqindan ko'ramiz. Ekranda o'quvchi platformasining bosh sahifasi. Unda beshta vidjet bor va har biri alohida kichik mahsulot."
   ],
   [
    "b",
    "Koin va streyk: <b>zerikarli uy vazifasi</b> va bo'lib-bo'lib shug'ullanish",
    "Koin va do'kon: o'quvchi uchun uy vazifasi zerikarli majburiyat edi, endi vazifa koin keltiradi, koin do'konda sarflanadi. Soni: uy vazifasini topshirganlar foizi. Streyk: o'quvchi darsdan oldin bo'lib-bo'lib o'tirardi, endi seriyani uzgisi kelmaydi. Soni: muntazamlik."
   ],
   [
    "c",
    "Challenge, jonli dars va AI yordam: <b>g'ayrat so'nishi, unutish, qotib qolish</b>",
    "Oylik challenge: g'ayrat oy o'rtasida so'nadi, oylik maqsad uni ushlab turadi. Jonli dars vidjeti: o'quvchi darsni unutib, linkni chatlardan qidiradi, endi bitta tugma. Mentor yordami: uyda vazifada qotib qolgan o'quvchi so'rashga odam topolmay tashlab ketardi."
   ],
   [
    "d",
    "Xulosa: har vidjetning <b>og'rig'i va soni aytilgan</b>; daraxtda ularning joyi bor",
    "Xulosa: platformadagi har vidjet bitta og'riqqa javob va har birining o'z soni bor. Hech biri chiroy uchun qo'yilmagan. Diqqat qiling: bularning deyarli hammasi qiziq va tushunarli shoxida, ya'ni sizning sinfdagi ishingiz turgan joyda."
   ]
  ]
 },
 "7": {
  "type": "Sort",
  "kicker": "Amaliyot 1 / 2",
  "eyebrow": "Hozir o'zingizda · 3–5 daqiqa",
  "title": "Oltita mahsulot: har birini daraxtning o'z shoxiga qo'ying",
  "lockHint": "Oltita kartani joyiga qo'ying",
  "cards": [
   [
    "Koin + do'kon",
    "Qiziq bo'lsin",
    "«Koin vazifaga qaytaradi — bu qiziqish.»"
   ],
   [
    "Streyk",
    "Qiziq bo'lsin",
    "«Seriyani uzgisi kelmaydi — bu qiziqish.»"
   ],
   [
    "AI yordamchi",
    "Tushunarli bo'lsin",
    "«Qotib qolganda tushuntiradi.»"
   ],
   [
    "Dars analitikasi",
    "Tushunarli bo'lsin",
    "«Mentor qaysi mavzu tushunilmaganini ko'radi.»"
   ],
   [
    "Haftalik hisobot",
    "Natija ko'rinsin",
    "«Ota-ona o'sishni ko'radi.»"
   ],
   [
    "Demo Day",
    "Natija ko'rinsin",
    "«Farzand loyihasini ota-onaga ko'rsatadi.»"
   ]
  ],
  "q": "Endi o'zingiz ulang. Ekranda oltita mahsulot va daraxtning uchta pastki shoxi. Har mahsulotni o'z shoxiga qo'ying.",
  "ok": "To'g'ri. Koin va streyk qaytib kelishga undaydi, AI yordamchi va dars analitikasi tushunishga yordam beradi, haftalik hisobot va Demo Day ota-onaga natijani ko'rsatadi. Demak, har mahsulotning daraxtda bitta aniq joyi va ustida bitta soni bor.",
  "task": "Qoida: «qiziq bo'lsin» — o'quvchini qaytib kelishga undaydi; «tushunarli bo'lsin» — qotib qolganda yordam beradi; «natija ko'rinsin» — ota-onaga o'sishni ko'rsatadi. <b>Har kartani o'z ustuniga qo'ying.</b>"
 },
 "8": {
  "type": "Lesson",
  "kicker": "2-bosqich · Platformadagi mahsulotlar",
  "title": "Metrikalar olib tashlansa, vidjetlar joyida qoladi, lekin qaysi biri ishlayotganini hech kim aytolmaydi",
  "seg": [
   [
    "x",
    "Endi daraxtni buzasiz: <b>metrikalar qavatini</b> olib tashlang",
    "Daraxt to'liq. Endi uni ataylab buzamiz. Metrikalarni olib tashlash tugmasini bosing va nima qolishini ko'ring.",
    "Daraxt ostidagi <b>«✕ Metrikalarni olib tashlash»</b> tugmasini bosing"
   ],
   [
    "a",
    "Vidjetlar joyida, <b>sonlar yo'q</b>: qaysi biri ishlayapti?",
    "Metrikalarni olib tashladingiz. Rasmga qarang: beshta vidjet joyida, daraxt ham bor. Endi savol bering: qaysi vidjet ishlayapti, qaysi biri yo'q? Javob berib bo'lmaydi, chunki hech narsa o'lchanmayapti."
   ],
   [
    "b",
    "Natijada <b>har tortishuv his bilan</b> hal bo'ladi: kim qattiqroq gapirsa",
    "Shunday jamoada har tortishuv his bilan hal bo'ladi: kimdir streyk zo'r deydi, kimdir koin yaxshiroq deydi va kim qattiqroq gapirsa, o'sha yutadi. Keyingi funksiyani tanlash ham shunday bo'ladi. Bu birinchi darsdagi bezakning daraxtdagi ko'rinishi."
   ],
   [
    "c",
    "Demak, sonsiz daraxt — <b>yo'l xaritasi emas, ro'yxat</b>; tuzatish: har tugunga son qaytadi",
    "Demak, sabab bitta: sonlar olib tashlandi. Sonsiz daraxt yo'l xaritasi emas, shunchaki vidjetlar ro'yxati. Tuzatish: har tugunga son qaytadi va endi har vidjet uchun aytish mumkin: u o'zidan yuqoridagi sonni siljitdimi yoki yo'qmi."
   ]
  ]
 },
 "9": {
  "type": "Lesson",
  "kicker": "2-bosqich · Platformadagi mahsulotlar",
  "title": "Dars boshidagi savol: «oxirigacha tugatsin» maqsadi uchun birinchi ish — sonni topish",
  "seg": [
   [
    "a",
    "Dars boshidagi uchta tanlovni endi <b>daraxtga qo'yib tekshiramiz</b>",
    "Dars boshida birinchi ishni tanlagan edingiz. Endi uchala variantni daraxtga qo'yamiz."
   ],
   [
    "b",
    "Sovg'alar va qisqa darslar: <b>qaysi son past ekanini bilmasdan</b> tanlangan ish",
    "Reytingga sovg'alar qiziqish shoxiga tegadi, lekin muammo aynan qiziqishdami, bilmaymiz. Balki o'quvchilar qiziqadi, lekin vazifada qotib qoladi. Darslarni qisqartirish esa hech qaysi shoxga aniq ulanmaydi."
   ],
   [
    "c",
    "To'g'ri birinchi ish: <b>daraxt bo'ylab yurib</b>, qaysi qavatda son eng past ekanini topish",
    "Birinchi ish shu: daraxt bo'ylab tepadan pastga yurish va qaysi qavatda son eng past ekanini topish. Masalan, davomat yaxshi, lekin ota-ona natijani ko'rmayapti. Unda ish natija ko'rinsin shoxida bo'ladi va sovg'alar yordam bermaydi."
   ],
   [
    "d",
    "Xulosa: <b>avval son, keyin mahsulot</b>; yechim eng zaif qavatdan tanlanadi",
    "Xulosa: katta maqsadda birinchi ish yechim emas, son. Daraxt bo'ylab eng zaif qavatni toping va yechimni o'sha yerdan tanlang. Shunda har yangi mahsulot bosh maqsadga ishlaydi."
   ]
  ]
 },
 "10": {
  "type": "Lesson",
  "kicker": "3-bosqich · PM ishi",
  "title": "PM nima qurilishini va nega qurilishini hal qiladi; qanday qurishni muhandislar hal qiladi",
  "seg": [
   [
    "a",
    "Daraxtni kim quradi va undan <b>kim mahsulot tanlaydi</b>? Bu PM ishi",
    "Daraxtni qurish va undan keyingi mahsulotni tanlash alohida kasb. Uni mahsulot menejeri, qisqacha PM deyishadi. Kursning nomi ham shundan. PM nima qiladi?"
   ],
   [
    "b",
    "NIMA — nima quramiz va <b>nimani qurmaymiz</b>; NEGA — qaysi og'riq va qaysi son",
    "PM ikki savolga javob beradi. Nima: nimani quramiz va, ko'pincha muhimrog'i, nimani qurmaymiz. Nega: qaysi og'riqni yechamiz va muvaffaqiyatni qaysi son bilan bilamiz. Bu ikki savol daraxtda bor: og'riq va son."
   ],
   [
    "c",
    "QANDAY — muhandislarniki. PM <b>boshliq emas</b>: u noaniqlikni olib tashlaydi",
    "Uchinchi savol, qanday qurish, muhandislarniki: qaysi texnologiya, qaysi baza, qaysi kod. PM ularning boshlig'i emas. U foydalanuvchi, biznes va texnologiya kesishgan joyda turadi va jamoa uchun noaniqlikni olib tashlaydi."
   ],
   [
    "d",
    "Xulosa: PM ishi — <b>nima va nega</b>; bugun bu ishni AI'li jamoada har kim qiladi",
    "Xulosa: PM nima va nega savollariga javob beradi, qanday — muhandislarniki. Birinchi darsda ko'rdingiz: agent kod yozadigan dunyoda nima va nega eng qimmat savollar. Shuning uchun o'quvchilaringiz ham bu ishni o'rganadi."
   ]
  ]
 },
 "11": {
  "type": "DocCheck",
  "kicker": "Tekshiruv 2",
  "eyebrow": "Tekshiruv · 2 / 4 — qaysi savol PM'niki emas?",
  "title": "Rejalashtirish uchrashuvidagi beshta savoldan bittasi PM'niki emas. O'sha savolni bosing",
  "lines": [
   "Haftalik hisobot kimning qaysi og'rig'ini yechadi?",
   "Birinchi versiyaga nima kirmaydi?",
   "Hisobotlarni PostgreSQL'da saqlaymizmi yoki MongoDB'da?",
   "Muvaffaqiyatni qaysi son ko'rsatadi?",
   "Daraxtning qaysi shoxiga tegadi?"
  ],
  "target": 2,
  "fixedNote": "3-satr — «Bu savolni muhandislarga qoldiramiz; PM so'raydi: hisobot qachon va kimga borishi kerak?»",
  "q": "PM ishini ko'rdingiz, endi tekshiring. Ikkinchi tekshiruv. Ekranda rejalashtirish uchrashuvidagi beshta savol. Bittasi qanday qurish haqida, ya'ni muhandislarniki. O'sha savolni bosing.",
  "ok": "To'g'ri. Qaysi bazada saqlash qanday qurish haqida, buni muhandislar hal qiladi. Qolgan to'rttasi nima va nega: og'riq, nima kirmaydi, son va daraxtdagi joyi. Demak, PM qanday savolini o'zi hal qilmaydi, u nima va nega savollarini aniq qilib beradi.",
  "okShort": "3: PostgreSQL yoki MongoDB — QANDAY, muhandislarniki.",
  "hint": "Qaysi savol texnologiya haqida? Unda og'riq ham, son ham yo'q.",
  "task": "Qoida: PM nima quriladi va nega quriladi, degan savollarga javob beradi; qanday quriladi — muhandislar. <b>QANDAY haqidagi savolni bosing.</b>",
  "wrong": {
   "0": "Og'riq — NEGA savoli, PM'niki.",
   "1": "Nima kirmaydi — NIMA savoli, PM'niki.",
   "3": "Muvaffaqiyat soni — NEGA savoli, PM'niki.",
   "4": "Daraxtdagi joy — NEGA savoli, PM'niki."
  }
 },
 "12": {
  "type": "Lesson",
  "kicker": "4-bosqich · Sikl",
  "title": "PM mahsulotni bir marta qurib qo'ymaydi: gipoteza, tajriba, xulosa — va yana boshidan",
  "seg": [
   [
    "a",
    "Daraxtdan tanlangan mahsulot <b>hali gipoteza</b>: u sonni siljitishi kerak, lekin siljitadimi?",
    "Daraxtdan eng zaif qavatni topdik va u yerga mahsulot tanladik. Lekin bu hali gipoteza: mahsulot sonni siljitishi kerak, ammo siljitadimi, bilmaymiz. PM buni sikl bilan tekshiradi."
   ],
   [
    "b",
    "Gipoteza va tajriba: <b>«hisobot olgan oilalar ko'proq to'laydi»</b> — ikki guruhda sinab ko'ramiz",
    "Gipoteza son bilan yoziladi: hisobot olgan oilalar keyingi oyga ko'proq to'laydi. Tajriba: to'rt hafta davomida ikki guruhga hisobot yuboriladi, ikki guruhga yuborilmaydi. Shunda farqni ko'rish mumkin."
   ],
   [
    "c",
    "Xulosa <b>son bilan</b> chiqariladi; natija qanday bo'lsa ham, keyingi gipoteza tug'iladi",
    "Xulosa: ikki guruhning to'lov ulushi solishtiriladi. Farq bo'lsa, hisobot qoladi va kengayadi. Farq bo'lmasa, bu ham natija: og'riq boshqa joyda ekan, keyingi gipoteza tuziladi. Sikl shunday aylanadi."
   ],
   [
    "d",
    "Xulosa: mahsulot <b>sikl bilan o'sadi</b>; bu kursning o'zi ham sikl — sizning bahoingiz uning tajribasi",
    "Xulosa: mahsulot bir marta qurilmaydi, gipoteza, tajriba va xulosa sikli bilan o'sadi. Bu kursning o'zi ham shunday: har dars gipoteza, sizning fikringiz tajriba natijasi va keyingi darslar shu bilan yaxshilanadi."
   ]
  ]
 },
 "13": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 3",
  "eyebrow": "Tekshiruv · 3 / 4",
  "title": "To'rt haftadan keyin hisobot olgan va olmagan guruhlarda to'lov ulushi bir xil chiqdi. Keyingi qadam?",
  "q": "Siklni ko'rdingiz, tekshirib olaylik. Uchinchi tekshiruv. To'rt haftadan keyin ikki guruhda to'lov ulushi bir xil chiqdi. Keyingi qadam qaysi? Variantni tanlang.",
  "ok": "To'g'ri. Farq yo'q ham natija: hisobot bu og'riqni yechmadi. Xulosa yoziladi va daraxtdan keyingi zaif joy olinadi. Demak, sikl son bilan tugaydi va har natija, kutilmagani ham, keyingi gipotezani beradi.",
  "okShort": "Farq yo'q — natija; xulosa yoziladi, yangi gipoteza.",
  "hint": "Siklning qaysi bosqichi tugadi? Undan keyin nima keladi?",
  "demak": "Sikl son bilan tugaydi: har natija keyingi gipotezani beradi.",
  "correct": 3,
  "opts": [
   "Hisobotni chiroyliroq va rangliroq qilib, yana to'rt hafta kutish",
   "Tajribani muvaffaqiyatli deb e'lon qilib, hammaga yoqish",
   "Natijani yashirib, boshqa sonni qidirib topish",
   "Xulosani yozib, og'riq boshqa joyda deb yangi gipoteza tuzish"
  ],
  "wrong": {
   "0": "Chiroy sonni siljitmadi; bu yana bezak.",
   "1": "Son farq ko'rsatmadi — muvaffaqiyat deyish halol emas.",
   "2": "Qulay sonni qidirish — o'zingizni aldash; xulosa bor sondan chiqadi."
  }
 },
 "14": {
  "type": "Chain",
  "kicker": "4-bosqich · Sikl",
  "title": "Yangi g'oya: «darsdan keyin uch daqiqalik takrorlash». Uni shox → son → mahsulot zanjiriga qo'ying",
  "lockHint": "Uch bo'g'inni to'ldiring",
  "seg": [
   [
    "a",
    "Endi siz: yangi g'oya <b>daraxtning qaysi joyiga</b> tushadi?",
    "Endi siz yangi g'oyani daraxtga qo'yasiz. G'oya: darsdan keyin uch daqiqalik takrorlash testi. Pastda oltita karta. Uchtasi zanjirga tushadi: shox, son va mahsulot."
   ],
   [
    "b",
    "Kartani bosing va joyini tanlang; <b>son shoxga mos</b> bo'lishi kerak",
    "Kartani bosing va joyini tanlang. Xato bo'lsa, karta sababi bilan qaytadi. Sonni tanlashda ehtiyot bo'ling: u takrorlash ochilganini emas, o'quvchi tushunganini ko'rsatishi kerak. Son bizning taxminimiz."
   ],
   [
    "c",
    "Uch bo'g'in to'lmaguncha Davom ochilmaydi. <b>Demak, har g'oya daraxtdagi joyi bilan</b> keladi",
    "Uch bo'g'in to'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz har yangi g'oya uchun daraxtdagi shoxini va uni tekshiradigan sonni aytib bera olasiz."
   ]
  ],
  "cards": [
   [
    "«Tushunarli bo'lsin»",
    "Shox",
    "—"
   ],
   [
    "«Uy vazifasini birinchi urinishda topshirganlar ulushi»",
    "Son",
    "—"
   ],
   [
    "«Darsdan keyin 3 daqiqalik takrorlash testi»",
    "Mahsulot",
    "—"
   ],
   [
    "«Qiziq bo'lsin»",
    "—",
    "«Takrorlash qiziqtirish uchun emas, tushunish uchun.»"
   ],
   [
    "«Takrorlashni ochganlar soni»",
    "—",
    "«Ochish tushunishni ko'rsatmaydi; vazifa natijasi ko'rsatadi.»"
   ],
   [
    "«Natija ko'rinsin»",
    "—",
    "«Bu ota-ona shoxi; takrorlash o'quvchi uchun.»"
   ]
  ],
  "q": null,
  "ok": null
 },
 "17": {
  "type": "Practice",
  "kicker": "Amaliyot 2 / 2",
  "eyebrow": "Hozir o'zingizda · 10–15 daqiqa",
  "title": "Mahsulot kartangizga: maqsad, son va mahsulot zanjiri, birinchi gipoteza",
  "seg": [
   [
    "a",
    "Endi o'z daraxtingiz: <b>maqsad, son va mahsulot</b> — bitta zanjir",
    "Endi kartangizga o'z daraxtingizni yozasiz. Birinchi darsdagi og'riq nomzodingizdan boshlang: u yechilsa, qaysi katta maqsad yaqinlashadi va uni qaysi son ko'rsatadi? Bunga o'n-o'n besh daqiqa ketadi."
   ],
   [
    "b",
    "1–3-qadam: maqsad, <b>kasr bilan son</b> va eng kichik mahsulot",
    "Birinchi qadamda maqsadni, ikkinchisida uning sonini kasr bilan yozing. Uchinchisida sonni siljitadigan eng kichik mahsulotni va u birinchi bo'lib qaysi oraliq sonni siljitishini yozing."
   ],
   [
    "c",
    "4-qadam: <b>birinchi gipotezangiz</b> va tajriba; isbot — maqsad soni",
    "To'rtinchi qadamda birinchi gipotezani yozing: agar shunday qilsak, bu son shunchadan shunchaga o'zgaradi, chunki. Qanday tajriba bilan tekshirishingizni ham qo'shing. Isbot maydoniga maqsadingizning sonini yozing."
   ],
   [
    "d",
    "Qiynalsangiz, <b>«Qiynalyapsizmi?»</b> tugmasini bosing — yechimlar oynasi ochiladi",
    "Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda og'riqdan maqsadgacha yo'l va birinchi tekshiriladigan gipoteza bor."
   ]
  ],
  "steps": [
   {
    "t": "Maqsad",
    "do": "mahsulot.md ga ## Maqsad daraxti; birinchi qator — og'riq nomzodingiz yechilsa, qaysi katta maqsad yaqinlashadi",
    "exp": "1 qator"
   },
   {
    "t": "Son",
    "do": "Shu maqsadning soni: kimlardan qanchasi",
    "exp": "1 qator"
   },
   {
    "t": "Mahsulot",
    "do": "Sonni siljitadigan eng kichik mahsulot va u qaysi oraliq sonni birinchi siljitishi",
    "exp": "2 qator"
   },
   {
    "t": "Gipoteza",
    "do": "## Gipoteza: «Agar …, unda … soni … dan … ga o'zgaradi, chunki …» — va uni qanday tajriba bilan tekshirasiz",
    "exp": "2 qator"
   }
  ],
  "proof": {
   "label": "Maqsadingizning soni",
   "placeholder": "kimlardan qanchasi — bir gapda"
  },
  "trouble": [
   [
    "Katta maqsadni topolmayapman",
    "Og'riq yechilsa, kimning hayotida nima o'zgaradi? Shu o'zgarish ko'p odamda bo'lsa — maqsad"
   ],
   [
    "Son o'ylab topilyapti",
    "«Kimlardan qanchasi» shaklida yozing; bilmasangiz — «hozir noma'lum, o'lchash rejasi: …»"
   ],
   [
    "Mahsulot katta chiqyapti",
    "Bitta sonni siljitadigan eng kichik narsani qoldiring; qolganini «keyin» ro'yxatiga"
   ]
  ]
 },
 "18": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "eyebrow": "2-Modul 2-dars · 3-Modul 8-dars",
  "title": "Ikki o'quvchi darsi: «kim mening foydalanuvchim» va ochilish ro'yxati",
  "seg": [
   [
    "a",
    "2-Modul, 2-dars: <b>«Kim mening foydalanuvchim?»</b> — «hamma uchun» degan sayt hech kim uchun",
    "Endi sinfga tayyorgarlik. Ikkinchi modul, ikkinchi dars: kim mening foydalanuvchim. O'quvchi sayt aniq odamlar uchun ochilishini o'rganadi: hamma uchun degan sayt hech kim uchun. Bu daraxtning eng boshi: kimning og'rig'i."
   ],
   [
    "b",
    "3-Modul, 8-dars: <b>ochilish ro'yxati</b> — katta rejani bo'laklab, birinchi versiyaga kiradiganini tanlash",
    "Uchinchi modul, sakkizinchi dars: dekompozitsiya, ochilish ro'yxati. O'quvchi katta rejani bo'laklarga bo'ladi va birinchi versiyaga nima kirishini, nima kirmasligini tanlaydi. Bu bugungi daraxtning o'quvchi varianti."
   ],
   [
    "c",
    "To'rt xato: <b>«hamma uchun», hammasi ro'yxatda, sonsiz maqsad, bezak vidjet</b>",
    "Sinfda to'rt xato ko'p chiqadi. Foydalanuvchi hamma bo'lsa, bitta aniq odamni so'rang. Ro'yxatga hammasi yozilsa, nima kirmaydi, deb so'rang. Maqsadda son bo'lmasa, kimlardan qanchasi, deb so'rang. Chiroyli vidjet uchun: qaysi shox va qaysi son?"
   ],
   [
    "d",
    "Xulosa: o'quvchiga javobni aytmang — <b>«bu qaysi sonni siljitadi?»</b> deb so'rang",
    "Xulosa va usul bitta: o'quvchi g'oya aytsa, to'g'ri javobni darhol aytmang, bu qaysi sonni siljitadi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor."
   ]
  ]
 },
 "19": {
  "type": "Screen27",
  "kicker": "O'z-sinov",
  "title": "Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz",
  "v_intro": "Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: maqsad va qavatlar, pastdan o'qish, metrikalar, PM ishi, sikl va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.",
  "v_pass": "Dars o'zlashtirildi. Endi har yangi g'oyada birinchi bo'lib so'raysiz: bu daraxtning qaysi sonini siljitadi?",
  "v_fail": "Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.",
  "final": [
   {
    "q": "Nega «oxirigacha tugatsin» maqsadini to'g'ridan siljitib bo'lmaydi?",
    "o": [
     "Soni oylar o'tib bilinadi, unga pastki qavatlar ta'sir qiladi",
     "Bu maqsadni faqat markaz rahbari o'zgartira oladi, mentor esa yo'q",
     "Bu maqsadning soni yo'q, uni hech qachon o'lchab bo'lmaydi",
     "Bu maqsad ota-onalarga tegishli, o'quvchilarga aloqasi yo'q"
    ],
    "c": 0,
    "e": "Katta maqsad qavatlarga bo'linadi.",
    "s": 2
   },
   {
    "q": "Daraxt qanday o'qiladi?",
    "o": [
     "Tepadan pastga: avval maqsad yoziladi, keyin vidjet tanlanadi",
     "Pastdan yuqoriga: vidjet → qiziq → keldi → davom etdi",
     "Chapdan o'ngga: avval o'quvchi, keyin ota-ona shoxi",
     "Faqat eng pastki qavat: vidjetlarning o'zi muhim"
    ],
    "c": 1,
    "e": "Har vidjetning yo'li tepagacha aytiladi.",
    "s": 4
   },
   {
    "q": "Streyk ishga tushdi. Birinchi qaysi son o'zgaradi?",
    "o": [
     "Oxirigacha yetganlar ulushi — bosh maqsad",
     "Ketib qolish foizi — oyma-oy o'tish",
     "Davomat — o'quvchi darsga keladi",
     "O'z vaqtida to'lov — ota-ona shoxi"
    ],
    "c": 2,
    "e": "Bir qavat yuqoridagi son.",
    "s": 5
   },
   {
    "q": "Daraxtdan metrikalar olib tashlansa nima bo'ladi?",
    "o": [
     "Vidjetlar ishlamay qoladi va o'chib ketadi",
     "O'quvchilar platformaga kirolmay qoladi",
     "Jamoa tezroq ishlaydi, chunki o'lchash kerak emas",
     "Qaysi vidjet ishlayotganini aytib bo'lmaydi"
    ],
    "c": 3,
    "e": "Sonsiz daraxt — ro'yxat.",
    "s": 8
   },
   {
    "q": "Qaysi savolga PM javob bermaydi?",
    "o": [
     "Ma'lumotni qaysi bazada saqlaymiz?",
     "Birinchi versiyaga nima kirmaydi?",
     "Qaysi og'riqni yechamiz?",
     "Muvaffaqiyatni qaysi son ko'rsatadi?"
    ],
    "c": 0,
    "e": "QANDAY — muhandislar.",
    "s": 11
   },
   {
    "q": "Tajribada farq chiqmadi. Halol keyingi qadam?",
    "o": [
     "Natijani yashirib, qulayroq son topish",
     "Xulosa yozib, yangi gipoteza tuzish",
     "Tajribani muvaffaqiyatli deb e'lon qilish",
     "Mahsulotni chiroyliroq qilib kutish"
    ],
    "c": 1,
    "e": "Farq yo'q ham natija.",
    "s": 13
   },
   {
    "q": "«Darsdan keyin takrorlash testi» uchun eng to'g'ri son?",
    "o": [
     "Takrorlash sahifasini ochgan o'quvchilarning umumiy soni",
     "Takrorlashdagi savollar soni",
     "Vazifani birinchi urinishda topshirganlar ulushi",
     "Takrorlash sahifasida o'tkazilgan o'rtacha vaqt, daqiqada"
    ],
    "c": 2,
    "e": "Son tushunishni ko'rsatsin.",
    "s": 14
   },
   {
    "q": "O'quvchi: «Mening saytim hamma uchun». Nima deysiz?",
    "o": [
     "«Yaxshi, hamma uchun bo'lsa, ko'proq odam ishlatadi»",
     "«Faqat o'zingiz uchun qiling»",
     "«Hamma uchun ham yomon emas, shunday qoldiring»",
     "«Bitta aniq odamni ayting: kim, qayerda?»"
    ],
    "c": 3,
    "e": "Hamma uchun — hech kim uchun.",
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
    "<b>Barakalla!</b> Siz darsni yaxshi o'rgandingiz — bugungi darsni daraxt ustida yig'amiz",
    "Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha maqsad daraxti ustida yig'amiz."
   ],
   [
    "b",
    "Katta maqsad <b>qavatlarga bo'linadi</b>; har qavatning o'z soni bor",
    "Birinchi: katta maqsadga to'g'ridan qo'l bilan tegib bo'lmaydi. U qavatlarga bo'linadi va har qavatda kichikroq, tezroq ko'rinadigan son turadi."
   ],
   [
    "c",
    "Daraxt <b>pastdan yuqoriga</b> o'qiladi: vidjetdan bosh maqsadgacha",
    "Ikkinchi: daraxt pastdan o'qiladi. Vidjet ishladi, o'quvchiga qiziq va tushunarli bo'ldi, darsga keldi, ota-ona davom ettirdi va o'quvchi oxirigacha yetdi."
   ],
   [
    "d",
    "Platformadagi <b>har vidjet — bitta og'riq va bitta son</b>",
    "Uchinchi: platformadagi har vidjet bitta og'riqqa javob va o'z soni bilan keladi. Hech biri chiroy uchun qo'yilmagan."
   ],
   [
    "e",
    "Sonsiz daraxt — <b>ro'yxat</b>; birinchi ish — eng zaif qavatni topish",
    "To'rtinchi: sonlar olib tashlansa, daraxt oddiy ro'yxatga aylanadi. Shuning uchun birinchi ish mahsulot emas, qaysi qavatda son eng past ekanini topish."
   ],
   [
    "f",
    "PM — <b>nima va nega</b>; sikl: gipoteza, tajriba, xulosa",
    "Beshinchi: PM nima qurilishini va nega qurilishini hal qiladi, qanday qurishni muhandislar. Mahsulot esa sikl bilan o'sadi: gipoteza, tajriba va son bilan xulosa."
   ],
   [
    "g",
    "Sinf: <b>«hamma uchun» emas, aniq odam</b>; «bu qaysi sonni siljitadi?»",
    "Oltinchi: sinfda o'quvchidan aniq bitta odamni so'rang. Xato qilsa, javobni aytmang, bu qaysi sonni siljitadi, deb so'rang."
   ],
   [
    "h",
    "<b>Uyga vazifa</b>: daraxt, gipoteza va bitta vidjetning yo'li",
    "Uyga vazifa: kartangizdagi maqsad daraxtini tugating, gipotezani son bilan yozing va qanday tekshirishingizni qo'shing. Platformadagi bitta vidjetning daraxtdagi yo'lini tepagacha yozing va linkni platformaga qo'ying."
   ],
   [
    "i",
    "<b>Eslatmani oling</b>, keyin «Darsni yakunlash» tugmasini bosing",
    "Pastda bir sahifalik eslatma: markaz daraxti, pastdan o'qish, PM'ning uch savoli, sikl va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing."
   ]
  ]
 }
};

// ============================================================
//  Darsning rasmi — «Maqsad daraxti» (M51). Qat'iy quti 760×470, N1Fit bilan sahnaga moslashadi.
//  show — ko'rinadigan tugunlar (qolgani «sharpa»); hot — yonib turgan; path — yashil yo'l; nom — metrikalar olib tashlangan (8-ekran);
//  leafHot — yonib turgan barg; q — tugun metrikasi o'rnida «?»; ask — barglar ustida «ishlayaptimi?»
// ============================================================
const POS = { top: [200, 0, 360], oy: [230, 84, 300], dars: [40, 168, 300], ota: [420, 168, 300], qiz: [8, 252, 178], tush: [194, 252, 178], nat: [470, 252, 200] };
const NH = 58;
const EDGES = [['top', 'oy'], ['oy', 'dars'], ['oy', 'ota'], ['dars', 'qiz'], ['dars', 'tush'], ['ota', 'nat']];
const CSS_TR = `
.tr{position:relative;width:760px;height:470px;font-family:${SANS}}
.tr svg.ed{position:absolute;inset:0;width:760px;height:470px;pointer-events:none}
.tr-n{position:absolute;height:${NH}px;border-radius:13px;background:${T.paper};border:2px solid ${T.line};padding:7px 11px;display:flex;flex-direction:column;justify-content:center;gap:4px;transition:all .45s}
.tr-n b{font-size:14.5px;line-height:1.2;color:${T.ink}}
.tr-n .m{align-self:flex-start;font:600 11px/1 ${MONO};border-radius:999px;padding:4px 8px;background:#F1EBFE;color:${T.purple};border:1px solid #DCCFFB;transition:all .4s}
.tr-n .m.q{background:#fff;color:${T.ink3};border-style:dashed}
.tr-n.ghost{border-style:dashed;background:transparent}
.tr-n.ghost b,.tr-n.ghost .m{opacity:0}
.tr-n.ghost:after{content:'?';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 24px/1 ${SANS};color:#C9CED8}
.tr-n.dim{opacity:.35}
.tr-n.hot{border-color:${T.accent};box-shadow:0 6px 18px rgba(226,69,31,.16)}
.tr-n.ok{border-color:${T.green};background:#F3FBF7}
.tr-n.ok .m{background:#E3F5EC;color:${T.green};border-color:#B8E3CC}
.tr-n.gray{background:#F1F2F5;border-color:#DADDE3}
.tr-n.gray b{color:${T.ink3}}
.tr-lv{position:absolute;top:${252 + NH + 8}px;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;transition:opacity .4s}
.tr-lv span{font-size:11.5px;line-height:1;border-radius:7px;padding:5px 7px;background:${T.chip};border:1px solid ${T.chipLine};color:${T.ink2};position:relative;transition:all .35s}
.tr-lv span.hot{background:${T.accent};border-color:${T.accent};color:#fff;font-weight:700;box-shadow:0 4px 12px rgba(226,69,31,.25)}
.tr-lv span.ok{background:${T.green};border-color:${T.green};color:#fff;font-weight:700}
.tr-lv span.ask:after{content:'?';position:absolute;right:-5px;top:-7px;width:15px;height:15px;border-radius:50%;background:${T.yellow};color:#fff;font:800 10px/15px ${SANS};text-align:center}
.tr-lv.off{opacity:0}
.tr-pick{position:absolute;left:230px;top:84px;width:300px;height:${NH}px;border-radius:13px;border:2px solid ${T.blue};background:#E8F4FB;display:flex;align-items:center;padding:0 12px;font-weight:700;font-size:14px;color:${T.ink};animation:mk-up .45s ease both}
.tr-dot{position:absolute;width:16px;height:16px;border-radius:50%;background:${T.green};box-shadow:0 0 0 6px rgba(18,128,90,.2);transition:left .8s ease,top .8s ease;z-index:2}
`;
function useCssTr() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-tr', CSS_TR], ['mk-css-m2', CSS_M2], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
const ALL_N = ['top', 'oy', 'dars', 'ota', 'qiz', 'tush', 'nat'];
function Tree({ show = ALL_N, hot = [], path = [], dim = [], nom, q = [], leaves = true, leafHot, leafOk = [], ask, pick, dot, max = 1.05, gray }) {
  const N = NODES(), L = LEAVES();
  const cx = (k) => POS[k][0] + POS[k][2] / 2;
  const vis = (k) => show.includes(k);
  const TH = leaves ? 470 : 318;
  return <N1Fit w={760} h={TH} max={max}>
    <div className="tr" style={{ height: TH }}>
      <svg className="ed" viewBox="0 0 760 470">
        {EDGES.map(([a, b]) => {
          const on = path.includes(a) && path.includes(b);
          const y1 = POS[a][1] + NH, y2 = POS[b][1], my = (y1 + y2) / 2;
          return <path key={a + b} d={`M${cx(a)},${y1} V${my} H${cx(b)} V${y2}`} fill="none" stroke={on ? T.green : vis(a) && vis(b) ? '#C9CED8' : '#E6E8ED'} strokeWidth={on ? 3.5 : 2} strokeDasharray={vis(a) && vis(b) ? '0' : '5 5'} style={{ transition: 'stroke .4s' }} />;
        })}
      </svg>
      {ALL_N.map((k) => {
        if (pick && k === 'oy') return null;
        const [x, y, w] = POS[k];
        const cls = !vis(k) ? 'ghost' : path.includes(k) ? 'ok' : hot.includes(k) ? 'hot' : dim.includes(k) ? 'dim' : (nom || gray) ? 'gray' : '';
        return <div key={k} className={'tr-n ' + cls} style={{ left: x, top: y, width: w }}>
          <b>{N[k].tx}</b>
          {N[k].m && !nom ? <span className={'m' + (q.includes(k) ? ' q' : '')}>{q.includes(k) ? '?' : N[k].m}</span> : null}
        </div>;
      })}
      {pick ? <div className="tr-pick">↓ {pick}</div> : null}
      {['qiz', 'tush', 'nat'].map((k) => <div key={k} className={'tr-lv' + (leaves && vis(k) ? '' : ' off')} style={{ left: POS[k][0], width: POS[k][2] }}>
        {L[k].map((x) => <span key={x} className={(leafHot === x ? 'hot' : leafOk.includes(x) ? 'ok' : '') + (ask ? ' ask' : '')}>{x}</span>)}
      </div>)}
      {dot ? <span className="tr-dot" style={{ left: cx(dot) - 8, top: POS[dot][1] - 8 }} /> : null}
    </div>
  </N1Fit>;
}
// 6-ekran: o'quvchi bosh sahifasining uslublashgan chizmasi (haqiqiy skrinshot emas; hisob qiymatlari yo'q)
const CSS_M2 = `
.home{background:${T.paper};border:1.5px solid ${T.line};border-radius:16px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;position:relative}
.home .bar{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${T.line};padding-bottom:8px;font:700 12px/1 ${MONO};color:${T.ink3};letter-spacing:.06em}
.home .bar i{display:inline-block;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#C9CED8,#E3E6EC);vertical-align:middle;margin-left:8px}
.wg{border:1.5px solid ${T.line};border-radius:13px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;transition:all .4s;min-height:84px;position:relative}
.wg h6{margin:0;font:700 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink3}}
.wg.on{border-color:${T.accent};box-shadow:0 8px 22px rgba(226,69,31,.12)}
.wg.dim{opacity:.35}
.wg .coin{display:flex;align-items:center;gap:10px}
.wg .coin span{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFE27A,#E7A800);border:2px solid #C98F00;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)}
.wg .coin b{font-size:13px}.wg .btn{font-style:normal;margin-left:auto;font:700 11px/1 ${SANS};border-radius:8px;background:${T.ink};color:#fff;padding:6px 9px}
.wg .flame{width:22px;height:30px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 70%,#FFD54A 0 30%,#FF8A1F 55%,#E2451F 80%);transform:rotate(-6deg)}
.wg .days{display:flex;gap:4px}.wg .days i{width:14px;height:14px;border-radius:4px;background:#FFD9C7}.wg .days i.f{background:${T.accent}}
.wg .prog{height:10px;border-radius:6px;background:${T.chip};overflow:hidden}.wg .prog i{display:block;height:100%;width:45%;background:linear-gradient(90deg,${T.purple},#A27BF5);border-radius:6px}
.wg .live{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px}.wg .live i{width:9px;height:9px;border-radius:50%;background:${T.accent};box-shadow:0 0 0 4px rgba(226,69,31,.18);animation:zj-pulse 1.4s infinite}
.wg .join{align-self:flex-start;font:700 12px/1 ${SANS};border-radius:9px;background:${T.accent};color:#fff;padding:7px 10px}
.wg .bub{align-self:flex-start;background:#E8F4FB;border:1px solid #BEDDEF;border-radius:12px 12px 12px 3px;padding:6px 10px;font-size:12.5px;color:${T.ink}}
.wg-card{border-left:3px solid ${T.accent};background:#FFF6F3;border-radius:0 12px 12px 0;padding:9px 12px;font-size:13.5px;line-height:1.4;animation:mk-up .4s ease both}
.wg-card b{display:block;font-size:14px;margin-bottom:3px}
.wg-card .s{display:inline-block;margin-top:5px;font:600 11px/1 ${MONO};border-radius:999px;padding:4px 8px;background:#F1EBFE;color:${T.purple}}
.cyc{position:relative;width:360px;height:300px;margin:0 auto}
.cyc .cn{position:absolute;width:150px;border-radius:14px;border:2px solid ${T.line};background:${T.paper};padding:8px 10px;font-size:12.5px;line-height:1.35;transition:all .4s;color:${T.ink2}}
.cyc .cn b{display:block;font:800 14px/1.2 ${SANS};color:${T.ink};margin-bottom:3px}
.cyc .cn.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.14);color:${T.ink}}
.cyc .cn.ok{border-color:${T.green}}
.cyc svg{position:absolute;inset:0}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.three>div{border-radius:14px;border:2px solid ${T.line};background:${T.paper};padding:12px 14px;transition:all .4s}
.three h4{margin:0 0 6px;font:800 20px/1 ${SANS};letter-spacing:.02em}
.three p{margin:0;font-size:13.5px;line-height:1.45;color:${T.ink2}}
.three>div.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.12)}
.three>div.off{opacity:.4;border-style:dashed}
.three small{display:inline-block;margin-top:8px;font:700 11px/1 ${MONO};color:${T.ink3};text-transform:uppercase;letter-spacing:.06em}
.venn{position:relative;width:300px;height:190px;margin:12px auto 0;animation:mk-up .45s ease both}
.venn span{position:absolute;width:140px;height:140px;border-radius:50%;display:flex;align-items:flex-start;justify-content:center;padding-top:26px;font:700 13px/1.2 ${SANS};mix-blend-mode:multiply}
.venn b{position:absolute;left:50%;top:92px;transform:translate(-50%,-50%);background:${T.ink};color:#fff;border-radius:999px;padding:6px 12px;font:800 14px/1 ${MONO}}
.mon{display:flex;align-items:center;gap:6px;margin-top:10px;animation:mk-up .45s ease both}
.mon i{flex:1;height:8px;border-radius:4px;background:${T.chip}}
.mon i:last-of-type{background:repeating-linear-gradient(90deg,${T.chip} 0 6px,#fff 6px 10px)}
.mon b{font:800 18px/1 ${SANS};color:${T.accent}}
.mon span{font-size:12.5px;color:${T.ink3};white-space:nowrap}
.firsts{display:grid;gap:8px}
.firsts>div{display:grid;grid-template-columns:28px 1fr 1.2fr;gap:10px;align-items:center;background:${T.paper};border:1.5px solid ${T.line};border-radius:13px;padding:9px 12px;transition:all .4s}
.firsts>div.on{border-color:${T.ink2}}.firsts>div.dim{opacity:.35}
.firsts>div.mine{border-color:${T.accent}}
.firsts .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:5px 7px;text-align:center}
.firsts .h{font-weight:700;font-size:14px}
.firsts .v{font-size:13px;color:${T.ink2}}
.firsts .v.g{color:${T.green};font-weight:600}.firsts .v.r{color:${T.accent}}
.firsts small{display:block;font:600 10.5px/1 ${MONO};color:${T.accent};text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px}
.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.ideas button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:11px 13px;text-align:left;font:600 14.5px/1.35 ${SANS};color:${T.ink};cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:all .25s}
.ideas button:hover:not(:disabled){border-color:${T.ink};transform:translateY(-2px)}
.ideas button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.ideas button.sel{border-color:${T.blue};background:#E8F4FB}.ideas button.sel .l{background:${T.blue};color:#fff}
.ideas button.off{opacity:.4}.ideas button:disabled{cursor:default}
.tr-x{display:inline-flex;align-items:center;gap:6px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:7px 14px;font:700 13.5px/1 ${SANS};cursor:pointer;animation:zj-pulse 1.6s ease-in-out infinite;margin-top:8px}
.tr-x:hover{background:${T.accent};color:#fff}
@keyframes zj-pulse{0%,100%{opacity:1}50%{opacity:.45}}
`;
// CustDev'dagi CSS_PM2 nusxasi (pm-cards3, pm-tbl2, pm-err, pm-qa…) — 1-dars uchun alohida id bilan
const CSS_M1B = `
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

// ============================================================
//  MENTOR KURSI · Mahsulot menejmenti · «PM ishi: maqsaddan mahsulotgacha» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d02-PM-ishi-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Misol: markazning o'z daraxti (1-manba 16-slayd) va platforma vidjetlari (17-slayd); metrika NOMLARI, ichki qiymatlar yo'q.
//  Rasm — «Maqsad daraxti» (04b-rasm.jsx). Yig'ish: dev/yig-pm.sh → PmIshiMentorLesson.jsx
// ============================================================
const LESSON_ID = 'mentor-pm-ishi-v1';
const LESSON_TITLE = "PM ishi: maqsaddan mahsulotgacha";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/The Lean Startup/g, /Demo Day/g, /Kahoot/g, /PostgreSQL/g, /MongoDB/g, /Telegram/g);

// Daraxt tugunlari (1-manba 16-slayd): id, matn, metrika (nomi)
const NODES = () => ({
  top: { tx: t("O'quvchi o'qishni oxirigacha tugatadi", 'Ученик доходит до конца обучения'), m: t('oxirigacha yetganlar ulushi', 'доля дошедших до конца') },
  oy: { tx: t("Oydan oyga o'tadi", 'Переходит из месяца в месяц'), m: t("qayta to'lov · ketib qolish", 'повторная оплата · отток') },
  dars: { tx: t('Darslarga faol keladi', 'Активно ходит на уроки'), m: t('davomat', 'посещаемость') },
  ota: { tx: t('Ota-ona natijani ko\'radi', 'Родитель видит результат'), m: t("o'z vaqtida to'lov", 'своевременная оплата') },
  qiz: { tx: t("Qiziq bo'lsin", 'Интересно') },
  tush: { tx: t("Tushunarli bo'lsin", 'Понятно') },
  nat: { tx: t("Natija ko'rinsin", 'Результат виден') },
});
const LEAVES = () => ({
  qiz: [t('Koin', 'Коины'), t('Reyting', 'Лидерборд'), t('Streyk', 'Страйк'), t('Ivent', 'Ивенты'), 'Kahoot'],
  tush: [t('AI yordamchi', 'ИИ-помощник'), t("Support'ga yozilish", 'Запись на суппорт'), t('Telegram AI bot', 'ИИ-бот в Telegram'), t('Dars analitikasi', 'Аналитика уроков'), t("Mentor ko'rsatkichlari", 'Показатели учеников ментора')],
  nat: ['Farzandim bot', 'Demo Day', t('Haftalik hisobot', 'Еженедельный отчёт'), t("Kurator qo'ng'irog'i", 'Кураторский обзвон'), t("Yo'l xaritasi", 'Роадмап обучения')],
});
// 1-ekrandagi uch birinchi ish va 9-ekrandagi hukmlari
const FIRST = () => [
  { h: t("Reytingga yangi sovg'alar qo'shamiz", 'Добавим новые призы в рейтинг'), v: t("«qiziq» shoxiga ulanadi — lekin qaysi son past, bilinmaydi", 'цепляется к ветке «интересно» — но какое число низкое, неизвестно') },
  { h: t('Darslarni qisqartiramiz', 'Сократим уроки'), v: t('hech qaysi shoxga aniq ulanmaydi', 'ни к одной ветке явно не цепляется') },
  { h: t('Avval: qaysi raqam siljishi kerak — aniqlaymiz', 'Сначала: определим, какое число должно сдвинуться'), v: t('daraxt bo\'ylab yuradi: qaysi qavatda son eng past', 'идёт по дереву: на каком этаже число ниже всего') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');

// ============================================================
//  1 · Kirish — «o'quvchi kursni tugatsin»: birinchi ish (act, to'g'ri javobsiz); tanlangani tepa tugun ostiga tushadi
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Maqsad', 'Цель'), t('Platformadagi mahsulotlar', 'Продукты платформы'), t('PM ishi', 'Работа PM'), t('Sikl', 'Цикл'), t("AI g'oyalari", 'Идеи AI'), t('Kartangiz', 'Ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
const pickOf = (b, p) => { const g = b.guess && b.guess.b; return g != null ? g : (p.review || b.beat >= 2 ? (loadPick() != null ? loadPick() : 2) : null); };
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const pick = pickOf(b, p);
    if (b.beat >= 3) return <>
      <Tree show={['top']} leaves={false} max={0.78} />
      <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div>
    </>;
    return <>
      <Tree show={['top']} hot={['top']} pick={pick != null ? FIRST()[pick].h : null} leaves={false} max={b.beat >= 1 && b.beat < 3 ? 0.78 : 1} />
      {b.beat >= 1 ? <div className="ideas">{FIRST().map((x, i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Katta maqsad nega to'g'ridan bajarilmaydi — tepa tugun, oylar shkalasi, keyin qavatlar
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <>
    <Tree show={beat >= 2 ? ['top', 'oy', 'dars', 'ota'] : ['top']} hot={['top']} dim={beat === 2 ? ['oy', 'dars', 'ota'] : []} leaves={false} max={beat === 1 ? 0.8 : 1} />
    {beat === 1 ? <div className="mon">{[1, 2, 3, 4, 5, 6].map((m) => <React.Fragment key={m}><span>{m}-{t('oy', 'мес.')}</span><i /></React.Fragment>)}<b>?</b><span>{t('natija oylar o\'tib bilinadi', 'результат виден через месяцы')}</span></div> : null}
  </>} />;
}

// ============================================================
//  3 · Maqsad daraxti — qavatma-qavat, har tugunda metrika
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const show = beat === 0 ? ['top'] : beat === 1 ? ['top', 'oy'] : beat === 2 ? ['top', 'oy', 'dars', 'ota'] : ALL_N;
    const hot = beat === 1 ? ['oy'] : beat === 2 ? ['dars', 'ota'] : beat === 3 ? ['qiz', 'tush', 'nat'] : ['top'];
    return <Tree show={show} hot={beat >= 4 ? [] : hot} leaves={beat >= 3} />;
  }} />;
}

// ============================================================
//  4 · Pastdan yuqoriga o'qish — Streyk bargidan nuqta tepaga yuradi
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={({ beat }) => {
    const STK = LEAVES().qiz[2];
    const path = beat === 1 ? ['qiz', 'dars'] : beat >= 2 ? ['qiz', 'dars', 'oy', 'top'] : [];
    const dot = beat === 1 ? 'dars' : beat >= 2 ? 'top' : 'qiz';
    return <Tree leafHot={beat >= 1 ? null : STK} leafOk={beat >= 1 ? [STK] : []} path={path} dot={beat < 3 ? dot : null} />;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — streyk qaysi raqamni birinchi siljitadi
// ============================================================
function Screen5(p) {
  const m = MDT[5], STK = LEAVES().qiz[2];
  const above = <div style={{ flex: '0 0 auto' }}><Tree leafHot={STK} q={['top', 'oy', 'dars', 'ota']} max={0.85} /></div>;
  const N = NODES();
  const after = <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>{[STK, N.qiz.tx, N.dars.tx + ' · ' + N.dars.m].map((x, i) => <React.Fragment key={x}>{i ? <span style={{ color: T.green, fontWeight: 800 }}>→</span> : null}<span style={{ background: '#E3F5EC', border: `1.5px solid ${T.green}`, color: '#0B5C40', borderRadius: 10, padding: '7px 11px', fontWeight: 700, fontSize: 14, whiteSpace: 'normal' }}>{x}</span></React.Fragment>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  6 · Platforma — kichik mahsulotlar to'plami (uslublashgan bosh sahifa; 1-manba 17-slayd)
// ============================================================
const S6 = mkS(6);
const W6 = () => [
  { k: 'coin', h: t("Koin + do'kon", 'Коины + магазин'), pain: t("uy vazifasi — «zerikarli majburiyat»", 'домашка — «скучная обязанность»'), son: t('uy vazifasini topshirganlar foizi', '% сдавших домашку') },
  { k: 'streak', h: t('Streyk', 'Страйк'), pain: t("o'quvchi bo'lib-bo'lib, darsdan oldin shug'ullanadi", 'ученик занимается урывками, перед уроком'), son: t('muntazamlik', 'регулярность') },
  { k: 'ch', h: t('Oylik challenge', 'Челлендж месяца'), pain: t("g'ayrat oy o'rtasida so'nadi", 'запал гаснет к середине месяца'), son: t('oydagi faol kunlar', 'активные дни в месяце') },
  { k: 'live', h: t('Jonli dars vidjeti', 'Виджет живого урока'), pain: t('darsni unutadi, linkni chatlardan qidiradi', 'забывает про урок, ищет ссылку по чатам'), son: t('darsga yetib kelish', 'доходимость до урока') },
  { k: 'ai', h: t('Mentor yordami 24/7', 'Помощь ментора 24/7'), pain: t("uyda vazifada qotib qoladi, so'rashga odam yo'q, tashlaydi", 'дома застревает на задаче, спросить некого, бросает'), son: t('tugallangan vazifalar ulushi', 'доля завершённых задач') },
];
function Widget({ k, cls }) {
  return <div className={'wg ' + cls}>
    {k === 'coin' ? <><h6>{t('Koinlar', 'Коины')}</h6><div className="coin"><span /><b>{t('koin', 'коины')}</b><em className="btn">{t("Do'kon", 'Магазин')}</em></div></> : null}
    {k === 'streak' ? <><h6>{t('Streyk', 'Страйк')}</h6><div className="coin"><i className="flame" /><div className="days">{[1, 1, 1, 1, 0, 0, 0].map((f, i) => <i key={i} className={f ? 'f' : ''} />)}</div></div></> : null}
    {k === 'ch' ? <><h6>{t('Oylik challenge', 'Челлендж месяца')}</h6><div className="prog"><i /></div></> : null}
    {k === 'live' ? <><h6>{t('Jonli dars', 'Живой урок')}</h6><div className="live"><i />{t('Efir hozir', 'Эфир сейчас')}</div><span className="join">{t("Darsga qo'shilish", 'Подключиться к уроку')}</span></> : null}
    {k === 'ai' ? <><h6>{t('Mentor yordami 24/7', 'Помощь ментора 24/7')}</h6><span className="bub">{t('Vazifada qotib qoldingizmi? Yozing', 'Застряли на задаче? Пишите')}</span></> : null}
  </div>;
}
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => {
    const W = W6();
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3, 4] : null;
    return <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 12, alignItems: 'start' }}>
      <div className="home">
        <div className="bar"><span>{t("O'QUVCHI · BOSH SAHIFA", 'УЧЕНИК · ГЛАВНАЯ')}</span><span>{t('chizma', 'схема')}<i /></span></div>
        {W.map((w, i) => <Widget key={w.k} k={w.k} cls={on ? (on.includes(i) ? 'on' : 'dim') : ''} />)}
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {(on || (beat >= 3 ? [0, 1, 2, 3, 4] : [])).map((i) => <div key={W[i].k} className="wg-card"><b>{W[i].h}</b>{t("Og'riq:", 'Боль:')} {W[i].pain}<br /><span className="s">{t('son', 'число')}: {W[i].son}</span></div>)}
        {beat === 0 ? <div className="mk-rule">{t("Har vidjet — bitta og'riqqa javob va o'z soni.", 'Каждый виджет — ответ на одну боль и своё число.')}</div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  7 · Amaliyot 1 — oltita vidjetni shoxiga qo'ying (Sort, amaliyot sifatida hisoblanadi)
// ============================================================
function Screen7(p) {
  const m = MDT[7];
  const N = NODES();
  const cols = [N.qiz.tx, N.tush.tx, N.nat.tx];
  const UZ = ["Qiziq bo'lsin", "Tushunarli bo'lsin", "Natija ko'rinsin"];
  const cards = m.cards.map((r) => ({ tx: unq(r[0]), to: cols[UZ.indexOf(r[1])], why: unq(r[2]) }));
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  8 · Xato qilib ko'ramiz — metrikalar qavatini olib tashlaymiz (act; tuzatish 3-segmentda)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  return <Lesson p={p} S={S8} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    if (!hit) return <><Tree max={0.92} /><button className="tr-x" onClick={() => b.answerAsk('x', 0)}>✕ {t('Metrikalarni olib tashlash', 'Убрать метрики')}</button></>;
    if (b.beat >= 3) return <>
      <Tree path={['qiz', 'dars', 'oy', 'top']} leafOk={[LEAVES().qiz[2]]} max={0.92} />
      <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 8 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t("Sonlar qaytdi: har tugunda nimani o'lchashni bilamiz, yo'l yana ko'rinadi.", 'Числа вернулись: в каждом узле понятно, что мерить, путь снова виден.')}</span></div>
    </>;
    return <>
      <Tree nom ask max={0.92} />
      <div className="mk-rule" style={{ marginTop: 8 }}><b>{t('Sonsiz', 'Без чисел')}</b> — {b.beat >= 2 ? t("har tortishuv his bilan hal bo'ladi: kim qattiqroq gapirsa", 'каждый спор решается ощущением: кто громче') : t('vidjetlar joyida, lekin qaysi biri ishlayapti?', 'виджеты на месте, но какой из них работает?')}</div>
    </>;
  }} />;
}

// ============================================================
//  9 · Tuzoqqa qaytamiz — uch birinchi ish daraxtda; mentorning tanlovi belgilangan
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const F = FIRST(), mine = loadPick();
    const on = beat === 1 ? [0, 1] : beat >= 2 ? [2] : [];
    return <>
      <div className="firsts">{F.map((x, i) => <div key={i} className={(beat === 0 || on.includes(i) || beat >= 3 ? 'on' : 'dim') + (mine === i ? ' mine' : '')}>
        <span className="l">{'ABC'[i]}</span>
        <div className="h">{mine === i ? <small>{t('Sizning tanlovingiz', 'Ваш выбор')}</small> : null}{x.h}</div>
        <div className={'v' + (beat >= 1 && (on.includes(i) || beat >= 3) ? (i === 2 ? ' g' : ' r') : '')}>{beat >= 1 && (on.includes(i) || beat >= 3) ? x.v : '…'}</div>
      </div>)}</div>
      {beat >= 2 ? <div style={{ marginTop: 8, animation: 'mk-up .45s ease both' }}><Tree hot={['top', 'oy', 'dars', 'ota']} leaves={false} max={0.8} /></div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · PM nima qiladi — NIMA · NEGA · QANDAY; 3-segmentda uch doira kesishmasi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => <>
    <div className="three">
      <div className={beat === 1 || beat >= 3 ? 'on' : ''}><h4 style={{ color: T.accent }}>{t('NIMA', 'ЧТО')}</h4><p>{t('nima quramiz — va nimani qurmaymiz', 'что строим — и что не строим')}</p><small>PM</small></div>
      <div className={beat === 1 || beat >= 3 ? 'on' : ''}><h4 style={{ color: T.purple }}>{t('NEGA', 'ЗАЧЕМ')}</h4><p>{t("qaysi og'riqni yechamiz, muvaffaqiyatni qaysi son ko'rsatadi", 'какую боль решаем, какое число покажет успех')}</p><small>PM</small></div>
      <div className={beat === 2 ? 'on' : 'off'}><h4 style={{ color: T.ink3 }}>{t('QANDAY', 'КАК')}</h4><p>{t('qanday quramiz: texnologiya, baza, arxitektura', 'как строим: технологии, база, архитектура')}</p><small>{t('muhandislar', 'инженеры')}</small></div>
    </div>
    {beat >= 2 ? <div className="venn">
      <span style={{ left: 20, top: 0, background: 'rgba(14,127,184,.16)', color: T.blue }}>{t('foydalanuvchi', 'пользователь')}</span>
      <span style={{ left: 140, top: 0, background: 'rgba(18,128,90,.16)', color: T.green }}>{t('biznes', 'бизнес')}</span>
      <span style={{ left: 80, top: 56, background: 'rgba(109,59,228,.14)', color: T.purple, paddingTop: 96 }}>{t('texnologiya', 'технологии')}</span>
      <b>PM</b>
    </div> : null}
  </>} />;
}

// ============================================================
//  11 · Tekshiruv 2 — PM'ning savoli emas (DocCheck: satr bosiladi)
// ============================================================
function Screen11(p) {
  const m = MDT[11];
  const fixed = (m.fixedNote || '').replace(/^.*?«(.*)»\s*$/, '$1');
  return <DocCheck {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} head={t('Uchrashuv', 'Встреча')} headTag={t('haftalik hisobot', 'еженедельный отчёт')}
    lines={m.lines.map((tx) => ({ tx }))} target={m.target} fixed={fixed} wrong={m.wrong || {}} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  12 · Lean sikl: gipoteza → tajriba → xulosa (haftalik hisobot misoli, raqamsiz)
// ============================================================
const S12 = mkS(12);
const CYC = () => [
  { h: t('Gipoteza', 'Гипотеза'), d: t("Hisobot olgan oilalar keyingi oyga ko'proq to'laydi", 'Семьи с отчётом чаще платят за следующий месяц'), x: 105, y: 0 },
  { h: t('Tajriba', 'Эксперимент'), d: t("ikki guruhga 4 hafta hisobot, ikki guruhga yo'q", 'двум группам 4 недели отчёт, двум — нет'), x: 210, y: 170 },
  { h: t('Xulosa', 'Выводы'), d: t("ikki guruhning to'lov ulushini solishtiramiz", 'сравниваем долю оплат в двух группах'), x: 0, y: 170 },
];
function Cycle({ on = [], ok = [], next }) {
  const C = CYC();
  return <div className="cyc">
    <svg viewBox="0 0 360 300"><defs><marker id="ca" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={T.ink3} /></marker></defs>
      <path d="M255,70 Q320,120 290,165" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#ca)" />
      <path d="M205,235 Q180,262 155,235" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#ca)" />
      <path d="M70,165 Q40,120 100,70" fill="none" stroke={next ? T.green : T.ink3} strokeWidth={next ? 3.5 : 2} markerEnd="url(#ca)" />
    </svg>
    {C.map((c, i) => <div key={i} className={'cn' + (on.includes(i) ? ' on' : '') + (ok.includes(i) ? ' ok' : '')} style={{ left: c.x, top: c.y }}><b>{c.h}</b>{c.d}</div>)}
    <div style={{ position: 'absolute', left: 140, top: 128, width: 80, textAlign: 'center', font: `800 22px/1 ${SANS}`, color: T.ink3 }}>↻</div>
  </div>;
}
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={({ beat }) => <>
    <Cycle on={beat === 0 ? [0] : beat === 1 ? [0, 1] : beat === 2 ? [2] : []} ok={beat >= 3 ? [0, 1, 2] : []} next={beat >= 2} />
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 8, animation: 'mk-up .45s ease both' }}><b>{t('Meta-misol:', 'Мета-пример:')}</b> {t('bu kurs ham gipoteza — sizning bahoingiz uning tajribasi, darslar shu bilan yaxshilanadi', 'этот курс — тоже гипотеза: ваша оценка — его эксперимент, по ней уроки улучшаются')}</div> : null}
  </>} />;
}

// ============================================================
//  13 · Tekshiruv 3 — tajribadan keyin nima (material: ikki teng ustun; isbot: yangi gipoteza)
// ============================================================
function Screen13(p) {
  const m = MDT[13];
  const bars = <div className="frac" style={{ gridTemplateColumns: '1fr', marginTop: 0 }}><div><div className="ba" style={{ display: 'flex', gap: 18, alignItems: 'flex-end', justifyContent: 'center', height: 74 }}>
    {[t('hisobot bilan', 'с отчётом'), t('hisobotsiz', 'без отчёта')].map((x) => <div key={x} style={{ textAlign: 'center' }}><div style={{ width: 70, height: 50, borderRadius: '6px 6px 0 0', background: '#E3E6EC' }} /><div style={{ font: `600 11px/1.2 ${MONO}`, color: T.ink3, marginTop: 4 }}>{x}</div></div>)}
  </div><div style={{ textAlign: 'center', fontWeight: 700, color: T.ink2, marginTop: 6 }}>{t("to'lov ulushi — bir xil", 'доля оплат — одинаковая')}</div></div></div>;
  const above = <div style={{ flex: '0 0 auto' }}>{bars}</div>;
  const after = <div><Cycle ok={[1]} on={[0]} next />
    <div className="wg-card" style={{ marginTop: 6 }}><b>{t('Yangi gipoteza (namuna)', 'Новая гипотеза (пример)')}</b>{t("Ota-ona hisobotni ochmayapti — kanal noto'g'ri", 'Родитель не открывает отчёт — неверный канал')}</div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  14 · Yangi g'oya daraxtda — shox → son → mahsulot (ChainBuild, amaliyot hisobiga kiradi)
// ============================================================
const S14 = mkS(14);
function Screen14(p) {
  const m = MDT[14];
  const slots = [t('Shox', 'Ветка'), t('Son', 'Число'), t('Mahsulot', 'Продукт')];
  const UZ = ['Shox', 'Son', 'Mahsulot'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S14} slots={slots} cards={cards} picture={() => <div className="wg-card" style={{ borderColor: T.blue, background: '#E8F4FB', alignSelf: 'flex-start' }}><b>{t("Yangi g'oya", 'Новая идея')}</b>{t('darsdan keyin uch daqiqalik takrorlash', 'трёхминутное повторение после урока')}</div>} />;
}

// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59: javob o'ylab topilmaydi; darsga chiqmaydi)
// ============================================================
const P15 = ["Bolalar uchun dasturlash o'quv markazida o'quvchilar kursni oxirigacha tugatishi uchun 5 ta g'oya ber.",
  "Bolalar uchun dasturlash o'quv markazida maqsad: o'quvchilar kursni oxirigacha tugatsin. Maqsad daraxti: tugatish ← oydan oyga o'tish ← (darsga faol kelish, ota-ona natijani ko'rishi) ← (qiziq bo'lsin, tushunarli bo'lsin, natija ko'rinsin). 5 ta g'oya ber. Har biri uchun yoz: daraxtning qaysi shoxiga tegadi, qaysi sonni siljitadi (kimlardan qanchasi), qaysi og'riqni yechadi."];
function Screen15(p) { return <PmAiWait p={p} kicker={t("5-bosqich · AI g'oyalari", '5-й этап · Идеи AI')} title={t("AI «kursni tugatish»ni oshirish uchun g'oyalar beradi. Har biri daraxtning qaysi soniga tegadi?", 'AI даёт идеи, как повысить «доходимость до конца». К какому числу дерева относится каждая?')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini ro'yxatidagi qaysi g'oyaning daraxtda yo'li yo'q? O'sha qatorni bosing", 'У какой идеи из списка Gemini нет пути по дереву? Нажмите на эту строку')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda maqsad daraxti (isbot — maqsad soni kasr bilan)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const RE17 = /(ulush|foiz|%|soni|nechta|qanchasi|dan\b)/i;
const PROOF17 = {
  get label() { return t('Maqsadingizning soni', 'Число вашей цели'); },
  get placeholder() { return t('kimlardan qanchasi — bir gapda', 'сколько из кого — одной фразой'); },
  check: (v) => {
    if (v.split(/\s+/).filter(Boolean).length < 4 || !RE17.test(v)) return t("Son kasr bo'lsin: kimlardan qanchasi (masalan, «hisobot olgan oilalardan keyingi oyga to'laganlar ulushi»).", 'Число — дробью: сколько из кого (например, «доля семей с отчётом, оплативших следующий месяц»).');
    return true;
  },
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — ikki o'quvchi darsi, to'rt xato, savollar (App.jsx: m1-02 → 2-Modul, m2-07 → 3-Modul)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('2-Modul · 2-dars', '2-й модуль · урок 2'), h: t('Kim mening foydalanuvchim?', 'Кто мой пользователь?'), n: t('18 ekran · m1-02', '18 экранов · m1-02'), li: [t('sayt aniq odamlar uchun ochiladi', 'сайт открывается для конкретных людей'), t("«hamma uchun» — hech kim uchun; birinchi savol — KIM", '«для всех» — ни для кого; первый вопрос — КТО')] },
  { lv: t('3-Modul · 8-dars', '3-й модуль · урок 8'), h: t("Dekompozitsiya — ochilish ro'yxati", 'Декомпозиция — список к открытию'), n: t('18 ekran · m2-07', '18 экранов · m2-07'), li: [t("katta rejani bo'laklash", 'разбить большой план'), t('birinchi versiyaga nima kiradi — va nega aynan uchta', 'что входит в первую версию — и почему именно три')] },
];
const E18 = () => [
  [t("«Hamma uchun»", '«Для всех»'), t('foydalanuvchi aniq emas', 'пользователь не определён'), t('Bitta aniq odamni ayting', 'Назовите одного конкретного человека')],
  [t("Ro'yxatga hammasini yozadi", 'Пишет в список всё'), t('birinchi versiya katta', 'первая версия огромная'), t('Birinchi versiyaga nima kirmaydi?', 'Что не войдёт в первую версию?')],
  [t("Sonsiz maqsad: «ko'p odam ishlatsin»", 'Цель без числа: «пусть пользуются многие»'), t("tugunda son yo'q", 'в узле нет числа'), t('Kimlardan qanchasi?', 'Сколько из кого?')],
  [t("Bezak vidjet: «chiroyli bo'lsin»", 'Виджет-украшение: «чтобы красиво»'), t("daraxtda yo'li yo'q", 'нет пути по дереву'), t('Qaysi shox va qaysi son?', 'Какая ветка и какое число?')],
];
const QA18 = () => [
  [t('«PM dasturchimi?»', '«PM — это программист?»'), t("Yo'q: PM nima va nega qurishni hal qiladi, dasturchi qanday quradi; kichik jamoada bitta odam ikkalasini qiladi.", 'Нет: PM решает, что и зачем строить, программист — как; в маленькой команде один человек делает оба.')],
  [t('«Nega birinchi versiya kichik?»', '«Почему первая версия маленькая?»'), t('Tezroq tekshirish uchun: gipoteza haftalarda emas, kunlarda tekshiriladi.', 'Чтобы быстрее проверить: гипотеза проверяется за дни, а не недели.')],
  [t('«Daraxtni kim chizadi?»', '«Кто рисует дерево?»'), t('Jamoa birga; PM uni yangilab turadi.', 'Команда вместе; PM его обновляет.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => <>
    <div className="pm-cards3" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>{L18().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 2 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 2 ? <div className="pm-err" style={{ marginTop: 10 }}>{E18().map((e, i) => <div key={i} className={beat === 2 ? 'on' : ''}><b>{e[0]}</b><span className="w">{e[1]}</span><span className="s">«{e[2]}»</span></div>)}</div> : null}
    {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
  </>} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol (umumiy PmFinal; matn MDT[19])
// ============================================================
const FINAL = MDT[19].final;
function Screen19(p) { return <PmFinal p={p} n={19} />; }

// ============================================================
//  20 · Yakun — oltita band daraxt ustida, uyga vazifa, eslatma (.md)
// ============================================================
const BANDS20 = () => [
  { h: t('Qavatlar', 'Этажи'), t: t("Katta maqsad qavatlarga bo'linadi; har qavatda kichikroq va tezroq ko'rinadigan son.", 'Большая цель делится на этажи; на каждом — число поменьше и побыстрее.') },
  { h: t("Pastdan o'qish", 'Чтение снизу'), t: t("Daraxt pastdan o'qiladi: vidjet → qiziq yoki tushunarli → keldi → davom etdi → oxirigacha yetdi.", 'Дерево читается снизу: виджет → интересно или понятно → пришёл → продлил → дошёл до конца.') },
  { h: t('Vidjetlar', 'Виджеты'), t: t("Platformadagi har vidjet — bitta og'riq va bitta son; hech biri chiroy uchun emas.", 'Каждый виджет платформы — одна боль и одно число; ни один не для красоты.') },
  { h: t('Avval son', 'Сначала число'), t: t("Sonsiz daraxt — ro'yxat; birinchi ish — eng zaif qavatni topish.", 'Дерево без чисел — список; первое дело — найти самый слабый этаж.') },
  { h: t('PM va sikl', 'PM и цикл'), t: t('PM: nima va nega; qanday — muhandislar. Sikl: gipoteza → tajriba → xulosa, son bilan.', 'PM: что и зачем; как — инженеры. Цикл: гипотеза → эксперимент → выводы, по числу.') },
  { h: t('Sinf', 'Класс'), t: t("2-Modul 2-dars, 3-Modul 8-dars; «hamma uchun» emas — aniq odam; «bu qaysi sonni siljitadi?»", '2-й модуль, урок 2; 3-й модуль, урок 8; не «для всех» — конкретный человек; «какое число это сдвигает?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 30–40 daqiqa', 'Домашнее задание · 30–40 минут'),
  rows: [
    [t('Maqsad daraxti', 'Дерево целей'), t("mahsulot.md → ## Maqsad daraxti: maqsad, son, oraliq son, mahsulot", 'mahsulot.md → ## Maqsad daraxti: цель, число, промежуточное число, продукт')],
    [t('Gipoteza', 'Гипотеза'), t("## Gipoteza: «agar …, unda … dan … ga, chunki …» + qanday tajriba bilan tekshirasiz", '## Gipoteza: «если …, то … с … до …, потому что …» + каким экспериментом проверите')],
    [t('Bitta vidjetning yo\'li', 'Путь одного виджета'), t("platformadagi beshta vidjetdan bittasi: daraxtda tepagacha yo'li", 'один из пяти виджетов платформы: путь по дереву до вершины')],
    [t('Topshirish', 'Сдача'), t('git push → repo linki platformadagi uyga vazifaga', 'git push → ссылку на репозиторий — в домашнее задание на платформе')],
  ],
});
const CHECK20 = () => t("daraxtda har qavatda son (kimlardan qanchasi) · gipotezada A va B · vidjet yo'li tepagacha uzilmagan", 'на каждом этаже дерева число (сколько из кого) · в гипотезе есть A и B · путь виджета до вершины без разрывов');
const CHEAT20 = `# PM ishi: maqsaddan mahsulotgacha (mentor eslatmasi)

## Markaz daraxti (1-manba)
O'quvchi o'qishni oxirigacha tugatadi — oxirigacha yetganlar ulushi
└ Oydan oyga o'tadi — qayta to'lov · ketib qolish
  ├ Darslarga faol keladi — davomat
  │ ├ Qiziq bo'lsin: koin · reyting · streyk · ivent · Kahoot
  │ └ Tushunarli bo'lsin: AI yordamchi · support'ga yozilish · Telegram AI bot · dars analitikasi · mentor ko'rsatkichlari
  └ Ota-ona natijani ko'radi — o'z vaqtida to'lov
    └ Natija ko'rinsin: Farzandim bot · Demo Day · haftalik hisobot · kurator qo'ng'irog'i · yo'l xaritasi

## Pastdan o'qish
vidjet ishladi → qiziq / tushunarli → darsga keldi → ota-ona davom ettirdi → oxirigacha yetdi.
Vidjetni avval o'zidan bir qavat yuqoridagi son bilan tekshiring.

## Avval son
Sonsiz daraxt — ro'yxat. Birinchi ish — qaysi qavatda son eng past, shuni topish; yechim o'sha qavatdan.

## PM'ning uch savoli
NIMA — nima quramiz va nimani qurmaymiz · NEGA — qaysi og'riq, qaysi son · QANDAY — muhandislar.
PM boshliq emas: noaniqlikni olib tashlaydi (foydalanuvchi · biznes · texnologiya).

## Sikl
Gipoteza → tajriba → xulosa (son bilan) → yangi gipoteza. Farq yo'q ham natija.

## AI'ga topshiriq (qolip)
Maqsad: … . Maqsad daraxti: … ← … ← … . 5 ta g'oya ber. Har biri uchun yoz: qaysi shoxga tegadi, qaysi sonni siljitadi (kimlardan qanchasi), qaysi og'riqni yechadi.

## Sinfga tayyorgarlik
- 2-Modul 2-dars «Kim mening foydalanuvchim?» · 3-Modul 8-dars «Dekompozitsiya — ochilish ro'yxati»
- To'rt xato: «hamma uchun» · hammasi ro'yxatda · sonsiz maqsad · bezak vidjet.
- Javobni aytmang — «bu qaysi sonni siljitadi?» deb so'rang.

## O'qish uchun
Eric Ries, «The Lean Startup».
`;
const NEXT20 = () => ({ t: t('CustDev — intervyuda haqiqat qanday olinadi', 'CustDev — как получить правду на интервью'), d: t("daraxtdagi og'riq haqiqiymi — odamlarning o'zidan qanday bilasiz", 'настоящая ли боль в дереве — как узнать у самих людей') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="pm-ishi-eslatma.md" next={NEXT20()}
    picture={(k) => {
      const STK = LEAVES().qiz[2];
      if (k === 1) return <Tree hot={['top', 'oy', 'dars', 'ota']} leaves={false} max={0.82} />;
      if (k === 2) return <Tree path={['qiz', 'dars', 'oy', 'top']} leafOk={[STK]} max={0.82} />;
      if (k === 3) return <Tree hot={['qiz', 'tush', 'nat']} max={0.82} />;
      if (k === 4) return <Tree nom ask max={0.82} />;
      return <Tree max={0.82} />;
    }} />;
}

// ============================================================
//  Muqova va ildiz. 20 ekran; 15–16 (AI) — Gemini natijasi kelguncha «kutilmoqda» ekrani (darsga chiqmaydi).
// ============================================================
function Cover({ onStart, resume }) {
  return (
    <div className="mk-cover"><div className="card n1-cv">
      <div className="tx">
        <p className="mk-eyebrow">{t(EYEBROW, 'Курс для менторов · Продуктовый менеджмент')}</p>
        <h1>{t(LESSON_TITLE, 'Работа PM: от цели к продукту')}</h1>
        <p className="af">{t('Bu darsdan keyin siz', 'После этого урока вы')}</p>
        <ul className="ok">
          {t(["katta maqsadni qavatma-qavat sonlar orqali kichik mahsulotlargacha tushirasiz", "har vidjetning yo'lini daraxt bo'ylab tepagacha o'qiysiz va birinchi ishni sondan boshlaysiz", "PM ishini — nima va nega — va gipoteza → tajriba → xulosa siklini o'quvchilarga tushuntira olasiz"],
            ['раскладываете большую цель через числа по этажам до маленьких продуктов', 'читаете путь каждого виджета по дереву до вершины и начинаете с числа', 'можете объяснить ученикам работу PM — что и зачем — и цикл гипотеза → эксперимент → выводы']).map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="meta">{t("Ovozli dars · taxminan 1 soat · Kerak: GitHub'dagi mahsulot kartangiz (mahsulot.md)", 'Урок со звуком · около 1 часа · Нужно: ваша карточка продукта на GitHub (mahsulot.md)')}</p>
        <CoverStart onStart={onStart} resume={resume} />
      </div>
      <div className="pic" style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><Tree path={['qiz', 'dars', 'oy', 'top']} leafOk={[LEAVES().qiz[2]]} max={0.62} /></div></div>
    </div></div>
  );
}
const SCREENS = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen12, Screen13, Screen14, Screen15, Screen16, Screen17, Screen18, Screen19, Screen20];
const PRACTICE_IDX = [SCREENS.indexOf(Screen7), SCREENS.indexOf(Screen14), SCREENS.indexOf(Screen17)]; // M60: havola bo'yicha
export default function PmIshiMentorLesson({ studentName, lang = 'uz', onFinished, startAt }) {
  setLang(lang);
  useCss();
  useCssN1();
  useCssPmx();
  useCssPms();
  useCssPm2Base();
  useCssTr();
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
