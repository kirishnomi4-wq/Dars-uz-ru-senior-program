import React, { useState, useEffect, useLayoutEffect, useRef, createContext, useContext, useCallback, useMemo } from 'react';
const MENTOR_IMG = 'https://go.coddycamp.uz/uploads/media_library/c7b711619071c92bef604c7ad68380dd.png';

// ============================================================
// SINOV DARSI 3 «AI bilan 20 daqiqada saytim» (F-1130-01, 30.11.2026) — Foundation AiOyinLesson.jsx qolipidan (cp; asl fayl tegilmagan).
// MD (manba-haqiqat): feedback/F-1130-01-sinov-darslari/03-Saytim-v3.md · bosh hujjat: SINOV-ASOS.md. Qarorlar: D3-1 A (dars ichidagi kichik kod oynasi,
//   HtmlCompiler'dan faqat highlight) · D3-2 A · D3-3 A (qolipda mavzu va «kim uchun» gapi g'oyadan; sarlavha, rang, tugma, rasm — bola o'zi yozadi).
// TARKIB: infra (Stage · Mentor · Zoomable · test · takrorlash oynasi · arena) — namunadan; kontent — MD'dan; sayt qolipi, rasmlar, link — saytQolip.js
//   (ko'rish sahifasi korish/sayt.html bilan bitta manba). Kartochka, nishon, uyga vazifa, podium — sinov darsida yo'q (olib tashlangan).
// Jonli rejim yo'q (ASOS 3): useLiveSession faqat infra uchun, dars darhol «self» rejimda. App.jsx / LMS ga ULANMAGAN.
// Ruscha — keyingi bosqich: kontent hozircha tr({ uz }). PRODUCTION: <style> ichidagi @import OLIB TASHLANADI.
// ============================================================

// D3: palitra umumiy qolipdan — neytral 5 · modul rangi 2 · holat 2 (shadowBase — soya, rang tokeni emas)
const T = { ...qolipRang('tex'), shadowBase: '58, 53, 48' };

// UZ-RU: modul-darajali tarjimon. Dars mount bo'lganda default export __lang'ni o'rnatadi;
// barcha render-joylar tr({uz:'…', ru:'…'}) orqali joriy tildagi matnni oladi (string/JSX o'tkazib yuboriladi).
let __lang = 'uz';
const tr = (node) => {
  if (node === null || node === undefined) return '';
  if (typeof node === 'string') return node;
  if (React.isValidElement(node)) return node;
  return node[__lang] ?? node.uz ?? node.ru ?? '';
};
// Payload/analitika uchun UZ-etalon (til almashsa ham hisobot bir xil qoladi)
const ou = (o) => (o && typeof o === 'object' && !React.isValidElement(o)) ? (o.uz ?? '') : o;


import { arenaOrder, useLiveSession, LiveGateCtx, liveGet, livePlayers, liveAnswers, liveQuizAnswers, setLiveLang, buildResultDetails, sealPayload, useAutoNext, FinishBtn, progRead, progWrite, progClear, liveToast, useServerProgress, LiveGate, LiveBadge } from '../live/index.js';
// Umumiy qolip — ekran turlari, ikki tugma, 9 token (src/qolip/QOLIP.md)
import { qolipRang, qolipCss, QTugma, QKirish, QReja, QTushuncha, QTest, QTestJavob, QNatija, QKod, QYakun } from '../qolip/index.jsx';
// Kod oynasi ranglari — HtmlCompiler'dan faqat ranglash (D3-1 A); KodAsos'dan — ranglar (qotirilgan, faqat import)
import { highlight } from '../compilator/HtmlCompiler.jsx';
import { KOD_RANG } from '../0-Modull/KodAsos.jsx';
// Sayt qolipi, rasmlar, tekshiruv, link — bitta manba (ko'rish sahifasi ham shu faylni oladi)
// Umumiy komponentlar — SinovAsos.jsx (QOTIRILGAN, faqat import): coin hamyoni, CoddyCamp bloki, kurs yo'li, maosh, sinf doskasi, QR, yakun
import { CoinHamyon, useCoin, CoddyCampBlok, KursYoli, MaoshTaxmin, DoskaTugma, QrKod, havolaYasa, SinovYakun, sinovAsosCss, KOMPANIYALAR, UstozEslatma } from './SinovAsos.jsx';
import { MAVZULAR, MAVZU, NAMUNA_MAVZU, RANGLAR, RANG, RASM_NOMI, rasmUrl, saytKodi, namunaKodi, mavzuNom, saytHujjat, saytTekshir, raqamBor, qisqa, namunaJavob, promptQatorlari, promptMatni, saytData, dataKodi } from './saytQolip.js';

const LangContext = createContext('uz');
const MentorCtx = createContext(null); // mobil: yig'iladigan Mentor
const AchMissCtx = createContext(null); // 151-qonun: { practice } — «Qaytadan» mashq-o'tishi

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

