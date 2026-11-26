// ============================================================
//  20 (saytda) · Tekshiruv 5 — 2-AI (oddiy topshiriq): qaysi satr ochilishda ortiqcha GET yuboradi (F-1125-01, M56; MD «## AI-T5»)
//  Matn shu yerda (generator o'qimaydi), RU — t(). Haqiqiy kod: feedback/F-1029-02-mentor-kurs/manba/ws2v2-ai/ai2/admin-p1-tiklangan.html
//  (ws2-start + ai2/diff.patch) 87–90, 93, 97–98, 108–112 aynan, oraliqlar «…». Brauzer logi (ai2/01): GET (1) → WebSocket ochildi → GET (2).
//  Tuzatish — o'sha AI 2-topshiriqda o'zi qilgan (p2/ai2/admin.html): ochilishda 1 GET (p2/ai2/02-takror.txt). Explorer yo'q (M61-3).
// ============================================================
const LC5_SRC = [
  [87, "  function ulan() {"],
  [88, "    if (ulanish) ulanish.close();"],
  [89, "    ulanish = io({ auth: { token } });"],
  [90, "    holatQoy('ulanmoqda');"],
  [null, null],
  [93, "    ulanish.on('connect', () => { holatQoy('ulangan'); yukla(); });"],
  [null, null],
  [97, "    ulanish.on('order-changed', () => yukla());"],
  [98, "  }"],
  [null, null],
  [108, "  if (token) {"],
  [109, "    el('token').value = token;"],
  [110, "    yukla();"],
  [111, "    ulan();"],
  [112, "  }"]
];
const LC5_LINES = LC5_SRC.map(([n, s]) => (n == null ? { n: '', h: '<span class="cm">…</span>' } : { n, h: s ? tsLine(s) : '' }));
const LC5_TARGET = LC5_LINES.findIndex((l) => l.n === 110);
// 111 — o'sha AI 2-topshiriqda yozgan satr (p2/ai2/admin.html, aynan)
const LC5_P2_111 = "    ulan(); // sahifa ochilganda bitta GET — connect'dan keyin";
const LC5_FIXED = LC5_LINES.map((l) => (l.n === 110 ? { ...l, n: '', gone: true } : l.n === 111 ? { n: 111, neu: true, h: tsLine(LC5_P2_111) } : l));
// Natija — haqiqiy brauzer, sahifa saqlangan token bilan ochildi (ai2/01, p2/ai2/02); funksiya — t() til tanlangandan keyin
const LC5_RUN = () => [
  { n: '', h: t('<span class="p">AI yozgani</span> · sahifa ochildi → <span class="er">GET (1)</span> → WebSocket ochildi → GET (2)', '<span class="p">как написал AI</span> · страница открыта → <span class="er">GET (1)</span> → WebSocket открыт → GET (2)') },
  { n: '', h: t('<span class="p">2-topshiriqda o\'sha AI</span> · WebSocket ochildi → <span class="ok">GET (1)</span> · server qayta yongach #2 ro\'yxatda', '<span class="p">тот же AI во 2-м задании</span> · WebSocket открыт → <span class="ok">GET (1)</span> · после перезапуска сервера #2 в списке') },
];
function ScreenAI5(p) {
  return <LineCheck {...p} kicker={t('Tekshiruv 5', 'Проверка 5')} eyebrow={t('Tekshiruv · 5 / 5 — qaysi satr?', 'Проверка · 5 / 5 — какая строка?')}
    title={t("Sahifa ochilganda Network'da ikkita GET /admin/orders — biri WebSocket ochilishidan oldin. 2-AI tuzatgan faylda qaysi satr endi ortiqcha?", 'При открытии страницы в Network два GET /admin/orders — один до открытия WebSocket. Какая строка в файле, исправленном 2-м AI, теперь лишняя?')}
    task={t("Qoida (12-ekrandagi GET sanash): ro'yxat <code>connect</code> da va hodisada so'raladi — ochilishda bitta GET. Bu 2-AI ning oddiy topshiriqdagi fayli: u <code>connect</code> ga <code>yukla()</code> qo'shdi. Sahifa saqlangan token bilan ochildi. <b>Qaysi satr ortiqcha GET yuboradi? Bosing.</b>", 'Правило (подсчёт GET на 12-м экране): список запрашивается в <code>connect</code> и по событию — при открытии один GET. Это файл 2-го AI из простого задания: он добавил <code>yukla()</code> в <code>connect</code>. Страница открыта с сохранённым токеном. <b>Какая строка отправляет лишний GET? Нажмите.</b>')}
    q={t("Beshinchi, oxirgi tekshiruv. Bu ikkinchi AI oddiy topshiriqda tuzatgan panel. Sahifa saqlangan token bilan ochilganda brauzer logida ikkita GET: biri WebSocket ochilishidan oldin, biri connect'dan keyin. Qaysi satr endi ortiqcha so'rov yuboradi? O'sha satrni bosing.", 'Пятая, последняя проверка. Это панель, которую второй AI исправил в простом задании. При открытии страницы с сохранённым токеном в логе браузера два GET: один до открытия WebSocket, другой после connect. Какая строка теперь отправляет лишний запрос? Нажмите на эту строку.')}
    file={t('admin.html · 2-AI, oddiy topshiriq', 'admin.html · 2-й AI, простое задание')} lines={LC5_LINES} target={LC5_TARGET}
    fixed={LC5_FIXED} fixedExtra={[{ file: t('haqiqiy brauzer · sahifa saqlangan token bilan ochildi', 'настоящий браузер · страница открыта с сохранённым токеном'), lines: LC5_RUN() }]}
    ok={t("To'g'ri. Bir yuz o'ninchi satr sahifa ochilishi bilan ro'yxatni so'raydi, WebSocket hali ochilmagan. Keyin connect yana so'raydi: ikki GET. AI connect'ga yukla qo'shdi, lekin eskisini olib tashlamadi. Zarari kichik, bitta so'rov ortiqcha, xato emas. Socket.io tilidagi topshiriqda o'sha AI shu satrni o'zi olib tashladi: ochilishda bitta GET. Demak, AI qo'shgan satrni ham, endi keraksiz bo'lib qolgan satrni ham ko'ring.", 'Верно. Строка сто десять запрашивает список сразу при открытии страницы, WebSocket ещё не открыт. Потом connect запрашивает снова: два GET. AI добавил yukla в connect, но старый вызов не убрал. Вред небольшой, один лишний запрос, это не ошибка. В задании на языке socket.io тот же AI сам убрал эту строку: при открытии один GET. Итак, смотрите и строку, которую AI добавил, и строку, которая стала лишней.')}
    okShort={<span dangerouslySetInnerHTML={html(t("110-satr: <code>yukla()</code> WebSocket'dan oldin — ochilishda 2 GET. Ro'yxatni <code>connect</code> (93) so'raydi. 2-topshiriqda o'sha AI shu satrni olib tashladi: 1 GET.", 'Строка 110: <code>yukla()</code> до WebSocket — при открытии 2 GET. Список запрашивает <code>connect</code> (93). Во 2-м задании тот же AI убрал эту строку: 1 GET.'))} />}
    hint={t("Bu satr GET yubormaydi yoki uni ulanishdan keyin, kerakli joyda yuboradi. Sahifa ochilganda WebSocket ochilishidan oldin qaysi satr ishlaydi?", 'Эта строка не отправляет GET или отправляет его после подключения, где нужно. Какая строка выполняется при открытии страницы до открытия WebSocket?')} />;
}
