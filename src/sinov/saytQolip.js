// ============================================================================
// Sinov darsi 3 «AI bilan 20 daqiqada saytim» — SAYT QOLIPI (F-1130-01, 30.11.2026)
// Bitta manba: dars (src/sinov/SaytimSinov.jsx) va ko'rish sahifasi (src/sinov/korish/sayt.html).
// MD: feedback/F-1130-01-sinov-darslari/03-Saytim-v3.md (A-7 mavzular · A-8 rasmlar · A-9 ranglar · A-10 qolip, 39 qator).
//
//   MAVZULAR, RANGLAR, RASMLAR      — ma'lumot (matnlar { uz }, ruscha — keyingi bosqich)
//   saytKodi(mavzu, kim, qiymat, til) — qolip kodi (o'quvchi ko'radigan 39 qator)
//   saytHujjat(kod)                 — iframe uchun to'liq hujjat (viewport + rasmlar nom bo'yicha)
//   saytOqi(kod) · saytTekshir(kod) — koddan sarlavha, rang, tugma, rasm, gap va 4 topshiriq holati
//   namunaJavob(…)                  — 3-ekran: 4 qism bayrog'idan namuna sayt (16 holat)
//   promptQatorlari(goya)           — 5-ekran prompti (6 qator)
//   saytData · dataKodi · linkYasa · linkOqi — QR link (base64url JSON, # dan keyin — serverga bormaydi)
// Sof JavaScript (React yo'q) — ko'rish sahifasi ham shu faylni import qiladi.
// ============================================================================

export const SAYT_MANZIL = 'https://coddycamp-sinov.vercel.app';
export const LINK_SAHIFA = 'sayt.html';

const tx = (v, til = 'uz') => (v && typeof v === 'object' ? (v[til] ?? v.uz ?? '') : (v ?? ''));
// Mavzu nomi tilga qarab (RU — F-1130-04): o'zbekcha nom — `nom`, ruschasi — `nomRu`
export const mavzuNom = (M, til = 'uz') => (til === 'ru' && M.nomRu) || M.nom;

// ---------------------------------------------------------------------------
// MAVZULAR — 5 ta (MD A-7). Sayt ichidagi raqam va gaplar — namuna sayt matni.
// ---------------------------------------------------------------------------
export const MAVZULAR = [
  {
    id: 'football', karta: { uz: 'Futbol jamoasi', ru: 'Футбольная команда' }, qator: { uz: 'maktab jamoasi uchun', ru: 'для школьной команды' },
    nom: 'Chilonzor Lions', nomRu: 'Chilonzor Lions', tavsif: { uz: 'maktab futbol jamoasi', ru: 'школьной футбольной команды' },
    kim: [
      { t: { uz: "jamoaga qo'shilmoqchi bo'lgan maktabdoshlar", ru: "одноклассники, которые хотят в команду" }, gap: { uz: "Jamoamizga yangi o'yinchilar kerak!", ru: "Нашей команде нужны новые игроки!" }, qisqa: { uz: 'maktabdoshlar', ru: 'одноклассников' } },
      { t: { uz: "o'yinlarimizni kuzatadigan muxlislar", ru: "фанаты, которые следят за нашими играми" }, gap: { uz: "O'yinlarimiz jadvali va natijalari shu yerda.", ru: "Расписание и результаты наших игр — здесь." }, qisqa: { uz: 'muxlislar', ru: 'фанатов' } },
      { t: { uz: "biz bilan o'ynamoqchi bo'lgan jamoalar", ru: "команды, которые хотят сыграть с нами" }, gap: { uz: "O'rtoqlik o'yiniga chaqiring — biz tayyormiz!", ru: "Зовите на товарищеский матч — мы готовы!" }, qisqa: { uz: 'jamoalar', ru: 'команд' } },
    ],
    stat: [['14', { uz: "o'yinchi", ru: "игроков" }], ['9', { uz: "g'alaba", ru: "побед" }], ['2', { uz: 'kubok', ru: 'кубка' }]],
    raqamlar: { uz: "o'yinchilar, g'alabalar va kuboklar soni", ru: "число игроков, побед и кубков" },
    qosh: [{ uz: "Qanday qo'shilish mumkin?", ru: "Как вступить?" }, { uz: 'Har shanba 10:00 da maktab stadioniga keling.', ru: 'Приходите на школьный стадион каждую субботу в 10:00.' }],
    tugma: { uz: "Jamoaga qo'shilish", ru: "Вступить в команду" }, rasm: ['ball', 'cup', 'goal', 'shirt', 'whistle', 'boots'], rang: 'seagreen',
  },
  {
    id: 'games', karta: { uz: "O'yin klubi", ru: "Игровой клуб" }, qator: { uz: "sevimli o'yin muxlislari uchun", ru: "для фанатов любимой игры" },
    nom: 'Piksel klubi', nomRu: 'Клуб «Пиксель»', tavsif: { uz: "sevimli o'yinlar klubi", ru: "клуба любимых игр" },
    kim: [
      { t: { uz: "bir xil o'yinni yaxshi ko'radigan sinfdoshlar", ru: "одноклассники, которые любят одну и ту же игру" }, gap: { uz: "Har juma darsdan keyin birga o'ynaymiz.", ru: "Играем вместе каждую пятницу после уроков." }, qisqa: { uz: 'sinfdoshlar', ru: 'одноклассников' } },
      { t: { uz: "turnirga tayyorlanayotgan o'yinchilar", ru: "игроки, которые готовятся к турниру" }, gap: { uz: 'Har oy kichik turnir: jamoa tuzing!', ru: 'Каждый месяц мини-турнир: собирайте команду!' }, qisqa: { uz: "o'yinchilar", ru: "игроков" } },
      { t: { uz: "o'yinni endi boshlayotganlar", ru: "те, кто только начинает играть" }, gap: { uz: "Yangi boshlovchilarga birinchi qadamni ko'rsatamiz.", ru: "Покажем новичкам первый шаг." }, qisqa: { uz: 'yangi boshlovchilar', ru: 'новичков' } },
    ],
    stat: [['25', { uz: "a'zo", ru: "участников" }], ['6', { uz: 'turnir', ru: 'турниров' }], ['3', { uz: 'jamoa', ru: 'команды' }]],
    raqamlar: { uz: "a'zolar, turnirlar va jamoalar soni", ru: "число участников, турниров и команд" },
    qosh: [{ uz: 'Klubga qanday kirish mumkin?', ru: 'Как попасть в клуб?' }, { uz: 'Har juma darsdan keyin informatika xonasiga keling.', ru: 'Приходите в кабинет информатики каждую пятницу после уроков.' }],
    tugma: { uz: "Klubga qo'shilish", ru: "Вступить в клуб" }, rasm: ['gamepad', 'knight', 'dice', 'crown', 'star', 'cube'], rang: 'blueviolet',
  },
  {
    id: 'bakery', karta: { uz: 'Kichik biznes', ru: 'Малый бизнес' }, qator: { uz: 'uy pishiriqlari', ru: 'домашняя выпечка' },
    nom: 'Asal kulcha', nomRu: 'Медовая кульча', tavsif: { uz: 'uy pishiriqlari sotadigan kichik biznes', ru: 'малого бизнеса домашней выпечки' },
    kim: [
      { t: { uz: 'mahalladagi oilalar', ru: 'семьи из нашей махалли' }, gap: { uz: 'Bayram dasturxoni uchun uy pishiriqlari.', ru: 'Домашняя выпечка к праздничному столу.' }, qisqa: { uz: 'oilalar', ru: 'семей' } },
      { t: { uz: "tug'ilgan kunga tort izlayotganlar", ru: "те, кто ищет торт на день рождения" }, gap: { uz: "Tug'ilgan kun tortini oldindan buyurtma qiling.", ru: "Закажите торт на день рождения заранее." }, qisqa: { uz: 'tort izlayotganlar', ru: 'ищущих торт' } },
      { t: { uz: "choyga shirinlik olmoqchi bo'lganlar", ru: "те, кто хочет сладкого к чаю" }, gap: { uz: 'Choyga yangi pechenye va kulchalar — har kuni.', ru: 'Свежее печенье и кульчи к чаю — каждый день.' }, qisqa: { uz: 'choy ichuvchilar', ru: 'любителей чая' } },
    ],
    stat: [['12', { uz: 'xil pishiriq', ru: 'видов выпечки' }], ['1', { uz: 'kunda tayyor', ru: 'день на заказ' }], ['50+', { uz: 'buyurtma', ru: 'заказов' }]],
    raqamlar: { uz: 'pishiriq turlari, tayyorlash muddati va buyurtmalar soni', ru: 'виды выпечки, срок приготовления и число заказов' },
    qosh: [{ uz: 'Qanday buyurtma berish mumkin?', ru: 'Как сделать заказ?' }, { uz: 'Buyurtmani bir kun oldin bering — ertasiga tayyor.', ru: 'Закажите за день — на следующий день будет готово.' }],
    tugma: { uz: 'Buyurtma berish', ru: 'Сделать заказ' }, rasm: ['cake', 'cookie', 'cupcake', 'bread', 'teapot', 'basket'], rang: 'chocolate',
  },
  {
    id: 'band', karta: { uz: 'Musiqa guruhi', ru: 'Музыкальная группа' }, qator: { uz: "guruh va uning qo'shiqlari", ru: "группа и её песни" },
    nom: 'Metro sadosi', nomRu: 'Эхо метро', tavsif: { uz: 'maktab musiqa guruhi', ru: 'школьной музыкальной группы' },
    kim: [
      { t: { uz: 'maktab konsertiga keladiganlar', ru: 'те, кто придёт на школьный концерт' }, gap: { uz: "Maktab konsertida yangi qo'shiqlarimizni ijro etamiz!", ru: "На школьном концерте сыграем новые песни!" }, qisqa: { uz: 'konsertga keladiganlar', ru: 'зрителей концерта' } },
      { t: { uz: "guruhga qo'shilmoqchi bo'lgan musiqachilar", ru: "музыканты, которые хотят в группу" }, gap: { uz: 'Guruhimizga barabanchi va gitarachi kerak!', ru: 'Нашей группе нужны барабанщик и гитарист!' }, qisqa: { uz: 'musiqachilar', ru: 'музыкантов' } },
      { t: { uz: "qo'shiqlarimizni tinglaydigan do'stlar", ru: "друзья, которые слушают наши песни" }, gap: { uz: "Yangi qo'shiqlarimizni birinchi bo'lib tinglang.", ru: "Слушайте наши новые песни первыми." }, qisqa: { uz: "do'stlar", ru: "друзей" } },
    ],
    stat: [['4', { uz: "a'zo", ru: "участника" }], ['8', { uz: "qo'shiq", ru: "песен" }], ['3', { uz: 'konsert', ru: 'концерта' }]],
    raqamlar: { uz: "a'zolar, qo'shiqlar va konsertlar soni", ru: "число участников, песен и концертов" },
    qosh: [{ uz: "Qanday qo'shilish mumkin?", ru: "Как вступить?" }, { uz: 'Har chorshanba musiqa xonasida mashq qilamiz.', ru: 'Репетируем каждую среду в кабинете музыки.' }],
    tugma: { uz: "Guruhga qo'shilish", ru: "Вступить в группу" }, rasm: ['guitar', 'drum', 'mic', 'note', 'headphones', 'dutar'], rang: 'crimson',
  },
  {
    id: 'myclass', karta: { uz: 'Sinfimiz', ru: 'Наш класс' }, qator: { uz: 'sinf hayoti va yutuqlari', ru: 'жизнь и успехи класса' },
    nom: '7-B sinf', nomRu: '7 «Б» класс', tavsif: { uz: 'maktabdagi sinfimiz', ru: 'нашего школьного класса' },
    kim: [
      { t: { uz: 'sinfdoshlar va ustozlar', ru: 'одноклассники и учителя' }, gap: { uz: 'Sinfimiz yangiliklari, tadbirlari va yutuqlari.', ru: 'Новости, мероприятия и успехи нашего класса.' }, qisqa: { uz: 'sinfdoshlar', ru: 'одноклассников' } },
      { t: { uz: 'ota-onalar' }, gap: { uz: 'Sinfimiz hayoti: tadbirlar va yutuqlar.', ru: 'Жизнь нашего класса: мероприятия и успехи.' }, qisqa: { uz: 'ota-onalar', ru: 'родителей', ru: 'родители' } },
      { t: { uz: "maktabga yangi kelgan o'quvchilar", ru: "новые ученики в школе" }, gap: { uz: 'Yangi keldingizmi? Sinfimiz bilan tanishing!', ru: 'Вы новенький? Познакомьтесь с нашим классом!' }, qisqa: { uz: "yangi o'quvchilar", ru: "новых учеников" } },
    ],
    stat: [['28', { uz: "o'quvchi", ru: "учеников" }], ['6', { uz: "to'garak", ru: "кружков" }], ['2', { uz: 'kubok', ru: 'кубка' }]],
    raqamlar: { uz: "o'quvchilar, to'garaklar va kuboklar soni", ru: "число учеников, кружков и кубков" },
    qosh: [{ uz: 'Keyingi tadbir', ru: 'Следующее мероприятие' }, { uz: 'Juma kuni sinf soatida — bilimlar viktorinasi.', ru: 'В пятницу на классном часе — викторина знаний.' }],
    tugma: { uz: "Tadbirlarni ko'rish", ru: "Смотреть мероприятия" }, rasm: ['school', 'book', 'pencil', 'globe', 'board', 'backpack'], rang: 'royalblue',
  },
];
export const MAVZU = Object.fromEntries(MAVZULAR.map(m => [m.id, m]));
export const NAMUNA_MAVZU = 'football';

