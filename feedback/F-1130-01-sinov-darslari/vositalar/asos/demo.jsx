// SinovAsos ko'rik sahifasi (F-1130-01): dars qobig'ining nusxasi (sarlavha qatori + CoinHamyon, Mentor, pastki navigatsiya) ichida umumiy komponentlar.
//   demo.html?k=hamyon | blok | tadbir | yol | maosh | doska | qr | yakun   &til=uz|ru
//   blok:   &b=0…3 (bo'lak) &toplam=hakaton|tadbir|bitiruv &v=<vazifalar>
//   tadbir: &toplam=… &hammasi=1
//   yol:    &faol=<indeks|id>
//   maosh:  &taxmin=<son> (saqlangan javob)
//   doska:  &kalit=<doska> &toldir=1 (namuna ism/natija)
//   qr:     &uzun=qisqa|orta|uzun
//   yakun:  &lid=sinov-01-ai-v1|sinov-02-oyin-v1|sinov-03-sayt-v1 &v=<vazifalar>
// Yig'ish: node build.mjs → demo.html (bitta fayl). Dars kodi emas — faqat ko'rik va sinov uchun.
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { QTugma, QChip, qolipRang, qolipCss } from '../../../../src/qolip/index.jsx';
import * as SA from '../../../../src/sinov/SinovAsos.jsx';
import MENTOR_IMG from '../mentor-avatar-160.png';

const { CoinHamyon, useCoin, CoddyCampBlok, Tadbirlar, KursYoli, MaoshTaxmin, SinfDoskasi, QrKarta, SinovYakun, havolaYasa, sinovAsosCss } = SA;
const T = { ...qolipRang('tex'), shadowBase: '58, 53, 48' };
const P = new URLSearchParams(location.search);
const til = P.get('til') === 'ru' ? 'ru' : 'uz';
const k = P.get('k') || 'menu';
const LID = P.get('lid') || 'sinov-02-oyin-v1';
window.SA = SA;
const tr = (o) => o[til] ?? o.uz;

// Namuna doska (surat uchun): ism va natija
if (k === 'doska' && P.get('toldir') === '1') {
  try {
    localStorage.setItem('ccSinovDoska:' + LID + ':' + (P.get('kalit') || 'doska'), JSON.stringify([
      { ism: 'Jasur', natija: '12/12' }, { ism: 'Madina', natija: '11/12' }, { ism: 'Sardorbek', natija: '10/12' },
    ]));
  } catch (e) { /* saqlash yopiq */ }
}

const Mentor = ({ children }) => (
  <div className="mentor">
    <div className="mentor-ava" aria-hidden="true"><img src={MENTOR_IMG} alt="" /></div>
    <div className="mentor-col"><span className="mentor-name">Mentor</span><div className="mentor-msg body">{children}</div></div>
  </div>
);
function Qobiq({ n, eyebrow, sarlavha, mentor, children, soni }) {
  const coin = useCoin(LID);
  return (
    <div className="lesson-root">
      <div className="stage">
        <div className="stage-header">
          <div className="progress-track"><div className="progress-bar" style={{ width: `${(n / 15) * 100}%` }} /></div>
          <div className="chrome">
            <div className="chrome-left eyebrow"><span className="dot" /><span>{eyebrow}</span></div>
            <div className="chrome-right"><CoinHamyon soni={soni ?? coin.soni} til={til} /><span className="mono small" style={{ color: T.ink2 }}>{String(n).padStart(2, '0')} / 15</span></div>
          </div>
        </div>
        <div className="stage-content">
          <div className="screen q-ekran">
            <div className="head"><h2 className="title h-title">{sarlavha}</h2></div>
            {mentor && <Mentor>{mentor}</Mentor>}
            {children}
          </div>
        </div>
        <div className="stage-nav">
          <button className="btn-ghost" type="button">{tr({ uz: 'Orqaga', ru: 'Назад' })}</button>
          <button className="btn-white-accent" type="button">{tr({ uz: 'Davom etish', ru: 'Далее' })}</button>
        </div>
      </div>
    </div>
  );
}

