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
//  PM mentor darsi MATNLARI — AVTO: feedback/F-1201-20-pm-mentor-kurs/dev/pm-matn.py (manba: d05-MVP-mentor-v1.md)
//  QO'LDA TAHRIRLANMAYDI: matn MD'da o'zgaradi, keyin skript qayta yurgiziladi.
// ============================================================
const MDT = {
 "1": {
  "type": "Lesson",
  "kicker": "Kirish",
  "eyebrow": "Mentor kursi · Mahsulot menejmenti",
  "title": "Og'riq tasdiqlandi. Yettita funksiyadan qaysilarini birinchi versiyaga olasiz?",
  "seg": [
   [
    "a",
    "Ish gapi tayyor, og'riq tasdiqlandi. <b>Endi qurish vaqti</b>",
    "Oldingi darsda ish gapini yozdingiz: ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin. Og'riq tasdiqlandi. Endi qurish vaqti. Ekranda shu ish uchun yettita funksiya."
   ],
   [
    "b",
    "Birinchi versiyaga kiradiganlarini belgilang, keyin <b>«Tayyor»ni bosing</b>",
    "Birinchi versiyaga qaysilari kiradi? Ularni bosib belgilang, keyin tayyor tugmasini bosing. Bu yerda to'g'ri javobni hali aytmayman, dars oxirida shu belgilaringizga qaytamiz.",
    "Funksiyalarni belgilab, <b>«Tayyor»</b> tugmasini bosing"
   ],
   [
    "c",
    "Tanlovingiz saqlandi. Bugun uni <b>uch savol bilan qayta kesasiz</b>",
    "Tanlovingiz saqlandi. Ko'pchilik bu yerda besh-oltita funksiyani belgilaydi, chunki hammasi kerakdek tuyuladi. Bugun bu ro'yxatni uch savol bilan kesishni o'rganasiz va oxirida o'z belgilaringizni tekshirasiz."
   ],
   [
    "d",
    "Bugun yetti bosqich: <b>tuzoq, MVP, birinchi versiyalar, qaychi</b> va kartangiz",
    "Dars yetti bosqichdan iborat. Avval tuzoq va MVP nimaligi, keyin mashhur kompaniyalarning birinchi versiyalari. So'ng funksiyalarni qaychi bilan kesasiz, AI rejasini tekshirasiz va kartangizga MVP yadrosini yozasiz. Boshlaymiz."
   ]
  ]
 },
 "2": {
  "type": "Lesson",
  "kicker": "1-bosqich · Tuzoq",
  "title": "Og'riq tasdiqlangach hammasini birdan qurgisi keladi — mahsulotlarning ikkinchi yarmi shu yerda halok bo'ladi",
  "seg": [
   [
    "a",
    "CustDev birinchi tuzoqdan qutqardi. Endi <b>ikkinchi tuzoq</b> keladi",
    "CustDev bilan birinchi tuzoqdan o'tdingiz: hech kimga kerak bo'lmagan narsani qurmaysiz. Og'riq tasdiqlandi. Endi ikkinchi tuzoq keladi va u ham xavfli: hammasini birdan qurish."
   ],
   [
    "b",
    "Yarim yil <b>«1.0 versiya, hammasi bilan»</b> — charchoq va yarmi keraksiz funksiya",
    "Ko'p jamoa shunday qiladi: yarim yil davomida barcha funksiyalari bor birinchi versiyani quradi. Charchaydi, mahsulot chiqqach esa funksiyalarning yarmi hech kimga kerak emasligi bilinadi. Manba buni mahsulotlar halok bo'ladigan ikkinchi joy deydi."
   ],
   [
    "c",
    "Sabab shu: <b>foydalanuvchidan o'rganish</b> yarim yil oxirigacha kechikadi",
    "Sabab oddiy. Yarim yil davomida birorta foydalanuvchi hech narsa ishlatmaydi, demak, siz hech narsa o'rganmaysiz. Qaysi funksiya kerak, qaysi biri yo'q, buni faqat odamlar ishlatganda bilasiz."
   ],
   [
    "d",
    "Xulosa: avval <b>og'riqni yechadigan eng kichik narsa</b>, qolgani — keyin",
    "Xulosa: og'riq tasdiqlangach ham hammasini birdan qurmang. Avval og'riqni yechadigan eng kichik narsani chiqaring va odamlar ishlatayotganini ko'ring. Bu eng kichik narsa MVP deyiladi."
   ]
  ]
 },
 "3": {
  "type": "Lesson",
  "kicker": "2-bosqich · MVP",
  "title": "MVP — foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya",
  "seg": [
   [
    "a",
    "Ish: <b>A nuqtadan B nuqtaga yetish</b>. Ikki xil qurish yo'lini solishtiramiz",
    "Ikkinchi bosqich, MVP. Henrik Kniberg chizgan bitta rasm buni yaxshi tushuntiradi. Foydalanuvchining ishi: A nuqtadan B nuqtaga yetish. Mashina qurish uchun ikki yo'l bor."
   ],
   [
    "b",
    "Pastki yo'l: g'ildirak, rama, kuzov — <b>oxirgacha foydalanib bo'lmaydi</b>",
    "Pastki yo'l: avval g'ildirak, keyin rama, keyin kuzov, keyin dvigatel. Har qadamda ish qilinyapti, lekin foydalanuvchi to'rt qadam davomida hech narsa bilan yura olmaydi. U kutadi, siz esa hech narsa o'rganmaysiz."
   ],
   [
    "c",
    "Yuqori yo'l: skeytbord, samokat, velosiped — <b>birinchi qadamdan yuradi</b>",
    "Yuqori yo'l: avval skeytbord. Bu mashina emas, lekin odam unda yuradi. Keyin samokat, velosiped, mototsikl. Har versiya ishni bajaradi va har versiyadan keyin siz odamdan nimani yaxshilash kerakligini bilasiz."
   ],
   [
    "d",
    "Xulosa: MVP — <b>kichik, lekin yuradi</b>; chala mahsulot emas, qiymatning kichik mashinasi",
    "Xulosa: MVP foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya. U chala mahsulot emas: skeytbord kichik, lekin yuradi. Mashinaning g'ildiragi esa katta ish, lekin u bilan yurib bo'lmaydi."
   ]
  ]
 },
 "4": {
  "type": "Lesson",
  "kicker": "2-bosqich · MVP",
  "title": "Haftalik hisobotni bo'laklab quramiz: to'rt qadamning uchtasida mentor hech narsadan foydalana olmaydi",
  "seg": [
   [
    "x",
    "Endi haftalik hisobotni quramiz: <b>«Bo'laklab» tartibini tanlang</b> va natijani ko'ring",
    "Endi buni haftalik hisobotda sinab ko'ramiz. Ekranda ikki tartib bor. Ko'pchilik birinchisini tanlaydi: avval baza, keyin dizayn, keyin yuborish tizimi. Shu tartibdagi tugmani bosing.",
    "<b>«Bo'laklab»</b> kartasidagi <b>«▶ Shu tartibda qurish»</b> tugmasini bosing"
   ],
   [
    "a",
    "Baza, dizayn, yuborish tizimi — <b>uch qadam davomida mentor hamon yarim soat</b> yozadi",
    "Siz bo'laklab qurishni tanladingiz. Birinchi qadam baza, ikkinchisi dizayn, uchinchisi yuborish tizimi. Uchala qadam davomida mentor kechqurun hamon yarim soat ota-onalarga javob yozadi. U hech narsadan foydalanmaydi, siz esa hisobot kerakmi, hali bilmaysiz."
   ],
   [
    "b",
    "To'rtinchi qadamda hisobot chiqadi — <b>va endi bilinadi</b>: ota-onalar uni ochadimi?",
    "Faqat to'rtinchi qadamda hisobot chiqadi va shundagina birinchi savolga javob olasiz: ota-onalar uni ochadimi, kechki xabarlar kamayadimi? Agar javob yo'q bo'lsa, uch qadam ish behuda ketgan."
   ],
   [
    "c",
    "Demak, bo'laklab qurishda <b>o'rganish oxiriga suriladi</b>; tuzatish: birinchi qadamda — qo'lda hisobot",
    "Demak, sabab bitta: foydalanuvchi oxirgi qadamgacha hech narsani ishlata olmadi. Tuzatish ikkinchi tartibda: birinchi qadamda bitta guruhga hisobot qo'lda yoziladi. Shu juma ota-onalar hisobot oladi va siz natijani darhol ko'rasiz."
   ]
  ]
 },
 "5": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 1",
  "eyebrow": "Tekshiruv · 1 / 4",
  "title": "Birinchi versiya: ota-ona kabinetining login sahifasi tayyor, ichida hali hech narsa yo'q. Bu MVP'mi?",
  "q": "Skeytbord va g'ildirakni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Birinchi versiyada ota-ona kabinetining kirish sahifasi tayyor, ichida hali hech narsa yo'q. Bu MVP'mi? Variantni tanlang.",
  "ok": "To'g'ri. Kirish sahifasi bilan ota-ona hech narsa bilmaydi, mentor esa hamon kechqurun yozadi. Bu g'ildirak: ish qilingan, lekin yurib bo'lmaydi. Demak, MVP'ni bo'lagi bilan emas, bajarilgan ish bilan o'lchang.",
  "okShort": "Login — g'ildirak: ish bajarilmadi, o'rganish yo'q.",
  "hint": "Bu versiya bilan ota-ona yoki mentor nimaga erishadi?",
  "demak": "MVP bo'lagi bilan emas, bajarilgan ish bilan o'lchanadi.",
  "correct": 1,
  "opts": [
   "Ha — eng kichik versiya, ishning birinchi bo'lagi tayyor",
   "Yo'q — bu g'ildirak: hech kimning ishi bajarilmaydi",
   "Ha — kirish sahifasi har mahsulotda bo'ladi, demak MVP aynan shu",
   "Yo'q — MVP'da dizayn va hamma funksiyalar bo'lishi kerak"
  ],
  "wrong": {
   "0": "Bo'lak tayyor, lekin hech kimning ishi bajarilmadi.",
   "2": "Login odatiy, lekin u ishni bajarmaydi.",
   "3": "MVP kichik; hamma funksiya — bu tuzoq №2."
  }
 },
 "6": {
  "type": "Lesson",
  "kicker": "3-bosqich · Birinchi versiyalar",
  "title": "Mashhur kompaniyalarning hech biri mahsulotdan boshlamagan: video, qo'lda sotuv va uchta matras",
  "seg": [
   [
    "a",
    "Skeytbord nazariyada oson. <b>Haqiqiy kompaniyalar</b> qanday boshlagan?",
    "Skeytbord nazariyada oson ko'rinadi. Endi bugun hamma biladigan kompaniyalar qanday boshlaganini ko'ramiz. Ularning hech biri to'liq mahsulotdan boshlamagan."
   ],
   [
    "b",
    "Dropbox: sinxronizatsiya emas, <b>«qanday ishlaydi» videosi</b>; kutish ro'yxati bir kechada to'ldi",
    "Dropbox fayllarni sinxronlash tizimini qurishdan oldin uch daqiqalik video olgan: bu qanday ishlaydi. Kutish ro'yxatiga yozilganlar bir kechada keskin ko'paygan. Talab bir qator kodsiz tekshirilgan."
   ],
   [
    "c",
    "Zappos: asoschi <b>do'kondagi poyabzalni suratga olgan</b>; buyurtma kelsa, borib sotib olgan",
    "Zappos asoschisi qo'shni do'konlardagi poyabzallarni suratga olib, saytga qo'ygan. Buyurtma kelsa, do'konga borib sotib olgan va o'zi jo'natgan. Odamlar poyabzalni internetdan sotib oladimi, degan savol omborsiz tekshirilgan."
   ],
   [
    "d",
    "Xulosa: Airbnb <b>o'z uyidagi uchta matras</b> bilan boshlagan; har biri bitta savolni tekshirgan",
    "Xulosa: Airbnb asoschilari konferensiya kunlarida o'z uylaridagi havo to'shaklarini ijaraga berishgan va saytni ikki kunda yasashgan. Notanish odam notanishning uyida yashaydimi? Yashar ekan. Uchala misolda birinchi versiya bitta savolni tekshirgan."
   ]
  ]
 },
 "7": {
  "type": "Lesson",
  "kicker": "3-bosqich · Birinchi versiyalar",
  "title": "Mentorlar paneli ham bitta topshiriq va bitta guruhdan boshlangan; AI Startup dasturi ham shu qoida bilan qurilgan",
  "seg": [
   [
    "a",
    "Birinchi darsda guruh paneli haqida eshitdingiz: <b>u bitta guruhdan boshlangan</b>",
    "Bu qoida bizda ham ishlaydi. Mentorlar uchun guruh paneli bitta topshiriq va bitta guruh bilan boshlangan, butun markaz bilan emas. Bitta guruhda ishlasa, keyin hammasiga yoyiladi."
   ],
   [
    "b",
    "O'quvchilar dasturida: <b>ikkinchi modulda portfolio sayt</b> — o'quvchining skeytbordi",
    "AI Startup dasturi ham shunday qurilgan. O'quvchi o'n yetti oydan keyin emas, ikkinchi modulda o'z subdomenida ishlaydigan portfolio sayt chiqaradi. Bu uning skeytbordi."
   ],
   [
    "c",
    "Foundation <b>fidbekdan keyin qo'shilgan</b>, Demo Day'lar soni <b>o'n birdan sakkizga</b> tushirilgan",
    "Foundation moduli guruhlarning notekis boshlanishi haqidagi fidbekdan keyin qo'shilgan, xuddi intervyudan keyin funksiya qo'shilgandek. Demo Day'lar soni o'n birdan sakkizga kesilgan: kamroq, lekin har biri voqea."
   ],
   [
    "d",
    "Xulosa: dastur ham <b>mahsulot</b>: unda ham keyin ro'yxati, MVP va kesilgan narsalar bor",
    "Xulosa: o'quvchilarga o'tadigan dasturning o'zi ham mahsulot. Unda ham keyin ro'yxati, birinchi versiya va kesilgan narsalar bor. Siz bu qoidani tirik misol ichida o'qitasiz."
   ]
  ]
 },
 "8": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 2",
  "eyebrow": "Tekshiruv · 2 / 4",
  "title": "Gipoteza: «ota-onalar haftalik hisobotni o'qiydi va kechki savollar kamayadi». Eng tez tekshirish yo'li?",
  "q": "Birinchi versiyalarni ko'rdingiz, tekshirib olaylik. Ikkinchi tekshiruv. Gipoteza: ota-onalar haftalik hisobotni o'qiydi va kechki savollar kamayadi. Eng tez tekshirish yo'li qaysi? Variantni tanlang.",
  "ok": "To'g'ri. Bir guruhga qo'lda yozilgan hisobot shu juma chiqadi. Bir-ikki haftada ota-onalar o'qiydimi va kechki xabarlar kamaydimi, ko'rasiz. Demak, kodni qo'l yetmay qolganda yozing: avval Zappos kabi qo'lda tekshiring.",
  "okShort": "Qo'lda, bitta guruhda, shu juma — Zappos usuli.",
  "hint": "Qaysi yo'lda shu hafta natija ko'rasiz?",
  "demak": "Kod — qo'l yetmay qolganda; avval qo'lda tekshiring.",
  "correct": 0,
  "opts": [
   "Bir guruhga juma kuni hisobotni qo'lda yozib yuborish",
   "Avval ota-ona ilovasini qurib, uni App Store'ga chiqarish va kutish",
   "Hamma guruhlar uchun avtomatik tizimni darhol qurish",
   "Ota-onalardan «hisobot kerakmi?» deb so'rovnoma olish"
  ],
  "wrong": {
   "1": "Ilova — oylar; gipotezani esa bir haftada tekshirsa bo'ladi.",
   "2": "Bu hammasini birdan qurish — tuzoq №2.",
   "3": "«Kerakmi?» — kelajak haqidagi savol, javobi va'da (CustDev)."
  }
 },
 "9": {
  "type": "Lesson",
  "kicker": "4-bosqich · Qaychi",
  "title": "Ish gapidan funksiyalar ro'yxati chiqadi — bu bosqichda yomon g'oya yo'q, kesish keyin",
  "seg": [
   [
    "a",
    "Ish gapini <b>funksiyalarga yoyamiz</b>: bu ishni nima bajarishi mumkin?",
    "Endi o'z ishimizga qaytamiz. Ish gapi: ota-onalar kechqurun yozganda, men javobni daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin. Bu ishni nima bajarishi mumkin? Avval hammasini yozamiz."
   ],
   [
    "b",
    "Yettita g'oya: <b>dayjest, shablonlar, progress sahifasi</b>, bot, ovozli hisobot, FAQ, navbatchi",
    "Yettita g'oya chiqdi: haftalik avto-dayjest, javob shablonlari, o'quvchi progress sahifasi bitta link bilan, ota-ona boti, ovozli hisobotlar, ota-onalar uchun savol-javoblar sahifasi va chatlar bo'yicha navbatchi."
   ],
   [
    "c",
    "Ro'yxat manbasi: <b>intervyu insaytlari va birinchi darsdagi o'nta muammo</b>",
    "Ro'yxat ikki manbadan yig'iladi: intervyudagi insaytlardan va birinchi darsdagi o'nta muammo hamda yechim g'oyalaridan. Bu bosqichda yomon g'oya yo'q, ro'yxatni kesmaymiz."
   ],
   [
    "d",
    "Xulosa: avval <b>hammasini yozing</b>, kesishni keyingi ekrandagi uch savolga qoldiring",
    "Xulosa: ish gapidan funksiyalar ro'yxati chiqadi va avval hammasi yoziladi. Kesish keyin, bitta qoida bilan emas, uchta savol bilan."
   ]
  ]
 },
 "10": {
  "type": "Lesson",
  "kicker": "4-bosqich · Qaychi",
  "title": "Har funksiyaga uch savol: asosiy og'riqni yechadimi, gipoteza usiz tekshiriladimi, qo'lda qilsa bo'ladimi",
  "seg": [
   [
    "a",
    "Birinchi savol: <b>asosiy og'riqni yechadimi?</b> Yo'q bo'lsa — «keyin», chiroyli bo'lsa ham",
    "Birinchi savol: funksiya asosiy og'riqni yechadimi? Masalan, savol-javoblar sahifasi. CustDev yozuvini eslang: ota-ona umumiy xabarni emas, o'z farzandini so'raydi. Umumiy savol-javob asosiy og'riqqa tegmaydi. Keyin ro'yxatiga."
   ],
   [
    "b",
    "Ikkinchi savol: <b>gipoteza usiz tekshiriladimi?</b> Ha bo'lsa — «keyin»",
    "Ikkinchi savol: gipotezani bu funksiyasiz tekshirsa bo'ladimi? Ovozli hisobot yoqimli, lekin hisobot o'qiladimi degan savolni matnli hisobot ham tekshiradi. Demak, ovozli hisobot keyin. MVP bitta savolga javob beradi, hammasiga emas."
   ],
   [
    "c",
    "Uchinchi savol: <b>qo'lda qilsa bo'ladimi?</b> Ha bo'lsa — avval qo'lda, kod keyin",
    "Uchinchi savol: qo'lda qilsa bo'ladimi? Haftalik dayjestni birinchi haftalarda mentor o'zi yozishi mumkin, Zappos kabi. Kod qo'l yetmay qolganda yoziladi. Funksiya yadroda qoladi, lekin kodsiz boshlanadi."
   ],
   [
    "d",
    "Xulosa: MVP — <b>bitta ish, bitta foydalanuvchi, bitta stsenariy</b>; yadroda ko'pi bilan uchta funksiya",
    "Xulosa: MVP formulasi bitta ish, bitta foydalanuvchi, bitta stsenariy. Yadroda ko'pi bilan uchta funksiya. LinkedIn asoschisi Reid Hoffman aytganidek: birinchi versiyangizdan uyalmasangiz, juda kech chiqargansiz."
   ]
  ]
 },
 "11": {
  "type": "Sort",
  "kicker": "Amaliyot 1 / 2",
  "eyebrow": "Hozir o'zingizda · 5–7 daqiqa",
  "title": "Yettita funksiyani «Yadro» va «Keyin»ga ajrating; yadroda ko'pi bilan uchta joy",
  "lockHint": "Yettita kartani joyiga qo'ying",
  "cards": [
   [
    "Haftalik avto-dayjest",
    "Yadro",
    "«Ota-ona o'z farzandi haqida o'zi oladi — asosiy og'riq. Birinchi haftalar qo'lda.»"
   ],
   [
    "Javob shablonlari",
    "Yadro",
    "«Kechki javoblar daqiqalarga tushadi — asosiy og'riq.»"
   ],
   [
    "Progress sahifasi (bitta link)",
    "Yadro",
    "«Bitta link bilan javob — og'riqqa to'g'ridan.»"
   ],
   [
    "Ota-ona boti",
    "Keyin",
    "«Katta ish; gipotezani dayjest ham tekshiradi.»"
   ],
   [
    "Ovozli hisobotlar",
    "Keyin",
    "«Yoqimli, lekin gipotezani matn ham tekshiradi.»"
   ],
   [
    "Ota-onalar uchun FAQ",
    "Keyin",
    "«Ota-ona umumiyni emas, o'z farzandini so'raydi.»"
   ],
   [
    "Chatlar bo'yicha navbatchi",
    "Keyin",
    "«Odam kerak, gipotezani tekshirmaydi.»"
   ]
  ],
  "q": "Endi qaychi sizning qo'lingizda. Yettita funksiyani yadro va keyin ustunlariga ajrating. Yadroda ko'pi bilan uchta joy bor.",
  "ok": "To'g'ri. Yadroda uchta: dayjest, javob shablonlari va bitta linkli progress sahifasi, ularning hammasi ota-onaning o'z farzandi haqidagi savoliga javob beradi. Qolgan to'rttasi keyin. Demak, yadro asosiy og'riqqa to'g'ridan tegadigan uchtadan oshmaydi.",
  "task": "Qoida: uch savol — asosiy og'riq, gipoteza, qo'lda. Yadroda ko'pi bilan uchta joy. <b>Har kartani o'z ustuniga qo'ying.</b>"
 },
 "12": {
  "type": "Lesson",
  "kicker": "4-bosqich · Qaychi",
  "title": "1-ekrandagi belgilaringiz: nechtasi yadroda qoldi, nechtasi kesildi?",
  "seg": [
   [
    "a",
    "Dars boshida <b>birinchi versiyaga</b> nechta funksiya belgilagandingiz?",
    "Dars boshida birinchi versiyaga funksiyalarni belgilagan edingiz. Endi o'sha ro'yxatni qaychidan keyingi yadro bilan solishtiramiz."
   ],
   [
    "b",
    "Kesilganlarning har biri <b>qaysi savolda</b> kesilganini ko'ring",
    "Ekranda belgilaringiz. Qizil chiziq bilan kesilganlari yadroga kirmadi va har birining yonida qaysi savolda kesilgani yozilgan: asosiy og'riq, gipoteza yoki qo'lda qilish."
   ],
   [
    "c",
    "Ko'p belgilash — <b>tabiiy</b>: hammasi kerakdek tuyuladi; qaychi his bilan emas, savol bilan ishlaydi",
    "Ko'p funksiya belgilagan bo'lsangiz, bu tabiiy: har biri kerakdek tuyuladi. Qaychi his bilan emas, uchta savol bilan ishlaydi. Keyin ro'yxati axlat qutisi emas, intizom: u funksiyalar keyingi versiyada qayta ko'riladi."
   ],
   [
    "d",
    "Xulosa: <b>«ajoyib bo'lardi» — «keyin» degani</b>; yadro uchtadan oshmaydi",
    "Xulosa: ajoyib bo'lardi degan funksiya keyin ro'yxatiga tushadi. Yadro uchtadan oshmaydi va har biri asosiy og'riqqa tegadi. Bu qoidani o'quvchilar bilan ham shu so'zlar bilan ishlating."
   ]
  ]
 },
 "13": {
  "type": "FindAll",
  "kicker": "Tekshiruv 3",
  "eyebrow": "Tekshiruv · 3 / 4 — hammasini toping",
  "title": "Boshqa mentorning MVP yadrosi: oltita funksiyadan uchtasi asosiy og'riqqa tegmaydi. Ularni toping",
  "lockHint": "Uchta ortiqcha funksiyani toping",
  "items": [
   [
    "1",
    "Vazifa ichida «Yordam» tugmasi — mentor yoki AI javobi",
    "yo'q",
    "—"
   ],
   [
    "2",
    "Profil uchun avatar va ramkalar",
    "ha",
    "«Qotib qolishga tegmaydi — keyin»"
   ],
   [
    "3",
    "Qotib qolgan joyga mos qisqa video-maslahat",
    "yo'q",
    "—"
   ],
   [
    "4",
    "Haftalik reyting jadvali",
    "ha",
    "«Qiziqish shoxi; bu ishning og'rig'i emas — keyin»"
   ],
   [
    "5",
    "Bir xil savollar uchun tayyor javoblar",
    "yo'q",
    "—"
   ],
   [
    "6",
    "Ota-onaga SMS-bildirishnoma",
    "ha",
    "«Boshqa foydalanuvchi; MVP — bitta foydalanuvchi»"
   ]
  ],
  "q": "Endi o'zingiz toping. Uchinchi tekshiruv. Boshqa mentor o'quvchilar uchun MVP yadrosini yozgan, unda oltita funksiya. Uchtasi asosiy og'riqqa tegmaydi. Ularni bosing.",
  "ok": "Uchalasini topdingiz. Avatar va reyting boshqa shoxga, qiziqishga tegadi; SMS esa boshqa foydalanuvchi, ota-ona uchun. Yadroda uchta qoldi va hammasi qotib qolgan o'quvchiga yordam. Demak, yadroni ish gapi bilan tekshiring: har funksiya aynan shu odamning aynan shu og'rig'iga tegadimi.",
  "hint": "Ish gapini qayta o'qing: kim va qachon? Funksiya shu odamga, shu paytda yordam beradimi?",
  "task": "Qoida: yadroda faqat asosiy og'riqni yechadigan funksiya qoladi. Ish: «O'quvchi uyda vazifada qotib qolganda, men darhol yordam olmoqchiman, toki vazifani tashlab ketmay». <b>Ortiqchalarini bosing.</b>",
  "wrong": {
   "0": "Bu aynan og'riqqa: qotib qolganda yordam.",
   "2": "Qotgan joyga yordam — og'riqqa.",
   "4": "Tez javob — og'riqqa."
  }
 },
 "16": {
  "type": "Practice",
  "kicker": "Amaliyot 2 / 2",
  "eyebrow": "Hozir o'zingizda · 10–15 daqiqa",
  "title": "Kartangizga: funksiyalar ro'yxati, uch savol, yadro va kodsiz tekshirish yo'li",
  "seg": [
   [
    "a",
    "Endi o'z mahsulotingiz: <b>ro'yxat, qaychi, yadro</b> va birinchi hafta",
    "Endi o'z mahsulotingiz bilan ishlaysiz. Ish gapingizdan sakkiz-o'n ikkita funksiya yozing, har birini uch savoldan o'tkazing va yadroni ajrating. Oxirida birinchi haftada nima qo'lda qilinishini yozasiz. Bunga o'n-o'n besh daqiqa ketadi."
   ],
   [
    "b",
    "1–3-qadam: ro'yxat, <b>uch savol</b> va ko'pi bilan uchtalik yadro",
    "Birinchi qadamda funksiyalar ro'yxati. Ikkinchisida har funksiya yoniga uch savol javobi. Uchinchisida yadro: ko'pi bilan uchta, qolgani keyin ro'yxatiga."
   ],
   [
    "c",
    "4-qadam: <b>birinchi hafta qo'lda</b>; isbot — yadrodagi funksiyalar soni",
    "To'rtinchi qadamda birinchi hafta rejasi: yadrodan nima qo'lda qilinadi, kim uchun va qaysi sonni kuzatasiz. Isbot maydoniga yadrodagi funksiyalar sonini yozing."
   ],
   [
    "d",
    "Qiynalsangiz, <b>«Qiynalyapsizmi?»</b> tugmasini bosing — yechimlar oynasi ochiladi",
    "Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin kartangizda MVP yadrosi va uni kodsiz tekshirish rejasi bor."
   ]
  ],
  "steps": [
   {
    "t": "Ro'yxat",
    "do": "mahsulot.md → ## Funksiyalar: ish gapingizdan 8–12 funksiya",
    "exp": "8–12 qator"
   },
   {
    "t": "Uch savol",
    "do": "Har funksiya yoniga: og'riq? · gipotezasiz? · qo'lda?",
    "exp": "belgilar"
   },
   {
    "t": "Yadro",
    "do": "## MVP yadrosi: ko'pi bilan 3 funksiya; qolgani ## Keyin",
    "exp": "≤ 3 qator"
   },
   {
    "t": "Kodsiz yo'l",
    "do": "## Birinchi hafta: yadrodan nima qo'lda qilinadi, kim uchun, qaysi sonni kuzatasiz",
    "exp": "2–3 qator"
   }
  ],
  "proof": {
   "label": "Yadrodagi funksiyalar soni",
   "placeholder": "yadroda nechta funksiya bor?"
  },
  "trouble": [
   [
    "Hammasi yadroga kerakdek tuyuladi",
    "Har birini birinchi savoldan o'tkazing: ish gapidagi og'riqqa to'g'ridan tegadimi?"
   ],
   [
    "Qo'lda qilib bo'lmaydigan funksiya",
    "Unda eng kichik kodli variantini toping: bitta guruh, bitta sahifa"
   ],
   [
    "Ish gapi hali yo'q",
    "JTBD darsidagi 2-amaliyotni avval bajaring"
   ]
  ]
 },
 "17": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "eyebrow": "3-Modul 8-dars · 9-Modul 3-dars · 6-Modul 9-dars",
  "title": "Uch o'quvchi darsi: ochilish ro'yxati, besh suhbatdan bitta muammo va har hafta bo'lak",
  "seg": [
   [
    "a",
    "3-Modul, 8-dars: <b>ochilish ro'yxati</b> — birinchi versiyaga nima kiradi",
    "Endi sinfga tayyorgarlik. Uchinchi modul, sakkizinchi dars: dekompozitsiya, ochilish ro'yxati. O'quvchi katta rejani bo'laklab, birinchi versiyaga kiradiganini va kirmaydiganini tanlaydi. Bu bugungi qaychining o'quvchi varianti."
   ],
   [
    "b",
    "9-Modul, 3-dars: <b>qilamiz, keyin, qilmaymiz</b> — besh suhbatdan bitta muammo",
    "To'qqizinchi modul, uchinchi dars: besh suhbatdan qaysi muammo chiqdi. O'quvchi muammoni tanlab, funksiyalarni qilamiz, keyin va qilmaymiz ustunlariga ajratadi. Ustunlar nomi bizning yadro va keyindan bir oz farq qiladi, ma'nosi bir."
   ],
   [
    "c",
    "6-Modul, 9-dars: <b>hammasini birdan yoki har hafta bo'lak</b> — kim tez-tez chiqarsa, o'sha oldin biladi",
    "Oltinchi modul, to'qqizinchi dars: hammasini birdan chiqaraymi yoki har hafta bo'lak. Darsning asosiy fikri: kim tez-tez chiqarsa, o'sha oldin biladi. Bu skeytbord qoidasining o'zi."
   ],
   [
    "d",
    "Xulosa: o'quvchi darsida <b>«yadro» o'rniga «qilamiz»</b>, «keyin» — «keyin», «qilmaymiz» ham bor",
    "Xulosa: o'quvchi darsida yadro o'rniga qilamiz deyiladi, keyin ro'yxati xuddi shunday, yana qilmaymiz ustuni ham bor. Sinfda o'quvchi so'zini ishlating."
   ]
  ]
 },
 "18": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "title": "To'rtta xato va tayyor javoblar — hammasini bugun qaychida ko'rdingiz",
  "seg": [
   [
    "a",
    "Darsda albatta chiqadigan <b>to'rtta xato</b> va har biriga bitta savol",
    "Uch o'quvchi darsini bilasiz. Endi sinfda albatta chiqadigan to'rtta xato va har biriga beradigan savolingiz."
   ],
   [
    "b",
    "Hammasi «qilamiz»da va <b>MVP — chala mahsulot</b> degan fikr",
    "Birinchi xato: hamma funksiya qilamiz ustunida. Bu asosiy muammoni yechadimi va usiz tekshirib bo'ladimi, deb so'rang. Ikkinchisi: MVP xom, chala narsa deb o'ylaydi. Skeytbordni eslating: kichik, lekin yuradi."
   ],
   [
    "c",
    "Avval dizayn va kirish sahifasi, keyin <b>«keyin» ro'yxatini o'chirish</b>",
    "Uchinchisi: avval dizayn va kirish sahifasini quradi. Bu g'ildirak, undan kim foydalanadi, deb so'rang. To'rtinchisi: keyin ro'yxatini o'chirib yuboradi. Keyin axlat qutisi emas, keyingi versiya, deb ayting."
   ],
   [
    "d",
    "Xulosa: javobni aytmang — <b>«bu bilan kim, nimani qila oladi?»</b> deb so'rang",
    "Xulosa va usul bitta: o'quvchiga javobni darhol aytmang. Bu versiya bilan kim nimani qila oladi, deb so'rang. Pastda o'quvchilarning savollariga tayyor javoblar bor."
   ]
  ]
 },
 "19": {
  "type": "Screen27",
  "kicker": "O'z-sinov",
  "title": "Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz",
  "v_intro": "Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: MVP, Kniberg sxemasi, birinchi versiyalar, qaychi, yadro va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.",
  "v_pass": "Dars o'zlashtirildi. Endi har yangi g'oyada birinchi bo'lib so'raysiz: eng kichik yuradigan versiyasi qaysi?",
  "v_fail": "Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.",
  "final": [
   {
    "q": "MVP nima?",
    "o": [
     "Ishni bajaradigan, gipotezani tekshiradigan eng kichik versiya",
     "Hali ishlamaydigan, lekin chiroyli chizilgan to'liq birinchi maket",
     "Hamma funksiyalari bor, faqat dizayni sodda versiya",
     "Investorga ko'rsatish uchun tayyorlangan taqdimot"
    ],
    "c": 0,
    "e": "Kichik, lekin yuradi.",
    "s": 3
   },
   {
    "q": "Kniberg sxemasida g'ildirak → rama → kuzov yo'lining xatosi?",
    "o": [
     "Juda sekin, chunki qismlar ko'p va har biri alohida quriladi",
     "Oxirgacha foydalanuvchi hech narsa ishlata olmaydi",
     "Mashina oxirida qimmat chiqadi",
     "Skeytbord mashinadan arzon"
    ],
    "c": 1,
    "e": "O'rganish oxiriga suriladi.",
    "s": 3
   },
   {
    "q": "Zappos birinchi versiyasi nimani tekshirdi?",
    "o": [
     "Poyabzal omborini qanday qurish va to'ldirishni",
     "Saytning dizayni yoqadimi, yo'qmi",
     "Odamlar poyabzalni internetdan sotib oladimi",
     "Yetkazib berish qancha vaqt olishini"
    ],
    "c": 2,
    "e": "Qo'lda sotuv — savol omborsiz tekshirildi.",
    "s": 6
   },
   {
    "q": "Funksiya asosiy og'riqni yechmaydi, lekin chiroyli. Qayerga?",
    "o": [
     "Yadroga — chiroy ham foydalanuvchiga kerak",
     "Qilmaymiz — o'chirib tashlaymiz",
     "Qo'lda — birinchi hafta mentor qiladi",
     "Keyin — keyingi versiyada qayta ko'riladi"
    ],
    "c": 3,
    "e": "Birinchi savol: og'riq.",
    "s": 10
   },
   {
    "q": "Nega FAQ «Haftalik hisobot» yadrosiga kirmadi?",
    "o": [
     "Ota-ona umumiyni emas, o'z farzandini so'raydi",
     "FAQ yozish juda qiyin, qimmat va uzoq vaqt oladi",
     "FAQ'ni hech kim o'qimaydi",
     "FAQ ota-onalar uchun emas"
    ],
    "c": 0,
    "e": "CustDev yozuvidagi gap.",
    "s": 10
   },
   {
    "q": "Haftalik hisobot gipotezasini eng tez qanday tekshirasiz?",
    "o": [
     "Ota-ona ilovasini qurib, uni do'konga chiqarish",
     "Bir guruhga juma kuni qo'lda hisobot yuborish",
     "Hamma guruhlarga avtomatik tizim",
     "«Kerakmi?» deb so'rovnoma"
    ],
    "c": 1,
    "e": "Qo'lda, shu hafta.",
    "s": 8
   },
   {
    "q": "Yadroda nechta funksiya bo'ladi?",
    "o": [
     "Iloji boricha ko'p — foydalanuvchi tanlaydi",
     "Aniq beshta — tajriba shuni ko'rsatadi",
     "Ko'pi bilan uchta — bitta savolni tekshirish",
     "Bitta ham shart emas — qo'lda qilinadi"
    ],
    "c": 2,
    "e": "Formula: 1 · 1 · 1, ≤ 3.",
    "s": 10
   },
   {
    "q": "O'quvchi: «MVP'm uyat, chiroyli emas». Nima deysiz?",
    "o": [
     "«Avval dizaynni tugating, keyin chiqaring»",
     "«Uyat bo'lsa, chiqarmang»",
     "«Chiroyli shablon oling»",
     "«Uyalmasangiz — kech chiqargansiz»"
    ],
    "c": 3,
    "e": "Hoffman iqtibosi.",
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
    "<b>Barakalla!</b> Siz darsni yaxshi o'rgandingiz — bugungi darsni ikki yo'lak ustida yig'amiz",
    "Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha skeytbord va g'ildirak yo'laklari ustida yig'amiz."
   ],
   [
    "b",
    "Ikkinchi tuzoq: <b>hammasini birdan qurish</b> — yarim yil va yarmi keraksiz",
    "Birinchi: og'riq tasdiqlangach hammasini birdan qurgisi keladi. Yarim yil o'tadi va funksiyalarning yarmini hech kim ishlatmaydi."
   ],
   [
    "c",
    "MVP — <b>kichik, lekin yuradi</b>: ishni bajaradi va gipotezani tekshiradi",
    "Ikkinchi: MVP foydalanuvchining ishini allaqachon bajaradigan va gipotezani tekshiradigan eng kichik versiya. Skeytbord yuradi, g'ildirak esa yo'q."
   ],
   [
    "d",
    "Dropbox, Zappos, Airbnb — <b>kodsiz birinchi versiyalar</b>",
    "Uchinchi: mashhur kompaniyalar mahsulotdan emas, video, qo'lda sotuv va uchta matrasdan boshlagan. Har biri bitta savolni tekshirgan."
   ],
   [
    "e",
    "Qaychi: <b>og'riq, gipotezasiz, qo'lda</b> — uch savol",
    "To'rtinchi: har funksiyaga uch savol: asosiy og'riqni yechadimi, gipoteza usiz tekshiriladimi va qo'lda qilsa bo'ladimi."
   ],
   [
    "f",
    "Formula: <b>bitta ish, bitta foydalanuvchi, bitta stsenariy</b>; yadro uchtadan oshmaydi",
    "Beshinchi: yadroda ko'pi bilan uchta funksiya. Ajoyib bo'lardi degani keyin degani, keyin ro'yxati esa intizom."
   ],
   [
    "g",
    "Sinf: o'quvchi so'zlari <b>«qilamiz, keyin, qilmaymiz»</b>; javobni aytmang",
    "Oltinchi: o'quvchi darslarida qilamiz, keyin va qilmaymiz deyiladi. O'quvchi xato qilsa, bu bilan kim nimani qila oladi, deb so'rang."
   ],
   [
    "h",
    "<b>Uyga vazifa</b>: yadrodan bitta funksiyani qo'lda ishga tushirish",
    "Uyga vazifa: kartangizdagi yadrodan bitta funksiyani bu hafta qo'lda ishga tushiring va kamida uchta odamga xizmatni bering. Nima bo'lganini va qaysi sonni kuzatganingizni yozing va linkni platformaga qo'ying."
   ],
   [
    "i",
    "<b>Eslatmani oling</b>, keyin «Darsni yakunlash» tugmasini bosing",
    "Pastda bir sahifalik eslatma: ikki yo'lak, birinchi versiyalar, uch savol, formula va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing."
   ]
  ]
 }
};