// ---------------------------------------------------------------------------
// RANGLAR — 6 ta (MD A-9): CSS rang nomi (kodda) + o'zbekcha nomi + hex (chizish uchun)
// ---------------------------------------------------------------------------
export const RANGLAR = [
  { kod: 'seagreen', nom: { uz: 'Yashil', ru: 'Зелёный' }, hex: '#2E8B57' },
  { kod: 'royalblue', nom: { uz: "Ko'k", ru: "Синий" }, hex: '#4169E1' },
  { kod: 'crimson', nom: { uz: 'Qizil', ru: 'Красный' }, hex: '#DC143C' },
  { kod: 'chocolate', nom: { uz: 'Shokolad', ru: 'Шоколадный' }, hex: '#D2691E' },
  { kod: 'blueviolet', nom: { uz: 'Binafsha', ru: 'Фиолетовый' }, hex: '#8A2BE2' },
  { kod: 'deeppink', nom: { uz: 'Pushti', ru: 'Розовый' }, hex: '#FF1493' },
];
export const RANG = Object.fromEntries(RANGLAR.map(r => [r.kod, r]));
// 3-ekran: «qanday ko'rinishda» aytilmaganda AI o'zicha tanlagan rang (namuna)
export const AI_RANG = 'slategray';

// ---------------------------------------------------------------------------
// RASMLAR — 30 ta chizilgan SVG + bo'sh rasm (MD A-8). Uslub: 120×120, oq doira fonida, yassi, ingichka to'q chiziq.
// ---------------------------------------------------------------------------
const INK = '#1D2433';
const svg = (ichi, fon = '#FFFFFF') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="57" fill="${fon}"/><circle cx="60" cy="60" r="57" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2"/>${ichi}</svg>`;
const soya = (cx = 60, cy = 96, rx = 26) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4.5" fill="${INK}" opacity=".12"/>`;
const yulduzNuqta = (cx, cy, R, r, n = 5, burch = -90) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (burch + i * 180 / n) * Math.PI / 180, rr = i % 2 ? r : R;
  return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
}).join(' ');
const nuqtalar = (arr, r, fill) => arr.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