// ---------- CoinHamyon + useCoin ----------
function HamyonSahifa() {
  const c = useCoin(LID);
  const [oxirgi, setOxirgi] = useState(null);
  const vaz = ['s2-saralash', 's4-ishora', 's5-savol'];
  return (
    <Qobiq n={4} eyebrow="Coin" sarlavha={tr({ uz: 'Vazifa bajarilsa, hamyonga coin tushadi', ru: 'За задание в кошелёк падает коин' })} soni={c.soni}
      mentor={tr({ uz: "Har vazifa bir marta sanaladi. Tugmani ikki marta bosib ko'ring.", ru: 'Каждое задание считается один раз. Нажмите кнопку дважды.' })}>
      <div className="q-karta" style={{ maxWidth: 560 }}>
        <span className="q-yorliq">useCoin('{LID}')</span>
        <div className="q-variantlar" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {vaz.map((id) => <QChip key={id} id={'vaz-' + id} holat={c.bormi(id) ? 'ok' : undefined} onClick={() => setOxirgi(c.qosh(id))}>{id}</QChip>)}
        </div>
        <span className="q-izoh" id="coin-holat">soni: {c.soni} · oxirgi qosh: {String(oxirgi)} · {c.vazifalar.join(', ')}</span>
        <QTugma ikkinchi id="coin-toza" onClick={() => c.tozala()}>tozala()</QTugma>
      </div>
      <div className="q-karta" style={{ maxWidth: 560 }}>
        <span className="q-yorliq">CoinHamyon ixcham · 0 · 1 · 2 · 5 · 21</span>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <CoinHamyon soni={0} til={til} /><CoinHamyon soni={1} til={til} /><CoinHamyon soni={2} til={til} /><CoinHamyon soni={5} til={til} /><CoinHamyon soni={21} til={til} /><CoinHamyon soni={3} til={til} ixcham />
        </div>
      </div>
    </Qobiq>
  );
}

// ---------- CoddyCampBlok ----------
const BLOK_SAR = {
  hakaton: { uz: "CoddyCamp: ustoz, darslar, sovg'alar va hakaton", ru: 'CoddyCamp: преподаватель, уроки, подарки и хакатон' },
  tadbir: { uz: "CoddyCamp: ustoz, darslar, sovg'alar va tadbirlar", ru: 'CoddyCamp: преподаватель, уроки, подарки и мероприятия' },
  bitiruv: { uz: "CoddyCamp: ustoz, darslar, sovg'alar va bitiruv", ru: 'CoddyCamp: преподаватель, уроки, подарки и выпускной' },
};
function BlokSahifa() {
  const toplam = P.get('toplam') || 'hakaton';
  const [tugadi, setTugadi] = useState(0);
  return (
    <Qobiq n={9} eyebrow="CoddyCamp" sarlavha={tr(BLOK_SAR[toplam] || BLOK_SAR.hakaton)} soni={Number(P.get('v') || 6)}
      mentor={tr({ uz: "To'rtala bo'limni bosib ko'ring — ustoz har biri haqida gapirib beradi.", ru: 'Откройте все четыре раздела — преподаватель расскажет о каждом.' })}>
      <CoddyCampBlok til={til} toplam={toplam} vazifalar={Number(P.get('v') || 6)} boshlash={Number(P.get('b') || 0)} onTugadi={() => { setTugadi((x) => x + 1); window.__blokTugadi = (window.__blokTugadi || 0) + 1; }} />
      {tugadi > 0 && <span className="q-izoh" id="blok-holat">onTugadi: {tugadi}</span>}
    </Qobiq>
  );
}

function TadbirSahifa() {
  return (
    <Qobiq n={10} eyebrow={tr({ uz: 'Hakaton va tadbirlar', ru: 'Хакатон и мероприятия' })} sarlavha={tr({ uz: "Darsdan tashqari: hakaton, musobaqa, bitiruv", ru: 'После уроков: хакатон, соревнования, выпускной' })}
      mentor={tr({ uz: "Chapdagi yozuvni bosing — suratlar almashadi. Suratni bosib kattalashtiring.", ru: 'Нажмите на подпись слева — фото сменятся. Нажмите на фото, чтобы увеличить.' })}>
      <Tadbirlar til={til} toplam={P.get('toplam') || 'hakaton'} hammasi={P.get('hammasi') === '1'} />
    </Qobiq>
  );
}

