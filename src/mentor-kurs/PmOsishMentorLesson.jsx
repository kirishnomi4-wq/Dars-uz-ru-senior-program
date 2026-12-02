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
//  PM mentor darsi MATNLARI — AVTO: feedback/F-1201-20-pm-mentor-kurs/dev/pm-matn.py (manba: d10-Osish-mentor-v1.md)
//  QO'LDA TAHRIRLANMAYDI: matn MD'da o'zgaradi, keyin skript qayta yurgiziladi.
// ============================================================
const MDT = {
 "1": {
  "type": "Lesson",
  "kicker": "Kirish",
  "eyebrow": "Mentor kursi · Mahsulot menejmenti",
  "title": "Yangi hisobot sarlavhasi uch kunda besh ota-onada yaxshi natija berdi. G'olib aniqmi?",
  "seg": [
   [
    "a",
    "Metrikalar darsida eng teshik qadamni topdingiz. <b>Endi uni tuzatamiz va isbotlaymiz</b>",
    "Metrikalar darsida eng teshik qadamni topdingiz. Endi uni tuzatamiz va tuzatish yordam berganini isbotlaymiz. Bir misol: hisobot sarlavhasi o'zgartirildi va uch kunda besh ota-onada yaxshi natija chiqdi."
   ],
   [
    "b",
    "Ekranda uch yo'l bor. <b>O'zingiz qaysi birini</b> tanlagan bo'lardingiz?",
    "Ekranda uch yo'l: yangisini darhol hammaga yoqish, yana ikki hafta kutish yoki yana bitta narsani o'zgartirib, kuchaytirish. Siz qaysi birini tanlaysiz? Bittasini bosing.",
    "<b>Uch yo'ldan birini</b> bosing"
   ],
   [
    "c",
    "Uch kun va besh kishi — <b>g'olibni aytish uchun juda kam</b>; bu manbadagi tuzoqlar",
    "Ko'pchilik birinchi yoki uchinchisini tanlaydi. Lekin uch kun va besh kishi g'olibni aytish uchun juda kam, ikkinchi narsani qo'shish esa natijani chalkashtiradi. Bu manbadagi uchta tuzoq va bugun ularni aniq ko'rasiz."
   ],
   [
    "d",
    "Bugun yetti bosqich: <b>pul, bir foydalanuvchi iqtisodi, gipoteza, tajriba, OKR</b>",
    "Dars yetti bosqichdan iborat. Avval mahsulot qanday pul topishi va bitta foydalanuvchi qanchaga tushishi. Keyin gipoteza, tajriba va uning tuzoqlari, so'ng OKR. Oxirida AI OKR'ini tekshirasiz va kartangizni to'ldirasiz."
   ]
  ]
 },
 "2": {
  "type": "Lesson",
  "kicker": "1-bosqich · Pul",
  "title": "Mahsulot besh yo'l bilan pul topadi: obuna, tranzaksiya, freemium, B2B va reklama",
  "seg": [
   [
    "a",
    "Metrikalar darsida dedik: <b>har mahsulot pul topishi kerak</b>. Qanday yo'llar bilan?",
    "Metrikalar darsida har mahsulot pul topishi kerak, degan edik. Endi qanday yo'llar bilan. Manba beshta modelni ko'rsatadi."
   ],
   [
    "b",
    "Obuna — <b>muntazam to'lov</b>; tranzaksiya — <b>har buyurtmadan</b> foiz yoki summa",
    "Birinchisi obuna: odam muntazam to'laydi, masalan o'quv markazi yoki sport mashg'ulotlari. Ikkinchisi tranzaksiya: har buyurtmadan foiz yoki qat'iy summa, masalan ta'mirchi chaqirish, tushlik yetkazish yoki marketpleys."
   ],
   [
    "c",
    "Freemium — <b>asosi bepul</b>; B2B — <b>tashkilot to'laydi</b>; reklama — foydalanuvchi mijoz emas",
    "Uchinchisi freemium: asosi bepul, qo'shimchasi pullik. Diqqat: koin va streyk monetizatsiya emas, ushlab qolish. To'rtinchisi B2B: tashkilot to'laydi, masalan maktab yoki avtoservis. Beshinchisi reklama: foydalanuvchi mijoz emas, ehtiyot bo'ling, mahsulot reklamachiga xizmat qila boshlaydi."
   ],
   [
    "d",
    "Xulosa: model — <b>«kim to'laydi?»</b> degan savolga javob",
    "Xulosa: pul modeli kim to'laydi degan savolga javob. Har mahsulot uchun shu savoldan boshlang. Javob ba'zan kutilmagan bo'ladi, keyingi ekranda shuni ko'ramiz."
   ]
  ]
 },
 "3": {
  "type": "Lesson",
  "kicker": "1-bosqich · Pul",
  "title": "Foydalanuvchi va to'lovchi boshqa odam bo'lsa, mahsulotda ikki ish bor — ikkalasiga ham son kerak",
  "seg": [
   [
    "a",
    "Markazda <b>bola ishlatadi, ota-ona to'laydi</b>. Bu ikki xil odam",
    "O'quv markazida bola darsda o'tiradi, ota-ona esa to'laydi. Bu ikki xil odam va ularning ishi ham ikki xil."
   ],
   [
    "b",
    "Ikki ish — <b>ikki son</b>: bolaga qiziqish va tushunish, ota-onaga ko'rinadigan natija",
    "Bolaning ishi: qiziq va tushunarli bo'lsin. Ota-onaning ishi: farzandi o'sayotganini ko'rsin. Mahsulot ikkalasini bajarishi kerak va ikkalasiga oldindan ko'rsatuvchi son kerak: bolaga davomat, ota-onaga hisobotni ochish."
   ],
   [
    "c",
    "Haftalik hisobotda <b>uch rol</b>: mentor ishlatadi, ota-ona oladi, markaz to'laydi",
    "Haftalik hisobotda esa uch rol bor. Mentor uni ishlatadi, ota-ona hisobotni oladi, to'laydigan esa markaz. Ota-ona hisobot uchun alohida pul to'lamaydi, lekin u o'qishni davom ettirgani uchun markaz pul oladi."
   ],
   [
    "d",
    "Xulosa: <b>kim ishlatadi, kim to'laydi</b> — alohida yozing; har biriga o'z soni",
    "Xulosa: kim ishlatadi va kim to'laydi, ikkalasini alohida yozing va har biriga o'z oldindan ko'rsatuvchi sonini qo'ying. Kim to'laydi va nega bu muhim, degan savolga javob shu."
   ]
  ]
 },
 "4": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 1",
  "eyebrow": "Tekshiruv · 1 / 5",
  "title": "Haftalik hisobot: ota-ona alohida to'lamaydi. Mahsulot pulni qaysi yo'l bilan topadi?",
  "q": "Modellarni ko'rdingiz, tekshirib olaylik. Birinchi tekshiruv. Haftalik hisobot uchun ota-ona alohida pul to'lamaydi. U pulni qaysi yo'l bilan topadi? Variantni tanlang.",
  "ok": "To'g'ri. Hisobot o'zi pul olmaydi. Ota-ona farzandi o'sishini ko'radi, ishonadi va o'qishni davom ettiradi, markaz keyingi oyni oladi. To'lovchi markaz, foydalanuvchi mentor. Demak, pul to'g'ridan emas, ushlab qolish orqali ham keladi va buni son bilan ko'rsatish kerak.",
  "okShort": "Ushlab qolish orqali: ota-ona davom ettiradi, markaz oladi.",
  "hint": "Hisobot ochilsa, markazga keyin nima bo'ladi?",
  "demak": "Pul to'g'ridan emas, ushlab qolish orqali ham keladi.",
  "correct": 1,
  "opts": [
   "Reklama — hisobot ichiga boshqa kurslar e'loni qo'yiladi",
   "Ushlab qolish — ota-ona o'qishni davom ettiradi, markaz to'laydi",
   "Tranzaksiya — har ochilgan hisobot uchun ota-onadan kichik to'lov",
   "Freemium — hisobotning to'liq versiyasi ota-onaga pullik bo'ladi"
  ],
  "wrong": {
   "0": "Reklama ota-onaning ishonchini buzadi; mahsulot reklamachiga xizmat qiladi.",
   "2": "Har ochishga to'lov — ochishni kamaytiradi, ya'ni bosh raqamni.",
   "3": "Pullik to'liq hisobot — og'riq yechilmaydi, ota-ona yana mentorga yozadi."
  }
 },
 "5": {
  "type": "Lesson",
  "kicker": "2-bosqich · Bir foydalanuvchi",
  "title": "Mahsulot yuradi, agar bitta odam keltiradigan pul (LTV) uni jalb qilish narxidan (CAC) ko'p bo'lsa",
  "seg": [
   [
    "a",
    "Bitta foydalanuvchi <b>qanchaga tushadi va qancha keltiradi</b>?",
    "Pul modeli tanlandi. Endi bitta foydalanuvchi iqtisodi: u bizga qanchaga tushadi va qancha keltiradi? Buni ikki son ko'rsatadi. Sonlar shartli birlikda."
   ],
   [
    "b",
    "CAC — <b>jalb qilish narxi</b>: xarajat kelganlar soniga bo'linadi",
    "Birinchisi CAC, jalb qilish narxi. Reklama va sinov darslariga ming birlik sarflandi va o'n kishi keldi. Mingni o'nga bo'lamiz: bitta odam yuz birlikka tushdi."
   ],
   [
    "c",
    "LTV — <b>umrbod qiymat</b>: oylik chek muddatga ko'paytiriladi; LTV CAC'dan ko'p bo'lsin",
    "Ikkinchisi LTV, odam qolgan vaqt davomida keltiradigan pul. Oylik chek ellik, o'rtacha sakkiz oy qoladi: to'rt yuz. LTV CAC'dan to'rt barobar ko'p. Odatda kamida uch barobar bo'lsa, mahsulot yuradi."
   ],
   [
    "d",
    "Xulosa: jalb qilish <b>qimmat va tashqi</b>, ushlab qolish <b>arzon va sizniki</b>",
    "Xulosa: LTV'ni oshirishning eng arzon yo'li odamni uzoqroq ushlab qolish. Jalb qilish qimmat va tashqi, marketingda yashaydi. Ushlab qolish arzon va sizniki: u mahsulotda va mentorning ishida yashaydi."
   ]
  ]
 },
 "6": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 2",
  "eyebrow": "Tekshiruv · 2 / 5",
  "title": "Xarajat 600 birlik, 4 kishi keldi; oylik chek 30, o'rtacha 5 oy. Mahsulot yuradimi?",
  "q": "Ikki sonni ko'rdingiz, hisoblab ko'ring. Ikkinchi tekshiruv. Xarajat olti yuz birlik, to'rt kishi keldi. Oylik chek o'ttiz, o'rtacha besh oy. Mahsulot yuradimi? Variantni tanlang.",
  "ok": "To'g'ri. Olti yuzni to'rtga bo'lsak, CAC bir yuz ellik. O'ttizni beshga ko'paytirsak, LTV ham bir yuz ellik. Bir odam qancha keltirsa, shuncha sarflanadi, foyda yo'q. Demak, mahsulotni ushlab qolish bilan uzaytiring yoki jalb qilishni arzonlashtiring.",
  "okShort": "CAC 600 ÷ 4 = 150; LTV 30 × 5 = 150 — teng, yurmaydi.",
  "hint": "CAC = xarajat ÷ kelganlar; LTV = chek × oy. Ikkalasini solishtiring.",
  "demak": "LTV CAC'dan kamida uch barobar ko'p bo'lsin; teng — foyda yo'q.",
  "correct": 3,
  "opts": [
   "Ha — LTV 150, bu ancha katta son, demak yuradi",
   "Ha — CAC 150 va LTV 150, teng bo'lsa yetadi",
   "Bilib bo'lmaydi — buning uchun oylik tushum kerak",
   "Yo'q — CAC 150, LTV 150: uch barobar emas, teng"
  ],
  "wrong": {
   "0": "LTV o'zi katta yoki kichik emas — CAC bilan solishtiriladi.",
   "1": "Teng bo'lsa — foyda nol, xarajat qoplanmaydi.",
   "2": "Ikkala son berilgan: hisoblasa bo'ladi."
  }
 },
 "7": {
  "type": "Lesson",
  "kicker": "3-bosqich · Gipoteza",
  "title": "Gipoteza — son bilan gap: «Agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki [intervyudan sabab]»",
  "seg": [
   [
    "a",
    "Metrikani qanday siljitamiz? <b>Avval gipoteza</b>, keyin tajriba",
    "Endi metrikani qanday siljitish. Avval gipoteza yoziladi, keyin tajriba bilan tekshiriladi. Ikkinchi darsda gipoteza, tajriba va xulosa siklini ko'rdingiz. Bugun gipotezani son bilan yozamiz."
   ],
   [
    "b",
    "Qolip: <b>agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki</b>",
    "Qolip shunday: agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki va sabab. Sabab o'ylab topilmaydi, u intervyudan olinadi."
   ],
   [
    "c",
    "Manba misoli: <b>uy vazifasini darsning boshida ko'rish</b> — 55 % dan 70 % ga",
    "Manbadagi misol: agar uy vazifasini darsning birinchi o'n daqiqasida ko'rib chiqsak, o'z vaqtida topshirish ellik besh foizdan yetmish foizga chiqadi, chunki o'n o'quvchidan oltitasi nima berilganini unutaman, darsdan oldin eslayman, degan."
   ],
   [
    "d",
    "Xulosa: <b>to'rt bo'lak</b>: harakat, metrika, A dan B ga, sabab; birortasi yo'q — bu hali taxmin",
    "Xulosa: gipotezada to'rt bo'lak bor: harakat, metrika, A dan B ga o'zgarish va intervyudan sabab. Birortasi tushib qolsa, bu hali tekshiriladigan gipoteza emas, oddiy taxmin."
   ]
  ]
 },
 "8": {
  "type": "Chain",
  "kicker": "Amaliyot 1 / 2",
  "eyebrow": "Hozir o'zingizda · 3–5 daqiqa",
  "title": "Haftalik hisobot gipotezasi: yettita bo'lakdan to'rttasini to'g'ri joyga qo'ying",
  "lockHint": "To'rt bo'lakni to'ldiring",
  "seg": [
   [
    "a",
    "Endi siz: Metrikalar darsidagi <b>eng teshik qadam</b> uchun gipoteza yig'asiz",
    "Endi navbat sizga. Metrikalar darsida eng teshik qadam topildi: hisobotni ko'rganlarning faqat to'rtdan biri ish linkini bosgan. Shu qadam uchun gipotezani yig'ing. Pastda yettita bo'lak, to'rttasi to'g'ri."
   ],
   [
    "b",
    "Kartani bosing va joyini tanlang; <b>«ko'p o'sadi»</b> va «menimcha» qaytadi",
    "Kartani bosing va joyini tanlang. Xato bo'lsa, karta sababi bilan qaytadi. Sonsiz o'zgarish va menimcha degan sabab gipotezaga kirmaydi."
   ],
   [
    "c",
    "To'rt bo'lak to'lmaguncha Davom ochilmaydi. <b>Demak, gipoteza tekshiriladigan gap</b>",
    "To'rt bo'lak to'lmaguncha Davom ochilmaydi. Demak, shu amaliyotdan keyin siz gipotezani tekshirib bo'ladigan gap qilib yozasiz: harakat, metrika, sonlar va sabab bilan."
   ]
  ],
  "cards": [
   [
    "«Ish linkini hisobotning eng tepasiga chiqarsak»",
    "Agar … qilsak",
    "—"
   ],
   [
    "«ish linkini bosganlar ulushi»",
    "Metrika",
    "—"
   ],
   [
    "«25 % dan 40 % ga» (shartli)",
    "A dan B ga",
    "—"
   ],
   [
    "«Metrikalar darsidagi voronkada ko'rildi → link qadami eng teshik edi»",
    "chunki",
    "—"
   ],
   [
    "«hisobot chiroyliroq bo'ladi»",
    "—",
    "«Bu son emas va metrika emas.»"
   ],
   [
    "«ko'p o'sadi»",
    "—",
    "«A va B son bilan bo'lsin.»"
   ],
   [
    "«menimcha, shunday bo'lishi kerak»",
    "—",
    "«Sabab — ma'lumot yoki intervyudan, «menimcha» emas.»"
   ]
  ],
  "q": null,
  "ok": null
 },
 "9": {
  "type": "Lesson",
  "kicker": "4-bosqich · Tajriba",
  "title": "A/B test — yarmiga eski, yarmiga yangi; odam kam bo'lsa — «oldin / keyin»",
  "seg": [
   [
    "a",
    "Gipoteza bor. Endi <b>tajriba</b>: uni qanday tekshiramiz?",
    "Gipoteza tayyor. Endi tajriba. Ikki usul bor: AB test va oldin-keyin."
   ],
   [
    "b",
    "A/B: <b>yarmiga eski, yarmiga yangi</b>; bitta farq, bitta metrika, yuzlab odam va ikki hafta",
    "AB testda odamlarning yarmi eski variantni, yarmi yangisini oladi. Bitta farq, bitta metrika. Lekin hajm kerak: har shoxda yuzlab odam va kamida ikki hafta. Aks holda farq tasodif bo'lishi mumkin."
   ],
   [
    "c",
    "Odam kam bo'lsa — <b>oldin / keyin</b>: ikki hafta eski, ikki hafta yangi",
    "Odam kam bo'lsa, oldin-keyin usuli: ikki hafta eski usulda, ikki hafta yangi usulda, metrika bir xil. U AB'dan zaifroq: mavsum yoki tasodif ta'sir qiladi. Lekin yordam berdi shekilli degandan ancha yaxshi."
   ],
   [
    "d",
    "Xulosa: 12 o'quvchili guruhda <b>yagona yo'l — oldin / keyin</b>",
    "Xulosa: o'n ikki o'quvchili guruh uchun AB test mumkin emas, odam juda kam. Sizning yo'lingiz oldin-keyin. O'quvchilaringiz AB testni o'ninchi modulda o'rganadi."
   ]
  ]
 },
 "10": {
  "type": "Lesson",
  "kicker": "4-bosqich · Tajriba",
  "title": "Tajribaning uch tuzog'i: ikki narsani birdan o'zgartirish, uch kunda to'xtatish, besh kishidan xulosa",
  "seg": [
   [
    "a",
    "Kirishdagi tanlovni eslang: <b>uch kun, besh kishi va ikkinchi o'zgarish</b>",
    "Kirishdagi tanlovni eslang: uch kun, besh ota-ona va yana bir narsani o'zgartirish taklifi. Bu manbadagi uchta tuzoqning hammasi."
   ],
   [
    "b",
    "Birinchi: <b>ikki narsani birdan</b> o'zgartirish — qaysi biri ishladi, bilinmaydi",
    "Birinchi tuzoq: ikki narsani birdan o'zgartirish. Natija o'zgaradi, lekin qaysi o'zgarish sababchi ekanini aytib bo'lmaydi. Buni hozir o'zingiz ko'rasiz."
   ],
   [
    "c",
    "Ikkinchi: <b>uch kunda to'xtatish</b>; uchinchi: <b>besh kishidan xulosa</b>",
    "Ikkinchi tuzoq: uch kunda to'xtatish. Birinchi kunlar odatda boshqacha, yangilik qiziq. Uchinchisi: besh kishidan xulosa. Beshta odamda yigirma foiz farq bitta odamning tasodifi bo'lishi mumkin."
   ],
   [
    "d",
    "Xulosa: <b>bitta farq, yetarli vaqt, yetarli odam</b>; yetmasa — natijani «belgi» deng, «isbot» emas",
    "Xulosa: tajribada bitta farq, yetarli vaqt va yetarli odam bo'lsin. Yetmasa, natijani halol ayting: bu belgi, isbot emas, keyingi tajriba kerak."
   ]
  ]
 },
 "11": {
  "type": "Lesson",
  "kicker": "4-bosqich · Tajriba",
  "title": "Ikki o'zgarish birdan: natija 72 % ga chiqdi, lekin qaysi biri ishlaganini hech kim aytolmaydi",
  "seg": [
   [
    "x",
    "Natijani tezroq kuchaytirmoqchimiz: <b>chorshanba eslatmasini ham qo'shing</b> va kuting",
    "Gipoteza: darsning boshida uy vazifasini ko'rib chiqish. Natijani kuchaytirmoqchimiz va bir vaqtda chorshanba kuni eslatma ham qo'shamiz. Eslatma qo'shish tugmasini bosing.",
    "<b>«+ Chorshanba kuni eslatma ham qo'shish»</b> tugmasini bosing"
   ],
   [
    "a",
    "Ikki hafta o'tdi: o'z vaqtida topshirish <b>55 % dan 72 % ga</b> chiqdi",
    "Ikki narsani birdan o'zgartirdingiz. Ikki haftadan keyin o'z vaqtida topshirish ellik besh foizdan yetmish ikki foizga chiqdi. Sonlar shartli. Yaxshi natija. Lekin endi savol bering: buni nima qildi?"
   ],
   [
    "b",
    "Darsdagi ko'rib chiqishmi yoki eslatma? <b>Aytib bo'lmaydi</b>",
    "Darsdagi ko'rib chiqishmi yoki chorshanba eslatmasimi? Aytib bo'lmaydi. Balki faqat eslatma ishladi va darsning o'n daqiqasi behuda ketyapti. Keyingi guruhda nimani qoldirishni bilmaysiz."
   ],
   [
    "c",
    "Demak, <b>bitta tajribada bitta farq</b>; tuzatish: avval biri, keyin ikkinchisi",
    "Demak, sabab bitta: ikki o'zgarish bir tajribaga tushdi. Tuzatish: avval ikki hafta faqat darsdagi ko'rib chiqish, keyin ikki hafta eslatma. Sekinroq, lekin har biri haqida aniq bilasiz."
   ]
  ]
 },
 "12": {
  "type": "MCRetry",
  "kicker": "Tekshiruv 3",
  "eyebrow": "Tekshiruv · 3 / 5",
  "title": "Guruhingizda 12 o'quvchi. Darsning boshida vazifani ko'rib chiqish ishlaydimi — qanday tekshirasiz?",
  "q": "Tuzoqlarni ko'rdingiz, tekshirib olaylik. Uchinchi tekshiruv. Guruhingizda o'n ikki o'quvchi. Darsning boshida vazifani ko'rib chiqish ishlaydimi, qanday tekshirasiz? Variantni tanlang.",
  "ok": "To'g'ri. O'n ikki kishi A/B uchun juda kam, oltita odamda farq tasodif bo'ladi. Oldin-keyin: ikki hafta eski, ikki hafta yangi, metrika bir xil, o'z vaqtida topshirish. Demak, kichik guruhda oldin-keyin va bitta metrika — eng halol yo'l.",
  "okShort": "12 kishi — oldin / keyin, 2 + 2 hafta, bitta metrika.",
  "hint": "Guruhda nechta odam? A/B uchun nechta kerak edi?",
  "demak": "Kichik guruhda — oldin / keyin va bitta metrika.",
  "correct": 2,
  "opts": [
   "A/B test — oltitasiga ko'rib chiqamiz, oltitasiga yo'q",
   "Bir hafta sinab, o'quvchilardan yoqdimi deb so'raymiz",
   "Ikki hafta eski usul, ikki hafta yangi, bitta metrika",
   "Uch kunlik natijaga qarab darhol qaror qilamiz"
  ],
  "wrong": {
   "0": "Oltitadan oltitaga — hajm yo'q, farq tasodif.",
   "1": "Yoqdimi — his; metrika kerak.",
   "3": "Uch kun — tuzoq №2."
  }
 },
 "13": {
  "type": "Lesson",
  "kicker": "5-bosqich · OKR",
  "title": "OKR: bitta maqsad so'z bilan, 2–4 natija son bilan, tashabbuslar alohida",
  "seg": [
   [
    "a",
    "Gipotezalar ko'p. Ularni <b>bir chorakka</b> qanday yig'amiz? OKR bilan",
    "Gipotezalar va tajribalar ko'p bo'ladi. Ularni bir chorakka yig'ish uchun OKR ishlatiladi: maqsad va asosiy natijalar. Manbadagi mentor misolini olamiz."
   ],
   [
    "b",
    "Maqsad — <b>so'z bilan</b>: «Guruhim Demo Day'gacha to'liq tarkibda yetib boradi»",
    "Maqsad so'z bilan yoziladi va ilhom beradi: guruhim Demo Day'gacha to'liq tarkibda yetib boradi. Maqsadda son yo'q, u yo'nalish."
   ],
   [
    "c",
    "Natijalar — <b>son bilan, hozir va maqsad</b>; tashabbuslar — alohida, natija emas",
    "Natijalar son bilan: davomat yetmish sakkizdan sakson besh foizga, o'z vaqtida vazifa ellik beshdan yetmishga, uch darsni ketma-ket qoldirib qo'ng'iroqsiz qolganlar to'rttadan nolga. Tashabbuslar alohida: darsning boshida ko'rib chiqish, ota-onaga qo'ng'iroq, eslatma. Ular natija emas."
   ],
   [
    "d",
    "Xulosa: <b>sonsiz maqsad — shior, maqsadsiz son — hisobot</b>; tashabbus o'zgaradi, natija yo'q",
    "Xulosa: bitta maqsad, ikki-to'rtta natija, hammasi oldindan ko'rsatuvchi va hozir hamda maqsad bilan. Tashabbuslar o'zgarishi mumkin, natijalar o'zgarmaydi. Ufq chorak, tekshiruv har hafta besh daqiqa. Sonsiz maqsad shior, maqsadsiz son hisobot."
   ]
  ]
 },
 "14": {
  "type": "Sort",
  "kicker": "Tekshiruv 4",
  "eyebrow": "Tekshiruv · 4 / 5 — saralang",
  "title": "Boshqa mentorning OKR qoralamasi: oltita qatorni «Natija» va «Tashabbus»ga ajrating",
  "cards": [
   [
    "«Davomat 70 % → 85 %»",
    "Natija"
   ],
   [
    "«Har juma ota-onalarga hisobot yuborish»",
    "Tashabbus"
   ],
   [
    "«5+ kun faol bo'lmaganlar: 3 → 0»",
    "Natija"
   ],
   [
    "«Darsda Kahoot o'tkazish»",
    "Tashabbus"
   ],
   [
    "«Hisobotni ochgan ota-onalar 50 % → 75 %»",
    "Natija"
   ],
   [
    "«Qoldirgan o'quvchiga shaxsan yozish»",
    "Tashabbus"
   ]
  ],
  "q": "OKR qoidalarini ko'rdingiz, endi ajrating. To'rtinchi tekshiruv. Ekranda boshqa mentorning OKR qoralamasidan oltita qator. Har birini natija yoki tashabbus ustuniga qo'ying.",
  "ok": "To'g'ri. Uchta son natija: davomat, faol bo'lmaganlar va hisobotni ochish, hammasi hozir va maqsad bilan. Hisobot yuborish, Kahoot va shaxsan yozish tashabbus: ular natijani siljitishi kerak. Demak, qatorda fe'l bo'lsa — tashabbus, son va o'q bo'lsa — natija.",
  "hint": "Qatorda son va «→» bormi yoki qilinadigan ish?",
  "task": "Qoida: natija — metrika, hozir → maqsad; tashabbus — natijani siljitishi kerak bo'lgan ish. <b>Har qatorni o'z ustuniga qo'ying.</b>"
 },
 "17": {
  "type": "Practice",
  "kicker": "Amaliyot 2 / 2",
  "eyebrow": "Hozir o'zingizda · 10–15 daqiqa",
  "title": "Kartangizga: pul modeli va kim to'laydi, bitta gipoteza, OKR ikki natija bilan",
  "seg": [
   [
    "a",
    "Endi o'z mahsulotingiz: <b>pul, gipoteza va OKR</b>",
    "Endi o'z mahsulotingiz uchun. Pul modeli va kim to'lashi, bitta gipoteza va ikki natijali OKR. Bular pitchingizda raqamlar bo'limi bo'ladi. Bunga o'n-o'n besh daqiqa ketadi."
   ],
   [
    "b",
    "1–2-qadam: <b>kim to'laydi</b> va gipoteza son va sabab bilan",
    "Birinchi qadamda pul: modelni tanlang, kim ishlatadi va kim to'laydi. Ikkinchisida gipoteza: harakat, metrika, A dan B ga va intervyudan sabab, qanday tekshirishingiz bilan."
   ],
   [
    "c",
    "3–4-qadam: OKR — <b>maqsad va ikki natija</b>; tashabbuslar alohida; isbot — birinchi natija",
    "Uchinchi qadamda OKR: maqsad so'z bilan va ikki natija hozirdan maqsadga. Pul natija emas, u kechikuvchi. To'rtinchisida tashabbuslar alohida ro'yxatda. Isbot maydoniga birinchi natijangizni yozing."
   ],
   [
    "d",
    "Qiynalsangiz, <b>«Qiynalyapsizmi?»</b> tugmasini bosing — yechimlar oynasi ochiladi",
    "Qiynalsangiz, pastdagi «Qiynalyapsizmi» tugmasini bosing, yechimlar oynasi ochiladi. Katakchalar va isbot bo'lmasa, Davom ochilmaydi. Demak, shu amaliyotdan keyin mahsulotingizning raqamlari pitchga tayyor."
   ]
  ],
  "steps": [
   {
    "t": "Pul",
    "do": "mahsulot.md → ## Pul: besh modeldan biri; kim ishlatadi, kim to'laydi; to'g'ridan yoki ushlab qolish orqali",
    "exp": "2–3 qator"
   },
   {
    "t": "Gipoteza",
    "do": "## Gipoteza: agar …, unda … metrikasi … dan … ga, chunki … + qanday tekshirasiz (A/B yoki oldin / keyin)",
    "exp": "2 qator"
   },
   {
    "t": "OKR",
    "do": "## OKR: maqsad so'z bilan + 2 natija «hozir → maqsad»; pul natija emas",
    "exp": "3 qator"
   },
   {
    "t": "Tashabbuslar",
    "do": "OKR ostida alohida: 2–3 tashabbus",
    "exp": "2–3 qator"
   }
  ],
  "proof": {
   "label": "Birinchi natijangiz (KR)",
   "placeholder": "metrika: hozir → maqsad"
  },
  "trouble": [
   [
    "Hozirgi qiymatni bilmayman",
    "Bir hafta o'lchang (Metrikalar darsi uyga vazifasi); hozircha «o'lchanmagan → maqsad» deb yozing"
   ],
   [
    "Natija o'rniga ish yozilyapti",
    "Fe'lni olib tashlang: bu ish nimani siljitadi? Shu son — natija"
   ],
   [
    "Kim to'lashi noaniq",
    "Foydalanuvchi va to'lovchini alohida yozing; markaz ichidagi mahsulotda — ushlab qolish orqali"
   ]
  ]
 },
 "18": {
  "type": "Lesson",
  "kicker": "7-bosqich · sinfga tayyorgarlik",
  "eyebrow": "10-Modul 1- va 4-dars · 13-Modul 1- va 2-dars",
  "title": "To'rt o'quvchi darsi: bir oylik raqam, A/B test, bir foydalanuvchi narxi va besh model",
  "seg": [
   [
    "a",
    "10-Modul, 1-dars: <b>bir oyda qaysi raqamni o'stirasiz</b> — bosh raqam, OKR va birinchi tajriba",
    "Endi sinfga tayyorgarlik. O'ninchi modul, birinchi dars: bir oyda qaysi raqamni o'stirasiz. O'quvchi bosh raqam, OKR va birinchi tajribani yozadi. Bugungi OKR qoidalari shu darsning asosi."
   ],
   [
    "b",
    "10-Modul, 4-dars: <b>ikki variantdan qaysi biri yaxshiroq</b> — gipoteza va A/B test",
    "O'ninchi modul, to'rtinchi dars: ikki variantdan qaysi biri yaxshiroq ishlaydi. Gipoteza va AB test, B varianti shu darsda ishga tushadi. Uch tuzoqni, ayniqsa besh kishidan xulosani, o'quvchiga oldindan ayting."
   ],
   [
    "c",
    "13-Modul, 1–2-dars: <b>bir foydalanuvchi narxi</b> va <b>besh pul modeli</b>",
    "O'n uchinchi modul, birinchi dars: bitta foydalanuvchi sizga qanchaga tushadi, jalb qilish narxi va keltiradigan pul. Ikkinchi dars: mahsulotingiz qanday pul topadi, besh model. Bugungi CAC, LTV va kim to'laydi savoli."
   ],
   [
    "d",
    "Xulosa: to'rt savol bilan yordam bering: <b>qaysi sonni siljitadi? nechta odam? qaysi biri ishladi? kim to'laydi?</b>",
    "Xulosa: sinfda to'rt xato ko'p chiqadi va to'rt savol yordam beradi: bu ish qaysi sonni siljitadi, nechta odam kerak edi, qaysi biri ishladi va kim to'laydi. Javobni o'zingiz aytmang."
   ]
  ]
 },
 "19": {
  "type": "Screen27",
  "kicker": "O'z-sinov",
  "title": "Sakkiz savol. Bitta urinish. Oltitasi — o'tdingiz",
  "v_intro": "Hammasini ko'rib chiqdingiz, endi o'zingizni tekshiring. Yakuniy sinov, sakkiz savol: pul modellari, kim to'laydi, CAC va LTV, gipoteza, tajriba, OKR va sinf. Har savolda bitta urinish, javobdan keyin to'g'risi va izohi ochiladi. Olti va undan ko'p — dars o'zlashtirilgan.",
  "v_pass": "Dars o'zlashtirildi. Endi har o'zgarishni gipoteza deb yozasiz va uni bitta farq bilan, yetarli vaqt davomida tekshirasiz.",
  "v_fail": "Hali bir necha joy mustahkam emas. Ko'rsatilgan ekranlarga qayting, keyin sinovni qayta topshiring.",
  "final": [
   {
    "q": "Koin va streyk qaysi biri?",
    "o": [
     "Freemium monetizatsiyasi — pullik qo'shimcha",
     "Reklama modeli — homiylar to'laydi",
     "Tranzaksiya — har vazifadan to'lov",
     "Ushlab qolish — pul ular orqali keladi"
    ],
    "c": 3,
    "e": "Monetizatsiya emas.",
    "s": 2
   },
   {
    "q": "Bola ishlatadi, ota-ona to'laydi. Nima kerak?",
    "o": [
     "Faqat ota-onaning soni — chunki pulni u to'laydi",
     "Ikki ish va ikkalasiga oldindan ko'rsatuvchi son",
     "Faqat bolaning soni — u ishlatadi",
     "Bitta umumiy tushum soni yetarli"
    ],
    "c": 1,
    "e": "Ikki rol — ikki ish.",
    "s": 3
   },
   {
    "q": "CAC 200, LTV 400. Mahsulot yuradimi?",
    "o": [
     "Ha — LTV CAC'dan katta, bu yetarli",
     "Ha — har odam ikki barobar ko'proq beradi",
     "Yetarli emas — odatda kamida uch barobar",
     "Bilib bo'lmaydi — tushum kerak"
    ],
    "c": 2,
    "e": "×3 qoidasi.",
    "s": 5
   },
   {
    "q": "Qaysi gap gipoteza?",
    "o": [
     "Hisobotni chiroyliroq va rangliroq qilsak, hammasi yaxshi bo'ladi",
     "Agar linkni tepaga chiqarsak, bosish 25 % dan 40 % ga, chunki …",
     "Ota-onalarga hisobot yoqadi, menimcha",
     "Link ko'proq bosilishi kerak"
    ],
    "c": 1,
    "e": "Harakat, metrika, A → B, sabab.",
    "s": 7
   },
   {
    "q": "12 o'quvchili guruhda qaysi tajriba?",
    "o": [
     "A/B — oltita va oltita",
     "Bir haftada so'rovnoma",
     "Uch kunlik natija bo'yicha qaror",
     "Oldin / keyin — 2 + 2 hafta"
    ],
    "c": 3,
    "e": "Kichik guruh — oldin / keyin.",
    "s": 9
   },
   {
    "q": "Ikki narsa birdan o'zgardi, natija o'sdi. Muammo?",
    "o": [
     "Qaysi biri ishlaganini aytib bo'lmaydi",
     "Natija juda tez o'sdi, ishonib bo'lmaydi",
     "O'quvchilar charchab qoladi",
     "Hech qanday muammo yo'q"
    ],
    "c": 0,
    "e": "Bitta tajriba — bitta farq.",
    "s": 11
   },
   {
    "q": "Qaysi qator OKR natijasi (KR)?",
    "o": [
     "Har juma hisobot yuborish",
     "Darsda Kahoot o'tkazish",
     "Davomat 70 % → 85 %",
     "Qoldirganga shaxsan yozish"
    ],
    "c": 2,
    "e": "Son va o'q — natija.",
    "s": 14
   },
   {
    "q": "O'quvchi: «A/B testni 5 do'stimda qildim, B yutdi». Nima deysiz?",
    "o": [
     "«Zo'r, B'ni hammaga qo'ying»",
     "«Nechta odam kerak edi va qancha vaqt?»",
     "«Yana besh do'stingizda takrorlab ko'ring»",
     "«A/B shart emas»"
    ],
    "c": 1,
    "e": "Hajm va vaqt.",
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
    "<b>Barakalla!</b> Siz darsni yaxshi o'rgandingiz — bugungi darsni tajriba halqasi ustida yig'amiz",
    "Barakalla! Siz darsni yaxshi o'rgandingiz. Endi bugun o'rganganlaringizni bir qarashda, o'sha tajriba halqasi ustida yig'amiz."
   ],
   [
    "b",
    "Besh pul modeli va <b>«kim to'laydi?»</b>; foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish",
    "Birinchi: obuna, tranzaksiya, freemium, B2B va reklama. Har mahsulot uchun kim to'laydi deb so'rang. Foydalanuvchi va to'lovchi boshqa bo'lsa, mahsulotda ikki ish bor."
   ],
   [
    "c",
    "Bitta foydalanuvchi: <b>CAC va LTV</b>; LTV kamida uch barobar ko'p bo'lsin",
    "Ikkinchi: CAC — xarajat kelganlarga bo'linadi, LTV — chek muddatga ko'paytiriladi. LTV CAC'dan odatda uch barobar ko'p bo'lsin. Ushlab qolish arzon va sizniki."
   ],
   [
    "d",
    "Gipoteza — <b>son bilan gap</b>: harakat, metrika, A dan B ga, sabab",
    "Uchinchi: gipotezada to'rt bo'lak bor: harakat, metrika, A dan B ga o'zgarish va intervyudan sabab. Birortasi bo'lmasa, bu hali taxmin."
   ],
   [
    "e",
    "Tajriba: <b>AB test yoki oldin va keyin</b>; uch tuzoqdan saqlaning",
    "To'rtinchi: AB test uchun yuzlab odam va ikki hafta kerak. Kichik guruhda oldin va keyin usuli. Ikki narsani birdan o'zgartirmang, uch kunda to'xtatmang, besh kishidan xulosa chiqarmang."
   ],
   [
    "f",
    "OKR: <b>maqsad so'z bilan, natijalar son bilan</b>, tashabbuslar alohida",
    "Beshinchi: OKR'da bitta maqsad so'z bilan, ikki-to'rtta natija son bilan, tashabbuslar alohida. Sonsiz maqsad shior, maqsadsiz son hisobot."
   ],
   [
    "g",
    "Sinf: to'rt savol — <b>qaysi son? nechta odam? qaysi biri ishladi? kim to'laydi?</b>",
    "Oltinchi: sinfda to'rt savol bering: bu ish qaysi sonni siljitadi, nechta odam kerak edi, qaysi biri ishladi va kim to'laydi."
   ],
   [
    "h",
    "<b>Uyga vazifa</b>: gipotezani oldin va keyin usulida boshlash va OKR'ning birinchi tekshiruvi",
    "Uyga vazifa: gipotezangizni oldin va keyin usulida boshlang: ikki hafta eski usuldagi sonni yozing, keyin bitta o'zgarish kiriting. Guruhingiz OKR'ining birinchi haftalik tekshiruvini qiling va linkni platformaga qo'ying."
   ],
   [
    "i",
    "<b>Eslatmani oling</b>, keyin «Darsni yakunlash» tugmasini bosing",
    "Pastda bir sahifalik eslatma: besh model, CAC va LTV, gipoteza qolipi, tajribaning uch tuzog'i, OKR va AI topshirig'i. Nusxalab yoki yuklab oling. Rahmat. Darsni yakunlash tugmasini bosing."
   ]
  ]
 }
};

