// ============================================================
//  20 (saytda) · Tekshiruv 5 — 2-AI paneli (socket.io tilida): qaysi satr server o'chganda «ulanmagan» qo'yadi (F-1125-01, M56; MD «## AI-T5»)
//  Matn shu yerda (generator o'qimaydi), RU — t(). Haqiqiy kod: feedback/F-1029-02-mentor-kurs/manba/ws1v2-ai/p2/ai2/orders-panel.html
//  110–125 (aynan, dasturda ko'chirilgan). Haqiqiy brauzerda (ws1v2-p2-panel.mjs): server Ctrl+C → 16 s «ulanmagan», socket.io o'zi urinib ulandi (p2/ai2/05-panel.txt).
//  Tuzatish yurgizilgan: 118 → socket.active bilan — «ulanmoqda», keyin «ulangan» (p2/ai2/06-tuzatish-panel.txt). Explorer yo'q (M61-3).
// ============================================================
const LC5_SRC = [
  [110, "        socket = io({ auth: { token: token }, reconnectionAttempts: 10 });"],
  [111, "        setState('connecting');"],
  [112, "        say('');"],
  [113, ""],
  [114, "        socket.on('connect', function () { setState('connected'); say(''); loadOrders(); });"],
  [115, "        socket.on('order:changed', function () { loadOrders(); });"],
  [116, "        socket.on('connect_error', function (err) {"],
  [117, "          // Server tokenni rad etdi (yoki tarmoq yo'q) — socket o'zi qayta urinmaydi"],
  [118, "          setState('disconnected');"],
  [119, "          say(err && err.message === 'UNAUTHORIZED' ? 'Token noto\\'g\\'ri — ulanish rad etildi' : 'Ulanib bo\\'lmadi');"],
  [120, "        });"],
  [121, "        socket.on('disconnect', function () {"],
  [122, "          // socket.active = true bo'lsa, kutubxona o'zi qayta ulanmoqda"],
  [123, "          setState(socket.active ? 'connecting' : 'disconnected');"],
  [124, "        });"],
  [125, "        socket.io.on('reconnect_attempt', function () { setState('connecting'); });"]
];
// 119-satr 1280 da uzun — matn o'zgarmaydi, faqat tor ekranda keyingi qatorga o'tadi (M61-3)
const WRAP = (h) => '<span style="white-space:pre-wrap;overflow-wrap:anywhere">' + h + '</span>';
const LC5_H = (s) => (s.length > 100 ? WRAP(tsH(s)) : tsH(s));
const LC5_LINES = LC5_SRC.map(([n, s]) => ({ n, h: !s ? '' : ruHl(LC5_H, s, LC5_H(s)) })); // F-1127-30: RU — o'ralgan HTML ham almashadi (izoh, xabar matni)
const LC5_TARGET = LC5_LINES.findIndex((l) => l.n === 118);
const LC5_FIXED = LC5_LINES.flatMap((l) => (l.n === 118 ? [{ ...l, n: '', gone: true }, { n: 118, neu: true, h: tsLine("          setState(socket.active ? 'connecting' : 'disconnected');") }] : [l]));
// Natija — haqiqiy brauzer, server Ctrl+C, 12 s, qayta yondi (05-panel.txt, 06-tuzatish-panel.txt); funksiya — t() til tanlangandan keyin
const LC5_RUN = () => [
  { n: '', h: t('<span class="p">AI yozgani</span> · server to\'xtadi → <span class="er">ulanmagan 16 s</span> (socket.io shu vaqt 4 marta urindi) → ulangan', '<span class="p">как написал AI</span> · сервер остановлен → <span class="er">«не подключено» 16 с</span> (socket.io за это время пробовал 4 раза) → «подключено»') },
  { n: '', h: t('<span class="p">tuzatilgani</span> · server to\'xtadi → <span class="ok">ulanmoqda 16 s</span> → ulangan (o\'zi, hech narsa bosilmadi)', '<span class="p">исправленный</span> · сервер остановлен → <span class="ok">«подключается» 16 с</span> → «подключено» (сам, ничего не нажимали)') },
];
function ScreenAI5(p) {
  return <LineCheck {...p} kicker={t('Tekshiruv 5', 'Проверка 5')} eyebrow={t('Tekshiruv · 5 / 5 — qaysi satr?', 'Проверка · 5 / 5 — какая строка?')}
    title={t("Server 12 soniya o'chdi. socket.io o'zi qayta urinib ulandi, lekin 2-AI paneli 16 soniya «ulanmagan» ko'rsatdi. Qaysi satr?", 'Сервер был выключен 12 секунд. socket.io сам пробовал снова и подключился, но панель 2-го AI 16 секунд показывала «не подключено». Какая строка?')}
    task={t("Qoida (13-ekran): uzilish yoki xato bo'lsa, <code>active</code> bo'lsa «ulanmoqda», bo'lmasa «ulanmagan». Bu 2-AI ning socket.io tilidagi topshiriqdagi paneli. Haqiqiy brauzerda serverni o'chirib-yoqdik. <b>Qaysi satr holatni noto'g'ri qo'yadi? Bosing.</b>", 'Правило (13-й экран): при разрыве или ошибке — если <code>active</code>, то «подключается», иначе «не подключено». Это панель 2-го AI из задания на языке socket.io. В настоящем браузере мы выключили и включили сервер. <b>Какая строка ставит состояние неправильно? Нажмите.</b>')}
    q={t("Beshinchi, oxirgi tekshiruv. Bu ikkinchi AI socket.io tilidagi topshiriqda yozgan panel. Haqiqiy brauzerda serverni o'chirib, o'n ikki soniyadan keyin yoqdik. Socket.io o'zi qayta urindi va ulandi, lekin panel o'n olti soniya ulanmagan deb turdi. Qaysi satr holatni noto'g'ri qo'yadi? O'sha satrni bosing.", 'Пятая, последняя проверка. Это панель, которую второй AI написал в задании на языке socket.io. В настоящем браузере мы выключили сервер и через двенадцать секунд включили. Socket.io сам пробовал снова и подключился, но панель шестнадцать секунд показывала «не подключено». Какая строка ставит состояние неправильно? Нажмите на эту строку.')}
    file={t('orders-panel.html · 2-AI, socket.io tilida', 'orders-panel.html · 2-й AI, на языке socket.io')} lines={LC5_LINES} target={LC5_TARGET}
    fixed={LC5_FIXED} fixedExtra={[{ file: t('haqiqiy brauzer · server Ctrl+C, 12 s, qayta yondi', 'настоящий браузер · сервер Ctrl+C, 12 с, снова включён'), lines: LC5_RUN() }]}
    ok={t("To'g'ri. Bir yuz o'n sakkizinchi satr har qanday ulanish xatosida ulanmagan qo'yadi. Ustidagi izoh qayta urinmaydi deydi, lekin server o'chganda socket.io qayta urinadi, active true. Pastdagi disconnect satrida AI active'ni tekshirgan, bu yerda unutgan. Tuzatdik: xuddi shu sinovda panel ulanmoqda dedi va o'zi ulandi. Demak, AI panelini serverni o'chirib-yoqib, brauzerda tekshiring.", 'Верно. Строка сто восемнадцать при любой ошибке подключения ставит «не подключено». Комментарий над ней говорит, что повторов не будет, но когда сервер выключен, socket.io пробует снова, active true. В строке disconnect ниже AI проверил active, а здесь забыл. Исправили: в той же проверке панель показала «подключается» и подключилась сама. Итак, панель от AI проверяйте в браузере, выключая и включая сервер.')}
    okShort={<span dangerouslySetInnerHTML={html(t("118-satr: <code>connect_error</code> da doim «ulanmagan». Server o'chganda socket.io qayta urinadi (<code>active=true</code>). <code>socket.active ? 'connecting' : 'disconnected'</code> bilan — «ulanmoqda», keyin o'zi «ulangan».", "Строка 118: в <code>connect_error</code> всегда «не подключено». Когда сервер выключен, socket.io пробует снова (<code>active=true</code>). С <code>socket.active ? 'connecting' : 'disconnected'</code> — «подключается», потом сам «подключено»."))} />}
    hint={t("Bu satr holatni to'g'ri qo'yadi yoki holatga tegmaydi. Ulanish xatosi kelganda holatni qaysi satr qo'yadi va u active'ga qaraydimi?", 'Эта строка ставит состояние правильно или не трогает его. Какая строка ставит состояние при ошибке подключения, и смотрит ли она на active?')} />;
}