function YolSahifa() {
  const f = P.get('faol');
  const faol = f == null ? 0 : /^\d+$/.test(f) ? Number(f) : f;
  return (
    <Qobiq n={11} eyebrow={tr({ uz: "Kurs yo'li", ru: 'Путь курса' })} sarlavha={tr({ uz: "Bugungi darsdan bitiruvgacha yo'l", ru: 'Путь от сегодняшнего урока до выпуска' })}
      mentor={tr({ uz: "Bekatlarni bosing: har birida nima yasashingizni ko'rasiz.", ru: 'Нажимайте на остановки: увидите, что сделаете на каждой.' })}>
      <KursYoli til={til} faol={faol} onTanla={(i, id) => { window.__yol = [i, id]; }} />
    </Qobiq>
  );
}

function MaoshSahifa() {
  const t = P.get('taxmin');
  const [nat, setNat] = useState(null);
  return (
    <Qobiq n={10} eyebrow={tr({ uz: 'IT olami', ru: 'Мир IT' })} sarlavha={tr({ uz: 'Dasturchi qancha topadi?', ru: 'Сколько зарабатывает разработчик?' })}
      mentor={tr({ uz: "Avval o'zingiz taxmin qilib ko'ring, keyin tekshiring.", ru: 'Сначала оцените сами, потом проверьте.' })}>
      <MaoshTaxmin til={til} taxmin={t != null ? Number(t) : null} onTugadi={(r) => { setNat(r); window.__maosh = r; }} />
      {nat && <span className="q-izoh" id="maosh-holat">onTugadi: {JSON.stringify(nat)}</span>}
    </Qobiq>
  );
}

function DoskaSahifa() {
  return (
    <Qobiq n={12} eyebrow={tr({ uz: 'Viktorina', ru: 'Викторина' })} sarlavha={tr({ uz: 'Sinf doskasi: eng yaxshi uch natija', ru: 'Доска класса: три лучших результата' })}
      mentor={tr({ uz: "Natijangizni ustozga ayting — u eng yaxshi uchtasini doskaga yozadi.", ru: 'Скажите результат преподавателю — он запишет три лучших на доску.' })}>
      <SinfDoskasi til={til} lessonId={LID} kalit={P.get('kalit') || 'doska'} natijaOrin={{ uz: 'Ball', ru: 'Баллы' }} />
    </Qobiq>
  );
}

// QR: uch xil uzunlik (o'yin sozlamalari / sayt matni bilan)
// qisqa ≈ 110 · orta ≈ 300 · uzun ≈ 590 (chegaraga yaqin) · juda ≈ 650 (ogohlantirish, QR sig'adi) · sigmaydi ≈ 770 (QR'ga sig'maydi)
const SINF = { sar: "Sinfimiz: 8-«B» sinf o'quvchilari sayti", kim: "Ota-onalar, o'qituvchilar va maktabdagi do'stlarimiz uchun kichik sahifa", rang: '#5B3DE6', tugma: "Yangiliklarni ko'rish", rasm: 3, bolimlar: ['Yangiliklar', 'Rasmlar', 'Tadbirlar', 'Aloqa'] };
const SINF_MATN = "Biz har juma futbol o'ynaymiz, shanba kuni esa IT to'garagiga boramiz. Bu yerda sinfimiz yangiliklari va rasmlari bo'ladi. Мы любим футбол!";
export const QR_DATA = {
  qisqa: ['oyin.html', { n: 'Olma ovchisi', r: '#FF4F28', t: 6, s: 24, q: 10 }],
  orta: ['sayt.html', { sar: "Chilonzor «Yulduz» futbol jamoasi", kim: "Maktabimiz o'quvchilari uchun", rang: '#1F7A4D', tugma: "Jamoaga qo'shilish", rasm: 2, ru: 'Команда «Звезда»', mavzu: 'futbol' }],
  uzun: ['sayt.html', { ...SINF, matn: SINF_MATN }],
  juda: ['sayt.html', { ...SINF, matn: SINF_MATN + " Kelgusi tadbirlar ro'yxati ham shu yerda." }],
  sigmaydi: ['sayt.html', { ...SINF, matn: SINF_MATN + " Kelgusi tadbirlar ro'yxati ham shu yerda. Har oy eng faol o'quvchini tanlaymiz va uning rasmini shu sahifaga qo'yamiz. Bizga yozing!" }],
};
window.__QR_DATA = QR_DATA;
function QrSahifa() {
  const u = P.get('uzun') || 'orta';
  const [sahifa, data] = QR_DATA[u] || QR_DATA.orta;
  const h = havolaYasa(sahifa, data);
  window.__havola = h;
  return (
    <Qobiq n={13} eyebrow={tr({ uz: "O'yinim telefonda", ru: 'Моя игра на телефоне' })} sarlavha={tr({ uz: "O'yiningizni telefonda oching", ru: 'Откройте игру на телефоне' })}
      mentor={tr({ uz: "QR kodni telefoningiz bilan oching va uyda ota-onangizga ko'rsating.", ru: 'Откройте QR-код телефоном и покажите дома родителям.' })}>
      <QrKarta havola={h} til={til} />
      <span className="q-izoh" id="qr-holat">{h.uzunlik} belgi · qr: {String(h.qr)} · ogohlantirish: {h.ogohlantirish ? 'bor' : "yo'q"}</span>
    </Qobiq>
  );
}