// ============================================================
//  Darsning rasmi — «Tajriba halqasi» (M51): gipoteza → tajriba → natija → xulosa; markazda «oldin / keyin» ustunlari.
//  Qo'shimcha chizmalar: besh model belgisi (taqvim, savatcha, ochiq qulf, bino, e'lon taxtasi), tarozi (CAC / LTV), OKR kartasi.
// ============================================================
function MIco({ k, s = 40 }) {
  const P = { width: s, height: s, viewBox: '0 0 40 40' };
  if (k === 'sub') return <svg {...P}><rect x="5" y="8" width="30" height="27" rx="4" fill="#fff" stroke={T.blue} strokeWidth="2" /><rect x="5" y="8" width="30" height="8" rx="3" fill={T.blue} /><path d="M12 5v6M28 5v6" stroke={T.ink} strokeWidth="2.5" strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <rect key={i} x={10 + (i % 2) * 11} y={20 + Math.floor(i / 2) * 7} width="7" height="4" rx="1" fill={i === 0 ? T.accent : '#C9CED8'} />)}</svg>;
  if (k === 'tx') return <svg {...P}><path d="M7 14h26l-3 18H10z" fill="#FFE27A" stroke="#C99A00" strokeWidth="2" /><path d="M14 14c0-6 12-6 12 0" fill="none" stroke={T.ink} strokeWidth="2" /><text x="20" y="28" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7A5A00">%</text></svg>;
  if (k === 'fm') return <svg {...P}><rect x="9" y="18" width="22" height="16" rx="3" fill={T.green} /><path d="M14 18v-5a6 6 0 0 1 12 0" fill="none" stroke={T.ink} strokeWidth="2.5" /><circle cx="20" cy="26" r="2.5" fill="#fff" /></svg>;
  if (k === 'b2b') return <svg {...P}><rect x="8" y="8" width="24" height="27" rx="2" fill="#E8F4FB" stroke={T.blue} strokeWidth="2" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={12 + (i % 2) * 10} y={12 + Math.floor(i / 2) * 7} width="6" height="4" fill={T.blue} />)}<rect x="17" y="29" width="6" height="6" fill={T.ink} /></svg>;
  return <svg {...P}><rect x="6" y="8" width="28" height="18" rx="2" fill="#fff" stroke={T.purple} strokeWidth="2" /><path d="M11 14h14M11 19h9" stroke={T.purple} strokeWidth="2" /><path d="M12 26l-3 9M28 26l3 9" stroke={T.ink} strokeWidth="2" /></svg>;
}
const CSS_OS = `
.ring{position:relative;width:420px;height:300px;margin:0 auto}
.ring .rn{position:absolute;width:130px;border-radius:14px;border:2px solid ${T.line};background:${T.paper};padding:7px 9px;font-size:12px;line-height:1.3;transition:all .4s;color:${T.ink2}}
.ring .rn b{display:block;font:800 13.5px/1.2 ${SANS};color:${T.ink};margin-bottom:2px}
.ring .rn.on{border-color:${T.accent};box-shadow:0 8px 20px rgba(226,69,31,.14);color:${T.ink}}
.ring .rn.ok{border-color:${T.green}}
.ring svg.ar{position:absolute;inset:0}
.ring .ba{position:absolute;left:150px;top:96px;width:120px;display:flex;gap:12px;align-items:flex-end;justify-content:center;height:110px}
.ring .ba div{width:42px;border-radius:7px 7px 0 0;display:flex;align-items:flex-start;justify-content:center;font:800 12px/1 ${MONO};padding-top:5px;transition:height .6s}
.ring .ba small{position:absolute;bottom:-18px;left:0;right:0;display:flex;justify-content:center;gap:20px;font:700 10.5px/1 ${MONO};color:${T.ink3}}
.mods{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.mods>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;align-items:flex-start;transition:all .4s}
.mods>div.on{border-color:${T.accent};box-shadow:0 8px 18px rgba(226,69,31,.12)}
.mods>div.off{opacity:.3}
.mods b{font-size:14px}
.mods span{font-size:12px;line-height:1.35;color:${T.ink2}}
.roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.roles>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s;text-align:center}
.roles>div.on{border-color:var(--c)}.roles>div.off{opacity:.3}
.roles b{display:block;font-size:15px;margin:4px 0}
.roles small{font:700 11px/1.3 ${MONO};color:var(--c);text-transform:uppercase}
.scale{position:relative;width:440px;height:200px;margin:0 auto}
.scale .beam{position:absolute;left:40px;right:40px;top:58px;height:6px;border-radius:3px;background:${T.ink};transition:transform .6s;transform-origin:50% 50%}
.scale .post{position:absolute;left:216px;top:60px;width:8px;height:110px;background:${T.ink};border-radius:3px}
.scale .base{position:absolute;left:170px;top:168px;width:100px;height:10px;border-radius:5px;background:${T.ink}}
.scale .pan{position:absolute;width:160px;border-radius:12px;padding:8px 10px;text-align:center;transition:top .6s;font-size:12.5px;line-height:1.35}
.scale .pan b{display:block;font:900 22px/1.1 ${SANS}}
.scale .pan small{font:700 10.5px/1 ${MONO};text-transform:uppercase;letter-spacing:.06em}
.two3{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.two3>div{background:${T.paper};border:2px solid ${T.line};border-radius:14px;padding:10px 12px;transition:all .4s}
.two3>div.on{border-color:var(--c)}.two3>div.off{opacity:.3}
.two3 h6{margin:0 0 6px;font:800 12px/1 ${MONO};letter-spacing:.08em;color:var(--c)}
.two3 p{margin:4px 0 0;font-size:13px;line-height:1.4;color:${T.ink2}}
.ppl{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0}
.ppl i{width:12px;height:12px;border-radius:50%;background:var(--c)}
.traps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.traps>div{background:#FFF6F3;border:2px solid #F4B9A6;border-radius:14px;padding:10px 12px;transition:all .4s;min-height:126px}
.traps>div.on{border-color:${T.accent};box-shadow:0 8px 18px rgba(226,69,31,.12)}
.traps>div.off{opacity:.3}
.traps b{display:block;font-size:14px;margin:6px 0 2px;color:#9A2E12}
.traps span{font-size:12.5px;color:${T.ink2}}
.okr{background:${T.paper};border:2px solid ${T.ink};border-radius:16px;padding:12px 14px}
.okr .o{font:800 15px/1.3 ${SANS};border-left:4px solid ${T.purple};padding-left:10px;margin-bottom:8px}
.okr .o small{display:block;font:700 10.5px/1 ${MONO};color:${T.purple};margin-bottom:3px}
.okr .kr{display:flex;align-items:center;gap:8px;background:#F3FBF7;border-radius:9px;padding:6px 9px;margin-top:5px;font-size:13.5px;font-weight:600;transition:opacity .35s}
.okr .kr i{font:800 10.5px/1 ${MONO};font-style:normal;color:${T.green}}
.okr .kr.off{opacity:.2}
.okr .in{margin-top:10px;border:1.5px dashed #C9CED8;border-radius:10px;padding:7px 9px;font-size:12.5px;color:${T.ink2};transition:opacity .35s}
.okr .in b{font:700 10.5px/1 ${MONO};color:${T.ink3};display:block;margin-bottom:3px}
.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.ideas button{background:${T.paper};border:1.5px solid ${T.line};border-radius:14px;padding:11px 13px;text-align:left;font:600 14px/1.35 ${SANS};color:${T.ink};cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:all .25s}
.ideas button:hover:not(:disabled){border-color:${T.ink};transform:translateY(-2px)}
.ideas button .l{font:700 12px/1 ${MONO};background:${T.chip};border-radius:6px;padding:4px 7px;color:${T.ink2}}
.ideas button.sel{border-color:${T.blue};background:#E8F4FB}.ideas button.sel .l{background:${T.blue};color:#fff}
.ideas button.off{opacity:.4}.ideas button:disabled{cursor:default}
.os-x{display:inline-flex;gap:6px;align-items:center;border:1.5px solid ${T.accent};background:#fff;color:${T.accent};border-radius:999px;padding:6px 12px;font:700 13px/1 ${SANS};cursor:pointer;animation:os-pulse 1.6s ease-in-out infinite}
.os-x:hover{background:${T.accent};color:#fff}
@keyframes os-pulse{0%,100%{opacity:1}50%{opacity:.45}}
`;
function useCssOs() {
  useEffect(() => {
    for (const [id, css] of [['mk-css-os', CSS_OS], ['mk-css-m1b', CSS_M1B]]) {
      let s = document.getElementById(id);
      if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
      if (s.textContent !== css) s.textContent = css;
    }
  }, []);
}
// on — yonib turgan bosqichlar (0..3); ab — [oldin, keyin] foizlar; labs — ustunlar yorliqlari; txt — bosqich matnlari
function Ring({ on = [], ok = [], ab, txt = {}, max = 1 }) {
  const N = [[t('Gipoteza', 'Гипотеза'), 145, 0], [t('Tajriba', 'Эксперимент'), 290, 110], [t('Natija', 'Результат'), 145, 228], [t('Xulosa', 'Выводы'), 0, 110]];
  return <N1Fit w={420} h={300} max={max}><div className="ring">
    <svg className="ar" viewBox="0 0 420 300"><defs><marker id="os-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={T.ink3} /></marker></defs>
      <path d="M278 40 Q340 60 350 106" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
      <path d="M350 190 Q340 240 280 252" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
      <path d="M140 252 Q80 240 70 190" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
      <path d="M70 106 Q80 60 142 40" fill="none" stroke={T.ink3} strokeWidth="2" markerEnd="url(#os-a)" />
    </svg>
    {N.map(([h, x, y], i) => <div key={i} className={'rn' + (on.includes(i) ? ' on' : '') + (ok.includes(i) ? ' ok' : '')} style={{ left: x, top: y }}><b>{h}</b>{txt[i] || ''}</div>)}
    {ab ? <div className="ba"><div style={{ height: ab[0] * 1.2, background: '#E3E6EC', color: T.ink2 }}>{ab[0]}%</div><div style={{ height: ab[1] * 1.2, background: '#B8E3CC', color: '#0B5C40' }}>{ab[1]}%</div><small><span>{t('oldin', 'до')}</span><span>{t('keyin', 'после')}</span></small></div> : null}
  </div></N1Fit>;
}
// CAC / LTV tarozisi (shartli birlik): tilt — -1 chap og'ir (CAC pastda), 0 teng, 1 o'ng og'ir (LTV pastda — mahsulot yuradi)
function Scale({ cac, ltv, tilt = 1, note }) {
  const ang = tilt * 8;
  return <div className="scale">
    <div className="beam" style={{ transform: `rotate(${ang}deg)` }} />
    <div className="post" /><div className="base" />
    <div className="pan" style={{ left: 10, top: 76 - ang * 2.6, background: '#FFF0EB', border: `2px solid ${T.accent}` }}><small style={{ color: T.accent }}>CAC</small><b>{cac[0]}</b><span>{cac[1]}</span></div>
    <div className="pan" style={{ right: 10, top: 76 + ang * 2.6, background: '#E3F5EC', border: `2px solid ${T.green}` }}><small style={{ color: T.green }}>LTV</small><b>{ltv[0]}</b><span>{ltv[1]}</span></div>
    {note ? <div style={{ position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', font: `800 14px/1 ${MONO}`, color: tilt > 0 ? T.green : T.accent }}>{note}</div> : null}
  </div>;
}
function OkrCard({ kr = 3, ins = true }) {
  const O = OKR();
  return <div className="okr">
    <div className="o"><small>O · {t('MAQSAD — SO\'Z BILAN', 'ЦЕЛЬ — СЛОВАМИ')}</small>{O.o}</div>
    {O.kr.map((x, i) => <div key={i} className={'kr' + (i < kr ? '' : ' off')}><i>KR{i + 1}</i>{x}</div>)}
    {ins ? <div className="in"><b>{t('TASHABBUSLAR — ALOHIDA, NATIJA EMAS', 'ИНИЦИАТИВЫ — ОТДЕЛЬНО, НЕ РЕЗУЛЬТАТ')}</b>{O.in.join(' · ')}</div> : null}
  </div>;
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
//  MENTOR KURSI · Mahsulot menejmenti · «O'sish: pul modeli, gipoteza, tajriba, OKR» (F-1201-20)
//  Manba-haqiqat: feedback/F-1201-20-pm-mentor-kurs/d10-Osish-mentor-v1.md (matn — QAROR tavsiya bo'yicha, 02.12)
//  Sonlar: gipoteza (55 → 70 %) va OKR (78 → 85, 55 → 70, 4 → 0) — manbadan aynan; CAC/LTV — shartli birlik; 72 % — shartli.
//  Rasm — «Tajriba halqasi» (04b-rasm.jsx): gipoteza → tajriba → natija → xulosa, markazda «oldin / keyin».
// ============================================================
const LESSON_ID = 'mentor-pm-osish-v1';
const LESSON_TITLE = "O'sish: pul modeli, gipoteza, tajriba, OKR";
const EYEBROW = "Mentor kursi · Mahsulot menejmenti";
const mkS = pmMkS;
EN_PHRASES.unshift(/OKR/g, /CAC/g, /LTV/g, /B2B/g, /freemium/gi, /Objective/g, /Key Results?/g, /Kahoot/g);

const MODELS = () => [
  { k: 'sub', h: t('Obuna', 'Подписка'), d: t('muntazam to\'lov: markaz, mashg\'ulotlar', 'регулярный платёж: центр, занятия') },
  { k: 'tx', h: t('Tranzaksiya', 'Транзакция'), d: t("har buyurtmadan: ta'mirchi, tushlik, marketpleys", 'с каждого заказа: мастер, обед, маркетплейс') },
  { k: 'fm', h: 'Freemium', d: t('asosi bepul, qo\'shimchasi pullik; koin — ushlab qolish', 'основа бесплатно, доп. — платно; коины — удержание') },
  { k: 'b2b', h: 'B2B', d: t('tashkilot to\'laydi: maktab, avtoservis', 'платит организация: школа, автосервис') },
  { k: 'ad', h: t('Reklama', 'Реклама'), d: t('foydalanuvchi — mijoz emas', 'пользователь — не клиент') },
];
const OKR = () => ({
  o: t("Guruhim Demo Day'gacha to'liq tarkibda yetib boradi", 'Моя группа доходит до Demo Day в полном составе'),
  kr: [t('Davomat 78 % → 85 %', 'Посещаемость 78 % → 85 %'), t("O'z vaqtida vazifa 55 % → 70 %", 'ДЗ в срок 55 % → 70 %'), t("Ketma-ket 3 darsni qoldirib, qo'ng'iroqsiz qolganlar: 4 → 0", '3 пропуска подряд без звонка: 4 → 0')],
  in: [t("Darsning boshida vazifani ko'rib chiqish", 'Разбор ДЗ в начале урока'), t("2-qoldirishdan keyin ota-onaga qo'ng'iroq", 'Звонок родителю после 2-го пропуска'), t('Chorshanba eslatmasi', 'Напоминание в среду')],
});
const FIRST = () => [
  { h: t('Yangisini darhol hammaga yoqamiz', 'Сразу включаем новый всем') },
  { h: t('Yana ikki hafta kutamiz', 'Ждём ещё две недели') },
  { h: t('Yana bitta narsani ham o\'zgartirib, kuchaytiramiz', 'Меняем ещё одно, чтобы усилить') },
];
const PICK_KEY = LESSON_ID + ':tanlov';
const savePick = (i) => { try { localStorage.setItem(PICK_KEY, String(i)); } catch (e) {} };
const loadPick = () => { try { const v = localStorage.getItem(PICK_KEY); return v == null ? null : Number(v); } catch (e) { return null; } };
const unq = (s) => (s || '').replace(/^«(.*)»$/, '$1');

// ============================================================
//  1 · Kirish — uch kunda farq ko'rindi: g'olib aniqmi? (act, to'g'ri javobsiz)
// ============================================================
const S1 = mkS(1);
const PLAN1 = () => [t('Pul', 'Деньги'), t('Bir foydalanuvchi', 'Один пользователь'), t('Gipoteza', 'Гипотеза'), t('Tajriba', 'Эксперимент'), t('OKR', 'OKR'), t('AI', 'AI'), t('Sinfga tayyorgarlik', 'Подготовка к классу')];
function Screen1(p) {
  return <Lesson p={p} S={S1} scene={(b) => {
    const g = b.guess && b.guess.b; const pick = g != null ? g : (p.review || b.beat >= 2 ? loadPick() : null);
    return <>
      <div className="two3" style={{ gridTemplateColumns: '1fr' }}><div className="on" style={{ '--c': T.ink2 }}>
        <h6>{t('HISOBOT SARLAVHASI · SHARTLI', 'ЗАГОЛОВОК ОТЧЁТА · УСЛОВНО')}</h6>
        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', height: 110, marginTop: 6 }}>
          {[[t('eski', 'старый'), 50, '#E3E6EC'], [t('yangi', 'новый'), 70, '#B8E3CC']].map(([n, h, c]) => <div key={n} style={{ textAlign: 'center' }}><div style={{ width: 70, height: h * 1.3, background: c, borderRadius: '8px 8px 0 0' }} /><small style={{ font: `700 11px/1 ${MONO}`, color: T.ink3 }}>{n}</small></div>)}
          <div style={{ marginLeft: 12, fontSize: 13.5, color: T.ink2, lineHeight: 1.5 }}>{t('3 kun · 5 ota-ona', '3 дня · 5 родителей')}<br /><b style={{ color: T.green }}>{t('ochish +20 %', 'открытия +20 %')}</b></div>
        </div>
      </div></div>
      {b.beat >= 1 && b.beat < 3 ? <div className="ideas">{FIRST().map((x, i) => <button key={i} className={pick === i ? 'sel' : pick != null ? 'off' : ''} disabled={pick != null} onClick={() => { savePick(i); b.answerAsk('b', i); }}><span className="l">{'ABC'[i]}</span><span>{x.h}</span></button>)}</div> : null}
      {b.beat === 2 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Uch kun va besh kishi', 'Три дня и пять человек')}</b> — {t("g'olibni aytish uchun juda kam", 'слишком мало, чтобы назвать победителя')}</div> : null}
      {b.beat >= 3 ? <div className="pm-plan" style={{ gridTemplateColumns: 'repeat(7,minmax(0,1fr))', animation: 'mk-up .45s ease both' }}>{PLAN1().map((x, i) => <div key={i} className="hl"><b>0{i + 1}</b>{x}</div>)}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  2 · Besh pul modeli (chizilgan belgilar)
// ============================================================
const S2 = mkS(2);
function Screen2(p) {
  return <Lesson p={p} S={S2} scene={({ beat }) => {
    const on = beat === 1 ? [0, 1] : beat === 2 ? [2, 3, 4] : [];
    return <>
      <div className="mods">{MODELS().map((m, i) => <div key={m.k} className={on.length ? (on.includes(i) ? 'on' : 'off') : ''}><MIco k={m.k} /><b>{m.h}</b><span>{m.d}</span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Model', 'Модель')}</b> — {t("«kim to'laydi?» degan savolga javob", 'ответ на вопрос «кто платит?»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  3 · Foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish; Haftalik hisobotda uch rol
// ============================================================
const S3 = mkS(3);
function Who({ c }) { return <svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5" fill={c} /><path d="M3 22c1-6 5-8 9-8s8 2 9 8z" fill={c} /></svg>; }
function Screen3(p) {
  return <Lesson p={p} S={S3} scene={({ beat }) => {
    if (beat <= 1) return <div className="roles" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className="on" style={{ '--c': T.blue }}><Who c={T.blue} /><b>{t('Bola', 'Ребёнок')}</b><small>{t('ishlatadi', 'пользуется')}</small>{beat >= 1 ? <p style={{ fontSize: 13, margin: '6px 0 0' }}>{t('ishi: qiziq va tushunarli · son: davomat', 'работа: интересно и понятно · число: посещаемость')}</p> : null}</div>
      <div className="on" style={{ '--c': T.green }}><Who c={T.green} /><b>{t('Ota-ona', 'Родитель')}</b><small>{t("to'laydi", 'платит')}</small>{beat >= 1 ? <p style={{ fontSize: 13, margin: '6px 0 0' }}>{t("ishi: o'sishni ko'rish · son: hisobotni ochish", 'работа: видеть рост · число: открытие отчёта')}</p> : null}</div>
    </div>;
    return <>
      <div className="roles">{[[T.blue, t('Mentor', 'Ментор'), t('ishlatadi', 'пользуется')], [T.purple, t('Ota-ona', 'Родитель'), t('hisobotni oladi', 'получает отчёт')], [T.green, t('Markaz', 'Центр'), t("to'laydi", 'платит')]].map(([c, h, s], i) => <div key={i} className="on" style={{ '--c': c }}><Who c={c} /><b>{h}</b><small>{s}</small></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t("Kim ishlatadi, kim to'laydi", 'Кто пользуется, кто платит')}</b> — {t("alohida yozing, har biriga o'z soni", 'пишите отдельно, у каждого своё число')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  4 · Tekshiruv 1 — Haftalik hisobotda kim to'laydi
// ============================================================
function Screen4(p) {
  const m = MDT[4];
  const above = <div style={{ flex: '0 0 auto' }} className="roles">{[[T.blue, t('Mentor', 'Ментор')], [T.purple, t('Ota-ona', 'Родитель')], [T.green, t('Markaz', 'Центр')]].map(([c, h]) => <div key={h} className="on" style={{ '--c': c, padding: 6 }}><b style={{ margin: 0 }}>{h}</b></div>)}</div>;
  const after = <div className="chain4" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>{[t('hisobot ochildi', 'отчёт открыт'), t('ota-ona ishondi', 'родитель поверил'), t("keyingi oy to'landi", 'оплачен следующий месяц')].map((x, i) => <React.Fragment key={i}>{i ? <b style={{ color: T.ink3 }}>→</b> : null}<span style={{ border: `1.5px solid ${i === 2 ? T.green : T.line}`, background: i === 2 ? '#E3F5EC' : T.paper, borderRadius: 10, padding: '6px 10px', fontSize: 13.5 }}>{x}</span></React.Fragment>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  5 · Bitta foydalanuvchi: CAC va LTV (tarozi, shartli birlik)
// ============================================================
const S5 = mkS(5);
function Screen5(p) {
  return <Lesson p={p} S={S5} scene={({ beat }) => <>
    <Scale cac={beat >= 1 ? ['100', '1 000 ÷ 10'] : ['?', '']} ltv={beat >= 2 ? ['400', '50 × 8 ' + t('oy', 'мес.')] : ['?', '']} tilt={beat >= 2 ? 1 : 0} note={beat >= 2 ? 'LTV ÷ CAC = 4' : null} />
    <div style={{ textAlign: 'center', font: `700 11px/1 ${MONO}`, color: T.ink3 }}>{t('shartli birlik', 'условные единицы')}</div>
    {beat >= 3 ? <div className="two3" style={{ marginTop: 10 }}>
      <div className="on" style={{ '--c': T.accent }}><h6>{t('JALB QILISH', 'ПРИВЛЕЧЕНИЕ')}</h6><p>{t('voronka · tashqi · qimmat', 'воронка · внешнее · дорогое')}</p></div>
      <div className="on" style={{ '--c': T.green }}><h6>{t('USHLAB QOLISH', 'УДЕРЖАНИЕ')}</h6><p>{t('qaytish · sizniki · arzon', 'возврат · ваше · дешёвое')}</p></div>
    </div> : null}
  </>} />;
}

// ============================================================
//  6 · Tekshiruv 2 — mahsulot yuradimi (600 ÷ 4 = 150; 30 × 5 = 150)
// ============================================================
function Screen6(p) {
  const m = MDT[6];
  const above = <div style={{ flex: '0 0 auto' }}><Scale cac={['?', '600 ÷ 4']} ltv={['?', '30 × 5']} tilt={0} /></div>;
  const after = <div><Scale cac={['150', '600 ÷ 4']} ltv={['150', '30 × 5']} tilt={0} note={t('teng — foyda yo\'q', 'равны — прибыли нет')} />
    <div className="two3"><div className="on" style={{ '--c': T.green }}><h6>{t('1-YO\'L', 'ПУТЬ 1')}</h6><p>{t('muddat 5 → 10 oy: LTV 300', 'срок 5 → 10 мес.: LTV 300')}</p></div><div className="on" style={{ '--c': T.green }}><h6>{t('2-YO\'L', 'ПУТЬ 2')}</h6><p>CAC 150 → 75</p></div></div></div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  7 · Gipoteza — son bilan gap (manba misoli: 55 → 70 %)
// ============================================================
const S7 = mkS(7);
const HYP = () => [[T.blue, t('Agar … qilsak', 'Если сделаем …'), t("uy vazifasini darsning birinchi 10 daqiqasida ko'rib chiqsak", 'разберём ДЗ в первые 10 минут урока')], [T.purple, t('Metrika', 'Метрика'), t("o'z vaqtida topshirish", 'сдача вовремя')], [T.green, t('A dan B ga', 'с A до B'), '55 % → 70 %'], [T.yellow, t('chunki', 'потому что'), t("10 tadan 6 tasi: «nima berilganini unutaman»", '6 из 10: «забываю, что задали»')]];
function Hyp({ n = 4 }) {
  return <div className="okr" style={{ borderColor: T.ink }}>{HYP().map(([c, h, x], i) => <div key={i} className={'kr' + (i < n ? '' : ' off')} style={{ background: '#FAFBFC', borderLeft: `4px solid ${c}` }}><i style={{ color: c, minWidth: 96 }}>{h}</i>{i < n ? x : '…'}</div>)}</div>;
}
function Screen7(p) {
  return <Lesson p={p} S={S7} scene={({ beat }) => <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'center' }}>
    <Ring on={beat === 0 ? [0, 1] : [0]} ab={beat >= 2 ? [55, 70] : null} max={0.95} />
    <Hyp n={beat <= 1 ? 0 : 4} />
  </div>} />;
}

// ============================================================
//  8 · Amaliyot 1 — gipotezani bo'laklardan yig'ing (ChainBuild, 4 bo'g'in)
// ============================================================
const S8 = mkS(8);
function Screen8(p) {
  const m = MDT[8];
  const slots = [t('Agar … qilsak', 'Если сделаем …'), t('Metrika', 'Метрика'), t('A dan B ga', 'с A до B'), t('chunki', 'потому что')];
  const UZ = ['Agar … qilsak', 'Metrika', 'A dan B ga', 'chunki'];
  const cards = m.cards.map((r) => { const k = UZ.indexOf(r[1]); return { tx: unq(r[0]), to: k >= 0 ? slots[k] : null, why: unq(r[2]) === '—' ? null : unq(r[2]) }; });
  return <ChainBuild p={p} S={S8} slots={slots} cards={cards} picture={() => <div className="mk-tag" style={{ margin: 0 }}>{t("Haftalik hisobot · eng teshik qadam: ko'rildi → ish linki (25 %)", 'Еженедельный отчёт · самая большая дыра: досмотрено → ссылка (25 %)')}</div>} />;
}

// ============================================================
//  9 · A/B test va «oldin / keyin»
// ============================================================
const S9 = mkS(9);
function Screen9(p) {
  return <Lesson p={p} S={S9} scene={({ beat }) => <>
    <div className="two3">
      <div className={beat === 1 ? 'on' : beat >= 2 ? 'off' : ''} style={{ '--c': T.blue }}><h6>A/B TEST</h6><div className="ppl" style={{ '--c': '#9AA3B2' }}>{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div><div className="ppl" style={{ '--c': T.blue }}>{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div><p>{t("yarmiga eski, yarmiga yangi · bitta farq · har shoxda yuzlab odam · ≥ 2 hafta", 'половине старое, половине новое · одно отличие · сотни на ветку · ≥ 2 недель')}</p></div>
      <div className={beat >= 2 ? 'on' : beat === 1 ? 'off' : ''} style={{ '--c': T.green }}><h6>{t('OLDIN / KEYIN', 'ДО / ПОСЛЕ')}</h6><div className="ppl" style={{ '--c': T.green }}>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div><div style={{ display: 'flex', gap: 4, margin: '6px 0' }}>{[0, 1, 2, 3].map((w) => <span key={w} style={{ flex: 1, height: 18, borderRadius: 5, background: w < 2 ? '#E3E6EC' : '#B8E3CC', font: `700 10px/18px ${MONO}`, textAlign: 'center' }}>{w + 1}-{t('hf', 'нед')}</span>)}</div><p>{t("2 hafta eski, 2 hafta yangi · zaifroq, lekin «yordam berdi shekilli»dan yaxshi", '2 недели старое, 2 новое · слабее, но лучше, чем «вроде помогло»')}</p></div>
    </div>
    {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t("12 o'quvchili guruh", 'Группа из 12 учеников')}</b> — {t('yagona yo\'l: oldin / keyin', 'единственный путь: до / после')}</div> : null}
  </>} />;
}

// ============================================================
//  10 · Uch tuzoq
// ============================================================
const S10 = mkS(10);
function Screen10(p) {
  return <Lesson p={p} S={S10} scene={({ beat }) => {
    const on = beat === 1 ? [0] : beat === 2 ? [1, 2] : beat >= 3 ? [0, 1, 2] : [0, 1, 2];
    const TR = [[<svg key="a" width="48" height="34" viewBox="0 0 48 34"><rect x="6" y="6" width="6" height="22" rx="3" fill="#C9CED8" /><circle cx="9" cy="12" r="5" fill={T.accent} /><rect x="30" y="6" width="6" height="22" rx="3" fill="#C9CED8" /><circle cx="33" cy="20" r="5" fill={T.accent} /></svg>, t('Ikki narsa birdan', 'Две вещи сразу'), t('qaysi biri ishladi — bilinmaydi', 'не понять, что сработало')],
      [<svg key="b" width="48" height="34" viewBox="0 0 48 34"><rect x="6" y="4" width="36" height="28" rx="4" fill="#fff" stroke={T.accent} strokeWidth="2" /><rect x="6" y="4" width="36" height="8" fill={T.accent} />{[0, 1, 2].map((i) => <rect key={i} x={10 + i * 10} y="16" width="7" height="5" fill={T.accent} />)}</svg>, t('Uch kunda to\'xtatish', 'Остановить через 3 дня'), t('birinchi kunlar boshqacha — yangilik qiziq', 'первые дни особые — новизна')],
      [<svg key="c" width="48" height="34" viewBox="0 0 48 34">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={6 + i * 9} cy="17" r="4" fill={T.accent} />)}</svg>, t('Besh kishidan xulosa', 'Выводы по пяти'), t("20 % farq — bitta odamning tasodifi", '20 % разницы — случайность одного человека')]];
    return <>
      <div className="traps">{TR.map((x, i) => <div key={i} className={beat === 0 || beat >= 3 ? '' : on.includes(i) ? 'on' : 'off'}>{x[0]}<b>{x[1]}</b><span>{x[2]}</span></div>)}</div>
      {beat >= 3 ? <div className="mk-rule" style={{ marginTop: 10 }}><b>{t('Bitta farq, yetarli vaqt, yetarli odam', 'Одно отличие, достаточно времени и людей')}</b> — {t("yetmasa: «belgi», «isbot» emas", 'не хватает — «сигнал», а не «доказательство»')}</div> : null}
    </>;
  }} />;
}

// ============================================================
//  11 · Xato qilib ko'ramiz — ikki narsani birdan o'zgartiramiz (act; 55 → 72 % shartli)
// ============================================================
const S11 = mkS(11);
function Screen11(p) {
  return <Lesson p={p} S={S11} scene={(b) => {
    const hit = !!(b.guess && b.guess.x !== undefined) || b.beat >= 1 || p.review;
    const fixed = b.beat >= 3;
    return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'center' }}>
      <Ring on={hit ? [1, 2] : [0]} ab={hit && !fixed ? [55, 72] : fixed ? [55, 70] : null} txt={{ 1: hit && !fixed ? t("ko'rib chiqish + eslatma", 'разбор + напоминание') : t("darsda ko'rib chiqish", 'разбор на уроке') }} max={0.95} />
      <div>
        <div className="okr" style={{ borderColor: T.ink }}><div className="kr" style={{ background: '#E8F4FB' }}><i style={{ color: T.blue }}>1</i>{t("Darsning boshida vazifani ko'rib chiqish", 'Разбор ДЗ в начале урока')}</div>
          {hit && !fixed ? <div className="kr" style={{ background: '#FFF0EB' }}><i style={{ color: T.accent }}>2</i>{t('Chorshanba kuni eslatma', 'Напоминание в среду')}</div> : null}
          {!hit ? <div style={{ marginTop: 8 }}><button className="os-x" onClick={() => b.answerAsk('x', 0)}>+ {t("Chorshanba kuni eslatma ham qo'shish", 'Добавить ещё и напоминание в среду')}</button></div> : null}</div>
        {hit && b.beat >= 2 && !fixed ? <div className="mk-fb" style={{ '--c': T.accent, '--bg': '#FFF0EB', marginTop: 10 }}><b>{t("Darsdagi ko'rib chiqishmi? Eslatmami?", 'Разбор на уроке? Напоминание?')}</b><span>{t("Aytib bo'lmaydi — keyingi guruhda nimani qoldirishni bilmaysiz", 'Не сказать — в следующей группе не знаете, что оставить')}</span></div> : null}
        {fixed ? <div className="mk-fb" style={{ '--c': T.green, '--bg': '#E3F5EC', marginTop: 10 }}><b>{t('Tuzatildi', 'Исправлено')}</b><span>{t("Ikki tajriba ketma-ket: avval 2 hafta ko'rib chiqish, keyin 2 hafta eslatma", 'Два эксперимента подряд: сначала 2 недели разбор, потом 2 недели напоминание')}</span></div> : null}
      </div>
    </div>;
  }} />;
}

// ============================================================
//  12 · Tekshiruv 3 — 12 o'quvchili guruh uchun qaysi usul
// ============================================================
function Screen12(p) {
  const m = MDT[12];
  const above = <div style={{ flex: '0 0 auto', display: 'flex', gap: 12, alignItems: 'center' }}><div className="ppl" style={{ '--c': T.green, width: 110 }}>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div><span style={{ fontSize: 13.5 }}>{t("12 o'quvchi · gipoteza: darsning boshida vazifani ko'rib chiqish", '12 учеников · гипотеза: разбор ДЗ в начале урока')}</span></div>;
  const after = <div style={{ display: 'flex', gap: 4 }}>{[0, 1, 2, 3].map((w) => <span key={w} style={{ flex: 1, height: 30, borderRadius: 6, background: w < 2 ? '#E3E6EC' : '#B8E3CC', font: `700 11px/30px ${MONO}`, textAlign: 'center' }}>{w < 2 ? t('eski', 'старое') : t('yangi', 'новое')} · {w + 1}-{t('hf', 'нед')}</span>)}</div>;
  return <MCRetry {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} opts={m.opts} correct={m.correct} ok={m.ok} okShort={m.okShort} wrong={m.wrong || {}} above={above} after={after} demak={m.demak} />;
}

// ============================================================
//  13 · OKR: maqsad so'z bilan, natijalar son bilan (manbadagi mentor misoli)
// ============================================================
const S13 = mkS(13);
function Screen13(p) {
  return <Lesson p={p} S={S13} scene={({ beat }) => <>
    <OkrCard kr={beat <= 1 ? 0 : 3} ins={beat >= 2} />
    {beat >= 3 ? <div className="mods" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginTop: 10 }}>{[t('1 maqsad, 2–4 natija', '1 цель, 2–4 результата'), t("hammasi oldindan ko'rsatuvchi", 'все опережающие'), t("tashabbus o'zgaradi, natija — yo'q", 'инициативы меняются, результаты — нет'), t('chorak · har hafta 5 daqiqa', 'квартал · 5 минут в неделю')].map((x) => <div key={x} className="on"><span style={{ fontWeight: 700, color: T.ink }}>{x}</span></div>)}</div> : null}
  </>} />;
}

// ============================================================
//  14 · Tekshiruv 4 — natija va tashabbusni ajrating (Sort, 2 ustun)
// ============================================================
function Screen14(p) {
  const m = MDT[14];
  const cols = [t('Natija (KR)', 'Результат (KR)'), t('Tashabbus', 'Инициатива')];
  const WHY = [t("Bu son va o'q: hozir → maqsad — natija.", 'Здесь число и стрелка: сейчас → цель — результат.'), t('Bu qilinadigan ish — tashabbus.', 'Это действие — инициатива.')];
  const cards = m.cards.map((r) => { const k = r[1] === 'Natija' ? 0 : 1; return { tx: unq(r[0]), to: cols[k], why: WHY[k] }; });
  return <Sort {...p} kicker={m.kicker} eyebrow={m.eyebrow} title={m.title} q={m.q} task={m.task} lockHint={m.lockHint} cols={cols} cards={cards} ok={m.ok} okShort={m.okShort} hint={m.hint} />;
}

// ============================================================
//  15–16 · AI bosqichi — Gemini javobi kelguncha joy (M56/M59)
// ============================================================
const P15 = ["Men o'quv markazida mentorman. Maqsadim: guruhim Demo Day'gacha to'liq tarkibda yetib borsin. Shu maqsad uchun OKR yozib ber.",
  "Men o'quv markazida mentorman, guruhimda 12 o'quvchi. Shu chorak uchun OKR yoz. Maqsad (so'z bilan): guruhim Demo Day'gacha to'liq tarkibda yetib boradi. 2–4 ta Key Result: har biri metrika, hozirgi qiymat → maqsad qiymat, hammasi oldindan ko'rsatuvchi (davomat, uy vazifasi, faollik kabi); pul yoki tushum emas. Tashabbuslarni alohida ro'yxatda yoz, ularni Key Result qilma."];
function Screen15(p) { return <PmAiWait p={p} kicker={t('6-bosqich · AI', '6-й этап · AI')} title={t("AI'dan «guruh Demo Day'ga to'liq yetib borsin» maqsadi uchun OKR so'raymiz. Natijalar o'rnida tashabbus bormi?", 'Просим у AI OKR для цели «группа доходит до Demo Day в полном составе». Нет ли инициатив вместо результатов?')} prompts={P15} />; }
function Screen16(p) { return <PmAiWait p={p} kicker={t('Tekshiruv 5', 'Проверка 5')} title={t("Gemini «Key Result» deb yozgan qaysi qator aslida tashabbus? O'sha qatorni bosing", 'Какая строка, названная Gemini «Key Result», на самом деле инициатива? Нажмите на неё')} prompts={P15} />; }

// ============================================================
//  17 · Amaliyot 2 — kartangizda pul modeli, gipoteza va OKR (isbot — birinchi natija «A → B»)
// ============================================================
const S17 = mkS(17, [{ hl: [] }, { hl: [0, 1] }, { hl: [2, 3] }, { hl: [] }], { tableAt: 3 });
const PROOF17 = {
  get label() { return t('Birinchi natijangiz (KR)', 'Ваш первый результат (KR)'); },
  get placeholder() { return t('metrika: hozir → maqsad', 'метрика: сейчас → цель'); },
  check: (v) => (/\d+\s*%?\s*(→|->|dan)\s*\d+/.test(v) ? true : t("Natija son bilan: hozirgi qiymat → maqsad (masalan «55 % → 70 %»).", 'Результат числом: сейчас → цель (например «55 % → 70 %»).')),
};
function Screen17(p) {
  const m = MDT[17];
  return <PmPractice p={p} S={S17} steps={m.steps} trouble={m.trouble} proof={PROOF17} />;
}

// ============================================================
//  18 · Sinfga tayyorgarlik — to'rt o'quvchi darsi (App.jsx: m8-01, m8-04 → 10-Modul; m11-01, m11-02 → 13-Modul)
// ============================================================
const S18 = mkS(18);
const L18 = () => [
  { lv: t('10-Modul · 1-dars', '10-й модуль · урок 1'), h: t('Bir oyda qaysi raqamni o\'stirasiz?', 'Какое число вырастите за месяц?'), n: 'm8-01', li: [t('bosh raqam, OKR va birinchi tajriba', 'главное число, OKR и первый эксперимент')] },
  { lv: t('10-Modul · 4-dars', '10-й модуль · урок 4'), h: t('Ikki variantdan qaysi biri yaxshiroq ishlaydi?', 'Какой из двух вариантов работает лучше?'), n: 'm8-04', li: [t('gipoteza va A/B test', 'гипотеза и A/B-тест')] },
  { lv: t('13-Modul · 1-dars', '13-й модуль · урок 1'), h: t('Bitta foydalanuvchi sizga qanchaga tushadi?', 'Во сколько вам обходится один пользователь?'), n: 'm11-01', li: [t('jalb qilish narxi va keltiradigan pul', 'цена привлечения и приносимые деньги')] },
  { lv: t('13-Modul · 2-dars', '13-й модуль · урок 2'), h: t('Mahsulotingiz qanday pul topadi?', 'Как ваш продукт зарабатывает?'), n: 'm11-02', li: [t('besh model', 'пять моделей')] },
];
const E18 = () => [
  [t('OKR natijasiga ish yozadi', 'Пишет действие в результат OKR'), t('Bu ish qaysi sonni siljitadi?', 'Какое число сдвинет это действие?')],
  [t("A/B'ni besh do'stida qiladi", 'Делает A/B на пяти друзьях'), t('Nechta odam kerak edi?', 'Сколько людей было нужно?')],
  [t("Ikki narsani birdan o'zgartiradi", 'Меняет две вещи сразу'), t('Qaysi biri ishladi?', 'Что из этого сработало?')],
  [t('«Reklama bilan pul topamiz»', '«Заработаем на рекламе»'), t('Unda mijozingiz kim — foydalanuvchimi yoki reklamachi?', 'Тогда кто ваш клиент — пользователь или рекламодатель?')],
];
const QA18 = () => [
  [t('«Pul natija bo\'la oladimi?»', '«Могут ли деньги быть результатом?»'), t("Yo'q, u kech keladi; natija — oldindan ko'rsatuvchi son.", 'Нет, они приходят поздно; результат — опережающее число.')],
  [t('«Gipotezam tasdiqlanmadi — yomonmi?»', '«Гипотеза не подтвердилась — это плохо?»'), t("Yo'q, bu natija: keyingi gipoteza aniqroq bo'ladi.", 'Нет, это результат: следующая гипотеза будет точнее.')],
  [t("«LTV'ni qanday bilaman, hali hech kim to'lamagan?»", '«Как узнать LTV, если ещё никто не платил?»'), t("Taxminiy son yozing va yoniga «taxmin» deb belgilang; birinchi to'lovlardan keyin yangilang.", 'Запишите примерное число с пометкой «догадка»; обновите после первых оплат.')],
];
function Screen18(p) {
  return <Lesson p={p} S={S18} scene={({ beat }) => {
    const on = beat === 0 ? [0] : beat === 1 ? [1] : beat === 2 ? [2, 3] : [0, 1, 2, 3];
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
  { h: t('Pul', 'Деньги'), t: t("Besh model; «kim to'laydi?»; foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish.", 'Пять моделей; «кто платит?»; пользователь и плательщик разные — две работы.') },
  { h: 'CAC · LTV', t: t("CAC = xarajat ÷ kelganlar; LTV = chek × muddat; LTV kamida uch barobar; ushlab qolish — arzon va sizniki.", 'CAC = затраты ÷ пришедшие; LTV = чек × срок; LTV минимум втрое больше; удержание — дёшево и ваше.') },
  { h: t('Gipoteza', 'Гипотеза'), t: t('Agar X qilsak, Y metrikasi A dan B ga, chunki — sabab intervyudan.', 'Если сделаем X, метрика Y с A до B, потому что — причина из интервью.') },
  { h: t('Tajriba', 'Эксперимент'), t: t("A/B — hajm va vaqt; kichik guruh — oldin / keyin; uch tuzoq.", 'A/B — объём и время; малая группа — до / после; три ловушки.') },
  { h: 'OKR', t: t("Maqsad so'z bilan, 2–4 natija son bilan, tashabbuslar alohida.", 'Цель словами, 2–4 результата числами, инициативы отдельно.') },
  { h: t('Sinf', 'Класс'), t: t('Qaysi son? nechta odam? qaysi biri ishladi? kim to\'laydi?', 'Какое число? сколько людей? что сработало? кто платит?') },
];
const HW20 = () => ({
  tag: t('Uyga vazifa · 30–40 daqiqa + 2 hafta', 'Домашнее задание · 30–40 минут + 2 недели'),
  rows: [
    [t('Oldin', 'До'), t("ikki hafta eski usuldagi sonni yozing", 'запишите число по старому способу за две недели')],
    [t('Bitta o\'zgarish', 'Одно изменение'), t('gipotezadagi harakatni kiriting — faqat bittasini', 'введите действие из гипотезы — только одно')],
    [t('OKR tekshiruvi', 'Проверка OKR'), t("birinchi haftalik: davomat, o'z vaqtida vazifa, 5+ kun faol bo'lmaganlar — kasr bilan", 'первая еженедельная: посещаемость, ДЗ вовремя, неактивные 5+ дней — дробью')],
    [t('Topshirish', 'Сдача'), t('kartaga → git push → link platformaga', 'в карточку → git push → ссылка на платформу')],
  ],
});
const CHECK20 = () => t("gipotezada to'rt bo'lak · OKR'da natijalar son bilan, tashabbuslar alohida · oldin-son yozilgan", 'в гипотезе четыре части · в OKR результаты числами, инициативы отдельно · записано число «до»');
const CHEAT20 = `# O'sish: pul modeli, gipoteza, tajriba, OKR (mentor eslatmasi)

## Besh pul modeli
Obuna · tranzaksiya · freemium (koin va streyk — ushlab qolish) · B2B · reklama (foydalanuvchi — mijoz emas).
Kim to'laydi? Foydalanuvchi va to'lovchi boshqa bo'lsa — ikki ish va ikkalasiga oldindan ko'rsatuvchi son.
Haftalik hisobot: mentor ishlatadi, ota-ona oladi, markaz to'laydi — pul ushlab qolish orqali.

## Bitta foydalanuvchi
CAC = xarajat ÷ kelganlar · LTV = chek × muddat · LTV > CAC, odatda ×3.
Jalb qilish — qimmat va tashqi; ushlab qolish — arzon va sizniki.

## Gipoteza
Agar X qilsak, Y metrikasi A dan B ga o'zgaradi, chunki [intervyudan sabab].
Manba misoli: darsning birinchi 10 daqiqasida uy vazifasini ko'rib chiqsak, o'z vaqtida topshirish 55 % dan 70 % ga, chunki 10 tadan 6 tasi «unutaman» degan.

## Tajriba
A/B — yarmiga eski, yarmiga yangi; har shoxda yuzlab odam, ≥ 2 hafta. Kichik guruh — oldin / keyin: 2 hafta + 2 hafta.
Uch tuzoq: ikki narsa birdan · uch kunda to'xtatish · besh kishidan xulosa.

## OKR
O: Guruhim Demo Day'gacha to'liq tarkibda yetib boradi.
KR: davomat 78 % → 85 % · o'z vaqtida vazifa 55 % → 70 % · ketma-ket 3 darsni qoldirib qo'ng'iroqsiz qolganlar 4 → 0.
Tashabbuslar alohida. Chorak; har hafta 5 daqiqa. Sonsiz maqsad — shior, maqsadsiz son — hisobot.

## AI'ga topshiriq (qolip)
… uchun OKR yoz. Maqsad so'z bilan; 2–4 Key Result: metrika, hozir → maqsad, oldindan ko'rsatuvchi, pul emas. Tashabbuslarni alohida yoz.

## Sinfga tayyorgarlik
- 10-Modul 1-dars «Bir oyda qaysi raqamni o'stirasiz?» · 4-dars «Ikki variantdan qaysi biri yaxshiroq ishlaydi?» · 13-Modul 1-dars «Bitta foydalanuvchi sizga qanchaga tushadi?» · 2-dars «Mahsulotingiz qanday pul topadi?»
- To'rt savol: qaysi son? nechta odam? qaysi biri ishladi? kim to'laydi?
`;
const NEXT20 = () => ({ t: t('Pitch va Demo Day', 'Питч и Demo Day'), d: t("og'riqdan raqamlargacha yig'ilgan kartangizni uch daqiqalik hikoyaga aylantirish", 'превратить карточку от боли до цифр в трёхминутную историю') });
function Screen20(p) {
  return <PmYakun p={p} n={20} bands={BANDS20()} hw={HW20()} check={CHECK20()} cheat={CHEAT20} cheatName="osish-eslatma.md" next={NEXT20()}
    picture={(k) => (k === 1 ? <div className="mods">{MODELS().map((m) => <div key={m.k}><MIco k={m.k} s={30} /><b style={{ fontSize: 12.5 }}>{m.h}</b></div>)}</div> : k === 2 ? <Scale cac={['100', '1 000 ÷ 10']} ltv={['400', '50 × 8']} tilt={1} note="LTV ÷ CAC = 4" /> : k === 5 ? <OkrCard /> : <Ring on={k === 3 ? [0] : [1, 2]} ab={[55, 70]} max={0.95} />)} />;
}

// ============================================================
//  Muqova va ildiz. 20 ekran; 15–16 (AI) — Gemini natijasi kelguncha «kutilmoqda» ekrani (darsga chiqmaydi).
// ============================================================
function Cover({ onStart, resume }) {
  return (
    <div className="mk-cover"><div className="card n1-cv">
      <div className="tx">
        <p className="mk-eyebrow">{t(EYEBROW, 'Курс для менторов · Продуктовый менеджмент')}</p>
        <h1>{t(LESSON_TITLE, 'Рост: модель денег, гипотеза, эксперимент, OKR')}</h1>
        <p className="af">{t('Bu darsdan keyin siz', 'После этого урока вы')}</p>
        <ul className="ok">
          {t(["besh pul modelini va «kim to'laydi?» savolini bilasiz, CAC va LTV ni hisoblaysiz", "gipotezani son bilan yozasiz va uni bitta farq bilan tekshirasiz", "OKR yozasiz: maqsad so'z bilan, natijalar son bilan, tashabbuslar alohida"],
            ['знаете пять моделей денег и вопрос «кто платит?», считаете CAC и LTV', 'пишете гипотезу с числом и проверяете её одним отличием', 'пишете OKR: цель словами, результаты числами, инициативы отдельно']).map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="meta">{t("Ovozli dars · taxminan 1 soat · Kerak: kartangizdagi metrikalar va voronka", 'Урок со звуком · около 1 часа · Нужно: метрики и воронка из вашей карточки')}</p>
        <CoverStart onStart={onStart} resume={resume} />
      </div>
      <div className="pic" style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><Ring on={[0]} ok={[1, 2, 3]} ab={[55, 70]} max={0.85} /></div></div>
    </div></div>
  );
}
const SCREENS = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen12, Screen13, Screen14, Screen15, Screen16, Screen17, Screen18, Screen19, Screen20];
const PRACTICE_IDX = [SCREENS.indexOf(Screen8), SCREENS.indexOf(Screen17)]; // M60: havola bo'yicha
export default function PmOsishMentorLesson({ studentName, lang = 'uz', onFinished, startAt }) {
  setLang(lang);
  useCss();
  useCssN1();
  useCssPmx();
  useCssPms();
  useCssPm2Base();
  useCssOs();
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