// Rubik kubigi — uch yog'i, har yog'ida 3×3 katak (izometrik)
const kubik = () => {
  const O = [60, 60], s = 13; // katak tomoni
  const ux = [Math.cos(Math.PI / 6) * s, Math.sin(Math.PI / 6) * s]; // o'ngga-pastga
  const vx = [-Math.cos(Math.PI / 6) * s, Math.sin(Math.PI / 6) * s]; // chapga-pastga
  const top = [O[0], O[1] - 3 * s];
  const rang = { tepa: ['#FFFFFF', '#FFD23F', '#FFFFFF', '#FFD23F', '#FFFFFF', '#FFFFFF', '#FFD23F', '#FFFFFF', '#FFD23F'], chap: ['#E63946', '#E63946', '#2F80ED', '#E63946', '#2F80ED', '#E63946', '#2F80ED', '#E63946', '#E63946'], ong: ['#27AE60', '#FF8C1A', '#27AE60', '#27AE60', '#27AE60', '#FF8C1A', '#FF8C1A', '#27AE60', '#27AE60'] };
  const p = (pt) => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  let out = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { // tepa: top + i*ux + j*vx
    const a = add(add(top, ux, i), vx, j), b = add(a, ux), c = add(b, vx), d = add(a, vx);
    out += `<polygon points="${p(a)} ${p(b)} ${p(c)} ${p(d)}" fill="${rang.tepa[i * 3 + j]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  const dn = [0, s];
  const chapBosh = add(add(top, vx, 3), [0, 0]);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { // chap yuz: chapBosh + j*ux(ko'tarilmagan) ... chap yuz tekisligi: ux va dn
    const a = add(add(chapBosh, ux, j), dn, i), b = add(a, ux), c = add(b, dn), d = add(a, dn);
    out += `<polygon points="${p(a)} ${p(b)} ${p(c)} ${p(d)}" fill="${rang.chap[i * 3 + j]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  const ongBosh = add(add(top, vx, 3), ux, 3);
  const vUp = [-vx[0], -vx[1]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { // o'ng yuz: ongBosh + j*(-vx) + i*dn
    const a = add(add(ongBosh, vUp, j), dn, i), b = add(a, vUp), c = add(b, dn), d = add(a, dn);
    out += `<polygon points="${p(a)} ${p(b)} ${p(c)} ${p(d)}" fill="${rang.ong[i * 3 + j]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  return `<g transform="translate(0 4)">${out}</g>`;
};

const SVGLAR = {
  // ---------- futbol ----------
  ball: svg(`${soya(60, 96, 24)}<defs><clipPath id="b"><circle cx="60" cy="60" r="31"/></clipPath></defs><circle cx="60" cy="60" r="31" fill="#FFFFFF"/>
    <g clip-path="url(#b)" fill="${INK}"><polygon points="${yulduzNuqta(60, 60, 10, 10, 5).split(' ').filter((_, i) => i % 2 === 0).join(' ')}"/>
    ${[-90, -18, 54, 126, 198].map(a => { const r = a * Math.PI / 180, cx = 60 + 33 * Math.cos(r), cy = 60 + 33 * Math.sin(r); return `<polygon points="${yulduzNuqta(cx, cy, 11, 11, 5, a + 180).split(' ').filter((_, i) => i % 2 === 0).join(' ')}"/>`; }).join('')}</g>
    <g stroke="${INK}" stroke-width="2.2" stroke-linecap="round">${[-90, -18, 54, 126, 198].map(a => { const r = a * Math.PI / 180; return `<line x1="${(60 + 10 * Math.cos(r)).toFixed(1)}" y1="${(60 + 10 * Math.sin(r)).toFixed(1)}" x2="${(60 + 22 * Math.cos(r)).toFixed(1)}" y2="${(60 + 22 * Math.sin(r)).toFixed(1)}"/>`; }).join('')}</g>
    <circle cx="60" cy="60" r="31" fill="none" stroke="${INK}" stroke-width="3"/><path d="M42 44 A24 24 0 0 1 56 36" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".9"/>`),
  cup: svg(`${soya(60, 97, 22)}<path d="M41 40 H31 C30 54 37 60 46 61 M79 40 H89 C90 54 83 60 74 61" fill="none" stroke="#B07A00" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M40 30 H80 V46 C80 62 71 72 60 72 C49 72 40 62 40 46 Z" fill="#F5B700" stroke="#9A6B00" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M47 36 C47 50 50 59 55 65" fill="none" stroke="#FFF4C2" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="${yulduzNuqta(63, 47, 8, 3.4)}" fill="#FFF4C2"/>
    <path d="M55 72 H65 L67 83 H53 Z" fill="#E0A400" stroke="#9A6B00" stroke-width="2"/><rect x="42" y="83" width="36" height="10" rx="3" fill="#5B3B1A"/><rect x="50" y="86" width="20" height="4" rx="1.5" fill="#D9B26A"/>`),
  goal: svg(`<g stroke="#B8C0CF" stroke-width="1.5">${[32, 40, 48, 56, 64, 72, 80, 88].map(x => `<line x1="${x}" y1="42" x2="${x}" y2="80"/>`).join('')}${[48, 56, 64, 72].map(y => `<line x1="26" y1="${y}" x2="94" y2="${y}"/>`).join('')}</g>
    <path d="M18 82 H102" stroke="#3FA34D" stroke-width="7" stroke-linecap="round"/>
    <path d="M26 81 V40 H94 V81" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M26 81 V40 H94 V81" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="44" cy="74" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><polygon points="44,70.5 47.3,73 46,76.8 42,76.8 40.7,73" fill="${INK}"/>`),
  shirt: svg(`${soya(60, 98, 22)}<g transform="translate(60 64) scale(.86) translate(-60 -60)"><path d="M45 28 L33 33 L20 47 L31 59 L38 53 V92 H82 V53 L89 59 L100 47 L87 33 L75 28 C72 35 66 39 60 39 C54 39 48 35 45 28 Z" fill="#E63946" stroke="#9B1C25" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M46 29 C49 36 54 39 60 39 C66 39 71 36 74 29" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M22.5 49.5 L30.5 58 M97.5 49.5 L89.5 58" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
    <text x="60" y="78" font-family="Arial, sans-serif" font-weight="700" font-size="25" fill="#FFFFFF" text-anchor="middle">10</text></g>`),
  whistle: svg(`${soya(56, 95, 24)}<path d="M36 40 C30 30 34 22 42 22" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="40" cy="45" r="6.5" fill="none" stroke="#5B6576" stroke-width="3.5"/>
    <path d="M30 64 C30 52 39 44 51 44 H88 C91 44 93 46 93 49 V55 C93 58 91 60 88 60 H72 C74 63 75 66 75 69 C75 81 65 90 53 90 C40 90 30 79 30 66 Z" fill="#C9D1DC" stroke="#5B6576" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M38 62 C40 55 45 51 51 50" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><circle cx="53" cy="68" r="8" fill="#5B6576"/><circle cx="53" cy="68" r="3.5" fill="#2B3240"/><rect x="85" y="46" width="5" height="12" rx="1.5" fill="#8C96A6"/>`),
  boots: svg(`${soya(60, 92, 32)}<path d="M28 44 C28 39 31 36 36 36 H51 C55 36 58 39 59 43 L62 55 C73 56 85 59 91 65 C95 69 95 75 91 78 H30 C27 78 26 76 26 73 Z" fill="#1F2430" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M44 50 L54 68 M52 49 L62 67 M60 52 L70 68" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/><path d="M36 42 H52 M37 47 H53" stroke="#9AA4B5" stroke-width="2" stroke-linecap="round"/>
    <rect x="26" y="77" width="68" height="6" rx="3" fill="#3A4152"/>${[34, 46, 58, 70, 82].map(x => `<rect x="${x - 3}" y="83" width="6" height="6" rx="1.5" fill="#9AA4B5"/>`).join('')}`),
  // ---------- o'yin klubi ----------
  gamepad: svg(`${soya(60, 96, 32)}<path d="M35 44 H85 C96 44 103 55 103 68 C103 81 97 89 89 89 C83 89 80 84 76 79 H44 C40 84 37 89 31 89 C23 89 17 81 17 68 C17 55 24 44 35 44 Z" fill="#3A4152" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M31 63 H41 V56 H47 V63 H54 V69 H47 V76 H41 V69 H31 Z" transform="translate(-3 0)" fill="#C9D1DC"/>
    ${[[80, 57, '#FFD23F'], [88, 65, '#E63946'], [72, 65, '#2F80ED'], [80, 73, '#27AE60']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`).join('')}
    <rect x="54" y="52" width="5" height="3" rx="1.5" fill="#8C96A6"/><rect x="62" y="52" width="5" height="3" rx="1.5" fill="#8C96A6"/>`),
  knight: svg(`${soya(62, 97, 26)}<path d="M44 88 H82 L79 78 C76 70 75 64 77 56 C80 45 75 33 62 29 L58 22 L53 31 C45 35 39 43 37 54 L35 62 C35 67 40 69 44 66 L51 60 C52 67 47 73 45 79 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M63 31 C72 36 77 46 74 58 C73 66 75 72 78 78" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="43" r="3" fill="${INK}"/><path d="M38 60 L42 59" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="38" y="86" width="50" height="9" rx="3.5" fill="${INK}"/>`),
  dice: svg(`${soya(60, 94, 30)}<g transform="rotate(12 78 56)"><rect x="60" y="36" width="36" height="36" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>${nuqtalar([[69, 45], [78, 54], [87, 63]], 3.6, '#E63946')}</g>
    <g transform="rotate(-12 44 66)"><rect x="24" y="46" width="40" height="40" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>${nuqtalar([[34, 56], [54, 56], [44, 66], [34, 76], [54, 76]], 3.8, INK)}</g>`),
  crown: svg(`${soya(60, 96, 28)}<path d="M28 80 L23 44 L42 60 L60 34 L78 60 L97 44 L92 80 Z" fill="#F5B700" stroke="#9A6B00" stroke-width="2.5" stroke-linejoin="round"/>
    ${nuqtalar([[23, 43], [60, 33], [97, 43]], 4.5, '#F5B700')}<rect x="27" y="79" width="66" height="11" rx="3.5" fill="#E0A400" stroke="#9A6B00" stroke-width="2.5"/>
    <circle cx="60" cy="66" r="6" fill="#E63946" stroke="#9A6B00" stroke-width="1.5"/><circle cx="41" cy="71" r="4.5" fill="#2F80ED" stroke="#9A6B00" stroke-width="1.5"/><circle cx="79" cy="71" r="4.5" fill="#27AE60" stroke="#9A6B00" stroke-width="1.5"/><path d="M33 52 L36 72" stroke="#FFF4C2" stroke-width="3" stroke-linecap="round"/>`),
  star: svg(`<polygon points="${yulduzNuqta(60, 62, 32, 13)}" fill="#FFD23F" stroke="#C98A00" stroke-width="3" stroke-linejoin="round"/><polygon points="${yulduzNuqta(56, 58, 9, 4)}" fill="#FFF4C2"/>
    <g stroke="#FFB000" stroke-width="3.5" stroke-linecap="round"><path d="M24 30 L30 36"/><path d="M96 30 L90 36"/><path d="M22 84 L29 80"/><path d="M98 84 L91 80"/></g>`),
  cube: svg(kubik()),
  // ---------- uy pishiriqlari ----------
  cake: svg(`<ellipse cx="60" cy="92" rx="38" ry="6" fill="#D9DEE7"/><rect x="27" y="62" width="66" height="28" rx="5" fill="#8B5A2B"/><path d="M27 66 C33 72 38 72 44 66 C50 72 55 72 60 66 C66 72 71 72 77 66 C82 72 88 72 93 66 V62 H27 Z" fill="#F48FB1"/>
    <rect x="38" y="44" width="44" height="21" rx="5" fill="#A0622D"/><path d="M38 48 C42 53 46 53 50 48 C54 53 58 53 62 48 C66 53 70 53 74 48 C77 53 80 53 82 48 V44 H38 Z" fill="#FFFFFF"/>
    ${[48, 60, 72].map((x, i) => `<rect x="${x - 2.5}" y="31" width="5" height="14" rx="1.5" fill="${['#2F80ED', '#FFD23F', '#27AE60'][i]}"/><path d="M${x} 21 C${x + 4} 26 ${x + 3} 30 ${x} 30 C${x - 3} 30 ${x - 4} 26 ${x} 21 Z" fill="#FF8C1A"/>`).join('')}
    <circle cx="36" cy="78" r="2.5" fill="#FFD23F"/><circle cx="52" cy="82" r="2.5" fill="#FFFFFF"/><circle cx="70" cy="78" r="2.5" fill="#FFD23F"/><circle cx="85" cy="82" r="2.5" fill="#FFFFFF"/>`),
  cookie: svg(`${soya(60, 95, 26)}<path d="M60 28 C78 28 92 42 92 60 C92 78 78 92 60 92 C42 92 28 78 28 60 C28 42 42 28 60 28 Z" fill="#E0A867" stroke="#A66B2E" stroke-width="3"/>
    ${[[47, 46, 5, 4], [69, 42, 4.5, 3.5], [74, 62, 5, 4], [52, 66, 5.5, 4], [62, 79, 4.5, 3.5], [40, 60, 4, 3], [80, 50, 3.5, 3]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5A3416" transform="rotate(${(x * 7) % 50} ${x} ${y})"/>`).join('')}
    <path d="M40 40 C44 35 50 33 55 33" fill="none" stroke="#F6D3A3" stroke-width="3" stroke-linecap="round"/>`),
  cupcake: svg(`${soya(60, 97, 22)}<path d="M38 66 H82 L76 94 H44 Z" fill="#F7B6CC" stroke="#C96A8D" stroke-width="2.5" stroke-linejoin="round"/>${[47, 54, 61, 68, 75].map(x => `<path d="M${x - 4} 67 L${x - 2} 93" stroke="#C96A8D" stroke-width="2"/>`).join('')}
    <ellipse cx="60" cy="64" rx="27" ry="9" fill="#FFF6F0" stroke="#E2CFC5" stroke-width="2"/><ellipse cx="60" cy="54" rx="21" ry="8.5" fill="#FFF6F0" stroke="#E2CFC5" stroke-width="2"/><ellipse cx="60" cy="45" rx="14" ry="7" fill="#FFF6F0" stroke="#E2CFC5" stroke-width="2"/>
    <path d="M62 30 C64 25 68 22 72 21" fill="none" stroke="#3F7D3A" stroke-width="2.5" stroke-linecap="round"/><circle cx="61" cy="35" r="7" fill="#E63946"/><circle cx="58.5" cy="32.5" r="2" fill="#FFFFFF" opacity=".8"/>`),
  bread: svg(`${soya(60, 96, 28)}<circle cx="60" cy="60" r="33" fill="#E9A84B" stroke="#B86E1F" stroke-width="5"/><circle cx="60" cy="60" r="16" fill="#F3C77A"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<circle cx="${(60 + 24 * Math.cos(a)).toFixed(1)}" cy="${(60 + 24 * Math.sin(a)).toFixed(1)}" r="1.8" fill="#8A4B12"/>`; }).join('')}
    ${nuqtalar([[60, 52], [53, 60], [67, 60], [60, 68], [60, 60]], 1.8, '#8A4B12')}<path d="M36 46 C40 38 47 33 55 31" fill="none" stroke="#F8DBA4" stroke-width="3" stroke-linecap="round"/>`),
  teapot: svg(`${soya(56, 96, 34)}<path d="M78 60 C88 58 93 50 98 41 L103 44 C98 56 92 68 79 73 Z" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M28 58 C20 58 18 70 26 76" fill="none" stroke="#2D5BBA" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 56 C30 46 42 42 54 42 C66 42 80 46 80 56 V74 C80 84 70 88 55 88 C40 88 30 84 30 74 Z" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.5"/>
    <ellipse cx="55" cy="42" rx="16" ry="5" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.5"/><circle cx="55" cy="35" r="4" fill="#2D5BBA"/>
    ${[[44, 64], [60, 60], [66, 76], [48, 78]].map(([x, y]) => `<g fill="#2D5BBA"><circle cx="${x}" cy="${y}" r="3"/><circle cx="${x - 4}" cy="${y - 3}" r="2.2"/><circle cx="${x + 4}" cy="${y - 3}" r="2.2"/><circle cx="${x}" cy="${y + 4}" r="2.2"/></g>`).join('')}
    <path d="M82 80 H100 C100 88 96 92 91 92 C86 92 82 88 82 80 Z" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.2"/><path d="M84 84 H98" stroke="#2D5BBA" stroke-width="2"/>`),
  basket: svg(`${soya(60, 96, 32)}<path d="M34 56 C34 30 86 30 86 56" fill="none" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>
    <path d="M40 54 C44 44 56 42 62 50 Z" fill="#E9A84B" stroke="#B86E1F" stroke-width="2"/><circle cx="72" cy="50" r="9" fill="#E0A867" stroke="#A66B2E" stroke-width="2"/><circle cx="70" cy="48" r="1.6" fill="#5A3416"/><circle cx="75" cy="52" r="1.6" fill="#5A3416"/>
    <path d="M24 56 H96 L88 92 H32 Z" fill="#C68A4E" stroke="#7A4A1D" stroke-width="2.5" stroke-linejoin="round"/>
    <g stroke="#8A5A2B" stroke-width="2.2">${[66, 76, 86].map(y => `<path d="M${26 + (y - 56) * 0.22} ${y} H${94 - (y - 56) * 0.22}"/>`).join('')}${[38, 48, 58, 68, 78].map(x => `<path d="M${x + 1} 57 L${x + 1 + (x - 60) * -0.05} 91"/>`).join('')}</g>
    <rect x="22" y="53" width="76" height="7" rx="3.5" fill="#A86E32" stroke="#7A4A1D" stroke-width="2"/>`),
  // ---------- musiqa guruhi ----------
  guitar: svg(`<g transform="rotate(35 60 60)"><rect x="56" y="10" width="8" height="52" rx="2" fill="#6B3E1E"/><rect x="53" y="6" width="14" height="12" rx="3" fill="#3A2412"/>
    ${[9, 13].map(y => `<circle cx="51" cy="${y}" r="1.8" fill="#C9D1DC"/><circle cx="69" cy="${y}" r="1.8" fill="#C9D1DC"/>`).join('')}
    <path d="M60 52 C70 52 76 58 74 66 C80 70 84 78 82 88 C80 100 70 106 60 106 C50 106 40 100 38 88 C36 78 40 70 46 66 C44 58 50 52 60 52 Z" fill="#E8A13A" stroke="#8A4B12" stroke-width="2.5"/>
    <circle cx="60" cy="74" r="7.5" fill="#2B1A0E"/><rect x="52" y="92" width="16" height="4" rx="1.5" fill="#3A2412"/>
    ${[57.5, 59.2, 60.8, 62.5].map(x => `<line x1="${x}" y1="12" x2="${x}" y2="94" stroke="#F1E6D0" stroke-width=".7"/>`).join('')}</g>`),
  drum: svg(`${soya(60, 96, 32)}<path d="M28 56 V82 C28 89 42 94 60 94 C78 94 92 89 92 82 V56" fill="#E63946" stroke="#9B1C25" stroke-width="2.5"/>
    <path d="M28 82 C28 89 42 94 60 94 C78 94 92 89 92 82" fill="none" stroke="#F5B700" stroke-width="4"/>
    <path d="M30 60 L40 86 L50 61 L60 88 L70 61 L80 86 L90 60" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="60" cy="56" rx="32" ry="10" fill="#F4F1EA" stroke="#F5B700" stroke-width="4"/>
    <path d="M34 24 L64 50" stroke="#8A5A2B" stroke-width="4.5" stroke-linecap="round"/><path d="M88 22 L58 50" stroke="#8A5A2B" stroke-width="4.5" stroke-linecap="round"/><circle cx="34" cy="24" r="4" fill="#E9C9A0"/><circle cx="88" cy="22" r="4" fill="#E9C9A0"/>`),
  mic: svg(`${soya(60, 97, 18)}<path d="M60 74 V90 M46 92 H74" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M44 54 C44 66 51 74 60 74 C69 74 76 66 76 54" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="50" y="46" width="20" height="22" rx="7" fill="#2B3240"/><circle cx="60" cy="37" r="17" fill="#C9D1DC" stroke="#5B6576" stroke-width="2.5"/>
    <g stroke="#7C8696" stroke-width="1.4">${[29, 35, 41, 47].map(y => `<path d="M${45 + Math.abs(y - 37) * 0.3} ${y} H${75 - Math.abs(y - 37) * 0.3}"/>`).join('')}${[50, 56, 62, 68].map(x => `<path d="M${x} 22 V52"/>`).join('')}</g>
    <circle cx="60" cy="37" r="17" fill="none" stroke="#5B6576" stroke-width="2.5"/><path d="M49 30 C51 25 55 22 60 21" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`),
  note: svg(`<path d="M46 34 L86 26 V40 L46 48 Z" fill="#1F3A8A"/><rect x="44" y="34" width="5" height="48" fill="#1F3A8A"/><rect x="83" y="26" width="5" height="48" fill="#1F3A8A"/>
    <ellipse cx="38" cy="84" rx="12" ry="9" transform="rotate(-20 38 84)" fill="#1F3A8A"/><ellipse cx="77" cy="76" rx="12" ry="9" transform="rotate(-20 77 76)" fill="#1F3A8A"/>
    <ellipse cx="34" cy="81" rx="4" ry="2" transform="rotate(-20 34 81)" fill="#FFFFFF" opacity=".55"/><ellipse cx="73" cy="73" rx="4" ry="2" transform="rotate(-20 73 73)" fill="#FFFFFF" opacity=".55"/>`),
  headphones: svg(`${soya(60, 96, 30)}<path d="M28 70 V60 C28 41 42 28 60 28 C78 28 92 41 92 60 V70" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <rect x="20" y="62" width="20" height="28" rx="9" fill="#E63946" stroke="${INK}" stroke-width="2.5"/><rect x="80" y="62" width="20" height="28" rx="9" fill="#E63946" stroke="${INK}" stroke-width="2.5"/>
    <rect x="34" y="66" width="8" height="20" rx="3" fill="#2B3240"/><rect x="78" y="66" width="8" height="20" rx="3" fill="#2B3240"/><path d="M38 36 C44 31 50 29 56 29" fill="none" stroke="#5B6576" stroke-width="2" stroke-linecap="round"/>`),
  dutar: svg(`<g transform="rotate(42 60 60)"><rect x="57.5" y="4" width="5" height="70" rx="2" fill="#8A5A2B"/>
    ${[20, 30, 40, 50, 60].map(y => `<line x1="57" y1="${y}" x2="63" y2="${y}" stroke="#F1E6D0" stroke-width="1"/>`).join('')}<rect x="55.5" y="1" width="9" height="10" rx="2" fill="#5B3B1A"/>
    <rect x="51" y="3" width="5" height="3" rx="1.2" fill="#E9C9A0"/><rect x="64" y="6" width="5" height="3" rx="1.2" fill="#E9C9A0"/>
    <path d="M60 68 C70 70 78 82 78 94 C78 107 70 116 60 116 C50 116 42 107 42 94 C42 82 50 70 60 68 Z" fill="#C67A3A" stroke="#7A4A1D" stroke-width="2.5"/>
    ${[78, 86, 94, 102, 110].map(y => `<path d="M${46 + Math.abs(y - 94) * 0.35} ${y} H${74 - Math.abs(y - 94) * 0.35}" stroke="#A35F28" stroke-width="1.2"/>`).join('')}
    <rect x="54" y="104" width="12" height="3" rx="1" fill="#3A2412"/><line x1="59" y1="8" x2="59" y2="105" stroke="#F8F1E0" stroke-width=".8"/><line x1="61" y1="8" x2="61" y2="105" stroke="#F8F1E0" stroke-width=".8"/></g>`),
  // ---------- sinfimiz ----------
  school: svg(`${soya(60, 95, 36)}<rect x="26" y="52" width="68" height="40" fill="#D9734E" stroke="#8C3F22" stroke-width="2.5"/><path d="M20 54 L60 30 L100 54 Z" fill="#7A3B22" stroke="#4E2414" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="60" cy="45" r="7" fill="#FFFFFF" stroke="#4E2414" stroke-width="2"/><path d="M60 41 V45 L63 47" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M60 30 V16" stroke="#4E2414" stroke-width="2"/><path d="M60 16 H72 L69 20 L72 24 H60 Z" fill="#2F80ED"/>
    ${[[32, 60], [44, 60], [68, 60], [80, 60], [32, 74], [80, 74]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="9" rx="1" fill="#BFE3FF" stroke="#8C3F22" stroke-width="1.5"/>`).join('')}
    <rect x="53" y="72" width="14" height="20" rx="2" fill="#5B3B1A"/><circle cx="64" cy="83" r="1.3" fill="#F5B700"/>`),
  book: svg(`${soya(60, 92, 36)}<path d="M60 40 C50 34 36 33 24 36 V84 C36 81 50 82 60 88 C70 82 84 81 96 84 V36 C84 33 70 34 60 40 Z" fill="#2F80ED" stroke="#1F5BB0" stroke-width="2"/>
    <path d="M60 38 C51 32 39 31 28 33 V80 C39 78 51 79 60 84 Z" fill="#FFFFFF" stroke="#C9D1DC" stroke-width="1.5"/><path d="M60 38 C69 32 81 31 92 33 V80 C81 78 69 79 60 84 Z" fill="#FFFFFF" stroke="#C9D1DC" stroke-width="1.5"/>
    <g stroke="#B8C0CF" stroke-width="2" stroke-linecap="round">${[44, 51, 58, 65, 72].map(y => `<path d="M34 ${y} C40 ${y - 1} 48 ${y - 1} 54 ${y + 2}"/><path d="M66 ${y + 2} C72 ${y - 1} 80 ${y - 1} 86 ${y}"/>`).join('')}</g><path d="M60 38 V84" stroke="#C9D1DC" stroke-width="2"/>`),
  pencil: svg(`<g transform="rotate(-40 60 60)"><rect x="24" y="52" width="58" height="16" fill="#FFD23F" stroke="#B07A00" stroke-width="2"/><path d="M24 57.3 H82 M24 62.6 H82" stroke="#E0A400" stroke-width="1.5"/>
    <rect x="14" y="52" width="10" height="16" fill="#C9D1DC" stroke="#7C8696" stroke-width="2"/><rect x="5" y="52" width="10" height="16" rx="3" fill="#F48FB1" stroke="#C96A8D" stroke-width="2"/>
    <path d="M82 52 L100 60 L82 68 Z" fill="#F2D2A9" stroke="#B07A00" stroke-width="2" stroke-linejoin="round"/><path d="M94 57.3 L100 60 L94 62.7 Z" fill="${INK}"/></g>`),
  globe: svg(`${soya(60, 97, 22)}<path d="M38 36 A30 30 0 0 0 82 82" fill="none" stroke="#8C96A6" stroke-width="3.5" stroke-linecap="round"/><path d="M60 88 V92 M46 94 H74" stroke="#5B6576" stroke-width="5" stroke-linecap="round"/>
    <circle cx="60" cy="58" r="25" fill="#4FA3E8" stroke="#1F5BB0" stroke-width="2.5"/>
    <path d="M44 46 C48 40 56 40 58 46 C60 52 52 54 54 60 C55 66 48 68 45 62 C42 57 40 52 44 46 Z M64 64 C68 60 76 62 76 68 C76 74 70 78 66 74 C63 71 62 67 64 64 Z M68 40 C72 38 78 42 78 48 C74 48 70 46 68 40 Z" fill="#3FA34D" stroke="#2C7A37" stroke-width="1.2"/>
    <path d="M42 48 C40 54 41 60 44 66" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`),
  board: svg(`${soya(60, 96, 34)}<rect x="20" y="32" width="80" height="54" rx="4" fill="#8A5A2B"/><rect x="25" y="37" width="70" height="44" rx="2" fill="#2E6B4F"/>
    <text x="60" y="66" font-family="Arial, sans-serif" font-weight="700" font-size="17" fill="#F4F1EA" text-anchor="middle">2+2=4</text><path d="M32 74 C40 72 46 73 52 72" stroke="#F4F1EA" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>
    <rect x="28" y="86" width="64" height="4" rx="2" fill="#6B4320"/><rect x="74" y="82" width="10" height="4" rx="1" fill="#FFFFFF"/><path d="M36 86 L32 96 M84 86 L88 96" stroke="#6B4320" stroke-width="3" stroke-linecap="round"/>`),
  backpack: svg(`${soya(60, 97, 26)}<path d="M50 30 C50 22 70 22 70 30" fill="none" stroke="#1F5BB0" stroke-width="5" stroke-linecap="round"/>
    <path d="M36 44 C36 34 44 28 60 28 C76 28 84 34 84 44 V88 C84 92 81 94 77 94 H43 C39 94 36 92 36 88 Z" fill="#2F80ED" stroke="#1F5BB0" stroke-width="2.5"/>
    <path d="M36 50 C42 46 50 45 60 45 C70 45 78 46 84 50" fill="none" stroke="#1F5BB0" stroke-width="2"/><rect x="44" y="64" width="32" height="24" rx="6" fill="#56A0F5" stroke="#1F5BB0" stroke-width="2"/>
    <path d="M44 72 H76" stroke="#1F5BB0" stroke-width="2"/><rect x="56" y="68" width="8" height="6" rx="1.5" fill="#FFD23F" stroke="#B07A00" stroke-width="1.2"/><path d="M40 52 V86 M80 52 V86" stroke="#1F5BB0" stroke-width="2" opacity=".5"/>`),
  // ---------- bo'sh rasm (qolipda boshlang'ich) ----------
  photo: svg(`<rect x="30" y="36" width="60" height="48" rx="6" fill="none" stroke="#FFFFFF" stroke-width="3.5"/><circle cx="74" cy="50" r="6" fill="none" stroke="#FFFFFF" stroke-width="3"/>
    <path d="M34 80 L52 58 L64 72 L71 64 L86 80" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`, '#C2C8D3'),
};

// Rasm nomlari (o'zbekcha, galereya uchun) — MD A-8
export const RASM_NOMI = {
  ball: { uz: "to'p", ru: "мяч" }, cup: { uz: 'kubok', ru: 'кубок' }, goal: { uz: 'darvoza', ru: 'ворота' }, shirt: { uz: 'forma', ru: 'форма' }, whistle: { uz: 'hushtak', ru: 'свисток' }, boots: { uz: 'butsa', ru: 'бутсы' },
  gamepad: { uz: 'geympad', ru: 'геймпад' }, knight: { uz: 'shaxmat oti', ru: 'шахматный конь' }, dice: { uz: 'zar', ru: 'кубик-зар' }, crown: { uz: 'toj', ru: 'корона' }, star: { uz: 'yulduz', ru: 'звезда' }, cube: { uz: 'kubik', ru: 'кубик' },
  cake: { uz: 'tort', ru: 'торт' }, cookie: { uz: 'pechenye', ru: 'печенье' }, cupcake: { uz: 'kapkeyk', ru: 'капкейк' }, bread: { uz: 'tandir non', ru: 'лепёшка' }, teapot: { uz: 'choynak', ru: 'чайник' }, basket: { uz: 'savat', ru: 'корзина' },
  guitar: { uz: 'gitara', ru: 'гитара' }, drum: { uz: 'baraban', ru: 'барабан' }, mic: { uz: 'mikrofon', ru: 'микрофон' }, note: { uz: 'nota', ru: 'нота' }, headphones: { uz: 'quloqchin', ru: 'наушники' }, dutar: { uz: 'dutor', ru: 'дутар' },
  school: { uz: 'maktab', ru: 'школа' }, book: { uz: 'kitob', ru: 'книга' }, pencil: { uz: 'qalam', ru: 'карандаш' }, globe: { uz: 'globus', ru: 'глобус' }, board: { uz: 'doska', ru: 'доска' }, backpack: { uz: 'ryukzak', ru: 'рюкзак' },
  photo: { uz: "bo'sh rasm", ru: "пустая картинка" },
};
export const RASM_IDLAR = MAVZULAR.flatMap(m => m.rasm);
export const rasmBormi = (id) => Object.prototype.hasOwnProperty.call(SVGLAR, id) && id !== 'photo';
export const rasmUrl = (id) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SVGLAR[id] || SVGLAR.photo);
export const rasmSvg = (id) => SVGLAR[id] || SVGLAR.photo;

// ---------------------------------------------------------------------------
// QOLIP — 39 qator (MD A-10). Qator raqamlari node bilan sinalgan: 3 rang · 11 tugma foni · 24 rasm · 25 sarlavha · 26 gap · 27 tugma.
// ---------------------------------------------------------------------------
export const BOSH_QIYMAT = { rang: 'gray', nom: { uz: 'Sayt nomi', ru: 'Название сайта' }, tugma: { uz: 'Tugma matni', ru: 'Текст кнопки' }, rasm: 'photo' };
export function saytKodi(mavzuId, kimIdx = 0, q = {}, til = 'uz') {
  const M = MAVZU[mavzuId] || MAVZU[NAMUNA_MAVZU];
  const k = M.kim[Math.min(Math.max(kimIdx | 0, 0), M.kim.length - 1)];
  const v = {
    rang: q.rang ?? BOSH_QIYMAT.rang,
    nom: q.nom ?? tx(BOSH_QIYMAT.nom, til),
    tugma: q.tugma ?? tx(BOSH_QIYMAT.tugma, til),
    rasm: q.rasm ?? BOSH_QIYMAT.rasm,
    gap: q.gap ?? tx(k.gap, til),
  };
  return [
    til === 'ru' ? `<!-- Шаблон сайта ${tx(M.tavsif, til)} -->` : `<!-- Sayt qolipi · mavzu: ${tx(M.tavsif, til)} -->`,
    '<style>',
    `  :root { --main: ${v.rang}; }`,
    '  body { margin: 0; font-family: Arial, sans-serif; text-align: center; }',
    '  header { background: var(--main); color: white; padding: 32px 20px; }',
    '  .pic { width: 120px; height: 120px; }',
    '  h1 { font-size: 32px; margin: 10px 0 6px; }',
    '  header p { font-size: 17px; margin: 0 0 22px; }',
    '  .btn {',
    '    display: inline-block; padding: 14px 28px; border-radius: 30px;',
    '    background: white;',
    '    color: var(--main);',
    '    font-weight: bold; text-decoration: none;',
    '  }',
    '  .stats { display: flex; gap: 10px; padding: 18px; }',
    '  .stats div, #more { background: #eef1f6; border-radius: 14px; }',
    '  .stats div { flex: 1; padding: 12px 4px; color: #555; }',
    '  .stats b { display: block; font-size: 26px; color: var(--main); }',
    '  #more { margin: 0 18px 24px; padding: 16px; }',
    '  #more:target { outline: 3px solid var(--main); }',
    '</style>',
    '',
    '<header>',
    `  <img class="pic" src="${v.rasm}.svg" alt="${til === 'ru' ? 'Картинка' : 'Rasm'}">`,
    `  <h1>${v.nom}</h1>`,
    `  <p>${v.gap}</p>`,
    `  <a class="btn" href="#more">${v.tugma}</a>`,
    '</header>',
    '',
    '<section class="stats">',
    ...M.stat.map(([b, t]) => `  <div><b>${b}</b>${tx(t, til)}</div>`),
    '</section>',
    '',
    '<section id="more">',
    `  <h2>${tx(M.qosh[0], til)}</h2>`,
    `  <p>${tx(M.qosh[1], til)}</p>`,
    '</section>',
  ].join('\n');
}
// To'ldirilgan namuna (0- va 1-ekran)
export const namunaKodi = (mavzuId = NAMUNA_MAVZU, kimIdx = 0, til = 'uz') => {
  const M = MAVZU[mavzuId];
  return saytKodi(mavzuId, kimIdx, { rang: M.rang, nom: mavzuNom(M, til), tugma: tx(M.tugma, til), rasm: M.rasm[0] }, til);
};

// iframe hujjati: viewport + rasmlar nom bo'yicha (ro'yxatda yo'q nom — o'zgarmaydi, brauzerda singan rasm ko'rinadi)
const RASM_RE = /(<img\b[^>]*?\bsrc\s*=\s*)(["'])([a-z]+)\.svg\2/gi;
export const rasmlarniQoy = (kod) => String(kod || '').replace(RASM_RE, (m, a, q, nom) => (Object.prototype.hasOwnProperty.call(SVGLAR, nom) ? `${a}${q}${rasmUrl(nom)}${q}` : m));
export function saytHujjat(kod, { pastki = '' } = {}) {
  const tana = rasmlarniQoy(kod);
  return '<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<style>html { scroll-behavior: smooth; } body { -webkit-text-size-adjust: 100%; } img { max-width: 100%; }</style></head><body>'
    + tana + pastki + '</body></html>';
}

// ---------------------------------------------------------------------------
// O'QISH VA TEKSHIRUV — brauzerda DOMParser, bo'lmasa (node sinovi) regex
// ---------------------------------------------------------------------------
const toza = (s) => String(s || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const qatorTop = (kod, re) => { const q = String(kod || '').split('\n'); const i = q.findIndex(l => re.test(l)); return i < 0 ? null : i + 1; };
export function saytOqi(kod) {
  const s = String(kod || '');
  let nom = null, tugma = null, rasm = null, gap = null;
  if (typeof DOMParser !== 'undefined') {
    const d = new DOMParser().parseFromString(s, 'text/html');
    const h1 = d.querySelector('h1'); nom = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : null;
    const a = d.querySelector('a.btn'); tugma = a ? a.textContent.replace(/\s+/g, ' ').trim() : null;
    const img = d.querySelector('img'); rasm = img ? (img.getAttribute('src') || '') : null;
    const p = d.querySelector('header p'); gap = p ? p.textContent.replace(/\s+/g, ' ').trim() : null;
  } else {
    const h1 = s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i); nom = h1 ? toza(h1[1]) : null;
    const a = s.match(/<a\b[^>]*class\s*=\s*["'][^"']*\bbtn\b[^"']*["'][^>]*>([\s\S]*?)<\/a>/i); tugma = a ? toza(a[1]) : null;
    const img = s.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']*)["']/i); rasm = img ? img[1] : null;
    const p = s.match(/<header[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i); gap = p ? toza(p[1]) : null;
  }
  const rm = s.match(/--main\s*:\s*([^;}\n]*?)\s*[;}\n]/);
  return {
    nom, tugma, rasm, gap, rang: rm ? rm[1].trim() : null,
    qator: { rang: qatorTop(s, /--main\s*:/), rasm: qatorTop(s, /<img\b/i), nom: qatorTop(s, /<h1\b/i), tugma: qatorTop(s, /<a\b[^>]*\bbtn\b/i), btnFon: qatorTop(s, /^\s*background\s*:\s*white\s*;/) },
  };
}
// Telefon raqamiga o'xshash: 7+ raqamli ketma-ketlik (bo'sh joy, qavs, chiziq bilan) yoki +998
export const raqamBor = (s) => /\+\s*9\s*9\s*8|\d(?:[\s()-]*\d){6,}/.test(String(s || ''));
const NOMLI_RANG = new Set(['black', 'white', 'red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown', 'navy', 'teal', 'gold', 'tomato', 'coral', 'salmon', 'indigo', 'violet', 'orchid', 'olive', 'maroon', 'lime', 'cyan', 'magenta', 'turquoise', 'slategray', 'steelblue', 'dodgerblue', 'darkgreen', 'darkorange', 'darkred', 'darkblue', 'hotpink', 'orangered', 'forestgreen', 'midnightblue', 'firebrick', 'mediumseagreen', 'lightseagreen', 'cadetblue', 'gray', 'grey', ...RANGLAR.map(r => r.kod)]);
export const rangTogri = (v) => {
  const t = String(v || '').trim();
  if (!t) return false;
  if (typeof CSS !== 'undefined' && CSS.supports) return CSS.supports('color', t);
  return /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t) || NOMLI_RANG.has(t.toLowerCase());
};
export const qisqa = (s, n = 40) => { const t = String(s ?? ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

// 4 topshiriq — { ok, t (xabar), q (qator) }; t — o'zbekcha (MD 6-ekran so'zma-so'z)
export function saytTekshir(kod, til = 'uz') {
  const L = (uz, ru) => (til === 'ru' ? ru : uz);
  const bosh = (k) => [tx(BOSH_QIYMAT[k], 'uz'), tx(BOSH_QIYMAT[k], 'ru')];
  const o = saytOqi(kod);
  const r = {};
  if (o.nom == null) r.sarlavha = { ok: false, t: L("`<h1>` topilmadi — `<h1>` va `</h1>` teglarini o'chirmang", '`<h1>` не найден — не удаляйте теги `<h1>` и `</h1>`') };
  else if (!o.nom || bosh('nom').includes(o.nom)) r.sarlavha = { ok: false, t: L("`<h1>` da hali «Sayt nomi» turibdi — saytingiz nomini yozing", 'В `<h1>` всё ещё «Название сайта» — напишите название своего сайта') };
  else if (o.nom.length > 40) r.sarlavha = { ok: false, t: L(`Sarlavha 40 belgidan uzun (${o.nom.length}) — qisqaroq yozing`, `Заголовок длиннее 40 знаков (${o.nom.length}) — напишите короче`) };
  else if (raqamBor(o.nom)) r.sarlavha = { ok: false, t: L("Sarlavhada telefon raqamga o'xshash son bor — uni olib tashlang: sayt linkini olgan har kim ko'radi", 'В заголовке число, похожее на номер телефона, — уберите его: его увидит любой, у кого есть ссылка') };
  else r.sarlavha = { ok: true, t: L(`Sarlavha: «${o.nom}» ✓`, `Заголовок: «${o.nom}» ✓`), v: o.nom };
  if (o.rang == null) r.rang = { ok: false, t: L("`--main` qatori topilmadi — 3-qatorni qolipdagidek qaytaring: `:root { --main: gray; }`", 'Строка `--main` не найдена — верните строку 3 как в шаблоне: `:root { --main: gray; }`') };
  else if (/^gr[ae]y$/i.test(o.rang)) r.rang = { ok: false, t: L("`--main` hali `gray` — rang nomini yozing, masalan `seagreen`", '`--main` всё ещё `gray` — напишите название цвета, например `seagreen`') };
  else if (!rangTogri(o.rang)) r.rang = { ok: false, t: L(`\`${qisqa(o.rang, 24)}\` — bunday rang yo'q. Ro'yxatdagi nomlardan birini yozing`, `\`${qisqa(o.rang, 24)}\` — такого цвета нет. Напишите одно из названий в списке`) };
  else r.rang = { ok: true, t: L(`Asosiy rang: \`${o.rang}\` ✓`, `Основной цвет: \`${o.rang}\` ✓`), v: o.rang };
  if (o.tugma == null) r.tugma = { ok: false, t: L("Tugma topilmadi — `<a class=\"btn\" …>` qatorini o'chirmang", 'Кнопка не найдена — не удаляйте строку `<a class="btn" …>`') };
  else if (!o.tugma || bosh('tugma').includes(o.tugma)) r.tugma = { ok: false, t: L("Tugmada hali «Tugma matni» turibdi — o'z yozuvingizni yozing", 'На кнопке всё ещё «Текст кнопки» — напишите свою надпись') };
  else if (o.tugma.length > 24) r.tugma = { ok: false, t: L(`Tugma yozuvi 24 belgidan uzun (${o.tugma.length}) — qisqaroq yozing`, `Надпись кнопки длиннее 24 знаков (${o.tugma.length}) — напишите короче`) };
  else if (raqamBor(o.tugma)) r.tugma = { ok: false, t: L("Tugmada telefon raqamga o'xshash son bor — uni olib tashlang: sayt linkini olgan har kim ko'radi", 'На кнопке число, похожее на номер телефона, — уберите его: его увидит любой, у кого есть ссылка') };
  else r.tugma = { ok: true, t: L(`Tugma: «${o.tugma}» ✓`, `Кнопка: «${o.tugma}» ✓`), v: o.tugma };
  const nm = o.rasm != null && /^([a-z]+)\.svg$/i.exec(o.rasm.trim());
  if (o.rasm == null) r.rasm = { ok: false, t: L("`<img>` topilmadi — `<img class=\"pic\" …>` qatorini o'chirmang", '`<img>` не найден — не удаляйте строку `<img class="pic" …>`') };
  else if (o.rasm.trim() === 'photo.svg') r.rasm = { ok: false, t: L("Rasm hali `photo.svg` — galereyadan nom tanlang, masalan `cup.svg`", 'Картинка всё ещё `photo.svg` — выберите имя в галерее, например `cup.svg`') };
  else if (!nm || !rasmBormi(nm[1].toLowerCase())) r.rasm = { ok: false, t: L(`\`${qisqa(o.rasm, 24)}\` — bunday rasm yo'q. Galereyadagi nomlardan birini yozing`, `\`${qisqa(o.rasm, 24)}\` — такой картинки нет. Напишите одно из имён в галерее`) };
  else r.rasm = { ok: true, t: L(`Rasm: \`${nm[1].toLowerCase()}.svg\` — ${tx(RASM_NOMI[nm[1].toLowerCase()])} ✓`, `Картинка: \`${nm[1].toLowerCase()}.svg\` — ${tx(RASM_NOMI[nm[1].toLowerCase()], 'ru')} ✓`), v: nm[1].toLowerCase() };
  return { ...r, oqi: o, soni: ['sarlavha', 'rang', 'tugma', 'rasm'].filter(k => r[k].ok).length };
}

