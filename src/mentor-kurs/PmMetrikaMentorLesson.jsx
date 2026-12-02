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
//  PM mentor darsi MATNLARI — AVTO: feedback/F-1201-20-pm-mentor-kurs/dev/pm-matn.py (manba: d09-Metrika-mentor-v1.md)
//  QO'LDA TAHRIRLANMAYDI: matn MD'da o'zgaradi, keyin skript qayta yurgiziladi.
// ============================================================
const MDT = {
 "1": {
  "type": "Lesson",
  "kicker": "Kirish",
  "eyebrow": "Mentor kursi · Mahsulot menejmenti",
  "title": "Haftalik hisobot ikki haftadan beri ishlayapti. Ishlayaptimi? Javobingizni tanlang",
  "seg": [
   [
    "a",
    "PRD bo'yicha birinchi qadam ishga tushdi. <b>Endi asosiy savol</b>: ishlayaptimi?",
    "Oldingi darsda PRD yozdingiz va agent birinchi qadamni yig'di. Tasavvur qiling, haftalik hisobot ikki haftadan beri ishlayapti. Endi asosiy savol: u ishlayaptimi?"
   ],
   [
    "b",
    "Uchta javob. <b>O'zingiz shunday deysiz</b> deganini tanlang",
    "Ekranda uchta javob: ha, ota-onalarga yoqdi; ko'p odam kirdi; hozircha bilmayman. Rahbaringiz so'rasa, qaysi birini aytgan bo'lardingiz? Bittasini bosing.",
    "<b>Uchta javobdan birini</b> bosing"
   ],
   [
    "c",
    "Har javobga bitta savol: <b>kechagi qiymati qancha?</b>",
    "Endi har javobga bitta savol beramiz: kechagi qiymati qancha? Yoqdi degan gapning kechagi qiymati yo'q. Ko'p odam ham qancha ekanini aytmaydi. Bilmayman esa halol boshlanish: bugun shuni bilishni o'rganamiz."
   ],
   [
    "d",
    "Bugun yetti bosqich: <b>metrika, bosh raqam, voronka, qaytish</b>, AI va kartangiz",
    "Dars yetti bosqichdan iborat. Avval metrika nimaligi va uning uch darajasi, keyin kechikuvchi va oldindan ko'rsatuvchi sonlar. Bosh raqamni tanlaymiz, voronkada odamlar qayerda yo'qolishini va ular qaytadimi, ko'ramiz. Oxirida AI hisobini tekshirasiz va kartangizni to'ldirasiz."
   ]
  ]
 },
 "2": {
  "type": "Lesson",
  "kicker": "1-bosqich · Metrika nima",
  "title": "Metrika — kecha uchun qiymatini aytish mumkin bo'lgan son; qolgani maqsad va istak",
  "seg": [
   [
    "a",
    "Kursdagi <b>to'rtinchi tuzoq</b>: u mahsulot ishga tushgandan keyin keladi",
    "Bu kursning to'rtinchi tuzog'i va u ishga tushgandan keyin keladi. Ishlayaptimi, degan savolga ko'pincha ha, shekilli, deb javob berishadi. Sonsiz mahsulotda faqat his bor."
   ],
   [
    "b",
    "His <b>doim muallif tarafida</b>: o'z mahsulotingiz yaxshi ishlayotgandek tuyuladi",
    "Muammo shundaki, his doim muallif tarafida. O'z mahsulotingiz har doim yaxshi ishlayotgandek tuyuladi: siz uni yaxshi ko'rasiz va ishlatayotgan bir-ikki odamni eslaysiz. Ishlatmaganlarni esa ko'rmaysiz."
   ],
   [
    "c",
    "Metrika — <b>kasr</b>: surat, maxraj va davr; kechagi qiymati aytiladi",
    "Metrika bu kecha uchun qiymatini aytish mumkin bo'lgan son. U kasr: surat, maxraj va davr. Masalan, kecha yuborilgan ikki yuz hisobotdan bir yuz ellik tasi ochildi, yetmish besh foiz. Bu son shartli misol."
   ],
   [
    "d",
    "Xulosa: «ishlayaptimi?»ga <b>his bilan emas, kechagi son bilan</b> javob beriladi",
    "Xulosa: ishlayaptimi degan savolga his bilan emas, kechagi son bilan javob beriladi. Kecha uchun qiymatini ayta olmasangiz, bu hali metrika emas. Bu son bilan maqsad va harakatni chalkashtirmaslik kerak, keyingi ekranda shuni ko'ramiz."
   ]
  ]
 },
 "3": {
  "type": "Lesson",
  "kicker": "1-bosqich · Metrika nima",
  "title": "Uch daraja: maqsad — yo'nalish, metrika — son, harakat — sonni siljitishi kerak bo'lgan ish",
  "seg": [
   [
    "a",
    "Hamma chalkashtiradigan <b>uchta daraja</b>: maqsad, metrika va harakat",
    "Metrika haqida eng ko'p chalkashlik shu yerda: uchta daraja bitta narsa deb o'ylanadi. Ular maqsad, metrika va harakat."
   ],
   [
    "b",
    "Maqsad — <b>yo'nalish</b>: «o'quvchilar faol». Uni sanab bo'lmaydi",
    "Maqsad yo'nalish: o'quvchilar faol bo'lsin. U muhim, lekin sanalmaydi: kecha o'quvchilar qanchalik faol edi, deb so'rab bo'lmaydi."
   ],
   [
    "c",
    "Metrika — son, <b>harakat</b> — uni siljitishi kerak bo'lgan ish",
    "Metrika son: bu hafta o'z vaqtida topshirilgan uy vazifalari oltmish to'rt foiz. U har hafta bir xil, bahssiz sanaladi. Harakat esa shu sonni siljitishi kerak bo'lgan ish: darsning boshida uy vazifasini ko'rib chiqish. Harakat aynan shu son bilan tekshiriladi."
   ],
   [
    "d",
    "Xulosa: ikki test — <b>kecha qiymati bormi, maxraj bormi</b>; yo'q bo'lsa — maqsad yoki sanagich",
    "Xulosa: ikki test bor. Kecha uchun qiymatini ayta olasizmi? Yo'q bo'lsa, bu maqsad. Maxraj bormi? Yo'q bo'lsa, bu sanagich, metrika emas. Ikkinchi testni hozir o'zingiz buzib ko'rasiz."
   ]
  ]
 },
 "4": {
  "type": "Lesson",
  "kicker": "1-bosqich · Metrika nima",
  "title": "«40 ta uy vazifasi topshirildi» — maxrajsiz bu son yaxshimi yoki yomonmi, hech kim aytolmaydi",
  "seg": [
   [
    "x",
    "Hisobotda «40 ta uy vazifasi topshirildi» deyiladi. <b>Maxrajni olib tashlang</b>",
    "Ko'p hisobotda shunday gap bor: bu hafta qirqta uy vazifasi topshirildi. Ekranda u kasr bilan yozilgan. Maxraj yonidagi olib tashlash tugmasini bosing va nima qolishini ko'ring.",
    "Maxraj yonidagi <b>«✕ Maxrajni olib tashlash»</b> tugmasini bosing"
   ],
   [
    "a",
    "«40 ta» qoldi. Ikki guruhga qarang: <b>bir xil son, butunlay boshqa holat</b>",
    "Qirqta qoldi. Endi ikki guruhga qarang. Birinchisida o'n ikki o'quvchi va to'rtta vazifa, qirqta yaxshi natija. Ikkinchisida yigirma o'quvchi, qirqta esa yarmi. Son bir xil, holat butunlay boshqa."
   ],
   [
    "b",
    "Maxrajsiz son <b>yaxshimi yoki yomonmi</b>, aytib bo'lmaydi — bu sanagich",
    "Maxrajsiz son yaxshimi yoki yomonmi, hech kim aytolmaydi. Bu sanagich: u faqat o'sadi va doim yaxshi ko'rinadi. Shuning uchun hisobotlarda sanagichlar ko'p uchraydi."
   ],
   [
    "c",
    "Demak, <b>maxraj qaytadi</b>: 48 dan 40 — 83 %, 80 dan 40 — 50 %",
    "Demak, sabab bitta: maxraj olib tashlandi. Tuzatish: maxraj qaytdi. Birinchi guruhda qirq sakkizdan qirq, sakson uch foiz. Ikkinchisida saksondan qirq, ellik foiz. Endi qaysi guruhga yordam kerakligi ko'rinadi."
   ]
  ]
 },
 "5": {
  "type": "FindAll",
  "kicker": "Tekshiruv 1",
  "eyebrow": "Tekshiruv · 1 / 5 — hammasini toping",
  "title": "Oltita gapdan uchtasi metrika emas: maqsad yoki sanagich. Ularni toping",
  "lockHint": "Uchta gapni toping",
  "items": [
   [
    "1",
    "«Darslarga qiziqish»",
    "ha — maqsad",
    "«Davomat: kelganlar ÷ kelishi kerak bo'lganlar · hafta»"
   ],
   [
    "2",
    "«O'z vaqtida topshirilgan uy vazifalari ÷ berilgan vazifalar · hafta»",
    "yo'q",
    "—"
   ],
   [
    "3",
    "«Ota-onalar mamnun»",
    "ha — maqsad",
    "«Haftalik hisobotni ochgan ota-onalar ÷ hisobot olganlar · hafta»"
   ],
   [
    "4",
    "«Jami 1 200 ta topshirilgan vazifa»",
    "ha — sanagich",
    "«Topshirilgan ÷ berilgan · hafta»"
   ],
   [
    "5",
    "«5+ kun faol bo'lmagan o'quvchilar ÷ guruhdagilar · bugun»",
    "yo'q",
    "—"
   ],
   [
    "6",
    "«Darsdan qolgandan keyin keyingi darsga kelganlar ÷ qolganlar · oy»",
    "yo'q",
    "—"
   ]
  ],
  "q": "Endi o'zingiz toping. Birinchi tekshiruv. Ekranda oltita gap. Uchtasi metrika emas: maqsad yoki sanagich. Ularni bosing.",
  "ok": "Uchalasini topdingiz. Qiziqish va mamnunlik maqsad, ularning kechagi qiymati yo'q. Jami ming ikki yuz esa sanagich, maxraji yo'q. Ular metrikaga aylandi: davomat, ochilgan hisobotlar ulushi va topshirilgan vazifalar ulushi. Demak, har gapni ikki testdan o'tkazing: kecha qiymati va maxraj.",
  "hint": "Har gapga ikki savol: kecha nechchi edi? Nimaga bo'linadi?",
  "task": "Qoida: metrika — surat ÷ maxraj · davr, kecha uchun qiymati aytiladi. <b>Metrika bo'lmaganlarini bosing</b> — ular metrikaga aylanadi."
 },
 "6": {
  "type": "Lesson",
  "kicker": "2-bosqich · Kech va oldindan",
  "title": "Mahsulot pul topishi kerak — to'g'ridan yoki ushlab qolish orqali; lekin pul eng oxirida keladi",
  "seg": [
   [
    "a",
    "Pul topmaydigan mahsulot — <b>sevimli ish</b>: muallifning g'ayrati tugaguncha yashaydi",
    "Metrikadan oldin bitta qoida. Har mahsulot pul topishi kerak. Aks holda u sevimli ish: muallifning g'ayrati yoki birovning budjeti tugaguncha yashaydi, keyin foydasi bilan birga yopiladi."
   ],
   [
    "b",
    "Pul topish — bu <b>foydalanuvchidan pul olish</b> emas: koin o'quvchiga hech narsa turmaydi",
    "Pul topish foydalanuvchidan pul olish degani emas. Koin o'quvchiga bir so'm ham turmaydi. Lekin u vazifa qiladi, o'quvchi qoladi va markaz keyingi oyni oladi. Pul ushlab qolish orqali keladi."
   ],
   [
    "c",
    "Har funksiyaga savol: <b>to'g'ridan yoki ushlab qolish orqali</b> pulga qanday aylanadi?",
    "Shuning uchun har funksiyaga bitta savol: bu to'g'ridan yoki ushlab qolish orqali pulga qanday aylanadi? Javob bo'lmasa, funksiya keyin ro'yxatiga."
   ],
   [
    "d",
    "Xulosa: pulning <b>yoqimsiz xususiyati</b> bor — u eng oxirida keladi",
    "Xulosa: mahsulot pul topishi kerak, lekin pulning yoqimsiz xususiyati bor: u eng oxirida keladi. Pul kelganda biror narsani o'zgartirishga kech bo'ladi. Keyingi ekranda bu nimani anglatishini ko'ramiz."
   ]
  ]
 },
 "7": {
  "type": "Lesson",
  "kicker": "2-bosqich · Kech va oldindan",
  "title": "Pul — kechikuvchi metrika; boshqarish faqat oldindan ko'rsatuvchilar bilan mumkin",
  "seg": [
   [
    "a",
    "Kechikuvchi: <b>tushum, uzaytirish, bitiruv</b> — natijani juda kech ko'rsatadi",
    "Kechikuvchi metrikalar natijani ko'rsatadi, lekin kech: oylik tushum, uzaytirish va to'lovlar, bitiruvgacha yetganlar. Ular bir oydan keyin keladi va o'zgartiradigan narsa qolmaydi: o'quvchi allaqachon ketgan."
   ],
   [
    "b",
    "Oldindan ko'rsatuvchi: <b>davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar</b> — bugun ko'rinadi",
    "Oldindan ko'rsatuvchi metrikalar bugun ko'rinadi va ularga mentor ta'sir qiladi: shu haftalik davomat, o'z vaqtida topshirilgan vazifa, besh kundan ortiq faol bo'lmaganlar, darsdan qolgandan keyin qaytdimi."
   ],
   [
    "c",
    "Biri ikkinchisini tortadi: <b>bu hafta vazifa → keyingi hafta keldi → uzaytirish</b>",
    "Ular bir-birini tortadi: bu hafta vazifani o'z vaqtida topshirdi, keyingi hafta darsga keldi, ota-ona natijani ko'rdi, bir oydan keyin uzaytirdi. Faqat pulga qarash orqa ko'zgu bilan mashina haydash bilan barobar."
   ],
   [
    "d",
    "Xulosa: boshqarish <b>faqat oldindan ko'rsatuvchilar bilan</b>; mentorlar panelida ham ular birinchi",
    "Xulosa: boshqarish faqat oldindan ko'rsatuvchi sonlar bilan mumkin. Shuning uchun mentorlar guruh panelida birinchi bo'lib faollik, vazifalar va faollik pasayishi turadi. Bular siz har hafta ta'sir qiladigan sonlar."
   ]
  ]
 },
 "8": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 2",
  "eyebrow": "Tekshiruv · 2 / 5",
  "title": "Haftalik hisobot uchun qaysi son oldindan ko'rsatuvchi — bugun ko'rinadi va unga ta'sir qilsa bo'ladi?",
  "q": "Ikki turni ko'rdingiz, tekshirib olaylik. Ikkinchi tekshiruv. Haftalik hisobot uchun to'rtta son. Qaysi biri oldindan ko'rsatuvchi? Variantni tanlang.",
  "ok": "To'g'ri. Hisobotni ochish shu haftaning o'zida ko'rinadi va unga ta'sir qilsa bo'ladi: vaqtni, kanalni, sarlavhani o'zgartirish mumkin. To'lov, bitiruv va tushum kechikuvchi: ular oylar o'tib keladi. Demak, mahsulotni bugun ko'rinadigan son bilan boshqaring.",
  "okShort": "Hisobotni ochish — bu hafta ko'rinadi; qolganlari — oylar o'tib.",
  "hint": "Qaysi son shu haftaning o'zida o'zgaradi?",
  "demak": "Mahsulotni bugun ko'rinadigan son bilan boshqaring.",
  "correct": 0,
  "opts": [
   "Shu hafta hisobotni ochgan ota-onalar ÷ hisobot olganlar",
   "Keyingi oyga to'lagan oilalar ÷ hisobot olgan oilalar",
   "Bitiruvgacha yetgan o'quvchilar ÷ boshlagan o'quvchilar",
   "Markazning shu chorakdagi tushumi, so'mda, oldingi chorak bilan"
  ],
  "wrong": {
   "1": "To'lov oy oxirida — kechikuvchi.",
   "2": "Bitiruv — bir yildan ortiq.",
   "3": "Tushum — eng kech keladigan son."
  }
 },
 "9": {
  "type": "Lesson",
  "kicker": "3-bosqich · Bosh raqam",
  "title": "Bosh raqam — qiymat yashaydigan bitta son; pul emas; ostida uch-beshta yordamchi",
  "seg": [
   [
    "a",
    "Oldindan ko'rsatuvchilar ko'p. <b>Bittasi qolganlaridan muhimroq</b> — bosh raqam",
    "Oldindan ko'rsatuvchi sonlar ko'p. Ular orasida bittasi qolganlaridan muhimroq: foydalanuvchi uchun qiymat aynan shu sonda yashaydi. Uni bosh raqam, inglizcha North Star deyishadi."
   ],
   [
    "b",
    "Airbnb — <b>bron qilingan kechalar</b>, Spotify — <b>tinglangan daqiqalar</b>; hech birida tushum emas",
    "Airbnb'da bosh raqam bron qilingan kechalar, Spotify'da tinglangan daqiqalar. Hech birida tushum emas. Pul bosh raqamning natijasi: kechalar komissiya beradi, daqiqalar obuna beradi."
   ],
   [
    "c",
    "Haftalik hisobotning bosh raqami: <b>ota-onalar ochgan hisobotlar ulushi</b>, haftasiga",
    "Haftalik hisobotda qiymat ota-ona hisobotni ochib, farzandi haftasini ko'rganda paydo bo'ladi. Demak, bosh raqam: ochilgan hisobotlar yuborilganlarga bo'linadi, haftasiga. Ostida uchta yordamchi: mentorga kechki xabarlar, ish linkini bosganlar va mentor tuzatib yuborganlari."
   ],
   [
    "d",
    "Xulosa: bosh raqam <b>bitta, qiymat haqida, pul emas</b>; yordamchilar uni tushuntiradi",
    "Xulosa: bosh raqam bitta, u foydalanuvchi uchun qiymat haqida va biznes bilan birga o'sadi. Yordamchilar uni tushuntiradi: bosh raqam tushsa, qaysi qismda muammo ekanini ko'rsatadi. O'quvchilaringiz buni yettinchi modulda o'rganadi."
   ]
  ]
 },
 "10": {
  "type": "Lesson",
  "kicker": "4-bosqich · Voronka",
  "title": "Voronka: har qadamda kimdir yo'qoladi; eng teshik qadam tuzatiladi — hammasi emas",
  "seg": [
   [
    "a",
    "Bosh raqam tushsa, <b>qayerda yo'qolishini</b> qanday bilamiz? Voronka bilan",
    "Bosh raqam tushsa, odamlar qayerda yo'qolayotganini qanday bilamiz? Buning uchun voronka bor. Haftalik hisobotning voronkasi to'rt qadam. Sonlar shartli misol."
   ],
   [
    "b",
    "Qadam konversiyasi: <b>keyingi ÷ oldingi</b>. Ikki yuzdan bir yuz ellik — 75 %",
    "Har qadamning konversiyasi keyingi son oldingisiga bo'linadi. Ikki yuz hisobot yuborildi, bir yuz ellik tasi ochildi, yetmish besh foiz. Ochilganlardan bir yuz yigirma tasi oxirigacha ko'rildi, sakson foiz."
   ],
   [
    "c",
    "Eng katta yo'qotish: <b>ko'rildi → link</b>, yigirma besh foiz. Oxirigacha — o'n besh foiz",
    "Oxirigacha ko'rganlardan faqat o'ttiz kishi ish linkini bosdi, yigirma besh foiz. Bu eng katta yo'qotish. Butun voronka bo'yicha esa ikki yuzdan o'ttiz, o'n besh foiz."
   ],
   [
    "d",
    "Xulosa: <b>eng teshik qadamni</b> tuzating: balki ish linki hisobotning eng pastida",
    "Xulosa: hamma qadamni birdan tuzatmang, eng teshigini tuzating. Bizda bu ish linki: balki u hisobotning eng pastida va ko'rinmaydi. Sizning guruhingizda ham voronka bor: darsga keldi, amaliyotni boshladi, vazifani ochdi, topshirdi, o'z vaqtida topshirdi."
   ]
  ]
 },
 "11": {
  "type": "Calc",
  "kicker": "Amaliyot 1 / 2",
  "eyebrow": "Hozir o'zingizda · 3–5 daqiqa",
  "title": "O'nta oilaning hodisalar jadvali: «ochildi» qadamining konversiyasini hisoblang",
  "lockHint": "Konversiyani hisoblab yozing",
  "seg": [
   [
    "a",
    "Endi siz: haqiqiy ishda son <b>hodisalar jadvalidan</b> hisoblanadi",
    "Endi o'zingiz hisoblaysiz. Haqiqiy ishda sonlar tayyor kelmaydi, ular hodisalar jadvalidan hisoblanadi: sana, kim va nima qildi. Ekranda o'nta oilaning bir haftalik jadvali, shartli misol."
   ],
   [
    "b",
    "Ochilganlarni sanang va <b>yuborilganlarga bo'ling</b>; natijani foizda yozing",
    "Yuborildi hodisalarini va ochildi hodisalarini sanang. Ochilganlarni yuborilganlarga bo'ling va natijani foizda isbot maydoniga yozing. Saralash tugmasi sanashni osonlashtiradi."
   ],
   [
    "c",
    "Foiz to'g'ri bo'lmaguncha Davom ochilmaydi. <b>Demak, sonni o'zingiz jadvaldan chiqarasiz</b>",
    "Foiz to'g'ri bo'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz konversiyani o'zingiz jadvaldan hisoblaysiz va surati hamda maxraji qayerdan kelganini bilasiz."
   ]
  ],
  "q": null,
  "ok": null
 },
 "12": {
  "type": "DocCheck",
  "kicker": "Tekshiruv 3",
  "eyebrow": "Tekshiruv · 3 / 5 — qaysi qadam?",
  "title": "Guruh voronkasi: qaysi qadamda eng ko'p o'quvchi yo'qoladi? O'sha qadamni bosing",
  "lines": [
   "Darsga keldi — 12",
   "Amaliyotni boshladi — 11 (92 %)",
   "Uy vazifasini ochdi — 10 (91 %)",
   "Topshirdi — 5 (50 %)",
   "O'z vaqtida topshirdi — 4 (80 %)"
  ],
  "target": 3,
  "fixedNote": "4-qatorga izoh «ochgan, lekin topshirmagan — vazifada qotib qolishmoqda? → «Yordam» tugmasi (5-dars)».",
  "q": "Voronkani ko'rdingiz, endi tekshiring. Uchinchi tekshiruv. Ekranda guruh voronkasi, besh qadam. Qaysi qadamda eng ko'p o'quvchi yo'qoladi? O'sha qadamni bosing.",
  "ok": "To'g'ri. Vazifani ochgan o'ntadan faqat beshtasi topshirdi, ellik foiz. Boshqa qadamlar sakson foizdan yuqori. O'quvchilar vazifani ochadi, lekin qotib qoladi. Demak, eng kichik konversiyali qadamni toping va ishni o'sha yerdan boshlang.",
  "okShort": "Ochdi → topshirdi: 10 dan 5, 50 % — eng kichik.",
  "hint": "Har qadamni oldingisiga bo'ling: qaysi foiz eng kichik?",
  "task": "Qoida: qadam konversiyasi = keyingi ÷ oldingi; eng kichigi — eng katta yo'qotish. <b>O'sha qadamni bosing.</b>",
  "wrong": {
   "1": "11 ÷ 12 = 92 % — yo'qotish kam.",
   "2": "10 ÷ 11 = 91 %.",
   "4": "4 ÷ 5 = 80 %.",
   "0": "Bu birinchi qadam, konversiyasi yo'q."
  }
 },
 "13": {
  "type": "Lesson",
  "kicker": "5-bosqich · Qaytish",
  "title": "Qaytish egri chizig'i tushadi va polkaga chiqadi: polka balandligi — mahsulot qiymati",
  "seg": [
   [
    "a",
    "Voronka — <b>bir marta</b> o'tish. Odam <b>qaytadimi</b>? Buni qaytish ko'rsatadi",
    "Voronka bir marta o'tishni ko'rsatadi. Lekin mahsulot uchun muhimroq savol: odam qaytadimi? Buni qaytish, inglizcha retention ko'rsatadi."
   ],
   [
    "b",
    "Kogorta: <b>bir vaqtda boshlaganlar</b>. Sentyabrda yuz oila — o'n ikki haftadan keyin ellik ikki",
    "Qaytish kogorta bilan o'lchanadi, ya'ni bir vaqtda boshlaganlar guruhi bilan. Sentyabrda yuz oila hisobot ola boshladi. To'rt haftadan keyin yetmishtasi hali ochadi, sakkiz haftada ellik besh, o'n ikki haftada ellik ikki. Sonlar shartli."
   ],
   [
    "c",
    "Egri chiziq tushadi va <b>polkaga chiqadi</b>: polka — qolganlar",
    "Egri chiziq avval tushadi, keyin polkaga chiqadi: ellik besh, ellik ikki. Polka mahsulotda qolganlar. Polka balandligi mahsulot qiymati. Ketganlar ulushi churn deyiladi."
   ],
   [
    "d",
    "Xulosa: polkani <b>reklama emas, mahsulot va mentor</b> ko'taradi; guruhda — haftalik qaytish",
    "Xulosa: polkani reklama emas, mahsulot va mentor ko'taradi. Sizning guruhingizda qaytish shunday o'lchanadi: bu hafta kelganlar o'tgan hafta kelganlarga bo'linadi. Darsdan qolgandan keyin qaytdimi, bu sizning eng muhim qaytish soningiz."
   ]
  ]
 },
 "14": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 4",
  "eyebrow": "Tekshiruv · 4 / 5",
  "title": "Hisobotning polkasi 52 da. Uni ko'tarish uchun eng to'g'ri qadam qaysi?",
  "q": "Polkani ko'rdingiz, tekshirib olaylik. To'rtinchi tekshiruv. Hisobotning polkasi ellik ikkida. Uni ko'tarish uchun eng to'g'ri qadam qaysi? Variantni tanlang.",
  "ok": "To'g'ri. Polka qolganlar haqida, uni yangi odamlar ko'tarmaydi. Ketganlardan nega ketganini so'rash va hisobotni qimmatliroq qilish kerak, masalan ish linkini tepaga chiqarish. Demak, polkani mahsulot qiymati ko'taradi, reklama emas.",
  "okShort": "Polka — qolganlar; ketganlardan so'rab, qiymatni tuzatamiz.",
  "hint": "Polka kimlar haqida — kelganlarmi yoki qolganlarmi?",
  "demak": "Polkani mahsulot qiymati ko'taradi, reklama emas.",
  "correct": 2,
  "opts": [
   "Yangi oilalarni ko'proq jalb qilish uchun katta reklama kampaniyasi berish",
   "Hisobotni har kuni yuborib, ota-onaga ko'proq eslatish",
   "Ketgan oilalardan sababini so'rab, hisobot qiymatini tuzatish",
   "Polkani yashirib, faqat birinchi haftani ko'rsatish"
  ],
  "wrong": {
   "0": "Reklama yangi odam olib keladi, polkani emas.",
   "1": "Ko'p eslatma — ko'pincha ko'proq ketish.",
   "3": "Bu o'zingizni aldash."
  }
 },
 "17": {
  "type": "Practice",
  "kicker": "Amaliyot 2 / 2",
  "eyebrow": "Hozir o'zingizda · 10–15 daqiqa",
  "title": "Kartangizga: bosh raqam kasr bilan, uchta yordamchi, to'rt qadamli voronka va o'lchov jadvali",
  "seg": [
   [
    "a",
    "Endi o'z mahsulotingiz: <b>bosh raqam, yordamchilar, voronka</b> va o'lchov",
    "Endi o'z mahsulotingiz uchun. PRD'dagi qanday bilamiz blokini haqiqiy qilamiz: bosh raqam, uchta yordamchi, voronka va o'lchov jadvali. Bunga o'n-o'n besh daqiqa ketadi."
   ],
   [
    "b",
    "1–2-qadam: bosh raqam <b>kasr va davr bilan</b>; uchta oldindan ko'rsatuvchi",
    "Birinchi qadamda bosh raqam: surat, maxraj va davr. Ikkinchisida uchta yordamchi, har biri kasr bilan va hammasi bugun ko'rinadigan sonlar."
   ],
   [
    "c",
    "3–4-qadam: <b>to'rt qadamli voronka</b> va «sana, kim, hodisa» jadvali; isbot — bosh raqam",
    "Uchinchi qadamda to'rt qadamli voronka va eng katta yo'qotishni qayerda kutayotganingiz. To'rtinchisida o'lchov jadvali: sana, kim va hodisa. Isbot maydoniga bosh raqamingizni kasr va davr bilan yozing."
   ],
   [
    "d",
    "Qiynalsangiz, <b>«Qiynalyapsizmi?»</b> tugmasini bosing — yechimlar oynasi ochiladi",
    "Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin siz ishlayaptimi degan savolga kechagi son bilan javob bera olasiz."
   ]
  ],
  "steps": [
   {
    "t": "Bosh raqam",
    "do": "mahsulot.md → ## Metrikalar: surat ÷ maxraj · davr",
    "exp": "1 qator"
   },
   {
    "t": "Yordamchilar",
    "do": "Uchta, har biri kasr bilan, hammasi oldindan ko'rsatuvchi",
    "exp": "3 qator"
   },
   {
    "t": "Voronka",
    "do": "To'rt qadam va qayerda eng katta yo'qotish kutilishi",
    "exp": "4 qadam"
   },
   {
    "t": "O'lchov jadvali",
    "do": "## O'lchov: «sana · kim · hodisa» ustunli jadval; son qayerdan olinadi (mahsulot hodisasi / jadval / qo'lda)",
    "exp": "jadval"
   }
  ],
  "proof": {
   "label": "Bosh raqamingiz",
   "placeholder": "surat ÷ maxraj · davr"
  },
  "trouble": [
   [
    "Bosh raqam pulga o'xshab ketyapti",
    "Foydalanuvchi uchun qiymat qachon paydo bo'ladi? Shu lahzani sanang"
   ],
   [
    "Maxraj topilmayapti",
    "«Kimlardan?» deb so'rang: hamma foydalanuvchilar, olganlar, ochganlar…"
   ],
   [
    "Mahsulot hali yo'q, son yo'q",
    "O'lchov rejasini yozing: qaysi hodisa, qayerga, kim sanaydi"
   ]
  ]
 },
 "18": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "eyebrow": "7-Modul 11- va 12-dars · 9-Modul 6-dars · 12-Modul 8-dars",
  "title": "To'rt o'quvchi darsi: bosh raqam, qaytganlar, birinchi odam va to'xtagan qadam",
  "seg": [
   [
    "a",
    "7-Modul, 11-dars: <b>bitta bosh raqam va uchta yordamchi</b>; 12-dars — kelganlar va qaytganlar",
    "Endi sinfga tayyorgarlik. Yettinchi modul, o'n birinchi dars: botingiz yaxshi ishlayotganini qaysi raqam aytadi, bitta bosh raqam va uchta yordamchi. O'n ikkinchi dars: kecha kelgan odam bugun ham keldimi, kelganlar va qaytganlar ikki xil son."
   ],
   [
    "b",
    "9-Modul, 6-dars: <b>birinchi odam kirganda nimani ko'rasiz</b> — analitikani ulash",
    "To'qqizinchi modul, oltinchi dars: birinchi odam kirganda nimani ko'rasiz. O'quvchi nimani o'lchashni hal qiladi va analitikani ulaydi. Bugungi o'lchov jadvali, sana, kim va hodisa, shu darsning asosi."
   ],
   [
    "c",
    "12-Modul, 8-dars: <b>qaysi qadamda to'xtab qolyapti</b> — voronka, gipoteza va tuzatish",
    "O'n ikkinchi modul, sakkizinchi dars: foydalanuvchilar qaysi qadamda to'xtab qolyapti. Qadamlar bo'yicha sanoq, gipoteza va shu darsda tuzatish. Bu bugungi voronka va eng teshik qadam qoidasi."
   ],
   [
    "d",
    "Xulosa: to'rt savol bilan yordam bering: <b>kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?</b>",
    "Xulosa: sinfda to'rtta xato ko'p chiqadi: sanagich, maqsad, pulga qaratilgan bosh raqam va hamma qadamni birdan tuzatish. To'rtta savol bilan yordam bering: kimlardan, kecha qancha, qiymat qayerda va qaysi qadam eng teshik. Javobni o'zingiz aytmang."
   ]
  ]
 },
 "19": {
  "type": "Screen27",
  "kicker": "O'z-sinov",
  "title": "Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz",
  "v_intro": "Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: metrika, sanagich, kechikuvchi va oldindan ko'rsatuvchi, bosh raqam, voronka, polka va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.",
  "v_pass": "Dars o'zlashtirildi. Endi ishlayaptimi degan savolga his bilan emas, kechagi son bilan javob berasiz.",
  "v_fail": "Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.",
  "final": [
   {
    "q": "Metrika nima?",
    "o": [
     "Mahsulot haqida rahbarga aytiladigan har qanday yaxshi gap",
     "Kecha uchun qiymati aytiladigan son: surat ÷ maxraj, davr bilan",
     "Jamoa erishmoqchi bo'lgan katta yo'nalish va orzu",
     "Hisobotdagi eng katta son — masalan, jami foydalanuvchilar"
    ],
    "c": 1,
    "e": "Kasr va davr.",
    "s": 2
   },
   {
    "q": "«Jami 1 200 ta topshirilgan vazifa» — bu nima?",
    "o": [
     "Bosh raqam — qiymat yashaydigan son",
     "Oldindan ko'rsatuvchi metrika",
     "Sanagich — maxraji yo'q",
     "Kechikuvchi metrika"
    ],
    "c": 2,
    "e": "Maxrajsiz son faqat o'sadi.",
    "s": 4
   },
   {
    "q": "Qaysi biri oldindan ko'rsatuvchi?",
    "o": [
     "Oylik tushum, so'mda",
     "Bitiruvgacha yetganlar ulushi",
     "Keyingi oyga to'lagan oilalar",
     "Shu haftalik davomat"
    ],
    "c": 3,
    "e": "Bugun ko'rinadi, ta'sir qilsa bo'ladi.",
    "s": 7
   },
   {
    "q": "Bosh raqam haqida qaysi gap to'g'ri?",
    "o": [
     "Bitta, qiymat haqida, pul emas",
     "Doim tushum — biznes uchun eng muhimi",
     "Uch-beshta, hammasi teng muhim",
     "Faqat investorlar uchun hisoblanadi"
    ],
    "c": 0,
    "e": "Ostida 3–5 yordamchi.",
    "s": 9
   },
   {
    "q": "200 yuborildi, 150 ochildi. «Ochildi» konversiyasi?",
    "o": [
     "25 % — chunki 50 tasi ochilmadi",
     "75 % — 150 ÷ 200",
     "133 % — 200 ÷ 150",
     "15 % — oxirigacha konversiya"
    ],
    "c": 1,
    "e": "Keyingi ÷ oldingi.",
    "s": 10
   },
   {
    "q": "Voronkada nimani birinchi tuzatasiz?",
    "o": [
     "Birinchi qadamni — u eng katta son",
     "Hamma qadamni birdan, teng ravishda",
     "Oxirgi qadamni — u eng muhim",
     "Konversiyasi eng kichik qadamni"
    ],
    "c": 3,
    "e": "Eng teshik qadam.",
    "s": 12
   },
   {
    "q": "Qaytish egri chizig'idagi polka nimani bildiradi?",
    "o": [
     "Mahsulotda qolganlarni — qiymat balandligi",
     "Reklama kampaniyasining samarasi tugaganini",
     "Yangi kelganlar sonini",
     "Server yuklamasining chegarasini"
    ],
    "c": 0,
    "e": "Polka — qolganlar.",
    "s": 13
   },
   {
    "q": "O'quvchi: «Botimda 100 ta foydalanuvchi bor — yaxshi ishlayapti». Nima deysiz?",
    "o": [
     "«Zo'r, 100 — katta son»",
     "«Kimlardan 100 ta va kecha nechta ishlatdi?»",
     "«Endi uni 200 taga yetkazishga harakat qiling»",
     "«Foydalanuvchi sanash shart emas»"
    ],
    "c": 1,
    "e": "Maxraj va davr so'raladi.",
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
    "<b>Barakalla!</b> Siz darsni yaxshi o'rgandingiz — bugungi darsni voronka ustida yig'amiz",
    "Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha voronka va qaytish chizig'i ustida yig'amiz."
   ],
   [
    "b",
    "To'rtinchi tuzoq: his muallif tarafida; metrika — <b>kechagi qiymati bor kasr</b>",
    "Birinchi: his doim muallif tarafida. Metrika kecha uchun qiymati aytiladigan son: surat, maxraj va davr."
   ],
   [
    "c",
    "Maqsad, metrika, harakat; <b>maxrajsiz son — sanagich</b>",
    "Ikkinchi: maqsad yo'nalish, metrika son, harakat esa sonni siljitishi kerak bo'lgan ish. Maxrajsiz son sanagich: u faqat o'sadi va hech narsani aytmaydi."
   ],
   [
    "d",
    "Pul — <b>kechikuvchi</b>; boshqarish — oldindan ko'rsatuvchilar bilan",
    "Uchinchi: pul eng oxirida keladi. Mahsulotni bugun ko'rinadigan son bilan boshqaring: davomat, o'z vaqtida vazifa, faol bo'lmaganlar."
   ],
   [
    "e",
    "<b>Bosh raqam</b> — bitta, qiymat haqida, pul emas; ostida yordamchilar",
    "To'rtinchi: bosh raqam qiymat yashaydigan bitta son. Haftalik hisobotda bu ochilgan hisobotlar ulushi, ostida uchta yordamchi."
   ],
   [
    "f",
    "Voronka — <b>eng teshik qadam</b>; qaytish — polkani mahsulot ko'taradi",
    "Beshinchi: voronkada konversiya keyingini oldingiga bo'lib hisoblanadi va eng teshik qadam tuzatiladi. Qaytish chizig'idagi polkani reklama emas, mahsulot va mentor ko'taradi."
   ],
   [
    "g",
    "Sinf: to'rt savol — <b>kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?</b>",
    "Oltinchi: sinfda o'quvchiga to'rt savol bering: kimlardan, kecha qancha, qiymat qayerda va qaysi qadam. Javobni o'zingiz aytmang."
   ],
   [
    "h",
    "<b>Uyga vazifa</b>: bir hafta o'lchash va eng teshik qadamni topish",
    "Uyga vazifa: bir hafta o'lchov jadvaliga hodisalarni yozing. Mahsulot bo'lmasa, guruhingiz voronkasini oling. Hafta oxirida konversiyalarni hisoblang, eng teshik qadamni belgilang va linkni platformaga qo'ying."
   ],
   [
    "i",
    "<b>Eslatmani oling</b>, keyin «Darsni yakunlash» tugmasini bosing",
    "Pastda bir sahifalik eslatma: metrika testlari, kechikuvchi va oldindan ko'rsatuvchi, bosh raqam, voronka, polka va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing."
   ]
  ]
 }
};

