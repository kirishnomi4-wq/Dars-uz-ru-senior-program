#!/usr/bin/env bash
# WebSocket-2 v2 · 2-topshiriq «socket.io tilida» (F-1125-01, 26.11): AI tuzatgan panellarni HAQIQIY baza, bot oqimi va brauzerda sinash.
# Qolip — drive-ws2v2.sh (04.11): o'sha server (ws2v2-server.cjs: SIGUSR2 = Bobur buyurtma, navbat0 = o'chiq paytda yozilgan buyurtma
# port ochilishidan oldin), panel (ws2v2-panel.mjs — har GET /admin/orders sanaladi), proksi (ws2v2-proksi.cjs), PostgreSQL 18 vaqtinchalik.
# Nusxalar: $S/ws2p2-<ai>/OrderBotNest (ws2-start fb8b8b4, git tarixsiz, `baza` tegi). Server kodi AI'da o'zgarmasligi kerak — seed ham shu nusxadan.
# ISHLATISH (repo ildizidan): S=<scratchpad> bash feedback/F-1029-02-mentor-kurs/manba/drive-ws2v2-p2.sh ai1 ai2
# Natija: manba/ws2v2-ai/p2/<ai>/ — git-status, diff, 01-qayta-ishga (navbat0), 02-takror (2 qayta ulanish → GET soni), 03-tarmoq (proksi), 04-notogri (token)
set -u
M=$(cd "$(dirname "$0")" && pwd); SS="${S:?S=scratchpad kerak}"; S=$SS/ws2v2-p2; mkdir -p "$S"
SOCK=/tmp/ws2v2p2-sock; mkdir -p "$SOCK"; B=/usr/lib/postgresql/18/bin; PGP=5442
export LC_MESSAGES=C LANG=C.UTF-8 NO_COLOR=1 FORCE_COLOR=0 TERM=dumb
export DATABASE_URL="postgresql://postgres@localhost:$PGP/shop" BOT_TOKEN=123:SOXTA ADMIN_TELEGRAM_IDS=111 DB_LOGGING=false
export ADMIN_PANEL_TOKEN=panel-sir PORT=3100
pgstop(){ [ -d "$S/data" ] && $B/pg_ctl -D "$S/data" -m fast stop >/dev/null 2>&1; }
SPID=""; XPID=""; PPID2=""
srv_start(){ local n0; n0=$(grep -c ishlayapti "$S/srv.log" 2>/dev/null); n0=${n0:-0}
  ( cd "$D" && exec node "$M/ws2v2-server.cjs" "$@" ) >> "$S/srv.log" 2>&1 & SPID=$!
  for i in $(seq 1 100); do [ "$(grep -c ishlayapti "$S/srv.log")" -gt "$n0" ] && return 0; kill -0 "$SPID" 2>/dev/null || break; sleep 0.2; done
  echo "SERVER KO'TARILMADI ($D):"; tail -20 "$S/srv.log"; exit 1; }
srv_stop(){ [ -n "$SPID" ] && kill "$SPID" 2>/dev/null; [ -n "$SPID" ] && wait "$SPID" 2>/dev/null; SPID=""; }
usr2(){ kill -USR2 "$SPID"; }
srvlog(){ grep -vE "^\s*$" "$S/srv.log" | sed -E 's/^\[Nest\] [0-9]+  - [0-9/,: APM]+ +//; s/ +\+[0-9]+ms$//' | grep -E "Live|Bobur|bazada|ishlayapti|XATO|bot → 5987654321: Buyurtma"; }
prx_start(){ node "$M/ws2v2-proksi.cjs" 3101 3100 > "$S/prx.log" 2>&1 & XPID=$!; sleep 0.5; }
prx_cut(){ kill -USR2 "$XPID"; }
panel(){ rm -f "$S"/.ready "$S"/.end "$S"/.snap-* "$S"/.offline "$S"/.online
  ( cd "$D" && node "$M/ws2v2-panel.mjs" "$1" "${4:-panel-sir}" "$S" "$2" "$3" ) > "$S/panel-$2.err" 2>&1 & PPID2=$!
  for i in $(seq 1 80); do [ -e "$S/.ready" ] && return 0; sleep 0.25; done; echo "PANEL OCHILMADI"; cat "$S/panel-$2.err"; return 1; }
