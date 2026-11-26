# 1-AI (Opus) — WS-1 p2 javobi, aynan (26.11, agent yakuniy hisoboti; javob inglizcha keldi — o'zgartirilmadi)

The admin live orders panel is now in OrderBotNest, using socket.io. All 25 existing tests still pass, along with 14 new ones (39/39). `tsc --noEmit`, `nest build` and prettier are also clean. `npm run smoke` was not run, because it needs PostgreSQL.

**How it works:**
- **Gateway:** it is separate, on the `/admin` namespace, on the same port as the HTTP server.
- **Token check:** the token is checked during the handshake, using only `socket.handshake.auth.token`. A `?token=` in the address is deliberately not read. If the token is missing, wrong, or `ADMIN_PANEL_TOKEN` is empty, the connection never opens and the client gets `connect_error: unauthorized`.
- **Event:** `order:changed` sends only `{ orderId, reason }`, where `reason` is `created` or `status_changed`. It fires only after `ds.transaction()` has resolved, i.e. after COMMIT. On ROLLBACK nothing is sent. If the admin presses the same status again, nothing is sent either.
- **List:** `GET /admin/orders` takes the token only in the `Authorization: Bearer` header and returns the last 20 orders. `telegram_id` is not included in the response.
- **Panel:** a plain HTML page at `GET /admin`. It shows three states: «Ulangan», «Ulanmoqda…», «Ulanmagan». The list is fetched again by GET on every event and on every (re)connect, so changes made while disconnected also show up. Customer names come from Telegram, so they are rendered with `textContent` only, never as HTML.
- **Bot:** `TelegramService` was not changed. New orders and status changes from the bot both go through `OrderService`, which sends the event.

**Files added:** `src/api/panel/orders.gateway.ts` (gateway, handshake check) · `src/api/panel/admin-token.ts` (timing-safe comparison, Bearer parsing) · `src/api/panel/admin-token.guard.ts` · `src/api/panel/panel.controller.ts` (`GET /admin`, `GET /admin/orders`) · `src/api/panel/panel.module.ts` · `src/api/panel/panel.spec.ts` (14 new tests) · `public/admin.html`.

**Files changed:** `src/api/order/order.service.ts` (`changes$` stream, emitted after COMMIT) · `src/api/app.module.ts` (`PanelModule`) · `src/config/index.ts` (`ADMIN_PANEL_TOKEN`) · `.env.example` · `README.md` · `package.json`, `package-lock.json` — `@nestjs/websockets`, `@nestjs/platform-socket.io` 11.2.8, `socket.io` 4.8.3, `socket.io-client` 4.8.3 (dev). The existing spec files were not touched. Nothing was committed or pushed.

**How I checked it:**
1. Tests: rejection with no token, a wrong token, or a token in the URL, and a successful connect; the event has exactly the two keys, does not arrive before COMMIT, nothing on ROLLBACK; `GET /admin/orders` 401 / 200.
2. Do the tests catch mistakes: temporarily sent the event before COMMIT (2 tests failed), then also accepted the token from the URL (1 test failed); restored.
3. Live run on PORT=3201 with a stub in place of the database: `/admin` and `/socket.io/socket.io.js` 200; orders endpoint 401 without a token, 200 with one; an order and a status change both produced events; when I stopped and restarted the server, the client went to «Ulanmoqda» and then reconnected by itself; the panel's inline JavaScript passed `node --check`. Server stopped, port 3201 free, temporary files and `dist/` deleted.

I could not open the panel page in a real browser here. Its three-state logic was checked with the same socket.io client library from Node. Before using it, add a long random `ADMIN_PANEL_TOKEN=` to `.env`.