// ============================================================
//  Darsning rasmi — «Har versiya yuradi» (Henrik Kniberg sxemasi; M51). Qat'iy quti 760×300.
//  Yuqori yo'lak: skeytbord → samokat → velosiped → mototsikl → mashina (har qadamda odam yuradi, tabassum).
//  Pastki yo'lak: g'ildirak → rama → kuzov → dvigatel → mashina (oxirigacha odam kutadi).
// ============================================================
function Veh({ k, s = 70 }) {
  const P = { width: s, height: s * 0.6, viewBox: '0 0 100 60' };
  const W = (x, y, r = 8) => <><circle cx={x} cy={y} r={r} fill="#0F1115" /><circle cx={x} cy={y} r={r * 0.4} fill="#C9CED8" /></>;
  switch (k) {
    case 'skate': return <svg {...P}><path d="M14 40h72" stroke="#E2451F" strokeWidth="6" strokeLinecap="round" />{W(26, 48, 5)}{W(74, 48, 5)}</svg>;
    case 'scoot': return <svg {...P}><path d="M20 46h48" stroke="#0E7FB8" strokeWidth="5" strokeLinecap="round" /><path d="M68 46L76 10h-10" stroke="#0E7FB8" strokeWidth="4" fill="none" strokeLinecap="round" />{W(22, 50, 6)}{W(76, 50, 6)}</svg>;
    case 'bike': return <svg {...P}>{W(24, 42, 13)}{W(76, 42, 13)}<path d="M24 42L42 20h22L76 42M42 20l10 22h-28M60 14h10M40 14h8" stroke="#12805A" strokeWidth="3.5" fill="none" strokeLinejoin="round" /></svg>;
    case 'moto': return <svg {...P}>{W(22, 44, 12)}{W(78, 44, 12)}<path d="M22 44l14-16h26l16 16" stroke="#6D3BE4" strokeWidth="4" fill="none" /><rect x="36" y="22" width="26" height="12" rx="5" fill="#6D3BE4" /><path d="M66 18l8-6" stroke="#0F1115" strokeWidth="3" /></svg>;
    case 'car': return <svg {...P}><path d="M8 40v-10l12-2 12-12h30l14 12 14 2v10z" fill="#E2451F" /><path d="M36 18h12v10H28zM52 18h10l10 10H52z" fill="#E8F4FB" />{W(28, 42, 9)}{W(76, 42, 9)}</svg>;
    case 'wheel': return <svg {...P}>{W(50, 34, 18)}</svg>;
    case 'frame': return <svg {...P}><path d="M12 38h76M24 38v-8h52v8" stroke="#4B5162" strokeWidth="4" fill="none" />{W(28, 44, 9)}{W(76, 44, 9)}</svg>;
    case 'body': return <svg {...P}><path d="M8 40v-10l12-2 12-12h30l14 12 14 2v10z" fill="#B4BAC6" /><path d="M36 18h12v10H28zM52 18h10l10 10H52z" fill="#E8F4FB" />{W(28, 42, 9)}{W(76, 42, 9)}</svg>;
    case 'engine': return <svg {...P}><path d="M8 40v-10l12-2 12-12h30l14 12 14 2v10z" fill="#8A90A2" /><rect x="72" y="26" width="14" height="10" rx="2" fill="#F2A900" />{W(28, 42, 9)}{W(76, 42, 9)}</svg>;
    default: return null;
  }
}
function Face({ happy, wait }) {
  return <svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11" fill={happy ? '#FFE27A' : '#E3E6EC'} stroke={happy ? '#C99A00' : '#B4BAC6'} strokeWidth="1.5" /><circle cx="9" cy="11" r="1.4" fill="#0F1115" /><circle cx="17" cy="11" r="1.4" fill="#0F1115" />{happy ? <path d="M8 15c2 3 8 3 10 0" stroke="#0F1115" strokeWidth="1.6" fill="none" strokeLinecap="round" /> : wait ? <path d="M9 17h8" stroke="#0F1115" strokeWidth="1.6" strokeLinecap="round" /> : <path d="M8 18c2-3 8-3 10 0" stroke="#0F1115" strokeWidth="1.6" fill="none" strokeLinecap="round" />}</svg>;
}
const CSS_KB = `
.kb{width:760px;font-family:${SANS}}
.kb-ln{display:flex;align-items:center;gap:6px;background:${T.paper};border:2px solid ${T.line};border-radius:16px;padding:10px 12px;transition:all .45s}
.kb-ln+.kb-ln{margin-top:12px}
.kb-ln .lb{flex:0 0 96px;font:800 12px/1.25 ${MONO};letter-spacing:.06em;text-transform:uppercase}
.kb-ln.ok{border-color:${T.green}}.kb-ln.ok .lb{color:${T.green}}
.kb-ln.bad{border-color:${T.accent}}.kb-ln.bad .lb{color:${T.accent}}
.kb-ln.off{opacity:.3}
.kb-st{flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:2px;transition:all .4s;position:relative}
.kb-st .v{height:46px;display:flex;align-items:flex-end}
.kb-st small{font-size:11.5px;color:${T.ink2};line-height:1.1;text-align:center}
.kb-st.dim{opacity:.25}
.kb-st.hot .v{filter:drop-shadow(0 4px 8px rgba(226,69,31,.35))}
.kb-ar{color:#C9CED8;font-weight:800}
.kb-cap{display:flex;justify-content:space-between;font-size:12px;color:${T.ink3};margin:4px 6px 0 102px}
.ord{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ord>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.ord>div.on{border-color:${T.accent}}.ord>div.ok{border-color:${T.green}}.ord>div.off{opacity:.4}
.ord h6{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px;font:800 12px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${T.ink2}}
.ord .s{display:grid;grid-template-columns:22px 1fr;gap:8px;align-items:start;padding:6px 0;border-top:1px dashed ${T.line};font-size:13.5px;transition:opacity .35s}
.ord .s i{font:700 11px/22px ${MONO};font-style:normal;width:22px;height:22px;border-radius:50%;background:${T.chip};text-align:center}
.ord .s.lit i{background:${T.accent};color:#fff}
.ord .s.g i{background:${T.green};color:#fff}
.ord .s.dim{opacity:.35}
.ord .s em{display:block;font-style:normal;font-size:12px;color:${T.accent};margin-top:2px}
.ord .s em.g{color:${T.green}}
.kb-x{display:inline-flex;align-items:center;gap:5px;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:5px 11px;font:700 12.5px/1 ${SANS};cursor:pointer;animation:kb-pulse 1.6s ease-in-out infinite;text-transform:none;letter-spacing:0}
.kb-x:hover{background:${T.accent};color:#fff}
@keyframes kb-pulse{0%,100%{opacity:1}50%{opacity:.45}}
.fpick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.fpick button{display:flex;align-items:center;gap:10px;background:${T.paper};border:1.5px solid ${T.line};border-radius:12px;padding:9px 12px;font:600 14px/1.3 ${SANS};color:${T.ink};cursor:pointer;text-align:left;transition:all .2s}
.fpick button:hover:not(:disabled){border-color:${T.ink}}
.fpick button i{width:18px;height:18px;border-radius:5px;border:2px solid #C9CED8;flex:0 0 auto;position:relative}
.fpick button.on{border-color:${T.blue};background:#E8F4FB}
.fpick button.on i{background:${T.blue};border-color:${T.blue}}
.fpick button.on i:after{content:'1';position:absolute;inset:0;color:#fff;font:800 11px/14px ${MONO};text-align:center}
.fpick button:disabled{cursor:default}
.fpick button.cut{opacity:.55;text-decoration:line-through}
.fpick button.core{border-color:${T.green};background:#F3FBF7}
.fpick small{margin-left:auto;font:600 10.5px/1.2 ${MONO};color:${T.accent};text-decoration:none;white-space:nowrap}
.fpick small.g{color:${T.green}}
.jobc{background:${T.paper};border:2px solid ${T.ink};border-radius:14px;padding:10px 14px;font-size:14px;line-height:1.45;margin-bottom:10px}
.jobc b{display:block;font:800 11px/1 ${MONO};letter-spacing:.1em;margin-bottom:5px}
.first3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.first3>div{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;display:flex;flex-direction:column;gap:6px}
.first3>div.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.12)}.first3>div.off{opacity:.35}
.first3 h5{margin:0;font:800 16px/1.2 ${SANS}}
.first3 .pic{height:86px;display:flex;align-items:center;justify-content:center;background:${T.bg};border-radius:10px}
.first3 p{margin:0;font-size:13px;line-height:1.4;color:${T.ink2}}
.first3 .h{font:700 11px/1.3 ${MONO};color:${T.green}}
.filt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.filt>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;position:relative;min-height:150px}
.filt>div.on{border-color:${T.accent}}
.filt h6{margin:0 0 4px;font:800 12px/1.2 ${MONO};color:${T.accent};letter-spacing:.06em}
.filt p{margin:0 0 8px;font-size:13.5px;line-height:1.35;font-weight:700}
.filt .f{border-radius:10px;padding:7px 9px;font-size:13px;animation:mk-up .45s ease both;border:1.5px solid}
.filt .f.k{background:#FFF0EB;border-color:#F4B9A6;color:#9A2E12}
.filt .f.q{background:#FFF8E1;border-color:#F2D27A;color:#7A5A00}
.formula{margin-top:12px;display:flex;gap:8px;align-items:stretch;animation:mk-up .45s ease both}
.formula>div{flex:1;background:${T.ink};color:#fff;border-radius:12px;padding:10px;text-align:center;font:800 15px/1.25 ${SANS}}
.formula>div small{display:block;font:600 11px/1.3 ${MONO};opacity:.7;margin-top:3px}
.quote{margin-top:10px;border-left:3px solid ${T.purple};background:#F7F3FF;border-radius:0 12px 12px 0;padding:9px 12px;font-size:14px;line-height:1.45;animation:mk-up .45s ease both}
.quote b{display:block;font:700 11px/1 ${MONO};color:${T.purple};margin-top:4px}
`;
function useCssKb() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-kb', CSS_KB], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
const TOP = () => [['skate', t('skeytbord', 'скейт')], ['scoot', t('samokat', 'самокат')], ['bike', t('velosiped', 'велосипед')], ['moto', t('mototsikl', 'мотоцикл')], ['car', t('mashina', 'машина')]];
const BOT = () => [['wheel', t("g'ildirak", 'колесо')], ['frame', t('rama', 'рама')], ['body', t('kuzov', 'кузов')], ['engine', t('dvigatel', 'двигатель')], ['car', t('mashina', 'машина')]];
// top/bot — ko'rinadigan bosqichlar soni (0..5); show — 'top' | 'bot' | 'both'; hot — {lane, i}
function Kniberg({ top = 5, bot = 5, on = 'both', hot, max = 1.08 }) {
  const lane = (L, n, ok, key) => <div className={'kb-ln ' + (on === 'both' || on === key ? (ok ? 'ok' : 'bad') : 'off')}>
    <span className="lb">{ok ? t('Shunday', 'Так') : t('Bunday emas', 'Не так')}</span>
    {L.map(([k, nm], i) => <React.Fragment key={k + i}>{i ? <span className="kb-ar">→</span> : null}
      <div className={'kb-st' + (i < n ? '' : ' dim') + (hot && hot.lane === key && hot.i === i ? ' hot' : '')}>
        <div className="v"><Veh k={k} s={i === 4 ? 78 : 64} /></div><small>{nm}</small>
        {i < n ? <Face happy={ok || i === 4} wait={!ok && i < 4} /> : null}
      </div></React.Fragment>)}
  </div>;
  return <N1Fit w={760} h={262} max={max}>
    <div className="kb">
      {lane(TOP(), top, true, 'top')}
      {lane(BOT(), bot, false, 'bot')}
      <div className="kb-cap"><span>{t('1-versiya', '1-я версия')}</span><span>{t('vaqt →', 'время →')}</span><span>{t('5-versiya', '5-я версия')}</span></div>
    </div>
  </N1Fit>;
}
// 6-ekran chizmalari: video (ijro tugmasi), poyabzal qutisi va qo'l, havo to'shagi — logotipsiz
function First({ k }) {
  if (k === 'video') return <svg width="110" height="76" viewBox="0 0 110 76"><rect x="4" y="4" width="102" height="62" rx="8" fill="#0F1115" /><circle cx="55" cy="35" r="17" fill="#fff" opacity=".9" /><path d="M50 26l14 9-14 9z" fill="#0E7FB8" /><rect x="14" y="56" width="82" height="4" rx="2" fill="#4B5162" /><rect x="14" y="56" width="30" height="4" rx="2" fill="#0E7FB8" /></svg>;
  if (k === 'shoe') return <svg width="110" height="76" viewBox="0 0 110 76"><path d="M10 34h66v34H10z" fill="#D9B48A" stroke="#A9825A" strokeWidth="2" /><path d="M10 34l8-10h66l-8 10z" fill="#E8CBA6" stroke="#A9825A" strokeWidth="2" /><path d="M76 34l8-10v34l-8 10z" fill="#C79C70" /><path d="M22 52c0-6 4-9 8-10l6 3c5 3 12 4 18 4 6 0 10 2 10 6v3H22z" fill="#fff" stroke="#0F1115" strokeWidth="1.6" /><path d="M86 30c6-4 14-2 16 4l-8 10-10-6z" fill="#F2C9A5" stroke="#B88A64" strokeWidth="1.5" /></svg>;
  return <svg width="110" height="76" viewBox="0 0 110 76"><rect x="10" y="34" width="90" height="22" rx="10" fill="#6FB7E0" stroke="#0E7FB8" strokeWidth="2" /><path d="M20 34v22M34 34v22M48 34v22M62 34v22M76 34v22M90 34v22" stroke="#0E7FB8" strokeWidth="1.2" opacity=".6" /><rect x="14" y="24" width="24" height="12" rx="6" fill="#fff" stroke="#B4BAC6" strokeWidth="1.5" /><text x="86" y="22" fontSize="14" fontWeight="800" fill="#0E7FB8" textAnchor="middle">×3</text></svg>;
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
//  MENTOR KURSI · Mahsulot menejmenti · «MVP — eng kichik foydali versiya» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d05-MVP-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Rasm — «Har versiya yuradi» (Henrik Kniberg sxemasi, 04b-rasm.jsx). Brendlar (Dropbox, Zappos, Airbnb) — nomi bilan, logotipsiz.
// ============================================================
const LESSON_ID = 'mentor-pm-mvp-v1';
const LESSON_TITLE = "MVP — eng kichik foydali versiya";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/MVP/g, /Kniberg/g, /Dropbox/g, /Zappos/g, /Airbnb/g, /LinkedIn/g, /Reid Hoffman/g, /App Store/g, /Foundation/g, /Demo Day/g);

