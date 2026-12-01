import React, { useState, useEffect, useLayoutEffect, useRef, createContext, useContext, useCallback, useMemo } from 'react';
const MENTOR_IMG = 'https://go.coddycamp.uz/uploads/media_library/c7b711619071c92bef604c7ad68380dd.png';

// ============================================================
// SINOV DARSLARI (F-1130-01) · 1-sinov darsi «AI'ni o'zim o'rgataman» — Foundation 1-dars skeletidan (cp, 30.11.2026). MD: feedback/F-1130-01-sinov-darslari/01-AiOrgat-v3.md.
// Bosh hujjat: feedback/F-1130-01-sinov-darslari/SINOV-ASOS.md. Umumiy qismlar (coin, CoddyCamp bloki, kurs yo'li, maosh, sinf doskasi, QR, yakun) — ./SinovAsos.jsx (QOTIRILGAN, faqat import).
// TARKIB: infra (Stage · Mentor · Zoomable · jonli ball · test · takrorlash oynasi · arena) — skeletdan; kontent — MD'dan.
//   AI dvigateli: kamera (TensorFlow.js 4.22.0 + MobileNet 2.1.1 v1 0.25, jsdelivr) va chizish rejimi (kutubxonasiz) — bitta KNN; suratlar faqat sahifa xotirasida.
//   2-ekran — so'z sanagich (S01-2): har so'z ko'proq uchragan savatga ovoz beradi. Kartochka, nishon, uyga vazifa, podium — yo'q (sinov darsi).
// App.jsx ga ULANMAGAN — ochiq sinov sayti (coddycamp-sinov.vercel.app). Ko'rish sahifasi: src/sinov/korish/ai.html.
// ============================================================


// ============================================================

// D3: palitra umumiy qolipdan — neytral 5 · modul rangi 2 · holat 2 (shadowBase — soya, rang tokeni emas)
const T = { ...qolipRang('tex'), shadowBase: '58, 53, 48' };
const CODE = { bg: '#1A2436', text: '#E8E5DD', tag: '#FF7755', attr: '#FFD380', str: '#7DD181', comment: '#6B7585', punct: '#9FB4D8' };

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

// Jonli dars (live) — umumiy modul: src/live/ (hook + darvoza + belgi + mijoz + server-progress). Inline nusxa 2026-09-03 da ko'chirildi.
import { arenaOrder, useLiveSession, useServerProgress, LiveGateCtx, LiveGate, LiveBadge, LIVE_ENABLED, liveGet, liveRead, progRead, progWrite, progClear, livePlayers, liveAnswers, liveQuizAnswers, setLiveLang, buildResultDetails, sealPayload, useAutoNext, FinishBtn, liveToast } from '../live/index.js';
// D1–D4 (F-1004 2-qism, 04.10.2026): umumiy qolip — ekran turlari, ikki tugma, 9 token, emojisiz yuza (src/qolip/QOLIP.md)
import { qolipRang, qolipCss, QTugma, QChip, QKirish, QReja, QTushuncha, QTest, QTestJavob, QNatija, QYakun } from '../qolip/index.jsx';
import { CoinHamyon, useCoin, CoddyCampBlok, KursYoli, MaoshTaxmin, SinfDoskasi, DoskaTugma, QrKarta, SinovYakun, havolaYasa, sinovAsosCss, RASM, UstozEslatma } from './SinovAsos.jsx';

const LangContext = createContext('uz');
const MentorCtx = createContext(null); // mobil: yig'iladigan Mentor
const AchMissCtx = createContext(null); //  151-qonun: { missed:Set<ekran id>, miss(idx), practice } — birinchi urinish + «Qaytadan» mashq-o'tishi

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


const LESSON_META = { lessonId: 'sinov-01-ai-v1', lessonTitle: { uz: "AI'ni o'zim o'rgataman", ru: "Я сам обучаю ИИ" } };
// Sinov darsi · 1-dars «AI'ni o'zim o'rgataman» · 15 ekran · MD: feedback/F-1130-01-sinov-darslari/01-AiOrgat-v3.md (30.11.2026)
const SCREEN_META = [
  { id: 's0',  type: 'hook',        template: 'custom',   scored: false, scope: 'hook' },
  { id: 's1',  type: 'rule',        template: 'custom',   scored: false, scope: null },
  { id: 's2',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's3',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's4',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's5',  type: 'test',        template: 'MCScreen', scored: true,  scope: 'module-mikro' },
  { id: 's6',  type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's7',  type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's8',  type: 'test',        template: 'MCScreen', scored: true,  scope: 'module-mikro' },
  { id: 's9',  type: 'info',        template: 'custom',   scored: false, scope: null },
  { id: 's10', type: 'exploration', template: 'custom',   scored: false, scope: null },
  { id: 's11', type: 'info',        template: 'custom',   scored: false, scope: null },
  { id: 's12', type: 'practice',    template: 'custom',   scored: false, scope: null },
  { id: 's13', type: 'summary',     template: 'custom',   scored: false, scope: null } // F-1130-02: viktorina alohida ekran emas — yakunda (AI Startup'dagidek)
];
// Ustozga eslatma — har ekran (F-1130-03): v — nima uchun, d — ustoz nima qiladi, m — daqiqa. Faqat jonli darsda ustozga ko'rinadi.
const USTOZ = {
  s0: { m: 3, v: { uz: "Bola kamerani o'zi yoqadi va AI hali hech narsani bilmasligini ko'radi.", ru: "Ученик сам включает камеру и видит, что ИИ пока ничего не знает." }, d: { uz: "Kamerani yoqishga ruxsat bering (brauzer so'raganda «Ruxsat berish»). Kamera ishlamagan bolaga «Kamerasiz, chizib ko'rsataman»ni bosishni ayting.", ru: "Разрешите доступ к камере (когда браузер спросит — «Разрешить»). Если камера не работает, пусть ученик нажмёт «Без камеры, нарисую»." } },
  s1: { m: 2, v: { uz: "Dars oxirida qo'lda nima bo'lishini ko'rsatadi: o'z AI'ining kartasi.", ru: "Показывает, что будет в руках в конце урока: карточка своего ИИ." }, d: { uz: "4 qadamni ovoz chiqarib o'qing. Savol bermang — darhol 3-ekranga o'ting.", ru: "Прочитайте 4 шага вслух. Вопросов не задавайте — сразу переходите к 3-му экрану." } },
  s2: { m: 7, v: { uz: "«AI misoldan o'rganadi» — kodsiz va tez: bola xabarlarni saralaydi, keyin bitta xabarni ataylab buzib, AI ham adashishini ko'radi.", ru: "«ИИ учится на примерах» — без кода и быстро: ученик сортирует сообщения, потом нарочно «ломает» одно и видит, что ИИ тоже ошибается." }, d: { uz: "Sinfdan so'rang: «Kim AI'ni adashtira oldi?» Bittasi ekranini ko'rsatsin.", ru: "Спросите класс: «Кто смог обмануть ИИ?» Пусть один покажет свой экран." } },
  s3: { m: 10, v: { uz: "AI'ning hamma bilimi shu yerda yig'iladi: har ishoraga 10 tadan surat.", ru: "Здесь собираются все знания ИИ: по 10 снимков на каждый жест." }, d: { uz: "Qo'l oq ramka ichida bo'lsin, yuz emas — sinf bo'ylab yurib tekshiring. Qo'lni sekin qimirlatib, yaqin-uzoq ko'rsatishni ayting.", ru: "Рука должна быть в белой рамке, а не лицо — пройдите по классу и проверьте. Скажите медленно двигать рукой: ближе и дальше." } },
  s4: { m: 8, v: { uz: "AI haqiqatan o'rganadi; foiz — «eng o'xshash 10 ta suratdan nechtasi».", ru: "ИИ учится по-настоящему; процент — «сколько из 10 самых похожих снимков»." }, d: { uz: "Kimda AI adashsa: «O'sha ishoraga yana surat qo'shing» deng — bu darsning asosiy saboqi.", ru: "Если у кого-то ИИ ошибается, скажите: «Добавьте ещё снимков этого жеста» — это главный урок занятия." } },
  s5: { m: 2, v: { uz: "Bugungi asosiy fikrni tekshiradigan birinchi savol.", ru: "Первый вопрос — проверяет главную мысль урока." }, d: { uz: "Hamma javob bergach «Natijani ochish»ni bosing va to'g'ri javobni bir gap bilan tushuntiring.", ru: "Когда все ответят, нажмите «Открыть результат» и объясните верный ответ одной фразой." } },
  s6: { m: 8, v: { uz: "AI faqat o'zi bilgan turlardan tanlaydi — bola chegarani o'zi topadi va yangi tur bilan tuzatadi.", ru: "ИИ выбирает только из видов, которые знает, — ученик сам находит предел и исправляет его новым видом." }, d: { uz: "Har sinovdan oldin sinfdan so'rang: «Taniydimi yoki adashadimi?» Kitob sinovida kulgi bo'ladi — shuni tushuntirishga ishlating.", ru: "Перед каждой проверкой спросите класс: «Узнает или ошибётся?» Проверка с книгой рассмешит — используйте это для объяснения." } },
  s7: { m: 10, v: { uz: "Darsning eng qiziq joyi: bola o'zi o'rgatgan AI bilan kompyuterga qarshi o'ynaydi.", ru: "Самое интересное место урока: ученик играет против компьютера со своим ИИ." }, d: { uz: "«Bir, ikki, uch!»ni sinf bilan birga ayting. Yutganlarning hisobini «Sinf doskasi»ga yozing (tugma pastda).", ru: "Говорите «Раз, два, три!» вместе с классом. Счёт победителей запишите на «Доску класса» (кнопка внизу)." } },
  s8: { m: 2, v: { uz: "AI nega «o'xshashini» tanlashini tekshiradigan savol.", ru: "Вопрос о том, почему ИИ выбирает «самое похожее»." }, d: { uz: "«Natijani ochish»dan keyin: «AI bilmagan narsani ham o'zi bilgan turlardan biriga o'xshatadi.»", ru: "После «Открыть результат»: «То, чего ИИ не знает, он тоже приравнивает к одному из знакомых видов.»" } },
  s9: { m: 8, v: { uz: "CoddyCamp hayoti: siz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar.", ru: "Жизнь CoddyCamp: знакомство с вами, как проходит урок, магазин коинов, мероприятия." }, d: { uz: "3 savolga o'zingiz javob bering, 1–2 bolaga savol berish imkonini bering. Coin LMS'da yozilishini ayting.", ru: "Ответьте сами на 3 вопроса, дайте 1–2 ученикам задать вопрос. Скажите, что коины начисляются в LMS." } },
  s10: { m: 8, v: { uz: "Bugungi ish bola telefonidagi ilovalarda ham bor; keyin dasturchi maoshi.", ru: "То, что делали сегодня, есть и в приложениях на телефоне ученика; затем — зарплата разработчика." }, d: { uz: "Maoshdan oldin sinfdan taxmin so'rang — keyin javobni birga oching.", ru: "Перед зарплатой спросите у класса догадки — потом откройте ответ вместе." } },
  s11: { m: 5, v: { uz: "Bugungi dars kursning qayerida turishi.", ru: "Где сегодняшний урок находится в курсе." }, d: { uz: "Bekatlarni bosib, har biri haqida bir gapdan ayting. Demo Day'ni alohida ta'kidlang.", ru: "Нажимайте на остановки и говорите о каждой одну фразу. Отдельно подчеркните Demo Day." } },
  s12: { m: 5, v: { uz: "Uyga natija: «Mening AI'im» kartasi va QR.", ru: "Результат домой: карточка «Мой ИИ» и QR." }, d: { uz: "Hamma kartani saqlaganini yoki QR'ni telefonda ochganini tekshiring.", ru: "Проверьте, что все сохранили карточку или открыли QR на телефоне." } },
  s13: { m: 8, v: { uz: "Yakun va CODE STRIKE viktorinasi — butun sinf bir vaqtda.", ru: "Итог и викторина CODE STRIKE — весь класс одновременно." }, d: { uz: "CODE STRIKE'ni oching va hamma qo'shilgach «Testni boshlash»ni bosing. G'oliblarni e'lon qiling, keyin kursga yozilish haqida ayting.", ru: "Откройте CODE STRIKE и, когда все подключатся, нажмите «Начать тест». Объявите победителей, затем расскажите о записи на курс." } },
};
const TOTAL_SCREENS = SCREEN_META.length;
const SCORED_IDX = SCREEN_META.map((m, i) => (m.scored ? i : null)).filter(i => i !== null);



const Split = ({ children }) => <div className="split">{children}</div>;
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
const Col = ({ children, gap }) => <div className="col" style={gap ? { gap } : undefined}>{children}</div>;


// 🪙 Sarlavhadagi coin hamyoni — bajarilgan vazifa soni (SinovAsos)
const CoinChip = () => { const { soni } = useContext(CoinCtx); return <CoinHamyon soni={soni} til={__lang} />; };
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
              <CoinChip />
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
const RcFlow = ({ items, sep = '→' }) => (
  <div className="rc-flow">{items.map((t, i) => <React.Fragment key={i}><span className="rc-chip">{tr(t)}</span>{sep && i < items.length - 1 && <span className="rc-arr">{sep}</span>}</React.Fragment>)}</div>
);


// ⚡ Javob kaliti (ekran id → to'g'ri variant indeksi): 1-savol — B, 2-savol — C
const INLINE_KEYS = { s5: 1, s8: 2 };
// 📖 RECAPS — har ballik test uchun 3 karta (kalit = ekran INDEKSI)
const RECAPS = {
  5: {
    title: { uz: 'Misol yetmasa', ru: 'Если примеров мало' },
    cards: [
      { ic: null, h: { uz: 'Misol', ru: 'Пример' }, body: { uz: <>AI har turni <b>siz ko'rsatgan suratlardan</b> o'rganadi.</>, ru: <>ИИ учится каждому виду <b>по снимкам, которые показали вы</b>.</> } },
      { ic: null, h: { uz: 'Har xil surat', ru: 'Разные снимки' }, body: { uz: <>Yaqin va uzoq, chap va o'ng qo'l: AI <b>ko'proq holatni</b> taniydi.</>, ru: <>Ближе и дальше, левая и правая рука: ИИ узнаёт <b>больше положений</b>.</> } },
      { ic: null, h: { uz: 'Adashsa', ru: 'Если ошибся' }, body: { uz: <>O'sha turga <b>yangi suratlar</b> qo'shasiz, AI darhol yangilanadi.</>, ru: <>Добавляете <b>новые снимки</b> этому виду — ИИ сразу обновляется.</> } }
    ]
  },
  8: {
    title: { uz: "AI faqat o'z turlarini biladi", ru: "ИИ знает только свои виды" },
    cards: [
      { ic: null, h: { uz: "Faqat o'z turlari", ru: "Только свои виды" }, body: { uz: <>AI har kadrni <b>o'zi bilgan turlardan</b> biriga o'xshatadi.</>, ru: <>ИИ приравнивает каждый кадр <b>к одному из знакомых видов</b>.</> } },
      { ic: null, h: { uz: "Eng o'xshashi", ru: "Самое похожее" }, body: { uz: <>Kitob qog'ozga o'xshasa, AI «Qog'oz» deydi.</>, ru: <>Если книга похожа на бумагу, ИИ скажет «Бумага».</> } },
      { ic: null, h: { uz: 'Yangi tur', ru: 'Новый вид' }, body: { uz: <>«Hech narsa» kabi tur qo'shsangiz, AI <b>uni ham ajratadi</b>.</>, ru: <>Добавите вид вроде «Ничего» — ИИ <b>научится отличать и его</b>.</> } }
    ]
  }
};

const TEST_IDX = (() => { const t = SCORED_IDX.filter(i => INLINE_KEYS[SCREEN_META[i].id] !== -1); return t.length ? t : SCORED_IDX; })();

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

// qolip-maket: ai-kam-btn ai-chiz-toz ai-tur-tanla ai-yoz-btn ai-xb ai-ilova
const kamaytir = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== CHIZILGAN OLAM RANGLARI (DE-228.6) — kamera ilovasi, chizma taxtasi, qo'l belgilari, telefon, tablo. Interfeys rangi emas (T.* — qolipda) =====
const OLAM = {
  qora: '#14171F', qoraYuz: '#1F2430', qoraChet: '#2C3240', kulMatn: '#AEB6C6', qizil: '#FF4B4B',
  teri: '#F1C6A0', teriSoya: '#D9A27A', teriChet: '#8A5A3C', yeng: '#3B5BA9', yengChet: '#25407F',
  qalam: '#1A2436', varaq: '#FFFFFF', tor: '#E3E7EF',
  spam: '#D9432F', spamFon: '#FDEBE7', oddiy: '#1F8A70', oddiyFon: '#E2F4EE', kul: '#9AA1AD', kulFon: '#EEF0F3',
  chat: '#E9E3D6', pufak: '#FFFFFF', meniki: '#DDF4C8', telFon: '#0E1016',
  tablo: '#101318', tabloRaqam: '#FFC93C', chiroq: '#FFC93C', chiroqOch: '#3A3F4B',
  oltin: '#F2B705', kartaFon: '#16233F', kartaFon2: '#223764', kartaChet: '#E7C66A',
};

// ===== AI DVIGATELI — modul darajasida. Suratlar faqat shu sahifa xotirasida: hech qayerga yuborilmaydi, sahifa yopilsa o'chadi (ASOS 2-bo'lim 16-band) =====
// Kamera: TensorFlow.js + MobileNet (belgilar) + o'z KNN'i. Chizish: chizma 24×24 ga keltiriladi + o'sha KNN (kutubxonasiz).
const TF_URL = 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js';
const MOBILENET_URL = 'https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js';
const MODEL_KUTISH = 25000; // ms — shundan keyin «AI yuklanmadi» → chizish rejimi

const TURLAR = {
  kamera: [
    { id: 'tosh', nom: { uz: 'Tosh', ru: 'Камень' }, ishora: { uz: 'musht', ru: 'кулак' } },
    { id: 'qaychi', nom: { uz: 'Qaychi', ru: 'Ножницы' }, ishora: { uz: 'ikki barmoq', ru: 'два пальца' } },
    { id: 'qogoz', nom: { uz: "Qog'oz", ru: "Бумага" }, ishora: { uz: 'ochiq kaft', ru: 'открытая ладонь' } },
  ],
  chizish: [
    { id: 'doira', nom: { uz: 'Doira', ru: 'Круг' }, ishora: { uz: 'tosh', ru: 'камень' } },
    { id: 'uchburchak', nom: { uz: 'Uchburchak', ru: 'Треугольник' }, ishora: { uz: 'qaychi', ru: 'ножницы' } },
    { id: 'yulduz', nom: { uz: 'Yulduz', ru: 'Звезда' }, ishora: { uz: "qog'oz", ru: "бумага" } },
  ],
};
const YANGI_TUR = { kamera: { id: 'hech', nom: { uz: 'Hech narsa', ru: 'Ничего' } }, chizish: { id: 'boshqa', nom: { uz: 'Boshqa', ru: 'Другое' } } };
const KERAK = { kamera: 10, chizish: 6 };   // har turga kamida (F-1130-02: 20 — ko'p)
const MAKS = { kamera: 40, chizish: 30 };   // har turga ko'pi bilan
const K_KNN = { kamera: 10, chizish: 3 };   // foiz (10 — bolaga «10 tadan 8 tasi» tushunarli) — eng o'xshash K ta misoldan (chizishda misol kam — 3 ta)
// Qo'l ramkasi (F-1130-02): AI butun kadrni emas, ekrandagi o'ng tomondagi kvadratni ko'radi — yuz va fon kamroq tushadi.
// Ekran (ko'zgudagidek) ulushida: markaz x 0.74, y 0.56; tomoni — ekran balandligining 0.62 qismi. Ekran nisbati 4:3 (.ai-kam-ekran).
const ZONA = { cx: 0.74, cy: 0.56, tomon: 0.62, nisbat: 4 / 3 };
const CHEGARA = { kamera: 70, chizish: 60 }; // «tanidi» chegarasi (%)
const OYIN_TUR = { doira: 'tosh', uchburchak: 'qaychi', yulduz: 'qogoz', tosh: 'tosh', qaychi: 'qaychi', qogoz: 'qogoz' };

const AI = {
  rejim: null, yangiTur: false,
  model: 'yoq', net: null,                 // model: yoq | yuklanmoqda | tayyor | xato
  kamera: 'yoq', oqim: null, video: null,  // kamera: yoq | ochilmoqda | ishlayapti | ruxsat | topilmadi | band
  misol: {}, organgan: false, ogoh: null, versiya: 0,
};
const aiTinglovchi = new Set();
const aiYangila = () => { AI.versiya++; aiTinglovchi.forEach(f => f(AI.versiya)); };
function useAi() {
  const [, setV] = useState(0);
  useEffect(() => { aiTinglovchi.add(setV); return () => { aiTinglovchi.delete(setV); }; }, []);
  return AI;
}
const kut = (ms) => new Promise(r => setTimeout(r, ms));
const faolTurlar = () => {
  const rj = AI.rejim || 'kamera';
  return AI.yangiTur ? [...TURLAR[rj], YANGI_TUR[rj]] : TURLAR[rj];
};
const turNomi = (id) => {
  const t = [...TURLAR.kamera, ...TURLAR.chizish, YANGI_TUR.kamera, YANGI_TUR.chizish].find(x => x.id === id);
  return t ? tr(t.nom) : id;
};
const sanoq = (id) => (AI.misol[id] || []).length;
const misollarniTozala = () => { AI.misol = {}; AI.organgan = false; AI.yangiTur = false; };

const skriptYukla = (src) => new Promise((ok, xato) => {
  const s = document.createElement('script');
  s.src = src; s.async = true; s.crossOrigin = 'anonymous';
  s.onload = () => ok(); s.onerror = () => xato(new Error('skript yuklanmadi'));
  document.head.appendChild(s);
});
let modelVada = null;
function modelYukla() {
  if (modelVada) return modelVada;
  AI.model = 'yuklanmoqda'; aiYangila();
  const vaqt = new Promise((_, x) => setTimeout(() => x(new Error('vaqt tugadi')), MODEL_KUTISH));
  const yukla = async () => {
    if (!window.tf) await skriptYukla(TF_URL);
    if (!window.mobilenet) await skriptYukla(MOBILENET_URL);
    return window.mobilenet.load({ version: 2, alpha: 0.5 }); // F-1130-02: v1·0.25 qo'lni yomon ajratdi («tosh — qaychi»); v2·0.5 — Teachable Machine darajasi
  };
  modelVada = Promise.race([yukla(), vaqt])
    .then(net => { AI.net = net; AI.model = 'tayyor'; aiYangila(); return net; })
    .catch(() => { AI.model = 'xato'; aiYangila(); return null; });
  return modelVada;
}

async function kameraYoq() {
  if (AI.oqim && AI.oqim.active) { AI.kamera = 'ishlayapti'; aiYangila(); return true; }
  if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { AI.kamera = 'topilmadi'; aiYangila(); return false; }
  AI.kamera = 'ochilmoqda'; aiYangila();
  try {
    AI.oqim = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
    AI.kamera = 'ishlayapti';
  } catch (e) {
    const n = e && e.name;
    AI.kamera = (n === 'NotAllowedError' || n === 'SecurityError') ? 'ruxsat' : (n === 'NotReadableError' || n === 'AbortError') ? 'band' : 'topilmadi';
  }
  aiYangila();
  return AI.kamera === 'ishlayapti';
}
function kameraOchir() {
  if (AI.oqim) AI.oqim.getTracks().forEach(t => t.stop());
  AI.oqim = null; AI.video = null;
  if (AI.kamera === 'ishlayapti' || AI.kamera === 'ochilmoqda') AI.kamera = 'yoq';
}

// Kadr: «qo'l ramkasi» ichidagi kvadrat, 160 × 160. Video ekranda object-fit: cover va ko'zgudagidek — ramka shu bilan xom kadrga o'giriladi.
function kadrOl() {
  const v = AI.video;
  if (!v || !v.videoWidth || v.readyState < 2) return null;
  const W = v.videoWidth, H = v.videoHeight;
  const visW = W / H > ZONA.nisbat ? H * ZONA.nisbat : W;
  const visH = W / H > ZONA.nisbat ? H : W / ZONA.nisbat;
  const offX = (W - visW) / 2, offY = (H - visH) / 2;
  const t = ZONA.tomon * visH;
  const x = Math.max(0, Math.min(W - t, offX + (1 - ZONA.cx) * visW - t / 2));
  const y = Math.max(0, Math.min(H - t, offY + ZONA.cy * visH - t / 2));
  const c = document.createElement('canvas'); c.width = c.height = 160;
  c.getContext('2d').drawImage(v, x, y, t, t, 0, 0, 160, 160);
  return c;
}
// Ko'zgu nusxasi — chap va o'ng qo'l bir xil o'rgansin (o'rgatishda har misoldan ikkita belgi)
function kozguKadr(kanvas) {
  const c = document.createElement('canvas'); c.width = kanvas.width; c.height = kanvas.height;
  const g = c.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(kanvas, 0, 0);
  return c;
}
// Ko'rinish uchun kichik nusxa — ekrandagi video kabi ko'zgudagidek
function kichikRasm(kanvas, kozgu) {
  const c = document.createElement('canvas'); c.width = c.height = 48;
  const g = c.getContext('2d');
  if (kozgu) { g.translate(48, 0); g.scale(-1, 1); }
  g.drawImage(kanvas, 0, 0, 48, 48);
  return c.toDataURL('image/jpeg', 0.72);
}
const vekNorm = (v) => {
  let s = 0; for (let i = 0; i < v.length; i++) s += v[i] * v[i];
  s = Math.sqrt(s) || 1;
  const o = new Float32Array(v.length); for (let i = 0; i < v.length; i++) o[i] = v[i] / s;
  return o;
};
function rasmVek(kanvas) {
  const tf = window.tf;
  if (!AI.net || !tf) return null;
  let d = null;
  tf.tidy(() => { const e = AI.net.infer(kanvas, true); d = e.dataSync().slice(); });
  return d ? vekNorm(d) : null;
}

// Chizma → 24 × 24: chegarasi kesiladi, nisbati saqlanib markazga joylanadi, bir xil qalinlikda qayta chiziladi, 3 × 3 xiralik
const CH = 24;
function chizmaVek(chiziqlar) {
  const nuqtalar = chiziqlar.flat();
  if (nuqtalar.length < 2) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  nuqtalar.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  const w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1);
  if (Math.max(w, h) < 4) return null;
  const sk = (CH - 5) / Math.max(w, h);
  const ox = (CH - w * sk) / 2, oy = (CH - h * sk) / 2;
  const c = document.createElement('canvas'); c.width = c.height = CH;
  const g = c.getContext('2d');
  g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 1.7; g.strokeStyle = '#000';
  chiziqlar.forEach(ch => {
    if (!ch.length) return;
    g.beginPath();
    ch.forEach(([x, y], i) => { const px = ox + (x - x0) * sk, py = oy + (y - y0) * sk; if (i) g.lineTo(px, py); else g.moveTo(px, py); });
    if (ch.length === 1) g.lineTo(ox + (ch[0][0] - x0) * sk + 0.1, oy + (ch[0][1] - y0) * sk);
    g.stroke();
  });
  const a = g.getImageData(0, 0, CH, CH).data;
  const m = new Float32Array(CH * CH);
  for (let i = 0; i < CH * CH; i++) m[i] = a[i * 4 + 3] / 255;
  const b = new Float32Array(CH * CH);
  for (let y = 0; y < CH; y++) for (let x = 0; x < CH; x++) {
    let s = 0, n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = y + dy, xx = x + dx; if (yy >= 0 && yy < CH && xx >= 0 && xx < CH) { s += m[yy * CH + xx] * (dx || dy ? 0.5 : 1); n += dx || dy ? 0.5 : 1; } }
    b[y * CH + x] = s / n;
  }
  return vekNorm(b);
}
function chizmaRasm(chiziqlar, olcham = 48) {
  const nuqtalar = chiziqlar.flat();
  const c = document.createElement('canvas'); c.width = c.height = olcham;
  const g = c.getContext('2d');
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, olcham, olcham);
  if (!nuqtalar.length) return c.toDataURL('image/png');
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  nuqtalar.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  const w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1);
  const sk = (olcham * 0.74) / Math.max(w, h);
  const ox = (olcham - w * sk) / 2, oy = (olcham - h * sk) / 2;
  g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = Math.max(2, olcham / 18); g.strokeStyle = OLAM.qalam;
  chiziqlar.forEach(ch => { g.beginPath(); ch.forEach(([x, y], i) => { const px = ox + (x - x0) * sk, py = oy + (y - y0) * sk; if (i) g.lineTo(px, py); else g.moveTo(px, py); }); g.stroke(); });
  return c.toDataURL('image/png');
}

function misolQosh(tur, m) {
  if (!AI.misol[tur]) AI.misol[tur] = [];
  if (AI.misol[tur].length >= MAKS[AI.rejim || 'kamera']) return false;
  AI.misol[tur].push(m);
  aiYangila();
  return true;
}
// O'rgatish: har misoldan belgilar olinadi (kamerada — MobileNet; chizishda — chizmaning o'zidan). Haqiqiy jarayon, chiziq shundan.
async function organ(onQadam) {
  const hamma = faolTurlar().flatMap(t => (AI.misol[t.id] || []));
  const n = hamma.length;
  for (let i = 0; i < n; i++) {
    const m = hamma[i];
    if (AI.rejim === 'chizish') m.vek = chizmaVek(m.ch);
    else if (!m.vek && m.k) { m.vek = rasmVek(m.k); m.vek2 = rasmVek(kozguKadr(m.k)); m.k = null; }
    if (onQadam) onQadam(i + 1, n);
    if (i % 3 === 2 || AI.rejim === 'chizish') await kut(AI.rejim === 'chizish' ? 40 : 0);
  }
  AI.organgan = true; aiYangila();
  return n;
}
// O'rgatilgandan keyin qo'shilgan misol — darhol belgilar bilan
function yangiMisolniOrgat(m) {
  if (!AI.organgan) return;
  if (AI.rejim === 'chizish') m.vek = chizmaVek(m.ch);
  else if (m.k && AI.net) { m.vek = rasmVek(m.k); m.vek2 = rasmVek(kozguKadr(m.k)); m.k = null; }
}

// KNN: kosinus o'xshashlik, eng o'xshash K ta misoldan har tur nechtasi — foiz shu (haqiqiy son)
function taxminQil(vek) {
  if (!vek) return null;
  const turlar = faolTurlar();
  const roy = [];
  turlar.forEach(t => (AI.misol[t.id] || []).forEach(m => {
    if (!m.vek) return;
    let s = 0; for (let i = 0; i < vek.length; i++) s += vek[i] * m.vek[i];
    if (m.vek2) { let s2 = 0; for (let i = 0; i < vek.length; i++) s2 += vek[i] * m.vek2[i]; if (s2 > s) s = s2; }
    roy.push({ tur: t.id, s });
  }));
  if (!roy.length) return null;
  roy.sort((a, b) => b.s - a.s);
  const k = Math.min(K_KNN[AI.rejim || 'kamera'], roy.length);
  const top = roy.slice(0, k);
  const son = {}, yig = {};
  top.forEach(r => { son[r.tur] = (son[r.tur] || 0) + 1; yig[r.tur] = (yig[r.tur] || 0) + r.s; });
  let eng = null;
  turlar.forEach(t => { if (!son[t.id]) return; if (!eng || son[t.id] > son[eng] || (son[t.id] === son[eng] && yig[t.id] > yig[eng])) eng = t.id; });
  const foiz = {}; turlar.forEach(t => { foiz[t.id] = Math.round(100 * (son[t.id] || 0) / k); });
  return { top: eng, foiz, k, son };
}

// Jonli taxmin: kamera ochiq va AI o'rgatilgan bo'lsa — soniyasiga ≈8 marta
function useJonliTaxmin(faol) {
  const [t, setT] = useState(null);
  useEffect(() => {
    if (!faol) return undefined;
    let on = true;
    (async () => {
      while (on) {
        if (AI.rejim === 'kamera' && AI.net && AI.organgan && AI.video && typeof document !== 'undefined' && !document.hidden) {
          const k = kadrOl();
          if (k) { const v = rasmVek(k); const r = taxminQil(v); if (on && r) setT(r); }
        }
        await kut(125);
      }
    })();
    return () => { on = false; };
  }, [faol]);
  return t;
}
// Bir lahzalik qaror (F-1130-02): N ta kadr ovoz beradi; eng ko'p chiqqan tur, o'rtacha foizi, ovozlar ulushi va AI ko'rgan oxirgi kadr.
// ishonch — ovozlar ulushi (0–1): past bo'lsa o'yin raundni hisoblamaydi, «yana ko'rsating» deydi.
async function lahzaTaxmin(n = 6, oraliq = 90) {
  const roy = []; let kadr = null;
  for (let i = 0; i < n; i++) { const k = kadrOl(); if (k) { const r = taxminQil(rasmVek(k)); if (r) { roy.push(r); kadr = k; } } await kut(oraliq); }
  if (!roy.length) return null;
  const son = {}; roy.forEach(r => { son[r.top] = (son[r.top] || 0) + 1; });
  const top = Object.keys(son).sort((a, b) => son[b] - son[a])[0];
  const foiz = {}; faolTurlar().forEach(t => { foiz[t.id] = Math.round(roy.reduce((s, r) => s + (r.foiz[t.id] || 0), 0) / roy.length); });
  return { top, foiz, k: roy[0].k, ishonch: son[top] / roy.length, kadr: kadr ? kichikRasm(kadr, true) : null };
}

// ===== QO'L VA SHAKL BELGILARI (SVG — bitta uslub; DE-229.5: tik turgan bitta barmoq yo'q) =====
const Yeng = () => <><rect x="21" y="52" width="22" height="12" rx="3" fill={OLAM.yeng} stroke={OLAM.yengChet} strokeWidth="1.5" /><path d="M23 55h18" stroke={OLAM.yengChet} strokeWidth="1.2" opacity="0.6" /></>;
const QolBelgi = ({ tur, kichik }) => {
  const st = { fill: OLAM.teri, stroke: OLAM.teriChet, strokeWidth: 1.6, strokeLinejoin: 'round' };
  const ch = { stroke: OLAM.teriSoya, strokeWidth: 1.2, fill: 'none', strokeLinecap: 'round' };
  return (
    <svg className={'ai-belgi' + (kichik ? ' kichik' : '')} viewBox="0 0 64 64" aria-hidden="true">
      {tur === 'tosh' && <g>
        <Yeng />
        <path d="M18 30c0-6 3-9 7-9h15c5 0 8 3 8 8v13c0 6-4 10-10 10H27c-5 0-9-4-9-9z" {...st} />
        <path d="M24 21v9M31 20.5v9M38 21v9" {...ch} />
        <path d="M18 33c4-2 9-2 14 0 3 1 6 1 8 0" {...ch} />
        <path d="M16 34c0-3 2-5 5-5h11c2 0 3 1.5 3 3s-1 3-3 3H22" {...st} />
        <path d="M21 25c1-2 3-3 5-3M28 24.5c1-2 3-3 5-3M35 25c1-2 3-3 5-3" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" fill="none" />
      </g>}
      {tur === 'qaychi' && <g>
        <Yeng />
        <path d="M24 34l-6-22c-.6-2.4.6-4.4 2.6-5s4 .6 4.7 2.8L31 30" {...st} />
        <path d="M31 31l3.5-23c.4-2.4 2.3-3.8 4.4-3.5s3.4 2.2 3 4.6L39 33" {...st} />
        <path d="M19 33c0-3 2-5 5-5h15c5 0 8 3 8 8v6c0 6-4 10-10 10H28c-5 0-9-4-9-9z" {...st} />
        <path d="M33 33.5h10M33 39h10" {...ch} />
        <path d="M17 38c0-3 2-5 5-5h9c2 0 3 1.4 3 3s-1 3-3 3h-8" {...st} />
        <circle cx="21.3" cy="9.6" r="1.4" fill="#FFFFFF" opacity="0.7" /><circle cx="38.6" cy="7.4" r="1.4" fill="#FFFFFF" opacity="0.7" />
      </g>}
      {tur === 'qogoz' && <g>
        <Yeng />
        <path d="M17 38l-5-11c-1-2.4 0-4.2 1.8-4.9s3.6.2 4.6 2.4l4.6 8.5" {...st} />
        <path d="M22 36V12c0-2.4 1.5-4 3.4-4s3.4 1.6 3.4 4v19" {...st} />
        <path d="M28.8 30V8.5c0-2.4 1.5-4 3.4-4s3.4 1.6 3.4 4V30" {...st} />
        <path d="M35.6 30.5V11c0-2.4 1.5-4 3.4-4s3.4 1.6 3.4 4v21" {...st} />
        <path d="M42.4 32V17c0-2.2 1.4-3.6 3.2-3.6s3.2 1.4 3.2 3.6v20" {...st} />
        <path d="M21 33c0-1 1-2 2-2h24c1 0 2 1 2 3v6c0 7-5 12-12 12h-4c-7 0-12-5-12-12z" {...st} />
        <path d="M29 30.5h6M36 31h6" {...ch} />
        <path d="M25.4 9.4h.1M32.2 6h.1M39 8.6h.1M45.6 15h.1" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      </g>}
      {tur === 'hech' && <g fill="none" stroke={OLAM.kul} strokeWidth="2.4" strokeLinecap="round">
        <path d="M14 22v-8h8M42 14h8v8M50 42v8h-8M22 50h-8v-8" />
        <path d="M27 32h10" strokeDasharray="2 4" />
      </g>}
      {tur === 'doira' && <circle cx="32" cy="32" r="19" fill="none" stroke={OLAM.qalam} strokeWidth="4" />}
      {tur === 'uchburchak' && <path d="M32 11L53 50H11z" fill="none" stroke={OLAM.qalam} strokeWidth="4" strokeLinejoin="round" />}
      {tur === 'yulduz' && <path d="M32 9l6.3 14.4 15.7 1.4-11.9 10.4 3.5 15.4L32 42.6 18.4 50.6l3.5-15.4L10 24.8l15.7-1.4z" fill="none" stroke={OLAM.qalam} strokeWidth="3.6" strokeLinejoin="round" />}
      {tur === 'boshqa' && <g fill="none" stroke={OLAM.qalam} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><rect x="11" y="14" width="20" height="20" rx="1" /><path d="M36 48l7-14 7 14M38.5 43h9" /><path d="M12 48h16" /></g>}
    </svg>
  );
};
// AI belgisi — uchta tugun chiziq bilan ulangan (tarmoq). To'rt qirrali uchqun (Gemini) emas.
const AiBelgi = () => (
  <svg className="ai-ai-belgi" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 17L12 6l6 11z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="6" r="3" fill="currentColor" /><circle cx="6" cy="17" r="3" fill="currentColor" /><circle cx="18" cy="17" r="3" fill="currentColor" />
  </svg>
);

// ===== DARS KONTEKSTI: rejim (kamera | chizish) va coin — ildizdan =====
const AiCtx = createContext({ rejim: null, setRejim: () => {} });
const CoinCtx = createContext({ soni: 0, qosh: () => false });
const useCoinQosh = () => useContext(CoinCtx).qosh;
const birlik = (rejim) => rejim === 'chizish' ? tr({ uz: 'chizma', ru: 'рисунок' }) : tr({ uz: 'surat', ru: 'снимок' });
// «N ta surat» — ruschada son bilan kelishadi: 1 снимок · 2 снимка · 5 снимков (F-1130-04)
const ruKop = (n, [a, b, c]) => { const m = Math.abs(n) % 100, k = m % 10; return m > 10 && m < 20 ? c : k === 1 ? a : k >= 2 && k <= 4 ? b : c; };
const nBirlik = (n, rejim) => (__lang === 'ru' ? `${n} ${ruKop(n, rejim === 'chizish' ? ['рисунок', 'рисунка', 'рисунков'] : ['снимок', 'снимка', 'снимков'])}` : `${n} ta ${birlik(rejim)}`);

// ===== KAMERA OYNASI — noutbuk kamerasi ilovasi kabi: qora ramka, sarlavha qatori, jonli video (ko'zgudagidek), burchak qavslari =====
function KameraOyna({ ustida, yozish, chaqnash, ixcham }) {
  const ai = useAi();
  const { setRejim } = useContext(AiCtx);
  const vref = useRef(null);
  useEffect(() => {
    const v = vref.current;
    if (!v || !ai.oqim) return undefined;
    if (v.srcObject !== ai.oqim) v.srcObject = ai.oqim;
    const p = v.play(); if (p && p.catch) p.catch(() => {});
    AI.video = v;
    return () => { if (AI.video === v) AI.video = null; };
  }, [ai.oqim, ai.kamera]);
  const ishlayapti = ai.kamera === 'ishlayapti' && ai.oqim;
  const holat = {
    ochilmoqda: { t: { uz: 'Kamera ochilmoqda…', ru: 'Камера включается…' } },
    ruxsat: { t: { uz: 'Kamera ruxsati berilmadi. Ustozdan ruxsatni yoqishni so\'rang yoki chizib ko\'rsating.', ru: 'Доступ к камере не разрешён. Попросите преподавателя включить доступ или нарисуйте.' }, qayta: true, chiz: true },
    topilmadi: { t: { uz: 'Bu kompyuterda kamera topilmadi — chizish rejimida davom etamiz.', ru: 'На этом компьютере нет камеры — продолжим в режиме рисования.' }, chiz: true },
    band: { t: { uz: 'Kamerani boshqa dastur ishlatyapti. O\'sha dasturni yoping va «Qayta urinish»ni bosing.', ru: 'Камеру занимает другая программа. Закройте её и нажмите «Повторить».' }, qayta: true, chiz: true },
  }[ai.kamera];
  return (
    <div className={'ai-kam' + (yozish ? ' yozmoqda' : '') + (ixcham ? ' ixcham' : '')}>
      <div className="ai-kam-bosh">
        <span className="ai-kam-nuqta" aria-hidden="true" /><b>{tr({ uz: 'Kamera', ru: 'Камера' })}</b>
        <span className="ai-kam-tag">{tr({ uz: 'Faqat shu kompyuterda', ru: 'Только на этом компьютере' })}</span>
      </div>
      <div className="ai-kam-ekran">
        {ishlayapti
          ? <video ref={vref} className="ai-kam-video" muted playsInline autoPlay />
          : <div className="ai-kam-bosh-holat">
            <svg viewBox="0 0 48 48" className="ai-kam-ikon" aria-hidden="true"><rect x="5" y="13" width="28" height="22" rx="5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M33 21l10-6v18l-10-6z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg>
            {holat ? <p className="ai-kam-xabar" role="status">{tr(holat.t)}</p> : null}
            {(!holat || holat.qayta) && ai.kamera !== 'ochilmoqda' && (
              <button type="button" className="ai-kam-btn" onClick={() => kameraYoq()}>{holat && holat.qayta ? tr({ uz: 'Qayta urinish', ru: 'Повторить' }) : tr({ uz: 'Kamerani yoqish', ru: 'Включить камеру' })}</button>
            )}
            {!holat && <p className="ai-kam-izoh">{tr({ uz: 'Brauzer ruxsat so\'raydi — ustoz «Ruxsat berish»ni bosadi.', ru: 'Браузер спросит разрешение — преподаватель нажмёт «Разрешить».' })}</p>}
            {holat && holat.chiz && <button type="button" className="ai-kam-btn ikkinchi" onClick={() => setRejim('chizish')}>{tr({ uz: 'Chizib ko\'rsataman', ru: 'Нарисую' })}</button>}
          </div>}
        {ishlayapti && <span className="ai-kam-zona" aria-hidden="true" style={{ left: `${(ZONA.cx - ZONA.tomon * 0.75 / 2) * 100}%`, top: `${(ZONA.cy - ZONA.tomon / 2) * 100}%`, width: `${ZONA.tomon * 0.75 * 100}%`, height: `${ZONA.tomon * 100}%` }}><em>{tr({ uz: "Qo'l shu yerda", ru: "Рука здесь" })}</em></span>}
        <i className="ai-kam-q tl" /><i className="ai-kam-q tr" /><i className="ai-kam-q bl" /><i className="ai-kam-q br" />
        {yozish && <span className="ai-kam-yoz"><span className="ai-kam-nuqta" />{yozish}</span>}
        {chaqnash && <span key={chaqnash} className="ai-kam-chaqnash" aria-hidden="true" />}
        {ustida}
      </div>
    </div>
  );
}

// ===== CHIZISH OYNASI — chizma taxtasi: qora ramka, oq varaq, nuqtali to'r; qalam izi qora =====
function ChizishOyna({ ctl, onKotarildi, yangidanTozala = false, ustida, pastda }) {
  const cref = useRef(null);
  const chiziqlar = useRef([]);
  const chizmoqda = useRef(false);
  const taymer = useRef(0);
  const bormi = useRef(false);
  const ai = useAi();
  const [bosh, setBosh] = useState(true);
  const chiz = useCallback(() => {
    const c = cref.current; if (!c) return;
    const g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = OLAM.qalam;
    chiziqlar.current.forEach(ch => { if (!ch.length) return; g.beginPath(); ch.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (ch.length === 1) g.lineTo(ch[0][0] + 0.1, ch[0][1]); g.stroke(); });
  }, []);
  const tozala = useCallback(() => { chiziqlar.current = []; bormi.current = false; setBosh(true); clearTimeout(taymer.current); chiz(); }, [chiz]);
  if (ctl) ctl.current = { tozala, chiziqlar: () => chiziqlar.current.map(c => c.slice()) };
  const joy = (e) => { const c = cref.current; const r = c.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height]; };
  const pastga = (e) => {
    e.preventDefault();
    clearTimeout(taymer.current);
    if (yangidanTozala && bormi.current) { chiziqlar.current = []; }
    bormi.current = false;
    chizmoqda.current = true; setBosh(false);
    try { cref.current.setPointerCapture(e.pointerId); } catch (_) { /* eski brauzer */ }
    chiziqlar.current.push([joy(e)]); chiz();
  };
  const harakat = (e) => { if (!chizmoqda.current) return; const ch = chiziqlar.current[chiziqlar.current.length - 1]; ch.push(joy(e)); chiz(); };
  const tepaga = () => {
    if (!chizmoqda.current) return;
    chizmoqda.current = false;
    if (!onKotarildi) return;
    clearTimeout(taymer.current);
    taymer.current = setTimeout(() => { bormi.current = true; onKotarildi(chiziqlar.current.map(c => c.slice())); }, 600);
  };
  useEffect(() => () => clearTimeout(taymer.current), []);
  return (
    <div className="ai-chiz">
      <div className="ai-chiz-bosh"><b>{tr({ uz: 'Chizish oynasi', ru: 'Поле для рисования' })}</b><button type="button" className="ai-chiz-toz" onClick={tozala}>{tr({ uz: 'Tozalash', ru: 'Очистить' })}</button></div>
      {ai.ogoh && <p className="ai-chiz-ogoh" role="status">{tr(ai.ogoh)}</p>}
      <div className="ai-chiz-varaq">
        <canvas ref={cref} width={320} height={320} className="ai-chiz-kanvas" onPointerDown={pastga} onPointerMove={harakat} onPointerUp={tepaga} onPointerCancel={tepaga} onPointerLeave={tepaga} aria-label={tr({ uz: 'Chizish oynasi', ru: 'Поле для рисования' })} />
        {bosh && <span className="ai-chiz-ipucha" aria-hidden="true">{tr({ uz: 'Shu yerga chizing', ru: 'Рисуйте здесь' })}</span>}
        {ustida}
      </div>
      {pastda}
    </div>
  );
}

// ===== AI PANELI — darsning bitta vizuali: AI gapi (pufak) va har tur bir qator (belgi · nomi · soni · oxirgi suratlar · foiz) =====
function useYozish(onTola) {
  const [tur, setTur] = useState(null);
  const iv = useRef(0);
  const toxta = useCallback(() => { clearInterval(iv.current); iv.current = 0; setTur(null); }, []);
  const boshla = useCallback((t) => {
    if (iv.current || AI.kamera !== 'ishlayapti') return;
    setTur(t);
    iv.current = setInterval(() => {
      const k = kadrOl(); if (!k) return;
      const m = { k, kichik: kichikRasm(k, true), vek: null };
      yangiMisolniOrgat(m);
      if (!misolQosh(t, m)) { clearInterval(iv.current); iv.current = 0; setTur(null); if (onTola) onTola(t); }
    }, 150); // ≈7 surat/soniya — 10 ta surat bir yarim soniyada, qo'l harakatda bo'lsa har xil chiqadi
  }, [onTola]);
  useEffect(() => () => clearInterval(iv.current), []);
  return { tur, boshla, toxta };
}
function YozTugma({ tur, yoz, disabled }) {
  const on = yoz.tur === tur;
  const tut = (e) => { e.preventDefault(); yoz.boshla(tur); };
  return (
    <button type="button" className={'ai-yoz-btn' + (on ? ' on' : '')} disabled={disabled}
      onPointerDown={tut} onPointerUp={yoz.toxta} onPointerLeave={yoz.toxta} onPointerCancel={yoz.toxta} onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); yoz.boshla(tur); } }} onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') yoz.toxta(); }}>
      <span className="ai-yoz-nuqta" aria-hidden="true" />{on ? tr({ uz: 'Yozilmoqda…', ru: 'Записывается…' }) : tr({ uz: 'Bosib turing', ru: 'Удерживайте' })}
    </button>
  );
}
function AiPanel({ turlar, pufak, taxmin, kerak, yoz, yozTurlar, tanlangan, onTanla, tepada, pastda, jonli, sabab, ixcham }) {
  const ai = useAi();
  const rejim = ai.rejim || 'kamera';
  return (
    <div className={'ai-panel' + (ixcham ? ' ixcham' : '')}>
      <div className="ai-panel-bosh">
        <span className="ai-panel-nom"><AiBelgi />AI</span>
        {rejim === 'kamera' && <span className={'ai-model ' + ai.model}>{ai.model === 'tayyor' ? tr({ uz: 'AI tayyor', ru: 'ИИ готов' }) : ai.model === 'xato' ? tr({ uz: 'AI yuklanmadi', ru: 'ИИ не загрузился' }) : tr({ uz: 'AI yuklanmoqda…', ru: 'ИИ загружается…' })}</span>}
      </div>
      {pufak && <div className="ai-pufak" key={typeof pufak === 'string' ? pufak : undefined}>{pufak}</div>}
      {tepada}
      <ul className="ai-turlar">
        {turlar.map(t => {
          const ro = AI.misol[t.id] || [];
          const n = ro.length;
          const f = taxmin ? (taxmin.foiz[t.id] || 0) : null;
          const eng = taxmin && taxmin.top === t.id;
          const tanla = onTanla && rejim === 'chizish';
          const Ichi = (
            <>
              <QolBelgi tur={t.id} />
              <span className="ai-tur-m">
                <b>{tr(t.nom)}</b>
                <small>{nBirlik(n, rejim)}{kerak ? <span className={'ai-tur-kerak' + (n >= kerak ? ' ok' : '')}> · {Math.min(n, kerak)}/{kerak}</span> : null}</small>
                {kerak ? <span className="ai-tur-chiziq"><i style={{ width: `${Math.min(100, (n / kerak) * 100)}%` }} /></span> : null}
              </span>
              <span className="ai-tur-rasmlar" aria-hidden="true">{ro.slice(-5).map((m, i) => <img key={n - 5 + i} src={m.kichik} alt="" />)}</span>
            </>
          );
          return (
            <li key={t.id} className={'ai-tur' + (eng ? ' eng' : '') + (tanlangan === t.id ? ' tanlangan' : '') + (yoz && yoz.tur === t.id ? ' yozmoqda' : '')}>
              {tanla ? <button type="button" className="ai-tur-tanla" onClick={() => onTanla(t.id)} aria-pressed={tanlangan === t.id}>{Ichi}</button> : <div className="ai-tur-ichi">{Ichi}</div>}
              {yoz && (!yozTurlar || yozTurlar.includes(t.id)) && rejim === 'kamera' && <YozTugma tur={t.id} yoz={yoz} disabled={ai.kamera !== 'ishlayapti' || (yoz.tur && yoz.tur !== t.id)} />}
              {f !== null && <span className="ai-foiz"><span className="ai-foiz-chiziq"><i style={{ width: `${f}%` }} /></span><b>{f}%</b></span>}
            </li>
          );
        })}
      </ul>
      {sabab}
      {jonli && taxmin && <p className="ai-foiz-izoh">{tr({ uz: `Foiz — eng o'xshash ${taxmin.k} ta ${birlik(rejim)}dan nechtasi shu ${rejim === 'chizish' ? 'shakl' : 'ishora'}.`, ru: `Процент — сколько из ${taxmin.k} самых похожих (${birlik(rejim)}) относятся к этому ${rejim === 'chizish' ? 'рисунку' : 'жесту'}.` })}</p>}
      {pastda}
    </div>
  );
}