const BUGUN = {
  'sinov-01-ai-v1': [{ uz: "AI'ga tosh, qaychi va qog'ozni tanishni o'rgatdim", ru: 'Научил ИИ узнавать камень, ножницы и бумагу' }, { uz: "AI'ni aldab ko'rdim va xatosini tuzatdim", ru: 'Попробовал обмануть ИИ и исправил его ошибку' }, { uz: "O'z AI'im bilan kompyuterga qarshi o'ynadim", ru: 'Сыграл со своим ИИ против компьютера' }],
  'sinov-02-oyin-v1': [{ uz: "«Tanga ovchisi» kodida 5 ta sozlamani topdim", ru: 'Нашёл 5 настроек в коде «Охотника за монетами»' }, { uz: "O'yinni buzib, kompyuter aytilganini aniq bajarishini ko'rdim", ru: 'Сломал игру и увидел: компьютер делает ровно то, что сказано' }, { uz: "O'z o'yinimni telefonimda ochdim", ru: 'Открыл свою игру на телефоне' }],
  'sinov-03-sayt-v1': [{ uz: "Aniq prompt yozishni o'rgandim", ru: 'Научился писать точный промпт' }, { uz: "Sayt qolipida 4 ta o'zgarish qildim", ru: 'Сделал 4 изменения в шаблоне сайта' }, { uz: 'Saytimni telefonda ochdim', ru: 'Открыл свой сайт на телефоне' }],
};
function YakunSahifa() {
  return (
    <Qobiq n={15} eyebrow={tr({ uz: 'Yakun', ru: 'Итог' })} sarlavha={tr({ uz: 'Bugun siz qilgan ishlar', ru: 'Что вы сделали сегодня' })} soni={Number(P.get('v') || 9)}
      mentor={tr({ uz: "Natijangizni uyda ota-onangizga ko'rsating.", ru: 'Покажите результат дома родителям.' })}>
      <SinovYakun til={til} lessonId={LID} bugun={BUGUN[LID] || BUGUN['sinov-02-oyin-v1']} vazifalar={Number(P.get('v') || 9)} />
    </Qobiq>
  );
}

function Menu() {
  const h = (q, t) => <li key={q}><a href={'?' + q}>{t}</a></li>;
  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: 16, fontFamily: 'Manrope, system-ui, sans-serif', lineHeight: 1.9 }}>
      <h2>SinovAsos — ko'rik sahifasi</h2>
      <ul>
        {h('k=hamyon', 'CoinHamyon + useCoin')}
        {[0, 1, 2, 3].map((b) => h('k=blok&b=' + b, 'CoddyCampBlok — ' + b + "-bo'lak"))}
        {['hakaton', 'tadbir', 'bitiruv'].map((t) => h('k=tadbir&hammasi=1&toplam=' + t, 'Tadbirlar — ' + t))}
        {h('k=yol', 'KursYoli')}{h('k=maosh', 'MaoshTaxmin')}{h('k=doska', 'SinfDoskasi')}
        {['qisqa', 'orta', 'uzun', 'juda', 'sigmaydi'].map((u) => h('k=qr&uzun=' + u, 'QrKarta — ' + u))}
        {h('k=yakun', 'SinovYakun')}
      </ul>
    </div>
  );
}

const SAHIFA = { hamyon: HamyonSahifa, blok: BlokSahifa, tadbir: TadbirSahifa, yol: YolSahifa, maosh: MaoshSahifa, doska: DoskaSahifa, qr: QrSahifa, yakun: YakunSahifa, menu: Menu };
const Sahifa = SAHIFA[k] || Menu;