// ============================================================
//  Darsning rasmi — voronka (Funnel) va qaytish chizig'i (Cohort). Sonlar shartli; yorliq «shartli misol».
// ============================================================
const CSS_MT = `
.fn{display:flex;flex-direction:column;gap:6px}
.fn .st{display:grid;grid-template-columns:150px 1fr 86px;gap:10px;align-items:center;transition:opacity .35s}
.fn .st.off{opacity:.2}
.fn .st b{font-size:13.5px}
.fn .bar{height:30px;border-radius:8px;background:linear-gradient(90deg,#7FB9E0,${T.blue});display:flex;align-items:center;justify-content:flex-end;padding-right:8px;color:#fff;font:800 14px/1 ${MONO};transition:width .6s ease}
.fn .st.hole .bar{background:linear-gradient(90deg,#F4B9A6,${T.accent})}
.fn .cv{font:800 13px/1.1 ${MONO};color:${T.ink2};text-align:right}
.fn .st.hole .cv{color:${T.accent}}
.fn .tot{margin-top:4px;font:700 12.5px/1.3 ${MONO};color:${T.ink2}}
.fn .lab{font:700 10.5px/1 ${MONO};color:${T.ink3};text-transform:uppercase;letter-spacing:.08em}
.frac2{display:inline-flex;flex-direction:column;align-items:center;font-weight:800;background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 18px;transition:all .4s}
.frac2 .t{font-size:30px;line-height:1}
.frac2 hr{width:100%;border:0;border-top:3px solid ${T.ink};margin:6px 0}
.frac2 .b{font-size:30px;line-height:1;transition:opacity .4s}
.frac2 .b.x{opacity:.15;text-decoration:line-through}
.frac2 small{font:700 11px/1.2 ${MONO};color:${T.ink3};margin-top:6px}
.frac2 .del{margin-top:6px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:4px 10px;font:700 12px/1 ${SANS};cursor:pointer;animation:mt-pulse 1.6s ease-in-out infinite}
.frac2 .del:hover{background:${T.accent};color:#fff}
@keyframes mt-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.lvl3{display:flex;flex-direction:column;gap:8px}
.lvl3>div{display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center;border-radius:12px;padding:10px 12px;border:2px solid var(--c);background:var(--bg);transition:opacity .35s}
.lvl3>div.off{opacity:.2}
.lvl3 b{font:800 12px/1 ${MONO};letter-spacing:.08em;color:var(--c);text-transform:uppercase}
.lvl3 span{font-size:14px}
.lvl3 em{font-style:normal;font-size:12px;color:${T.ink3};display:block}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cols2>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.cols2>div.on{border-color:var(--c)}.cols2>div.off{opacity:.3}
.cols2 h6{margin:0 0 6px;font:800 12px/1 ${MONO};letter-spacing:.08em;color:var(--c)}
.cols2 li{font-size:13px;line-height:1.5}
.chain4{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px;animation:mk-up .45s ease both}
.chain4 span{background:${T.paper};border:1.5px solid ${T.line};border-radius:10px;padding:6px 9px;font-size:12.5px}
.chain4 span.g{border-color:${T.green};background:#E3F5EC}
.chain4 span.l{border-color:${T.yellow};background:#FFF8E1}
.chain4 em{font-style:normal;font-weight:800;color:${T.ink3}}
.ev{width:100%;border-collapse:collapse;font-size:12.5px;background:${T.paper};border-radius:12px;overflow:hidden}
.ev th,.ev td{padding:4px 8px;border-bottom:1px solid #F0F2F5;text-align:left}
.ev th{font:700 10.5px/1 ${MONO};color:${T.ink3};text-transform:uppercase}
.ev td.e-och{color:${T.blue};font-weight:700}.ev td.e-link{color:${T.green};font-weight:700}
.bh{display:grid;grid-template-columns:1fr 1.3fr;gap:12px}
.bh .ex{display:flex;flex-direction:column;gap:8px}
.bh .ex>div{display:flex;gap:10px;align-items:center;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:8px 10px;transition:opacity .35s}
.bh .ex>div.off{opacity:.25}
.bh .ex b{display:block;font-size:14px}.bh .ex small{font-size:12px;color:${T.ink2}}
.bh .nm{background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 12px;transition:opacity .35s}
.bh .nm.off{opacity:.25}
.bh .nm .big{border-radius:10px;background:#F1EBFE;color:${T.purple};font-weight:800;padding:8px 10px;font-size:14px;margin:6px 0}
.bh .nm li{font-size:12.5px;line-height:1.5}
.dict{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;animation:mk-up .45s ease both}
.dict span{font:700 11.5px/1 ${MONO};background:${T.chip};border-radius:7px;padding:6px 8px}
`;
function useCssMt() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-mt', CSS_MT], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// show — ko'rinadigan qadamlar; hole — eng teshik qadam ko'rsatilsinmi; tot — oxirigacha
function Funnel({ show = 4, hole, tot, steps }) {
  const F = steps || FUN();
  const min = Math.min(...F.slice(1).map((s, i) => s.v / F[i].v));
  return <div className="fn">
    <span className="lab">{t('shartli misol · bir hafta', 'условный пример · одна неделя')}</span>
    {F.map((s, i) => {
      const cv = i ? s.v / F[i - 1].v : null;
      const isHole = hole && i && cv === min;
      return <div key={i} className={'st' + (i < show ? '' : ' off') + (isHole ? ' hole' : '')}>
        <b>{s.n}</b>
        <div><div className="bar" style={{ width: `${Math.max(14, (s.v / F[0].v) * 100)}%` }}>{s.v}</div></div>
        <span className="cv">{i ? `${pct(s.v, F[i - 1].v)} %` : ''}{isHole ? <><br />{t('eng teshik', 'дыра')}</> : null}</span>
      </div>;
    })}
    {tot ? <div className="tot">{t('oxirigacha', 'до конца')}: {F[F.length - 1].v} ÷ {F[0].v} = {pct(F[F.length - 1].v, F[0].v)} %</div> : null}
  </div>;
}
// Qaytish chizig'i: upto — nechta nuqta; shelf — polka chizig'i; second — ikkinchi kogorta (raqamsiz, yuqoriroq)
function Cohort({ upto = 4, shelf, second, h = 220 }) {
  const X = (w) => 40 + w * 30, Y = (v) => 20 + (100 - v) * 1.6;
  const pts = COH.slice(0, upto);
  const pts2 = [[0, 100], [4, 76], [8, 66], [12, 64]];
  return <svg viewBox="0 0 440 210" style={{ width: '100%', height: h }}>
    <path d="M40 180 H430 M40 180 V10" stroke="#C9CED8" strokeWidth="1.5" />
    {[0, 4, 8, 12].map((w) => <text key={w} x={X(w)} y="198" fontSize="11" textAnchor="middle" fill={T.ink3}>{w}{t('-hf', ' нед')}</text>)}
    <text x="12" y={Y(100) + 4} fontSize="11" fill={T.ink3}>100</text>
    {shelf ? <><path d={`M${X(8)} ${Y(52)} H425`} stroke={T.green} strokeWidth="2" strokeDasharray="6 5" /><text x="425" y={Y(52) + 18} fontSize="12" textAnchor="end" fill={T.green} fontWeight="700">{t('polka', 'полка')} 52</text></> : null}
    {second ? <polyline points={pts2.map(([w, v]) => `${X(w)},${Y(v)}`).join(' ')} fill="none" stroke={T.purple} strokeWidth="3" strokeDasharray="2 0" opacity=".85" /> : null}
    <polyline points={pts.map(([w, v]) => `${X(w)},${Y(v)}`).join(' ')} fill="none" stroke={T.blue} strokeWidth="3.5" />
    {pts.map(([w, v]) => <g key={w}><circle cx={X(w)} cy={Y(v)} r="5" fill={T.blue} /><text x={X(w)} y={Y(v) - 10} fontSize="12" textAnchor="middle" fontWeight="700" fill={T.ink}>{v}</text></g>)}
    {second ? <text x={X(12)} y={Y(64) - 10} fontSize="12" textAnchor="middle" fill={T.purple} fontWeight="700">{t('2-kogorta', '2-я когорта')}</text> : null}
  </svg>;
}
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
//  MENTOR KURSI · Mahsulot menejmenti · «Metrikalar: bosh raqam, voronka, qaytish» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d09-Metrika-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Hamma son — shartli misol (Haftalik hisobot); Uzum sonlari ko'chirilmadi. Rasm — voronka va qaytish chizig'i (04b-rasm.jsx).
// ============================================================
const LESSON_ID = 'mentor-pm-metrika-v1';
const LESSON_TITLE = "Metrikalar: bosh raqam, voronka, qaytish";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/DAU/g, /WAU/g, /MAU/g, /D1/g, /D7/g, /D30/g, /churn/gi, /Airbnb/g, /Spotify/g);

