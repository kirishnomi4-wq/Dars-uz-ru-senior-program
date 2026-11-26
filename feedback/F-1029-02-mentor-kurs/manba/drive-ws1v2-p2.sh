#!/usr/bin/env bash
# WebSocket-1 v2 · 2-topshiriq «socket.io tilida» (F-1125-01, 26.11): AI yozgan panellarni HAQIQIY baza, bot oqimi va brauzer bilan sinash.
# AI'lar o'zi bazasiz sinagan. Qolip — drive-ws1v2-ai.sh (04.11). Nusxalar: $S/ws1p2-<ai>/OrderBotNest (ws1-start, git tarixsiz, `baza` tegi).
# ISHLATISH (repo ildizidan): S=<scratchpad> bash feedback/F-1029-02-mentor-kurs/manba/drive-ws1v2-p2.sh ai1 ai2
# Har nusxa: diff · tsc · npm test · npm run smoke (vaqtinchalik PostgreSQL 18) · socket.io klienti (tokensiz, noto'g'ri, manzilda, to'g'ri + bot buyurtma)
# · ro'yxat GET (tokensiz / to'g'ri) · panel headless Chrome'da (ulanish, buyurtma, server Ctrl+C va qayta yonishi). Natija: manba/ws1v2-ai/p2/<ai>/
set -u
M=$(cd "$(dirname "$0")" && pwd); AIO=$M/ws1v2-ai/p2
S="${S:?S=scratchpad kerak}"; W=$S/ws1v2-p2-run; mkdir -p "$W"
SOCK=/tmp/ws1v2p2-sock; mkdir -p "$SOCK"; B=/usr/lib/postgresql/18/bin; PGP=5441
export LC_MESSAGES=C LANG=C.UTF-8 NO_COLOR=1 FORCE_COLOR=0 TERM=dumb
export BOT_TOKEN=123:SOXTA ADMIN_TELEGRAM_IDS=111 DB_LOGGING=false PORT=3100
export ADMIN_TOKEN=panel-sir ADMIN_PANEL_TOKEN=panel-sir PANEL_TOKEN=panel-sir TOKEN=panel-sir
# AI'ga xos: socket.io manzili (namespace), ro'yxat GET, token sarlavhasi, panel sahifasi va uning selektorlari (AI kodidan o'qilgan)
declare -A NSP=([ai1]=/admin [ai2]=/) LIST=([ai1]=/admin/orders [ai2]=/admin/orders) HDR=([ai1]="Authorization: Bearer panel-sir" [ai2]="Authorization: Bearer panel-sir")
declare -A PANEL=([ai1]=/admin [ai2]=/admin/panel) PSEL=([ai1]="#token #login>button #state" [ai2]="#token #connect #stateText")
pgstop(){ [ -d "$W/data" ] && $B/pg_ctl -D "$W/data" -m fast stop >/dev/null 2>&1; }
SPID=""
srv_start(){ node "$M/ws1v2-server.cjs" "$@" > "$W/srv.log" 2>&1 & SPID=$!; for i in $(seq 1 100); do grep -q "ishlayapti" "$W/srv.log" && return 0; kill -0 "$SPID" 2>/dev/null || break; sleep 0.2; done; echo "SERVER YONMADI:"; tail -5 "$W/srv.log"; return 1; }
srv_stop(){ [ -n "$SPID" ] && kill "$SPID" 2>/dev/null; wait "$SPID" 2>/dev/null; SPID=""; }
srvlog(){ grep -vE "^\s*$" "$W/srv.log" | sed -E 's/^\[Nest\] [0-9]+  - [0-9/,: APM]+ +//; s/ +\+[0-9]+ms$//' | grep -vE "InstanceLoader|RoutesResolver|RouterExplorer|Starting Nest|successfully started|Mapped \{|subscribed to"; }
trap 'srv_stop; pgstop' EXIT
pgstop; [ -d "$W/data" ] && mv "$W/data" "$W/data-eski-$(date +%s)"
$B/initdb -D "$W/data" -U postgres --auth=trust --encoding=UTF8 --locale=C.UTF-8 >"$W/initdb.log" 2>&1 || exit 1
$B/pg_ctl -D "$W/data" -o "-p $PGP -c listen_addresses=127.0.0.1 -c unix_socket_directories=$SOCK" -l "$W/pg.log" -w start >/dev/null || exit 1
for n in "$@"; do
  C=$S/ws1p2-$n/OrderBotNest; O=$AIO/$n; mkdir -p "$O"; cd "$C" || continue
  $B/psql -h 127.0.0.1 -p $PGP -U postgres -d postgres -qc "DROP DATABASE IF EXISTS shop_$n WITH (FORCE);" -c "CREATE DATABASE shop_$n TEMPLATE template0;"
  export DATABASE_URL="postgresql://postgres@127.0.0.1:$PGP/shop_$n"
  git status --short -uall -- . ':!node_modules' > "$O/git-status.txt"; git add -A -N . ; git diff --stat -- . ':!package-lock.json' > "$O/diff-stat.txt"; git diff -- . ':!package-lock.json' > "$O/diff.patch"; git reset -q
  { echo '$ npx tsc --noEmit'; npx tsc --noEmit 2>&1 | tail -5; echo "[chiqish kodi: ${PIPESTATUS[0]}]"; echo; echo '$ npm test'; npx jest 2>&1 | grep -E "^(PASS|FAIL)|^Tests:|●" ; } > "$O/01-tsc-test.txt"
  { echo "\$ npm run smoke   # haqiqiy PostgreSQL 18"; npm run -s smoke 2>&1 | grep -vE "^\s*$|^>" | tail -14; } > "$O/02-smoke.txt"
  npx nest build >/dev/null 2>&1; srv_start jim && srv_stop; npm run -s seed >/dev/null 2>&1
  U="http://localhost:3100${NSP[$n]%/}"; [ "${NSP[$n]}" = "/" ] && U="http://localhost:3100"
  srv_start jim || continue
  { for r in yoq notogri manzilda; do echo "# rejim: $r"; node "$M/ws1v2-p2-klient.cjs" "$U" $r 2; echo; done
    echo "# ro'yxat GET ${LIST[$n]} — tokensiz"; curl -s -o /dev/null -w "HTTP %{http_code}\n" "http://localhost:3100${LIST[$n]}"
    echo "# ro'yxat GET ${LIST[$n]} — noto'g'ri token"; curl -s -o /dev/null -w "HTTP %{http_code}\n" -H "${HDR[$n]/panel-sir/notogri}" "http://localhost:3100${LIST[$n]}"
    echo "# ro'yxat GET ${LIST[$n]} — to'g'ri token"; curl -s -w "\nHTTP %{http_code}\n" -H "${HDR[$n]}" "http://localhost:3100${LIST[$n]}" | cut -c1-300
  } > "$O/03-token.txt" 2>&1
  srv_stop; srv_start buyurtma 2500 || continue
  { echo "# rejim: togri — 2.5 s dan keyin Bobur buyurtma beradi, 2 s dan keyin admin tasdiqlaydi"; node "$M/ws1v2-p2-klient.cjs" "$U" togri 7
    echo; echo "# Server logi"; srvlog; } > "$O/04-token-hodisa.txt" 2>&1
  srv_stop
  read -r PT PB PH <<< "${PSEL[$n]}"
  { echo "# panel: http://localhost:3100${PANEL[$n]} · token $PT · tugma $PB · holat $PH"; node "$M/ws1v2-p2-panel.mjs" "http://localhost:3100${PANEL[$n]}" "$PT" "$PB" "$PH" "$O/05-panel"; } > "$O/05-panel.txt" 2>&1
  echo "$n tayyor"; head -3 "$O/01-tsc-test.txt"; grep -E "^Tests:" "$O/01-tsc-test.txt"; tail -1 "$O/02-smoke.txt"; grep -c HOLAT "$O/05-panel.txt"
done