const JOB = () => t("Ota-onalar kechqurun yozganda, men javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin", 'Когда родители пишут вечером, я хочу отвечать за минуты, а не часами, чтобы вечер оставался моим');
// Yettita funksiya (9-, 11-, 12-ekran); core — yadro; q — qaysi savolda kesiladi (1 og'riq · 2 gipotezasiz · 3 qo'lda)
const FEATS = () => [
  { k: 'dig', h: t('Haftalik avto-dayjest', 'Еженедельный авто-дайджест'), core: true, q: 3, n: t("avval qo'lda", 'сначала вручную') },
  { k: 'tpl', h: t('Javob shablonlari', 'Шаблоны ответов'), core: true },
  { k: 'link', h: t('Progress sahifasi (bitta link)', 'Страница прогресса (одна ссылка)'), core: true },
  { k: 'bot', h: t('Ota-ona boti', 'Бот для родителей'), q: 2 },
  { k: 'voice', h: t('Ovozli hisobotlar', 'Голосовые отчёты'), q: 2 },
  { k: 'faq', h: t('Ota-onalar uchun FAQ', 'FAQ для родителей'), q: 1 },
  { k: 'duty', h: t('Chatlar bo\'yicha navbatchi', 'Дежурный по чатам'), q: 2 },
];
const QN = () => [null, t("1-savol: og'riq", 'вопрос 1: боль'), t('2-savol: gipotezasiz', 'вопрос 2: без гипотезы'), t("3-savol: qo'lda", 'вопрос 3: вручную')];
const PICK_KEY = LESSON_ID + ':belgilar';
const savePicks = (a) => { try { localStorage.setItem(PICK_KEY, JSON.stringify(a)); } catch (e) {} };
const loadPicks = () => { try { const v = localStorage.getItem(PICK_KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');

// ============================================================
//  1 · Kirish — yettita funksiyadan birinchi versiyaga belgilash (act: «Tayyor»); belgilar 12-ekranda qaytadi
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Tuzoq', 'Ловушка'), t('MVP', 'MVP'), t('Birinchi versiyalar', 'Первые версии'), t('Qaychi', 'Ножницы'), t('AI', 'AI'), t('Kartangiz', 'Ваша карточка'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  const [sel, setSel] = useState(() => loadPicks() || []);
  const F = FEATS();
  return <Lesson p={p} S={S1} scene={(b) => {
    const done = !!(b.guess && b.guess.b !== undefined) || b.beat >= 2 || p.review;
    const tog = (k) => { if (done) return; setSel((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k])); };
    return <>
      <div className="jobc"><b style={{ color: T.purple }}>{t('ISH GAPI · OG\'RIQ TASDIQLANDI', 'ФРАЗА РАБОТЫ · БОЛЬ ПОДТВЕРЖДЕНА')}</b>{JOB()}</div>
      {b.beat >= 1 && b.beat < 3 ? <>
        <div className="fpick">{F.map((f) => <button key={f.k} className={sel.includes(f.k) ? 'on' : ''} disabled={done} onClick={() => tog(f.k)}><i />{f.h}</button>)}</div>
        {!done ? <button className="mk-btn ready" style={{ marginTop: 10 }} onClick={() => { savePicks(sel); b.answerAsk('b', sel.length); }}>{t('Tayyor', 'Готово')} · {sel.length}</button>
          : <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Saqlandi:', 'Сохранено:')}</b> {sel.length} {t('ta funksiya 1-versiyada', 'функций в 1-й версии')}</div>}
      </> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Tuzoq: hammasini birdan qurish — 6 oylik chiziq, charchoq va yarmi ishlatilmaydi
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const F = FEATS();
    return <>
      <div className="tline" style={{ background: T.paper, border: `1.5px solid ${T.line}`, borderRadius: 14, padding: '12px 14px' }}>
        <div style={{ font: `800 12px/1 ${MONO}`, letterSpacing: '.08em', color: T.ink2, marginBottom: 8 }}>{t('«1.0 VERSIYA, HAMMA FUNKSIYALAR BILAN»', '«ВЕРСИЯ 1.0, СО ВСЕМИ ФУНКЦИЯМИ»')}</div>
        <div style={{ display: 'flex', gap: 4 }}>{[1, 2, 3, 4, 5, 6].map((m) => <div key={m} style={{ flex: 1, height: 26, borderRadius: 6, background: beat >= 1 ? '#F4B9A6' : T.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `600 11px/1 ${MONO}`, color: beat >= 1 ? '#9A2E12' : T.ink3, transition: `background .3s ${m * 0.08}s` }}>{m}-{t('oy', 'мес.')}</div>)}</div>
        {beat >= 1 ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 10, marginTop: 10, animation: 'mk-up .45s ease both' }}>
          <div className="mk-light" style={{ padding: 10 }}><b>{t('Jamoa', 'Команда')}</b><div style={{ fontSize: 13.5, color: T.accent, marginTop: 4 }}>{t('charchoq', 'усталость')}</div></div>
          <div className="mk-light" style={{ padding: 10 }}><b>{t('Funksiyalar paneli', 'Панель функций')}</b><div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>{F.map((f, i) => <span key={f.k} style={{ fontSize: 11.5, borderRadius: 6, padding: '3px 6px', background: i % 2 ? '#E3E6EC' : '#E3F5EC', color: i % 2 ? T.ink3 : '#0B5C40' }}>{f.h}</span>)}</div><div style={{ fontSize: 12, color: T.ink3, marginTop: 6 }}>{t('kulranglari — hech kim ishlatmaydi', 'серые — никто не использует')}</div></div>
        </div> : null}
        {beat >= 2 ? <div style={{ marginTop: 8, fontSize: 13.5, color: T.accent }}>{t("Foydalanuvchidan birinchi saboq — faqat 6-oy oxirida", 'Первый урок от пользователя — только в конце 6-го месяца')}</div> : null}
      </div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('Qoida:', 'Правило:')}</b> {t("avval — og'riqni yechadigan eng kichik narsa", 'сначала — самое маленькое, что решает боль')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  3 · Har versiya yuradi — Kniberg: skeytbord va g'ildirak
// ============================================================
const S3 = mkS(3);
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => <Kniberg top={beat >= 2 ? 5 : 0} bot={beat >= 1 ? 5 : 0} on={beat === 1 ? 'bot' : beat === 2 ? 'top' : 'both'} />} />;
}

// ============================================================
//  4 · Xato qilib ko'ramiz — haftalik hisobotni bo'laklab quramiz (act; tuzatish 3-segmentda)
// ============================================================
const S4 = mkS(4);
const ORD_BAD = () => [t('baza', 'база'), t('dizayn', 'дизайн'), t('yuborish tizimi', 'система отправки'), t('hisobot tayyor', 'отчёт готов')];
const ORD_OK = () => [t("bitta guruhga qo'lda yozilgan hisobot", 'отчёт вручную одной группе'), t('shablon', 'шаблон'), t("avtomatik yig'ish", 'автоматический сбор'), t('hamma guruhlar', 'все группы')];
function Screen4(p) {
  return <Lesson p={p} S={S4} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const lit = !hit ? 0 : b.beat <= 1 ? 3 : 4;
    const fix = b.beat >= 3;
    return <div className="ord">
      <div className={fix ? 'off' : hit ? 'on' : ''}>
        <h6>{t("Bo'laklab", 'По частям')}{!hit ? <button className="kb-x" onClick={() => b.answerAsk('x', 0)}>▶ {t('Shu tartibda qurish', 'Строить в этом порядке')}</button> : null}</h6>
        {ORD_BAD().map((x, i) => <div key={i} className={'s' + (i < lit ? ' lit' : hit ? ' dim' : '')}><i>{i + 1}</i><span>{x}{i < lit ? <em>{i < 3 ? t('hali hech narsa yo\'q · kechqurun yana yarim soat', 'пока ничего нет · вечером снова полчаса') : t('nihoyat — endi bilinadi: ota-onalar ochadimi?', 'наконец — только теперь узнаём: откроют ли родители?')}</em> : null}</span></div>)}
      </div>
      <div className={fix ? 'ok' : hit ? 'off' : ''}>
        <h6>{t('Har versiya yuradi', 'Каждая версия едет')}</h6>
        {ORD_OK().map((x, i) => <div key={i} className={'s' + (fix && i === 0 ? ' g' : '')}><i>{i + 1}</i><span>{x}{fix && i === 0 ? <em className="g">{t('bu juma bitta guruh ota-onalari hisobot oldi', 'в эту пятницу родители одной группы получили отчёт')}</em> : null}</span></div>)}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  5 · Tekshiruv 1 — login sahifasi MVP'mi (material: login chizmasi; isbot: g'ildirak + skeytbord varianti)
// ============================================================
function Screen5(p) {
  const m = MDT[5];
  const above = <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}><div style={{ width: 280, background: T.paper, border: `1.5px solid ${T.line}`, borderRadius: 14, padding: 14 }}>
    <div style={{ font: `800 12px/1 ${MONO}`, color: T.ink2, marginBottom: 10 }}>{t('OTA-ONA KABINETI', 'КАБИНЕТ РОДИТЕЛЯ')}</div>
    {[t('telefon', 'телефон'), t('parol', 'пароль')].map((x) => <div key={x} style={{ border: `1.5px solid ${T.line}`, borderRadius: 8, padding: '7px 10px', fontSize: 13, color: T.ink3, marginBottom: 8 }}>{x}</div>)}
    <div style={{ background: T.blue, color: '#fff', borderRadius: 8, padding: '8px 10px', textAlign: 'center', fontWeight: 700, fontSize: 13 }}>{t('Kirish', 'Войти')}</div>
    <div style={{ fontSize: 12, color: T.ink3, marginTop: 8, textAlign: 'center' }}>{t('Kabinet: tez orada', 'Кабинет: скоро')}</div>
  </div></div>;
  const after = <div><Kniberg top={1} bot={1} hot={{ lane: 'bot', i: 0 }} max={0.8} /><div className="mk-rule" style={{ marginTop: 6 }}><b>{t('Skeytbord varianti:', 'Вариант-скейт:')}</b> {t("shu juma bitta guruhga qo'lda yozilgan hisobot", 'в эту пятницу — отчёт вручную одной группе')}</div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  6 · Birinchi versiyalar: Dropbox, Zappos, Airbnb (nomlar — ha, logotip — yo'q)
// ============================================================
const S6 = mkS(6);
const FIRST6 = () => [
  { k: 'video', h: 'Dropbox', d: t("sinxronizatsiya emas — «qanday ishlaydi» videosi; kutish ro'yxati bir kechada to'ldi", 'не синхронизация — видео «как это работает»; лист ожидания заполнился за ночь'), q: t('Gipoteza: odamlarga bu kerakmi?', 'Гипотеза: это людям нужно?') },
  { k: 'shoe', h: 'Zappos', d: t("do'kondagi poyabzal surati; buyurtma kelsa — borib sotib olgan", 'фото обуви из магазина; пришёл заказ — пошёл и купил'), q: t('Gipoteza: poyabzalni internetdan olishadimi?', 'Гипотеза: купят ли обувь онлайн?') },
  { k: 'bed', h: 'Airbnb', d: t("o'z uyidagi uchta havo to'shagi", 'три надувных матраса у себя дома'), q: t("Gipoteza: begona uyda tunashadimi?", 'Гипотеза: будут ли ночевать у чужих?') },
];
function Screen6(p) {
  return <Lesson p={p} S={S6} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1] : beat >= 3 ? [0, 1, 2] : [];
    return <div className="first3">{FIRST6().map((x, i) => <div key={i} className={beat === 0 ? '' : on.includes(i) ? 'on' : 'off'}>
      <h5>{x.h}</h5><div className="pic"><First k={x.k} /></div><p>{x.d}</p>{beat >= 3 || on.includes(i) ? <span className="h">✓ {x.q}</span> : null}
    </div>)}</div>;
  }} />;
}