// ===== TELEFON (DE-227) — qora ramka, yon tugmalar, soya; holat qatori: soat, kamera oroli, signal, batareya =====
const HolatQatori = ({ oq }) => (
  <div className={'ai-tel-holat' + (oq ? ' oq' : '')}>
    <b>9:41</b><span className="ai-tel-orol" aria-hidden="true" />
    <span className="ai-tel-belgi" aria-hidden="true">
      <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" opacity="0.35" /></svg>
      <svg viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" /><rect x="2" y="2" width="15" height="8" rx="2" /><rect x="23.5" y="4" width="2" height="4" rx="1" /></svg>
    </span>
  </div>
);
const Telefon = ({ children, oq, className }) => (
  <div className={'ai-tel' + (className ? ' ' + className : '')}>
    <span className="ai-tel-yon a" /><span className="ai-tel-yon b" /><span className="ai-tel-yon c" />
    <div className="ai-tel-ekran"><HolatQatori oq={oq} />{children}</div>
  </div>
);
const Avatar = ({ harf, rang }) => <span className="ai-ava" style={{ background: rang }}>{harf}</span>;

// ===== SCREEN 0 — KIRISH (QKirish): kamera ochiladi (yoki chizish oynasi), AI «Bu nima? Bilmayman.» =====
const HOOK_OPTS = {
  kamera: [
    { id: 'a', label: { uz: 'Ishoraning qoidasini yozib beraman', ru: 'Напишу правило жеста' } },
    { id: 'b', label: { uz: "Har ishoradan ko'p surat ko'rsataman", ru: "Покажу много снимков каждого жеста" } },
    { id: 'c', label: { uz: 'Yaxshiroq kamera topib ulayman', ru: 'Найду и подключу камеру получше' } },
  ],
  chizish: [
    { id: 'a', label: { uz: 'Shaklning qoidasini yozib beraman', ru: 'Напишу правило фигуры' } },
    { id: 'b', label: { uz: "Har shakldan ko'p chizma ko'rsataman", ru: "Покажу много рисунков каждой фигуры" } },
    { id: 'c', label: { uz: 'Kattaroq oynada chizib beraman', ru: 'Нарисую в окне побольше' } },
  ],
};
const HOOK_JAVOB = {
  kamera: { b: { uz: 'AI misollardan o\'rganadi.', ru: 'ИИ учится на примерах.' }, a: { uz: 'Qo\'l har safar boshqacha — qoida yozish qiyin.', ru: 'Рука каждый раз разная — правило написать трудно.' }, c: { uz: 'Kamera ko\'radi, lekin tanimaydi.', ru: 'Камера видит, но не узнаёт.' }, bugun: { uz: 'Bugun AI\'ni o\'rgatasiz — 20 daqiqada u qo\'lingizni taniydi.', ru: 'Сегодня вы обучите ИИ — через 20 минут он узнает вашу руку.' } },
  chizish: { b: { uz: 'AI misollardan o\'rganadi.', ru: 'ИИ учится на примерах.' }, a: { uz: 'Har kim boshqacha chizadi — qoida yozish qiyin.', ru: 'Каждый рисует по-своему — правило написать трудно.' }, c: { uz: 'Oyna kattalashsa ham, AI shaklni tanimaydi.', ru: 'Даже в большом окне ИИ не узнает фигуру.' }, bugun: { uz: 'Bugun AI\'ni o\'rgatasiz — 20 daqiqada u shaklingizni taniydi.', ru: 'Сегодня вы обучите ИИ — через 20 минут он узнает вашу фигуру.' } },
};
const BoshChiziqlar = () => (
  <ul className="ai-turlar bosh" aria-hidden="true">{[0, 1, 2].map(i => <li key={i} className="ai-tur"><span className="ai-bosh-belgi" /><span className="ai-foiz"><span className="ai-foiz-chiziq titra"><i /></span><b>—</b></span></li>)}</ul>
);
const Screen0 = ({ screen, storedAnswer, onAnswer, onNext }) => {
  const ai = useAi();
  const { rejim, setRejim } = useContext(AiCtx);
  const qosh = useCoinQosh();
  const rj = rejim || 'kamera';
  const [picked, setPicked] = useState(storedAnswer?.picked ?? null);
  const [chizildi, setChizildi] = useState(!!storedAnswer);
  const ochiq = rj === 'kamera' ? ai.kamera === 'ishlayapti' : chizildi;
  useEffect(() => { if (rj === 'kamera' && ai.kamera === 'ishlayapti' && rejim !== 'kamera') setRejim('kamera'); }, [ai.kamera]); // eslint-disable-line
  const pick = (v) => {
    if (picked !== null) return;
    setPicked(v);
    onAnswer(screen, { stage: 'hook', screenIdx: screen, picked: v, correct: true, rejim: rj });
    qosh('s0-kirish');
  };
  const J = HOOK_JAVOB[rj];
  const maket = (
    <div className="ai-kirish">
      {rj === 'kamera'
        ? <KameraOyna />
        : <ChizishOyna onKotarildi={() => setChizildi(true)} />}
      {rj === 'kamera' && ai.kamera !== 'ishlayapti' && <div className="ai-kirish-alt"><QTugma ikkinchi onClick={() => { kameraOchir(); setRejim('chizish'); }}>{tr({ uz: 'Kamerasiz, chizib ko\'rsataman', ru: 'Без камеры, нарисую' })}</QTugma></div>}
      {rj === 'kamera' && <p className="ai-maxfiy">{tr({ uz: 'Suratlar hech qayerga yuborilmaydi: ular faqat shu sahifada, sahifa yopilsa o\'chadi.', ru: 'Снимки никуда не отправляются: они только на этой странице и удалятся, когда страницу закроют.' })}</p>}
    </div>
  );
  return (
    <Stage eyebrow={tr({ uz: 'Kirish', ru: 'Введение' })} screen={screen} scrollSignal={picked ? 1 : 0}
      navContent={<NavNext optionalLive disabled={picked === null} label={picked !== null ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : !ochiq ? (rj === 'kamera' ? tr({ uz: 'Avval kamerani yoqing', ru: 'Сначала включите камеру' }) : tr({ uz: 'Avval shakl chizing', ru: 'Сначала нарисуйте фигуру' })) : tr({ uz: 'Javobni tanlang', ru: 'Выберите ответ' })} onClick={onNext} />}>
      <QKirish zoom={Zoomable}
        sarlavha={rj === 'kamera'
          ? tr({ uz: <>AI qo'lingizni tanishi uchun <span className="italic" style={{ color: T.accent }}>nima kerak?</span></>, ru: <>Что нужно, чтобы ИИ <span className="italic" style={{ color: T.accent }}>узнал вашу руку?</span></> })
          : tr({ uz: <>AI shaklingizni tanishi uchun <span className="italic" style={{ color: T.accent }}>nima kerak?</span></>, ru: <>Что нужно, чтобы ИИ <span className="italic" style={{ color: T.accent }}>узнал вашу фигуру?</span></> })}
        mentor={<Mentor>{rj === 'kamera'
          ? tr({ uz: "Kamerani yoqing va qo'lingizni ko'rsating: AI hozircha uni tanimaydi. Javobni tanlang — AI qanday o'rganishini ko'rasiz.", ru: "Включите камеру и покажите руку: ИИ пока её не узнаёт. Выберите ответ — увидите, как ИИ учится." })
          : tr({ uz: "Oynaga istalgan shaklni chizing: AI hozircha uni tanimaydi. Javobni tanlang — AI qanday o'rganishini ko'rasiz.", ru: "Нарисуйте в окне любую фигуру: ИИ пока её не узнаёт. Выберите ответ — увидите, как ИИ учится." })}</Mentor>}
        maket={maket}
        savol={ochiq ? tr({ uz: 'AI tanishi uchun nima qilasiz?', ru: 'Что вы сделаете, чтобы ИИ узнал?' }) : null}
        yopiq={!ochiq}
        variantlar={HOOK_OPTS[rj].map(o => ({ id: o.id, t: tr(o.label) }))} tanlov={picked} onTanla={pick}
        javob={<>
          {picked !== null && <p className="hook-ack fade-step">{picked === 'b' ? <b>{tr({ uz: 'Aynan!', ru: 'Точно!' })}</b> : <b>{tr({ uz: 'Qiziq fikr!', ru: 'Интересная мысль!' })}</b>} {tr(J[picked])} {tr(J.bugun)}</p>}
          <AiPanel turlar={picked !== null ? TURLAR[rj] : []}
            pufak={picked !== null ? tr({ uz: "Misol ko'rsating — keyin taniyman.", ru: "Покажите примеры — тогда узнаю." }) : tr({ uz: 'Bu nima? Bilmayman.', ru: 'Что это? Не знаю.' })}
            pastda={picked === null ? <BoshChiziqlar /> : null} />
        </>}
      />
    </Stage>
  );
};

// ===== SCREEN 1 — REJA (QReja): chapda dars oxiridagi «Mening AI'im» kartasi (namuna), o'ngda 4 qadam =====
const REJA = (rj) => [
  { t: { uz: "AI misoldan qanday o'rganishini ko'ring", ru: "Посмотрите, как ИИ учится на примерах" }, teg: { uz: 'misol', ru: 'пример' } },
  { t: rj === 'chizish' ? { uz: "AI'ga 3 ta shaklni o'rgating", ru: "Научите ИИ 3 фигурам" } : { uz: "AI'ga 3 ta ishorani o'rgating", ru: "Научите ИИ 3 жестам" }, teg: { uz: "o'rgatish", ru: "обучение" } },
  { t: { uz: "AI'ni aldab, xatosini tuzating", ru: "Обманите ИИ и исправьте ошибку" }, teg: { uz: 'sinash', ru: 'проверка' } },
  { t: { uz: "O'z AI'ingiz bilan kompyuterga qarshi o'ynang", ru: "Сыграйте против компьютера своим ИИ" }, teg: { uz: "o'yin", ru: "игра" } },
];
const Screen1 = ({ screen, onNext, onPrev }) => {
  const { rejim } = useContext(AiCtx);
  const rj = rejim || 'kamera';
  return (
    <Stage eyebrow={tr({ uz: 'Reja', ru: 'План' })} screen={screen} mentorStatic navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr({ uz: 'Boshlaymiz →', ru: 'Начинаем →' })} onClick={onNext} /></>}>
      <QReja zoom={Zoomable}
        sarlavha={tr({ uz: <>Bugun AI'ni o'rgatib, <span className="italic" style={{ color: T.accent }}>u bilan o'ynaysiz</span></>, ru: <>Сегодня вы обучите ИИ и <span className="italic" style={{ color: T.accent }}>сыграете с ним</span></> })}
        mentor={<Mentor>{tr({ uz: "Dars oxirida AI'ingizning kartasi telefoningizda bo'ladi.", ru: "В конце урока карточка вашего ИИ будет у вас на телефоне." })}</Mentor>}
        chapYorliq={tr({ uz: 'Dars oxirida', ru: 'В конце урока' })}
        chap={<div className="ai-reja-karta"><AiKarta d={kartaNamuna(rj)} namuna /></div>}
        ongYorliq={tr({ uz: 'Bugungi 4 qadam', ru: '4 шага на сегодня' })}
        qadamlar={REJA(rj).map(r => ({ t: tr(r.t), teg: tr(r.teg) }))}
      />
    </Stage>
  );
};

// ===== SCREEN 2 — AI MISOLDAN O'RGANADI (QTushuncha): 8 xabar savatga → so'z sanagich 3 yangi xabarni taxmin qiladi → ataylab xato → tuzatish =====
// So'z sanagich (S01-2, node bilan tekshirilgan — MD jadvali): har so'z ko'proq uchragan savatga bitta ovoz beradi; teng yoki yo'q — ovozsiz.
const XABARLAR = [
  { id: 1, kim: '+998 ** *** 41 17', harf: '+', rang: '#8C96A8', matn: "Tabriklaymiz! Siz sovg'a yutdingiz. Linkni bosing", matnRu: "Поздравляем! Вы выиграли подарок. Нажмите ссылку", savat: 'S', sabab: { uz: "notanish raqam, «yutdingiz» va link — aldov.", ru: "незнакомый номер, «вы выиграли» и ссылка — обман." } },
  { id: 2, kim: '7-«B» sinf', harf: '7B', harfRu: '7Б', rang: '#3E7BFA', matn: 'Ertaga matematikadan nazorat bor', matnRu: "Завтра контрольная по математике", kimRu: "7 «Б» класс", savat: 'O', sabab: { uz: 'sinf chatidagi oddiy xabar.', ru: 'обычное сообщение из чата класса.' } },
  { id: 3, kim: 'Futbol jamoasi', harf: 'F', harfRu: 'Ф', rang: '#1F9D57', matn: "Kechqurun stadionda futbol o'ynaymiz", matnRu: "Вечером играем в футбол на стадионе", kimRu: "Футбольная команда", savat: 'O', sabab: { uz: "do'stlar futbolga chaqiryapti.", ru: "друзья зовут на футбол." } },
  { id: 4, kim: "O'yin sovg'alari", harf: 'O', harfRu: 'П', rang: '#B24BD6', matn: "Faqat bugun: o'yinda bepul olmos", matnRu: "Только сегодня: бесплатные алмазы в игре", kimRu: "Подарки в игре", savat: 'S', sabab: { uz: "«bepul olmos» va'dasi — aldov.", ru: "обещание «бесплатных алмазов» — обман." } },
  { id: 5, kim: '7-«B» sinf', harf: '7B', harfRu: '7Б', rang: '#3E7BFA', matn: 'Uy vazifasini kim yubora oladi?', matnRu: "Кто может прислать домашнее задание?", kimRu: "7 «Б» класс", savat: 'O', sabab: { uz: "sinfdosh uy vazifasini so'rayapti.", ru: "одноклассник спрашивает домашку." } },
  { id: 6, kim: '+998 ** *** 03 52', harf: '+', rang: '#8C96A8', matn: 'Kartangiz bloklandi. SMS kodni yuboring', matnRu: "Ваша карта заблокирована. Пришлите SMS код", savat: 'S', sabab: { uz: "SMS kodni so'rash — aldov.", ru: "просят SMS-код — обман." } },
  { id: 7, kim: "Noma'lum kanal", harf: 'N', harfRu: 'Н', rang: '#E0832D', matn: "Bu xabarni 10 ta do'stingizga yuboring", matnRu: "Пришлите это сообщение 10 друзьям", kimRu: "Неизвестный канал", savat: 'S', sabab: { uz: "xabarni tarqatishni so'raydi — spam.", ru: "просят разослать сообщение — спам." } },
  { id: 8, kim: "Do'stingiz", harf: 'D', harfRu: 'Д', rang: '#F05A7E', matn: "Yangi o'yin chiqdi, kirasanmi?", matnRu: "Вышла новая игра, зайдёшь?", kimRu: "Ваш друг", savat: 'O', sabab: { uz: "do'stingiz o'yinga chaqiryapti.", ru: "друг зовёт в игру." } },
];
const SINOV_XABAR = [
  { id: 9, kim: '+998 ** *** 77 08', harf: '+', rang: '#8C96A8', matn: 'Kechqurun bepul olmos beramiz, linkni bosing', matnRu: "Вечером дарим бесплатные алмазы, нажмите ссылку", kalit: 'S' },
  { id: 10, kim: '7-«B» sinf', harf: '7B', harfRu: '7Б', rang: '#3E7BFA', matn: 'Ertaga nazorat, uy vazifasini yuboring', matnRu: "Завтра контрольная, пришлите домашнее задание", kimRu: "7 «Б» класс", kalit: 'O' },
  { id: 11, kim: "Do'stingiz", harf: 'D', harfRu: 'Д', rang: '#F05A7E', matn: "Bugun kechqurun futbol yoki yangi o'yin?", matnRu: "Сегодня вечером футбол или новая игра?", kimRu: "Ваш друг", kalit: 'O' },
];
const SAVAT_NOM = { S: { uz: 'Spam', ru: 'Спам' }, O: { uz: 'Oddiy', ru: 'Обычное' } };
// F-1130-04 RU: ruscha xabarlar o'zbekchadagi so'z o'xshashliklarini aynan takrorlaydi (MD jadvali ruscha ham bir xil natija beradi)
const xm = (x) => (__lang === 'ru' && x.matnRu ? x.matnRu : x.matn);
const xk = (x) => (__lang === 'ru' && x.kimRu ? x.kimRu : x.kim);
const sozlar = (t) => t.toLowerCase().replace(/ё/g, 'е').replace(/[\u02bc\u2019\u2018`]/g, "'").replace(/[^a-z0-9а-я' ]+/g, ' ').split(/\s+/).map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean);
const savatSana = (joy) => {
  const c = { S: {}, O: {} };
  XABARLAR.forEach(x => { const s = joy[x.id]; if (!s) return; sozlar(xm(x)).forEach(w => { c[s][w] = (c[s][w] || 0) + 1; }); });
  return c;
};
const sozTaxmin = (c, matn) => {
  let s = 0, o = 0;
  const roy = sozlar(matn).map(w => { const a = c.S[w] || 0, b = c.O[w] || 0; const v = a > b ? 'S' : b > a ? 'O' : '='; if (v === 'S') s++; if (v === 'O') o++; return { w, v }; });
  const natija = s > o ? 'S' : o > s ? 'O' : '?';
  const g = natija === 'S' ? s : o;
  return { s, o, natija, foiz: s + o ? Math.round(100 * g / (s + o)) : 50, roy };
};
// Matndagi so'zlar o'z ko'rinishida (katta harf, tinish belgisi) — har biri rangli yorliq
const sozBolaklar = (matn) => matn.split(/(\s+)/).filter(Boolean).map(b => ({ b, w: sozlar(b)[0] || null }));
function XabarPufak({ x, rangla, c, otkazilgan, kichik, onClick, holat }) {
  const t = rangla ? sozTaxmin(c, xm(x)) : null;
  const ichi = (
    <>
      <Avatar harf={__lang === 'ru' && x.harfRu ? x.harfRu : x.harf} rang={x.rang} />
      <span className="ai-xb-m">
        <span className="ai-xb-kim">{xk(x)}</span>
        <span className="ai-xb-matn">
          {rangla ? sozBolaklar(xm(x)).map((p, i) => {
            if (!p.w) return <React.Fragment key={i}>{p.b}</React.Fragment>;
            const v = t.roy.find(r => r.w === p.w);
            return <span key={i} className={'ai-soz ' + (v ? v.v === 'S' ? 's' : v.v === 'O' ? 'o' : 'k' : 'k')}>{p.b}</span>;
          }) : xm(x)}
        </span>
      </span>
    </>
  );
  if (onClick) return <button type="button" className={'ai-xb tugma' + (kichik ? ' kichik' : '') + (otkazilgan ? ' otkazilgan' : '') + (holat ? ' ' + holat : '')} onClick={onClick}>{ichi}</button>;
  return <div className={'ai-xb' + (kichik ? ' kichik' : '') + (holat ? ' ' + holat : '')}>{ichi}</div>;
}
const Screen2 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const qosh = useCoinQosh();
  const tugagan = !!storedAnswer?.tugadi;
  const bosh = () => { const j = {}; XABARLAR.forEach(x => { j[x.id] = x.savat; }); return j; };
  const [joy, setJoy] = useState(() => tugagan ? bosh() : {});
  const [xatolar, setXatolar] = useState(() => storedAnswer?.saralash || []);
  const [idx, setIdx] = useState(tugagan ? XABARLAR.length : 0);
  const [otk, setOtk] = useState([]);
  const [adashdi, setAdashdi] = useState(tugagan);
  const [kAdash, setKAdash] = useState(storedAnswer?.adashtirdi || 0);
  const [qator, setQator] = useState(null); // { ok, t, key }
  const [uchgan, setUchgan] = useState(null); // { id, savat }
  const saralandi = idx >= XABARLAR.length;
  const c = savatSana(joy);
  const natijalar = SINOV_XABAR.map(x => ({ x, t: sozTaxmin(c, xm(x)) }));
  const bosqich = !saralandi ? 'saralash' : tugagan || (adashdi && otk.length === 0) ? 'tugadi' : adashdi ? 'tuzat' : 'adashtir';
  const sarala = (savat) => {
    if (saralandi || uchgan) return;
    const x = XABARLAR[idx];
    const ok = savat === x.savat;
    const yangiX = [...xatolar]; yangiX[idx] = ok;
    setXatolar(yangiX);
    setUchgan({ id: x.id, savat: x.savat });
    setQator({ ok, key: Date.now(), t: ok ? `✓ ${tr(SAVAT_NOM[x.savat])}: ${tr(x.sabab)}` : `✗ ${tr({ uz: 'Aslida', ru: 'На самом деле' })} ${tr(SAVAT_NOM[x.savat]).toLowerCase()}: ${tr(x.sabab)}` });
    setTimeout(() => {
      setJoy(j => ({ ...j, [x.id]: x.savat }));
      setUchgan(null);
      setIdx(i => i + 1);
      if (idx + 1 >= XABARLAR.length) { qosh('s2-saralash'); setQator(null); }
    }, kamaytir() ? 0 : 650);
  };
  const otkaz = (x) => {
    if (bosqich !== 'adashtir' && bosqich !== 'tuzat') return;
    const qaytar = otk.includes(x.id);
    if (bosqich === 'tuzat' && !qaytar) return;
    const yangiJoy = { ...joy, [x.id]: qaytar ? x.savat : (x.savat === 'S' ? 'O' : 'S') };
    const yangiOtk = qaytar ? otk.filter(i => i !== x.id) : [...otk, x.id];
    setJoy(yangiJoy); setOtk(yangiOtk);
    const c2 = savatSana(yangiJoy);
    const yangi = SINOV_XABAR.map(s => ({ s, t: sozTaxmin(c2, xm(s)) }));
    if (qaytar) {
      if (!yangiOtk.length) {
        setQator({ ok: true, key: Date.now(), t: tr({ uz: "Misollar to'g'ri — AI uchala xabarni yana to'g'ri topdi.", ru: "Примеры верные — ИИ снова правильно определил все три сообщения." }) });
        qosh('s2-adashtir');
        onAnswer(screen, { correct: true, picked: true, tugadi: true, saralash: xatolar, adashtirdi: kAdash });
      } else setQator({ ok: true, key: Date.now(), t: tr({ uz: `Joyiga qaytdi. Yana ${yangiOtk.length} ta qizil ramkali xabar qoldi.`, ru: `Вернули на место. Осталось сообщений в красной рамке: ${yangiOtk.length}.` }) });
      return;
    }
    const xat = yangi.find(y => y.t.natija !== y.s.kalit);
    const sozX = sozlar(xm(x));
    if (xat) {
      const umumiy = [...new Set(sozlar(xm(xat.s)).filter(w => sozX.includes(w)))];
      const sv = yangiJoy[x.id];
      const holat = xat.t.natija === '?' ? tr({ uz: 'Teng', ru: 'Поровну' }) : `${tr(SAVAT_NOM[xat.t.natija])} ${xat.t.foiz}%`;
      setQator({ ok: false, key: Date.now(), t: tr({ uz: `AI adashdi: «${xm(xat.s)}» endi ${holat}. ${umumiy.map(w => '«' + w.charAt(0).toUpperCase() + w.slice(1) + '»').join(', ')} endi ${tr(SAVAT_NOM[sv])} savatida ko'proq.`, ru: `ИИ ошибся: «${xm(xat.s)}» теперь ${holat}. ${umumiy.map(w => '«' + w.charAt(0).toUpperCase() + w.slice(1) + '»').join(', ')} теперь чаще в корзине «${tr(SAVAT_NOM[sv])}».` }) });
      if (!adashdi) { setAdashdi(true); setKAdash(yangiOtk.length); }
    } else {
      const umumiy = [...new Set(SINOV_XABAR.flatMap(s => sozlar(xm(s))).filter(w => sozX.includes(w)))];
      setQator({ ok: true, key: Date.now(), t: umumiy.length
        ? tr({ uz: `AI hali to'g'ri: sinov xabarlarida bu xabardan faqat ${umumiy.map(w => '«' + w + '»').join(', ')} bor. Sinov xabarlariga o'xshash xabarni o'tkazing.`, ru: `ИИ пока прав: из этого сообщения в проверочных есть только ${umumiy.map(w => '«' + w + '»').join(', ')}. Перенесите сообщение, похожее на проверочные.` })
        : tr({ uz: "AI hali to'g'ri: sinov xabarlarida bu xabarning so'zlari yo'q. Sinov xabarlariga o'xshash xabarni o'tkazing.", ru: "ИИ пока прав: слов этого сообщения нет в проверочных. Перенесите сообщение, похожее на проверочные." }) });
    }
  };
  const togriSoni = xatolar.filter(Boolean).length;
  const x = !saralandi ? XABARLAR[idx] : null;
  const harakat = (
    <div className="q-col">
      <Telefon className="ai-tel-chat">
        <div className="ai-chat-bosh"><span className="ai-chat-orqa" aria-hidden="true">‹</span><b>{tr({ uz: 'Xabarlar', ru: 'Сообщения' })}</b><small>{saralandi ? tr({ uz: '3 ta yangi xabar', ru: '3 новых сообщения' }) : `${tr({ uz: 'Xabar', ru: 'Сообщение' })} · ${idx + 1}/${XABARLAR.length}`}</small></div>
        <div className="ai-chat-tana">
          {!saralandi && x && <div key={x.id} className={'ai-chat-kel' + (uchgan ? ' ketdi ' + (uchgan.savat === 'S' ? 'chapga' : 'ongga') : '')}><XabarPufak x={x} /><span className="ai-chat-vaqt">{tr({ uz: 'hozir', ru: 'сейчас' })}</span></div>}
          {saralandi && natijalar.map(({ x: s, t }) => {
            const xato = t.natija !== s.kalit;
            return (
              <div key={s.id} className={'ai-chat-sinov' + (xato ? ' xato' : '')}>
                <span className={'ai-yorliq ' + (t.natija === 'S' ? 's' : t.natija === 'O' ? 'o' : 'k')}>{t.natija === '?' ? tr({ uz: 'Teng', ru: 'Поровну' }) : `${tr(SAVAT_NOM[t.natija])} ${t.foiz}%`}</span>
                <XabarPufak x={s} rangla c={c} />
                <small className="ai-chat-ovoz">{t.natija === '?' ? tr({ uz: "AI ikkilandi: so'zlar ikki savatda teng.", ru: "ИИ сомневается: слов поровну в обеих корзинах." }) : tr({ uz: `Ovoz bergan ${t.s + t.o} ta so'zdan ${t.natija === 'S' ? t.s : t.o} tasi — ${tr(SAVAT_NOM[t.natija])} savati tomonda.`, ru: `Из ${t.s + t.o} слов с голосом ${t.natija === 'S' ? t.s : t.o} — за корзину «${tr(SAVAT_NOM[t.natija])}».` })}</small>
                {xato && <span className="ai-muhr">{tr({ uz: 'AI adashdi', ru: 'ИИ ошибся' })}</span>}
              </div>
            );
          })}
        </div>
        <div className="ai-chat-yoz"><span>{tr({ uz: 'Xabar…', ru: 'Сообщение…' })}</span></div>
      </Telefon>
      {saralandi && <div className="ai-hisob-izoh"><p className="ai-hisob-qator">{tr({ uz: 'AI har so\'zni sanaydi: so\'z qaysi savatda ko\'proq uchragan bo\'lsa, o\'sha savatga ovoz beradi.', ru: 'ИИ считает каждое слово: в какой корзине слово встречалось чаще, за ту корзину оно и голосует.' })}</p>
        <span className="ai-rang-izoh"><i className="s" />{tr({ uz: 'spam savatida ko\'p', ru: 'чаще в «Спам»' })}<i className="o" />{tr({ uz: 'oddiy savatida ko\'p', ru: 'чаще в «Обычное»' })}<i className="k" />{tr({ uz: 'savatlarda yo\'q', ru: 'нет в корзинах' })}</span></div>}
    </div>
  );
  const savat = (sv) => {
    const roy = XABARLAR.filter(m => joy[m.id] === sv);
    return (
      <div className={'ai-savat ' + (sv === 'S' ? 's' : 'o')}>
        <div className="ai-savat-bosh"><span className={'ai-savat-ikon ' + (sv === 'S' ? 's' : 'o')} aria-hidden="true" /><b>{tr(SAVAT_NOM[sv])}</b><small>{roy.length} {tr({ uz: 'ta xabar', ru: 'сообщ.' })}</small></div>
        <div className="ai-savat-ichi">
          {roy.length === 0 && <span className="ai-savat-bosh-joy">{tr({ uz: "Hali bo'sh", ru: "Пока пусто" })}</span>}
          {roy.map(m => <XabarPufak key={m.id} x={m} kichik otkazilgan={otk.includes(m.id)} holat={xatolar[XABARLAR.indexOf(m)] === false ? 'qizil-belgi' : ''}
            onClick={(bosqich === 'adashtir' || (bosqich === 'tuzat' && otk.includes(m.id))) ? () => otkaz(m) : undefined} />)}
        </div>
      </div>
    );
  };
  const vizual = (
    <div className="ai-savatlar">
      {!saralandi && <div className="ai-sarala">
        <span className="q-yorliq">{tr({ uz: 'Bu xabar qaysi savatga?', ru: 'В какую корзину это сообщение?' })}</span>
        <div className="ai-ikki-tugma">
          <QChip onClick={() => sarala('S')} disabled={!!uchgan}><span className="ai-savat-ikon s" aria-hidden="true" />{tr({ uz: 'Spam', ru: 'Спам' })}</QChip>
          <QChip onClick={() => sarala('O')} disabled={!!uchgan}><span className="ai-savat-ikon o" aria-hidden="true" />{tr({ uz: 'Oddiy', ru: 'Обычное' })}</QChip>
        </div>
      </div>}
      {bosqich === 'adashtir' && <p className="ai-bosqich-yorliq">{tr({ uz: 'Endi AI\'ni adashtiring: savatdagi bitta xabarni bosing — u boshqa savatga o\'tadi.', ru: 'Теперь обманите ИИ: нажмите одно сообщение в корзине — оно перейдёт в другую.' })}</p>}
      {bosqich === 'tuzat' && <p className="ai-bosqich-yorliq">{tr({ uz: 'Endi tuzating: qizil ramkali xabarni bosib, joyiga qaytaring.', ru: 'Теперь исправьте: нажмите сообщение в красной рамке и верните его на место.' })}</p>}
      <div className="ai-savat-juft">{savat('S')}{savat('O')}</div>
      {qator && <div key={qator.key} className={'ai-oqibat fade-step ' + (qator.ok ? 'ok' : 'err')} role="status"><span>{qator.t}</span></div>}
      {bosqich === 'tugadi' && <p className="ai-tugadi-qator">{togriSoni === XABARLAR.length || tugagan ? tr({ uz: `Saralash: hammasi to'g'ri · AI'ni ${kAdash || 1} ta xabar bilan adashtirdingiz.`, ru: `Сортировка: всё верно · ИИ обманут сообщениями: ${kAdash || 1}.` }) : tr({ uz: `Saralash: ${XABARLAR.length} tadan ${togriSoni} tasi to'g'ri · AI'ni ${kAdash || 1} ta xabar bilan adashtirdingiz.`, ru: `Сортировка: верно ${togriSoni} из ${XABARLAR.length} · ИИ обманут сообщениями: ${kAdash || 1}.` })}</p>}
    </div>
  );
  const navLbl = { saralash: tr({ uz: `Xabarlarni saralang (${idx}/${XABARLAR.length})`, ru: `Рассортируйте сообщения (${idx}/${XABARLAR.length})` }), adashtir: tr({ uz: "AI'ni adashtiring", ru: "Обманите ИИ" }), tuzat: tr({ uz: 'Xatoni tuzating', ru: 'Исправьте ошибку' }), tugadi: tr({ uz: 'Davom etish', ru: 'Продолжить' }) }[bosqich];
  return (
    <Stage eyebrow={tr({ uz: "Bitta g'oya · misol", ru: "Одна идея · пример" })} screen={screen} scrollSignal={idx + otk.length} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={bosqich !== 'tugadi'} label={navLbl} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval={false}
        sarlavha={tr({ uz: <>Spamni ajratadigan AI'ni <span className="italic" style={{ color: T.accent }}>misollar bilan o'rgating</span></>, ru: <>Научите ИИ отличать спам — <span className="italic" style={{ color: T.accent }}>на примерах</span></> })}
        mentor={<Mentor>{tr({ uz: "Telegram'ingizga 8 ta xabar keldi. Har birini o'z savatiga qo'ying — AI savatlardagi so'zlardan o'rganadi.", ru: "Вам в Telegram пришло 8 сообщений. Положите каждое в свою корзину — ИИ учится на словах в корзинах." })}</Mentor>}
        harakat={harakat} vizual={vizual}
        xulosa={bosqich === 'tugadi' && tr({ uz: "AI misollardan o'rganadi: misol to'g'ri bo'lsa — to'g'ri topadi, misol xato bo'lsa — o'zi ham adashadi.", ru: "ИИ учится на примерах: верные примеры — верный ответ, ошибочные примеры — он и сам ошибается." })}
      />
    </Stage>
  );
};

// ===== SCREEN 3 — MISOL YIG'ISH (QTushuncha): har turga kamida 10 ta surat (chizishda 6 ta chizma) =====
const tayyorMi = (rj) => TURLAR[rj].every(t => sanoq(t.id) >= KERAK[rj]);
// Chizish rejimida misol qo'shish paneli: shakl tanlanadi → chiziladi → «Qo'shish»
function ChizibQosh({ turlar, tanlangan, setTanlangan, onQoshildi, xabar, setXabar }) {
  const ctl = useRef(null);
  const qoshish = () => {
    const ch = ctl.current ? ctl.current.chiziqlar() : [];
    if (!ch.flat().length || !chizmaVek(ch)) { setXabar({ ok: false, t: tr({ uz: 'Avval shaklni chizing.', ru: 'Сначала нарисуйте фигуру.' }), key: Date.now() }); return; }
    const m = { ch, kichik: chizmaRasm(ch), vek: chizmaVek(ch) };
    if (!misolQosh(tanlangan, m)) { setXabar({ ok: true, t: tr({ uz: `${turNomi(tanlangan)}: ${MAKS.chizish} ta chizma — yetarli.`, ru: `${turNomi(tanlangan)}: ${MAKS.chizish} рисунков — достаточно.` }), key: Date.now() }); return; }
    ctl.current.tozala();
    onQoshildi(tanlangan);
  };
  return (
    <ChizishOyna ctl={ctl}
      pastda={<>
        <div className="ai-shakl-tanla" role="group" aria-label={tr({ uz: 'Qaysi shakl?', ru: 'Какая фигура?' })}>
          {turlar.map(t => <QChip key={t.id} holat={tanlangan === t.id ? 'on' : undefined} onClick={() => setTanlangan(t.id)}><QolBelgi tur={t.id} kichik />{tr(t.nom)}</QChip>)}
        </div>
        <div className="ai-chiz-amal"><QTugma onClick={qoshish}>{tr({ uz: "Qo'shish", ru: "Добавить" })}</QTugma></div>
        {xabar && <div key={xabar.key} className={'ai-oqibat fade-step ' + (xabar.ok ? 'ok' : 'err')} role="status"><span>{xabar.t}</span></div>}
      </>} />
  );
}
const Screen3 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext(AiCtx);
  const rj = rejim || 'kamera';
  const qosh = useCoinQosh();
  const [xabar, setXabar] = useState(null);
  const birinchiKam = () => (TURLAR[rj].find(t => sanoq(t.id) < KERAK[rj]) || TURLAR[rj][0]).id;
  const [tanlangan, setTanlangan] = useState(birinchiKam);
  const yoz = useYozish((t) => setXabar({ ok: true, t: tr({ uz: `${turNomi(t)}: ${MAKS.kamera} ta surat — yetarli.`, ru: `${turNomi(t)}: ${MAKS.kamera} снимков — достаточно.` }), key: Date.now() }));
  const oldingi = useRef({});
  const tayyor = tayyorMi(rj);
  const bajarilgan = tayyor || !!storedAnswer;
  // har tur kerakli songa yetganda — bitta qator sabab
  useEffect(() => {
    TURLAR[rj].forEach(t => {
      const n = sanoq(t.id), was = oldingi.current[t.id] || 0;
      if (was < KERAK[rj] && n >= KERAK[rj]) setXabar({ ok: true, key: Date.now(), t: tr({ uz: `${tr(t.nom)}: ${KERAK[rj]} ta ${birlik(rj)} — AI'ga yetadi. Har xil bo'lsa, u yaxshiroq taniydi.`, ru: `${tr(t.nom)}: ${KERAK[rj]} шт. — ИИ хватит. Чем разнообразнее, тем лучше он узнаёт.` }) });
      oldingi.current[t.id] = n;
    });
    if (tayyor) { qosh('s3-misollar'); if (!storedAnswer) onAnswer(screen, { correct: true, picked: true, rejim: rj, sanoq: Object.fromEntries(TURLAR[rj].map(t => [t.id, sanoq(t.id)])) }); }
  }, [ai.versiya]); // eslint-disable-line
  const onQoshildi = (t) => { setXabar(null); const kam = TURLAR[rj].find(x => x.id !== t && sanoq(x.id) < KERAK[rj]); if (sanoq(t) >= KERAK[rj] && kam) setTanlangan(kam.id); };
  const yigTur = TURLAR[rj].filter(t => sanoq(t.id) >= KERAK[rj]).length;
  const pufak = tayyor
    ? tr({ uz: `Misollar tayyor: ${TURLAR[rj].map(t => `${tr(t.nom)} ${sanoq(t.id)}`).join(' · ')}.`, ru: `Примеры готовы: ${TURLAR[rj].map(t => `${tr(t.nom)} ${sanoq(t.id)}`).join(' · ')}.` })
    : rj === 'kamera' ? tr({ uz: "Har ishorani ko'rsating — suratlardan o'rganaman.", ru: "Покажите каждый жест — я учусь по снимкам." }) : tr({ uz: "Har shaklni chizib ko'rsating — chizmalardan o'rganaman.", ru: "Нарисуйте каждую фигуру — я учусь по рисункам." });
  return (
    <Stage eyebrow={tr({ uz: "O'rgatish · misol yig'ish", ru: "Обучение · сбор примеров" })} screen={screen} scrollSignal={yigTur} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!bajarilgan} label={bajarilgan ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Misollarni yig'ing (${yigTur}/3)`, ru: `Соберите примеры (${yigTur}/3)` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval={false}
        sarlavha={rj === 'kamera'
          ? tr({ uz: <>Har ishoradan kamida <span className="italic" style={{ color: T.accent }}>10 ta surat</span> yig'ing</>, ru: <>Соберите не меньше <span className="italic" style={{ color: T.accent }}>10 снимков</span> каждого жеста</> })
          : tr({ uz: <>Har shakldan kamida <span className="italic" style={{ color: T.accent }}>6 ta chizma</span> chizing</>, ru: <>Нарисуйте не меньше <span className="italic" style={{ color: T.accent }}>6 рисунков</span> каждой фигуры</> })}
        mentor={<Mentor>{rj === 'kamera'
          ? tr({ uz: "Qo'lingizni o'ngdagi oq ramkaga keltiring va tugmani bosib turing. Qo'lni sekin qimirlating: yaqin va uzoq, sal qiyshiq.", ru: "Поднесите руку к белой рамке справа и удерживайте кнопку. Медленно двигайте рукой: ближе и дальше, чуть наклонно." })
          : tr({ uz: "Shaklni tanlang, chizing va «Qo'shish»ni bosing. Har safar boshqacha chizing: katta va kichik, tekis va qiyshiq.", ru: "Выберите фигуру, нарисуйте и нажмите «Добавить». Каждый раз рисуйте по-разному: большую и маленькую, ровную и кривую." })}</Mentor>}
        harakat={rj === 'kamera'
          ? <div className="q-col"><KameraOyna yozish={yoz.tur ? `${turNomi(yoz.tur)} +1` : null} /><p className="ai-maxfiy">{tr({ uz: 'Suratlar hech qayerga yuborilmaydi: ular faqat shu sahifada, sahifa yopilsa o\'chadi.', ru: 'Снимки никуда не отправляются: они только на этой странице и удалятся, когда страницу закроют.' })}</p></div>
          : <ChizibQosh turlar={TURLAR.chizish} tanlangan={tanlangan} setTanlangan={setTanlangan} onQoshildi={onQoshildi} xabar={xabar} setXabar={setXabar} />}
        vizual={<AiPanel turlar={TURLAR[rj]} kerak={KERAK[rj]} yoz={rj === 'kamera' ? yoz : null} pufak={pufak}
          tanlangan={rj === 'chizish' ? tanlangan : null} onTanla={rj === 'chizish' ? setTanlangan : null}
          sabab={rj === 'kamera' && xabar && <div key={xabar.key} className={'ai-oqibat fade-step ' + (xabar.ok ? 'ok' : 'err')} role="status"><span>{xabar.t}</span></div>} />}
        xulosa={bajarilgan && tr({ uz: "Misollar tayyor. Ular qancha ko'p va har xil bo'lsa, AI shuncha yaxshi taniydi.", ru: "Примеры готовы. Чем их больше и чем они разнообразнее, тем лучше ИИ узнаёт." })}
      />
    </Stage>
  );
};

// ===== SCREEN 4 — O'RGATISH VA SINASH (QTushuncha): «O'rgatish» → jonli taxmin foizlari → 3 ta ishorani ketma-ket toptirish =====
// Misollar yo'q (sahifa yangilangan) — shu yerda qayta yig'ish qatorlari
function MisolYoq({ rj }) {
  return <p className="ai-ogoh-qator" role="status">{rj === 'kamera' ? tr({ uz: "Suratlar o'chgan — sahifa yangilandi. Shu yerda qaytadan yig'ing:", ru: "Снимки удалились — страница обновилась. Соберите заново здесь:" }) : tr({ uz: "Chizmalar o'chgan — sahifa yangilandi. Shu yerda qaytadan chizing:", ru: "Рисунки удалились — страница обновилась. Нарисуйте заново здесь:" })}</p>;
}
const Screen4 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext(AiCtx);
  const rj = rejim || 'kamera';
  const qosh = useCoinQosh();
  const turlar = TURLAR[rj];
  const [jarayon, setJarayon] = useState(null); // { i, n } | 'tayyor'
  const [tanildi, setTanildi] = useState(() => storedAnswer?.tanildi || {});
  const [navbat, setNavbat] = useState(() => turlar.findIndex(t => !(storedAnswer?.tanildi || {})[t.id]));
  const [sabab, setSabab] = useState(null);
  const [ishora, setIshora] = useState(null); // 15 soniyada tanilmasa — o'sha tur
  const [chizT, setChizT] = useState(null);  // chizish rejimi: oxirgi taxmin
  const [urinish, setUrinish] = useState(0);
  const [birinchi, setBirinchi] = useState(false);
  const barqaror = useRef(0);
  const boshVaqt = useRef(Date.now());
  const yoz = useYozish();
  const yetarli = tayyorMi(rj);
  const organgan = ai.organgan;
  const tugadi = navbat < 0 || turlar.every(t => tanildi[t.id]);
  const jonli = useJonliTaxmin(rj === 'kamera' && organgan && !tugadi);
  const taxmin = rj === 'kamera' ? jonli : chizT;
  const maqsad = !tugadi && navbat >= 0 ? turlar[navbat] : null;
  const organBosh = async () => {
    if (jarayon && jarayon !== 'tayyor') return;
    setJarayon({ i: 0, n: 1 });
    const n = await organ((i, m) => setJarayon({ i, n: m }));
    setJarayon('tayyor');
    boshVaqt.current = Date.now();
    setSabab({ ok: true, key: Date.now(), t: tr({ uz: rj === 'kamera' ? 'AI har suratdan belgilarni oldi va eslab qoldi.' : 'AI har chizmadan belgilarni oldi va eslab qoldi.', ru: rj === 'kamera' ? 'ИИ взял признаки из каждого снимка и запомнил их.' : 'ИИ взял признаки из каждого рисунка и запомнил их.' }), n });
  };
  const belgila = useCallback((t, r, qiymat) => {
    const yangi = { ...tanildi, [t.id]: { ...qiymat, foiz: r.foiz[t.id] } };
    setTanildi(yangi);
    setSabab({ ok: true, key: Date.now(), t: tr({ uz: `Tanidi: eng o'xshash ${r.k} ta ${birlik(rj)}dan ${r.son ? r.son[t.id] : Math.round(r.foiz[t.id] * r.k / 100)} tasi — ${tr(t.nom).toLowerCase()}.`, ru: `Узнал: из ${r.k} самых похожих ${r.son ? r.son[t.id] : Math.round(r.foiz[t.id] * r.k / 100)} — «${tr(t.nom)}».` }) });
    setIshora(null); setUrinish(0); barqaror.current = 0; boshVaqt.current = Date.now();
    const keyingi = turlar.findIndex(x => !yangi[x.id]);
    setNavbat(keyingi);
    if (keyingi < 0) { qosh('s4-tanidi'); onAnswer(screen, { correct: true, picked: true, rejim: rj, tanildi: yangi }); }
  }, [tanildi, turlar, rj]); // eslint-disable-line
  // kamera: 1 soniya davomida (ketma-ket 8 taxmin) maqsad tur ≥ 70% bo'lsa — tanildi
  useEffect(() => {
    if (rj !== 'kamera' || !jonli || !maqsad) return;
    if (!birinchi) setBirinchi(true);
    if (jonli.top === maqsad.id && jonli.foiz[maqsad.id] >= CHEGARA.kamera) {
      barqaror.current += 1;
      if (barqaror.current >= 8) belgila(maqsad, jonli, { soniya: Math.max(1, Math.round((Date.now() - boshVaqt.current) / 1000)) });
    } else barqaror.current = 0;
    if (!ishora && Date.now() - boshVaqt.current > 15000) setIshora({ tur: maqsad.id, eng: jonli.top });
  }, [jonli]); // eslint-disable-line
  // chizish: qalam ko'tarilgach 0,6 soniyada taxmin
  const chizildi = (ch) => {
    if (!organgan || !maqsad) return;
    const r = taxminQil(chizmaVek(ch));
    if (!r) return;
    setChizT(r); if (!birinchi) setBirinchi(true);
    if (r.top === maqsad.id && r.foiz[maqsad.id] >= CHEGARA.chizish) belgila(maqsad, r, { urinish: urinish + 1 });
    else {
      const u = urinish + 1; setUrinish(u);
      setSabab({ ok: false, key: Date.now(), t: tr({ uz: `AI «${turNomi(r.top)}» dedi (${r.foiz[r.top]}%). ${tr(maqsad.nom)}ni yana chizing.`, ru: `ИИ сказал «${turNomi(r.top)}» (${r.foiz[r.top]}%). Нарисуйте «${tr(maqsad.nom)}» ещё раз.` }) });
      if (u >= 3) setIshora({ tur: maqsad.id, eng: r.top });
    }
  };
  const ctl = useRef(null);
  const ishoraTur = ishora && turlar.find(t => t.id === ishora.tur);
  const [qoshXabar, setQoshXabar] = useState(null);
  const [chTan, setChTan] = useState(() => (turlar.find(t => sanoq(t.id) < KERAK.chizish) || turlar[0]).id);
  const chizYig = rj === 'chizish' && !yetarli && !organgan;
  const progress = jarayon && jarayon !== 'tayyor' ? jarayon : null;
  const tepada = (
    <div className="ai-organ">
      {!organgan && !progress && <QTugma onClick={organBosh} disabled={!yetarli || (rj === 'kamera' && ai.model !== 'tayyor')}>{rj === 'kamera' && ai.model !== 'tayyor' ? tr({ uz: 'AI yuklanmoqda…', ru: 'ИИ загружается…' }) : tr({ uz: "O'rgatish", ru: "Обучить" })}</QTugma>}
      {(progress || organgan) && <div className="ai-organ-chiziq"><span><i style={{ width: `${progress ? Math.round((progress.i / Math.max(progress.n, 1)) * 100) : 100}%` }} /></span>
        <small>{progress ? tr({ uz: `${rj === 'kamera' ? 'Suratlar' : 'Chizmalar'} o'rganilmoqda: ${progress.i}/${progress.n}`, ru: `${rj === 'kamera' ? 'Снимки' : 'Рисунки'} изучаются: ${progress.i}/${progress.n}` }) : tr({ uz: `AI tayyor: ${faolTurlar().reduce((s, t) => s + sanoq(t.id), 0)} ta ${birlik(rj)}`, ru: `ИИ готов: ${faolTurlar().reduce((s, t) => s + sanoq(t.id), 0)} шт.` })}</small></div>}
    </div>
  );
  const pufak = !organgan ? tr({ uz: rj === 'kamera' ? '«O\'rgatish»ni bosing — suratlaringizdan o\'rganaman.' : '«O\'rgatish»ni bosing — chizmalaringizdan o\'rganaman.', ru: rj === 'kamera' ? 'Нажмите «Обучить» — я учусь по вашим снимкам.' : 'Нажмите «Обучить» — я учусь по вашим рисункам.' })
    : tugadi ? tr({ uz: rj === 'kamera' ? 'AI uchala ishorani tanidi.' : 'AI uchala shaklni tanidi.', ru: rj === 'kamera' ? 'ИИ узнал все три жеста.' : 'ИИ узнал все три фигуры.' })
      : taxmin ? <>{tr({ uz: 'Bu — ', ru: 'Это — ' })}<b>{turNomi(taxmin.top)}</b> ({taxmin.foiz[taxmin.top]}%)</> : tr({ uz: rj === 'kamera' ? "Ishorani ko'rsating." : 'Shaklni chizing.' });
  const vazifa = (
    <div className="ai-vazifa">
      {turlar.map((t, i) => {
        const v = tanildi[t.id];
        return <span key={t.id} className={'ai-vazifa-k' + (v ? ' ok' : i === navbat ? ' joriy' : '')}><QolBelgi tur={t.id} kichik /><b>{i + 1} · {tr(t.nom)}</b>{v && <small>✓ {v.foiz}%</small>}</span>;
      })}
    </div>
  );
  return (
    <Stage eyebrow={tr({ uz: "O'rgatish · sinash", ru: "Обучение · проверка" })} screen={screen} scrollSignal={Object.keys(tanildi).length} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!tugadi} label={tugadi ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : !organgan ? tr({ uz: "Avval «O'rgatish»ni bosing", ru: "Сначала нажмите «Обучить»" }) : tr({ uz: `${rj === 'kamera' ? 'Ishoralarni' : 'Shakllarni'} toptiring (${Object.keys(tanildi).length}/3)`, ru: `Пусть ИИ узнает ${rj === 'kamera' ? 'жесты' : 'фигуры'} (${Object.keys(tanildi).length}/3)` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval={false}
        sarlavha={rj === 'kamera'
          ? tr({ uz: <>AI'ni o'rgating va <span className="italic" style={{ color: T.accent }}>3 ta ishorani toptiring</span></>, ru: <>Обучите ИИ и <span className="italic" style={{ color: T.accent }}>пусть он узнает 3 жеста</span></> })
          : tr({ uz: <>AI'ni o'rgating va <span className="italic" style={{ color: T.accent }}>3 ta shaklni toptiring</span></>, ru: <>Обучите ИИ и <span className="italic" style={{ color: T.accent }}>пусть он узнает 3 фигуры</span></> })}
        mentor={<Mentor>{rj === 'kamera'
          ? tr({ uz: "«O'rgatish»ni bosing: AI har suratdan belgilarni oladi va eslab qoladi. Keyin ishoralarni bittadan ko'rsating — AI har lahzada taxmin qiladi.", ru: "Нажмите «Обучить»: ИИ возьмёт признаки из каждого снимка и запомнит их. Потом показывайте жесты по одному — ИИ угадывает каждое мгновение." })
          : tr({ uz: "«O'rgatish»ni bosing: AI har chizmadan belgilarni oladi va eslab qoladi. Keyin shakllarni bittadan chizing — qalamni ko'targaningizda AI taxmin qiladi.", ru: "Нажмите «Обучить»: ИИ возьмёт признаки из каждого рисунка и запомнит их. Потом рисуйте фигуры по одной — когда отпустите карандаш, ИИ угадает." })}</Mentor>}
        harakat={<div className="q-col">
          {rj === 'kamera' ? <KameraOyna yozish={yoz.tur ? `${turNomi(yoz.tur)} +1` : null} />
            : chizYig ? <ChizibQosh turlar={turlar} tanlangan={chTan} setTanlangan={setChTan} onQoshildi={(t) => { const kam = turlar.find(x => sanoq(x.id) < KERAK.chizish); if (sanoq(t) >= KERAK.chizish && kam) setChTan(kam.id); }} xabar={qoshXabar} setXabar={setQoshXabar} />
              : <ChizishOyna ctl={ctl} yangidanTozala onKotarildi={chizildi} />}
          {vazifa}
        </div>}
        vizual={<AiPanel turlar={turlar} taxmin={organgan ? taxmin : null} pufak={pufak} tepada={tepada}
          tanlangan={chizYig ? chTan : null} onTanla={chizYig ? setChTan : null}
          yoz={rj === 'kamera' && (!yetarli || ishora) ? yoz : null} yozTurlar={!yetarli ? null : ishora ? [ishora.tur] : null}
          kerak={!yetarli ? KERAK[rj] : null}
          sabab={<>
            {!yetarli && !organgan && <MisolYoq rj={rj} />}
            {organgan && birinchi && taxmin && <p className="ai-foiz-izoh">{tr({ uz: `Foiz — eng o'xshash ${taxmin.k} ta ${birlik(rj)}dan nechtasi shu ${rj === 'kamera' ? 'ishora' : 'shakl'}: ${taxmin.son ? taxmin.son[taxmin.top] : ''} tasi ${turNomi(taxmin.top).toLowerCase()} bo'lsa — ${taxmin.foiz[taxmin.top]}%.`, ru: `Процент — сколько из ${taxmin.k} самых похожих относятся к ${rj === 'kamera' ? 'жесту' : 'фигуре'}: если ${taxmin.son ? taxmin.son[taxmin.top] : ''} из них — «${turNomi(taxmin.top)}», то ${taxmin.foiz[taxmin.top]}%.` })}</p>}
            {ishoraTur && !tugadi && <p className="ai-ogoh-qator" role="status">{rj === 'kamera'
              ? tr({ uz: `AI ${tr(ishoraTur.nom).toLowerCase()}ni tanimayapti — ko'proq «${turNomi(ishora.eng)}» deyapti. ${tr(ishoraTur.nom)}ga yana surat qo'shing.`, ru: `ИИ не узнаёт «${tr(ishoraTur.nom)}» — чаще говорит «${turNomi(ishora.eng)}». Добавьте снимков для «${tr(ishoraTur.nom)}».` })
              : tr({ uz: `AI ${tr(ishoraTur.nom).toLowerCase()}ni tanimayapti. ${tr(ishoraTur.nom)}ga yana chizma qo'shing: chizing, «Qo'shish»ni bosing.`, ru: `ИИ не узнаёт «${tr(ishoraTur.nom)}». Добавьте рисунков: нарисуйте и нажмите «Добавить».` })}</p>}
            {ishoraTur && !tugadi && rj === 'chizish' && <div className="ai-chiz-amal"><QTugma ikkinchi onClick={() => { const ch = ctl.current ? ctl.current.chiziqlar() : []; const v = chizmaVek(ch); if (!v) return; const m = { ch, kichik: chizmaRasm(ch), vek: v }; misolQosh(ishoraTur.id, m); ctl.current.tozala(); setSabab({ ok: true, key: Date.now(), t: tr({ uz: `${tr(ishoraTur.nom)}: ${sanoq(ishoraTur.id)} ta chizma. Yana chizing.`, ru: `${tr(ishoraTur.nom)}: рисунков ${sanoq(ishoraTur.id)}. Нарисуйте ещё.` }) }); setUrinish(0); }}>{tr({ uz: "Qo'shish", ru: "Добавить" })}</QTugma></div>}
            {sabab && <div key={sabab.key} className={'ai-oqibat fade-step ' + (sabab.ok ? 'ok' : 'err')} role="status"><span>{sabab.t}</span></div>}
          </>} />}
        xulosa={tugadi && tr({ uz: "AI yangi kadrni o'zi ko'rgan suratlar bilan solishtiradi va eng o'xshash turni aytadi.", ru: "ИИ сравнивает новый кадр с увиденными снимками и называет самый похожий вид." })}
      />
    </Stage>
  );
};

// Savol yonidagi kichik AI paneli — «Namuna» (javob chizilmaydi; faqat vaziyat)
const SavolPanel = ({ qol, chiziqlar }) => (
  <div className="ai-savol-p" aria-hidden="true">
    <div className="ai-savol-kadr"><QolBelgi tur={qol} />{qol === 'kitob' && null}</div>
    <ul>{chiziqlar.map(([id, f]) => <li key={id} className={f === Math.max(...chiziqlar.map(x => x[1])) ? 'eng' : ''}><span>{turNomi(id)}</span><i><b style={{ width: `${f}%` }} /></i><em>{f}%</em></li>)}</ul>
    <small>{tr({ uz: 'Namuna', ru: 'Образец' })}</small>
  </div>
);
const KitobBelgi = () => (
  <svg className="ai-belgi" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M10 16c7-3 15-3 22 2 7-5 15-5 22-2v34c-7-3-15-3-22 2-7-5-15-5-22-2z" fill="#E9533A" stroke="#9A2D1C" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M32 18v34" stroke="#9A2D1C" strokeWidth="1.8" />
    <path d="M14 22c5-2 10-2 14 1M14 28c5-2 10-2 14 1M36 23c4-3 9-3 14-1M36 29c4-3 9-3 14-1" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.7" fill="none" strokeLinecap="round" />
  </svg>
);

// ===== SCREEN 5 — TEST 1 (INLINE_KEYS.s5 = 1) =====
const Screen5 = (props) => (
  <QuestionScreen {...props} scope="module-mikro" eyebrow={tr({ uz: 'Mashq · 1-savol', ru: 'Тренировка · вопрос 1' })}
    questionText={tr({ uz: "AI qog'ozni «Tosh» deyapti. Nima qilasiz?", ru: 'ИИ называет бумагу «Камнем». Что вы сделаете?' })}
    question={tr({ uz: <><p className="eyebrow" style={{ color: T.accent }}>To'g'ri javobni tanlang</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>AI qog'ozni «Tosh» deyapti. <span className="italic" style={{ color: T.accent }}>Nima qilasiz?</span></h2><SavolPanel qol="qogoz" chiziqlar={[['tosh', 60], ['qogoz', 30], ['qaychi', 10]]} /></div></>, ru: <><p className="eyebrow" style={{ color: T.accent }}>Выберите правильный ответ</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>ИИ называет бумагу «Камнем». <span className="italic" style={{ color: T.accent }}>Что вы сделаете?</span></h2><SavolPanel qol="qogoz" chiziqlar={[['tosh', 60], ['qogoz', 30], ['qaychi', 10]]} /></div></> })}
    options={[
      { uz: '«Tosh» suratlarini o\'chirib tashlayman', ru: 'Удалю все снимки «Камня»' },
      { uz: '«Qog\'oz»ga har xil suratlar qo\'shaman', ru: 'Добавлю разные снимки «Бумаги»' },
      { uz: 'Kamerani boshqa tomonga burib qo\'yaman', ru: 'Поверну камеру в другую сторону' },
      { uz: 'Sahifani yopib, qayta ochib ko\'raman', ru: 'Закрою страницу и открою снова' },
    ]} correctIdx={1}
    explainCorrect={{ uz: "Qog'oz misollari ko'paysa, AI uni ko'proq holatda taniydi.", ru: "Больше примеров бумаги — ИИ узнаёт её в большем числе положений." }}
    explainWrong={{
      0: { uz: 'Tosh suratlarisiz AI toshni ham tanimay qoladi.', ru: 'Без снимков камня ИИ перестанет узнавать и камень.' },
      2: { uz: "Kamera burilsa ham, AI'dagi misollar o'sha-o'sha.", ru: "Камеру повернули, а примеры у ИИ всё те же." },
      3: { uz: "Sahifa yopilsa, suratlar o'chadi — AI hammasini unutadi.", ru: "Закроете страницу — снимки удалятся, ИИ всё забудет." },
      default: { uz: "AI'ga qog'ozning har xil misollari kerak.", ru: "ИИ нужны разные примеры бумаги." },
    }} />
);

// ===== SCREEN 6 — AI'NI ALDANG (QTushuncha): 4 sinov kartasi (fikr → sinash → natija) → yangi tur =====
const SINOVLAR = {
  kamera: [
    { id: 1, nom: { uz: "Qo'lni ramkadan oling", ru: "Уберите руку из рамки" }, top: { uz: "Qo'lingizni oq ramkadan butunlay oling: ramkada faqat fon qolsin.", ru: "Полностью уберите руку из белой рамки: в рамке пусть останется только фон." }, kutilgan: null, sahna: 'chet' },
    { id: 2, nom: { uz: "Boshqa qo'l", ru: "Другая рука" }, top: { uz: "Qaychini boshqa qo'lingiz bilan ko'rsating.", ru: "Покажите ножницы другой рукой." }, kutilgan: 'qaychi', sahna: 'qaychi' },
    { id: 3, nom: { uz: 'Uzoqlashing', ru: 'Отойдите' }, top: { uz: "Kameradan 2 qadam orqaga o'ting va toshni ko'rsating.", ru: "Отойдите от камеры на 2 шага и покажите камень." }, kutilgan: 'tosh', sahna: 'uzoq' },
    { id: 4, nom: { uz: 'Kitob', ru: 'Книга' }, top: { uz: "Kameraga kitob ko'rsating.", ru: "Покажите камере книгу." }, kutilgan: null, sahna: 'kitob' },
  ],
  chizish: [
    { id: 1, nom: { uz: 'Chiziq', ru: 'Линия' }, top: { uz: "Bitta to'g'ri chiziq chizing.", ru: "Нарисуйте одну прямую линию." }, kutilgan: null, sahna: 'chiziq' },
    { id: 2, nom: { uz: "Boshqa qo'l", ru: "Другая рука" }, top: { uz: "Doirani boshqa qo'lingiz bilan chizing.", ru: "Нарисуйте круг другой рукой." }, kutilgan: 'doira', sahna: 'doira' },
    { id: 3, nom: { uz: 'Juda kichik', ru: 'Очень маленький' }, top: { uz: 'Uchburchakni juda kichik qilib chizing.', ru: 'Нарисуйте треугольник совсем маленьким.' }, kutilgan: 'uchburchak', sahna: 'kichik' },
    { id: 4, nom: { uz: 'Kvadrat', ru: 'Квадрат' }, top: { uz: 'Kvadrat chizing.', ru: 'Нарисуйте квадрат.' }, kutilgan: null, sahna: 'kvadrat' },
  ],
};
const sinovSabab = (rj, id, tanidi, tur) => {
  const T2 = turNomi(tur);
  if (rj === 'kamera') {
    if (id === 1) return { uz: `AI baribir «${T2}» dedi: u faqat 3 turni biladi — bo'sh ramkani ham ulardan biriga o'xshatdi.`, ru: `ИИ всё равно сказал «${T2}»: он знает только 3 вида — и пустую рамку приравнял к одному из них.` };
    if (id === 2) return tanidi ? { uz: "Tanidi: qo'l boshqa, lekin ikki barmoq ochiq — misollarga o'xshash.", ru: "Узнал: рука другая, но два пальца раскрыты — похоже на примеры." } : { uz: "Adashdi: AI bu qo'lni misollarda deyarli ko'rmagan.", ru: "Ошибся: эту руку ИИ в примерах почти не видел." };
    if (id === 3) return tanidi ? { uz: "Tanidi: uzoqdan ham qo'l shakli misollarga o'xshadi.", ru: "Узнал: и издалека форма руки похожа на примеры." } : { uz: "Adashdi: uzoqda qo'l kichik, ramkada ko'proq fon.", ru: "Ошибся: издалека рука маленькая, в рамке больше фона." };
    return { uz: `AI «${T2}» dedi: u kitobni bilmaydi va eng o'xshash turni tanladi.`, ru: `ИИ сказал «${T2}»: книгу он не знает и выбрал самый похожий вид.` };
  }
  if (id === 1) return { uz: `AI baribir «${T2}» dedi: u faqat 3 shaklni biladi — chiziqni ham ulardan biriga o'xshatdi.`, ru: `ИИ всё равно сказал «${T2}»: он знает только 3 фигуры — и линию приравнял к одной из них.` };
  if (id === 2) return tanidi ? { uz: 'Tanidi: chizma boshqacha, lekin baribir doiraga o\'xshash.', ru: 'Узнал: рисунок другой, но всё же похож на круг.' } : { uz: "Adashdi: bu qo'l bilan chizilgan doira misollarga o'xshamadi.", ru: "Ошибся: круг, нарисованный этой рукой, не похож на примеры." };
  if (id === 3) return tanidi ? { uz: 'Tanidi: AI chizmani bir xil o\'lchamga keltirib solishtiradi.', ru: 'Узнал: ИИ приводит рисунок к одному размеру и сравнивает.' } : { uz: 'Adashdi: juda kichik chizmada shakl misollarga o\'xshamay qoldi.', ru: 'Ошибся: в очень маленьком рисунке фигура перестала быть похожей.' };
  return { uz: `AI «${T2}» dedi: u kvadratni bilmaydi va eng o'xshash shaklni tanladi.`, ru: `ИИ сказал «${T2}»: квадрат он не знает и выбрал самую похожую фигуру.` };
};
// Sinov kartasidagi kichik sahna (chizilgan; odam yo'q — faqat qo'l)
const SinovSahna = ({ s }) => (
  <div className={'ai-sinov-sahna ' + s}>
    {s === 'chet' && <><span className="ai-ss-kadr" /><span className="ai-ss-qol chet"><QolBelgi tur="qogoz" /></span></>}
    {s === 'qaychi' && <><span className="ai-ss-kadr" /><span className="ai-ss-qol oyna"><QolBelgi tur="qaychi" /></span></>}
    {s === 'uzoq' && <><span className="ai-ss-kadr" /><span className="ai-ss-qol uzoq"><QolBelgi tur="tosh" /></span></>}
    {s === 'kitob' && <><span className="ai-ss-kadr" /><span className="ai-ss-qol"><KitobBelgi /></span></>}
    {s === 'chiziq' && <svg viewBox="0 0 64 40"><path d="M12 30L52 10" stroke={OLAM.qalam} strokeWidth="4" strokeLinecap="round" /></svg>}
    {s === 'doira' && <svg viewBox="0 0 64 40"><path d="M32 6c11 1 18 7 16 15-2 9-12 13-21 11S12 22 16 14c2-4 7-7 14-8" fill="none" stroke={OLAM.qalam} strokeWidth="3.6" strokeLinecap="round" /></svg>}
    {s === 'kichik' && <svg viewBox="0 0 64 40"><path d="M32 17l4 7h-8z" fill="none" stroke={OLAM.qalam} strokeWidth="2.4" strokeLinejoin="round" /></svg>}
    {s === 'kvadrat' && <svg viewBox="0 0 64 40"><rect x="18" y="6" width="28" height="28" fill="none" stroke={OLAM.qalam} strokeWidth="3.6" strokeLinejoin="round" /></svg>}
  </div>
);
const Screen6 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext(AiCtx);
  const rj = rejim || 'kamera';
  const qosh = useCoinQosh();
  const kartalar = SINOVLAR[rj];
  const yt = YANGI_TUR[rj];
  const [natija, setNatija] = useState(() => storedAnswer?.sinovlar || []); // [{ id, fikr, tur, foiz, tanidi }]
  const [joriy, setJoriy] = useState(() => Math.min((storedAnswer?.sinovlar || []).length, 3));
  const [fikr, setFikr] = useState(null);
  const [hisob, setHisob] = useState(null); // 3, 2, 1
  const [chaqnash, setChaqnash] = useState(0);
  const [sabab, setSabab] = useState(null);
  const [qayta, setQayta] = useState(storedAnswer?.yangiTur ? 'tanidi' : null); // null | 'yig' | 'sina' | 'tanidi'
  const [qaytaNat, setQaytaNat] = useState(null);
  const [muz, setMuz] = useState(null); // F-1130-02: sinov natijasi — AI ko'rgan kadr va foizlar bitta joyda muzlaydi (jonli chiziqlar bilan zid chiqmasin)
  const ctl = useRef(null);
  const yoz = useYozish();
  const organgan = ai.organgan;
  const jonli = useJonliTaxmin(rj === 'kamera' && organgan);
  const torttasi = natija.length >= 4;
  const adashdiSoni = natija.filter(n => !n.tanidi).length;
  const bajarildi = !!storedAnswer?.yangiTur || qayta === 'tanidi';
  const qaytaKarta = rj === 'kamera' ? kartalar[0] : kartalar[3];
  // 4 sinovdan keyin — yangi tur qatori ochiladi
  useEffect(() => { if (torttasi && !qayta) { qosh('s6-aldash'); AI.yangiTur = true; aiYangila(); setQayta('yig'); } }, [torttasi]); // eslint-disable-line
  useEffect(() => { if (qayta === 'yig' && sanoq(yt.id) >= KERAK[rj]) { setQayta('sina'); setSabab({ ok: true, key: Date.now(), t: tr({ uz: rj === 'kamera' ? 'AI yangilandi: 4 tur. Endi qo\'lni yana ramkadan oling.' : 'AI yangilandi: 4 tur. Endi yana kvadrat chizing.', ru: rj === 'kamera' ? 'ИИ обновился: 4 вида. Теперь снова уберите руку из рамки.' : 'ИИ обновился: 4 вида. Теперь снова нарисуйте квадрат.' }) }); } }, [ai.versiya]); // eslint-disable-line
  const yakunla = (r, karta, f) => {
    const tanidi = !!karta.kutilgan && r.top === karta.kutilgan;
    const yangi = [...natija, { id: karta.id, fikr: f, tur: r.top, foiz: r.foiz[r.top], tanidi }];
    setNatija(yangi); setFikr(null); setMuz(r);
    setSabab({ ok: tanidi, key: Date.now(), kadr: r.kadr, t: tr(sinovSabab(rj, karta.id, tanidi, r.top)) });
    if (yangi.length < 4) setTimeout(() => setJoriy(yangi.length), 900);
  };
  const qaytaYakunla = (r) => {
    const ok = r.top === yt.id;
    setQaytaNat(r); setMuz(r);
    if (ok) {
      setQayta('tanidi');
      setSabab({ ok: true, key: Date.now(), t: tr({ uz: rj === 'kamera' ? 'Endi tanidi: bo\'sh kadr ham misol bilan o\'rgatildi.' : 'Endi tanidi: AI bilmagan shakllar ham misol bilan o\'rgatildi.', ru: rj === 'kamera' ? 'Теперь узнал: пустому кадру тоже научили на примерах.' : 'Теперь узнал: незнакомым фигурам тоже научили на примерах.' }) });
      qosh('s6-yangi-tur');
      onAnswer(screen, { correct: true, picked: true, rejim: rj, sinovlar: natija, yangiTur: true, yangiSanoq: sanoq(yt.id) });
    } else setSabab({ ok: false, key: Date.now(), t: tr({ uz: rj === 'kamera' ? `Hali «${turNomi(r.top)}» deyapti — «Hech narsa»ga boshqa joydan ham surat qo'shing.` : `Hali «${turNomi(r.top)}» deyapti — «Boshqa»ga yana chizma qo'shing.`, ru: rj === 'kamera' ? `Пока говорит «${turNomi(r.top)}» — добавьте в «Ничего» снимки и с другого места.` : `Пока говорит «${turNomi(r.top)}» — добавьте в «Другое» ещё рисунков.` }) });
  };
  // kamera: 3-2-1 → kadr (0,3 soniya ichidagi 3 taxminning o'rtachasi)
  const sana = async (onTayyor) => {
    for (const n of [3, 2, 1]) { setHisob(n); await kut(kamaytir() ? 300 : 900); }
    setHisob(null); setChaqnash(Date.now());
    const r = await lahzaTaxmin(6, 90);
    if (r) onTayyor(r);
    else setSabab({ ok: false, key: Date.now(), t: tr({ uz: 'Kamera kadrni bermadi — qaytadan urinib ko\'ring.', ru: 'Камера не дала кадр — попробуйте ещё раз.' }) });
  };
  const tanla = (f) => {
    if (fikr || torttasi || hisob) return;
    setFikr(f); setSabab(null); setMuz(null);
    if (rj === 'kamera') sana((r) => yakunla(r, kartalar[joriy], f));
    else setSabab({ ok: true, key: Date.now(), t: tr({ uz: 'Endi oynaga chizing — qalamni ko\'targaningizda AI javob beradi.', ru: 'Теперь рисуйте в окне — когда отпустите карандаш, ИИ ответит.' }) });
  };
  const chizildi = (ch) => {
    const r = taxminQil(chizmaVek(ch));
    if (!r) return;
    if (qayta === 'sina') { qaytaYakunla(r); return; }
    if (!fikr || torttasi) return;
    yakunla(r, kartalar[joriy], fikr);
  };
  const qoshBoshqa = () => {
    const ch = ctl.current ? ctl.current.chiziqlar() : [];
    const v = chizmaVek(ch);
    if (!v) { setSabab({ ok: false, key: Date.now(), t: tr({ uz: 'Avval shaklni chizing.', ru: 'Сначала нарисуйте фигуру.' }) }); return; }
    misolQosh(yt.id, { ch, kichik: chizmaRasm(ch), vek: v }); ctl.current.tozala();
  };
  const karta = kartalar[Math.min(joriy, 3)];
  const jadval = (
    <table className="ai-jadval">
        <thead><tr><th>{tr({ uz: 'Sinov', ru: 'Проверка' })}</th><th>{tr({ uz: 'Siz', ru: 'Вы' })}</th><th>AI</th><th>{tr({ uz: 'Natija', ru: 'Итог' })}</th></tr></thead>
        <tbody>{kartalar.map(k => { const n = natija.find(x => x.id === k.id); const mos = n && ((n.fikr === 'taniydi') === n.tanidi); return (
          <tr key={k.id} className={n ? (n.tanidi ? 'ok' : 'err') : ''}><td>{tr(k.nom)}</td><td>{n ? <>{n.fikr === 'taniydi' ? tr({ uz: 'Taniydi', ru: 'Узнает' }) : tr({ uz: 'Adashadi', ru: 'Ошибётся' })}{mos ? ' ✓' : ''}</> : '—'}</td><td>{n ? `${turNomi(n.tur)} ${n.foiz}%` : '—'}</td><td>{n ? (n.tanidi ? tr({ uz: 'tanidi', ru: 'узнал' }) : tr({ uz: 'adashdi', ru: 'ошибся' })) : '—'}</td></tr>
        ); })}</tbody>
      </table>
  );
  const harakat = (
    <div className="q-col">
      {!torttasi ? (
        <div className="ai-sinov-karta fade-step" key={karta.id}>
          <span className="q-yorliq">{tr({ uz: 'Sinov', ru: 'Проверка' })} · {Math.min(natija.length + 1, 4)}/4</span>
          <div className="ai-sinov-tepa"><SinovSahna s={karta.sahna} /><div><b>{tr(karta.nom)}</b><p>{tr(karta.top)}</p></div></div>
          <span className="ai-savol-y">{tr({ uz: 'Sizningcha, AI taniydimi?', ru: 'Как думаете, ИИ узнает?' })}</span>
          <div className="ai-ikki-tugma">
            <QChip holat={fikr === 'taniydi' ? 'on' : undefined} onClick={() => tanla('taniydi')} disabled={!!fikr || !organgan}>{tr({ uz: 'Taniydi', ru: 'Узнает' })}</QChip>
            <QChip holat={fikr === 'adashadi' ? 'on' : undefined} onClick={() => tanla('adashadi')} disabled={!!fikr || !organgan}>{tr({ uz: 'Adashadi', ru: 'Ошибётся' })}</QChip>
          </div>
          {!organgan && <p className="ai-ogoh-qator">{tr({ uz: "Avval oldingi ekranda «O'rgatish»ni bosing.", ru: "Сначала нажмите «Обучить» на прошлом экране." })}</p>}
        </div>
      ) : (
        <div className="ai-sinov-karta fade-step">
          <b className="ai-sinov-jami">{tr({ uz: `4 sinovdan ${adashdiSoni} tasida AI adashdi.`, ru: `В ${adashdiSoni} из 4 проверок ИИ ошибся.` })}</b>
          <p>{rj === 'kamera'
            ? tr({ uz: `Bo'sh ramkada u baribir «${turNomi(natija[0] ? natija[0].tur : 'tosh')}» dedi — «Hech narsa» degan turni bilmaydi.`, ru: `На пустую рамку он всё равно сказал «${turNomi(natija[0] ? natija[0].tur : 'tosh')}» — вида «Ничего» он не знает.` })
            : tr({ uz: `Chiziqni u baribir «${turNomi(natija[0] ? natija[0].tur : 'doira')}» dedi — «Boshqa» degan turni bilmaydi.`, ru: `Линию он всё равно назвал «${turNomi(natija[0] ? natija[0].tur : 'doira')}» — вида «Другое» он не знает.` })}</p>
          <span className="ai-savol-y">{rj === 'kamera' ? tr({ uz: "Qo'lingizni ramkadan oling va faqat fonni ko'rsating: 10 ta surat.", ru: "Уберите руку из рамки и покажите только фон: 10 снимков." }) : tr({ uz: "AI bilmagan shakllar uchun yangi tur. Unga 6 ta har xil chizma qo'shing: chiziq, kvadrat, harf.", ru: "Новый вид для фигур, которых ИИ не знает. Добавьте 6 разных рисунков: линия, квадрат, буква." })}</span>
          {qayta === 'sina' && rj === 'kamera' && <QTugma onClick={() => { setSabab(null); sana(qaytaYakunla); }} disabled={!!hisob}>{tr({ uz: "Qo'lni olib, qayta sinash", ru: "Убрать руку и проверить снова" })}</QTugma>}
          {qayta === 'sina' && rj === 'chizish' && <p className="ai-savol-y">{tr({ uz: 'Endi yana kvadrat chizing.', ru: 'Теперь снова нарисуйте квадрат.' })}</p>}
        </div>
      )}
      {rj === 'chizish' && <ChizishOyna ctl={ctl} yangidanTozala={qayta !== 'yig'} onKotarildi={qayta === 'yig' ? undefined : chizildi}
          pastda={qayta === 'yig' ? <div className="ai-chiz-amal"><QTugma onClick={qoshBoshqa}>{tr({ uz: "Qo'shish", ru: "Добавить" })}</QTugma></div> : null} />}
      {rj === 'kamera' && jadval}
    </div>
  );
  const pufak = hisob ? tr({ uz: 'Ramkaga qarayapman…', ru: 'Смотрю в рамку…' }) : qaytaNat && qayta !== 'yig' ? <>{tr({ uz: 'Bu — ', ru: 'Это — ' })}<b>{turNomi(qaytaNat.top)}</b> ({qaytaNat.foiz[qaytaNat.top]}%)</>
    : natija.length ? <>{tr({ uz: 'Bu — ', ru: 'Это — ' })}<b>{turNomi(natija[natija.length - 1].tur)}</b> ({natija[natija.length - 1].foiz}%)</> : tr({ uz: "Sinovni tanlang — keyin ko'rsating.", ru: "Выберите проверку — потом покажите." });
  const vizual = (
    <div className="q-col">
      {rj === 'kamera' && <KameraOyna ixcham chaqnash={chaqnash} yozish={yoz.tur ? `${turNomi(yoz.tur)} +1` : null} ustida={hisob ? <span className="ai-hisob" key={hisob}>{hisob}</span> : null} />}
      <AiPanel ixcham={rj === 'kamera'} turlar={faolTurlar()} pufak={pufak} taxmin={rj === 'kamera' && organgan && !hisob ? (muz || jonli) : null}
        yoz={qayta === 'yig' && rj === 'kamera' ? yoz : null} yozTurlar={[yt.id]} kerak={qayta === 'yig' ? KERAK[rj] : null}
        sabab={sabab && <div key={sabab.key} className={'ai-oqibat fade-step ' + (sabab.ok ? 'ok' : 'err') + (sabab.kadr ? ' kadrli' : '')} role="status">{sabab.kadr && <figure className="ai-korgan"><img src={sabab.kadr} alt="" /><figcaption>{tr({ uz: 'AI ko\'rgan', ru: 'ИИ видел' })}</figcaption></figure>}<span>{sabab.t}</span></div>} />
      {rj !== 'kamera' && jadval}
    </div>
  );
  const navLbl = bajarildi ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : torttasi ? tr({ uz: 'Yangi tur qo\'shing', ru: 'Добавьте новый вид' }) : tr({ uz: `Sinovlarni o'tkazing (${natija.length}/4)`, ru: `Проведите проверки (${natija.length}/4)` });
  return (
    <Stage eyebrow={tr({ uz: "Sinash · AI'ni aldash", ru: "Проверка · обман ИИ" })} screen={screen} scrollSignal={natija.length + (qayta ? 5 : 0)} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!bajarildi} label={navLbl} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval={false}
        sarlavha={tr({ uz: <>AI'ni aldab ko'ring: <span className="italic" style={{ color: T.accent }}>u qachon adashadi?</span></>, ru: <>Обманите ИИ: <span className="italic" style={{ color: T.accent }}>когда он ошибается?</span></> })}
        mentor={<Mentor>{rj === 'kamera'
          ? tr({ uz: 'Har sinovdan oldin tanlang: AI taniydimi yoki adashadimi. Keyin 3 soniya ichida kameraga ko\'rsating.', ru: 'Перед каждой проверкой выберите: узнает ИИ или ошибётся. Потом за 3 секунды покажите камере.' })
          : tr({ uz: 'Har sinovdan oldin tanlang: AI taniydimi yoki adashadimi. Keyin oynaga chizing.', ru: 'Перед каждой проверкой выберите: узнает ИИ или ошибётся. Потом нарисуйте в окне.' })}</Mentor>}
        harakat={harakat} vizual={vizual}
        xulosa={bajarildi && tr({ uz: "AI faqat o'zi bilgan turlardan tanlaydi. Yangi narsani tanishi uchun unga yangi tur va misollar kerak.", ru: "ИИ выбирает только из видов, которые знает. Чтобы узнать новое, ему нужен новый вид и примеры." })}
      />
    </Stage>
  );
};

// ===== SCREEN 7 — TOSH, QAYCHI, QOG'OZ: o'z AI'ingiz kompyuterga qarshi, 5 ochkogacha; natija «Sinf doskasi»ga =====
const YUTADI = { tosh: 'qaychi', qaychi: 'qogoz', qogoz: 'tosh' };
const YUTISH_GAP = { tosh: { uz: 'tosh qaychini sindiradi', ru: 'камень ломает ножницы' }, qaychi: { uz: "qaychi qog'ozni kesadi", ru: "ножницы режут бумагу" }, qogoz: { uz: "qog'oz toshni o'raydi", ru: "бумага заворачивает камень" } };
const tasodifiy = () => { const a = new Uint32Array(1); (window.crypto || window.msCrypto).getRandomValues(a); return ['tosh', 'qaychi', 'qogoz'][a[0] % 3]; };
// F-1130-02 (4, 5, 6-band): katta sanoq «Tosh — Qaychi — Qog'oz — Bir, ikki, uch!», AI ko'rgan kadr + belgi, kompyuter kartasi ag'dariladi,
// raund natijasi katta banner. Qaror 6 kadr ovozi bilan; ishonch past (4/6 dan kam yoki foiz < 60) — raund hisoblanmaydi. Doska — oynada (DoskaTugma).
const SANOQ_SOZ = [{ uz: 'Tosh', ru: 'Камень' }, { uz: 'Qaychi', ru: 'Ножницы' }, { uz: "Qog'oz", ru: "Бумага" }, { uz: 'Bir, ikki, uch!', ru: 'Раз, два, три!' }];
const Screen7 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext(AiCtx);
  const rj = rejim || 'kamera';
  const qosh = useCoinQosh();
  const [hisob, setHisob] = useState(() => storedAnswer ? { siz: storedAnswer.siz, komp: storedAnswer.komp } : { siz: 0, komp: 0 });
  const [aiXato, setAiXato] = useState(storedAnswer?.aiXato || 0);
  const [raund, setRaund] = useState(null); // { siz, rasm, foiz, komp, natija, kadr } | { qayta, matn, kadr }
  const [tarix, setTarix] = useState([]);   // ['siz' | 'komp' | 'durang']
  const [soz, setSoz] = useState(null);     // sanoq so'zi indeksi
  const [chaqnash, setChaqnash] = useState(0);
  const [bekor, setBekor] = useState(false);
  const ctl = useRef(null);
  const tugadi = hisob.siz >= 5 || hisob.komp >= 5;
  const saqlandi = !!storedAnswer;
  const organgan = ai.organgan;
  const band = soz !== null;
  const hal = (r, kadr) => {
    const sizTur = OYIN_TUR[r.top];
    const f = r.foiz[r.top];
    const ishonchsiz = rj === 'kamera' && r.ishonch != null && r.ishonch < 0.67;
    if (!sizTur || f < 60 || ishonchsiz || r.top === 'hech' || r.top === 'boshqa') {
      setRaund({ qayta: true, kadr, matn: tr({ uz: rj === 'kamera' ? "Qo'lingizni oq ramka ichida aniq ko'rsating — ochko hech kimga yozilmadi." : "Shaklni aniqroq chizing — ochko hech kimga yozilmadi.", ru: rj === 'kamera' ? 'Чётко покажите руку в белой рамке — очко никому не засчитано.' : 'Нарисуйте фигуру чётче — очко никому не засчитано.' }) });
      return;
    }
    const komp = tasodifiy();
    const natija = komp === sizTur ? 'durang' : YUTADI[sizTur] === komp ? 'siz' : 'komp';
    const yangi = { siz: hisob.siz + (natija === 'siz' ? 1 : 0), komp: hisob.komp + (natija === 'komp' ? 1 : 0) };
    setRaund({ siz: sizTur, rasm: r.top, foiz: f, komp, natija, kadr }); setBekor(false);
    setHisob(yangi); setTarix(t => [...t, natija].slice(-9));
    if ((yangi.siz >= 5 || yangi.komp >= 5) && !saqlandi) { qosh('s7-oyin'); onAnswer(screen, { correct: true, picked: true, siz: yangi.siz, komp: yangi.komp, aiXato }); }
  };
  const boshla = async () => {
    if (band || tugadi) return;
    setRaund(null); setBekor(false);
    if (rj === 'chizish') {
      const ch = ctl.current ? ctl.current.chiziqlar() : [];
      const r = taxminQil(chizmaVek(ch));
      if (!r) { setRaund({ qayta: true, matn: tr({ uz: 'Avval shaklni chizing.', ru: 'Сначала нарисуйте фигуру.' }) }); return; }
      hal(r, chizmaRasm(ch, 96)); ctl.current.tozala(); return;
    }
    for (let i = 0; i < SANOQ_SOZ.length; i++) { setSoz(i); await kut(kamaytir() ? 260 : (i < 3 ? 620 : 520)); }
    setChaqnash(Date.now());
    const r = await lahzaTaxmin(6, 80);
    setSoz(null);
    if (!r) { setRaund({ qayta: true, matn: tr({ uz: "Kamera kadrni bermadi — qaytadan urinib ko'ring.", ru: "Камера не дала кадр — попробуйте ещё раз." }) }); return; }
    hal(r, r.kadr);
  };
  const xatoAyt = () => {
    if (!raund || raund.qayta || bekor) return;
    setHisob(h => ({ siz: h.siz - (raund.natija === 'siz' ? 1 : 0), komp: h.komp - (raund.natija === 'komp' ? 1 : 0) }));
    setTarix(t => t.slice(0, -1));
    setAiXato(x => x + 1); setBekor(true);
  };
  const qaytaOyna = () => { setHisob({ siz: 0, komp: 0 }); setRaund(null); setBekor(false); setTarix([]); };
  const Chiroqlar = ({ n }) => <span className="ai-chiroqlar">{[0, 1, 2, 3, 4].map(i => <i key={i} className={i < n ? 'on' : ''} />)}</span>;
  const banner = (() => {
    if (!raund) return null;
    if (raund.qayta) return { tur: 'qayta', b: tr({ uz: 'Aniq ko\'rinmadi', ru: 'Не видно чётко' }), t: raund.matn };
    if (bekor) return { tur: 'qayta', b: tr({ uz: 'Raund bekor qilindi', ru: 'Раунд отменён' }), t: tr({ uz: `AI xatosi kartangizga yoziladi: ${aiXato}.`, ru: `Ошибка ИИ записывается в вашу карточку: ${aiXato}.` }) };
    const sizN = turNomi(raund.siz), kN = turNomi(raund.komp);
    if (raund.natija === 'durang') return { tur: 'durang', b: tr({ uz: 'Durang', ru: 'Ничья' }), t: tr({ uz: `Ikkalangiz ham ${sizN.toLowerCase()} — ochko yo'q.`, ru: `У обоих «${sizN}» — очков нет.` }) };
    if (raund.natija === 'siz') return { tur: 'siz', b: tr({ uz: 'Raund sizniki!', ru: 'Раунд ваш!' }), t: tr({ uz: `${sizN} — ${kN}: ${tr(YUTISH_GAP[raund.siz])}.`, ru: `${sizN} — ${kN}: ${tr(YUTISH_GAP[raund.siz])}.` }) };
    return { tur: 'komp', b: tr({ uz: 'Raund kompyuterniki', ru: 'Раунд за компьютером' }), t: tr({ uz: `${kN} — ${sizN}: ${tr(YUTISH_GAP[raund.komp])}.`, ru: `${kN} — ${sizN}: ${tr(YUTISH_GAP[raund.komp])}.` }) };
  })();
  const yutdi = hisob.siz >= 5;
  return (
    <Stage eyebrow={tr({ uz: "O'yin · o'z AI'ingiz bilan", ru: "Игра · со своим ИИ" })} screen={screen} scrollSignal={tugadi ? 1 : 0} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!tugadi && !saqlandi} label={tugadi || saqlandi ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `O'yinni oxirigacha o'ynang (${hisob.siz}:${hisob.komp})`, ru: `Доиграйте до конца (${hisob.siz}:${hisob.komp})` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false} keng harakatAvval
        sarlavha={tr({ uz: <>AI'ingiz bilan <span className="italic" style={{ color: T.accent }}>kompyuterga qarshi o'ynang</span></>, ru: <>Сыграйте со своим ИИ <span className="italic" style={{ color: T.accent }}>против компьютера</span></> })}
        mentor={<Mentor>{rj === 'kamera'
          ? tr({ uz: "«Raundni boshlash»ni bosing: so'nggi so'zda qo'lingizni ramkaga keltiring. 5 ochkoga birinchi yetgan yutadi.", ru: "Нажмите «Начать раунд»: на последнем слове поднесите руку к рамке. Побеждает тот, кто первым наберёт 5 очков." })
          : tr({ uz: "Shaklni chizing va «Yurish»ni bosing — AI uni o'qiydi, kompyuter tasodifiy tanlaydi. 5 ochkoga birinchi yetgan yutadi.", ru: "Нарисуйте фигуру и нажмите «Ход» — ИИ её прочитает, компьютер выберет случайно. Побеждает тот, кто первым наберёт 5 очков." })}</Mentor>}
        harakat={<div className="ai-oyin-tepa">
          <div className="ai-tablo">
            <div className="ai-tablo-t"><span className="ai-tablo-n">{tr({ uz: 'SIZ', ru: 'ВЫ' })}</span><b key={'s' + hisob.siz} className="ai-tablo-son">{hisob.siz}</b><Chiroqlar n={hisob.siz} /></div>
            <span className="ai-tablo-orta">:</span>
            <div className="ai-tablo-t ong"><Chiroqlar n={hisob.komp} /><b key={'k' + hisob.komp} className="ai-tablo-son">{hisob.komp}</b><span className="ai-tablo-n">{tr({ uz: 'KOMPYUTER', ru: 'КОМПЬЮТЕР' })}</span></div>
          </div>
          {tarix.length > 0 && <ol className="ai-tarix" aria-label={tr({ uz: 'Raundlar', ru: 'Раунды' })}>{tarix.map((t, i) => <li key={i} className={t}>{t === 'siz' ? tr({ uz: 'S', ru: 'В' }) : t === 'komp' ? tr({ uz: 'K', ru: 'К' }) : '='}</li>)}</ol>}
          {!tugadi && <div className="ai-oyin-amal">
            {raund && !raund.qayta && raund.natija !== 'durang' && !bekor && <QTugma ikkinchi onClick={xatoAyt}>{tr({ uz: 'AI meni noto\'g\'ri o\'qidi', ru: 'ИИ неверно меня прочитал' })}</QTugma>}
            <QTugma onClick={boshla} disabled={band || !organgan || (rj === 'kamera' && ai.kamera !== 'ishlayapti')}>{rj === 'kamera' ? (raund ? tr({ uz: 'Keyingi raund', ru: 'Следующий раунд' }) : tr({ uz: 'Raundni boshlash', ru: 'Начать раунд' })) : tr({ uz: 'Yurish', ru: 'Ход' })}</QTugma>
          </div>}
        </div>}
        vizual={<div className="q-col">
          <div className={'ai-oyin' + (band ? ' sanoqda' : '')}>
            <div className="ai-oyin-siz">
              <span className="ai-oyin-yorliq">{tr({ uz: 'Siz', ru: 'Вы' })}</span>
              {rj === 'kamera'
                ? <KameraOyna ixcham chaqnash={chaqnash} />
                : <ChizishOyna ctl={ctl} ustida={null} />}
              {!organgan && <p className="ai-ogoh-qator">{tr({ uz: "AI hali o'rgatilmagan — avval «O'rgatish va sinash» qismida «O'rgatish»ni bosing.", ru: "ИИ ещё не обучен — сначала нажмите «Обучить» в разделе «Обучение и проверка»." })}</p>}
            </div>
            <div className="ai-oyin-ong">
              <div className="ai-oyin-qarshi">
                <div className="ai-oyin-orta" aria-live="polite">
                  {band ? <span key={soz} className={'ai-sanoq-soz' + (soz === 3 ? ' oxirgi' : '')}>{tr(SANOQ_SOZ[soz])}</span> : <span className="ai-vs">VS</span>}
                </div>
                <div className={'ai-komp' + (raund && raund.komp ? ' ochiq' : '') + (band ? ' kutmoqda' : '')}>
                  <span className="ai-oyin-yorliq">{tr({ uz: 'Kompyuter', ru: 'Компьютер' })}</span>
                  <div className="ai-komp-karta">{raund && raund.komp ? <QolBelgi tur={raund.komp} /> : <span className="ai-komp-q">?</span>}</div>
                  <b className="ai-komp-nomi">{raund && raund.komp ? turNomi(raund.komp) : '\u00a0'}</b>
                </div>
              </div>
              {banner && !tugadi && <div key={(raund && raund.kadr) || banner.b} className={'ai-raund ' + banner.tur} role="status">
                {raund && raund.kadr && <figure className="ai-raund-kadr"><img src={raund.kadr} alt="" /><figcaption>{tr({ uz: "AI ko'rdi", ru: "ИИ видел" })}</figcaption></figure>}
                {raund && !raund.qayta && <span className="ai-raund-belgi"><QolBelgi tur={raund.siz} /><small>{turNomi(raund.rasm)} · {raund.foiz}%</small></span>}
                <div className="ai-raund-m"><b>{banner.b}</b><span>{banner.t}</span></div>
              </div>}
              {!banner && !tugadi && <p className="ai-qoida">{rj === 'kamera' ? tr({ uz: "Tosh qaychini sindiradi · qaychi qog'ozni kesadi · qog'oz toshni o'raydi.", ru: "Камень ломает ножницы · ножницы режут бумагу · бумага заворачивает камень." }) : tr({ uz: "Doira — tosh · uchburchak — qaychi · yulduz — qog'oz", ru: "Круг — камень · треугольник — ножницы · звезда — бумага" })}</p>}
              {(tugadi || saqlandi) && <div className={'ai-oyin-yakun fade-step' + (tugadi && yutdi ? ' yutdi' : '')}>
                <div className="ai-oyin-yakun-m">
                  <b>{tugadi ? (yutdi ? tr({ uz: `Siz yutdingiz — ${hisob.siz}:${hisob.komp}`, ru: `Вы победили — ${hisob.siz}:${hisob.komp}` }) : tr({ uz: `Kompyuter yutdi — ${hisob.siz}:${hisob.komp}`, ru: `Компьютер победил — ${hisob.siz}:${hisob.komp}` })) : tr({ uz: `O'yin natijasi saqlandi — ${storedAnswer.siz}:${storedAnswer.komp}`, ru: `Результат игры сохранён — ${storedAnswer.siz}:${storedAnswer.komp}` })}</b>
                  <span>{tr({ uz: 'Hisobingizni ustozga ayting: eng katta farq bilan yutgan 3 kishi «Sinf doskasi»ga yoziladi.', ru: 'Скажите счёт преподавателю: 3 человека, победившие с самым большим отрывом, попадут на «Доску класса».' })}</span>
                </div>
                <div className="ai-oyin-yakun-t">
                  <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="oyin" />
                  <QTugma ikkinchi onClick={qaytaOyna}>{tr({ uz: "Qayta o'ynash", ru: "Сыграть ещё" })}</QTugma>
                </div>
              </div>}
            </div>
          </div>
        </div>}
        xulosa={(tugadi || saqlandi) && tr({ uz: "O'yinni siz o'rgatgan AI o'ynadi: u har raundda ishorangizni misollar bilan solishtirdi.", ru: "Играл ИИ, которого обучили вы: в каждом раунде он сравнивал ваш жест с примерами." })}
      />
    </Stage>
  );
};

// ===== SCREEN 8 — TEST 2 (INLINE_KEYS.s8 = 2) =====
const Screen8 = (props) => (
  <QuestionScreen {...props} scope="module-mikro" eyebrow={tr({ uz: 'Mashq · 2-savol', ru: 'Тренировка · вопрос 2' })}
    questionText={tr({ uz: "Do'stingizning AI'i kitobni «Qog'oz» dedi. Sabab nima?", ru: 'ИИ друга назвал книгу «Бумагой». Почему?' })}
    question={tr({ uz: <><p className="eyebrow" style={{ color: T.accent }}>To'g'ri javobni tanlang</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>Do'stingizning AI'i kitobni «Qog'oz» dedi. <span className="italic" style={{ color: T.accent }}>Sabab nima?</span></h2>
      <div className="ai-savol-p" aria-hidden="true"><div className="ai-savol-kadr"><KitobBelgi /></div><ul>{[['qogoz', 70], ['tosh', 20], ['qaychi', 10]].map(([id, f], i) => <li key={id} className={i ? '' : 'eng'}><span>{turNomi(id)}</span><i><b style={{ width: `${f}%` }} /></i><em>{f}%</em></li>)}</ul><small>{tr({ uz: 'Namuna', ru: 'Образец' })}</small></div></div></>, ru: <><p className="eyebrow" style={{ color: T.accent }}>Выберите правильный ответ</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>ИИ друга назвал книгу «Бумагой». <span className="italic" style={{ color: T.accent }}>Почему?</span></h2>
      <div className="ai-savol-p" aria-hidden="true"><div className="ai-savol-kadr"><KitobBelgi /></div><ul>{[['qogoz', 70], ['tosh', 20], ['qaychi', 10]].map(([id, f], i) => <li key={id} className={i ? '' : 'eng'}><span>{turNomi(id)}</span><i><b style={{ width: `${f}%` }} /></i><em>{f}%</em></li>)}</ul><small>{tr({ uz: 'Namuna', ru: 'Образец' })}</small></div></div></> })}
    options={[
      { uz: "Kitob ham qog'ozdan yasalgani uchun", ru: "Потому что книга тоже из бумаги" },
      { uz: 'Kitob kameraga yaqin turgani uchun', ru: 'Потому что книга близко к камере' },
      { uz: 'Kitob degan turni bilmagani uchun', ru: 'Потому что не знает вида «книга»' },
      { uz: "Qog'oz misollari ko'p bo'lgani uchun", ru: "Потому что примеров бумаги много" },
    ]} correctIdx={2}
    explainCorrect={{ uz: "AI faqat o'zi bilgan 3 turdan tanlaydi — kitobga eng o'xshashi qog'oz chiqdi.", ru: "ИИ выбирает только из 3 знакомых видов — самой похожей на книгу оказалась бумага." }}
    explainWrong={{
      0: { uz: 'AI material bilmaydi — u faqat suratni solishtiradi.', ru: 'ИИ не знает материалов — он только сравнивает снимки.' },
      1: { uz: "Masofa sabab emas — AI kitobni hech ko'rmagan.", ru: "Дело не в расстоянии — ИИ никогда не видел книгу." },
      3: { uz: "Misollar soni sabab emas — AI'ning turlariga qarang.", ru: "Дело не в числе примеров — посмотрите на виды ИИ." },
      default: { uz: "AI'ning turlariga qarang: kitob ular orasida bormi?", ru: "Посмотрите на виды ИИ: есть ли среди них книга?" },
    }} />
);

// ===== SCREEN 9 — CODDYCAMP (umumiy blok; toplam — hakaton) =====
const ScreenCoddyCamp = ({ screen, onNext, onPrev }) => {
  const { soni } = useContext(CoinCtx);
  return (
    <Stage eyebrow={tr({ uz: 'CoddyCamp', ru: 'CoddyCamp' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
      <QNatija
        sarlavha={tr({ uz: <>CoddyCamp: <span className="italic" style={{ color: T.accent }}>ustoz, darslar, coin va tadbirlar</span></>, ru: <>CoddyCamp: <span className="italic" style={{ color: T.accent }}>преподаватель, уроки, коины и мероприятия</span></> })}
        mentor={<Mentor>{tr({ uz: "Ustoz o'zi haqida gapirib beradi — siz ham bitta savol bering. Coin do'konida bugungi vazifalaringiz soni ham chiqadi.", ru: "Преподаватель расскажет о себе — задайте и вы один вопрос. В магазине коинов видно и число сегодняшних заданий." })}</Mentor>}
        karta={<CoddyCampBlok til={__lang} toplam="hakaton" vazifalar={soni} />}
      />
    </Stage>
  );
};

// ===== SCREEN 10 — AI QAYERDA ISHLAYDI? (IT olami): ishni qiladigan ilovani topish → ilova ochiladi → 1–2 gap; keyin MaoshTaxmin =====
const ILOVALAR = [
  { id: 'kamera', nom: { uz: 'Kamera', ru: 'Камера' }, rang: '#2B2F3A', izoh: { uz: 'surat oladi', ru: 'снимает фото' } },
  { id: 'yuz', nom: { uz: 'Yuz bilan qulf', ru: 'Вход по лицу' }, rang: '#1F9D57', izoh: { uz: 'telefonni ochadi', ru: 'разблокирует телефон' } },
  { id: 'tarjimon', nom: { uz: 'Tarjimon', ru: 'Переводчик' }, rang: '#3E7BFA', izoh: { uz: 'tillar bilan ishlaydi', ru: 'работает с языками' } },
  { id: 'video', nom: { uz: 'Video', ru: 'Видео' }, rang: '#E5352B', izoh: { uz: "video ko'rsatadi", ru: "показывает видео" } },
  { id: 'pochta', nom: { uz: 'Pochta', ru: 'Почта' }, rang: '#F0A020', izoh: { uz: 'xatlar bilan ishlaydi', ru: 'работает с письмами' } },
  { id: 'klaviatura', nom: { uz: 'Klaviatura', ru: 'Клавиатура' }, rang: '#6C5CE7', izoh: { uz: 'yozishga yordam beradi', ru: 'помогает печатать' } },
];
const ISHLAR = [
  { ilova: 'yuz', ai: { uz: 'AI yuzni tanidi — telefon ochildi', ru: 'ИИ узнал лицо — телефон разблокирован' }, ish: { uz: 'Yuzingizga qarab telefonni ochadi', ru: 'Разблокирует телефон по вашему лицу' }, gap: { uz: "Sozlashda telefon yuzingizni ko'p marta ko'rib oladi. Keyin har safar yangi kadrni o'sha misollar bilan solishtiradi.", ru: "При настройке телефон много раз смотрит на ваше лицо. Потом каждый новый кадр сравнивает с этими примерами." } },
  { ilova: 'pochta', ai: { uz: 'AI aldov xatni Spam papkasiga oldi', ru: 'ИИ отправил письмо-обман в «Спам»' }, ish: { uz: 'Aldov xatlarni alohida papkaga ajratadi', ru: 'Отправляет письма-обманы в отдельную папку' }, gap: { uz: "Pochta ham xat so'zlariga qarab spamni ajratadi. Siz 8 ta xabar bilan qilgan ishni u juda ko'p xat bilan qiladi.", ru: "Почта тоже отделяет спам по словам письма. То, что вы сделали с 8 сообщениями, она делает с огромным числом писем." } },
  { ilova: 'klaviatura', ai: { uz: 'AI keyingi so\'zni taklif qildi', ru: 'ИИ подсказал следующее слово' }, ish: { uz: 'Yozayotganingizda keyingi so\'zni taklif qiladi', ru: 'Подсказывает следующее слово, пока вы печатаете' }, gap: { uz: "Klaviatura ko'p yozilgan gaplardan keyingi so'zni taxmin qiladi. Siz ko'p yozadigan so'zlarni ham eslab qoladi.", ru: "Клавиатура угадывает следующее слово по множеству написанных фраз. Она запоминает и слова, которые вы пишете часто." } },
  { ilova: 'tarjimon', ai: { uz: 'AI yozuvni tanib, o\'girdi', ru: 'ИИ узнал надпись и перевёл' }, ish: { uz: "Kameradagi yozuvni boshqa tilga o'giradi", ru: "Переводит надпись в камере на другой язык" }, gap: { uz: "Tarjimon avval suratdagi harflarni taniydi. Keyin matnni boshqa tilga o'giradi.", ru: "Переводчик сначала узнаёт буквы на снимке. Потом переводит текст на другой язык." } },
  { ilova: 'kamera', ai: { uz: 'AI odamni topdi — fonni xiralashtirdi', ru: 'ИИ нашёл человека — размыл фон' }, ish: { uz: 'Suratda fonni xiralashtiradi', ru: 'Размывает фон на фото' }, gap: { uz: 'Kamera suratdagi asosiy narsani topib, fondan ajratadi. Keyin faqat fonni xiralashtiradi.', ru: 'Камера находит на фото главное и отделяет его от фона. Потом размывает только фон.' } },
  { ilova: 'video', ai: { uz: 'AI siz ko\'rgan mavzu bo\'yicha tanladi', ru: 'ИИ подобрал по теме, которую вы смотрели' }, ish: { uz: "Ko'rgan videolaringizga qarab keyingisini tanlaydi", ru: "Выбирает следующее видео по тем, что вы смотрели" }, gap: { uz: "Video ilovasi siz ko'rgan videolarga qarab keyingisini tanlaydi. Ko'p ko'rgan mavzuingizdagi videolar oldinga chiqadi.", ru: "Видеоприложение выбирает следующее видео по тем, что вы смотрели. Видео на ваши частые темы выходят вперёд." } },
];
const IlovaIkon = ({ id }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="ai-ilova-svg">
    {id === 'kamera' && <><rect x="4" y="9" width="24" height="17" rx="4" fill="none" stroke="#fff" strokeWidth="2.2" /><path d="M11 9l2-3h6l2 3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><circle cx="16" cy="17.5" r="5" fill="none" stroke="#fff" strokeWidth="2.2" /></>}
    {id === 'yuz' && <><path d="M5 11V7a2 2 0 012-2h4M21 5h4a2 2 0 012 2v4M27 21v4a2 2 0 01-2 2h-4M11 27H7a2 2 0 01-2-2v-4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /><circle cx="12.5" cy="13" r="1.4" fill="#fff" /><circle cx="19.5" cy="13" r="1.4" fill="#fff" /><path d="M16 13v4h-1.5M12 20.5c2.2 2 5.8 2 8 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>}
    {id === 'tarjimon' && <><path d="M4 7h13v11H10l-4 3v-3H4z" fill="#fff" /><path d="M8 15l2.5-6 2.5 6M9 13h3" fill="none" stroke="#3E7BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 13h13v11h-2v3l-4-3h-7z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" /><path d="M18.5 17h6M21.5 16v1.5c0 2-1.4 3.8-3 4.5M20 19.5c1 1.3 2.6 2.2 4.5 2.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" /></>}
    {id === 'video' && <><rect x="4" y="7" width="24" height="18" rx="5" fill="#fff" /><path d="M13.5 11.5v9l7.5-4.5z" fill="#E5352B" /></>}
    {id === 'pochta' && <><rect x="4" y="8" width="24" height="17" rx="3" fill="#fff" /><path d="M5 10l11 8 11-8" fill="none" stroke="#F0A020" strokeWidth="2.2" strokeLinejoin="round" /></>}
    {id === 'klaviatura' && <><rect x="3" y="9" width="26" height="15" rx="3" fill="#fff" /><g fill="#6C5CE7"><rect x="6" y="12" width="3" height="3" rx="0.8" /><rect x="11" y="12" width="3" height="3" rx="0.8" /><rect x="16" y="12" width="3" height="3" rx="0.8" /><rect x="21" y="12" width="3" height="3" rx="0.8" /><rect x="9" y="18" width="14" height="3" rx="1" /></g></>}
  </svg>
);
// Ilova ichidagi sahna (CSS + SVG; «Namuna»)
const IlovaSahna = ({ id }) => {
  if (id === 'yuz') return (
    <div className="ai-is qulf rasmli"><b className="ai-is-soat">9:41</b>
      <div className="ai-is-foto yuz"><img src={RASM.hakaton[1]} alt="" /><span className="ai-is-skan" aria-hidden="true"><i /></span></div>
      <span className="ai-is-ochildi"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor" /><path d="M8 11V8a4 4 0 017.6-1.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>{tr({ uz: 'Ochildi', ru: 'Разблокирован' })}</span></div>
  );
  if (id === 'pochta') return (
    <div className="ai-is pochta"><div className="ai-is-bosh">{tr({ uz: 'Pochta', ru: 'Почта' })}</div>
      <div className="ai-is-papka"><span className="on">{tr({ uz: 'Kiruvchi', ru: 'Входящие' })}</span><span>{tr({ uz: 'Spam', ru: 'Спам' })}</span></div>
      <ul className="ai-is-xatlar">
        <li><b>{tr({ uz: 'Maktab', ru: 'Школа' })}</b><span>{tr({ uz: 'Chorak baholari tayyor', ru: 'Четвертные оценки готовы' })}</span></li>
        <li className="ketadi"><b>{tr({ uz: "Noma'lum", ru: "Неизвестный" })}</b><span>{tr({ uz: 'Siz telefon yutdingiz! Linkni…', ru: 'Вы выиграли телефон! Ссылка…' })}</span></li>
        <li><b>{tr({ uz: 'Futbol to\'garagi', ru: 'Футбольная секция' })}</b><span>{tr({ uz: 'Shanba kuni mashg\'ulot', ru: 'Тренировка в субботу' })}</span></li>
      </ul></div>
  );
  if (id === 'klaviatura') return (
    <div className="ai-is klav"><div className="ai-is-chat"><span className="ai-is-p chap">{tr({ uz: 'Ertaga nima bor?', ru: 'Что завтра?' })}</span></div>
      <div className="ai-is-input">{tr({ uz: 'Ertaga maktabda', ru: 'Завтра в школе' })}<i /></div>
      <div className="ai-is-taklif"><span>{tr({ uz: "ko'rishamiz", ru: "увидимся" })}</span><b>{tr({ uz: 'nazorat', ru: 'контрольная' })}</b><span>{tr({ uz: 'futbol', ru: 'футбол' })}</span></div>
      <div className="ai-is-tugmalar">{['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(q => <div key={q}>{q.split('').map(h => <i key={h}>{h}</i>)}</div>)}</div></div>
  );
  if (id === 'tarjimon') return (
    <div className="ai-is tarj"><div className="ai-is-devor"><div className="ai-is-belgi"><span className="asl">EXIT</span><span className="tarjima">CHIQISH</span></div></div>
      <div className="ai-is-til"><span>{tr({ uz: 'Ingliz tili', ru: 'Английский' })}</span><i>→</i><span>{tr({ uz: "O'zbek tili", ru: "Русский" })}</span></div></div>
  );
  if (id === 'kamera') return (
    <div className="ai-is kam rasmli"><span className="ai-is-portret">{tr({ uz: 'Portret', ru: 'Портрет' })}</span>
      <div className="ai-is-foto portret"><img className="fon" src={RASM.hakaton[3]} alt="" /><img className="asosiy" src={RASM.hakaton[3]} alt="" /><span className="ai-is-ramka" aria-hidden="true" /></div>
      <span className="ai-is-tugma" /></div>
  );
  return (
    <div className="ai-is vid"><div className="ai-is-bosh">{tr({ uz: 'Siz uchun', ru: 'Для вас' })}</div>
      <span className="ai-is-mavzu">{tr({ uz: "Siz ko'rgan: dasturlash, hakaton", ru: "Вы смотрели: программирование, хакатон" })}</span>
      {[[RASM.hakaton[0], { uz: "Kids Hackathon: 100 dan ortiq o'quvchi", ru: "Kids Hackathon: больше 100 учеников" }], [RASM.bitiruv[3], { uz: 'Bitiruv kechasi: sertifikatlar', ru: 'Выпускной вечер: сертификаты' }], [RASM.tadbir[1], { uz: "VR ko'zoynak bilan birinchi marta", ru: "Впервые в VR-очках" }]].map(([r, t], i) => (
        <div key={i} className="ai-is-vk"><span className="ai-is-muqova"><img src={r} alt="" /><b /></span><span>{tr(t)}</span></div>))}
    </div>
  );
};
const Screen10 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const qosh = useCoinQosh();
  const [n, setN] = useState(storedAnswer ? ISHLAR.length : 0);
  const [ochiq, setOchiq] = useState(null);
  const [qator, setQator] = useState(null);
  const [chayqal, setChayqal] = useState(null);
  const [maosh, setMaosh] = useState(storedAnswer?.maosh ?? null);
  const tugadi = n >= ISHLAR.length;
  const ish = !tugadi ? ISHLAR[n] : null;
  // F-1130-02 (8-band): ilova o'zi yopilmaydi — bola «Keyingi ish»ni bosguncha ochiq turadi; tepasida «AI ishlayapti» yozuvi
  const bos = (il) => {
    if (tugadi || ochiq) return;
    if (il.id === ish.ilova) {
      setOchiq(il.id); setQator({ ok: true, key: Date.now(), t: `✓ ${tr(il.nom)}: ${tr(ish.gap)}` });
    } else {
      setChayqal(il.id + Date.now());
      setQator({ ok: false, key: Date.now(), t: tr({ uz: `«${tr(il.nom)}» — ${tr(il.izoh)}. Bu boshqa ish — yana tanlang.`, ru: `«${tr(il.nom)}» — ${tr(il.izoh)}. Это другое — выберите ещё раз.` }) });
    }
  };
  const keyingiIsh = () => {
    setOchiq(null); setQator(null);
    const k = n + 1; setN(k);
    if (k >= ISHLAR.length) { qosh('s10-ilovalar'); onAnswer(screen, { correct: true, picked: true }); }
  };
  const topilgan = ISHLAR.slice(0, n + (ochiq ? 1 : 0)).map(x => x.ilova);
  return (
    <Stage eyebrow={tr({ uz: 'IT olami · AI telefonda', ru: 'IT-мир · ИИ в телефоне' })} screen={screen} scrollSignal={n + (maosh ? 9 : 0)} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!tugadi} label={tugadi ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: `Ilovalarni toping (${n}/${ISHLAR.length})`, ru: `Найдите приложения (${n}/${ISHLAR.length})` })} onClick={onNext} /></>}>
      <QTushuncha zoom={Zoomable} tugadi={false} vizualAvval={false}
        sarlavha={tr({ uz: <>Telefoningizda AI <span className="italic" style={{ color: T.accent }}>qayerda ishlaydi?</span></>, ru: <>Где в вашем телефоне <span className="italic" style={{ color: T.accent }}>работает ИИ?</span></> })}
        mentor={<Mentor>{tr({ uz: 'AI siz har kuni ochadigan ilovalarda ham bor. Har ishni qiladigan ilovani toping — u telefonda ochiladi.', ru: 'ИИ есть и в приложениях, которые вы открываете каждый день. Найдите приложение для каждой задачи — оно откроется на телефоне.' })}</Mentor>}
        harakat={<div className="q-col">
          {!tugadi ? (
            <div className="ai-ish-karta fade-step" key={n}>
              <span className="q-yorliq">{tr({ uz: 'Ish', ru: 'Задача' })} · {n + 1}/{ISHLAR.length}</span>
              <b className="ai-ish-matn">{tr(ish.ish)}</b>
              <span className="ai-savol-y">{tr({ uz: 'Bu ishni qaysi ilovada AI qiladi?', ru: 'В каком приложении это делает ИИ?' })}</span>
            </div>
          ) : (
            <div className="ai-ish-karta fade-step"><b className="ai-ish-matn">{tr({ uz: "Bu ilovalardagi AI ham misollardan o'rgangan — xuddi siz bugun o'rgatgandek.", ru: "ИИ в этих приложениях тоже учился на примерах — как вы сегодня обучали своего." })}</b></div>
          )}
          <ol className="ai-topilgan" aria-label={tr({ uz: 'Topilgan ilovalar', ru: 'Найденные приложения' })}>{ISHLAR.map((x, i) => { const il = ILOVALAR.find(y => y.id === x.ilova); const bor = topilgan.includes(x.ilova); return (
            <li key={i} className={bor ? 'bor' : ''} title={bor ? tr(il.nom) : undefined}>{bor ? <span className="ai-ilova-i" style={{ background: il.rang }}><IlovaIkon id={il.id} /></span> : <span className="ai-topilgan-bosh">{i + 1}</span>}</li>); })}</ol>
          {qator && <div key={qator.key} className={'ai-oqibat fade-step ' + (qator.ok ? 'ok' : 'err')} role="status"><span>{qator.t}</span></div>}
          {ochiq && !tugadi && <QTugma onClick={keyingiIsh}>{n + 1 >= ISHLAR.length ? tr({ uz: 'Tayyor →', ru: 'Готово →' }) : tr({ uz: 'Keyingi ish →', ru: 'Следующая задача →' })}</QTugma>}
          {tugadi && <div className="ai-maosh fade-up">
            <p className="ai-maosh-kirish">{tr({ uz: "AI'li ilovalarni dasturchilar yasaydi. Ular qancha topadi?", ru: "Приложения с ИИ делают разработчики. Сколько они зарабатывают?" })}</p>
            <MaoshTaxmin til={__lang} taxmin={maosh} onTugadi={(r) => { setMaosh(r && r.taxmin != null ? r.taxmin : 1); qosh('s10-maosh'); onAnswer(screen, { correct: true, picked: true, maosh: r && r.taxmin != null ? r.taxmin : null }); }} />
          </div>}
        </div>}
        vizual={<div className="ai-tel-joy">
          <Telefon oq className="ai-tel-uy">
            {ochiq ? <div className="ai-ilova-ochiq" key={ochiq}><IlovaSahna id={ochiq} /><span className="ai-is-ai" role="status"><i aria-hidden="true" />{tr(ISHLAR[n].ai)}</span></div> : (
              <div className="ai-uy">
                <div className="ai-uy-tor">{ILOVALAR.map(il => (
                  <button type="button" key={il.id} className={'ai-ilova' + (chayqal && chayqal.startsWith(il.id) ? ' chayqal' : '')} onClick={() => bos(il)} disabled={tugadi}>
                    <span className="ai-ilova-i" style={{ background: il.rang }}><IlovaIkon id={il.id} /></span><span className="ai-ilova-n">{tr(il.nom)}</span>
                  </button>
                ))}</div>
                <span className="ai-uy-chiziq" aria-hidden="true" />
              </div>
            )}
          </Telefon>
          <p className="ai-namuna-izoh">{tr({ uz: 'Ilova ichidagi sahnalar — namuna.', ru: 'Экраны приложений — образец.' })}</p>
        </div>}
        xulosa={tugadi && tr({ uz: "Telefoningizdagi ko'p ilovada AI bor: u misollardan o'rganib, yuz, xat, so'z va suratni taniydi.", ru: "Во многих приложениях вашего телефона есть ИИ: он учится на примерах и узнаёт лица, письма, слова и фото." })}
      />
    </Stage>
  );
};

// ===== SCREEN 11 — KURS YO'LI (umumiy blok) =====
const ScreenKursYoli = ({ screen, onNext, onPrev }) => (
  <Stage eyebrow={tr({ uz: "CoddyCamp · kurs yo'li", ru: "CoddyCamp · путь курса" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive label={tr({ uz: 'Davom etish', ru: 'Продолжить' })} onClick={onNext} /></>}>
    <QNatija
      sarlavha={tr({ uz: <>Kursda nimalarni <span className="italic" style={{ color: T.accent }}>o'zingiz yasaysiz?</span></>, ru: <>Что вы будете <span className="italic" style={{ color: T.accent }}>создавать на курсе?</span></> })}
      mentor={<Mentor>{tr({ uz: "Ustoz yo'lni ko'rsatadi. AI bilan ishlash birinchi bekatdan — Foundation'dan boshlanadi.", ru: "Преподаватель покажет путь. Работа с ИИ начинается с первой остановки — Foundation." })}</Mentor>}
      karta={<KursYoli til={__lang} faol="foundation" />}
    />
  </Stage>
);

// ===== SCREEN 12 — VIKTORINA (arena 12 savol, o'z ekranida) + «Sinf doskasi» =====
// ===== KARTA — «Mening AI'im» (1, 13-ekran; korish/ai.html ham shu ma'lumotdan) =====
const bugunSana = () => { const d = new Date(); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; };
const kartaNamuna = (rj) => rj === 'chizish'
  ? { rejim: 'chizish', nom: '', turlar: [['doira', 8], ['uchburchak', 7], ['yulduz', 9], ['boshqa', 6]], qiyin: { tur: 'yulduz', urinish: 3 }, aldash: [2, 4], oyin: [5, 3], aiXato: 0, sana: bugunSana() }
  : { rejim: 'kamera', nom: '', turlar: [['tosh', 24], ['qaychi', 31], ['qogoz', 22], ['hech', 20]], qiyin: { tur: 'qogoz', soniya: 12 }, aldash: [2, 4], oyin: [5, 3], aiXato: 0, sana: bugunSana() };
// Bolaning natijasi: saqlangan javoblar (sonlar) + shu sahifadagi misollar soni
function kartaMalumot(answers, rj, nom) {
  const a3 = answers[3] || {}, a4 = answers[4] || {}, a6 = answers[6] || {}, a7 = answers[7] || {};
  const tur = TURLAR[rj].map(t => [t.id, sanoq(t.id) || (a3.sanoq && a3.sanoq[t.id]) || 0]);
  const yt = YANGI_TUR[rj];
  const yn = sanoq(yt.id) || a6.yangiSanoq || 0;
  if (yn) tur.push([yt.id, yn]);
  const jami = tur.reduce((s, x) => s + x[1], 0);
  if (!jami) return null;
  let qiyin = null;
  const tn = a4.tanildi || {};
  Object.entries(tn).forEach(([id, v]) => { const q = v.soniya != null ? v.soniya : v.urinish; if (q != null && (!qiyin || q > (qiyin.soniya != null ? qiyin.soniya : qiyin.urinish))) qiyin = v.soniya != null ? { tur: id, soniya: v.soniya } : { tur: id, urinish: v.urinish }; });
  const sinov = a6.sinovlar || [];
  return {
    rejim: rj, nom: nom || '', turlar: tur, qiyin,
    aldash: sinov.length ? [sinov.filter(s => !s.tanidi).length, sinov.length] : null,
    oyin: a7.siz != null ? [a7.siz, a7.komp] : null, aiXato: a7.aiXato || 0, sana: bugunSana(),
  };
}
const kartaJami = (d) => d.turlar.reduce((s, x) => s + x[1], 0);
const qiyinMatn = (d) => !d.qiyin ? null : d.qiyin.soniya != null
  ? tr({ uz: `Eng qiyin ishora: ${turNomi(d.qiyin.tur)} — AI uni ${d.qiyin.soniya} soniyada tanidi`, ru: `Самый трудный жест: ${turNomi(d.qiyin.tur)} — ИИ узнал его за ${d.qiyin.soniya} с` })
  : tr({ uz: `Eng qiyin shakl: ${turNomi(d.qiyin.tur)} — ${d.qiyin.urinish} urinishda tanidi`, ru: `Самая трудная фигура: ${turNomi(d.qiyin.tur)} — узнал с попытки ${d.qiyin.urinish}` });
const AiKarta = React.forwardRef(function AiKarta({ d, namuna }, ref) {
  const b = d.rejim === 'chizish' ? tr({ uz: 'chizma', ru: 'рисунков' }) : tr({ uz: 'surat', ru: 'снимков' });
  return (
    <div ref={ref} className={'ai-karta' + (namuna ? ' namuna' : '')}>
      {namuna && <span className="ai-karta-namuna">{tr({ uz: 'Namuna', ru: 'Образец' })}</span>}
      <div className="ai-karta-bosh"><span className="ai-karta-ai"><AiBelgi /></span><div><b>{tr({ uz: "Mening AI'im", ru: "Мой ИИ" })}</b>{d.nom ? <span className="ai-karta-nom">{d.nom}</span> : null}</div></div>
      <span className="ai-karta-y">{tr({ uz: 'Biladigan turlari', ru: 'Какие виды знает' })}</span>
      <div className="ai-karta-turlar">{d.turlar.map(([id, n]) => <div key={id} className="ai-karta-tur" data-tur={id}><span className="ai-karta-b"><QolBelgi tur={id} /></span><b>{turNomi(id)}</b><small>{nBirlik(n, d.rejim)}</small></div>)}</div>
      <ul className="ai-karta-q">
        <li>{tr({ uz: `Jami: ${kartaJami(d)} ta ${b}`, ru: `Всего: ${nBirlik(kartaJami(d), d.rejim)}` })}</li>
        {d.qiyin && <li>{qiyinMatn(d)}</li>}
        {d.aldash && <li>{tr({ uz: `Aldash sinovi: ${d.aldash[1]} tadan ${d.aldash[0]} tasida adashdi`, ru: `Проверка обманом: ошибся в ${d.aldash[0]} из ${d.aldash[1]}` })}</li>}
        {d.oyin && <li>{tr({ uz: `Kompyuterga qarshi: ${d.oyin[0]}:${d.oyin[1]}`, ru: `Против компьютера: ${d.oyin[0]}:${d.oyin[1]}` })}{d.aiXato ? tr({ uz: ` · AI xatosi: ${d.aiXato}`, ru: ` · ошибок ИИ: ${d.aiXato}` }) : ''}</li>}
        <li>{tr({ uz: `Sana: ${d.sana}`, ru: `Дата: ${d.sana}` })}</li>
      </ul>
      <div className="ai-karta-pas"><b>CoddyCamp</b><span>{tr({ uz: "Sinov darsi · AI'ni o'zim o'rgataman", ru: "Пробный урок · Я сам обучаю ИИ" })}</span></div>
    </div>
  );
});
// PNG: kartaning o'zi kanvasga chiziladi (1080 × 1350); belgilar — sahifadagi SVG'lardan
async function kartaPng(d, kartaEl) {
  const W = 1080, H = 1350;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (_) { /* shriftsiz ham chiziladi */ }
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, OLAM.kartaFon2); gr.addColorStop(1, OLAM.kartaFon);
  const yumaloq = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  g.fillStyle = gr; yumaloq(0, 0, W, H, 64); g.fill();
  g.strokeStyle = OLAM.kartaChet; g.lineWidth = 10; yumaloq(22, 22, W - 44, H - 44, 48); g.stroke();
  const shrift = (o, w) => `${w || 700} ${o}px Manrope, system-ui, sans-serif`;
  g.fillStyle = '#FFFFFF'; g.font = shrift(78, 800); g.fillText(tr({ uz: "Mening AI'im", ru: "Мой ИИ" }), 96, 190);
  if (d.nom) { g.fillStyle = OLAM.kartaChet; g.font = shrift(52, 700); g.fillText(d.nom, 96, 262, W - 192); }
  g.fillStyle = 'rgba(255,255,255,0.65)'; g.font = shrift(30, 800); g.fillText(tr({ uz: 'BILADIGAN TURLARI', ru: 'КАКИЕ ВИДЫ ЗНАЕТ' }), 96, 350);
  const svglar = kartaEl ? [...kartaEl.querySelectorAll('.ai-karta-tur svg')] : [];
  const rasmOl = (svg) => new Promise((ok) => { const s = new XMLSerializer().serializeToString(svg).replace('<svg', '<svg width="128" height="128"'); const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); });
  const rasmlar = await Promise.all(svglar.map(rasmOl));
  const b = d.rejim === 'chizish' ? tr({ uz: 'chizma', ru: 'рисунков' }) : tr({ uz: 'surat', ru: 'снимков' });
  const kw = (W - 192 - 3 * 24) / 4;
  d.turlar.forEach(([id, n], i) => {
    const x = 96 + i * (kw + 24), y = 380;
    g.fillStyle = 'rgba(255,255,255,0.1)'; yumaloq(x, y, kw, 300, 28); g.fill();
    g.fillStyle = '#FFFFFF'; yumaloq(x + (kw - 150) / 2, y + 24, 150, 150, 75); g.fill();
    if (rasmlar[i]) g.drawImage(rasmlar[i], x + (kw - 120) / 2, y + 39, 120, 120);
    g.fillStyle = '#FFFFFF'; g.font = shrift(36, 800); g.textAlign = 'center'; g.fillText(turNomi(id), x + kw / 2, y + 222, kw - 16);
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.font = shrift(28, 600); g.fillText(nBirlik(n, d.rejim), x + kw / 2, y + 266);
    g.textAlign = 'left';
  });
  const qatorlar = [tr({ uz: `Jami: ${kartaJami(d)} ta ${b}`, ru: `Всего: ${nBirlik(kartaJami(d), d.rejim)}` })];
  if (d.qiyin) qatorlar.push(qiyinMatn(d));
  if (d.aldash) qatorlar.push(tr({ uz: `Aldash sinovi: ${d.aldash[1]} tadan ${d.aldash[0]} tasida adashdi`, ru: `Проверка обманом: ошибся в ${d.aldash[0]} из ${d.aldash[1]}` }));
  if (d.oyin) qatorlar.push(tr({ uz: `Kompyuterga qarshi: ${d.oyin[0]}:${d.oyin[1]}`, ru: `Против компьютера: ${d.oyin[0]}:${d.oyin[1]}` }) + (d.aiXato ? tr({ uz: ` · AI xatosi: ${d.aiXato}`, ru: ` · ошибок ИИ: ${d.aiXato}` }) : ''));
  qatorlar.push(tr({ uz: `Sana: ${d.sana}`, ru: `Дата: ${d.sana}` }));
  g.font = shrift(38, 600);
  qatorlar.forEach((q, i) => { const y = 790 + i * 82; g.fillStyle = OLAM.kartaChet; g.beginPath(); g.arc(112, y - 13, 9, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFFFFF'; g.fillText(q, 140, y, W - 236); });
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(96, H - 190, W - 192, 2);
  g.fillStyle = '#FFFFFF'; g.font = shrift(44, 800); g.fillText('CoddyCamp', 96, H - 110);
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.font = shrift(28, 600); g.fillText(tr({ uz: "Sinov darsi · AI'ni o'zim o'rgataman", ru: "Пробный урок · Я сам обучаю ИИ" }), 96, H - 66);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
// Link uchun qisqa ma'lumot (korish/ai.html o'qiydi): suratlar yo'q, faqat sonlar va nom
const kartaLink = (d) => ({ v: 1, l: __lang === 'ru' ? 'ru' : undefined, r: d.rejim === 'chizish' ? 'c' : 'k', n: d.nom || undefined, t: d.turlar, q: d.qiyin ? [d.qiyin.tur, d.qiyin.soniya != null ? d.qiyin.soniya : d.qiyin.urinish, d.qiyin.soniya != null ? 's' : 'u'] : undefined, a: d.aldash || undefined, o: d.oyin || undefined, x: d.aiXato || undefined, d: d.sana });

// ===== SCREEN 13 — «MENING AI'IM» KARTASI (QNatija): karta + nom + «Rasm qilib saqlash» + QR (telefonda ochiladi) =====
const ScreenKarta = ({ screen, storedAnswer, answers, onAnswer, onNext, onPrev }) => {
  const { rejim } = useContext(AiCtx);
  const rj = rejim || 'kamera';
  const qosh = useCoinQosh();
  const [nom, setNom] = useState(storedAnswer?.nom || '');
  const [holat, setHolat] = useState(storedAnswer?.saqlandi ? 'saqlandi' : null); // null | 'saqlanmoqda' | 'saqlandi' | 'xato'
  const [chaqnash, setChaqnash] = useState(0);
  const kref = useRef(null);
  const toza = nom.replace(/["<>\n\r]/g, '').slice(0, 20);
  const d = kartaMalumot(answers, rj, toza.trim());
  const namuna = !d;
  const k = d || kartaNamuna(rj);
  const link = d ? havolaYasa('ai.html', kartaLink(d)) : null;
  const saqla = async () => {
    if (!d || holat === 'saqlanmoqda') return;
    setHolat('saqlanmoqda'); setChaqnash(Date.now());
    try {
      const blob = await kartaPng(d, kref.current);
      if (!blob) throw new Error('png');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'mening-ai.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setHolat('saqlandi'); qosh('s13-karta');
      onAnswer(screen, { correct: true, picked: true, nom: toza.trim(), saqlandi: true });
    } catch (_) { setHolat('xato'); }
  };
  return (
    <Stage eyebrow={tr({ uz: 'Uyga natija', ru: 'Результат домой' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!namuna && holat !== 'saqlandi'} label={namuna || holat === 'saqlandi' ? tr({ uz: 'Davom etish', ru: 'Продолжить' }) : tr({ uz: 'Kartani saqlang', ru: 'Сохраните карточку' })} onClick={onNext} /></>}>
      <QNatija
        sarlavha={tr({ uz: <>AI'ingiz kartasini <span className="italic" style={{ color: T.accent }}>rasm qilib saqlang</span></>, ru: <>Сохраните карточку ИИ <span className="italic" style={{ color: T.accent }}>картинкой</span></> })}
        mentor={<Mentor>{tr({ uz: "Kartada bugun AI'ingizga nima o'rgatganingiz yozilgan. Saqlang va ota-onangizga ko'rsating.", ru: "На карточке записано, чему вы сегодня научили ИИ. Сохраните и покажите родителям." })}</Mentor>}
        karta={<div className="ai-karta-ekran">
          <div className="ai-karta-joy">
            <div className={'ai-karta-o' + (chaqnash ? ' chaqnadi' : '')} key={chaqnash}><AiKarta ref={kref} d={k} namuna={namuna} /></div>
            {namuna && <p className="ai-namuna-izoh">{tr({ uz: "Bu — namuna. AI'ni o'rgatsangiz, shu yerda o'z kartangiz chiqadi.", ru: "Это — образец. Обучите ИИ — здесь появится ваша карточка." })}</p>}
          </div>
          {!namuna && <div className="q-col ai-karta-amal">
            <label className="ai-maydon"><span>{tr({ uz: "AI'ingiz nomi", ru: "Имя вашего ИИ" })}</span>
              <input type="text" value={nom} maxLength={20} placeholder="Tosh-Bot" onChange={(e) => setNom(e.target.value)} />
              <small>{tr({ uz: "Ismingizni emas — AI'ingiz nomini yozing.", ru: "Не своё имя — напишите имя вашего ИИ." })}</small>
            </label>
            {holat === 'saqlandi'
              ? <p className="ai-saqlandi">{tr({ uz: '✓ Saqlandi: mening-ai.png', ru: '✓ Сохранено: mening-ai.png' })}</p>
              : <QTugma onClick={saqla} disabled={holat === 'saqlanmoqda'}>{tr({ uz: 'Rasm qilib saqlash', ru: 'Сохранить картинкой' })}</QTugma>}
            {holat === 'saqlandi' && <QTugma ikkinchi onClick={saqla}>{tr({ uz: 'Yana saqlash', ru: 'Сохранить ещё раз' })}</QTugma>}
            {holat === 'xato' && <p className="ai-ogoh-qator" role="status">{tr({ uz: 'Saqlab bo\'lmadi — kartani telefoningiz bilan suratga oling.', ru: 'Не удалось сохранить — сфотографируйте карточку телефоном.' })}</p>}
            <p className="ai-maxfiy">{tr({ uz: "Kartada suratlaringiz yo'q — ular faqat shu sahifada edi.", ru: "На карточке нет ваших снимков — они были только на этой странице." })}</p>
            {link && <div className="ai-qr-blok">
              <span className="q-yorliq">{tr({ uz: 'Telefoningizda oching', ru: 'Откройте на телефоне' })}</span>
              <QrKarta havola={link.havola} til={__lang} izoh={tr({ uz: 'QR kodni telefon kamerasi bilan skanerlang — karta telefonda ochiladi. Linkda faqat sonlar va AI nomi bor.', ru: 'Наведите камеру телефона на QR-код — карточка откроется на телефоне. В ссылке только числа и имя ИИ.' })} />
            </div>}
          </div>}
        </div>}
      />
    </Stage>
  );
};

// ===== SCREEN 14 — YAKUN (SinovYakun): «Bugun nima qildim» — bolaning o'z sonlari bilan =====
const ScreenYakun = ({ screen, answers, storedAnswer, onAnswer, onPrev, onFinish }) => {
  const qosh = useCoinQosh();
  const [arena, setArena] = useState(false);
  const [nat, setNat] = useState(storedAnswer || null);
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

  const viktorina = (natija) => { setNat(natija); qosh('s12-viktorina'); onAnswer(screen, { correct: true, picked: true, ok: natija.ok, jami: natija.jami, ball: natija.ball }); };
  const togri = SCORED_IDX.filter(i => answers[i]?.correct).length;
  const { rejim } = useContext(AiCtx);
  const { soni } = useContext(CoinCtx);
  const rj = rejim || 'kamera';
  const d = kartaMalumot(answers, rj, '');
  const asos = d ? d.turlar.filter(([id]) => TURLAR[rj].some(t => t.id === id)).reduce((s, x) => s + x[1], 0) : 0;
  const qator = (fel, matn) => ({ uz: <><b>{fel}</b> {matn}</>, ru: <><b>{fel}</b> {matn}</> });
  const bugun = [
    qator(tr({ uz: "O'rgatdim", ru: "Обучил" }), rj === 'kamera'
      ? (asos ? tr({ uz: `— AI'ga 3 ta ishorani ${asos} ta surat bilan`, ru: `— ИИ 3 жестам на ${asos} снимках` }) : tr({ uz: "— AI'ga 3 ta ishorani suratlar bilan", ru: "— ИИ 3 жестам на снимках" }))
      : (asos ? tr({ uz: `— AI'ga 3 ta shaklni ${asos} ta chizma bilan`, ru: `— ИИ 3 фигурам на ${asos} рисунках` }) : tr({ uz: "— AI'ga 3 ta shaklni chizmalar bilan", ru: "— ИИ 3 фигурам на рисунках" }))),
    qator(tr({ uz: 'Aldadim', ru: 'Обманул' }), d && d.aldash ? tr({ uz: `— ${d.aldash[1]} sinovdan ${d.aldash[0]} tasida AI adashdi, keyin uni yangi tur bilan tuzatdim`, ru: `— в ${d.aldash[0]} из ${d.aldash[1]} проверок ИИ ошибся, потом исправил новым видом` }) : tr({ uz: "— AI'ni ataylab adashtirib, keyin tuzatdim", ru: "— нарочно сбил ИИ с толку, потом исправил" })),
    qator(tr({ uz: "O'ynadim", ru: "Сыграл" }), d && d.oyin ? tr({ uz: `— o'z AI'im bilan kompyuterga qarshi: ${d.oyin[0]}:${d.oyin[1]}`, ru: `— своим ИИ против компьютера: ${d.oyin[0]}:${d.oyin[1]}` }) : tr({ uz: "— o'z AI'im bilan kompyuterga qarshi", ru: "— своим ИИ против компьютера" })),
  ];
  // F-1130-02 (11-band): yakun — AI Startup darslaridagidek: natija, kichik CodeStrike tugmasi (viktorina), Sinf doskasi oynada; Mentor pufagi yo'q
  return (
    <Stage eyebrow={tr({ uz: 'Yakun', ru: 'Итог' })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><FinishBtn className="btn-white-accent" onClick={onFinish} style={{ marginLeft: 'auto', padding: 'clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)', fontSize: 'clamp(13px,1.5vw,15px)' }}>{tr({ uz: 'Yakunlash ✓', ru: 'Завершить ✓' })}</FinishBtn></>}>
      <QYakun til={__lang}
        chip={tr({ uz: 'Sinov darsi tugadi', ru: 'Пробный урок окончен' })}
        togri={togri} jami={SCORED_IDX.length}
        sarlavha={tr({ uz: <>Bugun AI'ni <span className="italic" style={{ color: T.accent }}>o'zingiz o'rgatdingiz</span></>, ru: <>Сегодня вы <span className="italic" style={{ color: T.accent }}>сами обучили ИИ</span></> })}
        cta={<div className="ai-yakun-cta fade-up d2">
          <div className={'qz-cta cs-cta ' + ((_live && _live.mode !== 'self') ? (studentLive ? 'ready' : '') : (nat ? '' : 'ready'))}>
            <CsWordmark stats={false} liveOn={studentLive} disabled={studentWait || csLocked} onClick={(studentWait || csLocked) ? undefined : openArena} hint={csHint || (nat ? tr({ uz: 'Qayta o\'ynash', ru: 'Сыграть ещё' }) : tr({ uz: 'Viktorina — 12 savol', ru: 'Викторина — 12 вопросов' }))} />
          </div>
          <div className="ai-yakun-cta-past">
            {nat ? <span className="ai-viktorina-nat">{tr({ uz: `Viktorina: ${nat.jami} tadan ${nat.ok} ta to'g'ri · ${nat.ball} ball`, ru: `Викторина: верно ${nat.ok} из ${nat.jami} · ${nat.ball} баллов` })}</span> : <span className="ai-viktorina-nat bosh">{tr({ uz: "Bugungi dars bo'yicha 12 savol — natijangiz ekraningizda chiqadi.", ru: "12 вопросов по сегодняшнему уроку — результат появится на вашем экране." })}</span>}
            <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="viktorina" />
          </div>
          {arena && <QuizArena live={arenaLiveObj} startSolo={arenaSolo || !_live || _live.mode === 'self'} onClose={() => setArena(false)} onTugadi={viktorina} />}
        </div>}
      >
        <SinovYakun til={__lang} lessonId={LESSON_META.lessonId} bugun={bugun} vazifalar={soni} />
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

// Podium savol yorliqlari (SCORED_IDX indekslariga mos: 3, 6, 8, 12)
// Savol yorliqlari (ballik ekran indekslari: 5, 8)
const Q_LABELS = {
  5: { uz: '1 — Misol yetmasa', ru: '1 — Если примеров мало' },
  8: { uz: "2 — AI faqat o'z turlarini biladi", ru: "2 — ИИ знает только свои виды" }
};
const QUIZ_MS = 15000;
// Kapsula ichida suzuvchi tokenlar — darsning so'zlari
const QZ_BG_SHAPES = [
  { ch: { uz: 'misol', ru: 'пример' }, l: 5, t: 10, s: 26, d: 19, dl: 0 },
  { ch: 'AI', l: 82, t: 8, s: 26, d: 23, dl: 1.5 },
  { ch: { uz: 'Tosh', ru: 'Камень' }, l: 8, t: 72, s: 24, d: 27, dl: 0.8 },
  { ch: '90%', l: 76, t: 68, s: 28, d: 21, dl: 2.2 },
  { ch: { uz: 'tur', ru: 'вид' }, l: 45, t: 86, s: 24, d: 25, dl: 1.1 },
  { ch: { uz: 'Qaychi', ru: 'Ножницы' }, l: 64, t: 26, s: 22, d: 17, dl: 0.4 },
  { ch: { uz: "Qog'oz", ru: "Бумага" }, l: 24, t: 34, s: 22, d: 20, dl: 1.9 },
  { ch: { uz: 'spam', ru: 'спам' }, l: 20, t: 16, s: 22, d: 18, dl: 2.9 },
];
// ⚡ Viktorina — 12 savol, to'g'ri javoblar 3/3/3/3: A — 1, 5, 9 · B — 2, 6, 10 · C — 3, 7, 11 · D — 4, 8, 12 (MD «Viktorina»)
const QUIZ_BANK = [
  { q: { uz: "AI ishorani tanishni qanday o'rganadi?", ru: "Как ИИ учится узнавать жест?" }, opts: [{ uz: "Siz ko'rsatgan suratlardan", ru: "По снимкам, которые показали вы" }, { uz: 'Internetdagi tayyor qoidadan', ru: 'По готовому правилу из интернета' }, { uz: "Kameraning o'z sozlamasidan", ru: "По собственной настройке камеры" }, { uz: 'Telefondagi boshqa ilovadan', ru: 'Из другого приложения в телефоне' }], correct: 0 },
  { q: { uz: "Spam saralagich so'zlarga qarab nimani sanaydi?", ru: "Что считает сортировщик спама по словам?" }, opts: [{ uz: 'Xabardagi harflarning sonini', ru: 'Сколько букв в сообщении' }, { uz: "Qaysi savatda ko'p uchraganini", ru: "В какой корзине слово чаще" }, { uz: 'Xabar kelgan aniq soat va daqiqani', ru: 'Точный час и минуту сообщения' }, { uz: 'Yuboruvchining nomidagi harflarni', ru: 'Буквы в имени отправителя' }], correct: 1 },
  { q: { uz: "Aldov xabarni «Oddiy» savatga qo'ysangiz, nima bo'ladi?", ru: "Что будет, если положить обман в корзину «Обычное»?" }, opts: [{ uz: "AI xatoni o'zi topib, o'zi tuzatadi", ru: "ИИ сам найдёт и исправит ошибку" }, { uz: "Spam savati butunlay o'chib qoladi", ru: "Корзина «Спам» полностью удалится" }, { uz: "O'xshash aldovni o'tkazib yuboradi", ru: "Пропустит похожий обман" }, { uz: "Natijada hech narsa o'zgarmaydi", ru: "В результате ничего не изменится" }], correct: 2 },
  { q: { uz: "AI «Qog'oz 90%» dedi. 90% nimani bildiradi?", ru: "ИИ сказал «Бумага 90%». Что значит 90%?" }, opts: [{ uz: 'Kamera kadrni 90% aniqlikda olib berdi', ru: 'Камера сняла кадр с точностью 90%' }, { uz: "Hamma suratlaringizning 90% i — qog'oz", ru: "90% всех ваших снимков — бумага" }, { uz: 'AI javobni 9 soniyada topib berdi', ru: 'ИИ нашёл ответ за 9 секунд' }, { uz: "O'xshash 10 suratdan 9 tasi qog'oz", ru: "9 из 10 похожих снимков — бумага" }], correct: 3 },
  { q: { uz: "Kadrda qo'l yo'q, lekin AI «Tosh» deyapti. Nega?", ru: "В кадре нет руки, а ИИ говорит «Камень». Почему?" }, opts: [{ uz: "U faqat o'z turlaridan tanlaydi", ru: "Он выбирает только из своих видов" }, { uz: "Kamera qo'lni yashirib qo'ydi", ru: "Камера спрятала руку" }, { uz: "Tosh eng oson ishora bo'lgani uchun", ru: "Потому что камень — самый лёгкий жест" }, { uz: 'AI buzilib, ishlamay qolgani uchun', ru: 'Потому что ИИ сломался' }], correct: 0 },
  { q: { uz: 'AI bo\'sh kadrni tanishi uchun nima qilasiz?', ru: 'Что сделать, чтобы ИИ узнавал пустой кадр?' }, opts: [{ uz: "Kamerani o'chirib, qayta yoqaman", ru: "Выключу и снова включу камеру" }, { uz: "«Hech narsa» turini qo'shaman", ru: "Добавлю вид «Ничего»" }, { uz: "Toshni ko'proq ko'rsatib turaman", ru: "Буду дольше показывать камень" }, { uz: "Qo'limni tezroq qimirlataman", ru: "Буду быстрее двигать рукой" }], correct: 1 },
  { q: { uz: "Qaysi suratlar AI'ni yaxshiroq o'rgatadi?", ru: "Какие снимки лучше обучают ИИ?" }, opts: [{ uz: 'Bir xil burchakdan olinganlari', ru: 'Снятые с одного ракурса' }, { uz: 'Faqat yaqindan olingan suratlari', ru: 'Только снятые вблизи' }, { uz: 'Har xil masofa va burchakdagilari', ru: 'С разных расстояний и ракурсов' }, { uz: "Faqat bitta qo'l bilan olinganlari", ru: "Снятые только одной рукой" }], correct: 2 },
  { q: { uz: 'Darsda kamera suratlari qayerda saqlanadi?', ru: 'Где хранятся снимки с камеры на уроке?' }, opts: [{ uz: 'Ustozning kompyuterida', ru: 'На компьютере преподавателя' }, { uz: "CoddyCamp'ning serverida", ru: "На сервере CoddyCamp" }, { uz: 'Sinfning umumiy Telegram kanalida', ru: 'В общем Telegram-канале класса' }, { uz: "Faqat shu sahifaning o'zida", ru: "Только на этой странице" }], correct: 3 },
  { q: { uz: 'Telefonda qaysi ilova spam xatlarni ajratadi?', ru: 'Какое приложение в телефоне отделяет спам?' }, opts: [{ uz: 'Pochta', ru: 'Почта' }, { uz: 'Kamera', ru: 'Камера' }, { uz: 'Klaviatura', ru: 'Клавиатура' }, { uz: 'Tarjimon', ru: 'Переводчик' }], correct: 0 },
  { q: { uz: "O'yinda kompyuter qanday yuradi?", ru: "Как ходит компьютер в игре?" }, opts: [{ uz: "AI'ingizdan nusxa oladi", ru: "Копирует ваш ИИ" }, { uz: 'Tasodifiy tanlab yuradi', ru: 'Выбирает случайно' }, { uz: "Har safar qog'oz qo'yadi", ru: "Всегда ставит бумагу" }, { uz: 'Ishorangizni kutib turadi', ru: 'Ждёт ваш жест' }], correct: 1 },
  { q: { uz: "Qo'lni uzoqdan ko'rsatsangiz, AI nega adashishi mumkin?", ru: "Почему ИИ может ошибиться, если показать руку издалека?" }, opts: [{ uz: "Uzoqda kamera o'chib qoladi", ru: "Издалека камера выключается" }, { uz: "Uzoqdagi narsa ko'rinmaydi", ru: "Далёкое не видно совсем" }, { uz: "Qo'l kichik, fon ko'p ko'rinadi", ru: "Рука маленькая, видно много фона" }, { uz: "Uzoqda ishora boshqacha bo'ladi", ru: "Издалека жест становится другим" }], correct: 2 },
  { q: { uz: 'Mushukni taniydigan AI uchun birinchi qadam qaysi?', ru: 'Какой первый шаг для ИИ, узнающего кошек?' }, opts: [{ uz: "AI'ni o'sha zahotiyoq sinab ko'rish", ru: "Сразу же проверить ИИ" }, { uz: 'Kamerani yangisiga almashtirish', ru: 'Заменить камеру на новую' }, { uz: "Internetdan qoida ko'chirib olish", ru: "Скопировать правило из интернета" }, { uz: "Mushukning ko'p suratini yig'ish", ru: "Собрать много фото кошек" }], correct: 3 },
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
          <span className="cs-hud-i">🏆 {tr({ uz: 'SINF DOSKASI', ru: 'ДОСКА КЛАССА' })}</span>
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
    const TOK = __lang === 'ru' ? ['пример', 'вид', 'ИИ', 'Камень', 'Ножницы', 'Бумага', 'процент', 'спам', '90%', 'снимок', 'KNN', 'Ничего'] : ['misol', 'tur', 'AI', 'Tosh', 'Qaychi', "Qog'oz", 'foiz', 'spam', '90%', 'surat', 'KNN', 'Hech narsa'];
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

function QuizArena({ live, onClose, startSolo, onTugadi }) {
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
  // Sinov darsi: o'z ekranidagi viktorina tugagach — natija darsga (vazifa va «Sinf doskasi»)
  const tugadiRef = useRef(false);
  useEffect(() => { if (phase === 'done' && solo && !tugadiRef.current && onTugadi) { tugadiRef.current = true; onTugadi({ ok: soloScore.ok, jami: QUIZ_BANK.length, ball: soloScore.pts }); } }, [phase]); // eslint-disable-line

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
export default function AiOrgatSinov({ lang: langProp, onFinished, liveToken }) {
  const lang = langProp || 'uz';
  __lang = lang; // UZ-RU: tr() uchun joriy til (render'dan oldin o'rnatiladi)
  setLiveLang(lang);
  const savedRef = useRef(undefined);
  if (savedRef.current === undefined) {
    const p = progRead(LESSON_META.lessonId, TOTAL_SCREENS);
    if (p) {
      const li = LIVE_ENABLED ? liveRead(LESSON_META.lessonId) : null;
      if (li && li.mode === 'student' && typeof li.lastScreen === 'number')
        p.screen = Math.min(p.screen || 0, Math.max(0, li.lastScreen - 1));
    }
    savedRef.current = p;
  }
  const saved = savedRef.current;
  const [screen, setScreen] = useState(() => saved ? Math.min(Math.max(saved.screen || 0, 0), TOTAL_SCREENS - 1) : 0);
  const [answers, setAnswers] = useState(() => (saved && saved.answers) || {});
  const startTimeRef = useRef(saved?.startedAt || Date.now());
  const soloSentRef = useRef(new Set());
  const achMissVal = useMemo(() => ({ missed: new Set(), miss: () => {}, practice: false }), []);
  // ETALON — 1920px: keng oynada proportsional kattalashadi, <=1920 da z=1
  useEffect(() => {
    const upd = () => { const z = Math.min(1.5, Math.max(1, Math.min(window.innerWidth / 1920, window.innerHeight / 1000))); document.documentElement.style.setProperty('--lz', String(Math.round(z * 1000) / 1000)); };
    upd(); window.addEventListener('resize', upd); return () => window.removeEventListener('resize', upd);
  }, []);
  // 🪙 Coin hamyoni — bajarilgan vazifa soni (ASOS 2-bo'lim 8-band)
  const coin = useCoin(LESSON_META.lessonId);
  // AI rejimi (kamera | chizish) — 0-ekran javobida saqlanadi; misollar esa faqat shu sahifa xotirasida
  const [rejim, setRejimS] = useState(() => (saved && saved.answers && saved.answers[0] && saved.answers[0].rejim) || null);
  if (AI.rejim !== rejim) AI.rejim = rejim;
  const setRejim = useCallback((r) => {
    if (r === AI.rejim) return;
    if (AI.rejim && r !== AI.rejim) misollarniTozala();
    if (r === 'chizish') kameraOchir();
    AI.rejim = r; setRejimS(r); aiYangila();
    setAnswers(a => (a[0] ? { ...a, 0: { ...a[0], rejim: r } } : a));
  }, []);
  const ai = useAi();
  // MobileNet — dars ochilishi bilan fonda; yuklanmasa yoki kamera topilmasa — chizish rejimi (ASOS 4, 1-dars «Texnika»)
  useEffect(() => { if ((rejim || 'kamera') === 'kamera') modelYukla(); }, []); // eslint-disable-line
  useEffect(() => {
    if ((rejim || 'kamera') !== 'kamera') return;
    if (ai.model === 'xato') { AI.ogoh = { uz: "AI yuklanmadi — internet yo'q yoki juda sekin. Chizish rejimida davom etamiz.", ru: "ИИ не загрузился — нет интернета или он очень медленный. Продолжим в режиме рисования." }; setRejim('chizish'); }
    else if (ai.kamera === 'topilmadi') { AI.ogoh = { uz: 'Bu kompyuterda kamera topilmadi — chizish rejimida davom etamiz.', ru: 'На этом компьютере нет камеры — продолжим в режиме рисования.' }; setRejim('chizish'); }
  }, [ai.versiya]); // eslint-disable-line
  useEffect(() => { const yop = () => kameraOchir(); window.addEventListener('pagehide', yop); return () => { window.removeEventListener('pagehide', yop); kameraOchir(); }; }, []);
  const answerKey = { ...INLINE_KEYS, ...Object.fromEntries(QUIZ_BANK.map((q, i) => [`quiz-${i}`, q.correct])) };
  const live = useLiveSession(LESSON_META.lessonId, answerKey, { liveToken, screenMeta: SCREEN_META, arena: { total: QUIZ_BANK.length, quizMs: QUIZ_MS, baseIdx: QUIZ_BASE_IDX } });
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
    const _m = SCREEN_META[idx];
    if (_m && _m.scored && live.mode === 'solo' && data && (data.solved === true || data.correct === true) && !soloSentRef.current.has(idx)) {
      const key = INLINE_KEYS[_m.id];
      if (Number.isInteger(key)) { soloSentRef.current.add(idx); live.submitAnswer(idx, _m.id, data.correct ? key : (key === 0 ? 1 : 0), !!data.correct, data.elapsedMs || 0); }
    }
  };
  // 🪙 Ballik testda birinchi urinishdagi to'g'ri javob — vazifa
  useEffect(() => {
    if (answers[5] && answers[5].firstAttemptCorrect) coin.qosh('s5-savol');
    if (answers[8] && answers[8].firstAttemptCorrect) coin.qosh('s8-savol');
  }, [answers]); // eslint-disable-line
  useEffect(() => {
    progWrite(LESSON_META.lessonId, { screen, answers, earned: [], startedAt: startTimeRef.current, total: TOTAL_SCREENS, savedAt: Date.now() });
  }, [screen, answers]);
  const finishLesson = () => {
    if (typeof live.holdFinish === 'function' && live.holdFinish(finishLesson)) return;
    progClear(LESSON_META.lessonId);
    live.endSession();
    kameraOchir();
    const scoredMeta = SCREEN_META.filter(s => s.scored);
    const scoredAnswers = SCREEN_META.map((s, i) => (s.scored ? answers[i] : null)).filter(Boolean);
    const correctAnswers = scoredAnswers.filter(a => a.correct).length;
    const payload = {
      lessonId: LESSON_META.lessonId, lessonTitle: LESSON_META.lessonTitle,
      durationSec: Math.floor((Date.now() - startTimeRef.current) / 1000),
      totalQuestions: scoredMeta.length, correctAnswers,
      scorePercent: scoredMeta.length ? Math.round((correctAnswers / scoredMeta.length) * 100) : 0,
      finalScore: correctAnswers, finalTotal: scoredMeta.length,
      passed: scoredMeta.length ? correctAnswers / scoredMeta.length >= 0.6 : false,
      answers: SCREEN_META.map((s, i) => answers[i]).filter(Boolean),
      ...buildResultDetails({ lessonId: LESSON_META.lessonId, screenMeta: SCREEN_META, answers, earned: new Set(), achievements: {}, arenaBank: QUIZ_BANK })
    };
    if (typeof onFinished === 'function') onFinished(sealPayload(LESSON_META.lessonId, payload));
  };
  const screens = [Screen0, Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, ScreenCoddyCamp, Screen10, ScreenKursYoli, ScreenKarta, ScreenYakun];
  const Current = screens[screen];
  const aiCtxVal = useMemo(() => ({ rejim, setRejim }), [rejim, setRejim]);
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
        /* ===== 1-sinov darsi «AI'ni o'zim o'rgataman» — darsning o'z olami (DE-227/228): kamera ilovasi, chizma taxtasi, AI paneli, telefon, tablo, karta. Ranglar: T.* va OLAM ===== */
        .ai-kirish { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 440px; margin: 0 auto; }
        .q-kirish .ai-panel { margin-top: 4px; }
        .ai-kirish-alt { display: flex; justify-content: center; }
        .ai-kirish-alt .q-btn { align-self: center; }
        .lesson-root p.ai-maxfiy { display: flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 600; color: ${T.ink2}; }
        .lesson-root p.ai-maxfiy::before { content: ''; flex-shrink: 0; width: 13px; height: 15px; border-radius: 3px; background: ${T.ink2}; clip-path: polygon(50% 0, 100% 18%, 100% 55%, 50% 100%, 0 55%, 0 18%); opacity: 0.75; }
        /* Kamera oynasi */
        .ai-kam { position: relative; width: 100%; max-width: 440px; margin: 0 auto; border-radius: 18px; background: linear-gradient(180deg, ${OLAM.qoraYuz}, ${OLAM.qora}); padding: 0 8px 8px; box-shadow: 0 18px 34px -20px rgba(${T.shadowBase}, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08); }
        .ai-kam.ixcham { max-width: 252px; }
        .ai-kam-bosh { display: flex; align-items: center; gap: 8px; padding: 9px 6px 8px; color: #FFFFFF; font-size: 13px; }
        .ai-kam-bosh b { font-weight: 800; letter-spacing: 0.02em; }
        .ai-kam-nuqta { width: 9px; height: 9px; border-radius: 50%; background: ${OLAM.qizil}; box-shadow: 0 0 0 3px rgba(255, 75, 75, 0.22); animation: ai-miltillash 1.6s ease-in-out infinite; }
        .ai-kam-tag { margin-left: auto; font-size: 11.5px; font-weight: 700; color: ${OLAM.kulMatn}; padding: 3px 9px; border-radius: 20px; background: rgba(255, 255, 255, 0.07); }
        .ai-kam-ekran { position: relative; aspect-ratio: 4 / 3; border-radius: 12px; overflow: hidden; background: radial-gradient(circle at 50% 40%, ${OLAM.qoraChet}, ${OLAM.qora} 75%); }
        .ai-hisob-izoh { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .ai-rang-izoh { display: inline-flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4px 10px; font-size: 12.5px; font-weight: 700; color: ${T.ink2}; }
        .ai-rang-izoh i { width: 22px; height: 4px; border-radius: 2px; display: inline-block; margin-right: -4px; }
        .ai-rang-izoh i.s { background: ${OLAM.spam}; } .ai-rang-izoh i.o { background: ${OLAM.oddiy}; } .ai-rang-izoh i.k { background: #9AA1AD; }
        .ai-panel.ixcham { gap: 6px; padding: 10px 12px; }
        .q-col > .ai-kam.ixcham + .ai-panel.ixcham { margin-top: -2px; }

        .ai-panel.ixcham .ai-tur { padding: 3px 6px; }
        .ai-panel.ixcham .ai-tur .ai-belgi { width: 30px; height: 30px; }
        .ai-panel.ixcham .ai-tur-rasmlar img { width: 26px; height: 26px; }
        .ai-panel.ixcham .ai-pufak { padding: 6px 12px; font-size: 13.5px; }
        .ai-panel.ixcham .ai-turlar { gap: 4px; }
        .ai-panel.ixcham .ai-tur-m { flex-direction: row; align-items: baseline; gap: 8px; }
        .ai-panel.ixcham .ai-tur-m b { font-size: 14px; }
        .ai-panel.ixcham .ai-tur-m small { font-size: 12px; }
        .ai-panel.ixcham .ai-panel-bosh { margin-bottom: -2px; }
        .ai-sarala { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 16px; background: ${T.paper}; border: 1.5px solid ${T.accent}; box-shadow: 0 10px 22px -16px rgba(${T.shadowBase}, 0.7); }
        .ai-sarala .ai-ikki-tugma .q-chip { min-height: 48px; font-size: 16px; }
        .ai-oqibat.kadrli { display: flex; align-items: center; gap: 12px; }
        .ai-korgan { flex: none; margin: 0; display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .ai-korgan img { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; border: 2px solid rgba(255, 255, 255, 0.9); box-shadow: 0 4px 10px -6px rgba(0, 0, 0, 0.5); }
        .ai-korgan figcaption { font-size: 10.5px; font-weight: 800; letter-spacing: 0.02em; opacity: 0.75; }
        .ai-kam-zona { position: absolute; border: 3px dashed rgba(255, 255, 255, 0.92); border-radius: 16px; box-shadow: 0 0 0 999px rgba(10, 12, 18, 0.38); pointer-events: none; }
        .ai-kam-zona em { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); white-space: nowrap; font-style: normal; font-size: 12px; font-weight: 800; color: #FFFFFF; background: rgba(14, 16, 22, 0.7); padding: 3px 10px; border-radius: 20px; }
        .ai-kam-video { display: block; width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); background: ${OLAM.qora}; }
        .ai-kam-bosh-holat { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 18px; text-align: center; color: ${OLAM.kulMatn}; }
        .ai-kam-ikon { width: 46px; height: 46px; color: ${OLAM.kulMatn}; }
        .lesson-root p.ai-kam-xabar { font-size: 14px; font-weight: 600; color: #FFFFFF; line-height: 1.45; max-width: 300px; }
        .lesson-root p.ai-kam-izoh { font-size: 12.5px; line-height: 1.4; color: ${OLAM.kulMatn}; max-width: 280px; }
        .ai-kam-btn { min-height: 42px; padding: 10px 20px; border-radius: 22px; border: 0; background: ${T.accent}; color: #FFFFFF; font: 800 14.5px 'Manrope', sans-serif; cursor: pointer; box-shadow: 0 10px 20px -10px rgba(255, 79, 40, 0.7); }
        .ai-kam-btn:hover { filter: brightness(1.07); }
        .ai-kam-btn.ikkinchi { background: transparent; border: 1.5px solid rgba(255, 255, 255, 0.35); box-shadow: none; }
        .ai-kam-q { position: absolute; width: 22px; height: 22px; border: 3px solid rgba(255, 255, 255, 0.85); pointer-events: none; }
        .ai-kam-q.tl { top: 10px; left: 10px; border-right: 0; border-bottom: 0; border-radius: 6px 0 0 0; }
        .ai-kam-q.tr { top: 10px; right: 10px; border-left: 0; border-bottom: 0; border-radius: 0 6px 0 0; }
        .ai-kam-q.bl { bottom: 10px; left: 10px; border-right: 0; border-top: 0; border-radius: 0 0 0 6px; }
        .ai-kam-q.br { bottom: 10px; right: 10px; border-left: 0; border-top: 0; border-radius: 0 0 6px 0; }
        .ai-kam.yozmoqda .ai-kam-ekran { box-shadow: inset 0 0 0 4px ${OLAM.qizil}; }
        .ai-kam-yoz { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border-radius: 20px; background: rgba(14, 16, 22, 0.72); color: #FFFFFF; font-size: 13px; font-weight: 800; pointer-events: none; }
        .ai-kam-chaqnash { position: absolute; inset: 0; background: #FFFFFF; pointer-events: none; animation: ai-chaqnash 0.45s ease-out forwards; }
        .ai-hisob { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: 800 96px 'Manrope', sans-serif; color: #FFFFFF; text-shadow: 0 6px 24px rgba(0, 0, 0, 0.6); pointer-events: none; animation: ai-sanoq 0.8s ease-out both; }
        @keyframes ai-miltillash { 50% { opacity: 0.35; } }
        @keyframes ai-chaqnash { from { opacity: 0.85; } to { opacity: 0; } }
        @keyframes ai-sanoq { from { opacity: 0; transform: scale(1.5); } 30% { opacity: 1; transform: scale(1); } to { opacity: 0.9; transform: scale(0.94); } }
        /* Chizish oynasi */
        .ai-chiz { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 400px; margin: 0 auto; }
        .ai-chiz-bosh { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px 8px 14px; border-radius: 14px 14px 0 0; background: linear-gradient(180deg, ${OLAM.qoraYuz}, ${OLAM.qora}); color: #FFFFFF; font-size: 13px; margin-bottom: -10px; }
        .ai-chiz-bosh b { font-weight: 800; }
        .ai-chiz-toz { min-height: 34px; padding: 6px 13px; border-radius: 9px; border: 1.5px solid rgba(255, 255, 255, 0.3); background: transparent; color: #FFFFFF; font: 700 13px 'Manrope', sans-serif; cursor: pointer; }
        .ai-chiz-toz:hover { border-color: #FFFFFF; }
        .ai-chiz-varaq { position: relative; padding: 8px; border-radius: 0 0 16px 16px; background: ${OLAM.qora}; box-shadow: 0 18px 30px -20px rgba(${T.shadowBase}, 0.8); }
        .ai-chiz-kanvas { display: block; width: 100%; aspect-ratio: 1 / 1; max-height: 300px; margin: 0 auto; border-radius: 10px; background-color: ${OLAM.varaq}; background-image: radial-gradient(${OLAM.tor} 1.4px, transparent 1.6px); background-size: 20px 20px; touch-action: none; cursor: crosshair; object-fit: contain; }
        .ai-chiz-ipucha { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 15px; font-weight: 700; color: ${OLAM.kul}; pointer-events: none; }
        .lesson-root p.ai-chiz-ogoh { padding: 9px 12px; border-radius: 10px; background: ${T.accentSoft}; color: ${T.ink}; font-size: 13.5px; font-weight: 600; line-height: 1.4; }
        .ai-chiz-amal { display: flex; justify-content: flex-end; }
        .ai-shakl-tanla { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
        .ai-shakl-tanla .q-chip { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 6px 8px; }
        /* Belgilar */
        .ai-belgi { display: block; width: 44px; height: 44px; flex-shrink: 0; }
        .ai-belgi.kichik { width: 26px; height: 26px; }
        .ai-ai-belgi { width: 18px; height: 18px; }
        /* AI paneli */
        .ai-panel { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px 14px; border-radius: 18px; background: ${T.paper}; border: 1px solid ${T.line}; box-shadow: 0 14px 28px -22px rgba(${T.shadowBase}, 0.7); min-width: 0; }
        .ai-panel-bosh { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .ai-panel-nom { display: inline-flex; align-items: center; gap: 7px; font: 800 14px 'Manrope', sans-serif; color: ${T.ink}; }
        .ai-panel-nom svg { color: ${T.accent}; }
        .ai-model { font-size: 11.5px; font-weight: 800; padding: 3px 10px; border-radius: 20px; background: ${T.bg}; color: ${T.ink2}; }
        .ai-model.tayyor { background: ${T.okFon}; color: ${T.ok}; }
        .ai-model.xato { background: ${T.errFon}; color: ${T.err}; }
        .ai-model.yuklanmoqda::before, .ai-model.yoq::before { content: ''; display: inline-block; width: 9px; height: 9px; margin-right: 6px; border-radius: 50%; border: 2px solid ${T.ink2}; border-right-color: transparent; vertical-align: -1px; animation: ai-aylan 0.8s linear infinite; }
        @keyframes ai-aylan { to { transform: rotate(360deg); } }
        .ai-pufak { position: relative; align-self: flex-start; max-width: 100%; padding: 9px 14px; border-radius: 4px 16px 16px 16px; background: ${T.bg}; font-size: 15px; font-weight: 600; color: ${T.ink}; line-height: 1.4; animation: fade-step 0.35s ease both; }
        .ai-pufak b { color: ${T.accent}; }
        .lesson-root .ai-turlar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .ai-tur { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4px 10px; padding: 6px 8px; border-radius: 12px; border: 1.5px solid transparent; background: ${T.bg}; transition: border-color 0.2s, background 0.2s; }
        .ai-tur.eng { border-color: ${T.accent}; background: ${T.accentSoft}; }
        .ai-tur.tanlangan { border-color: ${T.accent}; }
        .ai-tur.yozmoqda { border-color: ${OLAM.qizil}; }
        .ai-tur-ichi, .ai-tur-tanla { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .ai-tur-tanla { width: 100%; border: 0; background: transparent; padding: 0; text-align: left; cursor: pointer; font: inherit; color: inherit; }
        .ai-tur-m { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
        .ai-tur-m b { font-size: 15px; font-weight: 800; color: ${T.ink}; }
        .ai-tur-m small { font-size: 12.5px; font-weight: 600; color: ${T.ink2}; }
        .ai-tur-kerak.ok { color: ${T.ok}; }
        .ai-tur-chiziq { display: block; height: 5px; border-radius: 3px; background: ${T.line}; overflow: hidden; max-width: 140px; }
        .ai-tur-chiziq i { display: block; height: 100%; border-radius: 3px; background: ${T.accent}; transition: width 0.25s; }
        .ai-tur-rasmlar { display: flex; gap: 3px; flex-shrink: 0; }
        .ai-tur-rasmlar img { width: 30px; height: 30px; border-radius: 6px; object-fit: cover; background: ${T.paper}; border: 1px solid ${T.line}; animation: ai-tushdi 0.35s ease both; }
        @keyframes ai-tushdi { from { opacity: 0; transform: translateY(-8px) scale(0.8); } to { opacity: 1; transform: none; } }
        .ai-yoz-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 8px 14px; border-radius: 22px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: 800 13.5px 'Manrope', sans-serif; color: ${T.ink}; cursor: pointer; user-select: none; -webkit-user-select: none; touch-action: none; white-space: nowrap; }
        .ai-yoz-btn:hover:not(:disabled) { border-color: ${OLAM.qizil}; }
        .ai-yoz-btn:disabled { opacity: 0.45; cursor: not-allowed; }
        .ai-yoz-btn.on { background: ${OLAM.qizil}; border-color: ${OLAM.qizil}; color: #FFFFFF; }
        .ai-yoz-nuqta { width: 10px; height: 10px; border-radius: 50%; background: ${OLAM.qizil}; }
        .ai-yoz-btn.on .ai-yoz-nuqta { background: #FFFFFF; animation: ai-miltillash 0.8s infinite; }
        .ai-foiz { grid-column: 1 / -1; display: flex; align-items: center; gap: 8px; }
        .ai-foiz-chiziq { flex: 1; height: 10px; border-radius: 5px; background: ${T.line}; overflow: hidden; }
        .ai-foiz-chiziq i { display: block; height: 100%; border-radius: 5px; background: ${T.ink2}; transition: width 0.25s ease; }
        .ai-tur.eng .ai-foiz-chiziq i { background: ${T.accent}; }
        .ai-foiz b { min-width: 42px; text-align: right; font: 800 14px 'JetBrains Mono', monospace; color: ${T.ink}; }
        .ai-turlar.bosh .ai-tur { grid-template-columns: auto 1fr; }
        .ai-bosh-belgi { width: 30px; height: 30px; border-radius: 50%; background: ${T.line}; }
        .ai-turlar.bosh .ai-foiz { grid-column: auto; }
        .ai-foiz-chiziq.titra i { width: 18%; background: ${T.line}; animation: ai-titra 1.2s ease-in-out infinite; }
        @keyframes ai-titra { 0%, 100% { width: 8%; } 50% { width: 26%; } }
        .lesson-root p.ai-foiz-izoh { font-size: 13px; font-weight: 600; color: ${T.ink2}; line-height: 1.45; }
        .lesson-root p.ai-ogoh-qator { padding: 9px 12px; border-radius: 10px; background: ${T.accentSoft}; font-size: 13.5px; font-weight: 600; color: ${T.ink}; line-height: 1.45; }
        .ai-organ { display: flex; flex-direction: column; gap: 6px; }
        .ai-organ .q-btn { align-self: stretch; text-align: center; }
        .ai-organ-chiziq { display: flex; flex-direction: column; gap: 4px; }
        .ai-organ-chiziq > span { display: block; height: 10px; border-radius: 5px; background: ${T.line}; overflow: hidden; }
        .ai-organ-chiziq > span i { display: block; height: 100%; background: ${T.ok}; transition: width 0.15s linear; }
        .ai-organ-chiziq small { font-size: 12.5px; font-weight: 700; color: ${T.ink2}; }
        .ai-vazifa { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; width: 100%; max-width: 440px; margin: 0 auto; }
        .ai-vazifa-k { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 6px; border-radius: 12px; border: 1.5px solid ${T.line}; background: ${T.paper}; text-align: center; }
        .ai-vazifa-k b { font-size: 13px; color: ${T.ink2}; }
        .ai-vazifa-k small { font-size: 12px; font-weight: 800; color: ${T.ok}; }
        .ai-vazifa-k.joriy { border-color: ${T.accent}; box-shadow: 0 0 0 3px ${T.accentSoft}; }
        .ai-vazifa-k.joriy b { color: ${T.ink}; }
        .ai-vazifa-k.ok { border-color: ${T.ok}; background: ${T.okFon}; }
        .ai-vazifa-k.ok b { color: ${T.ok}; }
        .ai-oqibat { display: flex; flex-direction: column; gap: 3px; padding: 10px 12px; border-radius: 10px; border: 1.5px solid ${T.line}; background: ${T.paper}; font-size: 14px; font-weight: 600; line-height: 1.45; color: ${T.ink}; }
        .ai-oqibat.ok { border-color: ${T.ok}; background: ${T.okFon}; }
        .ai-oqibat.err { border-color: ${T.err}; background: ${T.errFon}; }
        .ai-ikki-tugma { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ai-ikki-tugma .q-chip { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; font-size: 15.5px; }
        /* Telefon */
        .ai-tel { position: relative; width: 100%; max-width: 300px; margin: 0 auto; padding: 9px; border-radius: 42px; background: linear-gradient(145deg, #2A2E38, #0D0F14); box-shadow: 0 26px 44px -24px rgba(${T.shadowBase}, 0.9), inset 0 0 0 1.5px rgba(255, 255, 255, 0.08); }
        .ai-tel-yon { position: absolute; width: 3px; border-radius: 2px; background: #1C1F27; }
        .ai-tel-yon.a { left: -3px; top: 96px; height: 28px; } .ai-tel-yon.b { left: -3px; top: 134px; height: 44px; } .ai-tel-yon.c { right: -3px; top: 118px; height: 62px; }
        .ai-tel-ekran { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 440px; border-radius: 34px; overflow: hidden; background: ${OLAM.chat}; }
        .ai-tel-holat { position: relative; display: flex; align-items: center; justify-content: space-between; padding: 10px 22px 4px; font-size: 13px; color: #111; }
        .ai-tel-holat.oq { color: #FFFFFF; }
        .ai-tel-holat b { font-weight: 800; }
        .ai-tel-orol { position: absolute; left: 50%; top: 8px; transform: translateX(-50%); width: 84px; height: 22px; border-radius: 12px; background: #000; }
        .ai-tel-belgi { display: inline-flex; gap: 5px; align-items: center; }
        .ai-tel-belgi svg { height: 11px; width: auto; fill: currentColor; }
        .ai-tel-chat .ai-tel-ekran { height: 404px; min-height: 0; }
        .ai-chat-bosh { display: flex; align-items: center; gap: 10px; padding: 8px 14px 10px; background: rgba(255, 255, 255, 0.92); border-bottom: 1px solid rgba(0, 0, 0, 0.06); }
        .ai-chat-bosh b { font-size: 15px; font-weight: 800; color: #111; }
        .ai-chat-bosh small { margin-left: auto; font-size: 12px; font-weight: 700; color: #6B7280; }
        .ai-chat-orqa { font-size: 22px; line-height: 1; color: #2F80ED; }
        .ai-chat-tana { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; justify-content: flex-start; gap: 9px; padding: 12px 10px; }
        .ai-chat-yoz { margin: 0 10px 12px; padding: 9px 14px; border-radius: 20px; background: #FFFFFF; color: #9AA1AD; font-size: 13px; }
        .ai-chat-kel { display: flex; flex-direction: column; gap: 4px; animation: ai-kirdi 0.4s ease both; transition: transform 0.6s ease, opacity 0.6s ease; }
        .ai-chat-kel.ketdi.chapga { transform: translate(60%, 10%) scale(0.6); opacity: 0; }
        .ai-chat-kel.ketdi.ongga { transform: translate(120%, 10%) scale(0.6); opacity: 0; }
        @keyframes ai-kirdi { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .ai-chat-vaqt { align-self: flex-end; font-size: 11px; color: #7A7F8A; padding-right: 6px; }
        .ai-xb { display: flex; align-items: flex-start; gap: 9px; padding: 10px 12px; border-radius: 4px 16px 16px 16px; background: ${OLAM.pufak}; box-shadow: 0 1px 1.5px rgba(0, 0, 0, 0.12); text-align: left; font: inherit; color: #111; border: 1.5px solid transparent; }
        .ai-xb.tugma { cursor: pointer; width: 100%; }
        .ai-xb.tugma:hover { border-color: ${T.accent}; }
        .ai-xb.kichik { padding: 6px 8px; gap: 7px; border-radius: 10px; }
        .ai-xb.kichik .ai-ava { width: 22px; height: 22px; font-size: 9.5px; }
        .ai-xb.kichik .ai-xb-kim { display: none; }
        .ai-xb.kichik .ai-xb-matn { font-size: 12px; line-height: 1.3; }
        .ai-xb.otkazilgan { border: 2px dashed ${T.err}; background: ${T.errFon}; }
        .ai-xb.qizil-belgi { box-shadow: inset 3px 0 0 ${T.err}, 0 1px 1.5px rgba(0, 0, 0, 0.12); }
        .ai-ava { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 12px; font-weight: 800; }
        .ai-xb-m { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .ai-xb-kim { font-size: 12.5px; font-weight: 800; color: #2F80ED; }
        .ai-xb-matn { font-size: 14px; line-height: 1.4; overflow-wrap: anywhere; }
        .ai-soz { border-radius: 5px; padding: 0 2px; }
        .ai-soz.s { background: ${OLAM.spamFon}; color: ${OLAM.spam}; box-shadow: inset 0 -2px 0 ${OLAM.spam}; }
        .ai-soz.o { background: ${OLAM.oddiyFon}; color: ${OLAM.oddiy}; box-shadow: inset 0 -2px 0 ${OLAM.oddiy}; }
        .ai-soz.k { background: ${OLAM.kulFon}; color: #6B7280; }
        .ai-chat-sinov { position: relative; display: flex; flex-direction: column; gap: 4px; animation: ai-kirdi 0.4s ease both; }
        .ai-chat-sinov:nth-child(2) { animation-delay: 0.25s; } .ai-chat-sinov:nth-child(3) { animation-delay: 0.5s; }
        .ai-yorliq { align-self: flex-start; padding: 2px 9px; border-radius: 20px; font-size: 11.5px; font-weight: 800; color: #FFFFFF; }
        .ai-yorliq.s { background: ${OLAM.spam}; } .ai-yorliq.o { background: ${OLAM.oddiy}; } .ai-yorliq.k { background: ${OLAM.kul}; }
        .ai-chat-ovoz { font-size: 11.5px; font-weight: 600; color: #565C68; padding-left: 4px; }
        .ai-chat-sinov.xato .ai-xb { box-shadow: 0 0 0 2px ${T.err}; }
        .ai-muhr { position: absolute; right: 6px; top: 0; padding: 2px 9px; border: 2px solid ${T.err}; border-radius: 6px; color: ${T.err}; background: rgba(255, 255, 255, 0.85); font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; transform: rotate(-4deg); animation: ai-muhr 0.4s ease both; }
        @keyframes ai-muhr { from { opacity: 0; transform: rotate(-4deg) scale(1.6); } to { opacity: 1; transform: rotate(-4deg) scale(1); } }
        .lesson-root p.ai-hisob-qator { font-size: 13.5px; font-weight: 600; color: ${T.ink2}; line-height: 1.45; text-align: center; max-width: 320px; margin: 0 auto; }
        .ai-savat-ikon { display: inline-block; width: 18px; height: 16px; border-radius: 0 0 6px 6px; border: 2.5px solid currentColor; border-top-width: 3px; position: relative; flex-shrink: 0; }
        .ai-savat-ikon::before { content: ''; position: absolute; left: 2px; right: 2px; top: -9px; height: 8px; border: 2.5px solid currentColor; border-bottom: 0; border-radius: 8px 8px 0 0; }
        .ai-savat-ikon.s { color: ${OLAM.spam}; } .ai-savat-ikon.o { color: ${OLAM.oddiy}; }
        .ai-savatlar { display: flex; flex-direction: column; gap: 10px; }
        .lesson-root p.ai-bosqich-yorliq { padding: 9px 12px; border-radius: 10px; background: ${T.accentSoft}; font-size: 14px; font-weight: 700; color: ${T.ink}; line-height: 1.4; }
        .ai-savat-juft { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ai-savat { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 16px; border: 2px solid; min-width: 0; }
        .ai-savat.s { border-color: rgba(217, 67, 47, 0.35); background: linear-gradient(180deg, ${OLAM.spamFon}, ${T.paper} 70%); }
        .ai-savat.o { border-color: rgba(31, 138, 112, 0.35); background: linear-gradient(180deg, ${OLAM.oddiyFon}, ${T.paper} 70%); }
        .ai-savat-bosh { display: flex; align-items: center; gap: 8px; padding-top: 8px; }
        .ai-savat-bosh b { font-size: 15px; font-weight: 800; color: ${T.ink}; }
        .ai-savat-bosh small { margin-left: auto; font-size: 12px; font-weight: 700; color: ${T.ink2}; }
        .ai-savat-ichi { display: flex; flex-direction: column; gap: 5px; min-height: 60px; }
        .ai-savat-bosh-joy { padding: 16px 8px; border: 1.5px dashed ${T.line}; border-radius: 10px; text-align: center; font-size: 12.5px; color: ${T.ink2}; }
        .ai-savat-sozlar { display: flex; flex-direction: column; gap: 5px; }
        .ai-savat-sozlar > span { font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.ink2}; }
        .ai-savat-sozlar > div { display: flex; flex-wrap: wrap; gap: 4px; }
        .ai-savat-sozlar i { font-style: normal; font-size: 11.5px; font-weight: 700; padding: 2px 6px; border-radius: 6px; background: ${T.paper}; border: 1px solid ${T.line}; color: ${T.ink}; animation: ai-tushdi 0.3s ease both; }
        .ai-savat-sozlar em { font-size: 12px; color: ${T.ink2}; }
        .lesson-root p.ai-tugadi-qator { font-size: 14px; font-weight: 800; color: ${T.ink}; }
        /* Savol rasmi */
        .ai-savol { display: flex; align-items: center; justify-content: space-between; gap: 18px; }
        .ai-savol-p { position: relative; flex-shrink: 0; width: 200px; display: flex; flex-direction: column; gap: 6px; padding: 10px; border-radius: 14px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .ai-savol-kadr { display: flex; align-items: center; justify-content: center; height: 76px; border-radius: 10px; background: radial-gradient(circle at 50% 40%, ${OLAM.qoraChet}, ${OLAM.qora} 75%); }
        .ai-savol-kadr .ai-belgi { width: 58px; height: 58px; }
        .lesson-root .ai-savol-p ul { list-style: none; display: flex; flex-direction: column; gap: 4px; }
        .ai-savol-p li { display: grid; grid-template-columns: 56px 1fr 34px; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: ${T.ink2}; }
        .ai-savol-p li i { height: 7px; border-radius: 4px; background: ${T.line}; overflow: hidden; }
        .ai-savol-p li i b { display: block; height: 100%; background: ${T.ink2}; }
        .ai-savol-p li.eng { color: ${T.ink}; } .ai-savol-p li.eng i b { background: ${T.accent}; }
        .ai-savol-p li em { font-style: normal; text-align: right; font-family: 'JetBrains Mono', monospace; }
        .ai-savol-p small { position: absolute; top: 14px; right: 14px; font-size: 10px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #FFFFFF; background: rgba(255, 255, 255, 0.16); padding: 2px 6px; border-radius: 6px; }
        /* Aldash sinovlari */
        .ai-sinov-karta { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border-radius: 16px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .ai-sinov-tepa { display: flex; align-items: center; gap: 12px; }
        .ai-sinov-tepa b { font-size: 16px; font-weight: 800; color: ${T.ink}; }
        .lesson-root .ai-sinov-tepa p { font-size: 14px; color: ${T.ink2}; line-height: 1.4; margin-top: 2px; }
        .ai-sinov-sahna { position: relative; flex-shrink: 0; width: 96px; height: 64px; border-radius: 10px; overflow: hidden; background: radial-gradient(circle at 50% 40%, ${OLAM.qoraChet}, ${OLAM.qora} 75%); }
        .ai-sinov-sahna.chiziq, .ai-sinov-sahna.doira, .ai-sinov-sahna.kichik, .ai-sinov-sahna.kvadrat { background: ${OLAM.varaq}; border: 2px solid ${OLAM.qora}; }
        .ai-sinov-sahna svg { width: 100%; height: 100%; }
        .ai-ss-kadr { position: absolute; inset: 6px; border: 1.5px dashed rgba(255, 255, 255, 0.4); border-radius: 6px; }
        .ai-ss-qol { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }
        .ai-ss-qol .ai-belgi { width: 48px; height: 48px; }
        .ai-ss-qol.chet { left: 96%; } .ai-ss-qol.oyna { transform: translate(-50%, -50%) scaleX(-1); } .ai-ss-qol.uzoq .ai-belgi { width: 20px; height: 20px; }
        .ai-savol-y { font-size: 14px; font-weight: 800; color: ${T.ink}; }
        .ai-sinov-jami { font-size: 16px; color: ${T.ink}; }
        .lesson-root .ai-sinov-karta > p { font-size: 14px; color: ${T.ink2}; line-height: 1.45; }
        .ai-jadval { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 13.5px; background: ${T.paper}; border: 1px solid ${T.line}; border-radius: 12px; overflow: hidden; }
        .ai-jadval th { text-align: left; padding: 7px 10px; font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.ink2}; background: ${T.bg}; }
        .ai-jadval td { padding: 7px 10px; border-top: 1px solid ${T.line}; color: ${T.ink}; font-weight: 600; }
        .ai-jadval tr.ok td:last-child { color: ${T.ok}; font-weight: 800; } .ai-jadval tr.err td:last-child { color: ${T.err}; font-weight: 800; }
        /* O'yin */
        .ai-oyin-tepa { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
        .ai-tablo { display: inline-flex; align-items: center; gap: 14px; padding: 10px 18px; border-radius: 14px; background: linear-gradient(180deg, #1A1E26, ${OLAM.tablo}); box-shadow: 0 14px 26px -16px rgba(0, 0, 0, 0.8), inset 0 0 0 2px #2A303B; }
        .ai-tablo-t { display: flex; align-items: center; gap: 10px; }
        .ai-tablo-t b { font: 800 34px 'JetBrains Mono', monospace; color: ${OLAM.tabloRaqam}; text-shadow: 0 0 12px rgba(255, 201, 60, 0.45); min-width: 24px; text-align: center; }
        .ai-tablo-n { font-size: 11px; font-weight: 800; letter-spacing: 0.1em; color: #C9CED8; }
        .ai-tablo-orta { font: 800 28px 'JetBrains Mono', monospace; color: #5C6370; }
        .ai-chiroqlar { display: grid; grid-template-columns: repeat(5, 9px); gap: 3px; }
        .ai-chiroqlar i { width: 9px; height: 9px; border-radius: 50%; background: ${OLAM.chiroqOch}; }
        .ai-chiroqlar i.on { background: ${OLAM.chiroq}; box-shadow: 0 0 8px rgba(255, 201, 60, 0.8); }
        .ai-oyin-amal { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; margin-left: auto; }
        .ai-tablo-son { animation: ai-son 0.45s ease; }
        @keyframes ai-son { 0% { transform: scale(1.6); } 100% { transform: scale(1); } }
        .ai-tarix { display: flex; gap: 5px; list-style: none; margin: 0; padding: 0; }
        .ai-tarix li { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 8px; font: 800 12px 'JetBrains Mono', monospace; color: #FFFFFF; background: #9AA1AD; }
        .ai-tarix li.siz { background: ${T.ok}; }
        .ai-tarix li.komp { background: ${T.err}; }
        .ai-oyin { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 18px; }
        .ai-oyin-ong { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
        .ai-oyin-qarshi { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px; }
        .ai-oyin-siz { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .ai-oyin-yorliq { font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${T.ink2}; text-align: center; }
        .ai-oyin-orta { display: flex; align-items: center; justify-content: center; min-height: 150px; }
        .ai-vs { display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 50%; background: ${T.ink}; color: #FFFFFF; font-weight: 800; font-size: 16px; }
        .ai-sanoq-soz { font: 800 34px 'Manrope', sans-serif; color: ${T.ink}; text-align: center; line-height: 1.05; animation: ai-soz 0.5s cubic-bezier(.2,1.4,.4,1); }
        .ai-sanoq-soz.oxirgi { font-size: 26px; color: ${T.accent}; }
        @keyframes ai-soz { 0% { transform: scale(0.4); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        .ai-oyin.sanoqda .ai-kam-ekran { box-shadow: inset 0 0 0 4px ${T.accent}; }
        .ai-komp { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .ai-komp-karta { display: flex; align-items: center; justify-content: center; width: 138px; height: 156px; border-radius: 18px; background: repeating-linear-gradient(45deg, #2C3B66 0 12px, #26345C 12px 24px); border: 4px solid #FFFFFF; box-shadow: 0 16px 30px -18px rgba(${T.shadowBase}, 0.8); }
        .ai-komp.kutmoqda .ai-komp-karta { animation: ai-silkin 0.5s ease-in-out infinite; }
        @keyframes ai-silkin { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-4deg); } 75% { transform: rotate(4deg); } }
        .ai-komp.ochiq .ai-komp-karta { background: ${T.paper}; animation: ai-ochildi 0.45s ease; }
        .ai-komp-karta .ai-belgi { width: 104px; height: 104px; }
        .ai-komp-q { font: 800 56px 'Manrope', sans-serif; color: rgba(255, 255, 255, 0.85); }
        .ai-komp-nomi { font-size: 16px; color: ${T.ink}; min-height: 22px; }
        .ai-raund { display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 16px; border: 2px solid; animation: ai-raund 0.4s ease; }
        @keyframes ai-raund { 0% { transform: translateY(8px); opacity: 0; } 100% { transform: none; opacity: 1; } }
        .ai-raund.siz { background: #E6F5EC; border-color: ${T.ok}; }
        .ai-raund.komp { background: #FDECEA; border-color: #D8452F; }
        .ai-raund.durang, .ai-raund.qayta { background: ${T.paper}; border-color: ${T.line}; }
        .ai-raund.qayta { border-color: #E8A13A; background: #FFF6E6; }
        .ai-raund-kadr { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 3px; flex: none; }
        .ai-raund-kadr img { width: 72px; height: 72px; border-radius: 12px; object-fit: cover; border: 2px solid #FFFFFF; box-shadow: 0 4px 12px -6px rgba(0, 0, 0, 0.5); }
        .ai-raund-kadr figcaption { font-size: 10.5px; font-weight: 800; color: ${T.ink2}; }
        .ai-raund-belgi { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: none; }
        .ai-raund-belgi .ai-belgi { width: 56px; height: 56px; }
        .ai-raund-belgi small { font-size: 11.5px; font-weight: 800; color: ${T.ink2}; white-space: nowrap; }
        .ai-raund-m { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .ai-raund-m b { font: 800 22px 'Manrope', sans-serif; color: ${T.ink}; }
        .ai-raund.siz .ai-raund-m b { color: #1F7A45; }
        .ai-raund.komp .ai-raund-m b { color: #B3321D; }
        .ai-raund-m span { font-size: 14px; font-weight: 600; color: ${T.ink2}; }
        .lesson-root p.ai-qoida { font-size: 13px; font-weight: 700; color: ${T.ink2}; text-align: center; }
        .ai-oyin-yakun { display: flex; align-items: center; justify-content: space-between; gap: 12px 16px; flex-wrap: wrap; padding: 14px 18px; border-radius: 16px; background: ${OLAM.tablo}; color: #FFFFFF; }
        .ai-oyin-yakun.yutdi { background: linear-gradient(120deg, ${OLAM.tablo}, #3A2C0C); }
        .ai-oyin-yakun-m { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .ai-oyin-yakun-m b { font-size: 20px; color: ${OLAM.tabloRaqam}; }
        .ai-oyin-yakun-m span { font-size: 13.5px; color: #C9CED8; }
        .ai-oyin-yakun-t { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .ai-doska-blok { display: flex; flex-direction: column; gap: 8px; }
        .lesson-root p.ai-doska-yo { font-size: 14px; font-weight: 600; color: ${T.ink2}; }
        /* IT olami */
        .ai-ish-karta { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border-radius: 16px; background: ${T.paper}; border: 1px solid ${T.line}; }
        .ai-ish-matn { font-size: 18px; font-weight: 800; color: ${T.ink}; line-height: 1.35; }
        .ai-tel-joy { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .ai-tel-uy { max-width: 250px; }
        .ai-tel-uy .ai-tel-ekran { height: 424px; min-height: 0; background: linear-gradient(160deg, #3B5BDB, #7048E8 55%, #9C36B5); }
        .ai-uy { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 26px 16px 12px; }
        .ai-uy-tor { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px 10px; }
        .ai-ilova { display: flex; flex-direction: column; align-items: center; gap: 6px; border: 0; background: transparent; cursor: pointer; padding: 0; font: inherit; }
        .ai-ilova:disabled { cursor: default; }
        .ai-ilova-i { display: flex; align-items: center; justify-content: center; width: 54px; height: 54px; border-radius: 15px; box-shadow: 0 6px 12px -6px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.25); transition: transform 0.15s; }
        .ai-ilova:hover:not(:disabled) .ai-ilova-i { transform: scale(1.07); }
        .ai-ilova-svg { width: 32px; height: 32px; }
        .ai-ilova-n { font-size: 11px; font-weight: 700; color: #FFFFFF; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4); text-align: center; line-height: 1.2; }
        .ai-ilova.chayqal .ai-ilova-i { animation: rz-shake 0.4s ease; }
        .ai-uy-chiziq { align-self: center; width: 110px; height: 5px; border-radius: 3px; background: rgba(255, 255, 255, 0.8); }
        .ai-ilova-ochiq { flex: 1; display: flex; animation: ai-ilova-och 0.4s cubic-bezier(.2, .9, .3, 1.1) both; }
        @keyframes ai-ilova-och { from { opacity: 0; transform: scale(0.3); } to { opacity: 1; transform: none; } }
        .lesson-root p.ai-namuna-izoh { font-size: 12.5px; font-weight: 600; color: ${T.ink2}; text-align: center; }
        .ai-is { flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px; background: #FFFFFF; color: #111; }
        .ai-is-bosh { font-size: 18px; font-weight: 800; }
        .ai-is.qulf { align-items: center; justify-content: center; background: linear-gradient(180deg, #102A43, #1B4965); color: #FFFFFF; }
        .ai-is-soat { font-size: 46px; font-weight: 300; }
        .ai-is-yuz { width: 86px; height: 86px; border-radius: 22px; display: flex; align-items: center; justify-content: center; background: rgba(31, 157, 87, 0.25); animation: ai-yuz 1.4s ease both; }
        .ai-is-yuz .ai-ilova-svg { width: 60px; height: 60px; }
        @keyframes ai-yuz { 0% { background: rgba(255, 255, 255, 0.1); } 60%, 100% { background: rgba(31, 157, 87, 0.55); } }
        .ai-is-qulf { width: 26px; height: 26px; }
        .ai-is-ochildi { font-weight: 800; color: #7CE3A6; }
        .ai-is-papka { display: flex; gap: 6px; }
        .ai-is-papka span { padding: 4px 10px; border-radius: 14px; background: #F1F3F5; font-size: 12px; font-weight: 700; }
        .ai-is-papka span.on { background: #FFE8CC; color: #D9480F; }
        .lesson-root .ai-is-xatlar { list-style: none; display: flex; flex-direction: column; gap: 6px; }
        .ai-is-xatlar li { display: flex; flex-direction: column; gap: 1px; padding: 8px; border-radius: 10px; background: #F8F9FA; font-size: 12px; }
        .ai-is-xatlar li b { font-size: 12.5px; }
        .ai-is-xatlar li.ketadi { animation: ai-spamga 1.8s ease 0.6s forwards; background: #FFF0F0; }
        @keyframes ai-spamga { 60% { transform: translateX(0); opacity: 1; } 100% { transform: translate(40%, -150%) scale(0.4); opacity: 0; } }
        .ai-is.klav { background: ${OLAM.chat}; padding: 0; justify-content: flex-end; }
        .ai-is-chat { flex: 1; padding: 12px; }
        .ai-is-p { display: inline-block; padding: 7px 11px; border-radius: 4px 14px 14px 14px; background: #FFFFFF; font-size: 13px; }
        .ai-is-input { margin: 0 8px 6px; padding: 8px 12px; border-radius: 18px; background: #FFFFFF; font-size: 13px; }
        .ai-is-input i { display: inline-block; width: 2px; height: 14px; margin-left: 2px; vertical-align: -2px; background: #2F80ED; animation: ai-miltillash 1s infinite; }
        .ai-is-taklif { display: grid; grid-template-columns: 1fr 1fr 1fr; background: #D3D7DE; padding: 7px 4px; font-size: 12px; text-align: center; }
        .ai-is-taklif b { border-left: 1px solid #B8BDC6; border-right: 1px solid #B8BDC6; }
        .ai-is-tugmalar { display: flex; flex-direction: column; gap: 5px; padding: 6px 3px 10px; background: #D3D7DE; }
        .ai-is-tugmalar div { display: flex; justify-content: center; gap: 3px; }
        .ai-is-tugmalar i { width: 18px; height: 26px; border-radius: 4px; background: #FFFFFF; box-shadow: 0 1px 0 #8E949E; font-style: normal; font-size: 11px; display: flex; align-items: center; justify-content: center; }
        .ai-is.tarj { padding: 0; background: #2B3A2F; }
        .ai-is-devor { flex: 1; display: flex; align-items: center; justify-content: center; background: repeating-linear-gradient(0deg, #6B5B4D 0 18px, #5E4F42 18px 20px); }
        .ai-is-belgi { position: relative; padding: 14px 18px; border-radius: 8px; background: #1F8A4C; border: 3px solid #FFFFFF; color: #FFFFFF; font-weight: 800; font-size: 26px; letter-spacing: 0.08em; }
        .ai-is-belgi .tarjima { position: absolute; inset: -3px; display: flex; align-items: center; justify-content: center; border-radius: 8px; background: #1F8A4C; border: 3px solid #FFD43B; font-size: 19px; animation: ai-tarjima 1.6s ease 0.6s both; }
        @keyframes ai-tarjima { from { opacity: 0; } to { opacity: 1; } }
        .ai-is-til { display: flex; justify-content: center; gap: 8px; padding: 10px; background: #FFFFFF; font-size: 12px; font-weight: 700; }
        .ai-is-til i { font-style: normal; color: #2F80ED; }
        .ai-is.kam { position: relative; padding: 0; background: #111; align-items: center; justify-content: center; }
        .ai-is-portret { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 2; padding: 3px 10px; border-radius: 12px; background: #FFD43B; color: #111; font-size: 11.5px; font-weight: 800; }
        .ai-is-fon { position: absolute; inset: 0; background: linear-gradient(180deg, #4C6EF5 0 35%, #2B8A3E 35%); filter: blur(5px); }
        .ai-is-fon i { position: absolute; bottom: 64%; width: 30%; height: 18%; background: #DEE2E6; }
        .ai-is-fon .t1 { left: 4%; } .ai-is-fon .t2 { left: 38%; height: 24%; } .ai-is-fon .t3 { left: 72%; }
        .ai-is-top { position: relative; z-index: 1; width: 96px; height: 96px; filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.45)); }
        .ai-is-tugma { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); width: 46px; height: 46px; border-radius: 50%; border: 4px solid #FFFFFF; background: rgba(255, 255, 255, 0.3); }
        .ai-ilova-ochiq { position: relative; }
        .ai-is-ai { position: absolute; left: 8px; right: 8px; bottom: 10px; z-index: 5; display: flex; align-items: center; gap: 7px; padding: 7px 10px; border-radius: 12px; background: rgba(14, 16, 22, 0.86); color: #FFFFFF; font-size: 12px; font-weight: 800; line-height: 1.3; box-shadow: 0 8px 18px -8px rgba(0, 0, 0, 0.6); animation: ai-is-ai 0.5s 0.35s both; }
        .ai-is-ai i { flex: none; width: 9px; height: 9px; border-radius: 50%; background: #3BD27A; box-shadow: 0 0 0 4px rgba(59, 210, 122, 0.25); animation: ai-miltillash 1.2s ease-in-out infinite; }
        @keyframes ai-is-ai { from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; } }
        .ai-is.rasmli { padding: 0; position: relative; overflow: hidden; }
        .ai-is-foto { position: absolute; inset: 0; overflow: hidden; }
        .ai-is-foto img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .ai-is-foto.portret img { object-position: 50% 8%; }
        .ai-is-foto.portret .fon { animation: ai-xira 1.4s 0.3s ease forwards; }
        .ai-is-foto.portret .asosiy { -webkit-mask-image: radial-gradient(ellipse 32% 46% at 50% 46%, #000 62%, transparent 78%); mask-image: radial-gradient(ellipse 32% 46% at 50% 46%, #000 62%, transparent 78%); }
        @keyframes ai-xira { from { filter: blur(0); transform: scale(1); } to { filter: blur(7px); transform: scale(1.06); } }
        .ai-is-ramka { position: absolute; left: 24%; right: 24%; top: 6%; bottom: 22%; border: 2.5px solid #FFD43B; border-radius: 14px; opacity: 0; animation: ai-ramka 0.5s 0.2s ease forwards; }
        @keyframes ai-ramka { from { opacity: 0; transform: scale(1.15); } to { opacity: 1; transform: none; } }
        .ai-is.kam .ai-is-tugma { position: absolute; bottom: 52px; left: 50%; transform: translateX(-50%); z-index: 3; }
        .ai-is.qulf.rasmli .ai-is-soat { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 3; color: #FFFFFF; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6); }
        .ai-is-foto.yuz::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10, 20, 35, 0.35), transparent 30%, transparent 60%, rgba(10, 20, 35, 0.6)); }
        .ai-is-skan { position: absolute; left: 18%; right: 18%; top: 16%; bottom: 30%; z-index: 2; border-radius: 22px; box-shadow: 0 0 0 3px rgba(124, 227, 166, 0.95); overflow: hidden; }
        .ai-is-skan i { position: absolute; left: 0; right: 0; height: 3px; background: #7CE3A6; box-shadow: 0 0 12px #7CE3A6; animation: ai-skan 1.1s ease-in-out 2; top: 0; }
        @keyframes ai-skan { 0% { top: 0; } 50% { top: calc(100% - 3px); } 100% { top: 0; } }
        .ai-is.qulf.rasmli .ai-is-ochildi { position: absolute; bottom: 58px; left: 50%; transform: translateX(-50%); z-index: 3; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 14px; background: #1F9D57; color: #FFFFFF; opacity: 0; animation: ai-ramka 0.4s 2.1s ease forwards; }
        .ai-is-ochildi svg { width: 16px; height: 16px; }
        .ai-is-mavzu { align-self: flex-start; font-size: 11px; font-weight: 800; padding: 3px 9px; border-radius: 10px; background: #FFF0EC; color: #C2361B; }
        .ai-is-muqova img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .ai-topilgan { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; list-style: none; margin: 0; padding: 0; max-width: 300px; }
        .ai-topilgan li { display: grid; place-items: center; aspect-ratio: 1; border-radius: 12px; border: 2px dashed ${T.line}; }
        .ai-topilgan li.bor { border: 0; animation: ai-ramka 0.35s ease; }
        .ai-topilgan .ai-ilova-i { width: 100%; height: 100%; border-radius: 12px; display: grid; place-items: center; }
        .ai-topilgan .ai-ilova-svg { width: 62%; height: 62%; }
        .ai-topilgan-bosh { font: 800 12px 'JetBrains Mono', monospace; color: ${T.ink2}; }
        .ai-is-vk { display: flex; flex-direction: column; gap: 4px; font-size: 12px; font-weight: 700; }
        .ai-is-muqova { position: relative; display: block; height: 62px; border-radius: 10px; background: linear-gradient(180deg, #74C0FC 0 30%, #37B24D 30%); overflow: hidden; }
        .ai-is-muqova b { position: absolute; right: 8px; bottom: 6px; width: 0; height: 0; border-left: 12px solid #FFFFFF; border-top: 8px solid transparent; border-bottom: 8px solid transparent; }
        .ai-maosh { display: flex; flex-direction: column; gap: 8px; }
        .lesson-root p.ai-maosh-kirish { font-size: 15px; font-weight: 700; color: ${T.ink}; }
        /* Viktorina */
        .ai-yakun-cta { display: flex; flex-direction: column; gap: 10px; }
        .ai-yakun-cta-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
        .ai-viktorina-nat { font-size: 15px; font-weight: 800; color: ${T.ok}; }
        .ai-viktorina-nat.bosh { color: ${T.ink2}; font-weight: 600; }
        /* Karta */
        .ai-reja-karta { display: flex; justify-content: center; }
        .ai-reja-karta .ai-karta { max-width: 340px; }
        .ai-karta { position: relative; width: 100%; max-width: 360px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; padding: 20px 20px 16px; border-radius: 26px; background: linear-gradient(150deg, ${OLAM.kartaFon2}, ${OLAM.kartaFon}); color: #FFFFFF; box-shadow: 0 26px 40px -24px rgba(22, 35, 63, 0.9), inset 0 0 0 3px ${OLAM.kartaChet}; }
        .ai-karta-namuna { position: absolute; top: 14px; right: 14px; padding: 3px 9px; border-radius: 8px; background: rgba(255, 255, 255, 0.18); font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; }
        .ai-karta-bosh { display: flex; align-items: center; gap: 10px; }
        .ai-karta-bosh b { display: block; font-size: 22px; font-weight: 800; }
        .ai-karta-ai { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 12px; background: rgba(255, 255, 255, 0.12); color: ${OLAM.kartaChet}; }
        .ai-karta-ai .ai-ai-belgi { width: 24px; height: 24px; }
        .ai-karta-nom { display: block; font-size: 15px; font-weight: 700; color: ${OLAM.kartaChet}; }
        .ai-karta-y { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255, 255, 255, 0.65); }
        .ai-karta-turlar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
        .ai-karta-tur { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 4px; border-radius: 12px; background: rgba(255, 255, 255, 0.08); text-align: center; }
        .ai-karta-b { display: flex; align-items: center; justify-content: center; width: 46px; height: 46px; border-radius: 50%; background: #FFFFFF; }
        .ai-karta-b .ai-belgi { width: 36px; height: 36px; }
        .ai-karta-tur b { font-size: 12.5px; font-weight: 800; line-height: 1.2; }
        .ai-karta-tur small { font-size: 11px; color: rgba(255, 255, 255, 0.7); }
        .lesson-root .ai-karta-q { list-style: none; display: flex; flex-direction: column; gap: 5px; }
        .ai-karta-q li { position: relative; padding-left: 14px; font-size: 13px; font-weight: 600; line-height: 1.35; }
        .ai-karta-q li::before { content: ''; position: absolute; left: 0; top: 6px; width: 6px; height: 6px; border-radius: 50%; background: ${OLAM.kartaChet}; }
        .ai-karta-pas { display: flex; flex-direction: column; gap: 1px; padding-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.18); }
        .ai-karta-pas b { font-size: 15px; font-weight: 800; }
        .ai-karta-pas span { font-size: 11.5px; color: rgba(255, 255, 255, 0.7); }
        .ai-karta-ekran { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 22px; align-items: start; }
        .ai-karta-joy { display: flex; flex-direction: column; gap: 8px; }
        .ai-karta-o.chaqnadi .ai-karta { animation: ai-karta-ch 0.6s ease; }
        @keyframes ai-karta-ch { 30% { box-shadow: 0 0 0 10px rgba(231, 198, 106, 0.6), inset 0 0 0 3px ${OLAM.kartaChet}; } }
        .ai-karta-amal .q-btn { align-self: flex-start; }
        .ai-maydon { display: flex; flex-direction: column; gap: 5px; }
        .ai-maydon > span { font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T.ink2}; }
        .ai-maydon input { min-height: 46px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid ${T.line}; background: ${T.paper}; font: 600 16px 'Manrope', sans-serif; color: ${T.ink}; }
        .ai-maydon input:focus { outline: none; border-color: ${T.accent}; box-shadow: 0 0 0 3px ${T.accentSoft}; }
        .ai-maydon small { font-size: 12.5px; color: ${T.ink2}; }
        .lesson-root p.ai-saqlandi { font-size: 15px; font-weight: 800; color: ${T.ok}; }
        .ai-qr-blok { display: flex; flex-direction: column; gap: 6px; }
        /* Telefon va tor ekran */
        @media (max-width: 860px) {
          .ai-savat-juft { grid-template-columns: 1fr 1fr; }
          .ai-karta-ekran { grid-template-columns: 1fr; }
          .ai-oyin { grid-template-columns: 1fr; justify-items: stretch; }
          .ai-oyin-siz { width: 100%; }
          .ai-tel-chat .ai-tel-ekran { height: 290px; }
          .ai-oyin-orta { min-height: 56px; }
          .ai-sanoq-soz { font-size: 28px; }
          .ai-raund { flex-wrap: wrap; }
          .ai-komp { flex-direction: row; }
          .ai-komp-karta { width: 110px; height: 124px; }
          .ai-komp-karta .ai-belgi { width: 76px; height: 76px; }
          .ai-savol { flex-direction: column; align-items: stretch; }
          .ai-savol-p { width: 100%; }
        }
        @media (max-width: 480px) {
          .ai-savat-juft { grid-template-columns: 1fr; }
          .ai-tur-rasmlar img:nth-child(-n+2) { display: none; }
          .ai-tablo { gap: 8px; padding: 8px 12px; }
          .ai-tablo-t b { font-size: 26px; }
          .ai-oyin-tepa { justify-content: center; }
          .ai-hisob { font-size: 72px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-kam-nuqta, .ai-yoz-btn.on .ai-yoz-nuqta, .ai-foiz-chiziq.titra i, .ai-hisob, .ai-kam-chaqnash, .ai-chat-kel, .ai-chat-sinov, .ai-muhr, .ai-tur-rasmlar img, .ai-savat-sozlar i,
          .ai-ilova-ochiq, .ai-is-ai, .ai-is-ai i, .ai-is-foto.portret .fon, .ai-is-ramka, .ai-is-skan i, .ai-is.qulf.rasmli .ai-is-ochildi, .ai-topilgan li.bor, .ai-is-yuz, .ai-is-xatlar li.ketadi, .ai-is-belgi .tarjima, .ai-komp.ochiq .ai-komp-karta, .ai-karta-o.chaqnadi .ai-karta, .ai-pufak, .ai-is-input i, .ai-model::before { animation: none !important; }
          .ai-is-ramka, .ai-is.qulf.rasmli .ai-is-ochildi, .ai-is-ai { opacity: 1 !important; }
          .ai-is-foto.portret .fon { filter: blur(7px); }
          .ai-chat-kel, .ai-tur-chiziq i, .ai-foiz-chiziq i, .ai-organ-chiziq > span i { transition: none !important; }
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
        .lp-step:hover:not(.on) { box-shadow: 0 8px 18px -7px rgba(${T.shadowBase},0.24); }
        .lp-step.on { background: ${T.okFon}; color: ${T.ok}; box-shadow: inset 0 0 0 1.5px ${T.ok}55; }
        .lp-step.on .lp-check { background: ${T.ok}; color: #fff; box-shadow: none; animation: lp-check-pop 0.34s cubic-bezier(.3,1.5,.5,1); }
        @keyframes lp-check-pop { 0% { transform: scale(0.7); } 45% { transform: scale(1.3); } 100% { transform: scale(1); } }
        @keyframes lp-done-pop { 0% { transform: scale(1); } 32% { transform: scale(1.05) translateY(-2px); } 60% { transform: scale(0.98); } 100% { transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { .lp-step.on .lp-check, .lp-done-btn.is-done { animation: none !important; } }
        .lp-mstats { background: ${T.accentSoft}; border-radius: 12px; padding: 13px 15px; display: flex; flex-direction: column; gap: 6px; }

        /* === 🃏 FLASHCARDS — qolipda: QKartochka (DE-204) === */

        /* === 🔤 KOD-ATAMA CHIP (fmtCode) === */
        .qcode { font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 0.92em; background: rgba(20,17,14,0.08); border-radius: 6px; padding: 1px 6px; white-space: nowrap; }

        /* === Konfetti (yakun bayrami) === */
        .confetti { position: fixed; inset: 0; pointer-events: none; z-index: 1200; overflow: hidden; }
        .confetti-bit { position: absolute; top: -24px; opacity: 0; will-change: transform, opacity; animation-name: confetti-fall; animation-timing-function: cubic-bezier(.25,.6,.45,1); animation-iteration-count: 1; animation-fill-mode: forwards; box-shadow: 0 2px 6px -2px rgba(${T.shadowBase},0.3); }
        @keyframes confetti-fall { 0% { transform: translateY(-24px) rotate(0deg); opacity: 0; } 8% { opacity: 1; } 55% { transform: translateY(48vh) translateX(22px) rotate(320deg); } 100% { transform: translateY(104vh) translateX(-12px) rotate(680deg); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .confetti { display: none; } }

        /* === 🏆 PODIUM / STATISTIKA SAHIFASI === */
        .pod-stage { display: flex; align-items: flex-end; justify-content: center; gap: clamp(10px,2vw,20px); padding-top: 8px; }
        .pod-medal { font-size: clamp(26px,4vw,38px); line-height: 1; }
        .pod-name { font-family: 'Manrope'; font-weight: 800; font-size: clamp(13px,1.8vw,16px); color: ${T.ink}; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pod-score { font-size: clamp(11px,1.4vw,12.5px); color: ${T.ink2}; }
        .pod-bar { width: 100%; border-radius: 10px 10px 0 0; background: linear-gradient(180deg, ${T.accent}, ${T.accent}BB); box-shadow: 0 8px 20px -8px rgba(${T.shadowBase},0.35); }
        .pod-1 .pod-bar { height: clamp(74px,11vw,120px); }
        .pod-2 .pod-bar { height: clamp(52px,8vw,86px); background: linear-gradient(180deg, ${T.ink2}, ${T.ink2}); }
        .pod-3 .pod-bar { height: clamp(38px,6vw,62px); background: linear-gradient(180deg, #C98A3D, #DDA55C); }
        .pod-col.me .pod-name { color: ${T.ok}; }
        .pod-my { margin: 0; text-align: center; font-family: 'Manrope'; font-size: 14px; color: ${T.ink2}; }
        .pod-my b { color: ${T.ok}; } /* 11.16: o'quvchining O'Z natijasi YASHIL (qizil faqat xato javob uchun) */
        .pod-list { display: flex; flex-direction: column; gap: 4px; max-height: 300px; overflow: auto; }
        .pod-row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; background: rgba(${T.shadowBase},0.04); }
        .pod-row.me { background: ${T.okFon}; outline: 1.5px solid ${T.ok}66; }
        .pod-rank { min-width: 22px; font-size: 12px; font-weight: 700; color: ${T.ink2}; }
        .pod-row-name { flex: 1; min-width: 0; font-family: 'Manrope'; font-weight: 700; font-size: 14px; color: ${T.ink}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pod-row-dots { display: flex; gap: 4px; }
        .pod-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(${T.shadowBase},0.15); }
        .pod-dot.ok { background: ${T.ok}; }
        .pod-dot.bad { background: ${T.accent}; }
        .pod-row-score { min-width: 34px; text-align: right; font-size: 12.5px; font-weight: 700; color: ${T.ink}; }
        .pod-row-time { min-width: 46px; text-align: right; font-size: 11.5px; color: ${T.ink2}; }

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
        .ns-cell.filled { border-style: solid; border-color: ${T.line}; }
        .ns-cust.ok { box-shadow: inset 0 0 0 1.5px ${T.ok}; } .ns-cust.ok .ns-cust-msg { color: ${T.ok}; }
        @keyframes ns-dots-pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes rz-shake { 0%,100% { transform: none; } 25% { transform: translateX(-4px); } 50% { transform: translateX(4px); } 75% { transform: translateX(-3px); } }
        .itm-card.on { box-shadow: inset 0 0 0 2px ${T.accent}, 0 8px 18px -8px rgba(255,79,40,0.3); }

        /* to'g'ri terilganda — qadamlar KETMA-KET tasdiqlanadi (yuqoridan pastga to'lqin) */
        /* SNAP — bo'lak slotga tushganda "qulflandi" hissi (fill-mode YO'Q — sudrash transform'i erkin qolsin) */

        /* tap-hint affordance — bosilmagan kartalar "meni bos" deb pulslaydi (11.7). Bosilgach pulsatsiya TO'XTAYDI = progress signali. */
        /* 11.15 — jonli badge xira, hover'da tiniq (proyektorda xalaqit bermaydi) */
        .live-badge { opacity: 0.4; transition: opacity 0.25s ease, box-shadow 0.25s ease; }
        .live-badge:hover, .live-badge:focus-within { opacity: 1; box-shadow: 0 8px 24px -6px rgba(58,53,48,0.32) !important; }
        @media (hover: none) { .live-badge { opacity: 0.62; } }

        /* ===== 🏙️ SHAHAR KONTENT KOMPONENTLARI (arxitektura darsi) ===== */
        .hook-ack { margin: 2px 0 0; font-family: 'Manrope'; font-weight: 500; font-size: clamp(13px,1.5vw,14.5px); color: ${T.ink2}; }
        @keyframes rev-in { from { opacity: 0; transform: translateY(-6px) scale(0.96); } to { opacity: 1; transform: none; } }
        .fl-node.done { opacity: 1; background: ${T.okFon}; box-shadow: inset 0 0 0 1.5px ${T.ok}; }
        .fl-node.on { opacity: 1; background: ${T.accentSoft}; box-shadow: inset 0 0 0 2px ${T.accent}, 0 6px 18px -4px rgba(255,79,40,0.45); transform: translateY(-3px); animation: fl-pulse 1.1s infinite ease-in-out; }
        @keyframes fl-pulse { 0%,100% { box-shadow: inset 0 0 0 2px ${T.accent}, 0 6px 16px -6px rgba(255,79,40,0.4); } 50% { box-shadow: inset 0 0 0 2px ${T.accent}, 0 8px 24px -2px rgba(255,79,40,0.65); } }
        @keyframes fl-move { from { left: -7px; opacity: 0; } 25% { opacity: 1; } to { left: calc(100% - 6px); opacity: 1; } }
        .cm-client.on { opacity: 1; box-shadow: inset 0 0 0 1.5px ${T.ok}, 0 5px 14px -6px rgba(31,122,77,0.26); }
        .agent-step.done { background: ${T.okFon}; }
        .agent-step.done .as-phase { color: ${T.ok}; }

        /* S21 — har og'ir animatsiyaga TINCH variant. */
        @media (prefers-reduced-motion: reduce) {
          .itm-card.tap-hint, .gchip.tap-hint, .btn-soft.tap-hint,
          .shake, .fl-node.on { animation: none !important; }
        }
        /* qaytarilgan keyframes (saralashdan keyin) */
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-step { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

      `}</style>
      <CoinCtx.Provider value={coin}>
      <AiCtx.Provider value={aiCtxVal}>
      <AchMissCtx.Provider value={achMissVal}>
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
      </AiCtx.Provider>
      </CoinCtx.Provider>
    </LangContext.Provider>
  );
}