// ---------------------------------------------------------------------------
// 3-EKRAN: namuna javob — 4 qism bayrog'i (nima, kim, korinish, bolim) → 16 xil sayt
// ---------------------------------------------------------------------------
export const AI_NOM = { uz: 'Kompaniya nomi', ru: 'Название компании' };
export const AI_GAP = { uz: 'Saytimizga xush kelibsiz!', ru: 'Добро пожаловать на наш сайт!' };
export const AI_TUGMA = { uz: 'Batafsil', ru: 'Подробнее' };
export const AI_MENU = { uz: 'Bosh sahifa · Biz haqimizda · Aloqa', ru: 'Главная · О нас · Контакты' };
export const AI_BOLIM = [{ uz: 'Xizmatlarimiz', ru: 'Наши услуги' }, { uz: 'Sifat · Tezlik · Ishonch', ru: 'Качество · Скорость · Надёжность' }];
export function namunaJavob(g, f, til = 'uz') {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  const kim = Number.isInteger(g.kim) ? g.kim : 0;
  let s = saytKodi(M.id, kim, {
    nom: f.nima ? (g.nom || mavzuNom(M, til)) : tx(AI_NOM, til),
    rang: f.korinish ? (g.rang || M.rang) : AI_RANG,
    tugma: f.kim ? tx(M.tugma, til) : tx(AI_TUGMA, til),
    rasm: f.nima ? M.rasm[0] : 'photo',
    gap: f.kim ? tx(M.kim[kim].gap, til) : tx(AI_GAP, til),
  }, til);
  if (!f.korinish) s = s.replace('border-radius: 30px;', 'border-radius: 4px;').replace('padding: 14px 28px;', 'padding: 6px 12px;');
  if (!f.nima) s = s.replace('<header>', `<header>\n  <nav style="font-size: 13px; margin: -16px 0 16px; opacity: .85;">${tx(AI_MENU, til)}</nav>`);
  if (!f.bolim) s = s.replace(/<section class="stats">[\s\S]*<\/section>\s*$/, `<section id="more">\n  <h2>${tx(AI_BOLIM[0], til)}</h2>\n  <p>${tx(AI_BOLIM[1], til)}</p>\n</section>`);
  return s;
}

