// WebSocket-1 v2 · 2-topshiriq (F-1125-01, 26.11): AI yozgan socket.io gateway'ni tashqaridan sinash — o'quvchi klienti (ws1-klient.js) qoidasi bilan.
// ISHLATISH: node ws1v2-p2-klient.cjs <url> <rejim> <soniya> [namespace]
//   rejim: yoq — tokensiz · notogri — auth.token noto'g'ri · manzilda — token faqat ?token= da (auth yo'q) · togri — auth.token to'g'ri
// Har hodisa vaqt bilan; kelgan hodisalarning to'liq tarkibi (JSON) yoziladi — konvertmi yoki butun buyurtmami, ko'rinsin.
const { io } = require('/home/kali/Desktop/order-bot/node_modules/socket.io-client'); // 4.8.4 — AI nusxalaridagi bilan bir xil
const [url, rejim, sek = '5'] = process.argv.slice(2);
const TOKEN = process.env.TOKEN || 'panel-sir';
const opts = { reconnection: false, transports: ['websocket'] };
let manzil = url;
if (rejim === 'notogri') opts.auth = { token: 'notogri' };
if (rejim === 'togri') opts.auth = { token: TOKEN };
if (rejim === 'manzilda') manzil = url + (url.includes('?') ? '&' : '?') + 'token=' + TOKEN;
const t0 = Date.now();
const yoz = (m) => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(5)}s  ${m}`);
yoz(`ulanmoqda… ${manzil}${opts.auth ? '  auth: ' + JSON.stringify(opts.auth) : '  (auth yo\'q)'}`);
const s = io(manzil, opts);
s.on('connect', () => yoz(`connect · ulangan (id ${s.id})`));
s.on('connect_error', (e) => yoz(`connect_error: ${e.message}${e.data ? ' ' + JSON.stringify(e.data) : ''} · active=${s.active}`));
s.on('disconnect', (r) => yoz(`disconnect: ${r} · active=${s.active}`));
s.onAny((ev, ...a) => yoz(`hodisa «${ev}»: ${a.map((x) => JSON.stringify(x)).join(' ')}`));
setTimeout(() => { s.close(); yoz('— klient yopildi'); process.exit(0); }, Number(sek) * 1000);
