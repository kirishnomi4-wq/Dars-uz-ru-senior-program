#!/usr/bin/env bash
# WebSocket-1 v2 · 2-topshiriq: AI panelidagi bitta satrni tuzatib, XUDDI SHU panel sinovini qayta yurgizish (F-1125-01, 26.11).
# ISHLATISH (repo ildizidan): S=<scratchpad> bash .../drive-ws1v2-p2-tuzatish.sh <ai> <fayl (nusxaga nisbatan)> <satr-raqami> '<eski satr>' '<yangi satr>'
# AI nusxasi o'zgarmaydi: $S/ws1p2-<ai>-tuzatish ga to'liq nusxa olinadi, faqat shu satr almashtiriladi (satr aynan mos kelmasa — to'xtaydi).
set -u
M=$(cd "$(dirname "$0")" && pwd); n=$1 F=$2 L=$3 ESKI=$4 YANGI=$5
S="${S:?S=scratchpad kerak}"; W=$S/ws1v2-p2-run; O=$M/ws1v2-ai/p2/$n; C=$S/ws1p2-$n-tuzatish
SOCK=/tmp/ws1v2p2-sock; mkdir -p "$SOCK"; B=/usr/lib/postgresql/18/bin; PGP=5441
export LC_MESSAGES=C LANG=C.UTF-8 NO_COLOR=1 FORCE_COLOR=0 TERM=dumb
export BOT_TOKEN=123:SOXTA ADMIN_TELEGRAM_IDS=111 DB_LOGGING=false PORT=3100
export ADMIN_TOKEN=panel-sir ADMIN_PANEL_TOKEN=panel-sir PANEL_TOKEN=panel-sir TOKEN=panel-sir
[ -e "$C" ] && { echo "$C bor — boshqa nom bering yoki eskisini qo'lda olib tashlang"; exit 1; }
cp -a "$S/ws1p2-$n" "$C"; cd "$C/OrderBotNest" || exit 1
python3 - "$F" "$L" "$ESKI" "$YANGI" <<'PY' || exit 1
import sys, pathlib
f, n, a, b = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
p = pathlib.Path(f); L = p.read_text().split('\n')
if L[n-1].strip() != a.strip(): sys.exit(f'{f}:{n} kutilgan satr emas: {L[n-1]!r}')
L[n-1] = L[n-1][:len(L[n-1]) - len(L[n-1].lstrip())] + b.strip(); p.write_text('\n'.join(L)); print(f'{f}:{n} almashtirildi')
PY
(cd "$S" && diff -u "ws1p2-$n/OrderBotNest/$F" "ws1p2-$n-tuzatish/OrderBotNest/$F") > "$O/06-tuzatish.diff"  # AI fayli yangi (git kuzatmaydi) — diff -u
$B/pg_ctl -D "$W/data" -o "-p $PGP -c listen_addresses=127.0.0.1 -c unix_socket_directories=$SOCK" -l "$W/pg.log" -w start >/dev/null || exit 1
trap '$B/pg_ctl -D "$W/data" -m fast stop >/dev/null 2>&1' EXIT
export DATABASE_URL="postgresql://postgres@127.0.0.1:$PGP/shop_$n"
npx nest build >/dev/null 2>&1 || { echo "build yiqildi"; exit 1; }
read -r PT PB PH PANEL <<< "$6"
{ echo "# TUZATILGAN nusxa: $F:$L — «$ESKI» → «$YANGI»"; echo "# panel: http://localhost:3100$PANEL · token $PT · tugma $PB · holat $PH"
  node "$M/ws1v2-p2-panel.mjs" "http://localhost:3100$PANEL" "$PT" "$PB" "$PH" "$O/06-tuzatish-panel"; } > "$O/06-tuzatish-panel.txt" 2>&1
grep -E "HOLAT|to'xtatildi|qayta ishga" "$O/06-tuzatish-panel.txt"