// ============================================================
//  7 · Mentorlar paneli va bizning dastur
// ============================================================
const S7 = mkS(7);
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <>
    <div className="ord" style={{ gridTemplateColumns: '1fr' }}><div className={beat === 0 ? 'on' : ''}>
      <h6>{t('Mentorlar paneli', 'Панель менторов')}</h6>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 14 }}>{[t('bitta topshiriq', 'одно задание'), t('bitta guruh', 'одна группа'), t('ishlasa — hamma guruhlarga', 'сработало — во все группы')].map((x, i) => <React.Fragment key={x}>{i ? <span style={{ color: T.ink3, fontWeight: 800 }}>→</span> : null}<span style={{ border: `1.5px solid ${i === 2 ? T.green : T.line}`, borderRadius: 10, padding: '6px 10px', background: i === 2 ? '#E3F5EC' : T.paper }}>{x}</span></React.Fragment>)}</div>
    </div></div>
    {beat >= 1 ? <div className="first3" style={{ marginTop: 10 }}>
      {[[t('Portfolio sayt — 2-Modul', 'Сайт-портфолио — 2-й модуль'), t("o'quvchining skeytbordi", 'скейт ученика'), 1], [t('Foundation — v9', 'Foundation — v9'), t("fidbekdan keyin qo'shildi", 'добавлен после фидбека'), 2], ['Demo Day: 11 → 8', t('kesish ham kerak', 'резать тоже нужно'), 2]].map(([h, d, at]) => <div key={h} className={beat >= at ? (beat === at ? 'on' : '') : 'off'}><h5 style={{ fontSize: 14.5 }}>{h}</h5><p>{d}</p></div>)}
    </div> : null}
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('Dastur ham mahsulot:', 'Программа — тоже продукт:')}</b> {t("unda ham «keyin» ro'yxati, MVP va kesilgan narsalar bor", 'в ней тоже есть список «потом», MVP и вырезанное')}</div> : null}
  </>} />;
}