// Dars qobig'i uslubi — Foundation darslari <style> blokidagi asosiy qoidalar nusxasi (stage, mentor, navigatsiya)
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
  html, body { margin: 0; padding: 0; }
  .lesson-root, .lesson-root * { box-sizing: border-box; }
  .lesson-root { font-family: 'Manrope', system-ui, sans-serif; color: ${T.ink}; background: ${T.bg}; height: 100dvh; overflow: hidden; -webkit-font-smoothing: antialiased; font-feature-settings: "ss01","cv11"; }
  .lesson-root h1,.lesson-root h2,.lesson-root h3,.lesson-root h4,.lesson-root h5,.lesson-root h6,.lesson-root p,.lesson-root ul,.lesson-root ol { margin: 0; padding: 0; }
  ${qolipCss(T)}
  ${sinovAsosCss(T)}
  .h-title { font-size: clamp(22px,4vw,36px); letter-spacing: -0.015em; text-wrap: balance; }
  .body { font-size: clamp(14px,1.6vw,16px); line-height: 1.5; }
  .eyebrow { font-size: clamp(11px,1.3vw,12px); letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600; }
  .small { font-size: clamp(12.5px,1.4vw,13.5px); }
  .mono { font-family: 'JetBrains Mono', monospace; }
  .stage { max-width: 1100px; margin: 0 auto; height: 100dvh; display: flex; flex-direction: column; }
  .stage-header { flex-shrink: 0; background: ${T.bg}; padding: clamp(12px,2vw,18px) 60px clamp(8px,1.5vw,12px); }
  .stage-content { flex: 1; min-height: 0; padding: clamp(10px,1.7vw,16px) 60px clamp(17px,3.4vw,34px); display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; }
  .stage-nav { flex-shrink: 0; background: ${T.bg}; border-top: 1px solid rgba(167,166,162,0.25); padding: clamp(12px,2vw,15px) 60px; display: flex; gap: 12px; align-items: center; }
  @media (max-width: 640px) { .stage-header, .stage-content, .stage-nav { padding-left: 12px; padding-right: 12px; } }
  .chrome { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .chrome-left { display: flex; align-items: center; gap: 10px; color: ${T.ink2}; min-width: 0; }
  .chrome-right { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: ${T.accent}; box-shadow: 0 0 8px rgba(255,79,40,0.55); }
  .progress-track { height: 3px; background: rgba(167,166,162,0.25); width: 100%; margin-bottom: 12px; border-radius: 99px; }
  .progress-bar { height: 100%; background: ${T.accent}; border-radius: 99px; box-shadow: 0 0 10px rgba(255,79,40,0.55), 0 0 3px rgba(255,79,40,0.4); }
  .screen { flex: 1 0 auto; min-height: 0; display: flex; flex-direction: column; gap: clamp(14px,2vw,20px); }
  .screen > * { flex-shrink: 0; }
  .head { display: flex; flex-direction: column; gap: 6px; }
  .mentor { display: flex; gap: 12px; align-items: flex-start; }
  .mentor-ava { width: 40px; height: 40px; border-radius: 50%; overflow: hidden; flex-shrink: 0; background: ${T.accentSoft}; box-shadow: 0 4px 12px -4px rgba(${T.shadowBase},0.28); }
  .mentor-ava img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .mentor-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
  .mentor-name { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 13px; color: ${T.accent}; letter-spacing: 0.01em; }
  .mentor-msg { background: ${T.paper}; border-radius: 4px 14px 14px 14px; padding: 13px 16px; color: ${T.ink}; box-shadow: 0 6px 18px -6px rgba(${T.shadowBase},0.16); }
  .btn-white-accent { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; background: ${T.paper}; color: ${T.accent}; border: none; border-radius: 12px; letter-spacing: 0.01em; box-shadow: 0 8px 22px -4px rgba(255,79,40,0.35), 0 0 0 1px rgba(255,79,40,0.12); padding: clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px); font-size: clamp(13px,1.5vw,15px); margin-left: auto; }
  .btn-ghost { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; background: transparent; color: ${T.ink}; border: none; border-radius: 12px; padding: clamp(11px,1.6vw,13px) clamp(16px,2.2vw,22px); font-size: clamp(13px,1.5vw,15px); }
  @media (max-width: 640px) { .chrome-left span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } }
`;

createRoot(document.getElementById('root')).render(<><style>{CSS}</style><Sahifa /></>);