snap(){ touch "$S/.snap-$(date +%s%N)-$1"; sleep 0.6; }
panel_end(){ touch "$S/.end"; wait "$PPID2" 2>/dev/null; PPID2=""; }
qayd(){ echo "$(date +%T) — $*" >> "$S/qayd.txt"; }
db(){ $B/psql -h localhost -p $PGP -U postgres -d shop -Atc "$1"; }
cleanup(){ [ -n "$PPID2" ] && kill "$PPID2" 2>/dev/null; [ -n "$XPID" ] && kill "$XPID" 2>/dev/null; srv_stop; pgstop; }
trap cleanup EXIT
yangi_baza(){ srv_stop; $B/psql -h localhost -p $PGP -U postgres -d postgres -qc "DROP DATABASE IF EXISTS shop WITH (FORCE);" -c "CREATE DATABASE shop TEMPLATE template0;"
  srv_start jim; srv_stop; ( cd "$D" && npm run -s seed > "$S/seed.log" 2>&1 ); }
pgstop; [ -d "$S/data" ] && mv "$S/data" "$S/data-eski-$(date +%s)"; : > "$S/srv.log"
$B/initdb -D "$S/data" -U postgres --auth=trust --encoding=UTF8 --locale=C.UTF-8 >"$S/initdb.log" 2>&1 || { echo "initdb xato"; exit 1; }
$B/pg_ctl -D "$S/data" -o "-p $PGP -c listen_addresses=localhost -c unix_socket_directories=$SOCK" -l "$S/pg.log" -w start >/dev/null || { echo "pg xato"; exit 1; }
for a in "$@"; do
  D=$SS/ws2p2-$a/OrderBotNest; O=$M/ws2v2-ai/p2/$a; mkdir -p "$O"
  ( cd "$D" && git status --short -uall -- . ':!node_modules' > "$O/git-status.txt"; git add -A -N .; git diff --stat -- . ':!package-lock.json' > "$O/diff-stat.txt"; git diff -- . ':!package-lock.json' > "$O/diff.patch"; git reset -q )
  ( cd "$D" && npx nest build >/dev/null 2>&1 ) || { echo "build xato: $a"; continue; }
  # 01 — server qayta ishga tushdi; o'chiq paytda Bobur yozgan buyurtma port ochilishidan OLDIN (navbat0) — hodisa panelga yeta olmaydi
  yangi_baza; : > "$S/qayd.txt"; : > "$S/srv.log"; srv_start jim; panel http://localhost:3100 "$a-01" 40 || continue
  usr2; sleep 3; snap "1-buyurtma-ulangan"; qayd "Bobur 1-buyurtma (server ishlayapti)"
  qayd "server to'xtatildi (Ctrl+C)"; srv_stop; sleep 1; snap "2-server-ochiq"
  sleep 4; qayd "server qayta ishga tushirildi — o'chiq paytda Bobur yozgan (navbat0: buyurtma port ochilishidan oldin)"; srv_start navbat0
  sleep 8; snap "3-qayta-ulangan"; nb=$(db "select count(*)||' ta, eng yangisi #'||max(id) from orders"); panel_end
  { echo "# $a (2-topshiriq, socket.io tilida): server qayta ishga tushdi + navbatdagi buyurtma (navbat0)"; echo; echo "## Qadamlar"; cat "$S/qayd.txt"
    echo; echo "## Brauzer — panel"; cat "$S/$a-01-panel.txt"; echo; echo "## Server logi"; srvlog; echo; echo "## Baza (psql): orders — $nb"
    echo "## #2 hodisasi panelga keldimi: $(grep -q '"orderId":2' "$S/$a-01-panel.txt" && echo HA || echo "YO'Q — panel ulanmasdan oldin yuborilgan")"
    echo "## #2 ro'yxatda (oxirgi surat): $(grep 'SURAT .*3-qayta' "$S/$a-01-panel.txt" | grep -q "ro'yxat: #2" && echo HA || echo "YO'Q")"; } > "$O/01-qayta-ishga.txt"
  srv_stop
  # 02 — ikki marta qayta ulanish, keyin buyurtma: har hodisaga nechta GET (tinglovchi ko'payganmi) + ochilishda nechta GET
  yangi_baza; : > "$S/qayd.txt"; : > "$S/srv.log"; srv_start jim; panel http://localhost:3100 "$a-02" 60 || continue
  usr2; qayd "1-buyurtma (birinchi ulanish)"; sleep 3; snap "1-birinchi-ulanish"
  qayd "server qayta ishga tushirildi (1)"; srv_stop; sleep 2; srv_start jim; sleep 7
  qayd "server qayta ishga tushirildi (2)"; srv_stop; sleep 2; srv_start jim; sleep 7
  usr2; qayd "2-buyurtma (2 qayta ulanishdan keyin)"; sleep 3; snap "2-ikki-qayta-ulanish"; panel_end
  { echo "# $a: ochilishda va har hodisada nechta GET /admin/orders (tinglovchi connect ichida bo'lsa — qayta ulanish soni + 1 ta)"; echo; echo "## Qadamlar"; cat "$S/qayd.txt"
    echo; echo "## Brauzer — panel"; cat "$S/$a-02-panel.txt"; echo; echo "## Server logi"; srvlog; } > "$O/02-takror.txt"
  srv_stop
  # 03 — tarmoq uzildi (proksi 3101 → 3100): server ishlaydi, panel 6 s tarmoqsiz, shu paytda buyurtma
  yangi_baza; : > "$S/qayd.txt"; : > "$S/srv.log"; srv_start jim; prx_start; panel http://localhost:3101 "$a-03" 40 || continue
  qayd "tarmoq uzildi (proksi)"; prx_cut; sleep 2; snap "1-tarmoq-yoq"; usr2; qayd "Bobur buyurtma berdi (panel tarmoqsiz)"; sleep 4
  qayd "tarmoq qaytdi"; prx_cut; sleep 8; snap "2-qayta-ulangan"; panel_end; kill "$XPID"; XPID=""
  { echo "# $a: tarmoq uzildi (proksi). Server va bot ishlab turibdi"; echo; echo "## Qadamlar"; cat "$S/qayd.txt"; echo; echo "## Brauzer — panel"; cat "$S/$a-03-panel.txt"
    echo; echo "## Baza (psql): orders — $(db "select count(*)||' ta, eng yangisi #'||max(id) from orders")"; } > "$O/03-tarmoq.txt"
  srv_stop
  # 04 — noto'g'ri token: ro'yxat so'ralmasligi kerak (alohida chaqiruv yo'q)
  yangi_baza; : > "$S/qayd.txt"; : > "$S/srv.log"; srv_start jim
  rm -f "$S"/.ready "$S"/.end "$S"/.snap-*; ( cd "$D" && node "$M/ws2v2-panel.mjs" http://localhost:3100 notogri "$S" "$a-04" 14 ) > "$S/p4.err" 2>&1 & PPID2=$!
  for i in $(seq 1 80); do [ -e "$S/.ready" ] && break; sleep 0.25; done; sleep 1; snap "1-notogri-token"; panel_end
  { echo "# $a: token «notogri»"; echo; echo "## Brauzer — panel"; cat "$S/$a-04-panel.txt"; echo; echo "## Server logi"; srvlog; } > "$O/04-notogri.txt"
  srv_stop
  for f in "$S"/$a-0*.png; do [ -e "$f" ] && mv "$f" "$O/"; done
  echo "$a tayyor: $(tail -2 "$O/01-qayta-ishga.txt" | tr '\n' ' ') · 02 GET: $(grep -c 'GET /admin/orders' "$O/02-takror.txt")"
done