// ============================================================
//  8 · Tekshiruv 2 — kodsiz tekshirish yo'li
// ============================================================
function Screen8(p) {
  const m = MDT[8];
  const above = <div style={{ flex: '0 0 auto' }}><div className="jobc" style={{ marginBottom: 0 }}><b style={{ color: T.purple }}>{t('GIPOTEZA', 'ГИПОТЕЗА')}</b>{t("Ota-onalar haftalik hisobotni o'qiydi va kechki savollar kamayadi", 'Родители читают еженедельный отчёт, и вечерних вопросов становится меньше')}</div></div>;
  const after = <div className="ord" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>{[t('juma — 1-hisobot', 'пятница — 1-й отчёт'), t('keyingi juma — 2-hisobot', 'следующая пятница — 2-й отчёт'), t('kechki xabarlar sanog\'i', 'подсчёт вечерних сообщений')].map((x, i) => <div key={x} className="ok" style={{ fontSize: 13.5, fontWeight: 600 }}>{x}</div>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  9 · Ishdan funksiyalar ro'yxatiga — yettita g'oya birin-ketin
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => {
    const F = FEATS(), n = beat === 0 ? 0 : beat === 1 ? 3 : 7;
    return <>
      <div className="jobc"><b style={{ color: T.purple }}>{t('ISH GAPI', 'ФРАЗА РАБОТЫ')}</b>{JOB()}</div>
      <div className="fpick">{F.map((f, i) => <button key={f.k} disabled style={{ opacity: i < n ? 1 : 0.15, transition: `opacity .35s ${i * 0.08}s` }}><i style={{ borderColor: T.line }} />{f.h}</button>)}</div>
      {beat >= 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Manba:', 'Источник:')}</b> {t("intervyu insaytlari va birinchi darsdagi o'nta muammo", 'инсайты интервью и десять проблем из первого урока')}{beat >= 3 ? ' · ' + t("yomon g'oya yo'q — kesish keyin", 'плохих идей нет — режем потом') : ''}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  10 · Uch savol — uch qaychi-filtr; 4-segmentda formula va Reid Hoffman iqtibosi
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => {
    const F = FEATS();
    const Q = [[t("1-savol", 'Вопрос 1'), t("Asosiy og'riqni yechadimi?", 'Решает основную боль?'), F[5], 'k', t("keyin: ota-ona umumiyni emas, o'z farzandini so'raydi", 'потом: родитель спрашивает не общее, а про своего ребёнка')],
      [t('2-savol', 'Вопрос 2'), t('Gipoteza usiz tekshiriladimi?', 'Гипотеза проверяется без неё?'), F[4], 'k', t('keyin: gipotezani matn ham tekshiradi', 'потом: гипотезу проверит и текст')],
      [t('3-savol', 'Вопрос 3'), t("Qo'lda qilsa bo'ladimi?", 'Можно сделать вручную?'), F[0], 'q', t("avval qo'lda, kod keyin", 'сначала вручную, код потом')]];
    return <>
      <div className="filt">{Q.map((q, i) => <div key={i} className={beat === i ? 'on' : ''}><h6>{q[0]}</h6><p>{q[1]}</p>{beat >= i ? <div className={'f ' + q[3]}><b>{q[2].h}</b><br />{q[4]}</div> : null}</div>)}</div>
      {beat >= 3 ? <>
        <div className="formula"><div>1 {t('ish', 'работа')}</div><div>1 {t('foydalanuvchi', 'пользователь')}</div><div>1 {t('stsenariy', 'сценарий')}</div><div style={{ background: T.accent }}>{t('yadro', 'ядро')} ≤ 3</div></div>
        <div className="quote">«{t("Agar mahsulotingizning birinchi versiyasidan uyalmasangiz, uni juda kech chiqargansiz", 'Если вам не стыдно за первую версию продукта, вы выпустили её слишком поздно')}»<b>Reid Hoffman</b></div>
      </> : null}
    </>;
  }} />;
}

// ============================================================
//  11 · Amaliyot 1 — «Qaychi»: yettita funksiya, yadroda uchtasi (Sort, amaliyot)
// ============================================================
function Screen11(p) {
  const m = MDT[11];
  const cols = [t('Yadro (≤ 3)', 'Ядро (≤ 3)'), t('Keyin', 'Потом')];
  const cards = m.cards.map((r) => ({ tx: r[0], to: r[1] === 'Yadro' ? cols[0] : cols[1], why: unq(r[2]) }));
  return <Sort {...p} practice kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  12 · Tuzoqqa qaytamiz — 1-ekrandagi belgilar va qaychi natijasi
// ============================================================
const S12 = mkS(12);
function Screen12(p) {
  return <Lesson p={p} S={S12} scene={({ beat }) => {
    const F = FEATS(), sel = loadPicks() || [], QL = QN();
    const showWhy = beat >= 1;
    return <>
      <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
        <div className="jobc" style={{ flex: 1, marginBottom: 0 }}><b style={{ color: T.blue }}>{t('SIZ BELGILAGAN', 'ВЫ ОТМЕТИЛИ')}</b><span style={{ font: `800 26px/1 ${SANS}` }}>{sel.length}</span> {t('ta', 'шт.')}</div>
        <div className="jobc" style={{ flex: 1, marginBottom: 0, borderColor: T.green }}><b style={{ color: T.green }}>{t('YADRO', 'ЯДРО')}</b><span style={{ font: `800 26px/1 ${SANS}` }}>3</span> {t('ta', 'шт.')}</div>
      </div>
      {sel.length ? <div className="fpick">{F.filter((f) => sel.includes(f.k)).map((f) => <button key={f.k} disabled className={f.core ? 'core' : 'cut'}><i style={{ borderColor: f.core ? T.green : T.line }} />{f.h}{showWhy ? <small className={f.core ? 'g' : ''}>{f.core ? (f.n || t('yadro', 'ядро')) : QL[f.q]}</small> : null}</button>)}</div>
        : <div className="mk-rule">{t("Siz 1-ekranda hech narsa belgilamadingiz. Yadro baribir uchta: dayjest, shablonlar va progress sahifasi.", 'На 1-м экране вы ничего не отметили. Ядро всё равно три: дайджест, шаблоны и страница прогресса.')}</div>}
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10, animation: 'mk-up .45s ease both' }}><b>{t('«Ajoyib bo\'lardi»', '«Было бы здорово»')}</b> = {t('«keyin»', '«потом»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  13 · Tekshiruv 3 — yadrodagi «chiptasiz yo'lovchi»lar (FindAll)
// ============================================================
function Screen13(p) {
  const m = MDT[13];
  const items = m.items.map((r, i) => { const bad = r[2] === 'ha'; return { who: '', tx: unq(r[1]), bad, fix: bad ? unq(r[1]) + '  →  ' + unq(r[3]) : null, why: (m.wrong || {})[String(i)] || null }; });
  return <FindAll {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} head={t('MVP yadrosi', 'Ядро MVP')} headTag={t("o'quvchilar uchun", 'для учеников')} items={items} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  14–15 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59)
// ============================================================
const P14 = ["Ota-onalar o'quv markazidagi mentorlarga kechqurun shaxsiy xabarda farzandi haqida ko'p yozishadi. Shu muammo uchun MVP rejasini tuzib ber.",
  "Ish gapi: «Ota-onalar kechqurun yozganda, men (mentor) javobni soatlab emas, daqiqalarda bermoqchiman, toki kechim o'zimniki bo'lib qolsin». Shu ish uchun MVP rejasini tuz. Shartlar: bitta ish, bitta foydalanuvchi, bitta stsenariy; yadroda ko'pi bilan 3 funksiya; har funksiya uchun yoz: asosiy og'riqni qanday yechadi va uni birinchi haftada kodsiz, qo'lda qilsa bo'ladimi. Qolgan g'oyalarni «keyin» ro'yxatiga yoz."];
function Screen14(p) { return <PmAiWait p={p} kicker={t('5-bosqich · AI', '5-й этап · AI')} title={t("AI'dan MVP rejasini so'raymiz. Rejada nechta funksiya bor va qaysilari yadroga kirmaydi?", 'Просим у AI план MVP. Сколько в нём функций и какие не входят в ядро?')} prompts={P14} />; }
function Screen15(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 4', 'Проверка 4')} title={t("Gemini rejasida asosiy og'riqqa tegmaydigan funksiya bor. O'sha qatorni bosing", 'В плане Gemini есть функция, не касающаяся основной боли. Нажмите на эту строку')} prompts={P14} />; }

// ============================================================
//  16 · Amaliyot 2 — kartangizda MVP yadrosi (isbot — yadrodagi funksiyalar soni 1–3)
// ============================================================
const S16 = mkS(16, [{ hl: [] }, { hl: [0, 1, 2] }, { hl: [3] }, { hl: [] }], { tableAt: 3 });
const PROOF16 = {
  get label() { return t('Yadrodagi funksiyalar soni', 'Сколько функций в ядре'); },
  get placeholder() { return t('yadroda nechta funksiya bor?', 'сколько функций в ядре?'); },
  check: (v) => (/^\s*[123]\s*$/.test(v) ? true : t("Yadroda ko'pi bilan uchta funksiya bo'ladi. Qolganini «Keyin»ga o'tkazing.", 'В ядре не больше трёх функций. Остальное — в «Потом».')),
};
function Screen16(p) {
  const m = MDT[16];
  return <PmPractice p={p} S={S16} steps={m.steps} trouble={m.trouble} proof={PROOF16} />;
}

// ============================================================
//  17 · Sinfga tayyorgarlik — uch o'quvchi darsi (App.jsx: m2-07 → 3-Modul 8; m7-03 → 9-Modul 3; m4c-02 → 6-Modul 9)
// ============================================================
const S17 = mkS(17);
const L17 = () => [
  { lv: t('3-Modul · 8-dars', '3-й модуль · урок 8'), h: t("Dekompozitsiya — ochilish ro'yxati", 'Декомпозиция — список к открытию'), n: 'm2-07', li: [t('birinchi versiyaga nima kiradi', 'что входит в первую версию'), t('nega aynan uchta', 'почему именно три')] },
  { lv: t('9-Modul · 3-dars', '9-й модуль · урок 3'), h: t('Besh suhbatdan qaysi muammo chiqdi?', 'Какая проблема вышла из пяти разговоров?'), n: 'm7-03', li: [t('sanoq, bitta muammo', 'подсчёт, одна проблема'), t('qilamiz / keyin / qilmaymiz', 'делаем / потом / не делаем')] },
  { lv: t('6-Modul · 9-dars', '6-й модуль · урок 9'), h: t("Hammasini birdan chiqaraymi — yoki har hafta bo'lak?", 'Выпустить всё сразу — или по кусочку каждую неделю?'), n: 'm4c-02', li: [t("kim tez-tez chiqarsa, o'sha oldin biladi", 'кто выпускает чаще, тот раньше узнаёт')] },
];
const W17 = () => [[t('yadro', 'ядро'), t('qilamiz', 'делаем')], [t('keyin', 'потом'), t('keyin', 'потом')], [t('—', '—'), t('qilmaymiz', 'не делаем')], [t("og'riq", 'боль'), t('muammo', 'проблема')]];
function Screen17(p) {
  return <Lesson p={p} S={S17} scene={({ beat }) => <>
    <div className="pm-cards3">{L17().map((c, i) => <div key={i} className={beat === i ? 'on' : beat < 3 && beat !== i ? 'dim' : ''}><div className="lv">{c.lv}</div><h4>{c.h}</h4><div className="n">{c.n}</div><ul>{c.li.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    {beat >= 3 ? <table className="pm-tbl2" style={{ animation: 'mk-up .45s ease both' }}><thead><tr><th>{t('Mentor darsida', 'В уроке ментора')}</th><th>{t("O'quvchi darsida", 'В уроке ученика')}</th></tr></thead><tbody>{W17().map((r, i) => <tr key={i}><td>{r[0]}</td><td className="g">{r[1]}</td></tr>)}</tbody></table> : null}
  </>} />;
}

// ============================================================
//  18 · O'quvchilar xato qiladigan joylar va savollari
// ============================================================
const S18 = mkS(18);
const E18 = () => [
  [t("Hammasini «qilamiz»ga qo'yadi", 'Кладёт всё в «делаем»'), t("Bu asosiy muammoni yechadimi? Usiz tekshirib bo'ladimi?", 'Решает ли это основную проблему? Можно проверить без этого?')],
  [t("MVP'ni «xom, chala» deb tushunadi", 'Понимает MVP как «сырое, недоделанное»'), t('Skeytbord kichik, lekin yuradi', 'Скейт маленький, но едет')],
  [t('Avval dizayn va login quradi', 'Сначала строит дизайн и логин'), t("Bu g'ildirak: kim undan foydalanadi?", 'Это колесо: кто им воспользуется?')],
  [t("«Keyin»ni o'chirib yuboradi", 'Удаляет «потом»'), t('Keyin — axlat emas, keyingi versiya', '«Потом» — не мусор, а следующая версия')],
];
const QA18 = () => [
  [t("«MVP uyat-ku, chiroyli emas»", '«MVP стыдно показывать, некрасиво»'), t('Hoffman: uyalmasangiz — kech chiqargansiz; chiroy keyingi versiyada.', 'Хоффман: не стыдно — значит, выпустили поздно; красота — в следующей версии.')],
  [t("«Qo'lda qilish — aldash emasmi?»", '«Делать вручную — не обман?»'), t("Yo'q: odam xizmatni oladi; siz uni kim bajarayotganini emas, xizmat kerakmi — tekshiryapsiz.", 'Нет: человек получает услугу; вы проверяете не кто её выполняет, а нужна ли она.')],
  [t('«Nega uchta?»', '«Почему три?»'), t("Uchtadan ko'pi bitta savolni tekshirishga xalaqit beradi; 3-Modul 8-darsida ham «Nega aynan uchta» ekrani bor.", 'Больше трёх мешает проверить один вопрос; в 3-м модуле, уроке 8 тоже есть экран «Почему именно три».')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3] : null;
    return <>
      <div className="pm-err">{E18().map((e, i) => <div key={i} className={on ? (on.includes(i) ? 'on' : 'dim') : ''}><b>{e[0]}</b><span className="s">«{e[1]}»</span></div>)}</div>
      {beat >= 3 ? <div className="pm-qa">{QA18().map((q) => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div> : null}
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
  { h: t('Tuzoq', 'Ловушка'), t: t("Ikkinchi tuzoq — hammasini birdan qurish: yarim yil, charchoq, yarmi keraksiz.", 'Ловушка №2 — строить всё сразу: полгода, усталость, половина не нужна.') },
  { h: 'MVP', t: t('Ishni bajaradigan va gipotezani tekshiradigan eng kichik versiya; har versiya yuradi.', 'Самая маленькая версия, которая делает работу и проверяет гипотезу; каждая версия едет.') },
  { h: t('Birinchi versiyalar', 'Первые версии'), t: t('Dropbox — video, Zappos — qo\'lda sotuv, Airbnb — uchta matras: kodsiz.', 'Dropbox — видео, Zappos — продажи вручную, Airbnb — три матраса: без кода.') },
  { h: t('Uch savol', 'Три вопроса'), t: t("Og'riqni yechadimi · gipoteza usiz tekshiriladimi · qo'lda qilsa bo'ladimi.", 'Решает боль · проверяется без неё · можно вручную.') },
  { h: t('Formula', 'Формула'), t: t("1 ish · 1 foydalanuvchi · 1 stsenariy; yadro ≤ 3; «keyin» — intizom.", '1 работа · 1 пользователь · 1 сценарий; ядро ≤ 3; «потом» — дисциплина.') },
  { h: t('Sinf', 'Класс'), t: t("«Qilamiz / keyin / qilmaymiz»; «bu bilan kim nimani qila oladi?»", '«Делаем / потом / не делаем»; «кто и что сможет с этим сделать?»') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · hafta davomida', 'Домашнее задание · в течение недели'),
  rows: [
    [t("Bitta funksiya — qo'lda", 'Одна функция — вручную'), t("yadrodan bittasini bu hafta qo'lda ishga tushiring", 'запустите одну функцию ядра вручную на этой неделе')],
    [t('Uch odam', 'Три человека'), t('kamida uchta odamga xizmatni qo\'lda bering', 'дайте услугу вручную минимум трём людям')],
    [t('Yozuv', 'Запись'), t("mahsulot.md → ## Birinchi hafta: har biri bilan nima bo'ldi, qaysi sonni kuzatdingiz", 'mahsulot.md → ## Birinchi hafta: что было с каждым, какое число отследили')],
    [t('Topshirish', 'Сдача'), t('git push → repo linki platformadagi uyga vazifaga', 'git push → ссылку на репозиторий — в домашнее задание на платформе')],
  ],
});
const CHECK20 = () => t("yadroda ≤ 3 funksiya · «Keyin» ro'yxati bor · 3 odam bilan qo'lda sinov yozuvi va son", 'в ядре ≤ 3 функций · есть список «Потом» · запись ручного теста с 3 людьми и число');
const CHEAT20 = `# MVP — eng kichik foydali versiya (mentor eslatmasi)

## Ikkinchi tuzoq
Og'riq tasdiqlangach hammasini birdan qurish: «1.0 versiya, hamma funksiyalar bilan» — yarim yil, charchoq, yarmi keraksiz.

## Har versiya yuradi (Henrik Kniberg)
Shunday: skeytbord → samokat → velosiped → mototsikl → mashina — har qadamda odam yuradi.
Bunday emas: g'ildirak → rama → kuzov → dvigatel → mashina — oxirigacha odam kutadi.
MVP — ishni bajaradigan va gipotezani tekshiradigan eng kichik versiya. Bo'lak bilan emas, bajarilgan ish bilan o'lchanadi.

## Birinchi versiyalar
Dropbox — «qanday ishlaydi» videosi · Zappos — do'kondagi poyabzal surati, qo'lda sotuv · Airbnb — uchta havo to'shagi.
Mentorlar paneli — bitta topshiriq, bitta guruh. Kod — qo'l yetmay qolganda.

## Qaychi — uch savol
1. Asosiy og'riqni yechadimi? Yo'q → «keyin».
2. Gipoteza usiz tekshiriladimi? Ha → «keyin».
3. Qo'lda qilsa bo'ladimi? Ha → avval qo'lda.
Formula: 1 ish · 1 foydalanuvchi · 1 stsenariy; yadro ≤ 3. «Ajoyib bo'lardi» = «keyin».

## Namuna — Haftalik hisobot
Yadro: haftalik dayjest (avval qo'lda) · javob shablonlari · progress sahifasi (bitta link).
Keyin: ota-ona boti · ovozli hisobotlar · FAQ · chatlar bo'yicha navbatchi.

## AI'ga topshiriq (qolip)
Ish gapi: … . Shu ish uchun MVP rejasini tuz. Shartlar: bitta ish, bitta foydalanuvchi, bitta stsenariy; yadroda ko'pi bilan 3 funksiya; har funksiya — og'riqni qanday yechadi va birinchi haftada qo'lda qilsa bo'ladimi. Qolganini «keyin» ro'yxatiga.

## Sinfga tayyorgarlik
- 3-Modul 8-dars «Dekompozitsiya — ochilish ro'yxati» · 9-Modul 3-dars «Besh suhbatdan qaysi muammo chiqdi?» · 6-Modul 9-dars «Hammasini birdan chiqaraymi — yoki har hafta bo'lak?»
- O'quvchi so'zlari: qilamiz · keyin · qilmaymiz.
- Javobni aytmang — «bu bilan kim nimani qila oladi?» deb so'rang.

## O'qish uchun
Henrik Kniberg, «Making sense of MVP» · Reid Hoffman (birinchi versiya va uyat haqida) · Eric Ries, «The Lean Startup».
`;
const NEXT20 = () => ({ t: t("Prioritet: RICE va yo'l xaritasi", 'Приоритет: RICE и дорожная карта'), d: t("yadro va «keyin» ro'yxatidan nimani qachon qurishni son bilan tanlash", 'как числом выбрать, что и когда строить из ядра и списка «потом»') });
const BAND_K = [[1, 1, 'both'], [0, 5, 'bot'], [5, 0, 'top'], [5, 5, 'both'], [1, 0, 'top'], [5, 5, 'both']];
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="mvp-eslatma.md" next={NEXT20()}
    picture={(k) => { const c = k ? BAND_K[k - 1] : [5, 5, 'both']; return <Kniberg top={c[0]} bot={c[1]} on={c[2]} max={0.78} />; }} />;
}

// ============================================================
//  Muqova va ildiz. 20 ekran; 14–15 (AI) — Gemini natijasi kelguncha «kutilmoqda» ekrani (darsga chiqmaydi).
// ============================================================
function Cover({ onStart, resume }) {
  return (
    <div className="mk-cover"><div className="card n1-cv">
      <div className="tx">
        <p className="mk-eyebrow">{t(EYEBROW, 'Курс для менторов · Продуктовый менеджмент')}</p>
        <h1>{t(LESSON_TITLE, 'MVP — минимальная полезная версия')}</h1>
        <p className="af">{t('Bu darsdan keyin siz', 'После этого урока вы')}</p>
        <ul className="ok">
          {t(["«hammasini birdan qurish» tuzog'ini taniysiz va har versiya yuradigan yo'lni tanlaysiz", "funksiyalarni uch savol bilan kesasiz: yadroda ko'pi bilan uchtasi qoladi", "birinchi versiyani kodsiz, qo'lda tekshirasiz va o'quvchilarga ham shuni o'rgatasiz"],
            ['узнаёте ловушку «строить всё сразу» и выбираете путь, где каждая версия едет', 'режете функции тремя вопросами: в ядре остаётся не больше трёх', 'проверяете первую версию без кода, вручную, и учите этому учеников']).map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="meta">{t("Ovozli dars · taxminan 1 soat · Kerak: kartangizdagi ish gapi (JTBD darsidan)", 'Урок со звуком · около 1 часа · Нужно: фраза работы из вашей карточки (урок JTBD)')}</p>
        <CoverStart onStart={onStart} resume={resume} />
      </div>
      <div className="pic" style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><Kniberg max={0.7} /></div></div>
    </div></div>
  );
}
const SCREENS = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen12, Screen13, Screen14, Screen15, Screen16, Screen17, Screen18, Screen19, Screen20];
const PRACTICE_IDX = [SCREENS.indexOf(Screen11), SCREENS.indexOf(Screen16)]; // M60: havola bo'yicha
export default function PmMvpMentorLesson({ studentName, lang = 'uz', onFinished, startAt }) {
  setLang(lang);
  useCss();
  useCssN1();
  useCssPmx();
  useCssPms();
  useCssPm2Base();
  useCssKb();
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