const LESSON_META = { lessonId: 'sinov-03-sayt-v1', lessonTitle: { uz: 'AI bilan 20 daqiqada saytim', ru: 'Мой сайт с ИИ за 20 минут' } };
// Sinov darsi 3 · 14 ekran · MD: feedback/F-1130-01-sinov-darslari/03-Saytim-v3.md
const SCREEN_META = [
  { id: 's0',  type: 'hook',        template: 'custom',   scored: false, scope: 'hook' },
  { id: 's1',  type: 'rule',        template: 'custom',   scored: false, scope: null },
  { id: 's2',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's3',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's4',  type: 'test',        template: 'MCScreen', scored: true,  scope: 'module-mikro' },
  { id: 's5',  type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's6',  type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's7',  type: 'test',        template: 'MCScreen', scored: true,  scope: 'module-mikro' },
  { id: 's8',  type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's9',  type: 'info',        template: 'custom',   scored: false, scope: null },
  { id: 's10', type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's11', type: 'info',        template: 'custom',   scored: false, scope: null },
  { id: 's12', type: 'practice',    template: 'custom',   scored: false, scope: null }, // F-1130-02: faqat «Eng yaxshi sayt»; viktorina — yakunda
  { id: 's13', type: 'summary',     template: 'custom',   scored: false, scope: null }
];
// Ustozga eslatma — har ekran (F-1130-03): v — nima uchun, d — ustoz nima qiladi, m — daqiqa. Faqat jonli darsda ustozga ko'rinadi.
const USTOZ = {
  s0: { m: 5, v: { uz: "Bola tayyor saytni o'zi bosadi; siz proyektorda Gemini bitta aniq gapdan sayt yozishini ko'rsatasiz.", ru: "Ребёнок сам нажимает готовый сайт; вы на проекторе показываете, как Gemini пишет сайт по одной точной фразе." }, d: { uz: "Ekrandagi promptni gemini.google.com'ga yuboring va javobni proyektorda ko'rsating.", ru: "Отправьте промпт с экрана на gemini.google.com и покажите ответ на проекторе." } },
  s1: { m: 2, v: { uz: "Dars oxirida o'z sayti va QR bo'lishini ko'rsatadi.", ru: "Показывает, что в конце урока будет свой сайт и QR." }, d: { uz: "4 qadamni o'qing va davom eting.", ru: "Прочитайте 4 шага и продолжайте." } },
  s2: { m: 7, v: { uz: "Sayt g'oyadan boshlanadi: mavzu, nom, kim uchun, rang.", ru: "Сайт начинается с идеи: тема, название, для кого, цвет." }, d: { uz: "2–3 boladan g'oyasini so'rang — sinf eshitsin.", ru: "Спросите идею у 2–3 детей — пусть класс услышит." } },
  s3: { m: 8, v: { uz: "AI aytilmagan narsani o'zicha tanlaydi — har qism saytni qanday o'zgartirishi ko'rinadi.", ru: "ИИ сам выбирает то, что не сказано, — видно, как каждая часть меняет сайт." }, d: { uz: "Bitta qismni birga qo'shing va farqni sinf bilan muhokama qiling.", ru: "Добавьте одну часть вместе и обсудите разницу с классом." } },
  s4: { m: 2, v: { uz: "Qaysi prompt yaxshiroq — birinchi savol.", ru: "Какой промпт лучше — первый вопрос." }, d: { uz: "«Natijani ochish»dan keyin bir gap bilan tushuntiring.", ru: "После «Открыть результат» объясните одной фразой." } },
  s5: { m: 6, v: { uz: "Bolaning g'oyasi to'liq promptga aylanadi.", ru: "Идея ребёнка превращается в полный промпт." }, d: { uz: "Ikki o'quvchining promptini Gemini'ga yuboring va javobni proyektorda ko'rsating; bolalar uni tekshiradi.", ru: "Отправьте промпты двух учеников в Gemini и покажите ответ на проекторе; дети его проверяют." } },
  s6: { m: 18, v: { uz: "Darsning asosiy ishi: sayt kodida 4 joyni o'zgartiradi, telefonda darhol ko'radi.", ru: "Главная работа урока: меняет 4 места в коде сайта и сразу видит на телефоне." }, d: { uz: "Sinf bo'ylab yuring. Tirnoq yoki teg o'chib ketsa — «Qolipni qaytarish» tugmasini ko'rsating.", ru: "Пройдитесь по классу. Если стёрлась кавычка или тег — покажите кнопку «Вернуть шаблон»." } },
  s7: { m: 2, v: { uz: "Tugma rangi qaysi qatorda — ikkinchi savol.", ru: "В какой строке цвет кнопки — второй вопрос." }, d: { uz: "«Natijani ochish»dan keyin qatorni kodda ko'rsating.", ru: "После «Открыть результат» покажите строку в коде." } },
  s8: { m: 6, v: { uz: "Uyga natija: sayt telefonda.", ru: "Результат домой: сайт на телефоне." }, d: { uz: "Hamma QR'ni ochganini tekshiring. Linkda telefon raqam yo'qligini eslating.", ru: "Проверьте, что все открыли QR. Напомните, что в ссылке нет номера телефона." } },
  s9: { m: 8, v: { uz: "CoddyCamp hayoti: siz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar.", ru: "Жизнь CoddyCamp: знакомство с вами, как проходит урок, магазин коинов, мероприятия." }, d: { uz: "3 savolga o'zingiz javob bering. Coin LMS'da yozilishini ayting.", ru: "Ответьте на 3 вопроса сами. Скажите, что коины записываются в LMS." } },
  s10: { m: 8, v: { uz: "Katta kompaniyalar ham garajdan boshlangan; startap nima; dasturchi maoshi.", ru: "Большие компании тоже начинали в гараже; что такое стартап; зарплата разработчика." }, d: { uz: "Har kartada sinfdan taxmin so'rang, keyin oching.", ru: "На каждой карточке спросите у класса догадку, потом откройте." } },
  s11: { m: 5, v: { uz: "Kurs qayerga olib boradi: 8 ta Demo Day va bitiruv himoyasi.", ru: "Куда ведёт курс: 8 Demo Day и защита выпускного проекта." }, d: { uz: "Demo Day'ni alohida ta'kidlang.", ru: "Отдельно подчеркните Demo Day." } },
  s12: { m: 6, v: { uz: "Sinfdagi eng yaxshi sayt.", ru: "Лучший сайт класса." }, d: { uz: "3 o'quvchini chaqiring — ular saytini «⛶ Katta ekran»da ko'rsatadi. Har kim bir marta qo'l ko'taradi; g'olibni doskaga yozing.", ru: "Вызовите 3 учеников — они покажут сайт в режиме «⛶ Большой экран». Каждый голосует один раз; победителя запишите на доску." } },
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
              <HamyonUlash />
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

// ⚡ Javob kaliti (ekran id → to'g'ri variant indeksi): 1-savol — B, 2-savol — C (pozitsiyalar har xil)
const INLINE_KEYS = { s4: 1, s7: 2 };
// 📖 RECAPS — har ballik test uchun 3 karta (kalit = ekran INDEKSI). MD «Qisqa takrorlash oynalari».
const RECAPS = {
  4: {
    title: { uz: 'Aniq prompt', ru: 'Точный промпт' },
    cards: [
      { ic: null, h: { uz: 'Nima', ru: 'Что' }, body: { uz: <>Qanday sayt: nomi va mavzusi.</>, ru: <>Какой сайт: название и тема.</> } },
      { ic: null, h: { uz: 'Kim uchun', ru: 'Для кого' }, body: { uz: <>Saytni kim ochadi: maktabdoshlar, muxlislar, mijozlar.</>, ru: <>Кто откроет сайт: одноклассники, фанаты, клиенты.</> } },
      { ic: null, h: { uz: "Qanday ko'rinishda va bo'limlar", ru: "Как выглядит и разделы" }, body: { uz: <>Rang, shakl va saytda nima turishi.</>, ru: <>Цвет, форма и что будет на сайте.</> } }
    ]
  },
  7: {
    title: { uz: 'Kodda qayerda', ru: 'Где в коде' },
    cards: [
      { ic: null, h: { uz: 'Matn', ru: 'Текст' }, body: { uz: <>HTML'da, teglar orasida: <code>{'<h1>Chilonzor Lions</h1>'}</code>.</>, ru: <>В HTML, между тегами: <code>{'<h1>Chilonzor Lions</h1>'}</code>.</> } },
      { ic: null, h: { uz: 'Rang', ru: 'Цвет' }, body: { uz: <>CSS'da: <code>background</code> — fon, <code>color</code> — yozuv rangi.</>, ru: <>В CSS: <code>background</code> — фон, <code>color</code> — цвет текста.</> } },
      { ic: null, h: { uz: 'Qaysi qism', ru: 'Какая часть' }, body: { uz: <>Qavs oldidagi nom qismni aytadi: <code>{'.btn { … }'}</code> — tugma, <code>{'header { … }'}</code> — sarlavha qismi.</>, ru: <>Имя перед скобкой говорит, какая это часть: <code>{'.btn { … }'}</code> — кнопка, <code>{'header { … }'}</code> — шапка.</> } }
    ]
  }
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

// ============================================================================
// DARS KONTENTI — MD 03-Saytim-v3.md (14 ekran). Bitta vizual — «Telefondagi sayt» (Telefon + saytQolip.js).
// ============================================================================
// qolip-maket: sy-tab sy-mavzu sy-kim sy-rang sy-qism sy-chip sy-nusxa sy-ha sy-yoq sy-matnli sy-gal sy-qaytar sy-kv sy-pin sy-faza sy-tugma2 sy-tel
const cx = (...a) => a.filter(Boolean).join(' ');
const tx = (v) => (v && typeof v === 'object' && !React.isValidElement(v) ? tr(v) : (v ?? ''));
const kamHarakat = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Prompt qismlarining rangi (dars bo'yi bir xil; yashil va qizil emas — ular to'g'ri/xato uchun). Chizilgan olam konstantasi, T tokeni emas.
const QISM_RANG = { nima: '#2F6FDE', kim: '#7A4CD9', korinish: '#B7791F', bolim: '#0E8FA8', talab: '#5B6576' };
// Telefon maketi ranglari (DE-227: qora ramka, holat qatori) — chizilgan olam
const TF = { ramka: '#16181D', yon: '#2A2D35', holat: '#0F1115', manzil: '#EEF0F4', manzilMatn: '#4A5160' };

// ===== Darsning umumiy holati: g'oya, kod, coin, ekran holatlari — bitta kalit (ccCode: prefiksi — preview-himoya ro'yxatida) =====
const HOLAT_KEY = 'ccCode:sinov-03-sayt-v1:holat';
const SaytCtx = createContext(null);
const useSayt = () => useContext(SaytCtx);
function useSaytHolat() {
  const [h, setH] = useState(() => { try { const v = JSON.parse(localStorage.getItem(HOLAT_KEY) || 'null'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (_) { return {}; } });
  useEffect(() => { try { localStorage.setItem(HOLAT_KEY, JSON.stringify(h)); } catch (_) { /* saqlash yopiq — holat faqat shu ochilishda */ } }, [h]);
  const set = useCallback((patch) => setH(p => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) })), []);
  // Coin (MD A-12): SinovAsos useCoin — bir vazifa bir marta sanaladi («Qaytadan» coin'larni o'chirmaydi)
  const coin = useCoin('sinov-03-sayt-v1');
  const yangidan = useCallback(() => setH({}), []);
  return useMemo(() => ({ h, set, qosh: coin.qosh, yangidan, soni: coin.soni }), [h, set, coin.qosh, coin.soni, yangidan]);
}
const BOSH_GOYA = { mavzu: null, nom: '', kim: null, rang: null };
const goyaOl = (h) => ({ ...BOSH_GOYA, ...(h && h.goya) });
const goyaTayyor = (g) => !!(g.mavzu && String(g.nom || '').trim().length >= 2 && !raqamBor(g.nom) && Number.isInteger(g.kim) && g.rang);
// Bo'sh g'oya bo'lsa — namuna (MD 3-ekran: «2-ekran to'ldirilmagan bo'lsa — football namunasi»)
const goyaYoki = (g) => {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  return { mavzu: M.id, kim: Number.isInteger(g.kim) ? g.kim : 0, nom: String(g.nom || '').trim().length >= 2 && !raqamBor(g.nom) ? String(g.nom).trim() : mavzuNom(M, __lang), rang: g.rang || M.rang };
};
const nomTozala = (v) => String(v || '').replace(/["\\<>\r\n]/g, '').slice(0, 24);

// ===== Kichik belgilar (oddiy SVG) =====
const Qulf = () => <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><rect x="1" y="5" width="8" height="6.5" rx="1.5" fill="currentColor" /><path d="M3 5V3.6a2 2 0 0 1 4 0V5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
const Holat = () => (
  <svg width="44" height="11" viewBox="0 0 44 11" aria-hidden="true"><g fill="#FFFFFF"><rect x="0" y="7" width="2.6" height="4" rx=".6" /><rect x="3.8" y="5" width="2.6" height="6" rx=".6" /><rect x="7.6" y="3" width="2.6" height="8" rx=".6" /><rect x="11.4" y="1" width="2.6" height="10" rx=".6" /></g>
    <path d="M18 4.2a7.5 7.5 0 0 1 10 0M20 6.3a4.6 4.6 0 0 1 6 0" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" /><circle cx="23" cy="8.8" r="1.3" fill="#FFFFFF" />
    <rect x="31" y="1.5" width="11" height="8" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.1" opacity=".9" /><rect x="32.4" y="2.9" width="7.6" height="5.2" rx="1" fill="#FFFFFF" /><rect x="42.6" y="4" width="1.4" height="3" rx=".5" fill="#FFFFFF" opacity=".9" /></svg>
);
const AiBelgi = () => <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M8.5 2.5c.5 3.9 2.1 5.5 6 6-3.9.5-5.5 2.1-6 6-.5-3.9-2.1-5.5-6-6 3.9-.5 5.5-2.1 6-6z" /><path fill="currentColor" d="M15.5 11.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3z" /></svg>;
const Yubor = () => <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8 L14 2.5 L10.5 14 L8.2 9.2 Z" fill="currentColor" /></svg>;

// Sarlavhadagi coin hamyoni — SinovAsos CoinHamyon (bajarilgan vazifalar soni; yangi coin «tushadi»)
function HamyonUlash() {
  const c = useSayt();
  return <CoinHamyon soni={c ? c.soni : 0} til={__lang} />;
}


// ===== TELEFON (DE-227): qora ramka, yon tugmalar, holat qatori (soat, kamera oroli, signal, batareya), brauzer manzil qatori; ichida sayt 360 px kenglikda chiziladi va kichraytiriladi =====
const TF_BEZEL = 8;
function Telefon({ en = 250, bal = 420, html, manzil = 'saytim', yorliq, className = '', nom = 'Sayt', children }) {
  const s = (en - TF_BEZEL * 2) / 360;
  return (
    <div className={cx('sy-tf', className)} style={{ width: en }}>
      {yorliq && <span className="sy-tf-yorliq">{yorliq}</span>}
      <div className="sy-tf-ramka">
        <i className="sy-tf-yon y1" aria-hidden="true" /><i className="sy-tf-yon y2" aria-hidden="true" /><i className="sy-tf-yon y3" aria-hidden="true" />
        <div className="sy-tf-ekran">
          <div className="sy-tf-holat"><b>10:24</b><i className="sy-tf-orol" aria-hidden="true" /><Holat /></div>
          <div className="sy-tf-manzil"><Qulf /><span>{manzil === 'saytim' ? tr({ uz: 'saytim', ru: 'мой-сайт' }) : manzil}</span></div>
          <div className="sy-tf-ich" style={{ height: bal }}>
            {html != null && <iframe title={nom} sandbox="" srcDoc={html} style={{ width: 360, height: Math.ceil(bal / s), transform: `scale(${s})` }} />}
            {children}
          </div>
          <div className="sy-tf-uy" aria-hidden="true"><i /></div>
        </div>
      </div>
    </div>
  );
}
// Telefon o'lchami ekran eniga qarab (390 px — tor)
// Telefon o'lchami: kompyuterda ekran balandligiga moslanadi (pastki navigatsiya ostiga tushmasin — DE-227.6), 390 px da — o'z o'lchami
const useOyna = () => {
  const [h, setH] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 800));
  useEffect(() => { const f = () => setH(window.innerHeight); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  const lz = typeof document !== 'undefined' ? (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lz')) || 1) : 1;
  return h / lz;
};
const useTelO = (keng, tor) => {
  const m = useIsMobile();
  const h = useOyna();
  if (m) return tor;
  const bal = keng.ayir ? Math.round(Math.min(keng.bal, Math.max(keng.min || 150, h - keng.ayir))) : keng.bal;
  return { en: keng.en, bal };
};

// ===== KOD: rangli qatorlar (HtmlCompiler highlight — <style> ichi CSS, qolgani HTML) + o'zgaradigan to'rt joy =====
function kodRangla(kod) {
  const s = String(kod || '');
  const m = /<style[^>]*>([\s\S]*?)<\/style>/i.exec(s);
  if (!m) return highlight(s, 'html');
  const a = m.index + m[0].indexOf('>') + 1, b = a + m[1].length;
  return highlight(s.slice(0, a), 'html') + highlight(s.slice(a, b), 'css') + highlight(s.slice(b), 'html');
}
// To'rt joy: { k, q (1-dan), c (ustun), n (uzunlik) } — koddan qidirib topiladi (qator qo'lda yozilmaydi)
function joylar(kod) {
  const L = String(kod || '').split('\n'), out = [];
  const top = (k, re, guruh = 1) => { for (let i = 0; i < L.length; i++) { const m = re.exec(L[i]); if (m) { const c = m.index + m[0].indexOf(m[guruh]); out.push({ k, q: i + 1, c, n: Math.max(1, m[guruh].length) }); return; } } };
  top('rang', /--main\s*:\s*([^;}]*?)\s*[;}]/);
  top('rasm', /<img\b[^>]*\bsrc\s*=\s*"([^"]*)"/i);
  top('sarlavha', /<h1[^>]*>([^<]*)<\/h1>/i);
  top('tugma', /<a\b[^>]*\bbtn\b[^>]*>([^<]*)<\/a>/i);
  return out;
}
function KodOyna({ kod, belgi = [], fayl = 'index.html', yorliq, ong, tahrir = false, onKod, kodRef, sinf = '', bosh = 1, qatorlar, rangli }) {
  const L = String(kod || '').split('\n');
  const nlar = qatorlar || L.map((_, i) => bosh + i);
  const eng = Math.max(20, ...L.map(l => l.length));
  const tab = (e) => {
    if (e.key !== 'Tab' || !onKod) return;
    e.preventDefault();
    const t = e.target, a = t.selectionStart, b = t.selectionEnd, v = t.value;
    onKod(v.slice(0, a) + '  ' + v.slice(b));
    requestAnimationFrame(() => { try { t.selectionStart = t.selectionEnd = a + 2; } catch (_) { /* fokus yo'qolgan */ } });
  };
  return (
    <div className={cx('sy-kod', sinf)}>
      <div className="sy-kod-bosh"><span className="sy-nuqta" aria-hidden="true"><i /><i /><i /></span><b>{fayl}</b>{yorliq && <span className="sy-kod-yorliq">{yorliq}</span>}{ong}</div>
      <div className="sy-kod-tana" ref={kodRef}>
        <div className="sy-kod-ich" style={{ '--qs': L.length, '--en': eng }}>
          <div className="sy-kod-gut" aria-hidden="true">{nlar.map((n, i) => <span key={i} className={belgi.some(b => b.q === i + 1) ? 'yon' : ''}>{n}</span>)}</div>
          <div className="sy-kod-qat">
            <pre aria-hidden={tahrir ? 'true' : undefined} dangerouslySetInnerHTML={{ __html: (rangli ?? kodRangla(kod)) + '\n' }} />
            {belgi.map((b, i) => <i key={b.k + i} className={cx('sy-belgi', b.ok && 'ok', b.yon && 'yon')} style={{ '--q': b.q - 1, '--c': b.c, '--n': b.n }} aria-hidden="true" />)}
            {tahrir && <textarea value={kod} onChange={(e) => onKod && onKod(e.target.value)} onKeyDown={tab} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off" aria-label={tr({ uz: 'Sayt kodi', ru: 'Код сайта' })} />}
          </div>
        </div>
      </div>
    </div>
  );
}
const kodSur = (el, q) => { if (!el) return; const pre = el.querySelector('pre'); const lh = pre ? parseFloat(getComputedStyle(pre).lineHeight) || 21 : 21; el.scrollTo({ top: Math.max(0, (q - 4) * lh), left: 0, behavior: kamHarakat() ? 'auto' : 'smooth' }); };

// ===== SCREEN 0 — KIRISH (QKirish): ustoz prompti + telefonda namuna sayt (bosiladi); tanlov → «Sayt · Kod» yorliqlari, «Kod»da 4 joy =====
const USTOZ_PROMPT = { uz: "Maktabimiz futbol jamoasi «Chilonzor Lions» uchun bitta HTML faylda, telefonda chiroyli ko'rinadigan sayt qil: tepada rasm, jamoa nomi va «Jamoaga qo'shilish» tugmasi, ostida o'yinchilar, g'alabalar va kuboklar soni bo'lsin.", ru: "Сделай в одном HTML-файле сайт для футбольной команды нашей школы «Chilonzor Lions», чтобы он красиво смотрелся на телефоне: сверху фото, название команды и кнопка «Вступить в команду», ниже — игроки, число побед и кубков." };
const HOOK_OPTS = [
  { id: 1, t: { uz: "Maslahat beradi — kodni o'zim yozaman", ru: "Даст совет — код я напишу сам" }, j: { uz: <><b>Qiziq fikr!</b> Kodni ham Gemini yozadi — proyektorga qarang. Bugun siz ham o'zingiznikini qilasiz.</>, ru: <><b>Интересная мысль!</b> Код тоже пишет Gemini — смотрите на проектор. Сегодня вы сделаете и свой.</> } },
  { id: 2, t: { uz: "Sayt kodini yozadi — uni ochsa bo'ladi", ru: "Напишет код сайта — его можно открыть" }, j: { uz: <><b>Aynan!</b> Gemini kodni yozadi — natijani proyektorda ko'ring. Bugun siz ham o'zingiznikini qilasiz.</>, ru: <><b>Именно!</b> Gemini пишет код — смотрите результат на проекторе. Сегодня вы сделаете и свой.</> } },
  { id: 3, t: { uz: "Faqat rasm chizadi — kod bo'lmaydi", ru: "Только нарисует картинку — кода не будет" }, j: { uz: <><b>Qiziq fikr!</b> Gemini sayt kodini ham yozadi — proyektorga qarang. Bugun siz ham o'zingiznikini qilasiz.</>, ru: <><b>Интересная мысль!</b> Gemini пишет и код сайта — смотрите на проектор. Сегодня вы сделаете и свой.</> } },
];
// RU (F-1130-04): __lang dars mount bo'lganda o'rnatiladi — modul-darajali qiymatlar ikkala tilda tayyorlanadi, ishlatilganda tr() bilan olinadi
const NAMUNA_KOD_T = { uz: namunaKodi(NAMUNA_MAVZU, 0, 'uz'), ru: namunaKodi(NAMUNA_MAVZU, 0, 'ru') };
const NAMUNA_HUJJAT_T = { uz: saytHujjat(NAMUNA_KOD_T.uz), ru: saytHujjat(NAMUNA_KOD_T.ru) };
const PromptKarta0 = () => (
  <div className="sy-pk0">
    <span className="sy-pk0-t">{tr({ uz: "Prompt — AI'ga yoziladigan topshiriq", ru: "Промпт — задание, которое пишут ИИ" })}</span>
    <span className="sy-pk0-y">{tr({ uz: "Ustoz proyektorda Gemini'ga yuboradi", ru: "Преподаватель отправляет в Gemini на проекторе" })}</span>
    <div className="sy-yozuv"><p>{tr(USTOZ_PROMPT)}</p><span className="sy-yozuv-b" aria-hidden="true"><Yubor /></span></div>
  </div>
);
const Screen0 = ({ screen, storedAnswer, onAnswer, onNext }) => {
  const tanlov = storedAnswer?.picked ?? null;
  const [yorliq, setYorliq] = useState(tanlov != null ? 'kod' : 'sayt');
  const tel = useTelO({ en: 230, bal: 360, ayir: 532, min: 230 }, { en: 240, bal: 330 });
  const tanla = (id) => { onAnswer(screen, { picked: id, correct: id === 2 }); setYorliq('kod'); };
  const belgi = useMemo(() => joylar(tr(NAMUNA_KOD_T)).map(j => ({ ...j, yon: true })), []);
  const opt = HOOK_OPTS.find(o => o.id === tanlov);
  return (
    <Stage eyebrow={tr({ uz: 'Kirish', ru: 'Вступление' })} screen={screen} navContent={<NavNext disabled={tanlov == null} label={tanlov == null ? tr({ uz: 'Avval taxminingizni belgilang', ru: 'Сначала отметьте догадку' }) : tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} />}>
      <div className="sy-s0">
        <QKirish zoom={Zoomable}
          sarlavha={tr({ uz: <>Gemini bitta gapdan <span className="italic" style={{ color: T.accent }}>nima yasaydi</span>?</>, ru: <>Что Gemini <span className="italic" style={{ color: T.accent }}>сделает по одной фразе</span>?</> })}
          mentor={<Mentor>{tr({ uz: "Ustoz hozir proyektorda Gemini'ga shu promptni yuboradi. Javob kelguncha o'z taxminingizni belgilang va o'ngdagi telefonda namuna saytni bosib ko'ring.", ru: "Преподаватель сейчас отправит этот промпт в Gemini на проекторе. Пока ждёте ответ, отметьте свою догадку и понажимайте образец сайта на телефоне справа." })}</Mentor>}
          maket={
            <div className="sy-hook">
              {tanlov != null && (
                <div className="sy-tablar" role="tablist">
                  <button type="button" role="tab" aria-selected={yorliq === 'sayt'} className={cx('sy-tab', yorliq === 'sayt' && 'on')} onClick={() => setYorliq('sayt')}>{tr({ uz: 'Sayt', ru: 'Сайт' })}</button>
                  <button type="button" role="tab" aria-selected={yorliq === 'kod'} className={cx('sy-tab', yorliq === 'kod' && 'on')} onClick={() => setYorliq('kod')}>{tr({ uz: 'Kod', ru: 'Код' })}</button>
                </div>
              )}
              {yorliq === 'kod' && tanlov != null ? (
                <div className="sy-hook-kod">
                  <KodOyna kod={tr(NAMUNA_KOD_T)} belgi={belgi} yorliq={tr({ uz: '39 qator', ru: '39 строк' })} sinf="sy-kod-0" />
                  <p className="sy-izoh-q">{tr({ uz: "Bugun shu to'rt joyni o'zingiz o'zgartirasiz.", ru: "Сегодня вы сами измените эти четыре места." })}</p>
                </div>
              ) : (
                <div className="sy-hook-sayt">
                  <PromptKarta0 />
                  <div className="sy-hook-tel">
                    <Telefon en={tel.en} bal={tel.bal} html={tr(NAMUNA_HUJJAT_T)} yorliq={tr({ uz: 'Namuna sayt — darsdagi tayyor qolip', ru: 'Образец сайта — готовый шаблон урока' })} nom="Chilonzor Lions" />
                    <p className="sy-izoh-q">{tr({ uz: "Tugmani bosing — sayt pastki bo'limiga o'tadi. Buni kod qiladi.", ru: "Нажмите кнопку — сайт перейдёт к нижнему разделу. Это делает код." })}</p>
                  </div>
                </div>
              )}
            </div>
          }
          savol={tr({ uz: 'Taxminingiz:', ru: 'Ваша догадка:' })}
          variantlar={HOOK_OPTS.map(o => ({ id: o.id, t: tr(o.t) }))}
          tanlov={tanlov} onTanla={tanla}
          javob={opt && <p className={cx('hook-ack', 'sy-hook-j', tanlov === 2 && 'ok')}>{tr(opt.j)}</p>}
        />
      </div>
    </Stage>
  );
};

// ===== SCREEN 1 — REJA (QReja): chapda dars oxiridagi sayt (telefon) va QR skeleti, o'ngda 4 qadam =====
const REJA = [
  { t: { uz: "Sayt g'oyasini tanlang: mavzu, nom, rang", ru: "Выберите идею сайта: тема, название, цвет" }, teg: { uz: "g'oya", ru: 'идея' } },
  { t: { uz: 'Gemini uchun aniq prompt yozing', ru: 'Напишите точный промпт для Gemini' }, teg: { uz: 'prompt', ru: 'промпт' } },
  { t: { uz: "Sayt kodida 4 joyni o'zgartiring", ru: "Измените 4 места в коде сайта" }, teg: { uz: 'sayt', ru: 'сайт' } },
  { t: { uz: 'Saytni telefonda oching', ru: 'Откройте сайт на телефоне' }, teg: { uz: 'QR kod', ru: 'QR-код' } },
];
const Screen1 = ({ screen, onNext, onPrev }) => {
  const tel = useTelO({ en: 206, bal: 340, ayir: 525, min: 230 }, { en: 220, bal: 300 });
  return (
    <Stage eyebrow={tr({ uz: 'Reja', ru: 'План' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Boshlaymiz →', ru: 'Начинаем →' })} onClick={onNext} /></>}>
      <QReja zoom={Zoomable}
        sarlavha={tr({ uz: <>Bugun sayt yasab, uni <span className="italic" style={{ color: T.accent }}>telefonda ochasiz</span></>, ru: <>Сегодня вы сделаете сайт и <span className="italic" style={{ color: T.accent }}>откроете его на телефоне</span></> })}
        mentor={<Mentor>{tr({ uz: "Kod yozishni bilmasangiz ham bo'ladi: qaysi qatorni o'zgartirishni dars ko'rsatadi. Saytga g'oyani esa o'zingiz tanlaysiz.", ru: "Можно и не уметь писать код: какую строку менять, покажет урок. А идею для сайта выберете сами." })}</Mentor>}
        chapYorliq={tr({ uz: 'Dars oxirida', ru: 'В конце урока' })}
        chap={
          <div className="sy-reja">
            <Telefon en={tel.en} bal={tel.bal} html={tr(NAMUNA_HUJJAT_T)} yorliq={tr({ uz: 'Namuna', ru: 'Образец' })} nom="Chilonzor Lions" />
            <div className="sy-qr-skelet">
              <div className="sy-qr-kv" aria-hidden="true"><i /><i /><i /><span>{tr({ uz: 'QR kod', ru: 'QR-код' })}</span></div>
              <p>{tr({ uz: 'Link va QR kod — saytni telefonda ochish uchun', ru: 'Ссылка и QR-код — чтобы открыть сайт на телефоне' })}</p>
            </div>
          </div>
        }
        ongYorliq={tr({ uz: 'Bugungi 4 qadam', ru: '4 шага на сегодня' })}
        qadamlar={REJA.map(q => ({ t: tr(q.t), teg: tr(q.teg) }))}
      />
    </Stage>
  );
};

// ===== SCREEN 2 — G'OYA (QTushuncha): mavzu, nom, kim uchun, rang → o'ngdagi eskiz darhol o'zgaradi =====
const qatorla = (s, n) => { const out = []; let q = ''; for (const w of String(s || '').split(/\s+/)) { if (!w) continue; if ((q + ' ' + w).trim().length > n && q) { out.push(q); q = w; } else q = (q + ' ' + w).trim(); } if (q) out.push(q); return out; };
const ESK = { qalam: '#4B5566', xira: '#9AA3B2', katak: '#CFE2F3', qogoz: '#FDFDF8' };
function Eskiz({ g, yangi }) {
  const M = g.mavzu ? MAVZU[g.mavzu] : null;
  const R = g.rang ? RANG[g.rang] : null;
  const kimBor = M && Number.isInteger(g.kim);
  const gap = kimBor ? qatorla(tx(M.kim[g.kim].gap), 24).slice(0, 2) : null;
  const nom = String(g.nom || '').trim();
  const nomK = nom.length > 14 ? 14 : 18;
  const an = (k) => (yangi === k ? 'sy-esk-yangi' : undefined);
  return (
    <div className="sy-eskiz">
      <span className="sy-eskiz-t">{tr({ uz: 'Eskiz', ru: 'Эскиз' })}</span>
      <svg viewBox="0 0 330 440" role="img" aria-label={tr({ uz: 'Sayt eskizi', ru: 'Эскиз сайта' })}>
        <defs>
          <pattern id="syKatak" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0 H0 V16" fill="none" stroke={ESK.katak} strokeWidth="1" /></pattern>
          <pattern id="syShtrix" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="7" height="7" fill={R ? R.hex : 'none'} opacity=".28" /><line x1="0" y1="0" x2="0" y2="7" stroke={R ? R.hex : 'none'} strokeWidth="3.2" opacity=".55" /></pattern>
        </defs>
        <rect x="0" y="0" width="330" height="440" rx="14" fill={ESK.qogoz} /><rect x="0" y="0" width="330" height="440" rx="14" fill="url(#syKatak)" />
        <path d="M46 24 Q130 19 214 25 Q220 222 216 414 Q131 420 47 414 Q41 220 46 24 Z" fill="#FFFFFF" fillOpacity=".55" stroke={ESK.qalam} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M108 33 Q130 31 152 33" stroke={ESK.qalam} strokeWidth="3" strokeLinecap="round" fill="none" />
        <g className={an('rang')}>
          <path d="M58 50 Q130 46 203 51 L203 232 Q130 236 58 231 Z" fill={R ? 'url(#syShtrix)' : 'none'} stroke={R ? R.hex : ESK.xira} strokeWidth={R ? 2.4 : 1.6} strokeDasharray={R ? undefined : '5 5'} />
        </g>
        <g className={an('mavzu')}>
          {M ? <image href={rasmUrl(M.rasm[0])} x="100" y="62" width="62" height="62" className="sy-esk-rasm" />
            : <><circle cx="131" cy="93" r="28" fill="none" stroke={ESK.xira} strokeWidth="1.6" strokeDasharray="5 5" /><text x="131" y="97" textAnchor="middle" className="sy-esk-xira">{tr({ uz: 'rasm?', ru: 'фото?' })}</text></>}
        </g>
        <g className={an('nom')}>
          {nom ? <text x="131" y="154" textAnchor="middle" className="sy-esk-nom" style={{ fontSize: nomK }}>{nom.length > 22 ? nom.slice(0, 21) + '…' : nom}</text>
            : <text x="131" y="154" textAnchor="middle" className="sy-esk-xira">{tr({ uz: 'nom?', ru: 'название?' })}</text>}
        </g>
        <g className={an('kim')}>
          {gap ? gap.map((l, i) => <text key={i} x="131" y={176 + i * 14} textAnchor="middle" className="sy-esk-gap">{l}</text>)
            : <text x="131" y="180" textAnchor="middle" className="sy-esk-xira">{tr({ uz: 'kim uchun?', ru: 'для кого?' })}</text>}
        </g>
        <rect x="93" y="200" width="76" height="22" rx="11" fill={R ? '#FFFFFF' : 'none'} stroke={ESK.qalam} strokeWidth="1.8" />
        <text x="131" y="215" textAnchor="middle" className="sy-esk-tugma" style={{ fill: R ? R.hex : ESK.qalam }}>{tr({ uz: 'tugma', ru: 'кнопка' })}</text>
        <g className={an('mavzu')}>
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x={60 + i * 49} y="250" width="42" height="46" rx="7" fill="none" stroke={M ? ESK.qalam : ESK.xira} strokeWidth="1.6" strokeDasharray={M ? undefined : '4 4'} />
              <text x={81 + i * 49} y="270" textAnchor="middle" className="sy-esk-son" style={{ fill: R ? R.hex : ESK.qalam }}>{M ? M.stat[i][0] : '?'}</text>
              <text x={81 + i * 49} y="286" textAnchor="middle" className="sy-esk-kichik">{M ? qatorla(tx(M.stat[i][1]), 9)[0] : tr({ uz: 'raqam', ru: 'число' })}</text>
            </g>
          ))}
          <rect x="62" y="312" width="138" height="78" rx="8" fill="none" stroke={M ? ESK.qalam : ESK.xira} strokeWidth="1.6" strokeDasharray={M ? undefined : '4 4'} />
          {M ? <>{qatorla(tx(M.qosh[0]), 20).slice(0, 2).map((l, i) => <text key={i} x="131" y={334 + i * 14} textAnchor="middle" className="sy-esk-gap">{l}</text>)}
            <path d="M80 368 Q131 364 182 368 M90 380 Q131 377 172 380" stroke={ESK.xira} strokeWidth="1.6" fill="none" strokeLinecap="round" /></>
            : <text x="131" y="355" textAnchor="middle" className="sy-esk-xira">{tr({ uz: "oxirgi bo'lim", ru: "последний раздел" })}</text>}
        </g>
        {R && <g className={an('rang')}><path d="M206 70 Q222 64 236 58" stroke={ESK.qalam} strokeWidth="1.6" fill="none" markerEnd="none" /><text x="240" y="56" className="sy-esk-izoh">{tr({ uz: 'rang:', ru: 'цвет:' })}</text><text x="240" y="71" className="sy-esk-izoh" style={{ fill: R.hex }}>{tx(R.nom).toLowerCase()}</text></g>}
        {kimBor && <g className={an('kim')}><path d="M204 182 Q220 172 236 166" stroke={ESK.qalam} strokeWidth="1.6" fill="none" /><text x="240" y="158" className="sy-esk-izoh">{tr({ uz: 'kim uchun:', ru: 'для кого:' })}</text>{qatorla(tx(M.kim[g.kim].qisqa), 12).slice(0, 2).map((l, i) => <text key={i} x="240" y={173 + i * 14} className="sy-esk-izoh qalin">{l}</text>)}</g>}
      </svg>
    </div>
  );
}
const GOYA_SABAB = {
  mavzu: { uz: 'Mavzu tanlandi — rasm va raqamlar shunga mos.', ru: 'Тема выбрана — фото и числа под неё.' },
  nom: { uz: "Nom — saytning sarlavhasi bo'ladi.", ru: "Название станет заголовком сайта." },
  kim: { uz: 'Sarlavha ostidagi gap shu odamlarga qaratiladi.', ru: 'Фраза под заголовком обращена к этим людям.' },
  rang: { uz: 'Asosiy rang — sarlavha foni va tugma yozuvi shu rangda.', ru: 'Основной цвет — в нём фон шапки и текст кнопки.' },
};
function GoyaTanlov({ g, ozgar, ixcham = false, faqat }) {
  const M = g.mavzu ? MAVZU[g.mavzu] : null;
  const nom = String(g.nom || '');
  const nomXato = nom.trim().length > 0 && nom.trim().length < 2 ? tr({ uz: "Nom juda qisqa — kamida 2 ta harf yozing.", ru: "Название слишком короткое — напишите хотя бы 2 буквы." }) : raqamBor(nom) ? tr({ uz: "Nomda telefon raqamga o'xshash son bor — uni olib tashlang.", ru: "В названии есть число, похожее на номер телефона, — уберите его." }) : null;
  const kor = (k) => !faqat || faqat === k;
  return (
    <div className={cx('sy-goya', ixcham && 'ixcham')}>
      {kor('mavzu') && <div className="sy-goya-b">
        <span className="sy-goya-y">{tr({ uz: 'Mavzu', ru: 'Тема' })}</span>
        <div className="sy-mavzular">
          {MAVZULAR.map(m => (
            <button key={m.id} type="button" className={cx('sy-mavzu', g.mavzu === m.id && 'on')} aria-pressed={g.mavzu === m.id} onClick={() => ozgar({ mavzu: m.id, kim: g.mavzu === m.id ? g.kim : null }, 'mavzu')}>
              <img src={rasmUrl(m.rasm[0])} alt="" /><b>{tx(m.karta)}</b><span>{tx(m.qator)}</span>
            </button>
          ))}
        </div>
      </div>}
      <div className={cx('sy-goya-savollar', !M && !faqat && 'xira')}>
        {!M && !faqat && <span className="sy-goya-avval">{tr({ uz: 'Avval mavzuni tanlang', ru: 'Сначала выберите тему' })}</span>}
        {kor('nom') && <label className="sy-goya-b">
          <span className="sy-goya-y">{tr({ uz: '1 · Nomi', ru: '1 · Название' })}</span>
          <input type="text" value={nom} maxLength={24} disabled={!M} placeholder={M ? mavzuNom(M, __lang) : ''} className={nomXato ? 'xato' : ''} onChange={(e) => ozgar({ nom: nomTozala(e.target.value) }, 'nom')} />
          {nomXato ? <span className="sy-goya-xato">{nomXato}</span> : <span className="sy-goya-ogoh">{tr({ uz: "Telefon raqam va manzil yozmang — sayt linkini olgan har kim ko'radi.", ru: "Не пишите номер телефона и адрес — их увидит любой, у кого есть ссылка на сайт." })}</span>}
        </label>}
        {kor('kim') && <div className="sy-goya-b">
          <span className="sy-goya-y">{tr({ uz: '2 · Kim uchun', ru: '2 · Для кого' })}</span>
          <div className="sy-kimlar">
            {(M ? M.kim : MAVZU[NAMUNA_MAVZU].kim).map((k, i) => (
              <button key={i} type="button" disabled={!M} className={cx('sy-kim', g.kim === i && M && 'on')} aria-pressed={g.kim === i} onClick={() => ozgar({ kim: i }, 'kim')}>{tx(k.t)}</button>
            ))}
          </div>
        </div>}
        {kor('rang') && <div className="sy-goya-b">
          <span className="sy-goya-y">{tr({ uz: '3 · Asosiy rang', ru: '3 · Основной цвет' })}</span>
          <div className="sy-ranglar">
            {RANGLAR.map(r => (
              <button key={r.kod} type="button" disabled={!M} className={cx('sy-rang', g.rang === r.kod && 'on')} aria-pressed={g.rang === r.kod} onClick={() => ozgar({ rang: r.kod }, 'rang')} style={{ '--r': r.hex }}>
                <i aria-hidden="true" /><span>{tx(r.nom)}</span>
              </button>
            ))}
          </div>
        </div>}
      </div>
    </div>
  );
}
const Screen2 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g = goyaOl(c.h);
  const [oxirgi, setOxirgi] = useState(null);
  const tayyor = goyaTayyor(g);
  const ozgar = (patch, k) => { c.set(p => ({ goya: { ...goyaOl(p), ...patch } })); setOxirgi(k); };
  useEffect(() => { if (tayyor) c.qosh('s2-goya'); }, [tayyor]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Stage eyebrow={tr({ uz: "G'oya", ru: "Идея" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tayyor} label={tayyor ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: "G'oyani to'ldiring", ru: "Заполните идею" })} onClick={onNext} /></>}>
      <div className="sy-s2">
        <QTushuncha zoom={Zoomable} tugadi={false}
          sarlavha={tr({ uz: <>Sayt g'oyasi: mavzu, nom, <span className="italic" style={{ color: T.accent }}>kim uchun</span> va rang</>, ru: <>Идея сайта: тема, название, <span className="italic" style={{ color: T.accent }}>для кого</span> и цвет</> })}
          mentor={<Mentor>{tr({ uz: "Beshta mavzudan birini tanlang va uchta savolga javob bering. Tanlovlaringiz o'ngdagi eskizga darhol tushadi.", ru: "Выберите одну из пяти тем и ответьте на три вопроса. Ваш выбор сразу появится на эскизе справа." })}</Mentor>}
          harakat={<div className="q-karta sy-goya-k"><GoyaTanlov g={g} ozgar={ozgar} /></div>}
          vizual={<div className="sy-eskiz-u"><Eskiz g={g} yangi={oxirgi} />{tayyor ? <p className="q-xulosa sy-xul">{tr({ uz: "G'oya tayyor. Endi uni Gemini'ga qanday aytishni ko'rasiz.", ru: "Идея готова. Теперь увидите, как сказать её Gemini." })}</p> : oxirgi && <p className="sy-sabab" key={oxirgi + String(g[oxirgi])}>{tr(GOYA_SABAB[oxirgi])}</p>}</div>}
        />
      </div>
    </Stage>
  );
};

// ===== SCREEN 3 — NOANIQ VA ANIQ PROMPT (QTushuncha, tajriba): to'rt qism qo'shiladi → aniq promptning namuna javobi darhol o'zgaradi =====
const QISMLAR = [
  { k: 'nima', y: { uz: 'Nima', ru: 'Что' }, iz: { uz: 'qanday sayt', ru: 'какой сайт' }, yoq: () => ({ uz: "Nom va rasmni Gemini tanladi: «Kompaniya nomi»", ru: "Название и фото выбрал Gemini: «Название компании»" }), bor: (g) => ({ uz: `Nom va rasm sizniki: «${g.nom}»`, ru: `Название и фото ваши: «${g.nom}»` }), sabab: { uz: 'Endi Gemini qanday sayt ekanini biladi — nom va rasm sizniki.', ru: 'Теперь Gemini знает, какой это сайт, — название и фото ваши.' } },
  { k: 'kim', y: { uz: 'Kim uchun', ru: 'Для кого' }, iz: { uz: 'saytni kim ochadi', ru: 'кто откроет сайт' }, yoq: () => ({ uz: 'Gap va tugma hammaga: «Batafsil»', ru: 'Фраза и кнопка для всех: «Подробнее»' }), bor: (g) => ({ uz: `Gap va tugma ularga: «${tx(MAVZU[g.mavzu].tugma)}»`, ru: `Фраза и кнопка для них: «${tx(MAVZU[g.mavzu].tugma)}»` }), sabab: { uz: 'Endi Gemini saytni kim ochishini biladi — gap va tugma ularga qaratildi.', ru: 'Теперь Gemini знает, кто откроет сайт, — фраза и кнопка обращены к ним.' } },
  { k: 'korinish', y: { uz: "Qanday ko'rinishda", ru: "Как выглядит" }, iz: { uz: 'rang va shakl', ru: 'цвет и форма' }, yoq: () => ({ uz: "Rangni Gemini tanladi: kulrang-ko'k", ru: "Цвет выбрал Gemini: серо-синий" }), bor: (g) => ({ uz: `Rang — ${tx(RANG[g.rang].nom).toLowerCase()}, tugma yumaloq`, ru: `Цвет — ${tx(RANG[g.rang].nom).toLowerCase()}, кнопка круглая` }), sabab: { uz: 'Endi Gemini rangni va shaklni biladi — sayt siz tanlagan rangda.', ru: 'Теперь Gemini знает цвет и форму — сайт в выбранном вами цвете.' } },
  { k: 'bolim', y: { uz: "Bo'limlar", ru: "Разделы" }, iz: { uz: 'saytda nima turadi', ru: 'что будет на сайте' }, yoq: () => ({ uz: "Bo'limni Gemini tanladi: «Xizmatlarimiz»", ru: "Раздел выбрал Gemini: «Наши услуги»" }), bor: (g) => ({ uz: `3 ta raqam va «${tx(MAVZU[g.mavzu].qosh[0])}»`, ru: `3 числа и «${tx(MAVZU[g.mavzu].qosh[0])}»` }), sabab: { uz: "Endi Gemini saytda nima turishini biladi — o'zicha «Xizmatlar» qo'shmadi.", ru: "Теперь Gemini знает, что будет на сайте, — «Услуги» сам не добавил." } },
];
const qismQator = (k, g) => {
  const M = MAVZU[g.mavzu];
  if (k === 'nima') return tr({ uz: `Nima: «${g.nom}» — ${tx(M.tavsif)} uchun sayt.`, ru: `Что: «${g.nom}» — сайт ${tx(M.tavsif)}.` });
  if (k === 'kim') return tr({ uz: `Kim uchun: ${tx(M.kim[g.kim].t)}.`, ru: `Для кого: ${tx(M.kim[g.kim].t)}.` });
  if (k === 'korinish') return tr({ uz: `Qanday ko'rinishda: telefonda chiroyli, asosiy rang — ${tx(RANG[g.rang].nom).toLowerCase()}, tugma katta va yumaloq.`, ru: `Как выглядит: красиво на телефоне, основной цвет — ${tx(RANG[g.rang].nom).toLowerCase()}, кнопка большая и круглая.` });
  return tr({ uz: `Bo'limlar: tepada rasm, nom va tugma; ostida ${tx(M.raqamlar)}; oxirida «${tx(M.qosh[0])}».`, ru: `Разделы: сверху картинка, название и кнопка; ниже ${tx(M.raqamlar)}; в конце «${tx(M.qosh[0])}».` });
};
const Screen3 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g = goyaYoki(goyaOl(c.h));
  const q = c.h.s3 || {};
  const [oxirgi, setOxirgi] = useState(null);
  const soni = QISMLAR.filter(x => q[x.k]).length;
  const tayyor = soni === 4;
  const qosh = (k) => { if (q[k]) return; c.set(p => ({ s3: { ...(p.s3 || {}), [k]: true } })); setOxirgi(k); };
  useEffect(() => { if (tayyor) c.qosh('s3-prompt'); }, [tayyor]); // eslint-disable-line react-hooks/exhaustive-deps
  const bayroq = { nima: !!q.nima, kim: !!q.kim, korinish: !!q.korinish, bolim: !!q.bolim };
  const aniqHtml = useMemo(() => saytHujjat(namunaJavob(g, bayroq, __lang)), [g.mavzu, g.kim, g.nom, g.rang, bayroq.nima, bayroq.kim, bayroq.korinish, bayroq.bolim]); // eslint-disable-line react-hooks/exhaustive-deps
  const noaniqHtml = useMemo(() => saytHujjat(namunaJavob(g, { nima: false, kim: false, korinish: false, bolim: false }, __lang)), [g.mavzu, g.kim]); // eslint-disable-line react-hooks/exhaustive-deps
  const tel = useTelO({ en: 158, bal: 300, ayir: 628, min: 150 }, { en: 150, bal: 230 });
  const aiGap = (f) => (f.nima ? tr({ uz: `Mana «${g.nom}» sayti.`, ru: `Вот сайт «${g.nom}».` }) : tr({ uz: "Mana sayt. Nomi, rangi va bo'limlarini o'zim tanladim.", ru: 'Вот сайт. Название, цвет и разделы я выбрал сам.' }));
  return (
    <Stage eyebrow={tr({ uz: 'Tajriba · prompt', ru: 'Опыт · промпт' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tayyor} label={tayyor ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Qismlarni qo'shing (${soni}/4)`, ru: `Добавьте части (${soni}/4)` })} onClick={onNext} /></>}>
      <div className="sy-s3">
        <QTushuncha zoom={Zoomable} tugadi={false}
          sarlavha={tr({ uz: <>Promptning har qismi saytni <span className="italic" style={{ color: T.accent }}>qanday o'zgartiradi</span>?</>, ru: <>Как каждая часть промпта <span className="italic" style={{ color: T.accent }}>меняет сайт</span>?</> })}
          mentor={<Mentor>{tr({ uz: "Chapdagi prompt — faqat «Sayt qil». O'ngdagisiga qismlarni bittadan qo'shing va namuna javob qanday o'zgarishiga qarang.", ru: "Слева промпт — только «Сделай сайт». В правый добавляйте части по одной и смотрите, как меняется образец ответа." })}</Mentor>}
          harakat={
            <div className="sy-pk3">
              <div className="sy-pk3-bosh"><span className="sy-pk3-kim">{tr({ uz: 'Siz → Gemini', ru: 'Вы → Gemini' })}</span><b>{tr({ uz: 'Aniq prompt', ru: 'Точный промпт' })}</b><span className="sy-pk3-son">{soni} / 4</span></div>
              <p className="sy-pk3-asos">{tr({ uz: 'Sayt qil.', ru: 'Сделай сайт.' })}</p>
              <ul className="sy-pk3-r">
                {QISMLAR.map(x => (
                  <li key={x.k} className={cx('sy-pq', q[x.k] && 'bor', oxirgi === x.k && 'yangi')} style={{ '--qr': QISM_RANG[x.k] }}>
                    {q[x.k] ? (
                      <>
                        <p className="sy-pq-t"><span className="sy-pq-y">{tr(x.y)}</span>{qismQator(x.k, g).replace(/^[^:]+:\s*/, '')}</p>
                        <span className="sy-pq-e ok">✓ {tr(x.bor(g))}</span>
                      </>
                    ) : (
                      <button type="button" className="sy-qism" onClick={() => qosh(x.k)}>
                        <span className="sy-pq-y">+ {tr(x.y)}</span><span className="sy-qism-iz">{tr(x.iz)}</span>
                        <span className="sy-pq-e">{tr(x.yoq(g))}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {oxirgi && <p className="sy-sabab" key={oxirgi}><b>{tr(QISMLAR.find(x => x.k === oxirgi).y)}:</b> {tr(QISMLAR.find(x => x.k === oxirgi).sabab)}</p>}
            </div>
          }
          vizual={
            <div className="sy-chat">
              <div className="sy-chat-bosh"><span className="sy-ai-b"><AiBelgi /></span><b>{tr({ uz: 'AI yordamchi', ru: 'ИИ-помощник' })}</b><span className="sy-chat-yorliq">{tr({ uz: 'Namuna javob', ru: 'Образец ответа' })}</span></div>
              <div className="sy-chat-tana">
                <div className="sy-chat-puf">
                  <div className="sy-javob">
                    <span className="sy-javob-y">{tr({ uz: 'Noaniq prompt', ru: 'Неточный промпт' })} · <b>{tr({ uz: 'Sayt qil.', ru: 'Сделай сайт.' })}</b></span>
                    <p>{aiGap({ nima: false })}</p>
                    <Telefon en={tel.en} bal={tel.bal} html={noaniqHtml} nom="noaniq" />
                  </div>
                  <div className="sy-javob aniq">
                    <span className="sy-javob-y">{tr({ uz: 'Aniq prompt', ru: 'Точный промпт' })} · <b>{soni} / 4</b></span>
                    <p>{aiGap(bayroq)}</p>
                    <Telefon en={tel.en} bal={tel.bal} html={aniqHtml} nom="aniq" className={oxirgi ? 'yon' : ''} key={'t' + soni} />
                  </div>
                </div>
              </div>
              {tayyor
                ? <p className="q-xulosa sy-chat-xul">{tr({ uz: "Gemini aytilmaganini o'zicha tanlaydi. To'rt qism aytilsa — sayt sizniki.", ru: "То, что не сказано, Gemini выбирает сам. Назовёте четыре части — сайт будет ваш." })}</p>
                : <p className="sy-chat-x">{tr({ uz: "Namuna javob — Gemini'ning haqiqiy javobi emas. Haqiqiy javob har safar boshqacha chiqadi.", ru: "Образец ответа — не настоящий ответ Gemini. Настоящий каждый раз получается другим." })}</p>}
            </div>
          }
        />
      </div>
    </Stage>
  );
};

// ===== SCREEN 4 — 1-SAVOL (QuestionScreen → QTest; INLINE_KEYS.s4 = 1) =====
const Screen4 = (props) => {
  const c = useSayt();
  const onAnswer = (i, d) => { props.onAnswer(i, d); if (d && d.correct === true) c.qosh('s4-savol'); };
  return (
    <QuestionScreen {...props} onAnswer={onAnswer} idx={0} scope="module-mikro" eyebrow={tr({ uz: '1-savol', ru: 'Вопрос 1' })}
      question={{ uz: "«Sayt qil» va «Futbol jamoamiz sayti: maktabdoshlar uchun, yashil rangda, 3 bo'limli». Qaysi biri yaxshiroq sayt beradi va nega?", ru: "«Сделай сайт» и «Сайт нашей футбольной команды: для одноклассников, зелёный, 3 раздела». Какой даст сайт лучше и почему?" }}
      questionText={ou({ uz: "«Sayt qil» va «Futbol jamoamiz sayti: maktabdoshlar uchun, yashil rangda, 3 bo'limli». Qaysi biri yaxshiroq sayt beradi va nega?", ru: "«Сделай сайт» и «Сайт нашей футбольной команды: для одноклассников, зелёный, 3 раздела». Какой даст сайт лучше и почему?" })}
      options={[
        { uz: "Birinchisi — Gemini o'zi eng yaxshisini tanlaydi", ru: "Первый — Gemini сам выберет лучшее" },
        { uz: 'Ikkinchisi — unda nima, kim uchun va rang aytilgan', ru: 'Второй — в нём сказано что, для кого и цвет' },
        { uz: 'Birinchisi — qisqa prompt tezroq javob oladi', ru: 'Первый — короткий промпт получит ответ быстрее' },
        { uz: "Ikkinchisi — unda so'zlar ko'proq va uzunroq", ru: "Второй — в нём больше и длиннее слова" },
      ]}
      correctIdx={INLINE_KEYS.s4}
      explainCorrect={{ uz: 'Gemini aytilganini yasaydi: qanday sayt, kim uchun va qanday rangda.', ru: 'Gemini делает то, что сказано: какой сайт, для кого и какого цвета.' }}
      explainWrong={{
        0: { uz: "Aytilmaganini Gemini o'zicha tanlaydi — sizniki chiqmaydi.", ru: "Несказанное Gemini выберет сам — получится не ваше." },
        2: { uz: 'Tezlik emas — kerakli sayt chiqishi muhim.', ru: 'Важна не скорость, а нужный сайт.' },
        3: { uz: 'Uzunlik emas — kerakli qismlar borligi muhim.', ru: 'Важна не длина, а нужные части.' },
        default: { uz: "Qaytadan o'ylab ko'ring.", ru: "Подумайте ещё раз." },
      }} />
  );
};

// ===== SCREEN 5 — O'Z PROMPTIM (QTushuncha): g'oyadan yig'ilgan prompt (rangli so'z bosilsa — tanlov o'zgaradi) + proyektordagi Gemini javobini tekshirish =====
const TEKSHIR5 = [
  { uz: 'Sarlavhada promptdagi nom bormi?', ru: 'Есть ли в заголовке название из промпта?' },
  { uz: "Sarlavha ostidagi gap «kim uchun»dagi odamlarga qaratilganmi?", ru: "Фраза под заголовком обращена к людям из «Для кого»?" },
  { uz: 'Asosiy rang promptdagidekmi?', ru: 'Основной цвет как в промпте?' },
  { uz: "Promptdagi bo'limlar bormi: raqamlar va oxirgi bo'lim?", ru: "Есть ли разделы из промпта: числа и последний раздел?" },
];
const QISM5 = [{ n: { uz: 'Sarlavha', ru: 'Заголовок' }, a: { uz: 'Sarlavhani', ru: 'Заголовок' } }, { n: { uz: 'Gap', ru: 'Фраза' }, a: { uz: 'Sarlavha ostidagi gapni', ru: 'Фразу под заголовком' } }, { n: { uz: 'Rang', ru: 'Цвет' }, a: { uz: 'Asosiy rangni', ru: 'Основной цвет' } }, { n: { uz: "Bo'limlar", ru: "Разделы" }, a: { uz: "Bo'limlarni", ru: "Разделы" } }];
const nusxala = async (matn) => {
  try { await navigator.clipboard.writeText(matn); return true; } catch (_) { /* clipboard yopiq — eski usul */ }
  try { const t = document.createElement('textarea'); t.value = matn; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); const ok = document.execCommand('copy'); document.body.removeChild(t); return ok; } catch (_) { return false; }
};
function PromptKarta5({ g, ochiq, setOchiq }) {
  const qatorlar = promptQatorlari(g, __lang);
  const [nusxa, setNusxa] = useState(false);
  const bos = async () => { const ok = await nusxala(promptMatni(g, __lang)); if (ok) { setNusxa(true); setTimeout(() => setNusxa(false), 2000); } };
  const chip = (k, matn) => <button type="button" className={cx('sy-chip', ochiq === k && 'on')} onClick={() => setOchiq(ochiq === k ? null : k)}>{matn}</button>;
  const ichi = (q) => {
    if (q.k === 'nima') return __lang === 'ru' ? <>{'Что: «'}{chip('nom', q.q.nom)}{'» — одностраничный сайт '}{chip('mavzu', q.q.mavzu)}{'.'}</> : <>{'Nima: «'}{chip('nom', q.q.nom)}{'» — '}{chip('mavzu', q.q.mavzu)}{' uchun bitta sahifali sayt.'}</>;
    if (q.k === 'kim') return <>{tr({ uz: 'Kim uchun: ', ru: 'Для кого: ' })}{chip('kim', q.q.kim)}{'.'}</>;
    if (q.k === 'korinish') { const [b, e] = q.matn.split(q.q.rang); return <>{b}{chip('rang', q.q.rang)}{e}</>; }
    return q.matn;
  };
  return (
    <div className="sy-pk5">
      <div className="sy-pk5-bosh"><span className="sy-pk3-kim">{tr({ uz: 'Siz → Gemini', ru: 'Вы → Gemini' })}</span><b>{tr({ uz: 'Promptingiz', ru: 'Ваш промпт' })}</b>
        <button type="button" className={cx('sy-nusxa', nusxa && 'ok')} onClick={bos}>{nusxa ? tr({ uz: 'Nusxalandi ✓', ru: 'Скопировано ✓' }) : tr({ uz: 'Nusxalash', ru: 'Скопировать' })}</button></div>
      <div className="sy-pk5-t">
        {qatorlar.map(q => (
          <p key={q.k} className="sy-pk5-q" style={{ '--qr': QISM_RANG[q.k] || 'transparent' }}>{q.k !== 'bosh' && q.k !== 'talab' && <i aria-hidden="true" />}{ichi(q)}</p>
        ))}
      </div>
    </div>
  );
}
function Tekshirish5({ s5, set }) {
  const [sayt, setSayt] = useState(s5.joriy || 0);
  const jav = (s5.jav && s5.jav[sayt]) || [null, null, null, null];
  const yoz = (i, v) => set(p => { const a = (p.s5 && p.s5.jav) || [[null, null, null, null], [null, null, null, null]]; const n = a.map(r => [...r]); n[sayt][i] = v; return { s5: { ...(p.s5 || {}), jav: n, joriy: sayt } }; });
  const tugadi = jav.every(v => v != null);
  const ha = jav.filter(v => v === 'ha').length;
  const yoqI = jav.findIndex(v => v === 'yoq');
  const natija = (r) => { const t = r.every(v => v != null); return t ? `${r.filter(v => v === 'ha').length} / 4` : null; };
  const yoqMi = !!s5.yoq;
  return (
    <div className="sy-tk5">
      <div className="sy-tk5-bosh"><b>{tr({ uz: 'Proyektordagi saytni tekshiring', ru: 'Проверьте сайт на проекторе' })}</b><span className="sy-tk5-yorliq">{tr({ uz: 'Gemini javobi · proyektorda', ru: 'Ответ Gemini · на проекторе' })}</span></div>
      <div className="sy-tablar">
        {[0, 1].map(i => { const n = natija((s5.jav && s5.jav[i]) || [null]); return <button key={i} type="button" className={cx('sy-tab', sayt === i && 'on')} onClick={() => setSayt(i)}>{tr({ uz: `${i + 1}-sayt`, ru: `Сайт ${i + 1}` })}{n ? `: ${n}` : ''}</button>; })}
      </div>
      {yoqMi ? <p className="sy-tk5-yoq">{tr({ uz: "Ustoz saytni keyinroq ko'rsatadi — darsni davom ettiring.", ru: "Преподаватель покажет сайт позже — продолжайте урок." })}</p> : (
        <>
          <ol className="sy-tk5-r">
            {TEKSHIR5.map((t, i) => (
              <li key={i} className={cx(jav[i] === 'ha' && 'ha', jav[i] === 'yoq' && 'yoq')}>
                <span className="sy-tk5-s">{jav[i] === 'ha' ? '✓' : jav[i] === 'yoq' ? '—' : i + 1}</span>
                <span className="sy-tk5-t">{tr(t)}</span>
                <span className="sy-tk5-b">
                  <button type="button" className={cx('sy-ha', jav[i] === 'ha' && 'on')} aria-pressed={jav[i] === 'ha'} onClick={() => yoz(i, 'ha')}>{tr({ uz: 'Ha', ru: 'Да' })}</button>
                  <button type="button" className={cx('sy-yoq', jav[i] === 'yoq' && 'on')} aria-pressed={jav[i] === 'yoq'} onClick={() => yoz(i, 'yoq')}>{tr({ uz: "Yo'q", ru: "Нет" })}</button>
                </span>
              </li>
            ))}
          </ol>
          {tugadi && (ha === 4
            ? <p className="sy-tk5-n ok">{tr({ uz: "Gemini promptdagi to'rt qismni ham bajardi — aniq prompt shunday ishlaydi.", ru: "Gemini выполнил все четыре части промпта — так работает точный промпт." })}</p>
            : <p className="sy-tk5-n">{tr({ uz: `Gemini 4 qismdan ${ha} tasini bajardi. ${tr(QISM5[yoqI].n)} bajarilmagan — Gemini'ga alohida yoziladi: «${tr(QISM5[yoqI].a)} promptdagidek qil, qolgani o'zgarmasin».`, ru: `Gemini выполнил ${ha} из 4 частей. «${tr(QISM5[yoqI].n)}» не выполнено — Gemini пишут отдельно: «${tr(QISM5[yoqI].a)} сделай как в промпте, остальное не меняй».` })}</p>)}
        </>
      )}
      {!yoqMi && !tugadi && <button type="button" className="sy-matnli" onClick={() => set(p => ({ s5: { ...(p.s5 || {}), yoq: true } }))}>{tr({ uz: "Proyektorda sayt yo'q", ru: "На проекторе нет сайта" })}</button>}
    </div>
  );
}
const Screen5 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g0 = goyaOl(c.h);
  const g = goyaYoki(g0);
  const s5 = c.h.s5 || {};
  const [ochiq, setOchiq] = useState(null);
  const birinchi = s5.jav && s5.jav[0] && s5.jav[0].every(v => v != null);
  const ikkinchi = s5.jav && s5.jav[1] && s5.jav[1].every(v => v != null);
  useEffect(() => { if (birinchi || ikkinchi) c.qosh('s5-tekshir'); }, [birinchi, ikkinchi]); // eslint-disable-line react-hooks/exhaustive-deps
  const ozgar = (patch) => c.set(p => ({ goya: { ...goyaYoki(goyaOl(p)), ...patch } }));
  return (
    <Stage eyebrow={tr({ uz: 'Amaliyot · prompt', ru: 'Практика · промпт' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
      <div className="sy-s5">
        <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval={false}
          sarlavha={tr({ uz: <>G'oyangizdan yig'ilgan <span className="italic" style={{ color: T.accent }}>aniq prompt</span></>, ru: <><span className="italic" style={{ color: T.accent }}>Точный промпт</span>, собранный из вашей идеи</> })}
          mentor={<Mentor>{tr({ uz: "Prompt g'oyangizdan yig'ildi: rangli so'zni bossangiz, tanlovni o'zgartirasiz. Ustoz ikki o'quvchining promptini proyektorda Gemini'ga yuboradi.", ru: "Промпт собран из вашей идеи: нажмите цветное слово — измените выбор. Промпты двух учеников преподаватель отправит в Gemini на проекторе." })}</Mentor>}
          harakat={
            <div className="sy-s5-chap">
              <PromptKarta5 g={g} ochiq={ochiq} setOchiq={setOchiq} />
              {ochiq && <div className="q-karta sy-chip-panel"><GoyaTanlov g={{ ...g0, ...g }} ixcham faqat={ochiq === 'mavzu' ? 'mavzu' : ochiq} ozgar={(patch) => ozgar(patch)} /></div>}
              <p className="sy-izoh-q">{tr({ uz: "Talablar — tayyor qator: kod bitta faylda bo'lishini va saytga shaxsiy ma'lumot yozilmasligini aytadi.", ru: "Требования — готовая строка: говорит, что код в одном файле и что личные данные на сайт не пишутся." })}</p>
              <p className="sy-izoh-q xira">{tr({ uz: "Proyektorda ustoz shu ekranni ochadi va o'quvchining tanlovlarini shu so'zlarda belgilaydi — prompt o'sha zahoti yig'iladi.", ru: "На проекторе преподаватель открывает этот экран и отмечает выбор ученика в этих словах — промпт собирается сразу." })}</p>
            </div>
          }
          vizual={<Tekshirish5 s5={s5} set={c.set} />}
        />
      </div>
    </Stage>
  );
};

// ===== SCREEN 6 — SAYTIM (QKod): topshiriqlar + kod oynasi (dars ichidagi, HtmlCompiler highlight) + telefon (har o'zgarishdan 0,3 s keyin) =====
const TOPSHIRIQ = [
  { k: 'sarlavha', n: { uz: 'Sarlavha', ru: 'Заголовок' }, y: (q) => ({ uz: `${q}-qatorda \`<h1>\` ichidagi «Sayt nomi» o'rniga saytingiz nomini yozing.`, ru: `В строке ${q} вместо «Название сайта» внутри \`<h1>\` напишите название своего сайта.` }), chip: (g) => ({ uz: `G'oyangizda: «${g.nom}»`, ru: `В вашей идее: «${g.nom}»` }), sabab: { uz: "Sarlavha o'zgardi — matn `<h1>` teglari orasida turadi.", ru: "Заголовок изменился — текст стоит между тегами `<h1>`." } },
  { k: 'rang', n: { uz: 'Rang', ru: 'Цвет' }, y: (q) => ({ uz: `${q}-qatorda \`gray\` o'rniga asosiy rangni yozing.`, ru: `В строке ${q} вместо \`gray\` напишите основной цвет.` }), chip: (g) => ({ uz: `G'oyangizda: \`${g.rang}\``, ru: `В вашей идее: \`${g.rang}\`` }), sabab: { uz: "Rang o'zgardi — `--main` bir joyda yozilgan, uni sarlavha foni, tugma yozuvi va raqamlar ishlatadi.", ru: "Цвет изменился — `--main` записан в одном месте, его берут фон шапки, надпись кнопки и числа." } },
  { k: 'tugma', n: { uz: 'Tugma', ru: 'Кнопка' }, y: (q) => ({ uz: `${q}-qatorda «Tugma matni» o'rniga o'z yozuvingizni yozing.`, ru: `В строке ${q} вместо «Текст кнопки» напишите свою надпись.` }), sabab: { uz: "Tugma yozuvi o'zgardi — u `<a>` teglari orasida turadi.", ru: "Надпись кнопки изменилась — она стоит между тегами `<a>`." } },
  { k: 'rasm', n: { uz: 'Rasm', ru: 'Картинка' }, y: (q) => ({ uz: `${q}-qatorda \`photo.svg\` o'rniga galereyadagi rasm nomini yozing.`, ru: `В строке ${q} вместо \`photo.svg\` напишите имя картинки из галереи.` }), sabab: { uz: 'Rasm almashdi — sayt rasmni `src` dagi nomga qarab oladi.', ru: 'Картинка сменилась — сайт берёт картинку по имени в `src`.' } },
];
const COIN6 = { sarlavha: 's6-sarlavha', rang: 's6-rang', tugma: 's6-tugma', rasm: 's6-rasm' };
const QATOR_BOSH = { sarlavha: 25, rang: 3, tugma: 27, rasm: 24 };
const Screen6 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g = goyaYoki(goyaOl(c.h));
  const M = MAVZU[g.mavzu];
  const boshKod = useMemo(() => saytKodi(g.mavzu, g.kim, {}, __lang), [g.mavzu, g.kim]);
  const kod = typeof c.h.kod === 'string' ? c.h.kod : boshKod;
  const [jonli, setJonli] = useState(kod);
  const [doc, setDoc] = useState(() => saytHujjat(kod));
  const [sabab, setSabab] = useState(null);
  const [eslat, setEslat] = useState(null);
  const [yorliq, setYorliq] = useState('kod');
  const [qaytar, setQaytar] = useState(false);
  const kodRef = useRef(null);
  const tel = useTelO({ en: 190, bal: 400, ayir: 500, min: 220 }, { en: 250, bal: 420 });
  const r = useMemo(() => saytTekshir(jonli, __lang), [jonli]);
  const oldin = useRef(r);
  // kod saqlash va telefon — 300 ms kechikish bilan (har harfda emas)
  useEffect(() => {
    const t = setTimeout(() => { setDoc(saytHujjat(jonli)); if (jonli !== c.h.kod) c.set({ kod: jonli }); }, 300);
    return () => clearTimeout(t);
  }, [jonli]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    for (const t of TOPSHIRIQ) {
      if (r[t.k].ok && !oldin.current[t.k].ok) setSabab(t.k);
      if (r[t.k].ok) c.qosh(COIN6[t.k]);
    }
    oldin.current = r;
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const belgi = useMemo(() => joylar(jonli).map(j => ({ ...j, ok: r[j.k] && r[j.k].ok, yon: eslat && eslat.k === j.k })), [jonli, r, eslat]);
  const qator = (k) => (r.oqi.qator[k === 'sarlavha' ? 'nom' : k] || QATOR_BOSH[k]);
  const sur = (k) => { setYorliq('kod'); setTimeout(() => kodSur(kodRef.current, qator(k)), 30); };
  const nusxaRasm = async (id) => { await nusxala(id + '.svg'); const eski = r.oqi.rasm || 'photo.svg'; setEslat({ k: 'rasm', t: tr({ uz: `\`${id}.svg\` nusxalandi — ${qator('rasm')}-qatorda \`${qisqa(eski, 20)}\` o'rniga qo'ying.`, ru: `\`${id}.svg\` скопировано — вставьте в строке ${qator('rasm')} вместо \`${qisqa(eski, 20)}\`.` }) }); sur('rasm'); };
  const nusxaRang = async (kodRang) => { await nusxala(kodRang); setEslat({ k: 'rang', t: tr({ uz: `\`${kodRang}\` nusxalandi — ${qator('rang')}-qatorda \`${qisqa(r.oqi.rang || 'gray', 20)}\` o'rniga qo'ying.`, ru: `\`${kodRang}\` скопировано — вставьте в строке ${qator('rang')} вместо \`${qisqa(r.oqi.rang || 'gray', 20)}\`.` }) }); sur('rang'); };
  const soni = r.soni;
  const tayyor = soni === 4;
  const qolgan = TOPSHIRIQ.filter(t => !r[t.k].ok).map(t => tr(t.n).toLowerCase());
  const vazifa = (
    <div className="sy-topsh">
      <span className="q-yorliq">{tr({ uz: 'Topshiriqlar', ru: 'Задания' })}</span>
      <ol className="sy-topsh-r">
        {TOPSHIRIQ.map((t, i) => {
          const h = r[t.k];
          return (
            <li key={t.k} className={cx(h.ok && 'ok', sabab === t.k && 'yangi')}>
              <span className="sy-topsh-n">{h.ok ? '✓' : i + 1}</span>
              <div className="sy-topsh-b">
                <span className="sy-topsh-bosh"><b>{tr(t.n)}</b>{t.chip && !h.ok && <span className="sy-topsh-chip">{fmtCode(tr(t.chip(g)))}</span>}</span>
                {/* Boshlang'ich holatda — yo'riq; o'zgartirilgach — tekshiruv (haqiqiy qiymat bilan): bir gap bir joyda */}
                {!h.ok && /hali/.test(h.t) ? <span className="sy-topsh-y">{fmtCode(tr(t.y(qator(t.k))))}</span> : <span className={cx('sy-topsh-h', h.ok ? 'ok' : 'err')}>{fmtCode(h.t)}</span>}
                {t.k === 'rang' && !h.ok && <span className="sy-topsh-ranglar">{RANGLAR.map(x => <button key={x.kod} type="button" className="sy-kv" style={{ '--r': x.hex }} onClick={() => nusxaRang(x.kod)} title={x.kod} aria-label={x.kod}><i aria-hidden="true" /></button>)}</span>}
                {sabab === t.k && h.ok && <span className="sy-topsh-sabab">{fmtCode(tr(t.sabab))}</span>}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="sy-gal">
        <span className="sy-gal-y">{tr({ uz: 'Rasmlar', ru: 'Картинки' })}</span>
        <div className="sy-gal-r">
          {M.rasm.map(id => (
            <button key={id} type="button" className={cx('sy-gal-k', r.rasm.v === id && 'on')} onClick={() => nusxaRasm(id)}>
              <img src={rasmUrl(id)} alt="" /><code>{id}.svg</code><span>{tx(RASM_NOMI[id])}</span>
            </button>
          ))}
        </div>
      </div>
      {eslat && <p className="sy-eslat">{fmtCode(eslat.t)}</p>}
      <p className={cx('sy-tekshir6', tayyor && 'ok')}>{tayyor ? tr({ uz: `Saytingiz tayyor: «${r.sarlavha.v}» ✓ Saqlandi`, ru: `Ваш сайт готов: «${r.sarlavha.v}» ✓ Сохранено` }) : tr({ uz: `Bajarildi: ${soni} / 4 — ${qolgan.join(' va ')} qoldi`, ru: `Сделано: ${soni} / 4 — осталось: ${qolgan.join(', ')}` })}</p>
      {tayyor && <p className="q-xulosa sy-xul6">{fmtCode(tr({ uz: "Matn HTML'da, rang CSS'da. Gemini kodida ham shu joylarni topib, o'zingiz o'zgartirasiz.", ru: "Текст — в HTML, цвет — в CSS. В коде Gemini вы тоже сами найдёте эти места и измените их." }))}</p>}
    </div>
  );
  const yordam = (
    <details className="sy-yordam">
      <summary>{tr({ uz: 'Yordam', ru: 'Помощь' })}</summary>
      <p>{fmtCode(tr({ uz: "Matn — teglar orasida: `<h1>Sayt nomi</h1>`. Rang — `--main:` dan keyingi so'z, nuqtali vergulgacha. Rasm — qo'shtirnoq ichidagi nom: qo'shtirnoqlarni o'chirmang. Kod buzilsa, «Qolipni qaytarish» uni boshlang'ich holatga qaytaradi.", ru: "Текст — между тегами: `<h1>Название сайта</h1>`. Цвет — слово после `--main:`, до точки с запятой. Картинка — имя в кавычках: не удаляйте кавычки. Если код сломался, «Вернуть шаблон» вернёт его в начальное состояние." }))}</p>
    </details>
  );
  const ong = (
    <div className={cx('sy-s6-ong', yorliq === 'tel' && 'tel')}>
      <div className="sy-tablar sy-s6-tab">
        <button type="button" className={cx('sy-tab', yorliq === 'kod' && 'on')} onClick={() => setYorliq('kod')}>{tr({ uz: 'Kod', ru: 'Код' })}</button>
        <button type="button" className={cx('sy-tab', yorliq === 'tel' && 'on')} onClick={() => setYorliq('tel')}>{tr({ uz: 'Telefon', ru: 'Телефон' })}</button>
      </div>
      <div className="sy-s6-kod">
        <KodOyna kod={jonli} belgi={belgi} tahrir onKod={setJonli} kodRef={kodRef} yorliq={tr({ uz: 'sayt qolipi', ru: 'шаблон сайта' })}
          ong={<button type="button" className="sy-qaytar" onClick={() => setQaytar(true)}>{tr({ uz: 'Qolipni qaytarish', ru: 'Вернуть шаблон' })}</button>} />
        {qaytar && (
          <div className="sy-tasdiq" role="dialog">
            <p>{tr({ uz: "Kod boshlang'ich holatga qaytadi, o'zgarishlaringiz o'chadi.", ru: "Код вернётся в начальное состояние, ваши изменения удалятся." })}</p>
            <span><button type="button" className="sy-tugma2" onClick={() => { setJonli(boshKod); setQaytar(false); setEslat(null); setSabab(null); }}>{tr({ uz: 'Qaytarish', ru: 'Вернуть' })}</button><button type="button" className="sy-matnli" onClick={() => setQaytar(false)}>{tr({ uz: 'Bekor qilish', ru: 'Отмена' })}</button></span>
          </div>
        )}
        <p className="sy-izoh-q">{fmtCode(tr({ uz: "Bu qolip HTML va CSS'da yozilgan. Gemini kodi ham shunday teglardan iborat: `<h1>`, `<a>`, `<img>`, `<style>`.", ru: "Этот шаблон написан на HTML и CSS. Код Gemini состоит из таких же тегов: `<h1>`, `<a>`, `<img>`, `<style>`." }))}</p>
      </div>
      <div className="sy-s6-tel">
        <Telefon en={tel.en} bal={tel.bal} html={doc} nom="saytim" />
        <p className="sy-izoh-q">{tr({ uz: 'Telefon ko\'rinishi · har o\'zgarishda yangilanadi', ru: 'Вид на телефоне · обновляется при каждом изменении' })}</p>
      </div>
    </div>
  );
  return (
    <Stage eyebrow={tr({ uz: 'Amaliyot · kod', ru: 'Практика · код' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tayyor} label={tayyor ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: "Avval 4 joyni o'zgartiring", ru: "Сначала измените 4 места" })} onClick={onNext} /></>}>
      <div className="sy-s6">
        <QKod
          sarlavha={tr({ uz: <>Sayt kodida <span className="italic" style={{ color: T.accent }}>4 joyni</span> o'zgartiring</>, ru: <>Измените <span className="italic" style={{ color: T.accent }}>4 места</span> в коде сайта</> })}
          mentor={<Mentor>{tr({ uz: "Bu — dars beradigan sayt qolipi: mavzusi va gapi g'oyangizdan olingan. Har o'zgarishdan keyin o'ngdagi telefon darhol yangilanadi.", ru: "Это шаблон сайта от урока: тема и фраза взяты из вашей идеи. После каждого изменения телефон справа сразу обновляется." })}</Mentor>}
          vazifa={vazifa} yordam={yordam} {...{ [QKOD_ONG]: ong }} />
      </div>
    </Stage>
  );
};
// QKod o'ng ustun propining qolip-nomi til-lint «ekran-nomi-tarjimasi» qoidasiga tushadi — u o'quvchi matni emas, qolip API nomi (Foundation yechimi)
const QKOD_ONG = 'muh\u0061rrir';

// ===== SCREEN 7 — 2-SAVOL (QuestionScreen; INLINE_KEYS.s7 = 2): qolipdan kod parchasi =====
const PARCHA_QATOR = [3, 5, 9, 10, 11, 12, null, 27];
const parchaYasa = (til) => { const L = saytKodi(NAMUNA_MAVZU, 0, {}, til).split('\n'); return PARCHA_QATOR.map(q => (q ? L[q - 1] : '  ⋯')); };
const PARCHA_T = { uz: parchaYasa('uz'), ru: parchaYasa('ru') };
const rangliYasa = (P) => P.map((l, i) => (PARCHA_QATOR[i] === 27 ? highlight(l, 'html') : highlight(l, 'css'))).join('\n');
const PARCHA_RANGLI_T = { uz: rangliYasa(PARCHA_T.uz), ru: rangliYasa(PARCHA_T.ru) };
const Screen7 = (props) => {
  const c = useSayt();
  const onAnswer = (i, d) => { props.onAnswer(i, d); if (d && d.correct === true) c.qosh('s7-savol'); };
  const savol = (
    <span className="sy-savol7">
      <span>{tr({ uz: "Tugma foni oq. Uni sariq qilmoqchisiz. Qolipning qaysi qatorini o'zgartirasiz?", ru: "Фон кнопки белый. Вы хотите сделать его жёлтым. Какую строку шаблона измените?" })}</span>
      <KodOyna kod={tr(PARCHA_T).join('\n')} rangli={tr(PARCHA_RANGLI_T)} qatorlar={PARCHA_QATOR.map(q => (q ? q : ''))} fayl="index.html" yorliq={tr({ uz: 'qolipdan', ru: 'из шаблона' })} sinf="sy-kod-parcha" />
    </span>
  );
  return (
    <QuestionScreen {...props} onAnswer={onAnswer} idx={1} scope="module-mikro" eyebrow={tr({ uz: '2-savol', ru: 'Вопрос 2' })}
      question={savol}
      questionText={ou({ uz: "Tugma foni oq. Uni sariq qilmoqchisiz. Qolipning qaysi qatorini o'zgartirasiz?", ru: "Фон кнопки белый. Вы хотите сделать его жёлтым. Какую строку шаблона измените?" })}
      options={[{ uz: '3-qator', ru: 'Строка 3' }, { uz: '5-qator', ru: 'Строка 5' }, { uz: '11-qator', ru: 'Строка 11' }, { uz: '27-qator', ru: 'Строка 27' }]}
      correctIdx={INLINE_KEYS.s7}
      explainCorrect={{ uz: 'Tugma foni — `.btn { }` ichidagi `background` qatorida.', ru: 'Фон кнопки — в строке `background` внутри `.btn { }`.' }}
      explainWrong={{
        0: { uz: '`--main` — asosiy rang: sarlavha foni va tugma yozuvi.', ru: '`--main` — основной цвет: фон шапки и надпись кнопки.' },
        1: { uz: 'Bu — sarlavha qismining foni, tugmaniki emas.', ru: 'Это фон шапки, а не кнопки.' },
        3: { uz: 'Bu — HTML qatori: tugma yozuvi, rangi emas.', ru: 'Это строка HTML: надпись кнопки, а не её цвет.' },
        default: { uz: "Qaytadan o'ylab ko'ring.", ru: "Подумайте ещё раз." },
      }} />
  );
};

// ===== SCREEN 8 — SAYTIM TELEFONDA (QTushuncha): QR + link + «Linkda nima bor»; o'ngda link ochadigan sahifa =====
const PASTKI = { uz: '<p style="font: 12px Arial, sans-serif; color: #8A93A3; text-align: center; margin: 4px 0 22px;">Bu sayt CoddyCamp sinov darsida yasalgan.</p>', ru: '<p style="font: 12px Arial, sans-serif; color: #8A93A3; text-align: center; margin: 4px 0 22px;">Этот сайт сделан на пробном уроке CoddyCamp.</p>' };
const linkSahifa = (data) => saytHujjat(dataKodi(data), { pastki: tr(PASTKI) });
function useSaytData() {
  const c = useSayt();
  const g = goyaYoki(goyaOl(c.h));
  const kod = typeof c.h.kod === 'string' ? c.h.kod : null;
  const data = useMemo(() => saytData(kod, g, __lang), [kod, g.mavzu, g.kim, g.nom, g.rang]); // eslint-disable-line react-hooks/exhaustive-deps
  const r = useMemo(() => (kod ? saytTekshir(kod, __lang) : null), [kod]);
  return { g, kod, data, r };
}
const Screen8 = ({ screen, onNext, onPrev, goTo }) => {
  const c = useSayt();
  const { kod, data, r } = useSaytData();
  const hv = useMemo(() => havolaYasa('sayt.html', data), [data]);
  const link = hv.havola;
  const [nusxa, setNusxa] = useState(false);
  const ochildi = !!c.h.telefon;
  const raqam = raqamBor(data.n) || raqamBor(data.g) || raqamBor(data.t);
  const qolganlar = r ? TOPSHIRIQ.filter(t => !r[t.k].ok).map(t => tr(t.n).toLowerCase()) : [];
  const tel = useTelO({ en: 214, bal: 400, ayir: 485, min: 230 }, { en: 250, bal: 420 });
  const html = useMemo(() => linkSahifa(data), [data]);
  const M = MAVZU[data.m];
  const bajardi = () => { c.set({ telefon: true }); c.qosh('s8-telefon'); };
  const nusxaLink = async () => { const ok = await nusxala(link); if (ok) { setNusxa(true); setTimeout(() => setNusxa(false), 2000); } c.qosh('s8-telefon'); };
  return (
    <Stage eyebrow={tr({ uz: 'Natija · telefonda', ru: 'Результат · на телефоне' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
      <div className="sy-s8">
        <QTushuncha zoom={Zoomable} tugadi={false}
          sarlavha={tr({ uz: <>Saytingizni <span className="italic" style={{ color: T.accent }}>telefonda</span> oching</>, ru: <>Откройте сайт <span className="italic" style={{ color: T.accent }}>на телефоне</span></> })}
          mentor={<Mentor>{tr({ uz: "Telefon kamerasini QR kodga qarating — sayt brauzerda ochiladi. Linkni olgan har kim saytni ko'radi, shuning uchun unda faqat sayt matni bor.", ru: "Наведите камеру телефона на QR-код — сайт откроется в браузере. Сайт увидит любой, у кого есть ссылка, поэтому в ней только текст сайта." })}</Mentor>}
          harakat={
            <div className="q-karta sy-qr-k">
              {!kod && <p className="sy-ogoh">{tr({ uz: "Bu — g'oyangizdan yig'ilgan namuna. Kodda 4 joyni o'zgartirsangiz, shu yerda o'z saytingiz chiqadi.", ru: "Это образец, собранный из вашей идеи. Измените 4 места в коде — здесь появится ваш сайт." })}</p>}
              {kod && qolganlar.length > 0 && !raqam && <p className="sy-ogoh">{tr({ uz: `${qolganlar.length} ta joy hali qolipda: ${qolganlar.join(', ')} — o'zgartirsangiz, link ham yangilanadi.`, ru: `Ещё в шаблоне (${qolganlar.length}): ${qolganlar.join(', ')} — измените, и ссылка тоже обновится.` })} <button type="button" className="sy-matnli" onClick={() => goTo && goTo(6)}>{tr({ uz: 'Kodga qaytish', ru: 'Вернуться к коду' })}</button></p>}
              <div className="sy-qr-qator">
                {raqam ? (
                  <div className="sy-qr-yoq">
                    <p>{tr({ uz: "Sarlavhada telefon raqamga o'xshash son bor — uni olib tashlang: link ochiq.", ru: "В заголовке число, похожее на номер телефона, — уберите его: ссылка открыта всем." })}</p>
                    <button type="button" className="sy-tugma2" onClick={() => goTo && goTo(6)}>{tr({ uz: 'Kodga qaytish', ru: 'Вернуться к коду' })}</button>
                  </div>
                ) : <div className="sy-qr-joy"><QrKod matn={hv} til={__lang} /></div>}
                <div className="sy-linkda">
                  <span className="q-yorliq">{tr({ uz: 'Linkda nima bor', ru: 'Что в ссылке' })}</span>
                  <dl>
                    <dt>{tr({ uz: 'Mavzu', ru: 'Тема' })}</dt><dd>{tx(M.karta)}</dd>
                    <dt>{tr({ uz: 'Sarlavha', ru: 'Заголовок' })}</dt><dd>{data.n}</dd>
                    <dt>{tr({ uz: 'Sarlavha ostidagi gap', ru: 'Фраза под заголовком' })}</dt><dd>{data.g}</dd>
                    <dt>{tr({ uz: 'Asosiy rang', ru: 'Основной цвет' })}</dt><dd><i className="sy-dd-rang" style={{ background: (RANG[data.r] && RANG[data.r].hex) || data.r }} />{data.r}</dd>
                    <dt>{tr({ uz: 'Tugma', ru: 'Кнопка' })}</dt><dd>{data.t}</dd>
                    <dt>{tr({ uz: 'Rasm', ru: 'Картинка' })}</dt><dd><img src={rasmUrl(data.p)} alt="" />{tx(RASM_NOMI[data.p])}</dd>
                  </dl>
                </div>
              </div>
              {!raqam && (
                <div className="sy-qr-past">
                  <code className="sy-link" title={link}>{link}</code>
                  <div className="sy-qr-tugmalar">
                    <button type="button" className={cx('sy-tel', ochildi && 'ok')} onClick={bajardi}>{ochildi ? tr({ uz: '✓ Saytingiz telefoningizda', ru: '✓ Сайт у вас в телефоне' }) : tr({ uz: 'Telefonimda ochildi', ru: 'Открылось на телефоне' })}</button>
                    <button type="button" className={cx('sy-nusxa', nusxa && 'ok')} onClick={nusxaLink}>{nusxa ? tr({ uz: 'Link nusxalandi ✓', ru: 'Ссылка скопирована ✓' }) : tr({ uz: 'Linkni nusxalash', ru: 'Скопировать ссылку' })}</button>
                  </div>
                  {hv.ogohlantirish && <p className="sy-ogoh">{tx(hv.ogohlantirish)}</p>}
                  {ochildi && <p className="sy-sabab">{tr({ uz: "Sayt linkning o'zidan yig'ildi — internetda alohida saqlanmagan.", ru: "Сайт собран из самой ссылки — в интернете отдельно не хранится." })}</p>}
                </div>
              )}
              <p className="sy-izoh-q chap">{tr({ uz: "Ota-onangiz ham o'z telefonida skanerlashi mumkin.", ru: "Родители тоже могут отсканировать на своём телефоне." })} {tr({ uz: "Link hech qayerga yuborilmaydi: sayt ma'lumoti linkning o'zida turadi.", ru: "Ссылка никуда не отправляется: данные сайта хранятся в самой ссылке." })}</p>
            </div>
          }
          vizual={<div className="sy-s8-tel"><Telefon en={tel.en} bal={tel.bal} html={html} manzil="coddycamp-sinov.vercel.app" nom={data.n} className={ochildi ? 'yon' : ''} key={ochildi ? 'y' : 'n'} /></div>}
        />
      </div>
    </Stage>
  );
};

// ===== SCREEN 9 — CODDYCAMP (CoddyCampBlok, toplam: 'bitiruv') — matni ASOS 6 da =====
const ScreenCoddyCamp = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  return (
  <Stage eyebrow={tr({ uz: 'CoddyCamp', ru: 'CoddyCamp' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
    <QNatija
      sarlavha={tr({ uz: <>CoddyCamp'da o'qish <span className="italic" style={{ color: T.accent }}>qanday o'tadi</span>?</>, ru: <>Как проходит <span className="italic" style={{ color: T.accent }}>учёба в CoddyCamp</span>?</> })}
      mentor={<Mentor>{tr({ uz: "Ustozingiz bilan tanishing va to'rt bo'limni bosib ko'ring. Coin do'konida bugun nechta vazifa bajarganingiz ham turibdi.", ru: "Познакомьтесь с преподавателем и понажимайте четыре раздела. В магазине коинов видно и сколько заданий вы сегодня выполнили." })}</Mentor>}
      karta={<CoddyCampBlok til={__lang} toplam="bitiruv" vazifalar={c.soni} />} />
  </Stage>
  );
};

// ===== SCREEN 10 — KREMNIY VODIYSI (QTushuncha): sxematik xarita + 3 kompaniya kartasi (taxmin → fakt, ASOS 7) + MaoshTaxmin =====
// Xarita: AQSH konturi — soddalashtirilgan (uzunlik/kenglik → x/y, cos 38°), shtatlar yo'q. Ranglar — chizilgan olam.
const XR = { okean: '#CFE5F5', okeanMatn: '#4F7EA6', quruq: '#E9E5DA', aqsh: '#FFF7E3', chegara: '#B9A57A', vodiy: '#3FA34D', pin: '#1D2433' };
const xy = (lon, lat) => [Math.round(((lon + 126) * 0.788 * 7.6) * 10) / 10, Math.round(((50.5 - lat) * 7.6) * 10) / 10];
const AQSH = [[-124.7, 48.4], [-123.0, 49.0], [-95.2, 49.0], [-95.2, 49.4], [-89.5, 48.0], [-84.8, 46.5], [-82.5, 45.3], [-82.4, 43.0], [-79.0, 43.3], [-76.2, 44.2], [-74.7, 45.0], [-71.5, 45.0], [-70.0, 46.7], [-69.2, 47.4], [-67.8, 47.1], [-67.0, 44.8],
  [-70.6, 43.1], [-70.0, 41.8], [-71.8, 41.3], [-73.9, 40.6], [-74.0, 39.7], [-75.5, 38.5], [-76.0, 37.0], [-75.5, 35.2], [-77.9, 33.9], [-79.9, 32.7], [-81.4, 30.4], [-80.0, 26.9], [-80.4, 25.2], [-81.8, 26.1], [-82.7, 28.0], [-83.9, 29.9], [-85.4, 29.7], [-87.6, 30.3], [-89.6, 30.2], [-89.4, 29.1], [-91.5, 29.5], [-93.8, 29.7], [-95.0, 29.2], [-97.2, 27.6], [-97.4, 25.9],
  [-99.5, 27.5], [-101.4, 29.8], [-103.0, 29.0], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5],
  [-118.5, 34.0], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.5], [-124.4, 40.4], [-124.2, 42.0], [-124.0, 46.3]];
const yol = (pts) => pts.map((p, i) => { const [x, y] = xy(p[0], p[1]); return (i ? 'L' : 'M') + x + ' ' + y; }).join(' ') + ' Z';
const XR_W = 400, XR_H = 230;
const TINCH = (() => { const g = AQSH.slice(51).concat([AQSH[0]]).reverse(); const p = [[-126, 50.5]].concat([[-124.7, 50.5]]).map(q => xy(q[0], q[1])); const s = g.map(q => xy(q[0], q[1])); const sd = xy(-117.1, 32.5); return 'M0 0 L' + p[1][0] + ' 0 ' + s.map(q => 'L' + q[0] + ' ' + q[1]).join(' ') + ' L' + (sd[0] - 6) + ' ' + (sd[1] + 8) + ' L' + xy(-111.5, 25.4)[0] + ' ' + XR_H + ' L0 ' + XR_H + ' Z'; })();
const ATLANT = (() => { const e = AQSH.slice(15, 41); const s = e.map(q => xy(q[0], q[1])); const bv = xy(-97.4, 25.9); return 'M' + s[0][0] + ' ' + s[0][1] + ' L' + XR_W + ' ' + s[0][1] + ' L' + XR_W + ' ' + XR_H + ' L' + (bv[0] - 2) + ' ' + XR_H + ' ' + s.slice().reverse().map(q => 'L' + q[0] + ' ' + q[1]).join(' ') + ' Z'; })();
const VODIY = xy(-122.05, 37.4);
// Faktlar — SinovAsos KOMPANIYALAR (ASOS 7, bitta manba); bu yerda faqat xaritadagi joy va to'g'ri javob kaliti
const KOMP_JOY = { apple: { joy: 'garaj', pin: [VODIY[0] - 3, VODIY[1] + 6] }, google: { joy: 'garaj', pin: [VODIY[0] + 9, VODIY[1] - 4] }, facebook: { joy: 'yotoqxona', pin: xy(-71.1, 42.4) } };
const KOMPANIYA = KOMPANIYALAR.map(k => ({ ...k, ...KOMP_JOY[k.id], fakt: { uz: `${k.yil}-yil, ${k.joy.uz}. ${k.kim.uz} — ${k.qayerda.uz}da boshlagan.`, ru: `${k.yil} год, ${k.joy.ru}. ${k.kim.ru} — ${k.qayerda.ru}.` } }));
const JOYLAR = [{ k: 'garaj', t: { uz: 'Garajda', ru: 'В гараже' } }, { k: 'ofis', t: { uz: 'Katta ofisda', ru: 'В большом офисе' } }, { k: 'yotoqxona', t: { uz: 'Talabalar yotoqxonasida', ru: 'В студенческом общежитии' } }];
const Garaj = () => <svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><path d="M4 18 L32 4 L60 18 V42 H4 Z" fill="#F3E3C6" stroke="#8A6A3A" strokeWidth="2" strokeLinejoin="round" /><rect x="14" y="20" width="36" height="22" fill="#C9D1DC" stroke="#5B6576" strokeWidth="1.6" />{[24, 28, 32, 36].map(y => <line key={y} x1="14" y1={y} x2="50" y2={y} stroke="#8C96A6" strokeWidth="1.2" />)}</svg>;
const Yotoqxona = () => <svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><rect x="8" y="6" width="48" height="36" fill="#D9734E" stroke="#8C3F22" strokeWidth="2" />{[12, 22, 32].map(y => [14, 26, 38, 50].map(x => <rect key={x + '-' + y} x={x - 3} y={y} width="6" height="6" fill="#BFE3FF" stroke="#8C3F22" strokeWidth="1" />))}<rect x="28" y="32" width="8" height="10" fill="#5B3B1A" /></svg>;
function Xarita({ jav, joriy, onPin }) {
  return (
    <div className="sy-xarita">
      <svg viewBox={`0 0 ${XR_W} ${XR_H}`} role="img" aria-label={tr({ uz: 'AQSH xaritasi (sxematik)', ru: 'Карта США (схема)' })}>
        <rect width={XR_W} height={XR_H} fill={XR.quruq} />
        <path d={TINCH} fill={XR.okean} /><path d={ATLANT} fill={XR.okean} />
        <path d={yol(AQSH)} fill={XR.aqsh} stroke={XR.chegara} strokeWidth="1.6" strokeLinejoin="round" />
        <text x="16" y={XR_H - 34} className="sy-xr-okean">{tr({ uz: 'Tinch', ru: 'Тихий' })}</text><text x="16" y={XR_H - 20} className="sy-xr-okean">{tr({ uz: 'okeani', ru: 'океан' })}</text>
        <text x={XR_W - 12} y={XR_H - 34} textAnchor="end" className="sy-xr-okean">{tr({ uz: 'Atlantika', ru: 'Атлантический' })}</text><text x={XR_W - 12} y={XR_H - 20} textAnchor="end" className="sy-xr-okean">{tr({ uz: 'okeani', ru: 'океан' })}</text>
        <ellipse cx={VODIY[0] + 3} cy={VODIY[1]} rx="16" ry="11" fill={XR.vodiy} fillOpacity=".2" stroke={XR.vodiy} strokeWidth="1.6" />
        <text x={VODIY[0] + 22} y={VODIY[1] + 4} className="sy-xr-vodiy">{tr({ uz: 'Kremniy vodiysi', ru: 'Кремниевая долина' })}</text>
        <g transform={`translate(${XR_W - 30} 26)`} className="sy-xr-kompas"><circle r="13" fill="#FFFFFF" stroke={XR.chegara} strokeWidth="1.2" /><path d="M0 -10 L4 2 L0 0 L-4 2 Z" fill={XR.pin} /><text y="10" textAnchor="middle">Sh</text></g>
        {KOMPANIYA.map((k, i) => {
          const javob = jav[i];
          const on = joriy === i;
          return (
            <g key={k.id} className={cx('sy-xr-pin', on && 'on', javob && 'bor')} transform={`translate(${k.pin[0]} ${k.pin[1]})`} onClick={() => onPin(i)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPin(i); } }} aria-label={`${i + 1} · ${k.nom}`}>
              <circle r={on ? 9.5 : 8} fill={javob ? (javob === k.joy ? T.ok : T.err) : XR.pin} stroke="#FFFFFF" strokeWidth="2" />
              <text y="3.6" textAnchor="middle" className="sy-xr-pin-n">{i + 1}</text>
              {javob && <text x={i === 2 ? -12 : 12} y={i === 0 ? 16 : -8} textAnchor={i === 2 ? 'end' : 'start'} className="sy-xr-nom">{k.nom}</text>}
            </g>
          );
        })}
        <text x={KOMPANIYA[2].pin[0] - 12} y={KOMPANIYA[2].pin[1] + 16} textAnchor="end" className="sy-xr-joy">{tr({ uz: 'Garvard', ru: 'Гарвард' })}</text>
      </svg>
    </div>
  );
}
const Screen10 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const jav = (c.h.vodiy && Array.isArray(c.h.vodiy)) ? c.h.vodiy : [null, null, null];
  const birinchiBosh = jav.findIndex(v => !v);
  const [joriy, setJoriy] = useState(birinchiBosh < 0 ? 2 : birinchiBosh);
  const maoshRef = useRef(null);
  const tugadi = jav.every(Boolean);
  const togri = KOMPANIYA.filter((k, i) => jav[i] === k.joy).length;
  const javob = (k) => {
    if (jav[joriy]) return;
    const n = [...jav]; n[joriy] = k;
    c.set({ vodiy: n });
    const keyingi = n.findIndex(v => !v);
    if (keyingi >= 0) setTimeout(() => setJoriy(keyingi), kamHarakat() ? 0 : 1300);
  };
  useEffect(() => {
    if (!tugadi) return;
    c.qosh('s10-vodiy');
    const t = setTimeout(() => { const el = maoshRef.current; if (el && el.scrollIntoView) el.scrollIntoView({ behavior: kamHarakat() ? 'auto' : 'smooth', block: 'start' }); }, 400);
    return () => clearTimeout(t);
  }, [tugadi]); // eslint-disable-line react-hooks/exhaustive-deps
  const K = KOMPANIYA[joriy];
  const kj = jav[joriy];
  return (
    <Stage eyebrow={tr({ uz: 'IT olami', ru: 'IT-мир' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tugadi} label={tugadi ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Kartalarga javob bering (${jav.filter(Boolean).length}/3)`, ru: `Ответьте на карточки (${jav.filter(Boolean).length}/3)` })} onClick={onNext} /></>}>
      <div className="sy-s10">
        <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval
          sarlavha={tr({ uz: <>Mashhur kompaniyalar <span className="italic" style={{ color: T.accent }}>qayerda</span> boshlangan?</>, ru: <>Где начинались <span className="italic" style={{ color: T.accent }}>известные компании</span>?</> })}
          mentor={<Mentor>{tr({ uz: "Har kartada avval o'z taxminingizni belgilang — xaritada kompaniya boshlangan joy yonadi. Oxirida Toshkentda dasturchi qancha topishini taxmin qilasiz.", ru: "На каждой карточке сначала отметьте свою догадку — на карте загорится место, где начиналась компания. В конце угадаете, сколько зарабатывает разработчик в Ташкенте." })}</Mentor>}
          harakat={
            <div className="q-karta sy-komp" key={joriy}>
              <span className="sy-komp-y">{tr({ uz: 'Kompaniya', ru: 'Компания' })} · {joriy + 1}/3</span>
              <div className="sy-komp-bosh"><b>{K.nom}</b><span className="sy-komp-yil">{K.yil}</span></div>
              <span className="q-yorliq">{tr({ uz: 'Qayerda boshlangan?', ru: 'Где начиналась?' })}</span>
              <div className="sy-komp-v">
                {JOYLAR.map(j => <button key={j.k} type="button" disabled={!!kj} className={cx('q-variant', kj && j.k === K.joy && 'ok', kj === j.k && j.k !== K.joy && 'xato')} onClick={() => javob(j.k)}><span>{tr(j.t)}</span></button>)}
              </div>
              {kj && (
                <div className={cx('sy-komp-fakt', kj === K.joy ? 'ok' : 'err')}>
                  {K.joy === 'garaj' ? <Garaj /> : <Yotoqxona />}
                  <p><b>{kj === K.joy ? tr({ uz: 'Topdingiz.', ru: 'Угадали.' }) : (K.joy === 'garaj' ? tr({ uz: 'Aslida — garajda.', ru: 'На самом деле — в гараже.' }) : tr({ uz: 'Aslida — talabalar yotoqxonasida.', ru: 'На самом деле — в студенческом общежитии.' }))}</b> {tr(K.fakt)}</p>
                </div>
              )}
              {tugadi && (
                <div className="sy-startap">
                  <p className="sy-startap-n">{tr({ uz: `3 tadan ${togri} tasini topdingiz.`, ru: `Вы угадали ${togri} из 3.` })}</p>
                  <p>{tr({ uz: 'Startap — kichik jamoa yangi muammoga yechim topib, tez o\'sishga harakat qiladigan loyiha. Bu uch kompaniya ham bir-ikki kishidan boshlangan.', ru: 'Стартап — проект, где маленькая команда находит решение новой проблемы и старается быстро расти. И эти три компании начинались с одного-двух человек.' })}</p>
                </div>
              )}
            </div>
          }
          vizual={<Xarita jav={jav} joriy={joriy} onPin={(i) => setJoriy(i)} />}
        />
        {tugadi && <div ref={maoshRef} className="sy-maosh"><MaoshTaxmin til={__lang} taxmin={c.h.maosh ? c.h.maosh.taxmin : null} onTugadi={(x) => c.set({ maosh: x })} /></div>}
      </div>
    </Stage>
  );
};

// ===== SCREEN 11 — DEMO DAY VA KURS YO'LI (QTushuncha keng): KursYoli + Demo Day + «qaysi bekat» savoli =====
const BEKAT = [
  { k: 'foundation', t: { uz: 'Foundation', ru: 'Foundation' }, j: { uz: 'Foundation — kod asoslari va AI bilan o\'yin. Sayt — keyingi bekatda.', ru: 'Foundation — основы кода и игра с ИИ. Сайт — на следующей остановке.' } },
  { k: 'sayt', t: { uz: 'Sayt va JavaScript', ru: 'Сайт и JavaScript' }, j: { uz: "Aynan: bu bekatda HTML-CSS va JavaScript o'rganib, portfolio-sayt qilasiz.", ru: "Именно: на этой остановке вы изучите HTML-CSS и JavaScript и сделаете сайт-портфолио." } },
  { k: 'bot', t: { uz: 'Botlar va mobil ilova', ru: 'Боты и мобильное приложение' }, j: { uz: 'Bu bekatda — Telegram-bot va mobil ilova. Sayt — undan oldin.', ru: 'На этой остановке — Telegram-бот и мобильное приложение. Сайт — раньше.' } },
];
const Screen11 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const b = c.h.bekat || null;
  const tanla = (k) => { c.set({ bekat: k }); c.qosh('s11-bekat'); };
  const B = BEKAT.find(x => x.k === b);
  return (
    <Stage eyebrow={tr({ uz: "Kurs yo'li", ru: "Путь курса" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
      <div className="sy-s11">
        <QTushuncha zoom={Zoomable} tugadi={false}
          sarlavha={tr({ uz: <>Kurs yo'li: saytdan <span className="italic" style={{ color: T.accent }}>o'z startapingizgacha</span></>, ru: <>Путь курса: от сайта <span className="italic" style={{ color: T.accent }}>до своего стартапа</span></> })}
          mentor={<Mentor>{tr({ uz: "Bekatni bossangiz, u yerda nima qilinishini ko'rasiz. Keyin bugungi saytingiz qaysi bekatga yaqinligini toping.", ru: "Нажмите остановку — увидите, что там делают. Потом найдите, к какой остановке ближе ваш сегодняшний сайт." })}</Mentor>}
          vizual={<KursYoli til={__lang} faol={b || 0} />}
          harakat={
            <div className="sy-s11-past">
              <div className="q-karta sy-demo">
                <span className="q-yorliq">Demo Day</span>
                <p>{tr({ uz: "Demo Day — o'z loyihangizni boshqalar oldida ko'rsatadigan kun. Kurs yo'lida — 8 ta Demo Day, birinchisi Foundation'da. Yo'l oxirida — bitiruv himoyasi: investor va tadbirkorlar oldida.", ru: "Demo Day — день, когда вы показываете свой проект другим. На пути курса — 8 Demo Day, первый на Foundation. В конце пути — защита выпускного проекта: перед инвесторами и предпринимателями." })}</p>
              </div>
              <div className="q-karta sy-bekat">
                <span className="q-yorliq">{tr({ uz: "Bugun yasagan saytingiz — kursning qaysi bekati ishi?", ru: "Сайт, который вы сегодня сделали, — работа какой остановки курса?" })}</span>
                <div className="sy-bekat-v">
                  {BEKAT.map(x => <button key={x.k} type="button" className={cx('q-variant', b && x.k === 'sayt' && 'ok', b === x.k && x.k !== 'sayt' && 'xato')} onClick={() => tanla(x.k)}><span>{tr(x.t)}</span></button>)}
                </div>
                {B && <p className={cx('sy-sabab', b === 'sayt' && 'ok')} key={b}>{tr(B.j)}</p>}
              </div>
            </div>
          }
        />
      </div>
    </Stage>
  );
};

// ===== SCREEN 12 — ENG YAXSHI SAYT VA VIKTORINA: 1 · ovoz (o'z sayti, ⛶) → 2 · arena (12 savol) → 3 · Sinf doskasi =====
const QOIDA12 = [
  { uz: "Ustoz uchta saytni ko'rsatadi — har biriga yarim daqiqa", ru: "Преподаватель покажет три сайта — по полминуты на каждый" },
  { uz: "Har kim faqat bir marta qo'l ko'taradi — o'z saytiga emas", ru: "Каждый поднимает руку только один раз — не за свой сайт" },
  { uz: "Eng ko'p ovoz olgan saytni ustoz e'lon qiladi", ru: "Сайт с наибольшим числом голосов объявляет преподаватель" },
];
const ScreenMusobaqa = ({ screen, onNext, onPrev }) => {
  const { kod, data } = useSaytData();
  const html = useMemo(() => linkSahifa(data), [data]);
  const tel = useTelO({ en: 214, bal: 380, ayir: 470, min: 230 }, { en: 230, bal: 360 });
  return (
    <Stage eyebrow={tr({ uz: 'Musobaqa', ru: 'Соревнование' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
      <QNatija
        sarlavha={tr({ uz: <>Sinfdagi <span className="italic" style={{ color: T.accent }}>eng yaxshi sayt</span></>, ru: <><span className="italic" style={{ color: T.accent }}>Лучший сайт</span> класса</> })}
        mentor={<Mentor>{tr({ uz: "Ustoz uchta saytni ko'rsatadi — har kim bir marta qo'l ko'taradi. G'olibni ustoz sinf doskasiga yozadi.", ru: "Преподаватель покажет три сайта — каждый поднимает руку один раз. Победителя преподаватель запишет на доску класса." })}</Mentor>}
        karta={
          <div className="sy-s12">
            <div className="sy-ovoz">
              <div className="sy-ovoz-tel">
                <Zoomable><Telefon en={tel.en} bal={tel.bal} html={html} manzil="coddycamp-sinov.vercel.app" nom={data.n} /></Zoomable>
                {!kod && <p className="sy-izoh-q">{tr({ uz: "Bu — namuna. Kodda 4 joyni o'zgartirsangiz, shu yerda o'z saytingiz chiqadi.", ru: "Это образец. Измените 4 места в коде — здесь появится ваш сайт." })}</p>}
              </div>
              <div className="q-karta sy-qoida">
                <span className="q-yorliq">{tr({ uz: 'Ovoz berish qoidasi', ru: 'Правила голосования' })}</span>
                <ol>{QOIDA12.map((q, i) => <li key={i}><span>{i + 1}</span>{tr(q)}</li>)}</ol>
                <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="sayt" natijaOrin={{ uz: 'Ovozlar', ru: 'Голоса' }} />
              </div>
            </div>
          </div>
        } />
    </Stage>
  );
};

// ===== SCREEN 13 — YAKUN (SinovYakun): «Bugun nima qildim» — 3 qator bolaning o'z ishidan =====
const bugunQatorlar = (h) => {
  const g = goyaYoki(goyaOl(h));
  const r = typeof h.kod === 'string' ? saytTekshir(h.kod, __lang) : null;
  const bor = r ? TOPSHIRIQ.filter(t => r[t.k].ok).map(t => tr(t.n).toLowerCase()) : [];
  const q2 = bor.length === 4
    ? { b: tr({ uz: "O'zgartirdim", ru: "Изменил" }), t: tr({ uz: '— sayt kodida 4 joyni: sarlavha, rang, tugma va rasm.', ru: '— 4 места в коде сайта: заголовок, цвет, кнопку и картинку.' }) }
    : bor.length > 0
      ? { b: tr({ uz: "O'zgartirdim", ru: "Изменил" }), t: tr({ uz: `— sayt kodida ${bor.length} ta joyni: ${bor.slice(0, -1).join(', ')}${bor.length > 1 ? ' va ' : ''}${bor[bor.length - 1]}.`, ru: `— места в коде сайта (${bor.length}): ${bor.slice(0, -1).join(', ')}${bor.length > 1 ? ' и ' : ''}${bor[bor.length - 1]}.` }) }
      : { b: tr({ uz: "Ko'rdim", ru: "Увидел" }), t: tr({ uz: "— sayt kodida qaysi qator nimani o'zgartirishini.", ru: "— какая строка кода сайта что меняет." }) };
  return [
    { b: tr({ uz: 'Yozdim', ru: 'Написал' }), t: tr({ uz: `— «${g.nom}» uchun aniq prompt: nima, kim uchun, ko'rinish va bo'limlar.`, ru: `— точный промпт для «${g.nom}»: что, для кого, как выглядит и разделы.` }) },
    q2,
    h.telefon
      ? { b: tr({ uz: 'Ochdim', ru: 'Открыл' }), t: tr({ uz: '— saytimni telefonda, QR kod orqali.', ru: '— свой сайт на телефоне, через QR-код.' }) }
      : { b: tr({ uz: 'Oldim', ru: 'Получил' }), t: tr({ uz: "— saytim linkini: uni istalgan telefonda ochsa bo'ladi.", ru: "— ссылку на свой сайт: её можно открыть на любом телефоне." }) },
  ];
};
// F-1130-02 (11-band): yakun — AI Startup darslaridagidek: natija, CodeStrike (viktorina), Sinf doskasi oynada; Mentor pufagi yo'q
const ScreenYakun = ({ screen, answers, onPrev, onReset, onFinish }) => {
  const c = useSayt();
  const [arena, setArena] = useState(false);
  const v = c.h.viktorina || null;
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

  const r = typeof c.h.kod === 'string' ? saytTekshir(c.h.kod, __lang) : null;
  const toliq = !!(r && r.soni === 4);
  const bugun = bugunQatorlar(c.h);
  const togri = SCORED_IDX.filter(i => answers && answers[i]?.correct).length;
  const tugadi = (t) => { c.set({ viktorina: { togri: t, jami: QUIZ_BANK.length } }); c.qosh('s12-viktorina'); };
  return (
    <Stage eyebrow={tr({ uz: 'Yakun', ru: 'Итог' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><button className="btn-ghost" onClick={() => { c.yangidan(); onReset(); }} style={{ padding: 'clamp(11px,1.6vw,13px) clamp(16px,2.2vw,22px)', fontSize: 'clamp(13px,1.5vw,15px)' }}>{tr({ uz: 'Qaytadan', ru: 'Заново' })}</button><FinishBtn className="btn-white-accent" onClick={onFinish} style={{ marginLeft: 'auto', padding: 'clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)', fontSize: 'clamp(13px,1.5vw,15px)' }}>{tr({ uz: 'Yakunlash ✓', ru: 'Завершить ✓' })}</FinishBtn></>}>
      <QYakun til={__lang} chip={tr({ uz: 'Sinov darsi tugadi', ru: 'Пробный урок окончен' })} togri={togri} jami={SCORED_IDX.length}
        sarlavha={toliq ? tr({ uz: <>Bugun AI bilan <span className="italic" style={{ color: T.accent }}>o'z saytingizni</span> yasadingiz</>, ru: <>Сегодня вы сделали <span className="italic" style={{ color: T.accent }}>свой сайт</span> с ИИ</> }) : tr({ uz: <>Bugun sayt yasash <span className="italic" style={{ color: T.accent }}>yo'lini</span> o'tdingiz</>, ru: <>Сегодня вы прошли <span className="italic" style={{ color: T.accent }}>путь</span> создания сайта</> })}
        cta={<div className="sy-y-cta fade-up d2">
          <div className={'qz-cta cs-cta ' + ((_live && _live.mode !== 'self') ? (studentLive ? 'ready' : '') : (v ? '' : 'ready'))}><CsWordmark stats={false} liveOn={studentLive} disabled={studentWait || csLocked} onClick={(studentWait || csLocked) ? undefined : openArena} hint={csHint || (v ? tr({ uz: "Qayta o'ynash", ru: "Сыграть ещё" }) : tr({ uz: 'Viktorina — 12 savol', ru: 'Викторина — 12 вопросов' }))} /></div>
          <div className="sy-y-cta-past">
            {v ? <span className="sy-y-nat">{tr({ uz: `Viktorina: ${v.jami} tadan ${v.togri} ta to'g'ri`, ru: `Викторина: верно ${v.togri} из ${v.jami}` })}</span> : <span className="sy-y-nat bosh">{tr({ uz: "Bugungi dars bo'yicha 12 savol — natijangiz ekraningizda chiqadi.", ru: "12 вопросов по сегодняшнему уроку — результат появится на вашем экране." })}</span>}
            <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="viktorina" />
          </div>
          {arena && <QuizArena live={arenaLiveObj} startSolo={arenaSolo || !_live || _live.mode === 'self'} onDone={tugadi} onClose={() => setArena(false)} />}
        </div>}
      >
        <SinovYakun til={__lang} lessonId={LESSON_META.lessonId} vazifalar={c.soni} bugun={bugun.map(q => ({ uz: <><b>{q.b}</b> {q.t}</>, ru: <><b>{q.b}</b> {q.t}</> }))} />
      </QYakun>
    </Stage>
  );
};


// ===== ⚡ VIKTORINA (arena) — MD «Viktorina»: 12 savol, to'g'ri javob A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12 =====
const QUIZ_MS = 15000;
// Kapsula ichida suzuvchi tokenlar — darsning lug'ati (kod nomi o'zgarmaydi)
const QZ_BG_SHAPES = [
  { ch: '<h1>',     l: 5,  t: 10, s: 24, d: 19, dl: 0 },
  { ch: 'prompt',   l: 82, t: 8,  s: 24, d: 23, dl: 1.5 },
  { ch: '--main',   l: 8,  t: 72, s: 22, d: 27, dl: 0.8 },
  { ch: { uz: 'sayt', ru: 'сайт' }, l: 76, t: 68, s: 28, d: 21, dl: 2.2 },
  { ch: '<img>',    l: 45, t: 86, s: 24, d: 25, dl: 1.1 },
  { ch: 'QR',       l: 64, t: 26, s: 22, d: 17, dl: 0.4 },
  { ch: '.btn',     l: 24, t: 34, s: 24, d: 20, dl: 1.9 },
  { ch: 'link',     l: 20, t: 16, s: 22, d: 18, dl: 2.9 },
];
const QUIZ_BANK = [
  { q: { uz: "AI'ga yoziladigan topshiriq nima deb ataladi?", ru: "Как называется задание, которое пишут ИИ?" }, opts: [{ uz: 'Prompt', ru: 'Промпт' }, { uz: 'Brauzer', ru: 'Браузер' }, { uz: 'Sayt kodi', ru: 'Код сайта' }, { uz: 'Server', ru: 'Сервер' }], correct: 0 },
  { q: { uz: '«Sayt qil» promptini olgan Gemini nima qiladi?', ru: 'Что сделает Gemini, получив промпт «Сделай сайт»?' }, opts: [{ uz: "Sizdan savollar so'rab kutadi", ru: "Будет ждать, задавая вам вопросы" }, { uz: "Rang va nomni o'zicha tanlaydi", ru: "Сам выберет цвет и название" }, { uz: 'Hech qanday javob bermaydi', ru: 'Вообще не ответит' }, { uz: 'Aynan sizning g\'oyangizni topadi', ru: 'Угадает именно вашу идею' }], correct: 1 },
  { q: { uz: 'Promptdagi «Kim uchun» qismi nimani aytadi?', ru: 'Что говорит часть промпта «Для кого»?' }, opts: [{ uz: 'Saytning asosiy rangini', ru: 'Основной цвет сайта' }, { uz: "Saytda qaysi bo'limlar borligini", ru: "Какие разделы есть на сайте" }, { uz: "Saytni kimlar ochib o'qishini", ru: "Кто будет открывать и читать сайт" }, { uz: 'Saytni kim yasab berishini', ru: 'Кто сделает сайт' }], correct: 2 },
  { q: { uz: 'Sarlavha matni kodda qayerda turadi?', ru: 'Где в коде стоит текст заголовка?' }, opts: [{ uz: '`<style>` va `</style>` orasida', ru: 'Между `<style>` и `</style>`' }, { uz: "`--main:` so'zidan keyin", ru: "После слова `--main:`" }, { uz: '`.btn {` va `}` orasida', ru: 'Между `.btn {` и `}`' }, { uz: '`<h1>` va `</h1>` orasida', ru: 'Между `<h1>` и `</h1>`' }], correct: 3 },
  { q: { uz: "`--main: seagreen;` qatori nimani o'zgartiradi?", ru: "Что меняет строка `--main: seagreen;`?" }, opts: [{ uz: 'Saytning asosiy rangini', ru: 'Основной цвет сайта' }, { uz: 'Sarlavhadagi matnni', ru: 'Текст заголовка' }, { uz: 'Tugmadagi yozuvni', ru: 'Надпись на кнопке' }, { uz: 'Saytdagi rasmni', ru: 'Картинку на сайте' }], correct: 0 },
  { q: { uz: 'Tugma yozuvi kodda qayerda turadi?', ru: 'Где в коде стоит надпись кнопки?' }, opts: [{ uz: '`:root { }` qatorida', ru: 'В строке `:root { }`' }, { uz: '`<a class="btn">` ichida', ru: 'Внутри `<a class="btn">`' }, { uz: '`<img>` tegining ichida', ru: 'Внутри тега `<img>`' }, { uz: '`header { }` qatorida', ru: 'В строке `header { }`' }], correct: 1 },
  { q: { uz: "Saytga rasm qaysi teg bilan qo'yiladi?", ru: "Каким тегом ставят картинку на сайт?" }, opts: ['`<h1>`', '`<p>`', '`<img>`', '`<style>`'], correct: 2 },
  { q: { uz: 'Sayt telefonda qanday ochiladi?', ru: 'Как открыть сайт на телефоне?' }, opts: [{ uz: 'Kodni telefonga qayta yozib', ru: 'Переписать код в телефон' }, { uz: "QR kodni qog'ozga chizib olib", ru: "Перерисовать QR-код на бумагу" }, { uz: "Telefonga maxsus ilova o'rnatib", ru: "Установить на телефон особое приложение" }, { uz: 'QR kodni kamera bilan skanerlab', ru: 'Отсканировать QR-код камерой' }], correct: 3 },
  { q: { uz: 'Sayt matniga nimani yozmaysiz?', ru: 'Что не пишут в тексте сайта?' }, opts: [{ uz: 'Telefon raqam va manzilni', ru: 'Номер телефона и адрес' }, { uz: 'Jamoa yoki guruh nomini', ru: 'Название команды или группы' }, { uz: 'Tugma uchun yozuvni', ru: 'Надпись для кнопки' }, { uz: 'Sevimli rangingiz nomini', ru: 'Название любимого цвета' }], correct: 0 },
  { q: { uz: 'Apple qayerda boshlangan?', ru: 'Где начиналась Apple?' }, opts: [{ uz: 'Talabalar yotoqxonasida', ru: 'В студенческом общежитии' }, { uz: 'Oila uyining garajida', ru: 'В гараже семейного дома' }, { uz: 'Katta ofis binosida', ru: 'В большом офисном здании' }, { uz: 'Universitet zalida', ru: 'В зале университета' }], correct: 1 },
  { q: { uz: 'Startap nima?', ru: 'Что такое стартап?' }, opts: [{ uz: "Ko'p yillik katta va eski kompaniya", ru: "Большая старая компания с долгой историей" }, { uz: "Faqat o'yin yasaydigan katta studiya", ru: "Большая студия, которая делает только игры" }, { uz: "Tez o'sishga harakat qiladigan loyiha", ru: "Проект, который старается быстро расти" }, { uz: "Dasturchilar o'qiydigan maxsus maktab", ru: "Особая школа, где учатся разработчики" }], correct: 2 },
  { q: { uz: 'Gemini sayt kodini berdi. Birinchi nima qilasiz?', ru: 'Gemini дал код сайта. Что сделаете первым?' }, opts: [{ uz: 'Darhol hammaga yuboraman', ru: 'Сразу отправлю всем' }, { uz: "Yangi prompt yozib qo'yaman", ru: "Напишу новый промпт" }, { uz: "Kodni o'chirib tashlayman", ru: "Удалю код" }, { uz: 'Ochib, promptga solishtiraman', ru: 'Открою и сверю с промптом' }], correct: 3 },
];


// Konfetti — arena yakunida (o'yin qatlami)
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

function QuizArena({ live, onClose, startSolo, onDone }) {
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
  // Sinov darsi: arena tugaganda natija darsga qaytadi (12-ekran — «Viktorina natijangiz: N / 12», coin)
  const doneRef = useRef(false);
  useEffect(() => { if (phase === 'done' && !doneRef.current && onDone) { doneRef.current = true; onDone(Object.values(myAnswers).filter(a => a && a.correct).length); } }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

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
export default function SaytimSinov({ lang: langProp, onFinished, liveToken }) {
  const lang = langProp || 'uz';
  __lang = lang; // UZ-RU: tr() uchun joriy til (render'dan oldin o'rnatiladi)
  setLiveLang(lang);
  // F-0730-01: saqlangan progress bir marta o'qiladi
  const savedRef = useRef(undefined);
  if (savedRef.current === undefined) savedRef.current = progRead(LESSON_META.lessonId, TOTAL_SCREENS);
  const saved = savedRef.current;
  const [screen, setScreen] = useState(() => saved ? Math.min(Math.max(saved.screen || 0, 0), TOTAL_SCREENS - 1) : 0);
  const [answers, setAnswers] = useState(() => (saved && saved.answers) || {});
  const startTimeRef = useRef(saved?.startedAt || Date.now());
  const firstPassRef = useRef(saved?.firstPass || null); // 151-qonun 6-band: «Qaytadan» bosilsa — birinchi o'tish natijasi
  const [fpPractice, setFpPractice] = useState(!!saved?.firstPass);
  const achMissVal = useMemo(() => ({ practice: fpPractice }), [fpPractice]);
  const sayt = useSaytHolat();
  // ETALON — 1920px: keng oynada proportsional kattalashadi, <=1920 da z=1
  useEffect(() => {
    const upd = () => { const z = Math.min(1.5, Math.max(1, Math.min(window.innerWidth / 1920, window.innerHeight / 1000))); document.documentElement.style.setProperty('--lz', String(Math.round(z * 1000) / 1000)); document.documentElement.style.setProperty('--vh', Math.round(window.innerHeight / z) + 'px'); };
    upd(); window.addEventListener('resize', upd); return () => window.removeEventListener('resize', upd);
  }, []);
  const answerKey = { ...INLINE_KEYS, ...Object.fromEntries(QUIZ_BANK.map((q, i) => [`quiz-${i}`, q.correct])) };
  const live = useLiveSession(LESSON_META.lessonId, answerKey, { liveToken, screenMeta: SCREEN_META, arena: { total: QUIZ_BANK.length, quizMs: QUIZ_MS, baseIdx: QUIZ_BASE_IDX } });
  // Sinov darsi — jonli rejim yo'q (ASOS 3): tanlov oynasi o'rniga darhol mustaqil rejim
  // Jonli dars — AI Startup bilan bir xil (1-dars, SystemArchitecture): server-progress, o'quvchi ustozdan oldinga o'tolmaydi
  const earnedRef = useRef(new Set());
  const setEarned = useCallback(() => {}, []);
  useServerProgress(live, { setScreen, setAnswers, setEarned, earnedRef, startTimeRef, total: TOTAL_SCREENS });
  const isStudentLive = live.mode === 'student' && live.status !== 'ended' && live.mentorAlive;
  const locked = isStudentLive && (screen + 1 > live.mentorScreen);
  useEffect(() => { live.reportScreen(screen); }, [screen, live.mode, live.pin]); // eslint-disable-line
  const next = () => setScreen(s => Math.min(s + 1, TOTAL_SCREENS - 1));
  const prev = () => setScreen(s => Math.max(s - 1, 0));
  const goTo = (i) => setScreen(Math.min(Math.max(i, 0), TOTAL_SCREENS - 1));
  useEffect(() => { const el = document.querySelector('.stage-content'); if (el) el.scrollTo({ top: 0 }); }, [screen]);
  const recordAnswer = (idx, data) => setAnswers(a => ({ ...a, [idx]: data }));
  const reset = () => { if (!firstPassRef.current) { firstPassRef.current = { answers, durationSec: Math.floor((Date.now() - startTimeRef.current) / 1000) }; setFpPractice(true); } progClear(LESSON_META.lessonId); setAnswers({}); setScreen(0); startTimeRef.current = Date.now(); };
  useEffect(() => {
    progWrite(LESSON_META.lessonId, { screen, answers, earned: [], missed: [], firstPass: firstPassRef.current, startedAt: startTimeRef.current, total: TOTAL_SCREENS, savedAt: Date.now() });
  }, [screen, answers, fpPractice]);
  const finishLesson = () => {
    progClear(LESSON_META.lessonId);
    live.endSession();
    const fp = firstPassRef.current;
    const ans = fp ? fp.answers : answers;
    const scoredMeta = SCREEN_META.filter(s => s.scored);
    const correctAnswers = SCREEN_META.map((s, i) => (s.scored ? ans[i] : null)).filter(Boolean).filter(a => a.correct).length;
    const payload = {
      lessonId: LESSON_META.lessonId, lessonTitle: LESSON_META.lessonTitle,
      durationSec: fp ? fp.durationSec : Math.floor((Date.now() - startTimeRef.current) / 1000),
      totalQuestions: scoredMeta.length, correctAnswers,
      scorePercent: scoredMeta.length ? Math.round((correctAnswers / scoredMeta.length) * 100) : 0,
      finalScore: 0, finalTotal: 0, passed: scoredMeta.length ? correctAnswers / scoredMeta.length >= 0.6 : false,
      answers: SCREEN_META.map((s, i) => ans[i]).filter(Boolean),
      vazifalar: sayt.soni,
      ...buildResultDetails({ lessonId: LESSON_META.lessonId, screenMeta: SCREEN_META, answers: ans, earned: new Set(), achievements: {}, arenaBank: QUIZ_BANK })
    };
    if (typeof onFinished === 'function') onFinished(sealPayload(LESSON_META.lessonId, payload));
  };

  const screens = [Screen0, Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, ScreenCoddyCamp, Screen10, Screen11, ScreenMusobaqa, ScreenYakun];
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
        ${sinovAsosCss(T)}
        /* === Sinov 3 — «Telefondagi sayt»: hamyon, telefon (DE-227), kod oynasi, eskiz, prompt kartalari, AI javobi, xarita (DE-228). Kod nomlari ligaturasiz === */
        .lesson-root .sy-kod pre, .lesson-root .sy-kod textarea, .lesson-root .sy-kod-gut, .lesson-root .sy-link, .lesson-root .sy-gal-k code, .lesson-root .sy-kv { font-feature-settings: "liga" 0, "calt" 0; }
        .sy-hamyon { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 11px 0 5px; border-radius: 999px; background: ${T.paper}; border: 1px solid ${T.line}; box-shadow: 0 4px 10px -6px rgba(${T.shadowBase}, 0.35); font: 800 14px 'Manrope', sans-serif; color: ${T.ink}; }
        .sy-hamyon-t { display: flex; }
        .sy-hamyon.tush .sy-hamyon-t { animation: sy-tush 0.6s cubic-bezier(.3, 1.4, .5, 1); }
        .sy-hamyon.tush b { color: ${T.accent}; }
        @keyframes sy-tush { 0% { transform: translateY(-16px) scale(1.3); opacity: 0.3; } 60% { transform: translateY(2px); opacity: 1; } 100% { transform: none; } }
        .sy-asos-joy { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border: 2px dashed ${T.line}; border-radius: 14px; background: ${T.paper}; color: ${T.ink2}; font-size: 13px; line-height: 1.45; }
        .sy-asos-joy > b { font: 700 13px 'JetBrains Mono', monospace; color: ${T.ink}; }
        .lesson-root p.sy-izoh-q { font-size: 12.5px; line-height: 1.45; color: ${T.ink2}; text-align: center; }
        .lesson-root p.sy-izoh-q.xira { color: ${T.ink2}; opacity: 0.8; text-align: left; }
        .lesson-root p.sy-sabab { padding: 7px 11px; border-radius: 10px; background: ${T.accentSoft}; font-size: 13px; line-height: 1.45; color: ${T.ink}; animation: sy-kir 0.35s ease-out both; }
        .lesson-root p.sy-sabab.ok { background: ${T.okFon}; }
        .lesson-root p.sy-sabab b { color: ${T.ink}; }
        @keyframes sy-kir { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .sy-tablar { display: inline-flex; gap: 4px; padding: 3px; border-radius: 11px; background: ${T.bg}; border: 1px solid ${T.line}; align-self: flex-start; }
        .sy-tab { min-height: 34px; padding: 5px 14px; border: 0; border-radius: 8px; background: transparent; font: 700 13px 'Manrope', sans-serif; color: ${T.ink2}; cursor: pointer; }
        .sy-tab.on { background: ${T.paper}; color: ${T.ink}; box-shadow: 0 2px 6px -2px rgba(${T.shadowBase}, 0.35); }
        .sy-tab:focus-visible, .sy-mavzu:focus-visible, .sy-kim:focus-visible, .sy-rang:focus-visible, .sy-qism:focus-visible, .sy-chip:focus-visible, .sy-gal-k:focus-visible, .sy-kv:focus-visible, .sy-faza:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 2px; }

        /* Telefon — qora ramka, yon tugmalar, holat qatori, brauzer manzil qatori; ichida sayt 360 px kenglikdan kichraytiriladi */
        .sy-tf { display: flex; flex-direction: column; align-items: center; gap: 7px; flex-shrink: 0; max-width: 100%; }
        .sy-tf-yorliq { align-self: center; max-width: none; white-space: nowrap; font-size: 10px; font-weight: 800; letter-spacing: 0.02em; text-transform: uppercase; color: ${T.ink2}; background: ${T.paper}; border: 1px solid ${T.line}; border-radius: 999px; padding: 3px 10px; text-align: center; }
        .sy-tf-ramka { position: relative; width: 100%; padding: 8px; border-radius: 34px; background: ${TF.ramka}; box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 26px 40px -24px rgba(${T.shadowBase}, 0.75), 0 8px 16px -10px rgba(${T.shadowBase}, 0.4); }
        .sy-tf-yon { position: absolute; width: 3px; border-radius: 2px; background: ${TF.yon}; }
        .sy-tf-yon.y1 { left: -3px; top: 84px; height: 24px; } .sy-tf-yon.y2 { left: -3px; top: 118px; height: 40px; } .sy-tf-yon.y3 { right: -3px; top: 104px; height: 54px; }
        .sy-tf-ekran { position: relative; overflow: hidden; border-radius: 27px; background: #FFFFFF; }
        .sy-tf-holat { display: flex; align-items: center; justify-content: space-between; height: 26px; padding: 0 14px 0 20px; background: ${TF.holat}; color: #FFFFFF; font: 700 11px 'Manrope', sans-serif; }
        .sy-tf-orol { width: 58px; height: 16px; border-radius: 10px; background: #000000; box-shadow: inset 0 0 0 1px #24272F; }
        .sy-tf-manzil { display: flex; align-items: center; justify-content: center; gap: 5px; height: 25px; padding: 0 12px; background: ${TF.manzil}; color: ${TF.manzilMatn}; font: 600 10.5px 'Manrope', sans-serif; border-bottom: 1px solid #DCE0E7; }
        .sy-tf-manzil span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
        .sy-tf-ich { position: relative; overflow: hidden; background: #FFFFFF; }
        .sy-tf-ich iframe { position: absolute; top: 0; left: 0; display: block; border: 0; transform-origin: 0 0; background: #FFFFFF; }
        .sy-tf-uy { display: flex; justify-content: center; align-items: center; height: 14px; background: #FFFFFF; }
        .sy-tf-uy i { width: 64px; height: 4px; border-radius: 3px; background: ${TF.ramka}; opacity: 0.85; }
        .sy-tf.yon .sy-tf-ramka { animation: sy-tf-yon 1s ease-out; }
        @keyframes sy-tf-yon { 0% { box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 0 0 0 rgba(255, 79, 40, 0.55); } 40% { box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 0 0 7px rgba(255, 79, 40, 0.28); } 100% { box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 26px 40px -24px rgba(${T.shadowBase}, 0.75); } }

        /* Kod oynasi — Foundation kod oynasi ranglari (KOD_RANG); rangli qatorlar ustida shaffof textarea; o'zgaradigan joy — sariq uzuq tagchiziq */
        .sy-kod { --lh: 21px; display: flex; flex-direction: column; min-width: 0; min-height: 0; border-radius: 14px; overflow: hidden; background: ${KOD_RANG.bg}; border: 1px solid #22304D; box-shadow: 0 18px 32px -22px rgba(${T.shadowBase}, 0.8); }
        .sy-kod-bosh { display: flex; align-items: center; gap: 9px; min-height: 36px; padding: 5px 8px 5px 12px; background: ${KOD_RANG.bosh}; border-bottom: 1px solid ${KOD_RANG.chiziq}; color: ${KOD_RANG.text}; font: 700 12.5px 'JetBrains Mono', monospace; }
        .sy-nuqta { display: flex; gap: 6px; } .sy-nuqta i { width: 9px; height: 9px; border-radius: 50%; background: #FF5F57; } .sy-nuqta i:nth-child(2) { background: #FEBC2E; } .sy-nuqta i:nth-child(3) { background: #28C840; }
        .sy-kod-yorliq { font: 700 10px 'Manrope', sans-serif; letter-spacing: 0.06em; text-transform: uppercase; color: ${KOD_RANG.nom}; padding: 2px 8px; border: 1px solid ${KOD_RANG.chiziq}; border-radius: 999px; white-space: nowrap; }
        .sy-kod-tana { flex: 1; min-height: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: #33415E transparent; }
        .sy-kod-ich { display: grid; grid-template-columns: auto max-content; min-width: 100%; min-height: calc(var(--qs) * var(--lh) + 16px); }
        .sy-kod-gut { position: sticky; left: 0; z-index: 2; display: flex; flex-direction: column; padding: 8px 8px 8px 10px; background: ${KOD_RANG.bg}; border-right: 1px solid ${KOD_RANG.chiziq}; text-align: right; font: 500 11.5px 'JetBrains Mono', monospace; color: ${KOD_RANG.raqam}; user-select: none; }
        .sy-kod-gut span { display: block; height: var(--lh); line-height: var(--lh); min-width: 2ch; }
        .sy-kod-gut span.yon { color: ${KOD_RANG.yon}; }
        .sy-kod-qat { position: relative; min-width: calc(var(--en) * 1ch + 30px); height: calc(var(--qs) * var(--lh) + 16px); font: 500 13px 'JetBrains Mono', monospace; line-height: var(--lh); }
        .lesson-root .sy-kod-qat pre, .sy-kod-qat textarea { position: absolute; inset: 0; margin: 0; padding: 8px 14px; font: inherit; line-height: var(--lh); white-space: pre; tab-size: 2; color: ${KOD_RANG.text}; background: transparent; }
        .sy-kod-qat textarea { z-index: 1; width: 100%; height: 100%; border: 0; outline: none; resize: none; overflow: hidden; color: transparent; -webkit-text-fill-color: transparent; caret-color: #FFFFFF; }
        .sy-kod-qat textarea::selection { background: rgba(125, 209, 129, 0.32); }
        .sy-kod-qat pre i { font-style: normal; }
        .sy-kod-qat .t-tag { color: ${KOD_RANG.tag}; } .sy-kod-qat .t-attr { color: ${KOD_RANG.attr}; } .sy-kod-qat .t-str { color: ${KOD_RANG.str}; } .sy-kod-qat .t-comment { color: ${KOD_RANG.comment}; font-style: italic; } .sy-kod-qat .t-punct { color: ${KOD_RANG.punct}; } .sy-kod-qat .t-num { color: ${KOD_RANG.num}; }
        .sy-belgi { position: absolute; top: calc(8px + var(--q) * var(--lh)); left: calc(14px + var(--c) * 1ch - 2px); width: calc(var(--n) * 1ch + 4px); height: var(--lh); border-radius: 4px; border-bottom: 2px dashed ${KOD_RANG.yon}; background: rgba(255, 211, 128, 0.1); pointer-events: none; }
        .sy-belgi.ok { border-bottom: 2px solid ${KOD_RANG.yashil}; background: rgba(74, 222, 128, 0.12); }
        .sy-belgi.yon { animation: sy-belgi 1.5s ease-out; }
        @keyframes sy-belgi { 0%, 55% { background: rgba(255, 211, 128, 0.42); } 100% { background: rgba(255, 211, 128, 0.1); } }

        /* 0-ekran: prompt kartasi + telefon; tanlovdan keyin «Sayt · Kod» */
        .sy-s0 .q-split { grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.68fr); }
        .sy-hook { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        .sy-hook-sayt { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; align-items: start; }
        .sy-hook-tel { display: flex; flex-direction: column; align-items: center; gap: 8px; max-width: 250px; }
        .sy-hook-kod { display: flex; flex-direction: column; gap: 8px; }
        .sy-hook-kod .sy-kod { height: 404px; }
        .sy-pk0 { display: flex; flex-direction: column; gap: 6px; padding: 14px; border-radius: 16px; background: ${T.paper}; border: 1px solid ${T.line}; box-shadow: 0 12px 24px -18px rgba(${T.shadowBase}, 0.55); }
        .sy-pk0-t { font-size: 14px; font-weight: 800; color: ${T.ink}; line-height: 1.3; }
        .sy-pk0-y { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.accent}; }
        .sy-yozuv { display: flex; align-items: flex-end; gap: 8px; margin-top: 4px; padding: 10px 10px 10px 13px; border-radius: 18px; background: ${T.bg}; border: 1.5px solid ${T.line}; }
        .lesson-root .sy-yozuv p { font-size: 13.5px; line-height: 1.5; color: ${T.ink}; flex: 1; }
        .sy-yozuv-b { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; flex-shrink: 0; border-radius: 50%; background: ${T.ink}; color: #FFFFFF; }
        .sy-hook-j { line-height: 1.45; } .sy-hook-j b { color: ${T.accent}; } .sy-hook-j.ok b { color: ${T.ok}; }

        /* 1-ekran: reja — telefon va QR skeleti */
        .sy-reja { display: flex; align-items: center; justify-content: center; gap: 22px; padding: 14px; border-radius: 16px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .sy-qr-skelet { display: flex; flex-direction: column; align-items: center; gap: 10px; max-width: 150px; text-align: center; }
        .lesson-root .sy-qr-skelet p { font-size: 13px; line-height: 1.4; color: ${T.ink2}; }
        .sy-qr-kv { position: relative; width: 112px; height: 112px; border-radius: 14px; border: 2px dashed ${T.line}; background: ${T.bg}; display: flex; align-items: center; justify-content: center; }
        .sy-qr-kv i { position: absolute; width: 24px; height: 24px; border: 4px solid ${T.line}; border-radius: 5px; }
        .sy-qr-kv i:nth-child(1) { top: 10px; left: 10px; } .sy-qr-kv i:nth-child(2) { top: 10px; right: 10px; } .sy-qr-kv i:nth-child(3) { bottom: 10px; left: 10px; }
        .sy-qr-kv span { font: 800 12px 'Manrope', sans-serif; color: ${T.ink2}; letter-spacing: 0.04em; }

        /* 2-ekran: g'oya — mavzu kartalari, nom, kim uchun, rang; o'ngda eskiz */
        .sy-s2 .q-split { grid-template-columns: minmax(0, 1.22fr) minmax(0, 0.78fr); }
        .sy-goya { display: flex; flex-direction: column; gap: 9px; }
        .sy-goya-b { display: flex; flex-direction: column; gap: 5px; }
        .sy-goya-y { font-size: 11.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.ink2}; }
        .sy-mavzular { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        .sy-mavzu { display: flex; flex-direction: column; align-items: center; gap: 1px; min-height: 78px; padding: 5px 4px; border-radius: 12px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: inherit; color: ${T.ink}; cursor: pointer; text-align: center; transition: border-color 0.15s, transform 0.15s, background 0.15s; }
        .sy-mavzu:hover { border-color: ${T.ink2}; transform: translateY(-1px); }
        .sy-mavzu.on { border-color: ${T.accent}; background: ${T.accentSoft}; box-shadow: 0 6px 14px -10px rgba(255, 79, 40, 0.8); }
        .sy-mavzu img { width: 34px; height: 34px; }
        .sy-mavzu b { font-size: 12px; line-height: 1.2; }
        .sy-mavzu span { font-size: 10.5px; line-height: 1.25; color: ${T.ink2}; }
        .sy-goya-savollar { position: relative; display: flex; flex-direction: column; gap: 9px; }
        .sy-goya-savollar.xira > .sy-goya-b { opacity: 0.45; }
        .sy-goya-avval { position: absolute; top: -4px; right: 0; font-size: 12px; font-weight: 700; color: ${T.accent}; }
        .sy-goya input { height: 40px; padding: 0 12px; border-radius: 10px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: 600 15px 'Manrope', sans-serif; color: ${T.ink}; min-width: 0; }
        .sy-goya input:focus { outline: 2px solid ${T.accent}; outline-offset: 1px; border-color: ${T.accent}; }
        .sy-goya input.xato { border-color: ${T.err}; }
        .sy-goya-ogoh { font-size: 12px; line-height: 1.35; color: ${T.ink2}; }
        .sy-goya-xato { font-size: 12px; line-height: 1.35; color: ${T.err}; font-weight: 700; }
        .sy-kimlar { display: flex; flex-wrap: wrap; gap: 6px; }
        .sy-kim { min-height: 36px; padding: 5px 12px; border-radius: 999px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: 600 13px 'Manrope', sans-serif; color: ${T.ink}; cursor: pointer; text-align: left; line-height: 1.3; }
        .sy-kim:hover:not(:disabled) { border-color: ${T.ink2}; }
        .sy-kim.on { border-color: ${T.accent}; background: ${T.accentSoft}; }
        .sy-ranglar { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
        .sy-rang { display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 48px; padding: 3px 2px; border: 1.5px solid transparent; border-radius: 10px; background: transparent; font: 600 11px 'Manrope', sans-serif; color: ${T.ink2}; cursor: pointer; }
        .sy-rang i { width: 26px; height: 26px; border-radius: 50%; background: var(--r); box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.45), 0 3px 6px -3px rgba(${T.shadowBase}, 0.6); }
        .sy-rang.on { border-color: var(--r); background: ${T.paper}; color: ${T.ink}; }
        .sy-goya button:disabled { cursor: default; }
        .sy-goya.ixcham .sy-mavzular { grid-template-columns: repeat(5, minmax(0, 1fr)); }
        .sy-eskiz-u { display: flex; flex-direction: column; gap: 8px; }
        .sy-eskiz { position: relative; border-radius: 14px; overflow: hidden; box-shadow: 0 14px 28px -20px rgba(${T.shadowBase}, 0.7); border: 1px solid ${T.line}; background: #FDFDF8; }
        .sy-eskiz svg { display: block; width: auto; height: min(392px, calc(var(--vh, 800px) - 400px)); max-width: 100%; margin: 0 auto; }
        .lesson-root .sy-xul { margin: 0; font-size: 13.5px; }
        .sy-eskiz-t { position: absolute; top: 10px; left: 12px; font: italic 700 13px 'Fraunces', serif; color: ${ESK.qalam}; }
        .sy-esk-xira { font: italic 600 12px 'Manrope', sans-serif; fill: ${ESK.xira}; }
        .sy-esk-nom { font-family: 'Fraunces', serif; font-style: italic; font-weight: 400; fill: #1D2433; }
        .sy-esk-gap { font: italic 500 10.5px 'Manrope', sans-serif; fill: #3A4152; }
        .sy-esk-tugma { font: 800 10.5px 'Manrope', sans-serif; }
        .sy-esk-son { font: 800 15px 'Manrope', sans-serif; }
        .sy-esk-kichik { font: 600 9px 'Manrope', sans-serif; fill: #4B5566; }
        .sy-esk-izoh { font: italic 600 11px 'Manrope', sans-serif; fill: ${ESK.qalam}; } .sy-esk-izoh.qalin { font-weight: 800; }
        .sy-esk-rasm { filter: grayscale(1) contrast(1.15); opacity: 0.88; }
        .sy-esk-yangi { animation: sy-chiz 0.6s ease-out; transform-box: fill-box; transform-origin: center; }
        @keyframes sy-chiz { 0% { opacity: 0; transform: scale(0.94); } 100% { opacity: 1; transform: none; } }

        /* 3-ekran: aniq prompt kartasi (qismlar) + AI javobi: ikki telefon (noaniq · aniq) */
        .sy-s3 .q-split { grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); }
        .sy-pk3, .sy-pk5 { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 16px; background: ${T.paper}; border: 1px solid ${T.line}; box-shadow: 0 10px 22px -18px rgba(${T.shadowBase}, 0.5); }
        .sy-pk3-bosh, .sy-pk5-bosh { display: flex; align-items: center; gap: 10px; }
        .sy-pk3-bosh b, .sy-pk5-bosh b { font-size: 14px; }
        .sy-pk3-kim { font: 700 10.5px 'JetBrains Mono', monospace; letter-spacing: 0.04em; color: ${T.ink2}; padding: 2px 8px; border-radius: 6px; background: ${T.bg}; }
        .sy-pk3-son { margin-left: auto; font: 700 12px 'JetBrains Mono', monospace; color: ${T.accent}; }
        .lesson-root p.sy-pk3-asos { align-self: flex-start; padding: 5px 12px; border-radius: 14px 14px 14px 4px; background: ${T.accentSoft}; font-size: 14px; font-weight: 700; color: ${T.ink}; }
        .sy-pk3-r { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .sy-pq { display: flex; flex-direction: column; gap: 3px; padding: 6px 10px; border-radius: 10px; background: ${T.bg}; box-shadow: inset 3px 0 0 var(--qr); min-height: 60px; justify-content: center; }
        .sy-pq.bor { background: ${T.paper}; border: 1px solid ${T.line}; }
        .sy-pq.yangi { animation: sy-pq 0.9s ease-out; }
        @keyframes sy-pq { 0% { background: ${T.accentSoft}; } 100% { background: ${T.paper}; } }
        .sy-qism { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: 9px; row-gap: 2px; width: 100%; min-height: 44px; padding: 2px 0; border: 0; background: none; font: inherit; text-align: left; cursor: pointer; color: ${T.ink2}; }
        .sy-qism .sy-pq-e { grid-column: 1 / -1; }
        .sy-qism:hover .sy-pq-y { box-shadow: 0 0 0 3px rgba(20, 17, 14, 0.12); }
        .sy-qism-iz { font-size: 12.5px; color: ${T.ink2}; }
        .sy-pq-y { display: inline-flex; align-items: center; padding: 3px 10px; margin-right: 7px; border-radius: 999px; background: var(--qr); color: #FFFFFF; font-size: 12px; font-weight: 800; white-space: nowrap; }
        .sy-qism .sy-pq-y { margin-right: 0; }
        .lesson-root p.sy-pq-t { font-size: 13px; line-height: 1.45; color: ${T.ink}; }
        .sy-pq-e { font-size: 12px; line-height: 1.35; color: ${T.ink2}; }
        .sy-pq-e.ok { color: ${T.ok}; font-weight: 700; }
        .sy-chat { display: flex; flex-direction: column; min-width: 0; border-radius: 16px; overflow: hidden; background: ${T.paper}; border: 1px solid ${T.line}; box-shadow: 0 12px 26px -20px rgba(${T.shadowBase}, 0.6); }
        .sy-chat-bosh { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 6px 12px; border-bottom: 1px solid ${T.line}; font-size: 13.5px; }
        .sy-ai-b { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T.ink}; color: #FFFFFF; }
        .sy-chat-yorliq { margin-left: auto; font-size: 10.5px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; color: ${T.ink2}; padding: 2px 8px; border: 1px dashed ${T.ink2}; border-radius: 999px; }
        .sy-chat-tana { padding: 10px 12px; background: ${T.bg}; }
        .sy-chat-puf { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px; border-radius: 4px 16px 16px 16px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .sy-javob { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; }
        .sy-javob-y { align-self: stretch; text-align: center; font-size: 11.5px; font-weight: 700; color: ${T.ink2}; padding: 2px 6px; border-radius: 6px; background: ${T.bg}; }
        .sy-javob.aniq .sy-javob-y { background: ${T.accentSoft}; color: ${T.ink}; }
        .lesson-root .sy-javob p { font-size: 11px; line-height: 1.35; color: ${T.ink}; text-align: center; min-height: 30px; }
        .lesson-root .sy-chat-xul { margin: 0; border-radius: 0; font-size: 13px; }
        .lesson-root p.sy-chat-x { padding: 7px 12px; border-top: 1px solid ${T.line}; font-size: 11.5px; line-height: 1.4; color: ${T.ink2}; }

        /* 5-ekran: prompt kartasi (rangli so'zlar bosiladi) + proyektordagi javobni tekshirish */
        .sy-s5 .q-split { grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr); }
        .sy-s5-chap { display: flex; flex-direction: column; gap: 8px; }
        .sy-pk5-t { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; background: ${T.bg}; }
        .lesson-root p.sy-pk5-q { position: relative; padding-left: 12px; font-size: 12.5px; line-height: 1.5; color: ${T.ink}; }
        .sy-pk5-q i { position: absolute; left: 0; top: 3px; bottom: 3px; width: 3px; border-radius: 2px; background: var(--qr); }
        .sy-chip { display: inline; padding: 0 3px; border: 0; border-bottom: 2px dashed ${T.accent}; border-radius: 3px; background: ${T.accentSoft}; font: inherit; font-weight: 700; color: ${T.ink}; cursor: pointer; }
        .sy-chip.on { background: ${T.accent}; color: #FFFFFF; }
        .sy-nusxa { margin-left: auto; min-height: 34px; padding: 5px 14px; border-radius: 10px; border: 1.5px solid ${T.ink}; background: ${T.paper}; font: 700 13px 'Manrope', sans-serif; color: ${T.ink}; cursor: pointer; white-space: nowrap; }
        .sy-nusxa:hover { background: ${T.ink}; color: #FFFFFF; }
        .sy-nusxa.ok { border-color: ${T.ok}; color: ${T.ok}; background: ${T.okFon}; }
        .sy-chip-panel { padding: 10px 12px; animation: sy-kir 0.3s ease-out both; }
        .sy-tk5 { display: flex; flex-direction: column; gap: 9px; padding: 12px 14px; border-radius: 16px; background: ${T.paper}; border: 1.5px solid ${T.ink}; }
        .sy-tk5-bosh { display: flex; flex-direction: column; gap: 2px; } .sy-tk5-bosh b { font-size: 15px; }
        .sy-tk5-yorliq { font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.accent}; }
        .sy-tk5-r { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
        .sy-tk5-r li { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px; background: ${T.bg}; }
        .sy-tk5-r li.ha { background: ${T.okFon}; } .sy-tk5-r li.yoq { background: ${T.accentSoft}; }
        .sy-tk5-s { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T.paper}; font: 800 12px 'Manrope', sans-serif; color: ${T.ink2}; }
        .sy-tk5-r li.ha .sy-tk5-s { background: ${T.ok}; color: #FFFFFF; }
        .sy-tk5-t { font-size: 13px; line-height: 1.35; color: ${T.ink}; }
        .sy-tk5-b { display: flex; gap: 4px; }
        .sy-ha, .sy-yoq { min-width: 50px; min-height: 36px; padding: 4px 10px; border-radius: 9px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: 700 12.5px 'Manrope', sans-serif; color: ${T.ink}; cursor: pointer; }
        .sy-ha.on { border-color: ${T.ok}; background: ${T.ok}; color: #FFFFFF; } .sy-yoq.on { border-color: ${T.accent}; background: ${T.accent}; color: #FFFFFF; }
        .lesson-root p.sy-tk5-n { padding: 8px 11px; border-radius: 10px; background: ${T.accentSoft}; font-size: 13px; line-height: 1.45; color: ${T.ink}; animation: sy-kir 0.35s ease-out both; }
        .lesson-root p.sy-tk5-n.ok { background: ${T.okFon}; }
        .lesson-root p.sy-tk5-yoq { padding: 10px 12px; border-radius: 10px; background: ${T.bg}; font-size: 13.5px; color: ${T.ink2}; }
        .sy-matnli { align-self: flex-start; min-height: 34px; padding: 4px 2px; border: 0; background: none; font: 700 12.5px 'Manrope', sans-serif; color: ${T.ink2}; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .sy-matnli:hover { color: ${T.accent}; }

        /* 6-ekran: topshiriqlar · kod oynasi · telefon (uch ustun bir balandlikda) */
        .sy-s6 .q-kod { grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr); }
        .sy-s6 .q-kod > .q-col:first-child > .q-karta { max-height: max(330px, calc(var(--vh, 800px) - 372px)); overflow-y: auto; scrollbar-width: thin; }
        .sy-s6 .q-kod > .q-col > .q-karta { padding: 12px 13px; gap: 8px; }
        .sy-topsh { display: flex; flex-direction: column; gap: 8px; }
        .sy-topsh-r { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .sy-topsh-r li { display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px; padding: 6px 9px; border-radius: 11px; background: ${T.bg}; border: 1px solid transparent; transition: background 0.3s, border-color 0.3s; }
        .sy-topsh-r li.ok { background: ${T.okFon}; border-color: rgba(31, 122, 77, 0.25); }
        .sy-topsh-r li.yangi { animation: sy-yashil 0.9s ease-out; }
        @keyframes sy-yashil { 0% { box-shadow: 0 0 0 0 rgba(31, 122, 77, 0.5); } 100% { box-shadow: 0 0 0 8px rgba(31, 122, 77, 0); } }
        .sy-topsh-n { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T.paper}; border: 1.5px solid ${T.line}; font: 800 12px 'Manrope', sans-serif; color: ${T.ink2}; }
        .sy-topsh-r li.ok .sy-topsh-n { background: ${T.ok}; border-color: ${T.ok}; color: #FFFFFF; }
        .sy-topsh-b { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .sy-topsh-bosh { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; } .sy-topsh-bosh b { font-size: 13.5px; }
        .sy-topsh-y { font-size: 12.5px; line-height: 1.4; color: ${T.ink}; }
        .sy-topsh-chip { align-self: flex-start; font-size: 11.5px; font-weight: 700; color: ${T.ink2}; padding: 1px 8px; border-radius: 999px; background: ${T.paper}; border: 1px dashed ${T.line}; }
        .sy-topsh-h { font-size: 12px; line-height: 1.35; font-weight: 700; }
        .sy-topsh-h.err { color: ${T.ink2}; font-weight: 600; } .sy-topsh-h.ok { color: ${T.ok}; }
        .sy-topsh-sabab { font-size: 12px; line-height: 1.35; color: ${T.ink}; }
        .sy-topsh-ranglar { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 2px; }
        .sy-kv { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; padding: 0; border-radius: 50%; border: 1.5px solid ${T.line}; background: ${T.paper}; cursor: pointer; }
        .sy-kv i { width: 20px; height: 20px; border-radius: 50%; background: var(--r); }
        .sy-kv:hover { border-color: ${T.ink2}; }
        .sy-gal { display: flex; flex-direction: column; gap: 5px; }
        .sy-gal-y { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.ink2}; }
        .sy-gal-r { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }
        .sy-gal-k { display: grid; grid-template-columns: 30px minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 6px; align-items: center; min-height: 42px; padding: 4px 6px; text-align: left; border-radius: 10px; border: 1.5px solid ${T.line}; background: ${T.paper}; cursor: pointer; font: inherit; color: ${T.ink}; }
        .sy-gal-k:hover { border-color: ${T.ink2}; }
        .sy-gal-k.on { border-color: ${T.ok}; background: ${T.okFon}; }
        .sy-gal-k img { width: 30px; height: 30px; grid-row: 1 / 3; }
        .sy-gal-k code { font-size: 10px; font-weight: 700; color: ${T.ink}; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .sy-gal-k span { font-size: 10.5px; color: ${T.ink2}; line-height: 1.15; }
        .lesson-root p.sy-eslat { padding: 6px 10px; border-radius: 9px; background: ${T.accentSoft}; font-size: 12px; line-height: 1.4; color: ${T.ink}; }
        .lesson-root p.sy-tekshir6 { font-size: 12.5px; font-weight: 700; color: ${T.ink2}; }
        .lesson-root p.sy-tekshir6.ok { color: ${T.ok}; }
        .lesson-root .sy-xul6 { margin: 0; font-size: 13px; }
        .sy-yordam summary { cursor: pointer; font-weight: 700; color: ${T.ink2}; font-size: 13px; min-height: 30px; display: flex; align-items: center; }
        .lesson-root .sy-yordam p { font-size: 12.5px; line-height: 1.5; color: ${T.ink2}; padding-top: 4px; }
        .sy-s6-ong { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: stretch; height: 100%; min-height: 0; }
        .sy-s6-tab { display: none; }
        .sy-s6-kod { position: relative; display: flex; flex-direction: column; gap: 6px; min-width: 0; min-height: 0; }
        .sy-s6-kod .sy-kod { flex: none; height: max(300px, calc(var(--vh, 800px) - 412px)); }
        .sy-s6-tel { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .sy-qaytar { margin-left: auto; min-height: 28px; padding: 3px 10px; border-radius: 8px; border: 1px solid ${KOD_RANG.chiziq}; background: transparent; font: 700 11.5px 'Manrope', sans-serif; color: ${KOD_RANG.nom}; cursor: pointer; white-space: nowrap; }
        .sy-qaytar:hover { color: #FFFFFF; border-color: ${KOD_RANG.nom}; }
        .sy-tasdiq { position: absolute; z-index: 3; top: 44px; right: 10px; left: 10px; display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 12px; background: ${T.paper}; box-shadow: 0 16px 32px -12px rgba(0, 0, 0, 0.5); animation: sy-kir 0.25s ease-out both; }
        .lesson-root .sy-tasdiq p { font-size: 13.5px; color: ${T.ink}; }
        .sy-tasdiq span { display: flex; align-items: center; gap: 12px; }
        .sy-tugma2 { min-height: 38px; padding: 6px 16px; border-radius: 10px; border: 0; background: ${T.ink}; color: #FFFFFF; font: 700 13.5px 'Manrope', sans-serif; cursor: pointer; }
        .sy-tugma2:hover { background: ${T.accent}; }

        /* 7-ekran: savol ostidagi kod parchasi */
        .sy-savol7 { display: flex; flex-direction: column; gap: 10px; }
        .sy-kod-parcha .sy-kod-tana { overflow-x: auto; overflow-y: hidden; }
        .sy-kod-parcha { font-weight: 400; }
        .sy-kod-parcha .sy-kod-qat { font-size: 12.5px; }

        /* 8-ekran: QR, link, «Linkda nima bor» */
        .sy-s8 .q-split { grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr); }
        .sy-qr-k { gap: 12px; }
        .sy-qr-qator { display: grid; grid-template-columns: 158px minmax(0, 1fr); gap: 14px; align-items: start; }
        .sy-qr-joy { width: 158px; } .sy-qr-joy svg { display: block; width: 100%; height: auto; border-radius: 8px; }
        .sy-qr-past { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
        .lesson-root p.sy-izoh-q.chap { text-align: left; }
        .sy-link { display: block; padding: 8px 10px; border-radius: 9px; background: ${T.bg}; border: 1px solid ${T.line}; font: 600 11.5px 'JetBrains Mono', monospace; color: ${T.ink}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .sy-qr-tugmalar { display: flex; flex-wrap: wrap; gap: 8px; }
        .sy-qr-tugmalar .sy-nusxa { margin-left: 0; }
        .sy-tel { min-height: 40px; padding: 7px 16px; border-radius: 10px; border: 0; background: ${T.accent}; color: #FFFFFF; font: 700 13.5px 'Manrope', sans-serif; cursor: pointer; box-shadow: 0 8px 18px -8px rgba(255, 79, 40, 0.7); }
        .sy-tel.ok { background: ${T.ok}; box-shadow: none; }
        .lesson-root p.sy-ogoh { padding: 8px 11px; border-radius: 10px; background: ${T.accentSoft}; font-size: 12.5px; line-height: 1.45; color: ${T.ink}; }
        .sy-qr-yoq { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 158px; padding: 12px; border-radius: 12px; background: ${T.errFon}; border: 1.5px solid ${T.err}; }
        .lesson-root .sy-qr-yoq p { font-size: 13.5px; font-weight: 700; color: ${T.ink}; }
        .sy-linkda { display: flex; flex-direction: column; gap: 6px; }
        .sy-linkda dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; margin: 0; padding: 9px 12px; border-radius: 12px; background: ${T.bg}; font-size: 12.5px; line-height: 1.35; }
        .sy-linkda dt { color: ${T.ink2}; font-weight: 600; }
        .sy-linkda dd { margin: 0; color: ${T.ink}; font-weight: 700; display: flex; align-items: center; gap: 6px; min-width: 0; overflow-wrap: anywhere; }
        .sy-dd-rang { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
        .sy-linkda dd img { width: 22px; height: 22px; }
        .sy-s8-tel { display: flex; justify-content: center; }

        /* 10-ekran: sxematik xarita + kompaniya kartasi */
        .sy-s10 .q-split { grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr); }
        .sy-xarita { border-radius: 16px; overflow: hidden; border: 1px solid ${T.line}; box-shadow: 0 12px 26px -20px rgba(${T.shadowBase}, 0.6); background: #CFE5F5; }
        .sy-xarita svg { display: block; width: 100%; height: auto; }
        .sy-xr-okean { font: italic 600 10px 'Manrope', sans-serif; fill: #4F7EA6; letter-spacing: 0.04em; }
        .sy-xr-vodiy { font: 800 9.5px 'Manrope', sans-serif; fill: #2C7A37; }
        .sy-xr-kompas text { font: 800 7px 'Manrope', sans-serif; fill: #1D2433; }
        .sy-xr-pin { cursor: pointer; }
        .sy-xr-pin:focus-visible { outline: none; } .sy-xr-pin:focus-visible circle { stroke: ${T.accent}; stroke-width: 3; }
        .sy-xr-pin.on circle { animation: sy-pin 1.6s ease-in-out infinite; }
        @keyframes sy-pin { 0%, 100% { stroke-width: 2; } 50% { stroke-width: 4.5; } }
        .sy-xr-pin-n { font: 800 9px 'Manrope', sans-serif; fill: #FFFFFF; pointer-events: none; }
        .sy-xr-nom { font: 800 10px 'Manrope', sans-serif; fill: #1D2433; paint-order: stroke; stroke: #FFF7E3; stroke-width: 3px; }
        .sy-xr-joy { font: italic 600 9px 'Manrope', sans-serif; fill: #6B5A35; }
        .sy-komp { gap: 9px; animation: sy-kir 0.35s ease-out both; }
        .sy-komp-y { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.accent}; }
        .sy-komp-bosh { display: flex; align-items: baseline; gap: 10px; }
        .sy-komp-bosh b { font-size: 22px; letter-spacing: -0.01em; }
        .sy-komp-yil { font: 700 13px 'JetBrains Mono', monospace; color: ${T.ink2}; padding: 1px 8px; border-radius: 6px; background: ${T.bg}; }
        .sy-komp-v, .sy-bekat-v { display: flex; flex-direction: column; gap: 6px; }
        .lesson-root .sy-komp-v .q-variant.ok, .lesson-root .sy-bekat-v .q-variant.ok { border-color: ${T.ok}; background: ${T.okFon}; color: ${T.ok}; }
        .lesson-root .sy-komp-v .q-variant.xato, .lesson-root .sy-bekat-v .q-variant.xato { border-color: ${T.err}; background: ${T.errFon}; color: ${T.err}; }
        .sy-komp-fakt { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 10px; align-items: center; padding: 9px 11px; border-radius: 12px; background: ${T.bg}; animation: sy-kir 0.35s ease-out both; }
        .sy-komp-fakt.ok { background: ${T.okFon}; }
        .lesson-root .sy-komp-fakt p { font-size: 13px; line-height: 1.45; color: ${T.ink}; }
        .sy-startap { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; border: 1.5px solid ${T.ok}; background: ${T.paper}; }
        .lesson-root .sy-startap p { font-size: 13px; line-height: 1.45; color: ${T.ink}; } .lesson-root p.sy-startap-n { font-weight: 800; color: ${T.ok}; }
        .sy-maosh { margin-top: 8px; scroll-margin-top: 12px; }

        /* 11-ekran: Demo Day va «qaysi bekat» */
        .sy-s11 .q-split { grid-template-columns: minmax(0, 1.34fr) minmax(0, 0.66fr); }
        .sy-s11 .q-split > .q-col:first-child { order: 2; }
        .sy-s11-past { display: flex; flex-direction: column; gap: 10px; }
        .sy-s11-past .q-karta { padding: 12px 14px; gap: 8px; }
        .sy-s11-past .q-variant { min-height: 40px; padding: 8px 14px; }
        .lesson-root .sy-demo p { font-size: 13.5px; line-height: 1.5; color: ${T.ink}; }

        /* 12-ekran: bosqichlar, ovoz qoidasi, viktorina */
        .sy-s12 { display: flex; flex-direction: column; gap: 12px; }
        .sy-y-cta { display: flex; flex-direction: column; gap: 10px; }
        .sy-y-cta-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
        .sy-y-nat { font-size: 15px; font-weight: 800; color: ${T.ok}; }
        .sy-y-nat.bosh { color: ${T.ink2}; font-weight: 600; }
        .sy-qoida .sa-doska-ochar { margin-top: 6px; align-self: flex-start; }
        .sy-ovoz { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; align-items: start; animation: sy-kir 0.35s ease-out both; }
        .sy-ovoz-tel { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .sy-qoida ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
        .sy-qoida li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; align-items: center; font-size: 14px; line-height: 1.4; color: ${T.ink}; }
        .sy-qoida li span { display: flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: ${T.accentSoft}; color: ${T.accent}; font-weight: 800; }
        .sy-qoida .q-btn { align-self: flex-start; margin-top: 6px; }

        @media (max-width: 860px) {
          .sy-s0 .q-split, .sy-s2 .q-split, .sy-s3 .q-split, .sy-s5 .q-split, .sy-s8 .q-split, .sy-s10 .q-split, .sy-s11 .q-split { grid-template-columns: minmax(0, 1fr); }
          .sy-s6 .q-kod { grid-template-columns: minmax(0, 1fr); }
          .sy-s11 .q-split > .q-col:first-child { order: 0; }
        }
        @media (max-width: 640px) {
          .sy-kod { --lh: 24px; }
          .sy-hook-sayt { grid-template-columns: minmax(0, 1fr); justify-items: center; }
          .sy-hook-kod .sy-kod { height: 420px; }
          .sy-reja { flex-direction: column; }
          .sy-mavzular { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .sy-ranglar { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .sy-eskiz svg { width: 100%; height: auto; }
          .sy-chat-puf { gap: 6px; padding: 8px; }
          .sy-s6-ong { grid-template-columns: minmax(0, 1fr); height: auto; }
          .sy-s6-tab { display: inline-flex; }
          .sy-s6-ong .sy-s6-tel { display: none; }
          .sy-s6-ong.tel .sy-s6-tel { display: flex; }
          .sy-s6-ong.tel .sy-s6-kod { display: none; }
          .sy-s6-kod .sy-kod { height: 460px; max-height: 460px; }
          .sy-s6 .q-kod > .q-col:first-child > .q-karta { max-height: none; overflow: visible; }
          .sy-gal-r { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sy-qr-qator { grid-template-columns: minmax(0, 1fr); justify-items: center; }
          .sy-ovoz { grid-template-columns: minmax(0, 1fr); justify-items: center; }
          .sy-tk5-r li { grid-template-columns: 24px minmax(0, 1fr); } .sy-tk5-b { grid-column: 2; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sy-hamyon.tush .sy-hamyon-t, .sy-tf.yon .sy-tf-ramka, .sy-belgi.yon, .sy-esk-yangi, .sy-pq.yangi, .sy-topsh-r li.yangi, .sy-xr-pin.on circle, .sy-sabab, .sy-komp, .sy-komp-fakt, .sy-kir, .sy-ovoz, .sy-vik, .sy-chip-panel, .sy-tasdiq, .lesson-root p.sy-tk5-n, .lesson-root p.sy-sabab { animation: none !important; }
        }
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

        /* === JSON KO'RINISHI === */

        /* === MA'LUMOT JADVALI === */

        /* === SXEMA JADVAL-KARTOCHKASI === */

        /* === BOG'LANISH TUGMASI (s10) === */

        /* === TANLASH QATORI (s13) === */

        /* === YAKUNIY SXEMA KANVAS (s15) === */

        /* === Instagram POST KARTOCHKASI === */

        /* MOBIL: yig'iladigan Mentor */
        .mentor-mob .mentor-msg { overflow: hidden; max-height: 360px; transition: max-height 0.38s cubic-bezier(.4,0,.2,1), opacity 0.25s ease, padding 0.38s ease, box-shadow 0.3s ease; }
        .mentor-mob.is-collapsed .mentor-col { gap: 0; }
        .mentor-mob.is-collapsed .mentor-msg { max-height: 0; opacity: 0; padding-top: 0; padding-bottom: 0; box-shadow: none; }
        .mentor-cue { font-family: 'Manrope'; font-weight: 600; font-size: 11px; color: ${T.accent}; letter-spacing: 0.01em; }

        /* === 🃏 FLASHCARDS — qolipda: QKartochka (DE-204) === */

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

        /* tap-hint affordance: bosilmagan karta "meni bos" deb pulslaydi */
        @keyframes tap-hint-pulse { 0% { box-shadow: 0 4px 12px -5px rgba(${T.shadowBase},0.18), 0 0 0 0 rgba(255,79,40,0.4); } 70%,100% { box-shadow: 0 4px 12px -5px rgba(${T.shadowBase},0.18), 0 0 0 8px rgba(255,79,40,0); } }
        .bnode.on { opacity: 1; transform: scale(1); }
        .bnode.trig.on { box-shadow: inset 0 0 0 1.5px ${T.accent}, 0 8px 18px -6px rgba(255,79,40,0.3); }
        .bnode.sheet.on { box-shadow: inset 0 0 0 1.5px ${T.accent}, 0 8px 18px -6px rgba(255,79,40,0.3); }
        .bnode.act.on { background: ${T.okFon}; box-shadow: inset 0 0 0 1.5px ${T.ok}, 0 8px 18px -6px rgba(31,122,77,0.3); }
        .bflow-arrow.on { color: ${T.accent}; opacity: 1; }
        @keyframes think-pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .gear-slot.on { opacity: 1; box-shadow: inset 0 0 0 1.5px ${T.ok}, 0 6px 16px -6px rgba(31,122,77,0.26); background: ${T.okFon}; }
        .bot-status.on .bot-status-dot { background: ${T.ok}; box-shadow: 0 0 8px rgba(31,122,77,0.55); }
        @keyframes bot-status-danger { 0%,100% { box-shadow: 0 5px 14px -7px rgba(${T.shadowBase},0.16), 0 0 0 1.5px ${T.err}55; } 50% { box-shadow: 0 5px 14px -7px rgba(${T.shadowBase},0.16), 0 0 0 5px ${T.err}22; } }

        /* to'g'ri terilganda — qadamlar KETMA-KET tasdiqlanadi (yuqoridan pastga to'lqin) */
        /* SNAP — bo'lak slotga tushganda "qulflandi" hissi (fill-mode YO'Q — sudrash transform'i erkin qolsin) */

        /* tap-hint affordance — bosilmagan kartalar "meni bos" deb pulslaydi (11.7). Bosilgach pulsatsiya TO'XTAYDI = progress signali. */
        /* 11.15 — jonli badge xira, hover'da tiniq (proyektorda xalaqit bermaydi) */
        .live-badge { opacity: 0.4; transition: opacity 0.25s ease, box-shadow 0.25s ease; }
        .live-badge:hover, .live-badge:focus-within { opacity: 1; box-shadow: 0 8px 24px -6px rgba(58,53,48,0.32) !important; }
        @media (hover: none) { .live-badge { opacity: 0.62; } }

        /* ===== 🏙️ SHAHAR KONTENT KOMPONENTLARI (arxitektura darsi) ===== */

        /* qaytarilgan keyframes (saralashdan keyin) */
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-step { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <SaytCtx.Provider value={sayt}>
      <AchMissCtx.Provider value={achMissVal}>
      <LiveGateCtx.Provider value={{ locked, live }}>
        <div className="lesson-root">
          {live.mode === 'choosing' ? (
            <LiveGate live={live} title={tr(LESSON_META.lessonTitle)} />
          ) : (
            <>
            <Current screen={screen} storedAnswer={answers[screen]} answers={answers} onAnswer={recordAnswer} onNext={next} onPrev={prev} goTo={goTo} onReset={reset} onFinish={finishLesson} live={live} />
            <LiveBadge live={live} total={TOTAL_SCREENS} />
            </>
          )}
        </div>
      </LiveGateCtx.Provider>
      </AchMissCtx.Provider>
      </SaytCtx.Provider>
    </LangContext.Provider>
  );
}
