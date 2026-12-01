import React, { useState, useEffect, useLayoutEffect, useRef, createContext, useContext, useCallback, useMemo } from 'react';
const MENTOR_IMG = 'https://go.coddycamp.uz/uploads/media_library/c7b711619071c92bef604c7ad68380dd.png';

// ============================================================
// SINOV DARSI · 2 «O'yinimni o'zim o'zgartiraman» (F-1130-01, 30.11.2026) — Foundation AiOyinLesson.jsx qolipidan (cp).
// MD: feedback/F-1130-01-sinov-darslari/02-Oyinim-v3.md (qabul: D02-1 A · D02-2 A · D02-3 A). ASOS: SINOV-ASOS.md.
// Ochiq havola (Vercel) — jonli rejim yo'q: dars o'zi «self» rejimida ochiladi; infra (Stage · Mentor · Zoomable · test · takrorlash oynasi · arena) — namunadan.
// Sinov darsida YO'Q: kartochkalar, nishonlar, uyga vazifa, «Yangi kelganlar uchun», podium (o'rnida — Sinf doskasi).
// Kontent: «Tanga ovchisi» haqiqiy kodi (namunaOyin.gen.js — NAMUNA_OYIN_HTML, 450 qator) · oyinHtml (KodAsos, almashtirish) · KodOyna (bosiladigan qatorlar) ·
//   5 sozlama (nom 371 · rang 315 · tezlik 24 · sakrash 22 · tanga 23) · 4 «buzish» tajribasi · rekord · QR link → src/sinov/korish/oyin.html.
//   SinovAsos (import): CoinHamyon/useCoin · CoddyCampBlok (tadbir) · Tadbirlar (hammasi) · KursYoli · MaoshTaxmin · DoskaTugma (rekord, viktorina — oynada) · QrKarta/havolaYasa · SinovYakun.
// Ruscha — o'zbekchasi tasdiqlangach alohida bosqich: kontent hozircha tr({ uz }) (infra ikki tilda).
// ============================================================

// D3: palitra umumiy qolipdan — neytral 5 · modul rangi 2 · holat 2 (shadowBase — soya, rang tokeni emas)
const T = { ...qolipRang('tex'), shadowBase: '58, 53, 48' };

// UZ-RU: modul-darajali tarjimon (dars mount bo'lganda __lang o'rnatiladi)
let __lang = 'uz';
const tr = (node) => {
  if (node === null || node === undefined) return '';
  if (typeof node === 'string') return node;
  if (React.isValidElement(node)) return node;
  return node[__lang] ?? node.uz ?? node.ru ?? '';
};
// Payload/analitika uchun UZ-etalon
const ou = (o) => (o && typeof o === 'object' && !React.isValidElement(o)) ? (o.uz ?? '') : o;

import { arenaOrder, liveGet, useAutoNext, useLiveSession, LiveGateCtx, LiveBadge, livePlayers, liveAnswers, liveQuizAnswers, progRead, progWrite, progClear, setLiveLang, buildResultDetails, sealPayload, FinishBtn, liveToast, useServerProgress, LiveGate } from '../live/index.js';
import { qolipRang, fon, qolipCss, QTugma, QChip, QKirish, QReja, QTushuncha, QTest, QTestJavob, QYakun } from '../qolip/index.jsx';
// Umumiy kod — KodAsos.jsx (Foundation, qotirilgan; faqat import): oyinHtml (namuna o'yin + almashtirish), kodTokenlar (rangli kod), KOD_RANG, kodAsosCss, ruKod
import { oyinHtml, kodTokenlar, kodAsosCss, KOD_RANG, ruKod } from '../0-Modull/KodAsos.jsx';
import { NAMUNA_OYIN_HTML, NAMUNA_OYIN_HTML_RU } from '../0-Modull/namunaOyin.gen.js';
// Sinov darslarining umumiy kodi — SinovAsos.jsx (QOTIRILGAN 30.11 15:55; faqat import): hamyon, CoddyCamp bloki, tadbirlar, kurs yo'li, maosh, sinf doskasi, QR va link, yakun
import { CoinHamyon, useCoin, CoddyCampBlok, Tadbirlar, KursYoli, MaoshTaxmin, DoskaTugma, QrKarta, SinovYakun, havolaYasa, sinovAsosCss, OYINLAR, UstozEslatma } from './SinovAsos.jsx';

const LangContext = createContext('uz');
const MentorCtx = createContext(null); // mobil: yig'iladigan Mentor
const AchMissCtx = createContext(null); // 151-qonun: { practice } — «Qaytadan» mashq-o'tishi (test infra)
const CoinCtx = createContext(null); // { soni, qosh(id), bor(id) } — sarlavhadagi hamyon
const IshCtx = createContext(null); // { ish, yoz(patch) } — darsning o'z holati (o'yin sozlamalari, tajribalar, rekord)

// Matn ichidagi `kod` bo'laklarini chip qilib ko'rsatadi (qcode)
const fmtCode = (s) => (typeof s === 'string' && s.includes('`'))
  ? s.split('`').map((p, i) => i % 2 ? <code className="qcode" key={i}>{p}</code> : p)
  : s;

// AUDIOSIZ dars — useAudio/getAudioEngine zaglushkasi (QuestionScreen imzosi saqlanadi, TTS yo'q)
const getAudioEngine = () => null;
const useAudio = () => ({ muted: true, isPlaying: false, currentSegment: null, waitingFor: null, triggerEvent: () => {}, replay: () => {}, toggleMute: () => {} });

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < breakpoint : false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isMobile;
}

const LESSON_META = { lessonId: 'sinov-02-oyin-v1', lessonTitle: { uz: "O'yinimni o'zim o'zgartiraman", ru: 'Меняю свою игру сам' } };
// 15 ekran · MD 02-Oyinim-v3.md · ballik testlar — 4 va 7-ekran (INLINE_KEYS)
const SCREEN_META = [
  { id: 's0',  type: 'hook',        template: 'custom',   scored: false, scope: 'hook' },
  { id: 's1',  type: 'rule',        template: 'custom',   scored: false, scope: null },
  { id: 's2',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's3',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's4',  type: 'test',        template: 'MCScreen', scored: true,  scope: 'module-mikro' },
  { id: 's5',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's6',  type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's7',  type: 'test',        template: 'MCScreen', scored: true,  scope: 'module-mikro' },
  { id: 's8',  type: 'rule',        template: 'custom',   scored: false, scope: null },
  { id: 's9',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's10', type: 'rule',        template: 'custom',   scored: false, scope: null },
  { id: 's11', type: 'rule',        template: 'custom',   scored: false, scope: null },
  { id: 's12', type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's13', type: 'summary',     template: 'custom',   scored: false, scope: null } // F-1130-02: viktorina — yakunda (AI Startup'dagidek)
];
// Ustozga eslatma — har ekran (F-1130-03): v — nima uchun, d — ustoz nima qiladi, m — daqiqa. Faqat jonli darsda ustozga ko'rinadi.
const USTOZ = {
  s0: { m: 4, v: { uz: "Bola birinchi daqiqadan o'ynaydi; keyin o'yinni o'zgartirish uchun kodda bitta sonni topish yetishini tanlaydi.", ru: "Ребёнок играет с первой минуты; потом выбирает, что для изменения игры достаточно найти в коде одно число." }, d: { uz: "Hamma bir marta o'ynab ko'rsin — keyin javobni tanlashni ayting.", ru: "Пусть все сыграют один раз — потом скажите выбрать ответ." } },
  s1: { m: 2, v: { uz: "Dars oxirida telefonda o'z o'yini bo'lishini ko'rsatadi.", ru: "Показывает, что в конце урока на телефоне будет своя игра." }, d: { uz: "4 qadamni o'qing va darhol davom eting.", ru: "Прочитайте 4 шага и сразу продолжайте." } },
  s2: { m: 6, v: { uz: "Birinchi o'zgarish: qatorni o'zi topadi, sonni o'zi tanlaydi. Ko'pchilik 26 ni tanlaydi — qahramon ekrandan uchib chiqadi.", ru: "Первое изменение: сам находит строку, сам выбирает число. Многие выбирают 26 — герой вылетает за экран." }, d: { uz: "Sinfdan so'rang: «Kim 26 ni tanladi? Nima bo'ldi?» Kulgidan keyin nega to'rt barobar ekanini tushuntiring.", ru: "Спросите класс: «Кто выбрал 26? Что случилось?» После смеха объясните, почему в четыре раза." } },
  s3: { m: 14, v: { uz: "Darsning asosiy ishi: 5 sozlamani kodda topib, o'z o'yinini yasaydi.", ru: "Главная работа урока: найти в коде 5 настроек и сделать свою игру." }, d: { uz: "Nom va rang kodning pastida — qiynalgan bolaga «rang kodi oldidagi kvadratchaga qarang» deng.", ru: "Название и цвет внизу кода — тому, кто застрял, скажите: «смотрите на квадратик перед кодом цвета»." } },
  s4: { m: 2, v: { uz: "Tezlik qaysi qatorda — birinchi savol.", ru: "В какой строке скорость — первый вопрос." }, d: { uz: "«Natijani ochish»dan keyin to'g'ri qatorni kodda ko'rsating.", ru: "После «Открыть результат» покажите правильную строку в коде." } },
  s5: { m: 8, v: { uz: "Kompyuter aytilganini aniq bajaradi — g'alati son bo'lsa ham.", ru: "Компьютер делает ровно то, что сказано, — даже если число странное." }, d: { uz: "Har tajribadan oldin sinfdan taxmin so'rang, keyin hamma bilan birga ko'ring.", ru: "Перед каждым опытом спросите у класса догадку, потом посмотрите вместе." } },
  s6: { m: 12, v: { uz: "Musobaqa: hamma bir xil qoidada ikki marta o'ynaydi.", ru: "Соревнование: все играют дважды по одним правилам." }, d: { uz: "Eng yaxshi 3 natijani «Sinf doskasi»ga yozing (tugma) va proyektorda ko'rsating.", ru: "Запишите 3 лучших результата на «Доску класса» (кнопка) и покажите на проекторе." } },
  s7: { m: 2, v: { uz: "Tanga qiymati 0 bo'lsa nima bo'lishi — ikkinchi savol.", ru: "Что будет, если цена монеты 0, — второй вопрос." }, d: { uz: "«Natijani ochish»dan keyin: «Kompyuter sonni o'zgartirmaydi — 0 qo'shadi.»", ru: "После «Открыть результат»: «Компьютер не меняет число — он прибавляет 0.»" } },
  s8: { m: 8, v: { uz: "CoddyCamp hayoti: siz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar.", ru: "Жизнь CoddyCamp: знакомство с вами, как проходит урок, магазин коинов, мероприятия." }, d: { uz: "3 savolga o'zingiz javob bering. Coin LMS'da yozilishini ayting.", ru: "Ответьте на 3 вопроса сами. Скажите, что коины записываются в LMS." } },
  s9: { m: 8, v: { uz: "Kichik o'yinni bitta odam, katta o'yinni minglab odam yasaydi; dasturchi maoshi.", ru: "Маленькую игру делает один человек, большую — тысячи; зарплата разработчика." }, d: { uz: "Har o'yinda sinfdan taxmin so'rang, keyin oching.", ru: "В каждой игре спросите у класса догадку, потом откройте." } },
  s10: { m: 4, v: { uz: "Darsdan tashqari hayot — suratlar.", ru: "Жизнь вне уроков — фото." }, d: { uz: "Bir-ikki suratni kattalashtirib, o'sha tadbir haqida o'zingiz gapiring.", ru: "Увеличьте одно-два фото и сами расскажите об этом мероприятии." } },
  s11: { m: 4, v: { uz: "Foundation'da aynan shu o'yin kodi qatorma-qator o'qiladi.", ru: "На Foundation именно этот код игры читается строка за строкой." }, d: { uz: "Bekatlarni bosib, har biri haqida bir gapdan ayting.", ru: "Нажимайте остановки и скажите о каждой по одной фразе." } },
  s12: { m: 6, v: { uz: "Uyga natija: o'z o'yini telefonda.", ru: "Результат домой: своя игра на телефоне." }, d: { uz: "Hamma QR'ni telefonda ochganini tekshiring. Telefoni yo'q bolaga linkni nusxalashni ayting.", ru: "Проверьте, что все открыли QR на телефоне. Тому, у кого нет телефона, скажите скопировать ссылку." } },
  s13: { m: 7, v: { uz: "Yakun va CODE STRIKE viktorinasi — butun sinf bir vaqtda.", ru: "Итог и викторина CODE STRIKE — весь класс одновременно." }, d: { uz: "CODE STRIKE'ni oching, hamma qo'shilgach «Testni boshlash»ni bosing. G'oliblarni e'lon qiling, keyin kursga yozilish haqida ayting.", ru: "Откройте CODE STRIKE, когда все подключатся, нажмите «Начать тест». Объявите победителей, потом расскажите о записи на курс." } },
};
const TOTAL_SCREENS = SCREEN_META.length;
const SCORED_IDX = SCREEN_META.map((m, i) => (m.scored ? i : null)).filter(i => i !== null);


const Zoomable = ({ children }) => {
  const [big, setBig] = useState(false);
  // bo'sh ustunda ⛶ va yorliq yolg'iz osilmasin (F-0926-01, 111-qonun): mazmun DOM bo'yicha o'lchanadi —
  // children ko'pincha doim mavjud <div> (ichi bo'sh), shuning uchun React.Children yetmaydi.
  const zref = useRef(null);
  const [hasContent, setHasContent] = useState(true);
  // ⛶ bo'sh joy ustida osilmasin (ZBTN, 159-qonun): tugma ostidagi ustunda ko'rinadigan narsa yo'q bo'lsa — yashirin.
  const [zFloat, setZFloat] = useState(false);
  // F-1127-07: zoom — maket ekranga sig'adigan darajada KATTALASHADI (2 baravargacha), o'yin/tugmalar ishlayveradi.
  // Kattalashtirish foydasi kam bo'lsa (telefonda maket allaqachon ekran kengligida) — ⛶ ko'rsatilmaydi.
  const [zo, setZo] = useState(null); // { s, w, h } — ochilgan paytdagi o'lcham
  const [foyda, setFoyda] = useState(true);
  const olch = () => { const el = zref.current; if (!el) return null; const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return null; return { w, h, s: Math.min((window.innerWidth * 0.94 - 28) / w, (window.innerHeight * 0.9 - 28) / h, 2) }; };
  useEffect(() => {
    const el = zref.current; if (!el || typeof MutationObserver === 'undefined') return;
    const ink = (n) => {
      if (!el.contains(n) || n === el || n.classList?.contains('zoom-btn') || n.closest?.('.zoom-btn')) return false;
      if (/^(IMG|svg|CANVAS|INPUT|TEXTAREA|BUTTON|VIDEO|SELECT|path|rect|circle|line|polygon)$/.test(n.tagName)) return true;
      if ([...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) return true;
      const cs = getComputedStyle(n); const bg = cs.backgroundColor.match(/[\d.]+/g);
      return (bg && (bg.length < 4 || Number(bg[3]) > 0.05)) || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none';
    };
    const run = () => {
      const zb = el.querySelector(':scope > .zoom-btn');
      if (!zb || el.classList.contains('zoom-on')) { setZFloat(false); return; }
      const o = olch(); if (o) setFoyda(o.s >= 1.15);
      const r = zb.getBoundingClientRect(), zr = el.getBoundingClientRect(); if (!r.width) return;
      let hit = false;
      for (let y = r.top; y < Math.min(r.top + 220, zr.bottom) && !hit; y += 18) for (const x of [r.left - 30, r.left - 140]) {
        if (x < zr.left) continue; if (document.elementsFromPoint(x, y).some(ink)) { hit = true; break; }
      }
      setZFloat(!hit);
    };
    let raf = 0; const sch = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); };
    sch(); const t = setTimeout(sch, 700); // fade-kirish tugagach yana bir bor
    const mo = new MutationObserver(sch); mo.observe(el, { childList: true, subtree: true, characterData: true });
    window.addEventListener('resize', sch);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); mo.disconnect(); window.removeEventListener('resize', sch); };
  }, []);
  useLayoutEffect(() => {
    const el = zref.current; if (!el) return;
    const kids = [...el.childNodes].filter(n => !(n.nodeType === 1 && n.classList.contains('zoom-btn')));
    const c = kids.some(n => (n.textContent || '').trim().length > 0 || (n.nodeType === 1 && n.querySelector('img,svg,canvas,input,textarea,video,iframe,button')));
    if (c !== hasContent) setHasContent(c);
  });
  useEffect(() => {
    if (!big) return;
    const onKey = (e) => { if (e.key === 'Escape') setBig(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [big]);
  return (
    <>
      {big && <div className="zoom-backdrop" onClick={() => setBig(false)} />}
      {big && zo && <div className="zoom-joy" style={{ height: zo.h }} aria-hidden="true" />}
      <div ref={zref} className={`zoomable ${big ? 'zoom-on' : ''}${hasContent ? '' : ' z-empty'}${zFloat ? ' z-float' : ''}${foyda ? '' : ' z-foydasiz'}`} style={big && zo ? { '--zs': Math.max(1, zo.s), '--zw': zo.w + 'px' } : undefined}>
        {hasContent && <button type="button" className="zoom-btn" onClick={() => { if (big) { setBig(false); return; } setZo(olch()); setBig(true); }} aria-label={big ? tr({ uz: 'Kichraytirish', ru: 'Уменьшить' }) : tr({ uz: 'Kattalashtirish', ru: 'Увеличить' })} title={big ? tr({ uz: 'Kichraytirish', ru: 'Уменьшить' }) : tr({ uz: 'Kattalashtirish', ru: 'Увеличить' })}>{big ? '✕' : '⛶'}</button>}
        {children}
      </div>
    </>
  );
};

// Sarlavhadagi hamyon — SinovAsos CoinHamyon (son — bajarilgan vazifalar, coin miqdori emas; telefonda ixcham)
const CoinJoy = () => {
  const c = useContext(CoinCtx);
  const tor = useIsMobile();
  return c ? <CoinHamyon soni={c.soni} til={__lang} ixcham={tor} /> : null;
};


const Stage = ({ children, eyebrow, screen, totalScreens = TOTAL_SCREENS, navContent, narrow, mentorStatic, scrollSignal }) => {
  const isMobile = useIsMobile();
  const isNarrow = useIsMobile(768); // mobil: Mentor yig'ilish rejimi
  const collapseOn = isNarrow && !mentorStatic; // F-0914-08 (foydalanuvchi): kompyuterda Mentor doim ochiq, faqat tor ekranda yig'iladi
  const padH = isMobile ? 12 : 60; // InternetLesson layout standarti: 1100px + 60px
  const [mCollapsed, setMCollapsed] = useState(false);
  const contentRef = useRef(null);
  useEffect(() => { setMCollapsed(false); }, [screen]); // har ekranda Mentor ochiq holatdan boshlanadi
  // mobil: yangi bo'lak ochilganda pastga silliq surish (scrollSignal o'zgarsa)
  useEffect(() => {
    if (!scrollSignal || !isNarrow) return;
    const el = contentRef.current;
    if (!el) return;
    const t = setTimeout(() => { if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }); }, 240);
    return () => clearTimeout(t);
  }, [scrollSignal, isNarrow]);
  const setCollapsed = useCallback((v) => {
    setMCollapsed(v);
    if (v === false && contentRef.current) { const el = contentRef.current; requestAnimationFrame(() => { if (el) el.scrollTo({ top: 0, behavior: 'auto' }); }); }
  }, []);
  const onContentClick = (e) => {
    if (!collapseOn || mCollapsed) return;
    if (e.target && e.target.closest && e.target.closest('.mentor')) return; // Mentorning o'ziga tegsa — yig'maymiz
    setMCollapsed(true);
  };
  const onContentScroll = () => {
    if (!collapseOn || mCollapsed) return;
    const el = contentRef.current;
    if (el && el.scrollTop > 6) setMCollapsed(true);
  };
  return (
    <MentorCtx.Provider value={{ enabled: collapseOn, collapsed: mCollapsed, setCollapsed }}>
      <div className="stage">
        <div className="stage-header" style={{ paddingLeft: padH, paddingRight: padH }}>
          <div className="progress-track"><div className="progress-bar" style={{ width: `${((screen + 1) / totalScreens) * 100}%` }} /></div>
          <div className="chrome">
            <div className="chrome-left eyebrow"><span className="dot" /><span>{tr(eyebrow)}</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <CoinJoy />
              <div className="mono small" style={{ color: T.ink2 }}>{String(screen + 1).padStart(2, '0')} / {String(totalScreens).padStart(2, '0')}</div>
            </div>
          </div>
        </div>
        <div ref={contentRef} onClick={onContentClick} onScroll={onContentScroll} className={`stage-content ${narrow ? 'narrow' : ''}`} style={{ paddingLeft: padH, paddingRight: padH }}><UstozEslatma til={__lang} live={(useContext(LiveGateCtx) || {}).live} e={SCREEN_META[screen] ? USTOZ[SCREEN_META[screen].id] : null} />{children}</div>
        {navContent && <div className="stage-nav" style={{ paddingLeft: padH, paddingRight: padH }}>{navContent}</div>}
      </div>
    </MentorCtx.Provider>
  );
};
const NavBack = ({ onPrev }) => <button className="btn-ghost" onClick={onPrev} style={{ padding: 'clamp(11px,1.6vw,13px) clamp(16px,2.2vw,22px)', fontSize: 'clamp(13px,1.5vw,15px)' }}>{tr({ uz: 'Orqaga', ru: 'Назад' })}</button>;
const NavNext = ({ disabled, label, onClick, optionalLive }) => {
  const lbl = tr(label) || tr({ uz: 'Davom etish', ru: 'Продолжить' });
  const gate = useContext(LiveGateCtx);
  const locked = !!(gate && gate.locked);
  const live = gate && gate.live;
  const freeRide = !!(optionalLive && live && live.mode === 'student' && live.status !== 'ended' && live.mentorAlive);
  return <button className="btn-white-accent" disabled={(freeRide ? false : disabled) || locked} onClick={onClick} title={locked ? tr({ uz: "Mentor hali bu sahifaga o'tmadi", ru: 'Ментор ещё не перешёл на эту страницу' }) : undefined} style={{ padding: 'clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)', fontSize: 'clamp(13px,1.5vw,15px)', marginLeft: 'auto' }}>{locked ? tr({ uz: 'Mentorni kuting', ru: 'Ждите ментора' }) : (freeRide && disabled ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : lbl)}</button>;
};

const MSTATS_COLORS = ['#019ACB', '#8B5CF6', '#E8A13A', '#E0559A'];
const RECAP_NEED_PCT = 60;
const RECAP_GOOD_PCT = 75;
const RECAP_MIN_ANSWERS = 3;

// ⚡ JONLI infra uchun javob kaliti (ekran id → to'g'ri variant indeksi): 4-ekran — C, 7-ekran — B. Ochiq havolada jonli rejim yo'q, kalit testlar uchun qoladi.
const INLINE_KEYS = { s4: 2, s7: 1 };
// 📖 RECAPS — har ballik test uchun 3 karta (kalit = ekran INDEKSI). MD «Qisqa takrorlash oynalari».
const RECAPS = {
  4: {
    title: { uz: 'Tezlik kodda', ru: 'Скорость в коде' },
    cards: [
      { ic: null, h: { uz: <code>const startSpeed = 4;</code>, ru: <code>const startSpeed = 4;</code> }, body: { uz: "O'yin boshidagi tezlik.", ru: 'Скорость в начале игры.' } },
      { ic: null, h: { uz: <code>speed = speed + 0.5;</code>, ru: <code>speed = speed + 0.5;</code> }, body: { uz: "Har 50 ochkoda o'yin tezlashadi.", ru: 'Каждые 50 очков игра ускоряется.' } },
      { ic: null, h: { uz: <code>const jumpPower = 13;</code>, ru: <code>const jumpPower = 13;</code> }, body: { uz: 'Sakrash kuchi, tezlik emas.', ru: 'Сила прыжка, а не скорость.' } }
    ]
  },
  7: {
    title: { uz: 'Tanga qiymati', ru: 'Ценность монеты' },
    cards: [
      { ic: null, h: { uz: <code>const coinValue = 10;</code>, ru: <code>const coinValue = 10;</code> }, body: { uz: 'Bitta tanga necha ochko berishi.', ru: 'Сколько очков даёт одна монета.' } },
      { ic: null, h: { uz: <code>score = score + coinValue;</code>, ru: <code>score = score + coinValue;</code> }, body: { uz: "Tanga olinganda ochkoga qo'shiladi.", ru: 'Прибавляется к очкам, когда берут монету.' } },
      { ic: null, h: { uz: "Qiymat 0 bo'lsa", ru: 'Если значение 0' }, body: { uz: "Tanga yo'qoladi, ochkoga esa 0 qo'shiladi.", ru: 'Монета исчезает, а к очкам прибавляется 0.' } }
    ]
  }
};