// ---------------------------------------------------------------------------
// 5-EKRAN: prompt — 6 qator (MD 5-ekran). Qismlar: { k, yorliq, matn } — yorliq rangli, matn ichida g'oya qiymatlari
// ---------------------------------------------------------------------------
export function promptQatorlari(g, til = 'uz') {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  const kim = Number.isInteger(g.kim) ? g.kim : 0;
  const R = RANG[g.rang] || RANG[M.rang];
  const nom = g.nom || mavzuNom(M, til);
  return [
    { k: 'bosh', matn: til === 'ru' ? 'Сделай сайт.' : 'Sayt qil.' },
    { k: 'nima', matn: til === 'ru' ? `Что: «${nom}» — одностраничный сайт ${tx(M.tavsif, til)}.` : `Nima: «${nom}» — ${tx(M.tavsif, til)} uchun bitta sahifali sayt.`, q: { nom, mavzu: tx(M.tavsif, til) } },
    { k: 'kim', matn: til === 'ru' ? `Для кого: ${tx(M.kim[kim].t, til)}.` : `Kim uchun: ${tx(M.kim[kim].t, til)}.`, q: { kim: tx(M.kim[kim].t, til) } },
    { k: 'korinish', matn: til === 'ru' ? `Как выглядит: красиво смотрится на телефоне; основной цвет — ${tx(R.nom, til).toLowerCase()} (${R.kod}); кнопка большая и круглая; текст на русском языке.` : `Qanday ko'rinishda: telefonda chiroyli ko'rinsin; asosiy rang — ${tx(R.nom, til).toLowerCase()} (${R.kod}); tugma katta va yumaloq; matn o'zbek tilida.`, q: { rang: `${tx(R.nom, til).toLowerCase()} (${R.kod})` } },
    { k: 'bolim', matn: til === 'ru' ? `Разделы: сверху картинка, название, короткая фраза и кнопка «${tx(M.tugma, til)}»; ниже 3 карточки с числами (${tx(M.raqamlar, til)}); в конце раздел «${tx(M.qosh[0], til)}».` : `Bo'limlar: tepada rasm, nom, qisqa gap va «${tx(M.tugma, til)}» tugmasi; ostida 3 ta raqamli karta (${tx(M.raqamlar, til)}); oxirida «${tx(M.qosh[0], til)}» bo'limi.` },
    { k: 'talab', matn: til === 'ru' ? 'Требования: только один HTML-файл, CSS внутри этого файла, без библиотек; вместо фото нарисуй простой SVG; не пиши номер телефона и адрес; дай код полностью одним блоком.' : 'Talablar: faqat bitta HTML fayl, CSS shu faylning ichida, kutubxonasiz; rasm o\'rniga oddiy SVG chiz; telefon raqam va manzil yozma; kodni bitta blokda to\'liq ber.' },
  ];
}
export const promptMatni = (g, til = 'uz') => promptQatorlari(g, til).map(q => q.matn).join('\n');