const FUN = () => [
  { n: t('Yuborildi', 'Отправлено'), v: 200 },
  { n: t('Ochildi', 'Открыто'), v: 150 },
  { n: t("Oxirigacha ko'rildi", 'Досмотрено'), v: 120 },
  { n: t('Ish linkini bosdi', 'Нажали ссылку на работу'), v: 30 },
];
const COH = [[0, 100], [4, 70], [8, 55], [12, 52]];
// 11-ekran: o'nta oilaning hodisalar jadvali (shartli): 10 yuborildi, 7 ochildi (1,2,3,5,6,8,10), 3 ish linki (2,5,8)
const EVENTS = () => {
  const r = [];
  for (let f = 1; f <= 10; f++) r.push({ d: '06.12', f, e: 'yub' });
  [1, 2, 3, 5, 6, 8, 10].forEach((f) => r.push({ d: '06.12', f, e: 'och' }));
  [2, 5, 8].forEach((f) => r.push({ d: '07.12', f, e: 'link' }));
  return r;
};
const EV_N = () => ({ yub: t('yuborildi', 'отправлено'), och: t('ochildi', 'открыто'), link: t('ish linki', 'ссылка на работу') });
const FIRST = () => [
  { h: t('Ha — ota-onalarga yoqdi', 'Да — родителям понравилось'), v: '?' },
  { h: t("Ko'p odam kirdi", 'Зашло много людей'), v: '?' },
  { h: t('Hozircha bilmayman', 'Пока не знаю'), v: t("to'g'ri boshlanish", 'правильное начало') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');
const pct = (a, b) => Math.round((a / b) * 100);

// ============================================================
//  1 · Kirish — ishlayaptimi? (act, to'g'ri javobsiz); 3-segmentda har javobga «kechagi qiymati qancha?»
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Metrika nima', 'Что такое метрика'), t('Kech va oldindan', 'Запаздывающие и опережающие'), t('Bosh raqam', 'Главное число'), t('Voronka', 'Воронка'), t('Qaytish', 'Возвращаемость'), t('AI va kartangiz', 'AI и ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    const F = FIRST();
    return <>
      <div className="cols2" style={{ gridTemplateColumns: '220px 1fr', alignItems: 'start' }}>
        <div style={{ '--c': T.ink, border: `3px solid ${T.ink}`, borderRadius: 22, padding: '18px 10px 10px', position: 'relative' }}><div className="lab" style={{ font: `700 10.5px/1 ${MONO}`, color: T.ink3, marginBottom: 6 }}>{t('HAFTALIK HISOBOT · 2 HAFTA', 'ЕЖЕНЕДЕЛЬНЫЙ ОТЧЁТ · 2 НЕДЕЛИ')}</div>{[t('Davomat 3/3', 'Посещаемость 3/3'), t('Vazifa 2/2', 'Задания 2/2'), t('Ish: o\'yin ▸', 'Работа: игра ▸')].map((x) => <div key={x} style={{ background: T.bg, borderRadius: 8, padding: '6px 8px', fontSize: 12.5, fontWeight: 600, marginTop: 5 }}>{x}</div>)}</div>
        <div style={{ display: 'grid', gap: 8 }}>{b.beat >= 1 ? F.map((x, i) => <button key={i} className={'mk-opt' + (pick === i ? ' ok' : pick != null && b.beat < 2 ? ' off' : '')} disabled={b.beat !== 1 || pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }} style={{ textAlign: 'left' }}><span className="l">{'ABC'[i]}</span><span>{x.h}{b.beat >= 2 ? <small style={{ display: 'block', marginTop: 4, fontWeight: 700, color: i === 2 ? T.green : T.accent }}>{t('Kechagi qiymati?', 'Значение за вчера?')} {x.v}</small> : null}</span></button>) : null}</div>
      </div>
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Tuzoq №4: his doim muallif tarafida — metrika = kasr
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => <div className="cols2" style={{ alignItems: 'center' }}>
    <div style={{ '--c': T.accent }} className={beat >= 2 ? 'off' : 'on'}><h6>{t('HIS', 'ОЩУЩЕНИЕ')}</h6><div style={{ background: '#FFF0EB', borderRadius: '14px 14px 14px 3px', padding: '10px 12px', fontWeight: 700 }}>«{t('Yaxshi ishlayapti shekilli', 'Вроде хорошо работает')}»</div><div style={{ fontSize: 12.5, color: T.ink3, marginTop: 8 }}>{t('tarozi doim muallif tomonida', 'весы всегда на стороне автора')}</div></div>
    <div style={{ textAlign: 'center', opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity .4s' }}><div className="frac2"><span className="t">150</span><hr /><span className="b">200</span><small>{t('kecha · ochilgan ÷ yuborilgan', 'вчера · открыто ÷ отправлено')}</small></div><div style={{ font: `900 34px/1 ${SANS}`, marginTop: 10, color: T.green }}>75 %</div><div style={{ fontSize: 11.5, color: T.ink3 }}>{t('shartli', 'условно')}</div></div>
  </div>} />;
}

// ============================================================
//  3 · Maqsad, metrika, harakat — uch daraja
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    const L = [[T.purple, '#F1EBFE', t('Maqsad', 'Цель'), t("O'quvchilar faol", 'Ученики активны'), t('sanab bo\'lmaydi', 'не сосчитать')], [T.blue, '#E8F4FB', t('Metrika', 'Метрика'), t("O'z vaqtida topshirilgan uy vazifalari: 64 % bu hafta", 'Домашки, сданные вовремя: 64 % на этой неделе'), t('shartli', 'условно')], [T.green, '#E3F5EC', t('Harakat', 'Действие'), t('Darsning boshida uy vazifasini ko\'rib chiqish', 'Разбирать домашку в начале урока'), t('sonni siljitishi kerak', 'должно сдвинуть число')]];
    const on = beat === 0 ? [0, 1, 2] : beat === 1 ? [0] : beat === 2 ? [1, 2] : [0, 1, 2];
    return <>
      <div className="lvl3">{L.map((x, i) => <div key={i} className={on.includes(i) ? '' : 'off'} style={{ '--c': x[0], '--bg': x[1] }}><b>{x[2]}</b><span>{x[3]}<em>{x[4]}</em></span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Ikki test:', 'Два теста:')}</b> {t('kecha qiymati bormi? maxraj bormi?', 'есть значение за вчера? есть знаменатель?')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Xato qilib ko'ramiz — maxrajni olib tashlaymiz (act; tuzatish 3-segmentda)
// ============================================================
const S4 = mkS(4);
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    return <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <div className="frac2"><span className="t">40</span><hr style={{ opacity: hit && !fixed ? 0.15 : 1 }} /><span className={'b' + (hit && !fixed ? ' x' : '')}>48</span><small>{hit && !fixed ? t('«40 ta topshirildi»', '«сдано 40»') : '40 ÷ 48 = 83 %'}</small>{!hit ? <button className="del" onClick={() => b.answerAsk('x', 0)}>✕ {t('Maxrajni olib tashlash', 'Убрать знаменатель')}</button> : null}</div>
      {hit ? <div className="cols2" style={{ flex: 1 }}>
        {[[t('Guruh A', 'Группа A'), t('12 o\'quvchi · 4 vazifa', '12 учеников · 4 задания'), 48, 83], [t('Guruh B', 'Группа B'), t('20 o\'quvchi · 4 vazifa', '20 учеников · 4 задания'), 80, 50]].map((x, i) => <div key={i} className="on" style={{ '--c': fixed ? (i ? T.accent : T.green) : T.ink2 }}><h6>{x[0]}</h6><div style={{ fontSize: 13 }}>{x[1]}</div><div style={{ font: `900 28px/1.1 ${SANS}`, marginTop: 6 }}>{fixed ? `${x[3]} %` : '40'}</div><div style={{ fontSize: 12, color: T.ink3 }}>{fixed ? `40 ÷ ${x[2]}` : t('maxrajsiz', 'без знаменателя')}</div></div>)}
        {b.beat >= 2 && !fixed ? <div className="mk-rule" style={{ gridColumn: '1/-1' }}><b>{t('Sanagich:', 'Счётчик:')}</b> {t('yaxshimi yoki yomonmi — aytib bo\'lmaydi', 'хорошо или плохо — не сказать')}</div> : null}
      </div> : null}
    </div>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — oltita gapdan metrika emaslarini toping (FindAll; topilgani metrikaga aylanadi)
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const items = m.items.map((r, i) => { const bad = /^ha/.test(r[2]); return { who: '', tx: unq(r[1]), bad, fix: bad ? '✓ ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || t('Bu metrika: kasr va davr bor.', 'Это метрика: есть дробь и период.') }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('Oltita gap', 'Шесть фраз')} headTag={t('metrikami?', 'метрика?')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  6 · Har mahsulot pul topishi kerak — lekin pul kech keladi
// ============================================================
const S6 = mkS(6);
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => <>
    <div className="chain4" style={{ marginTop: 0, opacity: beat >= 1 ? 1 : 0.4 }}>{[[t('koin', 'коин'), 'l'], [t("o'quvchi vazifa qiladi", 'ученик делает задание'), ''], [t('qoladi', 'остаётся'), ''], [t('markaz keyingi oyni oladi', 'центр получает следующий месяц'), 'g']].map(([x, c], i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span className={c}>{x}</span></React.Fragment>)}</div>
    {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Savol:', 'Вопрос:')}</b> {t("to'g'ridan yoki ushlab qolish orqali pulga qanday aylanadi?", 'как превращается в деньги — напрямую или через удержание?')}</div> : null}
    {beat >= 3 ? <div style={{ marginTop: 12, animation: 'mk-up .45s ease both' }}><div style={{ display: 'flex', gap: 4 }}>{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ flex: 1, height: 22, borderRadius: 3, background: i === 29 ? '#3FB37F' : T.chip }} />)}</div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: T.ink3, marginTop: 4 }}><span>{t('1-kun: o\'zgarish', 'день 1: изменение')}</span><span style={{ color: T.green, fontWeight: 700 }}>{t('oy oxiri: pul', 'конец месяца: деньги')}</span></div></div> : null}
  </>} />;
}

// ============================================================
//  7 · Kechikuvchi va oldindan ko'rsatuvchi
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <>
    <div className="cols2">
      <div className={beat === 0 || beat >= 2 ? 'on' : 'off'} style={{ '--c': T.yellow }}><h6>{t('KECHIKUVCHI', 'ЗАПАЗДЫВАЮЩИЕ')}</h6><ul style={{ margin: 0, paddingLeft: 18 }}>{[t('oylik tushum', 'выручка за месяц'), t("uzaytirish va to'lovlar", 'продления и оплаты'), t('bitiruvgacha yetganlar', 'дошедшие до выпуска'), t('Demo Day bahosi', 'оценка Demo Day')].map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div className={beat >= 1 ? 'on' : 'off'} style={{ '--c': T.green }}><h6>{t("OLDINDAN KO'RSATUVCHI", 'ОПЕРЕЖАЮЩИЕ')}</h6><ul style={{ margin: 0, paddingLeft: 18 }}>{[t('shu haftalik davomat', 'посещаемость этой недели'), t("o'z vaqtida vazifa", 'задания вовремя'), t("5+ kun faol bo'lmaganlar", 'неактивные 5+ дней'), t('darsdan qolgach qaytdimi', 'вернулся ли после пропуска')].map((x) => <li key={x}>{x}</li>)}</ul></div>
    </div>
    {beat >= 2 ? <div className="chain4">{[[t("o'z vaqtida vazifa ↑ shu hafta", 'задания вовремя ↑ на этой неделе'), 'g'], [t('keyingi hafta keldi', 'пришёл на следующей неделе'), ''], [t('ota-ona natijani ko\'radi', 'родитель видит результат'), ''], [t('bir oydan keyin uzaytirish', 'продление через месяц'), 'l']].map(([x, c], i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span className={c}>{x}</span></React.Fragment>)}</div> : null}
  </>} />;
}

// ============================================================
//  8 · Tekshiruv 2 — qaysi biri oldindan ko'rsatuvchi
// ============================================================
function Screen8(p) {
  const m = MDT[8];
  const above = <div style={{ flex: '0 0 auto' }} className="chain4"><span>{t("to'rtta son", 'четыре числа')}</span><span>?</span><span>?</span><span>?</span><span>?</span></div>;
  const after = <div className="chain4">{[[t('hisobot ochildi (bu hafta)', 'отчёт открыт (эта неделя)'), 'g'], [t('ota-ona natijani ko\'rdi', 'родитель увидел результат'), ''], [t("keyingi oyga to'lov (oy oxiri)", 'оплата следующего месяца (конец месяца)'), 'l']].map(([x, c], i) => <React.Fragment key={i}>{i ? <em>→</em> : null}<span className={c}>{x}</span></React.Fragment>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  9 · Bosh raqam va uchta yordamchi (Airbnb, Spotify — logotipsiz chizmalar)
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => <div className="bh">
    <div className="ex">
      <div className={beat >= 1 ? '' : 'off'}><svg width="44" height="34" viewBox="0 0 44 34"><rect x="2" y="16" width="40" height="12" rx="5" fill="#6FB7E0" stroke="#0E7FB8" strokeWidth="1.5" /><rect x="4" y="10" width="12" height="8" rx="4" fill="#fff" stroke="#B4BAC6" /><path d="M6 28v4M38 28v4" stroke="#4B5162" strokeWidth="2" /></svg><span><b>Airbnb</b><small>{t('bron qilingan kechalar', 'забронированные ночи')}</small></span></div>
      <div className={beat >= 1 ? '' : 'off'}><svg width="44" height="34" viewBox="0 0 44 34"><path d="M8 20a14 14 0 0 1 28 0" fill="none" stroke="#0F1115" strokeWidth="3" /><rect x="4" y="18" width="8" height="12" rx="3" fill="#12805A" /><rect x="32" y="18" width="8" height="12" rx="3" fill="#12805A" /></svg><span><b>Spotify</b><small>{t('tinglangan daqiqalar', 'прослушанные минуты')}</small></span></div>
      <div className={beat >= 1 ? '' : 'off'} style={{ borderStyle: 'dashed' }}><span><b style={{ color: T.accent }}>{t('Tushum — emas', 'Не выручка')}</b><small>{t('pul — kechikuvchi', 'деньги — запаздывающий')}</small></span></div>
    </div>
    <div className={'nm' + (beat >= 2 ? '' : ' off')}>
      <span style={{ font: `800 11px/1 ${MONO}`, letterSpacing: '.08em', color: T.ink2 }}>{t('HAFTALIK HISOBOT · BOSH RAQAM', 'ЕЖЕНЕДЕЛЬНЫЙ ОТЧЁТ · ГЛАВНОЕ ЧИСЛО')}</span>
      <div className="big">{t('ochilgan hisobotlar ÷ yuborilganlar · hafta', 'открытые отчёты ÷ отправленные · неделя')}</div>
      {beat >= 3 ? <ul style={{ margin: 0, paddingLeft: 18 }}>{[t('mentorga kechki shaxsiy xabarlar · hafta', 'вечерние личные сообщения ментору · неделя'), t('ish linkini bosganlar ÷ ochganlar · hafta', 'нажавшие ссылку на работу ÷ открывшие · неделя'), t("mentor tuzatib yuborganlar ÷ hammasi · hafta", 'отправленные ментором с правкой ÷ все · неделя')].map((x) => <li key={x}>{x}</li>)}</ul> : null}
    </div>
  </div>} />;
}

// ============================================================
//  10 · Voronka: odamlar qayerda yo'qoladi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => <Funnel show={beat === 0 ? 1 : beat === 1 ? 2 : 4} hole={beat >= 2} tot={beat >= 2} />} />;
}

// ============================================================
//  11 · Amaliyot 1 — hodisalar jadvalidan konversiya (isbot: 70 %)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  const [sortBy, setSortBy] = useState('e');
  const [val, setVal] = useState(p.stored && p.stored.proof ? p.stored.proof : '');
  const ok = /^\s*70\s*%?\s*$/.test(val);
  const once = useRef(!!(p.stored && p.stored.done));
  useEffect(() => { if (ok && !once.current) { once.current = true; p.onAnswer({ type: 'practice', done: true, proof: val }); } }, [ok]);
  const E = EVENTS(), N = EV_N();
  const ord = { yub: 0, och: 1, link: 2 };
  const rows = [...E].sort((a, b) => (sortBy === 'e' ? ord[a.e] - ord[b.e] || a.f - b.f : a.f - b.f || ord[a.e] - ord[b.e]));
  return <Lesson p={p} S={S11} ready={() => ok || !!(p.stored && p.stored.done)} below={() => <div className="mk-light" style={{ padding: 12, marginTop: 10 }}>
    <label style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>{t('Ochildi ÷ yuborildi, foizda', 'Открыто ÷ отправлено, в процентах')}</label>
    <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="%" style={{ width: '100%', padding: '8px 10px', borderRadius: 10, border: `1.5px solid ${ok ? T.green : T.line}`, font: `700 16px/1 ${MONO}` }} />
    {val && !ok ? <div style={{ color: T.accent, fontSize: 13, marginTop: 6 }}>{t('Ochildi hodisalari soni ÷ yuborildi hodisalari soni × 100.', 'Число событий «открыто» ÷ число «отправлено» × 100.')}</div> : null}
    {ok ? <div style={{ color: T.green, fontWeight: 700, fontSize: 13.5, marginTop: 6 }}>✓ 7 ÷ 10 = 70 %</div> : null}
  </div>} scene={() => <>
    <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>{[['e', t('hodisa bo\'yicha', 'по событию')], ['f', t('oila bo\'yicha', 'по семье')]].map(([k, n]) => <button key={k} className={'mk-btn soft sm' + (sortBy === k ? ' ready' : '')} onClick={() => setSortBy(k)}>{n}</button>)}<span style={{ marginLeft: 'auto', font: `700 10.5px/2 ${MONO}`, color: T.ink3 }}>{t('SHARTLI', 'УСЛОВНО')}</span></div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>{[rows.slice(0, 10), rows.slice(10)].map((part, k) => <table key={k} className="ev"><thead><tr><th>{t('sana', 'дата')}</th><th>{t('oila', 'семья')}</th><th>{t('hodisa', 'событие')}</th></tr></thead><tbody>{part.map((r, i) => <tr key={i}><td>{r.d}</td><td>#{r.f}</td><td className={'e-' + r.e}>{N[r.e]}</td></tr>)}</tbody></table>)}</div>
  </>} />;
}

// ============================================================
//  12 · Tekshiruv 3 — eng katta yo'qotish qadami (DocCheck)
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const fixed = (m.fixedNote || '').replace(/^.*?izoh «/, '').replace(/»\s*$/, '');
  return <DocCheck {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} head={t('Guruh voronkasi', 'Воронка группы')} headTag={t('shartli · bir hafta · 12 o\'quvchi', 'условно · неделя · 12 учеников')}
    lines={m.lines.map((tx) => ({ tx }))} target={m.target} fixed={m.lines[m.target] + ' — ' + fixed} wrong={m.wrong || {}} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  13 · Qaytish: kogorta va polka
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => <>
    <Cohort upto={beat === 0 ? 1 : beat === 1 ? 4 : 4} shelf={beat >= 2} />
    {beat >= 2 ? <div className="dict">{['DAU / WAU / MAU', 'D1 / D7 / D30', 'churn'].map((x) => <span key={x}>{x}</span>)}</div> : null}
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 8 }}><b>{t('Guruhda:', 'В группе:')}</b> {t("haftalik qaytish = bu hafta kelganlar ÷ o'tgan hafta kelganlar", 'недельный возврат = пришедшие на этой неделе ÷ пришедшие на прошлой')}</div> : null}
  </>} />;
}