// ===== O'YIN — «Tanga ovchisi» haqiqiy kodi. Bitta manba: namunaOyin.gen.js (NAMUNA_OYIN_HTML — 450 qatorli fayl). Qator raqamlari matndan topiladi, qo'lda yozilmaydi =====
// OYNA — chizilgan olam ranglari (o'yin oynasi sarlavhasi va telefon sahifasi — o'yinning to'q ko'k foni bilan bir xil). Interfeys tokeni emas (DE-228.6)
const OYNA = { bosh: '#14213D', boshChiz: '#24345C', matn: '#E8EEF9', xira: '#8EA0C2', tanga: '#FFD23F', tangaChiz: '#E3A008', tangaYorug: '#FFF1B0' };
const kamaytir = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) { return false; } };
const OYIN_QATOR = NAMUNA_OYIN_HTML.replace(/\n$/, '').split('\n');
const OYIN_JAMI = OYIN_QATOR.length;
// Noyob bo'lak qaysi qatorda — topilmasa yoki ikki marta uchrasa, sahifa xatolari ro'yxatida ko'rinadi (o'yin fayli o'zgarsa jim buzilmaydi)
const qatorTop = (bolak) => {
  const i = OYIN_QATOR.findIndex(q => q.includes(bolak));
  if (i < 0 || OYIN_QATOR.slice(i + 1).some(q => q.includes(bolak))) console.error("[OyinimSinov] o'yin kodida noyob qator topilmadi:", bolak);
  return i + 1;
};
const Q = {
  izoh: qatorTop("// ── O'ZGARUVCHILAR"), ism: qatorTop('const playerName ='), gravity: qatorTop('const gravity = 0.7;'), sakrash: qatorTop('const jumpPower = 13;'),
  tanga: qatorTop('const coinValue = 10;'), tezlik: qatorTop('const startSpeed = 4;'), jon: qatorTop('const startLives = 3;'), hero: qatorTop('const hero = { x: 70, y: 260, size: 36,'),
  tezlash: qatorTop('speed = speed + 0.5;'), ochkoQosh: qatorTop('score = score + coinValue;'), gravQosh: qatorTop('hero.speedY = hero.speedY + gravity;'),
  tangaSur: qatorTop('coins[i].x = coins[i].x - speed;'), toshSur: qatorTop('rocks[i].x = rocks[i].x - speed;'), jonlar: qatorTop('const n = Math.max(startLives, 1);'),
  rang: qatorTop('box(x, y, w, h, Math.min(10, w / 3));') - 1, nom: qatorTop('"TANGA OVCHISI"'), tegish: qatorTop('canvas.addEventListener("pointerdown", press);')
};
const SOZ_ORALIQ = [Q.izoh, Q.izoh + 7]; // 19–26: izoh + 7 ta sozlama qatori
const ASL = { nom: '', rang: '#FF7A1A', tezlik: 4, sakrash: 13, tanga: 10 };
const ASL_NOM = 'TANGA OVCHISI';
// Qahramon tanasi: rang qatori + keyingi qator (bo'lak noyob: shu rang 377-qatorda «Boshlash» tugmasida ham bor — unga tegilmaydi)
const RANG_TOP = 'ctx.fillStyle = "#FF7A1A";\n  box(x, y, w, h, Math.min(10, w / 3));';
const nomToza = (v) => String(v ?? '').replace(/["\\<>\r\n]/g, '').slice(0, 18);
const rangToza = (v) => (/^#[0-9A-Fa-f]{6}$/.test(String(v || '')) ? String(v).toUpperCase() : ASL.rang);
// O'quvchining o'yini → almashtirish juftliklari (oyinHtml uchun). korinish: faqat nom va rang (5, 6-ekran — qoidalar asl)
const almashtirlar = (o, { korinish = false } = {}) => {
  const a = [];
  const nom = nomToza(o.nom).trim();
  if (nom) a.push(['"' + ASL_NOM + '"', '"' + nom + '"']);
  const rang = rangToza(o.rang);
  if (rang !== ASL.rang) a.push([RANG_TOP, RANG_TOP.replace(ASL.rang, rang)]);
  if (!korinish) {
    if (o.tezlik !== ASL.tezlik) a.push(['const startSpeed = 4;', `const startSpeed = ${o.tezlik};`]);
    if (o.sakrash !== ASL.sakrash) a.push(['const jumpPower = 13;', `const jumpPower = ${o.sakrash};`]);
    if (o.tanga !== ASL.tanga) a.push(['const coinValue = 10;', `const coinValue = ${o.tanga};`]);
  }
  return a;
};
// O'zgargan qatorlar (kod oynasida sariq) — almashtirish ro'yxatidan
const ozgarganQ = (o, { korinish = false } = {}) => {
  const s = [];
  if (nomToza(o.nom).trim()) s.push(Q.nom);
  if (rangToza(o.rang) !== ASL.rang) s.push(Q.rang);
  if (!korinish) { if (o.tezlik !== ASL.tezlik) s.push(Q.tezlik); if (o.sakrash !== ASL.sakrash) s.push(Q.sakrash); if (o.tanga !== ASL.tanga) s.push(Q.tanga); }
  return s.sort((a, b) => a - b);
};
// Kod oynasidagi matn — o'yinga beriladigan bilan bitta manba (oyinHtml bilan bir xil almashtirish; qatorlar soni o'zgarmaydi)
const kodMatni = (juftlar) => {
  const ru = __lang === 'ru';
  let h = (ru ? NAMUNA_OYIN_HTML_RU : NAMUNA_OYIN_HTML).replace(/\n$/, '');
  for (const [t0, k0] of juftlar) { const t = ru ? ruKod(t0) : t0; const k = ru ? ruKod(k0) : k0; const i = h.indexOf(t); if (i >= 0) h = h.slice(0, i) + k + h.slice(i + t.length); }
  return h;
};
// Sakrash balandligi — o'yinning o'z formulasi (116–117-qatorlar: har kadrda tezlikka tortishish qo'shiladi, joyga tezlik): eng baland nuqta, piksel
const sakrashBalandligi = (J, g = 0.7) => { let v = -J, y = 0, min = 0; for (let i = 0; i < 600; i++) { v += g; y += v; if (y < min) min = y; if (y >= 0) break; } return Math.round(-min); };
const BAL_ASL = sakrashBalandligi(ASL.sakrash);
const barobar = (J) => String(Math.round(sakrashBalandligi(J) / BAL_ASL * 10) / 10).replace('.', ',');
const medalOf = (s) => (s >= 150 ? { uz: 'Oltin medal', ru: 'Золотая медаль' } : s >= 80 ? { uz: 'Kumush medal', ru: 'Серебряная медаль' } : { uz: 'Bronza medal', ru: 'Бронзовая медаль' });

// Tanga belgisi — oddiy SVG, emoji emas (161-qonun)
const TangaSvg = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill={OYNA.tangaChiz} /><circle cx="12" cy="12" r="7.4" fill={OYNA.tanga} /><ellipse cx="9.6" cy="9.2" rx="2" ry="2.8" fill={OYNA.tangaYorug} /></svg>
);
// qolip-maket: oo-qayta ko-q s3-tab s5-tab s9-ch-b s11-q
// (D2: chizilgan maket bo'laklari — o'yin oynasidagi ↻, kod qatori, sozlama/tajriba yorlig'i, o'yin kartasidagi taxmin, kod qatori raqami; tugma darajasi emas)
// O'yin oynasi — brauzer oynasi: sarlavha qatori (uch nuqta, tanga belgisi, o'yin nomi, ↻), ichida 16:9 o'yin maydoni
const OyinOyna = ({ nom, bosh = false, onQayta, className = '', children }) => (
  <div className={'oo ' + className}>
    <div className="oo-bosh">
      <span className="oo-nuqta" aria-hidden="true"><i /><i /><i /></span>
      <span className="oo-tanga"><TangaSvg /></span>
      {bosh ? <span className="oo-joy">{nom}</span> : <b className="oo-nom">{nom}</b>}
      {onQayta && <button type="button" className="oo-qayta" onClick={onQayta} title={tr({ uz: 'Qaytadan ishga tushirish', ru: 'Запустить заново' })} aria-label={tr({ uz: 'Qaytadan ishga tushirish', ru: 'Запустить заново' })}>↻</button>}
    </div>
    <div className="oo-maydon">{children}</div>
  </div>
);
// O'yin — iframe (sandbox: allow-scripts). Ochko o'yinning o'z xabaridan (postMessage, 428-qator): faqat shu iframe'dan kelgani olinadi
function OyinKadr({ juftlar = [], demo = false, k = 0, onTugadi, title }) {
  const ref = useRef(null);
  const cb = useRef(onTugadi); cb.current = onTugadi;
  const kalit = JSON.stringify(juftlar);
  const html = useMemo(() => oyinHtml({ almashtir: juftlar, demo, til: __lang }), [kalit, demo]);
  useEffect(() => {
    const h = (e) => { const f = ref.current; if (!f || e.source !== f.contentWindow) return; const d = e.data; if (d && d.manba === 'tanga-ovchisi' && typeof d.score === 'number' && cb.current) cb.current(d.score); };
    window.addEventListener('message', h);
    return () => window.removeEventListener('message', h);
  }, []);
  return <iframe ref={ref} key={k} className="oo-iframe" title={title || tr({ uz: "O'yin", ru: 'Игра' })} srcDoc={html} sandbox="allow-scripts" scrolling="no" />;
}
// Rangli kod: KodAsos kodTokenlar → qator bo'laklari; rang kodi oldida kichik rang kvadratchasi (kod dasturlaridagidek)
const HEX = /#[0-9A-Fa-f]{6}\b/;
const tokEl = (toks) => toks.map((x, i) => {
  const el = x.c ? <span key={'t' + i} className={'ka-t-' + x.c}>{x.t}</span> : <React.Fragment key={'t' + i}>{x.t}</React.Fragment>;
  const m = x.c === 'str' ? HEX.exec(x.t) : null;
  return m ? <React.Fragment key={i}><i className="ko-sw" style={{ background: m[0] }} aria-hidden="true" />{el}</React.Fragment> : el;
});
// Kod oynasi — butun fayl, haqiqiy qator raqamlari; oraliq ichidagi qatorlar bosiladi (bosiladi), qolgani xira. joy — shu qatorga suriladi
function KodOyna({ kod, oraliq, bosiladi = false, togri = null, xato = null, ozgargan = [], yon = [], onQator, joy, qator = 9, fayl = 'tanga-ovchisi.html' }) {
  const qat = useMemo(() => kodTokenlar(kod), [kod]);
  const edRef = useRef(null);
  useEffect(() => {
    const ed = edRef.current; if (!ed || !joy) return;
    const row = ed.querySelector('[data-n="' + joy + '"]'); if (!row) return;
    const top = Math.max(0, row.offsetTop - 10);
    try { ed.scrollTo({ top, left: 0, behavior: kamaytir() ? 'auto' : 'smooth' }); } catch (_) { ed.scrollTop = top; ed.scrollLeft = 0; }
  }, [joy, kod]);
  const ozg = new Set(ozgargan), yn = new Set(yon);
  return (
    <div className="ko" style={{ '--ko-q': qator }}>
      <div className="ko-bosh"><span className="ko-nuqta" aria-hidden="true"><i /><i /><i /></span><span className="ko-fayl">{fayl}</span><span className="ko-son">{tr({ uz: `${qat.length} qator`, ru: `${qat.length} строк` })}</span></div>
      <div className="ko-ed" ref={edRef}>
        <div className="ko-ich">
          {qat.map((toks, i) => {
            const n = i + 1;
            const ich = !!oraliq && n >= oraliq[0] && n <= oraliq[1];
            const cls = ['ko-q', ich ? 'ich' : (oraliq ? 'tash' : ''), togri === n ? 'togri' : '', xato && xato.n === n ? 'xato' : '', ozg.has(n) ? 'ozg' : '', yn.has(n) ? 'yon' : ''].filter(Boolean).join(' ');
            const ichi = <><span className="ko-n">{n}</span><span className="ko-k">{tokEl(toks)}</span></>;
            const key = xato && xato.n === n ? n + '-' + xato.k : n;
            return bosiladi && ich
              ? <button key={key} type="button" data-n={n} className={cls + ' bos'} onMouseDown={(e) => e.preventDefault()} onClick={() => { if (edRef.current) edRef.current.scrollLeft = 0; if (onQator) onQator(n); }}>{ichi}</button>
              : <div key={key} data-n={n} className={cls}>{ichi}</div>;
          })}
        </div>
      </div>
    </div>
  );
}
// Balandlik o'lchagichi — asl va hozirgi sakrash, 360 pikselli o'yin maydoni chizig'i bilan (sonlar — sakrashBalandligi, o'yin formulasi)
const OL_SHKALA = 480;
function Olchagich({ hozir }) {
  const a = BAL_ASL, h = sakrashBalandligi(hozir);
  const pr = (v) => Math.min(100, (v / OL_SHKALA) * 100);
  return (
    <div className="ol" aria-label={tr({ uz: 'Sakrash balandligi', ru: 'Высота прыжка' })}>
      <div className="ol-r"><span className="ol-y">{tr({ uz: 'Asl', ru: 'Исходно' })}: <b>{a} {tr({ uz: 'piksel', ru: 'пикс.' })}</b></span><span className="ol-t"><i className="ol-b asl" style={{ width: pr(a) + '%' }} /><em className="ol-chiz" style={{ left: pr(360) + '%' }} /></span></div>
      <div className="ol-r"><span className="ol-y">{tr({ uz: 'Hozir', ru: 'Сейчас' })}: <b>{hozir === ASL.sakrash ? '…' : h + ' ' + tr({ uz: 'piksel', ru: 'пикс.' })}</b></span><span className="ol-t">
        <i className="ol-b hoz" style={{ width: (hozir === ASL.sakrash ? 0 : pr(Math.min(h, 360))) + '%' }} />
        {h > 360 && hozir !== ASL.sakrash && <i className="ol-b osh" style={{ left: pr(360) + '%', width: (pr(h) - pr(360)) + '%' }} />}
        <em className="ol-chiz" style={{ left: pr(360) + '%' }} /></span></div>
      <span className="ol-iz">{tr({ uz: "O'yin maydoni balandligi — 360 piksel", ru: 'Высота игрового поля — 360 пикселей' })}</span>
    </div>
  );
}
// Telefon maketi (DE-227): qora ramka, yon tugmalar, holat qatori (soat, kamera oroli, signal, batareya), brauzer manzili, ichida o'yin sahifasi (korish/oyin.html bilan bir xil)
const Telefon = ({ yotiq = false, nom, bosh = false, past, children }) => (
  <div className={'tel' + (yotiq ? ' yotiq' : '')}>
    <span className="tel-tug t1" aria-hidden="true" /><span className="tel-tug t2" aria-hidden="true" /><span className="tel-tug t3" aria-hidden="true" />
    <div className="tel-ekran">
      {!yotiq && <div className="tel-holat"><b>9:41</b><span className="tel-orol" aria-hidden="true" /><span className="tel-sig" aria-hidden="true"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg><svg viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.45" /><rect x="2.5" y="2.5" width="16" height="8" rx="2" /><rect x="24" y="4.5" width="2" height="4" rx="1" opacity="0.45" /></svg></span></div>}
      {yotiq && <span className="tel-orol yon" aria-hidden="true" />}
      <div className="tel-manzil"><svg viewBox="0 0 12 14" aria-hidden="true"><rect x="1" y="6" width="10" height="7.5" rx="2" /><path d="M3.5 6V4.3a2.5 2.5 0 0 1 5 0V6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>coddycamp-sinov.vercel.app</div>
      <div className="tel-sahifa">
        <div className="tel-nom">{bosh ? <span className="tel-nom-joy">{nom}</span> : nom}</div>
        <div className="tel-oyin">{children}</div>
        {past && <p className="tel-past">{past}</p>}
      </div>
    </div>
  </div>
);
// Qator sabablari — kod oynasida xato qator bosilganda (MD 2–3-ekran jadvallari; raqamlar o'yin faylidan)
const sozSabab = (n) => ({
  [Q.izoh]: tr({ uz: `${Q.izoh}-qator — izoh: kompyuter uni bajarmaydi, u odam uchun yozilgan.`, ru: `Строка ${Q.izoh} — комментарий: компьютер её не выполняет, она написана для человека.` }),
  [Q.ism]: tr({ uz: `${Q.ism}-qator — qahramon ismi: ekranning tepasida «ZIP» bo'lib chiqadi.`, ru: `Строка ${Q.ism} — имя героя: вверху экрана появится как «ZIP».` }),
  [Q.gravity]: tr({ uz: `${Q.gravity}-qator — tortishish: sakragan qahramonni yerga qaytaradi.`, ru: `Строка ${Q.gravity} — притяжение: возвращает прыгнувшего героя на землю.` }),
  [Q.sakrash]: tr({ uz: `${Q.sakrash}-qator — sakrash kuchi.`, ru: `Строка ${Q.sakrash} — сила прыжка.` }),
  [Q.tanga]: tr({ uz: `${Q.tanga}-qator — bitta tanga necha ochko berishi.`, ru: `Строка ${Q.tanga} — сколько очков даёт одна монета.` }),
  [Q.tezlik]: tr({ uz: `${Q.tezlik}-qator — o'yin boshidagi tezlik.`, ru: `Строка ${Q.tezlik} — скорость в начале игры.` }),
  [Q.jon]: tr({ uz: `${Q.jon}-qator — jonlar soni: tepadagi 3 ta qizil belgi.`, ru: `Строка ${Q.jon} — число жизней: 3 красных значка вверху.` }),
  [Q.izoh + 7]: tr({ uz: `${Q.izoh + 7}-qator — yer chizig'i: qahramon shu chiziqda turadi.`, ru: `Строка ${Q.izoh + 7} — линия земли: на ней стоит герой.` })
})[n] || '';
const nomSabab = (n) => {
  const d = n - Q.nom;
  if (d === -7) return tr({ uz: `${n}-qator — shart: o'yin bir marta o'ynalganmi. Bu qatorda yozuv yo'q.`, ru: `Строка ${n} — условие: сыграна ли игра хотя бы раз. Надписи в этой строке нет.` });
  if (d === -6) return tr({ uz: `${n}-qator — o'yin tugaganda chiqadigan «O'yin tugadi».`, ru: `Строка ${n} — надпись «Игра окончена» в конце игры.` });
  if (d === -5) return tr({ uz: `${n}-qator — ochko va rekord yozuvi.`, ru: `Строка ${n} — надпись очков и рекорда.` });
  if (d === -4 || d === -3) return tr({ uz: "Bu qator medal ostidagi sariq shaklni chizadi.", ru: 'Эта строка рисует жёлтую фигуру под медалью.' });
  if (d === -2) return tr({ uz: `${n}-qator — medal yozuvi.`, ru: `Строка ${n} — надпись медали.` });
  if (d === -1) return tr({ uz: `${n}-qator — «aks holda»: o'yin hali o'ynalmagan bo'lsa, pastdagi qatorlar ishlaydi.`, ru: `Строка ${n} — «иначе»: если игру ещё не играли, работают строки ниже.` });
  if (d === 1) return tr({ uz: `${n}-qator — tezlik, tanga va jon yozuvi.`, ru: `Строка ${n} — надпись скорости, монеты и жизней.` });
  if (d === 2) return tr({ uz: `${n}-qator — qahramon ismi: u ${Q.ism}-qatordan olinadi.`, ru: `Строка ${n} — имя героя: берётся из строки ${Q.ism}.` });
  if (d === 3) return tr({ uz: `${n}-qator — shartning oxiri.`, ru: `Строка ${n} — конец условия.` });
  return '';
};
const rangSabab = (n) => {
  const d = n - Q.rang;
  if (d === -3) return tr({ uz: `${n}-qator — oyoqlar rangi.`, ru: `Строка ${n} — цвет ног.` });
  if (d === -2 || d === -1) return tr({ uz: "Bu qator oyoqni chizadi; rangi tepadagi qatorda.", ru: 'Эта строка рисует ногу; цвет — в строке выше.' });
  if (d === 1) return tr({ uz: `${n}-qator — tanani chizadi; rangi tepadagi qatorda.`, ru: `Строка ${n} — рисует тело; цвет — в строке выше.` });
  if (d === 2) return tr({ uz: `${n}-qator — tananing tepasidagi och chiziq rangi.`, ru: `Строка ${n} — цвет светлой полосы сверху тела.` });
  if (d === 3) return tr({ uz: `${n}-qator — o'sha och chiziqni chizadi.`, ru: `Строка ${n} — рисует эту светлую полосу.` });
  if (d === 4) return tr({ uz: `${n}-qator — ko'zlar oqi.`, ru: `Строка ${n} — белки глаз.` });
  if (d === 5) return tr({ uz: `${n}-qator — ko'zlarni chizadi.`, ru: `Строка ${n} — рисует глаза.` });
  return '';
};

function RecapOverlay({ screenIdx, onClose }) {
  const rc = RECAPS[screenIdx];
  const [i, setI] = useState(0);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') setI(p => Math.min(p + 1, rc.cards.length - 1));
      else if (e.key === 'ArrowLeft') setI(p => Math.max(p - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, rc]);
  if (!rc) return null;
  const card = rc.cards[i];
  const last = i === rc.cards.length - 1;
  return (
    <div className="rc-overlay">
      <div className="rc-head">
        <span className="rc-tag">{tr({ uz: 'Qayta tushuntirish', ru: 'Повторное объяснение' })}</span>
        <span className="rc-title">{tr(rc.title)}</span>
        <button className="rc-x" onClick={onClose} aria-label={tr({ uz: 'Yopish', ru: 'Закрыть' })}>✕</button>
      </div>
      <div className="rc-card" key={i}>
        {card.ic && <div className="rc-ic">{card.ic}</div>}
        <h2 className="rc-h">{tr(card.h)}</h2>
        <p className="rc-body">{tr(card.body)}</p>
        {card.vis && <div className="rc-vis">{card.vis}</div>}
        {card.ask && <div className="rc-ask">{tr({ uz: 'Sinfga savol:', ru: 'Вопрос классу:' })} {tr(card.ask)}</div>}
      </div>
      <div className="rc-nav">
        <button className="rc-btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{tr({ uz: '← Oldingi', ru: '← Предыдущая' })}</button>
        <div className="rc-dots">{rc.cards.map((_, k) => <button key={k} className={`rc-dot ${k === i ? 'cur' : k < i ? 'fill' : ''}`} onClick={() => setI(k)} aria-label={`${k + 1}${tr({ uz: '-karta', ru: '-я карта' })}`} />)}</div>
        {last
          ? <button className="rc-btn done" onClick={onClose}>{tr({ uz: '✓ Tushunarli — davom etamiz', ru: '✓ Понятно — продолжаем' })}</button>
          : <button className="rc-btn" onClick={() => setI(i + 1)}>{tr({ uz: 'Keyingisi →', ru: 'Дальше →' })}</button>}
      </div>
    </div>
  );
}
// MENTOR (proyektor): jonli test statistikasi — «Natijani ochish»gacha ✅/❌ soni yashirin (Kahoot-reveal).
// Sanoq FAQAT bitta manbadan: picked === correctIdx (server-kalit bilan mos).
function MentorTestStats({ live, screenIdx, options, correctIdx, reveal, onReveal, onOpenRecap }) {
  const [data, setData] = useState({ players: null, rows: [] });
  useEffect(() => {
    let on = true, t = null;
    const tick = async () => {
      try {
        const [players, answers] = await Promise.all([livePlayers(live.pin), liveAnswers(live.pin, screenIdx)]);
        if (on) setData({ players, rows: answers });
      } catch {}
      if (on) t = setTimeout(tick, 3000);
    };
    tick();
    return () => { on = false; clearTimeout(t); };
  }, [live.pin, screenIdx]);
  if (data.players === null) return null;
  const total = data.players.length;
  const answered = data.rows.length;
  const ok = data.rows.filter(a => a.picked === correctIdx).length;
  const bad = answered - ok;
  const allIn = total > 0 && answered >= total;
  const struggling = answered >= 2 && bad > ok;
  const answeredIds = new Set(data.rows.map(r => r.player_id));
  const waiting = data.players.filter(p => !answeredIds.has(p.id));
  const maxN = Math.max(1, ...options.map((_, i) => data.rows.filter(a => a.picked === i).length));
  return (
    <div className="mstats fade-up">
      <div className="mstats-head">
        <span className="mstats-lbl">{tr({ uz: 'Jonli natija', ru: 'Живой результат' })}</span>
        <span className="mstats-n">{allIn ? tr({ uz: '✓ Hamma javob berdi', ru: '✓ Все ответили' }) : <>{tr({ uz: 'Javob berdi:', ru: 'Ответили:' })} <b>{answered}</b> / {total}</>}</span>
        {!reveal && onReveal && <button className={`mstats-reveal ${allIn ? 'ready' : ''}`} onClick={onReveal}>{tr({ uz: 'Natijani ochish', ru: 'Открыть результат' })}</button>}
      </div>
      <div className="mstats-prog"><span className={`mstats-prog-fill ${allIn ? 'full' : ''}`} style={{ width: `${total ? Math.round((answered / total) * 100) : 0}%` }} /></div>
      {reveal ? (
        <div className="mstats-big">
          <div className="mstats-chip okc"><span className="mstats-chip-n">{ok}</span><span className="mstats-chip-t">{tr({ uz: "to'g'ri", ru: 'верно' })}</span></div>
          <div className="mstats-chip badc"><span className="mstats-chip-n">{bad}</span><span className="mstats-chip-t">{tr({ uz: 'xato', ru: 'неверно' })}</span></div>
          <div className="mstats-chip waitc"><span className="mstats-chip-n">{total - answered}</span><span className="mstats-chip-t">{tr({ uz: 'kutilmoqda', ru: 'ожидаем' })}</span></div>
        </div>
      ) : (
        <div className="mstats-big">
          <div className="mstats-chip ansc"><span className="mstats-chip-n">{answered}</span><span className="mstats-chip-t">{tr({ uz: 'javob berdi', ru: 'ответили' })}</span></div>
          <div className="mstats-chip waitc"><span className="mstats-chip-n">{total - answered}</span><span className="mstats-chip-t">{tr({ uz: 'kutilmoqda', ru: 'ожидаем' })}</span></div>
        </div>
      )}
      {!reveal && answered > 0 && (
        <p className="mstats-hidden">{tr({ uz: "Kim nimani tanlagani va to'g'ri/xato soni yashirin — «Natijani ochish» bosilganda sizda ham, o'quvchilar ekranida ham birdan ochiladi.", ru: 'Кто что выбрал и число верных/неверных скрыто — при нажатии «Открыть результат» всё появится сразу и у вас, и на экранах учеников.' })}</p>
      )}
      {reveal && <div className="mstats-bars">
        {options.map((opt, i) => {
          const n = data.rows.filter(a => a.picked === i).length;
          const pct = answered ? Math.round((n / answered) * 100) : 0;
          const isC = reveal && i === correctIdx;
          const col = isC ? T.ok : MSTATS_COLORS[i % 4];
          return (
            <div key={i} className={`mstats-row ${reveal && !isC ? 'dimmed' : ''}`}>
              <span className="mstats-abc" style={{ background: col }}>{isC ? '✓' : String.fromCharCode(65 + i)}</span>
              <span className="mstats-track"><span className="mstats-fill" style={{ width: `${answered ? Math.round((n / maxN) * 100) : 0}%`, background: col }} /></span>
              <span className="mono mstats-count" style={isC ? { color: T.ok, fontWeight: 800 } : undefined}>{n > 0 ? `${n} ${tr({ uz: "o'quvchi", ru: 'уч.' })} · ${pct}%` : '—'}</span>
            </div>
          );
        })}
      </div>}
      {reveal && answered > 0 && (() => {
        const pct = Math.round((ok / answered) * 100);
        const level = answered < RECAP_MIN_ANSWERS ? 'few' : pct < RECAP_NEED_PCT ? 'need' : pct < RECAP_GOOD_PCT ? 'maybe' : 'good';
        return (
          <div className={`mstats-verdict ${level}`}>
            {level === 'need' && <>
              <p className="mstats-verdict-t">{tr({ uz: <>Faqat <b>{pct}%</b> to'g'ri — bu mavzu sinfga tushunarsiz qolgan. Davom etishdan oldin qisqa takrorlab oling.</>, ru: <>Только <b>{pct}%</b> верных — тема осталась непонятной классу. Перед продолжением коротко повторите.</> })}</p>
              {onOpenRecap && <button className="rc-open" onClick={onOpenRecap}>{tr({ uz: 'Qayta tushuntirish — ', ru: 'Объяснить заново — ' })}{tr(RECAPS[screenIdx]?.title)}</button>}
            </>}
            {level === 'maybe' && <>
              <p className="mstats-verdict-t">{tr({ uz: <><b>{pct}%</b> to'g'ri — yomon emas. Xohlasangiz, davom etishdan oldin qisqa takrorlab oling.</>, ru: <><b>{pct}%</b> верных — неплохо. При желании коротко повторите перед продолжением.</> })}</p>
              {onOpenRecap && <button className="rc-open soft" onClick={onOpenRecap}>{tr({ uz: 'Qisqa takrorlash', ru: 'Короткое повторение' })}</button>}
            </>}
            {level === 'good' && <p className="mstats-verdict-t">{tr({ uz: <><b>{pct}%</b> to'g'ri — sinf mavzuni o'zlashtirdi. Bemalol davom eting!</>, ru: <><b>{pct}%</b> верных — класс усвоил тему. Смело продолжайте!</> })}</p>}
            {level === 'few' && <p className="mstats-verdict-t">{tr({ uz: <>Javob berganlar kam ({answered} ta) — foiz bo'yicha xulosa chiqarish qiyin. O'zingiz baholang.</>, ru: <>Ответивших мало ({answered}) — по процентам судить трудно. Оцените сами.</> })}</p>}
          </div>
        );
      })()}
      {waiting.length > 0 && answered > 0 && (
        <div className="mstats-waitrow">
          <span className="mstats-wait-lbl">{tr({ uz: 'Kutilmoqda:', ru: 'Ожидаем:' })}</span>
          {waiting.slice(0, 8).map(p => <span key={p.id} className="mstats-wait-chip">{p.nickname}</span>)}
          {waiting.length > 8 && <span className="mstats-wait-chip more">+{waiting.length - 8}</span>}
        </div>
      )}
      {reveal && struggling && <p className="mstats-warn">{tr({ uz: "Ko'pchilik xato qildi — bu mavzu tushunarsiz bo'lgan ko'rinadi. Qayta tushuntiring.", ru: 'Большинство ошиблось — похоже, тема осталась непонятной. Объясните ещё раз.' })}</p>}
      {answered === 0 && <p className="mstats-wait">{tr({ uz: "O'quvchilar javoblari shu yerda jonli ko'rinadi…", ru: 'Ответы учеников появятся здесь в реальном времени…' })}</p>}
    </div>
  );
}

const QuestionScreen = ({ screen, idx, scope, eyebrow, question, questionText, options, correctIdx, explainCorrect, explainWrong, audioText, audioOk, audioWrong, storedAnswer, onAnswer, onNext, onPrev }) => {
  const _am = useContext(AchMissCtx);
  const fpPractice = !!(_am && _am.practice); // 151-qonun 6-band: «Qaytadan» mashq-o'tishi — hech qayerga yozilmaydi
  const audio = useAudio(audioText ? [{ id: `s${screen}_intro`, text: audioText, trigger: 'on_mount', waits_for: { type: 'option_picked' } }] : null);
  const gate = useContext(LiveGateCtx) || {};
  const live = gate.live;
  const oneShot = !!(live && live.mode === 'student'); // jonli dars: BITTA urinish — xato bo'lsa ham qotadi
  const isMentorLive = !!(live && live.mode === 'mentor');
  const mountTs = useRef(Date.now()); // tezlik: savol ochilgandan bosishgacha (teng ballda hal qiladi)
  const [picked, setPicked] = useState(storedAnswer?.lastPicked ?? storedAnswer?.picked ?? null);
  const [solved, setSolved] = useState(storedAnswer ? (storedAnswer.solved ?? (storedAnswer.picked === correctIdx)) : false);
  const firstCorrectRef = useRef(storedAnswer ? (storedAnswer.firstAttemptCorrect ?? storedAnswer.correct ?? null) : null);
  // MENTOR (proyektor): o'zi javob BERMAYDI — «Natijani ochish» bosilguncha to'g'ri javob sir saqlanadi.
  const [mReveal, setMReveal] = useState(() => !!(isMentorLive && storedAnswer));
  // 📖 Qayta tushuntirish (recap) — natija past chiqsa mentor ochadi; o'quvchi xato qilsa o'zi ham ochishi mumkin
  const [recapOpen, setRecapOpen] = useState(false);
  const hasRecap = !!RECAPS[screen];
  const doReveal = () => { setMReveal(true); if (live) live.mentorReveal(screen); if (storedAnswer === undefined) onAnswer(screen, { mentorRevealed: true }); };
  const liveRevealScreen = live ? live.revealScreen : -1;
  useEffect(() => { if (isMentorLive && liveRevealScreen === screen) setMReveal(true); }, [isMentorLive, liveRevealScreen, screen]);
  const pick = (i) => {
    if (solved || isMentorLive) return;
    const isCorrect = i === correctIdx;
    setPicked(i);
    if (firstCorrectRef.current === null) firstCorrectRef.current = isCorrect; // ball: 1-urinishni qotirib qo'yamiz
    if (oneShot) {
      // Jonli dars: javob darhol qotadi (to'g'ri ham, xato ham) va serverga yoziladi
      setSolved(true);
      onAnswer(screen, { stage: scope, screenIdx: screen, question: questionText, options: options.map(ou), correctIndex: correctIdx, correctAnswer: ou(options[correctIdx]), picked: i, studentAnswerIndex: i, studentAnswer: ou(options[i]), correct: isCorrect, firstAttemptCorrect: isCorrect, solved: true, lastPicked: i, elapsedMs: Date.now() - mountTs.current });
      if (!fpPractice) live.submitAnswer(screen, SCREEN_META[screen]?.id || `s${screen}`, i, isCorrect, Date.now() - mountTs.current);
    } else {
      if (isCorrect) setSolved(true);
      onAnswer(screen, { stage: scope, screenIdx: screen, question: questionText, options: options.map(ou), correctIndex: correctIdx, correctAnswer: ou(options[correctIdx]), picked: i, studentAnswerIndex: i, studentAnswer: ou(options[i]), correct: firstCorrectRef.current, firstAttemptCorrect: firstCorrectRef.current, solved: isCorrect, lastPicked: i });
    }
    // Har urinish tarixga (LMS analitika, 0005): ball emas, yozuv; modulsiz eski darsda recordAttempt yo'q
    if (live && live.recordAttempt && !fpPractice) live.recordAttempt(screen, SCREEN_META[screen]?.id || `s${screen}`, i, Date.now() - mountTs.current, { question: questionText, options: options.map(ou), picked: ou(options[i]), correct: ou(options[correctIdx]), lang: (typeof __lang !== 'undefined' && __lang === 'ru') ? 'ru' : 'uz' });
    if (audioText) { audio.triggerEvent('option_picked'); if (!audio.muted) setTimeout(() => { const e = getAudioEngine(); if (e && !audio.muted) e.pushOneOff(isCorrect ? (audioOk || "To'g'ri.") : (audioWrong || "Unchalik emas. Qaytadan urinib ko'ring.")); }, 300); }
  };
  const wrongLocked = oneShot && solved && picked !== correctIdx; // jonli darsda xato bosib qotgan
  // KAHOOT REVEAL: jonli darsda javob bosilgach to'g'ri/XATO ham sir — faqat «javob qabul qilindi».
  // Mentor «Natijani ochish»/keyingi sahifa/dars tugashi bilan hammada birdan ochiladi.
  // mentorMax (cur EMAS): sinf bu savoldan o'tib ketgan bo'lsa javob ochiq qoladi — mentor
  // orqaga qaytganda allaqachon ochilgan javob qayta yashirinmaydi (F-0726-02).
  const revealed = !oneShot || !!(live && (live.revealScreen === screen || (live.mentorMax ?? live.mentorScreen) > screen || live.status === 'ended' || !live.mentorAlive));
  const waiting = oneShot && solved && !revealed; // javob qotdi — natija mentordan kutilmoqda
  return (
    <Stage eyebrow={eyebrow} screen={screen} narrow audioState={audioText ? audio : undefined} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={isMentorLive ? !mReveal : !solved} label={isMentorLive ? (mReveal ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: 'Avval natijani oching', ru: 'Сначала откройте результат' })) : solved ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : (oneShot ? tr({ uz: 'Javob tanlang', ru: 'Выберите ответ' }) : tr({ uz: "To'g'ri javobni toping", ru: 'Найдите верный ответ' }))} onClick={onNext} /></>}>
      {/* D1/DE-203: ko'rinish — qolip QTest (texnik darslar standarti); mantiq (jonli ball, bitta urinish, mentor ochishi) — shu yerda */}
      <QTest
        savol={tr(question)}
        ogoh={oneShot && !solved && tr({ uz: "Jonli dars — bitta urinish, o'ylab bosing!", ru: 'Живой урок — одна попытка, подумайте перед нажатием!' })}
        variantlar={options.map(opt => fmtCode(tr(opt)))}
        ixcham={picked !== null}
        yopiq={solved || isMentorLive}
        onTanla={pick}
        holat={(i) => isMentorLive
          ? (mReveal ? (i === correctIdx ? 'ok' : 'xira') : undefined)
          : solved
            ? (waiting ? (i === picked ? 'kutish' : undefined) : i === correctIdx ? 'ok' : (wrongLocked && i === picked ? 'xato' : 'xira'))
            : (i === picked ? 'xato' : undefined)}
        javob={(isMentorLive ? mReveal : picked !== null) && (
          <QTestJavob key={`${picked}-${solved}-${waiting}`} tur={waiting ? 'kutish' : (isMentorLive || (solved && !wrongLocked)) ? 'ok' : 'qayta'}
            sarlavha={isMentorLive
              ? <>{tr({ uz: "✓ To'g'ri javob:", ru: '✓ Верный ответ:' })} {String.fromCharCode(65 + correctIdx)} — {fmtCode(tr(options[correctIdx]))}</>
              : waiting
                ? tr({ uz: 'Javobingiz qabul qilindi', ru: 'Ваш ответ принят' })
                : wrongLocked
                  ? <>{tr({ uz: "To'g'ri javob:", ru: 'Верный ответ:' })} {String.fromCharCode(65 + correctIdx)} — {fmtCode(tr(options[correctIdx]))}</>
                  : solved ? tr({ uz: "To'g'ri", ru: 'Верно' }) : tr({ uz: "Qaytadan urinib ko'ring", ru: 'Попробуйте ещё раз' })}>
            <p>{isMentorLive
              ? fmtCode(tr(explainCorrect))
              : waiting
                ? tr({ uz: "Hozir to'g'ri javobni bilib olasiz.", ru: 'Сейчас узнаете верный ответ.' })
                : wrongLocked
                  ? fmtCode(tr(explainWrong[picked] ?? explainWrong.default))
                  : solved ? fmtCode(tr(explainCorrect)) : fmtCode(tr(explainWrong[picked] ?? explainWrong.default))}</p>
            {/* Xato qilgan o'quvchi mavzuni qisqa kartalarda qayta ko'radi; jonli darsda — reveal'dan keyin */}
            {hasRecap && !isMentorLive && firstCorrectRef.current === false && (!oneShot || revealed) && (
              <button className="rc-open-mini" onClick={() => setRecapOpen(true)}>{tr({ uz: "Qisqa takrorlash — mavzuni yana bir ko'rish", ru: 'Короткое повторение — взглянуть на тему ещё раз' })}</button>
            )}
          </QTestJavob>
        )}
      >
        {isMentorLive && <MentorTestStats live={live} screenIdx={screen} options={options} correctIdx={correctIdx} reveal={mReveal} onReveal={doReveal} onOpenRecap={hasRecap ? () => setRecapOpen(true) : null} />}
        {recapOpen && hasRecap && <RecapOverlay screenIdx={screen} onClose={() => setRecapOpen(false)} />}
      </QTest>
    </Stage>
  );
};

// ===== MENTOR =====
const Mentor = ({ children }) => {
  const ctx = useContext(MentorCtx) || {};
  const enabled = !!ctx.enabled;
  const collapsed = enabled && ctx.collapsed;
  const expand = (e) => { e.stopPropagation(); if (ctx.setCollapsed) ctx.setCollapsed(false); };
  return (
    <div className={`mentor fade-up ${enabled ? 'mentor-mob' : ''} ${collapsed ? 'is-collapsed' : ''}`} onClick={collapsed ? expand : undefined} role={collapsed ? 'button' : undefined}>
      <div className="mentor-ava" aria-hidden="true">
        <img src={MENTOR_IMG} alt="" />
      </div>
      <div className="mentor-col">
        <span className="mentor-name">{tr({ uz: 'Mentor', ru: 'Ментор' })}{collapsed && <span className="mentor-cue"> · {tr({ uz: "ko'rsatmani ochish ▾", ru: 'открыть подсказку ▾' })}</span>}</span>
        <div className="mentor-msg body">{children}</div>
      </div>
    </div>
  );
};

const acc = (t) => <span className="italic" style={{ color: T.accent }}>{t}</span>;
const pk = (v) => tr({ uz: `${v} piksel`, ru: `${v} пикс.` });

// ===== SCREEN 0 — KIRISH (QKirish): o'yin darhol o'ynaladi; tanlov → kod oynasi (19–26-qatorlar, sozlamalar sariq ramkada) =====
const KIRISH_V = [
  { id: 1, t: { uz: "O'yin kodini boshidan qayta yozib chiqaman", ru: 'Перепишу код игры с нуля' } },
  { id: 2, t: { uz: "Kodda kerakli sonni topib, o'zgartiraman", ru: 'Найду в коде нужное число и изменю его' } },
  { id: 3, t: { uz: "Internetdan boshqa o'yin yuklab olaman", ru: 'Скачаю другую игру из интернета' } }
];
const KIRISH_J = {
  2: { uz: <><b>Aynan!</b> Kerakli son kod boshidagi sozlamalarda turibdi.</>, ru: <><b>Именно!</b> Нужное число стоит в настройках в начале кода.</> },
  1: { uz: <><b>Qiziq fikr!</b> Qayta yozish shart emas — bitta son yetadi.</>, ru: <><b>Интересная мысль!</b> Переписывать не нужно — хватит одного числа.</> },
  3: { uz: <><b>Qiziq fikr!</b> Yangi o'yin kerak emas — shu kodning o'zi yetadi.</>, ru: <><b>Интересная мысль!</b> Новая игра не нужна — хватит этого кода.</> }
};
const SOZ_YON = Array.from({ length: 7 }, (_, i) => Q.izoh + 1 + i);
const Screen0 = ({ screen, storedAnswer, onAnswer, onNext }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const [picked, setPicked] = useState(storedAnswer?.picked ?? null);
  const [k, setK] = useState(0);
  const kod = useMemo(() => kodMatni([]), []);
  const jRef = useRef(null);
  useEffect(() => { if (picked === null) return; const t = setTimeout(() => { const el = jRef.current; if (el && el.scrollIntoView) el.scrollIntoView({ behavior: kamaytir() ? 'auto' : 'smooth', block: 'nearest' }); }, 380); return () => clearTimeout(t); }, [picked]);
  const pick = (v) => { if (picked !== null) return; setPicked(v); onAnswer(screen, { stage: 'hook', screenIdx: screen, picked: v, correct: true }); };
  const tugadi = (ochko) => { if (ish.birinchi == null) yoz({ birinchi: ochko }); coin.qosh('s0-oyin'); };
  return (
    <Stage eyebrow={tr({ uz: 'Kirish', ru: 'Введение' })} screen={screen} scrollSignal={picked ? 1 : 0} navContent={<NavNext optionalLive disabled={picked === null} label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} />}>
      <QKirish zoom={Zoomable}
        sarlavha={tr({ uz: <>Bu o'yinni o'zgartirish uchun {acc('nima qilasiz?')}</>, ru: <>Что вы сделаете, {acc('чтобы изменить эту игру?')}</> })}
        mentor={<Mentor>{tr({ uz: "Avval o'ynab ko'ring: ekranni yoki bo'sh joy tugmasini bossangiz, qahramon sakraydi. Keyin javobni tanlang — o'yin kodi ochiladi.", ru: "Сначала сыграйте: нажмите на экран или пробел — герой прыгнет. Потом выберите ответ — откроется код игры." })}</Mentor>}
        maket={<div className="k0">
          <OyinOyna nom={tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' })} onQayta={() => setK(x => x + 1)}><OyinKadr k={k} onTugadi={tugadi} title={tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' })} /></OyinOyna>
          {ish.birinchi != null && <p className="oo-izoh fade-step">{tr({ uz: <>Birinchi natijangiz: <b>{ish.birinchi} ochko</b>. Musobaqada shu natijani yangisi bilan solishtirasiz.</>, ru: <>Ваш первый результат: <b>{ish.birinchi} очков</b>. На соревновании вы сравните его с новым.</> })}</p>}
        </div>}
        savol={tr({ uz: 'Qahramon balandroq sakrashi kerak. Nima qilasiz?', ru: 'Герой должен прыгать выше. Что вы сделаете?' })}
        variantlar={KIRISH_V.map(v => ({ id: v.id, t: tr(v.t) }))} tanlov={picked} onTanla={pick}
        javob={picked !== null && <div className="k0-j fade-step" ref={jRef}>
          <p className="hook-ack">{tr(KIRISH_J[picked])} {tr({ uz: "Bugun bu o'yin sizniki bo'ladi: nomi, rangi va qoidalari.", ru: "Сегодня эта игра станет вашей: название, цвет и правила." })}</p>
          <KodOyna kod={kod} oraliq={SOZ_ORALIQ} yon={SOZ_YON} joy={Q.izoh} qator={8} />
          <span className="ko-yorliq">{tr({ uz: `${SOZ_YON[0]}–${SOZ_YON[6]}-qatorlar — o'yin sozlamalari`, ru: `Строки ${SOZ_YON[0]}–${SOZ_YON[6]} — настройки игры` })}</span>
        </div>}
      />
    </Stage>
  );
};

// ===== SCREEN 1 — REJA (QReja): chapda dars oxiridagi natija — telefonda o'z o'yini (yotiq telefon), o'ngda 4 qadam =====
const REJA = [
  { t: { uz: "Sozlamalarni kodda toping va o'zgartiring", ru: "Найдите настройки в коде и измените их" }, teg: { uz: 'sozlama', ru: 'настройка' } },
  { t: { uz: "O'yinni ataylab buzib ko'ring", ru: "Нарочно сломайте игру" }, teg: { uz: "buzib ko'ramiz", ru: "ломаем" } },
  { t: { uz: "O'z o'yiningizda rekord qo'ying", ru: "Поставьте рекорд в своей игре" }, teg: { uz: 'Sinf doskasi', ru: 'Доска класса' } },
  { t: { uz: "O'yinni telefoningizga oling", ru: "Заберите игру на телефон" }, teg: { uz: 'QR kod', ru: 'QR-код' } }
];
const REJA_OYIN = [[RANG_TOP, RANG_TOP.replace(ASL.rang, '#2563EB')]];
const Screen1 = ({ screen, onNext, onPrev }) => (
  <Stage eyebrow={tr({ uz: 'Reja', ru: 'План' })} screen={screen} mentorStatic navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Boshlaymiz →', ru: 'Начинаем →' })} onClick={onNext} /></>}>
    <QReja zoom={Zoomable}
      sarlavha={tr({ uz: <>Bugun bu o'yinni {acc("o'zingizniki qilasiz")}</>, ru: <>Сегодня эта игра {acc('станет вашей')}</> })}
      mentor={<Mentor>{tr({ uz: "Dars oxirida o'yin telefoningizda ochiladi — o'zgartirgan har narsangiz bilan.", ru: "В конце урока игра откроется на вашем телефоне — со всем, что вы изменили." })}</Mentor>}
      chapYorliq={tr({ uz: 'Dars oxirida', ru: 'В конце урока' })}
      chap={<div className="r1">
        <Telefon yotiq bosh nom={tr({ uz: "O'yiningiz nomi", ru: "Название вашей игры" })}><OyinKadr juftlar={REJA_OYIN} demo title={tr({ uz: "Dars oxiridagi o'yin", ru: "Игра в конце урока" })} /></Telefon>
        <p className="r1-iz">{tr({ uz: 'Nomi, rangi va sozlamalari — sizniki', ru: 'Название, цвет и настройки — ваши' })}</p>
      </div>}
      ongYorliq={tr({ uz: 'Bugungi 4 qadam', ru: '4 шага на сегодня' })}
      qadamlar={REJA.map(r => ({ t: tr(r.t), teg: tr(r.teg) }))}
    />
  </Stage>
);

// ===== SCREEN 2 — BIRINCHI O'ZGARISH (QTushuncha): 1) sakrash qatorini topish → 2) son tanlash (15 · 18 · 26) → o'yin + balandlik o'lchagichi =====
const S2_SON = [15, 18, 26];
const s2Natija = (v) => {
  const b = sakrashBalandligi(v);
  if (v === 18) return { ok: true, n: tr({ uz: `Deyarli ikki barobar: ${BAL_ASL} → ${b} piksel.`, ru: `Почти в два раза: ${BAL_ASL} → ${b} пикселей.` }), s: tr({ uz: `Kompyuter sakrashni ${Q.sakrash}-qatordagi son bilan hisoblaydi: yangi son — yangi balandlik.`, ru: `Компьютер считает прыжок по числу в строке ${Q.sakrash}: новое число — новая высота.` }) };
  if (v === 26) return { ok: false, n: tr({ uz: `To'rt barobar: ${BAL_ASL} → ${b} piksel — qahramon ekrandan chiqib ketdi.`, ru: `В четыре раза: ${BAL_ASL} → ${b} пикселей — герой вылетел за экран.` }), s: tr({ uz: "Son ikki barobar bo'lsa, qahramon ikki barobar tez va ikki barobar uzoq ko'tariladi: 2 × 2 = 4. Kichikroq son tanlang.", ru: 'Если число в два раза больше, герой поднимается в два раза быстрее и в два раза дольше: 2 × 2 = 4. Выберите число поменьше.' }) };
  return { ok: false, n: tr({ uz: `Balandroq, lekin ikki barobar emas: ${BAL_ASL} → ${b} piksel.`, ru: `Выше, но не в два раза: ${BAL_ASL} → ${b} пикселей.` }), s: tr({ uz: 'Kattaroq son tanlang.', ru: 'Выберите число побольше.' }) };
};
const Screen2 = ({ screen, onNext, onPrev }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const s2 = ish.s2 || {};
  const topdi = !!s2.qator;
  const son = s2.son ?? null;
  const [xato, setXato] = useState(null);
  const [k, setK] = useState(0);
  const done = topdi && son === 18;
  const kod = useMemo(() => kodMatni(almashtirlar(ish.oyinim)), [ish.oyinim]);
  const bos = (n) => {
    if (topdi) return;
    if (n === Q.sakrash) { setXato(null); yoz({ s2: { ...s2, qator: true } }); }
    else setXato({ n, k: Date.now() });
  };
  const tanla = (v) => {
    yoz({ s2: { ...s2, son: v }, oyinim: { ...ish.oyinim, sakrash: v } });
    if (v === 18) coin.qosh('s2-sakrash');
  };
  const nat = son != null ? s2Natija(son) : null;
  return (
    <Stage eyebrow={tr({ uz: "Birinchi o'zgarish · sakrash", ru: "Первое изменение · прыжок" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!done} label={done ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: 'Qahramonni ikki barobar baland sakrating', ru: 'Пусть герой прыгает в два раза выше' })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false}
        sarlavha={tr({ uz: <>Qaysi son qahramonni {acc('ikki barobar baland sakratadi?')}</>, ru: <>Какое число заставит героя {acc('прыгать в два раза выше?')}</> })}
        mentor={<Mentor>{tr({ uz: `O'yin sozlamalari kodning ${SOZ_YON[0]}–${SOZ_YON[6]}-qatorlarida turibdi. Avval sakrash qatorini bosing, keyin yangi sonni tanlang — o'yin o'sha zahoti qayta boshlanadi.`, ru: `Настройки игры — в строках ${SOZ_YON[0]}–${SOZ_YON[6]} кода. Сначала нажмите строку прыжка, потом выберите новое число — игра сразу начнётся заново.` })}</Mentor>}
        harakat={<div className="kv">
          <p className={'kv-savol' + (topdi ? ' ok' : '')}><span className="kv-n">1</span>{tr({ uz: 'Qaysi qator qahramonni sakratadi?', ru: 'Какая строка заставляет героя прыгать?' })}</p>
          <KodOyna kod={kod} oraliq={SOZ_ORALIQ} bosiladi={!topdi} togri={topdi ? Q.sakrash : null} xato={xato} ozgargan={son != null && son !== ASL.sakrash ? [Q.sakrash] : []} onQator={bos} joy={Q.izoh} qator={8} />
          {xato && !topdi && <p className="kv-sabab err" role="status">{sozSabab(xato.n)} {tr({ uz: 'Boshqa qatorni bosing.', ru: 'Нажмите другую строку.' })}</p>}
          {topdi && <p className="kv-sabab ok fade-step" role="status">{fmtCode(tr({ uz: `${Q.sakrash}-qator — sakrash kuchi: \`jumpPower\`. Son qancha katta bo'lsa, qahramon shuncha baland sakraydi.`, ru: `Строка ${Q.sakrash} — сила прыжка: \`jumpPower\`. Чем больше число, тем выше прыгает герой.` }))}</p>}
          {topdi && <div className="kv-2 fade-step">
            <p className="kv-savol"><span className="kv-n">2</span>{tr({ uz: `${ASL.sakrash} o'rniga qaysi son qahramonni ikki barobar baland sakratadi?`, ru: `Какое число вместо ${ASL.sakrash} заставит героя прыгать в два раза выше?` })}</p>
            <div className="kv-son">{S2_SON.map(v => <QChip key={v} holat={son === v ? (v === 18 ? 'ok' : 'on') : undefined} onClick={() => tanla(v)}>{v}</QChip>)}</div>
            {nat && <div className={'kv-nat ' + (nat.ok ? 'ok' : '')} role="status"><b>{nat.n}</b><span>{nat.s}</span></div>}
          </div>}
        </div>}
        vizual={<div className="kv-oyin">
          <OyinOyna nom={tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' })} onQayta={() => setK(x => x + 1)}><OyinKadr k={k} demo juftlar={almashtirlar(ish.oyinim)} /></OyinOyna>
          <Olchagich hozir={son ?? ASL.sakrash} />
        </div>}
        xulosa={done && tr({ uz: "Kod — kompyuter bajaradigan buyruqlar. Bitta son o'zgardi — kompyuter o'yinni yangi son bilan o'ynadi.", ru: "Код — это команды, которые выполняет компьютер. Изменилось одно число — компьютер сыграл с новым числом." })}
      />
    </Stage>
  );
};

// ===== SCREEN 3 — SOZLAMALAR OVCHISI (QTushuncha): 5 karta — qatorni kodda topish → qiymatni tanlash; o'yin hamma sozlamalar bilan =====
const RANGLAR = [
  { h: '#FF7A1A', n: { uz: "to'q sariq", ru: "оранжевый" } }, { h: '#2563EB', n: { uz: "ko'k", ru: "синий" } }, { h: '#7C3AED', n: { uz: 'binafsha', ru: 'фиолетовый' } },
  { h: '#DC2626', n: { uz: 'qizil', ru: 'красный' } }, { h: '#EC4899', n: { uz: 'pushti', ru: 'розовый' } }, { h: '#0D9488', n: { uz: 'firuza', ru: 'бирюзовый' } }
];
const rangNomi = (h) => { const r = RANGLAR.find(x => x.h === rangToza(h)); return r ? tr(r.n) : null; };
const KARTALAR = [
  { k: 'nom', nom: { uz: "O'yin nomi", ru: "Название игры" }, oraliq: [Q.nom - 7, Q.nom + 3], togri: Q.nom, savol: { uz: "O'yin nomi kodning qaysi qatorida?", ru: "В какой строке кода название игры?" }, sabab: nomSabab,
    topdi: tr({ uz: `${Q.nom}-qator — boshlash kartochkasining sarlavhasi. Qo'shtirnoq ichidagi matn ekranga chiqadi.`, ru: `Строка ${Q.nom} — заголовок стартовой карточки. Текст в кавычках выводится на экран.` }) },
  { k: 'rang', nom: { uz: 'Qahramon rangi', ru: 'Цвет героя' }, oraliq: [Q.rang - 3, Q.rang + 5], togri: Q.rang, savol: { uz: "Qahramon tanasi qaysi qatorda bo'yaladi?", ru: "В какой строке красится тело героя?" }, yoriq: { uz: 'Rang kodi oldidagi kvadratchaga qarang.', ru: 'Смотрите на квадратик перед кодом цвета.' }, sabab: rangSabab,
    topdi: tr({ uz: `${Q.rang}-qator — qahramon tanasining rangi: \`#FF7A1A\` — to'q sariq.`, ru: `Строка ${Q.rang} — цвет тела героя: \`#FF7A1A\` — оранжевый.` }) },
  { k: 'tezlik', nom: { uz: 'Tezlik', ru: 'Скорость' }, oraliq: SOZ_ORALIQ, togri: Q.tezlik, savol: { uz: "O'yin boshidagi tezlik qaysi qatorda?", ru: "В какой строке скорость в начале игры?" }, sabab: sozSabab,
    topdi: tr({ uz: `${Q.tezlik}-qator — o'yin boshidagi tezlik: toshlar va tangalar har kadrda (soniyasiga 60 marta) shuncha piksel suriladi.`, ru: `Строка ${Q.tezlik} — скорость в начале игры: камни и монеты каждый кадр (60 раз в секунду) сдвигаются на столько пикселей.` }), sonlar: [2, 4, 6, 8] },
  { k: 'sakrash', nom: { uz: 'Sakrash', ru: 'Прыжок' }, oraliq: SOZ_ORALIQ, togri: Q.sakrash, savol: { uz: 'Qaysi qator qahramonni sakratadi?', ru: 'Какая строка заставляет героя прыгать?' }, sabab: sozSabab,
    topdi: tr({ uz: `${Q.sakrash}-qator — sakrash kuchi: \`jumpPower\`. Son qancha katta bo'lsa, qahramon shuncha baland sakraydi.`, ru: `Строка ${Q.sakrash} — сила прыжка: \`jumpPower\`. Чем больше число, тем выше прыгает герой.` }), sonlar: [9, 13, 15, 18, 20] },
  { k: 'tanga', nom: { uz: 'Tanga qiymati', ru: 'Цена монеты' }, oraliq: SOZ_ORALIQ, togri: Q.tanga, savol: { uz: 'Bitta tanga necha ochko berishi qaysi qatorda?', ru: 'В какой строке — сколько очков даёт одна монета?' }, sabab: sozSabab,
    topdi: tr({ uz: `${Q.tanga}-qator — bitta tanga necha ochko berishi.`, ru: `Строка ${Q.tanga} — сколько очков даёт одна монета.` }), sonlar: [1, 10, 25, 50, 100] }
];
const kartaBajarildi = (k, ish) => {
  const o = ish.oyinim;
  if (k === 'nom') { const n = nomToza(o.nom).trim(); return !!n && n !== ASL_NOM; }
  if (k === 'rang') return rangToza(o.rang) !== ASL.rang;
  if (k === 'sakrash') return (ish.s2 && ish.s2.qator && ish.s2.son === 18) || o.sakrash !== ASL.sakrash;
  return o[k] !== ASL[k];
};
const sonSabab = (k, v) => {
  if (k === 'tezlik') return v === 2 ? tr({ uz: "Asl tezlikning yarmi: toshlar sekin keladi.", ru: 'Половина исходной скорости: камни идут медленно.' }) : v === 6 ? tr({ uz: 'Bir yarim barobar tez.', ru: 'В полтора раза быстрее.' }) : v === 8 ? tr({ uz: 'Ikki barobar tez: sakrashga ulgurish qiyinlashadi.', ru: 'В два раза быстрее: успеть прыгнуть труднее.' }) : tr({ uz: 'Asl tezlik.', ru: 'Исходная скорость.' });
  if (k === 'sakrash') {
    const b = sakrashBalandligi(v);
    if (v === 13) return tr({ uz: `Asl sakrash: ${b} piksel.`, ru: `Исходный прыжок: ${b} пикселей.` });
    if (v === 9) return tr({ uz: `Pastroq: ${BAL_ASL} → ${b} piksel. Toshdan faqat juda aniq paytda sakrasangiz o'tasiz.`, ru: `Ниже: ${BAL_ASL} → ${b} пикселей. Камень перепрыгнете, только если прыгнете очень точно.` });
    if (v === 18) return tr({ uz: `Deyarli ikki barobar: ${BAL_ASL} → ${b} piksel.`, ru: `Почти в два раза: ${BAL_ASL} → ${b} пикселей.` });
    if (v === 20) return tr({ uz: `${barobar(v)} barobar: ${BAL_ASL} → ${b} piksel — qahramon ekranning tepasidan biroz chiqadi.`, ru: `В ${barobar(v)} раза: ${BAL_ASL} → ${b} пикселей — герой немного выходит за верх экрана.` });
    return tr({ uz: `${barobar(v)} barobar: ${BAL_ASL} → ${b} piksel.`, ru: `В ${barobar(v)} раза: ${BAL_ASL} → ${b} пикселей.` });
  }
  if (k === 'tanga') return v === 1 ? tr({ uz: "Har tanga +1: ochko sekin o'sadi.", ru: 'Каждая монета +1: очки растут медленно.' }) : v === 10 ? tr({ uz: 'Asl qiymat: har tanga +10.', ru: 'Исходное значение: каждая монета +10.' }) : tr({ uz: `Har tanga +${v}.`, ru: `Каждая монета +${v}.` });
  return '';
};
function NomMaydon({ qiymat, onQiymat }) {
  const [v, setV] = useState(qiymat || '');
  const [xab, setXab] = useState(null);
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);
  const ozgar = (e) => {
    const asl = e.target.value;
    const toza = nomToza(asl);
    if (asl.includes('"')) setXab(tr({ uz: "\" belgisi matnni kodda yopib qo'yadi va o'yin ishlamay qoladi — u olib tashlandi.", ru: "Знак \" закрывает текст в коде, и игра перестаёт работать — он убран." }));
    else if (/[\\<>]/.test(asl)) setXab(tr({ uz: '\\, < va > belgilari nomga yozilmaydi.', ru: 'Знаки \\, < и > в название не пишутся.' }));
    else setXab(toza.trim() ? null : tr({ uz: "Nom bo'sh — o'yiningiz nomini yozing.", ru: "Название пустое — напишите название своей игры." }));
    setV(toza);
    clearTimeout(t.current);
    t.current = setTimeout(() => onQiymat(toza), 600);
  };
  return (
    <div className="nm">
      <label className="nm-k"><span className="q-yorliq">{tr({ uz: 'Yangi nom', ru: 'Новое название' })}</span>
        <span className="nm-q"><input className="nm-inp" type="text" value={v} maxLength={18} onChange={ozgar} placeholder={tr({ uz: 'Mushuk sakraydi', ru: 'Кот прыгает' })} spellCheck={false} autoComplete="off" /><em>{v.length} / 18</em></span>
      </label>
      {xab && <p className="kv-sabab err" role="status">{xab}</p>}
    </div>
  );
}
const Screen3 = ({ screen, onNext, onPrev }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const s3 = ish.s3 || {};
  const topildi = { ...(s3.topildi || {}), ...(ish.s2 && ish.s2.qator ? { sakrash: true } : {}) };
  const [aktiv, setAktiv] = useState(s3.karta || 'nom');
  const [xato, setXato] = useState(null);
  const [k, setK] = useState(0);
  const [sabab, setSabab] = useState(null);
  const K = KARTALAR.find(x => x.k === aktiv);
  const o = ish.oyinim;
  const kod = useMemo(() => kodMatni(almashtirlar(o)), [o]);
  const nBajar = KARTALAR.filter(x => kartaBajarildi(x.k, ish)).length;
  const ozgN = ozgarganQ(o).length;
  const tanlaKarta = (kk) => { setAktiv(kk); setXato(null); setSabab(null); yoz({ s3: { ...s3, karta: kk } }); };
  const bos = (n) => {
    if (topildi[K.k]) return;
    if (n === K.togri) { setXato(null); yoz({ s3: { ...s3, topildi: { ...(s3.topildi || {}), [K.k]: true } } }); }
    else setXato({ n, k: Date.now() });
  };
  const qiymat = (kk, v, matn) => {
    const yangi = { ...o, [kk]: v };
    yoz({ oyinim: yangi });
    setSabab(matn);
    const coinId = { nom: 's3-nom', rang: 's3-rang', tezlik: 's3-tezlik', tanga: 's3-tanga' }[kk];
    if (kk === 'sakrash' && v === 18) coin.qosh('s2-sakrash');
    if (coinId && kartaBajarildi(kk, { ...ish, oyinim: yangi })) coin.qosh(coinId);
  };
  const qiymatKor = (kk) => {
    if (kk === 'nom') { const n = nomToza(o.nom).trim(); return n || '—'; }
    if (kk === 'rang') return <><i className="s3-sw" style={{ background: rangToza(o.rang) }} />{rangNomi(o.rang) || rangToza(o.rang)}</>;
    return String(o[kk]);
  };
  const rangMatn = (h) => {
    const r = rangToza(h);
    if (r === ASL.rang) return tr({ uz: "Asl rang — to'q sariq.", ru: 'Исходный цвет — оранжевый.' });
    const nm = rangNomi(r);
    return (nm ? tr({ uz: `\`${r}\` — ${nm} rangning kodi.`, ru: `\`${r}\` — код цвета «${nm}».` }) : tr({ uz: `\`${r}\` — siz tanlagan rangning kodi.`, ru: `\`${r}\` — код выбранного вами цвета.` })) + tr({ uz: ` Tepadagi och chiziq va oyoqlar to'q sariq qoldi — ular ${Q.rang + 2} va ${Q.rang - 3}-qatorlarda.`, ru: ` Светлая полоса сверху и ноги остались оранжевыми — они в строках ${Q.rang + 2} и ${Q.rang - 3}.` });
  };
  return (
    <Stage eyebrow={tr({ uz: 'Sozlamalar ovchisi', ru: 'Охотник за настройками' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={nBajar < 5} label={nBajar >= 5 ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Sozlamalarni o'zgartiring (${nBajar}/5)`, ru: `Измените настройки (${nBajar}/5)` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false}
        sarlavha={tr({ uz: <>O'yinning 5 sozlamasini {acc("kodda toping va o'zgartiring")}</>, ru: <>Найдите 5 настроек игры {acc('в коде и измените их')}</> })}
        mentor={<Mentor>{tr({ uz: "Har sozlamaning qatorini kodda o'zingiz toping. Nom va rang kodning pastki qismida — o'yinni chizadigan qatorlarda.", ru: "Сами найдите в коде строку каждой настройки. Название и цвет — внизу кода, в строках, которые рисуют игру." })}</Mentor>}
        bashorat={<div className="s3-tablar">
          <span className="s3-holat">{tr({ uz: <>Sozlamalar: <b>{nBajar} / 5</b></>, ru: <>Настройки: <b>{nBajar} / 5</b></> })}</span>
          <div className="s3-tr" role="tablist">{KARTALAR.map(x => {
            const b = kartaBajarildi(x.k, ish);
            return (
              <button key={x.k} type="button" role="tab" aria-selected={aktiv === x.k} className={'s3-tab' + (aktiv === x.k ? ' on' : '') + (b ? ' ok' : '')} onClick={() => tanlaKarta(x.k)}>
                <span className="s3-tab-n">{tr(x.nom)}</span>
                <span className="s3-tab-q">{b ? qiymatKor(x.k) : (topildi[x.k] ? qiymatKor(x.k) : '…')}</span>
                <i className="s3-tab-h" aria-hidden="true">{b ? '✓' : ''}</i>
              </button>
            );
          })}</div>
        </div>}
        harakat={<div className="kv" key={K.k}>
          <p className={'kv-savol' + (topildi[K.k] ? ' ok' : '')}><span className="kv-n">{KARTALAR.indexOf(K) + 1}</span>{tr(K.savol)}</p>
          {K.yoriq && !topildi[K.k] && <p className="kv-yoriq">{tr(K.yoriq)}</p>}
          <KodOyna kod={kod} oraliq={K.oraliq} bosiladi={!topildi[K.k]} togri={topildi[K.k] ? K.togri : null} xato={xato} ozgargan={ozgarganQ(o)} onQator={bos} joy={K.oraliq[0]} qator={9} />
          {xato && !topildi[K.k] && <p className="kv-sabab err" role="status">{K.sabab(xato.n)} {tr({ uz: 'Boshqa qatorni bosing.', ru: 'Нажмите другую строку.' })}</p>}
          {topildi[K.k] && <p className="kv-sabab ok" role="status">{fmtCode(K.topdi)}</p>}
          {topildi[K.k] && K.k === 'nom' && <NomMaydon qiymat={o.nom} onQiymat={(v) => qiymat('nom', v, null)} />}
          {topildi[K.k] && K.k === 'rang' && <div className="s3-ranglar">
            {RANGLAR.map(r => <QChip key={r.h} holat={rangToza(o.rang) === r.h ? 'on' : undefined} className="s3-rang" onClick={() => qiymat('rang', r.h, rangMatn(r.h))}><i style={{ background: r.h }} />{tr(r.n)}</QChip>)}
            <label className="s3-boshqa q-chip"><input type="color" value={rangToza(o.rang).toLowerCase()} onChange={(e) => qiymat('rang', e.target.value.toUpperCase(), rangMatn(e.target.value))} />{tr({ uz: 'Boshqa rang', ru: 'Другой цвет' })}</label>
          </div>}
          {topildi[K.k] && K.sonlar && <div className="kv-son">{K.sonlar.map(v => <QChip key={v} holat={o[K.k] === v ? 'on' : undefined} onClick={() => qiymat(K.k, v, sonSabab(K.k, v))}>{v}</QChip>)}</div>}
          {topildi[K.k] && sabab && <p className="kv-nat-q fade-step" role="status">{fmtCode(sabab)}{K.k === 'tanga' && o.tanga > 10 && <span className="kv-nat-2">{tr({ uz: `Har 50 ochkoda o'yin tezlashadi (${Q.tezlash - 2}-qator) — tanga qimmat bo'lsa, o'yin ham tezroq qiyinlashadi.`, ru: `Каждые 50 очков игра ускоряется (строка ${Q.tezlash - 2}) — если монета дорогая, игра и усложняется быстрее.` })}</span>}</p>}
        </div>}
        vizual={<div className="kv-oyin">
          <OyinOyna nom={nomToza(o.nom).trim() || tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' })} onQayta={() => setK(x => x + 1)}><OyinKadr k={k} demo={K.k !== 'nom'} juftlar={almashtirlar(o)} /></OyinOyna>
          {K.k === 'sakrash' && topildi.sakrash && <Olchagich hozir={o.sakrash} />}
          {K.k === 'nom' && <p className="oo-izoh">{tr({ uz: "Nom boshlash kartochkasida chiqadi — o'yin shu kartochkada to'xtab turadi.", ru: "Название появляется на стартовой карточке — игра ждёт на этой карточке." })}</p>}
        </div>}
        xulosa={nBajar >= 5 && tr({ uz: `Har sozlama — kodda bitta qator. Siz ${ozgN} ta qiymatni almashtirdingiz, qolgan ${OYIN_JAMI - ozgN} qator o'zgarmadi.`, ru: `Каждая настройка — одна строка в коде. Вы заменили значений: ${ozgN}, остальные ${OYIN_JAMI - ozgN} строк не изменились.` })}
      />
    </Stage>
  );
};

// ===== SCREEN 4 — 1-SAVOL (QuestionScreen → QTest; INLINE_KEYS.s4 = 2) =====
const Screen4 = (props) => (
  <QuestionScreen {...props} scope="module-mikro" eyebrow={tr({ uz: '1-savol', ru: 'Вопрос 1' })}
    questionText={tr({ uz: "Qaysi qatordagi son o'yinni boshidanoq tezroq qiladi?", ru: 'Число в какой строке делает игру быстрее с самого начала?' })}
    question={tr({ uz: <><p className="eyebrow" style={{ color: T.accent }}>To'g'ri javobni tanlang</p><h2 className="title h-ask" style={{ marginTop: 8 }}>Qaysi qatordagi son o'yinni {acc('boshidanoq tezroq qiladi?')}</h2></>, ru: <><p className="eyebrow" style={{ color: T.accent }}>Выберите правильный ответ</p><h2 className="title h-ask" style={{ marginTop: 8 }}>Число в какой строке делает игру {acc('быстрее с самого начала?')}</h2></> })}
    options={[{ uz: '`const gravity = 0.7;`', ru: '`const gravity = 0.7;`' }, { uz: '`speed = speed + 0.5;`', ru: '`speed = speed + 0.5;`' }, { uz: '`const startSpeed = 4;`', ru: '`const startSpeed = 4;`' }, { uz: '`const jumpPower = 13;`', ru: '`const jumpPower = 13;`' }]}
    correctIdx={INLINE_KEYS.s4}
    explainCorrect={{ uz: `\`startSpeed\` — o'yin boshidagi tezlik: kodda u ${Q.tezlik}-qatorda turibdi.`, ru: `\`startSpeed\` — скорость в начале игры: в коде она в строке ${Q.tezlik}.` }}
    explainWrong={{ 0: { uz: '`gravity` — tortishish: qahramonni yerga qaytaradi.', ru: '`gravity` — притяжение: возвращает героя на землю.' }, 1: { uz: "Bu qator o'yinni har 50 ochkoda tezlashtiradi, boshida emas.", ru: "Эта строка ускоряет игру каждые 50 очков, а не в начале." }, 3: { uz: '`jumpPower` — sakrash kuchi, tezlik emas.', ru: '`jumpPower` — сила прыжка, а не скорость.' }, default: { uz: "Qaytadan o'ylab ko'ring.", ru: "Подумайте ещё раз." } }}
  />
);

// ===== SCREEN 5 — BUZIB KO'RAMIZ (QTushuncha): 4 tajriba — taxmin → o'yin o'sha qator bilan ishga tushadi → «Taxminingiz · Haqiqatda» + sabab =====
// Oqibatlar o'yinning haqiqiy kodini bajarib tekshirildi (MD A-8; sinov: vositalar/dars02)
const HERO_QATOR = OYIN_QATOR[Q.hero - 1].trim();
const BUZISH = [
  { k: 'gravity', coin: 's5-gravity', nom: { uz: 'Tortishish 0', ru: 'Притяжение 0' }, q: Q.gravity, eski: 'const gravity = 0.7;', yangi: 'const gravity = 0;',
    savol: { uz: 'Tortishish 0 bo\'lsa, sakragan qahramon nima qiladi?', ru: 'Что сделает прыгнувший герой, если притяжение 0?' }, togri: 'a',
    v: [{ k: 'a', t: { uz: 'Osmonga uchib ketadi, qaytib tushmaydi', ru: 'Улетит в небо и не вернётся' } }, { k: 'b', t: { uz: 'Joyidan qimirlamaydi, umuman sakramaydi', ru: 'Не сдвинется, вообще не прыгнет' } }, { k: 'c', t: { uz: "Oydagidek sekin, asta-sekin qo'nadi", ru: "Медленно опустится, как на Луне" } }],
    haqiqat: { uz: "Qahramon osmonga uchib ketdi va qaytmadi. O'yin tugamaydi ham: toshlar unga yetmaydi.", ru: "Герой улетел в небо и не вернулся. Игра даже не заканчивается: камни до него не достают." },
    sabab: { uz: `${Q.gravQosh}-qator har kadrda tezlikka tortishishni qo'shadi. Tortishish 0 — tezlik o'zgarmaydi, qahramon to'xtamay ko'tarilaveradi.`, ru: `Строка ${Q.gravQosh} каждый кадр прибавляет к скорости притяжение. Притяжение 0 — скорость не меняется, герой поднимается без остановки.` } },
  { k: 'tezlik', coin: 's5-tezlik', nom: { uz: 'Minus tezlik', ru: 'Минус скорость' }, q: Q.tezlik, eski: 'const startSpeed = 4;', yangi: 'const startSpeed = -4;',
    savol: { uz: "Tezlik minus 4 bo'lsa, o'yinda nima bo'ladi?", ru: "Что будет в игре, если скорость минус 4?" }, togri: 'b',
    v: [{ k: 'a', t: { uz: 'Qahramon ikki barobar tez yugura boshlaydi', ru: 'Герой побежит в два раза быстрее' } }, { k: 'b', t: { uz: "O'yin olami teskari tomonga suriladi", ru: "Мир игры поедет в обратную сторону" } }, { k: 'c', t: { uz: "Kompyuter xato beradi, o'yin to'xtaydi", ru: "Компьютер выдаст ошибку, игра остановится" } }],
    haqiqat: { uz: 'Yer va tepaliklar teskari suriladi — qahramon orqaga yugurayotgandek. Tosh ham, tanga ham kelmaydi.', ru: 'Земля и холмы едут назад — будто герой бежит задом. Не приходят ни камни, ни монеты.' },
    sabab: { uz: `${Q.tangaSur} va ${Q.toshSur}-qatorlar narsalarni har kadrda tezlikka teng masofaga suradi: x − (−4) = x + 4. Minus son — teskari yo'nalish.`, ru: `Строки ${Q.tangaSur} и ${Q.toshSur} каждый кадр сдвигают предметы на расстояние, равное скорости: x − (−4) = x + 4. Минус — обратное направление.` } },
  { k: 'katta', coin: 's5-katta', nom: { uz: 'Ulkan qahramon', ru: 'Огромный герой' }, q: Q.hero, eski: HERO_QATOR, yangi: HERO_QATOR.replace('size: 36', 'size: 150'), top: 'const hero = { x: 70, y: 260, size: 36,', kod: 'const hero = { x: 70, y: 260, size: 150,',
    savol: { uz: "Qahramon 150 kattalikda bo'lsa, nima bo'ladi?", ru: "Что будет, если размер героя 150?" }, togri: 'c',
    v: [{ k: 'a', t: { uz: "Ekranga sig'maydi, o'yin ochilmaydi", ru: "Не влезет в экран, игра не откроется" } }, { k: 'b', t: { uz: "Faqat kattalashadi, qolgani o'zgarmaydi", ru: "Только вырастет, остальное не изменится" } }, { k: 'c', t: { uz: "Hamma tangani oladi, toshdan o'tolmaydi", ru: "Соберёт все монеты, но не перепрыгнет камень" } }],
    haqiqat: { uz: "Ulkan qahramon hamma tangani oldi, lekin toshdan o'ta olmadi — o'yin 7 soniyada tugadi.", ru: "Огромный герой собрал все монеты, но не перепрыгнул камень — игра закончилась за 7 секунд." },
    sabab: { uz: "Sakrash kuchi o'sha-o'sha 13, qahramon esa 4 barobardan keng: havoda turganida toshning ustidan o'tib ulgurmaydi.", ru: "Сила прыжка всё та же — 13, а герой шире в 4 раза: пока он в воздухе, он не успевает перелететь камень." } },
  { k: 'jon', coin: 's5-jon', nom: { uz: 'Yuz jon', ru: 'Сто жизней' }, q: Q.jon, eski: 'const startLives = 3;', yangi: 'const startLives = 100;',
    savol: { uz: "Jon 100 ta bo'lsa, o'yin tepasida nima bo'ladi?", ru: "Что будет вверху игры, если жизней 100?" }, togri: 'b',
    v: [{ k: 'a', t: { uz: 'Tepada faqat «100» degan son chiqadi', ru: 'Вверху появится только число «100»' } }, { k: 'b', t: { uz: 'Jon belgilari tepani to\'ldirib, ochkoni yopadi', ru: 'Значки жизней заполнят верх и закроют очки' } }, { k: 'c', t: { uz: "Hech narsa o'zgarmaydi, uchta belgi qoladi", ru: "Ничего не изменится, останется три значка" } }],
    haqiqat: { uz: 'Jon belgilari butun tepani egalladi va ochkoni yopdi. Ekranga 26 tasigina sig\'di.', ru: 'Значки жизней заняли весь верх и закрыли очки. На экран влезло всего 26.' },
    sabab: { uz: `${Q.jonlar}–${Q.jonlar + 5}-qatorlar har jon uchun bitta belgi chizadi. Sig'adimi-yo'qmi — kompyuter tekshirmaydi.`, ru: `Строки ${Q.jonlar}–${Q.jonlar + 5} рисуют по значку на каждую жизнь. Влезает или нет — компьютер не проверяет.` } }
];
const Screen5 = ({ screen, onNext, onPrev }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const s5 = ish.s5 || {};
  const n = BUZISH.filter(b => s5[b.k]).length;
  const birinchiYoq = () => { const i = BUZISH.findIndex(b => !s5[b.k]); return i < 0 ? BUZISH.length - 1 : i; };
  const [joriy, setJoriy] = useState(birinchiYoq);
  const [korsat, setKorsat] = useState(() => { const i = BUZISH.map(b => !!s5[b.k]).lastIndexOf(true); return i; });
  const [k, setK] = useState(0);
  const B = BUZISH[joriy];
  const keyingiI = BUZISH.findIndex(b => !s5[b.k]);
  const tanla = (v) => {
    if (s5[B.k]) return;
    const yangi = { ...s5, [B.k]: v };
    yoz({ s5: yangi });
    coin.qosh(B.coin);
    setKorsat(joriy); setK(x => x + 1);
  };
  const BK = korsat >= 0 ? BUZISH[korsat] : null;
  const juftlar = [...almashtirlar(ish.oyinim, { korinish: true }), ...(BK ? [[BK.top || BK.eski, BK.kod || BK.yangi]] : [])];
  const javob = s5[B.k];
  return (
    <Stage eyebrow={tr({ uz: "Tajriba · buzib ko'ramiz", ru: "Опыт · ломаем" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={n < 4} label={n >= 4 ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Taxminingizni tanlang (${n}/4)`, ru: `Выберите догадку (${n}/4)` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false}
        sarlavha={tr({ uz: <>Kodga g'alati son yozilsa, {acc("o'yin nima qiladi?")}</>, ru: <>Если в код записать странное число, {acc('что сделает игра?')}</> })}
        mentor={<Mentor>{tr({ uz: "To'rtta g'alati o'zgarish tayyor. Har biriga avval taxminingizni tanlang — keyin o'yin o'sha qator bilan ishga tushadi.", ru: "Готовы четыре странных изменения. Для каждого сначала выберите догадку — потом игра запустится с этой строкой." })}</Mentor>}
        bashorat={<div className="s5-tablar">
          <span className="s3-holat">{tr({ uz: <>Tajriba · <b>{n}/4</b></>, ru: <>Опыт · <b>{n}/4</b></> })}</span>
          <div className="s3-tr" role="tablist">{BUZISH.map((b, i) => (
            <button key={b.k} type="button" role="tab" aria-selected={joriy === i} className={'s5-tab' + (joriy === i ? ' on' : '') + (s5[b.k] ? ' ok' : '') + (javob && i === keyingiI ? ' keyingi' : '')} onClick={() => { setJoriy(i); if (s5[b.k]) { setKorsat(i); setK(x => x + 1); } }}>
              <span className="s5-tab-r">{i + 1}</span><span className="s5-tab-n">{tr(b.nom)}</span><i className="s3-tab-h" aria-hidden="true">{s5[b.k] ? '✓' : ''}</i>
            </button>
          ))}</div>
        </div>}
        harakat={<div className="s5-k fade-step" key={B.k}>
          <div className="s5-qator"><span className="s5-qn">{tr({ uz: `${B.q}-qator`, ru: `строка ${B.q}` })}</span><code className="s5-eski">{B.eski}</code><code className="s5-yangi">{B.yangi}</code></div>
          <p className="kv-savol">{tr(B.savol)}</p>
          <div className="s5-v">{B.v.map(v => (
            <QChip key={v.k} disabled={!!javob} holat={javob ? (v.k === B.togri ? 'ok' : (javob === v.k ? 'on' : undefined)) : undefined} onClick={() => tanla(v.k)}>{tr(v.t)}</QChip>
          ))}</div>
          {javob && <div className={'s5-nat' + (javob === B.togri ? ' ok' : '')} role="status">
            <p><span>{tr({ uz: 'Taxminingiz:', ru: 'Ваша догадка:' })}</span> {tr(B.v.find(v => v.k === javob).t)}{javob === B.togri ? ' ✓' : ''}</p>
            <p><span>{tr({ uz: 'Haqiqatda:', ru: 'На самом деле:' })}</span> <b>{tr(B.haqiqat)}</b></p>
            <p className="s5-sabab">{tr(B.sabab)}</p>
            {keyingiI >= 0 && <p className="s5-keyingi">{tr({ uz: `Keyingisi — yuqoridagi «${keyingiI + 1} · ${tr(BUZISH[keyingiI].nom)}» tajribasi.`, ru: `Следующий — опыт «${keyingiI + 1} · ${tr(BUZISH[keyingiI].nom)}» выше.` })}</p>}
          </div>}
        </div>}
        vizual={<div className="kv-oyin">
          <OyinOyna nom={BK ? tr(BK.nom) : (nomToza(ish.oyinim.nom).trim() || tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' }))} onQayta={() => setK(x => x + 1)}><OyinKadr k={k} demo juftlar={juftlar} /></OyinOyna>
        </div>}
        xulosa={n >= 4 && tr({ uz: "Kompyuter yozilganini aniq bajaradi — son g'alati bo'lsa ham. Kodni tekshirish — uni yozgan odamning ishi.", ru: "Компьютер делает ровно то, что написано, — даже если число странное. Проверять код — работа того, кто его пишет." })}
      />
    </Stage>
  );
};

// ===== SCREEN 6 — REKORD (QTushuncha): bir xil qoida (D02-1 A), mashq → 2 hisobli urinish; Sinf doskasi =====
const Screen6 = ({ screen, onNext, onPrev }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const r = ish.rekord || { rejim: 'mashq', urinishlar: [] };
  const [k, setK] = useState(0);
  const [sabab, setSabab] = useState(null);
  const ur = r.urinishlar || [];
  const eng = ur.length ? Math.max(...ur) : null;
  const boshla = (rejim) => { yoz({ rekord: { ...r, rejim } }); setK(x => x + 1); setSabab(tr({ uz: 'Endi o\'yin tugaganda ochko yoziladi.', ru: 'Теперь, когда игра закончится, очки запишутся.' })); };
  const tugadi = (ochko) => {
    if (r.rejim === 'u1') { yoz({ rekord: { rejim: 'k2', urinishlar: [ochko] } }); setSabab(null); }
    else if (r.rejim === 'u2') { yoz({ rekord: { rejim: 'tugadi', urinishlar: [ur[0], ochko] } }); setSabab(null); coin.qosh('s6-rekord'); }
  };
  const holat = r.rejim === 'u1' ? tr({ uz: '1-urinish', ru: 'Попытка 1' }) : r.rejim === 'u2' ? tr({ uz: '2-urinish', ru: 'Попытка 2' }) : r.rejim === 'tugadi' ? tr({ uz: 'Ikki urinish tugadi ✓', ru: 'Две попытки закончены ✓' }) : tr({ uz: 'Mashq — hisobga olinmaydi', ru: 'Тренировка — не засчитывается' });
  const farq = eng != null && ish.birinchi != null ? (eng > ish.birinchi ? tr({ uz: `Dars boshidagidan ${eng - ish.birinchi} ochko ko'p.`, ru: `На ${eng - ish.birinchi} очков больше, чем в начале урока.` }) : tr({ uz: `Dars boshida ${ish.birinchi} edi — mashq rejimida yana o'ynab ko'ring.`, ru: `В начале урока было ${ish.birinchi} — сыграйте ещё в режиме тренировки.` })) : null;
  const tugadiN = r.rejim === 'tugadi' ? 2 : r.rejim === 'k2' || r.rejim === 'u2' ? 1 : 0;
  return (
    <Stage eyebrow={tr({ uz: 'Musobaqa · rekord', ru: 'Соревнование · рекорд' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={tugadiN < 2} label={tugadiN >= 2 ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Ikki urinishni o'ynang (${tugadiN}/2)`, ru: `Сыграйте две попытки (${tugadiN}/2)` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false}
        sarlavha={tr({ uz: <>Ikki urinishda {acc('eng yaxshi natijangizni')} qo'ying</>, ru: <>Поставьте {acc('свой лучший результат')} за две попытки</> })}
        mentor={<Mentor>{tr({ uz: "Musobaqada hamma bir xil qoidada o'ynaydi, nom va rang — sizniki. Ikki urinishning eng yaxshisini ustozga ayting — u sinf doskasiga yozadi.", ru: "На соревновании все играют по одним правилам, название и цвет — ваши. Скажите лучший из двух результатов преподавателю — он запишет его на доску класса." })}</Mentor>}
        harakat={<div className="s6">
          <p className="s6-qoida">{tr({ uz: <>Musobaqa qoidasi: <b>tezlik 4 · sakrash 13 · tanga 10</b></>, ru: <>Правила соревнования: <b>скорость 4 · прыжок 13 · монета 10</b></> })}</p>
          <p className={'s6-holat' + (r.rejim === 'tugadi' ? ' ok' : r.rejim === 'u1' || r.rejim === 'u2' ? ' on' : '')}>{holat}</p>
          <table className="s6-jad"><tbody>
            {[0, 1].map(i => <tr key={i} className={ur[i] != null ? 'bor' : ''}><th>{tr({ uz: `${i + 1}-urinish`, ru: `Попытка ${i + 1}` })}</th><td>{ur[i] != null ? tr({ uz: `${ur[i]} ochko`, ru: `${ur[i]} очков` }) : '—'}</td><td>{ur[i] != null ? tr(medalOf(ur[i])) : ''}</td></tr>)}
          </tbody></table>
          <div className="s6-eng"><span>{tr({ uz: 'Eng yaxshi natijangiz', ru: 'Ваш лучший результат' })}</span><b>{eng != null ? eng : '—'}</b>{eng != null && <em>{tr(medalOf(eng))}</em>}</div>
          {ish.birinchi != null && <p className="s6-bosh">{tr({ uz: `Dars boshida: ${ish.birinchi} ochko`, ru: `В начале урока: ${ish.birinchi} очков` })}</p>}
          {farq && <p className="kv-sabab ok" role="status">{farq}</p>}
          {sabab && <p className="kv-sabab" role="status">{sabab}</p>}
          {r.rejim === 'mashq' && <QTugma onClick={() => boshla('u1')}>{tr({ uz: '1-urinishni boshlash', ru: 'Начать попытку 1' })}</QTugma>}
          {r.rejim === 'k2' && <QTugma onClick={() => boshla('u2')}>{tr({ uz: '2-urinishni boshlash', ru: 'Начать попытку 2' })}</QTugma>}
          {r.rejim === 'tugadi' && <p className="s6-ayt">{tr({ uz: 'Natijangizni ustozga ayting.', ru: 'Скажите результат преподавателю.' })}</p>}
        </div>}
        vizual={<OyinOyna nom={nomToza(ish.oyinim.nom).trim() || tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' })} onQayta={() => setK(x => x + 1)}><OyinKadr k={k} juftlar={almashtirlar(ish.oyinim, { korinish: true })} onTugadi={tugadi} /></OyinOyna>}
      >
        <div className="s6-doska"><DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="rekord" natijaOrin={{ uz: 'Ochko', ru: 'Очки' }} /></div>
      </QTushuncha>
    </Stage>
  );
};

// ===== SCREEN 7 — 2-SAVOL (INLINE_KEYS.s7 = 1) =====
const Screen7 = (props) => (
  <QuestionScreen {...props} scope="module-mikro" eyebrow={tr({ uz: '2-savol', ru: 'Вопрос 2' })}
    questionText={tr({ uz: "Kodda const coinValue = 0; bo'lsa, tanga olinganda nima bo'ladi?", ru: 'Если в коде const coinValue = 0;, что будет, когда возьмёшь монету?' })}
    question={tr({ uz: <><p className="eyebrow" style={{ color: T.accent }}>To'g'ri javobni tanlang</p><h2 className="title h-ask" style={{ marginTop: 8 }}>Kodda <code className="qcode">const coinValue = 0;</code> bo'lsa, {acc("tanga olinganda nima bo'ladi?")}</h2></>, ru: <><p className="eyebrow" style={{ color: T.accent }}>Выберите правильный ответ</p><h2 className="title h-ask" style={{ marginTop: 8 }}>Если в коде <code className="qcode">const coinValue = 0;</code>, {acc('что будет, когда возьмёшь монету?')}</h2></> })}
    options={[{ uz: 'Tangalar ekranda umuman chiqmaydi', ru: 'Монеты вообще не появятся на экране' }, { uz: "Tanga yo'qoladi, ochko 0 da qoladi", ru: "Монета исчезнет, очки останутся на 0" }, { uz: "O'yin xato berib, to'xtab qoladi", ru: "Игра выдаст ошибку и остановится" }, { uz: 'Har tanga baribir 10 ochko beradi', ru: 'Каждая монета всё равно даст 10 очков' }]}
    correctIdx={INLINE_KEYS.s7}
    explainCorrect={{ uz: "Tanga olinadi, lekin ochkoga har safar 0 qo'shiladi: `score = score + coinValue;`.", ru: "Монета берётся, но к очкам каждый раз прибавляется 0: `score = score + coinValue;`." }}
    explainWrong={{ 0: { uz: `Tangani boshqa qator yasaydi; ${Q.tanga}-qator faqat ochkoni beradi.`, ru: `Монету создаёт другая строка; строка ${Q.tanga} только даёт очки.` }, 2: { uz: "0 ham son — kod ishlayveradi, xato chiqmaydi.", ru: "0 — тоже число: код работает, ошибки нет." }, 3: { uz: `Ochko ${Q.tanga}-qatordagi sondan olinadi — endi u 0.`, ru: `Очки берутся из числа в строке ${Q.tanga} — теперь там 0.` }, default: { uz: "Qaytadan o'ylab ko'ring.", ru: "Подумайте ещё раз." } }}
  />
);

// ===== SCREEN 8 — CODDYCAMP (CoddyCampBlok, toplam: tadbir) =====
const Screen8 = ({ screen, onNext, onPrev }) => {
  const coin = useContext(CoinCtx);
  return (
  <Stage eyebrow={tr({ uz: 'CoddyCamp', ru: 'CoddyCamp' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext onClick={onNext} /></>}>
    <QTushuncha zoom={Zoomable} keng tugadi={false}
      sarlavha={tr({ uz: <>CoddyCamp'da o'qish {acc('qanday o\'tadi?')}</>, ru: <>Как проходит {acc('учёба в CoddyCamp?')}</> })}
      mentor={<Mentor>{tr({ uz: "Avval ustozingizga bitta savol bering. Keyin coin do'konida sovg'a tanlang — unga qancha coin kerakligini ko'rasiz.", ru: "Сначала задайте преподавателю один вопрос. Потом выберите подарок в магазине коинов — увидите, сколько коинов на него нужно." })}</Mentor>}
      vizual={<CoddyCampBlok til={__lang} toplam="tadbir" vazifalar={coin.soni} />}
    />
  </Stage>
  );
};

// ===== SCREEN 9 — O'YIN SANOATI (QTushuncha): 3 o'yin kartasi — taxmin → javob (faktlar — ASOS 7) + o'yin dasturlari + MaoshTaxmin =====
const ODAM = [{ k: '1', t: { uz: '1 kishi', ru: '1 человек' } }, { k: '10', t: { uz: '10 kishi', ru: '10 человек' } }, { k: '1000', t: { uz: '1000 dan ortiq', ru: 'больше 1000' } }];
// O'yin uslubidagi chizmalar — kod bilan chizilgan (o'yindan olingan rasm emas, logotip yo'q). Ranglar — chizilgan olam (interfeys tokeni emas)
const SAHNA9 = {
  flappy: (
    <svg viewBox="0 0 240 120" aria-hidden="true">
      <defs><linearGradient id="fb-os" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5EC2EE" /><stop offset="1" stopColor="#C9EEF9" /></linearGradient></defs>
      <rect width="240" height="120" fill="url(#fb-os)" />
      <g fill="#FFFFFF" opacity="0.9"><ellipse cx="40" cy="30" rx="18" ry="7" /><ellipse cx="54" cy="26" rx="12" ry="7" /><ellipse cx="180" cy="22" rx="16" ry="6" /></g>
      <g fill="#74BF2E" stroke="#3F7A14" strokeWidth="2"><rect x="70" y="-2" width="26" height="40" /><rect x="66" y="34" width="34" height="10" rx="1" /><rect x="70" y="78" width="26" height="40" /><rect x="66" y="72" width="34" height="10" rx="1" />
        <rect x="160" y="-2" width="26" height="22" /><rect x="156" y="18" width="34" height="10" rx="1" /><rect x="160" y="62" width="26" height="56" /><rect x="156" y="56" width="34" height="10" rx="1" /></g>
      <rect y="108" width="240" height="12" fill="#DED895" /><rect y="106" width="240" height="4" fill="#73BF2E" />
      <g transform="translate(116 52)"><ellipse cx="0" cy="0" rx="13" ry="10" fill="#F8D43A" stroke="#7A4E0C" strokeWidth="1.6" /><ellipse cx="-4" cy="3" rx="6" ry="4" fill="#FFF3B0" stroke="#7A4E0C" strokeWidth="1.2" /><circle cx="6" cy="-4" r="4.2" fill="#FFFFFF" stroke="#7A4E0C" strokeWidth="1.2" /><circle cx="7.4" cy="-4" r="1.7" fill="#1E1E1E" /><path d="M10 1 L19 3 L10 6 Z" fill="#F2701D" stroke="#7A4E0C" strokeWidth="1.2" /></g>
    </svg>
  ),
  minecraft: (
    <svg viewBox="0 0 240 120" aria-hidden="true">
      <rect width="240" height="120" fill="#8EC5FF" />
      <rect x="190" y="14" width="22" height="22" fill="#FFF2A0" /><rect x="194" y="18" width="14" height="14" fill="#FFF9D0" />
      <g stroke="#2E5A1C" strokeWidth="1">{[[0, 72], [16, 72], [32, 56], [48, 56], [64, 56], [80, 72], [96, 72], [112, 88], [128, 88], [144, 72], [160, 72], [176, 56], [192, 56], [208, 72], [224, 72]].map(([x, y], i) => <rect key={i} x={x} y={y} width="16" height="6" fill="#5DAA3A" />)}</g>
      <g stroke="#5C3A1A" strokeWidth="1">{[[0, 78], [16, 78], [32, 62], [48, 62], [64, 62], [80, 78], [96, 78], [112, 94], [128, 94], [144, 78], [160, 78], [176, 62], [192, 62], [208, 78], [224, 78]].map(([x, y], i) => <rect key={i} x={x} y={y} width="16" height={120 - y} fill="#8B5A2B" />)}</g>
      <g fill="#8C8C8C" stroke="#5E5E5E" strokeWidth="1"><rect x="32" y="96" width="16" height="12" /><rect x="64" y="104" width="16" height="16" /><rect x="176" y="100" width="16" height="16" /></g>
      <rect x="46" y="28" width="8" height="28" fill="#6B4A23" /><g fill="#3F8F2A" stroke="#245A17" strokeWidth="1"><rect x="34" y="12" width="32" height="10" /><rect x="30" y="20" width="40" height="12" /></g>
    </svg>
  ),
  gta: (
    <svg viewBox="0 0 240 120" aria-hidden="true">
      <defs><linearGradient id="gt-os" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1B4D" /><stop offset="0.65" stopColor="#B4466A" /><stop offset="1" stopColor="#F59A5B" /></linearGradient></defs>
      <rect width="240" height="120" fill="url(#gt-os)" />
      <circle cx="58" cy="78" r="16" fill="#FFC27A" opacity="0.85" />
      <g fill="#1C1430">{[[12, 50, 22], [36, 34, 18], [56, 58, 20], [78, 22, 24], [104, 44, 20], [126, 30, 26], [154, 52, 18], [174, 26, 22], [198, 46, 26]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={96 - y} />)}</g>
      <g fill="#FFD27A">{[[17, 58], [41, 42], [41, 54], [84, 30], [84, 44], [92, 58], [109, 52], [131, 38], [139, 50], [131, 64], [179, 34], [187, 48], [203, 56], [211, 68]].map(([x, y], i) => <rect key={i} x={x} y={y} width="4" height="5" />)}</g>
      <g fill="#120C20"><rect x="218" y="40" width="3" height="56" /><path d="M219 40 q-14 -6 -22 4 q12 -4 22 -4 z M220 40 q14 -6 22 4 q-12 -4 -22 -4 z M219 40 q-6 -12 -16 -12 q10 4 16 12 z M220 40 q6 -12 16 -12 q-10 4 -16 12 z" /></g>
      <rect y="96" width="240" height="24" fill="#26222E" /><g fill="#F2E6B8">{[10, 50, 90, 130, 170, 210].map(x => <rect key={x} x={x} y="107" width="22" height="2.5" />)}</g>
      <g transform="translate(120 88)"><path d="M0 10 L4 2 Q8 -2 16 -2 L28 -2 Q34 -2 38 4 L46 6 Q50 7 50 12 L50 14 L0 14 Z" fill="#E5482F" /><rect x="10" y="0" width="22" height="5" rx="1" fill="#2A3550" /><circle cx="11" cy="14" r="4.5" fill="#111" /><circle cx="40" cy="14" r="4.5" fill="#111" /><rect x="46" y="8" width="4" height="3" fill="#FFE9A8" /></g>
    </svg>
  )
};
// Nom, yil va odam soni — SinovAsos OYINLAR (ASOS 7-bo'lim, bitta manba); javob va fakt gapi — MD 9-ekran
const OYIN_FAKT = {
  flappy: { sahna: 'flappy', javob: { uz: '1 kishi.', ru: '1 человек.' }, fakt: { uz: "Vetnamlik dasturchi Dong Nguyen uni yolg'iz, bir necha kunda yasagan.", ru: "Вьетнамский разработчик Донг Нгуен сделал её один за несколько дней." } },
  minecraft: { sahna: 'minecraft', javob: { uz: '1 kishi boshlagan.', ru: 'Начал 1 человек.' }, fakt: { uz: "Markus Persson uni yolg'iz boshlagan, keyin Mojang kompaniyasi bo'lib o'sgan.", ru: "Маркус Перссон начал её один, потом это выросло в компанию Mojang." } },
  gta5: { sahna: 'gta', javob: { uz: '1000 dan ortiq.', ru: 'Больше 1000.' }, fakt: { uz: "Rockstar Games kompaniyasida o'yin ustida 1000 dan ortiq odam ishlagan.", ru: "В компании Rockstar Games над игрой работали больше 1000 человек." } }
};
const OYINLAR9 = OYINLAR.filter(o => OYIN_FAKT[o.id]).map(o => ({ k: o.id, nom: o.nom, yil: o.yil, togri: String(o.odam), ...OYIN_FAKT[o.id] }));
const Screen9 = ({ screen, onNext, onPrev }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const s9 = ish.s9 || {};
  const n = OYINLAR9.filter(o => s9[o.k]).length;
  const topdi = OYINLAR9.filter(o => s9[o.k] === o.togri).length;
  const tanla = (o, v) => { if (s9[o.k]) return; const y = { ...s9, [o.k]: v }; yoz({ s9: y }); if (OYINLAR9.every(x => y[x.k])) coin.qosh('s9-taxmin'); };
  return (
    <Stage eyebrow={tr({ uz: 'IT olami · o\'yinlar', ru: 'IT-мир · игры' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={n < 3} label={n >= 3 ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `O'yinlarga taxminingizni tanlang (${n}/3)`, ru: `Выберите догадки по играм (${n}/3)` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} keng harakatAvval tugadi={false}
        sarlavha={tr({ uz: <>Mashhur o'yinni {acc('nechta odam yasagan?')}</>, ru: <>Сколько человек {acc('сделали известную игру?')}</> })}
        mentor={<Mentor>{tr({ uz: "Har o'yin kartasida avval taxminingizni tanlang — keyin haqiqiy javob ochiladi. Oxirida dasturchi maoshini ham taxmin qilib ko'rasiz.", ru: "В каждой карточке игры сначала выберите догадку — потом откроется настоящий ответ. В конце попробуете угадать и зарплату разработчика." })}</Mentor>}
        harakat={<div className="s9-k">{OYINLAR9.map(o => {
          const j = s9[o.k];
          return (
            <div key={o.k} className={'s9-karta' + (j ? ' ochiq' : '')}>
              <div className="s9-sahna">{SAHNA9[o.sahna]}<span className="s9-nom"><b>{o.nom}</b> · {o.yil}</span></div>
              {!j && <div className="s9-tana">
                <p className="s9-savol">{tr({ uz: 'Nechta odam yasagan?', ru: 'Сколько человек сделали?' })}</p>
                <div className="s9-ch">{ODAM.map(v => <button key={v.k} type="button" className="s9-ch-b" onClick={() => tanla(o, v.k)}>{tr(v.t)}</button>)}</div>
              </div>}
              {j && <div className="s9-tana javob fade-step" role="status">
                <b className="s9-son">{tr(o.javob)}</b>
                <p className="s9-fakt">{tr(o.fakt)}</p>
                <span className={'s9-hukm' + (j === o.togri ? ' ok' : '')}>{j === o.togri ? tr({ uz: 'Topdingiz.', ru: 'Угадали.' }) : tr({ uz: `Taxminingiz: ${tr(ODAM.find(v => v.k === j).t)}.`, ru: `Ваша догадка: ${tr(ODAM.find(v => v.k === j).t)}.` })}</span>
              </div>}
            </div>
          );
        })}</div>}
        vizual={<div className="s9-past">
          <div className="s9-dastur">
            <p className="q-yorliq">{tr({ uz: "O'yinlar qaysi dasturda yasaladi?", ru: "В каких программах делают игры?" })}</p>
            <ul>
              <li><b>Unity</b><span>{tr({ uz: "ko'p mobil o'yinlar shu dasturda yasaladi.", ru: "в этой программе делают многие мобильные игры." })}</span></li>
              <li><b>Roblox Studio</b><span>{tr({ uz: "Roblox ichidagi o'yinlar shu yerda yasaladi; ularni 13 yosh va undan katta o'smirlar ham yasaydi.", ru: "здесь делают игры внутри Roblox; их делают и подростки от 13 лет." })}</span></li>
              <li><b>{tr({ uz: '«Tanga ovchisi»', ru: '«Охотник за монетами»' })}</b><span>{tr({ uz: "brauzerning o'zida, JavaScript'da: bugun siz o'zgartirgan kod.", ru: "прямо в браузере, на JavaScript: код, который вы сегодня изменили." })}</span></li>
            </ul>
          </div>
          <MaoshTaxmin til={__lang} taxmin={ish.maosh ?? null} onTugadi={(r) => yoz({ maosh: r.taxmin })} />
        </div>}
        xulosa={n >= 3 && tr({ uz: `3 tadan ${topdi} tasini topdingiz. Kichik o'yinni bitta odam yasay oladi, katta o'yinni minglab odam birga yasaydi.`, ru: `Вы угадали ${topdi} из 3. Маленькую игру может сделать один человек, большую делают вместе тысячи.` })}
      />
    </Stage>
  );
};

// ===== SCREEN 10 — HAKATON VA TADBIRLAR (SinovAsos Tadbirlar, hammasi: yozuv bosilsa to'plam almashadi — hakaton · tadbir · bitiruv) =====
const Screen10 = ({ screen, onNext, onPrev }) => (
  <Stage eyebrow={tr({ uz: 'CoddyCamp · tadbirlar', ru: 'CoddyCamp · мероприятия' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext onClick={onNext} /></>}>
    <QTushuncha zoom={Zoomable} keng tugadi={false}
      sarlavha={tr({ uz: <>Darsdan tashqari: {acc('hakaton va bitiruv kechasi')}</>, ru: <>Вне уроков: {acc('хакатон и выпускной вечер')}</> })}
      mentor={<Mentor>{tr({ uz: "Suratlar — CoddyCamp o'quvchilarining tadbirlaridan. Qaysi biriga borishni xohlardingiz?", ru: "Фото — с мероприятий учеников CoddyCamp. На какое вы хотели бы пойти?" })}</Mentor>}
      vizual={<Tadbirlar til={__lang} toplam="hakaton" hammasi />}
    />
  </Stage>
);

// ===== SCREEN 11 — KURS YO'LI (KursYoli) + bugungi o'zgargan qatorlar tasmasi =====
const Screen11 = ({ screen, onNext, onPrev }) => {
  const { ish } = useContext(IshCtx);
  const ozg = ozgarganQ(ish.oyinim);
  const [och, setOch] = useState(null);
  const kodQ = useMemo(() => kodMatni(almashtirlar(ish.oyinim)).split('\n'), [ish.oyinim]);
  return (
    <Stage eyebrow={tr({ uz: "Kurs yo'li", ru: "Путь курса" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} keng harakatAvval tugadi={false}
        sarlavha={tr({ uz: <>Foundation'da shu o'yin kodini {acc('qatorma-qator o\'qiysiz')}</>, ru: <>На Foundation вы {acc('прочитаете код этой игры строка за строкой')}</> })}
        mentor={<Mentor>{tr({ uz: "Kursning birinchi bosqichi — Foundation. Unda AI bilan o'z o'yiningizni yasaysiz va uni Demo Day'da ko'rsatasiz.", ru: "Первый этап курса — Foundation. На нём вы с ИИ сделаете свою игру и покажете её на Demo Day." })}</Mentor>}
        harakat={<div className="s11-t">
          {ozg.length > 0
            ? <p>{tr({ uz: `O'yiningizda kodning ${ozg.length} qatori o'zgardi:`, ru: `В вашей игре изменилось строк кода: ${ozg.length}:` })} {ozg.map(q => <button key={q} type="button" className={'s11-q' + (och === q ? ' on' : '')} onClick={() => setOch(och === q ? null : q)}>{q}</button>)} {tr({ uz: "Foundation'da qolgan qatorlari ham o'qiladi.", ru: "Остальные строки прочитаете на Foundation." })}</p>
            : <p>{tr({ uz: `Bugun o'yin kodini o'qidingiz — ${OYIN_JAMI} qator. Foundation'da uning hamma qatori o'qiladi.`, ru: `Сегодня вы читали код игры — ${OYIN_JAMI} строк. На Foundation прочитаете их все.` })}</p>}
          {och && <code className="s11-kod fade-step"><span>{och}</span>{kodQ[och - 1].trim()}</code>}
        </div>}
        vizual={<KursYoli til={__lang} faol={0} />}
      />
    </Stage>
  );
};

// ===== SCREEN 12 — VIKTORINA (CodeStrike arena, 12 savol) + Sinf doskasi =====
// ===== SCREEN 13 — O'YINIM TELEFONDA (QTushuncha): QR + link (o'yin nomi va 5 sozlama) · telefon maketi · «Telefoningizda ochildimi?» =====
// Link — SinovAsos havolaYasa: SAYT_MANZIL + '/oyin.html#' + base64url(JSON). Ko'rish sahifasi — src/sinov/korish/oyin.html (dars02/yig-korish.mjs) bir xil almashtirish bilan o'qiydi
const oyinLinki = (o) => {
  const nom = nomToza(o.nom).trim();
  return havolaYasa('oyin.html', { v: 1, l: __lang, ...(nom ? { n: nom } : {}), r: rangToza(o.rang), t: o.tezlik, s: o.sakrash, q: o.tanga });
};
const Screen13 = ({ screen, onNext, onPrev }) => {
  const { ish, yoz } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const o = ish.oyinim;
  const h = useMemo(() => oyinLinki(o), [o]);
  const nom = nomToza(o.nom).trim() || tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' });
  const javob = (v) => { yoz({ telefon: v }); if (v === 'ha') coin.qosh('s13-telefon'); };
  return (
    <Stage eyebrow={tr({ uz: 'Uyga olib ketamiz', ru: 'Забираем домой' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={ish.telefon !== 'ha'} label={ish.telefon === 'ha' ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: 'Telefoningizda oching', ru: 'Откройте на телефоне' })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} keng tugadi={false}
        sarlavha={tr({ uz: <>O'yiningizni {acc('telefoningizda oching')}</>, ru: <>Откройте игру {acc('на своём телефоне')}</> })}
        mentor={<Mentor>{tr({ uz: "Telefon kamerasini QR kodga qarating va chiqqan linkni oching. O'yinni ota-onangizga ko'rsating — ular ham o'ynab ko'rsin.", ru: "Наведите камеру телефона на QR-код и откройте ссылку. Покажите игру родителям — пусть тоже сыграют." })}</Mentor>}
        harakat={<div className="s13-g"><div className="s13">
          <QrKarta havola={h} til={__lang} sarlavha={nom} izoh={{ uz: "Linkda faqat o'yin nomi va sozlamalar bor — ism va telefon raqami yo'q.", ru: "В ссылке только название игры и настройки — ни имени, ни номера телефона." }} />
          <ul className="s13-soz">
            <li>{tr({ uz: 'Nom', ru: 'Название' })}: <b>{nom}</b></li>
            <li>{tr({ uz: 'Rang', ru: 'Цвет' })} <i style={{ background: rangToza(o.rang) }} /></li>
            <li>{tr({ uz: 'Tezlik', ru: 'Скорость' })} <b>{o.tezlik}</b></li>
            <li>{tr({ uz: 'Sakrash', ru: 'Прыжок' })} <b>{o.sakrash}</b></li>
            <li>{tr({ uz: 'Tanga', ru: 'Монета' })} <b>{o.tanga}</b></li>
          </ul>
          <p className="kv-savol">{tr({ uz: 'Telefoningizda ochildimi?', ru: 'Открылось на телефоне?' })}</p>
          <div className="kv-tan"><QChip holat={ish.telefon === 'ha' ? 'ok' : undefined} onClick={() => javob('ha')}>{tr({ uz: 'Ha, ochildi', ru: 'Да, открылось' })}</QChip><QChip holat={ish.telefon === 'yoq' ? 'on' : undefined} onClick={() => javob('yoq')}>{tr({ uz: 'Ochilmadi', ru: 'Не открылось' })}</QChip></div>
          {ish.telefon === 'yoq' && <ul className="s13-yordam fade-step" role="status">
            <li>{tr({ uz: "QR kodni kamera to'liq ko'rsin — telefonni 20–30 sm uzoqroq tuting.", ru: "Пусть камера видит QR-код целиком — держите телефон на 20–30 см дальше." })}</li>
            <li>{tr({ uz: 'Telefonda internet yoqilganini tekshiring.', ru: 'Проверьте, что на телефоне включён интернет.' })}</li>
            <li>{tr({ uz: "Bo'lmasa — «Linkni nusxalash»ni bosing va linkni Telegram'da o'zingizga yuboring: uyda ochasiz.", ru: "Если не выходит — нажмите «Скопировать ссылку» и отправьте её себе в Telegram: откроете дома." })}</li>
          </ul>}
        </div>
        <div className="s13-tel">
          <Telefon nom={nom} past={tr({ uz: "Sakrash — ekranga tegish. Telefonni yotqizsangiz, o'yin kattaroq ko'rinadi.", ru: "Прыжок — касание экрана. Положите телефон горизонтально — игра будет крупнее." })}><OyinKadr demo juftlar={almashtirlar(o)} title={nom} /></Telefon>
          {ish.telefon === 'ha' && <p className="s13-tayyor fade-step">{tr({ uz: "Tayyor: o'yin telefoningizda. Ota-onangizga ko'rsating!", ru: "Готово: игра на вашем телефоне. Покажите родителям!" })}</p>}
        </div></div>}
      />
    </Stage>
  );
};

// ===== SCREEN 14 — YAKUN (QYakun + SinovYakun): «Bugun nima qildim» — o'quvchi ishidan yig'iladi =====
const bugunQatorlar = (ish) => {
  const o = ish.oyinim;
  const ozg = [];
  if (nomToza(o.nom).trim()) ozg.push(tr({ uz: 'nomi', ru: 'название' }));
  if (rangToza(o.rang) !== ASL.rang) ozg.push(tr({ uz: 'rangi', ru: 'цвет' }));
  if (o.tezlik !== ASL.tezlik) ozg.push(tr({ uz: 'tezligi', ru: 'скорость' }));
  if (o.sakrash !== ASL.sakrash) ozg.push(tr({ uz: 'sakrash kuchi', ru: 'сила прыжка' }));
  if (o.tanga !== ASL.tanga) ozg.push(tr({ uz: 'tanga qiymati', ru: 'цена монеты' }));
  const nom = nomToza(o.nom).trim() || tr({ uz: 'Tanga ovchisi', ru: 'Охотник за монетами' });
  const q = [];
  q.push(ozg.length ? { b: tr({ uz: "O'zgartirdim", ru: 'Изменил' }), t: tr({ uz: `«${nom}» o'yinining ${ozg.length} ta sozlamasini: ${ozg.join(', ')}`, ru: `настройки игры «${nom}» (${ozg.length}): ${ozg.join(', ')}` }) } : { b: tr({ uz: "O'ynadim", ru: 'Сыграл' }), t: tr({ uz: "«Tanga ovchisi» o'yinini va kodini ko'rdim", ru: 'посмотрел игру «Охотник за монетами» и её код' }) });
  const n5 = BUZISH.filter(b => ish.s5 && ish.s5[b.k]).length;
  if (n5) q.push({ b: tr({ uz: "Buzib ko'rdim", ru: 'Ломал' }), t: tr({ uz: `${n5} ta g'alati son bilan: kompyuter har birini aynan bajardi`, ru: `странными числами (${n5}): компьютер выполнил каждое в точности` }) });
  const ur = (ish.rekord && ish.rekord.urinishlar) || [];
  const tel = ish.telefon === 'ha';
  if (ur.length) q.push({ b: tr({ uz: "Rekord qo'ydim", ru: 'Поставил рекорд' }), t: tr({ uz: `${Math.max(...ur)} ochko`, ru: `${Math.max(...ur)} очков` }) + (tel ? tr({ uz: '; o\'yinim endi telefonimda', ru: '; моя игра теперь у меня в телефоне' }) : '') });
  else if (tel) q.push({ b: tr({ uz: 'Telefonimga oldim', ru: 'Забрал на телефон' }), t: tr({ uz: "o'z o'yinimni", ru: 'свою игру' }) });
  return q.slice(0, 3);
};
// F-1130-02 (11-band): yakun — AI Startup darslaridagidek: natija, CodeStrike (viktorina), Sinf doskasi oynada; Mentor pufagi yo'q
const Screen14 = ({ screen, answers, onPrev, onFinish }) => {
  const { ish } = useContext(IshCtx);
  const coin = useContext(CoinCtx);
  const [arena, setArena] = useState(false);
  const _gate = useContext(LiveGateCtx) || {};
  const _live = _gate.live;
  const [arenaSolo, setArenaSolo] = useState(false);
  const quizSt = (_live && _live.quiz && _live.quiz.state) || 'off';
  const isStudentL = _live && _live.mode === 'student';
  const isMentorL = _live && _live.mode === 'mentor';
  const classOver = !!(_live && (_live.status === 'ended' || !_live.mentorAlive));
  const studentSolo = isStudentL && classOver && quizSt !== 'done';
  const studentLive = isStudentL && !studentSolo && quizSt !== 'off';
  const studentWait = isStudentL && !studentSolo && quizSt === 'off';
  const csLocked = !!(_live && (_live.mode === 'solo' || _live.mode === 'review' || studentSolo)); // AI Startup (F-1029-01) bilan bir xil: CodeStrike jonli darsda ustoz bilan
  const openArena = async () => {
    if (isMentorL && quizSt === 'off') { try { await _live.quizControl('lobby', -1); } catch (e) { console.warn('[arena]', e); liveToast({ uz: "Jonli arena ochilmadi: server javob bermadi. Mashq rejimida ochildi — o'quvchilar ekranida ko'rinmaydi.", ru: 'Живая арена не открылась: сервер не ответил. Открыта в режиме тренировки — на экранах учеников не видна.' }); setArenaSolo(true); setArena(true); return; } }
    setArenaSolo(studentSolo); setArena(true);
  };
  const arenaLiveObj = (isMentorL && arenaSolo) ? { mode: 'self' } : (_live || { mode: 'self' });
  const csHint = csLocked ? tr({ uz: "CodeStrike sinfda, ustoz bilan o'ynaladi", ru: 'CodeStrike — в классе, с преподавателем' }) : studentWait ? tr({ uz: 'Ustozni kuting', ru: 'Дождитесь преподавателя' }) : null;
  const soloLive = useMemo(() => ({ mode: 'self', arenaDone: () => coin.qosh('s12-viktorina') }), [coin]);
  const arenaLive = (_live && _live.mode !== 'self' && !(isMentorL && arenaSolo)) ? _live : soloLive;
  const correct = SCORED_IDX.filter(i => answers[i]?.correct).length;
  const bugun = bugunQatorlar(ish);
  return (
    <Stage eyebrow={tr({ uz: 'Yakun', ru: 'Итог' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><FinishBtn className="btn-white-accent" onClick={onFinish} style={{ marginLeft: 'auto', padding: 'clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)', fontSize: 'clamp(13px,1.5vw,15px)' }}>{tr({ uz: 'Yakunlash ✓', ru: 'Завершить ✓' })}</FinishBtn></>}>
      <QYakun til={__lang} chip={tr({ uz: 'Sinov darsi tugadi', ru: 'Пробный урок окончен' })} togri={correct} jami={SCORED_IDX.length}
        sarlavha={tr({ uz: <>Bugun o'yinni {acc("o'zingizniki qildingiz")}</>, ru: <>Сегодня вы {acc('сделали игру своей')}</> })}
        cta={<div className="y-cta fade-up d2">
          <div className="qz-cta cs-cta ready">
            <CsWordmark stats={false} liveOn={studentLive} disabled={studentWait || csLocked} onClick={(studentWait || csLocked) ? undefined : openArena} hint={csHint || tr({ uz: 'Viktorina — 12 savol', ru: 'Викторина — 12 вопросов' })} />
          </div>
          <div className="y-cta-past">
            <span className="y-cta-izoh">{tr({ uz: "Bugungi o'yin bo'yicha 12 savol — natijangizni ustozga ayting.", ru: "12 вопросов по сегодняшней игре — скажите результат преподавателю." })}</span>
            <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="viktorina" natijaOrin={{ uz: 'Ball', ru: 'Баллы' }} />
          </div>
          {arena && <QuizArena live={arenaLive} startSolo={arenaSolo || !_live || _live.mode === 'self'} onClose={() => setArena(false)} />}
        </div>}
      >
        <SinovYakun til={__lang} lessonId={LESSON_META.lessonId} bugun={bugun.map(q => ({ uz: <><b>{q.b}</b> — {q.t}</>, ru: <><b>{q.b}</b> — {q.t}</> }))} vazifalar={coin.soni} />
      </QYakun>
    </Stage>
  );
};

const Confetti = () => {
  const COLORS = [T.accent, T.ok, T.accent, '#FFD380', '#FF7755', '#7DD181'];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 44 }).map((_, i) => {
        const left = (i * 2.31 + (i % 7) * 4) % 100;
        const size = 6 + (i % 4) * 2;
        return (
          <span key={i} className="confetti-bit" style={{
            left: `${left}%`, background: COLORS[i % COLORS.length],
            width: size, height: size * 1.5,
            animationDelay: `${(i % 11) * 0.16}s`,
            animationDuration: `${2.4 + (i % 6) * 0.45}s`,
            borderRadius: i % 2 ? '2px' : '50%'
          }} />
        );
      })}
    </div>
  );
};

const QUIZ_MS = 15000;
// Kapsula ichida suzuvchi tokenlar — darsning lug'ati (kod nomlari o'zgarmaydi)
const QZ_BG_SHAPES = [
  { ch: 'jumpPower',  l: 5,  t: 10, s: 24, d: 19, dl: 0 },
  { ch: 'gravity',    l: 80, t: 8,  s: 24, d: 23, dl: 1.5 },
  { ch: 'coinValue',  l: 8,  t: 72, s: 22, d: 27, dl: 0.8 },
  { ch: { uz: 'ochko', ru: 'очки' }, l: 76, t: 68, s: 28, d: 21, dl: 2.2 },
  { ch: '#FF7A1A',    l: 45, t: 86, s: 22, d: 25, dl: 1.1 },
  { ch: 'startSpeed', l: 62, t: 26, s: 22, d: 17, dl: 0.4 },
  { ch: '22',         l: 24, t: 34, s: 24, d: 20, dl: 1.9 },
  { ch: 'hero',       l: 20, t: 16, s: 22, d: 18, dl: 2.9 },
];
// ⚡ Viktorina — 12 savol, faqat shu dars bo'yicha; to'g'ri javob 3/3/3/3: A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12 (MD «Viktorina»)
const QUIZ_BANK = [
  { q: { uz: 'Qahramon balandroq sakrashi uchun qaysi son o\'zgaradi?', ru: 'Какое число меняют, чтобы герой прыгал выше?' }, opts: [{ uz: '`jumpPower`', ru: '`jumpPower`' }, { uz: '`coinValue`', ru: '`coinValue`' }, { uz: '`startSpeed`', ru: '`startSpeed`' }, { uz: '`startLives`', ru: '`startLives`' }], correct: 0 },
  { q: { uz: '`const coinValue = 25;` — bitta tanga necha ochko beradi?', ru: '`const coinValue = 25;` — сколько очков даёт одна монета?' }, opts: [{ uz: '10 ochko', ru: '10 очков' }, { uz: '25 ochko', ru: '25 очков' }, { uz: '50 ochko', ru: '50 очков' }, { uz: '0 ochko', ru: '0 очков' }], correct: 1 },
  { q: { uz: 'Siz yozgan o\'yin nomi ekranda qayerda chiqadi?', ru: 'Где на экране появляется название игры, которое вы написали?' }, opts: [{ uz: 'Ochko yonida, tepada', ru: 'Рядом с очками, вверху' }, { uz: 'Qahramonning ustida', ru: 'Над героем' }, { uz: 'Boshlash kartochkasida', ru: 'На стартовой карточке' }, { uz: "O'yin tugagach, pastda", ru: "Внизу, когда игра закончится" }], correct: 2 },
  { q: { uz: 'Tortishish 0 bo\'lsa, sakragan qahramon nima qiladi?', ru: 'Что сделает прыгнувший герой, если притяжение 0?' }, opts: [{ uz: 'Odatdagidek yerga tushadi', ru: 'Как обычно опустится на землю' }, { uz: 'Joyidan qimirlamaydi', ru: 'Не сдвинется с места' }, { uz: 'Sekin-asta pastga tushadi', ru: 'Медленно опустится вниз' }, { uz: 'Uchib ketadi, qaytmaydi', ru: 'Улетит и не вернётся' }], correct: 3 },
  { q: { uz: 'Kodda g\'alati son turibdi. Kompyuter nima qiladi?', ru: 'В коде странное число. Что сделает компьютер?' }, opts: [{ uz: 'Uni aynan bajaradi', ru: 'Выполнит его в точности' }, { uz: "Xatoni o'zi tuzatadi", ru: "Сам исправит ошибку" }, { uz: "Qatorni o'tkazib yuboradi", ru: "Пропустит строку" }, { uz: "Ustozdan so'rab bajaradi", ru: "Спросит преподавателя" }], correct: 0 },
  { q: { uz: 'Qahramon rangi kodda qayerda yozilgan?', ru: 'Где в коде записан цвет героя?' }, opts: [{ uz: 'Kod boshidagi sozlamalarda', ru: 'В настройках в начале кода' }, { uz: "O'yinni chizadigan qatorlarda", ru: "В строках, которые рисуют игру" }, { uz: "Rang kodda yo'q, u rasmda", ru: "Цвета в коде нет, он в картинке" }, { uz: "O'yin nomi yozilgan qatorda", ru: "В строке с названием игры" }], correct: 1 },
  { q: { uz: 'Tezlik minus 4 bo\'ldi. O\'yinda nima bo\'ladi?', ru: 'Скорость стала минус 4. Что будет в игре?' }, opts: [{ uz: 'Qahramon ikki barobar tezlashadi', ru: 'Герой ускорится в два раза' }, { uz: "Kompyuter xato berib to'xtaydi", ru: "Компьютер выдаст ошибку и остановится" }, { uz: 'Olam teskari tomonga suriladi', ru: 'Мир поедет в обратную сторону' }, { uz: "Hech narsa o'zgarmaydi", ru: "Ничего не изменится" }], correct: 2 },
  { q: { uz: 'Jon 100 ta bo\'lsa, o\'yin tepasida nima bo\'ladi?', ru: 'Что будет вверху игры, если жизней 100?' }, opts: [{ uz: '«100» degan son chiqadi', ru: 'Появится число «100»' }, { uz: "Hech narsa o'zgarmaydi", ru: "Ничего не изменится" }, { uz: "Jon belgilari ko'rinmaydi", ru: "Значки жизней не видны" }, { uz: 'Jon belgilari ochkoni yopadi', ru: 'Значки жизней закроют очки' }], correct: 3 },
  { q: { uz: 'Sakrash kuchi 13 dan 26 ga oshdi. Qahramon qanchalik baland sakraydi?', ru: 'Сила прыжка выросла с 13 до 26. Насколько высоко прыгнет герой?' }, opts: [{ uz: "To'rt barobar baland", ru: "В четыре раза выше" }, { uz: 'Ikki barobar baland', ru: 'В два раза выше' }, { uz: 'Avvalgidek baland', ru: 'Так же, как раньше' }, { uz: 'Ikki barobar past', ru: 'В два раза ниже' }], correct: 0 },
  { q: { uz: 'Telefonda qahramonni qanday sakratasiz?', ru: 'Как заставить героя прыгнуть на телефоне?' }, opts: [{ uz: 'Telefonni silkitib', ru: 'Потрясти телефон' }, { uz: 'Ekranga tegib', ru: 'Коснуться экрана' }, { uz: 'Ovoz chiqarib', ru: 'Издать звук' }, { uz: 'Yon tugmani bosib', ru: 'Нажать боковую кнопку' }], correct: 1 },
  { q: { uz: "Flappy Bird'ni nechta odam yasagan?", ru: "Сколько человек сделали Flappy Bird?" }, opts: [{ uz: '1000 dan ortiq odam', ru: 'Больше 1000 человек' }, { uz: "O'nta dasturchi", ru: "Десять разработчиков" }, { uz: 'Bitta dasturchi', ru: 'Один разработчик' }, { uz: 'Yuzta dasturchi', ru: 'Сто разработчиков' }], correct: 2 },
  { q: { uz: 'GTA V ustida nechta odam ishlagan?', ru: 'Сколько человек работали над GTA V?' }, opts: [{ uz: 'Bitta dasturchi', ru: 'Один разработчик' }, { uz: "O'nta dasturchi", ru: "Десять разработчиков" }, { uz: 'Yuzta dasturchi', ru: 'Сто разработчиков' }, { uz: '1000 dan ortiq', ru: 'Больше 1000' }], correct: 3 },
];


const CsNeonBolt = ({ flip }) => (
  <span className={`csn-boltwrap ${flip ? 'flip' : ''}`} aria-hidden="true">
    <svg className="csn-bolt" viewBox="0 0 60 100">
      <defs><linearGradient id="csnb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#B08CFF" /></linearGradient></defs>
      <path d="M38 4 L10 52 L27 52 L20 96 L52 40 L33 40 Z" fill="url(#csnb)" stroke="rgba(255,255,255,.65)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
    <i className="cs-spark s1" /><i className="cs-spark s2" /><i className="cs-spark s3" />
  </span>
);
const CsWordmark = ({ onClick, disabled, hint, stats = true, bolt = true, liveOn = false }) => {
  const clickable = !!onClick && !disabled;
  const [charge, setCharge] = useState(false);
  const fire = () => {
    if (!clickable || charge) return;
    setCharge(true);
    setTimeout(onClick, 430);
    setTimeout(() => setCharge(false), 900);
  };
  return (
    <div
      className={`cs-cap ${clickable ? 'cs-clickable' : ''} ${disabled ? 'cs-off' : ''} ${liveOn ? 'cs-live' : ''} ${charge ? 'cs-charging' : ''}`}
      {...(clickable ? { role: 'button', tabIndex: 0, onClick: fire, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); } } } : {})}
    >
      <span className="cs-ring" aria-hidden="true" />
      <div className="cs-sky" aria-hidden="true">
        {QZ_BG_SHAPES.map((s, i) => (
          <span key={i} className={`cs-tok ${i % 2 ? 'back' : 'front'}`} style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: `clamp(9px, ${Math.round(s.s * 0.4)}px, ${Math.round(s.s * 0.6)}px)`, '--d': `${s.d}s`, animationDelay: `-${s.dl * 3}s` }}>{tr(s.ch)}</span>
        ))}
        {[[14, 30, 24], [38, 66, 15], [57, 20, 27], [76, 60, 18], [88, 36, 13]].map(([l, t, w], i) => (
          <i key={i} className="cs-dash" style={{ left: `${l}%`, top: `${t}%`, width: w, animationDelay: `-${i * 1.7}s` }} />
        ))}
        <span className="cs-thunder" />
      </div>
      <div className="cs-row">
        {bolt && <CsNeonBolt />}
        <div className="cs-word" data-text="CODE STRIKE" aria-label="CodeStrike">CODE STRIKE</div>
        {bolt && <CsNeonBolt flip />}
      </div>
      {stats && (
        <div className="cs-hud">
          <span className="cs-hud-i"><b>{QUIZ_BANK.length}</b> {tr({ uz: 'SAVOL', ru: 'ВОПРОСОВ' })}</span>
          <span className="cs-hud-dot">·</span>
          <span className="cs-hud-i"><b>{QUIZ_MS / 1000}</b> {tr({ uz: 'SONIYA', ru: 'СЕКУНД' })}</span>
          <span className="cs-hud-dot">·</span>
          <span className="cs-hud-i">🏆 PODIUM</span>
        </div>
      )}
      {hint && <span className={`cs-enter ${disabled ? 'wait' : ''}`}>{tr(hint)}</span>}
      {liveOn && <span className="cs-livedot"><i />LIVE</span>}
      {charge && <span className="cs-portal" aria-hidden="true" />}
    </div>
  );
};
// ===== ⚡ MUSTAHKAMLASH-JANG (Kahoot arena) — signal zonasi: 100+ (test <100, praktika 500+ bilan to'qnashmaydi) =====
const QUIZ_BASE_IDX = 100;
const QUIZ_COLORS = ['#FF5A2C', '#0FA6D6', '#F5A623', '#22A05C']; // CodeStrike palitrasi: coral · ocean · sun · leaf
const QUIZ_SHAPES = ['▲', '◆', '●', '■'];
const quizPts = (elapsedMs) => elapsedMs <= 500 ? 1000 : Math.max(0, Math.round(1000 * (1 - (Math.min(elapsedMs, QUIZ_MS) / QUIZ_MS) / 2)));
// Bitta o'yinchining barcha javoblaridan yakuniy hisob (hamma klientda bir xil chiqadi)
const quizScore = (rows) => {
  const byQ = {};
  rows.forEach(r => { byQ[r.screen_idx - QUIZ_BASE_IDX] = r; });
  let pts = 0, streak = 0, maxStreak = 0, ok = 0;
  for (let i = 0; i < QUIZ_BANK.length; i++) {
    const a = byQ[i];
    if (a && a.correct) { streak++; maxStreak = Math.max(maxStreak, streak); ok++; pts += quizPts(a.elapsed_ms) + (streak >= 2 ? 100 : 0); }
    else streak = 0;
  }
  return { pts, ok, maxStreak };
};

// Aylana taymer — vaqt kamaygani sari yashil → sariq → qizil
function QzTimer({ remaining }) {
  const R = 26, C = 2 * Math.PI * R;
  const frac = Math.max(0, Math.min(1, remaining / QUIZ_MS));
  const sec = Math.ceil(remaining / 1000);
  const col = remaining > 10000 ? '#2BD97C' : remaining > 5000 ? '#FFC94D' : '#FF5A5A';
  return (
    <div className={`qz-timer ${remaining <= 5000 && remaining > 0 ? 'urgent' : ''}`}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={R} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="6" />
        <circle cx="32" cy="32" r={R} fill="none" stroke={col} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} transform="rotate(-90 32 32)" style={{ transition: 'stroke-dashoffset 0.12s linear, stroke 0.4s' }} />
      </svg>
      <span className="qz-timer-n" style={{ color: col }}>{sec}</span>
    </div>
  );
}

// Jonli fon: suzuvchi uchqunlar + «web» chiziqlari + kod tokenlari (canvas)
function QzFX() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const ctx = cv.getContext('2d'); const DPR = Math.min(2, window.devicePixelRatio || 1);
    let W = 1, H = 1, raf = 0;
    const size = () => { W = cv.width = Math.max(1, cv.offsetWidth * DPR); H = cv.height = Math.max(1, cv.offsetHeight * DPR); };
    size(); window.addEventListener('resize', size);
    // Arena tokenlari — SHU darsning mavzusidan (arxitektura): dekorativ suzuvchi kod-bo'laklari
    const TOK = ['hero', 'coins[i]', 'jump()', 'prompt', 'if', 'for', '{ }', '[ ]', 'const', 'score'];
    const em = [], toks = [];
    for (let i = 0; i < 26; i++) em.push({ x: Math.random() * W, y: Math.random() * H, z: .3 + Math.random() * .7, ph: Math.random() * 6.28, sw: .3 + Math.random() * .6 });
    for (let i = 0; i < 9; i++) toks.push({ x: Math.random() * W, y: Math.random() * H, z: .4 + Math.random() * .9, vx: (Math.random() - .5) * .16, t: TOK[i % TOK.length], r: (Math.random() - .5) * .5 });
    const draw = (tm) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of em) { p.y -= (.15 + p.z * .35) * DPR; p.x += Math.sin(tm / 1400 + p.ph) * p.sw * DPR * .35; if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; } }
      ctx.lineWidth = 1 * DPR;
      for (let a = 0; a < em.length; a++) for (let b = a + 1; b < em.length; b++) { const dx = em[a].x - em[b].x, dy = em[a].y - em[b].y, d = Math.sqrt(dx * dx + dy * dy), mx = 95 * DPR; if (d < mx) { ctx.strokeStyle = 'rgba(150,95,255,' + (.11 * (1 - d / mx)) + ')'; ctx.beginPath(); ctx.moveTo(em[a].x, em[a].y); ctx.lineTo(em[b].x, em[b].y); ctx.stroke(); } }
      for (const p of em) { const s = (1.3 + p.z * 2.2) * DPR, tw = .22 + p.z * .3 + Math.sin(tm / 600 + p.ph) * .1; ctx.fillStyle = 'rgba(205,175,255,' + tw + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, 6.29); ctx.fill(); }
      for (const t of toks) { t.x += t.vx * DPR; t.y -= (.08 + t.z * .12) * DPR; if (t.y < -34) t.y = H + 34; if (t.x < -50) t.x = W + 50; if (t.x > W + 50) t.x = -50; ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(t.r * .12); ctx.font = '700 ' + ((13 + t.z * 22) * DPR) + 'px "JetBrains Mono",monospace'; ctx.fillStyle = 'rgba(190,150,255,' + (.05 + t.z * .07) + ')'; ctx.textAlign = 'center'; ctx.fillText(t.t, 0, 0); ctx.restore(); }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="qz-fx" aria-hidden="true" />;
}

function QuizArena({ live, onClose, startSolo }) {
  const isMentor = live.mode === 'mentor';
  const isStudent = live.mode === 'student';
  const [soloMode, setSoloMode] = useState(!!startSolo);
  const [arenaRun] = useState(() => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)); // BUG-01 v2: shu ochilishning o'yin-ID'si (yopib qayta ochish — yangi o'yin)
  const solo = soloMode || (!isMentor && !isStudent);
  const soloRef = useRef(solo);
  soloRef.current = solo;
  const [phase, setPhase] = useState('lobby'); // lobby | q | reveal | done
  const [qi, setQi] = useState(-1);
  const [remaining, setRemaining] = useState(QUIZ_MS);
  const [myAnswers, setMyAnswers] = useState({}); // {qi: {picked, correct, elapsed}}
  const [players, setPlayers] = useState([]);
  const [qRows, setQRows] = useState([]);
  const [answeredN, setAnsweredN] = useState(0);
  const [classEnded, setClassEnded] = useState(false);
  const seenQRef = useRef(-1);
  const qStartRef = useRef(0);
  const deadlineRef = useRef(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // O'quvchi sahifani yangilagan bo'lsa — o'z javoblarini serverdan tiklaymiz
  useEffect(() => {
    if (!isStudent || solo || !live.playerId) return;
    liveQuizAnswers(live.pin).then(rows => {
      const mine = {};
      rows.filter(r => r.player_id === live.playerId).forEach(r => { mine[r.screen_idx - QUIZ_BASE_IDX] = { picked: r.picked, correct: r.correct, elapsed: r.elapsed_ms }; });
      setMyAnswers(m => ({ ...mine, ...m }));
    }).catch(() => {});
  }, []); // eslint-disable-line

  // Jonli sinxron: 1.2s polling — savol/natija/yakun fazalari serverdan keladi.
  useEffect(() => {
    if (soloRef.current) return;
    let on = true, t = null;
    const tick = async () => {
      if (soloRef.current) return;
      try {
        const row = await liveGet(live.pin);
        if (!on) return;
        if (row) {
          const st = row.quiz_state || 'off', q = row.quiz_q ?? -1;
          if (st === 'q' && q !== seenQRef.current) {
            if (!isMentor && typeof live.arenaStart === 'function') live.arenaStart(arenaRun); // BUG-01 v2
            seenQRef.current = q; qStartRef.current = Date.now();
            deadlineRef.current = Date.now() + QUIZ_MS - (isMentor ? 0 : 700);
            setQi(q); setRemaining(deadlineRef.current - Date.now()); setPhase('q'); setAnsweredN(0);
          } else if (st === 'r') {
            if (q !== seenQRef.current) { seenQRef.current = q; setQi(q); }
            setPhase(p => p === 'done' ? p : 'reveal');
          }
          else if (st === 'done') { setPhase('done'); if (!isMentor && typeof live.arenaDone === 'function') live.arenaDone(); }
        }
        const st1 = row ? (row.quiz_state || 'off') : null;
        const ph = st1 === 'r' ? 'reveal' : st1 === 'done' ? 'done' : st1 === 'lobby' ? 'lobby' : st1 === 'q' ? 'q' : phaseRef.current;
        if (on) setClassEnded(!row || row.status === 'ended');
        if (ph === 'lobby' || ph === 'reveal' || ph === 'done' || phaseRef.current === 'reveal') {
          const [pl, qa] = await Promise.all([livePlayers(live.pin), liveQuizAnswers(live.pin)]);
          if (on) { setPlayers(pl); setQRows(qa); }
        } else if (ph === 'q' && isMentor) {
          const [pl, qa] = await Promise.all([livePlayers(live.pin), liveAnswers(live.pin, QUIZ_BASE_IDX + seenQRef.current)]);
          if (on) { setPlayers(pl); setAnsweredN(qa.length); }
        }
      } catch {}
      if (on) t = setTimeout(tick, 1200);
    };
    tick();
    return () => { on = false; clearTimeout(t); };
  }, []); // eslint-disable-line

  // Taymer — 100ms; vaqt tugasa javob ochiladi. MENTOR serverni ham 'r' ga o'tkazadi.
  useEffect(() => {
    if (phase !== 'q') return;
    const iv = setInterval(() => {
      const rem = deadlineRef.current - Date.now();
      setRemaining(rem > 0 ? rem : 0);
      if (rem <= 0) {
        clearInterval(iv);
        setPhase('reveal');
        if (isMentor && !soloRef.current) ctrl('r', seenQRef.current);
      }
    }, 100);
    return () => clearInterval(iv);
  }, [phase, qi]); // eslint-disable-line

  const ctrl = async (state, q) => {
    try {
      await live.quizControl(state, q);
      if (state === 'q') { seenQRef.current = q; qStartRef.current = Date.now(); deadlineRef.current = Date.now() + QUIZ_MS; setQi(q); setRemaining(QUIZ_MS); setPhase('q'); setAnsweredN(0); }
      else if (state === 'r' || state === 'done') {
        setPhase(state === 'r' ? 'reveal' : 'done');
        Promise.all([livePlayers(live.pin), liveQuizAnswers(live.pin)]).then(([pl, qa]) => { setPlayers(pl); setQRows(qa); }).catch(() => {});
      }
    } catch {}
  };
  const soloStart = (i) => { if (typeof live.arenaStart === 'function') live.arenaStart(arenaRun); seenQRef.current = i; qStartRef.current = Date.now(); deadlineRef.current = Date.now() + QUIZ_MS; setQi(i); setRemaining(QUIZ_MS); setPhase('q'); };
  const soloNext = () => { const n = qi + 1; if (n >= QUIZ_BANK.length) { setPhase('done'); if (typeof live.arenaDone === 'function') live.arenaDone(); } else soloStart(n); };
  const soloReplay = () => { if (typeof live.arenaDone === 'function') live.arenaDone(); setSoloMode(true); setMyAnswers({}); soloStart(0); }; // BUG-01: qayta o'yin — mashq, CodeStrike natijasiga yozilmaydi
  const startPractice = () => { if (typeof live.arenaDone === 'function') live.arenaDone(); setSoloMode(true); setMyAnswers({}); soloStart(0); };

  const answer = (i) => {
    if (phase !== 'q' || isMentor || myAnswers[qi]) return;
    const elapsed = Math.min(QUIZ_MS, Date.now() - qStartRef.current);
    const correct = i === QUIZ_BANK[qi].correct;
    setMyAnswers(m => ({ ...m, [qi]: { picked: i, correct, elapsed } }));
    if (!soloMode && typeof live.submitAnswer === 'function') live.submitAnswer(QUIZ_BASE_IDX + qi, `quiz-${qi}`, i, correct, elapsed); // F-1023-01: jonli va solo birinchi o'yin hisob (codestrike); mashq (soloMode) emas
    if (solo) setPhase('reveal');
  };

  const streakUpTo = (k) => { let s = 0; for (let i = 0; i <= k; i++) { if (myAnswers[i]?.correct) s++; else s = 0; } return s; };
  const myPtsFor = (k) => { const a = myAnswers[k]; if (!a || !a.correct) return 0; return quizPts(a.elapsed) + (streakUpTo(k) >= 2 ? 100 : 0); };

  const board = players.map(p => { const s = quizScore(qRows.filter(r => r.player_id === p.id)); return { id: p.id, nickname: p.nickname, ...s }; }).sort(arenaOrder(players)); // teng ochkoda — oldin qo'shilgan yuqorida; LMS podiumi bilan bitta qoida (28.10)
  const myRank = live.playerId ? board.findIndex(b => b.id === live.playerId) : -1;
  const soloRows = Object.entries(myAnswers).map(([k, v]) => ({ player_id: 'me', screen_idx: QUIZ_BASE_IDX + Number(k), correct: v.correct, elapsed_ms: v.elapsed }));
  const soloScore = quizScore(soloRows);

  const Q = qi >= 0 && qi < QUIZ_BANK.length ? QUIZ_BANK[qi] : null;
  const counts = Q ? Q.opts.map((_, i) => {
    if (solo) return myAnswers[qi]?.picked === i ? 1 : 0;
    let n = qRows.filter(r => r.screen_idx === QUIZ_BASE_IDX + qi && r.picked === i).length;
    const mine = myAnswers[qi];
    if (mine && mine.picked === i && live.playerId && !qRows.some(r => r.player_id === live.playerId && r.screen_idx === QUIZ_BASE_IDX + qi)) n++;
    return n;
  }) : [];
  const lastQ = qi >= QUIZ_BANK.length - 1;
  // Javob ochilgach keyingi savolga avto o'tish (F-0922-03). Soat faqat MENTOR
  // brauzerida; o'quvchilar server orqali ergashadi. Oxirgi savolda avto YO'Q —
  // «G'oliblarni e'lon qilish» mentorning daqiqasi.
  const autoNext = useAutoNext({
    on: phase === 'reveal' && isMentor && !solo && !lastQ,
    onFire: () => ctrl('q', qi + 1),
    qKey: qi,
  });
  const my = qi >= 0 ? myAnswers[qi] : null;

  const closeArena = () => {
    if (isMentor && !solo && phase !== 'done') {
      if (typeof window !== 'undefined' && !window.confirm(tr({ uz: "Test hali yakunlanmadi — yopsangiz o'quvchilar arenada kutib qoladi.\nBaribir yopilsinmi?", ru: 'Тест ещё не завершён — если закрыть, ученики останутся ждать на арене.\nВсё равно закрыть?' }))) return;
    }
    onClose();
  };

  return (
    <div className="qz-arena">
      <div className="qz-bg" aria-hidden="true">
        {QZ_BG_SHAPES.map((s, i) => (
          <span key={i} className="qz-shp" style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: s.s, color: s.c, animationDuration: `${s.d}s`, animationDelay: `${s.dl}s` }}>{tr(s.ch)}</span>
        ))}
      </div>
      <QzFX />
      <button className="qz-x" onClick={closeArena} aria-label={tr({ uz: 'Yopish', ru: 'Закрыть' })}>✕</button>

      {classEnded && isStudent && !solo && phase !== 'done' && (
        <div className="qz-endnote fade-step">
          <span>{tr({ uz: "⚠️ Jonli dars yakunlandi — CodeStrike to'xtadi.", ru: '⚠️ Живой урок завершён — CodeStrike остановлен.' })}</span>
          <button className="qz-btn" onClick={closeArena}>{tr({ uz: 'Yopish', ru: 'Закрыть' })}</button>
        </div>
      )}

      {phase === 'lobby' && (
        <div className="qz-view fade-step">
          <CsWordmark />
          <p className="qz-sub" style={{ marginTop: -4 }}>{tr({ uz: "Tezroq to'g'ri bossangiz — ko'proq ball. Ketma-ket to'g'ri javoblar 🔥 bonus beradi!", ru: 'Чем быстрее верный ответ — тем больше баллов. Верные ответы подряд дают 🔥 бонус!' })}</p>
          {!solo && (
            <div className="qz-lobby-players">
              {players.map(p => <span key={p.id} className={`qz-pchip ${p.id === live.playerId ? 'me' : ''}`}>{p.nickname}</span>)}
              {players.length === 0 && <span className="qz-dimtxt">{tr({ uz: "O'quvchilar kutilmoqda…", ru: 'Ждём учеников…' })}</span>}
            </div>
          )}
          {isMentor && <button className="qz-btn big" disabled={players.length === 0} onClick={() => ctrl('q', 0)}>{tr({ uz: '▶ Testni boshlash', ru: '▶ Начать тест' })}</button>}
          {isStudent && !solo && <p className="qz-waitmsg">{tr({ uz: '⏳ Mentor testni boshlashini kuting…', ru: '⏳ Ждите, пока ментор начнёт тест…' })}</p>}
          {solo && <button className="qz-btn big" onClick={() => soloStart(0)}>{tr({ uz: '▶ Boshlash', ru: '▶ Начать' })}</button>}
        </div>
      )}

      {phase === 'q' && Q && (
        <div className="qz-view qz-qview fade-step" key={`q${qi}`}>
          <div className="qz-top">
            <span className="qz-count">{tr({ uz: 'Savol', ru: 'Вопрос' })} <b>{qi + 1}</b>/{QUIZ_BANK.length}</span>
            <QzTimer remaining={remaining} />
            {isMentor
              ? <span className="qz-ansn">📨 {answeredN}/{players.length}</span>
              : <span className="qz-ansn">{streakUpTo(qi - 1) >= 2 ? `🔥 x${streakUpTo(qi - 1)}` : ' '}</span>}
          </div>
          <h2 className="qz-q">{fmtCode(tr(Q.q))}</h2>
          <div className="qz-grid">
            {Q.opts.map((o, i) => {
              const pickedThis = my && my.picked === i;
              return (
                <button key={i} className={`qz-tile ${my ? (pickedThis ? 'picked' : 'faded') : ''}`} style={{ background: QUIZ_COLORS[i] }} disabled={isMentor || !!my} onClick={() => answer(i)}>
                  <span className="qz-shape">{QUIZ_SHAPES[i]}</span>
                  <span className="qz-opt">{fmtCode(tr(o))}</span>
                  {pickedThis && <span className="qz-pbadge">✔</span>}
                </button>
              );
            })}
          </div>
          {my && !isMentor && !solo && <p className="qz-waitmsg">{tr({ uz: '✔ Javob qabul qilindi — natijani kuting…', ru: '✔ Ответ принят — ждите результат…' })}</p>}
          {isMentor && (
            <div className="qz-mrow">
              {answeredN >= players.length && players.length > 0 && <span className="qz-allin">{tr({ uz: '✓ Hamma javob berdi!', ru: '✓ Все ответили!' })}</span>}
              <button className="qz-btn" onClick={() => ctrl('r', qi)}>{tr({ uz: '⏹ Natijani ochish', ru: '⏹ Открыть результат' })}</button>
            </div>
          )}
        </div>
      )}

      {phase === 'reveal' && Q && (
        <div className="qz-view qz-qview fade-step" key={`r${qi}`}>
          <div className="qz-top">
            <span className="qz-count">{tr({ uz: 'Savol', ru: 'Вопрос' })} <b>{qi + 1}</b>/{QUIZ_BANK.length} — {tr({ uz: 'natija', ru: 'результат' })}</span>
          </div>
          <h2 className="qz-q">{fmtCode(tr(Q.q))}</h2>
          <div className="qz-grid">
            {Q.opts.map((o, i) => {
              const win = i === Q.correct;
              const pickedThis = my && my.picked === i;
              return (
                <div key={i} className={`qz-tile rv ${win ? 'win' : 'lose'} ${pickedThis ? 'picked' : ''}`} style={{ background: QUIZ_COLORS[i] }}>
                  <span className="qz-shape">{QUIZ_SHAPES[i]}</span>
                  <span className="qz-opt">{fmtCode(tr(o))}</span>
                  <span className="qz-cnt">{win ? '✓ ' : ''}{counts[i]}</span>
                </div>
              );
            })}
          </div>
          {!isMentor && (
            <div className={`qz-res ${my?.correct ? 'good' : 'bad'}`}>
              {my?.correct
                ? <><span className="qz-res-pts">+{myPtsFor(qi)}</span><span className="qz-res-t">{tr({ uz: 'ball', ru: 'баллов' })}{streakUpTo(qi) >= 2 ? ` · 🔥 x${streakUpTo(qi)} streak` : ''}</span></>
                : <span className="qz-res-t">{my ? tr({ uz: "Adashdingiz — 0 ball. Keyingisida olasiz.", ru: 'Мимо — 0 баллов. Возьмёте на следующем.' }) : tr({ uz: "Vaqt tugadi — 0 ball. Keyingisida tezroq javob bering.", ru: 'Время вышло — 0 баллов. В следующий раз отвечайте быстрее.' })}</span>}
              {!solo && myRank >= 0 && <span className="qz-res-rank">{tr({ uz: 'Siz hozir:', ru: 'Вы сейчас:' })} {myRank + 1}{tr({ uz: "-o'rin", ru: '-е место' })}</span>}
            </div>
          )}
          {!solo && (
            <div className="qz-board">
              <div className="qz-board-h">🏆 TOP-5</div>
              {board.slice(0, 5).map((b, i) => (
                <div key={b.id} className={`qz-brow ${b.id === live.playerId ? 'me' : ''}`}>
                  <span className="qz-brank">{i + 1}</span><span className="qz-bname">{b.nickname}</span>
                  {b.maxStreak >= 2 && <span className="qz-bstreak">🔥</span>}
                  <span className="qz-bpts">{b.pts}</span>
                </div>
              ))}
            </div>
          )}
          {isMentor && <button className="qz-btn big" onClick={() => lastQ ? ctrl('done', qi) : autoNext.fireNow()}>{lastQ ? tr({ uz: "🏁 G'oliblarni e'lon qilish", ru: '🏁 Объявить победителей' }) : tr({ uz: 'Keyingi savol →', ru: 'Следующий вопрос →' })}</button>}
          {isMentor && !lastQ && <button className="qz-btn ghost qz-auto" onClick={autoNext.auto ? autoNext.pause : autoNext.resume} title={tr({ uz: "Avto o'tishni to'xtatish — javobni tushuntirish uchun (arena oxirigacha)", ru: 'Остановить авто-переход — чтобы объяснить ответ (до конца арены)' })}>{autoNext.auto ? `${tr({ uz: "To'xtatish", ru: 'Пауза' })}${autoNext.sec ? ` · ${autoNext.sec}` : ''}` : tr({ uz: '▶ Avto', ru: '▶ Авто' })}</button>}
          {solo && <button className="qz-btn big" onClick={soloNext}>{lastQ ? tr({ uz: "🏁 Natijani ko'rish", ru: '🏁 Посмотреть результат' }) : tr({ uz: 'Keyingi →', ru: 'Дальше →' })}</button>}
        </div>
      )}

      {phase === 'done' && (
        <div className="qz-view fade-step">
          <Confetti />
          <h2 className="qz-h">{tr({ uz: '🏆 Test yakunlandi!', ru: '🏆 Тест завершён!' })}</h2>
          {solo ? (
            <div className="qz-solo-res">
              <div className="qz-solo-pts">{soloScore.pts}</div>
              <p className="qz-sub">{tr({ uz: 'ball', ru: 'баллов' })} · {soloScore.ok}/{QUIZ_BANK.length} {tr({ uz: "to'g'ri", ru: 'верно' })}{soloScore.maxStreak >= 2 ? ` · ${tr({ uz: 'eng uzun streak', ru: 'лучший стрик' })} 🔥x${soloScore.maxStreak}` : ''}</p>
              <button className="qz-btn big" onClick={soloReplay}>{tr({ uz: '↻ Qayta ishlash', ru: '↻ Пройти заново' })}</button>
            </div>
          ) : (
            <>
              <div className="qz-pod">
                {[1, 0, 2].map(rank => {
                  const b = board[rank];
                  return (
                    <div key={rank} className={`qz-pod-col p${rank + 1} ${b && b.id === live.playerId ? 'me' : ''}`}>
                      {rank === 0 && <span className="qz-crown">👑</span>}
                      <span className="qz-pod-medal">{['🥇', '🥈', '🥉'][rank]}</span>
                      <span className="qz-pod-name">{b ? b.nickname : '—'}</span>
                      {b && <span className="qz-pod-pts">{b.pts} {tr({ uz: 'ball', ru: 'баллов' })} · {b.ok}/{QUIZ_BANK.length}</span>}
                      <div className="qz-pod-bar" />
                    </div>
                  );
                })}
              </div>
              {myRank >= 0 && <p className="qz-mypl">{tr({ uz: 'Siz', ru: 'Вы' })} — <b>{myRank + 1}{tr({ uz: "-o'rin", ru: '-е место' })}</b> · {board[myRank].pts} {tr({ uz: 'ball', ru: 'баллов' })}</p>}
              <div className="qz-board wide">
                {board.map((b, i) => (
                  <div key={b.id} className={`qz-brow ${b.id === live.playerId ? 'me' : ''}`}>
                    <span className="qz-brank">{i + 1}</span><span className="qz-bname">{b.nickname}</span>
                    {b.maxStreak >= 2 && <span className="qz-bstreak">🔥x{b.maxStreak}</span>}
                    <span className="qz-bok">{b.ok}/{QUIZ_BANK.length}</span>
                    <span className="qz-bpts">{b.pts}</span>
                  </div>
                ))}
              </div>
              {isStudent && <button className="qz-btn" onClick={startPractice}>{tr({ uz: '↻ Testni qayta ishlash — mashq (jadvalga yozilmaydi)', ru: '↻ Пройти тест заново — практика (в таблицу не идёт)' })}</button>}
            </>
          )}
          <button className="qz-btn ghost" onClick={closeArena}>{tr({ uz: 'Arenani yopish', ru: 'Закрыть арену' })}</button>
        </div>
      )}
    </div>
  );
}



// ============================================================ LESSON ROOT — ({ lang, onFinished })
// Darsning o'z holati (o'yin sozlamalari, tajribalar, rekord, telefon, vazifalar) — bitta kalit; sahifa yangilansa joyida qoladi
const ISH_KALIT = 'ccCode:sinov-02-oyin-v1:ish';
// Rejim: LMS (liveToken) yoki LiveGate — AI Startup bilan bir xil (F-1130-03); QA saytida «self»ni yig'uvchi qo'yadi
const ISH_BOSH = { oyinim: { ...ASL }, birinchi: null, s2: {}, s3: { topildi: {}, karta: 'nom' }, s5: {}, rekord: { rejim: 'mashq', urinishlar: [] }, s9: {}, maosh: null, telefon: null };
const sonmi = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
const ishOqi = () => {
  try {
    const v = JSON.parse(localStorage.getItem(ISH_KALIT) || 'null');
    if (v && typeof v === 'object') {
      const o = { ...ASL, ...(v.oyinim || {}) };
      const oyinim = { nom: nomToza(o.nom), rang: rangToza(o.rang), tezlik: sonmi(o.tezlik, 1, 9) ? o.tezlik : ASL.tezlik, sakrash: sonmi(o.sakrash, 6, 26) ? o.sakrash : ASL.sakrash, tanga: sonmi(o.tanga, 0, 100) ? o.tanga : ASL.tanga };
      return { ...ISH_BOSH, ...v, oyinim };
    }
  } catch (_) { /* saqlov yopiq yoki buzuq — dars boshidan */ }
  return ISH_BOSH;
};
const ACH_BOSH = { missed: new Set(), miss: () => {}, practice: false };

export default function OyinimSinov({ lang: langProp, onFinished, liveToken }) {
  const lang = langProp || 'uz';
  __lang = lang;
  setLiveLang(lang);
  const savedRef = useRef(undefined);
  if (savedRef.current === undefined) savedRef.current = progRead(LESSON_META.lessonId, TOTAL_SCREENS);
  const saved = savedRef.current;
  const [screen, setScreen] = useState(() => saved ? Math.min(Math.max(saved.screen || 0, 0), TOTAL_SCREENS - 1) : 0);
  const [answers, setAnswers] = useState(() => (saved && saved.answers) || {});
  const startTimeRef = useRef(saved?.startedAt || Date.now());
  const [ish, setIsh] = useState(ishOqi);
  const yoz = useCallback((patch) => setIsh(p => ({ ...p, ...patch })), []);
  useEffect(() => { try { localStorage.setItem(ISH_KALIT, JSON.stringify(ish)); } catch (_) { /* saqlov yopiq — ish faqat shu ochilishda */ } }, [ish]);
  // Vazifa → hamyonga bitta belgi (bir vazifa bir marta) — SinovAsos useCoin (localStorage ccSinovCoin:<lessonId>)
  const coin = useCoin(LESSON_META.lessonId);
  const qosh = coin.qosh;
  const coinVal = useMemo(() => ({ soni: coin.soni, qosh: coin.qosh }), [coin.soni, coin.qosh]);
  const ishVal = useMemo(() => ({ ish, yoz }), [ish, yoz]);
  // ETALON — 1920px: keng oynada proportsional kattalashadi, <=1920 da z=1
  useEffect(() => {
    const upd = () => { const z = Math.min(1.5, Math.max(1, Math.min(window.innerWidth / 1920, window.innerHeight / 1000))); document.documentElement.style.setProperty('--lz', String(Math.round(z * 1000) / 1000)); };
    upd(); window.addEventListener('resize', upd); return () => window.removeEventListener('resize', upd);
  }, []);
  const answerKey = { ...INLINE_KEYS, ...Object.fromEntries(QUIZ_BANK.map((q, i) => [`quiz-${i}`, q.correct])) };
  const live = useLiveSession(LESSON_META.lessonId, answerKey, { liveToken, screenMeta: SCREEN_META, arena: { total: QUIZ_BANK.length, quizMs: QUIZ_MS, baseIdx: QUIZ_BASE_IDX } });
  // Jonli dars — AI Startup bilan bir xil (1-dars, SystemArchitecture): server-progress, o'quvchi ustozdan oldinga o'tolmaydi
  const earnedRef = useRef(new Set());
  const setEarned = useCallback(() => {}, []);
  useServerProgress(live, { setScreen, setAnswers, setEarned, earnedRef, startTimeRef, total: TOTAL_SCREENS });
  const isStudentLive = live.mode === 'student' && live.status !== 'ended' && live.mentorAlive;
  const locked = isStudentLive && (screen + 1 > live.mentorScreen);
  useEffect(() => { live.reportScreen(screen); }, [screen, live.mode, live.pin]); // eslint-disable-line
  const next = () => setScreen(s => Math.min(s + 1, TOTAL_SCREENS - 1));
  const prev = () => setScreen(s => Math.max(s - 1, 0));
  const recordAnswer = (idx, data) => {
    setAnswers(a => ({ ...a, [idx]: data }));
    const m = SCREEN_META[idx];
    // test: to'g'ri javob (birinchi urinish) — vazifa
    if (m && m.scored && data && data.solved && data.correct === true) qosh(`s${idx}-savol`);
  };
  useEffect(() => {
    progWrite(LESSON_META.lessonId, { screen, answers, earned: [], missed: [], firstPass: null, startedAt: startTimeRef.current, total: TOTAL_SCREENS, savedAt: Date.now() });
  }, [screen, answers]);
  const finishLesson = () => {
    if (typeof live.holdFinish === 'function' && live.holdFinish(finishLesson)) return;
    progClear(LESSON_META.lessonId);
    live.endSession();
    const scoredMeta = SCREEN_META.filter(s => s.scored);
    const correctAnswers = SCREEN_META.map((s, i) => (s.scored ? answers[i] : null)).filter(Boolean).filter(a => a.correct).length;
    const payload = {
      lessonId: LESSON_META.lessonId, lessonTitle: LESSON_META.lessonTitle,
      durationSec: Math.floor((Date.now() - startTimeRef.current) / 1000),
      totalQuestions: scoredMeta.length, correctAnswers,
      scorePercent: scoredMeta.length ? Math.round((correctAnswers / scoredMeta.length) * 100) : 0,
      finalScore: 0, finalTotal: 0,
      passed: scoredMeta.length ? correctAnswers / scoredMeta.length >= 0.6 : false,
      answers: SCREEN_META.map((s, i) => answers[i]).filter(Boolean),
      ...buildResultDetails({ lessonId: LESSON_META.lessonId, screenMeta: SCREEN_META, answers, earned: new Set(), achievements: {}, arenaBank: QUIZ_BANK })
    };
    if (typeof onFinished === 'function') onFinished(sealPayload(LESSON_META.lessonId, payload));
  };

  const screens = [Screen0, Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen13, Screen14];
  const Current = screens[screen];
  return (
    <LangContext.Provider value={lang}>
      <style>{`
/* PRODUCTION: shu @import OLIB TASHLANADI — shriftlarni LMS yuklaydi (platform_contract). */
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,500&family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400&family=JetBrains+Mono:wght@400;500;700&display=swap');
        html, body { margin: 0; padding: 0; }
        .lesson-root, .lesson-root * { box-sizing: border-box; }
        .lesson-root { font-family: 'Manrope', system-ui, sans-serif; color: ${T.ink}; background: ${T.bg}; zoom: var(--lz, 1); height: calc(100dvh / var(--lz, 1)); overflow: hidden; -webkit-font-smoothing: antialiased; font-feature-settings: "ss01","cv11"; }
        .lesson-root h1,.lesson-root h2,.lesson-root h3,.lesson-root h4,.lesson-root h5,.lesson-root h6,.lesson-root p,.lesson-root ul,.lesson-root ol { margin: 0; padding: 0; }
        ${qolipCss(T)}
        ${kodAsosCss(T)}
        ${sinovAsosCss(T)}
        /* === Sinov darsi 2 — «O'yin va uning kodi»: o'yin oynasi (brauzer oynasi, 16:9), kod oynasi (bosiladigan qatorlar), balandlik o'lchagichi, telefon maketi; ekranlar 2, 3, 5, 6, 9, 11, 13. DE-227/228: maket bir qarashda taniladi === */
        .lesson-root .ko, .lesson-root .s5-qator code, .lesson-root .s11-kod, .lesson-root .s3-tab-q, .lesson-root .kv-son .q-chip { font-feature-settings: "liga" 0, "calt" 0; }
        /* o'yin oynasi */
        .oo { width: 100%; border-radius: 14px; overflow: hidden; background: ${OYNA.bosh}; border: 1.5px solid ${OYNA.boshChiz}; box-shadow: 0 22px 36px -24px rgba(${T.shadowBase}, 0.75), 0 6px 14px -8px rgba(${T.shadowBase}, 0.3); }
        .oo-bosh { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 4px 6px 4px 12px; background: ${OYNA.bosh}; border-bottom: 1px solid ${OYNA.boshChiz}; color: ${OYNA.matn}; font-size: 13px; }
        .oo-nuqta { display: flex; gap: 6px; margin-right: 2px; } .oo-nuqta i { width: 9px; height: 9px; border-radius: 50%; background: #FF5F57; }
        .oo-nuqta i:nth-child(2) { background: #FEBC2E; } .oo-nuqta i:nth-child(3) { background: #28C840; }
        .oo-tanga { display: flex; width: 16px; height: 16px; flex-shrink: 0; } .oo-tanga svg { width: 100%; height: 100%; }
        .oo-nom { font-weight: 800; letter-spacing: 0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
        .oo-joy { color: ${OYNA.xira}; font-weight: 700; border-bottom: 1.5px dashed ${OYNA.xira}; white-space: nowrap; }
        .oo-qayta { margin-left: auto; flex-shrink: 0; width: 30px; height: 28px; border-radius: 8px; border: 1px solid ${OYNA.boshChiz}; background: transparent; color: ${OYNA.matn}; font: 700 15px/1 'Manrope', sans-serif; cursor: pointer; transition: background 0.15s; }
        .oo-qayta:hover { background: ${OYNA.boshChiz}; } .oo-qayta:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 1px; }
        .oo-maydon { position: relative; width: 100%; aspect-ratio: 16 / 9; background: ${OYNA.bosh}; overflow: hidden; }
        .oo-iframe { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border: 0; background: ${OYNA.bosh}; }
        .lesson-root p.oo-izoh { font-size: 13.5px; line-height: 1.45; color: ${T.ink2}; }
        .lesson-root p.oo-izoh b { color: ${T.ink}; }
        /* kod oynasi — butun fayl, haqiqiy qator raqamlari; oraliq ichidagi qatorlar bosiladi */
        .ko { width: 100%; min-width: 0; border-radius: 14px; overflow: hidden; background: ${KOD_RANG.bg}; box-shadow: 0 18px 32px -22px rgba(${T.shadowBase}, 0.85), 0 4px 10px -6px rgba(${T.shadowBase}, 0.35); text-align: left; }
        .ko-bosh { display: flex; align-items: center; gap: 10px; min-height: 32px; padding: 5px 12px; background: ${KOD_RANG.bosh}; border-bottom: 1px solid ${KOD_RANG.chiziq}; }
        .ko-nuqta { display: inline-flex; gap: 6px; } .ko-nuqta i { width: 9px; height: 9px; border-radius: 50%; background: #FF5F57; } .ko-nuqta i:nth-child(2) { background: #FEBC2E; } .ko-nuqta i:nth-child(3) { background: #28C840; }
        .ko-fayl { font: 700 12px 'JetBrains Mono', monospace; color: ${KOD_RANG.nom}; letter-spacing: 0.02em; white-space: nowrap; }
        .ko-son { margin-left: auto; font: 600 11px 'Manrope', sans-serif; color: ${KOD_RANG.xira}; white-space: nowrap; }
        .ko-ed { position: relative; overflow: auto; max-height: calc(var(--ko-q, 9) * 21px + 14px); padding: 7px 0; scrollbar-width: thin; scrollbar-color: #2C3C5E transparent; overscroll-behavior: contain; }
        .ko-ich { display: flex; flex-direction: column; width: max-content; min-width: 100%; }
        .lesson-root .ko-q { display: flex; align-items: stretch; width: 100%; height: 21px; margin: 0; padding: 0 16px 0 0; border: 0; border-radius: 0; background: transparent; color: ${KOD_RANG.text}; font: 400 13px/21px 'JetBrains Mono', monospace; white-space: pre; text-align: left; cursor: default; }
        .ko-n { position: sticky; left: 0; z-index: 1; flex: 0 0 46px; padding-right: 10px; text-align: right; color: ${KOD_RANG.raqam}; background: ${KOD_RANG.bg}; user-select: none; -webkit-user-select: none; }
        .ko-k { padding-left: 6px; }
        .ko-q.tash { opacity: 0.36; }
        .lesson-root .ko-q.bos { cursor: pointer; }
        .ko-q.bos:hover, .ko-q.bos:hover .ko-n { background: #1D2332; }
        .ko-q.bos:focus-visible { outline: 2px solid ${T.accent}; outline-offset: -2px; }
        .ko-q.yon { background: rgba(255, 211, 128, 0.13); box-shadow: inset 3px 0 0 ${KOD_RANG.yon}; } .ko-q.yon .ko-n { background: #2D2E31; color: ${KOD_RANG.yon}; }
        .ko-q.ozg { background: rgba(255, 211, 128, 0.18); } .ko-q.ozg .ko-n { background: #393735; color: ${KOD_RANG.yon}; }
        .ko-q.togri { background: rgba(74, 222, 128, 0.16); box-shadow: inset 3px 0 0 ${KOD_RANG.yashil}; } .ko-q.togri .ko-n { background: #18352F; color: ${KOD_RANG.yashil}; }
        .ko-q.xato { animation: ko-xato 0.7s ease-out; } .ko-q.xato .ko-n { color: ${KOD_RANG.qizil}; }
        @keyframes ko-xato { 0%, 55% { background: rgba(255, 95, 86, 0.34); } 100% { background: transparent; } }
        .ko-sw { display: inline-block; width: 11px; height: 11px; margin: 0 5px -1px 1px; border-radius: 3px; box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4); vertical-align: baseline; }
        .ko-yorliq { font-size: 12.5px; font-weight: 700; color: ${T.ink2}; }
        /* harakat paneli: savol, sabab, son tugmalari, natija */
        .kv { display: flex; flex-direction: column; gap: 9px; min-width: 0; }
        .lesson-root p.kv-savol { display: flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 700; line-height: 1.35; color: ${T.ink}; }
        .kv-n { flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T.accent}; color: #FFFFFF; font: 800 12.5px 'Manrope', sans-serif; }
        .kv-savol.ok .kv-n { background: ${T.ok}; }
        .lesson-root p.kv-yoriq { font-size: 13px; color: ${T.ink2}; }
        .lesson-root p.kv-sabab { padding: 8px 12px; border-radius: 10px; background: ${T.paper}; border: 1px solid ${T.line}; font-size: 13.5px; line-height: 1.45; color: ${T.ink}; }
        .lesson-root p.kv-sabab.err { background: ${T.errFon}; border-color: ${fon(T.err, 0.35)}; }
        .lesson-root p.kv-sabab.ok { background: ${T.okFon}; border-color: ${fon(T.ok, 0.35)}; }
        .kv-2 { display: flex; flex-direction: column; gap: 9px; }
        .kv-son { display: flex; flex-wrap: wrap; gap: 8px; }
        .lesson-root .kv-son .q-chip { min-width: 58px; min-height: 42px; justify-content: center; text-align: center; font: 700 15px 'JetBrains Mono', monospace; }
        .kv-tan { display: flex; flex-wrap: wrap; gap: 8px; } .lesson-root .kv-tan .q-chip { min-height: 42px; padding: 8px 16px; font-weight: 700; }
        .kv-nat { display: flex; flex-direction: column; gap: 3px; padding: 9px 12px; border-radius: 12px; border: 1.5px solid ${T.line}; background: ${T.paper}; }
        .kv-nat b { font-size: 14.5px; color: ${T.ink}; } .kv-nat span { font-size: 13px; line-height: 1.45; color: ${T.ink2}; }
        .kv-nat.ok { border-color: ${T.ok}; background: ${T.okFon}; } .kv-nat.ok b { color: ${T.ok}; }
        .lesson-root p.kv-nat-q { padding: 8px 12px; border-radius: 10px; background: ${T.paper}; border: 1px solid ${T.line}; font-size: 13.5px; line-height: 1.45; color: ${T.ink}; }
        .kv-nat-2 { display: block; margin-top: 4px; color: ${T.ink2}; font-size: 13px; }
        .kv-oyin { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        /* balandlik o'lchagichi */
        .ol { display: flex; flex-direction: column; gap: 7px; padding: 10px 12px; border-radius: 12px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .ol-r { display: grid; grid-template-columns: 150px minmax(0, 1fr); align-items: center; gap: 10px; }
        .ol-y { font-size: 12.5px; color: ${T.ink2}; white-space: nowrap; } .ol-y b { color: ${T.ink}; font-family: 'JetBrains Mono', monospace; font-size: 12.5px; }
        .ol-t { position: relative; height: 12px; border-radius: 6px; background: ${T.bg}; }
        .ol-b { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 6px; transition: width 0.5s cubic-bezier(.3,.9,.3,1); }
        .ol-b.asl { background: ${fon(T.ink2, 0.45)}; } .ol-b.hoz { background: ${T.accent}; }
        .ol-b.osh { border-radius: 0 6px 6px 0; background: repeating-linear-gradient(90deg, ${T.accent} 0 6px, transparent 6px 10px); }
        .ol-chiz { position: absolute; top: -4px; bottom: -4px; width: 0; border-left: 2px dashed ${T.ink2}; }
        .ol-iz { align-self: flex-end; font-size: 11.5px; color: ${T.ink2}; }
        /* telefon maketi (DE-227) — ichida korish/oyin.html bilan bir xil sahifa */
        .tel { position: relative; width: 210px; margin: 0 auto; padding: 9px; border-radius: 38px; background: #121316; box-shadow: inset 0 0 0 1.5px #3A3D44, 0 26px 40px -24px rgba(${T.shadowBase}, 0.85), 0 8px 16px -10px rgba(${T.shadowBase}, 0.4); }
        .tel-tug { position: absolute; background: #2A2C31; border-radius: 2px; }
        .tel-tug.t1 { left: -3px; top: 92px; width: 4px; height: 28px; } .tel-tug.t2 { left: -3px; top: 128px; width: 4px; height: 28px; } .tel-tug.t3 { right: -3px; top: 112px; width: 4px; height: 46px; }
        .tel-ekran { position: relative; display: flex; flex-direction: column; border-radius: 30px; overflow: hidden; background: ${OYNA.bosh}; aspect-ratio: 9 / 19.5; }
        .tel-holat { position: relative; display: flex; align-items: center; justify-content: space-between; height: 32px; padding: 6px 18px 0 22px; color: #FFFFFF; font: 700 11.5px 'Manrope', sans-serif; }
        .tel-orol { position: absolute; left: 50%; top: 8px; transform: translateX(-50%); width: 64px; height: 19px; border-radius: 11px; background: #000000; }
        .tel-sig { display: inline-flex; align-items: center; gap: 4px; color: #FFFFFF; } .tel-sig svg { height: 9px; fill: #FFFFFF; } .tel-sig svg:first-child { width: 14px; } .tel-sig svg:last-child { width: 21px; }
        .tel-manzil { display: flex; align-items: center; justify-content: center; gap: 5px; margin: 4px 10px 0; padding: 5px 8px; border-radius: 9px; background: rgba(255, 255, 255, 0.1); color: ${OYNA.matn}; font: 600 10px 'Manrope', sans-serif; white-space: nowrap; }
        .tel-manzil svg { width: 8px; height: 9px; fill: ${OYNA.xira}; color: ${OYNA.xira}; flex-shrink: 0; }
        .tel-sahifa { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 10px; padding: 6px 0 14px; min-height: 0; }
        .tel-nom { padding: 0 10px; color: #FFFFFF; font: 800 15px/1.25 'Manrope', sans-serif; text-align: center; overflow-wrap: anywhere; }
        .tel-nom-joy { color: ${OYNA.xira}; border-bottom: 1.5px dashed ${OYNA.xira}; }
        .tel-oyin { position: relative; width: 100%; aspect-ratio: 16 / 9; background: ${OYNA.bosh}; }
        .tel-oyin iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .lesson-root p.tel-past { padding: 0 12px; color: ${OYNA.xira}; font-size: 10.5px; line-height: 1.4; text-align: center; }
        .tel.yotiq { width: min(100%, 460px); padding: 8px; border-radius: 32px; }
        .tel.yotiq .tel-tug.t1 { left: 92px; top: -3px; width: 28px; height: 4px; } .tel.yotiq .tel-tug.t2 { left: 128px; top: -3px; width: 28px; height: 4px; } .tel.yotiq .tel-tug.t3 { left: 112px; top: auto; bottom: -3px; right: auto; width: 46px; height: 4px; }
        .tel.yotiq .tel-ekran { aspect-ratio: 19.5 / 9; border-radius: 25px; }
        .tel-orol.yon { left: 9px; top: 50%; transform: translateY(-50%); width: 15px; height: 54px; border-radius: 9px; z-index: 2; }
        .tel.yotiq .tel-manzil { display: none; }
        .tel.yotiq .tel-sahifa { padding: 6px 12px 8px 30px; gap: 5px; justify-content: flex-start; }
        .tel.yotiq .tel-nom { font-size: 13px; }
        .tel.yotiq .tel-oyin { flex: 1; width: auto; height: 0; min-height: 0; aspect-ratio: 16 / 9; align-self: center; }
        /* 0, 1-ekran */
        .k0, .k0-j { display: flex; flex-direction: column; gap: 9px; min-width: 0; }
        .r1 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px 10px 12px; border-radius: 16px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .lesson-root p.r1-iz { font-size: 14px; font-weight: 700; color: ${T.ink2}; text-align: center; }
        /* 3, 5-ekran: sozlama va tajriba yorliqlari */
        .s3-tablar, .s5-tablar { display: flex; flex-direction: column; gap: 6px; }
        .s3-holat { font-size: 12.5px; color: ${T.ink2}; } .s3-holat b { color: ${T.ink}; font-family: 'JetBrains Mono', monospace; }
        .s3-tr { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
        .s5-tablar .s3-tr { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .s3-tab, .s5-tab { position: relative; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; min-width: 0; min-height: 52px; padding: 7px 30px 7px 12px; border-radius: 12px; border: 1.5px solid ${T.line}; background: ${T.paper}; color: ${T.ink}; font: inherit; text-align: left; cursor: pointer; transition: border-color 0.15s, background 0.15s; }
        .s5-tab { flex-direction: row; align-items: center; justify-content: flex-start; gap: 9px; min-height: 46px; }
        .s3-tab:hover, .s5-tab:hover { border-color: ${T.ink2}; }
        .s3-tab.on, .s5-tab.on { border-color: ${T.accent}; background: ${T.accentSoft}; }
        .s3-tab:focus-visible, .s5-tab:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 2px; }
        .s3-tab-n { font-size: 13px; font-weight: 800; line-height: 1.2; }
        .s3-tab-q { display: flex; align-items: center; gap: 5px; max-width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 600 12.5px 'JetBrains Mono', monospace; color: ${T.ink2}; }
        .s3-tab-h { position: absolute; top: 50%; right: 9px; transform: translateY(-50%); width: 19px; height: 19px; border-radius: 50%; border: 1.5px solid ${T.line}; color: #FFFFFF; font: normal 800 11px/16px 'Manrope', sans-serif; text-align: center; }
        .s3-tab.ok .s3-tab-h, .s5-tab.ok .s3-tab-h { background: ${T.ok}; border-color: ${T.ok}; }
        .s5-tab-r { flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T.bg}; font: 800 12px 'Manrope', sans-serif; color: ${T.ink2}; }
        .s5-tab.on .s5-tab-r { background: ${T.accent}; color: #FFFFFF; } .s5-tab-n { font-size: 13.5px; font-weight: 800; }
        .s3-sw { display: inline-block; flex-shrink: 0; width: 12px; height: 12px; border-radius: 3px; box-shadow: 0 0 0 1px rgba(${T.shadowBase}, 0.2); }
        .s3-ranglar { display: flex; flex-wrap: wrap; gap: 7px; }
        .lesson-root .s3-rang, .lesson-root .s3-boshqa { display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 6px 12px 6px 8px; }
        .s3-rang i { width: 18px; height: 18px; border-radius: 50%; box-shadow: 0 0 0 2px ${T.paper}, 0 0 0 3px ${fon(T.ink, 0.18)}; }
        .s3-boshqa { cursor: pointer; } .s3-boshqa input { width: 22px; height: 22px; padding: 0; border: 0; background: none; cursor: pointer; }
        .nm { display: flex; flex-direction: column; gap: 6px; }
        .nm-k { display: flex; flex-direction: column; gap: 4px; }
        .nm-q { display: flex; align-items: center; gap: 10px; }
        .nm-inp { flex: 1; min-width: 0; height: 44px; padding: 0 12px; border-radius: 10px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: 700 16px 'Manrope', sans-serif; color: ${T.ink}; }
        .nm-inp:focus { outline: 2px solid ${T.accent}; outline-offset: 1px; border-color: ${T.accent}; }
        .nm-q em { font: normal 700 12px 'JetBrains Mono', monospace; color: ${T.ink2}; white-space: nowrap; }
        /* 5-ekran: tajriba kartasi */
        .s5-k { display: flex; flex-direction: column; gap: 9px; min-width: 0; }
        .s5-qator { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; background: ${KOD_RANG.bg}; }
        .s5-qn { font: 700 11px 'JetBrains Mono', monospace; color: ${KOD_RANG.xira}; letter-spacing: 0.04em; }
        .lesson-root code.s5-eski, .lesson-root code.s5-yangi { display: block; font: 600 13px/1.5 'JetBrains Mono', monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
        .lesson-root code.s5-eski { color: ${KOD_RANG.comment}; text-decoration: line-through; }
        .lesson-root code.s5-yangi { align-self: flex-start; padding: 1px 6px; border-radius: 5px; color: ${KOD_RANG.text}; background: rgba(255, 211, 128, 0.2); box-shadow: inset 3px 0 0 ${KOD_RANG.yon}; }
        .s5-v { display: flex; flex-direction: column; gap: 6px; }
        .lesson-root .s5-v .q-chip { min-height: 42px; }
        .s5-nat { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; border: 1.5px solid ${T.line}; background: ${T.paper}; animation: q-kir 0.3s ease-out; }
        .s5-nat.ok { border-color: ${T.ok}; background: ${T.okFon}; }
        .lesson-root .s5-nat p { font-size: 13.5px; line-height: 1.45; color: ${T.ink}; } .s5-nat p > span { font-weight: 800; color: ${T.ink2}; }
        .lesson-root .s5-nat p.s5-sabab { color: ${T.ink2}; }
        .lesson-root .s5-nat p.s5-keyingi { margin-top: 2px; font-weight: 800; color: ${T.accent}; }
        .s5-tab.keyingi { border-color: ${T.accent}; animation: s5-yon 1.4s ease-in-out infinite; }
        @keyframes s5-yon { 0%, 100% { box-shadow: 0 0 0 0 ${fon(T.accent, 0)}; } 50% { box-shadow: 0 0 0 4px ${fon(T.accent, 0.22)}; } }
        /* 6-ekran: urinishlar paneli */
        .s6 { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
        .lesson-root p.s6-qoida { font-size: 13.5px; color: ${T.ink2}; } .s6-qoida b { color: ${T.ink}; }
        .lesson-root p.s6-holat { align-self: flex-start; padding: 4px 12px; border-radius: 999px; background: ${T.bg}; border: 1px solid ${T.line}; font-size: 12.5px; font-weight: 800; color: ${T.ink2}; }
        .lesson-root p.s6-holat.on { background: ${T.accentSoft}; border-color: ${fon(T.accent, 0.35)}; color: ${T.accent}; }
        .lesson-root p.s6-holat.ok { background: ${T.okFon}; border-color: ${fon(T.ok, 0.35)}; color: ${T.ok}; }
        .s6-jad { width: 100%; border-collapse: collapse; background: ${T.paper}; border-radius: 12px; overflow: hidden; box-shadow: inset 0 0 0 1px ${T.line}; }
        .s6-jad th, .s6-jad td { padding: 9px 12px; border-bottom: 1px solid ${T.line}; font-size: 14px; text-align: left; color: ${T.ink2}; }
        .s6-jad tr:last-child th, .s6-jad tr:last-child td { border-bottom: 0; }
        .s6-jad th { font-weight: 700; } .s6-jad tr.bor td { color: ${T.ink}; font-weight: 700; }
        .s6-eng { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; padding: 10px 14px; border-radius: 12px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .s6-eng span { font-size: 12px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; color: ${T.ink2}; }
        .s6-eng b { font: 800 34px/1 'Manrope', sans-serif; color: ${T.ink}; } .s6-eng em { font-style: normal; font-size: 13px; font-weight: 700; color: ${T.ok}; }
        .lesson-root p.s6-bosh { font-size: 13px; color: ${T.ink2}; }
        .lesson-root p.s6-ayt { font-size: 14.5px; font-weight: 800; color: ${T.ok}; }
        .s6 .q-btn { align-self: flex-start; }
        /* 9-ekran: o'yin kartalari (chizilgan sahna + taxmin → javob) */
        .s9-k { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        .s9-karta { display: flex; flex-direction: column; min-width: 0; border-radius: 16px; overflow: hidden; background: ${T.paper}; border: 1px solid ${T.line}; box-shadow: 0 12px 24px -18px rgba(${T.shadowBase}, 0.55); }
        .s9-karta.ochiq { border-color: ${fon(T.ink, 0.16)}; }
        .s9-sahna { position: relative; aspect-ratio: 2 / 1; overflow: hidden; } .s9-sahna svg { display: block; width: 100%; height: 100%; }
        .s9-nom { position: absolute; left: 8px; bottom: 8px; padding: 3px 10px; border-radius: 999px; background: rgba(14, 14, 16, 0.74); color: #FFFFFF; font-size: 12px; font-weight: 600; } .s9-nom b { font-weight: 800; }
        .s9-tana { display: flex; flex-direction: column; gap: 8px; min-height: 120px; padding: 10px 12px 12px; }
        .lesson-root p.s9-savol { font-size: 14px; font-weight: 800; color: ${T.ink}; }
        .s9-ch { display: flex; flex-wrap: wrap; gap: 6px; }
        .s9-ch-b { flex: 1 1 auto; min-height: 40px; padding: 6px 10px; border-radius: 10px; border: 1.5px solid ${T.line}; background: ${T.paper}; color: ${T.ink}; font: 700 13px 'Manrope', sans-serif; cursor: pointer; transition: border-color 0.15s; }
        .s9-ch-b:hover { border-color: ${T.accent}; } .s9-ch-b:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 2px; }
        .s9-son { font: 800 21px/1.15 'Manrope', sans-serif; color: ${T.ink}; }
        .lesson-root p.s9-fakt { font-size: 13px; line-height: 1.45; color: ${T.ink2}; }
        .s9-hukm { margin-top: auto; font-size: 12.5px; font-weight: 800; color: ${T.ink2}; } .s9-hukm.ok { color: ${T.ok}; }
        .s9-past { display: flex; flex-direction: column; gap: 12px; }
        .s9-dastur { padding: 12px 14px; border-radius: 14px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .s9-dastur ul { list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px 16px; margin-top: 7px; }
        .s9-dastur li { font-size: 13px; line-height: 1.45; color: ${T.ink2}; } .s9-dastur li b { display: block; color: ${T.ink}; }
        /* 10, 11, 12-ekran */
        .s10-yor { display: flex; flex-wrap: wrap; gap: 8px; } .lesson-root .s10-yor .q-chip { min-height: 40px; font-weight: 700; }
        .s10-g { display: flex; flex-direction: column; gap: 8px; }
        .lesson-root p.s10-fakt { font-size: 14.5px; line-height: 1.45; color: ${T.ink}; }
        .s11-t { padding: 12px 14px; border-radius: 14px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .lesson-root .s11-t p { font-size: 14.5px; line-height: 1.9; color: ${T.ink}; }
        .s11-q { display: inline-flex; align-items: center; justify-content: center; min-width: 42px; min-height: 32px; margin: 0 2px; padding: 2px 8px; border-radius: 8px; border: 1.5px solid ${T.line}; background: ${T.bg}; color: ${T.ink}; font: 700 13px 'JetBrains Mono', monospace; cursor: pointer; vertical-align: middle; }
        .s11-q:hover, .s11-q.on { border-color: ${T.accent}; background: ${T.accentSoft}; }
        .lesson-root code.s11-kod { display: block; margin-top: 8px; padding: 8px 12px; border-radius: 10px; background: ${KOD_RANG.bg}; color: ${KOD_RANG.text}; font: 600 13px/1.5 'JetBrains Mono', monospace; white-space: pre; overflow-x: auto; }
        .s11-kod span { margin-right: 12px; color: ${KOD_RANG.raqam}; }
        /* 13-ekran: QR karta, sozlamalar, telefon */
        .y-cta { display: flex; flex-direction: column; gap: 10px; }
        .y-cta-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
        .y-cta-izoh { font-size: 14.5px; font-weight: 600; color: ${T.ink2}; }
        .s13-g { display: grid; grid-template-columns: minmax(0, 1fr) 230px; gap: 20px; align-items: start; }
        .s13 { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
        .s13-soz { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
        .s13-soz li { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: ${T.paper}; border: 1px solid ${T.line}; font-size: 12.5px; color: ${T.ink2}; }
        .s13-soz li b { color: ${T.ink}; } .s13-soz li i { width: 12px; height: 12px; border-radius: 3px; box-shadow: 0 0 0 1px rgba(${T.shadowBase}, 0.2); }
        .s13-yordam { list-style: none; display: flex; flex-direction: column; gap: 5px; padding: 10px 12px; border-radius: 12px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .s13-yordam li { font-size: 13.5px; line-height: 1.45; color: ${T.ink}; }
        .s13-tel { display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .lesson-root p.s13-tayyor { font-size: 14px; font-weight: 800; color: ${T.ok}; text-align: center; }
        @media (max-width: 860px) {
          .s9-k { grid-template-columns: 1fr; } .s9-dastur ul { grid-template-columns: 1fr; }
          .s13-g { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .s3-tr { grid-template-columns: repeat(3, minmax(0, 1fr)); } .s5-tablar .s3-tr { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .s3-tab { padding-right: 26px; } .s3-tab-h { right: 6px; }
          .ol-r { grid-template-columns: 118px minmax(0, 1fr); }
          .tel { width: 200px; }
        }
        @media (prefers-reduced-motion: reduce) { .ko-q.xato, .s5-nat, .s5-tab.keyingi { animation: none; } .ol-b { transition: none; } }
        .btn-white-accent { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; background: ${T.paper}; color: ${T.accent}; border: none; border-radius: 12px; letter-spacing: 0.01em; box-shadow: 0 8px 22px -4px rgba(255,79,40,0.35), 0 0 0 1px rgba(255,79,40,0.12); }
        .btn-white-accent:hover:not(:disabled) { background: ${T.accent}; color: #fff; box-shadow: 0 12px 28px -6px rgba(255,79,40,0.55); }
        .btn-white-accent:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: 0 4px 12px -4px rgba(${T.shadowBase},0.14); }
        .btn-ghost { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; background: transparent; color: ${T.ink}; border: none; border-radius: 12px; box-shadow: none; }
        .btn-ghost:hover:not(:disabled) { background: ${T.paper}; box-shadow: 0 6px 18px -6px rgba(${T.shadowBase},0.18); }
        .btn-ghost:disabled { opacity: 0.4; cursor: not-allowed; }

        /* === MENTOR === */
        .mentor { display: flex; gap: 12px; align-items: flex-start; }
        .zoomable { position: relative; }
        .zoomable.z-float > .zoom-btn { visibility: hidden; } /* ⛶ bo'sh joy ustida osilmasin (ZBTN, 159-qonun) */
        .flow-label:has(+ .zoomable.z-empty) { display: none; } /* bo'sh ustun ustida yorliq yolg'iz osilmasin (bridge 40-band, F-0926-01) */
        .zoom-btn { position: absolute; top: 6px; right: 6px; z-index: 5; width: 30px; height: 30px; border-radius: 8px; border: none; background: rgba(255,255,255,0.82); color: ${T.ink2}; font-size: 14px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px -4px rgba(${T.shadowBase},0.22); transition: all 0.2s; }
        .zoom-btn:hover { background: ${T.paper}; color: ${T.accent}; transform: scale(1.08); }
        /* F-1004-12: ⛶ matn ustiga tushmasin. Keng ekranda tugma kontentdan tashqarida, o'ng chetda turadi;
           torroq ekranda ichkarida qoladi va o'ng ustunning birinchi yorlig'iga o'ngdan 40 px joy beriladi. */
        @media (min-width: 1200px) { .zoomable:not(.zoom-on) > .zoom-btn { top: 0; right: -42px; } .zoomable.z-float:not(.zoom-on) > .zoom-btn { visibility: visible; } }
        @media (max-width: 1199px) { .zoomable:not(.z-float):not(.zoom-on) > .split > :last-child > :is(p, h2, h3, h4, .eyebrow, .flow-label, .note-h):first-child, .zoomable:not(.z-float):not(.zoom-on) > .zoom-btn + :is(p, h2, h3, h4, .eyebrow, .flow-label, .note-h) { padding-right: 40px; } }
        .zoom-backdrop { position: fixed; inset: 0; background: rgba(14,14,16,0.55); z-index: 1000; animation: fade-step 0.25s ease; }
        /* F-1127-07: kattalashgan holat — ekran o'rtasida, tabiiy kengligida, --zs marta kattalashtirilgan; tugma (×) o'z o'lchamida qoladi */
        .zoomable.zoom-on { position: fixed; z-index: 1001; top: 50%; left: 50%; box-sizing: content-box; width: var(--zw); max-width: none; margin: 0; padding: 14px; transform: translate(-50%, -50%) scale(var(--zs)); transform-origin: center; background: ${T.bg}; border-radius: 18px; box-shadow: 0 30px 80px -20px rgba(${T.shadowBase}, 0.55); animation: zoom-kir 0.2s ease-out; }
        .zoomable.zoom-on > .zoom-btn { top: 6px; right: 6px; visibility: visible; transform: scale(calc(1 / var(--zs))); transform-origin: top right; }
        .zoomable.z-foydasiz:not(.zoom-on) > .zoom-btn { display: none; }
        @keyframes zoom-kir { from { opacity: 0; } to { opacity: 1; } }
        @keyframes zoom-pop { from { opacity: 0; transform: translate(-50%,-50%) scale(0.93); } to { opacity: 1; transform: translate(-50%,-50%) scale(1); } }
        .mentor-ava { width: 40px; height: 40px; border-radius: 50%; overflow: hidden; flex-shrink: 0; background: ${T.accentSoft}; box-shadow: 0 4px 12px -4px rgba(${T.shadowBase},0.28); }
        .mentor-ava img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .mentor-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
        .mentor-name { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 13px; color: ${T.accent}; letter-spacing: 0.01em; }
        .mentor-msg { background: ${T.paper}; border-radius: 4px 14px 14px 14px; padding: 13px 16px; color: ${T.ink}; box-shadow: 0 6px 18px -6px rgba(${T.shadowBase},0.16); }

        /* === HOOK OPSIYALARI (radio) === */
        .hook-ack { margin: 2px 0 0; font-family: 'Manrope', sans-serif; font-weight: 500; font-size: clamp(13px,1.5vw,14.5px); color: ${T.ink2}; }


        .h-title { font-size: clamp(22px,4vw,36px); letter-spacing: -0.015em; text-wrap: balance; }
        .h-ask { font-size: clamp(19px,2.6vw,27px); line-height: 1.32; letter-spacing: -0.01em; text-wrap: balance; }
        .body { font-size: clamp(14px,1.6vw,16px); line-height: 1.5; }
        .eyebrow { font-size: clamp(11px,1.3vw,12px); letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600; }
        .small { font-size: clamp(12.5px,1.4vw,13.5px); }

        /* === STAGE === */
        .stage { max-width: 1100px; margin: 0 auto; height: calc(100dvh / var(--lz, 1)); display: flex; flex-direction: column; }
        .stage-header { flex-shrink: 0; background: ${T.bg}; padding-top: clamp(12px,2vw,18px); padding-bottom: clamp(8px,1.5vw,12px); }
        .stage-content { flex: 1; min-height: 0; padding-top: clamp(10px,1.7vw,16px); padding-bottom: clamp(17px,3.4vw,34px); display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; }
        .stage-content.narrow { max-width: 680px; width: 100%; margin: 0 auto; }
        .stage-nav { flex-shrink: 0; background: ${T.bg}; border-top: 1px solid rgba(167,166,162,0.25); padding-top: clamp(12px,2vw,15px); padding-bottom: clamp(12px,2vw,15px); display: flex; gap: 12px; align-items: center; }
        .chrome { display: flex; align-items: center; justify-content: space-between; }
        .chrome-left { display: flex; align-items: center; gap: 10px; color: ${T.ink2}; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: ${T.accent}; box-shadow: 0 0 8px rgba(255,79,40,0.55); }
        .progress-track { height: 3px; background: rgba(167,166,162,0.25); width: 100%; margin-bottom: 12px; border-radius: 99px; }
        .progress-bar { height: 100%; background: ${T.accent}; transition: width 0.5s cubic-bezier(.4,0,.2,1); border-radius: 99px; box-shadow: 0 0 10px rgba(255,79,40,0.55), 0 0 3px rgba(255,79,40,0.4); }
        .frame-soft { background: ${T.accentSoft}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(255,79,40,0.22); }
        .frame-success { background: ${T.okFon}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(31,122,77,0.22); }

        /* === LAYOUT === */
        .screen { flex: 1 0 auto; min-height: 0; display: flex; flex-direction: column; gap: clamp(14px,2vw,20px); }
        /* F-0725-04 · 60-qonun: kontent sig'masa ekran-bloklari SIQILMAYDI — stage-content skroll beradi.
           Standart flex-shrink tufayli bloklar siqilib, ichidagi matn qirqilardi (F-0802-14 dalili). */
        .screen > * { flex-shrink: 0; }
        .head { display: flex; flex-direction: column; gap: 6px; }
        .head-c { text-align: center; align-items: center; } /* F-1003-04: natija ekrani — bitta o'q */
        .split { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: clamp(18px,3vw,36px); align-items: start; }
        .col { display: flex; flex-direction: column; gap: clamp(12px,2vw,16px); min-width: 0; }
        @media (max-width: 760px) { .split { grid-template-columns: 1fr !important; gap: clamp(14px,3vw,20px); } }

        /* === YAKUN === */
        .ring-wrap { position: relative; width: 128px; height: 128px; flex-shrink: 0; }
        .ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .ring-num { font-family: 'Fraunces', serif; font-size: 30px; font-weight: 400; line-height: 1; } .ring-den { color: ${T.ink2}; font-size: 20px; } .ring-lbl { font-size: 10px; color: ${T.ink2}; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 3px; }
        .card { background: ${T.paper}; border-radius: 16px; padding: 18px 20px; box-shadow: 0 8px 22px -6px rgba(${T.shadowBase},0.14); }
        .card-lbl { display: flex; align-items: center; gap: 8px; font-family: 'Manrope'; font-weight: 700; font-size: 13px; margin-bottom: 11px; }
        /* MOBIL: yig'iladigan Mentor */
        .mentor-mob .mentor-msg { overflow: hidden; max-height: 360px; transition: max-height 0.38s cubic-bezier(.4,0,.2,1), opacity 0.25s ease, padding 0.38s ease, box-shadow 0.3s ease; }
        .mentor-mob.is-collapsed .mentor-col { gap: 0; }
        .mentor-mob.is-collapsed .mentor-msg { max-height: 0; opacity: 0; padding-top: 0; padding-bottom: 0; box-shadow: none; }
        .mentor-cue { font-family: 'Manrope'; font-weight: 600; font-size: 11px; color: ${T.accent}; letter-spacing: 0.01em; }
        /* === 🔤 KOD-ATAMA CHIP (fmtCode) === */
        .qcode { font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 0.92em; background: rgba(20,17,14,0.08); border-radius: 6px; padding: 1px 6px; white-space: nowrap; }
        /* === Konfetti (yakun bayrami) === */
        .confetti { position: fixed; inset: 0; pointer-events: none; z-index: 1200; overflow: hidden; }
        .confetti-bit { position: absolute; top: -24px; opacity: 0; will-change: transform, opacity; animation-name: confetti-fall; animation-timing-function: cubic-bezier(.25,.6,.45,1); animation-iteration-count: 1; animation-fill-mode: forwards; box-shadow: 0 2px 6px -2px rgba(${T.shadowBase},0.3); }
        @keyframes confetti-fall { 0% { transform: translateY(-24px) rotate(0deg); opacity: 0; } 8% { opacity: 1; } 55% { transform: translateY(48vh) translateX(22px) rotate(320deg); } 100% { transform: translateY(104vh) translateX(-12px) rotate(680deg); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .confetti { display: none; } }
        /* === ⚡ CODE STRIKE — CTA neon-kapsula (arena STRUKTURASI ⚡ Jonliniki) === */
        .qz-cta { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; border-radius: 18px; }
        .cs-cta { flex-direction: column; align-items: stretch; justify-content: center; text-align: center; gap: 0; position: relative; padding: 0; background: none; border: none; box-shadow: none; }
        @property --csa { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
        .cs-cap { position: relative; overflow: hidden; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; width: 100%;
          gap: clamp(10px,1.5vw,15px); padding: clamp(26px,3.6vw,44px) clamp(22px,3.2vw,40px); border-radius: 999px; /* 192 (F-1004-57): CODE STRIKE — kapsula, platforma standarti */
          background: radial-gradient(130% 170% at 50% 120%, #3D1F86 0%, #2A1560 44%, #1B0F3F 100%);
          border: 1.5px solid rgba(186,140,255,0.72);
          box-shadow: 0 0 0 1px rgba(90,40,180,.45), 0 0 26px rgba(124,58,237,.5), 0 0 68px rgba(124,58,237,.28), inset 0 0 48px rgba(124,58,237,.32);
          animation: cs-ignite 1.5s ease-out both, cs-breathe 3.8s ease-in-out 1.5s infinite; }
        @keyframes cs-ignite { 0% { opacity: .22; filter: saturate(.25) brightness(.55); box-shadow: none; } 32% { opacity: .3; filter: saturate(.3) brightness(.6); box-shadow: none; } 38% { opacity: 1; filter: none; } 44% { opacity: .38; filter: saturate(.4) brightness(.65); } 51% { opacity: 1; filter: none; } 57% { opacity: .55; filter: saturate(.5) brightness(.75); } 66%, 100% { opacity: 1; filter: none; } }
        @keyframes cs-breathe { 0%,100% { box-shadow: 0 0 0 1px rgba(90,40,180,.45), 0 0 26px rgba(124,58,237,.5), 0 0 68px rgba(124,58,237,.28), inset 0 0 48px rgba(124,58,237,.32); } 50% { box-shadow: 0 0 0 1px rgba(110,55,210,.6), 0 0 40px rgba(140,72,255,.75), 0 0 96px rgba(140,72,255,.42), inset 0 0 60px rgba(140,72,255,.44); } }
        .cs-ring { position: absolute; inset: 0; border-radius: inherit; padding: 2.5px; pointer-events: none; z-index: 4;
          background: conic-gradient(from var(--csa), transparent 0 80%, rgba(201,166,255,0) 80%, rgba(201,166,255,.9) 91%, #FFFFFF 96%, transparent 100%);
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); mask-composite: exclude;
          animation: cs-current 3.4s linear infinite; }
        @keyframes cs-current { to { --csa: 360deg; } }
        .cs-sky { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
        .cs-tok { position: absolute; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; line-height: 1; user-select: none; color: rgba(203,173,255,.32); text-shadow: 0 0 12px rgba(150,95,255,.4); animation: cs-float ease-in-out infinite; animation-duration: calc(var(--d,22s) / var(--spd,1)); will-change: transform; }
        .cs-tok.back { color: rgba(150,115,240,.16); filter: blur(.6px); }
        @keyframes cs-float { 0%,100% { transform: translate(0,0) rotate(-5deg); } 50% { transform: translate(16px,-14px) rotate(5deg); } }
        .cs-dash { position: absolute; height: 2px; border-radius: 2px; background: linear-gradient(90deg, transparent, rgba(190,150,255,.55), transparent); animation: cs-dash-run 5.5s linear infinite; }
        @keyframes cs-dash-run { 0% { transform: translateX(-46px); opacity: 0; } 14% { opacity: .85; } 86% { opacity: .85; } 100% { transform: translateX(76px); opacity: 0; } }
        .cs-thunder { position: absolute; inset: 0; opacity: 0; background: radial-gradient(62% 95% at 50% 0%, rgba(222,192,255,.55), transparent 64%); animation: cs-thunder 6.4s linear infinite; }
        @keyframes cs-thunder { 0%, 90.5%, 100% { opacity: 0; } 91.4% { opacity: .5; } 92.3% { opacity: .07; } 93.4% { opacity: .38; } 95% { opacity: 0; } }
        .cs-row { position: relative; z-index: 2; display: flex; align-items: center; justify-content: center; gap: clamp(14px,2.6vw,30px); }
        .csn-boltwrap { position: relative; display: inline-flex; flex: none; }
        .csn-bolt { width: clamp(30px,4.6vw,54px); height: auto; filter: drop-shadow(0 0 9px rgba(170,120,255,.75)); animation: cs-bolt-strike 2s linear infinite; }
        .csn-boltwrap.flip .csn-bolt { animation-delay: 1s; }
        @keyframes cs-bolt-strike { 0%, 100% { filter: drop-shadow(0 0 9px rgba(170,120,255,.75)) brightness(1); transform: translateY(0) scale(1); } 5% { filter: drop-shadow(0 0 26px rgba(230,205,255,1)) brightness(2.4); transform: translateY(2px) scale(1.14); } 9% { filter: drop-shadow(0 0 7px rgba(170,120,255,.55)) brightness(.9); transform: translateY(0) scale(.97); } 13% { filter: drop-shadow(0 0 20px rgba(215,185,255,.95)) brightness(1.8); transform: translateY(1px) scale(1.07); } 20% { filter: drop-shadow(0 0 9px rgba(170,120,255,.75)) brightness(1); transform: translateY(0) scale(1); } }
        .cs-spark { position: absolute; width: 5px; height: 5px; border-radius: 50%; background: #E7D9FF; box-shadow: 0 0 9px rgba(190,150,255,.95); opacity: 0; pointer-events: none; }
        .cs-spark.s1 { top: 6%; left: 72%; --sx: 15px; --sy: -16px; }
        .cs-spark.s2 { top: 50%; left: -10%; --sx: -17px; --sy: -10px; animation-delay: .3s !important; }
        .cs-spark.s3 { top: 80%; left: 74%; --sx: 13px; --sy: 12px; animation-delay: .55s !important; }
        .cs-cap:hover .cs-spark { animation: cs-spark-fly .9s ease-out infinite; }
        @keyframes cs-spark-fly { 0% { opacity: 0; transform: translate(0,0) scale(.4); } 22% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--sx,14px), var(--sy,-16px)) scale(1); } }
        .cs-word { position: relative; z-index: 2; display: inline-block; font-family: 'Manrope','Manrope Fallback',sans-serif; font-weight: 900; font-style: italic; font-size: clamp(30px,6.2vw,72px); letter-spacing: .015em; line-height: 1.06; white-space: nowrap; padding-right: .06em; background: linear-gradient(180deg,#FFFFFF 10%,#E4D6FF 46%,#A97CFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; animation: cs-wglow 2.8s ease-in-out infinite; }
        .cs-word::before { content: attr(data-text); position: absolute; left: 0; top: 0; width: 100%; padding-right: inherit; pointer-events: none; background: linear-gradient(100deg, transparent 34%, rgba(255,255,255,.95) 48%, rgba(255,255,255,.4) 54%, transparent 66%); background-size: 260% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; animation: cs-glint 3.4s cubic-bezier(.6,0,.4,1) infinite; }
        @keyframes cs-wglow { 0%,100% { filter: drop-shadow(0 3px 0 rgba(38,10,88,.9)) drop-shadow(0 0 14px rgba(150,90,255,.5)); } 50% { filter: drop-shadow(0 3px 0 rgba(38,10,88,.9)) drop-shadow(0 0 27px rgba(172,112,255,.95)); } }
        @keyframes cs-glint { 0% { background-position: 135% 0; } 60%,100% { background-position: -55% 0; } }
        .cs-clickable:hover .cs-word { animation-duration: 1.4s; }
        .cs-hud { position: relative; z-index: 2; display: flex; gap: clamp(7px,1.1vw,11px); align-items: center; justify-content: center; flex-wrap: wrap; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: clamp(10px,1.3vw,13px); letter-spacing: .14em; color: #D9C9FF; }
        .cs-hud-i { display: inline-flex; align-items: baseline; gap: 5px; background: rgba(255,255,255,.055); border: 1px solid rgba(190,150,255,.42); border-radius: 999px; padding: 6px 14px; text-shadow: 0 0 10px rgba(160,100,255,.55); }
        .cs-hud-i b { font-size: clamp(13px,1.7vw,17px); color: #fff; }
        .cs-hud-dot { color: rgba(190,150,255,.6); }
        .cs-enter { position: relative; z-index: 2; font-family: 'Manrope'; font-weight: 900; font-size: clamp(13px,1.8vw,17px); color: #C9A6FF; letter-spacing: .01em; text-shadow: 0 0 12px rgba(150,90,255,.6); animation: cs-enter-pulse 1.3s ease-in-out infinite; }
        .cs-enter.wait { color: #8C86A8; text-shadow: none; animation: none; }
        @keyframes cs-enter-pulse { 0%,100% { opacity: .72; transform: translateY(0) scale(1); } 50% { opacity: 1; transform: translateY(2px) scale(1.03); } }
        .cs-off .cs-ring, .cs-off .cs-thunder { display: none; }
        .cs-livedot { position: absolute; top: clamp(12px,1.8vw,20px); right: clamp(18px,3vw,30px); z-index: 4; display: inline-flex; align-items: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 12px; letter-spacing: .18em; color: #7CFFB1; text-shadow: 0 0 10px rgba(60,255,150,.7); }
        .cs-livedot i { width: 8px; height: 8px; border-radius: 50%; background: #3CFF8E; box-shadow: 0 0 10px #3CFF8E; animation: cs-liveblink 1.1s ease-in-out infinite; }
        @keyframes cs-liveblink { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
        @keyframes cs-charge { to { transform: scale(1.05); filter: brightness(1.75) saturate(1.35); } }
        .cs-portal { position: fixed; inset: 0; z-index: 10400; pointer-events: none; background: radial-gradient(52% 52% at 50% 55%, rgba(210,180,255,.95), rgba(124,58,237,.55) 42%, transparent 76%); animation: cs-portal-in .9s ease-in-out both; }
        @keyframes cs-portal-in { 0% { opacity: 0; transform: scale(.55); } 48% { opacity: 1; transform: scale(1.35); } 100% { opacity: 0; transform: scale(1.7); } }
        @media (prefers-reduced-motion: reduce) { .cs-cap, .cs-ring, .cs-tok, .cs-dash, .cs-thunder, .cs-word, .cs-word::before, .csn-bolt, .cs-spark, .cs-enter, .cs-livedot i, .cs-hud-i, .cs-portal { animation: none !important; } }
        @media (max-width: 560px) { .cs-word { font-size: clamp(26px,9vw,50px); } .cs-cap { border-radius: 40px; padding: 22px 18px; } .cs-livedot { top: 10px; right: 14px; } }
        /* === MENTOR STATISTIKASI (jonli test + yozma ish panellari) === */
        .mstats { background: ${T.paper}; border: 1.5px solid rgba(${T.shadowBase},0.12); border-radius: 16px; padding: clamp(14px,2vw,20px); display: flex; flex-direction: column; gap: 12px; box-shadow: 0 10px 30px -12px rgba(${T.shadowBase},0.18); }
        .mstats-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
        .mstats-lbl { font-family: 'Manrope'; font-weight: 800; font-size: 12.5px; letter-spacing: 0.07em; text-transform: uppercase; color: ${T.accent}; }
        .mstats-n { font-family: 'Manrope'; font-size: 13.5px; font-weight: 600; color: ${T.ink2}; }
        .mstats-reveal { font-family: 'Manrope'; font-weight: 700; font-size: 12.5px; background: ${T.paper}; color: ${T.accent}; border: 1px solid ${T.accent}; border-radius: 99px; padding: 7px 14px; cursor: pointer; white-space: nowrap; box-shadow: 0 4px 12px -4px rgba(${T.shadowBase},0.35); transition: all 0.2s; }
        .mstats-reveal:hover { color: #fff; background: ${T.accent}; box-shadow: 0 6px 16px -4px rgba(255,79,40,0.5); }
        .mstats-reveal.ready { color: #fff; background: ${T.accent}; animation: mstats-pulse 1.6s ease-in-out infinite; }
        @keyframes mstats-pulse { 0%,100% { box-shadow: 0 4px 12px -4px rgba(255,79,40,0.5); } 50% { box-shadow: 0 4px 18px 0 rgba(255,79,40,0.55); } }
        .mstats-prog { height: 7px; background: rgba(${T.shadowBase},0.09); border-radius: 99px; overflow: hidden; }
        .mstats-prog-fill { display: block; height: 100%; border-radius: 99px; background: ${T.accent}; transition: width 0.6s cubic-bezier(.4,0,.2,1); }
        .mstats-prog-fill.full { background: ${T.ok}; }
        .mstats-big { display: flex; gap: 10px; flex-wrap: wrap; }
        .mstats-chip { flex: 1; min-width: 96px; display: flex; flex-direction: column; align-items: center; gap: 2px; border-radius: 14px; padding: clamp(10px,1.6vw,14px) 8px; }
        .mstats-chip-n { font-family: 'Manrope'; font-weight: 800; font-size: clamp(24px,3.4vw,34px); line-height: 1; }
        .mstats-chip-t { font-family: 'Manrope'; font-weight: 600; font-size: 12px; }
        .mstats-chip.okc  { background: ${T.okFon}; } .mstats-chip.okc .mstats-chip-n, .mstats-chip.okc .mstats-chip-t { color: ${T.ok}; }
        .mstats-chip.badc { background: ${T.accentSoft}; } .mstats-chip.badc .mstats-chip-n, .mstats-chip.badc .mstats-chip-t { color: ${T.accent}; }
        .mstats-chip.waitc { background: rgba(${T.shadowBase},0.06); } .mstats-chip.waitc .mstats-chip-n, .mstats-chip.waitc .mstats-chip-t { color: ${T.ink2}; }
        .mstats-chip.ansc { background: rgba(255,79,40,0.10); } .mstats-chip.ansc .mstats-chip-n, .mstats-chip.ansc .mstats-chip-t { color: ${T.accent}; }
        .mstats-hidden { margin: 0; font-family: 'Manrope'; font-size: 12.5px; font-style: italic; color: ${T.ink2}; }
        .mstats-bars { display: flex; flex-direction: column; gap: 8px; }
        .mstats-row { display: flex; align-items: center; gap: 10px; transition: opacity 0.4s; }
        .mstats-row.dimmed { opacity: 0.4; }
        .mstats-abc { width: 28px; height: 28px; border-radius: 9px; color: #fff; font-family: 'Manrope'; font-weight: 800; font-size: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 3px 8px -3px rgba(${T.shadowBase},0.3); }
        .mstats-track { flex: 1; height: 16px; background: rgba(${T.shadowBase},0.07); border-radius: 99px; overflow: hidden; }
        .mstats-fill { display: block; height: 100%; border-radius: 99px; transition: width 0.6s cubic-bezier(.4,0,.2,1); opacity: 0.85; }
        .mstats-count { min-width: 108px; text-align: right; font-size: 12px; font-weight: 600; color: ${T.ink2}; white-space: nowrap; }
        .mstats-waitrow { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .mstats-wait-lbl { font-family: 'Manrope'; font-weight: 700; font-size: 12px; color: ${T.ink2}; }
        .mstats-wait-chip { font-family: 'Manrope'; font-weight: 600; font-size: 12px; color: ${T.ink2}; background: rgba(${T.shadowBase},0.07); border-radius: 99px; padding: 3px 10px; }
        .mstats-wait-chip.more { color: ${T.ink2}; }
        .mstats-warn.mstats-warn { margin: 0; font-family: 'Manrope'; font-weight: 600; font-size: 13px; color: ${T.accent}; background: ${T.accentSoft}; border-radius: 10px; padding: 9px 12px; }
        .mstats-wait { margin: 0; font-size: 12.5px; color: ${T.ink2}; font-style: italic; }
        @media (max-width: 560px) { .mstats-count { min-width: 78px; font-size: 11px; } }
        .mstats-verdict-t { margin: 0; font-family: 'Manrope', sans-serif; font-size: clamp(13px,1.6vw,15px); line-height: 1.45; color: ${T.ink}; }
        .rc-open { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13px,1.6vw,15px); background: ${T.accent}; color: #fff; border: none; border-radius: 10px; padding: 10px 18px; cursor: pointer; box-shadow: 0 8px 20px -6px rgba(255,79,40,0.5); transition: all 0.2s; }
        .rc-open:hover { transform: translateY(-1px); box-shadow: 0 12px 26px -6px rgba(255,79,40,0.55); }
        .rc-open.soft { background: ${T.paper}; color: ${T.accent}; box-shadow: 0 4px 12px -5px rgba(${T.shadowBase},0.2); }
        .rc-open-mini { align-self: flex-start; margin-top: 10px; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; background: ${T.paper}; color: ${T.accent}; border: none; border-radius: 99px; padding: 8px 14px; cursor: pointer; box-shadow: 0 4px 12px -5px rgba(${T.shadowBase},0.2); transition: all 0.2s; }
        .rc-open-mini:hover { transform: translateY(-1px); }

        /* === 📖 QAYTA TUSHUNTIRISH (recap overlay) — proyektorga katta shrift === */
        .rc-overlay { position: fixed; inset: 0; z-index: 10005; background: ${T.bg}; display: flex; flex-direction: column; align-items: center; padding: clamp(14px,3vw,32px); overflow-y: auto; animation: fade-step 0.3s ease-out; font-family: 'Manrope', sans-serif; }
        .rc-head { width: 100%; max-width: 880px; display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .rc-tag { font-weight: 800; font-size: clamp(11px,1.4vw,13px); letter-spacing: 0.1em; text-transform: uppercase; color: ${T.accent}; background: ${T.accentSoft}; border-radius: 99px; padding: 6px 14px; white-space: nowrap; }
        .rc-title { font-family: 'Source Serif 4', serif; font-weight: 600; font-size: clamp(16px,2.4vw,22px); color: ${T.ink}; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .rc-x { background: ${T.paper}; border: none; border-radius: 10px; width: 36px; height: 36px; font-size: 15px; color: ${T.ink2}; cursor: pointer; flex-shrink: 0; box-shadow: 0 4px 12px -4px rgba(${T.shadowBase},0.22); transition: all 0.2s; }
        .rc-x:hover { color: ${T.accent}; }
        .rc-card { flex: 1; width: 100%; max-width: 880px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: clamp(10px,2.2vw,20px); padding: clamp(16px,3vw,28px) 0; animation: fade-step 0.35s ease-out; }
        .rc-ic { font-size: clamp(44px,8vw,76px); line-height: 1; }
        .rc-h { font-family: 'Source Serif 4', serif; font-weight: 600; font-size: clamp(24px,4.6vw,44px); color: ${T.ink}; line-height: 1.12; max-width: 800px; margin: 0; }
        .rc-body { font-size: clamp(15px,2.4vw,21px); line-height: 1.55; color: ${T.ink2}; max-width: 720px; margin: 0; }
        .rc-body b { color: ${T.ink}; }
        .rc-vis { margin-top: clamp(4px,1vw,10px); display: flex; justify-content: center; width: 100%; }
        .rc-flow { display: flex; align-items: center; justify-content: center; gap: clamp(6px,1.4vw,12px); flex-wrap: wrap; }
        .rc-chip { font-weight: 700; font-size: clamp(13px,2vw,18px); background: ${T.paper}; color: ${T.ink}; border-radius: 12px; padding: clamp(8px,1.4vw,13px) clamp(12px,2vw,18px); box-shadow: 0 6px 16px -6px rgba(${T.shadowBase},0.2); white-space: nowrap; }
        .rc-arr { font-size: clamp(15px,2.2vw,22px); color: ${T.accent}; font-weight: 800; }
        .rc-ask { font-weight: 600; font-size: clamp(13px,1.8vw,16px); color: ${T.accent}; background: ${T.accentSoft}; border-radius: 12px; padding: 10px 18px; max-width: 660px; }
        .rc-nav { width: 100%; max-width: 880px; display: flex; align-items: center; gap: 14px; flex-shrink: 0; padding-top: 8px; }
        .rc-dots { flex: 1; display: flex; justify-content: center; gap: 8px; }
        .rc-dot { width: 10px; height: 10px; border-radius: 99px; background: rgba(167,166,162,0.4); cursor: pointer; transition: all 0.25s; border: none; padding: 0; }
        .rc-dot.fill { background: ${T.ink2}; }
        .rc-dot.cur { background: ${T.accent}; width: 26px; }
        .rc-btn { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13px,1.7vw,16px); border: none; border-radius: 12px; padding: clamp(11px,1.6vw,14px) clamp(18px,2.6vw,26px); cursor: pointer; background: ${T.accent}; color: #fff; box-shadow: 0 6px 18px -4px rgba(${T.shadowBase},0.32); transition: all 0.2s; white-space: nowrap; }
        .rc-btn:hover:not(:disabled) { background: ${T.accent}; }
        .rc-btn:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }
        .rc-btn.ghost { background: transparent; color: ${T.ink2}; box-shadow: none; }
        .rc-btn.ghost:hover:not(:disabled) { background: ${T.paper}; color: ${T.ink}; }
        .rc-btn.done { background: ${T.ok}; color: #fff; }
        .rc-btn.done:hover { background: #17603C; }
        @media (max-width: 640px) {
          .rc-nav { flex-wrap: wrap; justify-content: center; row-gap: 10px; }
          .rc-dots { width: 100%; order: -1; }
          .rc-btn { font-size: 13px; padding: 11px 16px; }
        }

        /* === ⚡ CTA (yakun sahifasida) === */
        .qz-cta { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; border-radius: 18px; }

        /* ===== ⚡ ARENA — issiq CoddyCamp muhiti ===== */
        .qz-arena { position: fixed; inset: 0; z-index: 10500; overflow-y: auto; display: flex; align-items: flex-start; justify-content: center; padding: clamp(18px,4vw,44px) clamp(12px,3vw,32px); background: radial-gradient(62% 46% at 10% 6%, rgba(124,58,237,0.30) 0%, rgba(124,58,237,0) 56%), radial-gradient(58% 48% at 92% 12%, rgba(15,166,214,0.14) 0%, rgba(15,166,214,0) 55%), radial-gradient(70% 52% at 78% 104%, rgba(255,79,40,0.14) 0%, rgba(255,79,40,0) 60%), radial-gradient(90% 55% at 50% -8%, #26123F 0%, rgba(38,18,63,0) 54%), #140B30; }
        .qz-arena::before { content: ""; position: fixed; inset: 0; z-index: 0; pointer-events: none; background-image: radial-gradient(rgba(190,150,255,0.08) 1.1px, transparent 1.2px); background-size: 24px 24px; -webkit-mask-image: radial-gradient(120% 90% at 50% 20%, #000 40%, transparent 82%); mask-image: radial-gradient(120% 90% at 50% 20%, #000 40%, transparent 82%); }
        .qz-bg { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .qz-shp { position: absolute; line-height: 1; user-select: none; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; text-shadow: 0 0 16px rgba(150,95,255,0.35); animation: qz-drift ease-in-out infinite; will-change: transform; }
        @keyframes qz-drift { 0%,100% { transform: translate(0,0) rotate(-6deg) scale(1); } 50% { transform: translate(18px,-24px) rotate(6deg) scale(1.05); } }
        @media (prefers-reduced-motion: reduce) { .qz-shp { animation: none; } }
        .qz-x { position: fixed; top: 14px; right: 16px; z-index: 10600; width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(186,140,255,0.34); background: rgba(255,255,255,0.06); color: #D9C9FF; font-size: 16px; cursor: pointer; box-shadow: 0 0 20px rgba(124,58,237,0.22); backdrop-filter: blur(6px); transition: transform 0.25s, color 0.2s, background 0.2s; }
        .qz-x:hover { color: #F2ECFF; background: rgba(255,255,255,0.12); transform: rotate(90deg); }
        .qz-view { position: relative; z-index: 1; width: 100%; max-width: 820px; display: flex; flex-direction: column; align-items: center; gap: clamp(14px,2.4vw,22px); margin: auto; }
        .qz-h { font-family: 'Manrope'; font-weight: 800; font-size: clamp(22px,4vw,36px); color: #F2ECFF; margin: 0; text-align: center; letter-spacing: -0.02em; text-shadow: 0 0 24px rgba(150,95,255,0.35); }
        .qz-sub { font-family: 'Manrope'; font-size: clamp(13px,1.9vw,16px); color: #B9A8E6; margin: 0; text-align: center; max-width: 540px; line-height: 1.55; font-weight: 500; }
        .qz-sub b { color: #F2ECFF; }
        .qz-dimtxt { color: #8C86A8; font-family: 'Manrope'; font-size: 14px; font-style: italic; }
        .qz-lobby-players { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; max-width: 640px; }
        .qz-pchip { background: rgba(255,255,255,0.06); border: 1.5px solid rgba(186,140,255,0.34); color: #F2ECFF; font-family: 'Manrope'; font-weight: 700; font-size: 14px; border-radius: 99px; padding: 7px 16px; box-shadow: 0 0 18px rgba(124,58,237,0.2); animation: qz-pop 0.4s cubic-bezier(.34,1.5,.4,1); }
        .qz-pchip.me { background: linear-gradient(170deg,#FF8A3D,#FF4F28); color: #fff; border-color: transparent; box-shadow: 0 0 22px rgba(255,79,40,0.45); }
        @keyframes qz-pop { from { transform: scale(0.4); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .qz-btn { background: linear-gradient(170deg,#FF8A3D,#FF4F28); color: #fff; border: none; border-radius: 14px; padding: 13px 26px; font-family: 'Manrope'; font-weight: 800; font-size: 15px; cursor: pointer; box-shadow: 0 14px 26px -10px rgba(255,79,40,0.6), inset 0 2px 0 rgba(255,255,255,0.3); transition: transform 0.18s; }
        .qz-btn:hover:not(:disabled) { transform: translateY(-2px); }
        .qz-btn:disabled { opacity: 0.5; cursor: default; }
        .qz-btn.big { font-size: clamp(16px,2.2vw,19px); padding: clamp(15px,2vw,18px) clamp(32px,4vw,46px); }
        .qz-btn.ghost { background: linear-gradient(170deg,#7C3AED,#5B21B6); color: #F2ECFF; border: 1px solid rgba(186,140,255,0.5); box-shadow: 0 0 24px rgba(124,58,237,0.4), inset 0 1px 0 rgba(255,255,255,0.2); }
        .qz-btn.ghost:hover:not(:disabled) { box-shadow: 0 0 34px rgba(140,72,255,0.6), inset 0 1px 0 rgba(255,255,255,0.2); }
        .qz-waitmsg { margin: 0; font-family: 'Manrope'; font-weight: 700; font-size: 14.5px; color: #3CE88E; text-align: center; text-shadow: 0 0 14px rgba(60,232,142,0.4); }
        .qz-qview { max-width: 880px; }
        .qz-top { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .qz-count { font-family: 'Manrope'; font-weight: 600; font-size: clamp(13px,1.8vw,16px); color: #B9A8E6; }
        .qz-count b { color: #F2ECFF; font-size: 1.25em; }
        .qz-ansn { font-family: 'Manrope'; font-weight: 800; font-size: clamp(13px,1.8vw,16px); color: #FF7A4D; min-width: 64px; text-align: right; text-shadow: 0 0 12px rgba(255,90,44,0.4); }
        .qz-timer { position: relative; width: 64px; height: 64px; flex-shrink: 0; }
        .qz-timer-n { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: 'Manrope'; font-weight: 800; font-size: 20px; }
        .qz-timer.urgent { animation: qz-shake 0.5s ease-in-out infinite; }
        @keyframes qz-shake { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .qz-q { font-family: 'Manrope'; font-weight: 800; font-size: clamp(19px,3.2vw,28px); color: #F2ECFF; margin: 0; text-align: center; line-height: 1.35; background: rgba(255,255,255,0.05); border: 1px solid rgba(186,140,255,0.34); border-radius: 20px; padding: clamp(18px,2.8vw,28px) clamp(18px,3vw,30px); width: 100%; box-shadow: 0 0 34px rgba(124,58,237,0.28), inset 0 1px 0 rgba(255,255,255,0.06); backdrop-filter: blur(8px); text-wrap: balance; }
        .qz-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(11px,1.6vw,15px); width: 100%; }
        @media (max-width: 560px) { .qz-grid { grid-template-columns: 1fr; } }
        .qz-tile { --gl: 255,255,255; position: relative; display: flex; align-items: center; gap: 14px; border: none; border-radius: 18px; padding: clamp(15px,2.4vw,22px) clamp(14px,2.2vw,20px); cursor: pointer; text-align: left; min-height: 66px; color: #fff; overflow: hidden; box-shadow: 0 10px 26px -12px rgba(0,0,0,0.55), 0 0 26px -4px rgba(var(--gl),0.42), inset 0 2px 0 rgba(255,255,255,0.32), inset 0 -4px 0 rgba(0,0,0,0.22), inset 0 0 0 1.5px rgba(0,0,0,0.24); transition: transform 0.14s, opacity 0.3s, box-shadow 0.14s, filter 0.2s; }
        .qz-grid .qz-tile:nth-child(1) { --gl: 255,90,44; }
        .qz-grid .qz-tile:nth-child(2) { --gl: 15,166,214; }
        .qz-grid .qz-tile:nth-child(3) { --gl: 245,166,35; }
        .qz-grid .qz-tile:nth-child(4) { --gl: 34,160,92; }
        .qz-tile:hover:not(:disabled):not(.rv) { transform: translateY(-3px); box-shadow: 0 18px 34px -12px rgba(0,0,0,0.6), 0 0 40px -2px rgba(var(--gl),0.6), inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -4px 0 rgba(0,0,0,0.24), inset 0 0 0 1.5px rgba(0,0,0,0.26); }
        .qz-tile:active:not(:disabled):not(.rv) { transform: translateY(2px) scale(0.985); }
        .qz-tile:disabled { cursor: default; }
        .qz-shape { width: 38px; height: 38px; border-radius: 12px; background: rgba(255,255,255,0.22); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,0.35); display: flex; align-items: center; justify-content: center; font-size: clamp(16px,2.2vw,20px); color: #fff; flex-shrink: 0; }
        .qz-opt { flex: 1; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 800; font-size: clamp(14px,2vw,17px); color: #fff; line-height: 1.3; letter-spacing: -0.01em; }
        .qz-tile.faded { filter: saturate(0.5); opacity: 0.4; }
        .qz-tile.picked { outline: 3px solid #fff; box-shadow: 0 0 0 4px rgba(255,255,255,0.4), 0 14px 26px -12px rgba(0,0,0,0.4); animation: qz-pop 0.3s; }
        .qz-pbadge { position: absolute; top: -9px; right: -7px; width: 27px; height: 27px; border-radius: 50%; background: #fff; color: #12A968; font-size: 14px; font-weight: 800; display: flex; align-items: center; justify-content: center; box-shadow: 0 5px 12px rgba(0,0,0,0.28); }
        .qz-tile.rv.win { outline: 4px solid #fff; box-shadow: 0 0 0 5px rgba(43,217,124,0.45), 0 0 60px rgba(43,217,124,0.7), 0 14px 30px -12px rgba(0,0,0,0.5); animation: qz-pop 0.4s; }
        .qz-tile.rv.lose { filter: saturate(0.45); opacity: 0.4; }
        .qz-cnt { font-family: 'Manrope'; font-weight: 800; font-size: clamp(15px,2.2vw,19px); color: #fff; background: rgba(0,0,0,0.22); border-radius: 99px; padding: 4px 13px; flex-shrink: 0; margin-left: auto; font-variant-numeric: tabular-nums; }
        .qz-mrow { display: flex; align-items: center; gap: 14px; }
        .qz-allin { font-family: 'Manrope'; font-weight: 700; font-size: 15px; color: #3CE88E; text-shadow: 0 0 14px rgba(60,232,142,0.4); animation: qz-pop 0.4s; }
        .qz-res { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; justify-content: center; border-radius: 16px; padding: 14px 26px; animation: qz-pop 0.45s cubic-bezier(.34,1.5,.4,1); }
        .qz-res.good { background: rgba(43,217,124,0.15); outline: 1.5px solid rgba(43,217,124,0.5); box-shadow: 0 0 30px rgba(43,217,124,0.28); }
        .qz-res.bad { background: rgba(255,90,90,0.14); outline: 1.5px solid rgba(255,90,90,0.42); box-shadow: 0 0 30px rgba(255,90,90,0.22); }
        .qz-res-pts { font-family: 'Manrope'; font-weight: 800; font-size: clamp(28px,4.4vw,40px); color: #3CE88E; line-height: 1; text-shadow: 0 0 20px rgba(60,232,142,0.45); font-variant-numeric: tabular-nums; }
        .qz-res-t { font-family: 'Manrope'; font-weight: 700; font-size: clamp(14px,2vw,17px); color: #F2ECFF; }
        .qz-res-rank { font-family: 'Manrope'; font-weight: 600; font-size: 13.5px; color: #B9A8E6; width: 100%; text-align: center; }
        .qz-board { width: 100%; max-width: 480px; background: rgba(255,255,255,0.05); border: 1px solid rgba(186,140,255,0.32); border-radius: 18px; padding: 14px; display: flex; flex-direction: column; gap: 5px; box-shadow: 0 0 32px rgba(124,58,237,0.25); backdrop-filter: blur(8px); }
        .qz-board.wide { max-width: 640px; max-height: 260px; overflow: auto; }
        .qz-board-h { font-family: 'Manrope'; font-weight: 800; font-size: 12.5px; letter-spacing: 0.1em; color: #FF7A4D; margin-bottom: 3px; text-transform: uppercase; text-shadow: 0 0 12px rgba(255,90,44,0.4); }
        .qz-brow { display: flex; align-items: center; gap: 10px; padding: 8px 11px; border-radius: 11px; background: rgba(255,255,255,0.05); }
        .qz-brow.me { background: linear-gradient(90deg,rgba(43,217,124,0.26),rgba(43,217,124,0.06)); outline: 1.5px solid rgba(43,217,124,0.55); }
        .qz-brank { font-family: 'Manrope'; font-weight: 800; font-size: 12.5px; color: #F2ECFF; background: rgba(255,255,255,0.18); border-radius: 8px; min-width: 23px; height: 23px; display: flex; align-items: center; justify-content: center; }
        .qz-brow:first-of-type .qz-brank { background: #FFCE3D; color: #1B0F3F; box-shadow: 0 0 14px rgba(255,206,61,0.5); }
        .qz-brow.me .qz-brank { background: #2BD97C; color: #0B2417; }
        .qz-bname { flex: 1; min-width: 0; font-family: 'Manrope'; font-weight: 700; font-size: 14.5px; color: #F2ECFF; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .qz-bstreak { font-family: 'Manrope'; font-weight: 700; font-size: 12px; color: #FF9A5D; }
        .qz-bok { font-family: 'Manrope'; font-weight: 600; font-size: 12.5px; color: #B9A8E6; }
        .qz-bpts { font-family: 'Manrope'; font-weight: 800; font-size: 15px; color: #FF7A4D; min-width: 52px; text-align: right; font-variant-numeric: tabular-nums; text-shadow: 0 0 10px rgba(255,90,44,0.35); }
        .qz-pod { display: flex; align-items: flex-end; justify-content: center; gap: clamp(10px,2.4vw,24px); padding-top: 18px; }
        .qz-crown { position: absolute; top: -30px; font-size: 28px; animation: qz-float-sm 2s ease-in-out infinite; }
        @keyframes qz-float-sm { 0%,100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-6px) rotate(4deg); } }
        .qz-pod-medal { font-size: clamp(30px,5vw,46px); line-height: 1; filter: drop-shadow(0 6px 14px rgba(0,0,0,0.4)); }
        .qz-pod-name { font-family: 'Manrope'; font-weight: 800; font-size: clamp(14px,2vw,18px); color: #F2ECFF; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .qz-pod-pts { font-family: 'Manrope'; font-weight: 600; font-size: clamp(11px,1.5vw,13px); color: #B9A8E6; font-variant-numeric: tabular-nums; }
        .qz-pod-bar { width: 100%; border-radius: 14px 14px 0 0; box-shadow: inset 0 2px 0 rgba(255,255,255,0.45); animation: qz-rise 0.9s cubic-bezier(.3,1.2,.4,1); transform-origin: bottom; }
        @keyframes qz-rise { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        .qz-pod-col.p1 .qz-pod-bar { height: clamp(96px,14vw,156px); background: linear-gradient(180deg, #FFDE6B, #F5A623); box-shadow: inset 0 2px 0 rgba(255,255,255,0.55), 0 0 54px rgba(245,166,35,0.55); }
        .qz-pod-col.p2 .qz-pod-bar { height: clamp(66px,10vw,110px); background: linear-gradient(180deg, #E4E7EE, #A2A8B4); box-shadow: inset 0 2px 0 rgba(255,255,255,0.55), 0 0 30px rgba(214,217,224,0.35); }
        .qz-pod-col.p3 .qz-pod-bar { height: clamp(48px,7vw,82px); background: linear-gradient(180deg, #F4C08F, #CB8149); box-shadow: inset 0 2px 0 rgba(255,255,255,0.4), 0 0 30px rgba(237,177,131,0.35); }
        .qz-pod-col.me .qz-pod-name { color: #3CE88E; text-shadow: 0 0 14px rgba(60,232,142,0.4); }
        .qz-mypl { margin: 0; font-family: 'Manrope'; font-size: 15px; color: #B9A8E6; }
        .qz-mypl b { color: #3CE88E; }
        .qz-solo-res { display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .qz-solo-pts { font-family: 'Manrope'; font-weight: 800; font-size: clamp(52px,9vw,84px); line-height: 1; color: #FF7A4D; text-shadow: 0 0 40px rgba(255,90,44,0.55); font-variant-numeric: tabular-nums; }
        .qz-endnote { position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 10600; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: center; max-width: 94vw; background: rgba(27,15,63,0.86); border: 1px solid rgba(186,140,255,0.4); border-radius: 16px; padding: 10px 16px; color: #F2ECFF; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13.5px; box-shadow: 0 0 34px rgba(124,58,237,0.35); backdrop-filter: blur(10px); }

        /* --- kod-atama chip (fmtCode) arena variantlari --- */
        .qz-tile .qcode { background: rgba(255,255,255,0.25); color: #fff; }
        .qz-q .qcode { background: rgba(203,173,255,0.18); color: #F2ECFF; }
        /* --- CodeStrike bolt FX qatlami --- */
        .qz-fx { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }
        /* 11.15 — jonli badge xira, hover'da tiniq (proyektorda xalaqit bermaydi) */
        .live-badge { opacity: 0.4; transition: opacity 0.25s ease, box-shadow 0.25s ease; }
        .live-badge:hover, .live-badge:focus-within { opacity: 1; box-shadow: 0 8px 24px -6px rgba(58,53,48,0.32) !important; }
        @media (hover: none) { .live-badge { opacity: 0.62; } }
        /* qaytarilgan keyframes (saralashdan keyin) */
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <CoinCtx.Provider value={coinVal}>
      <IshCtx.Provider value={ishVal}>
      <AchMissCtx.Provider value={ACH_BOSH}>
      <LiveGateCtx.Provider value={{ locked, live }}>
        <div className="lesson-root">
          {live.mode === 'choosing' ? (
            <LiveGate live={live} title={tr(LESSON_META.lessonTitle)} />
          ) : (
            <>
            <Current screen={screen} storedAnswer={answers[screen]} answers={answers} onAnswer={recordAnswer} onNext={next} onPrev={prev} onFinish={finishLesson} live={live} />
            <LiveBadge live={live} total={TOTAL_SCREENS} />
            </>
          )}
        </div>
      </LiveGateCtx.Provider>
      </AchMissCtx.Provider>
      </IshCtx.Provider>
      </CoinCtx.Provider>
    </LangContext.Provider>
  );
}