// ---------------------------------------------------------------------------
// LINK — { m, n, g, r, t, p } → base64url(JSON) # dan keyin (serverga bormaydi; ASOS 6)
// ---------------------------------------------------------------------------
const b64url = (str) => {
  const bytes = new TextEncoder().encode(str);
  let bin = ''; for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64urlOch = (s) => {
  const t = String(s).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(t + '==='.slice((t.length + 3) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
};
const kes = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
// Sayt kodi + g'oya → link ma'lumoti (har maydon chegaralangan va tekshirilgan)
export function saytData(kod, g = {}, til = 'uz') {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  const o = kod ? saytOqi(kod) : {};
  const nm = o.rasm && /^([a-z]+)\.svg$/i.exec(o.rasm.trim());
  return {
    m: M.id,
    n: kes(o.nom || g.nom || mavzuNom(M, til), 40),
    g: kes(o.gap || tx(M.kim[Number.isInteger(g.kim) ? g.kim : 0].gap, til), 90),
    r: o.rang && rangTogri(o.rang) && !/^gr[ae]y$/i.test(o.rang) ? kes(o.rang, 24) : (g.rang || M.rang),
    t: kes(o.tugma || tx(M.tugma, til), 24),
    p: nm && rasmBormi(nm[1].toLowerCase()) ? nm[1].toLowerCase() : (kod ? 'photo' : M.rasm[0]),
    ...(til === 'ru' ? { l: 'ru' } : {}),
  };
}
// Link ma'lumotidan sayt kodi — har maydon qayta tekshiriladi va HTML sifatida emas, matn sifatida qo'yiladi
const htmlMatn = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function dataTozala(d) {
  if (!d || typeof d !== 'object') return null;
  const M = MAVZU[d.m] || MAVZU[NAMUNA_MAVZU];
  const rang = typeof d.r === 'string' && /^[#a-z0-9]+$/i.test(d.r.trim()) && rangTogri(d.r) ? d.r.trim() : M.rang;
  const til = d.l === 'ru' ? 'ru' : 'uz';
  return { m: M.id, n: kes(d.n, 40) || mavzuNom(M, til), g: kes(d.g, 90), r: rang, t: kes(d.t, 24) || tx(M.tugma, til), p: typeof d.p === 'string' && (rasmBormi(d.p) || d.p === 'photo') ? d.p : M.rasm[0], ...(til === 'ru' ? { l: 'ru' } : {}) };
}
export function dataKodi(d, til) {
  const x = dataTozala(d);
  if (!x) return null;
  if (!til) til = x.l === 'ru' ? 'ru' : 'uz';
  return saytKodi(x.m, 0, { nom: htmlMatn(x.n), gap: htmlMatn(x.g), rang: x.r, tugma: htmlMatn(x.t), rasm: x.p }, til);
}
export const linkYasa = (d) => `${SAYT_MANZIL}/${LINK_SAHIFA}#${b64url(JSON.stringify(d))}`;
export function linkOqi(hash) {
  try {
    const h = String(hash ?? (typeof location !== 'undefined' ? location.hash : '')).replace(/^#/, '');
    if (!h) return null;
    const d = JSON.parse(b64urlOch(h));
    return d && typeof d === 'object' && !Array.isArray(d) ? d : null;
  } catch (_) { return null; }
}