// ============================================================
//  14 · Tekshiruv 4 — polkani nima ko'taradi
// ============================================================
function Screen14(p) {
  const m = MDT[14];
  const above = <div style={{ flex: '0 0 auto' }}><Cohort shelf h={170} /></div>;
  const after = <div><Cohort shelf second h={170} /></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59); [jadval] — 20 qatorli shartli jadval, bitta takror hodisa bilan
// ============================================================
const P15 = ["Mana hodisalar jadvali: [jadval]. Konversiyani hisoblab ber.",
  "Mana hodisalar jadvali: [jadval]. Voronka: yuborildi → ochildi → oxirigacha ko'rildi → ish linki. Har qadam konversiyasini keyingi ÷ oldingi deb hisobla, har biri uchun surat va maxrajni oilalar soni bilan yoz; bitta oila bir xil hodisani ikki marta qilsa, bir marta sana."];
function Screen15(p) { return <PmAiWait p={p} kicker={t('6-bosqich · AI', '6-й этап · AI')} title={t("Hodisalar jadvali ikki AI'ga: konversiyani hisoblash so'raladi. Har foizning surati va maxrajini jadvaldan tekshiramiz", 'Таблица событий двум AI: просим посчитать конверсию. Проверяем числитель и знаменатель каждого процента по таблице')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 5', 'Проверка 5')} title={t("Gemini hisobidagi qaysi qator noto'g'ri? O'sha qatorni bosing", 'Какая строка в расчёте Gemini неверна? Нажмите на неё')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda bosh raqam, voronka va o'lchov jadvali (isbot — bosh raqam kasr va davr bilan)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const PROOF17 = {
  get label() { return t('Bosh raqamingiz', 'Ваше главное число'); },
  get placeholder() { return t('surat ÷ maxraj · davr', 'числитель ÷ знаменатель · период'); },
  check: (v) => (/(÷|\/|ulush|dan)/.test(v) && /(kun|hafta|oy)/i.test(v) ? true : t("Kasr va davr kerak: masalan «ochilgan ÷ yuborilgan · hafta».", 'Нужны дробь и период: например «открыто ÷ отправлено · неделя».')),
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — to'rt o'quvchi darsi (App.jsx: m5-14, m5-11 → 7-M 11, 12; m7-06 → 9-M 6; m10-08 → 12-M 8)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('7-Modul · 11-dars', '7-й модуль · урок 11'), h: t('Botingiz yaxshi ishlayotganini qaysi raqam aytadi?', 'Какое число скажет, что бот работает хорошо?'), n: 'm5-14', li: [t('bitta bosh raqam va uchta yordamchi', 'одно главное число и три помощника')] },
  { lv: t('7-Modul · 12-dars', '7-й модуль · урок 12'), h: t('Kecha kelgan odam bugun ham keldimi?', 'Вчерашний пришёл и сегодня?'), n: 'm5-11', li: [t('kelganlar va qaytganlar — ikki xil son', 'пришедшие и вернувшиеся — два разных числа')] },
  { lv: t('9-Modul · 6-dars', '9-й модуль · урок 6'), h: t('Birinchi odam kirganda nimani ko\'rasiz?', 'Что увидите, когда зайдёт первый человек?'), n: 'm7-06', li: [t('nimani o\'lchaymiz — va analitikani ulaymiz', 'что измеряем — и подключаем аналитику')] },
  { lv: t('12-Modul · 8-dars', '12-й модуль · урок 8'), h: t("Foydalanuvchilar qaysi qadamda to'xtab qolyapti?", 'На каком шаге застревают пользователи?'), n: 'm10-08', li: [t("qadamlar bo'yicha sanoq, gipoteza va tuzatish", 'подсчёт по шагам, гипотеза и исправление')] },
];
const E18 = () => [
  [t('Sanagich: «100 ta foydalanuvchi»', 'Счётчик: «100 пользователей»'), t('Kimlardan?', 'Из скольких?')],
  [t('Maqsadni metrika deydi: «qiziq bo\'lsin»', 'Называет цель метрикой: «чтобы было интересно»'), t('Kecha qiymati qancha edi?', 'Сколько было вчера?')],
  [t('Bosh raqam — pul', 'Главное число — деньги'), t('Foydalanuvchi uchun qiymat qayerda?', 'Где ценность для пользователя?')],
  [t('Hamma qadamni birdan tuzatadi', 'Чинит все шаги сразу'), t('Qaysi qadam eng teshik?', 'Какой шаг — самая большая дыра?')],
];
const QA18 = () => [
  [t('«Markazning bosh raqami nima?»', '«Какое главное число у центра?»'), t('Manbadagi nomzod: haftada hamma darsga kelgan va vazifani topshirgan o\'quvchilar.', 'Кандидат из источника: ученики, пришедшие на все уроки недели и сдавшие задание.')],
  [t('«Kelganlar va qaytganlar farqi?»', '«Чем пришедшие отличаются от вернувшихся?»'), t("Kelgan — birinchi marta; qaytgan — kechagi kelgan bugun ham keldimi (7-Modul 12-dars).", 'Пришедший — впервые; вернувшийся — вчерашний пришёл и сегодня (7-й модуль, урок 12).')],
  [t('«Sonlar qayerdan olinadi?»', '«Откуда брать числа?»'), t("Mahsulot hodisalari jadvalidan: sana, kim, nima qildi (9-Modul 6-dars — analitikani ulash).", 'Из таблицы событий продукта: дата, кто, что сделал (9-й модуль, урок 6 — подключение аналитики).')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 0 ? [0, 1] : beat === 1 ? [2] : beat === 2 ? [3] : [0, 1, 2, 3];
    return <>
      <div className="pm-cards3" style={{ gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>{L18().map((c, i) => <div key={i} className={beat >= 3 ? '' : on.includes(i) ? 'on' : 'dim'}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      {beat >= 3 ? <>
        <div className="pm-err" style={{ marginTop: 10 }}>{E18().map((e, i) => <div key={i}><b>{e[0]}</b><span className="s">«{e[1]}»</span></div>)}</div>
        <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div>
      </> : null}
    </>;
  }} />;
}

// ============================================================
//  19 · O'z-sinov — 8 savol
// ============================================================
const FINAL = MDT[19].final;
function Screen19(p) { return <PmFinal p={p} n={19} />; }

// ============================================================
//  20 · Yakun
// ============================================================
const BANDS20 = () => [
  { h: t('Tuzoq №4', 'Ловушка №4'), t: t('His muallif tarafida; metrika — kecha qiymati: surat ÷ maxraj · davr.', 'Ощущение на стороне автора; метрика — значение за вчера: числитель ÷ знаменатель · период.') },
  { h: t('Uch daraja', 'Три уровня'), t: t('Maqsad · metrika · harakat; maxrajsiz — sanagich.', 'Цель · метрика · действие; без знаменателя — счётчик.') },
  { h: t('Kech va oldindan', 'Запаздывающие и опережающие'), t: t("Pul — kechikuvchi; boshqarish — oldindan ko'rsatuvchilar bilan.", 'Деньги — запаздывающий; управлять — опережающими.') },
  { h: t('Bosh raqam', 'Главное число'), t: t("Bitta, qiymat haqida, pul emas; ostida 3–5 yordamchi.", 'Одно, о ценности, не деньги; под ним 3–5 помощников.') },
  { h: t('Voronka va polka', 'Воронка и полка'), t: t("Keyingi ÷ oldingi, eng teshik qadam; polkani mahsulot va mentor ko'taradi.", 'Следующий ÷ предыдущий, самая большая дыра; полку поднимают продукт и ментор.') },
  { h: t('Sinf', 'Класс'), t: t('Kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?', 'Из скольких? сколько вчера? где ценность? какой шаг?') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · hafta davomida', 'Домашнее задание · в течение недели'),
  rows: [
    [t('Bir hafta o\'lchash', 'Неделя измерений'), t("o'lchov jadvaliga har kuni hodisalarni yozing (sana · kim · hodisa)", 'каждый день пишите события в таблицу (дата · кто · событие)')],
    [t('Mahsulot bo\'lmasa', 'Если продукта нет'), t('guruh voronkasi: keldi → boshladi → ochdi → topshirdi', 'воронка группы: пришёл → начал → открыл → сдал')],
    [t('Hisob', 'Расчёт'), t("hafta oxirida bosh raqam va to'rt qadam konversiyasi; eng teshik qadamni belgilang", 'в конце недели главное число и конверсия четырёх шагов; отметьте самую большую дыру')],
    [t('Topshirish', 'Сдача'), t('git push → link platformaga', 'git push → ссылка на платформу')],
  ],
});
const CHECK20 = () => t("bosh raqam kasr va davr bilan · 7 kunlik hodisalar jadvali · to'rt konversiya va eng teshik qadam", 'главное число дробью и с периодом · таблица событий за 7 дней · четыре конверсии и самая большая дыра');
const CHEAT20 = `# Metrikalar: bosh raqam, voronka, qaytish (mentor eslatmasi)

## Metrika nima
Kecha uchun qiymati aytiladigan son: surat ÷ maxraj · davr. His doim muallif tarafida.
Ikki test: kecha qiymati bormi? maxraj bormi? Yo'q bo'lsa — maqsad yoki sanagich.
Maqsad (yo'nalish) → metrika (son) → harakat (sonni siljitadigan ish).

## Kechikuvchi va oldindan ko'rsatuvchi
Kechikuvchi: tushum, uzaytirish, bitiruv, Demo Day bahosi. Oldindan: shu haftalik davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar, darsdan qolgach qaytish.
Boshqarish — faqat oldindan ko'rsatuvchilar bilan.

## Bosh raqam
Bitta, qiymat yashaydigan, pul emas (Airbnb — bron kechalar, Spotify — tinglangan daqiqalar).
Haftalik hisobot: ochilgan ÷ yuborilgan · hafta; yordamchilar — kechki xabarlar, ish linki, mentor tuzatishi.

## Voronka (shartli)
Yuborildi 200 → ochildi 150 (75 %) → ko'rildi 120 (80 %) → ish linki 30 (25 %) — eng teshik qadam. Oxirigacha 15 %.
Qadam konversiyasi = keyingi ÷ oldingi. Eng teshik qadamni tuzating, hammasini emas.

## Qaytish
Kogorta — bir vaqtda boshlaganlar. 100 → 70 → 55 → 52 (polka). Polkani reklama emas, mahsulot va mentor ko'taradi.
Guruhda: haftalik qaytish = bu hafta kelganlar ÷ o'tgan hafta kelganlar.

## AI'ga topshiriq (qolip)
Mana hodisalar jadvali: … . Voronka: … . Har qadam konversiyasini keyingi ÷ oldingi deb hisobla, surat va maxrajni yoz; takror hodisani bir marta sana.
→ AI foizini jadvaldan qayta sanamasdan qabul qilmang.

## Sinfga tayyorgarlik
- 7-Modul 11-dars «Botingiz yaxshi ishlayotganini qaysi raqam aytadi?» · 12-dars «Kecha kelgan odam bugun ham keldimi?» · 9-Modul 6-dars «Birinchi odam kirganda nimani ko'rasiz?» · 12-Modul 8-dars «Foydalanuvchilar qaysi qadamda to'xtab qolyapti?»
- To'rt savol: kimlardan? kecha qancha? qiymat qayerda? qaysi qadam?
`;
const NEXT20 = () => ({ t: t("O'sish: pul modeli, gipoteza, tajriba, OKR", 'Рост: модель денег, гипотеза, эксперимент, OKR'), d: t('eng teshik qadamni qanday tuzatish va bu yordam berganini qanday isbotlash', 'как починить самую большую дыру и доказать, что помогло') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="metrikalar-eslatma.md" next={NEXT20()}
    picture={(k) => (k === 5 ? <Cohort shelf h={170} /> : <div style={{ maxWidth: 620 }}><Funnel hole={k >= 4} tot={k >= 4} /></div>)} />;
}

// ============================================================
//  Muqova va ildiz. 20 ekran; 15–16 (AI) — Gemini natijasi kelguncha «kutilmoqda» ekrani (darsga chiqmaydi).
// ============================================================
function Cover({ onStart, resume }) {
  return (
    <div className="mk-cover"><div className="card n1-cv">
      <div className="tx">
        <p className="mk-eyebrow">{t(EYEBROW, 'Курс для менторов · Продуктовый менеджмент')}</p>
        <h1>{t(LESSON_TITLE, 'Метрики: главное число, воронка, возвращаемость')}</h1>
        <p className="af">{t('Bu darsdan keyin siz', 'После этого урока вы')}</p>
        <ul className="ok">
          {t(["«ishlayaptimi?» savoliga his bilan emas, kechagi kasr bilan javob berasiz", "bosh raqam va oldindan ko'rsatuvchi yordamchilarni tanlaysiz", "voronkada eng teshik qadamni, qaytish chizig'ida polkani topasiz"],
            ['отвечаете на «работает?» не ощущением, а вчерашней дробью', 'выбираете главное число и опережающие числа-помощники', 'находите самую большую дыру в воронке и полку на кривой возврата']).map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="meta">{t("Ovozli dars · taxminan 1 soat · Kerak: kartangizdagi PRD", 'Урок со звуком · около 1 часа · Нужно: PRD из вашей карточки')}</p>
        <CoverStart onStart={onStart} resume={resume} />
      </div>
      <div className="pic" style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><Funnel hole tot /></div></div>
    </div></div>
  );
}
const SCREENS = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen12, Screen13, Screen14, Screen15, Screen16, Screen17, Screen18, Screen19, Screen20];
const PRACTICE_IDX = [SCREENS.indexOf(Screen11), SCREENS.indexOf(Screen17)]; // M60: havola bo'yicha
export default function PmMetrikaMentorLesson({ studentName, lang = 'uz', onFinished, startAt }) {
  setLang(lang);
  useCss();
  useCssN1();
  useCssPmx();
  useCssPms();
  useCssPm2Base();
  useCssMt();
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
