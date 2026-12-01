// ============================================================
//  AVTO-YIG'ILGAN FAYL — QO'LDA TAHRIRLAMANG.
//  Manba:  src/sinov/SaytimSinov.jsx
//          src/compilator/HtmlCompiler.jsx
//  Qayta yig'ish:  node scripts/build-lms.mjs src/sinov/SaytimSinov.jsx
//  Tahrir MANBAGA kiritiladi, keyin shu buyruq qayta yuriladi.
// ============================================================
// src/live/previewMode.js
var PREVIEW = "preview";
var RUN_ID_RE = /^[A-Za-z0-9_-]{16,128}$/;
var on = false;
var runId = null;
var mem = null;
var runListeners = /* @__PURE__ */ new Set();
var OWN_KEY_PREFIXES = [
  "liveSession:",
  "liveNickname",
  "ccProgress:",
  "ccPractice:",
  "ccCode:",
  "ccDetails:",
  "ccSeal:",
  "ccHomework:",
  "ccHwSeal:",
  "ccHwQa-",
  "ccDemoDay",
  "ccPitch",
  "ccBridgeCard",
  "cc-site-url",
  "cc-deploy-project",
  "pm-",
  "bridge-",
  "ld-tahrir",
  "inetOnboarded_",
  "hcOnboarded_",
  "hcFont",
  "hcSplit",
  "ccDokon",
  "ccAvtoMustaqil",
  "ccStoyankaFikr",
  "ccPortfolio",
  "ccPromo",
  // F-1017-226: PracticeLesson4 · FullstackConnectPractice · FullstackFeedback (reliz 18.10 keys-check)
  "ccMentor:"
  // F-1103-06 (03.11, M44): mentor darsi progress saqlovi — foydalanuvchi ruxsati bilan qo'shildi
];
var PASS_KEYS = ["cc_lang", "bridgeLang", "hwDemoLang"];
var isOwnKey = (k) => typeof k === "string" && (PASS_KEYS.includes(k) || OWN_KEY_PREFIXES.some((p) => k.startsWith(p)));
var isPreview = () => on;
function onRunChange(fn) {
  runListeners.add(fn);
  return () => runListeners.delete(fn);
}
function startLessonRun(props) {
  const preview = !!props && props.visitMode === PREVIEW;
  const id = preview && typeof props.previewRunId === "string" && RUN_ID_RE.test(props.previewRunId) ? props.previewRunId : null;
  if (preview && on && id && id === runId) return true;
  runListeners.forEach((fn) => {
    try {
      fn();
    } catch {
    }
  });
  if (preview) {
    runId = id;
    mem = { local: /* @__PURE__ */ new Map(), session: /* @__PURE__ */ new Map() };
    on = true;
  } else {
    on = false;
    runId = null;
    mem = null;
  }
  return on;
}
function notePreviewProps(props) {
  if (props && props.visitMode === PREVIEW && !on) startLessonRun(props);
  return isPreview();
}
var realStore = (name) => {
  try {
    return (typeof window !== "undefined" ? window : globalThis)[name] || null;
  } catch {
    return null;
  }
};
function makeStore(name, part) {
  const memOf = () => on && mem ? mem[part] : null;
  return {
    getItem(k) {
      const m = memOf(), key = String(k);
      if (!m || !isOwnKey(key)) {
        const r2 = realStore(name);
        return r2 ? r2.getItem(k) : null;
      }
      if (m.has(key)) return m.get(key);
      if (!PASS_KEYS.includes(key)) return null;
      const r = realStore(name);
      return r ? r.getItem(k) : null;
    },
    setItem(k, v) {
      const m = memOf(), key = String(k);
      if (m && isOwnKey(key)) {
        m.set(key, String(v));
        return;
      }
      const r = realStore(name);
      if (r) r.setItem(k, v);
    },
    removeItem(k) {
      const m = memOf(), key = String(k);
      if (m && isOwnKey(key)) {
        m.set(key, null);
        return;
      }
      const r = realStore(name);
      if (r) r.removeItem(k);
    },
    // Darslar ishlatmaydi; to'liqlik uchun — preview'da faqat xotira tozalanadi, haqiqiy saqlov sanog'i ko'rsatiladi
    clear() {
      const m = memOf();
      if (m) {
        m.clear();
        return;
      }
      const r = realStore(name);
      if (r) r.clear();
    },
    key(i) {
      const r = realStore(name);
      return r ? r.key(i) : null;
    },
    get length() {
      const r = realStore(name);
      return r ? r.length : 0;
    }
  };
}
var previewLocalStorage = makeStore("localStorage", "local");
var previewSessionStorage = makeStore("sessionStorage", "session");

// src/sinov/lms-entry:SaytimSinov.jsx
import { createElement as __ccEl, useRef as __ccRef } from "react";

// src/sinov/SaytimSinov.jsx
import React6, { useState as useState8, useEffect as useEffect9, useLayoutEffect as useLayoutEffect3, useRef as useRef8, createContext as createContext2, useContext as useContext2, useCallback as useCallback5, useMemo as useMemo5 } from "react";

// src/live/i18n.js
import React from "react";
var liveLang = "uz";
var setLiveLang = (lang) => {
  liveLang = lang === "ru" ? "ru" : "uz";
};
var getLiveLang = () => liveLang;
var tr = (node) => {
  if (node === null || node === void 0) return "";
  if (typeof node === "string") return node;
  if (React.isValidElement(node)) return node;
  return node[liveLang] ?? node.uz ?? node.ru ?? "";
};

// src/live/podium.js
var arenaPoints = (elapsedMs, quizMs) => elapsedMs <= 500 ? 1e3 : Math.max(0, Math.round(1e3 * (1 - Math.min(elapsedMs, quizMs) / quizMs / 2)));
function arenaScore(rows, { total, quizMs, baseIdx }) {
  const byQ = {};
  rows.forEach((r) => {
    byQ[r.screen_idx - baseIdx] = r;
  });
  let pts = 0, streak = 0, ok = 0;
  for (let i = 0; i < total; i++) {
    const a = byQ[i];
    if (a && a.correct) {
      streak++;
      ok++;
      pts += arenaPoints(a.elapsed_ms, quizMs) + (streak >= 2 ? 100 : 0);
    } else streak = 0;
  }
  return { pts, ok };
}
function arenaOrder(players) {
  const key = new Map((players || []).map((p) => [p.id, { t: Date.parse(p.joined_at) || 0, id: String(p.id) }]));
  const k = (x) => key.get(x.id) || { t: 0, id: String(x.id) };
  return (a, b) => b.pts - a.pts || b.ok - a.ok || k(a).t - k(b).t || (k(a).id < k(b).id ? -1 : k(a).id > k(b).id ? 1 : 0);
}
function arenaPlaceOf(players, rows, playerId, opts) {
  if (!playerId || !Array.isArray(players) || !Array.isArray(rows)) return 0;
  const board = players.map((p) => ({ id: p.id, ...arenaScore(rows.filter((r) => r.player_id === p.id), opts) })).sort(arenaOrder(players));
  return board.findIndex((b) => b.id === playerId) + 1;
}
var PODIUM_PLACES = 3;
var podiumPlace = (place) => Number.isInteger(place) && place >= 1 && place <= PODIUM_PLACES ? place : null;
var finishHeld = false;
var onRelease = /* @__PURE__ */ new Set();
var finishHold = {
  get: () => finishHeld,
  set(v) {
    finishHeld = !!v;
    if (!finishHeld) {
      const l = [...onRelease];
      onRelease.clear();
      l.forEach((f) => {
        try {
          f();
        } catch {
        }
      });
    }
  },
  whenReleased(f) {
    if (typeof f === "function") onRelease.add(f);
  }
};

// src/live/resultSchema.js
var BUILD_OFF = false;
var darsApi = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var atEnd = /* @__PURE__ */ new Set();
var autoLesson = null;
var autoFired = /* @__PURE__ */ new Set();
function setDarsApi(lessonId, info, { auto = false } = {}) {
  if (!lessonId) return;
  if (info && info.attempt_id) darsApi.set(lessonId, { ...info, v2: info.v2 === true });
  else darsApi.delete(lessonId);
  if (auto && info && info.attempt_id) autoLesson = lessonId;
  else if (autoLesson === lessonId) autoLesson = null;
  for (const fn of listeners) {
    try {
      fn();
    } catch {
    }
  }
}
function onDarsApiChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
var getDarsApi = (lessonId) => darsApi.get(lessonId) || null;
function noteScreen(lessonId, screen, total) {
  if (!lessonId) return;
  if (Number.isInteger(screen) && Number.isInteger(total) && total > 0 && screen >= total - 1) atEnd.add(lessonId);
  else atEnd.delete(lessonId);
}
function isV4(lessonId) {
  if (BUILD_OFF) return false;
  if (lessonId) return darsApi.get(lessonId)?.v2 === true;
  for (const d of darsApi.values()) if (d.v2 === true) return true;
  return false;
}
var autoKey = () => `${autoLesson}|${darsApi.get(autoLesson)?.attempt_id || ""}`;
var autoFinishReady = () => autoLesson !== null && isV4(autoLesson) && atEnd.has(autoLesson) && !autoFired.has(autoKey());
var markAutoFired = () => {
  if (autoLesson !== null) autoFired.add(autoKey());
};
function toV4(lessonId, payload) {
  if (!payload || typeof payload !== "object" || !isV4(lessonId)) return payload;
  const d = getDarsApi(lessonId);
  const { codestrike, ...rest } = payload;
  return { ...rest, schema_version: 2, dars_api: { attempt_id: d.attempt_id, session_key: d.session_key ?? null, lesson_version: d.lesson_version ?? null, lesson_result_event_id: `lr_${d.attempt_id}` } };
}

// src/live/resultDetails.js
var LIM = { questions: 200, attempts: 10, options: 6, text: 300, achievements: 20, name: 40, title: 200, elapsed: 36e5 };
function asText(v, lang = "uz") {
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const x = lang === "ru" ? v.ru ?? v.uz : v.uz ?? v.ru;
    return typeof x === "string" ? x : typeof x === "number" ? String(x) : void 0;
  }
  return void 0;
}
var cut = (v, n, lang) => {
  const s = asText(v, lang);
  return typeof s === "string" ? s.slice(0, n) : void 0;
};
var iso = (t) => new Date(t || Date.now()).toISOString().replace(/\.\d{3}Z$/, "Z");
var optText = (o, lang) => o && typeof o === "object" ? String(o[lang] ?? o.uz ?? "") : String(o ?? "");
var attemptsByLesson = /* @__PURE__ */ new Map();
var earnedAtByLesson = /* @__PURE__ */ new Map();
var arenaByLesson = /* @__PURE__ */ new Map();
var ARENA_Q = /^quiz-(\d+)$/;
var arenaClosed = /* @__PURE__ */ new Set();
var arenaGame = /* @__PURE__ */ new Map();
var arenaPodium = /* @__PURE__ */ new Map();
var KEY = (lessonId) => `ccDetails:${lessonId}`;
var store = () => {
  try {
    return typeof previewLocalStorage !== "undefined" ? previewLocalStorage : null;
  } catch {
    return null;
  }
};
var loaded = /* @__PURE__ */ new Set();
function load(lessonId) {
  if (loaded.has(lessonId)) return;
  loaded.add(lessonId);
  const st = store();
  if (!st) return;
  let o = null;
  try {
    o = JSON.parse(st.getItem(KEY(lessonId)) || "null");
  } catch {
    return;
  }
  if (!o || typeof o !== "object") return;
  const am = attemptsByLesson.get(lessonId) || /* @__PURE__ */ new Map();
  for (const [k, list] of Object.entries(o.attempts || {})) {
    const idx = Number(k);
    if (!Number.isInteger(idx) || !Array.isArray(list) || am.has(idx)) continue;
    am.set(idx, list.filter((t) => t && typeof t === "object" && Number.isFinite(t.at)).slice(0, LIM.attempts));
  }
  attemptsByLesson.set(lessonId, am);
  const em = earnedAtByLesson.get(lessonId) || /* @__PURE__ */ new Map();
  for (const [id, t] of Object.entries(o.earnedAt || {})) if (Number.isFinite(t) && !em.has(id)) em.set(id, t);
  earnedAtByLesson.set(lessonId, em);
  const ar = arenaByLesson.get(lessonId) || /* @__PURE__ */ new Map();
  for (const [k, e] of Object.entries(o.arena || {})) {
    const qi = Number(k);
    if (!Number.isInteger(qi) || ar.has(qi) || !e || typeof e !== "object" || !Number.isFinite(e.at)) continue;
    const rec = { option: Number.isInteger(e.option) ? e.option : -1, correct: e.correct === true, elapsed_ms: Number.isFinite(e.elapsed_ms) ? e.elapsed_ms : 0, at: e.at };
    if (e.mode === "student" || e.mode === "solo") rec.mode = e.mode;
    ar.set(qi, rec);
  }
  arenaByLesson.set(lessonId, ar);
  if (o.arenaClosed === true) arenaClosed.add(lessonId);
  const g = o.arenaGame;
  if (g && typeof g === "object" && typeof g.run === "string" && !arenaGame.has(lessonId)) arenaGame.set(lessonId, { run: g.run, mode: typeof g.mode === "string" ? g.mode : null, pin: typeof g.pin === "string" ? g.pin : null });
  const pd = o.arenaPodium;
  if (pd && typeof pd === "object" && typeof pd.game_id === "string" && (pd.place === null || podiumPlace(pd.place) !== null) && !arenaPodium.has(lessonId)) arenaPodium.set(lessonId, { game_id: pd.game_id, place: pd.place, finalized: true });
}
function persist(lessonId) {
  const st = store();
  if (!st) return;
  const attempts = {};
  for (const [k, v] of attemptsByLesson.get(lessonId) || []) attempts[k] = v;
  const earnedAt = Object.fromEntries(earnedAtByLesson.get(lessonId) || []);
  const arena = {};
  for (const [k, v] of arenaByLesson.get(lessonId) || []) arena[k] = v;
  const o = { v: 1, attempts, earnedAt, arena };
  if (arenaClosed.has(lessonId)) o.arenaClosed = true;
  if (arenaGame.has(lessonId)) o.arenaGame = arenaGame.get(lessonId);
  if (arenaPodium.has(lessonId)) o.arenaPodium = arenaPodium.get(lessonId);
  try {
    st.setItem(KEY(lessonId), JSON.stringify(o));
  } catch {
  }
}
function logAttempt(lessonId, screenIdx, { picked, texts, elapsedMs } = {}) {
  if (!lessonId || !Number.isInteger(screenIdx)) return;
  load(lessonId);
  if (!attemptsByLesson.has(lessonId)) attemptsByLesson.set(lessonId, /* @__PURE__ */ new Map());
  const m = attemptsByLesson.get(lessonId);
  if (!m.has(screenIdx)) m.set(screenIdx, []);
  const list = m.get(screenIdx);
  if (list.length >= LIM.attempts) return;
  list.push({ option: Number.isInteger(picked) ? picked : -1, answer: cut(texts && texts.picked, LIM.text, texts && texts.lang), elapsed_ms: Math.max(0, Math.min(LIM.elapsed, Math.round(elapsedMs || 0))), at: Date.now() });
  persist(lessonId);
}
function logArena(lessonId, questionId, { picked, correct, elapsedMs, mode } = {}) {
  const m = ARENA_Q.exec(String(questionId || ""));
  if (!lessonId || !m) return false;
  const qi = Number(m[1]);
  load(lessonId);
  if (!arenaByLesson.has(lessonId)) arenaByLesson.set(lessonId, /* @__PURE__ */ new Map());
  const ar = arenaByLesson.get(lessonId);
  if (arenaClosed.has(lessonId)) return false;
  if (ar.size && qi <= Math.max(...ar.keys())) {
    arenaClosed.add(lessonId);
    persist(lessonId);
    return false;
  }
  if (ar.size >= LIM.questions) return false;
  const e = { option: Number.isInteger(picked) ? picked : -1, correct: correct === true, elapsed_ms: Math.max(0, Math.min(LIM.elapsed, Math.round(elapsedMs || 0))), at: Date.now() };
  if (mode === "student" || mode === "solo") e.mode = mode;
  ar.set(qi, e);
  persist(lessonId);
  return true;
}
function arenaStart(lessonId, { run, mode, pin } = {}) {
  if (!lessonId || !run) return;
  load(lessonId);
  if (arenaClosed.has(lessonId)) return;
  const g = arenaGame.get(lessonId);
  const md = typeof mode === "string" ? mode : null;
  const pn = pin == null ? null : String(pin);
  if (!g) {
    arenaGame.set(lessonId, { run: String(run), mode: md, pin: pn });
    persist(lessonId);
    return;
  }
  if (g.run === String(run)) return;
  if (md === "student" && g.mode === "student" && pn && g.pin === pn) return;
  arenaClosed.add(lessonId);
  persist(lessonId);
}
function arenaDone(lessonId) {
  if (!lessonId) return;
  load(lessonId);
  if (arenaClosed.has(lessonId)) return;
  if (!arenaGame.has(lessonId) && !(arenaByLesson.get(lessonId) || /* @__PURE__ */ new Map()).size) return;
  arenaClosed.add(lessonId);
  persist(lessonId);
}
function podiumExpected(lessonId, pin) {
  if (!lessonId || pin == null) return false;
  load(lessonId);
  const g = arenaGame.get(lessonId);
  if (!g || g.mode !== "student" || g.pin !== String(pin)) return false;
  if (!(arenaByLesson.get(lessonId) || /* @__PURE__ */ new Map()).size) return false;
  return !arenaPodium.has(lessonId);
}
function arenaPlace(lessonId, { gameId, pin, place } = {}) {
  if (!lessonId || !gameId || !Number.isInteger(place) || place < 1) return false;
  if (!podiumExpected(lessonId, pin)) return false;
  arenaPodium.set(lessonId, { game_id: String(gameId), place: podiumPlace(place), finalized: true });
  persist(lessonId);
  return true;
}
var CODESTRIKE_PASS = { num: 7, den: 12 };
var codestrikeNeed = (total) => Math.ceil(total * CODESTRIKE_PASS.num / CODESTRIKE_PASS.den);
function buildCodestrike(arena, total, podium = null) {
  const t = Number.isInteger(total) && total > 0 ? Math.min(total, LIM.questions) : 12;
  const answered = Math.min(arena.length, t);
  const correct = Math.min(arena.filter(([, e]) => e && e.correct === true).length, t);
  const modes = arena.map(([, e]) => e && e.mode).filter(Boolean);
  const mode = modes.length ? modes.filter((x) => x === "solo").length > modes.length / 2 ? "solo" : modes[0] : null;
  const out = { played: answered > 0, total: t, answered, correct, percent: Math.round(correct / t * 100), passed: correct >= codestrikeNeed(t), mode };
  if (podium && answered > 0) out.podium = { game_id: podium.game_id, place: podium.place, finalized: true };
  return out;
}
function noteEarned(lessonId, ids) {
  if (!lessonId || !Array.isArray(ids)) return;
  load(lessonId);
  if (!earnedAtByLesson.has(lessonId)) earnedAtByLesson.set(lessonId, /* @__PURE__ */ new Map());
  const m = earnedAtByLesson.get(lessonId);
  const now = Date.now();
  let changed = false;
  for (const raw of ids) {
    const id = String(raw);
    if (!m.has(id)) {
      m.set(id, now);
      changed = true;
    }
  }
  if (changed) persist(lessonId);
}
function resetResultDetails(lessonId, { keepArena = false } = {}) {
  let ar = null, g = null, yopiq = false, pd = null;
  if (keepArena) {
    load(lessonId);
    ar = arenaByLesson.get(lessonId);
    g = arenaGame.get(lessonId) || null;
    yopiq = arenaClosed.has(lessonId);
    pd = arenaPodium.get(lessonId) || null;
  }
  clearedProgress.delete(lessonId);
  attemptsByLesson.delete(lessonId);
  earnedAtByLesson.delete(lessonId);
  arenaByLesson.delete(lessonId);
  arenaClosed.delete(lessonId);
  arenaGame.delete(lessonId);
  arenaPodium.delete(lessonId);
  loaded.delete(lessonId);
  sealedByLesson.delete(lessonId);
  try {
    store()?.removeItem(KEY(lessonId));
  } catch {
  }
  try {
    store()?.removeItem(SEAL_KEY(lessonId));
  } catch {
  }
  if (ar && ar.size || g || yopiq) {
    loaded.add(lessonId);
    if (ar) arenaByLesson.set(lessonId, ar);
    if (g) arenaGame.set(lessonId, g);
    if (pd) arenaPodium.set(lessonId, pd);
    arenaClosed.add(lessonId);
    persist(lessonId);
  }
}
var sealedByLesson = /* @__PURE__ */ new Map();
var SEAL_KEY = (lessonId) => `ccSeal:${lessonId}`;
var attemptMark = (lessonId) => {
  try {
    const ls = JSON.parse(store()?.getItem(`liveSession:${lessonId}`) || "null");
    return String(ls && (ls.attemptId || ls.pin) || "");
  } catch {
    return "";
  }
};
var sealKey = (lessonId, p) => `${(p && p.livePin) ?? ""}|${(p && p.liveMode) ?? ""}|${attemptMark(lessonId)}`;
var CAP_BYTES = 48e3;
var byteLen = (s) => {
  try {
    return new TextEncoder().encode(s).length;
  } catch {
    return s.length;
  }
};
function capPayload(payload, cap = CAP_BYTES) {
  if (!payload || typeof payload !== "object") return payload;
  if (byteLen(JSON.stringify(payload)) <= cap) return payload;
  const p = JSON.parse(JSON.stringify(payload));
  const dropped = [];
  const step = (name, fn) => {
    if (byteLen(JSON.stringify(p)) <= cap) return;
    fn();
    dropped.push(name);
  };
  step("answers", () => {
    delete p.answers;
  });
  step("attempts", () => {
    for (const q of p.questions || []) if (Array.isArray(q.attempts) && q.attempts.length > 3) q.attempts = q.attempts.slice(0, 3);
  });
  step("text", () => {
    const c = (s) => typeof s === "string" && s.length > 120 ? s.slice(0, 120) : s;
    for (const q of p.questions || []) {
      q.question = c(q.question);
      if (q.options) q.options = q.options.map(c);
      q.correct_answer = c(q.correct_answer);
      for (const a of q.attempts || []) a.answer = c(a.answer);
    }
  });
  step("questions", () => {
    while ((p.questions || []).length > 1 && byteLen(JSON.stringify(p)) > cap) p.questions.pop();
  });
  p.truncated = true;
  p.truncatedFields = dropped;
  return p;
}
function sealPayload(lessonId, payload) {
  if (!lessonId || !payload || typeof payload !== "object") return payload;
  payload = toV4(lessonId, payload);
  try {
    const key = sealKey(lessonId, payload);
    let held = sealedByLesson.get(lessonId);
    if (!held) {
      try {
        held = JSON.parse(store()?.getItem(SEAL_KEY(lessonId)) || "null");
      } catch {
        held = null;
      }
      if (held && held.key && held.json) sealedByLesson.set(lessonId, held);
      else held = null;
    }
    if (held && held.key === key) return JSON.parse(held.json);
    const rec = { key, json: JSON.stringify(capPayload(payload)) };
    sealedByLesson.set(lessonId, rec);
    try {
      store()?.setItem(SEAL_KEY(lessonId), JSON.stringify(rec));
    } catch {
    }
    return JSON.parse(rec.json);
  } catch {
    return payload;
  }
}
function unsealPayload(lessonId) {
  sealedByLesson.delete(lessonId);
}
onRunChange(() => {
  attemptsByLesson.clear();
  earnedAtByLesson.clear();
  arenaByLesson.clear();
  arenaClosed.clear();
  arenaGame.clear();
  arenaPodium.clear();
  loaded.clear();
  sealedByLesson.clear();
  clearedProgress.clear();
});
function buildResultDetails({ lessonId, screenMeta, answers, earned, achievements, lang: langIn, now, arenaBank, firstPass, lastAnswers, startedAt: startedIn, totalScreens: totalIn } = {}) {
  const lang = langIn === "ru" || langIn === "uz" ? langIn : getLiveLang();
  const finish = now || Date.now();
  load(lessonId);
  const log = attemptsByLesson.get(lessonId) || /* @__PURE__ */ new Map();
  const questions = [];
  (screenMeta || []).forEach((meta, i) => {
    if (!meta || !meta.scored) return;
    const a = answers && answers[i];
    if (!a || typeof a !== "object" || !Number.isInteger(a.picked)) return;
    if (questions.length >= LIM.questions) return;
    const correctIdx = Number.isInteger(a.correctIndex) ? a.correctIndex : Number.isInteger(a.correctIdx) ? a.correctIdx : null;
    const raw = (log.get(i) || []).slice().sort((x, y) => x.at - y.at).slice(0, LIM.attempts);
    const options = Array.isArray(a.options) ? a.options.slice(0, LIM.options).map((o) => optText(o, lang).slice(0, LIM.text)) : void 0;
    const correct = a.correct === true;
    const last = Number.isInteger(a.lastPicked) ? a.lastPicked : a.picked;
    const eventually = correctIdx !== null ? last === correctIdx : a.solved === true;
    const baseAt = Number.isInteger(a.at) ? a.at : finish;
    const fallback = correct || !eventually ? [{ option: last, answer: cut(a.studentAnswer, LIM.text), elapsed_ms: 0, at: baseAt }] : [{ option: -1, elapsed_ms: 0, at: baseAt, correct: false }, { option: last, answer: cut(a.studentAnswer, LIM.text), elapsed_ms: 0, at: baseAt, correct: true }];
    const attempts = (raw.length ? raw : fallback).map((t, n) => {
      const o = { n: n + 1, option: t.option, correct: typeof t.correct === "boolean" ? t.correct : correctIdx !== null ? t.option === correctIdx : false, elapsed_ms: t.elapsed_ms, at: iso(t.at) };
      const ans = t.answer ?? (options && t.option >= 0 ? options[t.option] : void 0);
      if (typeof ans === "string") o.answer = ans.slice(0, LIM.text);
      return o;
    });
    if (attempts[0]) attempts[0].correct = correct;
    if (correctIdx === null && eventually && !attempts.some((t) => t.correct)) attempts[attempts.length - 1].correct = true;
    const q = {
      question_id: meta.id && String(meta.id) || `s${i}`,
      kind: "test",
      order: questions.length + 1,
      correct,
      solved: attempts.some((t) => t.correct),
      // F-0909-03: dars bayrog'i emas, urinish-dalili (server result-builder.js:356 bilan bir xil)
      attempts
    };
    const qt = cut(typeof a.question === "string" ? a.question : optText(a.question, lang), LIM.text);
    if (qt) q.question = qt;
    if (options) q.options = options;
    if (correctIdx !== null && correctIdx >= 0 && correctIdx <= 5) q.correct_option = correctIdx;
    const ca = cut(typeof a.correctAnswer === "string" ? a.correctAnswer : options && correctIdx !== null ? options[correctIdx] : void 0, LIM.text);
    if (ca) q.correct_answer = ca;
    if (correctIdx === null) return;
    questions.push(q);
  });
  const arena = [...(arenaByLesson.get(lessonId) || /* @__PURE__ */ new Map()).entries()].sort((x, y) => x[0] - y[0]);
  for (const [qi, e] of arena) {
    if (questions.length >= LIM.questions) break;
    const bank = Array.isArray(arenaBank) ? arenaBank[qi] : null;
    const rawOpts = bank && (Array.isArray(bank.opts) ? bank.opts : Array.isArray(bank.options) ? bank.options : null);
    const options = rawOpts ? rawOpts.slice(0, LIM.options).map((o) => optText(o, lang).slice(0, LIM.text)) : void 0;
    const correctIdx = bank && Number.isInteger(bank.correct) ? bank.correct : null;
    const attempt = { n: 1, option: e.option, correct: e.correct, elapsed_ms: e.elapsed_ms, at: iso(e.at) };
    if (options && e.option >= 0 && e.option < options.length) attempt.answer = options[e.option];
    const q = { question_id: `quiz-${qi}`, kind: "arena", order: questions.length + 1, correct: e.correct, solved: e.correct, attempts: [attempt] };
    const qt = bank ? cut(typeof (bank.q ?? bank.question) === "string" ? bank.q ?? bank.question : optText(bank.q ?? bank.question, lang), LIM.text) : void 0;
    if (qt) q.question = qt;
    if (options) q.options = options;
    if (correctIdx !== null && correctIdx >= 0 && correctIdx <= 5) q.correct_option = correctIdx;
    if (options && correctIdx !== null && options[correctIdx]) q.correct_answer = options[correctIdx];
    questions.push(q);
  }
  const at = earnedAtByLesson.get(lessonId) || /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  const list = [];
  for (const raw of earned instanceof Set ? [...earned] : Array.isArray(earned) ? earned : []) {
    const id = String(raw).toLowerCase();
    if (!/^[a-z0-9_-]{1,32}$/.test(id) || seen.has(id)) continue;
    seen.add(id);
    const def = achievements && (achievements[raw] || achievements[id]) || null;
    const desc = def && def.desc;
    const title = typeof desc === "string" ? desc : desc && (desc[lang] || desc.uz) || def && def.name || id;
    list.push({ id, name: String(def && def.name || id).slice(0, LIM.name), title: String(title).slice(0, LIM.title), earned_at: iso(at.get(String(raw)) ?? at.get(id) ?? finish) });
  }
  list.sort((x, y) => x.earned_at < y.earned_at ? -1 : x.earned_at > y.earned_at ? 1 : 0);
  const prog = clearedProgress.get(lessonId) || null;
  const fp = firstPass !== void 0 ? firstPass : prog ? prog.firstPass ?? null : void 0;
  const started = Number.isFinite(startedIn) ? startedIn : prog && Number.isFinite(prog.startedAt) ? prog.startedAt : null;
  const totalScreens = Number.isInteger(totalIn) ? totalIn : (screenMeta || []).length || (prog && Number.isInteger(prog.total) ? prog.total : 0);
  const missed = questions.filter((q) => q.kind === "test" && q.correct !== true).map((q) => q.question_id);
  let retake = null;
  if (fp !== void 0) {
    if (fp && typeof fp === "object") {
      const la = lastAnswers || prog && prog.answers || null;
      retake = { pressed: true, lastPass: passStats(screenMeta, la, started, finish) };
    } else retake = { pressed: false };
  }
  const codestrike = buildCodestrike(arena, Array.isArray(arenaBank) ? arenaBank.length : 0, arenaPodium.get(lessonId) || null);
  const out = { detailsVersion: 3, lang, questions, achievements: list.slice(0, LIM.achievements), missed, totalScreens, finishedAt: iso(finish), truncated: false, retake, codestrike };
  if (started) out.startedAt = iso(started);
  return out;
}
function passStats(screenMeta, answers, startedAt, finish) {
  const scored = [];
  (screenMeta || []).forEach((m, i) => {
    if (m && m.scored) scored.push(i);
  });
  const total = scored.length;
  const correct = answers && typeof answers === "object" ? scored.filter((i) => answers[i] && answers[i].correct === true).length : null;
  const o = { totalQuestions: total, correctAnswers: correct, scorePercent: correct === null || !total ? null : Math.round(correct / total * 100) };
  if (Number.isFinite(startedAt)) o.durationSec = Math.max(0, Math.floor((finish - startedAt) / 1e3));
  return o;
}
var clearedProgress = /* @__PURE__ */ new Map();
function noteProgressCleared(lessonId, prog) {
  if (!lessonId) return;
  if (prog && typeof prog === "object") clearedProgress.set(lessonId, prog);
}

// src/live/liveClient.js
var DEFAULT_API_URL = "https://dars-api.coddycamp.uz";
var LIVE_API_URL = "" ? String("").replace(/\/+$/, "") : DEFAULT_API_URL;
var LIVE_ENABLED = !!LIVE_API_URL;
var LIVE_POLL_MS = 2500;
var LIVE_POLL_MAX_MS = 15e3;
var LIVE_HEARTBEAT_MS = 1e4;
var LIVE_STALE_MS = 18e4;
var LMS_SOLO_RECHECK_MS = 2e4;
var API = `${LIVE_API_URL}/api/v1/live`;
function net(url, init, liveRun = false) {
  if (isPreview() && !liveRun) {
    const e = new Error("preview: dars-api yopiq");
    e.code = "preview_offline";
    return Promise.reject(e);
  }
  return fetch(url, init);
}
async function errorFrom(r, fallback) {
  let msg = "";
  try {
    msg = (await r.json()).message || "";
  } catch {
  }
  const e = new Error(msg || fallback);
  e.status = r.status;
  return e;
}
async function liveRpc(fn, body) {
  const r = await net(`${API}/rpc/${fn}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {})
  });
  if (!r.ok) throw await errorFrom(r, `${fn}: ${r.status}`);
  if (r.status === 204) return null;
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
async function liveGet(pin) {
  const r = await net(`${API}/session/${encodeURIComponent(pin)}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`get: ${r.status}`);
  return r.json();
}
async function liveList(url) {
  const r = await net(url);
  if (!r.ok) throw new Error(`list: ${r.status}`);
  return r.json();
}
var livePlayers = (pin) => liveList(`${API}/players/${encodeURIComponent(pin)}`);
var liveAnswers = (pin, screenIdx) => liveList(`${API}/answers/${encodeURIComponent(pin)}${screenIdx == null ? "" : `?screen=${encodeURIComponent(screenIdx)}`}`);
var liveQuizAnswers = (pin) => liveList(`${API}/answers/${encodeURIComponent(pin)}?range=arena`);
async function lmsFetch(method, url, liveToken, body) {
  const r = await net(url, {
    method,
    headers: { Authorization: `Bearer ${liveToken}`, ...body ? { "Content-Type": "application/json" } : {} },
    body: body ? JSON.stringify(body) : void 0
  });
  let data = null;
  try {
    data = await r.json();
  } catch {
  }
  if (!r.ok) {
    const e = new Error(data && data.message || `lms: ${r.status}`);
    e.code = data && data.error || `http_${r.status}`;
    e.status = r.status;
    throw e;
  }
  return data;
}
var lmsJoin = (liveToken, body) => lmsFetch("POST", `${LIVE_API_URL}/api/v1/lms/join`, liveToken, body);
var lmsRestart = (liveToken, lessonId, lessonVersion = null, lang = null) => lmsFetch("POST", `${LIVE_API_URL}/api/v1/lms/restart`, liveToken, { lesson_id: lessonId, ...lessonVersion ? { lesson_version: lessonVersion } : {}, ...lang ? { lang } : {} });
async function progressPut(liveToken, body, { keepalive = false, liveRun = false } = {}) {
  const r = await net(`${LIVE_API_URL}/api/v1/me/progress`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${liveToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive
  }, liveRun);
  let data = null;
  try {
    data = await r.json();
  } catch {
  }
  if (!r.ok) {
    const e = new Error(data && data.message || `progress: ${r.status}`);
    e.code = data && data.error || `http_${r.status}`;
    e.status = r.status;
    throw e;
  }
  return data;
}
function peekTokenRole(liveToken) {
  try {
    const part = String(liveToken).split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const role = JSON.parse(atob(part)).role;
    return role === "mentor" || role === "student" ? role : null;
  } catch {
    return null;
  }
}
var _lsKey = (id) => `liveSession:${id}`;
var liveRead = (id) => {
  try {
    return JSON.parse(previewLocalStorage.getItem(_lsKey(id)) || "null");
  } catch {
    return null;
  }
};
var liveStore = (id, o) => {
  try {
    previewLocalStorage.setItem(_lsKey(id), JSON.stringify(o));
  } catch {
  }
};
var liveClear = (id) => {
  try {
    previewLocalStorage.removeItem(_lsKey(id));
  } catch {
  }
};
var fmtPin = (p) => p ? String(p).replace(/(\d{3})(\d{3})/, "$1 $2") : "";
var PROG_TTL_MS = 6 * 60 * 60 * 1e3;
var _progKey = (id) => `ccProgress:${id}`;
var progRead = (id, total) => {
  try {
    const p = JSON.parse(previewLocalStorage.getItem(_progKey(id)) || "null");
    if (!p || p.total !== total || Date.now() - (p.savedAt || 0) > PROG_TTL_MS) return null;
    return p;
  } catch {
    return null;
  }
};
var _progWriteHook = null;
var setProgWriteHook = (fn) => {
  _progWriteHook = typeof fn === "function" ? fn : null;
};
var progWrite = (id, o) => {
  try {
    previewLocalStorage.setItem(_progKey(id), JSON.stringify(o));
  } catch {
  }
  try {
    if (_progWriteHook) _progWriteHook(id, o);
  } catch {
  }
};
var progClear = (id) => {
  try {
    noteProgressCleared(id, JSON.parse(previewLocalStorage.getItem(_progKey(id)) || "null"));
  } catch {
  }
  try {
    previewLocalStorage.removeItem(_progKey(id));
  } catch {
  }
};
var LIVE_NICK_KEY = "liveNickname";
var nickRead = () => {
  try {
    return previewLocalStorage.getItem(LIVE_NICK_KEY) || "";
  } catch {
    return "";
  }
};
var nickStore = (n) => {
  try {
    previewLocalStorage.setItem(LIVE_NICK_KEY, n);
  } catch {
  }
};

// src/live/progressSync.js
var DEBOUNCE_MS = 2e3;
var channels = /* @__PURE__ */ new Map();
function setProgressChannel(lessonId, ch) {
  const prev = channels.get(lessonId);
  if (prev) {
    clearTimeout(prev.timer);
    flush(lessonId, { keepalive: true });
  }
  if (!ch || isPreview()) {
    channels.delete(lessonId);
    return;
  }
  channels.set(lessonId, { ...ch, timer: null, pending: null, inFlight: false });
}
function queueProgress(lessonId, obj) {
  if (obj && Array.isArray(obj.earned)) noteEarned(lessonId, obj.earned);
  if (obj) noteScreen(lessonId, obj.screen, obj.total);
  const ch = channels.get(lessonId);
  if (!ch || ch.status !== "active" || !obj) return;
  ch.pending = {
    lesson_id: lessonId,
    attempt_id: ch.attemptId,
    screen: Number.isInteger(obj.screen) ? obj.screen : 0,
    total: Number.isInteger(obj.total) && obj.total > 0 ? obj.total : void 0,
    answers: obj.answers && typeof obj.answers === "object" ? obj.answers : {},
    earned: Array.isArray(obj.earned) ? obj.earned.map(String) : [],
    started_at_ms: Number.isInteger(obj.startedAt) ? obj.startedAt : void 0,
    client_ts: Date.now(),
    ...ch.lessonVersion ? { lesson_version: ch.lessonVersion } : {}
    // L1/S5: server urinish versiyasiga mos kelmasa 409 version_changed
  };
  clearTimeout(ch.timer);
  ch.timer = setTimeout(() => flush(lessonId), DEBOUNCE_MS);
}
async function flush(lessonId, { keepalive = false } = {}) {
  const ch = channels.get(lessonId);
  if (!ch || !ch.pending || ch.inFlight) return;
  const body = ch.pending;
  ch.pending = null;
  ch.inFlight = true;
  try {
    const r = await progressPut(ch.token, body, { keepalive, liveRun: true });
    if (r && r.status === "finished") {
      ch.status = "finished";
      ch.onFinished?.({ reason: r.finish_reason || "completed" });
    }
  } catch (e) {
    if (e && (e.status === 409 || e.status === 404 || e.status === 401 || e.status === 403)) {
      ch.status = "finished";
      if (e.status === 409) ch.onFinished?.({ reason: e.code === "version_changed" ? "version_changed" : "server" });
    } else {
      if (!ch.pending) ch.pending = body;
    }
    ch.onError?.(e);
  } finally {
    ch.inFlight = false;
    if (ch.pending && ch.status === "active" && !ch.timer) ch.timer = setTimeout(() => {
      ch.timer = null;
      flush(lessonId);
    }, DEBOUNCE_MS);
  }
}
function flushAll(keepalive) {
  for (const id of channels.keys()) {
    const ch = channels.get(id);
    clearTimeout(ch.timer);
    ch.timer = null;
    flush(id, { keepalive });
  }
}
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", () => flushAll(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flushAll(true);
  });
}
setProgWriteHook(queueProgress);

// src/live/useLiveSession.js
import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";

// src/live/checkReport.js
var reporter = null;
function setCheckReporter(fn) {
  reporter = typeof fn === "function" ? fn : null;
  return () => {
    if (reporter === fn) reporter = null;
  };
}

// src/live/lessonVersion.js
var BUILD_LESSON_VERSION = "" ? String("").slice(0, 32) : null;

// src/live/questionTextUz.js
var QT_UZ = {
  "api-postman-04-06-v18": {
    "s12": [
      "Sayt ma'lumot kerak bo'lganda nima qiladi?",
      [
        "Bazaga to'g'ridan-to'g'ri o'zi kirib ma'lumot oladi",
        "API'ga so'rov yuboradi, server javob qaytaradi",
        "Hech kim bilan gaplashmaydi — hammasini o'zi biladi",
        "Boshqa saytdan tayyor ma'lumot nusxasini oladi"
      ]
    ],
    "s4": [
      "API nima vazifani bajaradi?",
      [
        "Saytning ranglari va shriftlarini chiroyli qilib bezaydi",
        "Server rasmlarini saqlaydigan katta papka",
        "Ikki dastur (sayt va server) gaplashadigan til va qoidalar",
        "Internet tezligini oshiradigan maxsus dastur"
      ]
    ],
    "s5b": [
      "GET method nima qiladi?",
      [
        "Mavjud ma'lumotni o'qib (olib) keladi",
        "Butunlay yangi ma'lumot qo'shib yozadi",
        "Mavjud ma'lumotni bazadan o'chiradi",
        "Serverni butunlay o'chirib qo'yadi"
      ]
    ],
    "s9": [
      "Bazaga yangi mahsulot qo'shish uchun qaysi method?",
      [
        "GET — mavjud ma'lumotni o'qib oladi",
        "DELETE — mavjud yozuvni o'chiradi",
        "PUT — mavjud yozuvni o'zgartiradi",
        "POST — yangi ma'lumot qo'shib yozadi"
      ]
    ]
  },
  "auth-env-04-07-v18": {
    "s12": [
      "Maxfiy kalitlarni (JWT_SECRET) qayerda saqlash to'g'ri?",
      [
        "To'g'ridan-to'g'ri kod ichiga yozamiz — bu eng qulay va ishonchli usul",
        "Saytning HTML sahifasiga — brauzer uni o'zi yashirib beradi",
        ".env fayliga — kod uni process.env orqali o'qiydi, GitHub'ga ketmaydi",
        "Hech qayerda saqlamaymiz — kalitsiz ham ishlayveradi"
      ]
    ],
    "s4": [
      "Login muvaffaqiyatli bo'lsa, server nima qaytaradi?",
      [
        "Token (bilaguzuk) beradi — keyingi so'rovlar uchun",
        "Parolni qaytadan so'rab, kirishni butunlay bekor qiladi",
        "Hech narsa bermaydi — parolni har safar so'rayveradi",
        "Butun ma'lumotlar bazasini yuklab yuboradi"
      ]
    ],
    "s5b": [
      "Nega birov soxta token yasab, o'zini boshqa odam qilib ko'rsata olmaydi?",
      [
        "Token juda uzun — uni to'liq ko'chirib yozib bo'lmaydi",
        "Imzo (signature) maxfiy kalit bilan yasaladi — kalitsiz to'g'ri imzo chiqmaydi",
        "Token ko'rinmaydi — uni umuman hech kim o'qiy olmaydi",
        "Server har bir berilgan tokenni bazasida eslab qolib, kelgan so'rov bilan solishtiradi"
      ]
    ],
    "s9": [
      "Himoyalangan route'ga tokensiz so'rov yuborilsa, server qaysi status qaytaradi?",
      [
        "200 OK — hammasi joyida, bemalol kiravering",
        "404 Not Found — bunday manzil serverda umuman topilmadi",
        "201 Created — mahsulot muvaffaqiyatli qo'shildi",
        "401 Unauthorized — token yo'q, kira olmaysiz"
      ]
    ]
  },
  "bot-ai-agent-05-10-v18": {
    "s10": [
      "Agentning maqsadi — buyurtmani qabul qilib, yetkazishga tayyorlash. U buyurtmani saqladi. Endi nima qiladi?",
      [
        "Mijozga «qabul qilindi» deb yozib, ishni tugatadi",
        "Mijoz keyingi buyruq yozishini kutib turadi",
        "Buyurtmani yana bir marta bazaga yozadi",
        "Natijani ko'radi va keyingi qadamni tanlaydi"
      ]
    ],
    "s14": [
      "Agent mijozning kartasidan pul yechishidan oldin nima muhim?",
      [
        "Unga hamma ishda to'liq erkinlik berib qo'yish",
        "Faqat kerakli tool'larni berish va tasdiq so'ratish",
        "Pul yechilgach, mijozga xabar yuborib qo'yish",
        "Javob berish tezligini iloji boricha oshirish"
      ]
    ],
    "s4": [
      "Botdagi AI qadamlarni o'zi tanladi: avval Pepperoni borligini tekshirdi, keyin buyurtmani bazaga yozdi, oxirida yetkazishni rejaladi. Bu qanday bot?",
      [
        "AI-bot — AI javob matnini yozib beradi",
        "Oddiy skript — bir marta ishlab, to'xtaydi",
        "AI-agent — maqsad sari tool'larni ishlatadi",
        "Handlerli bot — oldindan yozilgan javob beradi"
      ]
    ],
    "s8": [
      "AI-agent ishni qanday bajaradi?",
      [
        "Maqsadga mos tool'ni tanlab chaqiradi",
        "Faqat matn yozib beradi, ishni odam qiladi",
        "Kod yozilmasa ham, o'zi bajarib qo'yadi",
        "Oldindan belgilangan bitta amalni takrorlaydi"
      ]
    ]
  },
  "bot-ai-brain-05-04-v18": {
    "s10": [
      "Temperature baland qilib qo'yilsa, nima bo'ladi?",
      [
        "AI javobni ancha tezroq yozib beradi",
        "Javoblar har safar aynan bir xil chiqadi",
        "Bot internetni ancha ko'proq sarflaydi",
        "Javoblar har safar boshqacha bo'lishi mumkin"
      ]
    ],
    "s14": [
      "AI «Bizda ananasli pitsa bor» deb yozdi. Nima qilish kerak?",
      [
        "Ishonib, mijozga shundayligicha yuborish",
        "Menu bilan solishtirib, tekshirib ko'rish",
        "Mijozdan savolni qaytadan yozishni so'rash",
        "Botni to'xtatib, qayta ishga tushirish"
      ]
    ],
    "s4": [
      "AI'dan foydali javob olish uchun prompt qanday yozilishi kerak?",
      [
        "Iloji boricha qisqa, bir-ikki so'z bilan",
        "Katta harflar va undov belgilari bilan",
        "Kim uchun va nima kerakligini aniq aytib",
        "Bitta savolni bir necha marta takrorlab"
      ]
    ],
    "s8": [
      "Suhbat tarixi kontekst oynasiga sig'may qolsa, nima bo'ladi?",
      [
        "Eng eski xabarlar chiqadi va AI ularni ko'rmaydi",
        "AI butunlay ishlashdan to'xtab qoladi",
        "Bot yangi xabarlarni qabul qilmay qo'yadi",
        "Eski xabarlar o'zi bazaga yozilib qoladi"
      ]
    ]
  },
  "bot-intro-05-01-v18": {
    "s10": [
      "Token ochiq kodda qolib ketsa, qanday xavf bor?",
      [
        "Hech qanday xavf yo'q, uni hech kim ko'rmaydi",
        "Bot o'zi ishlashdan to'xtab qoladi",
        "Boshqa odam bot nomidan xabar yubora oladi",
        "Telegram botni darhol o'chirib qo'yadi"
      ]
    ],
    "s14": [
      "Botga bir vaqtda uch mijoz yozsa, nima bo'ladi?",
      [
        "Faqat birinchi xabarga javob berib, qolganini tashlab ketadi",
        "Xabarlarni adashtirib, hammasiga tasodifiy javob beradi",
        "Uchala xabarni bitta xabar deb qo'shib yuboradi",
        "Har xabarni alohida ko'rib, har biriga mos javob beradi"
      ]
    ],
    "s4": [
      "Bot oddiy skriptdan nimasi bilan farq qiladi?",
      [
        "Internetsiz, faqat kompyuter ichida ishlaydi",
        "Faqat bitta odam bilan gaplasha oladi",
        "Bir marta yuqoridan pastga ishlab, to'xtaydi",
        "Ishlab turadi va yangi hodisani kutadi"
      ]
    ],
    "s8": [
      "Mos handler topilmasa, bot nima qiladi?",
      [
        "Hech narsa yubormay, jim qoladi",
        "O'zicha tasodifiy javob o'ylab topadi",
        "Xabarni boshqa botga uzatib yuboradi",
        "Xato chiqarib, butunlay o'chib qoladi"
      ]
    ]
  },
  "bot-stateful-memory-05-03-v18": {
    "s10": [
      "Aziza va Bek bir vaqtda buyurtma beryapti. Ularning suhbati aralashmasligi uchun nima kerak?",
      [
        "Ikkala mijozning holatini bitta umumiy o'zgaruvchida saqlash",
        "Har mijoz uchun alohida bot ochib, alohida token berish",
        "Umumiy holatni obyektda emas, PostgreSQL'da saqlash",
        "Har mijozga alohida sessiya ochib, holatini unda saqlash"
      ]
    ],
    "s14": [
      "Mijoz birinchi marta /start bosdi, jadvalda uning qatori hali yo'q. Qaysi buyruq kerak?",
      [
        "INSERT — jadvalga yangi qator qo'shadi",
        "SELECT — mavjud qatorni o'qiydi",
        "UPDATE — mavjud qatorni o'zgartiradi",
        "DELETE — mavjud qatorni o'chiradi"
      ]
    ],
    "s4": [
      "Bot o'zi o'lcham so'radi, lekin «Katta» javobini tushunmadi. Nega?",
      [
        "Internet sekin bo'lib, xabar Bot API'ga yetmadi",
        "Mijoz juda tez yozdi, handler ulgurmay qoldi",
        "Bot holatni saqlamaydi, o'z savolini eslamaydi",
        "Telegram xabarlarni aralash tartibda yetkazdi"
      ]
    ],
    "s8": [
      "Bot serveri birdan o'chib qoldi. Qaysi holat yo'qolmaydi?",
      [
        "Koddagi oddiy JavaScript obyektiga yozilgan holat",
        "PostgreSQL'dagi users jadvaliga yozilgan holat",
        "Handler ichidagi o'zgaruvchiga yozilgan holat",
        "Hech qaysi: server o'chsa, hammasi yo'qoladi"
      ]
    ]
  },
  "css-01-v17": {
    "s4": [
      "h1 { color: red; } — bu yerda 'color' nima deb ataladi?",
      [
        "Selektor",
        "Qiymat",
        "Teg",
        "Xususiyat (property)"
      ]
    ]
  },
  "data-intro-04-01-v18": {
    "s12": [
      "comments jadvalidagi post_id ustuni nima uchun kerak?",
      [
        "Izohning rangini saqlash uchun",
        "Izohni butunlay o'chirish uchun",
        "Hech narsa uchun — shunchaki ortiqcha",
        "Izohni to'g'ri postga bog'lash uchun"
      ]
    ],
    "s4": [
      "Qaysi biri to'g'ri tartibli ma'lumot (JSON)?",
      [
        `{ "username": "ali_dev", "title": "Tog' sayohati" }`,
        "{ username = ali_dev, title = Tog' sayohati, likes = 5 }",
        "{ ali_dev, tog rasm, Tog' sayohati }",
        `"username: ali_dev, title: Tog' sayohati"`
      ]
    ],
    "s5b": [
      "Jadvalda bitta QATOR (row) nimani anglatadi?",
      [
        "Bitta ustunning nomi",
        "Butun jadvalning o'zi",
        "Bitta to'liq yozuv (post)",
        "Faqat ustun nomlari qatori"
      ]
    ],
    "s9": [
      "users va posts orasidagi bog'lanish qanday?",
      [
        "Bitta foydalanuvchi — bitta post",
        "Bitta foydalanuvchi — ko'p post (bitta → ko'p)",
        "Bog'lanish yo'q",
        "Har bir post — barcha foydalanuvchilarga tegishli"
      ]
    ]
  },
  "db-sql-nosql-04-02-v18": {
    "s12": [
      "Nega aynan PostgreSQL tanlaymiz?",
      [
        "Chunki u eng yangi va zamonaviy baza",
        "Bog'langan, ishonchli, bepul va JSON ham saqlaydi",
        "Chunki boshqa hech qanday baza yo'q",
        "Chunki u faqat kichik loyihalarga mos"
      ]
    ],
    "s4": [
      "Shakli tez-tez o'zgaradigan ma'lumot uchun qaysi tur qulayroq?",
      [
        "SQL — jadvaldagi hamma qatorda bir xil ustunlar bo'ladi",
        "Ikkalasi ham bir xil — farqi yo'q",
        "NoSQL — har hujjatda maydonlar boshqacha bo'lishi mumkin",
        "Hech biri yangi maydon qo'sha olmaydi"
      ]
    ],
    "s5b": [
      "Bir-biriga bog'liq ma'lumotlar uchun qaysi tur qulayroq?",
      [
        "SQL — bog'liq ma'lumotlarni birlashtira oladi",
        "NoSQL — har narsa alohida hujjatda saqlanadi",
        "Bog'lanish ikkalasida ham umuman yo'q",
        "Faqat qo'lda hisoblashga to'g'ri keladi"
      ]
    ],
    "s9": [
      "Bank ilovasi (pul, hisoblar, o'tkazmalar) uchun qaysi tur mos?",
      [
        "NoSQL — katta hajmli oddiy ma'lumot uchun qulay",
        "Aslida ikkalasining ham farqi yo'q",
        "Bunga hech qanday baza kerak emas",
        "SQL — ma'lumotlar bog'langan va ishonchlilik muhim"
      ]
    ]
  },
  "fullstack-connect-practice-p2-v18": {
    "s14": [
      "Ulangandan keyin katalog mashinalarni qayerdan oladi?",
      [
        "Serverdan — fetch(GET /api/cars) orqali bazadan",
        "Kodga qo'lda yozilgan const cars massivi ichidan",
        "CSS faylidan — uslublar bilan birga",
        "Hech qayerdan — katalog bo'sh qoladi"
      ]
    ]
  },
  "git-github-v19": {
    "s14": [
      "Kompyuter buzildi. Kodni yangi kompyuterda qanday qaytarasiz?",
      [
        "Brauzer tarixidan qidiraman",
        "VS Code'ni qayta o'rnataman — fayllar qaytadi",
        "Boshqa yo'l yo'q — qaytadan yozaman",
        "GitHub'dagi repodan nusxasini olaman"
      ]
    ],
    "s4": [
      "Git kompyuterda qanday ish qiladi?",
      [
        "Kodni ranglab, xatolarni belgilab beradi",
        "Kodning versiyalarini saqlaydi va eski holatiga qaytaradi",
        "Kodni brauzerda ochib beradi",
        "Saytni internetda hammaga ochadi"
      ]
    ],
    "s6": [
      "Git bilan GitHub orasidagi farq nimada?",
      [
        "Git — kompyuterdagi dastur, GitHub — kod turadigan sayt",
        "Git — sayt, GitHub — kompyuterdagi dastur",
        "Ikkalasi bir narsaning ikki nomi",
        "Git — brauzer, GitHub — kod redaktori"
      ]
    ]
  },
  "html-01-v17": {
    "s4": [
      "HTML kodini o'qib, sahifani ekranda ko'rsatadigan dastur qaysi?",
      [
        "Server",
        "Photoshop",
        "Brauzer",
        "Klaviatura"
      ]
    ]
  },
  "html-02-v16": {
    "s12": [
      "DevTools orqali matnni o'zgartirsangiz, bu o'zgarish...",
      [
        "Butun internetda, hamma uchun o'zgaradi",
        "Saytni butunlay o'chirib yuboradi",
        "Faqat sizning ekraningizda, vaqtincha bo'ladi",
        "Hech qachon ko'rinmaydi"
      ]
    ]
  },
  "html-takrorlash-01-05-v2": {
    "s4": [
      "Kod-parcha: h1 va ichida strong bo'lgan p. Brauzer nimani ko'rsatadi?",
      [
        "Katta sarlavha, ostida matn — «3 yil» qiya (kursiv) chiqadi",
        "Katta sarlavha, ostida matn — «3 yil» qalin (bold) chiqadi",
        "Hamma yozuv bir xil chiqadi, teglar ham ekranda ko'rinadi",
        "Faqat sarlavha chiqadi — pastdagi matn umuman ko'rinmaydi"
      ]
    ]
  },
  "js-cond-01-v18": {
    "s4": [
      "if blokining ichidagi kod qachon ishlaydi?",
      [
        "Doim, har safar",
        "Hech qachon",
        "Shart yolg'on (`false`) bo'lganda",
        "Shart rost (`true`) bo'lganda"
      ]
    ],
    "s5b": [
      "Shart false (yolg'on) bo'lsa, qaysi blok ishlaydi?",
      [
        "`if` bloki",
        "`else` bloki",
        "Ikkalasi",
        "Hech biri"
      ]
    ]
  },
  "js-functions-01-v18": {
    "s4": [
      "damage() deb yozsak nima bo'ladi?",
      [
        "Hech narsa — u shunchaki nom bo'lib turadi",
        "Funksiya ichidagi kod ishga tushadi (chaqiriladi)",
        "Funksiya butunlay o'chib, yo'qoladi",
        "Noldan yangi funksiya yaratiladi"
      ]
    ]
  },
  "js-intro-01-v18": {
    "s12": [
      "Bir xil amalni ko'p marta takrorlash uchun algoritmda nima ishlatamiz?",
      [
        "Shart (agar...bo'lsa)",
        "Sikl (takrorlash)",
        "Komponent (qism)",
        "Bog'lanish (aloqa)"
      ]
    ],
    "s4": [
      "Sistema nima?",
      [
        "Bo'linmaydigan, ichki qismlari yo'q yaxlit bir narsa",
        "Birga ishlaydigan komponentlar va ularning bog'lanishlari",
        "Bir-biriga hech qanday aloqasi yo'q tasodifiy narsalar",
        "Faqat kompyuterga tegishli, boshqa hech narsa emas"
      ]
    ],
    "s5b": [
      "Sistemada 'bog'lanish' nima?",
      [
        "Qismlar bir-biriga ta'sir o'tkazadigan yo'l",
        "Sistemadagi eng katta va asosiy komponent",
        "Butun sistemaga berilgan umumiy bitta nom",
        "Rejasiz yuz beradigan tasodifiy hodisa"
      ]
    ],
    "s9": [
      "'AGAR yomg'ir bo'lsa, soyabon ol' — algoritmda bu qanday qism?",
      [
        "Sikl (takrorlash)",
        "Shart (agar...bo'lsa)",
        "Komponent (qism)",
        "Bog'lanish (aloqa)"
      ]
    ]
  },
  "js-loops-01-v18": {
    "s12": [
      "friends massivida 5 ta nom bor. for (i=0; i<friends.length; i++) sikli necha marta ishlaydi?",
      [
        "4 marta",
        "5 marta",
        "6 marta",
        "Cheksiz"
      ]
    ],
    "s4": [
      "for siklida 'i++' nima vazifani bajaradi?",
      [
        "Siklni boshlang'ich qiymatini belgilaydi",
        "Har aylanishdan keyin i ni 1 ga oshiradi",
        "Siklni butunlay to'xtatib qo'yadi",
        "Yangi massiv yaratadi"
      ]
    ],
    "s9": [
      "fruits = ['olma','banan','uzum']. fruits[0] nima?",
      [
        '"banan"',
        '"olma"',
        "Xato — [0] yo'q",
        '"uzum"'
      ]
    ]
  },
  "js-vars-01-v18": {
    "s12": [
      "Qaysi biri SON (number)?",
      [
        '"25"',
        "25",
        '"yigirma"',
        "true"
      ]
    ],
    "s4": [
      "O'zgaruvchi (variable) nima?",
      [
        'Qiymat saqlaydigan nomlangan "quti"',
        "Sonlar ustida hisob-kitob amali",
        "Brauzerda ochiladigan sahifa",
        "Ekranda ko'rinadigan rang turi"
      ]
    ],
    "s5b": [
      "Qiymati keyin o'zgaradigan o'zgaruvchini qaysi so'z bilan ochamiz?",
      [
        "const",
        "let",
        "number",
        "print"
      ]
    ],
    "s9": [
      "Tug'ilgan yilingiz kabi o'zgarmas qiymat uchun qaysi so'zni ishlatasiz?",
      [
        "let",
        "var",
        "const",
        "box"
      ]
    ]
  },
  "netlify-deploy-v19": {
    "s12": [
      "Do'stingiz saytingizni telefonida ochishi uchun unga nima yuborasiz?",
      [
        "`index.html` faylini",
        "Sayt papkasini arxiv qilib",
        "GitHub parolimni",
        "Netlify bergan linkni"
      ]
    ],
    "s2": [
      "Netlify nima qiladi?",
      [
        "Sayt papkangizni internetda saqlaydi va link beradi",
        "Kodni chiroyli ranglar bilan bezaydi",
        "Internet tezligini oshiradi",
        "Telefonga o'yin o'rnatadi"
      ]
    ]
  },
  "node-server-04-03-v18": {
    "s12": [
      "app.listen(3000) nima qiladi?",
      [
        "Ishlab turgan serverni butunlay o'chirib qo'yadi",
        "Yangi endpoint (eshik) yaratib, unga javob beradi",
        "Saqlangan barcha ma'lumotni o'chirib tashlaydi",
        "Serverni yoqadi va 3000-portda so'rov kuta boshlaydi"
      ]
    ],
    "s4": [
      "Node.js nima imkon beradi?",
      [
        "JavaScript'ni brauzerdan tashqarida, serverda ishlatish",
        "Faqat HTML sahifalarni chiroyli qilib yozish uchun kerak",
        "Internet tezligini oshirib, barcha saytlarni tezlatadi",
        "Rasm va videolarni tahrirlash imkonini beradi"
      ]
    ],
    "s5b": [
      "npm nima qiladi?",
      [
        "Ishlab turgan serverni butunlay o'chirib qo'yadi",
        "Tayyor paketlarni o'rnatadi, masalan express",
        "Yozib qo'ygan barcha kodingizni o'chirib tashlaydi",
        "Kompyuterni internetga ulab, aloqa o'rnatadi"
      ]
    ],
    "s9": [
      "Endpoint nima?",
      [
        "Serverni butunlay o'chirib-yoquvchi maxsus qizil tugma",
        "Barcha ma'lumotlarni saqlab turadigan katta ombor baza",
        "Serverning aniq manzili (eshik) — bir so'rovga javob beradi",
        "Brauzerning bir turi yoki eng so'nggi yangi versiyasi"
      ]
    ]
  },
  "pean-stack-01-v18": {
    "s4": [
      "Saytning foydalanuvchi ko'radigan va bosadigan qismi nima deb ataladi?",
      [
        "Backend",
        "Frontend",
        "Baza (database)",
        "Server"
      ]
    ],
    "s5b": [
      "Node.js nima qiladi?",
      [
        "Sahifani bezaydi (`CSS` kabi)",
        "`JavaScript`'ni serverda ishlatadi",
        "Rasmlarni tahrirlab beradi",
        "Internet tezligini oshiradi"
      ]
    ],
    "s9": [
      "Like, izoh va boshqa ma'lumotlar doimiy qayerda saqlanadi?",
      [
        "Brauzerda",
        "Telefon ekranida",
        "`PostgreSQL` bazasida",
        "`CSS` faylida"
      ]
    ]
  },
  "pg-crud-04-05-v18": {
    "s12": [
      "AI siz uchun SQL yozib bersa, eng to'g'ri yo'l qaysi?",
      [
        "Ko'rmasdan darrov ishga tushiraman",
        "Kodni o'qib, tekshirib, keyin ishlataman",
        "AI har doim to'g'ri yozadi — tekshirish shart emas",
        "O'chirib, hammasini qo'lda qaytadan yozaman"
      ]
    ],
    "s5b": [
      "SELECT buyrug'i nima qiladi?",
      [
        "Jadvalni butunlay o'chiradi",
        "Ustundagi narxlarni o'zgartiradi",
        "Ma'lumotni o'qib ko'rsatadi",
        "Yangi bo'sh jadval yaratadi"
      ]
    ]
  },
  "pm-m2d13-v2": {
    "s5": [
      "Pitchingizni eshitgan do'kon egasi «tushunmadim» dedi. Birinchi navbatda nimani tekshirasiz?",
      [
        "Gaplaringiz orasida faqat kod yozadigan odamlar biladigan so'zlar qolganini.",
        "Ovozingiz yetarlicha baland chiqqanini.",
        "Nutqingiz necha daqiqa davom etganini.",
        "Saytning rangi do'konga mos kelishini."
      ]
    ]
  },
  "pm-m3d10-v1": {
    "s11": [
      "Qaysi shartni tekshirib bo'ladi",
      [
        "Sayt chiroyli va zamonaviy ko'rinib turadi",
        "Bo'sh buyurtma yuborilsa, xabar chiqadi",
        "Odamlarga qulay va tushunarli bo'ladi"
      ]
    ],
    "s3": [
      "«Ishlaydi» nimani anglatadi",
      [
        "Hamma shart bajarilgan — ishni bemalol qabul qilsa bo'ladi",
        "Bitta yo'l tekshirilgan — hammasi to'g'ri kiritilganda",
        "Kodda birorta ham xato qolmagan — hammasi joyida"
      ]
    ],
    "s5": [
      "Uch shart bajarilmasa ish qabul qilinadimi",
      [
        "Ha — eng muhim shart bajarilgan",
        "Yo'q — AI hali kodni oxirigacha yozmagan",
        "Yo'q — hamma shart bajarilishi kerak"
      ]
    ],
    "s7": [
      "Nosoz o'yin eng ko'p nimani yo'qotdi",
      [
        "Odamlarning ishonchi yo'qoldi",
        "Boshqa o'yinlar sotuvi tushdi",
        "Yangi o'yinlar keyinga surildi"
      ]
    ]
  },
  "pm-m3d14-v1": {
    "s11": [
      "Bosiladigan joy qanday tanlanadi",
      [
        "Sahifada birinchi ko'ringan joy tanlanadi",
        "Ish chindan bajariladigan joy tanlanadi",
        "Eng chiroyli ko'ringan sahifa tanlanadi"
      ]
    ],
    "s5": [
      "Qaysi gap hech narsa qo'shmaydi",
      [
        "Ilgari bo'sh soatni guruhda so'rardik",
        "Mana, hozir bosdim — ro'yxatga tushdi",
        "Pastda bandlar ro'yxati turibdi"
      ]
    ]
  },
  "pm-m3d2-v3": {
    "s7": [
      "Hikoya 1: qizil tugma",
      [
        "KIM bo'lagi — foydalanuvchi turi",
        "NIMA bo'lagi — harakat",
        "NATIJA bo'lagi — real foyda"
      ]
    ],
    "s8": [
      "Hikoya 2: saytga kirish",
      [
        "Men mehmon sifatida",
        "saytga kirishni xohlayman",
        "saytga kirish uchun"
      ]
    ],
    "s9": [
      "Dark mode gapi: baho",
      [
        "Tayyor User Story — o'zgartirish shart emas",
        "Imkoniyat-so'rovi (feature request) — hali hikoya emas",
        "JTBD misoli — milkshake'dagi kabi «natija»"
      ]
    ]
  },
  "pm-m3d5-v1": {
    "s11": [
      "Vaqt teng bo'lsa qaysi ish birinchi",
      [
        "Ko'proq odam so'ragani",
        "Ro'yxatda yuqorida turgani",
        "Qilish qiziqroq bo'lgani"
      ]
    ],
    "s3": [
      "Ikki ishni qaysi savol ajratadi",
      [
        "Ishning qancha vaqt olishi",
        "Ishni kim birinchi so'ragani",
        "Ishning chiroyli ko'rinishi"
      ]
    ],
    "s5": [
      "Bo'sh joylar ishining katagi",
      [
        "🎯 Darrov qilinadi",
        "🏔 Rejaga tushadi",
        "🌱 Vaqt bo'lsa"
      ]
    ],
    "s7": [
      "Stories nega Instagram'da ko'proq ishlatildi",
      [
        "Instagram uni chiroyliroq qilib chiqargan",
        "Instagram'da reklama ko'proq ko'rsatilgan",
        "Instagram'da allaqachon odam ko'p edi"
      ]
    ]
  },
  "pm-m4a2-v1": {
    "s11": [
      "Qaysi qismni birinchi kundan kuchaytirishga arziydi",
      [
        "Saytning hamma qismini birga",
        "Hamma birdan talashadigan qismni",
        "Odam talashmasdan ko'radigan qismni"
      ]
    ],
    "s3": [
      "Qaysi kuni yuk og'ir bo'ldi",
      [
        "Hammasi kun bo'yi tarqalib kirgan kuni",
        "Hammasi 10:00 da kirgan kuni",
        "Ikkala kuni ham bir xil bo'lgan"
      ]
    ],
    "s5": [
      "Hamma birdan kirdi, qaysi qism birinchi sinadi",
      [
        "Hamma bitta narsani talashadigan qism",
        "Hamma talashmasdan bir xil sahifa ko'radigan qism",
        "Har kim har xil vaqtda ochadigan qism"
      ]
    ],
    "s7": [
      "Uzum ochilgan kuni nimasi tayyor edi",
      [
        "Chegirmalar va reklama roliklari",
        "Boshqa kompaniyalarning mashinalari",
        "Mashinalari va topshirish punktlari"
      ]
    ]
  },
  "pm-m4b2-v1": {
    "s11": [
      "Uch nosozlikdan qaysi biri birinchi tuzatiladi",
      [
        "Hammada: ilova ochilganda oq ekran chiqadi",
        "Hammada: safar cheki mayda, o'qish qiyin",
        "Ba'zilarda: eski telefonda xarita sekin ochiladi"
      ]
    ],
    "s3": [
      "Uch holatdan qaysi biri nosozlik",
      [
        "Ilova har ochilganda reklama ko'rsatadi",
        "Ilova naqd pulni olmaydi — faqat karta",
        "QR skanerlandi, skuter qulfi ochilmadi"
      ]
    ],
    "s5": [
      "Kod yozilayotganda tutilgan nosozlikdan keyin ilovaga nima bo'ladi",
      [
        "Hech kim sezmaydi — o'sha kuni tuzatiladi",
        "Sharhlarda odamlar shikoyat yoza boshlaydi",
        "Chiqarish bir necha kunga surilib ketadi"
      ]
    ],
    "s7": [
      "Cyberpunk nosozliklari qachon tutilsa eng arzon",
      [
        "Sony o'yinni do'kondan olib tashlagan kuni",
        "O'yin sotuvga chiqarilishidan oldin",
        "Birinchi sharhlar chiqqanidan bir kun oldin"
      ]
    ]
  },
  "pm-m4c2-v1": {
    "s11": [
      "Uch haftalik katta ishni qanday chiqarasiz",
      [
        "Uch hafta yasab, odamlarga hammasini birdan",
        "Har hafta odam ishlata oladigan bo'lakni",
        "Birinchi haftada eng katta bo'lakni chiqarib"
      ]
    ],
    "s3": [
      "Faqat o'z kompyuterida ishlagan tugma reliz bo'ldimi",
      [
        "Ha — kod tayyor bo'ldi, demak reliz",
        "Yo'q — odamlar hali ishlata olmaydi",
        "Yo'q — odamlarga bu o'zgarish kichkina"
      ]
    ],
    "s5": [
      "Odamlarga nima kerakligini eng erta qachon bilasiz",
      [
        "Birinchi bo'lakni odamlar ishlatgan kuni",
        "Uchala bo'lakni rejaga yozib chiqqan kuni",
        "Kod o'z kompyuteringizda ishlab turgan kuni"
      ]
    ],
    "s7": [
      "Reaksiya, stiker, kanal boshqa yozishuv ilovalarida qachon paydo bo'ldi",
      [
        "Telegramdan bir necha yil oldin",
        "Telegramdan bir necha yil keyin",
        "Telegram bilan bir kunda, birga"
      ]
    ]
  },
  "pm-m4c6-v1": {
    "s11": [
      "0,5 soniya chegarada kun bo'yi kelgan xabarlar qanday bo'ladi",
      [
        "Kam va aniq — har biri odam sezgan payt",
        "Ko'p — ko'pini hech kim sezmaydi",
        "Umuman kelmaydi — chegara juda baland"
      ]
    ],
    "s3": [
      "O'lchagichsiz sayt ochilmay qolganini kim bildi",
      [
        "Ertalab saytga kirgan siz",
        "O'sha paytda saytga kirgan odamlar",
        "Kodni chiqarishdan oldin tekshirgan lenta"
      ]
    ],
    "s5": [
      "Sahifa 8 soniyada ochilganda kirgan odam nima qildi",
      [
        "Kutib turolmadi — sahifani yopib ketdi",
        "Hech narsa sezmadi — sahifani odatdagidek o'qidi",
        "Xato yozuvini ko'rdi — sahifani qayta yukladi"
      ]
    ],
    "s7": [
      "Ikki qatorning qaysi birida xato bor",
      [
        "200 turgan qatorda — u sekinroq keldi",
        "Ikkalasida ham — vaqtlari har xil",
        "404 turgan qatorda — sahifa topilmadi"
      ]
    ]
  },
  "pm-m4d12-v1": {
    "s11": [
      "Hech qaysi gapga ulanmagan ustun nima qilinadi",
      [
        "Ustun bo'sh holida qoldiriladi",
        "Ustun sxemadan olib tashlanadi",
        "Ustun zaxira uchun saqlab turiladi"
      ]
    ],
    "s3": [
      "Ilova kim band qilganini ko'rsatishi uchun nima kerak",
      [
        "Sxemada bu ma'lumot uchun ustun bo'lishi",
        "Kutubxonachining sxemaga qarab turishi",
        "Kitobga «band» yorlig'i yopishtirilishi"
      ]
    ],
    "s5": [
      "Sxemaga yangi ustun qachon qo'shiladi",
      [
        "AI e'londa yo'q ustunni qo'shganda",
        "E'londagi bitta gap ustunsiz qolganda",
        "Kutubxonachi qo'shishni so'raganda"
      ]
    ],
    "s7": [
      "Amazon jamoasi kodni qachon yoza boshlaydi",
      [
        "G'oya aytilgan kunning o'zidayoq",
        "E'lon yozilishidan oldin",
        "E'lon odamlarni qiziqtirgach"
      ]
    ]
  },
  "pm-m4d15-v1": {
    "s11": [
      "Texnik qarorning sababi qanday aytiladi",
      [
        "Qaror odamga nima berishi aytiladi",
        "Qavat nomlari birma-bir sanab beriladi",
        "Odamga kod qatorlari ochib ko'rsatiladi"
      ]
    ],
    "s5": [
      "Telefon o'chganda band joylarni qaysi qavat ushlab qoladi",
      [
        "Yuqori qavat — sahifa",
        "O'rta qavat — server",
        "Pastki qavat — baza"
      ]
    ]
  },
  "pm-m4d2-v1": {
    "s11": [
      "Qaysi maydonni saqlashga arziydi",
      [
        "Telefondagi kontaktlar ro'yxati",
        "Qo'shiq oxirigacha tinglandimi",
        "Qo'shiq qayerda tinglandi"
      ]
    ],
    "s3": [
      "Ilova keyin yana nimani ko'rsata oladi",
      [
        "Bir marta ko'rilgan hamma narsani",
        "Eslab qolgan ma'lumotini",
        "Foydalanuvchi so'ragan hamma narsani"
      ]
    ],
    "s5": [
      "Kontaktlar saqlandi, lekin ilovada hech narsa o'zgarmadi — nega",
      [
        "Chunki bu ma'lumotdan foydali bo'lim chiqmaydi",
        "Chunki ilova buzilgan",
        "Chunki keyinroq o'zi ishlay boshlaydi"
      ]
    ],
    "s7": [
      "Netflix bosh sahifasi nimadan yig'iladi",
      [
        "Har kim ilgari ko'rgan kinolardan",
        "Eng ko'p pul ishlagan kinolardan",
        "Hamma uchun tuzilgan bitta ro'yxatdan"
      ]
    ]
  },
  "pm-m4d7-v1": {
    "s11": [
      "Parolni qaysi joydan olib tashlash kerak",
      [
        "Faqat egasi biladigan joydan",
        "Ota-onaga ketadigan xabardan",
        "Ilova so'raydigan kirish maydonidan"
      ]
    ],
    "s3": [
      "Ma'lumot qachon yopiq hisoblanadi",
      [
        "Uni yozish uchun ko'p vaqt ketganda",
        "Begona odam ko'rsa, egasi zarar ko'rganda",
        "Uni ilovada juda kam odam ochganda"
      ]
    ],
    "s5": [
      "Ism va sinf nega ochiq qoladi",
      [
        "Ular baho va paroldan kamroq joy oladi",
        "Ularni ko'rgan odam hech kimga zarar bermaydi",
        "Ular yopilsa, ilova sekin ishlab qoladi"
      ]
    ],
    "s7": [
      "Ilova nimani yig'ishini odam eng erta qachon o'qiy oladi",
      [
        "Ilovani yuklashdan oldin ham",
        "Bir oy foydalangandan keyin",
        "Ma'lumoti tarqalib ketganda"
      ]
    ]
  },
  "pm-m5d11-v1": {
    "s11": [
      "Chorshanba kuni 15 odam keldi, ulardan 4 tasi seshanba ham kelgan edi. Hisobga nimani yozasiz?",
      [
        "Chorshanba: keldi 15, qaytdi 11",
        "Chorshanba: keldi 15, qaytdi 4",
        "Chorshanba: keldi 19, qaytdi 4"
      ]
    ],
    "s3": [
      "Seshanba kuni 5 odam keldi, ulardan 3 tasi dushanba ham kelgan edi. Kim qaytgan?",
      [
        "Seshanbada kelgan besh odamning barchasi",
        "Dushanba ham, seshanba ham kelgan uch odam",
        "Dushanba kelmay, seshanba kelgan ikki odam"
      ]
    ],
    "s5": [
      "E'lon kuni 23 odam keldi, ertasiga ulardan 5 tasi qaytdi. Bu nimani ko'rsatadi?",
      [
        "Ko'p odam kelgani ko'p qaytishini bildirmaydi",
        "E'lon qaytganlar sonini ham shuncha ko'taradi",
        "Kelganlar soni ertasiga ham 23 ta bo'ladi"
      ]
    ],
    "s7": [
      "Duolingo'dagi olov belgili raqam o'sishi uchun odam nima qilishi kerak?",
      [
        "Bir kunda bir nechta dars qilishi",
        "Bir haftada bir marta dars qilishi",
        "Kun tashlamay dars qilishi"
      ]
    ]
  },
  "pm-m5d2-v1": {
    "s11": [
      "900 notanish odamga yuborilgan linkdan ertasiga nechta odam botni ishlatadi",
      [
        "Yigirmatadan ko'p — linkni ochadigan odam ko'p chiqadi",
        "Bir-ikki odam — ochganlar ham ishlatmay qo'yadi",
        "Hech kim — bunday linkni odamlar ochmaydi"
      ]
    ],
    "s3": [
      "Hech kimga aytilmagan bot bir haftada nechta odam oldi",
      [
        "Bir nechta — Telegram botni o'zi ko'rsatadi",
        "Hech kim — uni topadigan odam bo'lmadi",
        "Ko'p — bot qidiruvda birinchi chiqadi"
      ]
    ],
    "s5": [
      "Bot linki 15 tanish va 500 notanishga yuborilsa, botga ko'proq odam qaysi tomondan keladi",
      [
        "O'n beshtasidan — ular linkni yonidagilarga ko'rsatadi",
        "Besh yuztasidan — linkni ko'rgan odam ko'proq bo'ladi",
        "Ikkalasidan teng — link ikkalasiga ham yetib bordi"
      ]
    ],
    "s7": [
      "Sayt bitta universitetda nega tez tarqaldi",
      [
        "Saytda odam soni ko'p edi: butun shahar yozila olardi",
        "Sayt birinchi kundan butun dunyo uchun ochiq turardi",
        "Yangilik ertasiga darsda yonma-yon o'tirganlarga yetardi"
      ]
    ]
  },
  "pm-m5d8-v1": {
    "s11": [
      "Suhbatdoshning gapidan qaysi qator varaqqa tushadi",
      [
        "Botdagi tugmalarni ko'zga ko'rinadigan joyga qayta qo'yish kerak",
        "Kecha kechqurun botni ochdim, lekin tugmani topolmay chiqib ketdim",
        "Odamlar kechqurun botni ochadi, lekin tugmani topolmay chiqib ketadi"
      ]
    ],
    "s3": [
      "«Zo'r ekan» degan gapdan botingiz haqida nimani bilib oldingiz",
      [
        "Botda hamma narsa joyida ekanini — o'zgartirish shart emas",
        "Hech narsani — u botda qilgan biror ishini aytmadi",
        "Botni ishlatib ko'rganini — shuning uchun maqtadi"
      ]
    ],
    "s5": [
      "«Kelasi haftadan boshlab botni ishlatasizmi?» savoliga qanday javob keladi",
      [
        "Hali bo'lmagan ish haqida va'da",
        "Bo'lib o'tgan ish haqida hikoya",
        "Kuni va soati aytilgan voqea"
      ]
    ],
    "s7": [
      "Asoschilar uy egalarining oldiga borib nimani bilib oldi",
      [
        "Uy egalari narxni juda baland qo'yib yuborganini",
        "Uy egalari saytga kam kirib turishini",
        "Yomon surat qo'yilgan uy band qilinmasligini"
      ]
    ]
  },
  "pm-m6d12-v1": {
    "s11": [
      "Ishni qaysi ufqqa qo'yishni nima hal qiladi",
      [
        "Ishni bajarish qancha vaqt olishi",
        "Unga kerak narsa qachon tayyor bo'lishi",
        "Qancha odam so'rab turgani",
        "Qaysi ishni o'zimiz ko'proq xohlashimiz"
      ]
    ],
    "s3": [
      "Ish eng uzoq ufqqa tushsa, bu nimani bildiradi",
      [
        "Ish olti oy davom etadi",
        "Ish olti oydan keyin boshlanadi",
        "Ish olti oydan keyin tugaydi",
        "Ish boshqa ishlardan kam muhim"
      ]
    ],
    "s5": [
      "Sartaroshga baho qo'yish nega bugun boshlanmaydi",
      [
        "Boshqa ishlar undan oldin qilinishi kerak",
        "Uni kutayotgan odam juda kam bo'lgan",
        "Unga kerak narsa hali paydo bo'lmagan",
        "Uni qilish uchun juda ko'p vaqt ketadi"
      ]
    ],
    "s7": [
      "Tesla misolida uzoq rejaning asosiy xususiyati nima",
      [
        "Bosqichlar ketma-ket, har biri oldingisiga tayanadi",
        "Hamma bosqich bir vaqtning o'zida boshlanadi",
        "Reja har oy boshidan qaytadan yoziladi",
        "Reja yopiq: uni faqat kompaniya ichidagilar biladi"
      ]
    ]
  },
  "pm-m6d14-v1": {
    "s11": [
      "Sahnaga chiqadigan raqam qanday tanlanadi",
      [
        "Sahnada eng katta ko'rinadigani tanlanadi",
        "Foydalanuvchi olgan natijani sanagani tanlanadi",
        "Qurishga eng ko'p vaqt ketgani tanlanadi",
        "Tizimga yozilgan kod satrlarini sanagani tanlanadi"
      ]
    ],
    "s3": [
      "To'rt raqamdan qaysi biri tizim foydalanuvchiga bergan natijani ko'rsatadi",
      [
        "Uch odam tizimni qurishda qatnashdi",
        "Uch odamning arizasi oxirigacha ko'rib chiqildi",
        "Uch hafta ariza formasiga sarflandi",
        "Uch sahifa ariza formasi uchun alohida chizildi"
      ]
    ],
    "s5": [
      "Slaydda raqam va sanagani turibdi — odam yana nimani bilishi kerak",
      [
        "Bu raqam siz haqingizda nima deyishini",
        "Bu raqamni tizim qanday sanaganini",
        "Bu raqam tizim haqida nimani ko'rsatishini",
        "Bu raqam boshqa jamoalarnikidan katta ekanini"
      ]
    ],
    "s7": [
      "Airbnb varag'idagi raqam qiyinchilik haqida nimani ko'rsatgan",
      [
        "Qiyinchilik qancha odamda borligini",
        "Qiyinchilik qanchalik qiyinligini",
        "Qiyinchilik ustida qancha odam ishlaganini",
        "Qiyinchilik qancha vaqtdan beri borligini"
      ]
    ]
  },
  "pm-m6d2-v1": {
    "s11": [
      "Kim katagi bo'sh qolsa natijada nima bo'ladi",
      [
        "Ish to'xtaydi, kod umuman yozilmaydi",
        "Kim uchun qurishni AI o'zi taxmin qiladi",
        "Qolgan uch katak ham bekor bo'ladi",
        "Ilova baribir hamma odamlarga mos keladi"
      ]
    ],
    "s3": [
      "Og'zaki aytilgan gapdan keyin birinchi nima qilasiz",
      [
        "Eshitganimni yodda saqlab, kod yozaman",
        "Eshitganimni qatorga yozib olaman",
        "Qatorni ish tugagach yozib qo'yaman",
        "AI'ga eslab qolganimcha yozaman"
      ]
    ],
    "s5": [
      "«Natijani qaysi sondan bilamiz?» katagiga qaysi qator yoziladi",
      [
        "Kunda 30 odam joy band qiladi",
        "Uch murabbiy ham ilovadan mamnun",
        "Ilova ikki barobar qulay bo'ladi",
        "Ilova hammaga yoqib qoladi"
      ]
    ],
    "s7": [
      "Til nega birinchi urinishdayoq ishladi",
      [
        "Ular Altairni oldindan sinab ko'rgan edi",
        "Kompaniya tayyor tilni ularga bergan edi",
        "Nima va qaysi kompyuter uchun qurishni aniq bilishgan",
        "Ular tilni bir necha yil davomida puxta yozib chiqishgan"
      ]
    ]
  },
  "pm-m6d6-v1": {
    "s11": [
      "Do'kon egasi hamma ishga chegara qo'ydi, endi nima bo'ladi",
      [
        "Xatolar kamayadi, ish tezligi esa o'zgarmaydi",
        "Har ish do'kon egasi o'qiguncha turib qoladi",
        "Do'kon egasi faqat eng muhim ishlarni o'qiydi",
        "Mijozlar javobni avvalgidan tezroq oladi"
      ]
    ],
    "s3": [
      "Uchala do'konda ham mijozga AI javob yozadi, qaysi birida chegara bor",
      [
        "Javobni AI yozib, o'zi yuboradigan do'konda",
        "Javobni AI yozib, egasi yuboradigan do'konda",
        "Javobni AI ikki marta yozadigan do'konda",
        "Javobni AI yozib, o'zi tekshiradigan do'konda"
      ]
    ],
    "s5": [
      "Chegara birinchi navbatda qaysi ishga kerak bo'ladi",
      [
        "Ilova mijozdan so'rab qiladigan ishga",
        "Do'kon egasi o'zi qo'lda qiladigan ishga",
        "Ilova so'ramay, o'zi qiladigan ishga",
        "Ilova hisobot yig'adigan ishga"
      ]
    ],
    "s7": [
      "AI tavsif yozdi, chegara qaysi ikki qadam orasiga qo'yiladi",
      [
        "Yozilgandan keyin, saytga chiqishdan oldin",
        "Saytga chiqqandan keyin, mijoz o'qishidan oldin",
        "Mijoz o'qigandan keyin, buyurtma berishdan oldin",
        "Rasm qo'yilgach, AI yozishidan oldin"
      ]
    ]
  },
  "practice-02-ai-promo-v18": {
    "s7": [
      "O'yin promo sahifasi uchun qaysi so'rov eng aniq?",
      [
        "«Menga biror sayt qilib ber, chiroyli bo'lsin»",
        "«Ko'k, zamonaviy o'yin sahifasi: tugma va 3 karta»",
        "«Chiroyli, zamonaviy va yorqin sahifa qilib ber»",
        "«O'yin haqida sahifa kerak, hammasini o'zing tanla»"
      ]
    ]
  },
  "practice-03-decompose-v18": {
    "s4": [
      "MVP nima degani?",
      [
        "Eng kichik, lekin ishlaydigan versiya",
        "Eng chiroyli, jozibali dizayn",
        "Eng qimmat, murakkab funksiya",
        "Loyihaning oxirgi, tayyor varianti"
      ]
    ]
  },
  "react-api-get-05-v18": {
    "s12": [
      "Konsolda 404 xatosini ko'rsangiz, birinchi nimani tekshirasiz?",
      [
        "Manzilni — endpoint to'g'ri yozilganmi",
        "Kompyuterni o'chirib yoqaman",
        "React'ni qaytadan o'rnataman",
        "Hech narsani — o'zi tuzalib ketadi"
      ]
    ],
    "s4": [
      "fetch('https://robo-api.example/games') nima qiladi?",
      [
        "Saytni to'liq qaytadan yuklaydi",
        "Manzilga borib ma'lumotni olib keladi",
        "Faylni kompyuterga yuklab saqlaydi",
        "Yangi bo'sh sahifa ochadi"
      ]
    ],
    "s5b": [
      "Server javobini kodda ishlatishdan oldin nima qilamiz?",
      [
        "Hech narsa — javob darrov tayyor bo'ladi",
        "Javobni qaytadan serverga yuboramiz",
        ".json() bilan massivga aylantiramiz",
        "Ma'lumotni qo'lda ko'chirib yozamiz"
      ]
    ],
    "s9": [
      "Serverdan kelgan o'yinlar qanday qilib ekranga chiqadi?",
      [
        "Sahifani qo'lda yangilab turish kerak",
        "fetch o'zi ekranga chizib qo'yadi",
        "useEffect o'zi chizib beradi",
        "setGames state'ga yozadi — React qayta chizadi"
      ]
    ]
  },
  "react-api-post-06-v18": {
    "s12": [
      "Piggy (ID 3) ni o'chirish uchun to'g'ri so'rov qaysi?",
      [
        "DELETE /games/3",
        "DELETE /games — hammasiga yuboramiz",
        "POST /games/3",
        "GET /games/3"
      ]
    ],
    "s4": [
      "Serverga YANGI ma'lumot qo'shish uchun qaysi so'rov ishlatiladi?",
      [
        "GET — u hamma ishni qiladi",
        "POST — yangi yozuv yaratadi",
        "Sahifani yangilash kifoya",
        "DELETE — u yozuvni o'chiradi"
      ]
    ],
    "s5b": [
      "JSON.stringify(newGame) nima qiladi?",
      [
        "O'yinni darhol katalogga chizadi",
        "Obyektda xato bor-yo'qligini tekshiradi",
        "Obyektni JSON matnga aylantiradi",
        "Serverdan javob olib keladi"
      ]
    ],
    "s9": [
      "robo-api.example/games/7 — bu manzil nima degani?",
      [
        "7 ta o'yin olib keladi",
        "Katalogning 7-sahifasini ochadi",
        "7 soniya kutib turadi",
        "ID raqami 7 bo'lgan bitta o'yin"
      ]
    ]
  },
  "react-first-component-02-v18": {
    "s4": [
      "npm run dev buyrug'i nima qiladi?",
      [
        "Saytni internetga chiqarib e'lon qiladi",
        "Loyihani kompyuteringizda ishga tushiradi",
        "Koddagi xatolarni avtomatik tuzatadi",
        "React'ni loyihadan o'chirib tashlaydi"
      ]
    ],
    "s9": [
      "Props nima?",
      [
        "Komponentga uzatiladigan ma'lumot",
        "Komponentning tashqi rangi",
        "React'ni tezlashtiruvchi sozlama",
        "Brauzerga qo'shiladigan qo'shimcha dastur"
      ]
    ]
  },
  "react-intro-01-v18": {
    "s12": [
      "React Native nima imkon beradi?",
      [
        "Faqat kompyuter o'yinlarini yasash",
        "React bilimi bilan telefon ilovasi yasash",
        "Saytlarni rang bilan bezash",
        "Internetga simsiz ulanish"
      ]
    ],
    "s4": [
      "React aslida nima?",
      [
        "Yangi dasturlash tili",
        "JavaScript kutubxonasi",
        "Brauzer dasturining nomi",
        "Operatsion tizim turi"
      ]
    ],
    "s5b": [
      "Komponent nima?",
      [
        "Brauzerning ichki sozlamasi",
        "Internetni tezlashtiradigan dastur",
        "Sahifaning qayta ishlatiladigan bo'lagi",
        "Rasm va video fayllari turi"
      ]
    ],
    "s9": [
      "Virtual DOM nima qiladi?",
      [
        "Sahifani har safar to'liq qayta yuklaydi",
        "Internet ulanishini tezlashtiradi",
        "Kodni avtomatik o'zi yozib beradi",
        "Farqni topib, faqat o'zgargan joyni yangilaydi"
      ]
    ]
  },
  "react-props-reuse-04-v18": {
    "s12": [
      "GameCard o'ziga kelgan props.name'ni o'zgartira oladimi?",
      [
        "Ha — xohlagancha o'zgartiradi",
        "Yo'q — props faqat o'qiladi",
        "Faqat kichik harf bilan yozsa bo'ladi",
        "Faqat kechasi o'zgartiradi"
      ]
    ],
    "s4": [
      "App komponenti GameCard'ga ma'lumotni qanday uzatadi?",
      [
        'Atribut orqali: name="Doors"',
        "Internet orqali yuboradi",
        "Fayl orqali saqlab beradi",
        "GameCard o'zi App'dan olib ketadi"
      ]
    ],
    "s5b": [
      "Props qaysi yo'nalishda oqadi?",
      [
        "Pastdan yuqoriga — boladan otaga",
        "Istalgan tomonga — yuqoriga ham, pastga ham",
        "Faqat yuqoridan pastga — otadan bolaga",
        "Props umuman oqmaydi — bir joyda turadi"
      ]
    ],
    "s9": [
      "Ro'yxatga yangi o'yin qo'shilsa nima bo'ladi?",
      [
        "Katalog kodini ham qayta yozish kerak",
        "Hech narsa — sayt eski holatda qoladi",
        "Butun katalog buzilib qoladi",
        "React yangi kartochkani o'zi chizadi"
      ]
    ]
  },
  "react-state-effect-03-v18": {
    "s12": [
      "State props'dan nimasi bilan farq qiladi?",
      [
        "Farqi yo'q — ikkalasi bir narsa",
        "State — o'z xotirasi; props — tashqaridan keladi",
        "State faqat sonlarni saqlay oladi",
        "Props ancha tezroq ishlaydi"
      ]
    ],
    "s4": [
      "useState(0) nima qaytaradi?",
      [
        "Faqat 0 sonini",
        "Juftlik: qiymat va yangilovchi funksiya",
        "Butunlay yangi komponent",
        "CSS uslublar klassini"
      ]
    ],
    "s5b": [
      "Ekranda yangi qiymat ko'rinishi uchun nima qilamiz?",
      [
        "likes = likes + 1 deb to'g'ridan-to'g'ri yozamiz",
        "Sahifani F5 tugmasi bilan yangilaymiz",
        "setLikes(likes + 1) chaqiramiz",
        "Brauzerni butunlay qayta o'rnatamiz"
      ]
    ],
    "s9": [
      "useEffect(() => {…}, []) — bo'sh massiv bilan qachon ishlaydi?",
      [
        "Har safar 👍 bosilganda",
        "Hech qachon ishlamaydi",
        "Komponent ekranga chiqqanda bir marta",
        "Faqat komponent o'chirilganda"
      ]
    ]
  },
  "vscode-start-01-v1": {
    "s11": [
      "style.css'dagi bezaklar sahifaga qaysi qator orqali ulanadi?",
      [
        '`<link rel="stylesheet" href="style.css">` — `head` ichida',
        '`<style src="style.css">` — `body` ichida',
        '`<css file="style.css">` — `head` ichida',
        '`<script href="style.css">` — `body` oxirida'
      ]
    ],
    "s4": [
      "Loyihadagi fayllar ro'yxatini VS Code'ning qaysi paneli ko'rsatadi?",
      [
        "Terminal — pastdagi buyruq paneli",
        "Explorer — chapdagi fayllar paneli",
        "Extensions — qo'shimcha dasturlar paneli",
        "Status bar — pastki ko'k chiziq"
      ]
    ],
    "s8": [
      "Pastdagi «Go Live» tugmasi bosilganda nima bo'ladi?",
      [
        "Kod internetga chiqadi — hamma ko'ra oladi",
        "VS Code kodni tekshirib, xatolarni topadi",
        "HTML fayl brauzerda jonli ochiladi",
        "Fayl avtomatik saqlanib, yopiladi"
      ]
    ]
  }
};

// src/live/uzEtalon.js
var txt = (v, lang) => {
  if (typeof v === "string") return v;
  if (typeof v === "number") return String(v);
  if (v && typeof v === "object" && !Array.isArray(v) && (typeof v.uz === "string" || typeof v.ru === "string")) return lang === "ru" ? v.ru ?? v.uz : v.uz ?? v.ru;
  return void 0;
};
function uzEtalon(lessonId, questionId, texts, picked) {
  if (!texts || typeof texts !== "object" || texts.lang !== "ru") return texts;
  const e = QT_UZ[lessonId] && QT_UZ[lessonId][questionId];
  if (!e) return texts;
  const [q, opts] = e;
  const ro = Array.isArray(texts.options) ? texts.options.map((o) => txt(o, "ru")) : null;
  if (!ro || !Array.isArray(opts) || opts.length !== ro.length) return { ...texts, question: q };
  const at = (v) => {
    const s = txt(v, "ru");
    return s === void 0 ? -1 : ro.indexOf(s);
  };
  const pi = Number.isInteger(picked) && picked >= 0 && picked < opts.length && (texts.picked === void 0 || ro[picked] === txt(texts.picked, "ru")) ? picked : at(texts.picked);
  const ci = at(texts.correct);
  const out = { ...texts, question: q, options: opts.slice() };
  if (pi >= 0) out.picked = opts[pi];
  else if (texts.picked !== void 0) delete out.picked;
  if (ci >= 0) out.correct = opts[ci];
  else if (texts.correct !== void 0) delete out.correct;
  return out;
}

// src/live/practiceMeta.js
var PRACTICE_CHECKED = {
  "m8-02-event-tracking-v1": [
    "s12"
  ],
  "m8-05-security-basics-v1": [
    "s12"
  ],
  "m8-07-production-deploy-v1": [
    "s11"
  ],
  "m9-07-v1": [
    "s14"
  ],
  "m9-08-v1": [
    "s14"
  ],
  "m9-09-v1": [
    "s13"
  ],
  "m10-02-v1": [
    "s14"
  ],
  "m10-05-v1": [
    "s13"
  ],
  "m11-03-v1": [
    "s14"
  ],
  "m12-03-v1": [
    "s12"
  ],
  "html-takrorlash-01-05-v2": [
    "s11"
  ],
  "js-intro-01-v18": [
    "s15"
  ],
  "practice-01-jonlantirish-v18": [
    "s15"
  ],
  "pean-stack-01-v18": [
    "s15"
  ],
  "practice-04-mvp-deploy-v18": [
    "s15"
  ],
  "react-intro-01-v18": [
    "s15"
  ],
  "data-intro-04-01-v18": [
    "s15",
    "s15b"
  ],
  "db-sql-nosql-04-02-v18": [
    "s15"
  ],
  "nest-routing-04-04-v18": [
    "s15"
  ],
  "api-postman-04-06-v18": [
    "s15"
  ],
  "nest-arch-alive-4a-01-v18": [
    "s19"
  ],
  "nest-arch-resource-4a-02-v18": [
    "s17"
  ],
  "jest-unit-04b-01-v18": [
    "s16"
  ],
  "edge-cases-04b-02-v18": [
    "s16"
  ],
  "cicd-intro-4c-01-v18": [
    "s15"
  ],
  "github-actions-4c-02-v18": [
    "s18"
  ],
  "cicd-ai-pipeline-4c-05-v18": [
    "s15"
  ],
  "full-pro-pipeline-4c-04-v18": [
    "s15"
  ],
  "bot-intro-05-01-v18": [
    "s15"
  ],
  "bot-api-buttons-05-02-v18": [
    "s15"
  ],
  "bot-stateful-memory-05-03-v18": [
    "s15"
  ],
  "bot-ai-brain-05-04-v18": [
    "s15"
  ],
  "bot-ai-agent-05-10-v18": [
    "s15"
  ],
  "sys-arch-06-01-v18": [
    "s15"
  ],
  "arch-patterns-06-03-v18": [
    "s15"
  ],
  "agent-arch-06-04-v18": [
    "s15"
  ],
  "claude-skills-06-05-v18": [
    "s15"
  ],
  "write-skill-06-07-v18": [
    "s15"
  ],
  "pipeline-project-06-08-v18": [
    "s15"
  ],
  "rn-basics-06-09-v18": [
    "s15"
  ],
  "rn-app-06-10-v18": [
    "s15"
  ],
  "mobile-practice-06-11-v18": [
    "s15"
  ],
  "full-system-06-13-v18": [
    "s15"
  ],
  "m7-04-v1": [
    "s12"
  ],
  "m7-05-v1": [
    "s15"
  ]
};

// src/live/useLiveSession.js
var LiveGateCtx = createContext(null);
var STORED_MODES = ["self", "student", "mentor", "solo", "review"];
var langRejected = false;
async function withLangRetry(send) {
  if (langRejected) return send(null);
  try {
    return await send(getLiveLang());
  } catch (e) {
    if (!(e && e.status === 400 && e.code === "validation_failed")) throw e;
    const res = await send(null);
    langRejected = true;
    return res;
  }
}
function useLiveSession(lessonId, answerKey, opts = {}) {
  const previewRef = useRef(null);
  if (previewRef.current === null) previewRef.current = notePreviewProps(opts);
  const preview = previewRef.current;
  const liveToken = preview ? null : opts.liveToken || null;
  const lessonVersion = opts.lessonVersion || BUILD_LESSON_VERSION;
  const screenMetaRef = useRef(null);
  screenMetaRef.current = Array.isArray(opts.screenMeta) ? opts.screenMeta : null;
  const screenIdOf = (idx) => {
    const m = screenMetaRef.current && screenMetaRef.current[idx];
    return (m && typeof m.id === "string" && m.id ? m.id : `s${idx}`).slice(0, 64);
  };
  const keyRef = useRef(answerKey);
  keyRef.current = answerKey;
  useEffect(() => {
    unsealPayload(lessonId);
  }, [lessonId]);
  const initRef = useRef(void 0);
  if (initRef.current === void 0) initRef.current = LIVE_ENABLED && !preview ? liveRead(lessonId) : null;
  const init = initRef.current;
  const [mode, setMode] = useState(() => {
    if (!LIVE_ENABLED || preview) return "self";
    if (init && STORED_MODES.includes(init.mode)) return init.mode;
    return "choosing";
  });
  const [pin, setPin] = useState(init?.pin || null);
  const tokenRef = useRef(init?.token || null);
  const playerRef = useRef(init?.playerId ? { id: init.playerId, token: init.playerToken } : null);
  const sessionRef = useRef(init?.sessionId || null);
  const nickRef = useRef(init?.nickname || "");
  const [mentorScreen, setMentorScreen] = useState(init?.lastScreen || 0);
  const mentorScreenRef = useRef(0);
  mentorScreenRef.current = mentorScreen;
  const [mentorMax, setMentorMax] = useState(init?.maxScreen ?? init?.lastScreen ?? 0);
  const [status, setStatus] = useState("live");
  const [mentorAlive, setMentorAlive] = useState(true);
  const [connected, setConnected] = useState(true);
  const [ended, setEnded] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [busy, setBusy] = useState(false);
  const [quiz, setQuiz] = useState({ state: "off", q: -1 });
  const [revealScreen, setRevealScreen] = useState(-1);
  const lastSeenRef = useRef(Date.now());
  const lastUpdatedRef = useRef(null);
  const mentorScreenOf = (row) => typeof row.cur_screen === "number" ? row.cur_screen : row.max_screen;
  const syncQuiz = useCallback((row) => {
    const qs = row?.quiz_state || "off", qq = row?.quiz_q ?? -1;
    setQuiz((p) => p.state === qs && p.q === qq ? p : { state: qs, q: qq });
    const rv = row?.reveal_screen ?? -1;
    setRevealScreen((p) => p === rv ? p : rv);
  }, []);
  useEffect(() => {
    if (mode !== "student" || !pin) return;
    let on2 = true, timer = null, delay = LIVE_POLL_MS;
    const schedule = () => {
      if (on2) timer = setTimeout(tick, delay);
    };
    const tick = async () => {
      if (typeof document !== "undefined" && document.hidden) {
        schedule();
        return;
      }
      try {
        const row = await liveGet(pin);
        if (!on2) return;
        delay = LIVE_POLL_MS;
        setConnected(true);
        if (!row) {
          setStatus((p) => p === "ended" ? p : "ended");
          schedule();
          return;
        }
        const mScr = mentorScreenOf(row);
        const mMax = Math.max(row.max_screen ?? 0, mScr);
        setMentorScreen((p) => p === mScr ? p : mScr);
        setMentorMax((p) => mMax > p ? mMax : p);
        setStatus((p) => p === row.status ? p : row.status);
        syncQuiz(row);
        if (row.updated_at !== lastUpdatedRef.current) {
          lastUpdatedRef.current = row.updated_at;
          lastSeenRef.current = Date.now();
          liveStore(lessonId, { mode: "student", pin, lastScreen: mScr, maxScreen: mMax, playerId: playerRef.current?.id, playerToken: playerRef.current?.token, nickname: nickRef.current, sessionId: sessionRef.current });
        }
        const alive = Date.now() - lastSeenRef.current < LIVE_STALE_MS;
        setMentorAlive((p) => p === alive ? p : alive);
      } catch {
        if (!on2) return;
        setConnected(false);
        delay = Math.min(delay * 2, LIVE_POLL_MAX_MS);
      }
      schedule();
    };
    tick();
    const onVis = () => {
      if (!document.hidden) {
        clearTimeout(timer);
        delay = LIVE_POLL_MS;
        tick();
      }
    };
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVis);
    return () => {
      on2 = false;
      clearTimeout(timer);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVis);
    };
  }, [mode, pin, lessonId]);
  useEffect(() => {
    if (mode !== "mentor" || !pin) return;
    let on2 = true;
    liveGet(pin).then((row) => {
      if (!on2) return;
      if (!row || row.status === "ended") {
        liveClear(lessonId);
        setPin(null);
        tokenRef.current = null;
        setMode("choosing");
        setEnded(false);
        return;
      }
      syncQuiz(row);
    }).catch(() => {
    });
    const beat = () => {
      liveRpc("session_heartbeat", { p_pin: pin, p_token: tokenRef.current }).catch(() => {
      });
    };
    beat();
    const id = setInterval(beat, LIVE_HEARTBEAT_MS);
    const onVis = () => {
      if (typeof document !== "undefined" && !document.hidden) beat();
    };
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVis);
    return () => {
      on2 = false;
      clearInterval(id);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVis);
    };
  }, [mode, pin, lessonId]);
  const startMentor = useCallback(async (mentorCode) => {
    setBusy(true);
    setJoinError("");
    try {
      const res = await liveRpc("create_session", { p_lesson_id: lessonId, p_mentor_code: (mentorCode || "").trim() });
      const row = Array.isArray(res) ? res[0] : res;
      if (!row?.pin) throw new Error("no pin");
      tokenRef.current = row.token;
      setPin(row.pin);
      setMode("mentor");
      setEnded(false);
      liveStore(lessonId, { mode: "mentor", pin: row.pin, token: row.token });
      if (keyRef.current) liveRpc("set_quiz_keys", { p_lesson_id: lessonId, p_mentor_code: (mentorCode || "").trim(), p_keys: keyRef.current }).catch(() => {
      });
    } catch (e) {
      const st = e && e.status;
      setJoinError(
        st === 401 || st === 403 ? tr({ uz: "Mentor kodi noto'g'ri.", ru: "Неверный код ментора." }) : st ? tr({ uz: `Server javob bermadi (xato ${st}). Birozdan keyin urinib ko'ring.`, ru: `Сервер не ответил (ошибка ${st}). Попробуйте чуть позже.` }) : tr({
          uz: "Serverga ulanib bo'lmadi. Internetni tekshiring — yoki «← Orqaga» bosib, «O'zim mustaqil ko'raman» bilan darsni jonli rejimsiz o'tkazing.",
          ru: "Не удалось подключиться к серверу. Проверьте интернет — или нажмите «← Назад» и выберите «Смотрю самостоятельно», чтобы провести урок без живого режима."
        })
      );
    } finally {
      setBusy(false);
    }
  }, [lessonId]);
  const joinStudent = useCallback(async (raw, rawNick) => {
    const p = (raw || "").replace(/\D/g, "");
    const nick = (rawNick || "").trim();
    if (p.length < 4) {
      setJoinError(tr({ uz: "Kodni to'liq kiriting.", ru: "Введите код полностью." }));
      return;
    }
    if (nick.length < 2) {
      setJoinError(tr({ uz: "Ismingizni kiriting (kamida 2 harf).", ru: "Введите имя (минимум 2 буквы)." }));
      return;
    }
    setBusy(true);
    setJoinError("");
    try {
      const row = await liveGet(p);
      if (!row) {
        setJoinError(tr({ uz: "Bunday kod topilmadi.", ru: "Такой код не найден." }));
        setBusy(false);
        return;
      }
      if (row.lesson_id && row.lesson_id !== lessonId) {
        setJoinError(tr({ uz: "Bu kod boshqa darsga tegishli.", ru: "Этот код относится к другому уроку." }));
        setBusy(false);
        return;
      }
      if (row.status !== "live") {
        setJoinError(tr({ uz: "Bu dars allaqachon yakunlangan.", ru: "Этот урок уже завершён." }));
        setBusy(false);
        return;
      }
      const res = await liveRpc("join_session", { p_pin: p, p_nickname: nick });
      const player = Array.isArray(res) ? res[0] : res;
      if (!player?.player_id) throw new Error("no player");
      playerRef.current = { id: player.player_id, token: player.token };
      sessionRef.current = null;
      nickRef.current = nick;
      nickStore(nick);
      lastUpdatedRef.current = row.updated_at;
      lastSeenRef.current = Date.now();
      const jScr = mentorScreenOf(row), jMax = Math.max(row.max_screen ?? 0, jScr);
      setPin(p);
      setMentorScreen(jScr);
      setMentorMax(jMax);
      setStatus(row.status);
      setMode("student");
      liveStore(lessonId, { mode: "student", pin: p, lastScreen: jScr, maxScreen: jMax, playerId: player.player_id, playerToken: player.token, nickname: nick });
    } catch (e) {
      const m = String(e?.message || "");
      setJoinError(/ism|band|kod|dars|belgi/i.test(m) ? m : tr({ uz: "Ulanib bo'lmadi. Internetni tekshiring.", ru: "Не удалось подключиться. Проверьте интернет." }));
    } finally {
      setBusy(false);
    }
  }, [lessonId]);
  const selfStudy = useCallback(() => {
    setMode("self");
    liveStore(lessonId, { mode: "self" });
  }, [lessonId]);
  const screenOpenRef = useRef({ off: false, last: null });
  const curScreenRef = useRef(null);
  const reportScreen = useCallback((idx) => {
    if (Number.isInteger(idx) && idx >= 0) curScreenRef.current = idx;
    if (mode === "mentor" && pin) {
      liveRpc("advance_session", { p_pin: pin, p_token: tokenRef.current, p_screen: idx }).catch(() => {
      });
      return;
    }
    const so = screenOpenRef.current;
    if (mode !== "student" && mode !== "solo" || !pin || !playerRef.current || so.off || !lmsTokenRef.current || !Number.isInteger(idx) || idx < 0 || so.last === `${pin}:${idx}`) return;
    so.last = `${pin}:${idx}`;
    const byStudent = !(mode === "student" && idx === mentorScreenRef.current);
    liveRpc("screen_open", { p_pin: pin, p_player_id: playerRef.current.id, p_token: playerRef.current.token, p_screen: idx, p_screen_id: screenIdOf(idx), p_by_student: byStudent, p_client_ts: Date.now() }).catch((e) => {
      if (e && (e.status === 404 || e.status === 400)) so.off = true;
    });
  }, [mode, pin]);
  const endSession = useCallback(() => {
    if (mode === "mentor" && pin) {
      liveRpc("end_session", { p_pin: pin, p_token: tokenRef.current }).catch(() => {
      });
      setEnded(true);
    }
  }, [mode, pin]);
  const practiceOffRef = useRef(false);
  const checkedScreensRef = useRef(/* @__PURE__ */ new Set());
  const submitAnswer = useCallback((screenIdx, questionId, picked, correct, elapsedMs) => {
    const isArena = /^quiz-\d+$/.test(String(questionId || ""));
    if (isArena && mode === "student") {
      logArena(lessonId, questionId, { picked, correct, elapsedMs, mode });
      setArenaRev((n) => n + 1);
    }
    if (isArena && mode === "solo") return;
    if (mode !== "student" && mode !== "solo" || !pin || !playerRef.current) return;
    const body = {
      p_pin: pin,
      p_player_id: playerRef.current.id,
      p_token: playerRef.current.token,
      p_screen: screenIdx,
      p_question_id: questionId || "",
      p_picked: picked,
      p_correct: !!correct,
      p_elapsed_ms: Math.max(0, Math.round(elapsedMs || 0))
    };
    const attempt2 = (n) => {
      liveRpc("submit_answer", body).catch(() => {
        if (n < 3) setTimeout(() => attempt2(n + 1), 3e3 * (n + 1));
      });
    };
    attempt2(0);
    if (!lmsTokenRef.current || practiceOffRef.current || isArena) return;
    if (checkedScreensRef.current.has(`${pin}:${playerRef.current.id}:${screenIdx}`)) return;
    const qid = String(questionId || "");
    const pm = /^practice-(\d+)$/.exec(qid);
    const key = keyRef.current && Object.prototype.hasOwnProperty.call(keyRef.current, qid) ? keyRef.current[qid] : void 0;
    const kind = pm ? "done" : key === -1 ? "done" : (PRACTICE_CHECKED[lessonId] || []).includes(qid) ? "checked" : null;
    if (!kind) return;
    const scr = pm ? Number(pm[1]) : screenIdx;
    if (!Number.isInteger(scr) || scr < 0 || scr > 9999) return;
    liveRpc("record_practice", {
      p_pin: pin,
      p_player_id: playerRef.current.id,
      p_token: playerRef.current.token,
      p_screen: scr,
      p_screen_id: qid.slice(0, 64),
      p_checked: kind === "checked",
      p_correct: kind === "checked" ? !!correct : null
    }).catch((e) => {
      if (e && (e.status === 404 || e.status === 400)) practiceOffRef.current = true;
    });
  }, [mode, pin, lessonId]);
  const reportCheck2 = useCallback(({ correct, text = null, id = null, sub = null, screen = null } = {}) => {
    const scr = Number.isInteger(screen) ? screen : curScreenRef.current;
    if (mode !== "student" && mode !== "solo" || !pin || !playerRef.current || !lmsTokenRef.current || practiceOffRef.current) return;
    if (!Number.isInteger(scr) || scr < 0 || scr > 9999 || typeof correct !== "boolean") return;
    checkedScreensRef.current.add(`${pin}:${playerRef.current.id}:${scr}`);
    liveRpc("record_practice", {
      p_pin: pin,
      p_player_id: playerRef.current.id,
      p_token: playerRef.current.token,
      p_screen: scr,
      p_screen_id: (id || (sub ? `${screenIdOf(scr)}:${sub}` : screenIdOf(scr))).slice(0, 64),
      p_checked: true,
      p_correct: correct,
      p_text: typeof text === "string" && text ? text.slice(0, 300) : null
    }).catch((e) => {
      if (e && (e.status === 404 || e.status === 400)) practiceOffRef.current = true;
    });
  }, [mode, pin]);
  useEffect(() => setCheckReporter(reportCheck2), [reportCheck2]);
  const quizRef = useRef(quiz);
  quizRef.current = quiz;
  const arenaShownRef = useRef({ off: false, pin: null });
  const arenaStart2 = useCallback((run) => {
    if (mode === "student" || mode === "solo") arenaStart(lessonId, { run, mode, pin });
    const as = arenaShownRef.current;
    if (mode !== "student" || !pin || !playerRef.current || !lmsTokenRef.current || as.off || as.pin === pin) return;
    as.pin = pin;
    const player = playerRef.current;
    const qNow = quizRef.current;
    (qNow && qNow.state === "q" && qNow.q >= 0 ? Promise.resolve(qNow.q) : liveGet(pin).then((row) => row && row.quiz_state === "q" ? row.quiz_q : -1)).then((qq) => {
      if (!(qq >= 0)) {
        as.pin = null;
        return null;
      }
      return liveRpc("arena_shown", { p_pin: pin, p_player_id: player.id, p_token: player.token, p_question_id: `quiz-${qq}`, p_order: qq + 1 });
    }).catch((e) => {
      as.pin = null;
      if (e && (e.status === 404 || e.status === 400)) as.off = true;
    });
  }, [mode, pin, lessonId]);
  const arenaDone2 = useCallback(() => {
    if (mode === "student" || mode === "solo") arenaDone(lessonId);
  }, [mode, lessonId]);
  const arenaOptsRef = useRef(null);
  arenaOptsRef.current = opts.arena || null;
  const [arenaRev, setArenaRev] = useState(0);
  const [podiumWait, setPodiumWait] = useState(false);
  const podiumWaitRef = useRef(false);
  podiumWaitRef.current = podiumWait;
  const quizState = quiz.state;
  useEffect(() => {
    const expected = mode === "student" && !!sessionRef.current && !!arenaOptsRef.current && podiumExpected(lessonId, pin);
    if (!expected) {
      setPodiumWait(false);
      return;
    }
    if (quizState !== "done") {
      setPodiumWait(status !== "ended" && mentorAlive);
      return;
    }
    setPodiumWait(true);
    let on2 = true, t = null, delay = 1500;
    const run = async () => {
      try {
        const [players, rows] = await Promise.all([livePlayers(pin), liveQuizAnswers(pin)]);
        if (!on2) return;
        const place = arenaPlaceOf(players, rows, playerRef.current?.id, arenaOptsRef.current);
        if (place >= 1) {
          arenaPlace(lessonId, { gameId: sessionRef.current, pin, place });
          setPodiumWait(false);
          return;
        }
      } catch {
        if (!on2) return;
      }
      delay = Math.min(delay * 2, 15e3);
      t = setTimeout(run, delay);
    };
    run();
    return () => {
      on2 = false;
      clearTimeout(t);
    };
  }, [mode, pin, lessonId, quizState, status, mentorAlive, arenaRev]);
  const heldFinishRef = useRef(null);
  const skipPodiumRef = useRef(false);
  const [finishHeld2, setFinishHeld] = useState(false);
  const holdFinish = useCallback((fn) => {
    if (skipPodiumRef.current || !podiumWaitRef.current || typeof fn !== "function") return false;
    heldFinishRef.current = fn;
    finishHold.set(true);
    setFinishHeld(true);
    return true;
  }, []);
  const releaseFinish = useCallback(() => {
    const fn = heldFinishRef.current;
    heldFinishRef.current = null;
    setFinishHeld(false);
    if (fn) fn();
    finishHold.set(false);
  }, []);
  useEffect(() => {
    if (finishHeld2 && !podiumWait) releaseFinish();
  }, [finishHeld2, podiumWait, releaseFinish]);
  const finishWithoutPodium = useCallback(() => {
    skipPodiumRef.current = true;
    releaseFinish();
  }, [releaseFinish]);
  const recordAttempt = useCallback((screenIdx, questionId, picked, elapsedMs, texts) => {
    logAttempt(lessonId, screenIdx, { picked, texts, elapsedMs });
    if (mode !== "student" && mode !== "solo" || !pin || !playerRef.current) return;
    texts = uzEtalon(lessonId, questionId, texts, picked);
    const lang = texts && texts.lang === "ru" ? "ru" : "uz";
    const cut2 = (v) => {
      const x = asText(v, lang);
      return typeof x === "string" ? x.slice(0, 300) : void 0;
    };
    const t = texts && typeof texts === "object" ? {
      question: cut2(texts.question),
      options: Array.isArray(texts.options) ? texts.options.slice(0, 6).map((o) => cut2(o) ?? "") : void 0,
      picked: cut2(texts.picked),
      correct: cut2(texts.correct),
      lang: texts.lang === "ru" ? "ru" : "uz"
    } : void 0;
    if (t) {
      for (const k of Object.keys(t)) if (t[k] === void 0) delete t[k];
    }
    const body = {
      p_pin: pin,
      p_player_id: playerRef.current.id,
      p_token: playerRef.current.token,
      p_screen: screenIdx,
      p_question_id: questionId || "",
      p_picked: picked,
      p_elapsed_ms: Math.max(0, Math.round(elapsedMs || 0)),
      ...t ? { p_texts: t } : {}
    };
    const attempt2 = (n) => {
      liveRpc("record_attempt", body).catch(() => {
        if (n < 3) setTimeout(() => attempt2(n + 1), 3e3 * (n + 1));
      });
    };
    attempt2(0);
  }, [mode, pin]);
  const quizControl = useCallback(async (state, q) => {
    if (mode !== "mentor" || !pin) throw new Error("mentor emas");
    await liveRpc("quiz_control", { p_pin: pin, p_token: tokenRef.current, p_state: state, p_q: q ?? -1 });
    setQuiz({ state, q: q ?? -1 });
  }, [mode, pin]);
  const mentorReveal = useCallback((screenIdx) => {
    if (mode !== "mentor" || !pin) return;
    setRevealScreen(screenIdx);
    liveRpc("reveal_screen", { p_pin: pin, p_token: tokenRef.current, p_screen: screenIdx }).catch(() => {
    });
  }, [mode, pin]);
  const [lms, setLms] = useState({ state: "idle", choices: null, message: "" });
  const [attempt, setAttempt] = useState(null);
  const [serverProgress, setServerProgress] = useState(null);
  const lmsTokenRef = useRef(null);
  const openChannel = useCallback((tok2, att) => {
    if (!att || att.status !== "active") {
      setProgressChannel(lessonId, null);
      return;
    }
    setProgressChannel(lessonId, {
      token: tok2,
      attemptId: att.id,
      status: "active",
      lessonVersion,
      onFinished: (info) => setAttempt((a) => a && a.id === att.id ? { ...a, status: "finished", finish_reason: info?.reason || "completed" } : a)
    });
  }, [lessonId, lessonVersion]);
  const applyServerSession = useCallback((p, tok2) => {
    if (!p || typeof p !== "object") return false;
    const att = p.attempt && p.attempt.id ? p.attempt : null;
    setDarsApi(
      lessonId,
      att && p.mode !== "mentor" ? { attempt_id: att.id, session_key: p.session_key ?? null, lesson_version: att.lesson_version ?? lessonVersion ?? null, v2: p.result_schema === 2 } : null,
      { auto: !!att && att.status === "active" && (p.mode === "student" || p.mode === "solo") }
    );
    const prog = p.progress ? { ...p.progress, seq: Date.now() + Math.random() } : null;
    if (p.mode === "mentor" && p.pin && p.token) {
      tokenRef.current = p.token;
      setPin(p.pin);
      setEnded(false);
      setJoinError("");
      setMode("mentor");
      liveStore(lessonId, { mode: "mentor", pin: p.pin, token: p.token });
      setAttempt(null);
      setProgressChannel(lessonId, null);
      return true;
    }
    if (p.mode === "student" && p.pin && p.playerId && p.playerToken) {
      playerRef.current = { id: p.playerId, token: p.playerToken };
      sessionRef.current = typeof p.session_id === "string" ? p.session_id : null;
      nickRef.current = p.nickname || "";
      if (p.nickname) nickStore(p.nickname);
      lastUpdatedRef.current = null;
      lastSeenRef.current = Date.now();
      const scr = p.lastScreen || 0, mx = Math.max(p.maxScreen || 0, scr);
      setPin(p.pin);
      setMentorScreen(scr);
      setMentorMax(mx);
      setStatus("live");
      setJoinError("");
      setMode("student");
      liveStore(lessonId, { mode: "student", pin: p.pin, lastScreen: scr, maxScreen: mx, playerId: p.playerId, playerToken: p.playerToken, nickname: p.nickname, attemptId: p.attempt?.id, sessionId: sessionRef.current });
      setAttempt(p.attempt || null);
      if (prog) setServerProgress(prog);
      openChannel(tok2, p.attempt);
      return true;
    }
    if (p.mode === "solo" && p.pin && p.playerId && p.playerToken) {
      playerRef.current = { id: p.playerId, token: p.playerToken };
      sessionRef.current = null;
      nickRef.current = p.nickname || "";
      if (p.nickname) nickStore(p.nickname);
      setPin(p.pin);
      setStatus("live");
      setJoinError("");
      setMode("solo");
      liveStore(lessonId, { mode: "solo", pin: p.pin, playerId: p.playerId, playerToken: p.playerToken, nickname: p.nickname, attemptId: p.attempt?.id });
      setAttempt(p.attempt || null);
      if (prog) setServerProgress(prog);
      openChannel(tok2, p.attempt);
      return true;
    }
    if (p.mode === "review") {
      setJoinError("");
      setMode("review");
      liveStore(lessonId, { mode: "review", attemptId: p.attempt?.id });
      setAttempt(p.attempt || null);
      if (prog) setServerProgress(prog);
      setProgressChannel(lessonId, null);
      return true;
    }
    return false;
  }, [lessonId, lessonVersion, openChannel]);
  const joinWithToken = useCallback(async (sessionId) => {
    const tok2 = lmsTokenRef.current;
    if (!tok2) return;
    setLms((s) => ({ ...s, state: "joining", message: "" }));
    try {
      const body = { lesson_id: lessonId };
      if (lessonVersion) body.lesson_version = lessonVersion;
      if (sessionId) body.session_id = sessionId;
      if (keyRef.current && peekTokenRole(tok2) === "mentor") body.answer_key = keyRef.current;
      const res = await withLangRetry((lang) => lmsJoin(tok2, lang ? { ...body, lang } : body));
      if (res && Array.isArray(res.choose)) {
        setLms({ state: "choose", choices: res.choose, message: "" });
        return;
      }
      if (applyServerSession(res, tok2)) {
        setLms({ state: "joined", choices: null, message: "" });
        return;
      }
      setLms({ state: "error", choices: null, message: "" });
    } catch (e) {
      const code = e && e.code || "";
      setLms({ state: code === "no_active_session" ? "none" : "error", choices: null, message: String(e && e.message || "") });
    }
  }, [lessonId, lessonVersion, applyServerSession]);
  const restartAttempt = useCallback(async () => {
    resetResultDetails(lessonId, { keepArena: true });
    const tok2 = lmsTokenRef.current;
    if (!tok2) return false;
    setBusy(true);
    try {
      const res = await withLangRetry((lang) => lmsRestart(tok2, lessonId, lessonVersion, lang));
      return applyServerSession(res, tok2);
    } catch (e) {
      setJoinError(String(e && e.message || tr({ uz: "Qaytadan boshlab bo'lmadi.", ru: "Не удалось начать заново." })));
      return false;
    } finally {
      setBusy(false);
    }
  }, [lessonId, lessonVersion, applyServerSession]);
  useEffect(() => {
    if (!LIVE_ENABLED || !liveToken || lmsTokenRef.current === liveToken) return;
    lmsTokenRef.current = liveToken;
    joinWithToken();
  }, [liveToken, joinWithToken]);
  const [liveJoinedNote, setLiveJoinedNote] = useState(false);
  const attemptId = attempt?.id || null, attemptStatus = attempt?.status || null;
  useEffect(() => {
    if (mode !== "solo" || lms.state !== "joined" || !attemptId || attemptStatus !== "active") return;
    const tok2 = lmsTokenRef.current;
    if (!tok2 || peekTokenRole(tok2) !== "student") return;
    let on2 = true, inFlight = false;
    const recheck = async () => {
      if (!on2 || inFlight || typeof document !== "undefined" && document.hidden) return;
      inFlight = true;
      try {
        const body = { lesson_id: lessonId };
        if (lessonVersion) body.lesson_version = lessonVersion;
        const res = await withLangRetry((lang) => lmsJoin(tok2, lang ? { ...body, lang } : body));
        if (!on2 || !res || res.mode !== "student") return;
        resetResultDetails(lessonId, { keepArena: true });
        if (applyServerSession(res, tok2)) setLiveJoinedNote(true);
      } catch {
      } finally {
        inFlight = false;
      }
    };
    const id = setInterval(recheck, LMS_SOLO_RECHECK_MS);
    const onVis = () => {
      if (typeof document !== "undefined" && !document.hidden) recheck();
    };
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVis);
    return () => {
      on2 = false;
      clearInterval(id);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVis);
    };
  }, [mode, lms.state, attemptId, attemptStatus, lessonId, lessonVersion, applyServerSession]);
  useEffect(() => {
    if (!liveJoinedNote) return;
    const t = setTimeout(() => setLiveJoinedNote(false), 8e3);
    return () => clearTimeout(t);
  }, [liveJoinedNote]);
  useEffect(() => () => setProgressChannel(lessonId, null), [lessonId]);
  return {
    mode,
    pin,
    mentorScreen,
    mentorMax,
    status,
    mentorAlive,
    connected,
    ended,
    joinError,
    busy,
    startMentor,
    joinStudent,
    selfStudy,
    reportScreen,
    endSession,
    submitAnswer,
    arenaStart: arenaStart2,
    arenaDone: arenaDone2,
    podiumWait,
    finishHeld: finishHeld2,
    holdFinish,
    finishWithoutPodium,
    recordAttempt,
    quiz,
    quizControl,
    revealScreen,
    mentorReveal,
    playerId: playerRef.current?.id || null,
    nickname: nickRef.current,
    lms,
    joinWithToken,
    hasLmsToken: !!liveToken,
    attempt,
    serverProgress,
    restartAttempt,
    liveJoinedNote,
    preview
  };
}

// src/live/useServerProgress.js
import { useEffect as useEffect2, useRef as useRef2 } from "react";
function useServerProgress(live, refs) {
  const seenRef = useRef2(null);
  const p = live && live.serverProgress;
  useEffect2(() => {
    if (!p || !p.seq || seenRef.current === p.seq) return;
    seenRef.current = p.seq;
    const { setScreen, setAnswers, setEarned, earnedRef, startTimeRef, total } = refs || {};
    let answers = p.answers && typeof p.answers === "object" ? p.answers : {};
    let earned = Array.isArray(p.earned) ? p.earned : [];
    let screen = Number.isInteger(p.screen) ? p.screen : 0;
    if (p.total && total && p.total !== total) {
      answers = {};
      earned = [];
      screen = 0;
    }
    if (total) screen = Math.min(Math.max(screen, 0), total - 1);
    if (typeof setAnswers === "function") setAnswers(answers);
    if (typeof setScreen === "function") setScreen(screen);
    if (earnedRef && typeof earnedRef === "object") earnedRef.current = new Set(earned);
    if (typeof setEarned === "function") setEarned(new Set(earned));
    if (startTimeRef && typeof startTimeRef === "object") startTimeRef.current = Number.isInteger(p.startedAt) ? p.startedAt : Date.now();
  }, [p]);
}

// src/live/useAutoNext.js
import { useEffect as useEffect3, useRef as useRef3, useState as useState2 } from "react";
var AUTO_NEXT_MS = 6e3;
function useAutoNext({ on: on2, onFire, qKey }) {
  const [sec, setSec] = useState2(null);
  const [auto, setAuto] = useState2(true);
  const firedRef = useRef3(false);
  const fireRef = useRef3(onFire);
  fireRef.current = onFire;
  useEffect3(() => {
    firedRef.current = false;
  }, [qKey]);
  useEffect3(() => {
    if (!on2 || !auto) {
      setSec(null);
      return void 0;
    }
    const deadline = Date.now() + AUTO_NEXT_MS;
    setSec(Math.ceil(AUTO_NEXT_MS / 1e3));
    const iv = setInterval(() => {
      const rem = deadline - Date.now();
      if (rem > 0) {
        setSec(Math.ceil(rem / 1e3));
        return;
      }
      clearInterval(iv);
      setSec(null);
      if (!firedRef.current) {
        firedRef.current = true;
        fireRef.current();
      }
    }, 200);
    return () => clearInterval(iv);
  }, [on2, auto, qKey]);
  const fireNow = () => {
    if (firedRef.current) return;
    firedRef.current = true;
    setSec(null);
    fireRef.current();
  };
  const shown = on2 && auto ? sec ?? Math.ceil(AUTO_NEXT_MS / 1e3) : null;
  return {
    sec: shown,
    auto,
    fireNow,
    pause: () => setAuto(false),
    resume: () => setAuto(true)
  };
}

// src/live/LiveUI.jsx
import React2, { useState as useState3, useEffect as useEffect4 } from "react";
var LT = { bg: "#F6F4EF", ink: "#0E0E10", ink2: "#5A5A60", ink3: "#A7A6A2", paper: "#FFFFFF", accent: "#FF4F28", accentSoft: "#FFE8E1", success: "#1F7A4D" };
var _liveBtnPri = { background: LT.accent, color: "#fff", border: "none", borderRadius: 12, padding: "14px 20px", fontSize: 16, fontWeight: 700, cursor: "pointer" };
var _liveBtnSec = { background: LT.paper, color: LT.accent, border: "2px solid " + LT.accent, borderRadius: 12, padding: "12px 20px", fontSize: 16, fontWeight: 700, cursor: "pointer" };
var _liveBadgeS = { position: "fixed", top: 2, left: "50%", transform: "translateX(-50%)", zIndex: 9998, background: LT.paper, border: `1px solid ${LT.ink3}55`, borderRadius: 99, padding: "2px 14px", fontSize: 13, fontWeight: 600, color: LT.ink2, boxShadow: "0 2px 10px rgba(58,53,48,0.12)", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", maxWidth: "92vw" };
var _liveDot = (c) => ({ width: 8, height: 8, borderRadius: 99, background: c, display: "inline-block" });
function LiveBigCode({ pin, onClose }) {
  const digits = String(pin || "").split("");
  const overlay = { position: "fixed", inset: 0, zIndex: 1e4, background: LT.ink, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "clamp(16px,4vw,40px)", textAlign: "center" };
  const box = { background: LT.paper, color: LT.ink, borderRadius: "clamp(10px,1.6vw,18px)", fontFamily: "monospace", fontWeight: 800, lineHeight: 1, fontSize: "clamp(48px,13vw,150px)", padding: "clamp(10px,2vw,28px) clamp(12px,2.2vw,30px)", boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)" };
  return <div style={overlay}>
      <div style={{ fontSize: "clamp(13px,2vw,18px)", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: LT.accent, marginBottom: "clamp(14px,3vw,28px)" }}>{tr({ uz: "Jonli darsga qo'shilish", ru: "Подключение к живому уроку" })}</div>
      <div style={{ display: "flex", gap: "clamp(6px,1.4vw,16px)", justifyContent: "center", flexWrap: "wrap" }}>{digits.map((d, i) => <span key={i} style={box}>{d}</span>)}</div>
      <p style={{ color: "#fff", opacity: 0.85, fontSize: "clamp(15px,2.2vw,22px)", maxWidth: 640, margin: "clamp(20px,4vw,36px) 0 0", lineHeight: 1.5 }}>{tr({ uz: <>Shu darsni o'z qurilmangizda oching → <b style={{ color: "#fff" }}>«👨‍🎓 O'quvchiman»</b> → shu kodni kiriting.</>, ru: <>Откройте этот урок на своём устройстве → <b style={{ color: "#fff" }}>«👨‍🎓 Я ученик»</b> → введите этот код.</> })}</p>
      <button onClick={onClose} style={{ marginTop: "clamp(22px,4vw,40px)", background: LT.accent, color: "#fff", border: "none", borderRadius: 14, padding: "clamp(12px,1.6vw,16px) clamp(24px,3vw,36px)", fontSize: "clamp(15px,1.8vw,18px)", fontWeight: 700, cursor: "pointer" }}>{tr({ uz: "Darsni boshlash →", ru: "Начать урок →" })}</button>
    </div>;
}
function LiveGate({ live, title = "Jonli dars" }) {
  const [code, setCode] = useState3("");
  const [nick, setNick] = useState3(() => nickRead());
  const [mentorCode, setMentorCode] = useState3("");
  const [role, setRole] = useState3("student");
  const card = { position: "relative", width: "100%", maxWidth: 420, background: LT.paper, borderRadius: 20, padding: "clamp(24px,4vw,36px)", boxShadow: "0 10px 40px -12px rgba(58,53,48,0.22)", display: "flex", flexDirection: "column", gap: 18 };
  const wrap = { minHeight: "calc(100dvh / var(--lz, 1))", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 };
  const link = { background: "none", border: "none", color: LT.ink3, fontSize: 13, cursor: "pointer", alignSelf: "center" };
  const lms = live.lms || { state: "idle" };
  const [pinFallback, setPinFallback] = useState3(false);
  if (live.preview) return null;
  if (lms.state === "joining" || live.hasLmsToken && lms.state === "idle") {
    return <div style={wrap}><div style={card} data-live="lms-joining">
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: LT.accent }}>{tr(title)}</div><h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,3vw,28px)", color: LT.ink, margin: "6px 0 4px" }}>{tr({ uz: "Darsga ulanmoqda…", ru: "Подключение к уроку…" })}</h2><p style={{ color: LT.ink2, fontSize: 14, margin: 0 }}>{tr({ uz: "LMS orqali avtomatik kirish. Bir necha soniya.", ru: "Автоматический вход через LMS. Несколько секунд." })}</p></div>
    </div></div>;
  }
  if (lms.state === "choose" && !pinFallback && Array.isArray(lms.choices)) {
    const when = (iso2) => {
      try {
        return new Date(iso2).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      } catch {
        return "";
      }
    };
    return <div style={wrap}><div style={card} data-live="lms-choose">
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: LT.accent }}>{tr(title)}</div><h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,3vw,28px)", color: LT.ink, margin: "6px 0 4px" }}>{tr({ uz: "Qaysi darsga kirasiz?", ru: "На какой урок войти?" })}</h2><p style={{ color: LT.ink2, fontSize: 14, margin: 0 }}>{tr({ uz: "Hozir bir nechta jonli dars ketmoqda.", ru: "Сейчас идёт несколько живых уроков." })}</p></div>
      {lms.choices.map((c) => <button key={c.session_id} onClick={() => live.joinWithToken(c.session_id)} style={{ ..._liveBtnPri, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span>{tr(c.lesson_title) || tr(title)}</span><span style={{ opacity: 0.8, fontWeight: 600 }}>{when(c.started_at)}</span>
        </button>)}
      <button onClick={() => setPinFallback(true)} style={link}>{tr({ uz: "Kod bilan kiraman →", ru: "Войду по коду →" })}</button>
    </div></div>;
  }
  const lmsNote = lms.state === "none" ? tr({ uz: "Guruhingizda hozir jonli dars yo'q. Kod bilan kiring yoki o'zingiz ko'ring.", ru: "В вашей группе сейчас нет живого урока. Войдите по коду или смотрите сами." }) : lms.state === "error" ? tr({ uz: "Avtomatik kirish bo'lmadi. Kod bilan kiring.", ru: "Автоматический вход не удался. Войдите по коду." }) : "";
  if (role === "mentor") {
    return <div style={wrap}><div style={card}>
      <div style={{ textAlign: "center" }}><h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,3vw,28px)", color: LT.ink, margin: "0 0 4px" }}>{tr({ uz: "🧑‍🏫 Mentor kirishi", ru: "🧑‍🏫 Вход для ментора" })}</h2><p style={{ color: LT.ink2, fontSize: 14, margin: 0 }}>{tr({ uz: "Mentor kodini kiriting.", ru: "Введите код ментора." })}</p></div>
      <input value={mentorCode} onChange={(e) => setMentorCode(e.target.value)} type="password" autoFocus placeholder={tr({ uz: "Mentor kodi", ru: "Код ментора" })} onKeyDown={(e) => {
      if (e.key === "Enter") live.startMentor(mentorCode);
    }} style={{ width: "100%", padding: "14px", border: `2px solid ${LT.ink3}55`, borderRadius: 14, fontSize: 18, fontWeight: 600, textAlign: "center", outline: "none" }} />
      <button onClick={() => live.startMentor(mentorCode)} disabled={live.busy} style={_liveBtnPri}>{live.busy ? tr({ uz: "Tekshirilmoqda…", ru: "Проверка…" }) : tr({ uz: "Kirish →", ru: "Войти →" })}</button>
      {live.joinError && <div style={{ color: LT.accent, fontSize: 13, textAlign: "center" }}>{live.joinError}</div>}
      <button onClick={() => {
      setRole("student");
      setMentorCode("");
    }} style={link}>{tr({ uz: "← Orqaga", ru: "← Назад" })}</button>
    </div></div>;
  }
  return <div style={wrap}><div style={card}>
    <div style={{ textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: LT.accent }}>{tr(title)}</div><h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px,3vw,28px)", color: LT.ink, margin: "6px 0 4px" }}>{tr({ uz: "Darsga qo'shilish", ru: "Присоединиться к уроку" })}</h2><p style={{ color: LT.ink2, fontSize: 14, margin: 0 }}>{tr({ uz: "Mentor bergan kodni va ismingizni kiriting.", ru: "Введите код от ментора и своё имя." })}</p></div>
    <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" autoFocus placeholder="483 920" style={{ width: "100%", padding: "16px 14px", border: `2px solid ${LT.ink3}55`, borderRadius: 14, fontSize: 28, fontFamily: "monospace", fontWeight: 700, letterSpacing: "0.12em", textAlign: "center", outline: "none" }} />
    <input value={nick} onChange={(e) => setNick(e.target.value)} maxLength={24} placeholder={tr({ uz: "Ismingiz (masalan: Ali)", ru: "Ваше имя (например: Али)" })} onKeyDown={(e) => {
    if (e.key === "Enter") live.joinStudent(code, nick);
  }} style={{ width: "100%", padding: "13px 14px", border: `2px solid ${LT.ink3}55`, borderRadius: 14, fontSize: 17, fontWeight: 600, textAlign: "center", outline: "none" }} />
    <button onClick={() => live.joinStudent(code, nick)} disabled={live.busy} style={_liveBtnPri}>{live.busy ? tr({ uz: "Ulanmoqda…", ru: "Подключение…" }) : tr({ uz: "Qo'shilish →", ru: "Присоединиться →" })}</button>
    {live.joinError && <div style={{ color: LT.accent, fontSize: 13, textAlign: "center" }}>{live.joinError}</div>}
    {lmsNote && <div data-live="lms-note" style={{ color: LT.ink2, fontSize: 13, textAlign: "center", background: LT.bg, borderRadius: 10, padding: "8px 10px" }}>{lmsNote}</div>}
    {
    /* Jonli dars bo'lmasa (uyda, keyinroq) — darsni kodsiz ochish yo'li. Ilgari bu yo'l yo'q edi (F-0903-01). */
  }
    <button data-live="self" onClick={() => live.selfStudy()} style={_liveBtnSec}>{tr({ uz: "O'zim mustaqil ko'raman →", ru: "Смотрю самостоятельно →" })}</button>
    <button onClick={() => {
    setRole("mentor");
    setCode("");
  }} title="Mentor" aria-label="Mentor" style={{ position: "absolute", bottom: 10, right: 12, background: "none", border: "none", fontSize: 16, opacity: 0.3, cursor: "pointer", lineHeight: 1, padding: 4 }}>🧑‍🏫</button>
  </div></div>;
}
var PODIUM_FALLBACK_MS = 45e3;
function PodiumWait({ live }) {
  const [late, setLate] = useState3(false);
  useEffect4(() => {
    const t = setTimeout(() => setLate(true), PODIUM_FALLBACK_MS);
    return () => clearTimeout(t);
  }, []);
  const overlay = { position: "fixed", inset: 0, zIndex: 10001, background: "rgba(14,14,16,0.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 };
  const card = { width: "100%", maxWidth: 420, background: LT.paper, borderRadius: 20, padding: "clamp(22px,4vw,32px)", boxShadow: "0 10px 40px -12px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", gap: 14, textAlign: "center" };
  return <div style={overlay} data-live="podium-wait" role="dialog" aria-live="polite">
      <div style={card}>
        <div style={{ fontSize: 34, lineHeight: 1 }}>⏳</div>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(20px,3vw,24px)", color: LT.ink, margin: 0 }}>{tr({ uz: "CodeStrike o'rinlari hisoblanmoqda", ru: "Подсчитываем места в CodeStrike" })}</h2>
        <p style={{ color: LT.ink2, fontSize: 15, margin: 0, lineHeight: 1.5 }}>{tr({ uz: "Mentor testni yakunlashi bilan o'rningiz aniqlanadi va dars natijasi o'zi yuboriladi. Sahifani yopmang.", ru: "Как только ментор завершит тест, ваше место определится и результат урока отправится сам. Не закрывайте страницу." })}</p>
        {late && <button data-live="podium-skip" onClick={live.finishWithoutPodium} style={_liveBtnSec}>{tr({ uz: "Kutmasdan yakunlash", ru: "Завершить без ожидания" })}</button>}
        {late && <p style={{ color: LT.ink3, fontSize: 13, margin: 0 }}>{tr({ uz: "Bunda CodeStrike o'rni uchun bonus berilmaydi.", ru: "В этом случае бонус за место в CodeStrike не начисляется." })}</p>}
      </div>
    </div>;
}
function LiveBadge(props) {
  return <>
    {props.live && props.live.finishHeld && <PodiumWait live={props.live} />}
    <LiveBadgeMain {...props} />
  </>;
}
function LiveBadgeMain({ live, total }) {
  const [bigOpen, setBigOpen] = useState3(false);
  const [nPlayers, setNPlayers] = useState3(null);
  useEffect4(() => {
    if (live.mode !== "mentor" || !live.pin || live.ended) return;
    let on2 = true, t = null;
    const tick = async () => {
      try {
        const rows = await livePlayers(live.pin);
        if (on2) setNPlayers(rows.length);
      } catch {
      }
      if (on2) t = setTimeout(tick, 6e3);
    };
    tick();
    return () => {
      on2 = false;
      clearTimeout(t);
    };
  }, [live.mode, live.pin, live.ended]);
  if (live.preview) return <div data-tour="live" data-live="badge-preview" className="live-badge" style={_liveBadgeS}><span style={_liveDot(LT.ink3)} /> {tr({ uz: "Oldindan ko'rish", ru: "Предпросмотр" })}</div>;
  if (live.mode === "mentor") {
    if (live.ended) return <div data-tour="live" className="live-badge" style={_liveBadgeS}><span style={_liveDot(LT.ink3)} /> {tr({ uz: "🔓 O'quvchilar erkin qilindi", ru: "🔓 Ученики отпущены" })}</div>;
    return <>
      {bigOpen && <LiveBigCode pin={live.pin} onClose={() => setBigOpen(false)} />}
      <div data-tour="live" className="live-badge" style={_liveBadgeS}>
        <span style={_liveDot(LT.success)} /> Kod: <b style={{ fontFamily: "monospace", letterSpacing: "0.08em" }}>{fmtPin(live.pin)}</b>
        {nPlayers !== null && <span style={{ color: LT.ink2 }}>👥 {nPlayers}</span>}
        <button onClick={() => setBigOpen(true)} title={tr({ uz: "Kodni katta ko'rsatish", ru: "Показать код крупно" })} style={{ marginLeft: 6, background: LT.ink, color: "#fff", border: "none", borderRadius: 99, padding: "4px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>{tr({ uz: "📺 Ko'rsatish", ru: "📺 Показать" })}</button>
        <button onClick={() => {
      if (window.confirm(tr({ uz: "O'quvchilarni ozod qilasizmi? Ular o'zlari erkin davom etadi.", ru: "Отпустить учеников? Они продолжат самостоятельно." }))) live.endSession();
    }} style={{ background: LT.accentSoft, color: LT.accent, border: "none", borderRadius: 99, padding: "4px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>{tr({ uz: "🔓 Erkin qilish", ru: "🔓 Отпустить" })}</button>
      </div>
    </>;
  }
  const restartBtn = <button data-live="restart" disabled={live.busy} onClick={() => live.restartAttempt && live.restartAttempt()} style={{ background: LT.accentSoft, color: LT.accent, border: "none", borderRadius: 99, padding: "4px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>{tr({ uz: "↻ Qaytadan boshlash", ru: "↻ Начать заново" })}</button>;
  if (live.mode === "solo") {
    const done = live.attempt && live.attempt.status === "finished";
    return <div data-tour="live" data-live="badge-solo" className="live-badge" style={_liveBadgeS}>
      <span style={_liveDot(done ? LT.ink3 : LT.success)} /> {done ? tr({ uz: "✓ Yakunlandi — javoblaringiz saqlandi", ru: "✓ Завершено — ответы сохранены" }) : tr({ uz: "📘 Mustaqil rejim", ru: "📘 Самостоятельный режим" })}
      {!done && live.nickname && <span style={{ color: LT.ink3 }}>· {live.nickname}</span>}
      {done && restartBtn}
    </div>;
  }
  if (live.mode === "review") {
    return <div data-tour="live" data-live="badge-review" className="live-badge" style={_liveBadgeS}>
      <span style={_liveDot(LT.ink3)} /> {tr({ uz: "👁 Ko'rish rejimi — oldingi javoblaringiz", ru: "👁 Режим просмотра — ваши прежние ответы" })}
      {restartBtn}
    </div>;
  }
  if (live.mode === "student") {
    if (live.liveJoinedNote) return <div data-tour="live" data-live="badge-joined" className="live-badge" style={_liveBadgeS}><span style={_liveDot(LT.success)} /> {tr({ uz: "🎉 Mentor darsni boshladi — jonli darsga ulandingiz", ru: "🎉 Ментор начал урок — вы подключены к живому уроку" })}</div>;
    if (live.status === "ended") return <div data-tour="live" className="live-badge" style={_liveBadgeS}><span style={_liveDot(LT.success)} /> {tr({ uz: "🔓 Erkin rejim — o'zingiz davom eting", ru: "🔓 Свободный режим — продолжайте сами" })}</div>;
    if (!live.mentorAlive) return <div data-tour="live" className="live-badge" style={_liveBadgeS}><span style={_liveDot(LT.ink3)} /> {tr({ uz: "⚠️ Mentor uzildi — erkin rejim", ru: "⚠️ Ментор отключился — свободный режим" })}</div>;
    if (!live.connected) return <div data-tour="live" className="live-badge" style={_liveBadgeS}><span style={_liveDot("#FFD380")} /> {tr({ uz: "🔄 Qayta ulanmoqda…", ru: "🔄 Переподключение…" })}</div>;
    return <div data-tour="live" className="live-badge" style={_liveBadgeS}><span style={_liveDot(LT.success)} /> {tr({ uz: "👨‍🏫 Mentor:", ru: "👨‍🏫 Ментор:" })} {Math.min(live.mentorScreen + 1, total)} / {total}{live.nickname && <span style={{ color: LT.ink3 }}>· {live.nickname}</span>}</div>;
  }
  return null;
}
var _toastEl = null;
var _toastT = null;
function liveToast(node, ms = 6e3) {
  if (typeof document === "undefined") return;
  const text = tr(node);
  if (!_toastEl) {
    _toastEl = document.createElement("div");
    _toastEl.setAttribute("role", "status");
    _toastEl.setAttribute("data-live", "toast");
    Object.assign(_toastEl.style, { position: "fixed", left: "50%", bottom: "28px", transform: "translateX(-50%)", zIndex: "12000", background: LT.ink, color: "#fff", borderRadius: "14px", padding: "12px 18px", fontFamily: "'Manrope', system-ui, sans-serif", fontSize: "15px", fontWeight: "600", lineHeight: "1.4", textAlign: "center", maxWidth: "min(92vw, 560px)", boxShadow: "0 10px 30px -8px rgba(0,0,0,0.45)", opacity: "0", transition: "opacity .25s", pointerEvents: "none" });
    document.body.appendChild(_toastEl);
  }
  _toastEl.textContent = typeof text === "string" ? text : String(text);
  _toastEl.style.opacity = "1";
  clearTimeout(_toastT);
  _toastT = setTimeout(() => {
    if (_toastEl) _toastEl.style.opacity = "0";
  }, ms);
}
function FinishBtn({ onClick, children, disabled, ...rest }) {
  const [done, setDone] = useState3(false);
  const autoRef = React2.useRef(false);
  const [apiTick, setApiTick] = useState3(0);
  useEffect4(() => onDarsApiChange(() => setApiTick((n) => n + 1)), []);
  useEffect4(() => () => liveExitHint(false), []);
  const v4 = isV4();
  const fire = (e, { auto = false } = {}) => {
    if (done && !v4) return;
    try {
      if (typeof onClick === "function") onClick(e);
    } catch (err) {
      console.error("[finish]", err);
      return;
    }
    if (v4 && !auto && !isPreview()) liveExitHint(true);
    if (done) return;
    setDone(true);
    const toast = () => liveToast(isPreview() ? { uz: "Ko'rish rejimi — natija yozilmaydi.", ru: "Режим просмотра — результат не записывается." } : v4 ? auto ? { uz: "Dars yakunlandi ✓ Natija saqlanmoqda — oynani yopsangiz ham yetib boradi.", ru: "Урок завершён ✓ Результат сохраняется — дойдёт, даже если закрыть окно." } : { uz: "Natija saqlanmoqda ✓ Endi bu oynani yopsangiz bo'ladi.", ru: "Результат сохраняется ✓ Теперь это окно можно закрыть." } : { uz: "Dars yakunlandi ✓ Endi bu oynani yopsangiz bo'ladi.", ru: "Урок завершён ✓ Теперь это окно можно закрыть." });
    if (finishHold.get()) finishHold.whenReleased(toast);
    else toast();
  };
  useEffect4(() => {
    if (!v4 || disabled) return void 0;
    const t = setTimeout(() => {
      if (!autoRef.current && autoFinishReady()) {
        autoRef.current = true;
        markAutoFired();
        fire(null, { auto: true });
      }
    }, 900);
    return () => clearTimeout(t);
  }, [disabled, v4, apiTick]);
  return <button {...rest} data-live={done ? "finish-done" : "finish"} disabled={disabled || done && !v4} onClick={(e) => fire(e)}>{done ? tr({ uz: "Yakunlandi ✓", ru: "Завершено ✓" }) : children}</button>;
}
var _exitEl = null;
function liveExitHint(show = true) {
  if (typeof document === "undefined") return;
  if (!show) {
    if (_exitEl) {
      _exitEl.remove();
      _exitEl = null;
    }
    return;
  }
  if (!document.getElementById("cc-exit-kf")) {
    const st = document.createElement("style");
    st.id = "cc-exit-kf";
    st.textContent = "@keyframes ccExitPulse{0%,100%{transform:translateX(0);opacity:1}50%{transform:translateX(-8px);opacity:.45}}@media (prefers-reduced-motion: reduce){[data-live=exit-hint] b{animation:none!important}}";
    document.head.appendChild(st);
  }
  if (!_exitEl) {
    _exitEl = document.createElement("div");
    _exitEl.setAttribute("role", "status");
    _exitEl.setAttribute("data-live", "exit-hint");
    Object.assign(_exitEl.style, { position: "fixed", top: "124px", left: "128px", zIndex: "12001", display: "flex", alignItems: "center", gap: "10px", maxWidth: "calc(100vw - 144px)", background: LT.ink, color: "#fff", borderRadius: "14px", padding: "10px 16px", fontFamily: "'Manrope', 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", fontSize: "14px", fontWeight: "600", lineHeight: "1.35", boxShadow: "0 8px 24px rgba(0,0,0,.18)" });
    document.body.appendChild(_exitEl);
  }
  _exitEl.textContent = "";
  const arrow = document.createElement("b");
  arrow.textContent = "←";
  Object.assign(arrow.style, { fontSize: "20px", animation: "ccExitPulse 1.1s ease-in-out infinite" });
  const txt2 = document.createElement("span");
  txt2.textContent = String(tr({ uz: "Dars yakunlandi ✓ Chiqish uchun chap tepadagi ✕ tugmasini bosing.", ru: "Урок завершён ✓ Чтобы выйти, нажмите ✕ слева вверху." }));
  _exitEl.append(arrow, txt2);
}

// src/qolip/index.jsx
import React3, { useState as useState4, useEffect as useEffect5, useRef as useRef4, useMemo } from "react";

// src/qolip/tokens.js
var NEYTRAL = {
  tex: { bg: "#F6F4EF", paper: "#FFFFFF", line: "#E9E6DF", ink2: "#5A5A60", ink: "#0E0E10" },
  pm: { bg: "#F2F0FA", paper: "#FFFFFF", line: "#E7E3F4", ink2: "#565073", ink: "#1B1630" }
};
var MODUL_RANGI = {
  tex: { accent: "#FF4F28", accentSoft: "#FFE8E1" },
  pm: { accent: "#5B3DE6", accentSoft: "#EBE5FD" }
};
var HOLAT = { ok: "#1F7A4D", okFon: "#E3F0E8", err: "#C2362B", errFon: "#FAE3E0" };
var fon = (hex, a = 0.12) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
};
var qolipRang = (modul = "tex") => ({
  ...NEYTRAL[modul] || NEYTRAL.tex,
  ...MODUL_RANGI[modul] || MODUL_RANGI.tex,
  ...HOLAT
});

// src/qolip/qolipCss.js
var qolipCss = (Q) => `
  /* --- Ekran: tepadan boshlanadi, bloklar orasida bir xil oraliq (174) --- */
  .q-ekran { display: flex; flex-direction: column; gap: clamp(12px,1.8vw,16px); min-width: 0; }
  .q-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: clamp(14px,2.4vw,24px); align-items: start; min-width: 0; } /* F-1015-141 (Z2): ustunlar tepadan, mazmun balandligida — karta bo'sh cho'zilmaydi */
  .q-split.q-keng-ong { grid-template-columns: minmax(0,0.85fr) minmax(0,1.15fr); }
  .q-col { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  .q-col > .q-karta:last-child, .q-col > .q-vizual-karta:last-child { flex-grow: 1; }
  @media (max-width: 860px) {
    .q-split, .q-split.q-keng-ong { grid-template-columns: minmax(0,1fr); }
    .q-split.q-vizual-avval > .q-col:last-child { order: -1; } /* telefonda vizual tepada — bosish va o'zgarish bir ko'rishda */
  }

  /* --- Karta: oq + 1px chiziq. Soya va ichki ramka yo'q (QA: minimalist) --- */
  .q-karta { background: ${Q.paper}; border: 1px solid ${Q.line}; border-radius: 14px; padding: clamp(12px,1.8vw,16px); display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  .q-yorliq { font-family: 'Manrope', sans-serif; font-weight: 800; font-size: 11px; letter-spacing: 0.07em; text-transform: uppercase; color: ${Q.ink2}; }

  /* --- D2: tugma ikki darajada. Asosiy — to'la rang, ekranda bitta; ikkinchi darajali — chegarali. O'ng chetda (187) --- */
  .q-btn { align-self: flex-end; font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13.5px,1.5vw,14.5px); line-height: 1.2; cursor: pointer; border: 1.5px solid ${Q.accent}; border-radius: 11px; padding: 10px 18px; background: ${Q.accent}; color: #fff; transition: filter 0.15s, opacity 0.15s; }
  .q-btn:hover:not(:disabled) { filter: brightness(1.06); }
  .q-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .q-btn.q-2 { background: ${Q.paper}; color: ${Q.ink}; border-color: ${Q.line}; }
  .q-btn.q-2:hover:not(:disabled) { border-color: ${Q.accent}; color: ${Q.accent}; filter: none; }
  .q-btn.q-2:disabled { opacity: 1; border-color: transparent; background: none; color: ${Q.ink2}; font-weight: 600; font-size: 13px; padding: 6px 4px; } /* bajarilgan ikkinchi daraja — oddiy izoh-matn («✓ Ochildi») */
  .q-btn:focus-visible, .q-chip:focus-visible { outline: 2px solid ${Q.accent}; outline-offset: 2px; }

  /* --- Kirish standarti (DE-201): radio-variant — texnik darslardagi hook-option bilan bir xil --- */
  .q-variantlar-kol { gap: 9px; }
  .q-variant { display: flex; align-items: center; gap: 13px; width: 100%; text-align: left; background: ${Q.paper}; border: none; border-radius: 12px; padding: clamp(13px,1.9vw,16px) clamp(15px,2.2vw,18px); font-family: 'Manrope', sans-serif; font-weight: 500; font-size: clamp(14px,1.7vw,16px); color: ${Q.ink}; cursor: pointer; transition: all 0.18s; box-shadow: 0 6px 16px -6px rgba(${Q.shadowBase || "58, 53, 48"},0.12); }
  .q-variant:hover:not(:disabled):not(.on) { box-shadow: 0 10px 22px -6px rgba(${Q.shadowBase || "58, 53, 48"},0.18); }
  .q-variant.on { background: ${Q.accentSoft}; color: ${Q.accent}; box-shadow: 0 8px 22px -6px ${fon(Q.accent, 0.3)}, inset 0 0 0 1.5px ${Q.accent}; }
  .q-variant:disabled { cursor: default; }
  .q-radio { width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0; box-shadow: inset 0 0 0 2px ${Q.ink2}; display: inline-flex; align-items: center; justify-content: center; transition: all 0.18s; }
  .q-variant.on .q-radio { box-shadow: inset 0 0 0 2px ${Q.accent}; }
  .q-radio-dot { width: 10px; height: 10px; border-radius: 50%; background: ${Q.accent}; }
  /* --- Reja standarti (DE-201): «01 · matn · teg» qadam-kartalari --- */
  /* F-1015-388 (QA: «har elementga o'z cardi — bittada jamlansin»): qadamlar bitta kartada, qatorlar oraliq va ingichka chiziq bilan ajraladi */
  /* F-1020-03: .lesson-root prefiksi — har darsdagi «.lesson-root ol/p { margin:0; padding:0 }» reseti (0,1,1) bu qoidalarni bosmasin; raqamlar karta chetiga yopishmasin */
  .lesson-root .q-reja-ro { list-style: none; margin: 0; padding: 4px 18px; display: flex; flex-direction: column; background: ${Q.paper}; border-radius: 16px; box-shadow: 0 6px 18px -10px rgba(${Q.shadowBase || "58, 53, 48"},0.18); }
  .q-reja-k { display: flex; align-items: baseline; gap: 14px; padding: 14px 0; }
  .q-reja-k + .q-reja-k { border-top: 1px solid ${Q.line}; }
  .q-reja-n { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 13px; color: ${Q.accent}; flex-shrink: 0; }
  .q-reja-b { display: flex; flex-direction: column; gap: 2px; }
  .q-reja-t { font-family: 'Manrope', sans-serif; font-weight: 600; font-size: clamp(14px,1.6vw,15.5px); color: ${Q.ink}; }
  .q-reja-teg { font-family: 'Manrope', sans-serif; font-size: 12.5px; font-weight: 500; color: ${Q.ink2}; }
  /* --- DE-199: ish tugadi — natija butun enga chiqadi va bir lahza kattalashib e'tiborni tortadi --- */
  .q-fokus { animation: q-fokus 0.62s cubic-bezier(.2,.9,.3,1.15) both; }
  .q-fokus > * { border-radius: 14px; }
  /* 213.7 (F-1015-323): bashoratdan keyin kirib keladigan sahna — darslar vizualni .q-kir ga o'raydi */
  .q-kir { animation: q-kirdi .45s ease-out both; min-width: 0; }
  .q-col > .q-kir:last-child { flex-grow: 1; display: flex; flex-direction: column; }
  .q-kir > .q-karta:last-child, .q-kir > .q-vizual-karta:last-child { flex-grow: 1; }
  @keyframes q-kirdi { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
  @keyframes q-fokus { 0% { opacity: 0.4; transform: scale(0.96); } 60% { opacity: 1; transform: scale(1.012); } 100% { transform: scale(1); } }
  /* --- Tanlov-chip: holat rangi faqat holatda --- */
  .q-chip { font-family: 'Manrope', sans-serif; font-weight: 600; font-size: clamp(13px,1.45vw,14px); line-height: 1.35; text-align: left; color: ${Q.ink}; background: ${Q.paper}; border: 1.5px solid ${Q.line}; border-radius: 11px; padding: 9px 13px; cursor: pointer; min-width: 0; overflow-wrap: anywhere; transition: border-color 0.15s, background 0.15s; }
  .q-chip:hover:not(:disabled) { border-color: ${Q.accent}; }
  .q-chip:disabled { cursor: default; }
  .q-chip.on { border-color: ${Q.accent}; background: ${Q.accentSoft}; }
  .q-chip.ok { border-color: ${Q.ok}; background: ${Q.okFon}; color: ${Q.ok}; }
  .q-chip.err { border-color: ${Q.err}; background: ${Q.errFon}; color: ${Q.err}; }
  .q-chip.q-silk { animation: q-silk 0.32s ease-in-out; }
  @keyframes q-silk { 0%, 100% { transform: none; } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
  .q-variantlar { display: flex; flex-wrap: wrap; gap: 8px; }

  /* --- Bashorat (181): ballsiz, bitta savol, tanlov saqlanadi --- */
  .q-bashorat { display: flex; flex-direction: column; gap: 9px; }
  .q-bashorat-s { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(14px,1.6vw,15.5px); color: ${Q.ink}; line-height: 1.4; }
  p.q-taxmin, .q-taxmin { margin: 0; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; color: ${Q.ink2}; }
  .q-taxmin b { color: ${Q.ink}; }
  .q-taxmin.ok b { color: ${Q.ok}; }

  /* --- Qadamlar (163.8): o'tgani belgili, joriysi aksent --- */
  .q-qadamlar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .q-qadamlar li { display: flex; align-items: center; gap: 9px; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; color: ${Q.ink2}; line-height: 1.35; min-width: 0; }
  .q-qadamlar li i { font-style: normal; flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 800; border: 1.5px solid ${Q.line}; color: ${Q.ink2}; background: ${Q.paper}; }
  .q-qadamlar li.done { color: ${Q.ink}; }
  .q-qadamlar li.done i { background: ${Q.ok}; border-color: ${Q.ok}; color: #fff; }
  .q-qadamlar li.cur { color: ${Q.ink}; font-weight: 800; }
  .q-qadamlar li.cur i { border-color: ${Q.accent}; color: ${Q.accent}; }

  /* --- Xulosa (162): bitta, 110 belgigacha. Xato qatori: 60 belgigacha. «p.» — dars p-reset qoidasidan kuchliroq bo'lsin --- */
  p.q-xulosa, .q-xulosa { margin: 0; background: ${Q.okFon}; color: ${Q.ink}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(31,122,77,0.22); font-family: 'Manrope', sans-serif; font-weight: 500; font-size: clamp(14px,1.6vw,15.5px); line-height: 1.5; animation: q-kir 0.3s ease-out; } /* 202: texnik darslardagi .frame-success bilan AYNAN bir yashil */
  p.q-xato, .q-xato { margin: 0; color: ${Q.err}; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; line-height: 1.4; animation: q-kir 0.25s ease-out; }
  p.q-izoh, .q-izoh { margin: 0; color: ${Q.ink2}; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; line-height: 1.45; }
  @keyframes q-kir { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }

  /* --- Bosiladigan joy halqasi (168) --- */
  .q-halqa { position: relative; }
  .q-halqa::after { content: ''; position: absolute; inset: -4px; border-radius: inherit; border: 2px solid ${Q.accent}; opacity: 0; animation: q-halqa 1.6s ease-out infinite; pointer-events: none; }
  @keyframes q-halqa { 0% { opacity: 0.7; transform: scale(0.97); } 100% { opacity: 0; transform: scale(1.06); } }

  /* --- Test (DE-203): texnik darslar standarti — oq variant, A–D harfi; to'g'ri — yashil (202), tanlangan xato — modul rangi, qolgani xira --- */
  .q-test { gap: clamp(16px,2.5vw,24px); }
  .lesson-root .q-test-ogoh { margin: -8px 0 0; font-family: 'JetBrains Mono', monospace; font-size: 12.5px; font-weight: 600; color: ${Q.accent}; }
  .q-test-ro { display: flex; flex-direction: column; gap: 11px; }
  .q-test-ro.ixcham { gap: 8px; }
  .q-test-v { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; background: ${Q.paper}; border: none; border-radius: 12px; padding: clamp(13px,1.9vw,17px) clamp(15px,2.2vw,20px); font-family: 'Manrope', sans-serif; font-weight: 500; font-size: clamp(15px,1.85vw,17px); line-height: 1.45; color: ${Q.ink}; cursor: pointer; transition: all 0.2s; box-shadow: 0 6px 16px -6px rgba(${Q.shadowBase || "58, 53, 48"},0.14); }
  .q-test-ro.ixcham .q-test-v { padding: clamp(9px,1.3vw,12px) clamp(15px,2.2vw,20px); }
  .q-test-v:hover:not(:disabled) { box-shadow: 0 10px 22px -6px rgba(${Q.shadowBase || "58, 53, 48"},0.22); }
  .q-test-v:disabled { cursor: default; }
  .q-test-harf { min-width: 20px; font-family: 'JetBrains Mono', monospace; font-size: 13px; color: ${Q.ink2}; }
  .q-test-t { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .q-test-v.ok { background: ${Q.okFon}; color: ${Q.ok}; box-shadow: 0 8px 22px -6px rgba(31,122,77,0.32); }
  .q-test-v.ok .q-test-harf { color: ${Q.ok}; font-weight: 800; }
  .q-test-v.xira { color: ${Q.ink2}; opacity: 0.55; box-shadow: 0 4px 12px -6px rgba(${Q.shadowBase || "58, 53, 48"},0.08); }
  .q-test-v.xato { background: ${Q.accentSoft}; color: ${Q.accent}; opacity: 1; box-shadow: 0 8px 22px -6px ${fon(Q.accent, 0.38)}; }
  .q-test-v.kutish { background: ${Q.accentSoft}; color: ${Q.accent}; box-shadow: inset 0 0 0 2px ${Q.accent}, 0 8px 22px -8px ${fon(Q.accent, 0.3)}; animation: q-kutish 2s ease-in-out infinite; }
  @keyframes q-kutish { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.012); } }
  .q-test-javob { border-radius: 12px; padding: clamp(14px,2.5vw,20px); animation: q-kir 0.35s ease-out; }
  .q-test-javob.ok { background: ${Q.okFon}; box-shadow: 0 6px 16px -6px rgba(31,122,77,0.22); }
  .q-test-javob.qayta, .q-test-javob.kutish { background: ${Q.accentSoft}; box-shadow: 0 6px 16px -6px ${fon(Q.accent, 0.22)}; }
  .lesson-root p.q-test-js { margin: 0 0 6px; font-family: 'JetBrains Mono', monospace; font-size: 12.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: ${Q.accent}; }
  .q-test-javob.ok p.q-test-js { color: ${Q.ok}; }
  .q-test-jm { font-family: 'Manrope', sans-serif; font-size: clamp(14px,1.6vw,15.5px); line-height: 1.55; color: ${Q.ink}; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
  .q-test-jm p { margin: 0; }
  /* --- Tartib-mashqi (188): uyalar chapda, bo'laklar o'ngda; to'g'ri — yashil to'lqin, xato — silkinish --- */
  .q-dd { display: grid; grid-template-columns: minmax(0,1.15fr) minmax(0,1fr); gap: 13px; align-items: start; }
  .q-dd > .q-xulosa, .q-dd > .q-xato { grid-column: 1 / -1; }
  @media (max-width: 760px) { .q-dd { grid-template-columns: minmax(0,1fr); } }
  .q-dd-slots { display: flex; flex-direction: column; gap: 9px; }
  .q-dd-slot { display: flex; align-items: center; gap: 12px; min-height: 58px; border-radius: 14px; border: 2px dashed ${fon(Q.ink2, 0.4)}; background: ${Q.paper}; padding: 8px 12px; transition: border-color .18s, background .18s; }
  .q-dd-slot.filled { border-style: solid; border-color: ${Q.line}; }
  .q-dd-slot.ok { border-color: ${Q.ok}; background: ${Q.okFon}; animation: q-dd-ok 0.42s cubic-bezier(.3,1.5,.5,1); }
  .q-dd-slot.ok:nth-child(2) { animation-delay: 0.07s; } .q-dd-slot.ok:nth-child(3) { animation-delay: 0.14s; } .q-dd-slot.ok:nth-child(4) { animation-delay: 0.21s; } .q-dd-slot.ok:nth-child(5) { animation-delay: 0.28s; }
  @keyframes q-dd-ok { 0%, 100% { transform: scale(1); } 45% { transform: scale(1.025); } }
  .q-dd-slot.bad { border-color: ${Q.err}; background: ${Q.errFon}; animation: q-silk .4s; }
  .q-dd-n { width: 26px; height: 26px; border-radius: 8px; background: ${Q.bg}; color: ${Q.ink2}; font-family: 'Manrope'; font-weight: 800; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: inset 0 0 0 1.5px ${Q.line}; }
  .q-dd-slot.ok .q-dd-n { background: ${Q.ok}; color: #fff; box-shadow: none; }
  .q-dd-slot.bad .q-dd-n { background: ${Q.err}; color: #fff; box-shadow: none; }
  .q-dd-hint { flex: 1; min-width: 0; color: ${Q.ink2}; font-family: 'Manrope'; font-style: italic; font-size: 13px; line-height: 1.35; }
  .q-dd-slot .q-dd-chip { min-width: 168px; text-align: left; }
  .q-dd-pool { display: flex; flex-wrap: wrap; gap: 9px; min-height: 48px; padding: 10px; border-radius: 14px; background: ${Q.bg}; position: relative; z-index: 1; }
  .q-dd-chip { font-family: 'JetBrains Mono', monospace; font-weight: 800; font-size: clamp(13px,1.7vw,15px); color: #fff; background: ${Q.accent}; border: none; border-radius: 11px; padding: 11px 15px; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 8px 16px -8px ${fon(Q.accent, 0.6)}, inset 0 2px 0 rgba(255,255,255,.3); transition: transform .12s; }
  .q-dd-chip:hover { transform: translateY(-2px); }
  .q-dd-chip:active { cursor: grabbing; }
  .q-dd-chip.in { animation: q-dd-snap 0.32s cubic-bezier(.3,1.6,.5,1); }
  @keyframes q-dd-snap { 0% { transform: scale(1.14) rotate(-2deg); } 55% { transform: scale(0.97) rotate(0.5deg); } 100% { transform: scale(1) rotate(0); } }
  /* --- Kod ekrani (190/F-1004-35): chap vazifa, o'ng muharrir, bir balandlikda --- */
  .q-kod > .q-col > .q-karta, .q-kod > .q-col > .q-muharrir { flex-grow: 1; }
  .q-kod .q-karta > .q-btn { margin-top: auto; }

  /* --- Mustaqil ish: bitta ustun --- */
  .q-mustaqil { max-width: 640px; width: 100%; }
  /* --- Amaliyot bloki (172/173, QBlok): qadamlar bittadan, bajarilgani bir qatorga yig'iladi; o'ngda kutilgan natija --- */
  .q-blok-qadamlar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  .q-blok-q { display: flex; align-items: center; gap: 11px; background: ${Q.paper}; border: 1px solid ${Q.line}; border-radius: 12px; padding: 10px 13px; min-width: 0; font-family: 'Manrope', sans-serif; font-size: clamp(13px,1.6vw,15px); color: ${Q.ink}; }
  .q-blok-q.joriy { align-items: flex-start; border-color: ${Q.ink2}; }
  .q-blok-q.bajarildi { background: ${Q.okFon}; border-color: ${fon(Q.ok, 0.35)}; padding-block: 8px; }
  .q-blok-n { width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 12px; background: ${Q.bg}; color: ${Q.ink2}; border: 1.5px solid ${Q.line}; }
  .q-blok-q.bajarildi .q-blok-n { background: ${Q.ok}; border-color: ${Q.ok}; color: #fff; }
  .q-blok-h { flex: 1; min-width: 0; font-weight: 700; color: ${Q.ok}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .q-blok-qaytar { flex-shrink: 0; border: none; background: transparent; color: ${Q.ok}; font-size: 16px; font-weight: 700; cursor: pointer; padding: 2px 6px; border-radius: 8px; }
  .q-blok-qaytar:hover { background: ${Q.paper}; }
  .q-blok-tana { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
  p.q-blok-t { margin: 0; line-height: 1.5; overflow-wrap: break-word; }
  /* F-1015-384: darslardagi .qcode nowrap — uzun buyruq kartadan chiqib ketardi; matn ichida bo'linadi (telefonda — hamma joyda) */
  .q-blok-tana .qcode, .q-xulosa .qcode, .q-izoh .qcode, .q-blok-xato .qcode { white-space: normal; overflow-wrap: anywhere; }
  @media (max-width: 640px) { .screen .qcode { white-space: normal; overflow-wrap: anywhere; } }
  p.q-blok-xato { margin: 0; font-size: 12.5px; line-height: 1.45; color: ${Q.ink2}; }
  .lesson-root p.q-blok-bosh { margin: 0; padding: 6px 10px; border-radius: 8px; background: ${Q.errFon}; font-size: 13px; font-weight: 600; color: ${Q.err}; } /* F-1015-354: bo'sh maydon bilan «Bajardim» */
  .q-blok-ulgur { font-size: 12.5px; line-height: 1.5; color: ${Q.ink2}; border-top: 1px solid ${Q.line}; padding-top: 8px; }
  .q-blok-ulgur summary { cursor: pointer; font-weight: 700; list-style: none; display: flex; align-items: center; gap: 6px; }
  .q-blok-ulgur summary::-webkit-details-marker { display: none; }
  .q-blok-ulgur summary::after { content: '▾'; font-size: 11px; opacity: .7; }
  .q-blok-ulgur[open] summary::after { content: '▴'; }
  .q-blok-ulgur p { margin: 6px 0 0; }
  /* F-1015-387: QA maketi — qadam sarlavhasi alohida qator, karta kengroq nafas, natija yorlig'i — karta sarlavhasi (faqat 7–14-M: ajratSarlavha) */
  .q-blok-v2 .q-blok-q.joriy { padding: 16px 18px; border-color: ${Q.line}; box-shadow: 0 8px 22px -14px rgba(20,20,40,0.18); }
  .q-blok-v2 .q-blok-tana { gap: 12px; }
  .q-blok-v2 .q-blok-sar { display: flex; align-items: center; gap: 10px; }
  .q-blok-v2 .q-blok-sar .q-blok-n { width: 28px; height: 28px; font-size: 13px; background: ${Q.accent}; border-color: ${Q.accent}; color: #fff; }
  .q-blok-v2 .q-blok-sar b { font-family: 'Manrope', sans-serif; font-size: clamp(16px,1.9vw,18px); font-weight: 800; color: ${Q.ink}; }
  .q-blok-v2 p.q-blok-t { font-size: clamp(14px,1.6vw,15.5px); line-height: 1.55; color: ${Q.ink}; }
  .q-blok-v2 p.q-blok-t::first-letter { text-transform: uppercase; }
  .q-blok-v2 .q-blok-natija-k > .q-blok-izoh { display: block; font-size: 15px; font-weight: 800; letter-spacing: 0; text-transform: none; color: ${Q.ink}; }
  .q-blok-v2 .q-blok-natija-k > .q-blok-izoh::first-letter { text-transform: uppercase; }
  .q-blok-tugadi { background: ${Q.okFon}; border-radius: 12px; padding: clamp(12px,2vw,16px); }
  .q-blok-tugadi p { margin: 0; color: ${Q.ink}; line-height: 1.5; }
  .q-blok-natija { display: flex; flex-direction: column; min-width: 0; }
  .q-blok-natija-k { display: flex; flex-direction: column; gap: 10px; min-width: 0; background: ${Q.paper}; border: 1px solid ${Q.line}; border-radius: 16px; padding: 14px 16px; } /* F-1015-331: natija ramkada, yorliq tepada */
  .q-blok-natija-k > .q-blok-izoh { display: flex; align-items: center; min-height: 24px; } /* F-1015-166: natija ostidagi izoh (F-1015-176: joy topolmagan ⛶ ko'rsatilmaydi) */
  .q-blok-natija-k > .zoomable.zb-qator:not(.zoom-on) { padding-top: 0 !important; }
  /* F-1015-176: amaliyot natijasidagi telefon/oyna maketining o'z yorlig'i maket OSTIGA (qadamlar kartasi bilan bir chiziqdan boshlansin) */
  .q-blok-natija [class*="-tel-ust"] > [class*="-tel-yorliq"], .q-blok-natija [class*="-tel-ust"] > [class*="-tel-tex"], .q-blok-natija [class*="-tel-ust"] > [class*="-rol"],
  .q-blok-natija [class*="-telj"] > [class*="-tel-yorliq"], .q-blok-natija [class*="-tel-w"] > [class*="-tel-y"] { order: 9; margin-top: 6px; }
  .q-blok-ortda { display: flex; flex-direction: column; gap: 4px; font-size: 12px; line-height: 1.5; color: ${Q.ink2}; min-width: 0; }
  .q-blok-buyruq { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: ${Q.ink}; background: ${Q.bg}; border: 1px solid ${Q.line}; border-radius: 6px; padding: 3px 7px; display: block; white-space: nowrap; overflow-x: auto; } /* buyruq bo'linmaydi (--tags), tor ekranda ichida suriladi */
  .q-prompt { width: 100%; background: ${Q.bg}; border: 1px solid ${Q.line}; border-radius: 11px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; }
  .q-prompt-h { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
  .q-prompt-kim { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 10.5px; letter-spacing: 0.06em; color: ${Q.ink2}; }
  .q-prompt-nusxa { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 12px; padding: 5px 11px; border-radius: 8px; border: 1px solid ${Q.line}; background: ${Q.paper}; color: ${Q.accent}; cursor: pointer; margin-left: auto; }
  .q-prompt-nusxa:hover { background: ${Q.accentSoft}; }
  p.q-prompt-satr { margin: 0; font-size: clamp(12.5px,1.5vw,13.5px); line-height: 1.55; color: ${Q.ink}; font-weight: 500; overflow-wrap: break-word; }
  .q-joy { background: ${Q.accentSoft}; color: ${Q.accent}; border-radius: 6px; padding: 1px 6px; font-weight: 700; }

  /* --- Voqea: karta mazmun balandligida (F-1004-44) --- */
  .q-voqea { align-items: center; text-align: center; }

  /* --- 8. Kartochkalar (DE-204): texnik darslar standarti aynan — pilotdan ko'chirildi, darsda nusxa yo'q (q21) --- */
  .fc-center { flex: 1; min-height: 0; display: flex; align-items: flex-start; justify-content: center; padding-top: 4px; } /* 174: kontent tepadan (texnik darslarda o'rtada edi — 6-Modul savolsiz tuzatish) */
  .fc { display: flex; flex-direction: column; gap: 11px; max-width: 520px; width: 100%; }
  .fc-top { display: flex; justify-content: space-between; align-items: center; }
  .fc-pill { display: inline-flex; align-items: center; gap: 5px; font-family: 'Manrope'; font-weight: 800; font-size: 12.5px; border-radius: 99px; padding: 5px 13px; animation: fc-pill-pop 0.35s cubic-bezier(.34,1.5,.4,1); }
  .fc-pill b { font-size: 1.15em; font-variant-numeric: tabular-nums; }
  .fc-pill.learn { background: ${Q.accentSoft}; color: ${Q.accent}; border: 1.5px solid ${Q.accent}44; }
  .fc-pill.knew { background: ${Q.okFon}; color: ${Q.ok}; border: 1.5px solid ${Q.ok}44; }
  @keyframes fc-pill-pop { 40% { transform: scale(1.16); } }
  .fc-bar { height: 7px; background: ${Q.line}; border-radius: 99px; overflow: hidden; }
  .fc-bar-fill { display: block; height: 100%; background: linear-gradient(90deg, #FF8A3D, ${Q.accent}); border-radius: 99px; transition: width .4s cubic-bezier(.34,1.2,.4,1); }
  .fc-cardwrap { perspective: 1200px; position: relative; }
  .fc-cardwrap::before, .fc-cardwrap::after { content: ""; position: absolute; left: 0; right: 0; top: 0; bottom: 0; border-radius: 20px; background: ${Q.paper}; border: 2px solid ${Q.line}; z-index: -1; }
  .fc-cardwrap::before { transform: translateY(7px) scale(0.965); opacity: 0.7; }
  .fc-cardwrap::after { transform: translateY(15px) scale(0.93); opacity: 0.4; }
  .fc-fly { position: relative; animation: fc-in 0.3s ease; }
  @keyframes fc-in { from { opacity: 0; transform: translateY(10px) scale(0.97); } }
  .fc-fly.out-knew { animation: fc-out-knew 0.42s ease forwards; }
  .fc-fly.out-again { animation: fc-out-again 0.42s ease forwards; }
  @keyframes fc-out-knew { 30% { transform: translateX(0) rotate(0); opacity: 1; } 100% { transform: translateX(70%) rotate(5deg); opacity: 0; } }
  @keyframes fc-out-again { 30% { transform: translateX(0) rotate(0); opacity: 1; } 100% { transform: translateX(-70%) rotate(-5deg); opacity: 0; } }
  .fc-fly.out-knew::after, .fc-fly.out-again::after { position: absolute; top: 50%; left: 50%; z-index: 6; width: 58px; height: 58px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 30px; font-weight: 800; color: #fff; pointer-events: none; animation: fc-stamp 0.3s cubic-bezier(.34,1.6,.4,1); transform: translate(-50%, -50%); }
  .fc-fly.out-knew::after { content: '✓'; background: ${Q.ok}; box-shadow: 0 10px 26px -8px ${Q.ok}; }
  .fc-fly.out-again::after { content: '✗'; background: ${Q.accent}; box-shadow: 0 10px 26px -8px ${Q.accent}; }
  @keyframes fc-stamp { from { transform: translate(-50%, -50%) scale(0); } }
  .fc-card { position: relative; height: 240px; /* F-1015-337: doimiy balandlik — hamma darsda bir xil */ cursor: pointer; transform-style: preserve-3d; transition: transform .55s cubic-bezier(.4,0,.2,1); }
  .fc-card.flip { transform: rotateY(180deg); }
  .fc-card:not(.flip):hover { transform: translateY(-3px); }
  .fc-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 22px; text-align: center; }
  .fc-front { background: ${Q.paper}; border: 2px solid ${Q.line}; box-shadow: 0 14px 34px -18px rgba(${Q.shadowBase || "58, 53, 48"},0.4); }
  .fc-back { background: linear-gradient(160deg, #FF8A3D, ${Q.accent}); color: #fff; transform: rotateY(180deg); box-shadow: 0 16px 36px -16px rgba(255,79,40,0.6); }
  .fc-q { font-family: 'Manrope'; font-weight: 800; font-size: clamp(18px,2.8vw,23px); color: ${Q.ink}; line-height: 1.3; text-wrap: balance; }
  .fc-cue { font-family: 'Manrope'; font-size: 13px; color: ${Q.ink2}; }
  .fc-tap { color: ${Q.accent}; font-weight: 700; }
  /* F-0803-13/14: javob uzunlikka moslashadi — 4 pog'ona + kod/gap shrift ajrimi */
  .fc-tag { font-weight: 800; letter-spacing: -0.02em; line-height: 1.16; max-width: 100%; text-wrap: balance; overflow-wrap: anywhere; }
  .fc-tag.mono-all { font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; }
  .fc-tag.prose { font-family: 'Manrope', sans-serif; letter-spacing: -0.005em; }
  .fc-tag .fc-kw { font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 800; }
  .fc-tag.t1 { font-size: clamp(30px,6vw,46px); }
  .fc-tag.t2 { font-size: clamp(24px,4.4vw,34px); }
  .fc-tag.t3 { font-size: clamp(20px,3.4vw,26px); }
  .fc-tag.t4 { font-size: clamp(17px,2.6vw,22px); line-height: 1.3; }
  .fc-note { font-family: 'Manrope'; font-size: 14px; opacity: 0.92; }
  .fc-actions { display: flex; gap: 10px; min-height: 48px; }
  .fc-btn { flex: 1; padding: 13px; border-radius: 13px; font-family: 'Manrope'; font-weight: 800; font-size: 15px; cursor: pointer; border: none; transition: transform .15s; }
  .fc-btn:hover { transform: translateY(-2px); }
  .fc-btn.knew { background: ${Q.ok}; color: #fff; box-shadow: 0 10px 22px -10px ${Q.ok}; }
  .fc-btn.again { background: ${Q.paper}; border: 2px solid ${Q.accent}66; color: ${Q.accent}; }
  .fc-btn.again:hover { border-color: ${Q.accent}; background: ${Q.accentSoft}; }
  .fc-btn:disabled { opacity: 0.55; cursor: default; transform: none; }
  .fc-btn.ghost { background: ${Q.paper}; border: 1.5px solid ${Q.line}; color: ${Q.ink}; flex: none; align-self: center; padding: 11px 22px; }
  .fc-hint { margin: 0; min-height: 48px; display: flex; align-items: center; justify-content: center; text-align: center; color: ${Q.ink2}; font-style: italic; font-size: 13px; }
  .fc-done { display: flex; flex-direction: column; align-items: center; gap: 5px; text-align: center; background: ${Q.okFon}; border-radius: 18px; padding: 22px; max-width: 480px; }
  .fc-done-emoji { font-size: 40px; }
  .fc-done-h { font-family: 'Manrope'; font-weight: 800; font-size: 20px; color: ${Q.ok}; margin: 0; }
  .fc-done-s { font-family: 'Manrope'; color: ${Q.ink2}; margin: 0 0 8px; font-size: 14px; }

  /* --- 9. Yakun (DE-204, 192, 202): chiplar · «Endi siz bilasiz» · «Uyga vazifa» banneri · nishonlar — texnik darslar standarti aynan --- */
  .q-yakun .card { background: ${Q.paper}; border-radius: 16px; padding: 18px 20px; box-shadow: 0 8px 22px -6px rgba(${Q.shadowBase || "58, 53, 48"},0.14); }
  .q-yakun .card-lbl { display: flex; align-items: center; gap: 8px; font-family: 'Manrope'; font-weight: 700; font-size: 13px; margin-bottom: 11px; }
  .q-yakun .card-lbl.ok { color: ${Q.ok}; } .q-yakun .card-lbl.acc { color: ${Q.accent}; }
  .q-yakun .card-lbl .tick { width: 16px; height: 16px; border-radius: 50%; background: ${Q.ok}; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; }
  .hero { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
  .hero-l { flex: 1; min-width: 240px; display: flex; flex-direction: column; gap: 8px; }
  .done-chip { display: inline-flex; align-items: center; gap: 7px; align-self: flex-start; font-family: 'Manrope'; font-weight: 700; font-size: 12px; color: ${Q.ok}; background: ${Q.okFon}; padding: 5px 12px; border-radius: 99px; } .done-chip .tick { width: 15px; height: 15px; border-radius: 50%; background: ${Q.ok}; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; }
  .hero-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; } .score-chip { display: inline-flex; align-items: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 12px; font-variant-numeric: tabular-nums; color: ${Q.accent}; background: ${Q.accentSoft}; padding: 5px 12px; border-radius: 999px; } .score-chip.neytral { color: ${Q.ink2}; background: ${Q.paper}; box-shadow: inset 0 0 0 1px ${Q.line}; } .score-chip.toliq { color: ${Q.ok}; background: ${Q.okFon}; box-shadow: none; } /* F-1015-146: ball belgisi — neytral, hammasi to'g'ri bo'lsa yashil */ /* F-1003-04/05: yakunda halqa o'rniga yorliq */
  .recap { display: flex; flex-direction: column; gap: 8px; list-style: none; } .recap li { display: flex; align-items: flex-start; gap: 10px; font-size: clamp(13px,1.6vw,15px); color: ${Q.ink}; animation: fade-in-up 0.4s ease-out forwards; opacity: 0; } .recap .ck { color: ${Q.ok}; font-weight: 700; flex-shrink: 0; background: none; padding: 0; }
  /* F-0803-08 — UYGA VAZIFA KAPSULASI (PmLesson2 etaloni): yakun sahifasida
  «Endi siz bilasiz» dan KEYIN turadi, bosilganda topshiriq kartasi ochiladi. */
  .hw-big-wrap { position: relative; align-self: center; width: min(560px, 100%); } /* 192 (F-1004-57): platforma standarti — o'rtada, 560px gacha */
  .hw-big-wrap::before { content: ''; position: absolute; inset: -16px; border-radius: 34px; background: radial-gradient(ellipse at center, rgba(124,58,237,0.45), rgba(124,58,237,0) 70%); filter: blur(18px); z-index: 0; pointer-events: none; animation: hw-aura 2.6s ease-in-out infinite; }
  @keyframes hw-aura { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.9; } }
  .hw-big { position: relative; z-index: 1; overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: 7px; width: 100%; padding: clamp(20px,2.8vw,30px) clamp(26px,3.4vw,44px); border: 1.5px solid rgba(186,140,255,0.72); border-radius: 22px; cursor: pointer; background: radial-gradient(130% 170% at 50% 120%, #3D1F86 0%, #2A1560 44%, #1B0F3F 100%); color: #fff; box-shadow: 0 0 0 1px rgba(90,40,180,.45), 0 0 26px rgba(124,58,237,.5), 0 0 68px rgba(124,58,237,.28), inset 0 0 48px rgba(124,58,237,.32); animation: hw-fire 1.7s ease-in-out 0.9s infinite; transition: transform 0.2s; }
  .hw-big:hover { transform: translateY(-3px) scale(1.02); }
  .hw-sky { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .hw-tok { position: absolute; font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; color: rgba(255,255,255,0.16); animation: hw-float var(--d, 7s) ease-in-out infinite alternate; }
  @keyframes hw-float { from { transform: translateY(4px); } to { transform: translateY(-7px); } }
  .hw-big.charging { animation: hw-fire 1.7s ease-in-out 0.9s infinite, hw-charge 0.5s ease; }
  @keyframes hw-charge { 0% { filter: brightness(1); } 45% { filter: brightness(1.7) saturate(1.25); transform: scale(1.03); } 100% { filter: brightness(1); } }
  .hw-big-t { font-family: 'Manrope'; font-weight: 800; font-size: clamp(25px,3.6vw,34px); letter-spacing: 0.02em; }
  .hw-big-s { font-family: 'Manrope'; font-weight: 700; font-size: clamp(14px,1.9vw,17px); opacity: 0.94; }
  .hw-big-shine { position: absolute; top: -40%; left: -60%; width: 45%; height: 180%; background: linear-gradient(100deg, transparent, rgba(255,255,255,0.16), transparent); transform: rotate(8deg); animation: hw-shine 4.6s ease-in-out infinite; pointer-events: none; }
  @keyframes hw-fire { 0%,100% { box-shadow: 0 0 0 1px rgba(90,40,180,.45), 0 0 26px rgba(124,58,237,.5), 0 0 68px rgba(124,58,237,.28), inset 0 0 48px rgba(124,58,237,.32); } 50% { box-shadow: 0 0 0 1px rgba(120,60,220,.6), 0 0 40px rgba(124,58,237,.72), 0 0 96px rgba(124,58,237,.4), inset 0 0 60px rgba(124,58,237,.44); } }
  @keyframes hw-shine { 0% { left: -60%; } 55%, 100% { left: 130%; } }
  @media (prefers-reduced-motion: reduce) { .hw-big, .hw-big-shine, .hw-big-wrap::before, .hw-tok, .hw-big.charging { animation: none !important; } }
  .hw ul { display: flex; flex-direction: column; gap: 6px; list-style: none; } .hw li { font-size: clamp(13px,1.6vw,15px); color: ${Q.ink}; } .hw li b { color: ${Q.accent}; } .hw .t { color: ${Q.ink2}; } .hw-note.lesson-root .hw-note { margin: 11px 0 0; font-size: 12px; color: ${Q.accent}; font-weight: 600; }
  .ach-coll { display: flex; flex-direction: column; gap: 10px; }
  .ach-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  @media (max-width: 560px) { .ach-grid { grid-template-columns: repeat(2, 1fr); } }
  .ach-badge { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; border-radius: 14px; padding: 14px 10px; transition: transform 0.15s; }
  .ach-badge.got { background: linear-gradient(160deg, ${Q.accentSoft}, #FFF3EC); border: 1.5px solid ${Q.accent}55; }
  .ach-badge.got:hover { transform: translateY(-3px); }
  .ach-badge.locked { background: ${Q.bg}; border: 1.5px dashed ${Q.line}; opacity: 0.75; }
  .ach-badge-ic { font-size: 30px; line-height: 1; }
  .ach-badge.locked .ach-badge-ic { filter: grayscale(1) opacity(0.55); font-size: 22px; }
  .ach-badge-name { font-family: 'Manrope'; font-weight: 800; font-size: 13px; color: ${Q.ink}; }
  .ach-badge.locked .ach-badge-name { color: ${Q.ink2}; }
  .ach-badge-desc { font-family: 'Manrope'; font-size: 10.5px; color: ${Q.ink2}; line-height: 1.3; }
  @media (max-width: 560px) { .ach-grid { grid-template-columns: repeat(2, 1fr); } }

  @media (prefers-reduced-motion: reduce) {
    .q-kir,
    .q-halqa::after, .q-chip.q-silk, .q-xulosa, .q-xato, .q-fokus, .q-test-v.kutish, .q-test-javob, .q-dd-slot.ok, .q-dd-slot.bad, .q-dd-chip.in { animation: none; }
  }
`;

// src/qolip/index.jsx
var cx = (...a) => a.filter(Boolean).join(" ");
var QTugma = ({ ikkinchi = false, className, children, ...p }) => <button type="button" className={cx("q-btn", ikkinchi && "q-2", className)} {...p}>{children}</button>;
var QXulosa = ({ children }) => <p className="q-xulosa">{children}</p>;
var Bosh = ({ sarlavha, mentor }) => <>
    {sarlavha && <div className="head"><h2 className="title h-title fade-up">{sarlavha}</h2></div>}
    {mentor}
  </>;
var Z = ({ zoom: Zm, children }) => Zm ? <Zm>{children}</Zm> : children;
var QKirish = ({ sarlavha, mentor, zoom, maket, savol, variantlar = [], tanlov = null, onTanla, yopiq = false, javob, children }) => <div className="screen q-ekran q-kirish">
    <Bosh sarlavha={sarlavha} mentor={mentor} />
    <Z zoom={zoom}>
      <div className="q-split">
        <div className="q-col">{maket}</div>
        <div className="q-col">
          {savol && <span className="q-yorliq fade-up delay-2">{savol}</span>}
          {
  /* F-1015-164 (160-sinf): maket ochilmaguncha variantlar ko'rinmaydi — bosib bo'lmaydigan xira tugma ko'rsatilmaydi */
}
          {!yopiq && <div className="q-col q-variantlar-kol fade-up">
            {variantlar.map((v) => {
  const on2 = tanlov === v.id;
  return <button key={v.id} type="button" className={cx("q-variant", on2 && "on")} disabled={tanlov !== null} onClick={() => onTanla && onTanla(v.id)}>
                  <span className="q-radio">{on2 && <span className="q-radio-dot" />}</span><span>{v.t}</span>
                </button>;
})}
          </div>}
          {javob}
        </div>
      </div>
    </Z>
    {children}
  </div>;
var QReja = ({ sarlavha, mentor, zoom, chapYorliq, chap, ongYorliq, qadamlar = [], children }) => <div className="screen q-ekran q-reja">
    <Bosh sarlavha={sarlavha} mentor={mentor} />
    {
  /* F-1015-165: Reja ekranida ⛶ yo'q — zoom qabul qilinadi, lekin ishlatilmaydi */
}
    <>
      <div className="q-split">
        <div className="q-col">{chapYorliq && <span className="q-yorliq">{chapYorliq}</span>}{chap}</div>
        <div className="q-col">
          {
  /* F-1015-176: chapda yorliq bo'lsa, o'ngda ham shu balandlikda joy — ikki ustun bir chiziqdan boshlanadi */
}
          {ongYorliq ? <span className="q-yorliq">{ongYorliq}</span> : chapYorliq ? <span className="q-yorliq" aria-hidden="true">{" "}</span> : null}
          <ol className="q-reja-ro">
            {qadamlar.map((q, i) => <li key={i} className="q-reja-k fade-up" style={{ animationDelay: `${0.08 + i * 0.06}s` }}>
                <span className="q-reja-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="q-reja-b"><span className="q-reja-t">{q.t}</span>{q.teg && <span className="q-reja-teg">{q.teg}</span>}</span>
              </li>)}
          </ol>
        </div>
      </div>
    </>
    {children}
  </div>;
var QTushuncha = ({ sarlavha, mentor, zoom, bashorat, harakat, vizual, natija, xulosa, tugadi = false, keng = false, harakatAvval = false, vizualAvval = true, children }) => {
  const V = vizual ? <Z zoom={zoom}>{vizual}</Z> : null;
  return <div className="screen q-ekran q-tushuncha">
      <Bosh sarlavha={sarlavha} mentor={mentor} />
      {bashorat}
      {tugadi ? <div className="q-col q-fokus" key="fokus">{V}</div> : keng ? <div className="q-col">{harakatAvval && harakat}{V}{!harakatAvval && harakat}</div> : <div className={cx("q-split", vizualAvval && "q-vizual-avval")}>
              <div className="q-col">{harakat}</div>
              <div className="q-col">{V}</div>
            </div>}
      {natija}
      {xulosa && <QXulosa>{xulosa}</QXulosa>}
      {children}
    </div>;
};
var QTest = ({ savol, ogoh, variantlar, holat = () => void 0, ixcham = false, yopiq = false, onTanla, javob, children }) => <div className="screen q-ekran q-test">
    <div className="fade-up">{savol}</div>
    {ogoh && <p className="q-test-ogoh fade-up">{ogoh}</p>}
    <div className={cx("q-test-ro fade-up delay-1", ixcham && "ixcham")}>
      {variantlar.map((v, i) => <button key={i} type="button" className={cx("q-test-v", holat(i))} disabled={yopiq} onClick={() => onTanla && onTanla(i)}>
          <span className="q-test-harf">{String.fromCharCode(65 + i)}</span><span className="q-test-t">{v}</span>
        </button>)}
    </div>
    {javob}
    {children}
  </div>;
var QTestJavob = ({ tur = "qayta", sarlavha, children }) => {
  const ref = useRef4(null);
  useEffect5(() => {
    const t = setTimeout(() => {
      if (ref.current && ref.current.scrollIntoView) ref.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 320);
    return () => clearTimeout(t);
  }, [tur]);
  return <div ref={ref} className={cx("q-test-javob", tur)} role="status">
      {sarlavha && <p className="q-test-js">{sarlavha}</p>}
      <div className="q-test-jm">{children}</div>
    </div>;
};
var QKod = ({ sarlavha, mentor, vazifa, yordam, bajardim, muharrir, children }) => <div className="screen q-ekran">
    <Bosh sarlavha={sarlavha} mentor={mentor} />
    <div className="q-split q-kod">
      <div className="q-col"><div className="q-karta">{vazifa}{yordam}{bajardim}</div></div>
      <div className="q-col">{muharrir}</div>
    </div>
    {children}
  </div>;
var QNatija = ({ sarlavha, mentor, karta, children }) => <div className="screen q-ekran">
    <Bosh sarlavha={sarlavha} mentor={mentor} />
    {karta}
    {children}
  </div>;
var QM = {
  uz: {
    org: "↻ O'rganilmoqda",
    bildim: "✓ Bildim",
    takror: "✗ Takrorlash",
    hammasi: "Hammasini bilasiz!",
    yodlandi: "atama yodlandi",
    qayta: "↻ Qaytadan takrorlash",
    togri: "to'g'ri",
    testlar: "Testlar",
    bilasiz: "Endi siz bilasiz",
    uyga: "Uyga vazifa",
    uygaS: "Amaliy topshiriqni bajarish →",
    nishon: "Nishonlaringiz",
    bajardim: "Bajardim",
    qaytar: "Qaytarish",
    nusxa: "Nusxalash",
    nusxalandi: "✓ Nusxalandi",
    natija: "kutilgan natija",
    ortda: "Ortda qoldingizmi — mentor bilan:",
    ulgur: "Ulgurmasangiz",
    bosh: "Avval bo'sh yoki o'qilmaydigan qatorlarni so'z bilan yozing."
  },
  ru: {
    org: "↻ Изучается",
    bildim: "✓ Знаю",
    takror: "✗ Повторить",
    hammasi: "Вы знаете всё!",
    yodlandi: "терминов выучено",
    qayta: "↻ Повторить заново",
    togri: "верно",
    testlar: "Тесты",
    bilasiz: "Теперь вы знаете",
    uyga: "Домашнее задание",
    uygaS: "Выполнить практическое задание →",
    nishon: "Ваши значки",
    bajardim: "Готово",
    qaytar: "Вернуть",
    nusxa: "Скопировать",
    nusxalandi: "✓ Скопировано",
    natija: "ожидаемый результат",
    ortda: "Отстали — вместе с ментором:",
    ulgur: "Если не успеваете",
    bosh: "Сначала заполните пустые или нечитаемые строки словами."
  }
};
function QYakun({ til = "uz", chip, togri, jami, sarlavha, cta, recap = [], uyga, keyingi, hwTokens = [], nishonlar, children }) {
  const M = QM[til] || QM.uz;
  const [hwOpen, setHwOpen] = useState4(false);
  const [hwCharge, setHwCharge] = useState4(false);
  const fireHw = () => {
    if (hwCharge || hwOpen) return;
    setHwCharge(true);
    setTimeout(() => {
      setHwOpen(true);
      setHwCharge(false);
    }, 500);
  };
  const royxat = Array.isArray(uyga);
  return <div className="screen q-yakun">
      <div className="hero"><div className="hero-l"><div className="hero-chips"><span className={cx("score-chip", "fade-up", jami > 0 && togri === jami ? "toliq" : "neytral")}>{M.testlar}: {togri}/{jami}</span></div><h2 className="title h-title fade-up d1">{sarlavha}</h2></div></div>
      {cta}
      {recap.length > 0 && <div className="card fade-up d3"><div className="card-lbl ok"><span className="tick">✓</span> {M.bilasiz}</div><ul className="recap">{recap.map((r, i) => <li key={i} style={{ animationDelay: `${0.3 + i * 0.07}s` }}><span className="ck">✓</span><span>{r}</span></li>)}</ul></div>}
      {uyga && <div className="hw-big-wrap fade-up d4">
        <button className={cx("hw-big", hwCharge && "charging")} onClick={fireHw}>
          <span className="hw-sky" aria-hidden="true">
            {hwTokens.map((k, i) => <span key={i} className="hw-tok" style={{ left: `${k.l}%`, top: `${k.tp}%`, fontSize: k.s, "--d": `${k.d}s` }}>{k.t}</span>)}
          </span>
          <span className="hw-big-shine" aria-hidden="true" />
          <span className="hw-big-t">{M.uyga}</span>
          <span className="hw-big-s">{M.uygaS}</span>
        </button>
      </div>}
      {uyga && hwOpen && (royxat ? <div className="card hw fade-up d4"><div className="card-lbl acc">{M.uyga}</div><ul>{uyga.map((h, i) => <li key={i}><b>{h.b}</b> <span className="t">{h.t}</span></li>)}</ul>{keyingi && <p className="hw-note">{keyingi}</p>}</div> : uyga)}
      {nishonlar && <div className="card ach-coll fade-up d3">
        <div className="card-lbl acc">{M.nishon} — {nishonlar.filter((a) => a.got).length}/{nishonlar.length}</div>
        <div className="ach-grid">
          {nishonlar.map((a) => <div key={a.id} className={cx("ach-badge", a.got ? "got" : "locked")} title={a.desc}>
              <span className="ach-badge-ic">{a.got ? a.icon : "🔒"}</span>
              <span className="ach-badge-name">{a.name}</span>
              {a.got && <span className="ach-badge-desc">{a.desc}</span>}
            </div>)}
        </div>
      </div>}
      {children}
    </div>;
}

// src/compilator/HtmlCompiler.jsx
import { useState as useState5, useEffect as useEffect6, useLayoutEffect, useRef as useRef5, useMemo as useMemo2, useCallback as useCallback2, isValidElement } from "react";
var __lang = "uz";
var tr2 = (node) => {
  if (node === null || node === void 0) return "";
  if (typeof node === "string") return node;
  if (isValidElement(node)) return node;
  return node[__lang] ?? node.uz ?? node.ru ?? "";
};
var isLangVal = (v) => !!v && typeof v === "object" && !Array.isArray(v) && !isValidElement(v) && ("uz" in v || "ru" in v);
var langVal = (v) => isLangVal(v) ? v : String(v);
var langPick = (v, l) => isLangVal(v) ? v[l] ?? v.uz ?? v.ru : v;
var langEach = (values) => {
  if (isLangVal(values)) return { uz: [].concat(values.uz ?? values.ru).map(String), ru: [].concat(values.ru ?? values.uz).map(String) };
  const arr = Array.isArray(values) ? values : [values];
  if (!arr.some(isLangVal)) return arr.map(String);
  return { uz: arr.map((x) => String(langPick(x, "uz"))), ru: arr.map((x) => String(langPick(x, "ru"))) };
};
var esc = (s) => String(s).replace(/[&<>]/g, (c) => c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;");
var tok = (cls, s) => s ? '<i class="t-' + cls + '">' + esc(s) + "</i>" : "";
var NAME_CH = /[a-zA-Z0-9:_-]/;
function hlHtml(src) {
  let out = "", i = 0;
  const n = src.length;
  while (i < n) {
    const lt = src.indexOf("<", i);
    if (lt === -1) {
      out += esc(src.slice(i));
      break;
    }
    out += esc(src.slice(i, lt));
    if (src.startsWith("<!--", lt)) {
      const e = src.indexOf("-->", lt + 4);
      const end = e === -1 ? n : e + 3;
      out += tok("comment", src.slice(lt, end));
      i = end;
      continue;
    }
    if (src[lt + 1] === "!") {
      const e = src.indexOf(">", lt);
      const end = e === -1 ? n : e + 1;
      out += tok("comment", src.slice(lt, end));
      i = end;
      continue;
    }
    const isClose = src[lt + 1] === "/";
    const ns = lt + (isClose ? 2 : 1);
    let j = ns;
    while (j < n && NAME_CH.test(src[j])) j++;
    if (j === ns) {
      out += esc("<");
      i = lt + 1;
      continue;
    }
    out += tok("punct", isClose ? "</" : "<") + tok("tag", src.slice(ns, j));
    while (j < n && src[j] !== ">" && src[j] !== "<") {
      const c = src[j];
      if (/\s/.test(c)) {
        out += esc(c);
        j++;
        continue;
      }
      if (c === "=" || c === "/") {
        out += tok("punct", c);
        j++;
        continue;
      }
      if (c === '"' || c === "'") {
        let k2 = j + 1;
        while (k2 < n && src[k2] !== c) k2++;
        const end = Math.min(k2 + 1, n);
        out += tok("str", src.slice(j, end));
        j = end;
        continue;
      }
      let k = j;
      while (k < n && NAME_CH.test(src[k])) k++;
      if (k === j) {
        out += esc(c);
        j++;
        continue;
      }
      out += tok("attr", src.slice(j, k));
      j = k;
    }
    if (src[j] === ">") {
      out += tok("punct", ">");
      j++;
    }
    i = j;
  }
  return out;
}
function hlCss(src) {
  let out = "", i = 0, inBlock = false, afterColon = false;
  const n = src.length;
  while (i < n) {
    if (src.startsWith("/*", i)) {
      const e = src.indexOf("*/", i + 2);
      const end = e === -1 ? n : e + 2;
      out += tok("comment", src.slice(i, end));
      i = end;
      continue;
    }
    const c = src[i];
    if (c === "{") {
      out += tok("punct", c);
      inBlock = true;
      afterColon = false;
      i++;
      continue;
    }
    if (c === "}") {
      out += tok("punct", c);
      inBlock = false;
      afterColon = false;
      i++;
      continue;
    }
    if (c === ";") {
      out += tok("punct", c);
      afterColon = false;
      i++;
      continue;
    }
    if (c === ":" && inBlock) {
      out += tok("punct", c);
      afterColon = true;
      i++;
      continue;
    }
    let j = i;
    while (j < n && !"{};".includes(src[j]) && !(src[j] === ":" && inBlock) && !src.startsWith("/*", j)) j++;
    const chunk = src.slice(i, j);
    const lead = /^\s*/.exec(chunk)[0];
    const body = chunk.slice(lead.length);
    out += esc(lead) + (!inBlock ? tok("tag", body) : afterColon ? tok("str", body) : tok("attr", body));
    i = j;
  }
  return out;
}
var JS_KW = /* @__PURE__ */ new Set(["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "break", "continue", "new", "class", "extends", "typeof", "instanceof", "null", "undefined", "true", "false", "this", "import", "export", "from", "async", "await", "try", "catch", "finally", "throw", "switch", "case", "default", "of", "in"]);
function hlJs(src) {
  let out = "", i = 0;
  const n = src.length;
  while (i < n) {
    if (src.startsWith("//", i)) {
      let e = src.indexOf("\n", i);
      if (e === -1) e = n;
      out += tok("comment", src.slice(i, e));
      i = e;
      continue;
    }
    if (src.startsWith("/*", i)) {
      const e = src.indexOf("*/", i + 2);
      const end = e === -1 ? n : e + 2;
      out += tok("comment", src.slice(i, end));
      i = end;
      continue;
    }
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < n && src[j] !== c) {
        if (src[j] === String.fromCharCode(92)) j++;
        j++;
      }
      out += tok("str", src.slice(i, Math.min(j + 1, n)));
      i = Math.min(j + 1, n);
      continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      let j = i;
      while (j < n && /[\w$]/.test(src[j])) j++;
      const w = src.slice(i, j);
      out += JS_KW.has(w) ? tok("tag", w) : esc(w);
      i = j;
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < n && /[\d.]/.test(src[j])) j++;
      out += tok("num", src.slice(i, j));
      i = j;
      continue;
    }
    out += esc(c);
    i++;
  }
  return out;
}
var HL_MAX = 2e4;
var highlight = (src, lang) => {
  if (!src) return "";
  if (src.length > HL_MAX) return esc(src);
  try {
    return lang === "css" ? hlCss(src) : lang === "js" ? hlJs(src) : hlHtml(src);
  } catch {
    return esc(src);
  }
};
var TAG_MENU_ALL = [
  { t: "h1", dars: "m1-03", matn: true, d: { "uz": "eng katta sarlavha", "ru": "самый большой заголовок" } },
  { t: "h2", dars: "m1-03", matn: true, d: { "uz": "bo'lim sarlavhasi", "ru": "заголовок раздела" } },
  { t: "h3", dars: "m1-03", matn: true, d: { "uz": "kichik sarlavha", "ru": "малый заголовок" } },
  { t: "h4", dars: "m1-03", matn: true, d: { "uz": "4-daraja sarlavha", "ru": "заголовок 4-го уровня" } },
  { t: "h5", dars: "m1-03", matn: true, d: { "uz": "5-daraja sarlavha", "ru": "заголовок 5-го уровня" } },
  { t: "h6", dars: "m1-03", matn: true, d: { "uz": "eng kichik sarlavha", "ru": "самый маленький заголовок" } },
  { t: "p", dars: "m1-03", matn: true, d: { "uz": "matn xatboshisi", "ru": "абзац текста" } },
  { t: "strong", dars: "m1-03", matn: true, d: { "uz": "qalin matn", "ru": "жирный текст" } },
  { t: "em", dars: "m1-03", matn: true, d: { "uz": "qiya matn", "ru": "наклонный текст" } },
  { t: "ul", dars: "m1-03", d: { "uz": "ro'yxat", "ru": "список" } },
  { t: "ol", dars: "m1-03", d: { "uz": "raqamli ro'yxat", "ru": "нумерованный список" } },
  { t: "li", dars: "m1-03", matn: true, d: { "uz": "ro'yxat bandi", "ru": "пункт списка" } },
  { t: "a", dars: "m1-03", matn: true, d: { "uz": "link", "ru": "ссылка" } },
  { t: "html", dars: "m1-03", d: { "uz": "butun sahifa", "ru": "вся страница" } },
  { t: "head", dars: "m1-03", d: { "uz": "sahifa sozlamalari (ko'rinmaydi)", "ru": "настройки страницы (не видно)" } },
  { t: "title", dars: "m1-03", matn: true, d: { "uz": "varaq nomi", "ru": "название вкладки" } },
  { t: "body", dars: "m1-03", d: { "uz": "sahifa tanasi (ko'rinadi)", "ru": "тело страницы (видно)" } },
  { t: "img", dars: "m1-04", void: true, d: { "uz": "rasm", "ru": "картинка" } },
  { t: "header", dars: "m1-04", d: { "uz": "sahifa boshi", "ru": "шапка страницы" } },
  { t: "main", dars: "m1-04", d: { "uz": "asosiy qism", "ru": "основная часть" } },
  { t: "footer", dars: "m1-04", d: { "uz": "sahifa pasti", "ru": "подвал страницы" } },
  { t: "div", dars: "m1-04", d: { "uz": "oddiy quti", "ru": "обычный блок" } },
  { t: "form", dars: "m1-04", d: { "uz": "forma", "ru": "форма" } },
  { t: "input", dars: "m1-04", void: true, d: { "uz": "yozish maydoni", "ru": "поле ввода" } },
  { t: "label", dars: "m1-04", matn: true, d: { "uz": "maydon yozuvi", "ru": "подпись поля" } },
  { t: "button", dars: "m1-04", matn: true, d: { "uz": "tugma", "ru": "кнопка" } },
  { t: "style", dars: "m1-06", d: { "uz": "CSS shu yerda", "ru": "CSS здесь" } },
  { t: "link", dars: "m1-06", void: true, d: { "uz": "CSS faylini ulash", "ru": "подключить CSS" } },
  { t: "nav", dars: "m1-08", d: { "uz": "menu", "ru": "меню" } },
  { t: "section", dars: "m1-08", d: { "uz": "bo'lim", "ru": "раздел" } },
  { t: "span", dars: "m2-08", matn: true, d: { "uz": "matn ichidagi bo'lak", "ru": "кусочек внутри текста" } }
];
var norm = (s) => (s || "").trim();
var __cssNormEl = null;
var cssNorm = (prop, val) => {
  const raw = String(val ?? "").trim();
  if (typeof document === "undefined") return raw;
  try {
    if (!__cssNormEl) __cssNormEl = document.createElement("div");
    __cssNormEl.style.cssText = "";
    __cssNormEl.style.setProperty(prop, raw);
    return __cssNormEl.style.getPropertyValue(prop) || raw;
  } catch {
    return raw;
  }
};
var __cssColorEl = null;
var cssColorEq = (prop, a, b) => {
  if (!/(^|-)color$/.test(prop) || typeof document === "undefined" || !document.body) return false;
  try {
    if (!__cssColorEl) {
      __cssColorEl = document.createElement("i");
      __cssColorEl.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;visibility:hidden";
    }
    if (!__cssColorEl.isConnected) document.body.appendChild(__cssColorEl);
    const comp = (v) => {
      __cssColorEl.style.setProperty(prop, "");
      __cssColorEl.style.setProperty(prop, String(v ?? "").trim());
      if (!__cssColorEl.style.getPropertyValue(prop)) return null;
      return getComputedStyle(__cssColorEl).getPropertyValue(prop);
    };
    const ca = comp(a), cb = comp(b);
    __cssColorEl.style.setProperty(prop, "");
    return !!ca && ca === cb;
  } catch {
    return false;
  }
};
var stripJsComments = (src) => {
  const s = src || "";
  let out = "", i = 0, last = "";
  const n = s.length;
  const regexMayStart = () => !last || /[(,=:\[!&|?{};+\-*%<>~^]/.test(last) || /\b(return|typeof|case|in|of|delete|void|throw|new)$/.test(out.slice(-8));
  while (i < n) {
    const c = s[i], d = s[i + 1];
    if (c === "/" && d === "/") {
      while (i < n && s[i] !== "\n") {
        out += " ";
        i++;
      }
      continue;
    }
    if (c === "/" && d === "*") {
      const e = s.indexOf("*/", i + 2);
      const end = e === -1 ? n : e + 2;
      for (; i < end; i++) out += s[i] === "\n" ? "\n" : " ";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      const q = c;
      out += c;
      i++;
      while (i < n && s[i] !== q) {
        if (s[i] === "\\" && i + 1 < n) {
          out += s[i] + s[i + 1];
          i += 2;
          continue;
        }
        if (s[i] === "\n" && q !== "`") break;
        out += s[i];
        i++;
      }
      if (i < n && s[i] === q) {
        out += q;
        i++;
      }
      last = q;
      continue;
    }
    if (c === "/" && regexMayStart()) {
      out += c;
      i++;
      let cls = false;
      while (i < n && s[i] !== "\n" && (cls || s[i] !== "/")) {
        if (s[i] === "\\" && i + 1 < n) {
          out += s[i] + s[i + 1];
          i += 2;
          continue;
        }
        if (s[i] === "[") cls = true;
        else if (s[i] === "]") cls = false;
        out += s[i];
        i++;
      }
      if (i < n && s[i] === "/") {
        out += "/";
        i++;
      }
      last = "/";
      continue;
    }
    out += c;
    if (!/\s/.test(c)) last = c;
    i++;
  }
  return out;
};
var checks = {
  // Teg/selektor mavjudmi?
  has: (sel, hint) => (x) => x.$(sel) ? true : tr2(hint ?? { uz: `\`${sel}\` topilmadi`, ru: `\`${sel}\` не найден` }),
  // Mavjud VA ichida bo'sh bo'lmagan matn bormi?
  text: (sel, hint) => (x) => {
    const el = x.$(sel);
    if (!el) return tr2(hint ?? { uz: `\`${sel}\` topilmadi`, ru: `\`${sel}\` не найден` });
    return norm(el.textContent) ? true : tr2(hint ?? { uz: `\`${sel}\` bor, lekin ichi bo'sh — matn yozing`, ru: `\`${sel}\` есть, но внутри пусто — напишите текст` });
  },
  // Atribut bormi va bo'sh emasmi? (yoki equals bilan aniq qiymat)
  attr: (sel, attr, hint, equals) => (x) => {
    const el = x.$(sel);
    if (!el) return tr2(hint ?? { uz: `\`${sel}\` topilmadi`, ru: `\`${sel}\` не найден` });
    const v = el.getAttribute(attr);
    if (v == null || !norm(v)) return tr2(hint ?? { uz: `\`${sel}\` da \`${attr}="..."\` to'ldiring`, ru: `заполните \`${attr}="..."\` у \`${sel}\`` });
    if (equals != null && norm(v) !== norm(equals)) return tr2(hint ?? { uz: `\`${sel}\` da \`${attr}\` qiymati \`${equals}\` bo'lsin`, ru: `у \`${sel}\` значение \`${attr}\` должно быть \`${equals}\`` });
    return true;
  },
  // Bir nechta atribut — hammasi bo'sh bo'lmasligi kerak
  attrs: (sel, attrList, hint) => (x) => {
    const el = x.$(sel);
    if (!el) return tr2(hint ?? { uz: `\`${sel}\` topilmadi`, ru: `\`${sel}\` не найден` });
    const miss = attrList.filter((a) => !norm(el.getAttribute(a) || ""));
    return miss.length ? tr2(hint ?? { uz: `\`${sel}\` da \`${miss.join("` va `")}\` to'ldiring`, ru: `заполните \`${miss.join("` и `")}\` у \`${sel}\`` }) : true;
  },
  // child element parent ichidami?
  nested: (parent, child, hint) => (x) => x.$(`${parent} ${child}`) ? true : tr2(hint ?? { uz: `\`${child}\` ni \`${parent}\` ichiga joylang`, ru: `поместите \`${child}\` внутрь \`${parent}\`` }),
  // Kamida n ta bormi?
  count: (sel, n, hint) => (x) => x.$$(sel).length >= n ? true : tr2(hint ?? { uz: `Kamida ${n} ta \`${sel}\` kerak`, ru: `Нужно минимум ${n} \`${sel}\`` }),
  // CSS: selektorga shu xossa yozilganmi?
  cssProp: (selector, prop, hint) => (x) => {
    const hit = x.cssRules.some(
      (r) => r.selector.split(",").map(norm).includes(norm(selector)) && norm(r.props[prop])
    );
    return hit ? true : tr2(hint ?? { uz: `\`${selector}\` uchun \`${prop}\` xossasini yozing`, ru: `для \`${selector}\` задайте свойство \`${prop}\`` });
  },
  // CSS: selektorga shu xossa AYNAN shu qiymat bilan yozilganmi?
  // K-C-01: o'quvchi qiymati CSSOM'dan NORMALLASHGAN holda keladi (`#ff0000`→`rgb(255, 0, 0)`,
  // `0`→`0px`, `flex:1`→`1 1 0%`), kutilgan qiymat esa xom matn edi — hech qachon mos kelmasdi.
  // Endi kutilgan qiymat ham O'SHA CSSOM orqali o'tkaziladi (cssNorm), keyin solishtiriladi.
  cssValue: (selector, prop, val, hint) => (x) => {
    const want = cssNorm(prop, val);
    const hit = x.cssRules.some(
      (r) => r.selector.split(",").map(norm).includes(norm(selector)) && (norm(r.props[prop]) === norm(String(val ?? "")) || norm(r.props[prop]).toLowerCase() === want.toLowerCase() || cssColorEq(prop, r.props[prop], val))
    );
    return hit ? true : tr2(hint ?? { uz: `\`${selector}\` da \`${prop}: ${val}\` yozing`, ru: `в \`${selector}\` напишите \`${prop}: ${val}\`` });
  },
  // JS: manbada namuna (regex) bormi? (izohlar hisobga olinmaydi)
  js: (re, hint) => (x) => re.test(stripJsComments(x.js)) ? true : tr2(hint ?? { uz: `Skriptda kerakli qism topilmadi`, ru: `В скрипте не найден нужный фрагмент` }),
  // JS: manbada shu MATN bormi? (deklarativ { js: 'console.log(' } uchun — K-C-05)
  jsText: (text, hint) => (x) => stripJsComments(x.js).includes(text) ? true : tr2(hint ?? { uz: `Skriptda kerakli qism topilmadi`, ru: `В скрипте не найден нужный фрагмент` }),
  // To'liq erkin tekshiruv: (ctx) => true | "maslahat"
  custom: (fn) => fn,
  // ── RUNTIME tekshiruvlar (kod iframe'da ishlatiladi) ──
  // Bular funksiya emas, "probe" obyekti qaytaradi — komponent ularni
  // iframe ichida ishlatib, natijani postMessage orqali oladi.
  // console.log chiqishida shu qiymat bormi?
  // F-1017-206: solishtirish NORMALLASHGAN — katta-kichik harf, ortiqcha probel va apostrof turi (' ‘ ’ ʻ) farq qilmaydi
  // («hello» = «Hello»). Ko'p so'zli qiymat TARTIBLI qoladi («1 2 3 4 5» — sanoq); tartibsiz ro'yxat uchun logsEach.
  logs: (value, hint) => ({ __runtime: "log_includes", value: langVal(value), hint }),
  // Bir nechta qiymat — HAR BIRI chiqishda bor, TARTIBI muhim emas (massiv/ro'yxat natijalari:
  // o'quvchi «uzum banan olma» deb yozsa ham to'g'ri). F-1017-206.
  logsEach: (values, hint) => ({ __runtime: "log_each", values: langEach(values), hint }),
  // JS ifoda (masalan global o'zgaruvchi yoki typeof) shu qiymatga tengmi?
  evalEquals: (expr, expected, hint) => ({ __runtime: "eval_equals", expr, expected: langVal(expected), hint }),
  // clickSel bosilgach, readSel matni expected'ni o'z ichiga oladimi?
  domAfterClick: (clickSel, readSel, expected, hint) => ({ __runtime: "click_text", clickSel, readSel, expected: langVal(expected), hint }),
  // ALMASHISH (toggle): clickSel ni ikki marta bosamiz.
  //   boshida readSel matni = textA, 1-bosishdan keyin = textB,
  //   2-bosishdan keyin yana = textA. Hammasi to'g'ri bo'lsa — haqiqiy toggle.
  toggle: (clickSel, readSel, textA, textB, hint) => ({ __runtime: "toggle", clickSel, readSel, textA: langVal(textA), textB: langVal(textB), hint })
};
var DEFAULT_TASK = {
  eyebrow: { uz: "Praktika", ru: "Практика" },
  title: { uz: "O'z sahifangizni quring", ru: "Соберите свою страницу" },
  brief: {
    uz: "Quyidagi shartlarni bajaring. Har biri bajarilganda yashil ✓ yonadi. Hammasi yashil bo'lsa — “Davom etish” ochiladi.",
    ru: "Выполните условия ниже. За каждое выполненное загорается зелёная ✓. Когда всё зелёное — откроется «Продолжить»."
  },
  requirements: [
    { id: "h1", label: { uz: "<h1> sarlavha (matn bilan)", ru: "<h1> заголовок (с текстом)" }, check: checks.text("h1", { uz: "`<h1>` ichiga sarlavha matnini yozing", ru: "Напишите текст заголовка внутри `<h1>`" }) },
    { id: "p", label: { uz: "<p> — matn (paragraf)", ru: "<p> — текст (абзац)" }, check: checks.text("p", { uz: "`<p>` ichiga bir-ikki gap yozing", ru: "Напишите пару предложений внутри `<p>`" }) },
    { id: "img", label: { uz: "<img> — src va alt bilan", ru: "<img> — с src и alt" }, check: checks.attrs("img", ["src", "alt"], { uz: "`<img>` da `src` va `alt` ikkalasini to'ldiring", ru: "Заполните у `<img>` оба атрибута: `src` и `alt`" }) }
  ]
};
var TEXT_TAGS = /* @__PURE__ */ new Set([
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "a",
  "span",
  "strong",
  "em",
  "b",
  "i",
  "button",
  "li",
  "label",
  "title",
  "td",
  "th",
  "figcaption",
  "blockquote",
  ...TAG_MENU_ALL.filter((t) => t.matn).map((t) => t.t)
  // xaritadagi `matn` belgisi (F-1001-91)
]);

// src/0-Modull/KodAsos.jsx
import React4, { useState as useState6, useEffect as useEffect7, useLayoutEffect as useLayoutEffect2, useRef as useRef6, useMemo as useMemo3, useCallback as useCallback3 } from "react";
var T = { ...qolipRang("tex"), shadowBase: "58, 53, 48" };
var KOD_RANG = {
  bg: "#0E1525",
  text: "#E7EAF2",
  gutter: "#1C2740",
  tag: "#FF7755",
  attr: "#FFD380",
  str: "#7DD181",
  comment: "#6B7585",
  punct: "#9FB4D8",
  num: "#C9A9FF",
  bosh: "#131B2E",
  konsol: "#0A101D",
  raqam: "#4A5C86",
  xira: "#5B6B86",
  nom: "#A7B6D6",
  chiziq: "rgba(255, 255, 255, 0.07)",
  yon: "#FFD380",
  yashil: "#4ADE80",
  qizil: "#FF8A7A"
};
var YURGIZ_UMUMIY = [
  'var n=0,toldi=false,G=typeof self!=="undefined"?self:window;',
  "function kalit(k){return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k)?k:JSON.stringify(k);}",
  "function f(v,d,s){var t=typeof v;",
  'if(v===null)return "null";if(t==="undefined")return "undefined";',
  'if(t==="string")return d>0?JSON.stringify(v):v;',
  'if(t==="number")return v===0&&1/v<0?"-0":String(v);',
  'if(t==="bigint")return String(v)+"n";if(t==="boolean"||t==="symbol")return String(v);',
  'if(t==="function")return "\\u0192 "+(v.name||"")+"()";',
  'try{if(v instanceof Error)return (v.name||"Error")+": "+v.message;',
  'if(v instanceof Date)return isNaN(v.getTime())?"Invalid Date":v.toString();',
  "if(v instanceof RegExp)return String(v);",
  'if(s.indexOf(v)!==-1)return "[Circular]";',
  'var a=Array.isArray(v);if(d>=4)return a?"[\\u2026]":"{\\u2026}";',
  "s.push(v);var o=[],i;",
  'if(typeof Map!=="undefined"&&v instanceof Map){v.forEach(function(x,k){if(o.length<100)o.push(f(k,d+1,s)+" => "+f(x,d+1,s));});s.pop();return "Map("+v.size+") {"+o.join(", ")+"}";}',
  'if(typeof Set!=="undefined"&&v instanceof Set){v.forEach(function(x){if(o.length<100)o.push(f(x,d+1,s));});s.pop();return "Set("+v.size+") {"+o.join(", ")+"}";}',
  'if(a){for(i=0;i<v.length;i++){if(i>=100){o.push("\\u2026");break;}o.push(i in v?f(v[i],d+1,s):"empty");}s.pop();return "["+o.join(", ")+"]";}',
  'var ks=Object.keys(v),c=v.constructor&&v.constructor.name&&v.constructor.name!=="Object"?v.constructor.name+" ":"";',
  'for(i=0;i<ks.length;i++){if(i>=100){o.push("\\u2026");break;}o.push(kalit(ks[i])+": "+f(v[ks[i]],d+1,s));}',
  's.pop();return c+(o.length?"{ "+o.join(", ")+" }":"{}");',
  '}catch(e){try{return String(v);}catch(x){return "[?]";}}}',
  'function yoz(args){if(toldi)return;if(n>=200){toldi=true;pm(["t"]);return;}n++;',
  "var p=[],i;for(i=0;i<args.length;i++)p.push(f(args[i],0,[]));",
  'var x=p.join(" ");if(x.length>4000)x=x.slice(0,4000)+"\\u2026";pm(["l",x]);}',
  'var c={};["log","info","warn","error","debug","table","dir"].forEach(function(k){c[k]=function(){yoz(arguments);};});',
  '["clear","group","groupEnd","groupCollapsed","time","timeEnd","count","trace","assert"].forEach(function(k){c[k]=function(){};});',
  'try{Object.defineProperty(G,"console",{value:c,writable:true,configurable:true});}catch(e){G.console=c;}',
  'try{Object.defineProperty(G,"__ka_tamom",{value:function(){pm(["d"]);}});}catch(e){G.__ka_tamom=function(){pm(["d"]);};}'
].join("");
var WORKER_BOSH = "(function(){var pm=function(m){self.postMessage(m);};try{delete self.name;}catch(e){}" + YURGIZ_UMUMIY + 'pm(["r"]);})();';

// src/sinov/SinovAsos.jsx
import React5, { useState as useState7, useEffect as useEffect8, useRef as useRef7, useMemo as useMemo4, useCallback as useCallback4, useId } from "react";
import { createPortal } from "react-dom";
var IMG_H01 = "https://go.coddycamp.uz/uploads/media_library/40677b9ee6a5cffdddd0c3d6c25690da.jpg";
var IMG_H02 = "https://go.coddycamp.uz/uploads/media_library/442709ab403ae3619d3e95a969d23f91.jpg";
var IMG_H05 = "https://go.coddycamp.uz/uploads/media_library/7ae4ae6a589f02dd54c6d8750206dba8.jpg";
var IMG_H07 = "https://go.coddycamp.uz/uploads/media_library/f79b90cad4be48350e02a88d64ddb401.jpg";
var IMG_H08 = "https://go.coddycamp.uz/uploads/media_library/e6a49dbb3cde5e26de63c5ac4daf947f.jpg";
var IMG_H09 = "https://go.coddycamp.uz/uploads/media_library/93b12388b4400243015614086160c6fa.jpg";
var IMG_H10 = "https://go.coddycamp.uz/uploads/media_library/7006dbb75694ce656c90f9a078df10b5.jpg";
var IMG_H12 = "https://go.coddycamp.uz/uploads/media_library/0210c83544d0d718d516a114a3d964ff.jpg";
var IMG_M1 = "https://go.coddycamp.uz/uploads/media_library/c993c730e45d65fb305eb7e98a891822.jpg";
var IMG_M2 = "https://go.coddycamp.uz/uploads/media_library/31d4487c731f201ac7f5d863329d7e66.jpg";
var IMG_M3 = "https://go.coddycamp.uz/uploads/media_library/b87b76d94b1c4e637756051db3c2ba1a.jpg";
var IMG_M4 = "https://go.coddycamp.uz/uploads/media_library/605b47573ef113a55f93388489696406.jpg";
var IMG_T1 = "https://go.coddycamp.uz/uploads/media_library/6d7b662381588e7905e2dac2c7235237.jpg";
var IMG_T2 = "https://go.coddycamp.uz/uploads/media_library/7e2400d66c4b6522b96537c4485d06a0.jpg";
var IMG_T3 = "https://go.coddycamp.uz/uploads/media_library/c24a67bc550e3382d6bcd10d0af53cfd.jpg";
var IMG_T4 = "https://go.coddycamp.uz/uploads/media_library/ea8aff44274576f9db89e189e46f0267.jpg";
var IMG_T5 = "https://go.coddycamp.uz/uploads/media_library/7c41613704ff213508f637d1b34fe036.jpg";
var IMG_B1 = "https://go.coddycamp.uz/uploads/media_library/acb6b3d0c632e8dead52cc2e85d783b5.jpg";
var IMG_B2 = "https://go.coddycamp.uz/uploads/media_library/1973a0d075e7eb47a73f7f044c668d11.jpg";
var IMG_B3 = "https://go.coddycamp.uz/uploads/media_library/f6509e220fc35702ce00896b58c278e7.jpg";
var IMG_B4 = "https://go.coddycamp.uz/uploads/media_library/27e6753802d0338bf75d24fd462b88a3.jpg";
var IMG_OCHIQ = "https://go.coddycamp.uz/uploads/media_library/3b8c4190d29868420405275ff51d7ace.jpg";
var IMG_MACBOOK = "https://go.coddycamp.uz/uploads/media_library/fad11e1f42d8249cd19d9166354ac644.jpg";
var IMG_IPHONE = "https://go.coddycamp.uz/uploads/media_library/aac5f3363b2763d8dab4e95521f92f0a.jpg";
var IMG_MATEPAD = "https://go.coddycamp.uz/uploads/media_library/32f63c4540ab7d4d3f275bc3fb9f610e.jpg";
var IMG_LENOVO = "https://go.coddycamp.uz/uploads/media_library/6f885fc66f04c8525f6bcf851ac487af.jpg";
var IMG_COIN = "https://go.coddycamp.uz/uploads/media_library/ca96025172b7454d8060bb0dfe16c360.png";
var T2 = { ...qolipRang("tex"), shadowBase: "58, 53, 48" };
var OLTIN = { och: "#FFF6DA", chet: "#F0D98C", matn: "#5C3F00", toq: "#B87400" };
var SARIQ = { rang: "#7A5200", fon: "#FFF2CC" };
var ASFALT = "#3D414C";
var cx2 = (...a) => a.filter(Boolean).join(" ");
var mt = (o, til) => o && typeof o === "object" && !Array.isArray(o) ? o[til] ?? o.uz ?? "" : o ?? "";
var NBSP = " ";
var son = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
var dollar = (n) => "$" + son(n);
var oraliq = (a, b) => "$" + son(a) + "–" + son(b);
var ruKop = (n, sh) => {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return sh[2];
  if (b === 1) return sh[0];
  if (b >= 2 && b <= 4) return sh[1];
  return sh[2];
};
var lsOqi = (k, zaxira) => {
  try {
    const v = previewLocalStorage.getItem(k);
    return v == null ? zaxira : JSON.parse(v);
  } catch (_) {
    return zaxira;
  }
};
var lsYoz = (k, v) => {
  try {
    if (v == null) previewLocalStorage.removeItem(k);
    else previewLocalStorage.setItem(k, JSON.stringify(v));
  } catch (_) {
  }
};
var idToza = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, "");
var S = {
  vazifaShakl: { uz: ["vazifa", "vazifa", "vazifa"], ru: ["задание", "задания", "заданий"] },
  coinShakl: { uz: ["coin", "coin", "coin"], ru: ["коин", "коина", "коинов"] },
  hamyonAria: { uz: "Bajarilgan vazifalar", ru: "Выполнено заданий" },
  bolak: [
    { uz: "Ustozingiz bilan tanishing", ru: "Познакомьтесь с преподавателем" },
    { uz: "CoddyCamp'da dars qanday o'tadi", ru: "Как проходит урок в CoddyCamp" },
    { uz: "Coin do'koni", ru: "Магазин коинов" },
    { uz: "Tadbirlar", ru: "Мероприятия" }
  ],
  savolTanlang: { uz: "Savolni tanlang", ru: "Выберите вопрос" },
  savolTanlangIzoh: { uz: "O'ngdagi savollardan birini bosing.", ru: "Нажмите на один из вопросов справа." },
  savol: { uz: "Savol", ru: "Вопрос" },
  ustozJavobBeryapti: { uz: "Ustoz javob beryapti", ru: "Преподаватель отвечает" },
  ustozIzoh: { uz: "Ustoz javob beradi. Siz ham bitta savol bering.", ru: "Преподаватель ответит. Задайте и вы один вопрос." },
  haftasiga: { uz: "Kurs: haftasiga 3 dars", ru: "Курс: 3 урока в неделю" },
  sovgaTanlang: { uz: "Sovg'ani bosing — qancha coin kerakligini ko'rasiz.", ru: "Нажмите на подарок — увидите, сколько коинов нужно." },
  coinIzoh: { uz: "Coin — CoddyCamp'ning mukofot tangasi. U shu darsda emas, CoddyCamp LMS platformasidagi hisobingizda yig'iladi: darsdagi vazifalaringiz uchun ustoz LMS'da coin yozadi, eng faol o'quvchilar ko'proq oladi. Sovg'alar «Ochiq eshiklar kuni»da topshiriladi.", ru: "Коин — наградная монета CoddyCamp. Он копится не в этом уроке, а на вашем счёте в LMS-платформе CoddyCamp: за задания на уроке преподаватель начисляет коины в LMS, самые активные ученики получают больше. Подарки вручают на «Дне открытых дверей»." },
  bugunVazifa: { uz: "Bugun {n} ta vazifa bajardingiz.", ru: "Сегодня вы выполнили {n} {sh}." },
  bugunSizVazifa: { uz: "Bugun siz {n} ta vazifa bajardingiz.", ru: "Сегодня вы выполнили {n} {sh}." },
  sovgaKerak: { uz: ["Bu sovg'a uchun ", " kerak."], ru: ["Для этого подарка нужно ", "."] },
  yopish: { uz: "Yopish", ru: "Закрыть" },
  ustozEslatma: { uz: "Ustozga eslatma", ru: "Заметка преподавателю" },
  daqiqa: { uz: "daq", ru: "мин" },
  ochish: { uz: "Ochish", ru: "Открыть" },
  nimaUchun: { uz: "Bu ekran nima uchun:", ru: "Зачем этот экран:" },
  siz: { uz: "Siz:", ru: "Вы:" },
  oldingi: { uz: "Oldingi surat", ru: "Предыдущее фото" },
  keyingi: { uz: "Keyingi surat", ru: "Следующее фото" },
  kattalashtir: { uz: "Suratni kattalashtirish", ru: "Увеличить фото" },
  sizShu: { uz: "Siz shu yerdasiz", ru: "Вы здесь" },
  maoshSavol: { uz: "Toshkentda junior dasturchi oyiga qancha topadi?", ru: "Сколько в месяц зарабатывает джуниор-разработчик в Ташкенте?" },
  oyiga: { uz: "oyiga", ru: "в месяц" },
  taxminim: { uz: "Taxminim", ru: "Моя оценка" },
  slayderAria: { uz: "Oylik maosh taxmini, dollar", ru: "Оценка зарплаты в месяц, доллары" },
  tekshirish: { uz: "Tekshirish", ru: "Проверить" },
  siz: { uz: "Siz", ru: "Вы" },
  haqiqatda: { uz: "haqiqatda", ru: "на самом деле" },
  topdingiz: { uz: "Topdingiz", ru: "Угадали" },
  taxminingiz: { uz: "Taxminingiz", ru: "Ваша оценка" },
  taxminan: { uz: "taxminan", ru: "примерно" },
  maoshSabab: { uz: "Junior — birinchi pog'ona: tajriba oshgan sari maosh o'sadi.", ru: "Джуниор — первая ступень: с опытом зарплата растёт." },
  jadvalSar: { uz: "Oylik maosh", ru: "Зарплата в месяц" },
  manba: { uz: "taxminan, CoddyCamp ma'lumoti", ru: "примерно, данные CoddyCamp" },
  daraja: { uz: "Daraja", ru: "Уровень" },
  ozbekiston: { uz: "O'zbekiston", ru: "Узбекистан" },
  aqsh: { uz: "AQSH", ru: "США" },
  jadvalYopiq: { uz: "Javob taxmindan keyin ochiladi", ru: "Ответ откроется после вашей оценки" },
  sinfDoskasi: { uz: "Sinf doskasi", ru: "Доска класса" },
  doskaBosh: { uz: "Ustoz natijalarni shu yerga yozadi", ru: "Преподаватель запишет сюда результаты" },
  sovgaQator: { uz: "1–3-o'rinlarga sovg'a — ustoz e'lon qiladi", ru: "Подарки за 1–3 места — объявит преподаватель" },
  yozish: { uz: "Natijalarni yozish", ru: "Записать результаты" },
  ozgartirish: { uz: "Natijalarni o'zgartirish", ru: "Изменить результаты" },
  tayyor: { uz: "Tayyor", ru: "Готово" },
  tozalash: { uz: "Tozalash", ru: "Очистить" },
  ism: { uz: "Ism", ru: "Имя" },
  natija: { uz: "Natija", ru: "Результат" },
  orin: { uz: "-o'rin", ru: " место" },
  qrSar: { uz: "Telefoningizda oching", ru: "Откройте на телефоне" },
  qr1: { uz: "Telefon kamerasini QR kodga qarating.", ru: "Наведите камеру телефона на QR-код." },
  qr2: { uz: "Chiqqan linkni bosing — sahifa ochiladi.", ru: "Нажмите на появившуюся ссылку — откроется страница." },
  nusxa: { uz: "Linkni nusxalash", ru: "Скопировать ссылку" },
  nusxalandi: { uz: "Nusxalandi", ru: "Скопировано" },
  nusxaXato: { uz: "Linkni belgilab, nusxalang", ru: "Выделите ссылку и скопируйте" },
  ochish: { uz: "Ochish", ru: "Открыть" },
  qrAria: { uz: "Linkning QR kodi", ru: "QR-код ссылки" },
  ogoh: { uz: "Link uzun — QR kod zich chiqadi va telefon uni qiyinroq o'qiydi. Matnni qisqartiring.", ru: "Ссылка длинная — QR-код получается плотным, и телефону сложнее его прочитать. Сократите текст." },
  qrSigmaydi: { uz: "Link juda uzun — QR kodga sig'maydi. Matnni qisqartiring.", ru: "Ссылка слишком длинная — не помещается в QR-код. Сократите текст." },
  bugunQildim: { uz: "Bugun nima qildim", ru: "Сегодня на уроке" },
  coinOladi: { uz: "Kursda har bajarilgan vazifa uchun ustoz LMS'dagi hisobingizga coin yozadi.", ru: "На курсе за каждое выполненное задание преподаватель начисляет коины на ваш счёт в LMS." },
  boshqaDarslar: { uz: "Boshqa sinov darslari", ru: "Другие пробные уроки" },
  kursgaYozil: { uz: "Kursga yozilish uchun ustozga ayting", ru: "Чтобы записаться на курс, скажите преподавателю" },
  otaOna: { uz: "Ota-onangizga ko'rsating", ru: "Покажите родителям" }
};
var shakl = (o, n, til) => ruKop(n, mt(o, til));
var vazifaGap = (o, n, til) => mt(o, til).replace("{n}", n).replace("{sh}", shakl(S.vazifaShakl, n, til));
var SAYT_MANZIL = "https://coddycamp-sinov.vercel.app";
var HAVOLA_CHEGARA = 600;
var SOVGALAR = [
  { id: "matepad", nom: { uz: "Huawei MatePad SE planshet", ru: "Планшет Huawei MatePad SE" }, narx: 2e5, rasm: IMG_MATEPAD, w: 240, h: 190, yorliq: [122, 149, 232, 179] },
  { id: "lenovo", nom: { uz: "Lenovo IdeaPad 1 noutbuk", ru: "Ноутбук Lenovo IdeaPad 1" }, narx: 25e4, rasm: IMG_LENOVO, w: 240, h: 190, yorliq: [125, 150, 234, 179] },
  { id: "macbook", nom: { uz: "MacBook Air 13", ru: "MacBook Air 13" }, narx: 5e5, rasm: IMG_MACBOOK, w: 240, h: 210, yorliq: [121, 167, 234, 198] },
  { id: "iphone", nom: { uz: "iPhone 14 Pro", ru: "iPhone 14 Pro" }, narx: 6e5, rasm: IMG_IPHONE, w: 240, h: 210, yorliq: [122, 172, 235, 203] }
];
var MAOSH = {
  savol: S.maoshSavol,
  shkala: [0, 3e3],
  javob: [400, 700],
  manba: S.manba,
  darajalar: [
    { id: "junior", nom: "Junior", izoh: { uz: "dasturlash tilini yaxshi bilmaydi, 1–2 ta qilgan ishi bor", ru: "пока плохо знает язык программирования, есть 1–2 своих проекта" }, uz: [400, 700], aqsh: [5e3, 14e3] },
    { id: "middle", nom: "Middle", izoh: { uz: "1 yildan ortiq ishlagan, tilni yaxshi biladi, portfoliosida ishlari ko'p", ru: "работает больше года, хорошо знает язык, в портфолио много работ" }, uz: [800, 2500], aqsh: [8e3, 17e3] },
    { id: "senior", nom: "Senior", izoh: { uz: "ish tajribasi 3 yildan ortiq", ru: "опыт работы больше 3 лет" }, uz: [2500, 6e3], aqsh: [25e3, 64e3] }
  ],
  teamLead: { nom: "Team Lead", izoh: { uz: "jamoa boshlig'i", ru: "руководитель команды" } }
};
var KOMPANIYALAR = [
  { id: "apple", nom: "Apple", yil: 1976, joy: { uz: "Kaliforniya", ru: "Калифорния" }, qayerda: { uz: "Stiv Jobs oilasining garaji", ru: "гараж семьи Стива Джобса" }, kim: { uz: "Stiv Jobs va Stiv Voznyak", ru: "Стив Джобс и Стив Возняк" } },
  { id: "google", nom: "Google", yil: 1998, joy: { uz: "Kaliforniya, Menlo-Park", ru: "Калифорния, Менло-Парк" }, qayerda: { uz: "Menlo-Park'dagi ijaraga olingan garaj", ru: "арендованный гараж в Менло-Парке" }, kim: { uz: "Larri Peyj va Sergey Brin, Stenford talabalari", ru: "Ларри Пейдж и Сергей Брин, студенты Стэнфорда" } },
  { id: "facebook", nom: "Facebook", yil: 2004, joy: { uz: "Garvard universiteti", ru: "Гарвардский университет" }, qayerda: { uz: "talabalar yotoqxonasi", ru: "студенческое общежитие" }, kim: { uz: "Mark Sukerberg", ru: "Марк Цукерберг" } }
];
var SINOV_DARSLAR = [
  {
    lessonId: "sinov-01-ai-v1",
    ikon: "ai",
    nom: { uz: "AI'ni o'zim o'rgataman", ru: "Сам обучаю ИИ" },
    yonalish: { uz: "AI", ru: "ИИ" },
    gap: { uz: "AI'ga tosh, qaychi va qog'ozni tanishni o'rgatasiz va u bilan kompyuterga qarshi o'ynaysiz.", ru: "Научите ИИ узнавать камень, ножницы и бумагу и сыграете с ним против компьютера." }
  },
  {
    lessonId: "sinov-02-oyin-v1",
    ikon: "oyin",
    nom: { uz: "O'yinimni o'zim o'zgartiraman", ru: "Сам меняю свою игру" },
    yonalish: { uz: "O'yin, kod", ru: "Игра, код" },
    gap: { uz: "«Tanga ovchisi» o'yinining kodini o'zgartirasiz va o'yinni telefoningizda ochasiz.", ru: "Измените код игры «Охотник за монетами» и откроете игру на своём телефоне." }
  },
  {
    lessonId: "sinov-03-sayt-v1",
    ikon: "sayt",
    nom: { uz: "AI bilan 20 daqiqada saytim", ru: "Сайт с ИИ за 20 минут" },
    yonalish: { uz: "Sayt, startap", ru: "Сайт, стартап" },
    gap: { uz: "AI'ga aniq topshiriq yozishni o'rganasiz, sayt yasaysiz va uni telefonda ochasiz.", ru: "Научитесь писать ИИ точное задание, сделаете сайт и откроете его на телефоне." }
  }
];
var BEKATLAR = [
  {
    id: "foundation",
    nom: { uz: "Foundation", ru: "Foundation" },
    muddat: { uz: "1,5 oy", ru: "1,5 месяца" },
    x: 90,
    y: 168,
    teglar: [{ uz: "kod asoslari", ru: "основы кода" }, { uz: "AI bilan o'yin", ru: "игра с ИИ" }, { uz: "birinchi Demo Day", ru: "первый Demo Day" }],
    izoh: { uz: "Kod asoslarini o'rganasiz, AI bilan o'yin yasaysiz va uni birinchi Demo Day'da ko'rsatasiz.", ru: "Изучите основы кода, сделаете игру с помощью ИИ и покажете её на первом Demo Day." }
  },
  {
    id: "sayt",
    nom: { uz: "Sayt va JavaScript", ru: "Сайт и JavaScript" },
    x: 262,
    y: 88,
    yuqori: true,
    teglar: [{ uz: "HTML-CSS", ru: "HTML-CSS" }, { uz: "JavaScript", ru: "JavaScript" }, { uz: "portfolio-sayt", ru: "сайт-портфолио" }],
    izoh: { uz: "HTML-CSS va JavaScript bilan sayt yasashni o'rganasiz va portfolio-sayt qilasiz.", ru: "Научитесь делать сайты на HTML-CSS и JavaScript и сделаете сайт-портфолио." }
  },
  {
    id: "react",
    nom: { uz: "React va backend", ru: "React и бэкенд" },
    x: 434,
    y: 164,
    teglar: [{ uz: "ilova", ru: "приложение" }, { uz: "server", ru: "сервер" }, { uz: "ma'lumotlar bazasi", ru: "база данных" }],
    izoh: { uz: "React'da ilova yasaysiz, keyin unga server va ma'lumotlar bazasini qo'shasiz.", ru: "Сделаете приложение на React, а затем добавите к нему сервер и базу данных." }
  },
  {
    id: "bot",
    nom: { uz: "Botlar va mobil ilova", ru: "Боты и мобильное приложение" },
    x: 604,
    y: 86,
    yuqori: true,
    teglar: [{ uz: "Telegram-bot", ru: "Telegram-бот" }, { uz: "AI-agent", ru: "ИИ-агент" }, { uz: "React Native", ru: "React Native" }],
    izoh: { uz: "Telegram-bot, AI-agent va React Native'da telefon ilovasini yasaysiz.", ru: "Сделаете Telegram-бота, ИИ-агента и мобильное приложение на React Native." }
  },
  {
    id: "startap",
    nom: { uz: "O'z startapi", ru: "Свой стартап" },
    x: 772,
    y: 160,
    teglar: [{ uz: "real foydalanuvchilar", ru: "реальные пользователи" }, { uz: "to'lov", ru: "оплата" }, { uz: "o'sish", ru: "рост" }],
    izoh: { uz: "Startap yasaysiz va uni real foydalanuvchilarga chiqarasiz: to'lov qabul qilasiz va o'sish ustida ishlaysiz.", ru: "Создадите стартап и запустите его для реальных пользователей: подключите оплату и будете работать над ростом." }
  },
  {
    id: "bitiruv",
    nom: { uz: "Bitiruv himoyasi", ru: "Выпускная защита" },
    x: 922,
    y: 84,
    yuqori: true,
    oxir: true,
    teglar: [{ uz: "investorlar", ru: "инвесторы" }, { uz: "tadbirkorlar", ru: "предприниматели" }],
    izoh: { uz: "Startapingizni investor va tadbirkorlar oldida himoya qilasiz.", ru: "Защитите свой стартап перед инвесторами и предпринимателями." }
  }
];
var KURS_RAQAM = [
  { v: "14", t: { uz: "modul", ru: "модулей" } },
  { v: "16,5", t: { uz: "oy, taxminan", ru: "месяца, примерно" } },
  { v: "3", t: { uz: "dars haftasiga", ru: "урока в неделю" } },
  { v: "8", t: { uz: "Demo Day yo'lda", ru: "Demo Day по пути" } }
];
var IZOH = {
  hakaton: { uz: "INHA universitetida o'tkazilgan Kids Hackathon'da 100 dan ortiq o'quvchimiz qatnashgan", ru: "В Kids Hackathon в университете INHA участвовали более 100 наших учеников" },
  musobaqa: { uz: "O'quvchilarimiz yirik musobaqalarda qatnashadi", ru: "Наши ученики участвуют в крупных соревнованиях" },
  tadbir: { uz: "Tadbirlarda yangi do'stlar orttirasiz", ru: "На мероприятиях вы найдёте новых друзей" },
  bitiruv: { uz: "Bitiruv kechasi: sertifikat topshiriladi", ru: "Выпускной вечер: вручают сертификаты" },
  ochiq: { uz: "«Ochiq eshiklar kuni»: sovg'alar shu kuni topshiriladi", ru: "«День открытых дверей»: в этот день вручают подарки" },
  hafta: { uz: "Faqat dars emas: haftada 3 xil tadbir", ru: "Не только уроки: каждую неделю 3 разных мероприятия" }
};
var F = (id, src, w, h, izoh, q = {}) => ({ id, src, w, h, izoh, ...q });
var TADBIR_TUR = [
  { id: "hakaton", ikon: "kod", t: { uz: "Kids Hackathon", ru: "Kids Hackathon" }, q: { uz: "INHA universiteti · 100 dan ortiq o'quvchimiz", ru: "Университет INHA · более 100 наших учеников" }, fotolar: [
    F("h01", IMG_H01, 398, 419, { uz: "Kids Hackathon: 100 dan ortiq o'quvchimiz bir zalda", ru: "Kids Hackathon: более 100 наших учеников в одном зале" }, { pos: "50% 45%" }),
    F("h08", IMG_H08, 398, 424, { uz: "Jamoa bilan bitta loyiha ustida", ru: "Командой над одним проектом" }),
    F("h10", IMG_H10, 398, 424, { uz: "Har stolda — o'z jamoasi va o'z g'oyasi", ru: "За каждым столом — своя команда и своя идея" }),
    F("h02", IMG_H02, 398, 419, { uz: "Kod yozish — jiddiy ish", ru: "Писать код — серьёзное дело" }, { pos: "50% 35%" }),
    F("h07", IMG_H07, 398, 424, { uz: "Loyiha taqdimotiga tayyorgarlik", ru: "Подготовка к презентации проекта" }),
    F("h09", IMG_H09, 398, 424, { uz: "INHA universiteti, hakaton jamoasi", ru: "Университет INHA, команда хакатона" }, { pos: "50% 50%" }),
    F("h05", IMG_H05, 398, 424, { uz: "Hakaton qatnashchilari", ru: "Участники хакатона" }),
    F("h12", IMG_H12, 398, 425, { uz: "Ekranga to'liq e'tibor", ru: "Всё внимание — на экран" })
  ] },
  { id: "musobaqa", ikon: "kubok", t: { uz: "Musobaqalar", ru: "Соревнования" }, q: { uz: "Yirik musobaqalarda qatnashamiz", ru: "Участвуем в крупных соревнованиях" }, fotolar: [
    F("m2", IMG_M2, 259, 259, { uz: "Katta zalda musobaqa", ru: "Соревнование в большом зале" }),
    F("m3", IMG_M3, 258, 259, { uz: "Jamoadoshlar birga ishlaydi", ru: "Товарищи по команде работают вместе" }),
    F("m1", IMG_M1, 258, 259, { uz: "O'quvchilarimiz musobaqada", ru: "Наши ученики на соревновании" }),
    F("m4", IMG_M4, 259, 259, { uz: "Mentorlar yonida", ru: "Рядом наставники" })
  ] },
  { id: "tadbir", ikon: "kalendar", t: { uz: "Haftalik tadbirlar", ru: "Мероприятия каждую неделю" }, q: { uz: "Haftada 3 xil tadbir · yangi do'stlar", ru: "3 разных мероприятия в неделю · новые друзья" }, fotolar: [
    F("t4", IMG_T4, 242, 350, { uz: "Tadbirlarda yangi do'stlar orttirasiz", ru: "На мероприятиях вы найдёте новых друзей" }, { pos: "50% 30%" }),
    F("t2", IMG_T2, 255, 235, { uz: "VR ko'zoynakni sinab ko'rish", ru: "Пробуем VR-очки" }),
    F("t3", IMG_T3, 258, 239, { uz: "Ilmiy shou: tajribalar", ru: "Научное шоу: опыты" }),
    F("t5", IMG_T5, 257, 235, { uz: "Sahnada suhbat", ru: "Беседа на сцене" }),
    F("t1", IMG_T1, 248, 234, { uz: "Butun guruh bilan", ru: "Всей группой" })
  ] },
  { id: "bitiruv", ikon: "diplom", t: { uz: "Bitiruv kechasi", ru: "Выпускной вечер" }, q: { uz: "Sertifikat topshiriladi", ru: "Вручают сертификаты" }, fotolar: [
    F("b4", IMG_B4, 287, 370, { uz: "Bitiruv kechasi: hamma sertifikati bilan", ru: "Выпускной вечер: все с сертификатами" }, { pos: "50% 45%" }),
    F("b1", IMG_B1, 251, 234, { uz: "Sertifikat topshirildi", ru: "Сертификат вручён" }, { pos: "50% 38%" }),
    F("b2", IMG_B2, 254, 234, { uz: "Bitiruvchilar mentor bilan", ru: "Выпускники с наставником" }, { pos: "50% 38%" }),
    F("b3", IMG_B3, 251, 227, { uz: "Birinchi sertifikat", ru: "Первый сертификат" }, { pos: "50% 38%" })
  ] },
  { id: "ochiq", ikon: "sovga", t: { uz: "Ochiq eshiklar kuni", ru: "День открытых дверей" }, q: { uz: "Sovg'alar shu kuni topshiriladi", ru: "В этот день вручают подарки" }, fotolar: [
    F("och", IMG_OCHIQ, 547, 300, IZOH.ochiq, { pos: "50% 40%" })
  ] }
];
var TOPLAM_BOSH = { hakaton: "hakaton", tadbir: "tadbir", bitiruv: "bitiruv", musobaqa: "musobaqa", ochiq: "ochiq" };
var USTOZ_SAVOLLAR = [
  { uz: "Qayerda ishlaysiz yoki o'qiysiz?", ru: "Где вы работаете или учитесь?" },
  { uz: "O'zingiz yasagan eng qiziq narsa nima?", ru: "Какую самую интересную вещь вы сделали сами?" },
  { uz: "Nega IT'ni tanladingiz?", ru: "Почему вы выбрали IT?" }
];
var DARS_QADAM = [
  { ikon: "savol", t: { uz: "Har dars savol bilan boshlanadi va qo'lingizdagi tayyor ish bilan tugaydi", ru: "Каждый урок начинается с вопроса и заканчивается готовой работой у вас в руках" } },
  { ikon: "qol", t: { uz: "Tugmalarni o'zingiz bosasiz, kodni o'zingiz yozasiz — ustoz yoningizda", ru: "Кнопки нажимаете сами, код пишете сами — преподаватель рядом" } },
  { ikon: "kubok", t: { uz: "Dars oxirida musobaqa: eng yaxshi natijalar sinf doskasiga yoziladi", ru: "В конце урока соревнование: лучшие результаты записывают на доску класса" } }
];
var IKON = {
  savol: ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z", "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", "M12 17h.01"],
  qol: ["M9 9l5 12 1.8-5.2L21 14Z", "M7.2 2.2 8 5.1", "M5.1 8 2.2 7.2", "M14 4.1 12 6", "M6 12l-1.9 2"],
  kubok: ["M6 9H4.5a2.5 2.5 0 0 1 0-5H6", "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", "M4 22h16", "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", "M18 2H6v7a6 6 0 0 0 12 0V2Z"],
  kalendar: ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M8 14h.01", "M12 14h.01", "M16 14h.01"],
  sovga: ["M4 8h16a1 1 0 0 1 1 1v3H3V9a1 1 0 0 1 1-1z", "M12 8v13", "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", "M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"],
  diplom: ["M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z", "M22 10v6", "M6 12.5V16a6 3 0 0 0 12 0v-3.5"],
  dostlar: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  kod: ["m16 18 6-6-6-6", "m8 6-6 6 6 6"],
  joy: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z", "M12 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"],
  bayroq: ["M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", "M4 22v-7"],
  chek: ["M20 6 9 17l-5-5"],
  yop: ["M18 6 6 18", "m6 6 12 12"],
  chap: ["m15 18-6-6 6-6"],
  ong: ["m9 18 6-6-6-6"],
  nusxa: ["M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z", "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"],
  havola: ["M15 3h6v6", "M10 14 21 3", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],
  telefon: ["M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M12 18h.01"],
  uy: ["M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", "M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],
  mikrofon: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"],
  qalam: ["M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z", "m15 5 4 4"],
  ai: ["M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"],
  oyin: ["M6 11h4", "M8 9v4", "M15 12h.01", "M18 10h.01", "M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.41.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.55-.6-6.58-.69-7.26A4 4 0 0 0 17.32 5z"],
  sayt: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M2 9h20", "M6 6.5h.01", "M9 6.5h.01"],
  qidir: ["M11 3a8 8 0 1 1 0 16 8 8 0 0 1 0-16z", "m21 21-4.3-4.3", "M11 8v6", "M8 11h6"],
  oq: ["M5 12h14", "m13 6 6 6-6 6"]
};
function Ikon({ nom, className }) {
  const d = IKON[nom] || [];
  return <svg className={cx2("sa-ikon", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {d.map((p, i) => <path key={i} d={p} />)}
    </svg>;
}
function Tanga({ className }) {
  const u = "sa" + idToza(useId());
  return <svg className={cx2("sa-tanga", className)} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={u + "a"} x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#FFEB99" /><stop offset="0.55" stopColor="#F8C52B" /><stop offset="1" stopColor="#DE9A08" /></linearGradient>
        <linearGradient id={u + "b"} x1="0.2" y1="1" x2="0.5" y2="0"><stop offset="0" stopColor="#FFE07A" /><stop offset="1" stopColor="#EBA712" /></linearGradient>
      </defs>
      <circle cx="16" cy="17.3" r="13.6" fill="#B87400" />
      <circle cx="16" cy="15.8" r="13.6" fill={"url(#" + u + "a)"} />
      <circle cx="16" cy="15.8" r="10" fill={"url(#" + u + "b)"} stroke="#FFF3C4" strokeOpacity="0.8" strokeWidth="1.1" />
      <path d="M19.46 12.34A4.9 4.9 0 1 0 19.46 19.26" fill="none" stroke="#A96A00" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7.7 11.1a9.5 9.5 0 0 1 6.2-4.9" fill="none" stroke="#FFF8DC" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
    </svg>;
}
var COIN_KALIT = "ccSinovCoin:";
var COIN_HODISA = "cc-sinov-coin";
function useCoin(lessonId) {
  const kalit = COIN_KALIT + String(lessonId || "sinov");
  const manba = useRef7(Math.random().toString(36).slice(2));
  const oqi = useCallback4(() => {
    const a = lsOqi(kalit, []);
    return Array.isArray(a) ? a.filter((x) => typeof x === "string") : [];
  }, [kalit]);
  const [ids, setIds] = useState7(oqi);
  const ref = useRef7(ids);
  useEffect8(() => {
    const yangi = oqi();
    ref.current = yangi;
    setIds(yangi);
    const tingla = (e) => {
      if (e.type === "storage" && e.key !== kalit) return;
      if (e.type === COIN_HODISA && (!e.detail || e.detail.kalit !== kalit || e.detail.manba === manba.current)) return;
      const a = oqi();
      ref.current = a;
      setIds(a);
    };
    window.addEventListener("storage", tingla);
    window.addEventListener(COIN_HODISA, tingla);
    return () => {
      window.removeEventListener("storage", tingla);
      window.removeEventListener(COIN_HODISA, tingla);
    };
  }, [kalit, oqi]);
  const saqla = useCallback4((a) => {
    ref.current = a;
    setIds(a);
    lsYoz(kalit, a.length ? a : null);
    try {
      window.dispatchEvent(new CustomEvent(COIN_HODISA, { detail: { kalit, manba: manba.current } }));
    } catch (_) {
    }
  }, [kalit]);
  const qosh = useCallback4((vazifaId) => {
    const id = String(vazifaId);
    if (ref.current.includes(id)) return false;
    saqla([...ref.current, id]);
    return true;
  }, [saqla]);
  const bormi = useCallback4((vazifaId) => ref.current.includes(String(vazifaId)), []);
  const tozala = useCallback4(() => saqla([]), [saqla]);
  return { soni: ids.length, qosh, bormi, tozala, vazifalar: ids };
}
function CoinHamyon({ soni = 0, til = "uz", ixcham = false, className }) {
  const oldin = useRef7(soni);
  const [tush, setTush] = useState7(0);
  useEffect8(() => {
    if (soni > oldin.current) setTush((k) => k + 1);
    oldin.current = soni;
  }, [soni]);
  const yozuv = shakl(S.vazifaShakl, soni, til);
  const aria = mt(S.hamyonAria, til) + ": " + soni;
  return <span className={cx2("sa-hamyon", className)} role="status" aria-live="polite" aria-label={aria} title={aria}>
      <span className="sa-hamyon-t">
        <span className="sa-hamyon-chek" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        {tush > 0 && <span key={tush} className="sa-hamyon-chek sa-hamyon-tush" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>}
      </span>
      <b key={"n" + tush} className={cx2("sa-hamyon-n", tush > 0 && "bump")}>{soni}</b>
      {!ixcham && <span className="sa-hamyon-y">{yozuv}</span>}
    </span>;
}
var BOLAK_IKON = ["mikrofon", "savol", "sovga", "kalendar"];
function CoddyCampBlok({ til = "uz", toplam = "hakaton", vazifalar = 0, boshlash = 0, onTugadi, onBolak }) {
  const uid = "sa" + idToza(useId());
  const [faol, setFaol] = useState7(boshlash);
  const [korildi, setKorildi] = useState7(() => [boshlash]);
  const [savol, setSavol] = useState7(null);
  const [berilgan, setBerilgan] = useState7([]);
  const [sovga, setSovga] = useState7(null);
  const tugadi = useRef7(false);
  const och = (i) => {
    setFaol(i);
    setKorildi((a) => a.includes(i) ? a : [...a, i]);
    if (onBolak) onBolak(i);
  };
  useEffect8(() => {
    if (korildi.length >= 4 && !tugadi.current) {
      tugadi.current = true;
      if (onTugadi) onTugadi();
    }
  }, [korildi, onTugadi]);
  const savolTanla = (i) => {
    if (savol != null && savol !== i) setBerilgan((a) => a.includes(savol) ? a : [...a, savol]);
    setSavol(i);
  };
  const yorliqKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const j = (faol + (e.key === "ArrowRight" ? 1 : 3)) % 4;
    och(j);
    const el = document.getElementById(uid + "t" + j);
    if (el) el.focus();
  };
  return <div className="sa-blok">
      <div className="sa-yorliqlar" role="tablist" aria-label="CoddyCamp" onKeyDown={yorliqKey}>
        {S.bolak.map((b, i) => {
    const on2 = faol === i;
    const kor = korildi.includes(i);
    return <button
      key={i}
      id={uid + "t" + i}
      type="button"
      role="tab"
      aria-selected={on2}
      aria-controls={uid + "p"}
      tabIndex={on2 ? 0 : -1}
      className={cx2("sa-yorliq", on2 && "on", kor && "korildi")}
      onClick={() => och(i)}
    >
              <span className="sa-yorliq-ikon"><Ikon nom={BOLAK_IKON[i]} /></span>
              <span className="sa-yorliq-t"><small>{String(i + 1).padStart(2, "0")}</small><b>{mt(b, til)}</b></span>
              {kor && !on2 && <span className="sa-yorliq-chek" aria-hidden="true"><Ikon nom="chek" /></span>}
            </button>;
  })}
      </div>
      <div className="sa-panel sa-kir" key={faol} id={uid + "p"} role="tabpanel" aria-labelledby={uid + "t" + faol}>
        {faol === 0 && <UstozBolak til={til} tanlov={savol} berilgan={berilgan} onTanla={savolTanla} />}
        {faol === 1 && <DarsBolak til={til} />}
        {faol === 2 && <DokonBolak til={til} vazifalar={vazifalar} tanlov={sovga} onTanla={setSovga} />}
        {faol === 3 && <Tadbirlar til={til} toplam={toplam} />}
      </div>
    </div>;
}
function UstozBolak({ til, tanlov, berilgan, onTanla }) {
  return <div className="sa-ustoz">
      <div className={cx2("sa-ustoz-sahna", tanlov != null && "on")} aria-live="polite">
        <svg className="sa-ustoz-qoshtirnoq" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28C0 12 9 3 26 0l3 7C19 10 14 16 14 24h12v24H0Zm35 0V28C35 12 44 3 61 0l3 7c-10 3-15 9-15 17h12v24H35Z" /></svg>
        {tanlov == null ? <div className="sa-ustoz-bosh">
            <span className="sa-ustoz-mik"><Ikon nom="mikrofon" /></span>
            <b>{mt(S.savolTanlang, til)}</b>
            <span className="sa-ustoz-bosh-k">{mt(S.savolTanlangIzoh, til)}</span>
          </div> : <div key={tanlov} className="sa-ustoz-savol sa-kir">
            <span className="sa-ustoz-n">{mt(S.savol, til)} {tanlov + 1} / 3</span>
            <p className="sa-ustoz-q">{mt(USTOZ_SAVOLLAR[tanlov], til)}</p>
            <span className="sa-ustoz-holat"><span className="sa-tolqin" aria-hidden="true"><i /><i /><i /><i /></span>{mt(S.ustozJavobBeryapti, til)}</span>
          </div>}
      </div>
      <div className="sa-ustoz-royxat">
        {USTOZ_SAVOLLAR.map((q, i) => {
    const on2 = tanlov === i;
    const ok = berilgan.includes(i) && !on2;
    return <button key={i} type="button" className={cx2("sa-ustoz-btn", on2 && "on", ok && "ok")} aria-pressed={on2} onClick={() => onTanla(i)}>
              <span className="sa-ustoz-btn-n">{ok ? <Ikon nom="chek" /> : i + 1}</span>
              <span className="sa-ustoz-btn-t">{mt(q, til)}{on2 && <em className="sa-ustoz-btn-holat"><span className="sa-tolqin" aria-hidden="true"><i /><i /><i /><i /></span>{mt(S.ustozJavobBeryapti, til)}</em>}</span>
            </button>;
  })}
        <div className="sa-ustoz-izoh"><Ikon nom="qalam" /><span>{mt(S.ustozIzoh, til)}</span></div>
      </div>
    </div>;
}
function DarsBolak({ til }) {
  return <div className="sa-dars">
      <ol className="sa-dars-yol">
        {DARS_QADAM.map((q, i) => <li key={i} className="sa-dars-q sa-kir" style={{ animationDelay: i * 120 + "ms" }}>
            <span className="sa-dars-ikon"><Ikon nom={q.ikon} /><small>{String(i + 1).padStart(2, "0")}</small></span>
            <div className="sa-dars-t">{mt(q.t, til)}</div>
          </li>)}
      </ol>
      <div className="sa-dars-hafta">
        <span className="sa-dars-hafta-ikon"><Ikon nom="kalendar" /></span>
        <b>{mt(S.haftasiga, til)}</b>
        <span className="sa-dars-nuqta" aria-hidden="true"><i /><i /><i /></span>
      </div>
    </div>;
}
var narxJoy = (g) => {
  const [x1, y1, x2, y2] = g.yorliq;
  return { left: (x1 - 3) / g.w * 100 + "%", top: (y1 - 3) / g.h * 100 + "%", width: (x2 - x1 + 7) / g.w * 100 + "%", height: (y2 - y1 + 7) / g.h * 100 + "%" };
};
function DokonBolak({ til, vazifalar, tanlov, onTanla }) {
  const s = SOVGALAR.find((x) => x.id === tanlov);
  const [hOld, hKeyin] = mt(S.bugunSizVazifa, til).split("{n}");
  return <div className="sa-dokon">
      <div className="sa-dokon-yuqori">
        <div className="sa-vitrina" role="radiogroup" aria-label={mt(S.bolak[2], til)}>
          {SOVGALAR.map((g) => {
    const on2 = tanlov === g.id;
    return <button key={g.id} type="button" role="radio" aria-checked={on2} className={cx2("sa-sovga", on2 && "on")} onClick={() => onTanla(g.id)}>
                <span className="sa-sovga-rasm" style={{ aspectRatio: g.w + " / " + g.h }}>
                  <img src={g.rasm} alt="" draggable="false" />
                  <span className="sa-sovga-narx" style={narxJoy(g)}><Tanga />{son(g.narx)}</span>
                </span>
                <span className="sa-sovga-nom">{mt(g.nom, til)}</span>
                {on2 && <span className="sa-sovga-belgi" aria-hidden="true"><Ikon nom="chek" /></span>}
              </button>;
  })}
        </div>
        <div className="sa-dokon-hamyon">
          <img className="sa-dokon-coin" src={IMG_COIN} alt="" draggable="false" />
          <span className="sa-dokon-hamyon-m">{hOld}<b>{vazifalar}</b>{(hKeyin || "").replace("{sh}", shakl(S.vazifaShakl, vazifalar, til))}</span>
        </div>
      </div>
      <div className="sa-dokon-past">
        <p key={tanlov || "yoq"} className={cx2("sa-dokon-kerak", s && "on sa-kir")} aria-live="polite">
          {s ? <>{mt(S.sovgaKerak, til)[0]}<b>{son(s.narx)} {shakl(S.coinShakl, s.narx, til)}</b>{mt(S.sovgaKerak, til)[1]}</> : mt(S.sovgaTanlang, til)}
        </p>
        <p className="sa-dokon-izoh">{mt(S.coinIzoh, til)}</p>
      </div>
    </div>;
}
function Tadbirlar({ til = "uz", toplam = "hakaton" }) {
  const boshId = TOPLAM_BOSH[toplam] || "hakaton";
  const [joriy, setJoriy] = useState7(boshId);
  const [i, setI] = useState7(0);
  const [ochiq, setOchiq] = useState7(null);
  const [toxta, setToxta] = useState7(false);
  useEffect8(() => {
    setJoriy(boshId);
    setI(0);
    setOchiq(null);
  }, [boshId]);
  const tur = TADBIR_TUR.find((x) => x.id === joriy) || TADBIR_TUR[0];
  const n = tur.fotolar.length;
  const f = tur.fotolar[Math.min(i, n - 1)];
  const harakatsiz = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect8(() => {
    if (n < 2 || toxta || ochiq != null || harakatsiz) return void 0;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 4e3);
    return () => clearTimeout(t);
  }, [i, n, toxta, ochiq, harakatsiz]);
  const tanla = (id) => {
    setJoriy(id);
    setI(0);
    setToxta(false);
  };
  return <div className="sa-tadbir">
      <div className="sa-tadbir-ich">
        <ul className="sa-turlar" role="tablist">
          {TADBIR_TUR.map((x) => <li key={x.id}>
              <button type="button" role="tab" aria-selected={x.id === joriy} className={cx2("sa-tur", x.id === joriy && "on")} onClick={() => tanla(x.id)}>
                <span className="sa-tur-ikon"><Ikon nom={x.ikon} /></span>
                <span className="sa-tur-m"><b>{mt(x.t, til)}</b><small>{mt(x.q, til)}</small></span>
                <span className="sa-tur-son">{x.fotolar.length}</span>
              </button>
            </li>)}
        </ul>
        <div className="sa-sahna" onMouseEnter={() => setToxta(true)} onMouseLeave={() => setToxta(false)}>
          {n > 1 && <div key={joriy + ":" + i + ":" + toxta} className="sa-sahna-bar" aria-hidden="true">{tur.fotolar.map((x, j) => <i key={x.id} className={j < i ? "tola" : j === i ? toxta || harakatsiz ? "tola" : "yur" : ""} />)}</div>}
          <button key={joriy + f.id} type="button" className="sa-sahna-rasm sa-kir" onClick={() => setOchiq(i)} aria-label={mt(S.kattalashtir, til) + ": " + mt(f.izoh, til)}>
            <img src={f.src} alt="" draggable="false" style={{ objectPosition: f.pos || "50% 40%" }} />
            <span className="sa-sahna-yozuv"><small>{mt(tur.t, til)}</small><b>{mt(f.izoh, til)}</b></span>
            <span className="sa-foto-lupa" aria-hidden="true"><Ikon nom="qidir" /></span>
          </button>
          {n > 1 && <button type="button" className="sa-sahna-o chap" aria-label={mt(S.oldingi, til)} onClick={() => {
    setToxta(true);
    setI((i - 1 + n) % n);
  }}><Ikon nom="chap" /></button>}
          {n > 1 && <button type="button" className="sa-sahna-o ong" aria-label={mt(S.keyingi, til)} onClick={() => {
    setToxta(true);
    setI((i + 1) % n);
  }}><Ikon nom="ong" /></button>}
          {n > 1 && <div className="sa-sahna-qator">{tur.fotolar.map((x, j) => <button key={x.id} type="button" className={cx2("sa-kichik", j === i && "on")} aria-label={mt(x.izoh, til)} onClick={() => {
    setToxta(true);
    setI(j);
  }}>
              <img src={x.src} alt="" draggable="false" style={{ objectPosition: x.pos || "50% 40%" }} />
            </button>)}</div>}
        </div>
      </div>
      {ochiq != null && <FotoOyna til={til} fotolar={tur.fotolar} i={ochiq} onI={(j) => {
    setOchiq(j);
    setI(j);
  }} onYop={() => setOchiq(null)} />}
    </div>;
}
function FotoOyna({ til, fotolar, i, onI, onYop }) {
  const n = fotolar.length;
  const f = fotolar[i];
  const yopRef = useRef7(null);
  const oldingiFokus = useRef7(null);
  const tegish = useRef7(null);
  const yur = useCallback4((d) => onI((i + d + n) % n), [i, n, onI]);
  useEffect8(() => {
    const k = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onYop();
      } else if (e.key === "ArrowLeft") yur(-1);
      else if (e.key === "ArrowRight") yur(1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [yur, onYop]);
  useEffect8(() => {
    oldingiFokus.current = document.activeElement;
    if (yopRef.current) yopRef.current.focus();
    return () => {
      const el = oldingiFokus.current;
      if (el && el.focus) el.focus();
    };
  }, []);
  if (typeof document === "undefined") return null;
  return createPortal(
    <div
      className="sa-oyna"
      role="dialog"
      aria-modal="true"
      aria-label={mt(f.izoh, til)}
      onClick={onYop}
      onTouchStart={(e) => {
        tegish.current = e.touches[0] ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        const x0 = tegish.current;
        const t = e.changedTouches[0];
        if (x0 == null || !t) return;
        const d = t.clientX - x0;
        if (Math.abs(d) > 45) yur(d < 0 ? 1 : -1);
        tegish.current = null;
      }}
    >
      <figure className="sa-oyna-ich" onClick={(e) => e.stopPropagation()}>
        <span key={f.id} className="sa-oyna-rasm sa-kir" style={{ "--w": f.w, "--h": f.h }}><img src={f.src} alt={mt(f.izoh, til)} draggable="false" /></span>
        <figcaption className="sa-oyna-yozuv"><span>{mt(f.izoh, til)}</span><small>{i + 1} / {n}</small></figcaption>
      </figure>
      <button type="button" ref={yopRef} className="sa-oyna-yop" aria-label={mt(S.yopish, til)} onClick={(e) => {
      e.stopPropagation();
      onYop();
    }}><Ikon nom="yop" /></button>
      {n > 1 && <button type="button" className="sa-oyna-o chap" aria-label={mt(S.oldingi, til)} onClick={(e) => {
      e.stopPropagation();
      yur(-1);
    }}><Ikon nom="chap" /></button>}
      {n > 1 && <button type="button" className="sa-oyna-o ong" aria-label={mt(S.keyingi, til)} onClick={(e) => {
      e.stopPropagation();
      yur(1);
    }}><Ikon nom="ong" /></button>}
    </div>,
    document.body
  );
}
var yolChiz = () => {
  const b = BEKATLAR.map((s) => [s.x, s.y]);
  const p = [[b[0][0] - 60, b[0][1] + 6], ...b, [b[b.length - 1][0] + 52, b[b.length - 1][1] - 12]];
  const q = [[p[0][0] - 60, p[0][1]], ...p, [p[p.length - 1][0] + 60, p[p.length - 1][1]]];
  let d = "M" + p[0][0] + " " + p[0][1];
  for (let i = 1; i < q.length - 2; i++) {
    const [a, c, e, g] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
    const c1 = [c[0] + (e[0] - a[0]) / 6, c[1] + (e[1] - a[1]) / 6];
    const c2 = [e[0] - (g[0] - c[0]) / 6, e[1] - (g[1] - c[1]) / 6];
    d += " C" + c1.map((v) => v.toFixed(1)).join(" ") + " " + c2.map((v) => v.toFixed(1)).join(" ") + " " + e[0] + " " + e[1];
  }
  return { d, bosh: p[0], oxir: p[p.length - 1] };
};
var YOL = yolChiz();
var bekatIndeks = (f) => {
  if (typeof f === "number" && f >= 0 && f < BEKATLAR.length) return Math.floor(f);
  const i = BEKATLAR.findIndex((s) => s.id === f);
  return i >= 0 ? i : 0;
};
function KursYoli({ til = "uz", faol = 0, onTanla, children }) {
  const fi = bekatIndeks(faol);
  const [tanlov, setTanlov] = useState7(fi);
  useEffect8(() => {
    setTanlov(fi);
  }, [fi]);
  const tanla = (i) => {
    setTanlov(i);
    if (onTanla) onTanla(i, BEKATLAR[i].id);
  };
  const b = BEKATLAR[tanlov];
  const teglar = (s) => <span className="sa-yol-teglar">{s.teglar.map((t, j) => <span key={j}>{mt(t, til)}</span>)}</span>;
  return <div className="sa-yol">
      <div className="sa-yol-xarita">
        <svg className="sa-yol-svg" viewBox="0 0 1000 250" aria-hidden="true" focusable="false">
          <path d={YOL.d} className="sa-yol-yelka" />
          <path d={YOL.d} className="sa-yol-asfalt" />
          <path d={YOL.d} className="sa-yol-chiziq" />
          <g transform={"translate(" + YOL.oxir[0] + " " + YOL.oxir[1] + ")"} className="sa-yol-marra">
            <path d="M0 0V-38" stroke={ASFALT} strokeWidth="3" strokeLinecap="round" />
            <path d="M0 -38h22v14H0z" fill="#FFFFFF" stroke={ASFALT} strokeWidth="1.5" />
            <path d="M0 -38h5.5v7H0zM11 -38h5.5v7H11zM5.5 -31h5.5v7H5.5zM16.5 -31h5.5v7h-5.5z" fill={ASFALT} />
          </g>
        </svg>
        {BEKATLAR.map((s, i) => <button
    key={s.id}
    type="button"
    className={cx2("sa-bekat", i === tanlov && "on", i === 0 && "joriy", s.yuqori ? "yuqori" : "past", s.oxir && "oxir")}
    style={{ left: s.x / 10 + "%", top: s.y / 250 * 100 + "%" }}
    aria-pressed={i === tanlov}
    onClick={() => tanla(i)}
  >
            <span className="sa-bekat-n">{s.oxir ? <Ikon nom="bayroq" /> : i + 1}</span>
            <span className="sa-bekat-yozuv"><b>{mt(s.nom, til)}</b>{s.muddat && <small>{mt(s.muddat, til)}</small>}</span>
          </button>)}
        <span className="sa-yol-siz" style={{ left: BEKATLAR[0].x / 10 + "%", top: BEKATLAR[0].y / 250 * 100 + "%" }}><Ikon nom="joy" />{mt(S.sizShu, til)}</span>
      </div>
      <div className="sa-yol-izoh" aria-live="polite">
        <span className="sa-yol-izoh-n">{b.oxir ? <Ikon nom="bayroq" /> : tanlov + 1}</span>
        <div key={tanlov} className="sa-yol-izoh-m sa-kir">
          <b>{mt(b.nom, til)}{b.muddat && <small>{mt(b.muddat, til)}</small>}</b>
          <p>{mt(b.izoh, til)}</p>
          {teglar(b)}
        </div>
      </div>
      <ol className="sa-yol-royxat">
        {BEKATLAR.map((s, i) => <li key={s.id} className={cx2("sa-yr", i === tanlov && "on", i === 0 && "joriy")}>
            <button type="button" className="sa-yb" aria-expanded={i === tanlov} onClick={() => tanla(i)}>
              <span className="sa-bekat-n">{s.oxir ? <Ikon nom="bayroq" /> : i + 1}</span>
              <span className="sa-yb-t"><b>{mt(s.nom, til)}</b>{s.muddat && <small>{mt(s.muddat, til)}</small>}{i === 0 && <em className="sa-yb-siz"><Ikon nom="joy" />{mt(S.sizShu, til)}</em>}</span>
            </button>
            {i === tanlov && <div className="sa-yb-izoh sa-kir"><p>{mt(s.izoh, til)}</p>{teglar(s)}</div>}
          </li>)}
      </ol>
      <div className="sa-yol-raqam">
        {KURS_RAQAM.map((r, i) => <div key={i} className="sa-yol-r"><b>{r.v}</b><span>{mt(r.t, til)}</span></div>)}
      </div>
      {children}
    </div>;
}
function MaoshTaxmin({ til = "uz", taxmin = null, onTugadi }) {
  const [mn, mx] = MAOSH.shkala;
  const [a, b] = MAOSH.javob;
  const [q, setQ] = useState7(taxmin != null ? Number(taxmin) : 1500);
  const [ochiq, setOchiq] = useState7(taxmin != null);
  const ichida = q >= a && q <= b;
  const p = (v) => (Math.min(mx, Math.max(mn, v)) - mn) / (mx - mn);
  const tekshir = () => {
    setOchiq(true);
    if (onTugadi) onTugadi({ taxmin: q, ichida });
  };
  const belgilar = [0, 1e3, 2e3, 3e3];
  return <div className={cx2("sa-maosh", ochiq && "ochiq")}>
      <div className="sa-maosh-chap">
        <p className="sa-maosh-savol">{mt(S.maoshSavol, til)}</p>
        <div className="sa-maosh-qiymat"><small>{mt(S.taxminim, til)}</small><b>{dollar(q)}</b><span>{mt(S.oyiga, til)}</span></div>
        <div className="sa-slider" style={{ "--p": p(q) }}>
          <span className="sa-slider-iz" aria-hidden="true" />
          {ochiq && <span className="sa-slider-oraliq" style={{ "--a": p(a), "--b": p(b) }} aria-hidden="true"><em>{oraliq(a, b)}</em></span>}
          <input
    type="range"
    min={mn}
    max={mx}
    step="50"
    value={q}
    disabled={ochiq}
    aria-label={mt(S.slayderAria, til)}
    aria-valuetext={dollar(q)}
    onChange={(e) => setQ(Number(e.target.value))}
  />
          {ochiq && <span className="sa-slider-siz" aria-hidden="true">{mt(S.siz, til)}</span>}
        </div>
        <div className="sa-slider-belgi" aria-hidden="true">{belgilar.map((v) => <span key={v} style={{ "--p": p(v) }}>{dollar(v)}</span>)}</div>
        {!ochiq ? <QTugma className="sa-maosh-btn" onClick={tekshir}>{mt(S.tekshirish, til)}</QTugma> : <div className={cx2("sa-maosh-hukm sa-kir", ichida && "ok")} role="status">
            <b>{ichida ? mt(S.topdingiz, til) + ": " + mt(S.taxminan, til) + " " + oraliq(a, b) + " " + mt(S.oyiga, til) + "." : mt(S.taxminingiz, til) + ": " + dollar(q) + " · " + mt(S.haqiqatda, til) + ": " + mt(S.taxminan, til) + " " + oraliq(a, b) + "."}</b>
            <span>{mt(S.maoshSabab, til)}</span>
          </div>}
      </div>
      <div className={cx2("sa-mj", !ochiq && "yopiq")}>
        <div className="sa-mj-bosh"><b>{mt(S.jadvalSar, til)}</b><span className="sa-mj-manba">{mt(S.manba, til)}</span></div>
        <div className="sa-mj-q sa-mj-sar"><span>{mt(S.daraja, til)}</span><span>{mt(S.ozbekiston, til)}</span><span>{mt(S.aqsh, til)}</span></div>
        {MAOSH.darajalar.map((d, i) => <div key={d.id} className={cx2("sa-mj-q", ochiq && "sa-kir")} style={ochiq ? { animationDelay: 120 + i * 110 + "ms" } : void 0}>
            <span className="sa-mj-d"><b>{d.nom}</b><small>{mt(d.izoh, til)}</small></span>
            <span className={cx2("sa-mj-v", i === 0 && ochiq && "urgu")}><i>{mt(S.ozbekiston, til)}</i>{ochiq ? oraliq(d.uz[0], d.uz[1]) : "$ ? ? ?"}</span>
            <span className="sa-mj-v"><i>{mt(S.aqsh, til)}</i>{ochiq ? oraliq(d.aqsh[0], d.aqsh[1]) : "$ ? ? ?"}</span>
          </div>)}
        {!ochiq && <div className="sa-mj-yopiq-t">{mt(S.jadvalYopiq, til)}</div>}
      </div>
    </div>;
}
var DOSKA_KALIT = "ccSinovDoska:";
var ISM_MAX = 24;
var NATIJA_MAX = 14;
var doskaToza = (v) => [0, 1, 2].map((i) => {
  const x = Array.isArray(v) && v[i] && typeof v[i] === "object" ? v[i] : {};
  return { ism: typeof x.ism === "string" ? x.ism.slice(0, ISM_MAX) : "", natija: typeof x.natija === "string" ? x.natija.slice(0, NATIJA_MAX) : "" };
});
var bosHarf = (s) => {
  const t = String(s || "").trim();
  return t ? Array.from(t)[0].toUpperCase() : "";
};
function SinfDoskasi({ til = "uz", lessonId, kalit = "doska", natijaOrin }) {
  const k = DOSKA_KALIT + String(lessonId || "sinov") + ":" + kalit;
  const [q, setQ] = useState7(() => doskaToza(lsOqi(k, null)));
  const [tahrir, setTahrir] = useState7(false);
  const birinchi = useRef7(null);
  useEffect8(() => {
    setQ(doskaToza(lsOqi(k, null)));
  }, [k]);
  useEffect8(() => {
    if (tahrir && birinchi.current) birinchi.current.focus();
  }, [tahrir]);
  const bor = q.some((x) => x.ism.trim() || x.natija.trim());
  const yoz = (i, maydon, v) => {
    const yangi = q.map((x, j) => j === i ? { ...x, [maydon]: v.slice(0, maydon === "ism" ? ISM_MAX : NATIJA_MAX) } : x);
    setQ(yangi);
    lsYoz(k, yangi.some((x) => x.ism.trim() || x.natija.trim()) ? yangi : null);
  };
  const tozala = () => {
    setQ(doskaToza(null));
    lsYoz(k, null);
  };
  const orinNom = (i) => til === "ru" ? i + 1 + mt(S.orin, til) : i + 1 + mt(S.orin, til);
  return <div className={cx2("sa-doska", tahrir && "tahrir")}>
      <div className="sa-doska-taxta">
        <span className="sa-doska-nom"><Ikon nom="kubok" />{mt(S.sinfDoskasi, til)}</span>
        <div className={cx2("sa-podium", !bor && !tahrir && "bosh")}>
          {!bor && !tahrir && <div className="sa-podium-bosh"><Ikon nom="qalam" />{mt(S.doskaBosh, til)}</div>}
          {[0, 1, 2].map((i) => {
    const x = q[i];
    const tola = !!(x.ism.trim() || x.natija.trim());
    return <div key={i} className={cx2("sa-pod", "o" + (i + 1), tola && "tola")}>
                <div className="sa-pod-kim">
                  {tahrir ? <>
                      <input
      ref={i === 0 ? birinchi : void 0}
      className="sa-pod-inp"
      value={x.ism}
      maxLength={ISM_MAX}
      placeholder={mt(S.ism, til)}
      aria-label={orinNom(i) + ": " + mt(S.ism, til)}
      onChange={(e) => yoz(i, "ism", e.target.value)}
    />
                      <input
      className="sa-pod-inp kichik"
      value={x.natija}
      maxLength={NATIJA_MAX}
      placeholder={natijaOrin ? mt(natijaOrin, til) : mt(S.natija, til)}
      aria-label={orinNom(i) + ": " + mt(S.natija, til)}
      onChange={(e) => yoz(i, "natija", e.target.value)}
    />
                    </> : tola ? <>
                      <span className="sa-pod-avatar sa-kir">{bosHarf(x.ism) || i + 1}</span>
                      <b className="sa-pod-ism" title={x.ism}>{x.ism || "—"}</b>
                      {x.natija && <span className="sa-pod-natija">{x.natija}</span>}
                    </> : <span className="sa-pod-avatar bosh" aria-hidden="true" />}
                </div>
                <div className="sa-pod-ustun" aria-label={orinNom(i)}><span className="sa-pod-orin">{i + 1}</span></div>
              </div>;
  })}
        </div>
      </div>
      <div className="sa-doska-past">
        <span className="sa-doska-sovga"><span className="sa-doska-sovga-i"><Ikon nom="sovga" /></span>{mt(S.sovgaQator, til)}</span>
        <div className="sa-doska-tugma">
          {tahrir && bor && <QTugma ikkinchi className="sa-doska-toza" onClick={tozala}>{mt(S.tozalash, til)}</QTugma>}
          <QTugma ikkinchi={!tahrir} className="sa-doska-yoz" onClick={() => setTahrir(!tahrir)}>{tahrir ? mt(S.tayyor, til) : mt(bor ? S.ozgartirish : S.yozish, til)}</QTugma>
        </div>
      </div>
    </div>;
}
function UstozEslatma({ til = "uz", live, e }) {
  const [ochiq, setOchiq] = useState7(true);
  if (!e || !live || live.mode !== "mentor") return null;
  return <div className={cx2("sa-ue", ochiq && "ochiq")}>
      <button type="button" className="sa-ue-bosh" onClick={() => setOchiq(!ochiq)} aria-expanded={ochiq}>
        <Ikon nom="mikrofon" /><b>{mt(S.ustozEslatma, til)}</b>{e.m ? <span className="sa-ue-vaqt">{e.m} {mt(S.daqiqa, til)}</span> : null}
        <span className="sa-ue-och">{ochiq ? mt(S.yopish, til) : mt(S.ochish, til)}</span>
      </button>
      {ochiq && <div className="sa-ue-ich">
        {e.v && <p><b>{mt(S.nimaUchun, til)}</b> {mt(e.v, til)}</p>}
        {e.d && <p><b>{mt(S.siz, til)}</b> {mt(e.d, til)}</p>}
      </div>}
    </div>;
}
function DoskaTugma({ til = "uz", lessonId, kalit = "doska", natijaOrin, className }) {
  const [ochiq, setOchiq] = useState7(false);
  const yopRef = useRef7(null);
  useEffect8(() => {
    if (!ochiq) return void 0;
    const k = (e) => {
      if (e.key === "Escape") setOchiq(false);
    };
    window.addEventListener("keydown", k);
    if (yopRef.current) yopRef.current.focus();
    return () => window.removeEventListener("keydown", k);
  }, [ochiq]);
  return <>
      <button type="button" className={cx2("sa-doska-ochar", className)} onClick={() => setOchiq(true)}>
        <span className="sa-doska-ochar-i"><Ikon nom="kubok" /></span>
        <span className="sa-doska-ochar-m"><b>{mt(S.sinfDoskasi, til)}</b><small>{mt(S.sovgaQator, til)}</small></span>
      </button>
      {ochiq && typeof document !== "undefined" && createPortal(
    <div className="sa-doska-oyna" role="dialog" aria-modal="true" aria-label={mt(S.sinfDoskasi, til)} onClick={() => setOchiq(false)}>
          <div className="sa-doska-oyna-ich" onClick={(e) => e.stopPropagation()}>
            <button type="button" ref={yopRef} className="sa-oyna-yop" aria-label={mt(S.yopish, til)} onClick={() => setOchiq(false)}><Ikon nom="yop" /></button>
            <SinfDoskasi til={til} lessonId={lessonId} kalit={kalit} natijaOrin={natijaOrin} />
          </div>
        </div>,
    document.body
  )}
    </>;
}
var b64urlYoz = (matn) => {
  const b = new TextEncoder().encode(String(matn));
  let s = "";
  for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
function havolaYasa(sahifa, data) {
  const yol2 = String(sahifa || "").replace(/^\/+/, "");
  const havola = SAYT_MANZIL + "/" + yol2 + "#" + b64urlYoz(JSON.stringify(data == null ? {} : data));
  const uzunlik = havola.length;
  const qr = qrBayt(havola).length <= QR_SIGIM;
  return { havola, uzunlik, qr, ogohlantirish: !qr ? S.qrSigmaydi : uzunlik > HAVOLA_CHEGARA ? S.ogoh : null };
}
var QR_JAMI = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085];
var QR_EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
var QR_BLOK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
var QR_TEKIS = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
  [6, 30, 54],
  [6, 32, 58],
  [6, 34, 62],
  [6, 26, 46, 66],
  [6, 26, 48, 70],
  [6, 26, 50, 74],
  [6, 30, 54, 78],
  [6, 30, 56, 82],
  [6, 30, 58, 86],
  [6, 34, 62, 90]
];
var QR_MAX_V = 20;
var QR_SIGIM = Math.floor(((QR_JAMI[QR_MAX_V] - QR_EC[QR_MAX_V] * QR_BLOK[QR_MAX_V]) * 8 - 20) / 8);
var QR_NIQOB = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => x * y % 2 + x * y % 3 === 0,
  (x, y) => (x * y % 2 + x * y % 3) % 2 === 0,
  (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0
];
var gfKop = (x, y) => {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = z << 1 ^ (z >>> 7) * 285;
    z ^= (y >>> i & 1) * x;
  }
  return z & 255;
};
var rsBoluvchi = (n) => {
  const r = new Array(n).fill(0);
  r[n - 1] = 1;
  let ildiz = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      r[j] = gfKop(r[j], ildiz);
      if (j + 1 < n) r[j] ^= r[j + 1];
    }
    ildiz = gfKop(ildiz, 2);
  }
  return r;
};
var rsQoldiq = (data, bol) => {
  const r = new Array(bol.length).fill(0);
  for (const b of data) {
    const f = b ^ r.shift();
    r.push(0);
    bol.forEach((c, i) => {
      r[i] ^= gfKop(c, f);
    });
  }
  return r;
};
var qrBayt = (matn) => Array.from(new TextEncoder().encode(String(matn)));
function qrMatritsa(matn) {
  const bayt = qrBayt(matn);
  let v = 1;
  for (; v <= QR_MAX_V; v++) {
    const sig = (QR_JAMI[v] - QR_EC[v] * QR_BLOK[v]) * 8;
    if (4 + (v < 10 ? 8 : 16) + bayt.length * 8 <= sig) break;
  }
  if (v > QR_MAX_V) return null;
  const sigBayt = QR_JAMI[v] - QR_EC[v] * QR_BLOK[v];
  const bit = [];
  const yoz = (q, n2) => {
    for (let i = n2 - 1; i >= 0; i--) bit.push(q >>> i & 1);
  };
  yoz(4, 4);
  yoz(bayt.length, v < 10 ? 8 : 16);
  bayt.forEach((b) => yoz(b, 8));
  yoz(0, Math.min(4, sigBayt * 8 - bit.length));
  while (bit.length % 8) bit.push(0);
  const kod = [];
  for (let i = 0; i < bit.length; i += 8) kod.push(bit.slice(i, i + 8).reduce((a, b) => a << 1 | b, 0));
  for (let p = 0; kod.length < sigBayt; p++) kod.push(p % 2 ? 17 : 236);
  const nb = QR_BLOK[v], ec = QR_EC[v], qisqaUz = Math.floor(QR_JAMI[v] / nb), qisqaSon = nb - QR_JAMI[v] % nb;
  const bol = rsBoluvchi(ec), bloklar = [];
  for (let i = 0, k2 = 0; i < nb; i++) {
    const d = kod.slice(k2, k2 + qisqaUz - ec + (i < qisqaSon ? 0 : 1));
    k2 += d.length;
    bloklar.push({ d, e: rsQoldiq(d, bol) });
  }
  const oqim = [];
  const maxD = Math.max(...bloklar.map((b) => b.d.length));
  for (let i = 0; i < maxD; i++) bloklar.forEach((b) => {
    if (i < b.d.length) oqim.push(b.d[i]);
  });
  for (let i = 0; i < ec; i++) bloklar.forEach((b) => oqim.push(b.e[i]));
  const n = v * 4 + 17;
  const m = Array.from({ length: n }, () => new Array(n).fill(false));
  const f = Array.from({ length: n }, () => new Array(n).fill(false));
  const qoy = (x, y, q) => {
    m[y][x] = q;
    f[y][x] = true;
  };
  for (let i = 0; i < n; i++) {
    qoy(6, i, i % 2 === 0);
    qoy(i, 6, i % 2 === 0);
  }
  const izlovchi = (cx0, cy0) => {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx0 + dx, y = cy0 + dy;
      if (x < 0 || y < 0 || x >= n || y >= n) continue;
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      qoy(x, y, d !== 2 && d !== 4);
    }
  };
  izlovchi(3, 3);
  izlovchi(n - 4, 3);
  izlovchi(3, n - 4);
  const tk = QR_TEKIS[v];
  for (let i = 0; i < tk.length; i++) for (let j = 0; j < tk.length; j++) {
    if (i === 0 && j === 0 || i === 0 && j === tk.length - 1 || i === tk.length - 1 && j === 0) continue;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) qoy(tk[i] + dx, tk[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }
  const format = (mask) => {
    const d = mask;
    let r = d;
    for (let i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 1335;
    const b = (d << 10 | r) ^ 21522;
    const g = (i) => (b >>> i & 1) === 1;
    for (let i = 0; i <= 5; i++) qoy(8, i, g(i));
    qoy(8, 7, g(6));
    qoy(8, 8, g(7));
    qoy(7, 8, g(8));
    for (let i = 9; i < 15; i++) qoy(14 - i, 8, g(i));
    for (let i = 0; i < 8; i++) qoy(n - 1 - i, 8, g(i));
    for (let i = 8; i < 15; i++) qoy(8, n - 15 + i, g(i));
    qoy(8, n - 8, true);
  };
  format(0);
  if (v >= 7) {
    let r = v;
    for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 7973;
    const b = v << 12 | r;
    for (let i = 0; i < 18; i++) {
      const q = (b >>> i & 1) === 1, a = n - 11 + i % 3, c = Math.floor(i / 3);
      qoy(a, c, q);
      qoy(c, a, q);
    }
  }
  let k = 0;
  for (let ong = n - 1; ong >= 1; ong -= 2) {
    if (ong === 6) ong = 5;
    for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) {
      const x = ong - j, y = (ong + 1 & 2) === 0 ? n - 1 - t : t;
      if (!f[y][x] && k < oqim.length * 8) {
        m[y][x] = (oqim[k >>> 3] >>> 7 - (k & 7) & 1) === 1;
        k++;
      }
    }
  }
  const niqob = (mask) => {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!f[y][x] && QR_NIQOB[mask](x, y)) m[y][x] = !m[y][x];
  };
  const jarima = () => {
    let p = 0;
    const qator = (get) => {
      for (let a = 0; a < n; a++) {
        let run = 1;
        for (let b = 1; b <= n; b++) {
          if (b < n && get(a, b) === get(a, b - 1)) run++;
          else {
            if (run >= 5) p += 3 + run - 5;
            run = 1;
          }
        }
      }
    };
    qator((a, b) => m[a][b]);
    qator((a, b) => m[b][a]);
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) {
      const c = m[y][x];
      if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3;
    }
    const naqsh = [[1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1]];
    for (let a = 0; a < n; a++) for (let b = 0; b + 11 <= n; b++) for (const q of naqsh) {
      if (q.every((s, i) => (m[a][b + i] ? 1 : 0) === s)) p += 40;
      if (q.every((s, i) => (m[b + i][a] ? 1 : 0) === s)) p += 40;
    }
    let qora = 0;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) qora++;
    return p + Math.floor(Math.abs(qora * 20 - n * n * 10) / (n * n)) * 10;
  };
  let eng = 0, engP = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    niqob(mask);
    format(mask);
    const p = jarima();
    if (p < engP) {
      engP = p;
      eng = mask;
    }
    niqob(mask);
  }
  niqob(eng);
  format(eng);
  return { n, v, m };
}
var havolaMatn = (h) => h && typeof h === "object" ? String(h.havola || "") : String(h || "");
function QrKod({ matn, til = "uz", className }) {
  const t = havolaMatn(matn);
  const q = useMemo4(() => t ? qrMatritsa(t) : null, [t]);
  if (!q) return null;
  const s = q.n + 8;
  let d = "";
  for (let y = 0; y < q.n; y++) for (let x = 0; x < q.n; x++) if (q.m[y][x]) d += "M" + (x + 4) + " " + (y + 4) + "h1v1h-1z";
  return <svg className={cx2("sa-qr", className)} viewBox={"0 0 " + s + " " + s} shapeRendering="crispEdges" role="img" aria-label={mt(S.qrAria, til)} data-versiya={q.v}>
      <rect width={s} height={s} fill="#FFFFFF" />
      <path d={d} fill="#000000" />
    </svg>;
}
function SinovYakun({ til = "uz", lessonId, bugun = [], vazifalar = 0, children }) {
  const boshqa = SINOV_DARSLAR.filter((d) => d.lessonId !== lessonId).slice(0, 2);
  const korin = Math.min(vazifalar, 12);
  return <div className="sa-yakun">
      <div className="sa-yakun-ustun">
        <section className="sa-yakun-karta">
          <span className="sa-yakun-yorliq">{mt(S.bugunQildim, til)}</span>
          <ul className="sa-yakun-royxat">
            {bugun.slice(0, 3).map((b, i) => <li key={i} className="sa-kir" style={{ animationDelay: i * 120 + "ms" }}><span className="sa-yakun-chek"><Ikon nom="chek" /></span><span>{mt(b, til)}</span></li>)}
          </ul>
        </section>
        <section className="sa-yakun-coin">
          <div className="sa-yakun-tangalar" aria-hidden="true">
            {korin > 0 ? Array.from({ length: korin }, (_, i) => <span key={i} className="sa-hamyon-chek sa-yakun-chek sa-kir" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>) : <span className="sa-yakun-tanga-bosh" />}
            {vazifalar > korin && <em>+{vazifalar - korin}</em>}
          </div>
          <p><b>{vazifaGap(S.bugunVazifa, vazifalar, til)}</b> {mt(S.coinOladi, til)}</p>
        </section>
      </div>
      <div className="sa-yakun-ustun">
        <span className="sa-yakun-yorliq">{mt(S.boshqaDarslar, til)}</span>
        {boshqa.map((d) => <article key={d.lessonId} className={cx2("sa-yakun-dars", "d-" + d.ikon)}>
            <span className="sa-yakun-dars-i"><Ikon nom={d.ikon} /></span>
            <div><small>{mt(d.yonalish, til)}</small><b>{mt(d.nom, til)}</b><p>{mt(d.gap, til)}</p></div>
          </article>)}
        <div className="sa-yakun-cta"><span className="sa-yakun-cta-i"><Ikon nom="oq" /></span><b>{mt(S.kursgaYozil, til)}</b></div>
        <div className="sa-yakun-ota"><span className="sa-yakun-ota-i"><Ikon nom="uy" /></span><b>{mt(S.otaOna, til)}</b></div>
      </div>
      {children}
    </div>;
}
var sinovAsosCss = (t = T2) => {
  const sb = t.shadowBase || "58, 53, 48";
  const soya2 = "0 1px 2px rgba(" + sb + ", 0.06), 0 10px 26px -18px rgba(" + sb + ", 0.55)";
  const shrift = "'Manrope', system-ui, sans-serif";
  const mono = "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";
  return `
  /* === SinovAsos · umumiy === */
  .sa-blok, .sa-tadbir, .sa-yol, .sa-maosh, .sa-doska, .sa-qrk, .sa-yakun { width: 100%; min-width: 0; font-family: ${shrift}; color: ${t.ink}; }
  .sa-blok *, .sa-tadbir *, .sa-yol *, .sa-maosh *, .sa-doska *, .sa-qrk *, .sa-yakun *, .sa-hamyon, .sa-hamyon * { box-sizing: border-box; }
  .sa-blok p, .sa-tadbir p, .sa-yol p, .sa-maosh p, .sa-doska p, .sa-qrk p, .sa-yakun p, .sa-yol ol, .sa-yakun ul, .sa-qrk ol, .sa-dars ol { margin: 0; }
  .sa-kir { animation: sa-kir 0.34s ease-out both; }
  @keyframes sa-kir { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes sa-pop { 0% { transform: scale(0.4); opacity: 0; } 70% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); } }
  .sa-ikon { display: block; width: 20px; height: 20px; flex-shrink: 0; }
  .sa-tanga { display: block; width: 20px; height: 20px; flex-shrink: 0; overflow: visible; filter: drop-shadow(0 1px 1px rgba(150, 95, 0, 0.3)); }

  /* === CoinHamyon: sarlavha chip'i === */
  .sa-hamyon { display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 12px 0 5px; border-radius: 999px; background: #E8F6EE; border: 1px solid #BFE3CC; color: #1F5F3A; font: 700 12.5px/1 ${shrift}; white-space: nowrap; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 4px 10px -6px rgba(176, 120, 0, 0.5); }
  .sa-hamyon-t { position: relative; display: inline-flex; width: 22px; height: 22px; }
  .sa-hamyon-chek { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #1F9D5A; color: #FFFFFF; }
  .sa-hamyon-chek svg { width: 15px; height: 15px; }
  .sa-yakun-chek { width: 26px; height: 26px; }
  .sa-yakun-chek svg { width: 17px; height: 17px; }
  .sa-hamyon-tush { position: absolute; inset: 0; animation: sa-tush 0.56s cubic-bezier(0.3, 0.7, 0.4, 1) both; }
  @keyframes sa-tush { 0% { transform: translateY(-24px) rotate(-30deg); opacity: 0; } 30% { opacity: 1; } 70% { transform: translateY(0) rotate(0); opacity: 1; } 84% { transform: translateY(-4px); } 100% { transform: translateY(0); opacity: 0; } }
  .sa-hamyon-n { font-size: 15px; font-weight: 800; color: #3F2B00; font-variant-numeric: tabular-nums; }
  .sa-hamyon-n.bump { animation: sa-bump 0.34s 0.34s ease-out both; }
  @keyframes sa-bump { 0% { transform: scale(1); } 45% { transform: scale(1.35); color: ${t.accent}; } 100% { transform: scale(1); } }
  .sa-hamyon-y { font-weight: 700; opacity: 0.85; }

  /* === CoddyCampBlok: yorliqlar === */
  .sa-blok { display: flex; flex-direction: column; gap: 14px; }
  .sa-yorliqlar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; padding: 6px; background: ${t.paper}; border: 1px solid ${t.line}; border-radius: 16px; box-shadow: ${soya2}; }
  .sa-yorliq { position: relative; display: flex; align-items: center; gap: 10px; min-height: 54px; min-width: 0; padding: 8px 12px; border: 0; border-radius: 11px; background: transparent; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: background 0.15s, box-shadow 0.15s; }
  .sa-yorliq:hover { background: ${t.bg}; }
  .sa-yorliq:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-yorliq.on { background: ${t.accentSoft}; box-shadow: inset 0 0 0 1.5px ${t.accent}; }
  .sa-yorliq-ikon { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: ${t.bg}; color: ${t.ink2}; transition: background 0.15s, color 0.15s; }
  .sa-yorliq.on .sa-yorliq-ikon { background: ${t.accent}; color: #FFFFFF; }
  .sa-yorliq-t { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .sa-yorliq-t small { font: 700 10.5px/1.2 ${mono}; letter-spacing: 0.06em; color: ${t.ink2}; }
  .sa-yorliq.on .sa-yorliq-t small { color: ${t.accent}; }
  .sa-yorliq-t b { font-size: 14px; font-weight: 800; line-height: 1.25; }
  .sa-yorliq-chek { position: absolute; top: 6px; right: 6px; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: ${t.ok}; color: #FFFFFF; }
  .sa-yorliq-chek .sa-ikon { width: 12px; height: 12px; stroke-width: 3; }
  .sa-panel { min-width: 0; }

  /* 1 · Ustoz bilan tanishuv: chapda katta savol (proyektorda ko'rinadi), o'ngda 3 savol */
  .sa-ustoz { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
  .sa-ustoz-sahna { position: relative; display: flex; flex-direction: column; justify-content: center; min-height: 300px; padding: 30px 34px; border-radius: 20px; background: linear-gradient(140deg, #FFF6F2 0%, ${t.accentSoft} 100%); border: 1px solid #FBD3C6; overflow: hidden; }
  .sa-ustoz-qoshtirnoq { position: absolute; top: 22px; left: 26px; width: 64px; height: 48px; fill: ${t.accent}; opacity: 0.12; }
  .sa-ustoz-bosh { display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; }
  .sa-ustoz-bosh b { font-size: 22px; font-weight: 800; }
  .sa-ustoz-bosh-k { font-size: 14.5px; font-weight: 600; color: ${t.ink2}; }
  .sa-ustoz-mik { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: ${t.paper}; color: ${t.accent}; box-shadow: 0 10px 24px -12px rgba(255, 79, 40, 0.6); }
  .sa-ustoz-mik .sa-ikon { width: 30px; height: 30px; }
  .sa-ustoz-savol { position: relative; display: flex; flex-direction: column; gap: 16px; }
  .sa-ustoz-n { font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${t.accent}; }
  .sa-ustoz-q { font-size: clamp(22px, 2.6vw, 30px); font-weight: 800; line-height: 1.22; letter-spacing: -0.01em; text-wrap: balance; }
  .sa-ustoz-holat { display: inline-flex; align-items: center; gap: 10px; font-size: 14.5px; font-weight: 700; color: ${t.ink2}; }
  .sa-tolqin { display: inline-flex; align-items: center; gap: 3px; height: 18px; }
  .sa-tolqin i { display: block; width: 3.5px; height: 100%; border-radius: 3px; background: ${t.accent}; transform-origin: center; animation: sa-tolqin 0.9s ease-in-out infinite; }
  .sa-tolqin i:nth-child(2) { animation-delay: 0.15s; } .sa-tolqin i:nth-child(3) { animation-delay: 0.3s; } .sa-tolqin i:nth-child(4) { animation-delay: 0.45s; }
  @keyframes sa-tolqin { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
  .sa-ustoz-royxat { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  .sa-ustoz-btn { display: flex; align-items: center; gap: 12px; min-height: 66px; padding: 12px 16px; border: 1.5px solid ${t.line}; border-radius: 15px; background: ${t.paper}; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; box-shadow: ${soya2}; transition: border-color 0.15s, background 0.15s, transform 0.15s; }
  .sa-ustoz-btn:hover { border-color: ${t.accent}; transform: translateX(2px); }
  .sa-ustoz-btn:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-ustoz-btn.on { border-color: ${t.accent}; background: ${t.accentSoft}; }
  .sa-ustoz-btn-n { display: grid; place-items: center; width: 32px; height: 32px; flex-shrink: 0; border-radius: 50%; background: ${t.bg}; font-size: 14px; font-weight: 800; color: ${t.ink2}; }
  .sa-ustoz-btn.on .sa-ustoz-btn-n { background: ${t.accent}; color: #FFFFFF; }
  .sa-ustoz-btn.ok .sa-ustoz-btn-n { background: ${t.ok}; color: #FFFFFF; }
  .sa-ustoz-btn-n .sa-ikon { width: 16px; height: 16px; stroke-width: 3; }
  .sa-ustoz-btn-t { display: flex; flex-direction: column; font-size: 15.5px; font-weight: 700; line-height: 1.35; }
  .sa-ustoz-btn.ok .sa-ustoz-btn-t { color: ${t.ink2}; }
  .sa-ustoz-btn-holat { display: none; align-items: center; gap: 8px; margin-top: 6px; font-size: 13px; font-weight: 700; font-style: normal; color: ${t.accent}; }
  .sa-ustoz-btn-holat .sa-tolqin { height: 14px; }
  .sa-ustoz-izoh { display: flex; align-items: flex-start; gap: 10px; margin-top: auto !important; padding: 12px 14px; border: 1.5px dashed #DCD5C8; border-radius: 14px; font-size: 14px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-ustoz-izoh .sa-ikon { width: 18px; height: 18px; margin-top: 1px; color: ${t.accent}; }

  /* 2 · Dars qanday o'tadi: uch qadamli yo'l */
  .sa-dars { display: flex; flex-direction: column; gap: 16px; padding: 8px 0 2px; }
  .sa-dars-yol { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; padding: 0; list-style: none; }
  .sa-dars-yol::before { content: ''; position: absolute; top: 36px; left: 17%; right: 17%; border-top: 2.5px dashed #D9D2C4; }
  .sa-dars-q { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; min-width: 0; text-align: center; }
  .sa-dars-ikon { position: relative; display: grid; place-items: center; width: 72px; height: 72px; border-radius: 22px; background: ${t.paper}; border: 1px solid ${t.line}; color: ${t.accent}; box-shadow: 0 12px 26px -16px rgba(255, 79, 40, 0.7); }
  .sa-dars-ikon .sa-ikon { width: 32px; height: 32px; }
  .sa-dars-ikon small { position: absolute; top: -8px; right: -10px; padding: 3px 7px; border-radius: 999px; background: ${t.ink}; color: #FFFFFF; font: 700 11px/1 ${mono}; }
  .sa-dars-t { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 104px; padding: 16px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; font-size: 16px; font-weight: 700; line-height: 1.45; box-shadow: ${soya2}; text-wrap: balance; }
  .sa-dars-hafta { display: flex; align-items: center; justify-content: center; gap: 12px; align-self: center; padding: 10px 18px 10px 10px; border-radius: 999px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; font-size: 15.5px; }
  .sa-dars-hafta-ikon { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-dars-nuqta { display: inline-flex; gap: 5px; }
  .sa-dars-nuqta i { width: 10px; height: 10px; border-radius: 3px; background: ${t.accent}; }

  /* 3 · Coin do'koni: vitrina + coin izohi + bugungi hamyon */
  .sa-dokon { display: flex; flex-direction: column; gap: 14px; }
  .sa-vitrina { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .sa-sovga { position: relative; display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 10px 12px; border: 1.5px solid ${t.line}; border-radius: 16px; background: #FFFFFF; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s; box-shadow: ${soya2}; }
  .sa-sovga:hover { transform: translateY(-3px); box-shadow: 0 18px 30px -20px rgba(${sb}, 0.7); }
  .sa-sovga:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-sovga.on { border-color: ${t.accent}; box-shadow: 0 0 0 3px rgba(255, 79, 40, 0.18), 0 18px 30px -20px rgba(255, 79, 40, 0.7); }
  .sa-sovga-rasm { position: relative; display: block; width: 100%; border-radius: 10px; overflow: hidden; background: #FFFFFF; container-type: inline-size; }
  .sa-sovga-rasm img { display: block; width: 100%; height: 100%; user-select: none; -webkit-user-select: none; }
  .sa-sovga-narx { position: absolute; display: flex; align-items: center; justify-content: center; gap: 0.3em; border-radius: 999px; background: ${t.accent}; color: #FFFFFF; font-size: 6.4cqw; font-weight: 800; letter-spacing: 0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; box-shadow: 0 4px 10px -4px rgba(255, 79, 40, 0.7); }
  .sa-sovga-narx .sa-tanga { width: 1.3em; height: 1.3em; filter: none; }
  .sa-sovga-nom { padding: 0 4px; font-size: 14.5px; font-weight: 800; line-height: 1.3; }
  .sa-sovga-belgi { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: ${t.accent}; color: #FFFFFF; box-shadow: 0 0 0 3px #FFFFFF; animation: sa-pop 0.26s ease-out both; }
  .sa-sovga-belgi .sa-ikon { width: 16px; height: 16px; stroke-width: 3; }
  .sa-dokon-yuqori { display: grid; grid-template-columns: minmax(0, 1fr) 192px; gap: 12px; align-items: stretch; }
  .sa-dokon-hamyon { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; min-width: 0; padding: 14px 14px 16px; border-radius: 16px; background: linear-gradient(180deg, #FFF8E2 0%, #FFEFC4 100%); border: 1.5px dashed ${OLTIN.chet}; text-align: center; }
  .sa-dokon-coin { display: block; width: 118px; max-width: 100%; height: auto; user-select: none; -webkit-user-select: none; }
  .sa-dokon-hamyon-m { font-size: 14px; font-weight: 700; line-height: 1.4; color: ${OLTIN.matn}; }
  .sa-dokon-hamyon-m b { display: inline-block; margin: 0 4px; font-size: 26px; font-weight: 800; line-height: 1; color: #3F2B00; vertical-align: -3px; }
  .sa-dokon-past { display: flex; flex-direction: column; gap: 4px; padding: 12px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
  .sa-dokon-kerak { font-size: 16.5px; font-weight: 800; line-height: 1.35; color: ${t.ink2}; }
  .sa-dokon-kerak.on { color: ${t.ink}; }
  .sa-dokon-kerak b { color: ${t.accent}; white-space: nowrap; }
  .sa-dokon-izoh { font-size: 13.5px; font-weight: 600; line-height: 1.5; color: ${t.ink2}; }

  /* === Tadbirlar (F-1130-02): chapda bo'limlar, o'ngda katta sahna-surat + kichik suratlar qatori === */
  .sa-tadbir { display: flex; flex-direction: column; gap: 12px; }
  .sa-tadbir-tepa { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; color: ${t.ink}; }
  .sa-tadbir-tepa .sa-ikon { width: 20px; height: 20px; color: ${t.accent}; }
  .sa-tadbir-ich { display: grid; grid-template-columns: minmax(0, 470px) minmax(0, 1fr); gap: 16px; align-items: start; }
  .sa-tadbir-ich .sa-sahna { order: -1; }
  .sa-turlar { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
  .sa-tur { display: flex; align-items: center; gap: 11px; width: 100%; padding: 6px 10px; border: 1px solid ${t.line}; border-radius: 14px; background: ${t.paper}; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: border-color 0.15s, background 0.15s, transform 0.15s; }
  .sa-tur:hover { border-color: ${t.accent}; }
  .sa-tur:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-tur.on { border-color: ${t.accent}; background: linear-gradient(100deg, ${t.accentSoft}, ${t.paper}); box-shadow: 0 8px 18px -14px rgba(${sb}, 0.8); }
  .sa-tur-ikon { display: grid; place-items: center; width: 32px; height: 32px; flex-shrink: 0; border-radius: 11px; background: ${t.bg}; color: ${t.accent}; }
  .sa-tur.on .sa-tur-ikon { background: ${t.accent}; color: #FFFFFF; }
  .sa-tur-ikon .sa-ikon { width: 19px; height: 19px; }
  .sa-tur-m { display: flex; flex-direction: column; flex: 1; min-width: 0; line-height: 1.3; }
  .sa-tur-m b { font-size: 14.5px; }
  .sa-tur-m small { font-size: 12px; color: ${t.ink2}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sa-tur-son { font: 700 11.5px ${mono}; color: ${t.ink2}; padding: 2px 7px; border-radius: 8px; background: ${t.bg}; }
  .sa-sahna { position: relative; display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .sa-sahna-bar { position: absolute; top: 10px; left: 12px; right: 12px; z-index: 3; display: flex; gap: 4px; pointer-events: none; }
  .sa-sahna-bar i { flex: 1; height: 3px; border-radius: 2px; background: rgba(255, 255, 255, 0.4); overflow: hidden; position: relative; }
  .sa-sahna-bar i.tola { background: #FFFFFF; }
  .sa-sahna-bar i.yur::after { content: ""; position: absolute; inset: 0; background: #FFFFFF; transform-origin: left; animation: sa-bar 4s linear forwards; }
  @keyframes sa-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .sa-sahna-rasm { position: relative; display: block; width: 100%; height: 222px; padding: 0; border: 0; border-radius: 18px; overflow: hidden; background: ${t.line}; cursor: zoom-in; box-shadow: 0 18px 36px -22px rgba(${sb}, 0.9); }
  .sa-sahna-rasm img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: sa-kenburns 6s ease-out both; user-select: none; -webkit-user-select: none; }
  @keyframes sa-kenburns { from { transform: scale(1.02); } to { transform: scale(1.1); } }
  .sa-sahna-rasm:focus-visible { outline: 3px solid ${t.accent}; outline-offset: 2px; }
  .sa-sahna-yozuv { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; gap: 2px; padding: 40px 16px 12px; background: linear-gradient(180deg, rgba(12, 12, 14, 0) 0%, rgba(12, 12, 14, 0.82) 100%); color: #FFFFFF; text-align: left; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4); }
  .sa-sahna-yozuv small { font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #FFD3C4; }
  .sa-sahna-yozuv b { font-size: clamp(15px, 1.5vw, 19px); font-weight: 800; line-height: 1.3; }
  .sa-sahna-rasm:hover .sa-foto-lupa { opacity: 1; transform: scale(1); }
  .sa-sahna-o { position: absolute; top: 111px; margin-top: -21px; z-index: 3; display: grid; place-items: center; width: 42px; height: 42px; border: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.92); color: ${t.ink}; cursor: pointer; box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.5); }
  .sa-sahna-o.chap { left: 10px; } .sa-sahna-o.ong { right: 10px; }
  .sa-sahna-o .sa-ikon { width: 20px; height: 20px; }
  .sa-sahna-qator { display: flex; gap: 6px; overflow-x: auto; padding: 2px; scrollbar-width: thin; }
  .sa-kichik { flex: 0 0 auto; width: 58px; height: 40px; padding: 0; border: 2px solid transparent; border-radius: 10px; overflow: hidden; background: ${t.line}; cursor: pointer; opacity: 0.72; transition: opacity 0.15s, border-color 0.15s; }
  .sa-kichik img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sa-kichik.on { border-color: ${t.accent}; opacity: 1; }
  .sa-kichik:hover { opacity: 1; }
  .sa-kichik:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
  .sa-foto-lupa { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: rgba(255, 255, 255, 0.92); color: ${t.ink}; opacity: 0; transform: scale(0.8); transition: opacity 0.18s, transform 0.18s; }
  .sa-foto-lupa .sa-ikon { width: 16px; height: 16px; }
  .sa-foto:hover .sa-foto-lupa, .sa-foto:focus-visible .sa-foto-lupa { opacity: 1; transform: none; }
  /* === KursYoli: yo'l xaritasi === */
  .sa-yol { display: flex; flex-direction: column; gap: 12px; }
  .sa-yol-xarita { position: relative; width: 100%; aspect-ratio: 1000 / 250; border-radius: 18px; border: 1px solid ${t.line}; background-color: ${t.paper}; background-image: radial-gradient(rgba(${sb}, 0.13) 1px, transparent 1.3px); background-size: 16px 16px; box-shadow: ${soya2}; }
  .sa-yol-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .sa-yol-yelka { fill: none; stroke: #E4DDD0; stroke-width: 40; stroke-linecap: round; }
  .sa-yol-asfalt { fill: none; stroke: ${ASFALT}; stroke-width: 28; stroke-linecap: round; }
  .sa-yol-chiziq { fill: none; stroke: #FFFFFF; stroke-opacity: 0.85; stroke-width: 2.4; stroke-dasharray: 11 12; stroke-linecap: round; }
  .sa-bekat { position: absolute; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; width: 160px; padding: 0; border: 0; background: none; color: ${t.ink}; font-family: ${shrift}; cursor: pointer; transform: translate(-50%, -21px); }
  .sa-bekat.yuqori { flex-direction: column-reverse; transform: translate(-50%, calc(-100% + 21px)); }
  .sa-bekat.oxir { align-items: flex-end; transform: translate(calc(-100% + 21px), calc(-100% + 21px)); }
  .sa-bekat:focus-visible { outline: none; }
  .sa-bekat:focus-visible .sa-bekat-n { outline: 3px solid ${t.accent}; outline-offset: 3px; }
  .sa-bekat-n { position: relative; display: grid; place-items: center; width: 42px; height: 42px; flex-shrink: 0; border-radius: 50%; background: #FFFFFF; border: 3px solid ${ASFALT}; font-size: 16px; font-weight: 800; color: ${t.ink}; box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.45); transition: transform 0.16s, background 0.16s, border-color 0.16s; }
  .sa-bekat-n .sa-ikon { width: 19px; height: 19px; }
  .sa-bekat:hover .sa-bekat-n { transform: scale(1.08); }
  .sa-bekat.on .sa-bekat-n { background: ${t.accent}; border-color: #FFFFFF; color: #FFFFFF; transform: scale(1.14); box-shadow: 0 0 0 4px rgba(255, 79, 40, 0.28), 0 8px 18px -6px rgba(255, 79, 40, 0.8); }
  .sa-bekat.joriy .sa-bekat-n::after { content: ''; position: absolute; inset: -9px; border-radius: 50%; border: 2px solid ${t.accent}; opacity: 0; animation: sa-halqa 1.8s ease-out infinite; }
  @keyframes sa-halqa { 0% { transform: scale(0.75); opacity: 0.8; } 100% { transform: scale(1.35); opacity: 0; } }
  .sa-bekat-yozuv { display: flex; flex-direction: column; align-items: center; gap: 1px; max-width: 100%; padding: 3px 9px; border-radius: 9px; background: rgba(255, 255, 255, 0.94); text-align: center; line-height: 1.25; box-shadow: 0 2px 8px -4px rgba(${sb}, 0.4); }
  .sa-bekat.oxir .sa-bekat-yozuv { align-items: flex-end; text-align: right; }
  .sa-bekat-yozuv b { font-size: 14.5px; font-weight: 800; }
  .sa-bekat-yozuv small { font-size: 12px; font-weight: 700; color: ${t.ink2}; }
  .sa-bekat.on .sa-bekat-yozuv b { color: ${t.accent}; }
  .sa-yol-siz { position: absolute; z-index: 2; display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px 6px 8px; border-radius: 999px; background: ${t.accent}; color: #FFFFFF; font-size: 12.5px; font-weight: 800; white-space: nowrap; pointer-events: none; transform: translate(-50%, calc(-100% - 30px)); box-shadow: 0 8px 18px -8px rgba(255, 79, 40, 0.9); animation: sa-siz 2.2s ease-in-out infinite; }
  .sa-yol-siz .sa-ikon { width: 15px; height: 15px; }
  .sa-yol-siz::after { content: ''; position: absolute; left: 50%; bottom: -5px; width: 10px; height: 10px; margin-left: -5px; background: ${t.accent}; transform: rotate(45deg); border-radius: 2px; }
  @keyframes sa-siz { 0%, 100% { margin-top: 0; } 50% { margin-top: -4px; } }
  .sa-yol-izoh { display: flex; align-items: flex-start; gap: 14px; min-height: 86px; padding: 12px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
  .sa-yol-izoh-n { display: grid; place-items: center; width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; background: ${t.accent}; color: #FFFFFF; font-size: 16px; font-weight: 800; }
  .sa-yol-izoh-n .sa-ikon { width: 18px; height: 18px; }
  .sa-yol-izoh-m { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
  .sa-yol-izoh-m b { font-size: 16.5px; font-weight: 800; }
  .sa-yol-izoh-m b small, .sa-yb-t small { margin-left: 8px; font-size: 13px; font-weight: 700; color: ${t.ink2}; }
  .sa-yol-izoh-m p, .sa-yb-izoh p { font-size: 15px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-yol-teglar { display: flex; flex-wrap: wrap; gap: 6px; }
  .sa-yol-teglar span { padding: 4px 10px; border-radius: 999px; background: ${t.bg}; border: 1px solid ${t.line}; font-size: 12.5px; font-weight: 700; color: ${t.ink}; }
  .sa-yol-royxat { display: none; position: relative; margin: 0; padding: 0; list-style: none; }
  .sa-yol-raqam { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  .sa-yol-r { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 8px 14px; border-radius: 14px; background: ${t.paper}; border: 1px solid ${t.line}; }
  .sa-yol-r b { font-size: 24px; font-weight: 800; letter-spacing: -0.01em; color: ${t.accent}; font-variant-numeric: tabular-nums; }
  .sa-yol-r span { font-size: 13.5px; font-weight: 700; line-height: 1.3; color: ${t.ink2}; }

  /* === MaoshTaxmin: slider shkalasi = javob shkalasi === */
  .sa-maosh { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 18px; align-items: stretch; }
  .sa-maosh-chap, .sa-mj { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 20px 22px; border-radius: 18px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
  .sa-maosh-savol { font-size: 18px; font-weight: 800; line-height: 1.35; text-wrap: balance; }
  .sa-maosh-qiymat { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; }
  .sa-maosh-qiymat small { flex-basis: 100%; font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-maosh-qiymat b { font-size: 46px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.05; font-variant-numeric: tabular-nums; }
  .sa-maosh-qiymat span { font-size: 15px; font-weight: 700; color: ${t.ink2}; }
  .sa-slider { --r: 15px; position: relative; height: 48px; margin-top: 22px; }
  .sa-slider::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 10px; margin-top: -5px; border-radius: 99px; background: ${t.line}; }
  .sa-slider-iz { position: absolute; left: 0; top: 50%; height: 10px; margin-top: -5px; width: calc(var(--r) + (100% - 2 * var(--r)) * var(--p)); border-radius: 99px; background: linear-gradient(90deg, #FFB8A5, ${t.accent}); }
  .sa-maosh.ochiq .sa-slider-iz { background: linear-gradient(90deg, #D9D3C8, #B9B2A6); }
  .sa-slider input { position: relative; z-index: 2; display: block; width: 100%; height: 48px; margin: 0; padding: 0; background: transparent; cursor: pointer; -webkit-appearance: none; appearance: none; }
  .sa-slider input:disabled { cursor: default; }
  .sa-slider input:focus-visible { outline: none; }
  .sa-slider input::-webkit-slider-runnable-track { height: 48px; background: transparent; border: 0; }
  .sa-slider input::-webkit-slider-thumb { -webkit-appearance: none; width: 30px; height: 30px; margin-top: 9px; border-radius: 50%; background: #FFFFFF; border: 4px solid ${t.accent}; box-shadow: 0 6px 14px -4px rgba(255, 79, 40, 0.7); }
  .sa-slider input:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 5px rgba(255, 79, 40, 0.25); }
  .sa-slider input:disabled::-webkit-slider-thumb { border-color: ${t.ink}; box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.5); }
  .sa-slider input::-moz-range-track { height: 48px; background: transparent; border: 0; }
  .sa-slider input::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #FFFFFF; border: 4px solid ${t.accent}; }
  .sa-slider input:disabled::-moz-range-thumb { border-color: ${t.ink}; }
  .sa-slider-oraliq { position: absolute; z-index: 1; top: 50%; height: 26px; margin-top: -13px; left: calc(var(--r) + (100% - 2 * var(--r)) * var(--a)); width: calc((100% - 2 * var(--r)) * (var(--b) - var(--a))); border-radius: 7px; background: rgba(31, 122, 77, 0.22); border: 2px solid ${t.ok}; animation: sa-pop 0.35s ease-out both; }
  .sa-slider-oraliq em { position: absolute; left: 50%; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 3px 8px; border-radius: 7px; background: ${t.ok}; color: #FFFFFF; font-size: 12.5px; font-weight: 800; font-style: normal; white-space: nowrap; }
  .sa-slider-siz { position: absolute; z-index: 3; top: calc(100% - 4px); left: calc(var(--r) + (100% - 2 * var(--r)) * var(--p)); transform: translateX(-50%); padding: 2px 8px; border-radius: 6px; background: ${t.ink}; color: #FFFFFF; font-size: 11.5px; font-weight: 800; }
  .sa-slider-belgi { position: relative; height: 18px; margin-top: 2px; --r: 15px; }
  .sa-slider-belgi span { position: absolute; left: calc(var(--r) + (100% - 2 * var(--r)) * var(--p)); transform: translateX(-50%); font: 600 12px ${mono}; color: ${t.ink2}; white-space: nowrap; }
  .sa-slider-belgi span:first-child { transform: translateX(calc(-1 * var(--r))); }
  .sa-slider-belgi span:last-child { transform: translateX(calc(-100% + var(--r))); }
  .sa-maosh.ochiq .sa-slider-belgi { margin-top: 18px; }
  .q-btn.sa-maosh-btn { align-self: flex-end; min-height: 44px; margin-top: auto; padding: 11px 26px; }
  .sa-maosh-hukm { display: flex; flex-direction: column; gap: 4px; margin-top: auto; padding: 12px 14px; border-radius: 12px; background: ${SARIQ.fon}; color: ${SARIQ.rang}; font-size: 14px; font-weight: 600; line-height: 1.45; }
  .sa-maosh-hukm b { font-size: 15px; font-weight: 800; }
  .sa-maosh-hukm.ok { background: ${t.okFon}; color: ${t.ok}; }
  .sa-mj { gap: 0; }
  .sa-mj-bosh { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding-bottom: 10px; }
  .sa-mj-bosh b { font-size: 16px; font-weight: 800; }
  .sa-mj-manba { padding: 4px 10px; border-radius: 999px; background: ${t.bg}; border: 1px solid ${t.line}; font-size: 12px; font-weight: 700; color: ${t.ink2}; }
  .sa-mj-q { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 12px; align-items: center; padding: 11px 0; border-top: 1px solid ${t.line}; }
  .sa-mj-sar { padding: 6px 0; font-size: 11.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-mj-sar span:not(:first-child) { min-width: 118px; text-align: right; }
  .sa-mj-d { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .sa-mj-d b { font-size: 15px; font-weight: 800; }
  .sa-mj-d small { font-size: 12.5px; font-weight: 600; line-height: 1.4; color: ${t.ink2}; }
  .sa-mj-v { min-width: 118px; padding: 5px 8px; border-radius: 9px; text-align: right; font-size: 14.5px; font-weight: 800; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .sa-mj-v i { display: none; }
  .sa-mj-v.urgu { background: ${t.okFon}; color: ${t.ok}; box-shadow: inset 0 0 0 1.5px ${t.ok}; }
  .sa-mj.yopiq .sa-mj-v { color: #B8B2A8; letter-spacing: 0.08em; }
  .sa-mj-yopiq-t { margin-top: 10px !important; padding: 10px 12px; border-radius: 10px; background: ${t.bg}; font-size: 13.5px; font-weight: 700; color: ${t.ink2}; text-align: center; }

  /* === SinfDoskasi: podium 2-1-3 === */
  .sa-doska-ochar { display: inline-flex; align-items: center; gap: 12px; min-height: 52px; padding: 8px 18px 8px 10px; border-radius: 16px; border: 1.5px solid ${OLTIN.chet}; background: linear-gradient(180deg, #FFFBEF, ${OLTIN.och}); color: ${t.ink}; font: inherit; cursor: pointer; text-align: left; box-shadow: 0 8px 18px -12px rgba(176, 120, 0, 0.6); transition: transform 0.15s ease, box-shadow 0.15s ease; }
  .sa-doska-ochar:hover { transform: translateY(-1px); box-shadow: 0 12px 22px -12px rgba(176, 120, 0, 0.7); }
  .sa-doska-ochar:focus-visible { outline: 3px solid ${t.accent}; outline-offset: 2px; }
  .sa-doska-ochar-i { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: ${OLTIN.toq}; color: #FFFFFF; flex-shrink: 0; }
  .sa-doska-ochar-i .sa-ikon { width: 19px; height: 19px; }
  .sa-doska-ochar-m { display: flex; flex-direction: column; line-height: 1.25; }
  .sa-doska-ochar-m b { font-size: 15px; }
  .sa-doska-ochar-m small { font-size: 12.5px; color: ${t.ink2}; }
  .sa-ue { margin: 0 0 12px; border-radius: 14px; border: 1px solid #C9D6F5; background: #EEF3FF; color: #1C2B55; font-family: ${shrift}; }
  .sa-ue * { box-sizing: border-box; }
  .sa-ue-bosh { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-align: left; }
  .sa-ue-bosh .sa-ikon { width: 17px; height: 17px; color: #3B5BDB; }
  .sa-ue-bosh b { font-size: 12.5px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #3B5BDB; }
  .sa-ue-vaqt { font: 700 12px ${mono}; padding: 2px 8px; border-radius: 8px; background: #FFFFFF; color: #1C2B55; }
  .sa-ue-och { margin-left: auto; font-size: 12px; font-weight: 700; opacity: 0.7; }
  .sa-ue-ich { display: flex; flex-direction: column; gap: 4px; padding: 0 12px 10px 37px; }
  .sa-ue-ich p { margin: 0; font-size: 14px; line-height: 1.45; }
  .sa-ue-ich b { color: #3B5BDB; }
  .sa-doska-oyna, .sa-doska-oyna * { box-sizing: border-box; }
  .sa-doska-oyna { font-family: ${shrift}; color: ${t.ink}; }
  .sa-doska-oyna { position: fixed; inset: 0; z-index: 80; display: grid; place-items: center; padding: 18px; background: rgba(23, 22, 20, 0.55); animation: sa-fon 0.2s ease; }
  .sa-doska-oyna-ich { position: relative; width: min(820px, 100%); max-height: calc(100dvh - 36px); overflow: auto; border-radius: 22px; background: ${t.bg}; padding: 22px; box-shadow: 0 30px 70px -20px rgba(0, 0, 0, 0.5); }
  .sa-doska-oyna-ich .sa-oyna-yop { position: absolute; top: 12px; right: 12px; z-index: 2; width: 42px; height: 42px; border-radius: 50%; background: ${t.paper}; color: ${t.ink}; border: 1px solid ${t.line}; }
  .sa-doska-oyna-ich .sa-oyna-yop:hover { background: ${t.bg}; }
  .sa-doska-oyna-ich .sa-oyna-yop:focus-visible { outline-color: ${t.accent}; }
  .sa-doska { display: flex; flex-direction: column; gap: 12px; }
  .sa-doska-taxta { position: relative; padding: 14px 18px 0; border-radius: 20px; border: 1px solid ${t.line}; background: radial-gradient(60% 85% at 50% 0%, #FFF0E8 0%, ${t.paper} 72%); box-shadow: ${soya2}; overflow: hidden; }
  .sa-doska-nom { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-doska-nom .sa-ikon { width: 18px; height: 18px; color: ${t.accent}; }
  .sa-podium { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: end; gap: 12px; max-width: 660px; margin: 0 auto; padding-top: 6px; }
  .sa-podium-bosh { position: absolute; z-index: 1; top: 34px; left: 50%; display: inline-flex; align-items: center; gap: 9px; max-width: calc(100% - 8px); padding: 10px 16px; border: 1.5px dashed #D9D1C2; border-radius: 999px; background: rgba(255, 255, 255, 0.9); font-size: 15px; font-weight: 700; color: ${t.ink2}; transform: translateX(-50%); white-space: nowrap; }
  .sa-podium-bosh .sa-ikon { width: 18px; height: 18px; color: ${t.accent}; }
  .sa-pod { display: flex; flex-direction: column; align-items: center; gap: 10px; min-width: 0; }
  .sa-pod.o2 { order: -1; }
  .sa-pod-kim { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px; width: 100%; min-height: 122px; }
  .sa-podium.bosh .sa-pod-kim { visibility: hidden; }
  .sa-pod-avatar { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; color: #FFFFFF; font-size: 24px; font-weight: 800; box-shadow: 0 0 0 3px #FFFFFF, 0 8px 16px -8px rgba(0, 0, 0, 0.5); }
  .sa-pod.o1 .sa-pod-avatar { width: 64px; height: 64px; font-size: 27px; background: linear-gradient(160deg, #FFD95C, #E8A400); }
  .sa-pod.o2 .sa-pod-avatar { background: linear-gradient(160deg, #D7DCE3, #9AA3B1); }
  .sa-pod.o3 .sa-pod-avatar { background: linear-gradient(160deg, #EFB685, #BF7740); }
  .sa-pod-avatar.bosh { background: transparent !important; border: 2px dashed #D6D0C4; box-shadow: none; }
  .sa-pod-ism { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 17px; font-weight: 800; }
  .sa-pod.o1 .sa-pod-ism { font-size: 19px; }
  .sa-pod-natija { padding: 3px 11px; border-radius: 999px; background: ${t.ink}; color: #FFFFFF; font-size: 13.5px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .sa-pod-ustun { position: relative; display: flex; justify-content: center; width: 100%; padding-top: 12px; border-radius: 12px 12px 0 0; overflow: hidden; }
  .sa-pod-ustun::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 10px; background: rgba(255, 255, 255, 0.4); }
  .sa-pod.o1 .sa-pod-ustun { height: 128px; background: linear-gradient(180deg, #FFD24D 0%, #F2B705 55%, #D89A00 100%); }
  .sa-pod.o2 .sa-pod-ustun { height: 96px; background: linear-gradient(180deg, #E9EDF2 0%, #C3CAD4 55%, #A6AEBB 100%); }
  .sa-pod.o3 .sa-pod-ustun { height: 70px; background: linear-gradient(180deg, #F2C29A 0%, #DA9158 55%, #BD7339 100%); }
  .sa-pod-orin { font-size: 38px; font-weight: 800; line-height: 1; color: #FFFFFF; text-shadow: 0 2px 0 rgba(0, 0, 0, 0.16); }
  .sa-pod.o3 .sa-pod-orin { font-size: 32px; }
  .sa-pod-inp { width: 100%; max-width: 190px; min-height: 42px; padding: 8px 10px; border: 1.5px solid ${t.line}; border-radius: 11px; background: #FFFFFF; color: ${t.ink}; font: 700 15px ${shrift}; text-align: center; outline: none; transition: border-color 0.15s; }
  .sa-pod-inp.kichik { min-height: 40px; font-size: 14px; }
  .sa-pod-inp:focus { border-color: ${t.accent}; box-shadow: 0 0 0 3px rgba(255, 79, 40, 0.15); }
  .sa-pod-inp::placeholder { color: #A9A39A; font-weight: 600; }
  .sa-doska-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 14px; flex-wrap: wrap; }
  .sa-doska-sovga { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; }
  .sa-doska-sovga-i { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: ${OLTIN.och}; border: 1px solid ${OLTIN.chet}; color: ${OLTIN.toq}; }
  .sa-doska-tugma { display: flex; gap: 8px; margin-left: auto; }
  .sa-doska-tugma .q-btn { min-height: 42px; }

  /* === QR karta === */
  .sa-qr { display: block; width: 100%; height: auto; background: #FFFFFF; }
  .sa-qrk { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 24px; padding: 20px 22px; border-radius: 20px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
  .sa-qrk-qr { position: relative; width: 220px; padding: 14px; border-radius: 16px; background: #FFFFFF; box-shadow: 0 0 0 1px ${t.line}, 0 16px 32px -20px rgba(${sb}, 0.7); }
  .sa-qrk-qr.orta { width: 250px; }
  .sa-qrk-qr.katta { width: 290px; }
  .sa-qrk-qr.yoq { display: grid; place-items: center; aspect-ratio: 1; background: ${SARIQ.fon}; }
  .sa-qrk-yoq { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px; color: ${SARIQ.rang}; font-size: 14px; font-weight: 700; line-height: 1.45; text-align: center; }
  .sa-qrk-yoq .sa-ikon { width: 30px; height: 30px; }
  .sa-qrk-burchak i { position: absolute; width: 22px; height: 22px; border: 3.5px solid ${t.accent}; }
  .sa-qrk-burchak i:nth-child(1) { top: 4px; left: 4px; border-right: 0; border-bottom: 0; border-radius: 8px 0 0 0; }
  .sa-qrk-burchak i:nth-child(2) { top: 4px; right: 4px; border-left: 0; border-bottom: 0; border-radius: 0 8px 0 0; }
  .sa-qrk-burchak i:nth-child(3) { bottom: 4px; left: 4px; border-right: 0; border-top: 0; border-radius: 0 0 0 8px; }
  .sa-qrk-burchak i:nth-child(4) { bottom: 4px; right: 4px; border-left: 0; border-top: 0; border-radius: 0 0 8px 0; }
  .sa-qrk-ong { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
  .sa-qrk-sar { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 800; }
  .sa-qrk-sar-i { display: grid; place-items: center; width: 38px; height: 38px; flex-shrink: 0; border-radius: 11px; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-qrk-qadam { display: flex; flex-direction: column; gap: 6px; padding-left: 22px !important; font-size: 14.5px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-qrk-havola { display: block; padding: 10px 12px; border-radius: 10px; background: ${t.bg}; border: 1px solid ${t.line}; font: 600 12.5px/1.5 ${mono}; color: ${t.ink}; overflow-wrap: anywhere; word-break: break-all; }
  .sa-qrk-tugma { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
  .sa-qrk-tugma .q-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 42px; }
  .sa-qrk-tugma .q-btn .sa-ikon { width: 17px; height: 17px; }
  .sa-qrk-och { display: inline-flex; align-items: center; gap: 7px; min-height: 42px; padding: 10px 14px; border-radius: 11px; color: ${t.accent}; font-size: 14px; font-weight: 700; text-decoration: none; }
  .sa-qrk-och:hover { background: ${t.accentSoft}; }
  .sa-qrk-och .sa-ikon { width: 16px; height: 16px; }
  .sa-qrk-ogoh { padding: 10px 12px; border-radius: 10px; background: ${SARIQ.fon}; color: ${SARIQ.rang}; font-size: 13.5px; font-weight: 700; line-height: 1.45; }
  .sa-qrk-izoh { font-size: 13.5px; font-weight: 600; color: ${t.ink2}; line-height: 1.45; }

  /* === SinovYakun === */
  .sa-yakun { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; align-items: start; }
  .sa-yakun-ustun { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  .sa-yakun-yorliq { font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: ${t.ink2}; }
  .sa-yakun-karta { display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; border-radius: 18px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
  .sa-yakun-royxat { display: flex; flex-direction: column; gap: 10px; padding: 0; list-style: none; }
  .sa-yakun-royxat li { display: flex; align-items: flex-start; gap: 11px; font-size: 15.5px; font-weight: 700; line-height: 1.4; }
  .sa-yakun-chek { display: grid; place-items: center; width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: ${t.ok}; color: #FFFFFF; }
  .sa-yakun-chek .sa-ikon { width: 15px; height: 15px; stroke-width: 3; }
  .sa-yakun-coin { display: flex; flex-direction: column; gap: 10px; padding: 16px 18px; border-radius: 18px; background: linear-gradient(135deg, #FFF8E2 0%, #FFEFC4 100%); border: 1px solid ${OLTIN.chet}; }
  .sa-yakun-coin p { font-size: 14.5px; font-weight: 600; line-height: 1.5; color: ${OLTIN.matn}; }
  .sa-yakun-coin p b { display: block; font-size: 17px; font-weight: 800; color: #3F2B00; }
  .sa-yakun-tangalar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 32px; }
  .sa-yakun-tangalar .sa-tanga { width: 30px; height: 30px; }
  .sa-yakun-tangalar .sa-tanga:nth-child(2) { animation-delay: 0.06s; } .sa-yakun-tangalar .sa-tanga:nth-child(3) { animation-delay: 0.12s; } .sa-yakun-tangalar .sa-tanga:nth-child(4) { animation-delay: 0.18s; }
  .sa-yakun-tangalar .sa-tanga:nth-child(5) { animation-delay: 0.24s; } .sa-yakun-tangalar .sa-tanga:nth-child(6) { animation-delay: 0.3s; } .sa-yakun-tangalar .sa-tanga:nth-child(n+7) { animation-delay: 0.36s; }
  .sa-yakun-tangalar em { margin-left: 6px; font-size: 15px; font-weight: 800; font-style: normal; color: ${OLTIN.matn}; }
  .sa-yakun-tanga-bosh { width: 30px; height: 30px; border-radius: 50%; border: 2px dashed ${OLTIN.chet}; }
  .sa-yakun-dars { display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 12px; padding: 14px 16px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
  .sa-yakun-dars-i { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 13px; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-yakun-dars-i .sa-ikon { width: 24px; height: 24px; }
  .sa-yakun-dars div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .sa-yakun-dars small { font-size: 11.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${t.accent}; }
  .sa-yakun-dars b { font-size: 15.5px; font-weight: 800; }
  .sa-yakun-dars p { font-size: 13.5px; font-weight: 600; line-height: 1.45; color: ${t.ink2}; }
  .sa-yakun-cta, .sa-yakun-ota { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-radius: 16px; font-size: 16px; font-weight: 800; line-height: 1.35; }
  .sa-yakun-cta { background: ${t.accent}; color: #FFFFFF; box-shadow: 0 16px 30px -18px rgba(255, 79, 40, 0.95); }
  .sa-yakun-cta-i { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.22); }
  .sa-yakun-ota { background: ${t.paper}; border: 1.5px solid ${t.accent}; color: ${t.ink}; }
  .sa-yakun-ota-i { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border-radius: 50%; background: ${t.accentSoft}; color: ${t.accent}; }

  /* === Telefon va tor ekran (≤ 760 px): bir ustun === */
  @media (max-width: 760px) {
    .sa-yorliqlar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .sa-yorliq { min-height: 56px; padding: 8px 10px; gap: 8px; }
    .sa-yorliq-ikon { width: 32px; height: 32px; }
    .sa-yorliq-t b { font-size: 13px; }
    .sa-ustoz { grid-template-columns: minmax(0, 1fr); }
    .sa-ustoz-sahna { display: none; }
    .sa-ustoz-btn-holat { display: inline-flex; }
    .sa-ustoz-btn { min-height: 58px; }
    .sa-dars-yol { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .sa-dars-yol::before { top: 30px; bottom: 30px; left: 29px; right: auto; border-top: 0; border-left: 2.5px dashed #D9D2C4; }
    .sa-dars-q { flex-direction: row; align-items: center; gap: 12px; text-align: left; }
    .sa-dars-ikon { width: 60px; height: 60px; flex-shrink: 0; border-radius: 18px; }
    .sa-dars-ikon .sa-ikon { width: 26px; height: 26px; }
    .sa-dars-t { min-height: 0; padding: 12px 14px; font-size: 15px; }
    .sa-dars-hafta { align-self: stretch; justify-content: flex-start; border-radius: 16px; }
    .sa-vitrina { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .sa-sovga { padding: 8px 8px 10px; }
    .sa-sovga-nom { font-size: 13.5px; }
    .sa-dokon-yuqori { display: contents; }
    .sa-dokon-past { order: 1; }
    .sa-dokon-hamyon { order: 2; }
    .sa-dokon-hamyon { flex-direction: row; justify-content: flex-start; gap: 12px; padding: 10px 14px; text-align: left; }
    .sa-dokon-coin { width: 64px; flex-shrink: 0; }
    .sa-dokon-past { padding: 12px 14px; }
    .sa-tadbir-ich { grid-template-columns: minmax(0, 1fr); }
    .sa-sahna-rasm { height: auto; aspect-ratio: 16 / 10; }
    .sa-sahna-o { top: 50%; }
    .sa-sahna { order: -1; }
    .sa-turlar { flex-direction: row; overflow-x: auto; padding-bottom: 4px; }
    .sa-turlar li { flex: 0 0 auto; }
    .sa-tur { width: auto; padding: 7px 10px; }
    .sa-tur-m small, .sa-tur-son { display: none; }
    .sa-foto-lupa { display: none; }
    .sa-oyna { padding: 64px 12px 100px; }
    .sa-oyna-rasm { width: min(calc(var(--w) * 2px), calc(100vw - 24px), calc((100vh - 240px) * var(--w) / var(--h))); }
    .sa-oyna-o { top: auto; bottom: 22px; margin-top: 0; }
    .sa-oyna-o.chap { left: calc(50% - 64px); }
    .sa-oyna-o.ong { right: calc(50% - 64px); }
    .sa-yol-xarita, .sa-yol-izoh { display: none; }
    .sa-yol-royxat { display: flex; flex-direction: column; gap: 4px; }
    .sa-yol-royxat::before { content: ''; position: absolute; left: 10px; top: 20px; bottom: 20px; width: 24px; border-radius: 12px; background: repeating-linear-gradient(180deg, rgba(255, 255, 255, 0.85) 0 9px, transparent 9px 20px) center / 2.4px 100% no-repeat, ${ASFALT}; box-shadow: 0 0 0 5px #E4DDD0; }
    .sa-yr { position: relative; }
    .sa-yb { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 6px 8px 6px 1px; border: 0; border-radius: 14px; background: none; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; }
    .sa-yb:focus-visible { outline: 2px solid ${t.accent}; outline-offset: 2px; }
    .sa-yb .sa-bekat-n { z-index: 1; }
    .sa-yr.on .sa-yb .sa-bekat-n { background: ${t.accent}; border-color: #FFFFFF; color: #FFFFFF; box-shadow: 0 0 0 4px rgba(255, 79, 40, 0.28); }
    .sa-yb-t { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 0; min-width: 0; }
    .sa-yb-t b { font-size: 16px; font-weight: 800; }
    .sa-yr.on .sa-yb-t b { color: ${t.accent}; }
    .sa-yb-siz { display: inline-flex; align-items: center; gap: 4px; flex-basis: 100%; margin-top: 3px; font-size: 12px; font-weight: 800; font-style: normal; color: ${t.accent}; }
    .sa-yb-siz .sa-ikon { width: 14px; height: 14px; }
    .sa-yb-izoh { display: flex; flex-direction: column; gap: 8px; margin: 0 0 8px 56px; padding: 12px 14px; border-radius: 14px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya2}; }
    .sa-yb-izoh p { font-size: 14.5px; }
    .sa-yol-raqam { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .sa-yol-r { padding: 9px 12px; }
    .sa-yol-r b { font-size: 21px; }
    .sa-maosh { grid-template-columns: minmax(0, 1fr); }
    .sa-maosh-chap, .sa-mj { padding: 16px; }
    .sa-maosh-qiymat b { font-size: 40px; }
    .sa-mj-sar { display: none; }
    .sa-mj-q { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }
    .sa-mj-d { grid-column: 1 / -1; }
    .sa-mj-v { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 1px; padding: 7px 10px; background: ${t.bg}; text-align: left; }
    .sa-mj-v i { display: block; font-size: 11px; font-weight: 700; font-style: normal; color: ${t.ink2}; }
    .sa-podium { gap: 8px; }
    .sa-podium-bosh { top: 26px; white-space: normal; width: calc(100% - 8px); justify-content: center; text-align: center; border-radius: 16px; font-size: 14px; }
    .sa-pod-kim { min-height: 112px; }
    .sa-pod-avatar { width: 46px; height: 46px; font-size: 20px; }
    .sa-pod.o1 .sa-pod-avatar { width: 52px; height: 52px; font-size: 22px; }
    .sa-pod-ism, .sa-pod.o1 .sa-pod-ism { font-size: 14.5px; }
    .sa-pod-natija { font-size: 12.5px; padding: 2px 8px; }
    .sa-pod.o1 .sa-pod-ustun { height: 104px; }
    .sa-pod.o2 .sa-pod-ustun { height: 78px; }
    .sa-pod.o3 .sa-pod-ustun { height: 58px; }
    .sa-pod-orin { font-size: 30px; }
    .sa-pod.o3 .sa-pod-orin { font-size: 26px; }
    .sa-pod-inp { font-size: 14px; padding: 8px 6px; }
    .sa-doska-sovga { font-size: 14px; }
    .sa-doska-tugma { width: 100%; justify-content: flex-end; }
    .sa-qrk { grid-template-columns: minmax(0, 1fr); justify-items: center; padding: 16px; gap: 16px; }
    .sa-qrk-qr, .sa-qrk-qr.orta, .sa-qrk-qr.katta { width: min(280px, 100%); }
    .sa-qrk-ong { width: 100%; }
    .sa-yakun { grid-template-columns: minmax(0, 1fr); }
  }
  @media (prefers-reduced-motion: reduce) { .sa-sahna-rasm img, .sa-sahna-bar i.yur::after { animation: none !important; } }
  @media (prefers-reduced-motion: reduce) {
    .sa-kir, .sa-hamyon-n.bump, .sa-tolqin i, .sa-yol-siz, .sa-bekat.joriy .sa-bekat-n::after, .sa-oyna, .sa-sovga-belgi, .sa-slider-oraliq { animation: none !important; }
    .sa-hamyon-tush { display: none; }
    .sa-sovga, .sa-foto img, .sa-foto-lupa, .sa-bekat-n, .sa-ustoz-btn, .sa-yorliq, .sa-yorliq-ikon { transition: none !important; }
    .sa-sovga:hover, .sa-ustoz-btn:hover { transform: none; }
    .sa-foto:hover img { transform: scale(1.09); }
  }
  `;
};

// src/sinov/saytQolip.js
var tx = (v, til = "uz") => v && typeof v === "object" ? v[til] ?? v.uz ?? "" : v ?? "";
var mavzuNom = (M, til = "uz") => til === "ru" && M.nomRu || M.nom;
var MAVZULAR = [
  {
    id: "football",
    karta: { uz: "Futbol jamoasi", ru: "Футбольная команда" },
    qator: { uz: "maktab jamoasi uchun", ru: "для школьной команды" },
    nom: "Chilonzor Lions",
    nomRu: "Chilonzor Lions",
    tavsif: { uz: "maktab futbol jamoasi", ru: "школьной футбольной команды" },
    kim: [
      { t: { uz: "jamoaga qo'shilmoqchi bo'lgan maktabdoshlar", ru: "одноклассники, которые хотят в команду" }, gap: { uz: "Jamoamizga yangi o'yinchilar kerak!", ru: "Нашей команде нужны новые игроки!" }, qisqa: { uz: "maktabdoshlar", ru: "одноклассников" } },
      { t: { uz: "o'yinlarimizni kuzatadigan muxlislar", ru: "фанаты, которые следят за нашими играми" }, gap: { uz: "O'yinlarimiz jadvali va natijalari shu yerda.", ru: "Расписание и результаты наших игр — здесь." }, qisqa: { uz: "muxlislar", ru: "фанатов" } },
      { t: { uz: "biz bilan o'ynamoqchi bo'lgan jamoalar", ru: "команды, которые хотят сыграть с нами" }, gap: { uz: "O'rtoqlik o'yiniga chaqiring — biz tayyormiz!", ru: "Зовите на товарищеский матч — мы готовы!" }, qisqa: { uz: "jamoalar", ru: "команд" } }
    ],
    stat: [["14", { uz: "o'yinchi", ru: "игроков" }], ["9", { uz: "g'alaba", ru: "побед" }], ["2", { uz: "kubok", ru: "кубка" }]],
    raqamlar: { uz: "o'yinchilar, g'alabalar va kuboklar soni", ru: "число игроков, побед и кубков" },
    qosh: [{ uz: "Qanday qo'shilish mumkin?", ru: "Как вступить?" }, { uz: "Har shanba 10:00 da maktab stadioniga keling.", ru: "Приходите на школьный стадион каждую субботу в 10:00." }],
    tugma: { uz: "Jamoaga qo'shilish", ru: "Вступить в команду" },
    rasm: ["ball", "cup", "goal", "shirt", "whistle", "boots"],
    rang: "seagreen"
  },
  {
    id: "games",
    karta: { uz: "O'yin klubi", ru: "Игровой клуб" },
    qator: { uz: "sevimli o'yin muxlislari uchun", ru: "для фанатов любимой игры" },
    nom: "Piksel klubi",
    nomRu: "Клуб «Пиксель»",
    tavsif: { uz: "sevimli o'yinlar klubi", ru: "клуба любимых игр" },
    kim: [
      { t: { uz: "bir xil o'yinni yaxshi ko'radigan sinfdoshlar", ru: "одноклассники, которые любят одну и ту же игру" }, gap: { uz: "Har juma darsdan keyin birga o'ynaymiz.", ru: "Играем вместе каждую пятницу после уроков." }, qisqa: { uz: "sinfdoshlar", ru: "одноклассников" } },
      { t: { uz: "turnirga tayyorlanayotgan o'yinchilar", ru: "игроки, которые готовятся к турниру" }, gap: { uz: "Har oy kichik turnir: jamoa tuzing!", ru: "Каждый месяц мини-турнир: собирайте команду!" }, qisqa: { uz: "o'yinchilar", ru: "игроков" } },
      { t: { uz: "o'yinni endi boshlayotganlar", ru: "те, кто только начинает играть" }, gap: { uz: "Yangi boshlovchilarga birinchi qadamni ko'rsatamiz.", ru: "Покажем новичкам первый шаг." }, qisqa: { uz: "yangi boshlovchilar", ru: "новичков" } }
    ],
    stat: [["25", { uz: "a'zo", ru: "участников" }], ["6", { uz: "turnir", ru: "турниров" }], ["3", { uz: "jamoa", ru: "команды" }]],
    raqamlar: { uz: "a'zolar, turnirlar va jamoalar soni", ru: "число участников, турниров и команд" },
    qosh: [{ uz: "Klubga qanday kirish mumkin?", ru: "Как попасть в клуб?" }, { uz: "Har juma darsdan keyin informatika xonasiga keling.", ru: "Приходите в кабинет информатики каждую пятницу после уроков." }],
    tugma: { uz: "Klubga qo'shilish", ru: "Вступить в клуб" },
    rasm: ["gamepad", "knight", "dice", "crown", "star", "cube"],
    rang: "blueviolet"
  },
  {
    id: "bakery",
    karta: { uz: "Kichik biznes", ru: "Малый бизнес" },
    qator: { uz: "uy pishiriqlari", ru: "домашняя выпечка" },
    nom: "Asal kulcha",
    nomRu: "Медовая кульча",
    tavsif: { uz: "uy pishiriqlari sotadigan kichik biznes", ru: "малого бизнеса домашней выпечки" },
    kim: [
      { t: { uz: "mahalladagi oilalar", ru: "семьи из нашей махалли" }, gap: { uz: "Bayram dasturxoni uchun uy pishiriqlari.", ru: "Домашняя выпечка к праздничному столу." }, qisqa: { uz: "oilalar", ru: "семей" } },
      { t: { uz: "tug'ilgan kunga tort izlayotganlar", ru: "те, кто ищет торт на день рождения" }, gap: { uz: "Tug'ilgan kun tortini oldindan buyurtma qiling.", ru: "Закажите торт на день рождения заранее." }, qisqa: { uz: "tort izlayotganlar", ru: "ищущих торт" } },
      { t: { uz: "choyga shirinlik olmoqchi bo'lganlar", ru: "те, кто хочет сладкого к чаю" }, gap: { uz: "Choyga yangi pechenye va kulchalar — har kuni.", ru: "Свежее печенье и кульчи к чаю — каждый день." }, qisqa: { uz: "choy ichuvchilar", ru: "любителей чая" } }
    ],
    stat: [["12", { uz: "xil pishiriq", ru: "видов выпечки" }], ["1", { uz: "kunda tayyor", ru: "день на заказ" }], ["50+", { uz: "buyurtma", ru: "заказов" }]],
    raqamlar: { uz: "pishiriq turlari, tayyorlash muddati va buyurtmalar soni", ru: "виды выпечки, срок приготовления и число заказов" },
    qosh: [{ uz: "Qanday buyurtma berish mumkin?", ru: "Как сделать заказ?" }, { uz: "Buyurtmani bir kun oldin bering — ertasiga tayyor.", ru: "Закажите за день — на следующий день будет готово." }],
    tugma: { uz: "Buyurtma berish", ru: "Сделать заказ" },
    rasm: ["cake", "cookie", "cupcake", "bread", "teapot", "basket"],
    rang: "chocolate"
  },
  {
    id: "band",
    karta: { uz: "Musiqa guruhi", ru: "Музыкальная группа" },
    qator: { uz: "guruh va uning qo'shiqlari", ru: "группа и её песни" },
    nom: "Metro sadosi",
    nomRu: "Эхо метро",
    tavsif: { uz: "maktab musiqa guruhi", ru: "школьной музыкальной группы" },
    kim: [
      { t: { uz: "maktab konsertiga keladiganlar", ru: "те, кто придёт на школьный концерт" }, gap: { uz: "Maktab konsertida yangi qo'shiqlarimizni ijro etamiz!", ru: "На школьном концерте сыграем новые песни!" }, qisqa: { uz: "konsertga keladiganlar", ru: "зрителей концерта" } },
      { t: { uz: "guruhga qo'shilmoqchi bo'lgan musiqachilar", ru: "музыканты, которые хотят в группу" }, gap: { uz: "Guruhimizga barabanchi va gitarachi kerak!", ru: "Нашей группе нужны барабанщик и гитарист!" }, qisqa: { uz: "musiqachilar", ru: "музыкантов" } },
      { t: { uz: "qo'shiqlarimizni tinglaydigan do'stlar", ru: "друзья, которые слушают наши песни" }, gap: { uz: "Yangi qo'shiqlarimizni birinchi bo'lib tinglang.", ru: "Слушайте наши новые песни первыми." }, qisqa: { uz: "do'stlar", ru: "друзей" } }
    ],
    stat: [["4", { uz: "a'zo", ru: "участника" }], ["8", { uz: "qo'shiq", ru: "песен" }], ["3", { uz: "konsert", ru: "концерта" }]],
    raqamlar: { uz: "a'zolar, qo'shiqlar va konsertlar soni", ru: "число участников, песен и концертов" },
    qosh: [{ uz: "Qanday qo'shilish mumkin?", ru: "Как вступить?" }, { uz: "Har chorshanba musiqa xonasida mashq qilamiz.", ru: "Репетируем каждую среду в кабинете музыки." }],
    tugma: { uz: "Guruhga qo'shilish", ru: "Вступить в группу" },
    rasm: ["guitar", "drum", "mic", "note", "headphones", "dutar"],
    rang: "crimson"
  },
  {
    id: "myclass",
    karta: { uz: "Sinfimiz", ru: "Наш класс" },
    qator: { uz: "sinf hayoti va yutuqlari", ru: "жизнь и успехи класса" },
    nom: "7-B sinf",
    nomRu: "7 «Б» класс",
    tavsif: { uz: "maktabdagi sinfimiz", ru: "нашего школьного класса" },
    kim: [
      { t: { uz: "sinfdoshlar va ustozlar", ru: "одноклассники и учителя" }, gap: { uz: "Sinfimiz yangiliklari, tadbirlari va yutuqlari.", ru: "Новости, мероприятия и успехи нашего класса." }, qisqa: { uz: "sinfdoshlar", ru: "одноклассников" } },
      { t: { uz: "ota-onalar" }, gap: { uz: "Sinfimiz hayoti: tadbirlar va yutuqlar.", ru: "Жизнь нашего класса: мероприятия и успехи." }, qisqa: { uz: "ota-onalar", ru: "родителей", ru: "родители" } },
      { t: { uz: "maktabga yangi kelgan o'quvchilar", ru: "новые ученики в школе" }, gap: { uz: "Yangi keldingizmi? Sinfimiz bilan tanishing!", ru: "Вы новенький? Познакомьтесь с нашим классом!" }, qisqa: { uz: "yangi o'quvchilar", ru: "новых учеников" } }
    ],
    stat: [["28", { uz: "o'quvchi", ru: "учеников" }], ["6", { uz: "to'garak", ru: "кружков" }], ["2", { uz: "kubok", ru: "кубка" }]],
    raqamlar: { uz: "o'quvchilar, to'garaklar va kuboklar soni", ru: "число учеников, кружков и кубков" },
    qosh: [{ uz: "Keyingi tadbir", ru: "Следующее мероприятие" }, { uz: "Juma kuni sinf soatida — bilimlar viktorinasi.", ru: "В пятницу на классном часе — викторина знаний." }],
    tugma: { uz: "Tadbirlarni ko'rish", ru: "Смотреть мероприятия" },
    rasm: ["school", "book", "pencil", "globe", "board", "backpack"],
    rang: "royalblue"
  }
];
var MAVZU = Object.fromEntries(MAVZULAR.map((m) => [m.id, m]));
var NAMUNA_MAVZU = "football";
var RANGLAR = [
  { kod: "seagreen", nom: { uz: "Yashil", ru: "Зелёный" }, hex: "#2E8B57" },
  { kod: "royalblue", nom: { uz: "Ko'k", ru: "Синий" }, hex: "#4169E1" },
  { kod: "crimson", nom: { uz: "Qizil", ru: "Красный" }, hex: "#DC143C" },
  { kod: "chocolate", nom: { uz: "Shokolad", ru: "Шоколадный" }, hex: "#D2691E" },
  { kod: "blueviolet", nom: { uz: "Binafsha", ru: "Фиолетовый" }, hex: "#8A2BE2" },
  { kod: "deeppink", nom: { uz: "Pushti", ru: "Розовый" }, hex: "#FF1493" }
];
var RANG = Object.fromEntries(RANGLAR.map((r) => [r.kod, r]));
var AI_RANG = "slategray";
var INK = "#1D2433";
var svg = (ichi, fon2 = "#FFFFFF") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="57" fill="${fon2}"/><circle cx="60" cy="60" r="57" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2"/>${ichi}</svg>`;
var soya = (cx4 = 60, cy = 96, rx = 26) => `<ellipse cx="${cx4}" cy="${cy}" rx="${rx}" ry="4.5" fill="${INK}" opacity=".12"/>`;
var yulduzNuqta = (cx4, cy, R, r, n = 5, burch = -90) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (burch + i * 180 / n) * Math.PI / 180, rr = i % 2 ? r : R;
  return `${(cx4 + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
}).join(" ");
var nuqtalar = (arr, r, fill) => arr.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
var kubik = () => {
  const O = [60, 60], s = 13;
  const ux = [Math.cos(Math.PI / 6) * s, Math.sin(Math.PI / 6) * s];
  const vx = [-Math.cos(Math.PI / 6) * s, Math.sin(Math.PI / 6) * s];
  const top = [O[0], O[1] - 3 * s];
  const rang = { tepa: ["#FFFFFF", "#FFD23F", "#FFFFFF", "#FFD23F", "#FFFFFF", "#FFFFFF", "#FFD23F", "#FFFFFF", "#FFD23F"], chap: ["#E63946", "#E63946", "#2F80ED", "#E63946", "#2F80ED", "#E63946", "#2F80ED", "#E63946", "#E63946"], ong: ["#27AE60", "#FF8C1A", "#27AE60", "#27AE60", "#27AE60", "#FF8C1A", "#FF8C1A", "#27AE60", "#27AE60"] };
  const p = (pt) => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  let out = "";
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const a = add(add(top, ux, i), vx, j), b = add(a, ux), c = add(b, vx), d = add(a, vx);
    out += `<polygon points="${p(a)} ${p(b)} ${p(c)} ${p(d)}" fill="${rang.tepa[i * 3 + j]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  const dn = [0, s];
  const chapBosh = add(add(top, vx, 3), [0, 0]);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const a = add(add(chapBosh, ux, j), dn, i), b = add(a, ux), c = add(b, dn), d = add(a, dn);
    out += `<polygon points="${p(a)} ${p(b)} ${p(c)} ${p(d)}" fill="${rang.chap[i * 3 + j]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  const ongBosh = add(add(top, vx, 3), ux, 3);
  const vUp = [-vx[0], -vx[1]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const a = add(add(ongBosh, vUp, j), dn, i), b = add(a, vUp), c = add(b, dn), d = add(a, dn);
    out += `<polygon points="${p(a)} ${p(b)} ${p(c)} ${p(d)}" fill="${rang.ong[i * 3 + j]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  return `<g transform="translate(0 4)">${out}</g>`;
};
var SVGLAR = {
  // ---------- futbol ----------
  ball: svg(`${soya(60, 96, 24)}<defs><clipPath id="b"><circle cx="60" cy="60" r="31"/></clipPath></defs><circle cx="60" cy="60" r="31" fill="#FFFFFF"/>
    <g clip-path="url(#b)" fill="${INK}"><polygon points="${yulduzNuqta(60, 60, 10, 10, 5).split(" ").filter((_, i) => i % 2 === 0).join(" ")}"/>
    ${[-90, -18, 54, 126, 198].map((a) => {
    const r = a * Math.PI / 180, cx4 = 60 + 33 * Math.cos(r), cy = 60 + 33 * Math.sin(r);
    return `<polygon points="${yulduzNuqta(cx4, cy, 11, 11, 5, a + 180).split(" ").filter((_, i) => i % 2 === 0).join(" ")}"/>`;
  }).join("")}</g>
    <g stroke="${INK}" stroke-width="2.2" stroke-linecap="round">${[-90, -18, 54, 126, 198].map((a) => {
    const r = a * Math.PI / 180;
    return `<line x1="${(60 + 10 * Math.cos(r)).toFixed(1)}" y1="${(60 + 10 * Math.sin(r)).toFixed(1)}" x2="${(60 + 22 * Math.cos(r)).toFixed(1)}" y2="${(60 + 22 * Math.sin(r)).toFixed(1)}"/>`;
  }).join("")}</g>
    <circle cx="60" cy="60" r="31" fill="none" stroke="${INK}" stroke-width="3"/><path d="M42 44 A24 24 0 0 1 56 36" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".9"/>`),
  cup: svg(`${soya(60, 97, 22)}<path d="M41 40 H31 C30 54 37 60 46 61 M79 40 H89 C90 54 83 60 74 61" fill="none" stroke="#B07A00" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M40 30 H80 V46 C80 62 71 72 60 72 C49 72 40 62 40 46 Z" fill="#F5B700" stroke="#9A6B00" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M47 36 C47 50 50 59 55 65" fill="none" stroke="#FFF4C2" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="${yulduzNuqta(63, 47, 8, 3.4)}" fill="#FFF4C2"/>
    <path d="M55 72 H65 L67 83 H53 Z" fill="#E0A400" stroke="#9A6B00" stroke-width="2"/><rect x="42" y="83" width="36" height="10" rx="3" fill="#5B3B1A"/><rect x="50" y="86" width="20" height="4" rx="1.5" fill="#D9B26A"/>`),
  goal: svg(`<g stroke="#B8C0CF" stroke-width="1.5">${[32, 40, 48, 56, 64, 72, 80, 88].map((x) => `<line x1="${x}" y1="42" x2="${x}" y2="80"/>`).join("")}${[48, 56, 64, 72].map((y) => `<line x1="26" y1="${y}" x2="94" y2="${y}"/>`).join("")}</g>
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
    <rect x="26" y="77" width="68" height="6" rx="3" fill="#3A4152"/>${[34, 46, 58, 70, 82].map((x) => `<rect x="${x - 3}" y="83" width="6" height="6" rx="1.5" fill="#9AA4B5"/>`).join("")}`),
  // ---------- o'yin klubi ----------
  gamepad: svg(`${soya(60, 96, 32)}<path d="M35 44 H85 C96 44 103 55 103 68 C103 81 97 89 89 89 C83 89 80 84 76 79 H44 C40 84 37 89 31 89 C23 89 17 81 17 68 C17 55 24 44 35 44 Z" fill="#3A4152" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M31 63 H41 V56 H47 V63 H54 V69 H47 V76 H41 V69 H31 Z" transform="translate(-3 0)" fill="#C9D1DC"/>
    ${[[80, 57, "#FFD23F"], [88, 65, "#E63946"], [72, 65, "#2F80ED"], [80, 73, "#27AE60"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`).join("")}
    <rect x="54" y="52" width="5" height="3" rx="1.5" fill="#8C96A6"/><rect x="62" y="52" width="5" height="3" rx="1.5" fill="#8C96A6"/>`),
  knight: svg(`${soya(62, 97, 26)}<path d="M44 88 H82 L79 78 C76 70 75 64 77 56 C80 45 75 33 62 29 L58 22 L53 31 C45 35 39 43 37 54 L35 62 C35 67 40 69 44 66 L51 60 C52 67 47 73 45 79 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M63 31 C72 36 77 46 74 58 C73 66 75 72 78 78" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="43" r="3" fill="${INK}"/><path d="M38 60 L42 59" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="38" y="86" width="50" height="9" rx="3.5" fill="${INK}"/>`),
  dice: svg(`${soya(60, 94, 30)}<g transform="rotate(12 78 56)"><rect x="60" y="36" width="36" height="36" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>${nuqtalar([[69, 45], [78, 54], [87, 63]], 3.6, "#E63946")}</g>
    <g transform="rotate(-12 44 66)"><rect x="24" y="46" width="40" height="40" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>${nuqtalar([[34, 56], [54, 56], [44, 66], [34, 76], [54, 76]], 3.8, INK)}</g>`),
  crown: svg(`${soya(60, 96, 28)}<path d="M28 80 L23 44 L42 60 L60 34 L78 60 L97 44 L92 80 Z" fill="#F5B700" stroke="#9A6B00" stroke-width="2.5" stroke-linejoin="round"/>
    ${nuqtalar([[23, 43], [60, 33], [97, 43]], 4.5, "#F5B700")}<rect x="27" y="79" width="66" height="11" rx="3.5" fill="#E0A400" stroke="#9A6B00" stroke-width="2.5"/>
    <circle cx="60" cy="66" r="6" fill="#E63946" stroke="#9A6B00" stroke-width="1.5"/><circle cx="41" cy="71" r="4.5" fill="#2F80ED" stroke="#9A6B00" stroke-width="1.5"/><circle cx="79" cy="71" r="4.5" fill="#27AE60" stroke="#9A6B00" stroke-width="1.5"/><path d="M33 52 L36 72" stroke="#FFF4C2" stroke-width="3" stroke-linecap="round"/>`),
  star: svg(`<polygon points="${yulduzNuqta(60, 62, 32, 13)}" fill="#FFD23F" stroke="#C98A00" stroke-width="3" stroke-linejoin="round"/><polygon points="${yulduzNuqta(56, 58, 9, 4)}" fill="#FFF4C2"/>
    <g stroke="#FFB000" stroke-width="3.5" stroke-linecap="round"><path d="M24 30 L30 36"/><path d="M96 30 L90 36"/><path d="M22 84 L29 80"/><path d="M98 84 L91 80"/></g>`),
  cube: svg(kubik()),
  // ---------- uy pishiriqlari ----------
  cake: svg(`<ellipse cx="60" cy="92" rx="38" ry="6" fill="#D9DEE7"/><rect x="27" y="62" width="66" height="28" rx="5" fill="#8B5A2B"/><path d="M27 66 C33 72 38 72 44 66 C50 72 55 72 60 66 C66 72 71 72 77 66 C82 72 88 72 93 66 V62 H27 Z" fill="#F48FB1"/>
    <rect x="38" y="44" width="44" height="21" rx="5" fill="#A0622D"/><path d="M38 48 C42 53 46 53 50 48 C54 53 58 53 62 48 C66 53 70 53 74 48 C77 53 80 53 82 48 V44 H38 Z" fill="#FFFFFF"/>
    ${[48, 60, 72].map((x, i) => `<rect x="${x - 2.5}" y="31" width="5" height="14" rx="1.5" fill="${["#2F80ED", "#FFD23F", "#27AE60"][i]}"/><path d="M${x} 21 C${x + 4} 26 ${x + 3} 30 ${x} 30 C${x - 3} 30 ${x - 4} 26 ${x} 21 Z" fill="#FF8C1A"/>`).join("")}
    <circle cx="36" cy="78" r="2.5" fill="#FFD23F"/><circle cx="52" cy="82" r="2.5" fill="#FFFFFF"/><circle cx="70" cy="78" r="2.5" fill="#FFD23F"/><circle cx="85" cy="82" r="2.5" fill="#FFFFFF"/>`),
  cookie: svg(`${soya(60, 95, 26)}<path d="M60 28 C78 28 92 42 92 60 C92 78 78 92 60 92 C42 92 28 78 28 60 C28 42 42 28 60 28 Z" fill="#E0A867" stroke="#A66B2E" stroke-width="3"/>
    ${[[47, 46, 5, 4], [69, 42, 4.5, 3.5], [74, 62, 5, 4], [52, 66, 5.5, 4], [62, 79, 4.5, 3.5], [40, 60, 4, 3], [80, 50, 3.5, 3]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5A3416" transform="rotate(${x * 7 % 50} ${x} ${y})"/>`).join("")}
    <path d="M40 40 C44 35 50 33 55 33" fill="none" stroke="#F6D3A3" stroke-width="3" stroke-linecap="round"/>`),
  cupcake: svg(`${soya(60, 97, 22)}<path d="M38 66 H82 L76 94 H44 Z" fill="#F7B6CC" stroke="#C96A8D" stroke-width="2.5" stroke-linejoin="round"/>${[47, 54, 61, 68, 75].map((x) => `<path d="M${x - 4} 67 L${x - 2} 93" stroke="#C96A8D" stroke-width="2"/>`).join("")}
    <ellipse cx="60" cy="64" rx="27" ry="9" fill="#FFF6F0" stroke="#E2CFC5" stroke-width="2"/><ellipse cx="60" cy="54" rx="21" ry="8.5" fill="#FFF6F0" stroke="#E2CFC5" stroke-width="2"/><ellipse cx="60" cy="45" rx="14" ry="7" fill="#FFF6F0" stroke="#E2CFC5" stroke-width="2"/>
    <path d="M62 30 C64 25 68 22 72 21" fill="none" stroke="#3F7D3A" stroke-width="2.5" stroke-linecap="round"/><circle cx="61" cy="35" r="7" fill="#E63946"/><circle cx="58.5" cy="32.5" r="2" fill="#FFFFFF" opacity=".8"/>`),
  bread: svg(`${soya(60, 96, 28)}<circle cx="60" cy="60" r="33" fill="#E9A84B" stroke="#B86E1F" stroke-width="5"/><circle cx="60" cy="60" r="16" fill="#F3C77A"/>
    ${Array.from({ length: 12 }, (_, i) => {
    const a = i * 30 * Math.PI / 180;
    return `<circle cx="${(60 + 24 * Math.cos(a)).toFixed(1)}" cy="${(60 + 24 * Math.sin(a)).toFixed(1)}" r="1.8" fill="#8A4B12"/>`;
  }).join("")}
    ${nuqtalar([[60, 52], [53, 60], [67, 60], [60, 68], [60, 60]], 1.8, "#8A4B12")}<path d="M36 46 C40 38 47 33 55 31" fill="none" stroke="#F8DBA4" stroke-width="3" stroke-linecap="round"/>`),
  teapot: svg(`${soya(56, 96, 34)}<path d="M78 60 C88 58 93 50 98 41 L103 44 C98 56 92 68 79 73 Z" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M28 58 C20 58 18 70 26 76" fill="none" stroke="#2D5BBA" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 56 C30 46 42 42 54 42 C66 42 80 46 80 56 V74 C80 84 70 88 55 88 C40 88 30 84 30 74 Z" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.5"/>
    <ellipse cx="55" cy="42" rx="16" ry="5" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.5"/><circle cx="55" cy="35" r="4" fill="#2D5BBA"/>
    ${[[44, 64], [60, 60], [66, 76], [48, 78]].map(([x, y]) => `<g fill="#2D5BBA"><circle cx="${x}" cy="${y}" r="3"/><circle cx="${x - 4}" cy="${y - 3}" r="2.2"/><circle cx="${x + 4}" cy="${y - 3}" r="2.2"/><circle cx="${x}" cy="${y + 4}" r="2.2"/></g>`).join("")}
    <path d="M82 80 H100 C100 88 96 92 91 92 C86 92 82 88 82 80 Z" fill="#FFFFFF" stroke="#2D5BBA" stroke-width="2.2"/><path d="M84 84 H98" stroke="#2D5BBA" stroke-width="2"/>`),
  basket: svg(`${soya(60, 96, 32)}<path d="M34 56 C34 30 86 30 86 56" fill="none" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>
    <path d="M40 54 C44 44 56 42 62 50 Z" fill="#E9A84B" stroke="#B86E1F" stroke-width="2"/><circle cx="72" cy="50" r="9" fill="#E0A867" stroke="#A66B2E" stroke-width="2"/><circle cx="70" cy="48" r="1.6" fill="#5A3416"/><circle cx="75" cy="52" r="1.6" fill="#5A3416"/>
    <path d="M24 56 H96 L88 92 H32 Z" fill="#C68A4E" stroke="#7A4A1D" stroke-width="2.5" stroke-linejoin="round"/>
    <g stroke="#8A5A2B" stroke-width="2.2">${[66, 76, 86].map((y) => `<path d="M${26 + (y - 56) * 0.22} ${y} H${94 - (y - 56) * 0.22}"/>`).join("")}${[38, 48, 58, 68, 78].map((x) => `<path d="M${x + 1} 57 L${x + 1 + (x - 60) * -0.05} 91"/>`).join("")}</g>
    <rect x="22" y="53" width="76" height="7" rx="3.5" fill="#A86E32" stroke="#7A4A1D" stroke-width="2"/>`),
  // ---------- musiqa guruhi ----------
  guitar: svg(`<g transform="rotate(35 60 60)"><rect x="56" y="10" width="8" height="52" rx="2" fill="#6B3E1E"/><rect x="53" y="6" width="14" height="12" rx="3" fill="#3A2412"/>
    ${[9, 13].map((y) => `<circle cx="51" cy="${y}" r="1.8" fill="#C9D1DC"/><circle cx="69" cy="${y}" r="1.8" fill="#C9D1DC"/>`).join("")}
    <path d="M60 52 C70 52 76 58 74 66 C80 70 84 78 82 88 C80 100 70 106 60 106 C50 106 40 100 38 88 C36 78 40 70 46 66 C44 58 50 52 60 52 Z" fill="#E8A13A" stroke="#8A4B12" stroke-width="2.5"/>
    <circle cx="60" cy="74" r="7.5" fill="#2B1A0E"/><rect x="52" y="92" width="16" height="4" rx="1.5" fill="#3A2412"/>
    ${[57.5, 59.2, 60.8, 62.5].map((x) => `<line x1="${x}" y1="12" x2="${x}" y2="94" stroke="#F1E6D0" stroke-width=".7"/>`).join("")}</g>`),
  drum: svg(`${soya(60, 96, 32)}<path d="M28 56 V82 C28 89 42 94 60 94 C78 94 92 89 92 82 V56" fill="#E63946" stroke="#9B1C25" stroke-width="2.5"/>
    <path d="M28 82 C28 89 42 94 60 94 C78 94 92 89 92 82" fill="none" stroke="#F5B700" stroke-width="4"/>
    <path d="M30 60 L40 86 L50 61 L60 88 L70 61 L80 86 L90 60" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="60" cy="56" rx="32" ry="10" fill="#F4F1EA" stroke="#F5B700" stroke-width="4"/>
    <path d="M34 24 L64 50" stroke="#8A5A2B" stroke-width="4.5" stroke-linecap="round"/><path d="M88 22 L58 50" stroke="#8A5A2B" stroke-width="4.5" stroke-linecap="round"/><circle cx="34" cy="24" r="4" fill="#E9C9A0"/><circle cx="88" cy="22" r="4" fill="#E9C9A0"/>`),
  mic: svg(`${soya(60, 97, 18)}<path d="M60 74 V90 M46 92 H74" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M44 54 C44 66 51 74 60 74 C69 74 76 66 76 54" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="50" y="46" width="20" height="22" rx="7" fill="#2B3240"/><circle cx="60" cy="37" r="17" fill="#C9D1DC" stroke="#5B6576" stroke-width="2.5"/>
    <g stroke="#7C8696" stroke-width="1.4">${[29, 35, 41, 47].map((y) => `<path d="M${45 + Math.abs(y - 37) * 0.3} ${y} H${75 - Math.abs(y - 37) * 0.3}"/>`).join("")}${[50, 56, 62, 68].map((x) => `<path d="M${x} 22 V52"/>`).join("")}</g>
    <circle cx="60" cy="37" r="17" fill="none" stroke="#5B6576" stroke-width="2.5"/><path d="M49 30 C51 25 55 22 60 21" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`),
  note: svg(`<path d="M46 34 L86 26 V40 L46 48 Z" fill="#1F3A8A"/><rect x="44" y="34" width="5" height="48" fill="#1F3A8A"/><rect x="83" y="26" width="5" height="48" fill="#1F3A8A"/>
    <ellipse cx="38" cy="84" rx="12" ry="9" transform="rotate(-20 38 84)" fill="#1F3A8A"/><ellipse cx="77" cy="76" rx="12" ry="9" transform="rotate(-20 77 76)" fill="#1F3A8A"/>
    <ellipse cx="34" cy="81" rx="4" ry="2" transform="rotate(-20 34 81)" fill="#FFFFFF" opacity=".55"/><ellipse cx="73" cy="73" rx="4" ry="2" transform="rotate(-20 73 73)" fill="#FFFFFF" opacity=".55"/>`),
  headphones: svg(`${soya(60, 96, 30)}<path d="M28 70 V60 C28 41 42 28 60 28 C78 28 92 41 92 60 V70" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <rect x="20" y="62" width="20" height="28" rx="9" fill="#E63946" stroke="${INK}" stroke-width="2.5"/><rect x="80" y="62" width="20" height="28" rx="9" fill="#E63946" stroke="${INK}" stroke-width="2.5"/>
    <rect x="34" y="66" width="8" height="20" rx="3" fill="#2B3240"/><rect x="78" y="66" width="8" height="20" rx="3" fill="#2B3240"/><path d="M38 36 C44 31 50 29 56 29" fill="none" stroke="#5B6576" stroke-width="2" stroke-linecap="round"/>`),
  dutar: svg(`<g transform="rotate(42 60 60)"><rect x="57.5" y="4" width="5" height="70" rx="2" fill="#8A5A2B"/>
    ${[20, 30, 40, 50, 60].map((y) => `<line x1="57" y1="${y}" x2="63" y2="${y}" stroke="#F1E6D0" stroke-width="1"/>`).join("")}<rect x="55.5" y="1" width="9" height="10" rx="2" fill="#5B3B1A"/>
    <rect x="51" y="3" width="5" height="3" rx="1.2" fill="#E9C9A0"/><rect x="64" y="6" width="5" height="3" rx="1.2" fill="#E9C9A0"/>
    <path d="M60 68 C70 70 78 82 78 94 C78 107 70 116 60 116 C50 116 42 107 42 94 C42 82 50 70 60 68 Z" fill="#C67A3A" stroke="#7A4A1D" stroke-width="2.5"/>
    ${[78, 86, 94, 102, 110].map((y) => `<path d="M${46 + Math.abs(y - 94) * 0.35} ${y} H${74 - Math.abs(y - 94) * 0.35}" stroke="#A35F28" stroke-width="1.2"/>`).join("")}
    <rect x="54" y="104" width="12" height="3" rx="1" fill="#3A2412"/><line x1="59" y1="8" x2="59" y2="105" stroke="#F8F1E0" stroke-width=".8"/><line x1="61" y1="8" x2="61" y2="105" stroke="#F8F1E0" stroke-width=".8"/></g>`),
  // ---------- sinfimiz ----------
  school: svg(`${soya(60, 95, 36)}<rect x="26" y="52" width="68" height="40" fill="#D9734E" stroke="#8C3F22" stroke-width="2.5"/><path d="M20 54 L60 30 L100 54 Z" fill="#7A3B22" stroke="#4E2414" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="60" cy="45" r="7" fill="#FFFFFF" stroke="#4E2414" stroke-width="2"/><path d="M60 41 V45 L63 47" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M60 30 V16" stroke="#4E2414" stroke-width="2"/><path d="M60 16 H72 L69 20 L72 24 H60 Z" fill="#2F80ED"/>
    ${[[32, 60], [44, 60], [68, 60], [80, 60], [32, 74], [80, 74]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="9" rx="1" fill="#BFE3FF" stroke="#8C3F22" stroke-width="1.5"/>`).join("")}
    <rect x="53" y="72" width="14" height="20" rx="2" fill="#5B3B1A"/><circle cx="64" cy="83" r="1.3" fill="#F5B700"/>`),
  book: svg(`${soya(60, 92, 36)}<path d="M60 40 C50 34 36 33 24 36 V84 C36 81 50 82 60 88 C70 82 84 81 96 84 V36 C84 33 70 34 60 40 Z" fill="#2F80ED" stroke="#1F5BB0" stroke-width="2"/>
    <path d="M60 38 C51 32 39 31 28 33 V80 C39 78 51 79 60 84 Z" fill="#FFFFFF" stroke="#C9D1DC" stroke-width="1.5"/><path d="M60 38 C69 32 81 31 92 33 V80 C81 78 69 79 60 84 Z" fill="#FFFFFF" stroke="#C9D1DC" stroke-width="1.5"/>
    <g stroke="#B8C0CF" stroke-width="2" stroke-linecap="round">${[44, 51, 58, 65, 72].map((y) => `<path d="M34 ${y} C40 ${y - 1} 48 ${y - 1} 54 ${y + 2}"/><path d="M66 ${y + 2} C72 ${y - 1} 80 ${y - 1} 86 ${y}"/>`).join("")}</g><path d="M60 38 V84" stroke="#C9D1DC" stroke-width="2"/>`),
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
    <path d="M34 80 L52 58 L64 72 L71 64 L86 80" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`, "#C2C8D3")
};
var RASM_NOMI = {
  ball: { uz: "to'p", ru: "мяч" },
  cup: { uz: "kubok", ru: "кубок" },
  goal: { uz: "darvoza", ru: "ворота" },
  shirt: { uz: "forma", ru: "форма" },
  whistle: { uz: "hushtak", ru: "свисток" },
  boots: { uz: "butsa", ru: "бутсы" },
  gamepad: { uz: "geympad", ru: "геймпад" },
  knight: { uz: "shaxmat oti", ru: "шахматный конь" },
  dice: { uz: "zar", ru: "кубик-зар" },
  crown: { uz: "toj", ru: "корона" },
  star: { uz: "yulduz", ru: "звезда" },
  cube: { uz: "kubik", ru: "кубик" },
  cake: { uz: "tort", ru: "торт" },
  cookie: { uz: "pechenye", ru: "печенье" },
  cupcake: { uz: "kapkeyk", ru: "капкейк" },
  bread: { uz: "tandir non", ru: "лепёшка" },
  teapot: { uz: "choynak", ru: "чайник" },
  basket: { uz: "savat", ru: "корзина" },
  guitar: { uz: "gitara", ru: "гитара" },
  drum: { uz: "baraban", ru: "барабан" },
  mic: { uz: "mikrofon", ru: "микрофон" },
  note: { uz: "nota", ru: "нота" },
  headphones: { uz: "quloqchin", ru: "наушники" },
  dutar: { uz: "dutor", ru: "дутар" },
  school: { uz: "maktab", ru: "школа" },
  book: { uz: "kitob", ru: "книга" },
  pencil: { uz: "qalam", ru: "карандаш" },
  globe: { uz: "globus", ru: "глобус" },
  board: { uz: "doska", ru: "доска" },
  backpack: { uz: "ryukzak", ru: "рюкзак" },
  photo: { uz: "bo'sh rasm", ru: "пустая картинка" }
};
var RASM_IDLAR = MAVZULAR.flatMap((m) => m.rasm);
var rasmBormi = (id) => Object.prototype.hasOwnProperty.call(SVGLAR, id) && id !== "photo";
var rasmUrl = (id) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(SVGLAR[id] || SVGLAR.photo);
var BOSH_QIYMAT = { rang: "gray", nom: { uz: "Sayt nomi", ru: "Название сайта" }, tugma: { uz: "Tugma matni", ru: "Текст кнопки" }, rasm: "photo" };
function saytKodi(mavzuId, kimIdx = 0, q = {}, til = "uz") {
  const M = MAVZU[mavzuId] || MAVZU[NAMUNA_MAVZU];
  const k = M.kim[Math.min(Math.max(kimIdx | 0, 0), M.kim.length - 1)];
  const v = {
    rang: q.rang ?? BOSH_QIYMAT.rang,
    nom: q.nom ?? tx(BOSH_QIYMAT.nom, til),
    tugma: q.tugma ?? tx(BOSH_QIYMAT.tugma, til),
    rasm: q.rasm ?? BOSH_QIYMAT.rasm,
    gap: q.gap ?? tx(k.gap, til)
  };
  return [
    til === "ru" ? `<!-- Шаблон сайта ${tx(M.tavsif, til)} -->` : `<!-- Sayt qolipi · mavzu: ${tx(M.tavsif, til)} -->`,
    "<style>",
    `  :root { --main: ${v.rang}; }`,
    "  body { margin: 0; font-family: Arial, sans-serif; text-align: center; }",
    "  header { background: var(--main); color: white; padding: 32px 20px; }",
    "  .pic { width: 120px; height: 120px; }",
    "  h1 { font-size: 32px; margin: 10px 0 6px; }",
    "  header p { font-size: 17px; margin: 0 0 22px; }",
    "  .btn {",
    "    display: inline-block; padding: 14px 28px; border-radius: 30px;",
    "    background: white;",
    "    color: var(--main);",
    "    font-weight: bold; text-decoration: none;",
    "  }",
    "  .stats { display: flex; gap: 10px; padding: 18px; }",
    "  .stats div, #more { background: #eef1f6; border-radius: 14px; }",
    "  .stats div { flex: 1; padding: 12px 4px; color: #555; }",
    "  .stats b { display: block; font-size: 26px; color: var(--main); }",
    "  #more { margin: 0 18px 24px; padding: 16px; }",
    "  #more:target { outline: 3px solid var(--main); }",
    "</style>",
    "",
    "<header>",
    `  <img class="pic" src="${v.rasm}.svg" alt="${til === "ru" ? "Картинка" : "Rasm"}">`,
    `  <h1>${v.nom}</h1>`,
    `  <p>${v.gap}</p>`,
    `  <a class="btn" href="#more">${v.tugma}</a>`,
    "</header>",
    "",
    '<section class="stats">',
    ...M.stat.map(([b, t]) => `  <div><b>${b}</b>${tx(t, til)}</div>`),
    "</section>",
    "",
    '<section id="more">',
    `  <h2>${tx(M.qosh[0], til)}</h2>`,
    `  <p>${tx(M.qosh[1], til)}</p>`,
    "</section>"
  ].join("\n");
}
var namunaKodi = (mavzuId = NAMUNA_MAVZU, kimIdx = 0, til = "uz") => {
  const M = MAVZU[mavzuId];
  return saytKodi(mavzuId, kimIdx, { rang: M.rang, nom: mavzuNom(M, til), tugma: tx(M.tugma, til), rasm: M.rasm[0] }, til);
};
var RASM_RE = /(<img\b[^>]*?\bsrc\s*=\s*)(["'])([a-z]+)\.svg\2/gi;
var rasmlarniQoy = (kod) => String(kod || "").replace(RASM_RE, (m, a, q, nom) => Object.prototype.hasOwnProperty.call(SVGLAR, nom) ? `${a}${q}${rasmUrl(nom)}${q}` : m);
function saytHujjat(kod, { pastki = "" } = {}) {
  const tana = rasmlarniQoy(kod);
  return '<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html { scroll-behavior: smooth; } body { -webkit-text-size-adjust: 100%; } img { max-width: 100%; }</style></head><body>' + tana + pastki + "</body></html>";
}
var toza = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
var qatorTop = (kod, re) => {
  const q = String(kod || "").split("\n");
  const i = q.findIndex((l) => re.test(l));
  return i < 0 ? null : i + 1;
};
function saytOqi(kod) {
  const s = String(kod || "");
  let nom = null, tugma = null, rasm = null, gap = null;
  if (typeof DOMParser !== "undefined") {
    const d = new DOMParser().parseFromString(s, "text/html");
    const h1 = d.querySelector("h1");
    nom = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : null;
    const a = d.querySelector("a.btn");
    tugma = a ? a.textContent.replace(/\s+/g, " ").trim() : null;
    const img = d.querySelector("img");
    rasm = img ? img.getAttribute("src") || "" : null;
    const p = d.querySelector("header p");
    gap = p ? p.textContent.replace(/\s+/g, " ").trim() : null;
  } else {
    const h1 = s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    nom = h1 ? toza(h1[1]) : null;
    const a = s.match(/<a\b[^>]*class\s*=\s*["'][^"']*\bbtn\b[^"']*["'][^>]*>([\s\S]*?)<\/a>/i);
    tugma = a ? toza(a[1]) : null;
    const img = s.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']*)["']/i);
    rasm = img ? img[1] : null;
    const p = s.match(/<header[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i);
    gap = p ? toza(p[1]) : null;
  }
  const rm = s.match(/--main\s*:\s*([^;}\n]*?)\s*[;}\n]/);
  return {
    nom,
    tugma,
    rasm,
    gap,
    rang: rm ? rm[1].trim() : null,
    qator: { rang: qatorTop(s, /--main\s*:/), rasm: qatorTop(s, /<img\b/i), nom: qatorTop(s, /<h1\b/i), tugma: qatorTop(s, /<a\b[^>]*\bbtn\b/i), btnFon: qatorTop(s, /^\s*background\s*:\s*white\s*;/) }
  };
}
var raqamBor = (s) => /\+\s*9\s*9\s*8|\d(?:[\s()-]*\d){6,}/.test(String(s || ""));
var NOMLI_RANG = /* @__PURE__ */ new Set(["black", "white", "red", "green", "blue", "yellow", "orange", "purple", "pink", "brown", "navy", "teal", "gold", "tomato", "coral", "salmon", "indigo", "violet", "orchid", "olive", "maroon", "lime", "cyan", "magenta", "turquoise", "slategray", "steelblue", "dodgerblue", "darkgreen", "darkorange", "darkred", "darkblue", "hotpink", "orangered", "forestgreen", "midnightblue", "firebrick", "mediumseagreen", "lightseagreen", "cadetblue", "gray", "grey", ...RANGLAR.map((r) => r.kod)]);
var rangTogri = (v) => {
  const t = String(v || "").trim();
  if (!t) return false;
  if (typeof CSS !== "undefined" && CSS.supports) return CSS.supports("color", t);
  return /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t) || NOMLI_RANG.has(t.toLowerCase());
};
var qisqa = (s, n = 40) => {
  const t = String(s ?? "");
  return t.length > n ? t.slice(0, n - 1) + "…" : t;
};
function saytTekshir(kod, til = "uz") {
  const L = (uz, ru) => til === "ru" ? ru : uz;
  const bosh = (k) => [tx(BOSH_QIYMAT[k], "uz"), tx(BOSH_QIYMAT[k], "ru")];
  const o = saytOqi(kod);
  const r = {};
  if (o.nom == null) r.sarlavha = { ok: false, t: L("`<h1>` topilmadi — `<h1>` va `</h1>` teglarini o'chirmang", "`<h1>` не найден — не удаляйте теги `<h1>` и `</h1>`") };
  else if (!o.nom || bosh("nom").includes(o.nom)) r.sarlavha = { ok: false, t: L("`<h1>` da hali «Sayt nomi» turibdi — saytingiz nomini yozing", "В `<h1>` всё ещё «Название сайта» — напишите название своего сайта") };
  else if (o.nom.length > 40) r.sarlavha = { ok: false, t: L(`Sarlavha 40 belgidan uzun (${o.nom.length}) — qisqaroq yozing`, `Заголовок длиннее 40 знаков (${o.nom.length}) — напишите короче`) };
  else if (raqamBor(o.nom)) r.sarlavha = { ok: false, t: L("Sarlavhada telefon raqamga o'xshash son bor — uni olib tashlang: sayt linkini olgan har kim ko'radi", "В заголовке число, похожее на номер телефона, — уберите его: его увидит любой, у кого есть ссылка") };
  else r.sarlavha = { ok: true, t: L(`Sarlavha: «${o.nom}» ✓`, `Заголовок: «${o.nom}» ✓`), v: o.nom };
  if (o.rang == null) r.rang = { ok: false, t: L("`--main` qatori topilmadi — 3-qatorni qolipdagidek qaytaring: `:root { --main: gray; }`", "Строка `--main` не найдена — верните строку 3 как в шаблоне: `:root { --main: gray; }`") };
  else if (/^gr[ae]y$/i.test(o.rang)) r.rang = { ok: false, t: L("`--main` hali `gray` — rang nomini yozing, masalan `seagreen`", "`--main` всё ещё `gray` — напишите название цвета, например `seagreen`") };
  else if (!rangTogri(o.rang)) r.rang = { ok: false, t: L(`\`${qisqa(o.rang, 24)}\` — bunday rang yo'q. Ro'yxatdagi nomlardan birini yozing`, `\`${qisqa(o.rang, 24)}\` — такого цвета нет. Напишите одно из названий в списке`) };
  else r.rang = { ok: true, t: L(`Asosiy rang: \`${o.rang}\` ✓`, `Основной цвет: \`${o.rang}\` ✓`), v: o.rang };
  if (o.tugma == null) r.tugma = { ok: false, t: L('Tugma topilmadi — `<a class="btn" …>` qatorini o\'chirmang', 'Кнопка не найдена — не удаляйте строку `<a class="btn" …>`') };
  else if (!o.tugma || bosh("tugma").includes(o.tugma)) r.tugma = { ok: false, t: L("Tugmada hali «Tugma matni» turibdi — o'z yozuvingizni yozing", "На кнопке всё ещё «Текст кнопки» — напишите свою надпись") };
  else if (o.tugma.length > 24) r.tugma = { ok: false, t: L(`Tugma yozuvi 24 belgidan uzun (${o.tugma.length}) — qisqaroq yozing`, `Надпись кнопки длиннее 24 знаков (${o.tugma.length}) — напишите короче`) };
  else if (raqamBor(o.tugma)) r.tugma = { ok: false, t: L("Tugmada telefon raqamga o'xshash son bor — uni olib tashlang: sayt linkini olgan har kim ko'radi", "На кнопке число, похожее на номер телефона, — уберите его: его увидит любой, у кого есть ссылка") };
  else r.tugma = { ok: true, t: L(`Tugma: «${o.tugma}» ✓`, `Кнопка: «${o.tugma}» ✓`), v: o.tugma };
  const nm = o.rasm != null && /^([a-z]+)\.svg$/i.exec(o.rasm.trim());
  if (o.rasm == null) r.rasm = { ok: false, t: L('`<img>` topilmadi — `<img class="pic" …>` qatorini o\'chirmang', '`<img>` не найден — не удаляйте строку `<img class="pic" …>`') };
  else if (o.rasm.trim() === "photo.svg") r.rasm = { ok: false, t: L("Rasm hali `photo.svg` — galereyadan nom tanlang, masalan `cup.svg`", "Картинка всё ещё `photo.svg` — выберите имя в галерее, например `cup.svg`") };
  else if (!nm || !rasmBormi(nm[1].toLowerCase())) r.rasm = { ok: false, t: L(`\`${qisqa(o.rasm, 24)}\` — bunday rasm yo'q. Galereyadagi nomlardan birini yozing`, `\`${qisqa(o.rasm, 24)}\` — такой картинки нет. Напишите одно из имён в галерее`) };
  else r.rasm = { ok: true, t: L(`Rasm: \`${nm[1].toLowerCase()}.svg\` — ${tx(RASM_NOMI[nm[1].toLowerCase()])} ✓`, `Картинка: \`${nm[1].toLowerCase()}.svg\` — ${tx(RASM_NOMI[nm[1].toLowerCase()], "ru")} ✓`), v: nm[1].toLowerCase() };
  return { ...r, oqi: o, soni: ["sarlavha", "rang", "tugma", "rasm"].filter((k) => r[k].ok).length };
}
var AI_NOM = { uz: "Kompaniya nomi", ru: "Название компании" };
var AI_GAP = { uz: "Saytimizga xush kelibsiz!", ru: "Добро пожаловать на наш сайт!" };
var AI_TUGMA = { uz: "Batafsil", ru: "Подробнее" };
var AI_MENU = { uz: "Bosh sahifa · Biz haqimizda · Aloqa", ru: "Главная · О нас · Контакты" };
var AI_BOLIM = [{ uz: "Xizmatlarimiz", ru: "Наши услуги" }, { uz: "Sifat · Tezlik · Ishonch", ru: "Качество · Скорость · Надёжность" }];
function namunaJavob(g, f, til = "uz") {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  const kim = Number.isInteger(g.kim) ? g.kim : 0;
  let s = saytKodi(M.id, kim, {
    nom: f.nima ? g.nom || mavzuNom(M, til) : tx(AI_NOM, til),
    rang: f.korinish ? g.rang || M.rang : AI_RANG,
    tugma: f.kim ? tx(M.tugma, til) : tx(AI_TUGMA, til),
    rasm: f.nima ? M.rasm[0] : "photo",
    gap: f.kim ? tx(M.kim[kim].gap, til) : tx(AI_GAP, til)
  }, til);
  if (!f.korinish) s = s.replace("border-radius: 30px;", "border-radius: 4px;").replace("padding: 14px 28px;", "padding: 6px 12px;");
  if (!f.nima) s = s.replace("<header>", `<header>
  <nav style="font-size: 13px; margin: -16px 0 16px; opacity: .85;">${tx(AI_MENU, til)}</nav>`);
  if (!f.bolim) s = s.replace(/<section class="stats">[\s\S]*<\/section>\s*$/, `<section id="more">
  <h2>${tx(AI_BOLIM[0], til)}</h2>
  <p>${tx(AI_BOLIM[1], til)}</p>
</section>`);
  return s;
}
function promptQatorlari(g, til = "uz") {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  const kim = Number.isInteger(g.kim) ? g.kim : 0;
  const R = RANG[g.rang] || RANG[M.rang];
  const nom = g.nom || mavzuNom(M, til);
  return [
    { k: "bosh", matn: til === "ru" ? "Сделай сайт." : "Sayt qil." },
    { k: "nima", matn: til === "ru" ? `Что: «${nom}» — одностраничный сайт ${tx(M.tavsif, til)}.` : `Nima: «${nom}» — ${tx(M.tavsif, til)} uchun bitta sahifali sayt.`, q: { nom, mavzu: tx(M.tavsif, til) } },
    { k: "kim", matn: til === "ru" ? `Для кого: ${tx(M.kim[kim].t, til)}.` : `Kim uchun: ${tx(M.kim[kim].t, til)}.`, q: { kim: tx(M.kim[kim].t, til) } },
    { k: "korinish", matn: til === "ru" ? `Как выглядит: красиво смотрится на телефоне; основной цвет — ${tx(R.nom, til).toLowerCase()} (${R.kod}); кнопка большая и круглая; текст на русском языке.` : `Qanday ko'rinishda: telefonda chiroyli ko'rinsin; asosiy rang — ${tx(R.nom, til).toLowerCase()} (${R.kod}); tugma katta va yumaloq; matn o'zbek tilida.`, q: { rang: `${tx(R.nom, til).toLowerCase()} (${R.kod})` } },
    { k: "bolim", matn: til === "ru" ? `Разделы: сверху картинка, название, короткая фраза и кнопка «${tx(M.tugma, til)}»; ниже 3 карточки с числами (${tx(M.raqamlar, til)}); в конце раздел «${tx(M.qosh[0], til)}».` : `Bo'limlar: tepada rasm, nom, qisqa gap va «${tx(M.tugma, til)}» tugmasi; ostida 3 ta raqamli karta (${tx(M.raqamlar, til)}); oxirida «${tx(M.qosh[0], til)}» bo'limi.` },
    { k: "talab", matn: til === "ru" ? "Требования: только один HTML-файл, CSS внутри этого файла, без библиотек; вместо фото нарисуй простой SVG; не пиши номер телефона и адрес; дай код полностью одним блоком." : "Talablar: faqat bitta HTML fayl, CSS shu faylning ichida, kutubxonasiz; rasm o'rniga oddiy SVG chiz; telefon raqam va manzil yozma; kodni bitta blokda to'liq ber." }
  ];
}
var promptMatni = (g, til = "uz") => promptQatorlari(g, til).map((q) => q.matn).join("\n");
var kes = (s, n) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
function saytData(kod, g = {}, til = "uz") {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  const o = kod ? saytOqi(kod) : {};
  const nm = o.rasm && /^([a-z]+)\.svg$/i.exec(o.rasm.trim());
  return {
    m: M.id,
    n: kes(o.nom || g.nom || mavzuNom(M, til), 40),
    g: kes(o.gap || tx(M.kim[Number.isInteger(g.kim) ? g.kim : 0].gap, til), 90),
    r: o.rang && rangTogri(o.rang) && !/^gr[ae]y$/i.test(o.rang) ? kes(o.rang, 24) : g.rang || M.rang,
    t: kes(o.tugma || tx(M.tugma, til), 24),
    p: nm && rasmBormi(nm[1].toLowerCase()) ? nm[1].toLowerCase() : kod ? "photo" : M.rasm[0],
    ...til === "ru" ? { l: "ru" } : {}
  };
}
var htmlMatn = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function dataTozala(d) {
  if (!d || typeof d !== "object") return null;
  const M = MAVZU[d.m] || MAVZU[NAMUNA_MAVZU];
  const rang = typeof d.r === "string" && /^[#a-z0-9]+$/i.test(d.r.trim()) && rangTogri(d.r) ? d.r.trim() : M.rang;
  const til = d.l === "ru" ? "ru" : "uz";
  return { m: M.id, n: kes(d.n, 40) || mavzuNom(M, til), g: kes(d.g, 90), r: rang, t: kes(d.t, 24) || tx(M.tugma, til), p: typeof d.p === "string" && (rasmBormi(d.p) || d.p === "photo") ? d.p : M.rasm[0], ...til === "ru" ? { l: "ru" } : {} };
}
function dataKodi(d, til) {
  const x = dataTozala(d);
  if (!x) return null;
  if (!til) til = x.l === "ru" ? "ru" : "uz";
  return saytKodi(x.m, 0, { nom: htmlMatn(x.n), gap: htmlMatn(x.g), rang: x.r, tugma: htmlMatn(x.t), rasm: x.p }, til);
}

// src/sinov/SaytimSinov.jsx
var MENTOR_IMG = "https://go.coddycamp.uz/uploads/media_library/c7b711619071c92bef604c7ad68380dd.png";
var T3 = { ...qolipRang("tex"), shadowBase: "58, 53, 48" };
var __lang2 = "uz";
var tr3 = (node) => {
  if (node === null || node === void 0) return "";
  if (typeof node === "string") return node;
  if (React6.isValidElement(node)) return node;
  return node[__lang2] ?? node.uz ?? node.ru ?? "";
};
var ou = (o) => o && typeof o === "object" && !React6.isValidElement(o) ? o.uz ?? "" : o;
var LangContext = createContext2("uz");
var MentorCtx = createContext2(null);
var AchMissCtx = createContext2(null);
var fmtCode = (s) => typeof s === "string" && s.includes("`") ? s.split("`").map((p, i) => i % 2 ? <code className="qcode" key={i}>{p}</code> : p) : s;
var getAudioEngine = () => null;
var useAudio = () => ({ muted: true, isPlaying: false, currentSegment: null, waitingFor: null, triggerEvent: () => {
}, replay: () => {
}, toggleMute: () => {
} });
function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState8(typeof window !== "undefined" ? window.innerWidth < breakpoint : false);
  useEffect9(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);
  return isMobile;
}
var LESSON_META = { lessonId: "sinov-03-sayt-v1", lessonTitle: { uz: "AI bilan 20 daqiqada saytim", ru: "Мой сайт с ИИ за 20 минут" } };
var SCREEN_META = [
  { id: "s0", type: "hook", template: "custom", scored: false, scope: "hook" },
  { id: "s1", type: "rule", template: "custom", scored: false, scope: null },
  { id: "s2", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s3", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s4", type: "test", template: "MCScreen", scored: true, scope: "module-mikro" },
  { id: "s5", type: "practice", template: "custom", scored: false, scope: null },
  { id: "s6", type: "practice", template: "custom", scored: false, scope: null },
  { id: "s7", type: "test", template: "MCScreen", scored: true, scope: "module-mikro" },
  { id: "s8", type: "practice", template: "custom", scored: false, scope: null },
  { id: "s9", type: "info", template: "custom", scored: false, scope: null },
  { id: "s10", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s11", type: "info", template: "custom", scored: false, scope: null },
  { id: "s12", type: "practice", template: "custom", scored: false, scope: null },
  // F-1130-02: faqat «Eng yaxshi sayt»; viktorina — yakunda
  { id: "s13", type: "summary", template: "custom", scored: false, scope: null }
];
var USTOZ = {
  s0: { m: 5, v: { uz: "Bola tayyor saytni o'zi bosadi; siz proyektorda Gemini bitta aniq gapdan sayt yozishini ko'rsatasiz.", ru: "Ребёнок сам нажимает готовый сайт; вы на проекторе показываете, как Gemini пишет сайт по одной точной фразе." }, d: { uz: "Ekrandagi promptni gemini.google.com'ga yuboring va javobni proyektorda ko'rsating.", ru: "Отправьте промпт с экрана на gemini.google.com и покажите ответ на проекторе." } },
  s1: { m: 2, v: { uz: "Dars oxirida o'z sayti va QR bo'lishini ko'rsatadi.", ru: "Показывает, что в конце урока будет свой сайт и QR." }, d: { uz: "4 qadamni o'qing va davom eting.", ru: "Прочитайте 4 шага и продолжайте." } },
  s2: { m: 7, v: { uz: "Sayt g'oyadan boshlanadi: mavzu, nom, kim uchun, rang.", ru: "Сайт начинается с идеи: тема, название, для кого, цвет." }, d: { uz: "2–3 boladan g'oyasini so'rang — sinf eshitsin.", ru: "Спросите идею у 2–3 детей — пусть класс услышит." } },
  s3: { m: 8, v: { uz: "AI aytilmagan narsani o'zicha tanlaydi — har qism saytni qanday o'zgartirishi ko'rinadi.", ru: "ИИ сам выбирает то, что не сказано, — видно, как каждая часть меняет сайт." }, d: { uz: "Bitta qismni birga qo'shing va farqni sinf bilan muhokama qiling.", ru: "Добавьте одну часть вместе и обсудите разницу с классом." } },
  s4: { m: 2, v: { uz: "Qaysi prompt yaxshiroq — birinchi savol.", ru: "Какой промпт лучше — первый вопрос." }, d: { uz: "«Natijani ochish»dan keyin bir gap bilan tushuntiring.", ru: "После «Открыть результат» объясните одной фразой." } },
  s5: { m: 6, v: { uz: "Bolaning g'oyasi to'liq promptga aylanadi.", ru: "Идея ребёнка превращается в полный промпт." }, d: { uz: "Ikki o'quvchining promptini Gemini'ga yuboring va javobni proyektorda ko'rsating; bolalar uni tekshiradi.", ru: "Отправьте промпты двух учеников в Gemini и покажите ответ на проекторе; дети его проверяют." } },
  s6: { m: 18, v: { uz: "Darsning asosiy ishi: sayt kodida 4 joyni o'zgartiradi, telefonda darhol ko'radi.", ru: "Главная работа урока: меняет 4 места в коде сайта и сразу видит на телефоне." }, d: { uz: "Sinf bo'ylab yuring. Tirnoq yoki teg o'chib ketsa — «Qolipni qaytarish» tugmasini ko'rsating.", ru: "Пройдитесь по классу. Если стёрлась кавычка или тег — покажите кнопку «Вернуть шаблон»." } },
  s7: { m: 2, v: { uz: "Tugma rangi qaysi qatorda — ikkinchi savol.", ru: "В какой строке цвет кнопки — второй вопрос." }, d: { uz: "«Natijani ochish»dan keyin qatorni kodda ko'rsating.", ru: "После «Открыть результат» покажите строку в коде." } },
  s8: { m: 6, v: { uz: "Uyga natija: sayt telefonda.", ru: "Результат домой: сайт на телефоне." }, d: { uz: "Hamma QR'ni ochganini tekshiring. Linkda telefon raqam yo'qligini eslating.", ru: "Проверьте, что все открыли QR. Напомните, что в ссылке нет номера телефона." } },
  s9: { m: 8, v: { uz: "CoddyCamp hayoti: siz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar.", ru: "Жизнь CoddyCamp: знакомство с вами, как проходит урок, магазин коинов, мероприятия." }, d: { uz: "3 savolga o'zingiz javob bering. Coin LMS'da yozilishini ayting.", ru: "Ответьте на 3 вопроса сами. Скажите, что коины записываются в LMS." } },
  s10: { m: 8, v: { uz: "Katta kompaniyalar ham garajdan boshlangan; startap nima; dasturchi maoshi.", ru: "Большие компании тоже начинали в гараже; что такое стартап; зарплата разработчика." }, d: { uz: "Har kartada sinfdan taxmin so'rang, keyin oching.", ru: "На каждой карточке спросите у класса догадку, потом откройте." } },
  s11: { m: 5, v: { uz: "Kurs qayerga olib boradi: 8 ta Demo Day va bitiruv himoyasi.", ru: "Куда ведёт курс: 8 Demo Day и защита выпускного проекта." }, d: { uz: "Demo Day'ni alohida ta'kidlang.", ru: "Отдельно подчеркните Demo Day." } },
  s12: { m: 6, v: { uz: "Sinfdagi eng yaxshi sayt.", ru: "Лучший сайт класса." }, d: { uz: "3 o'quvchini chaqiring — ular saytini «⛶ Katta ekran»da ko'rsatadi. Har kim bir marta qo'l ko'taradi; g'olibni doskaga yozing.", ru: "Вызовите 3 учеников — они покажут сайт в режиме «⛶ Большой экран». Каждый голосует один раз; победителя запишите на доску." } },
  s13: { m: 7, v: { uz: "Yakun va CODE STRIKE viktorinasi — butun sinf bir vaqtda.", ru: "Итог и викторина CODE STRIKE — весь класс одновременно." }, d: { uz: "CODE STRIKE'ni oching, hamma qo'shilgach «Testni boshlash»ni bosing. G'oliblarni e'lon qiling, keyin kursga yozilish haqida ayting.", ru: "Откройте CODE STRIKE, когда все подключатся, нажмите «Начать тест». Объявите победителей, потом расскажите о записи на курс." } }
};
var TOTAL_SCREENS = SCREEN_META.length;
var SCORED_IDX = SCREEN_META.map((m, i) => m.scored ? i : null).filter((i) => i !== null);
var Zoomable = ({ children }) => {
  const [big, setBig] = useState8(false);
  const zref = useRef8(null);
  const [hasContent, setHasContent] = useState8(true);
  const [zFloat, setZFloat] = useState8(false);
  const [zo, setZo] = useState8(null);
  const [foyda, setFoyda] = useState8(true);
  const olch = () => {
    const el = zref.current;
    if (!el) return null;
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return null;
    return { w, h, s: Math.min((window.innerWidth * 0.94 - 28) / w, (window.innerHeight * 0.9 - 28) / h, 2) };
  };
  useEffect9(() => {
    const el = zref.current;
    if (!el || typeof MutationObserver === "undefined") return;
    const ink = (n) => {
      if (!el.contains(n) || n === el || n.classList?.contains("zoom-btn") || n.closest?.(".zoom-btn")) return false;
      if (/^(IMG|svg|CANVAS|INPUT|TEXTAREA|BUTTON|VIDEO|SELECT|path|rect|circle|line|polygon)$/.test(n.tagName)) return true;
      if ([...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) return true;
      const cs = getComputedStyle(n);
      const bg = cs.backgroundColor.match(/[\d.]+/g);
      return bg && (bg.length < 4 || Number(bg[3]) > 0.05) || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== "none";
    };
    const run = () => {
      const zb = el.querySelector(":scope > .zoom-btn");
      if (!zb || el.classList.contains("zoom-on")) {
        setZFloat(false);
        return;
      }
      const o = olch();
      if (o) setFoyda(o.s >= 1.15);
      const r = zb.getBoundingClientRect(), zr = el.getBoundingClientRect();
      if (!r.width) return;
      let hit = false;
      for (let y = r.top; y < Math.min(r.top + 220, zr.bottom) && !hit; y += 18) for (const x of [r.left - 30, r.left - 140]) {
        if (x < zr.left) continue;
        if (document.elementsFromPoint(x, y).some(ink)) {
          hit = true;
          break;
        }
      }
      setZFloat(!hit);
    };
    let raf = 0;
    const sch = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(run);
    };
    sch();
    const t = setTimeout(sch, 700);
    const mo = new MutationObserver(sch);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    window.addEventListener("resize", sch);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      mo.disconnect();
      window.removeEventListener("resize", sch);
    };
  }, []);
  useLayoutEffect3(() => {
    const el = zref.current;
    if (!el) return;
    const kids = [...el.childNodes].filter((n) => !(n.nodeType === 1 && n.classList.contains("zoom-btn")));
    const c = kids.some((n) => (n.textContent || "").trim().length > 0 || n.nodeType === 1 && n.querySelector("img,svg,canvas,input,textarea,video,iframe,button"));
    if (c !== hasContent) setHasContent(c);
  });
  useEffect9(() => {
    if (!big) return;
    const onKey = (e) => {
      if (e.key === "Escape") setBig(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [big]);
  return <>
      {big && <div className="zoom-backdrop" onClick={() => setBig(false)} />}
      {big && zo && <div className="zoom-joy" style={{ height: zo.h }} aria-hidden="true" />}
      <div ref={zref} className={`zoomable ${big ? "zoom-on" : ""}${hasContent ? "" : " z-empty"}${zFloat ? " z-float" : ""}${foyda ? "" : " z-foydasiz"}`} style={big && zo ? { "--zs": Math.max(1, zo.s), "--zw": zo.w + "px" } : void 0}>
        {hasContent && <button type="button" className="zoom-btn" onClick={() => {
    if (big) {
      setBig(false);
      return;
    }
    setZo(olch());
    setBig(true);
  }} aria-label={big ? tr3({ uz: "Kichraytirish", ru: "Уменьшить" }) : tr3({ uz: "Kattalashtirish", ru: "Увеличить" })} title={big ? tr3({ uz: "Kichraytirish", ru: "Уменьшить" }) : tr3({ uz: "Kattalashtirish", ru: "Увеличить" })}>{big ? "✕" : "⛶"}</button>}
        {children}
      </div>
    </>;
};
var Stage = ({ children, eyebrow, screen, totalScreens = TOTAL_SCREENS, navContent, narrow, mentorStatic, scrollSignal }) => {
  const isMobile = useIsMobile();
  const isNarrow = useIsMobile(768);
  const collapseOn = isNarrow && !mentorStatic;
  const padH = isMobile ? 12 : 60;
  const [mCollapsed, setMCollapsed] = useState8(false);
  const contentRef = useRef8(null);
  useEffect9(() => {
    setMCollapsed(false);
  }, [screen]);
  useEffect9(() => {
    if (!scrollSignal || !isNarrow) return;
    const el = contentRef.current;
    if (!el) return;
    const t = setTimeout(() => {
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }, 240);
    return () => clearTimeout(t);
  }, [scrollSignal, isNarrow]);
  const setCollapsed = useCallback5((v) => {
    setMCollapsed(v);
    if (v === false && contentRef.current) {
      const el = contentRef.current;
      requestAnimationFrame(() => {
        if (el) el.scrollTo({ top: 0, behavior: "auto" });
      });
    }
  }, []);
  const onContentClick = (e) => {
    if (!collapseOn || mCollapsed) return;
    if (e.target && e.target.closest && e.target.closest(".mentor")) return;
    setMCollapsed(true);
  };
  const onContentScroll = () => {
    if (!collapseOn || mCollapsed) return;
    const el = contentRef.current;
    if (el && el.scrollTop > 6) setMCollapsed(true);
  };
  return <MentorCtx.Provider value={{ enabled: collapseOn, collapsed: mCollapsed, setCollapsed }}>
      <div className="stage">
        <div className="stage-header" style={{ paddingLeft: padH, paddingRight: padH }}>
          <div className="progress-track"><div className="progress-bar" style={{ width: `${(screen + 1) / totalScreens * 100}%` }} /></div>
          <div className="chrome">
            <div className="chrome-left eyebrow"><span className="dot" /><span>{tr3(eyebrow)}</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <HamyonUlash />
              <div className="mono small" style={{ color: T3.ink2 }}>{String(screen + 1).padStart(2, "0")} / {String(totalScreens).padStart(2, "0")}</div>
            </div>
          </div>
        </div>
        <div ref={contentRef} onClick={onContentClick} onScroll={onContentScroll} className={`stage-content ${narrow ? "narrow" : ""}`} style={{ paddingLeft: padH, paddingRight: padH }}><UstozEslatma til={__lang2} live={(useContext2(LiveGateCtx) || {}).live} e={SCREEN_META[screen] ? USTOZ[SCREEN_META[screen].id] : null} />{children}</div>
        {navContent && <div className="stage-nav" style={{ paddingLeft: padH, paddingRight: padH }}>{navContent}</div>}
      </div>
    </MentorCtx.Provider>;
};
var NavBack = ({ onPrev }) => <button className="btn-ghost" onClick={onPrev} style={{ padding: "clamp(11px,1.6vw,13px) clamp(16px,2.2vw,22px)", fontSize: "clamp(13px,1.5vw,15px)" }}>{tr3({ uz: "Orqaga", ru: "Назад" })}</button>;
var NavNext = ({ disabled, label, onClick, optionalLive }) => {
  const lbl = tr3(label) || tr3({ uz: "Davom etish", ru: "Продолжить" });
  const gate = useContext2(LiveGateCtx);
  const locked = !!(gate && gate.locked);
  const live = gate && gate.live;
  const freeRide = !!(optionalLive && live && live.mode === "student" && live.status !== "ended" && live.mentorAlive);
  return <button className="btn-white-accent" disabled={(freeRide ? false : disabled) || locked} onClick={onClick} title={locked ? tr3({ uz: "Mentor hali bu sahifaga o'tmadi", ru: "Ментор ещё не перешёл на эту страницу" }) : void 0} style={{ padding: "clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)", fontSize: "clamp(13px,1.5vw,15px)", marginLeft: "auto" }}>{locked ? tr3({ uz: "Mentorni kuting", ru: "Ждите ментора" }) : freeRide && disabled ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : lbl}</button>;
};
var MSTATS_COLORS = ["#019ACB", "#8B5CF6", "#E8A13A", "#E0559A"];
var RECAP_NEED_PCT = 60;
var RECAP_GOOD_PCT = 75;
var RECAP_MIN_ANSWERS = 3;
var INLINE_KEYS = { s4: 1, s7: 2 };
var RECAPS = {
  4: {
    title: { uz: "Aniq prompt", ru: "Точный промпт" },
    cards: [
      { ic: null, h: { uz: "Nima", ru: "Что" }, body: { uz: <>Qanday sayt: nomi va mavzusi.</>, ru: <>Какой сайт: название и тема.</> } },
      { ic: null, h: { uz: "Kim uchun", ru: "Для кого" }, body: { uz: <>Saytni kim ochadi: maktabdoshlar, muxlislar, mijozlar.</>, ru: <>Кто откроет сайт: одноклассники, фанаты, клиенты.</> } },
      { ic: null, h: { uz: "Qanday ko'rinishda va bo'limlar", ru: "Как выглядит и разделы" }, body: { uz: <>Rang, shakl va saytda nima turishi.</>, ru: <>Цвет, форма и что будет на сайте.</> } }
    ]
  },
  7: {
    title: { uz: "Kodda qayerda", ru: "Где в коде" },
    cards: [
      { ic: null, h: { uz: "Matn", ru: "Текст" }, body: { uz: <>HTML'da, teglar orasida: <code>{"<h1>Chilonzor Lions</h1>"}</code>.</>, ru: <>В HTML, между тегами: <code>{"<h1>Chilonzor Lions</h1>"}</code>.</> } },
      { ic: null, h: { uz: "Rang", ru: "Цвет" }, body: { uz: <>CSS'da: <code>background</code> — fon, <code>color</code> — yozuv rangi.</>, ru: <>В CSS: <code>background</code> — фон, <code>color</code> — цвет текста.</> } },
      { ic: null, h: { uz: "Qaysi qism", ru: "Какая часть" }, body: { uz: <>Qavs oldidagi nom qismni aytadi: <code>{".btn { … }"}</code> — tugma, <code>{"header { … }"}</code> — sarlavha qismi.</>, ru: <>Имя перед скобкой говорит, какая это часть: <code>{".btn { … }"}</code> — кнопка, <code>{"header { … }"}</code> — шапка.</> } }
    ]
  }
};
function RecapOverlay({ screenIdx, onClose }) {
  const rc = RECAPS[screenIdx];
  const [i, setI] = useState8(0);
  useEffect9(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") setI((p) => Math.min(p + 1, rc.cards.length - 1));
      else if (e.key === "ArrowLeft") setI((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, rc]);
  if (!rc) return null;
  const card = rc.cards[i];
  const last = i === rc.cards.length - 1;
  return <div className="rc-overlay">
      <div className="rc-head">
        <span className="rc-tag">{tr3({ uz: "Qayta tushuntirish", ru: "Повторное объяснение" })}</span>
        <span className="rc-title">{tr3(rc.title)}</span>
        <button className="rc-x" onClick={onClose} aria-label={tr3({ uz: "Yopish", ru: "Закрыть" })}>✕</button>
      </div>
      <div className="rc-card" key={i}>
        {card.ic && <div className="rc-ic">{card.ic}</div>}
        <h2 className="rc-h">{tr3(card.h)}</h2>
        <p className="rc-body">{tr3(card.body)}</p>
        {card.vis && <div className="rc-vis">{card.vis}</div>}
        {card.ask && <div className="rc-ask">{tr3({ uz: "Sinfga savol:", ru: "Вопрос классу:" })} {tr3(card.ask)}</div>}
      </div>
      <div className="rc-nav">
        <button className="rc-btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{tr3({ uz: "← Oldingi", ru: "← Предыдущая" })}</button>
        <div className="rc-dots">{rc.cards.map((_, k) => <button key={k} className={`rc-dot ${k === i ? "cur" : k < i ? "fill" : ""}`} onClick={() => setI(k)} aria-label={`${k + 1}${tr3({ uz: "-karta", ru: "-я карта" })}`} />)}</div>
        {last ? <button className="rc-btn done" onClick={onClose}>{tr3({ uz: "✓ Tushunarli — davom etamiz", ru: "✓ Понятно — продолжаем" })}</button> : <button className="rc-btn" onClick={() => setI(i + 1)}>{tr3({ uz: "Keyingisi →", ru: "Дальше →" })}</button>}
      </div>
    </div>;
}
function MentorTestStats({ live, screenIdx, options, correctIdx, reveal, onReveal, onOpenRecap }) {
  const [data, setData] = useState8({ players: null, rows: [] });
  useEffect9(() => {
    let on2 = true, t = null;
    const tick = async () => {
      try {
        const [players, answers] = await Promise.all([livePlayers(live.pin), liveAnswers(live.pin, screenIdx)]);
        if (on2) setData({ players, rows: answers });
      } catch {
      }
      if (on2) t = setTimeout(tick, 3e3);
    };
    tick();
    return () => {
      on2 = false;
      clearTimeout(t);
    };
  }, [live.pin, screenIdx]);
  if (data.players === null) return null;
  const total = data.players.length;
  const answered = data.rows.length;
  const ok = data.rows.filter((a) => a.picked === correctIdx).length;
  const bad = answered - ok;
  const allIn = total > 0 && answered >= total;
  const struggling = answered >= 2 && bad > ok;
  const answeredIds = new Set(data.rows.map((r) => r.player_id));
  const waiting = data.players.filter((p) => !answeredIds.has(p.id));
  const maxN = Math.max(1, ...options.map((_, i) => data.rows.filter((a) => a.picked === i).length));
  return <div className="mstats fade-up">
      <div className="mstats-head">
        <span className="mstats-lbl">{tr3({ uz: "Jonli natija", ru: "Живой результат" })}</span>
        <span className="mstats-n">{allIn ? tr3({ uz: "✓ Hamma javob berdi", ru: "✓ Все ответили" }) : <>{tr3({ uz: "Javob berdi:", ru: "Ответили:" })} <b>{answered}</b> / {total}</>}</span>
        {!reveal && onReveal && <button className={`mstats-reveal ${allIn ? "ready" : ""}`} onClick={onReveal}>{tr3({ uz: "Natijani ochish", ru: "Открыть результат" })}</button>}
      </div>
      <div className="mstats-prog"><span className={`mstats-prog-fill ${allIn ? "full" : ""}`} style={{ width: `${total ? Math.round(answered / total * 100) : 0}%` }} /></div>
      {reveal ? <div className="mstats-big">
          <div className="mstats-chip okc"><span className="mstats-chip-n">{ok}</span><span className="mstats-chip-t">{tr3({ uz: "to'g'ri", ru: "верно" })}</span></div>
          <div className="mstats-chip badc"><span className="mstats-chip-n">{bad}</span><span className="mstats-chip-t">{tr3({ uz: "xato", ru: "неверно" })}</span></div>
          <div className="mstats-chip waitc"><span className="mstats-chip-n">{total - answered}</span><span className="mstats-chip-t">{tr3({ uz: "kutilmoqda", ru: "ожидаем" })}</span></div>
        </div> : <div className="mstats-big">
          <div className="mstats-chip ansc"><span className="mstats-chip-n">{answered}</span><span className="mstats-chip-t">{tr3({ uz: "javob berdi", ru: "ответили" })}</span></div>
          <div className="mstats-chip waitc"><span className="mstats-chip-n">{total - answered}</span><span className="mstats-chip-t">{tr3({ uz: "kutilmoqda", ru: "ожидаем" })}</span></div>
        </div>}
      {!reveal && answered > 0 && <p className="mstats-hidden">{tr3({ uz: "Kim nimani tanlagani va to'g'ri/xato soni yashirin — «Natijani ochish» bosilganda sizda ham, o'quvchilar ekranida ham birdan ochiladi.", ru: "Кто что выбрал и число верных/неверных скрыто — при нажатии «Открыть результат» всё появится сразу и у вас, и на экранах учеников." })}</p>}
      {reveal && <div className="mstats-bars">
        {options.map((opt, i) => {
    const n = data.rows.filter((a) => a.picked === i).length;
    const pct = answered ? Math.round(n / answered * 100) : 0;
    const isC = reveal && i === correctIdx;
    const col = isC ? T3.ok : MSTATS_COLORS[i % 4];
    return <div key={i} className={`mstats-row ${reveal && !isC ? "dimmed" : ""}`}>
              <span className="mstats-abc" style={{ background: col }}>{isC ? "✓" : String.fromCharCode(65 + i)}</span>
              <span className="mstats-track"><span className="mstats-fill" style={{ width: `${answered ? Math.round(n / maxN * 100) : 0}%`, background: col }} /></span>
              <span className="mono mstats-count" style={isC ? { color: T3.ok, fontWeight: 800 } : void 0}>{n > 0 ? `${n} ${tr3({ uz: "o'quvchi", ru: "уч." })} · ${pct}%` : "—"}</span>
            </div>;
  })}
      </div>}
      {reveal && answered > 0 && (() => {
    const pct = Math.round(ok / answered * 100);
    const level = answered < RECAP_MIN_ANSWERS ? "few" : pct < RECAP_NEED_PCT ? "need" : pct < RECAP_GOOD_PCT ? "maybe" : "good";
    return <div className={`mstats-verdict ${level}`}>
            {level === "need" && <>
              <p className="mstats-verdict-t">{tr3({ uz: <>Faqat <b>{pct}%</b> to'g'ri — bu mavzu sinfga tushunarsiz qolgan. Davom etishdan oldin qisqa takrorlab oling.</>, ru: <>Только <b>{pct}%</b> верных — тема осталась непонятной классу. Перед продолжением коротко повторите.</> })}</p>
              {onOpenRecap && <button className="rc-open" onClick={onOpenRecap}>{tr3({ uz: "Qayta tushuntirish — ", ru: "Объяснить заново — " })}{tr3(RECAPS[screenIdx]?.title)}</button>}
            </>}
            {level === "maybe" && <>
              <p className="mstats-verdict-t">{tr3({ uz: <><b>{pct}%</b> to'g'ri — yomon emas. Xohlasangiz, davom etishdan oldin qisqa takrorlab oling.</>, ru: <><b>{pct}%</b> верных — неплохо. При желании коротко повторите перед продолжением.</> })}</p>
              {onOpenRecap && <button className="rc-open soft" onClick={onOpenRecap}>{tr3({ uz: "Qisqa takrorlash", ru: "Короткое повторение" })}</button>}
            </>}
            {level === "good" && <p className="mstats-verdict-t">{tr3({ uz: <><b>{pct}%</b> to'g'ri — sinf mavzuni o'zlashtirdi. Bemalol davom eting!</>, ru: <><b>{pct}%</b> верных — класс усвоил тему. Смело продолжайте!</> })}</p>}
            {level === "few" && <p className="mstats-verdict-t">{tr3({ uz: <>Javob berganlar kam ({answered} ta) — foiz bo'yicha xulosa chiqarish qiyin. O'zingiz baholang.</>, ru: <>Ответивших мало ({answered}) — по процентам судить трудно. Оцените сами.</> })}</p>}
          </div>;
  })()}
      {waiting.length > 0 && answered > 0 && <div className="mstats-waitrow">
          <span className="mstats-wait-lbl">{tr3({ uz: "Kutilmoqda:", ru: "Ожидаем:" })}</span>
          {waiting.slice(0, 8).map((p) => <span key={p.id} className="mstats-wait-chip">{p.nickname}</span>)}
          {waiting.length > 8 && <span className="mstats-wait-chip more">+{waiting.length - 8}</span>}
        </div>}
      {reveal && struggling && <p className="mstats-warn">{tr3({ uz: "Ko'pchilik xato qildi — bu mavzu tushunarsiz bo'lgan ko'rinadi. Qayta tushuntiring.", ru: "Большинство ошиблось — похоже, тема осталась непонятной. Объясните ещё раз." })}</p>}
      {answered === 0 && <p className="mstats-wait">{tr3({ uz: "O'quvchilar javoblari shu yerda jonli ko'rinadi…", ru: "Ответы учеников появятся здесь в реальном времени…" })}</p>}
    </div>;
}
var QuestionScreen = ({ screen, idx, scope, eyebrow, question, questionText, options, correctIdx, explainCorrect, explainWrong, audioText, audioOk, audioWrong, storedAnswer, onAnswer, onNext, onPrev }) => {
  const _am = useContext2(AchMissCtx);
  const fpPractice = !!(_am && _am.practice);
  const audio = useAudio(audioText ? [{ id: `s${screen}_intro`, text: audioText, trigger: "on_mount", waits_for: { type: "option_picked" } }] : null);
  const gate = useContext2(LiveGateCtx) || {};
  const live = gate.live;
  const oneShot = !!(live && live.mode === "student");
  const isMentorLive = !!(live && live.mode === "mentor");
  const mountTs = useRef8(Date.now());
  const [picked, setPicked] = useState8(storedAnswer?.lastPicked ?? storedAnswer?.picked ?? null);
  const [solved, setSolved] = useState8(storedAnswer ? storedAnswer.solved ?? storedAnswer.picked === correctIdx : false);
  const firstCorrectRef = useRef8(storedAnswer ? storedAnswer.firstAttemptCorrect ?? storedAnswer.correct ?? null : null);
  const [mReveal, setMReveal] = useState8(() => !!(isMentorLive && storedAnswer));
  const [recapOpen, setRecapOpen] = useState8(false);
  const hasRecap = !!RECAPS[screen];
  const doReveal = () => {
    setMReveal(true);
    if (live) live.mentorReveal(screen);
    if (storedAnswer === void 0) onAnswer(screen, { mentorRevealed: true });
  };
  const liveRevealScreen = live ? live.revealScreen : -1;
  useEffect9(() => {
    if (isMentorLive && liveRevealScreen === screen) setMReveal(true);
  }, [isMentorLive, liveRevealScreen, screen]);
  const pick = (i) => {
    if (solved || isMentorLive) return;
    const isCorrect = i === correctIdx;
    setPicked(i);
    if (firstCorrectRef.current === null) firstCorrectRef.current = isCorrect;
    if (oneShot) {
      setSolved(true);
      onAnswer(screen, { stage: scope, screenIdx: screen, question: questionText, options: options.map(ou), correctIndex: correctIdx, correctAnswer: ou(options[correctIdx]), picked: i, studentAnswerIndex: i, studentAnswer: ou(options[i]), correct: isCorrect, firstAttemptCorrect: isCorrect, solved: true, lastPicked: i, elapsedMs: Date.now() - mountTs.current });
      if (!fpPractice) live.submitAnswer(screen, SCREEN_META[screen]?.id || `s${screen}`, i, isCorrect, Date.now() - mountTs.current);
    } else {
      if (isCorrect) setSolved(true);
      onAnswer(screen, { stage: scope, screenIdx: screen, question: questionText, options: options.map(ou), correctIndex: correctIdx, correctAnswer: ou(options[correctIdx]), picked: i, studentAnswerIndex: i, studentAnswer: ou(options[i]), correct: firstCorrectRef.current, firstAttemptCorrect: firstCorrectRef.current, solved: isCorrect, lastPicked: i });
    }
    if (live && live.recordAttempt && !fpPractice) live.recordAttempt(screen, SCREEN_META[screen]?.id || `s${screen}`, i, Date.now() - mountTs.current, { question: questionText, options: options.map(ou), picked: ou(options[i]), correct: ou(options[correctIdx]), lang: typeof __lang2 !== "undefined" && __lang2 === "ru" ? "ru" : "uz" });
    if (audioText) {
      audio.triggerEvent("option_picked");
      if (!audio.muted) setTimeout(() => {
        const e = getAudioEngine();
        if (e && !audio.muted) e.pushOneOff(isCorrect ? audioOk || "To'g'ri." : audioWrong || "Unchalik emas. Qaytadan urinib ko'ring.");
      }, 300);
    }
  };
  const wrongLocked = oneShot && solved && picked !== correctIdx;
  const revealed = !oneShot || !!(live && (live.revealScreen === screen || (live.mentorMax ?? live.mentorScreen) > screen || live.status === "ended" || !live.mentorAlive));
  const waiting = oneShot && solved && !revealed;
  return <Stage eyebrow={eyebrow} screen={screen} narrow audioState={audioText ? audio : void 0} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={isMentorLive ? !mReveal : !solved} label={isMentorLive ? mReveal ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : tr3({ uz: "Avval natijani oching", ru: "Сначала откройте результат" }) : solved ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : oneShot ? tr3({ uz: "Javob tanlang", ru: "Выберите ответ" }) : tr3({ uz: "To'g'ri javobni toping", ru: "Найдите верный ответ" })} onClick={onNext} /></>}>
      {
    /* D1/DE-203: ko'rinish — qolip QTest (texnik darslar standarti); mantiq (jonli ball, bitta urinish, mentor ochishi) — shu yerda */
  }
      <QTest
    savol={tr3(question)}
    ogoh={oneShot && !solved && tr3({ uz: "Jonli dars — bitta urinish, o'ylab bosing!", ru: "Живой урок — одна попытка, подумайте перед нажатием!" })}
    variantlar={options.map((opt) => fmtCode(tr3(opt)))}
    ixcham={picked !== null}
    yopiq={solved || isMentorLive}
    onTanla={pick}
    holat={(i) => isMentorLive ? mReveal ? i === correctIdx ? "ok" : "xira" : void 0 : solved ? waiting ? i === picked ? "kutish" : void 0 : i === correctIdx ? "ok" : wrongLocked && i === picked ? "xato" : "xira" : i === picked ? "xato" : void 0}
    javob={(isMentorLive ? mReveal : picked !== null) && <QTestJavob
      key={`${picked}-${solved}-${waiting}`}
      tur={waiting ? "kutish" : isMentorLive || solved && !wrongLocked ? "ok" : "qayta"}
      sarlavha={isMentorLive ? <>{tr3({ uz: "✓ To'g'ri javob:", ru: "✓ Верный ответ:" })} {String.fromCharCode(65 + correctIdx)} — {fmtCode(tr3(options[correctIdx]))}</> : waiting ? tr3({ uz: "Javobingiz qabul qilindi", ru: "Ваш ответ принят" }) : wrongLocked ? <>{tr3({ uz: "To'g'ri javob:", ru: "Верный ответ:" })} {String.fromCharCode(65 + correctIdx)} — {fmtCode(tr3(options[correctIdx]))}</> : solved ? tr3({ uz: "To'g'ri", ru: "Верно" }) : tr3({ uz: "Qaytadan urinib ko'ring", ru: "Попробуйте ещё раз" })}
    >
            <p>{isMentorLive ? fmtCode(tr3(explainCorrect)) : waiting ? tr3({ uz: "Hozir to'g'ri javobni bilib olasiz.", ru: "Сейчас узнаете верный ответ." }) : wrongLocked ? fmtCode(tr3(explainWrong[picked] ?? explainWrong.default)) : solved ? fmtCode(tr3(explainCorrect)) : fmtCode(tr3(explainWrong[picked] ?? explainWrong.default))}</p>
            {
      /* Xato qilgan o'quvchi mavzuni qisqa kartalarda qayta ko'radi; jonli darsda — reveal'dan keyin */
    }
            {hasRecap && !isMentorLive && firstCorrectRef.current === false && (!oneShot || revealed) && <button className="rc-open-mini" onClick={() => setRecapOpen(true)}>{tr3({ uz: "Qisqa takrorlash — mavzuni yana bir ko'rish", ru: "Короткое повторение — взглянуть на тему ещё раз" })}</button>}
          </QTestJavob>}
  >
        {isMentorLive && <MentorTestStats live={live} screenIdx={screen} options={options} correctIdx={correctIdx} reveal={mReveal} onReveal={doReveal} onOpenRecap={hasRecap ? () => setRecapOpen(true) : null} />}
        {recapOpen && hasRecap && <RecapOverlay screenIdx={screen} onClose={() => setRecapOpen(false)} />}
      </QTest>
    </Stage>;
};
var Mentor = ({ children }) => {
  const ctx = useContext2(MentorCtx) || {};
  const enabled = !!ctx.enabled;
  const collapsed = enabled && ctx.collapsed;
  const expand = (e) => {
    e.stopPropagation();
    if (ctx.setCollapsed) ctx.setCollapsed(false);
  };
  return <div className={`mentor fade-up ${enabled ? "mentor-mob" : ""} ${collapsed ? "is-collapsed" : ""}`} onClick={collapsed ? expand : void 0} role={collapsed ? "button" : void 0}>
      <div className="mentor-ava" aria-hidden="true">
        <img src={MENTOR_IMG} alt="" />
      </div>
      <div className="mentor-col">
        <span className="mentor-name">{tr3({ uz: "Mentor", ru: "Ментор" })}{collapsed && <span className="mentor-cue"> · {tr3({ uz: "ko'rsatmani ochish ▾", ru: "открыть подсказку ▾" })}</span>}</span>
        <div className="mentor-msg body">{children}</div>
      </div>
    </div>;
};
var cx3 = (...a) => a.filter(Boolean).join(" ");
var tx2 = (v) => v && typeof v === "object" && !React6.isValidElement(v) ? tr3(v) : v ?? "";
var kamHarakat = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var QISM_RANG = { nima: "#2F6FDE", kim: "#7A4CD9", korinish: "#B7791F", bolim: "#0E8FA8", talab: "#5B6576" };
var TF = { ramka: "#16181D", yon: "#2A2D35", holat: "#0F1115", manzil: "#EEF0F4", manzilMatn: "#4A5160" };
var HOLAT_KEY = "ccCode:sinov-03-sayt-v1:holat";
var SaytCtx = createContext2(null);
var useSayt = () => useContext2(SaytCtx);
function useSaytHolat() {
  const [h, setH] = useState8(() => {
    try {
      const v = JSON.parse(previewLocalStorage.getItem(HOLAT_KEY) || "null");
      return v && typeof v === "object" && !Array.isArray(v) ? v : {};
    } catch (_) {
      return {};
    }
  });
  useEffect9(() => {
    try {
      previewLocalStorage.setItem(HOLAT_KEY, JSON.stringify(h));
    } catch (_) {
    }
  }, [h]);
  const set = useCallback5((patch) => setH((p) => ({ ...p, ...typeof patch === "function" ? patch(p) : patch })), []);
  const coin = useCoin("sinov-03-sayt-v1");
  const yangidan = useCallback5(() => setH({}), []);
  return useMemo5(() => ({ h, set, qosh: coin.qosh, yangidan, soni: coin.soni }), [h, set, coin.qosh, coin.soni, yangidan]);
}
var BOSH_GOYA = { mavzu: null, nom: "", kim: null, rang: null };
var goyaOl = (h) => ({ ...BOSH_GOYA, ...h && h.goya });
var goyaTayyor = (g) => !!(g.mavzu && String(g.nom || "").trim().length >= 2 && !raqamBor(g.nom) && Number.isInteger(g.kim) && g.rang);
var goyaYoki = (g) => {
  const M = MAVZU[g.mavzu] || MAVZU[NAMUNA_MAVZU];
  return { mavzu: M.id, kim: Number.isInteger(g.kim) ? g.kim : 0, nom: String(g.nom || "").trim().length >= 2 && !raqamBor(g.nom) ? String(g.nom).trim() : mavzuNom(M, __lang2), rang: g.rang || M.rang };
};
var nomTozala = (v) => String(v || "").replace(/["\\<>\r\n]/g, "").slice(0, 24);
var Qulf = () => <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><rect x="1" y="5" width="8" height="6.5" rx="1.5" fill="currentColor" /><path d="M3 5V3.6a2 2 0 0 1 4 0V5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
var Holat = () => <svg width="44" height="11" viewBox="0 0 44 11" aria-hidden="true"><g fill="#FFFFFF"><rect x="0" y="7" width="2.6" height="4" rx=".6" /><rect x="3.8" y="5" width="2.6" height="6" rx=".6" /><rect x="7.6" y="3" width="2.6" height="8" rx=".6" /><rect x="11.4" y="1" width="2.6" height="10" rx=".6" /></g>
    <path d="M18 4.2a7.5 7.5 0 0 1 10 0M20 6.3a4.6 4.6 0 0 1 6 0" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" /><circle cx="23" cy="8.8" r="1.3" fill="#FFFFFF" />
    <rect x="31" y="1.5" width="11" height="8" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.1" opacity=".9" /><rect x="32.4" y="2.9" width="7.6" height="5.2" rx="1" fill="#FFFFFF" /><rect x="42.6" y="4" width="1.4" height="3" rx=".5" fill="#FFFFFF" opacity=".9" /></svg>;
var AiBelgi = () => <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M8.5 2.5c.5 3.9 2.1 5.5 6 6-3.9.5-5.5 2.1-6 6-.5-3.9-2.1-5.5-6-6 3.9-.5 5.5-2.1 6-6z" /><path fill="currentColor" d="M15.5 11.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3z" /></svg>;
var Yubor = () => <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8 L14 2.5 L10.5 14 L8.2 9.2 Z" fill="currentColor" /></svg>;
function HamyonUlash() {
  const c = useSayt();
  return <CoinHamyon soni={c ? c.soni : 0} til={__lang2} />;
}
var TF_BEZEL = 8;
function Telefon({ en = 250, bal = 420, html, manzil = "saytim", yorliq, className = "", nom = "Sayt", children }) {
  const s = (en - TF_BEZEL * 2) / 360;
  return <div className={cx3("sy-tf", className)} style={{ width: en }}>
      {yorliq && <span className="sy-tf-yorliq">{yorliq}</span>}
      <div className="sy-tf-ramka">
        <i className="sy-tf-yon y1" aria-hidden="true" /><i className="sy-tf-yon y2" aria-hidden="true" /><i className="sy-tf-yon y3" aria-hidden="true" />
        <div className="sy-tf-ekran">
          <div className="sy-tf-holat"><b>10:24</b><i className="sy-tf-orol" aria-hidden="true" /><Holat /></div>
          <div className="sy-tf-manzil"><Qulf /><span>{manzil === "saytim" ? tr3({ uz: "saytim", ru: "мой-сайт" }) : manzil}</span></div>
          <div className="sy-tf-ich" style={{ height: bal }}>
            {html != null && <iframe title={nom} sandbox="" srcDoc={html} style={{ width: 360, height: Math.ceil(bal / s), transform: `scale(${s})` }} />}
            {children}
          </div>
          <div className="sy-tf-uy" aria-hidden="true"><i /></div>
        </div>
      </div>
    </div>;
}
var useOyna = () => {
  const [h, setH] = useState8(() => typeof window !== "undefined" ? window.innerHeight : 800);
  useEffect9(() => {
    const f = () => setH(window.innerHeight);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const lz = typeof document !== "undefined" ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lz")) || 1 : 1;
  return h / lz;
};
var useTelO = (keng, tor) => {
  const m = useIsMobile();
  const h = useOyna();
  if (m) return tor;
  const bal = keng.ayir ? Math.round(Math.min(keng.bal, Math.max(keng.min || 150, h - keng.ayir))) : keng.bal;
  return { en: keng.en, bal };
};
function kodRangla(kod) {
  const s = String(kod || "");
  const m = /<style[^>]*>([\s\S]*?)<\/style>/i.exec(s);
  if (!m) return highlight(s, "html");
  const a = m.index + m[0].indexOf(">") + 1, b = a + m[1].length;
  return highlight(s.slice(0, a), "html") + highlight(s.slice(a, b), "css") + highlight(s.slice(b), "html");
}
function joylar(kod) {
  const L = String(kod || "").split("\n"), out = [];
  const top = (k, re, guruh = 1) => {
    for (let i = 0; i < L.length; i++) {
      const m = re.exec(L[i]);
      if (m) {
        const c = m.index + m[0].indexOf(m[guruh]);
        out.push({ k, q: i + 1, c, n: Math.max(1, m[guruh].length) });
        return;
      }
    }
  };
  top("rang", /--main\s*:\s*([^;}]*?)\s*[;}]/);
  top("rasm", /<img\b[^>]*\bsrc\s*=\s*"([^"]*)"/i);
  top("sarlavha", /<h1[^>]*>([^<]*)<\/h1>/i);
  top("tugma", /<a\b[^>]*\bbtn\b[^>]*>([^<]*)<\/a>/i);
  return out;
}
function KodOyna({ kod, belgi = [], fayl = "index.html", yorliq, ong, tahrir = false, onKod, kodRef, sinf = "", bosh = 1, qatorlar, rangli }) {
  const L = String(kod || "").split("\n");
  const nlar = qatorlar || L.map((_, i) => bosh + i);
  const eng = Math.max(20, ...L.map((l) => l.length));
  const tab = (e) => {
    if (e.key !== "Tab" || !onKod) return;
    e.preventDefault();
    const t = e.target, a = t.selectionStart, b = t.selectionEnd, v = t.value;
    onKod(v.slice(0, a) + "  " + v.slice(b));
    requestAnimationFrame(() => {
      try {
        t.selectionStart = t.selectionEnd = a + 2;
      } catch (_) {
      }
    });
  };
  return <div className={cx3("sy-kod", sinf)}>
      <div className="sy-kod-bosh"><span className="sy-nuqta" aria-hidden="true"><i /><i /><i /></span><b>{fayl}</b>{yorliq && <span className="sy-kod-yorliq">{yorliq}</span>}{ong}</div>
      <div className="sy-kod-tana" ref={kodRef}>
        <div className="sy-kod-ich" style={{ "--qs": L.length, "--en": eng }}>
          <div className="sy-kod-gut" aria-hidden="true">{nlar.map((n, i) => <span key={i} className={belgi.some((b) => b.q === i + 1) ? "yon" : ""}>{n}</span>)}</div>
          <div className="sy-kod-qat">
            <pre aria-hidden={tahrir ? "true" : void 0} dangerouslySetInnerHTML={{ __html: (rangli ?? kodRangla(kod)) + "\n" }} />
            {belgi.map((b, i) => <i key={b.k + i} className={cx3("sy-belgi", b.ok && "ok", b.yon && "yon")} style={{ "--q": b.q - 1, "--c": b.c, "--n": b.n }} aria-hidden="true" />)}
            {tahrir && <textarea value={kod} onChange={(e) => onKod && onKod(e.target.value)} onKeyDown={tab} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off" aria-label={tr3({ uz: "Sayt kodi", ru: "Код сайта" })} />}
          </div>
        </div>
      </div>
    </div>;
}
var kodSur = (el, q) => {
  if (!el) return;
  const pre = el.querySelector("pre");
  const lh = pre ? parseFloat(getComputedStyle(pre).lineHeight) || 21 : 21;
  el.scrollTo({ top: Math.max(0, (q - 4) * lh), left: 0, behavior: kamHarakat() ? "auto" : "smooth" });
};
var USTOZ_PROMPT = { uz: "Maktabimiz futbol jamoasi «Chilonzor Lions» uchun bitta HTML faylda, telefonda chiroyli ko'rinadigan sayt qil: tepada rasm, jamoa nomi va «Jamoaga qo'shilish» tugmasi, ostida o'yinchilar, g'alabalar va kuboklar soni bo'lsin.", ru: "Сделай в одном HTML-файле сайт для футбольной команды нашей школы «Chilonzor Lions», чтобы он красиво смотрелся на телефоне: сверху фото, название команды и кнопка «Вступить в команду», ниже — игроки, число побед и кубков." };
var HOOK_OPTS = [
  { id: 1, t: { uz: "Maslahat beradi — kodni o'zim yozaman", ru: "Даст совет — код я напишу сам" }, j: { uz: <><b>Qiziq fikr!</b> Kodni ham Gemini yozadi — proyektorga qarang. Bugun siz ham o'zingiznikini qilasiz.</>, ru: <><b>Интересная мысль!</b> Код тоже пишет Gemini — смотрите на проектор. Сегодня вы сделаете и свой.</> } },
  { id: 2, t: { uz: "Sayt kodini yozadi — uni ochsa bo'ladi", ru: "Напишет код сайта — его можно открыть" }, j: { uz: <><b>Aynan!</b> Gemini kodni yozadi — natijani proyektorda ko'ring. Bugun siz ham o'zingiznikini qilasiz.</>, ru: <><b>Именно!</b> Gemini пишет код — смотрите результат на проекторе. Сегодня вы сделаете и свой.</> } },
  { id: 3, t: { uz: "Faqat rasm chizadi — kod bo'lmaydi", ru: "Только нарисует картинку — кода не будет" }, j: { uz: <><b>Qiziq fikr!</b> Gemini sayt kodini ham yozadi — proyektorga qarang. Bugun siz ham o'zingiznikini qilasiz.</>, ru: <><b>Интересная мысль!</b> Gemini пишет и код сайта — смотрите на проектор. Сегодня вы сделаете и свой.</> } }
];
var NAMUNA_KOD_T = { uz: namunaKodi(NAMUNA_MAVZU, 0, "uz"), ru: namunaKodi(NAMUNA_MAVZU, 0, "ru") };
var NAMUNA_HUJJAT_T = { uz: saytHujjat(NAMUNA_KOD_T.uz), ru: saytHujjat(NAMUNA_KOD_T.ru) };
var PromptKarta0 = () => <div className="sy-pk0">
    <span className="sy-pk0-t">{tr3({ uz: "Prompt — AI'ga yoziladigan topshiriq", ru: "Промпт — задание, которое пишут ИИ" })}</span>
    <span className="sy-pk0-y">{tr3({ uz: "Ustoz proyektorda Gemini'ga yuboradi", ru: "Преподаватель отправляет в Gemini на проекторе" })}</span>
    <div className="sy-yozuv"><p>{tr3(USTOZ_PROMPT)}</p><span className="sy-yozuv-b" aria-hidden="true"><Yubor /></span></div>
  </div>;
var Screen0 = ({ screen, storedAnswer, onAnswer, onNext }) => {
  const tanlov = storedAnswer?.picked ?? null;
  const [yorliq, setYorliq] = useState8(tanlov != null ? "kod" : "sayt");
  const tel = useTelO({ en: 230, bal: 360, ayir: 532, min: 230 }, { en: 240, bal: 330 });
  const tanla = (id) => {
    onAnswer(screen, { picked: id, correct: id === 2 });
    setYorliq("kod");
  };
  const belgi = useMemo5(() => joylar(tr3(NAMUNA_KOD_T)).map((j) => ({ ...j, yon: true })), []);
  const opt = HOOK_OPTS.find((o) => o.id === tanlov);
  return <Stage eyebrow={tr3({ uz: "Kirish", ru: "Вступление" })} screen={screen} navContent={<NavNext disabled={tanlov == null} label={tanlov == null ? tr3({ uz: "Avval taxminingizni belgilang", ru: "Сначала отметьте догадку" }) : tr3({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} />}>
      <div className="sy-s0">
        <QKirish
    zoom={Zoomable}
    sarlavha={tr3({ uz: <>Gemini bitta gapdan <span className="italic" style={{ color: T3.accent }}>nima yasaydi</span>?</>, ru: <>Что Gemini <span className="italic" style={{ color: T3.accent }}>сделает по одной фразе</span>?</> })}
    mentor={<Mentor>{tr3({ uz: "Ustoz hozir proyektorda Gemini'ga shu promptni yuboradi. Javob kelguncha o'z taxminingizni belgilang va o'ngdagi telefonda namuna saytni bosib ko'ring.", ru: "Преподаватель сейчас отправит этот промпт в Gemini на проекторе. Пока ждёте ответ, отметьте свою догадку и понажимайте образец сайта на телефоне справа." })}</Mentor>}
    maket={<div className="sy-hook">
              {tanlov != null && <div className="sy-tablar" role="tablist">
                  <button type="button" role="tab" aria-selected={yorliq === "sayt"} className={cx3("sy-tab", yorliq === "sayt" && "on")} onClick={() => setYorliq("sayt")}>{tr3({ uz: "Sayt", ru: "Сайт" })}</button>
                  <button type="button" role="tab" aria-selected={yorliq === "kod"} className={cx3("sy-tab", yorliq === "kod" && "on")} onClick={() => setYorliq("kod")}>{tr3({ uz: "Kod", ru: "Код" })}</button>
                </div>}
              {yorliq === "kod" && tanlov != null ? <div className="sy-hook-kod">
                  <KodOyna kod={tr3(NAMUNA_KOD_T)} belgi={belgi} yorliq={tr3({ uz: "39 qator", ru: "39 строк" })} sinf="sy-kod-0" />
                  <p className="sy-izoh-q">{tr3({ uz: "Bugun shu to'rt joyni o'zingiz o'zgartirasiz.", ru: "Сегодня вы сами измените эти четыре места." })}</p>
                </div> : <div className="sy-hook-sayt">
                  <PromptKarta0 />
                  <div className="sy-hook-tel">
                    <Telefon en={tel.en} bal={tel.bal} html={tr3(NAMUNA_HUJJAT_T)} yorliq={tr3({ uz: "Namuna sayt — darsdagi tayyor qolip", ru: "Образец сайта — готовый шаблон урока" })} nom="Chilonzor Lions" />
                    <p className="sy-izoh-q">{tr3({ uz: "Tugmani bosing — sayt pastki bo'limiga o'tadi. Buni kod qiladi.", ru: "Нажмите кнопку — сайт перейдёт к нижнему разделу. Это делает код." })}</p>
                  </div>
                </div>}
            </div>}
    savol={tr3({ uz: "Taxminingiz:", ru: "Ваша догадка:" })}
    variantlar={HOOK_OPTS.map((o) => ({ id: o.id, t: tr3(o.t) }))}
    tanlov={tanlov}
    onTanla={tanla}
    javob={opt && <p className={cx3("hook-ack", "sy-hook-j", tanlov === 2 && "ok")}>{tr3(opt.j)}</p>}
  />
      </div>
    </Stage>;
};
var REJA = [
  { t: { uz: "Sayt g'oyasini tanlang: mavzu, nom, rang", ru: "Выберите идею сайта: тема, название, цвет" }, teg: { uz: "g'oya", ru: "идея" } },
  { t: { uz: "Gemini uchun aniq prompt yozing", ru: "Напишите точный промпт для Gemini" }, teg: { uz: "prompt", ru: "промпт" } },
  { t: { uz: "Sayt kodida 4 joyni o'zgartiring", ru: "Измените 4 места в коде сайта" }, teg: { uz: "sayt", ru: "сайт" } },
  { t: { uz: "Saytni telefonda oching", ru: "Откройте сайт на телефоне" }, teg: { uz: "QR kod", ru: "QR-код" } }
];
var Screen1 = ({ screen, onNext, onPrev }) => {
  const tel = useTelO({ en: 206, bal: 340, ayir: 525, min: 230 }, { en: 220, bal: 300 });
  return <Stage eyebrow={tr3({ uz: "Reja", ru: "План" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr3({ uz: "Boshlaymiz →", ru: "Начинаем →" })} onClick={onNext} /></>}>
      <QReja
    zoom={Zoomable}
    sarlavha={tr3({ uz: <>Bugun sayt yasab, uni <span className="italic" style={{ color: T3.accent }}>telefonda ochasiz</span></>, ru: <>Сегодня вы сделаете сайт и <span className="italic" style={{ color: T3.accent }}>откроете его на телефоне</span></> })}
    mentor={<Mentor>{tr3({ uz: "Kod yozishni bilmasangiz ham bo'ladi: qaysi qatorni o'zgartirishni dars ko'rsatadi. Saytga g'oyani esa o'zingiz tanlaysiz.", ru: "Можно и не уметь писать код: какую строку менять, покажет урок. А идею для сайта выберете сами." })}</Mentor>}
    chapYorliq={tr3({ uz: "Dars oxirida", ru: "В конце урока" })}
    chap={<div className="sy-reja">
            <Telefon en={tel.en} bal={tel.bal} html={tr3(NAMUNA_HUJJAT_T)} yorliq={tr3({ uz: "Namuna", ru: "Образец" })} nom="Chilonzor Lions" />
            <div className="sy-qr-skelet">
              <div className="sy-qr-kv" aria-hidden="true"><i /><i /><i /><span>{tr3({ uz: "QR kod", ru: "QR-код" })}</span></div>
              <p>{tr3({ uz: "Link va QR kod — saytni telefonda ochish uchun", ru: "Ссылка и QR-код — чтобы открыть сайт на телефоне" })}</p>
            </div>
          </div>}
    ongYorliq={tr3({ uz: "Bugungi 4 qadam", ru: "4 шага на сегодня" })}
    qadamlar={REJA.map((q) => ({ t: tr3(q.t), teg: tr3(q.teg) }))}
  />
    </Stage>;
};
var qatorla = (s, n) => {
  const out = [];
  let q = "";
  for (const w of String(s || "").split(/\s+/)) {
    if (!w) continue;
    if ((q + " " + w).trim().length > n && q) {
      out.push(q);
      q = w;
    } else q = (q + " " + w).trim();
  }
  if (q) out.push(q);
  return out;
};
var ESK = { qalam: "#4B5566", xira: "#9AA3B2", katak: "#CFE2F3", qogoz: "#FDFDF8" };
function Eskiz({ g, yangi }) {
  const M = g.mavzu ? MAVZU[g.mavzu] : null;
  const R = g.rang ? RANG[g.rang] : null;
  const kimBor = M && Number.isInteger(g.kim);
  const gap = kimBor ? qatorla(tx2(M.kim[g.kim].gap), 24).slice(0, 2) : null;
  const nom = String(g.nom || "").trim();
  const nomK = nom.length > 14 ? 14 : 18;
  const an = (k) => yangi === k ? "sy-esk-yangi" : void 0;
  return <div className="sy-eskiz">
      <span className="sy-eskiz-t">{tr3({ uz: "Eskiz", ru: "Эскиз" })}</span>
      <svg viewBox="0 0 330 440" role="img" aria-label={tr3({ uz: "Sayt eskizi", ru: "Эскиз сайта" })}>
        <defs>
          <pattern id="syKatak" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0 H0 V16" fill="none" stroke={ESK.katak} strokeWidth="1" /></pattern>
          <pattern id="syShtrix" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="7" height="7" fill={R ? R.hex : "none"} opacity=".28" /><line x1="0" y1="0" x2="0" y2="7" stroke={R ? R.hex : "none"} strokeWidth="3.2" opacity=".55" /></pattern>
        </defs>
        <rect x="0" y="0" width="330" height="440" rx="14" fill={ESK.qogoz} /><rect x="0" y="0" width="330" height="440" rx="14" fill="url(#syKatak)" />
        <path d="M46 24 Q130 19 214 25 Q220 222 216 414 Q131 420 47 414 Q41 220 46 24 Z" fill="#FFFFFF" fillOpacity=".55" stroke={ESK.qalam} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M108 33 Q130 31 152 33" stroke={ESK.qalam} strokeWidth="3" strokeLinecap="round" fill="none" />
        <g className={an("rang")}>
          <path d="M58 50 Q130 46 203 51 L203 232 Q130 236 58 231 Z" fill={R ? "url(#syShtrix)" : "none"} stroke={R ? R.hex : ESK.xira} strokeWidth={R ? 2.4 : 1.6} strokeDasharray={R ? void 0 : "5 5"} />
        </g>
        <g className={an("mavzu")}>
          {M ? <image href={rasmUrl(M.rasm[0])} x="100" y="62" width="62" height="62" className="sy-esk-rasm" /> : <><circle cx="131" cy="93" r="28" fill="none" stroke={ESK.xira} strokeWidth="1.6" strokeDasharray="5 5" /><text x="131" y="97" textAnchor="middle" className="sy-esk-xira">{tr3({ uz: "rasm?", ru: "фото?" })}</text></>}
        </g>
        <g className={an("nom")}>
          {nom ? <text x="131" y="154" textAnchor="middle" className="sy-esk-nom" style={{ fontSize: nomK }}>{nom.length > 22 ? nom.slice(0, 21) + "…" : nom}</text> : <text x="131" y="154" textAnchor="middle" className="sy-esk-xira">{tr3({ uz: "nom?", ru: "название?" })}</text>}
        </g>
        <g className={an("kim")}>
          {gap ? gap.map((l, i) => <text key={i} x="131" y={176 + i * 14} textAnchor="middle" className="sy-esk-gap">{l}</text>) : <text x="131" y="180" textAnchor="middle" className="sy-esk-xira">{tr3({ uz: "kim uchun?", ru: "для кого?" })}</text>}
        </g>
        <rect x="93" y="200" width="76" height="22" rx="11" fill={R ? "#FFFFFF" : "none"} stroke={ESK.qalam} strokeWidth="1.8" />
        <text x="131" y="215" textAnchor="middle" className="sy-esk-tugma" style={{ fill: R ? R.hex : ESK.qalam }}>{tr3({ uz: "tugma", ru: "кнопка" })}</text>
        <g className={an("mavzu")}>
          {[0, 1, 2].map((i) => <g key={i}>
              <rect x={60 + i * 49} y="250" width="42" height="46" rx="7" fill="none" stroke={M ? ESK.qalam : ESK.xira} strokeWidth="1.6" strokeDasharray={M ? void 0 : "4 4"} />
              <text x={81 + i * 49} y="270" textAnchor="middle" className="sy-esk-son" style={{ fill: R ? R.hex : ESK.qalam }}>{M ? M.stat[i][0] : "?"}</text>
              <text x={81 + i * 49} y="286" textAnchor="middle" className="sy-esk-kichik">{M ? qatorla(tx2(M.stat[i][1]), 9)[0] : tr3({ uz: "raqam", ru: "число" })}</text>
            </g>)}
          <rect x="62" y="312" width="138" height="78" rx="8" fill="none" stroke={M ? ESK.qalam : ESK.xira} strokeWidth="1.6" strokeDasharray={M ? void 0 : "4 4"} />
          {M ? <>{qatorla(tx2(M.qosh[0]), 20).slice(0, 2).map((l, i) => <text key={i} x="131" y={334 + i * 14} textAnchor="middle" className="sy-esk-gap">{l}</text>)}
            <path d="M80 368 Q131 364 182 368 M90 380 Q131 377 172 380" stroke={ESK.xira} strokeWidth="1.6" fill="none" strokeLinecap="round" /></> : <text x="131" y="355" textAnchor="middle" className="sy-esk-xira">{tr3({ uz: "oxirgi bo'lim", ru: "последний раздел" })}</text>}
        </g>
        {R && <g className={an("rang")}><path d="M206 70 Q222 64 236 58" stroke={ESK.qalam} strokeWidth="1.6" fill="none" markerEnd="none" /><text x="240" y="56" className="sy-esk-izoh">{tr3({ uz: "rang:", ru: "цвет:" })}</text><text x="240" y="71" className="sy-esk-izoh" style={{ fill: R.hex }}>{tx2(R.nom).toLowerCase()}</text></g>}
        {kimBor && <g className={an("kim")}><path d="M204 182 Q220 172 236 166" stroke={ESK.qalam} strokeWidth="1.6" fill="none" /><text x="240" y="158" className="sy-esk-izoh">{tr3({ uz: "kim uchun:", ru: "для кого:" })}</text>{qatorla(tx2(M.kim[g.kim].qisqa), 12).slice(0, 2).map((l, i) => <text key={i} x="240" y={173 + i * 14} className="sy-esk-izoh qalin">{l}</text>)}</g>}
      </svg>
    </div>;
}
var GOYA_SABAB = {
  mavzu: { uz: "Mavzu tanlandi — rasm va raqamlar shunga mos.", ru: "Тема выбрана — фото и числа под неё." },
  nom: { uz: "Nom — saytning sarlavhasi bo'ladi.", ru: "Название станет заголовком сайта." },
  kim: { uz: "Sarlavha ostidagi gap shu odamlarga qaratiladi.", ru: "Фраза под заголовком обращена к этим людям." },
  rang: { uz: "Asosiy rang — sarlavha foni va tugma yozuvi shu rangda.", ru: "Основной цвет — в нём фон шапки и текст кнопки." }
};
function GoyaTanlov({ g, ozgar, ixcham = false, faqat }) {
  const M = g.mavzu ? MAVZU[g.mavzu] : null;
  const nom = String(g.nom || "");
  const nomXato = nom.trim().length > 0 && nom.trim().length < 2 ? tr3({ uz: "Nom juda qisqa — kamida 2 ta harf yozing.", ru: "Название слишком короткое — напишите хотя бы 2 буквы." }) : raqamBor(nom) ? tr3({ uz: "Nomda telefon raqamga o'xshash son bor — uni olib tashlang.", ru: "В названии есть число, похожее на номер телефона, — уберите его." }) : null;
  const kor = (k) => !faqat || faqat === k;
  return <div className={cx3("sy-goya", ixcham && "ixcham")}>
      {kor("mavzu") && <div className="sy-goya-b">
        <span className="sy-goya-y">{tr3({ uz: "Mavzu", ru: "Тема" })}</span>
        <div className="sy-mavzular">
          {MAVZULAR.map((m) => <button key={m.id} type="button" className={cx3("sy-mavzu", g.mavzu === m.id && "on")} aria-pressed={g.mavzu === m.id} onClick={() => ozgar({ mavzu: m.id, kim: g.mavzu === m.id ? g.kim : null }, "mavzu")}>
              <img src={rasmUrl(m.rasm[0])} alt="" /><b>{tx2(m.karta)}</b><span>{tx2(m.qator)}</span>
            </button>)}
        </div>
      </div>}
      <div className={cx3("sy-goya-savollar", !M && !faqat && "xira")}>
        {!M && !faqat && <span className="sy-goya-avval">{tr3({ uz: "Avval mavzuni tanlang", ru: "Сначала выберите тему" })}</span>}
        {kor("nom") && <label className="sy-goya-b">
          <span className="sy-goya-y">{tr3({ uz: "1 · Nomi", ru: "1 · Название" })}</span>
          <input type="text" value={nom} maxLength={24} disabled={!M} placeholder={M ? mavzuNom(M, __lang2) : ""} className={nomXato ? "xato" : ""} onChange={(e) => ozgar({ nom: nomTozala(e.target.value) }, "nom")} />
          {nomXato ? <span className="sy-goya-xato">{nomXato}</span> : <span className="sy-goya-ogoh">{tr3({ uz: "Telefon raqam va manzil yozmang — sayt linkini olgan har kim ko'radi.", ru: "Не пишите номер телефона и адрес — их увидит любой, у кого есть ссылка на сайт." })}</span>}
        </label>}
        {kor("kim") && <div className="sy-goya-b">
          <span className="sy-goya-y">{tr3({ uz: "2 · Kim uchun", ru: "2 · Для кого" })}</span>
          <div className="sy-kimlar">
            {(M ? M.kim : MAVZU[NAMUNA_MAVZU].kim).map((k, i) => <button key={i} type="button" disabled={!M} className={cx3("sy-kim", g.kim === i && M && "on")} aria-pressed={g.kim === i} onClick={() => ozgar({ kim: i }, "kim")}>{tx2(k.t)}</button>)}
          </div>
        </div>}
        {kor("rang") && <div className="sy-goya-b">
          <span className="sy-goya-y">{tr3({ uz: "3 · Asosiy rang", ru: "3 · Основной цвет" })}</span>
          <div className="sy-ranglar">
            {RANGLAR.map((r) => <button key={r.kod} type="button" disabled={!M} className={cx3("sy-rang", g.rang === r.kod && "on")} aria-pressed={g.rang === r.kod} onClick={() => ozgar({ rang: r.kod }, "rang")} style={{ "--r": r.hex }}>
                <i aria-hidden="true" /><span>{tx2(r.nom)}</span>
              </button>)}
          </div>
        </div>}
      </div>
    </div>;
}
var Screen2 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g = goyaOl(c.h);
  const [oxirgi, setOxirgi] = useState8(null);
  const tayyor = goyaTayyor(g);
  const ozgar = (patch, k) => {
    c.set((p) => ({ goya: { ...goyaOl(p), ...patch } }));
    setOxirgi(k);
  };
  useEffect9(() => {
    if (tayyor) c.qosh("s2-goya");
  }, [tayyor]);
  return <Stage eyebrow={tr3({ uz: "G'oya", ru: "Идея" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tayyor} label={tayyor ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : tr3({ uz: "G'oyani to'ldiring", ru: "Заполните идею" })} onClick={onNext} /></>}>
      <div className="sy-s2">
        <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    sarlavha={tr3({ uz: <>Sayt g'oyasi: mavzu, nom, <span className="italic" style={{ color: T3.accent }}>kim uchun</span> va rang</>, ru: <>Идея сайта: тема, название, <span className="italic" style={{ color: T3.accent }}>для кого</span> и цвет</> })}
    mentor={<Mentor>{tr3({ uz: "Beshta mavzudan birini tanlang va uchta savolga javob bering. Tanlovlaringiz o'ngdagi eskizga darhol tushadi.", ru: "Выберите одну из пяти тем и ответьте на три вопроса. Ваш выбор сразу появится на эскизе справа." })}</Mentor>}
    harakat={<div className="q-karta sy-goya-k"><GoyaTanlov g={g} ozgar={ozgar} /></div>}
    vizual={<div className="sy-eskiz-u"><Eskiz g={g} yangi={oxirgi} />{tayyor ? <p className="q-xulosa sy-xul">{tr3({ uz: "G'oya tayyor. Endi uni Gemini'ga qanday aytishni ko'rasiz.", ru: "Идея готова. Теперь увидите, как сказать её Gemini." })}</p> : oxirgi && <p className="sy-sabab" key={oxirgi + String(g[oxirgi])}>{tr3(GOYA_SABAB[oxirgi])}</p>}</div>}
  />
      </div>
    </Stage>;
};
var QISMLAR = [
  { k: "nima", y: { uz: "Nima", ru: "Что" }, iz: { uz: "qanday sayt", ru: "какой сайт" }, yoq: () => ({ uz: "Nom va rasmni Gemini tanladi: «Kompaniya nomi»", ru: "Название и фото выбрал Gemini: «Название компании»" }), bor: (g) => ({ uz: `Nom va rasm sizniki: «${g.nom}»`, ru: `Название и фото ваши: «${g.nom}»` }), sabab: { uz: "Endi Gemini qanday sayt ekanini biladi — nom va rasm sizniki.", ru: "Теперь Gemini знает, какой это сайт, — название и фото ваши." } },
  { k: "kim", y: { uz: "Kim uchun", ru: "Для кого" }, iz: { uz: "saytni kim ochadi", ru: "кто откроет сайт" }, yoq: () => ({ uz: "Gap va tugma hammaga: «Batafsil»", ru: "Фраза и кнопка для всех: «Подробнее»" }), bor: (g) => ({ uz: `Gap va tugma ularga: «${tx2(MAVZU[g.mavzu].tugma)}»`, ru: `Фраза и кнопка для них: «${tx2(MAVZU[g.mavzu].tugma)}»` }), sabab: { uz: "Endi Gemini saytni kim ochishini biladi — gap va tugma ularga qaratildi.", ru: "Теперь Gemini знает, кто откроет сайт, — фраза и кнопка обращены к ним." } },
  { k: "korinish", y: { uz: "Qanday ko'rinishda", ru: "Как выглядит" }, iz: { uz: "rang va shakl", ru: "цвет и форма" }, yoq: () => ({ uz: "Rangni Gemini tanladi: kulrang-ko'k", ru: "Цвет выбрал Gemini: серо-синий" }), bor: (g) => ({ uz: `Rang — ${tx2(RANG[g.rang].nom).toLowerCase()}, tugma yumaloq`, ru: `Цвет — ${tx2(RANG[g.rang].nom).toLowerCase()}, кнопка круглая` }), sabab: { uz: "Endi Gemini rangni va shaklni biladi — sayt siz tanlagan rangda.", ru: "Теперь Gemini знает цвет и форму — сайт в выбранном вами цвете." } },
  { k: "bolim", y: { uz: "Bo'limlar", ru: "Разделы" }, iz: { uz: "saytda nima turadi", ru: "что будет на сайте" }, yoq: () => ({ uz: "Bo'limni Gemini tanladi: «Xizmatlarimiz»", ru: "Раздел выбрал Gemini: «Наши услуги»" }), bor: (g) => ({ uz: `3 ta raqam va «${tx2(MAVZU[g.mavzu].qosh[0])}»`, ru: `3 числа и «${tx2(MAVZU[g.mavzu].qosh[0])}»` }), sabab: { uz: "Endi Gemini saytda nima turishini biladi — o'zicha «Xizmatlar» qo'shmadi.", ru: "Теперь Gemini знает, что будет на сайте, — «Услуги» сам не добавил." } }
];
var qismQator = (k, g) => {
  const M = MAVZU[g.mavzu];
  if (k === "nima") return tr3({ uz: `Nima: «${g.nom}» — ${tx2(M.tavsif)} uchun sayt.`, ru: `Что: «${g.nom}» — сайт ${tx2(M.tavsif)}.` });
  if (k === "kim") return tr3({ uz: `Kim uchun: ${tx2(M.kim[g.kim].t)}.`, ru: `Для кого: ${tx2(M.kim[g.kim].t)}.` });
  if (k === "korinish") return tr3({ uz: `Qanday ko'rinishda: telefonda chiroyli, asosiy rang — ${tx2(RANG[g.rang].nom).toLowerCase()}, tugma katta va yumaloq.`, ru: `Как выглядит: красиво на телефоне, основной цвет — ${tx2(RANG[g.rang].nom).toLowerCase()}, кнопка большая и круглая.` });
  return tr3({ uz: `Bo'limlar: tepada rasm, nom va tugma; ostida ${tx2(M.raqamlar)}; oxirida «${tx2(M.qosh[0])}».`, ru: `Разделы: сверху картинка, название и кнопка; ниже ${tx2(M.raqamlar)}; в конце «${tx2(M.qosh[0])}».` });
};
var Screen3 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g = goyaYoki(goyaOl(c.h));
  const q = c.h.s3 || {};
  const [oxirgi, setOxirgi] = useState8(null);
  const soni = QISMLAR.filter((x) => q[x.k]).length;
  const tayyor = soni === 4;
  const qosh = (k) => {
    if (q[k]) return;
    c.set((p) => ({ s3: { ...p.s3 || {}, [k]: true } }));
    setOxirgi(k);
  };
  useEffect9(() => {
    if (tayyor) c.qosh("s3-prompt");
  }, [tayyor]);
  const bayroq = { nima: !!q.nima, kim: !!q.kim, korinish: !!q.korinish, bolim: !!q.bolim };
  const aniqHtml = useMemo5(() => saytHujjat(namunaJavob(g, bayroq, __lang2)), [g.mavzu, g.kim, g.nom, g.rang, bayroq.nima, bayroq.kim, bayroq.korinish, bayroq.bolim]);
  const noaniqHtml = useMemo5(() => saytHujjat(namunaJavob(g, { nima: false, kim: false, korinish: false, bolim: false }, __lang2)), [g.mavzu, g.kim]);
  const tel = useTelO({ en: 158, bal: 300, ayir: 628, min: 150 }, { en: 150, bal: 230 });
  const aiGap = (f) => f.nima ? tr3({ uz: `Mana «${g.nom}» sayti.`, ru: `Вот сайт «${g.nom}».` }) : tr3({ uz: "Mana sayt. Nomi, rangi va bo'limlarini o'zim tanladim.", ru: "Вот сайт. Название, цвет и разделы я выбрал сам." });
  return <Stage eyebrow={tr3({ uz: "Tajriba · prompt", ru: "Опыт · промпт" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tayyor} label={tayyor ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : tr3({ uz: `Qismlarni qo'shing (${soni}/4)`, ru: `Добавьте части (${soni}/4)` })} onClick={onNext} /></>}>
      <div className="sy-s3">
        <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    sarlavha={tr3({ uz: <>Promptning har qismi saytni <span className="italic" style={{ color: T3.accent }}>qanday o'zgartiradi</span>?</>, ru: <>Как каждая часть промпта <span className="italic" style={{ color: T3.accent }}>меняет сайт</span>?</> })}
    mentor={<Mentor>{tr3({ uz: "Chapdagi prompt — faqat «Sayt qil». O'ngdagisiga qismlarni bittadan qo'shing va namuna javob qanday o'zgarishiga qarang.", ru: "Слева промпт — только «Сделай сайт». В правый добавляйте части по одной и смотрите, как меняется образец ответа." })}</Mentor>}
    harakat={<div className="sy-pk3">
              <div className="sy-pk3-bosh"><span className="sy-pk3-kim">{tr3({ uz: "Siz → Gemini", ru: "Вы → Gemini" })}</span><b>{tr3({ uz: "Aniq prompt", ru: "Точный промпт" })}</b><span className="sy-pk3-son">{soni} / 4</span></div>
              <p className="sy-pk3-asos">{tr3({ uz: "Sayt qil.", ru: "Сделай сайт." })}</p>
              <ul className="sy-pk3-r">
                {QISMLAR.map((x) => <li key={x.k} className={cx3("sy-pq", q[x.k] && "bor", oxirgi === x.k && "yangi")} style={{ "--qr": QISM_RANG[x.k] }}>
                    {q[x.k] ? <>
                        <p className="sy-pq-t"><span className="sy-pq-y">{tr3(x.y)}</span>{qismQator(x.k, g).replace(/^[^:]+:\s*/, "")}</p>
                        <span className="sy-pq-e ok">✓ {tr3(x.bor(g))}</span>
                      </> : <button type="button" className="sy-qism" onClick={() => qosh(x.k)}>
                        <span className="sy-pq-y">+ {tr3(x.y)}</span><span className="sy-qism-iz">{tr3(x.iz)}</span>
                        <span className="sy-pq-e">{tr3(x.yoq(g))}</span>
                      </button>}
                  </li>)}
              </ul>
              {oxirgi && <p className="sy-sabab" key={oxirgi}><b>{tr3(QISMLAR.find((x) => x.k === oxirgi).y)}:</b> {tr3(QISMLAR.find((x) => x.k === oxirgi).sabab)}</p>}
            </div>}
    vizual={<div className="sy-chat">
              <div className="sy-chat-bosh"><span className="sy-ai-b"><AiBelgi /></span><b>{tr3({ uz: "AI yordamchi", ru: "ИИ-помощник" })}</b><span className="sy-chat-yorliq">{tr3({ uz: "Namuna javob", ru: "Образец ответа" })}</span></div>
              <div className="sy-chat-tana">
                <div className="sy-chat-puf">
                  <div className="sy-javob">
                    <span className="sy-javob-y">{tr3({ uz: "Noaniq prompt", ru: "Неточный промпт" })} · <b>{tr3({ uz: "Sayt qil.", ru: "Сделай сайт." })}</b></span>
                    <p>{aiGap({ nima: false })}</p>
                    <Telefon en={tel.en} bal={tel.bal} html={noaniqHtml} nom="noaniq" />
                  </div>
                  <div className="sy-javob aniq">
                    <span className="sy-javob-y">{tr3({ uz: "Aniq prompt", ru: "Точный промпт" })} · <b>{soni} / 4</b></span>
                    <p>{aiGap(bayroq)}</p>
                    <Telefon en={tel.en} bal={tel.bal} html={aniqHtml} nom="aniq" className={oxirgi ? "yon" : ""} key={"t" + soni} />
                  </div>
                </div>
              </div>
              {tayyor ? <p className="q-xulosa sy-chat-xul">{tr3({ uz: "Gemini aytilmaganini o'zicha tanlaydi. To'rt qism aytilsa — sayt sizniki.", ru: "То, что не сказано, Gemini выбирает сам. Назовёте четыре части — сайт будет ваш." })}</p> : <p className="sy-chat-x">{tr3({ uz: "Namuna javob — Gemini'ning haqiqiy javobi emas. Haqiqiy javob har safar boshqacha chiqadi.", ru: "Образец ответа — не настоящий ответ Gemini. Настоящий каждый раз получается другим." })}</p>}
            </div>}
  />
      </div>
    </Stage>;
};
var Screen4 = (props) => {
  const c = useSayt();
  const onAnswer = (i, d) => {
    props.onAnswer(i, d);
    if (d && d.correct === true) c.qosh("s4-savol");
  };
  return <QuestionScreen
    {...props}
    onAnswer={onAnswer}
    idx={0}
    scope="module-mikro"
    eyebrow={tr3({ uz: "1-savol", ru: "Вопрос 1" })}
    question={{ uz: "«Sayt qil» va «Futbol jamoamiz sayti: maktabdoshlar uchun, yashil rangda, 3 bo'limli». Qaysi biri yaxshiroq sayt beradi va nega?", ru: "«Сделай сайт» и «Сайт нашей футбольной команды: для одноклассников, зелёный, 3 раздела». Какой даст сайт лучше и почему?" }}
    questionText={ou({ uz: "«Sayt qil» va «Futbol jamoamiz sayti: maktabdoshlar uchun, yashil rangda, 3 bo'limli». Qaysi biri yaxshiroq sayt beradi va nega?", ru: "«Сделай сайт» и «Сайт нашей футбольной команды: для одноклассников, зелёный, 3 раздела». Какой даст сайт лучше и почему?" })}
    options={[
      { uz: "Birinchisi — Gemini o'zi eng yaxshisini tanlaydi", ru: "Первый — Gemini сам выберет лучшее" },
      { uz: "Ikkinchisi — unda nima, kim uchun va rang aytilgan", ru: "Второй — в нём сказано что, для кого и цвет" },
      { uz: "Birinchisi — qisqa prompt tezroq javob oladi", ru: "Первый — короткий промпт получит ответ быстрее" },
      { uz: "Ikkinchisi — unda so'zlar ko'proq va uzunroq", ru: "Второй — в нём больше и длиннее слова" }
    ]}
    correctIdx={INLINE_KEYS.s4}
    explainCorrect={{ uz: "Gemini aytilganini yasaydi: qanday sayt, kim uchun va qanday rangda.", ru: "Gemini делает то, что сказано: какой сайт, для кого и какого цвета." }}
    explainWrong={{
      0: { uz: "Aytilmaganini Gemini o'zicha tanlaydi — sizniki chiqmaydi.", ru: "Несказанное Gemini выберет сам — получится не ваше." },
      2: { uz: "Tezlik emas — kerakli sayt chiqishi muhim.", ru: "Важна не скорость, а нужный сайт." },
      3: { uz: "Uzunlik emas — kerakli qismlar borligi muhim.", ru: "Важна не длина, а нужные части." },
      default: { uz: "Qaytadan o'ylab ko'ring.", ru: "Подумайте ещё раз." }
    }}
  />;
};
var TEKSHIR5 = [
  { uz: "Sarlavhada promptdagi nom bormi?", ru: "Есть ли в заголовке название из промпта?" },
  { uz: "Sarlavha ostidagi gap «kim uchun»dagi odamlarga qaratilganmi?", ru: "Фраза под заголовком обращена к людям из «Для кого»?" },
  { uz: "Asosiy rang promptdagidekmi?", ru: "Основной цвет как в промпте?" },
  { uz: "Promptdagi bo'limlar bormi: raqamlar va oxirgi bo'lim?", ru: "Есть ли разделы из промпта: числа и последний раздел?" }
];
var QISM5 = [{ n: { uz: "Sarlavha", ru: "Заголовок" }, a: { uz: "Sarlavhani", ru: "Заголовок" } }, { n: { uz: "Gap", ru: "Фраза" }, a: { uz: "Sarlavha ostidagi gapni", ru: "Фразу под заголовком" } }, { n: { uz: "Rang", ru: "Цвет" }, a: { uz: "Asosiy rangni", ru: "Основной цвет" } }, { n: { uz: "Bo'limlar", ru: "Разделы" }, a: { uz: "Bo'limlarni", ru: "Разделы" } }];
var nusxala = async (matn) => {
  try {
    await navigator.clipboard.writeText(matn);
    return true;
  } catch (_) {
  }
  try {
    const t = document.createElement("textarea");
    t.value = matn;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(t);
    return ok;
  } catch (_) {
    return false;
  }
};
function PromptKarta5({ g, ochiq, setOchiq }) {
  const qatorlar = promptQatorlari(g, __lang2);
  const [nusxa, setNusxa] = useState8(false);
  const bos = async () => {
    const ok = await nusxala(promptMatni(g, __lang2));
    if (ok) {
      setNusxa(true);
      setTimeout(() => setNusxa(false), 2e3);
    }
  };
  const chip = (k, matn) => <button type="button" className={cx3("sy-chip", ochiq === k && "on")} onClick={() => setOchiq(ochiq === k ? null : k)}>{matn}</button>;
  const ichi = (q) => {
    if (q.k === "nima") return __lang2 === "ru" ? <>{"Что: «"}{chip("nom", q.q.nom)}{"» — одностраничный сайт "}{chip("mavzu", q.q.mavzu)}{"."}</> : <>{"Nima: «"}{chip("nom", q.q.nom)}{"» — "}{chip("mavzu", q.q.mavzu)}{" uchun bitta sahifali sayt."}</>;
    if (q.k === "kim") return <>{tr3({ uz: "Kim uchun: ", ru: "Для кого: " })}{chip("kim", q.q.kim)}{"."}</>;
    if (q.k === "korinish") {
      const [b, e] = q.matn.split(q.q.rang);
      return <>{b}{chip("rang", q.q.rang)}{e}</>;
    }
    return q.matn;
  };
  return <div className="sy-pk5">
      <div className="sy-pk5-bosh"><span className="sy-pk3-kim">{tr3({ uz: "Siz → Gemini", ru: "Вы → Gemini" })}</span><b>{tr3({ uz: "Promptingiz", ru: "Ваш промпт" })}</b>
        <button type="button" className={cx3("sy-nusxa", nusxa && "ok")} onClick={bos}>{nusxa ? tr3({ uz: "Nusxalandi ✓", ru: "Скопировано ✓" }) : tr3({ uz: "Nusxalash", ru: "Скопировать" })}</button></div>
      <div className="sy-pk5-t">
        {qatorlar.map((q) => <p key={q.k} className="sy-pk5-q" style={{ "--qr": QISM_RANG[q.k] || "transparent" }}>{q.k !== "bosh" && q.k !== "talab" && <i aria-hidden="true" />}{ichi(q)}</p>)}
      </div>
    </div>;
}
function Tekshirish5({ s5, set }) {
  const [sayt, setSayt] = useState8(s5.joriy || 0);
  const jav = s5.jav && s5.jav[sayt] || [null, null, null, null];
  const yoz = (i, v) => set((p) => {
    const a = p.s5 && p.s5.jav || [[null, null, null, null], [null, null, null, null]];
    const n = a.map((r) => [...r]);
    n[sayt][i] = v;
    return { s5: { ...p.s5 || {}, jav: n, joriy: sayt } };
  });
  const tugadi = jav.every((v) => v != null);
  const ha = jav.filter((v) => v === "ha").length;
  const yoqI = jav.findIndex((v) => v === "yoq");
  const natija = (r) => {
    const t = r.every((v) => v != null);
    return t ? `${r.filter((v) => v === "ha").length} / 4` : null;
  };
  const yoqMi = !!s5.yoq;
  return <div className="sy-tk5">
      <div className="sy-tk5-bosh"><b>{tr3({ uz: "Proyektordagi saytni tekshiring", ru: "Проверьте сайт на проекторе" })}</b><span className="sy-tk5-yorliq">{tr3({ uz: "Gemini javobi · proyektorda", ru: "Ответ Gemini · на проекторе" })}</span></div>
      <div className="sy-tablar">
        {[0, 1].map((i) => {
    const n = natija(s5.jav && s5.jav[i] || [null]);
    return <button key={i} type="button" className={cx3("sy-tab", sayt === i && "on")} onClick={() => setSayt(i)}>{tr3({ uz: `${i + 1}-sayt`, ru: `Сайт ${i + 1}` })}{n ? `: ${n}` : ""}</button>;
  })}
      </div>
      {yoqMi ? <p className="sy-tk5-yoq">{tr3({ uz: "Ustoz saytni keyinroq ko'rsatadi — darsni davom ettiring.", ru: "Преподаватель покажет сайт позже — продолжайте урок." })}</p> : <>
          <ol className="sy-tk5-r">
            {TEKSHIR5.map((t, i) => <li key={i} className={cx3(jav[i] === "ha" && "ha", jav[i] === "yoq" && "yoq")}>
                <span className="sy-tk5-s">{jav[i] === "ha" ? "✓" : jav[i] === "yoq" ? "—" : i + 1}</span>
                <span className="sy-tk5-t">{tr3(t)}</span>
                <span className="sy-tk5-b">
                  <button type="button" className={cx3("sy-ha", jav[i] === "ha" && "on")} aria-pressed={jav[i] === "ha"} onClick={() => yoz(i, "ha")}>{tr3({ uz: "Ha", ru: "Да" })}</button>
                  <button type="button" className={cx3("sy-yoq", jav[i] === "yoq" && "on")} aria-pressed={jav[i] === "yoq"} onClick={() => yoz(i, "yoq")}>{tr3({ uz: "Yo'q", ru: "Нет" })}</button>
                </span>
              </li>)}
          </ol>
          {tugadi && (ha === 4 ? <p className="sy-tk5-n ok">{tr3({ uz: "Gemini promptdagi to'rt qismni ham bajardi — aniq prompt shunday ishlaydi.", ru: "Gemini выполнил все четыре части промпта — так работает точный промпт." })}</p> : <p className="sy-tk5-n">{tr3({ uz: `Gemini 4 qismdan ${ha} tasini bajardi. ${tr3(QISM5[yoqI].n)} bajarilmagan — Gemini'ga alohida yoziladi: «${tr3(QISM5[yoqI].a)} promptdagidek qil, qolgani o'zgarmasin».`, ru: `Gemini выполнил ${ha} из 4 частей. «${tr3(QISM5[yoqI].n)}» не выполнено — Gemini пишут отдельно: «${tr3(QISM5[yoqI].a)} сделай как в промпте, остальное не меняй».` })}</p>)}
        </>}
      {!yoqMi && !tugadi && <button type="button" className="sy-matnli" onClick={() => set((p) => ({ s5: { ...p.s5 || {}, yoq: true } }))}>{tr3({ uz: "Proyektorda sayt yo'q", ru: "На проекторе нет сайта" })}</button>}
    </div>;
}
var Screen5 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g0 = goyaOl(c.h);
  const g = goyaYoki(g0);
  const s5 = c.h.s5 || {};
  const [ochiq, setOchiq] = useState8(null);
  const birinchi = s5.jav && s5.jav[0] && s5.jav[0].every((v) => v != null);
  const ikkinchi = s5.jav && s5.jav[1] && s5.jav[1].every((v) => v != null);
  useEffect9(() => {
    if (birinchi || ikkinchi) c.qosh("s5-tekshir");
  }, [birinchi, ikkinchi]);
  const ozgar = (patch) => c.set((p) => ({ goya: { ...goyaYoki(goyaOl(p)), ...patch } }));
  return <Stage eyebrow={tr3({ uz: "Amaliyot · prompt", ru: "Практика · промпт" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr3({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
      <div className="sy-s5">
        <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval={false}
    sarlavha={tr3({ uz: <>G'oyangizdan yig'ilgan <span className="italic" style={{ color: T3.accent }}>aniq prompt</span></>, ru: <><span className="italic" style={{ color: T3.accent }}>Точный промпт</span>, собранный из вашей идеи</> })}
    mentor={<Mentor>{tr3({ uz: "Prompt g'oyangizdan yig'ildi: rangli so'zni bossangiz, tanlovni o'zgartirasiz. Ustoz ikki o'quvchining promptini proyektorda Gemini'ga yuboradi.", ru: "Промпт собран из вашей идеи: нажмите цветное слово — измените выбор. Промпты двух учеников преподаватель отправит в Gemini на проекторе." })}</Mentor>}
    harakat={<div className="sy-s5-chap">
              <PromptKarta5 g={g} ochiq={ochiq} setOchiq={setOchiq} />
              {ochiq && <div className="q-karta sy-chip-panel"><GoyaTanlov g={{ ...g0, ...g }} ixcham faqat={ochiq === "mavzu" ? "mavzu" : ochiq} ozgar={(patch) => ozgar(patch)} /></div>}
              <p className="sy-izoh-q">{tr3({ uz: "Talablar — tayyor qator: kod bitta faylda bo'lishini va saytga shaxsiy ma'lumot yozilmasligini aytadi.", ru: "Требования — готовая строка: говорит, что код в одном файле и что личные данные на сайт не пишутся." })}</p>
              <p className="sy-izoh-q xira">{tr3({ uz: "Proyektorda ustoz shu ekranni ochadi va o'quvchining tanlovlarini shu so'zlarda belgilaydi — prompt o'sha zahoti yig'iladi.", ru: "На проекторе преподаватель открывает этот экран и отмечает выбор ученика в этих словах — промпт собирается сразу." })}</p>
            </div>}
    vizual={<Tekshirish5 s5={s5} set={c.set} />}
  />
      </div>
    </Stage>;
};
var TOPSHIRIQ = [
  { k: "sarlavha", n: { uz: "Sarlavha", ru: "Заголовок" }, y: (q) => ({ uz: `${q}-qatorda \`<h1>\` ichidagi «Sayt nomi» o'rniga saytingiz nomini yozing.`, ru: `В строке ${q} вместо «Название сайта» внутри \`<h1>\` напишите название своего сайта.` }), chip: (g) => ({ uz: `G'oyangizda: «${g.nom}»`, ru: `В вашей идее: «${g.nom}»` }), sabab: { uz: "Sarlavha o'zgardi — matn `<h1>` teglari orasida turadi.", ru: "Заголовок изменился — текст стоит между тегами `<h1>`." } },
  { k: "rang", n: { uz: "Rang", ru: "Цвет" }, y: (q) => ({ uz: `${q}-qatorda \`gray\` o'rniga asosiy rangni yozing.`, ru: `В строке ${q} вместо \`gray\` напишите основной цвет.` }), chip: (g) => ({ uz: `G'oyangizda: \`${g.rang}\``, ru: `В вашей идее: \`${g.rang}\`` }), sabab: { uz: "Rang o'zgardi — `--main` bir joyda yozilgan, uni sarlavha foni, tugma yozuvi va raqamlar ishlatadi.", ru: "Цвет изменился — `--main` записан в одном месте, его берут фон шапки, надпись кнопки и числа." } },
  { k: "tugma", n: { uz: "Tugma", ru: "Кнопка" }, y: (q) => ({ uz: `${q}-qatorda «Tugma matni» o'rniga o'z yozuvingizni yozing.`, ru: `В строке ${q} вместо «Текст кнопки» напишите свою надпись.` }), sabab: { uz: "Tugma yozuvi o'zgardi — u `<a>` teglari orasida turadi.", ru: "Надпись кнопки изменилась — она стоит между тегами `<a>`." } },
  { k: "rasm", n: { uz: "Rasm", ru: "Картинка" }, y: (q) => ({ uz: `${q}-qatorda \`photo.svg\` o'rniga galereyadagi rasm nomini yozing.`, ru: `В строке ${q} вместо \`photo.svg\` напишите имя картинки из галереи.` }), sabab: { uz: "Rasm almashdi — sayt rasmni `src` dagi nomga qarab oladi.", ru: "Картинка сменилась — сайт берёт картинку по имени в `src`." } }
];
var COIN6 = { sarlavha: "s6-sarlavha", rang: "s6-rang", tugma: "s6-tugma", rasm: "s6-rasm" };
var QATOR_BOSH = { sarlavha: 25, rang: 3, tugma: 27, rasm: 24 };
var Screen6 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const g = goyaYoki(goyaOl(c.h));
  const M = MAVZU[g.mavzu];
  const boshKod = useMemo5(() => saytKodi(g.mavzu, g.kim, {}, __lang2), [g.mavzu, g.kim]);
  const kod = typeof c.h.kod === "string" ? c.h.kod : boshKod;
  const [jonli, setJonli] = useState8(kod);
  const [doc, setDoc] = useState8(() => saytHujjat(kod));
  const [sabab, setSabab] = useState8(null);
  const [eslat, setEslat] = useState8(null);
  const [yorliq, setYorliq] = useState8("kod");
  const [qaytar, setQaytar] = useState8(false);
  const kodRef = useRef8(null);
  const tel = useTelO({ en: 190, bal: 400, ayir: 500, min: 220 }, { en: 250, bal: 420 });
  const r = useMemo5(() => saytTekshir(jonli, __lang2), [jonli]);
  const oldin = useRef8(r);
  useEffect9(() => {
    const t = setTimeout(() => {
      setDoc(saytHujjat(jonli));
      if (jonli !== c.h.kod) c.set({ kod: jonli });
    }, 300);
    return () => clearTimeout(t);
  }, [jonli]);
  useEffect9(() => {
    for (const t of TOPSHIRIQ) {
      if (r[t.k].ok && !oldin.current[t.k].ok) setSabab(t.k);
      if (r[t.k].ok) c.qosh(COIN6[t.k]);
    }
    oldin.current = r;
  }, [r]);
  const belgi = useMemo5(() => joylar(jonli).map((j) => ({ ...j, ok: r[j.k] && r[j.k].ok, yon: eslat && eslat.k === j.k })), [jonli, r, eslat]);
  const qator = (k) => r.oqi.qator[k === "sarlavha" ? "nom" : k] || QATOR_BOSH[k];
  const sur = (k) => {
    setYorliq("kod");
    setTimeout(() => kodSur(kodRef.current, qator(k)), 30);
  };
  const nusxaRasm = async (id) => {
    await nusxala(id + ".svg");
    const eski = r.oqi.rasm || "photo.svg";
    setEslat({ k: "rasm", t: tr3({ uz: `\`${id}.svg\` nusxalandi — ${qator("rasm")}-qatorda \`${qisqa(eski, 20)}\` o'rniga qo'ying.`, ru: `\`${id}.svg\` скопировано — вставьте в строке ${qator("rasm")} вместо \`${qisqa(eski, 20)}\`.` }) });
    sur("rasm");
  };
  const nusxaRang = async (kodRang) => {
    await nusxala(kodRang);
    setEslat({ k: "rang", t: tr3({ uz: `\`${kodRang}\` nusxalandi — ${qator("rang")}-qatorda \`${qisqa(r.oqi.rang || "gray", 20)}\` o'rniga qo'ying.`, ru: `\`${kodRang}\` скопировано — вставьте в строке ${qator("rang")} вместо \`${qisqa(r.oqi.rang || "gray", 20)}\`.` }) });
    sur("rang");
  };
  const soni = r.soni;
  const tayyor = soni === 4;
  const qolgan = TOPSHIRIQ.filter((t) => !r[t.k].ok).map((t) => tr3(t.n).toLowerCase());
  const vazifa = <div className="sy-topsh">
      <span className="q-yorliq">{tr3({ uz: "Topshiriqlar", ru: "Задания" })}</span>
      <ol className="sy-topsh-r">
        {TOPSHIRIQ.map((t, i) => {
    const h = r[t.k];
    return <li key={t.k} className={cx3(h.ok && "ok", sabab === t.k && "yangi")}>
              <span className="sy-topsh-n">{h.ok ? "✓" : i + 1}</span>
              <div className="sy-topsh-b">
                <span className="sy-topsh-bosh"><b>{tr3(t.n)}</b>{t.chip && !h.ok && <span className="sy-topsh-chip">{fmtCode(tr3(t.chip(g)))}</span>}</span>
                {
      /* Boshlang'ich holatda — yo'riq; o'zgartirilgach — tekshiruv (haqiqiy qiymat bilan): bir gap bir joyda */
    }
                {!h.ok && /hali/.test(h.t) ? <span className="sy-topsh-y">{fmtCode(tr3(t.y(qator(t.k))))}</span> : <span className={cx3("sy-topsh-h", h.ok ? "ok" : "err")}>{fmtCode(h.t)}</span>}
                {t.k === "rang" && !h.ok && <span className="sy-topsh-ranglar">{RANGLAR.map((x) => <button key={x.kod} type="button" className="sy-kv" style={{ "--r": x.hex }} onClick={() => nusxaRang(x.kod)} title={x.kod} aria-label={x.kod}><i aria-hidden="true" /></button>)}</span>}
                {sabab === t.k && h.ok && <span className="sy-topsh-sabab">{fmtCode(tr3(t.sabab))}</span>}
              </div>
            </li>;
  })}
      </ol>
      <div className="sy-gal">
        <span className="sy-gal-y">{tr3({ uz: "Rasmlar", ru: "Картинки" })}</span>
        <div className="sy-gal-r">
          {M.rasm.map((id) => <button key={id} type="button" className={cx3("sy-gal-k", r.rasm.v === id && "on")} onClick={() => nusxaRasm(id)}>
              <img src={rasmUrl(id)} alt="" /><code>{id}.svg</code><span>{tx2(RASM_NOMI[id])}</span>
            </button>)}
        </div>
      </div>
      {eslat && <p className="sy-eslat">{fmtCode(eslat.t)}</p>}
      <p className={cx3("sy-tekshir6", tayyor && "ok")}>{tayyor ? tr3({ uz: `Saytingiz tayyor: «${r.sarlavha.v}» ✓ Saqlandi`, ru: `Ваш сайт готов: «${r.sarlavha.v}» ✓ Сохранено` }) : tr3({ uz: `Bajarildi: ${soni} / 4 — ${qolgan.join(" va ")} qoldi`, ru: `Сделано: ${soni} / 4 — осталось: ${qolgan.join(", ")}` })}</p>
      {tayyor && <p className="q-xulosa sy-xul6">{fmtCode(tr3({ uz: "Matn HTML'da, rang CSS'da. Gemini kodida ham shu joylarni topib, o'zingiz o'zgartirasiz.", ru: "Текст — в HTML, цвет — в CSS. В коде Gemini вы тоже сами найдёте эти места и измените их." }))}</p>}
    </div>;
  const yordam = <details className="sy-yordam">
      <summary>{tr3({ uz: "Yordam", ru: "Помощь" })}</summary>
      <p>{fmtCode(tr3({ uz: "Matn — teglar orasida: `<h1>Sayt nomi</h1>`. Rang — `--main:` dan keyingi so'z, nuqtali vergulgacha. Rasm — qo'shtirnoq ichidagi nom: qo'shtirnoqlarni o'chirmang. Kod buzilsa, «Qolipni qaytarish» uni boshlang'ich holatga qaytaradi.", ru: "Текст — между тегами: `<h1>Название сайта</h1>`. Цвет — слово после `--main:`, до точки с запятой. Картинка — имя в кавычках: не удаляйте кавычки. Если код сломался, «Вернуть шаблон» вернёт его в начальное состояние." }))}</p>
    </details>;
  const ong = <div className={cx3("sy-s6-ong", yorliq === "tel" && "tel")}>
      <div className="sy-tablar sy-s6-tab">
        <button type="button" className={cx3("sy-tab", yorliq === "kod" && "on")} onClick={() => setYorliq("kod")}>{tr3({ uz: "Kod", ru: "Код" })}</button>
        <button type="button" className={cx3("sy-tab", yorliq === "tel" && "on")} onClick={() => setYorliq("tel")}>{tr3({ uz: "Telefon", ru: "Телефон" })}</button>
      </div>
      <div className="sy-s6-kod">
        <KodOyna
    kod={jonli}
    belgi={belgi}
    tahrir
    onKod={setJonli}
    kodRef={kodRef}
    yorliq={tr3({ uz: "sayt qolipi", ru: "шаблон сайта" })}
    ong={<button type="button" className="sy-qaytar" onClick={() => setQaytar(true)}>{tr3({ uz: "Qolipni qaytarish", ru: "Вернуть шаблон" })}</button>}
  />
        {qaytar && <div className="sy-tasdiq" role="dialog">
            <p>{tr3({ uz: "Kod boshlang'ich holatga qaytadi, o'zgarishlaringiz o'chadi.", ru: "Код вернётся в начальное состояние, ваши изменения удалятся." })}</p>
            <span><button type="button" className="sy-tugma2" onClick={() => {
    setJonli(boshKod);
    setQaytar(false);
    setEslat(null);
    setSabab(null);
  }}>{tr3({ uz: "Qaytarish", ru: "Вернуть" })}</button><button type="button" className="sy-matnli" onClick={() => setQaytar(false)}>{tr3({ uz: "Bekor qilish", ru: "Отмена" })}</button></span>
          </div>}
        <p className="sy-izoh-q">{fmtCode(tr3({ uz: "Bu qolip HTML va CSS'da yozilgan. Gemini kodi ham shunday teglardan iborat: `<h1>`, `<a>`, `<img>`, `<style>`.", ru: "Этот шаблон написан на HTML и CSS. Код Gemini состоит из таких же тегов: `<h1>`, `<a>`, `<img>`, `<style>`." }))}</p>
      </div>
      <div className="sy-s6-tel">
        <Telefon en={tel.en} bal={tel.bal} html={doc} nom="saytim" />
        <p className="sy-izoh-q">{tr3({ uz: "Telefon ko'rinishi · har o'zgarishda yangilanadi", ru: "Вид на телефоне · обновляется при каждом изменении" })}</p>
      </div>
    </div>;
  return <Stage eyebrow={tr3({ uz: "Amaliyot · kod", ru: "Практика · код" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tayyor} label={tayyor ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : tr3({ uz: "Avval 4 joyni o'zgartiring", ru: "Сначала измените 4 места" })} onClick={onNext} /></>}>
      <div className="sy-s6">
        <QKod
    sarlavha={tr3({ uz: <>Sayt kodida <span className="italic" style={{ color: T3.accent }}>4 joyni</span> o'zgartiring</>, ru: <>Измените <span className="italic" style={{ color: T3.accent }}>4 места</span> в коде сайта</> })}
    mentor={<Mentor>{tr3({ uz: "Bu — dars beradigan sayt qolipi: mavzusi va gapi g'oyangizdan olingan. Har o'zgarishdan keyin o'ngdagi telefon darhol yangilanadi.", ru: "Это шаблон сайта от урока: тема и фраза взяты из вашей идеи. После каждого изменения телефон справа сразу обновляется." })}</Mentor>}
    vazifa={vazifa}
    yordam={yordam}
    {...{ [QKOD_ONG]: ong }}
  />
      </div>
    </Stage>;
};
var QKOD_ONG = "muharrir";
var PARCHA_QATOR = [3, 5, 9, 10, 11, 12, null, 27];
var parchaYasa = (til) => {
  const L = saytKodi(NAMUNA_MAVZU, 0, {}, til).split("\n");
  return PARCHA_QATOR.map((q) => q ? L[q - 1] : "  ⋯");
};
var PARCHA_T = { uz: parchaYasa("uz"), ru: parchaYasa("ru") };
var rangliYasa = (P) => P.map((l, i) => PARCHA_QATOR[i] === 27 ? highlight(l, "html") : highlight(l, "css")).join("\n");
var PARCHA_RANGLI_T = { uz: rangliYasa(PARCHA_T.uz), ru: rangliYasa(PARCHA_T.ru) };
var Screen7 = (props) => {
  const c = useSayt();
  const onAnswer = (i, d) => {
    props.onAnswer(i, d);
    if (d && d.correct === true) c.qosh("s7-savol");
  };
  const savol = <span className="sy-savol7">
      <span>{tr3({ uz: "Tugma foni oq. Uni sariq qilmoqchisiz. Qolipning qaysi qatorini o'zgartirasiz?", ru: "Фон кнопки белый. Вы хотите сделать его жёлтым. Какую строку шаблона измените?" })}</span>
      <KodOyna kod={tr3(PARCHA_T).join("\n")} rangli={tr3(PARCHA_RANGLI_T)} qatorlar={PARCHA_QATOR.map((q) => q ? q : "")} fayl="index.html" yorliq={tr3({ uz: "qolipdan", ru: "из шаблона" })} sinf="sy-kod-parcha" />
    </span>;
  return <QuestionScreen
    {...props}
    onAnswer={onAnswer}
    idx={1}
    scope="module-mikro"
    eyebrow={tr3({ uz: "2-savol", ru: "Вопрос 2" })}
    question={savol}
    questionText={ou({ uz: "Tugma foni oq. Uni sariq qilmoqchisiz. Qolipning qaysi qatorini o'zgartirasiz?", ru: "Фон кнопки белый. Вы хотите сделать его жёлтым. Какую строку шаблона измените?" })}
    options={[{ uz: "3-qator", ru: "Строка 3" }, { uz: "5-qator", ru: "Строка 5" }, { uz: "11-qator", ru: "Строка 11" }, { uz: "27-qator", ru: "Строка 27" }]}
    correctIdx={INLINE_KEYS.s7}
    explainCorrect={{ uz: "Tugma foni — `.btn { }` ichidagi `background` qatorida.", ru: "Фон кнопки — в строке `background` внутри `.btn { }`." }}
    explainWrong={{
      0: { uz: "`--main` — asosiy rang: sarlavha foni va tugma yozuvi.", ru: "`--main` — основной цвет: фон шапки и надпись кнопки." },
      1: { uz: "Bu — sarlavha qismining foni, tugmaniki emas.", ru: "Это фон шапки, а не кнопки." },
      3: { uz: "Bu — HTML qatori: tugma yozuvi, rangi emas.", ru: "Это строка HTML: надпись кнопки, а не её цвет." },
      default: { uz: "Qaytadan o'ylab ko'ring.", ru: "Подумайте ещё раз." }
    }}
  />;
};
var PASTKI = { uz: '<p style="font: 12px Arial, sans-serif; color: #8A93A3; text-align: center; margin: 4px 0 22px;">Bu sayt CoddyCamp sinov darsida yasalgan.</p>', ru: '<p style="font: 12px Arial, sans-serif; color: #8A93A3; text-align: center; margin: 4px 0 22px;">Этот сайт сделан на пробном уроке CoddyCamp.</p>' };
var linkSahifa = (data) => saytHujjat(dataKodi(data), { pastki: tr3(PASTKI) });
function useSaytData() {
  const c = useSayt();
  const g = goyaYoki(goyaOl(c.h));
  const kod = typeof c.h.kod === "string" ? c.h.kod : null;
  const data = useMemo5(() => saytData(kod, g, __lang2), [kod, g.mavzu, g.kim, g.nom, g.rang]);
  const r = useMemo5(() => kod ? saytTekshir(kod, __lang2) : null, [kod]);
  return { g, kod, data, r };
}
var Screen8 = ({ screen, onNext, onPrev, goTo }) => {
  const c = useSayt();
  const { kod, data, r } = useSaytData();
  const hv = useMemo5(() => havolaYasa("sayt.html", data), [data]);
  const link = hv.havola;
  const [nusxa, setNusxa] = useState8(false);
  const ochildi = !!c.h.telefon;
  const raqam = raqamBor(data.n) || raqamBor(data.g) || raqamBor(data.t);
  const qolganlar = r ? TOPSHIRIQ.filter((t) => !r[t.k].ok).map((t) => tr3(t.n).toLowerCase()) : [];
  const tel = useTelO({ en: 214, bal: 400, ayir: 485, min: 230 }, { en: 250, bal: 420 });
  const html = useMemo5(() => linkSahifa(data), [data]);
  const M = MAVZU[data.m];
  const bajardi = () => {
    c.set({ telefon: true });
    c.qosh("s8-telefon");
  };
  const nusxaLink = async () => {
    const ok = await nusxala(link);
    if (ok) {
      setNusxa(true);
      setTimeout(() => setNusxa(false), 2e3);
    }
    c.qosh("s8-telefon");
  };
  return <Stage eyebrow={tr3({ uz: "Natija · telefonda", ru: "Результат · на телефоне" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr3({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
      <div className="sy-s8">
        <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    sarlavha={tr3({ uz: <>Saytingizni <span className="italic" style={{ color: T3.accent }}>telefonda</span> oching</>, ru: <>Откройте сайт <span className="italic" style={{ color: T3.accent }}>на телефоне</span></> })}
    mentor={<Mentor>{tr3({ uz: "Telefon kamerasini QR kodga qarating — sayt brauzerda ochiladi. Linkni olgan har kim saytni ko'radi, shuning uchun unda faqat sayt matni bor.", ru: "Наведите камеру телефона на QR-код — сайт откроется в браузере. Сайт увидит любой, у кого есть ссылка, поэтому в ней только текст сайта." })}</Mentor>}
    harakat={<div className="q-karta sy-qr-k">
              {!kod && <p className="sy-ogoh">{tr3({ uz: "Bu — g'oyangizdan yig'ilgan namuna. Kodda 4 joyni o'zgartirsangiz, shu yerda o'z saytingiz chiqadi.", ru: "Это образец, собранный из вашей идеи. Измените 4 места в коде — здесь появится ваш сайт." })}</p>}
              {kod && qolganlar.length > 0 && !raqam && <p className="sy-ogoh">{tr3({ uz: `${qolganlar.length} ta joy hali qolipda: ${qolganlar.join(", ")} — o'zgartirsangiz, link ham yangilanadi.`, ru: `Ещё в шаблоне (${qolganlar.length}): ${qolganlar.join(", ")} — измените, и ссылка тоже обновится.` })} <button type="button" className="sy-matnli" onClick={() => goTo && goTo(6)}>{tr3({ uz: "Kodga qaytish", ru: "Вернуться к коду" })}</button></p>}
              <div className="sy-qr-qator">
                {raqam ? <div className="sy-qr-yoq">
                    <p>{tr3({ uz: "Sarlavhada telefon raqamga o'xshash son bor — uni olib tashlang: link ochiq.", ru: "В заголовке число, похожее на номер телефона, — уберите его: ссылка открыта всем." })}</p>
                    <button type="button" className="sy-tugma2" onClick={() => goTo && goTo(6)}>{tr3({ uz: "Kodga qaytish", ru: "Вернуться к коду" })}</button>
                  </div> : <div className="sy-qr-joy"><QrKod matn={hv} til={__lang2} /></div>}
                <div className="sy-linkda">
                  <span className="q-yorliq">{tr3({ uz: "Linkda nima bor", ru: "Что в ссылке" })}</span>
                  <dl>
                    <dt>{tr3({ uz: "Mavzu", ru: "Тема" })}</dt><dd>{tx2(M.karta)}</dd>
                    <dt>{tr3({ uz: "Sarlavha", ru: "Заголовок" })}</dt><dd>{data.n}</dd>
                    <dt>{tr3({ uz: "Sarlavha ostidagi gap", ru: "Фраза под заголовком" })}</dt><dd>{data.g}</dd>
                    <dt>{tr3({ uz: "Asosiy rang", ru: "Основной цвет" })}</dt><dd><i className="sy-dd-rang" style={{ background: RANG[data.r] && RANG[data.r].hex || data.r }} />{data.r}</dd>
                    <dt>{tr3({ uz: "Tugma", ru: "Кнопка" })}</dt><dd>{data.t}</dd>
                    <dt>{tr3({ uz: "Rasm", ru: "Картинка" })}</dt><dd><img src={rasmUrl(data.p)} alt="" />{tx2(RASM_NOMI[data.p])}</dd>
                  </dl>
                </div>
              </div>
              {!raqam && <div className="sy-qr-past">
                  <code className="sy-link" title={link}>{link}</code>
                  <div className="sy-qr-tugmalar">
                    <button type="button" className={cx3("sy-tel", ochildi && "ok")} onClick={bajardi}>{ochildi ? tr3({ uz: "✓ Saytingiz telefoningizda", ru: "✓ Сайт у вас в телефоне" }) : tr3({ uz: "Telefonimda ochildi", ru: "Открылось на телефоне" })}</button>
                    <button type="button" className={cx3("sy-nusxa", nusxa && "ok")} onClick={nusxaLink}>{nusxa ? tr3({ uz: "Link nusxalandi ✓", ru: "Ссылка скопирована ✓" }) : tr3({ uz: "Linkni nusxalash", ru: "Скопировать ссылку" })}</button>
                  </div>
                  {hv.ogohlantirish && <p className="sy-ogoh">{tx2(hv.ogohlantirish)}</p>}
                  {ochildi && <p className="sy-sabab">{tr3({ uz: "Sayt linkning o'zidan yig'ildi — internetda alohida saqlanmagan.", ru: "Сайт собран из самой ссылки — в интернете отдельно не хранится." })}</p>}
                </div>}
              <p className="sy-izoh-q chap">{tr3({ uz: "Ota-onangiz ham o'z telefonida skanerlashi mumkin.", ru: "Родители тоже могут отсканировать на своём телефоне." })} {tr3({ uz: "Link hech qayerga yuborilmaydi: sayt ma'lumoti linkning o'zida turadi.", ru: "Ссылка никуда не отправляется: данные сайта хранятся в самой ссылке." })}</p>
            </div>}
    vizual={<div className="sy-s8-tel"><Telefon en={tel.en} bal={tel.bal} html={html} manzil="coddycamp-sinov.vercel.app" nom={data.n} className={ochildi ? "yon" : ""} key={ochildi ? "y" : "n"} /></div>}
  />
      </div>
    </Stage>;
};
var ScreenCoddyCamp = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  return <Stage eyebrow={tr3({ uz: "CoddyCamp", ru: "CoddyCamp" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr3({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
    <QNatija
    sarlavha={tr3({ uz: <>CoddyCamp'da o'qish <span className="italic" style={{ color: T3.accent }}>qanday o'tadi</span>?</>, ru: <>Как проходит <span className="italic" style={{ color: T3.accent }}>учёба в CoddyCamp</span>?</> })}
    mentor={<Mentor>{tr3({ uz: "Ustozingiz bilan tanishing va to'rt bo'limni bosib ko'ring. Coin do'konida bugun nechta vazifa bajarganingiz ham turibdi.", ru: "Познакомьтесь с преподавателем и понажимайте четыре раздела. В магазине коинов видно и сколько заданий вы сегодня выполнили." })}</Mentor>}
    karta={<CoddyCampBlok til={__lang2} toplam="bitiruv" vazifalar={c.soni} />}
  />
  </Stage>;
};
var XR = { okean: "#CFE5F5", okeanMatn: "#4F7EA6", quruq: "#E9E5DA", aqsh: "#FFF7E3", chegara: "#B9A57A", vodiy: "#3FA34D", pin: "#1D2433" };
var xy = (lon, lat) => [Math.round((lon + 126) * 0.788 * 7.6 * 10) / 10, Math.round((50.5 - lat) * 7.6 * 10) / 10];
var AQSH = [
  [-124.7, 48.4],
  [-123, 49],
  [-95.2, 49],
  [-95.2, 49.4],
  [-89.5, 48],
  [-84.8, 46.5],
  [-82.5, 45.3],
  [-82.4, 43],
  [-79, 43.3],
  [-76.2, 44.2],
  [-74.7, 45],
  [-71.5, 45],
  [-70, 46.7],
  [-69.2, 47.4],
  [-67.8, 47.1],
  [-67, 44.8],
  [-70.6, 43.1],
  [-70, 41.8],
  [-71.8, 41.3],
  [-73.9, 40.6],
  [-74, 39.7],
  [-75.5, 38.5],
  [-76, 37],
  [-75.5, 35.2],
  [-77.9, 33.9],
  [-79.9, 32.7],
  [-81.4, 30.4],
  [-80, 26.9],
  [-80.4, 25.2],
  [-81.8, 26.1],
  [-82.7, 28],
  [-83.9, 29.9],
  [-85.4, 29.7],
  [-87.6, 30.3],
  [-89.6, 30.2],
  [-89.4, 29.1],
  [-91.5, 29.5],
  [-93.8, 29.7],
  [-95, 29.2],
  [-97.2, 27.6],
  [-97.4, 25.9],
  [-99.5, 27.5],
  [-101.4, 29.8],
  [-103, 29],
  [-104.5, 29.6],
  [-106.5, 31.8],
  [-108.2, 31.8],
  [-108.2, 31.3],
  [-111.1, 31.3],
  [-114.8, 32.5],
  [-117.1, 32.5],
  [-118.5, 34],
  [-120.6, 34.6],
  [-121.9, 36.6],
  [-122.5, 37.8],
  [-123.8, 39.5],
  [-124.4, 40.4],
  [-124.2, 42],
  [-124, 46.3]
];
var yol = (pts) => pts.map((p, i) => {
  const [x, y] = xy(p[0], p[1]);
  return (i ? "L" : "M") + x + " " + y;
}).join(" ") + " Z";
var XR_W = 400;
var XR_H = 230;
var TINCH = (() => {
  const g = AQSH.slice(51).concat([AQSH[0]]).reverse();
  const p = [[-126, 50.5]].concat([[-124.7, 50.5]]).map((q) => xy(q[0], q[1]));
  const s = g.map((q) => xy(q[0], q[1]));
  const sd = xy(-117.1, 32.5);
  return "M0 0 L" + p[1][0] + " 0 " + s.map((q) => "L" + q[0] + " " + q[1]).join(" ") + " L" + (sd[0] - 6) + " " + (sd[1] + 8) + " L" + xy(-111.5, 25.4)[0] + " " + XR_H + " L0 " + XR_H + " Z";
})();
var ATLANT = (() => {
  const e = AQSH.slice(15, 41);
  const s = e.map((q) => xy(q[0], q[1]));
  const bv = xy(-97.4, 25.9);
  return "M" + s[0][0] + " " + s[0][1] + " L" + XR_W + " " + s[0][1] + " L" + XR_W + " " + XR_H + " L" + (bv[0] - 2) + " " + XR_H + " " + s.slice().reverse().map((q) => "L" + q[0] + " " + q[1]).join(" ") + " Z";
})();
var VODIY = xy(-122.05, 37.4);
var KOMP_JOY = { apple: { joy: "garaj", pin: [VODIY[0] - 3, VODIY[1] + 6] }, google: { joy: "garaj", pin: [VODIY[0] + 9, VODIY[1] - 4] }, facebook: { joy: "yotoqxona", pin: xy(-71.1, 42.4) } };
var KOMPANIYA = KOMPANIYALAR.map((k) => ({ ...k, ...KOMP_JOY[k.id], fakt: { uz: `${k.yil}-yil, ${k.joy.uz}. ${k.kim.uz} — ${k.qayerda.uz}da boshlagan.`, ru: `${k.yil} год, ${k.joy.ru}. ${k.kim.ru} — ${k.qayerda.ru}.` } }));
var JOYLAR = [{ k: "garaj", t: { uz: "Garajda", ru: "В гараже" } }, { k: "ofis", t: { uz: "Katta ofisda", ru: "В большом офисе" } }, { k: "yotoqxona", t: { uz: "Talabalar yotoqxonasida", ru: "В студенческом общежитии" } }];
var Garaj = () => <svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><path d="M4 18 L32 4 L60 18 V42 H4 Z" fill="#F3E3C6" stroke="#8A6A3A" strokeWidth="2" strokeLinejoin="round" /><rect x="14" y="20" width="36" height="22" fill="#C9D1DC" stroke="#5B6576" strokeWidth="1.6" />{[24, 28, 32, 36].map((y) => <line key={y} x1="14" y1={y} x2="50" y2={y} stroke="#8C96A6" strokeWidth="1.2" />)}</svg>;
var Yotoqxona = () => <svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><rect x="8" y="6" width="48" height="36" fill="#D9734E" stroke="#8C3F22" strokeWidth="2" />{[12, 22, 32].map((y) => [14, 26, 38, 50].map((x) => <rect key={x + "-" + y} x={x - 3} y={y} width="6" height="6" fill="#BFE3FF" stroke="#8C3F22" strokeWidth="1" />))}<rect x="28" y="32" width="8" height="10" fill="#5B3B1A" /></svg>;
function Xarita({ jav, joriy, onPin }) {
  return <div className="sy-xarita">
      <svg viewBox={`0 0 ${XR_W} ${XR_H}`} role="img" aria-label={tr3({ uz: "AQSH xaritasi (sxematik)", ru: "Карта США (схема)" })}>
        <rect width={XR_W} height={XR_H} fill={XR.quruq} />
        <path d={TINCH} fill={XR.okean} /><path d={ATLANT} fill={XR.okean} />
        <path d={yol(AQSH)} fill={XR.aqsh} stroke={XR.chegara} strokeWidth="1.6" strokeLinejoin="round" />
        <text x="16" y={XR_H - 34} className="sy-xr-okean">{tr3({ uz: "Tinch", ru: "Тихий" })}</text><text x="16" y={XR_H - 20} className="sy-xr-okean">{tr3({ uz: "okeani", ru: "океан" })}</text>
        <text x={XR_W - 12} y={XR_H - 34} textAnchor="end" className="sy-xr-okean">{tr3({ uz: "Atlantika", ru: "Атлантический" })}</text><text x={XR_W - 12} y={XR_H - 20} textAnchor="end" className="sy-xr-okean">{tr3({ uz: "okeani", ru: "океан" })}</text>
        <ellipse cx={VODIY[0] + 3} cy={VODIY[1]} rx="16" ry="11" fill={XR.vodiy} fillOpacity=".2" stroke={XR.vodiy} strokeWidth="1.6" />
        <text x={VODIY[0] + 22} y={VODIY[1] + 4} className="sy-xr-vodiy">{tr3({ uz: "Kremniy vodiysi", ru: "Кремниевая долина" })}</text>
        <g transform={`translate(${XR_W - 30} 26)`} className="sy-xr-kompas"><circle r="13" fill="#FFFFFF" stroke={XR.chegara} strokeWidth="1.2" /><path d="M0 -10 L4 2 L0 0 L-4 2 Z" fill={XR.pin} /><text y="10" textAnchor="middle">Sh</text></g>
        {KOMPANIYA.map((k, i) => {
    const javob = jav[i];
    const on2 = joriy === i;
    return <g key={k.id} className={cx3("sy-xr-pin", on2 && "on", javob && "bor")} transform={`translate(${k.pin[0]} ${k.pin[1]})`} onClick={() => onPin(i)} role="button" tabIndex={0} onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onPin(i);
      }
    }} aria-label={`${i + 1} · ${k.nom}`}>
              <circle r={on2 ? 9.5 : 8} fill={javob ? javob === k.joy ? T3.ok : T3.err : XR.pin} stroke="#FFFFFF" strokeWidth="2" />
              <text y="3.6" textAnchor="middle" className="sy-xr-pin-n">{i + 1}</text>
              {javob && <text x={i === 2 ? -12 : 12} y={i === 0 ? 16 : -8} textAnchor={i === 2 ? "end" : "start"} className="sy-xr-nom">{k.nom}</text>}
            </g>;
  })}
        <text x={KOMPANIYA[2].pin[0] - 12} y={KOMPANIYA[2].pin[1] + 16} textAnchor="end" className="sy-xr-joy">{tr3({ uz: "Garvard", ru: "Гарвард" })}</text>
      </svg>
    </div>;
}
var Screen10 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const jav = c.h.vodiy && Array.isArray(c.h.vodiy) ? c.h.vodiy : [null, null, null];
  const birinchiBosh = jav.findIndex((v) => !v);
  const [joriy, setJoriy] = useState8(birinchiBosh < 0 ? 2 : birinchiBosh);
  const maoshRef = useRef8(null);
  const tugadi = jav.every(Boolean);
  const togri = KOMPANIYA.filter((k, i) => jav[i] === k.joy).length;
  const javob = (k) => {
    if (jav[joriy]) return;
    const n = [...jav];
    n[joriy] = k;
    c.set({ vodiy: n });
    const keyingi = n.findIndex((v) => !v);
    if (keyingi >= 0) setTimeout(() => setJoriy(keyingi), kamHarakat() ? 0 : 1300);
  };
  useEffect9(() => {
    if (!tugadi) return;
    c.qosh("s10-vodiy");
    const t = setTimeout(() => {
      const el = maoshRef.current;
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: kamHarakat() ? "auto" : "smooth", block: "start" });
    }, 400);
    return () => clearTimeout(t);
  }, [tugadi]);
  const K = KOMPANIYA[joriy];
  const kj = jav[joriy];
  return <Stage eyebrow={tr3({ uz: "IT olami", ru: "IT-мир" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={!tugadi} label={tugadi ? tr3({ uz: "Davom etish", ru: "Продолжить" }) : tr3({ uz: `Kartalarga javob bering (${jav.filter(Boolean).length}/3)`, ru: `Ответьте на карточки (${jav.filter(Boolean).length}/3)` })} onClick={onNext} /></>}>
      <div className="sy-s10">
        <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval
    sarlavha={tr3({ uz: <>Mashhur kompaniyalar <span className="italic" style={{ color: T3.accent }}>qayerda</span> boshlangan?</>, ru: <>Где начинались <span className="italic" style={{ color: T3.accent }}>известные компании</span>?</> })}
    mentor={<Mentor>{tr3({ uz: "Har kartada avval o'z taxminingizni belgilang — xaritada kompaniya boshlangan joy yonadi. Oxirida Toshkentda dasturchi qancha topishini taxmin qilasiz.", ru: "На каждой карточке сначала отметьте свою догадку — на карте загорится место, где начиналась компания. В конце угадаете, сколько зарабатывает разработчик в Ташкенте." })}</Mentor>}
    harakat={<div className="q-karta sy-komp" key={joriy}>
              <span className="sy-komp-y">{tr3({ uz: "Kompaniya", ru: "Компания" })} · {joriy + 1}/3</span>
              <div className="sy-komp-bosh"><b>{K.nom}</b><span className="sy-komp-yil">{K.yil}</span></div>
              <span className="q-yorliq">{tr3({ uz: "Qayerda boshlangan?", ru: "Где начиналась?" })}</span>
              <div className="sy-komp-v">
                {JOYLAR.map((j) => <button key={j.k} type="button" disabled={!!kj} className={cx3("q-variant", kj && j.k === K.joy && "ok", kj === j.k && j.k !== K.joy && "xato")} onClick={() => javob(j.k)}><span>{tr3(j.t)}</span></button>)}
              </div>
              {kj && <div className={cx3("sy-komp-fakt", kj === K.joy ? "ok" : "err")}>
                  {K.joy === "garaj" ? <Garaj /> : <Yotoqxona />}
                  <p><b>{kj === K.joy ? tr3({ uz: "Topdingiz.", ru: "Угадали." }) : K.joy === "garaj" ? tr3({ uz: "Aslida — garajda.", ru: "На самом деле — в гараже." }) : tr3({ uz: "Aslida — talabalar yotoqxonasida.", ru: "На самом деле — в студенческом общежитии." })}</b> {tr3(K.fakt)}</p>
                </div>}
              {tugadi && <div className="sy-startap">
                  <p className="sy-startap-n">{tr3({ uz: `3 tadan ${togri} tasini topdingiz.`, ru: `Вы угадали ${togri} из 3.` })}</p>
                  <p>{tr3({ uz: "Startap — kichik jamoa yangi muammoga yechim topib, tez o'sishga harakat qiladigan loyiha. Bu uch kompaniya ham bir-ikki kishidan boshlangan.", ru: "Стартап — проект, где маленькая команда находит решение новой проблемы и старается быстро расти. И эти три компании начинались с одного-двух человек." })}</p>
                </div>}
            </div>}
    vizual={<Xarita jav={jav} joriy={joriy} onPin={(i) => setJoriy(i)} />}
  />
        {tugadi && <div ref={maoshRef} className="sy-maosh"><MaoshTaxmin til={__lang2} taxmin={c.h.maosh ? c.h.maosh.taxmin : null} onTugadi={(x) => c.set({ maosh: x })} /></div>}
      </div>
    </Stage>;
};
var BEKAT = [
  { k: "foundation", t: { uz: "Foundation", ru: "Foundation" }, j: { uz: "Foundation — kod asoslari va AI bilan o'yin. Sayt — keyingi bekatda.", ru: "Foundation — основы кода и игра с ИИ. Сайт — на следующей остановке." } },
  { k: "sayt", t: { uz: "Sayt va JavaScript", ru: "Сайт и JavaScript" }, j: { uz: "Aynan: bu bekatda HTML-CSS va JavaScript o'rganib, portfolio-sayt qilasiz.", ru: "Именно: на этой остановке вы изучите HTML-CSS и JavaScript и сделаете сайт-портфолио." } },
  { k: "bot", t: { uz: "Botlar va mobil ilova", ru: "Боты и мобильное приложение" }, j: { uz: "Bu bekatda — Telegram-bot va mobil ilova. Sayt — undan oldin.", ru: "На этой остановке — Telegram-бот и мобильное приложение. Сайт — раньше." } }
];
var Screen11 = ({ screen, onNext, onPrev }) => {
  const c = useSayt();
  const b = c.h.bekat || null;
  const tanla = (k) => {
    c.set({ bekat: k });
    c.qosh("s11-bekat");
  };
  const B = BEKAT.find((x) => x.k === b);
  return <Stage eyebrow={tr3({ uz: "Kurs yo'li", ru: "Путь курса" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr3({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
      <div className="sy-s11">
        <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    sarlavha={tr3({ uz: <>Kurs yo'li: saytdan <span className="italic" style={{ color: T3.accent }}>o'z startapingizgacha</span></>, ru: <>Путь курса: от сайта <span className="italic" style={{ color: T3.accent }}>до своего стартапа</span></> })}
    mentor={<Mentor>{tr3({ uz: "Bekatni bossangiz, u yerda nima qilinishini ko'rasiz. Keyin bugungi saytingiz qaysi bekatga yaqinligini toping.", ru: "Нажмите остановку — увидите, что там делают. Потом найдите, к какой остановке ближе ваш сегодняшний сайт." })}</Mentor>}
    vizual={<KursYoli til={__lang2} faol={b || 0} />}
    harakat={<div className="sy-s11-past">
              <div className="q-karta sy-demo">
                <span className="q-yorliq">Demo Day</span>
                <p>{tr3({ uz: "Demo Day — o'z loyihangizni boshqalar oldida ko'rsatadigan kun. Kurs yo'lida — 8 ta Demo Day, birinchisi Foundation'da. Yo'l oxirida — bitiruv himoyasi: investor va tadbirkorlar oldida.", ru: "Demo Day — день, когда вы показываете свой проект другим. На пути курса — 8 Demo Day, первый на Foundation. В конце пути — защита выпускного проекта: перед инвесторами и предпринимателями." })}</p>
              </div>
              <div className="q-karta sy-bekat">
                <span className="q-yorliq">{tr3({ uz: "Bugun yasagan saytingiz — kursning qaysi bekati ishi?", ru: "Сайт, который вы сегодня сделали, — работа какой остановки курса?" })}</span>
                <div className="sy-bekat-v">
                  {BEKAT.map((x) => <button key={x.k} type="button" className={cx3("q-variant", b && x.k === "sayt" && "ok", b === x.k && x.k !== "sayt" && "xato")} onClick={() => tanla(x.k)}><span>{tr3(x.t)}</span></button>)}
                </div>
                {B && <p className={cx3("sy-sabab", b === "sayt" && "ok")} key={b}>{tr3(B.j)}</p>}
              </div>
            </div>}
  />
      </div>
    </Stage>;
};
var QOIDA12 = [
  { uz: "Ustoz uchta saytni ko'rsatadi — har biriga yarim daqiqa", ru: "Преподаватель покажет три сайта — по полминуты на каждый" },
  { uz: "Har kim faqat bir marta qo'l ko'taradi — o'z saytiga emas", ru: "Каждый поднимает руку только один раз — не за свой сайт" },
  { uz: "Eng ko'p ovoz olgan saytni ustoz e'lon qiladi", ru: "Сайт с наибольшим числом голосов объявляет преподаватель" }
];
var ScreenMusobaqa = ({ screen, onNext, onPrev }) => {
  const { kod, data } = useSaytData();
  const html = useMemo5(() => linkSahifa(data), [data]);
  const tel = useTelO({ en: 214, bal: 380, ayir: 470, min: 230 }, { en: 230, bal: 360 });
  return <Stage eyebrow={tr3({ uz: "Musobaqa", ru: "Соревнование" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr3({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
      <QNatija
    sarlavha={tr3({ uz: <>Sinfdagi <span className="italic" style={{ color: T3.accent }}>eng yaxshi sayt</span></>, ru: <><span className="italic" style={{ color: T3.accent }}>Лучший сайт</span> класса</> })}
    mentor={<Mentor>{tr3({ uz: "Ustoz uchta saytni ko'rsatadi — har kim bir marta qo'l ko'taradi. G'olibni ustoz sinf doskasiga yozadi.", ru: "Преподаватель покажет три сайта — каждый поднимает руку один раз. Победителя преподаватель запишет на доску класса." })}</Mentor>}
    karta={<div className="sy-s12">
            <div className="sy-ovoz">
              <div className="sy-ovoz-tel">
                <Zoomable><Telefon en={tel.en} bal={tel.bal} html={html} manzil="coddycamp-sinov.vercel.app" nom={data.n} /></Zoomable>
                {!kod && <p className="sy-izoh-q">{tr3({ uz: "Bu — namuna. Kodda 4 joyni o'zgartirsangiz, shu yerda o'z saytingiz chiqadi.", ru: "Это образец. Измените 4 места в коде — здесь появится ваш сайт." })}</p>}
              </div>
              <div className="q-karta sy-qoida">
                <span className="q-yorliq">{tr3({ uz: "Ovoz berish qoidasi", ru: "Правила голосования" })}</span>
                <ol>{QOIDA12.map((q, i) => <li key={i}><span>{i + 1}</span>{tr3(q)}</li>)}</ol>
                <DoskaTugma til={__lang2} lessonId={LESSON_META.lessonId} kalit="sayt" natijaOrin={{ uz: "Ovozlar", ru: "Голоса" }} />
              </div>
            </div>
          </div>}
  />
    </Stage>;
};
var bugunQatorlar = (h) => {
  const g = goyaYoki(goyaOl(h));
  const r = typeof h.kod === "string" ? saytTekshir(h.kod, __lang2) : null;
  const bor = r ? TOPSHIRIQ.filter((t) => r[t.k].ok).map((t) => tr3(t.n).toLowerCase()) : [];
  const q2 = bor.length === 4 ? { b: tr3({ uz: "O'zgartirdim", ru: "Изменил" }), t: tr3({ uz: "— sayt kodida 4 joyni: sarlavha, rang, tugma va rasm.", ru: "— 4 места в коде сайта: заголовок, цвет, кнопку и картинку." }) } : bor.length > 0 ? { b: tr3({ uz: "O'zgartirdim", ru: "Изменил" }), t: tr3({ uz: `— sayt kodida ${bor.length} ta joyni: ${bor.slice(0, -1).join(", ")}${bor.length > 1 ? " va " : ""}${bor[bor.length - 1]}.`, ru: `— места в коде сайта (${bor.length}): ${bor.slice(0, -1).join(", ")}${bor.length > 1 ? " и " : ""}${bor[bor.length - 1]}.` }) } : { b: tr3({ uz: "Ko'rdim", ru: "Увидел" }), t: tr3({ uz: "— sayt kodida qaysi qator nimani o'zgartirishini.", ru: "— какая строка кода сайта что меняет." }) };
  return [
    { b: tr3({ uz: "Yozdim", ru: "Написал" }), t: tr3({ uz: `— «${g.nom}» uchun aniq prompt: nima, kim uchun, ko'rinish va bo'limlar.`, ru: `— точный промпт для «${g.nom}»: что, для кого, как выглядит и разделы.` }) },
    q2,
    h.telefon ? { b: tr3({ uz: "Ochdim", ru: "Открыл" }), t: tr3({ uz: "— saytimni telefonda, QR kod orqali.", ru: "— свой сайт на телефоне, через QR-код." }) } : { b: tr3({ uz: "Oldim", ru: "Получил" }), t: tr3({ uz: "— saytim linkini: uni istalgan telefonda ochsa bo'ladi.", ru: "— ссылку на свой сайт: её можно открыть на любом телефоне." }) }
  ];
};
var ScreenYakun = ({ screen, answers, onPrev, onReset, onFinish }) => {
  const c = useSayt();
  const [arena, setArena] = useState8(false);
  const v = c.h.viktorina || null;
  const _gate = useContext2(LiveGateCtx) || {};
  const _live = _gate.live;
  const [arenaSolo, setArenaSolo] = useState8(false);
  const quizSt = _live && _live.quiz && _live.quiz.state || "off";
  const isStudentL = _live && _live.mode === "student";
  const isMentorL = _live && _live.mode === "mentor";
  const classOver = !!(_live && (_live.status === "ended" || !_live.mentorAlive));
  const studentSolo = isStudentL && classOver && quizSt !== "done";
  const studentLive = isStudentL && !studentSolo && quizSt !== "off";
  const studentWait = isStudentL && !studentSolo && quizSt === "off";
  const csLocked = !!(_live && (_live.mode === "solo" || _live.mode === "review" || studentSolo));
  const openArena = async () => {
    if (isMentorL && quizSt === "off") {
      try {
        await _live.quizControl("lobby", -1);
      } catch (e) {
        console.warn("[arena]", e);
        liveToast({ uz: "Jonli arena ochilmadi: server javob bermadi. Mashq rejimida ochildi — o'quvchilar ekranida ko'rinmaydi.", ru: "Живая арена не открылась: сервер не ответил. Открыта в режиме тренировки — на экранах учеников не видна." });
        setArenaSolo(true);
        setArena(true);
        return;
      }
    }
    setArenaSolo(studentSolo);
    setArena(true);
  };
  const arenaLiveObj = isMentorL && arenaSolo ? { mode: "self" } : _live || { mode: "self" };
  const csHint = csLocked ? tr3({ uz: "CodeStrike sinfda, ustoz bilan o'ynaladi", ru: "CodeStrike — в классе, с преподавателем" }) : studentWait ? tr3({ uz: "Ustozni kuting", ru: "Дождитесь преподавателя" }) : null;
  const r = typeof c.h.kod === "string" ? saytTekshir(c.h.kod, __lang2) : null;
  const toliq = !!(r && r.soni === 4);
  const bugun = bugunQatorlar(c.h);
  const togri = SCORED_IDX.filter((i) => answers && answers[i]?.correct).length;
  const tugadi = (t) => {
    c.set({ viktorina: { togri: t, jami: QUIZ_BANK.length } });
    c.qosh("s12-viktorina");
  };
  return <Stage eyebrow={tr3({ uz: "Yakun", ru: "Итог" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><button className="btn-ghost" onClick={() => {
    c.yangidan();
    onReset();
  }} style={{ padding: "clamp(11px,1.6vw,13px) clamp(16px,2.2vw,22px)", fontSize: "clamp(13px,1.5vw,15px)" }}>{tr3({ uz: "Qaytadan", ru: "Заново" })}</button><FinishBtn className="btn-white-accent" onClick={onFinish} style={{ marginLeft: "auto", padding: "clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)", fontSize: "clamp(13px,1.5vw,15px)" }}>{tr3({ uz: "Yakunlash ✓", ru: "Завершить ✓" })}</FinishBtn></>}>
      <QYakun
    til={__lang2}
    chip={tr3({ uz: "Sinov darsi tugadi", ru: "Пробный урок окончен" })}
    togri={togri}
    jami={SCORED_IDX.length}
    sarlavha={toliq ? tr3({ uz: <>Bugun AI bilan <span className="italic" style={{ color: T3.accent }}>o'z saytingizni</span> yasadingiz</>, ru: <>Сегодня вы сделали <span className="italic" style={{ color: T3.accent }}>свой сайт</span> с ИИ</> }) : tr3({ uz: <>Bugun sayt yasash <span className="italic" style={{ color: T3.accent }}>yo'lini</span> o'tdingiz</>, ru: <>Сегодня вы прошли <span className="italic" style={{ color: T3.accent }}>путь</span> создания сайта</> })}
    cta={<div className="sy-y-cta fade-up d2">
          <div className={"qz-cta cs-cta " + (_live && _live.mode !== "self" ? studentLive ? "ready" : "" : v ? "" : "ready")}><CsWordmark stats={false} liveOn={studentLive} disabled={studentWait || csLocked} onClick={studentWait || csLocked ? void 0 : openArena} hint={csHint || (v ? tr3({ uz: "Qayta o'ynash", ru: "Сыграть ещё" }) : tr3({ uz: "Viktorina — 12 savol", ru: "Викторина — 12 вопросов" }))} /></div>
          <div className="sy-y-cta-past">
            {v ? <span className="sy-y-nat">{tr3({ uz: `Viktorina: ${v.jami} tadan ${v.togri} ta to'g'ri`, ru: `Викторина: верно ${v.togri} из ${v.jami}` })}</span> : <span className="sy-y-nat bosh">{tr3({ uz: "Bugungi dars bo'yicha 12 savol — natijangiz ekraningizda chiqadi.", ru: "12 вопросов по сегодняшнему уроку — результат появится на вашем экране." })}</span>}
            <DoskaTugma til={__lang2} lessonId={LESSON_META.lessonId} kalit="viktorina" />
          </div>
          {arena && <QuizArena live={arenaLiveObj} startSolo={arenaSolo || !_live || _live.mode === "self"} onDone={tugadi} onClose={() => setArena(false)} />}
        </div>}
  >
        <SinovYakun til={__lang2} lessonId={LESSON_META.lessonId} vazifalar={c.soni} bugun={bugun.map((q) => ({ uz: <><b>{q.b}</b> {q.t}</>, ru: <><b>{q.b}</b> {q.t}</> }))} />
      </QYakun>
    </Stage>;
};
var QUIZ_MS = 15e3;
var QZ_BG_SHAPES = [
  { ch: "<h1>", l: 5, t: 10, s: 24, d: 19, dl: 0 },
  { ch: "prompt", l: 82, t: 8, s: 24, d: 23, dl: 1.5 },
  { ch: "--main", l: 8, t: 72, s: 22, d: 27, dl: 0.8 },
  { ch: { uz: "sayt", ru: "сайт" }, l: 76, t: 68, s: 28, d: 21, dl: 2.2 },
  { ch: "<img>", l: 45, t: 86, s: 24, d: 25, dl: 1.1 },
  { ch: "QR", l: 64, t: 26, s: 22, d: 17, dl: 0.4 },
  { ch: ".btn", l: 24, t: 34, s: 24, d: 20, dl: 1.9 },
  { ch: "link", l: 20, t: 16, s: 22, d: 18, dl: 2.9 }
];
var QUIZ_BANK = [
  { q: { uz: "AI'ga yoziladigan topshiriq nima deb ataladi?", ru: "Как называется задание, которое пишут ИИ?" }, opts: [{ uz: "Prompt", ru: "Промпт" }, { uz: "Brauzer", ru: "Браузер" }, { uz: "Sayt kodi", ru: "Код сайта" }, { uz: "Server", ru: "Сервер" }], correct: 0 },
  { q: { uz: "«Sayt qil» promptini olgan Gemini nima qiladi?", ru: "Что сделает Gemini, получив промпт «Сделай сайт»?" }, opts: [{ uz: "Sizdan savollar so'rab kutadi", ru: "Будет ждать, задавая вам вопросы" }, { uz: "Rang va nomni o'zicha tanlaydi", ru: "Сам выберет цвет и название" }, { uz: "Hech qanday javob bermaydi", ru: "Вообще не ответит" }, { uz: "Aynan sizning g'oyangizni topadi", ru: "Угадает именно вашу идею" }], correct: 1 },
  { q: { uz: "Promptdagi «Kim uchun» qismi nimani aytadi?", ru: "Что говорит часть промпта «Для кого»?" }, opts: [{ uz: "Saytning asosiy rangini", ru: "Основной цвет сайта" }, { uz: "Saytda qaysi bo'limlar borligini", ru: "Какие разделы есть на сайте" }, { uz: "Saytni kimlar ochib o'qishini", ru: "Кто будет открывать и читать сайт" }, { uz: "Saytni kim yasab berishini", ru: "Кто сделает сайт" }], correct: 2 },
  { q: { uz: "Sarlavha matni kodda qayerda turadi?", ru: "Где в коде стоит текст заголовка?" }, opts: [{ uz: "`<style>` va `</style>` orasida", ru: "Между `<style>` и `</style>`" }, { uz: "`--main:` so'zidan keyin", ru: "После слова `--main:`" }, { uz: "`.btn {` va `}` orasida", ru: "Между `.btn {` и `}`" }, { uz: "`<h1>` va `</h1>` orasida", ru: "Между `<h1>` и `</h1>`" }], correct: 3 },
  { q: { uz: "`--main: seagreen;` qatori nimani o'zgartiradi?", ru: "Что меняет строка `--main: seagreen;`?" }, opts: [{ uz: "Saytning asosiy rangini", ru: "Основной цвет сайта" }, { uz: "Sarlavhadagi matnni", ru: "Текст заголовка" }, { uz: "Tugmadagi yozuvni", ru: "Надпись на кнопке" }, { uz: "Saytdagi rasmni", ru: "Картинку на сайте" }], correct: 0 },
  { q: { uz: "Tugma yozuvi kodda qayerda turadi?", ru: "Где в коде стоит надпись кнопки?" }, opts: [{ uz: "`:root { }` qatorida", ru: "В строке `:root { }`" }, { uz: '`<a class="btn">` ichida', ru: 'Внутри `<a class="btn">`' }, { uz: "`<img>` tegining ichida", ru: "Внутри тега `<img>`" }, { uz: "`header { }` qatorida", ru: "В строке `header { }`" }], correct: 1 },
  { q: { uz: "Saytga rasm qaysi teg bilan qo'yiladi?", ru: "Каким тегом ставят картинку на сайт?" }, opts: ["`<h1>`", "`<p>`", "`<img>`", "`<style>`"], correct: 2 },
  { q: { uz: "Sayt telefonda qanday ochiladi?", ru: "Как открыть сайт на телефоне?" }, opts: [{ uz: "Kodni telefonga qayta yozib", ru: "Переписать код в телефон" }, { uz: "QR kodni qog'ozga chizib olib", ru: "Перерисовать QR-код на бумагу" }, { uz: "Telefonga maxsus ilova o'rnatib", ru: "Установить на телефон особое приложение" }, { uz: "QR kodni kamera bilan skanerlab", ru: "Отсканировать QR-код камерой" }], correct: 3 },
  { q: { uz: "Sayt matniga nimani yozmaysiz?", ru: "Что не пишут в тексте сайта?" }, opts: [{ uz: "Telefon raqam va manzilni", ru: "Номер телефона и адрес" }, { uz: "Jamoa yoki guruh nomini", ru: "Название команды или группы" }, { uz: "Tugma uchun yozuvni", ru: "Надпись для кнопки" }, { uz: "Sevimli rangingiz nomini", ru: "Название любимого цвета" }], correct: 0 },
  { q: { uz: "Apple qayerda boshlangan?", ru: "Где начиналась Apple?" }, opts: [{ uz: "Talabalar yotoqxonasida", ru: "В студенческом общежитии" }, { uz: "Oila uyining garajida", ru: "В гараже семейного дома" }, { uz: "Katta ofis binosida", ru: "В большом офисном здании" }, { uz: "Universitet zalida", ru: "В зале университета" }], correct: 1 },
  { q: { uz: "Startap nima?", ru: "Что такое стартап?" }, opts: [{ uz: "Ko'p yillik katta va eski kompaniya", ru: "Большая старая компания с долгой историей" }, { uz: "Faqat o'yin yasaydigan katta studiya", ru: "Большая студия, которая делает только игры" }, { uz: "Tez o'sishga harakat qiladigan loyiha", ru: "Проект, который старается быстро расти" }, { uz: "Dasturchilar o'qiydigan maxsus maktab", ru: "Особая школа, где учатся разработчики" }], correct: 2 },
  { q: { uz: "Gemini sayt kodini berdi. Birinchi nima qilasiz?", ru: "Gemini дал код сайта. Что сделаете первым?" }, opts: [{ uz: "Darhol hammaga yuboraman", ru: "Сразу отправлю всем" }, { uz: "Yangi prompt yozib qo'yaman", ru: "Напишу новый промпт" }, { uz: "Kodni o'chirib tashlayman", ru: "Удалю код" }, { uz: "Ochib, promptga solishtiraman", ru: "Открою и сверю с промптом" }], correct: 3 }
];
var Confetti = () => {
  const COLORS = [T3.accent, T3.ok, T3.accent, "#FFD380", "#FF7755", "#7DD181"];
  return <div className="confetti" aria-hidden="true">
      {Array.from({ length: 44 }).map((_, i) => {
    const left = (i * 2.31 + i % 7 * 4) % 100;
    const size = 6 + i % 4 * 2;
    return <span key={i} className="confetti-bit" style={{
      left: `${left}%`,
      background: COLORS[i % COLORS.length],
      width: size,
      height: size * 1.5,
      animationDelay: `${i % 11 * 0.16}s`,
      animationDuration: `${2.4 + i % 6 * 0.45}s`,
      borderRadius: i % 2 ? "2px" : "50%"
    }} />;
  })}
    </div>;
};
var CsNeonBolt = ({ flip }) => <span className={`csn-boltwrap ${flip ? "flip" : ""}`} aria-hidden="true">
    <svg className="csn-bolt" viewBox="0 0 60 100">
      <defs><linearGradient id="csnb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#B08CFF" /></linearGradient></defs>
      <path d="M38 4 L10 52 L27 52 L20 96 L52 40 L33 40 Z" fill="url(#csnb)" stroke="rgba(255,255,255,.65)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
    <i className="cs-spark s1" /><i className="cs-spark s2" /><i className="cs-spark s3" />
  </span>;
var CsWordmark = ({ onClick, disabled, hint, stats = true, bolt = true, liveOn = false }) => {
  const clickable = !!onClick && !disabled;
  const [charge, setCharge] = useState8(false);
  const fire = () => {
    if (!clickable || charge) return;
    setCharge(true);
    setTimeout(onClick, 430);
    setTimeout(() => setCharge(false), 900);
  };
  return <div
    className={`cs-cap ${clickable ? "cs-clickable" : ""} ${disabled ? "cs-off" : ""} ${liveOn ? "cs-live" : ""} ${charge ? "cs-charging" : ""}`}
    {...clickable ? { role: "button", tabIndex: 0, onClick: fire, onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fire();
      }
    } } : {}}
  >
      <span className="cs-ring" aria-hidden="true" />
      <div className="cs-sky" aria-hidden="true">
        {QZ_BG_SHAPES.map((s, i) => <span key={i} className={`cs-tok ${i % 2 ? "back" : "front"}`} style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: `clamp(9px, ${Math.round(s.s * 0.4)}px, ${Math.round(s.s * 0.6)}px)`, "--d": `${s.d}s`, animationDelay: `-${s.dl * 3}s` }}>{tr3(s.ch)}</span>)}
        {[[14, 30, 24], [38, 66, 15], [57, 20, 27], [76, 60, 18], [88, 36, 13]].map(([l, t, w], i) => <i key={i} className="cs-dash" style={{ left: `${l}%`, top: `${t}%`, width: w, animationDelay: `-${i * 1.7}s` }} />)}
        <span className="cs-thunder" />
      </div>
      <div className="cs-row">
        {bolt && <CsNeonBolt />}
        <div className="cs-word" data-text="CODE STRIKE" aria-label="CodeStrike">CODE STRIKE</div>
        {bolt && <CsNeonBolt flip />}
      </div>
      {stats && <div className="cs-hud">
          <span className="cs-hud-i"><b>{QUIZ_BANK.length}</b> {tr3({ uz: "SAVOL", ru: "ВОПРОСОВ" })}</span>
          <span className="cs-hud-dot">·</span>
          <span className="cs-hud-i"><b>{QUIZ_MS / 1e3}</b> {tr3({ uz: "SONIYA", ru: "СЕКУНД" })}</span>
          <span className="cs-hud-dot">·</span>
          <span className="cs-hud-i">🏆 PODIUM</span>
        </div>}
      {hint && <span className={`cs-enter ${disabled ? "wait" : ""}`}>{tr3(hint)}</span>}
      {liveOn && <span className="cs-livedot"><i />LIVE</span>}
      {charge && <span className="cs-portal" aria-hidden="true" />}
    </div>;
};
var QUIZ_BASE_IDX = 100;
var QUIZ_COLORS = ["#FF5A2C", "#0FA6D6", "#F5A623", "#22A05C"];
var QUIZ_SHAPES = ["▲", "◆", "●", "■"];
var quizPts = (elapsedMs) => elapsedMs <= 500 ? 1e3 : Math.max(0, Math.round(1e3 * (1 - Math.min(elapsedMs, QUIZ_MS) / QUIZ_MS / 2)));
var quizScore = (rows) => {
  const byQ = {};
  rows.forEach((r) => {
    byQ[r.screen_idx - QUIZ_BASE_IDX] = r;
  });
  let pts = 0, streak = 0, maxStreak = 0, ok = 0;
  for (let i = 0; i < QUIZ_BANK.length; i++) {
    const a = byQ[i];
    if (a && a.correct) {
      streak++;
      maxStreak = Math.max(maxStreak, streak);
      ok++;
      pts += quizPts(a.elapsed_ms) + (streak >= 2 ? 100 : 0);
    } else streak = 0;
  }
  return { pts, ok, maxStreak };
};
function QzTimer({ remaining }) {
  const R = 26, C = 2 * Math.PI * R;
  const frac = Math.max(0, Math.min(1, remaining / QUIZ_MS));
  const sec = Math.ceil(remaining / 1e3);
  const col = remaining > 1e4 ? "#2BD97C" : remaining > 5e3 ? "#FFC94D" : "#FF5A5A";
  return <div className={`qz-timer ${remaining <= 5e3 && remaining > 0 ? "urgent" : ""}`}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={R} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="6" />
        <circle cx="32" cy="32" r={R} fill="none" stroke={col} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} transform="rotate(-90 32 32)" style={{ transition: "stroke-dashoffset 0.12s linear, stroke 0.4s" }} />
      </svg>
      <span className="qz-timer-n" style={{ color: col }}>{sec}</span>
    </div>;
}
function QzFX() {
  const ref = useRef8(null);
  useEffect9(() => {
    const cv = ref.current;
    if (!cv) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const ctx = cv.getContext("2d");
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    let W = 1, H = 1, raf = 0;
    const size = () => {
      W = cv.width = Math.max(1, cv.offsetWidth * DPR);
      H = cv.height = Math.max(1, cv.offsetHeight * DPR);
    };
    size();
    window.addEventListener("resize", size);
    const TOK = ["hero", "coins[i]", "jump()", "prompt", "if", "for", "{ }", "[ ]", "const", "score"];
    const em = [], toks = [];
    for (let i = 0; i < 26; i++) em.push({ x: Math.random() * W, y: Math.random() * H, z: 0.3 + Math.random() * 0.7, ph: Math.random() * 6.28, sw: 0.3 + Math.random() * 0.6 });
    for (let i = 0; i < 9; i++) toks.push({ x: Math.random() * W, y: Math.random() * H, z: 0.4 + Math.random() * 0.9, vx: (Math.random() - 0.5) * 0.16, t: TOK[i % TOK.length], r: (Math.random() - 0.5) * 0.5 });
    const draw = (tm) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of em) {
        p.y -= (0.15 + p.z * 0.35) * DPR;
        p.x += Math.sin(tm / 1400 + p.ph) * p.sw * DPR * 0.35;
        if (p.y < -12) {
          p.y = H + 12;
          p.x = Math.random() * W;
        }
      }
      ctx.lineWidth = 1 * DPR;
      for (let a = 0; a < em.length; a++) for (let b = a + 1; b < em.length; b++) {
        const dx = em[a].x - em[b].x, dy = em[a].y - em[b].y, d = Math.sqrt(dx * dx + dy * dy), mx = 95 * DPR;
        if (d < mx) {
          ctx.strokeStyle = "rgba(150,95,255," + 0.11 * (1 - d / mx) + ")";
          ctx.beginPath();
          ctx.moveTo(em[a].x, em[a].y);
          ctx.lineTo(em[b].x, em[b].y);
          ctx.stroke();
        }
      }
      for (const p of em) {
        const s = (1.3 + p.z * 2.2) * DPR, tw = 0.22 + p.z * 0.3 + Math.sin(tm / 600 + p.ph) * 0.1;
        ctx.fillStyle = "rgba(205,175,255," + tw + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, s, 0, 6.29);
        ctx.fill();
      }
      for (const t of toks) {
        t.x += t.vx * DPR;
        t.y -= (0.08 + t.z * 0.12) * DPR;
        if (t.y < -34) t.y = H + 34;
        if (t.x < -50) t.x = W + 50;
        if (t.x > W + 50) t.x = -50;
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.r * 0.12);
        ctx.font = "700 " + (13 + t.z * 22) * DPR + 'px "JetBrains Mono",monospace';
        ctx.fillStyle = "rgba(190,150,255," + (0.05 + t.z * 0.07) + ")";
        ctx.textAlign = "center";
        ctx.fillText(t.t, 0, 0);
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);
  return <canvas ref={ref} className="qz-fx" aria-hidden="true" />;
}
function QuizArena({ live, onClose, startSolo, onDone }) {
  const isMentor = live.mode === "mentor";
  const isStudent = live.mode === "student";
  const [soloMode, setSoloMode] = useState8(!!startSolo);
  const [arenaRun] = useState8(() => Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
  const solo = soloMode || !isMentor && !isStudent;
  const soloRef = useRef8(solo);
  soloRef.current = solo;
  const [phase, setPhase] = useState8("lobby");
  const [qi, setQi] = useState8(-1);
  const [remaining, setRemaining] = useState8(QUIZ_MS);
  const [myAnswers, setMyAnswers] = useState8({});
  const [players, setPlayers] = useState8([]);
  const [qRows, setQRows] = useState8([]);
  const [answeredN, setAnsweredN] = useState8(0);
  const [classEnded, setClassEnded] = useState8(false);
  const seenQRef = useRef8(-1);
  const qStartRef = useRef8(0);
  const deadlineRef = useRef8(0);
  const phaseRef = useRef8(phase);
  phaseRef.current = phase;
  const doneRef = useRef8(false);
  useEffect9(() => {
    if (phase === "done" && !doneRef.current && onDone) {
      doneRef.current = true;
      onDone(Object.values(myAnswers).filter((a) => a && a.correct).length);
    }
  }, [phase]);
  useEffect9(() => {
    if (!isStudent || solo || !live.playerId) return;
    liveQuizAnswers(live.pin).then((rows) => {
      const mine = {};
      rows.filter((r) => r.player_id === live.playerId).forEach((r) => {
        mine[r.screen_idx - QUIZ_BASE_IDX] = { picked: r.picked, correct: r.correct, elapsed: r.elapsed_ms };
      });
      setMyAnswers((m) => ({ ...mine, ...m }));
    }).catch(() => {
    });
  }, []);
  useEffect9(() => {
    if (soloRef.current) return;
    let on2 = true, t = null;
    const tick = async () => {
      if (soloRef.current) return;
      try {
        const row = await liveGet(live.pin);
        if (!on2) return;
        if (row) {
          const st = row.quiz_state || "off", q = row.quiz_q ?? -1;
          if (st === "q" && q !== seenQRef.current) {
            if (!isMentor && typeof live.arenaStart === "function") live.arenaStart(arenaRun);
            seenQRef.current = q;
            qStartRef.current = Date.now();
            deadlineRef.current = Date.now() + QUIZ_MS - (isMentor ? 0 : 700);
            setQi(q);
            setRemaining(deadlineRef.current - Date.now());
            setPhase("q");
            setAnsweredN(0);
          } else if (st === "r") {
            if (q !== seenQRef.current) {
              seenQRef.current = q;
              setQi(q);
            }
            setPhase((p) => p === "done" ? p : "reveal");
          } else if (st === "done") {
            setPhase("done");
            if (!isMentor && typeof live.arenaDone === "function") live.arenaDone();
          }
        }
        const st1 = row ? row.quiz_state || "off" : null;
        const ph = st1 === "r" ? "reveal" : st1 === "done" ? "done" : st1 === "lobby" ? "lobby" : st1 === "q" ? "q" : phaseRef.current;
        if (on2) setClassEnded(!row || row.status === "ended");
        if (ph === "lobby" || ph === "reveal" || ph === "done" || phaseRef.current === "reveal") {
          const [pl, qa] = await Promise.all([livePlayers(live.pin), liveQuizAnswers(live.pin)]);
          if (on2) {
            setPlayers(pl);
            setQRows(qa);
          }
        } else if (ph === "q" && isMentor) {
          const [pl, qa] = await Promise.all([livePlayers(live.pin), liveAnswers(live.pin, QUIZ_BASE_IDX + seenQRef.current)]);
          if (on2) {
            setPlayers(pl);
            setAnsweredN(qa.length);
          }
        }
      } catch {
      }
      if (on2) t = setTimeout(tick, 1200);
    };
    tick();
    return () => {
      on2 = false;
      clearTimeout(t);
    };
  }, []);
  useEffect9(() => {
    if (phase !== "q") return;
    const iv = setInterval(() => {
      const rem = deadlineRef.current - Date.now();
      setRemaining(rem > 0 ? rem : 0);
      if (rem <= 0) {
        clearInterval(iv);
        setPhase("reveal");
        if (isMentor && !soloRef.current) ctrl("r", seenQRef.current);
      }
    }, 100);
    return () => clearInterval(iv);
  }, [phase, qi]);
  const ctrl = async (state, q) => {
    try {
      await live.quizControl(state, q);
      if (state === "q") {
        seenQRef.current = q;
        qStartRef.current = Date.now();
        deadlineRef.current = Date.now() + QUIZ_MS;
        setQi(q);
        setRemaining(QUIZ_MS);
        setPhase("q");
        setAnsweredN(0);
      } else if (state === "r" || state === "done") {
        setPhase(state === "r" ? "reveal" : "done");
        Promise.all([livePlayers(live.pin), liveQuizAnswers(live.pin)]).then(([pl, qa]) => {
          setPlayers(pl);
          setQRows(qa);
        }).catch(() => {
        });
      }
    } catch {
    }
  };
  const soloStart = (i) => {
    if (typeof live.arenaStart === "function") live.arenaStart(arenaRun);
    seenQRef.current = i;
    qStartRef.current = Date.now();
    deadlineRef.current = Date.now() + QUIZ_MS;
    setQi(i);
    setRemaining(QUIZ_MS);
    setPhase("q");
  };
  const soloNext = () => {
    const n = qi + 1;
    if (n >= QUIZ_BANK.length) {
      setPhase("done");
      if (typeof live.arenaDone === "function") live.arenaDone();
    } else soloStart(n);
  };
  const soloReplay = () => {
    if (typeof live.arenaDone === "function") live.arenaDone();
    setSoloMode(true);
    setMyAnswers({});
    soloStart(0);
  };
  const startPractice = () => {
    if (typeof live.arenaDone === "function") live.arenaDone();
    setSoloMode(true);
    setMyAnswers({});
    soloStart(0);
  };
  const answer = (i) => {
    if (phase !== "q" || isMentor || myAnswers[qi]) return;
    const elapsed = Math.min(QUIZ_MS, Date.now() - qStartRef.current);
    const correct = i === QUIZ_BANK[qi].correct;
    setMyAnswers((m) => ({ ...m, [qi]: { picked: i, correct, elapsed } }));
    if (!soloMode && typeof live.submitAnswer === "function") live.submitAnswer(QUIZ_BASE_IDX + qi, `quiz-${qi}`, i, correct, elapsed);
    if (solo) setPhase("reveal");
  };
  const streakUpTo = (k) => {
    let s = 0;
    for (let i = 0; i <= k; i++) {
      if (myAnswers[i]?.correct) s++;
      else s = 0;
    }
    return s;
  };
  const myPtsFor = (k) => {
    const a = myAnswers[k];
    if (!a || !a.correct) return 0;
    return quizPts(a.elapsed) + (streakUpTo(k) >= 2 ? 100 : 0);
  };
  const board = players.map((p) => {
    const s = quizScore(qRows.filter((r) => r.player_id === p.id));
    return { id: p.id, nickname: p.nickname, ...s };
  }).sort(arenaOrder(players));
  const myRank = live.playerId ? board.findIndex((b) => b.id === live.playerId) : -1;
  const soloRows = Object.entries(myAnswers).map(([k, v]) => ({ player_id: "me", screen_idx: QUIZ_BASE_IDX + Number(k), correct: v.correct, elapsed_ms: v.elapsed }));
  const soloScore = quizScore(soloRows);
  const Q = qi >= 0 && qi < QUIZ_BANK.length ? QUIZ_BANK[qi] : null;
  const counts = Q ? Q.opts.map((_, i) => {
    if (solo) return myAnswers[qi]?.picked === i ? 1 : 0;
    let n = qRows.filter((r) => r.screen_idx === QUIZ_BASE_IDX + qi && r.picked === i).length;
    const mine = myAnswers[qi];
    if (mine && mine.picked === i && live.playerId && !qRows.some((r) => r.player_id === live.playerId && r.screen_idx === QUIZ_BASE_IDX + qi)) n++;
    return n;
  }) : [];
  const lastQ = qi >= QUIZ_BANK.length - 1;
  const autoNext = useAutoNext({
    on: phase === "reveal" && isMentor && !solo && !lastQ,
    onFire: () => ctrl("q", qi + 1),
    qKey: qi
  });
  const my = qi >= 0 ? myAnswers[qi] : null;
  const closeArena = () => {
    if (isMentor && !solo && phase !== "done") {
      if (typeof window !== "undefined" && !window.confirm(tr3({ uz: "Test hali yakunlanmadi — yopsangiz o'quvchilar arenada kutib qoladi.\nBaribir yopilsinmi?", ru: "Тест ещё не завершён — если закрыть, ученики останутся ждать на арене.\nВсё равно закрыть?" }))) return;
    }
    onClose();
  };
  return <div className="qz-arena">
      <div className="qz-bg" aria-hidden="true">
        {QZ_BG_SHAPES.map((s, i) => <span key={i} className="qz-shp" style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: s.s, color: s.c, animationDuration: `${s.d}s`, animationDelay: `${s.dl}s` }}>{tr3(s.ch)}</span>)}
      </div>
      <QzFX />
      <button className="qz-x" onClick={closeArena} aria-label={tr3({ uz: "Yopish", ru: "Закрыть" })}>✕</button>

      {classEnded && isStudent && !solo && phase !== "done" && <div className="qz-endnote fade-step">
          <span>{tr3({ uz: "⚠️ Jonli dars yakunlandi — CodeStrike to'xtadi.", ru: "⚠️ Живой урок завершён — CodeStrike остановлен." })}</span>
          <button className="qz-btn" onClick={closeArena}>{tr3({ uz: "Yopish", ru: "Закрыть" })}</button>
        </div>}

      {phase === "lobby" && <div className="qz-view fade-step">
          <CsWordmark />
          <p className="qz-sub" style={{ marginTop: -4 }}>{tr3({ uz: "Tezroq to'g'ri bossangiz — ko'proq ball. Ketma-ket to'g'ri javoblar 🔥 bonus beradi!", ru: "Чем быстрее верный ответ — тем больше баллов. Верные ответы подряд дают 🔥 бонус!" })}</p>
          {!solo && <div className="qz-lobby-players">
              {players.map((p) => <span key={p.id} className={`qz-pchip ${p.id === live.playerId ? "me" : ""}`}>{p.nickname}</span>)}
              {players.length === 0 && <span className="qz-dimtxt">{tr3({ uz: "O'quvchilar kutilmoqda…", ru: "Ждём учеников…" })}</span>}
            </div>}
          {isMentor && <button className="qz-btn big" disabled={players.length === 0} onClick={() => ctrl("q", 0)}>{tr3({ uz: "▶ Testni boshlash", ru: "▶ Начать тест" })}</button>}
          {isStudent && !solo && <p className="qz-waitmsg">{tr3({ uz: "⏳ Mentor testni boshlashini kuting…", ru: "⏳ Ждите, пока ментор начнёт тест…" })}</p>}
          {solo && <button className="qz-btn big" onClick={() => soloStart(0)}>{tr3({ uz: "▶ Boshlash", ru: "▶ Начать" })}</button>}
        </div>}

      {phase === "q" && Q && <div className="qz-view qz-qview fade-step" key={`q${qi}`}>
          <div className="qz-top">
            <span className="qz-count">{tr3({ uz: "Savol", ru: "Вопрос" })} <b>{qi + 1}</b>/{QUIZ_BANK.length}</span>
            <QzTimer remaining={remaining} />
            {isMentor ? <span className="qz-ansn">📨 {answeredN}/{players.length}</span> : <span className="qz-ansn">{streakUpTo(qi - 1) >= 2 ? `🔥 x${streakUpTo(qi - 1)}` : " "}</span>}
          </div>
          <h2 className="qz-q">{fmtCode(tr3(Q.q))}</h2>
          <div className="qz-grid">
            {Q.opts.map((o, i) => {
    const pickedThis = my && my.picked === i;
    return <button key={i} className={`qz-tile ${my ? pickedThis ? "picked" : "faded" : ""}`} style={{ background: QUIZ_COLORS[i] }} disabled={isMentor || !!my} onClick={() => answer(i)}>
                  <span className="qz-shape">{QUIZ_SHAPES[i]}</span>
                  <span className="qz-opt">{fmtCode(tr3(o))}</span>
                  {pickedThis && <span className="qz-pbadge">✔</span>}
                </button>;
  })}
          </div>
          {my && !isMentor && !solo && <p className="qz-waitmsg">{tr3({ uz: "✔ Javob qabul qilindi — natijani kuting…", ru: "✔ Ответ принят — ждите результат…" })}</p>}
          {isMentor && <div className="qz-mrow">
              {answeredN >= players.length && players.length > 0 && <span className="qz-allin">{tr3({ uz: "✓ Hamma javob berdi!", ru: "✓ Все ответили!" })}</span>}
              <button className="qz-btn" onClick={() => ctrl("r", qi)}>{tr3({ uz: "⏹ Natijani ochish", ru: "⏹ Открыть результат" })}</button>
            </div>}
        </div>}

      {phase === "reveal" && Q && <div className="qz-view qz-qview fade-step" key={`r${qi}`}>
          <div className="qz-top">
            <span className="qz-count">{tr3({ uz: "Savol", ru: "Вопрос" })} <b>{qi + 1}</b>/{QUIZ_BANK.length} — {tr3({ uz: "natija", ru: "результат" })}</span>
          </div>
          <h2 className="qz-q">{fmtCode(tr3(Q.q))}</h2>
          <div className="qz-grid">
            {Q.opts.map((o, i) => {
    const win = i === Q.correct;
    const pickedThis = my && my.picked === i;
    return <div key={i} className={`qz-tile rv ${win ? "win" : "lose"} ${pickedThis ? "picked" : ""}`} style={{ background: QUIZ_COLORS[i] }}>
                  <span className="qz-shape">{QUIZ_SHAPES[i]}</span>
                  <span className="qz-opt">{fmtCode(tr3(o))}</span>
                  <span className="qz-cnt">{win ? "✓ " : ""}{counts[i]}</span>
                </div>;
  })}
          </div>
          {!isMentor && <div className={`qz-res ${my?.correct ? "good" : "bad"}`}>
              {my?.correct ? <><span className="qz-res-pts">+{myPtsFor(qi)}</span><span className="qz-res-t">{tr3({ uz: "ball", ru: "баллов" })}{streakUpTo(qi) >= 2 ? ` · 🔥 x${streakUpTo(qi)} streak` : ""}</span></> : <span className="qz-res-t">{my ? tr3({ uz: "Adashdingiz — 0 ball. Keyingisida olasiz.", ru: "Мимо — 0 баллов. Возьмёте на следующем." }) : tr3({ uz: "Vaqt tugadi — 0 ball. Keyingisida tezroq javob bering.", ru: "Время вышло — 0 баллов. В следующий раз отвечайте быстрее." })}</span>}
              {!solo && myRank >= 0 && <span className="qz-res-rank">{tr3({ uz: "Siz hozir:", ru: "Вы сейчас:" })} {myRank + 1}{tr3({ uz: "-o'rin", ru: "-е место" })}</span>}
            </div>}
          {!solo && <div className="qz-board">
              <div className="qz-board-h">🏆 TOP-5</div>
              {board.slice(0, 5).map((b, i) => <div key={b.id} className={`qz-brow ${b.id === live.playerId ? "me" : ""}`}>
                  <span className="qz-brank">{i + 1}</span><span className="qz-bname">{b.nickname}</span>
                  {b.maxStreak >= 2 && <span className="qz-bstreak">🔥</span>}
                  <span className="qz-bpts">{b.pts}</span>
                </div>)}
            </div>}
          {isMentor && <button className="qz-btn big" onClick={() => lastQ ? ctrl("done", qi) : autoNext.fireNow()}>{lastQ ? tr3({ uz: "🏁 G'oliblarni e'lon qilish", ru: "🏁 Объявить победителей" }) : tr3({ uz: "Keyingi savol →", ru: "Следующий вопрос →" })}</button>}
          {isMentor && !lastQ && <button className="qz-btn ghost qz-auto" onClick={autoNext.auto ? autoNext.pause : autoNext.resume} title={tr3({ uz: "Avto o'tishni to'xtatish — javobni tushuntirish uchun (arena oxirigacha)", ru: "Остановить авто-переход — чтобы объяснить ответ (до конца арены)" })}>{autoNext.auto ? `${tr3({ uz: "To'xtatish", ru: "Пауза" })}${autoNext.sec ? ` · ${autoNext.sec}` : ""}` : tr3({ uz: "▶ Avto", ru: "▶ Авто" })}</button>}
          {solo && <button className="qz-btn big" onClick={soloNext}>{lastQ ? tr3({ uz: "🏁 Natijani ko'rish", ru: "🏁 Посмотреть результат" }) : tr3({ uz: "Keyingi →", ru: "Дальше →" })}</button>}
        </div>}

      {phase === "done" && <div className="qz-view fade-step">
          <Confetti />
          <h2 className="qz-h">{tr3({ uz: "🏆 Test yakunlandi!", ru: "🏆 Тест завершён!" })}</h2>
          {solo ? <div className="qz-solo-res">
              <div className="qz-solo-pts">{soloScore.pts}</div>
              <p className="qz-sub">{tr3({ uz: "ball", ru: "баллов" })} · {soloScore.ok}/{QUIZ_BANK.length} {tr3({ uz: "to'g'ri", ru: "верно" })}{soloScore.maxStreak >= 2 ? ` · ${tr3({ uz: "eng uzun streak", ru: "лучший стрик" })} 🔥x${soloScore.maxStreak}` : ""}</p>
              <button className="qz-btn big" onClick={soloReplay}>{tr3({ uz: "↻ Qayta ishlash", ru: "↻ Пройти заново" })}</button>
            </div> : <>
              <div className="qz-pod">
                {[1, 0, 2].map((rank) => {
    const b = board[rank];
    return <div key={rank} className={`qz-pod-col p${rank + 1} ${b && b.id === live.playerId ? "me" : ""}`}>
                      {rank === 0 && <span className="qz-crown">👑</span>}
                      <span className="qz-pod-medal">{["🥇", "🥈", "🥉"][rank]}</span>
                      <span className="qz-pod-name">{b ? b.nickname : "—"}</span>
                      {b && <span className="qz-pod-pts">{b.pts} {tr3({ uz: "ball", ru: "баллов" })} · {b.ok}/{QUIZ_BANK.length}</span>}
                      <div className="qz-pod-bar" />
                    </div>;
  })}
              </div>
              {myRank >= 0 && <p className="qz-mypl">{tr3({ uz: "Siz", ru: "Вы" })} — <b>{myRank + 1}{tr3({ uz: "-o'rin", ru: "-е место" })}</b> · {board[myRank].pts} {tr3({ uz: "ball", ru: "баллов" })}</p>}
              <div className="qz-board wide">
                {board.map((b, i) => <div key={b.id} className={`qz-brow ${b.id === live.playerId ? "me" : ""}`}>
                    <span className="qz-brank">{i + 1}</span><span className="qz-bname">{b.nickname}</span>
                    {b.maxStreak >= 2 && <span className="qz-bstreak">🔥x{b.maxStreak}</span>}
                    <span className="qz-bok">{b.ok}/{QUIZ_BANK.length}</span>
                    <span className="qz-bpts">{b.pts}</span>
                  </div>)}
              </div>
              {isStudent && <button className="qz-btn" onClick={startPractice}>{tr3({ uz: "↻ Testni qayta ishlash — mashq (jadvalga yozilmaydi)", ru: "↻ Пройти тест заново — практика (в таблицу не идёт)" })}</button>}
            </>}
          <button className="qz-btn ghost" onClick={closeArena}>{tr3({ uz: "Arenani yopish", ru: "Закрыть арену" })}</button>
        </div>}
    </div>;
}
function SaytimSinov({ lang: langProp, onFinished, liveToken }) {
  const lang = langProp || "uz";
  __lang2 = lang;
  setLiveLang(lang);
  const savedRef = useRef8(void 0);
  if (savedRef.current === void 0) savedRef.current = progRead(LESSON_META.lessonId, TOTAL_SCREENS);
  const saved = savedRef.current;
  const [screen, setScreen] = useState8(() => saved ? Math.min(Math.max(saved.screen || 0, 0), TOTAL_SCREENS - 1) : 0);
  const [answers, setAnswers] = useState8(() => saved && saved.answers || {});
  const startTimeRef = useRef8(saved?.startedAt || Date.now());
  const firstPassRef = useRef8(saved?.firstPass || null);
  const [fpPractice, setFpPractice] = useState8(!!saved?.firstPass);
  const achMissVal = useMemo5(() => ({ practice: fpPractice }), [fpPractice]);
  const sayt = useSaytHolat();
  useEffect9(() => {
    const upd = () => {
      const z = Math.min(1.5, Math.max(1, Math.min(window.innerWidth / 1920, window.innerHeight / 1e3)));
      document.documentElement.style.setProperty("--lz", String(Math.round(z * 1e3) / 1e3));
      document.documentElement.style.setProperty("--vh", Math.round(window.innerHeight / z) + "px");
    };
    upd();
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);
  const answerKey = { ...INLINE_KEYS, ...Object.fromEntries(QUIZ_BANK.map((q, i) => [`quiz-${i}`, q.correct])) };
  const live = useLiveSession(LESSON_META.lessonId, answerKey, { liveToken, screenMeta: SCREEN_META, arena: { total: QUIZ_BANK.length, quizMs: QUIZ_MS, baseIdx: QUIZ_BASE_IDX } });
  const earnedRef = useRef8(/* @__PURE__ */ new Set());
  const setEarned = useCallback5(() => {
  }, []);
  useServerProgress(live, { setScreen, setAnswers, setEarned, earnedRef, startTimeRef, total: TOTAL_SCREENS });
  const isStudentLive = live.mode === "student" && live.status !== "ended" && live.mentorAlive;
  const locked = isStudentLive && screen + 1 > live.mentorScreen;
  useEffect9(() => {
    live.reportScreen(screen);
  }, [screen, live.mode, live.pin]);
  const next = () => setScreen((s) => Math.min(s + 1, TOTAL_SCREENS - 1));
  const prev = () => setScreen((s) => Math.max(s - 1, 0));
  const goTo = (i) => setScreen(Math.min(Math.max(i, 0), TOTAL_SCREENS - 1));
  useEffect9(() => {
    const el = document.querySelector(".stage-content");
    if (el) el.scrollTo({ top: 0 });
  }, [screen]);
  const recordAnswer = (idx, data) => setAnswers((a) => ({ ...a, [idx]: data }));
  const reset = () => {
    if (!firstPassRef.current) {
      firstPassRef.current = { answers, durationSec: Math.floor((Date.now() - startTimeRef.current) / 1e3) };
      setFpPractice(true);
    }
    progClear(LESSON_META.lessonId);
    setAnswers({});
    setScreen(0);
    startTimeRef.current = Date.now();
  };
  useEffect9(() => {
    progWrite(LESSON_META.lessonId, { screen, answers, earned: [], missed: [], firstPass: firstPassRef.current, startedAt: startTimeRef.current, total: TOTAL_SCREENS, savedAt: Date.now() });
  }, [screen, answers, fpPractice]);
  const finishLesson = () => {
    progClear(LESSON_META.lessonId);
    live.endSession();
    const fp = firstPassRef.current;
    const ans = fp ? fp.answers : answers;
    const scoredMeta = SCREEN_META.filter((s) => s.scored);
    const correctAnswers = SCREEN_META.map((s, i) => s.scored ? ans[i] : null).filter(Boolean).filter((a) => a.correct).length;
    const payload = {
      lessonId: LESSON_META.lessonId,
      lessonTitle: LESSON_META.lessonTitle,
      durationSec: fp ? fp.durationSec : Math.floor((Date.now() - startTimeRef.current) / 1e3),
      totalQuestions: scoredMeta.length,
      correctAnswers,
      scorePercent: scoredMeta.length ? Math.round(correctAnswers / scoredMeta.length * 100) : 0,
      finalScore: 0,
      finalTotal: 0,
      passed: scoredMeta.length ? correctAnswers / scoredMeta.length >= 0.6 : false,
      answers: SCREEN_META.map((s, i) => ans[i]).filter(Boolean),
      vazifalar: sayt.soni,
      ...buildResultDetails({ lessonId: LESSON_META.lessonId, screenMeta: SCREEN_META, answers: ans, earned: /* @__PURE__ */ new Set(), achievements: {}, arenaBank: QUIZ_BANK })
    };
    if (typeof onFinished === "function") onFinished(sealPayload(LESSON_META.lessonId, payload));
  };
  const screens = [Screen0, Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, ScreenCoddyCamp, Screen10, Screen11, ScreenMusobaqa, ScreenYakun];
  const Current = screens[screen];
  return <LangContext.Provider value={lang}>
      <style>{`
/* PRODUCTION: shu @import OLIB TASHLANADI — shriftlarni LMS yuklaydi (platform_contract). */
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,500&family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400&family=JetBrains+Mono:wght@400;500;700&display=swap');
        html, body { margin: 0; padding: 0; }
        .lesson-root, .lesson-root * { box-sizing: border-box; }
        .lesson-root { font-family: 'Manrope', system-ui, sans-serif; color: ${T3.ink}; background: ${T3.bg}; zoom: var(--lz, 1); height: calc(100dvh / var(--lz, 1)); overflow: hidden; -webkit-font-smoothing: antialiased; font-feature-settings: "ss01","cv11"; }
        .lesson-root h1,.lesson-root h2,.lesson-root h3,.lesson-root h4,.lesson-root h5,.lesson-root h6,.lesson-root p,.lesson-root ul,.lesson-root ol { margin: 0; padding: 0; }
        ${qolipCss(T3)}
        ${sinovAsosCss(T3)}
        /* === Sinov 3 — «Telefondagi sayt»: hamyon, telefon (DE-227), kod oynasi, eskiz, prompt kartalari, AI javobi, xarita (DE-228). Kod nomlari ligaturasiz === */
        .lesson-root .sy-kod pre, .lesson-root .sy-kod textarea, .lesson-root .sy-kod-gut, .lesson-root .sy-link, .lesson-root .sy-gal-k code, .lesson-root .sy-kv { font-feature-settings: "liga" 0, "calt" 0; }
        .sy-hamyon { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 11px 0 5px; border-radius: 999px; background: ${T3.paper}; border: 1px solid ${T3.line}; box-shadow: 0 4px 10px -6px rgba(${T3.shadowBase}, 0.35); font: 800 14px 'Manrope', sans-serif; color: ${T3.ink}; }
        .sy-hamyon-t { display: flex; }
        .sy-hamyon.tush .sy-hamyon-t { animation: sy-tush 0.6s cubic-bezier(.3, 1.4, .5, 1); }
        .sy-hamyon.tush b { color: ${T3.accent}; }
        @keyframes sy-tush { 0% { transform: translateY(-16px) scale(1.3); opacity: 0.3; } 60% { transform: translateY(2px); opacity: 1; } 100% { transform: none; } }
        .sy-asos-joy { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border: 2px dashed ${T3.line}; border-radius: 14px; background: ${T3.paper}; color: ${T3.ink2}; font-size: 13px; line-height: 1.45; }
        .sy-asos-joy > b { font: 700 13px 'JetBrains Mono', monospace; color: ${T3.ink}; }
        .lesson-root p.sy-izoh-q { font-size: 12.5px; line-height: 1.45; color: ${T3.ink2}; text-align: center; }
        .lesson-root p.sy-izoh-q.xira { color: ${T3.ink2}; opacity: 0.8; text-align: left; }
        .lesson-root p.sy-sabab { padding: 7px 11px; border-radius: 10px; background: ${T3.accentSoft}; font-size: 13px; line-height: 1.45; color: ${T3.ink}; animation: sy-kir 0.35s ease-out both; }
        .lesson-root p.sy-sabab.ok { background: ${T3.okFon}; }
        .lesson-root p.sy-sabab b { color: ${T3.ink}; }
        @keyframes sy-kir { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .sy-tablar { display: inline-flex; gap: 4px; padding: 3px; border-radius: 11px; background: ${T3.bg}; border: 1px solid ${T3.line}; align-self: flex-start; }
        .sy-tab { min-height: 34px; padding: 5px 14px; border: 0; border-radius: 8px; background: transparent; font: 700 13px 'Manrope', sans-serif; color: ${T3.ink2}; cursor: pointer; }
        .sy-tab.on { background: ${T3.paper}; color: ${T3.ink}; box-shadow: 0 2px 6px -2px rgba(${T3.shadowBase}, 0.35); }
        .sy-tab:focus-visible, .sy-mavzu:focus-visible, .sy-kim:focus-visible, .sy-rang:focus-visible, .sy-qism:focus-visible, .sy-chip:focus-visible, .sy-gal-k:focus-visible, .sy-kv:focus-visible, .sy-faza:focus-visible { outline: 2px solid ${T3.accent}; outline-offset: 2px; }

        /* Telefon — qora ramka, yon tugmalar, holat qatori, brauzer manzil qatori; ichida sayt 360 px kenglikdan kichraytiriladi */
        .sy-tf { display: flex; flex-direction: column; align-items: center; gap: 7px; flex-shrink: 0; max-width: 100%; }
        .sy-tf-yorliq { align-self: center; max-width: none; white-space: nowrap; font-size: 10px; font-weight: 800; letter-spacing: 0.02em; text-transform: uppercase; color: ${T3.ink2}; background: ${T3.paper}; border: 1px solid ${T3.line}; border-radius: 999px; padding: 3px 10px; text-align: center; }
        .sy-tf-ramka { position: relative; width: 100%; padding: 8px; border-radius: 34px; background: ${TF.ramka}; box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 26px 40px -24px rgba(${T3.shadowBase}, 0.75), 0 8px 16px -10px rgba(${T3.shadowBase}, 0.4); }
        .sy-tf-yon { position: absolute; width: 3px; border-radius: 2px; background: ${TF.yon}; }
        .sy-tf-yon.y1 { left: -3px; top: 84px; height: 24px; } .sy-tf-yon.y2 { left: -3px; top: 118px; height: 40px; } .sy-tf-yon.y3 { right: -3px; top: 104px; height: 54px; }
        .sy-tf-ekran { position: relative; overflow: hidden; border-radius: 27px; background: #FFFFFF; }
        .sy-tf-holat { display: flex; align-items: center; justify-content: space-between; height: 26px; padding: 0 14px 0 20px; background: ${TF.holat}; color: #FFFFFF; font: 700 11px 'Manrope', sans-serif; }
        .sy-tf-orol { width: 58px; height: 16px; border-radius: 10px; background: #000000; box-shadow: inset 0 0 0 1px #24272F; }
        .sy-tf-manzil { display: flex; align-items: center; justify-content: center; gap: 5px; height: 25px; padding: 0 12px; background: ${TF.manzil}; color: ${TF.manzilMatn}; font: 600 10.5px 'Manrope', sans-serif; border-bottom: 1px solid #DCE0E7; }
        .sy-tf-manzil span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
        .sy-tf-ich { position: relative; overflow: hidden; background: #FFFFFF; }
        .sy-tf-ich iframe { position: absolute; top: 0; left: 0; display: block; border: 0; transform-origin: 0 0; background: #FFFFFF; }
        .sy-tf-uy { display: flex; justify-content: center; align-items: center; height: 14px; background: #FFFFFF; }
        .sy-tf-uy i { width: 64px; height: 4px; border-radius: 3px; background: ${TF.ramka}; opacity: 0.85; }
        .sy-tf.yon .sy-tf-ramka { animation: sy-tf-yon 1s ease-out; }
        @keyframes sy-tf-yon { 0% { box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 0 0 0 rgba(255, 79, 40, 0.55); } 40% { box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 0 0 7px rgba(255, 79, 40, 0.28); } 100% { box-shadow: inset 0 0 0 1.5px #3A3F4A, 0 26px 40px -24px rgba(${T3.shadowBase}, 0.75); } }

        /* Kod oynasi — Foundation kod oynasi ranglari (KOD_RANG); rangli qatorlar ustida shaffof textarea; o'zgaradigan joy — sariq uzuq tagchiziq */
        .sy-kod { --lh: 21px; display: flex; flex-direction: column; min-width: 0; min-height: 0; border-radius: 14px; overflow: hidden; background: ${KOD_RANG.bg}; border: 1px solid #22304D; box-shadow: 0 18px 32px -22px rgba(${T3.shadowBase}, 0.8); }
        .sy-kod-bosh { display: flex; align-items: center; gap: 9px; min-height: 36px; padding: 5px 8px 5px 12px; background: ${KOD_RANG.bosh}; border-bottom: 1px solid ${KOD_RANG.chiziq}; color: ${KOD_RANG.text}; font: 700 12.5px 'JetBrains Mono', monospace; }
        .sy-nuqta { display: flex; gap: 6px; } .sy-nuqta i { width: 9px; height: 9px; border-radius: 50%; background: #FF5F57; } .sy-nuqta i:nth-child(2) { background: #FEBC2E; } .sy-nuqta i:nth-child(3) { background: #28C840; }
        .sy-kod-yorliq { font: 700 10px 'Manrope', sans-serif; letter-spacing: 0.06em; text-transform: uppercase; color: ${KOD_RANG.nom}; padding: 2px 8px; border: 1px solid ${KOD_RANG.chiziq}; border-radius: 999px; white-space: nowrap; }
        .sy-kod-tana { flex: 1; min-height: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: #33415E transparent; }
        .sy-kod-ich { display: grid; grid-template-columns: auto max-content; min-width: 100%; min-height: calc(var(--qs) * var(--lh) + 16px); }
        .sy-kod-gut { position: sticky; left: 0; z-index: 2; display: flex; flex-direction: column; padding: 8px 8px 8px 10px; background: ${KOD_RANG.bg}; border-right: 1px solid ${KOD_RANG.chiziq}; text-align: right; font: 500 11.5px 'JetBrains Mono', monospace; color: ${KOD_RANG.raqam}; user-select: none; }
        .sy-kod-gut span { display: block; height: var(--lh); line-height: var(--lh); min-width: 2ch; }
        .sy-kod-gut span.yon { color: ${KOD_RANG.yon}; }
        .sy-kod-qat { position: relative; min-width: calc(var(--en) * 1ch + 30px); height: calc(var(--qs) * var(--lh) + 16px); font: 500 13px 'JetBrains Mono', monospace; line-height: var(--lh); }
        .lesson-root .sy-kod-qat pre, .sy-kod-qat textarea { position: absolute; inset: 0; margin: 0; padding: 8px 14px; font: inherit; line-height: var(--lh); white-space: pre; tab-size: 2; color: ${KOD_RANG.text}; background: transparent; }
        .sy-kod-qat textarea { z-index: 1; width: 100%; height: 100%; border: 0; outline: none; resize: none; overflow: hidden; color: transparent; -webkit-text-fill-color: transparent; caret-color: #FFFFFF; }
        .sy-kod-qat textarea::selection { background: rgba(125, 209, 129, 0.32); }
        .sy-kod-qat pre i { font-style: normal; }
        .sy-kod-qat .t-tag { color: ${KOD_RANG.tag}; } .sy-kod-qat .t-attr { color: ${KOD_RANG.attr}; } .sy-kod-qat .t-str { color: ${KOD_RANG.str}; } .sy-kod-qat .t-comment { color: ${KOD_RANG.comment}; font-style: italic; } .sy-kod-qat .t-punct { color: ${KOD_RANG.punct}; } .sy-kod-qat .t-num { color: ${KOD_RANG.num}; }
        .sy-belgi { position: absolute; top: calc(8px + var(--q) * var(--lh)); left: calc(14px + var(--c) * 1ch - 2px); width: calc(var(--n) * 1ch + 4px); height: var(--lh); border-radius: 4px; border-bottom: 2px dashed ${KOD_RANG.yon}; background: rgba(255, 211, 128, 0.1); pointer-events: none; }
        .sy-belgi.ok { border-bottom: 2px solid ${KOD_RANG.yashil}; background: rgba(74, 222, 128, 0.12); }
        .sy-belgi.yon { animation: sy-belgi 1.5s ease-out; }
        @keyframes sy-belgi { 0%, 55% { background: rgba(255, 211, 128, 0.42); } 100% { background: rgba(255, 211, 128, 0.1); } }

        /* 0-ekran: prompt kartasi + telefon; tanlovdan keyin «Sayt · Kod» */
        .sy-s0 .q-split { grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.68fr); }
        .sy-hook { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        .sy-hook-sayt { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; align-items: start; }
        .sy-hook-tel { display: flex; flex-direction: column; align-items: center; gap: 8px; max-width: 250px; }
        .sy-hook-kod { display: flex; flex-direction: column; gap: 8px; }
        .sy-hook-kod .sy-kod { height: 404px; }
        .sy-pk0 { display: flex; flex-direction: column; gap: 6px; padding: 14px; border-radius: 16px; background: ${T3.paper}; border: 1px solid ${T3.line}; box-shadow: 0 12px 24px -18px rgba(${T3.shadowBase}, 0.55); }
        .sy-pk0-t { font-size: 14px; font-weight: 800; color: ${T3.ink}; line-height: 1.3; }
        .sy-pk0-y { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T3.accent}; }
        .sy-yozuv { display: flex; align-items: flex-end; gap: 8px; margin-top: 4px; padding: 10px 10px 10px 13px; border-radius: 18px; background: ${T3.bg}; border: 1.5px solid ${T3.line}; }
        .lesson-root .sy-yozuv p { font-size: 13.5px; line-height: 1.5; color: ${T3.ink}; flex: 1; }
        .sy-yozuv-b { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; flex-shrink: 0; border-radius: 50%; background: ${T3.ink}; color: #FFFFFF; }
        .sy-hook-j { line-height: 1.45; } .sy-hook-j b { color: ${T3.accent}; } .sy-hook-j.ok b { color: ${T3.ok}; }

        /* 1-ekran: reja — telefon va QR skeleti */
        .sy-reja { display: flex; align-items: center; justify-content: center; gap: 22px; padding: 14px; border-radius: 16px; background: ${T3.paper}; border: 1px solid ${T3.line}; }
        .sy-qr-skelet { display: flex; flex-direction: column; align-items: center; gap: 10px; max-width: 150px; text-align: center; }
        .lesson-root .sy-qr-skelet p { font-size: 13px; line-height: 1.4; color: ${T3.ink2}; }
        .sy-qr-kv { position: relative; width: 112px; height: 112px; border-radius: 14px; border: 2px dashed ${T3.line}; background: ${T3.bg}; display: flex; align-items: center; justify-content: center; }
        .sy-qr-kv i { position: absolute; width: 24px; height: 24px; border: 4px solid ${T3.line}; border-radius: 5px; }
        .sy-qr-kv i:nth-child(1) { top: 10px; left: 10px; } .sy-qr-kv i:nth-child(2) { top: 10px; right: 10px; } .sy-qr-kv i:nth-child(3) { bottom: 10px; left: 10px; }
        .sy-qr-kv span { font: 800 12px 'Manrope', sans-serif; color: ${T3.ink2}; letter-spacing: 0.04em; }

        /* 2-ekran: g'oya — mavzu kartalari, nom, kim uchun, rang; o'ngda eskiz */
        .sy-s2 .q-split { grid-template-columns: minmax(0, 1.22fr) minmax(0, 0.78fr); }
        .sy-goya { display: flex; flex-direction: column; gap: 9px; }
        .sy-goya-b { display: flex; flex-direction: column; gap: 5px; }
        .sy-goya-y { font-size: 11.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T3.ink2}; }
        .sy-mavzular { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        .sy-mavzu { display: flex; flex-direction: column; align-items: center; gap: 1px; min-height: 78px; padding: 5px 4px; border-radius: 12px; border: 1.5px solid ${T3.line}; background: ${T3.paper}; font: inherit; color: ${T3.ink}; cursor: pointer; text-align: center; transition: border-color 0.15s, transform 0.15s, background 0.15s; }
        .sy-mavzu:hover { border-color: ${T3.ink2}; transform: translateY(-1px); }
        .sy-mavzu.on { border-color: ${T3.accent}; background: ${T3.accentSoft}; box-shadow: 0 6px 14px -10px rgba(255, 79, 40, 0.8); }
        .sy-mavzu img { width: 34px; height: 34px; }
        .sy-mavzu b { font-size: 12px; line-height: 1.2; }
        .sy-mavzu span { font-size: 10.5px; line-height: 1.25; color: ${T3.ink2}; }
        .sy-goya-savollar { position: relative; display: flex; flex-direction: column; gap: 9px; }
        .sy-goya-savollar.xira > .sy-goya-b { opacity: 0.45; }
        .sy-goya-avval { position: absolute; top: -4px; right: 0; font-size: 12px; font-weight: 700; color: ${T3.accent}; }
        .sy-goya input { height: 40px; padding: 0 12px; border-radius: 10px; border: 1.5px solid ${T3.line}; background: ${T3.paper}; font: 600 15px 'Manrope', sans-serif; color: ${T3.ink}; min-width: 0; }
        .sy-goya input:focus { outline: 2px solid ${T3.accent}; outline-offset: 1px; border-color: ${T3.accent}; }
        .sy-goya input.xato { border-color: ${T3.err}; }
        .sy-goya-ogoh { font-size: 12px; line-height: 1.35; color: ${T3.ink2}; }
        .sy-goya-xato { font-size: 12px; line-height: 1.35; color: ${T3.err}; font-weight: 700; }
        .sy-kimlar { display: flex; flex-wrap: wrap; gap: 6px; }
        .sy-kim { min-height: 36px; padding: 5px 12px; border-radius: 999px; border: 1.5px solid ${T3.line}; background: ${T3.paper}; font: 600 13px 'Manrope', sans-serif; color: ${T3.ink}; cursor: pointer; text-align: left; line-height: 1.3; }
        .sy-kim:hover:not(:disabled) { border-color: ${T3.ink2}; }
        .sy-kim.on { border-color: ${T3.accent}; background: ${T3.accentSoft}; }
        .sy-ranglar { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
        .sy-rang { display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 48px; padding: 3px 2px; border: 1.5px solid transparent; border-radius: 10px; background: transparent; font: 600 11px 'Manrope', sans-serif; color: ${T3.ink2}; cursor: pointer; }
        .sy-rang i { width: 26px; height: 26px; border-radius: 50%; background: var(--r); box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.45), 0 3px 6px -3px rgba(${T3.shadowBase}, 0.6); }
        .sy-rang.on { border-color: var(--r); background: ${T3.paper}; color: ${T3.ink}; }
        .sy-goya button:disabled { cursor: default; }
        .sy-goya.ixcham .sy-mavzular { grid-template-columns: repeat(5, minmax(0, 1fr)); }
        .sy-eskiz-u { display: flex; flex-direction: column; gap: 8px; }
        .sy-eskiz { position: relative; border-radius: 14px; overflow: hidden; box-shadow: 0 14px 28px -20px rgba(${T3.shadowBase}, 0.7); border: 1px solid ${T3.line}; background: #FDFDF8; }
        .sy-eskiz svg { display: block; width: auto; height: min(392px, calc(var(--vh, 800px) - 400px)); max-width: 100%; margin: 0 auto; }
        .lesson-root .sy-xul { margin: 0; font-size: 13.5px; }
        .sy-eskiz-t { position: absolute; top: 10px; left: 12px; font: italic 700 13px 'Fraunces', serif; color: ${ESK.qalam}; }
        .sy-esk-xira { font: italic 600 12px 'Manrope', sans-serif; fill: ${ESK.xira}; }
        .sy-esk-nom { font-family: 'Fraunces', serif; font-style: italic; font-weight: 400; fill: #1D2433; }
        .sy-esk-gap { font: italic 500 10.5px 'Manrope', sans-serif; fill: #3A4152; }
        .sy-esk-tugma { font: 800 10.5px 'Manrope', sans-serif; }
        .sy-esk-son { font: 800 15px 'Manrope', sans-serif; }
        .sy-esk-kichik { font: 600 9px 'Manrope', sans-serif; fill: #4B5566; }
        .sy-esk-izoh { font: italic 600 11px 'Manrope', sans-serif; fill: ${ESK.qalam}; } .sy-esk-izoh.qalin { font-weight: 800; }
        .sy-esk-rasm { filter: grayscale(1) contrast(1.15); opacity: 0.88; }
        .sy-esk-yangi { animation: sy-chiz 0.6s ease-out; transform-box: fill-box; transform-origin: center; }
        @keyframes sy-chiz { 0% { opacity: 0; transform: scale(0.94); } 100% { opacity: 1; transform: none; } }

        /* 3-ekran: aniq prompt kartasi (qismlar) + AI javobi: ikki telefon (noaniq · aniq) */
        .sy-s3 .q-split { grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); }
        .sy-pk3, .sy-pk5 { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 16px; background: ${T3.paper}; border: 1px solid ${T3.line}; box-shadow: 0 10px 22px -18px rgba(${T3.shadowBase}, 0.5); }
        .sy-pk3-bosh, .sy-pk5-bosh { display: flex; align-items: center; gap: 10px; }
        .sy-pk3-bosh b, .sy-pk5-bosh b { font-size: 14px; }
        .sy-pk3-kim { font: 700 10.5px 'JetBrains Mono', monospace; letter-spacing: 0.04em; color: ${T3.ink2}; padding: 2px 8px; border-radius: 6px; background: ${T3.bg}; }
        .sy-pk3-son { margin-left: auto; font: 700 12px 'JetBrains Mono', monospace; color: ${T3.accent}; }
        .lesson-root p.sy-pk3-asos { align-self: flex-start; padding: 5px 12px; border-radius: 14px 14px 14px 4px; background: ${T3.accentSoft}; font-size: 14px; font-weight: 700; color: ${T3.ink}; }
        .sy-pk3-r { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .sy-pq { display: flex; flex-direction: column; gap: 3px; padding: 6px 10px; border-radius: 10px; background: ${T3.bg}; box-shadow: inset 3px 0 0 var(--qr); min-height: 60px; justify-content: center; }
        .sy-pq.bor { background: ${T3.paper}; border: 1px solid ${T3.line}; }
        .sy-pq.yangi { animation: sy-pq 0.9s ease-out; }
        @keyframes sy-pq { 0% { background: ${T3.accentSoft}; } 100% { background: ${T3.paper}; } }
        .sy-qism { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: 9px; row-gap: 2px; width: 100%; min-height: 44px; padding: 2px 0; border: 0; background: none; font: inherit; text-align: left; cursor: pointer; color: ${T3.ink2}; }
        .sy-qism .sy-pq-e { grid-column: 1 / -1; }
        .sy-qism:hover .sy-pq-y { box-shadow: 0 0 0 3px rgba(20, 17, 14, 0.12); }
        .sy-qism-iz { font-size: 12.5px; color: ${T3.ink2}; }
        .sy-pq-y { display: inline-flex; align-items: center; padding: 3px 10px; margin-right: 7px; border-radius: 999px; background: var(--qr); color: #FFFFFF; font-size: 12px; font-weight: 800; white-space: nowrap; }
        .sy-qism .sy-pq-y { margin-right: 0; }
        .lesson-root p.sy-pq-t { font-size: 13px; line-height: 1.45; color: ${T3.ink}; }
        .sy-pq-e { font-size: 12px; line-height: 1.35; color: ${T3.ink2}; }
        .sy-pq-e.ok { color: ${T3.ok}; font-weight: 700; }
        .sy-chat { display: flex; flex-direction: column; min-width: 0; border-radius: 16px; overflow: hidden; background: ${T3.paper}; border: 1px solid ${T3.line}; box-shadow: 0 12px 26px -20px rgba(${T3.shadowBase}, 0.6); }
        .sy-chat-bosh { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 6px 12px; border-bottom: 1px solid ${T3.line}; font-size: 13.5px; }
        .sy-ai-b { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T3.ink}; color: #FFFFFF; }
        .sy-chat-yorliq { margin-left: auto; font-size: 10.5px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; color: ${T3.ink2}; padding: 2px 8px; border: 1px dashed ${T3.ink2}; border-radius: 999px; }
        .sy-chat-tana { padding: 10px 12px; background: ${T3.bg}; }
        .sy-chat-puf { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px; border-radius: 4px 16px 16px 16px; background: ${T3.paper}; border: 1px solid ${T3.line}; }
        .sy-javob { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; }
        .sy-javob-y { align-self: stretch; text-align: center; font-size: 11.5px; font-weight: 700; color: ${T3.ink2}; padding: 2px 6px; border-radius: 6px; background: ${T3.bg}; }
        .sy-javob.aniq .sy-javob-y { background: ${T3.accentSoft}; color: ${T3.ink}; }
        .lesson-root .sy-javob p { font-size: 11px; line-height: 1.35; color: ${T3.ink}; text-align: center; min-height: 30px; }
        .lesson-root .sy-chat-xul { margin: 0; border-radius: 0; font-size: 13px; }
        .lesson-root p.sy-chat-x { padding: 7px 12px; border-top: 1px solid ${T3.line}; font-size: 11.5px; line-height: 1.4; color: ${T3.ink2}; }

        /* 5-ekran: prompt kartasi (rangli so'zlar bosiladi) + proyektordagi javobni tekshirish */
        .sy-s5 .q-split { grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr); }
        .sy-s5-chap { display: flex; flex-direction: column; gap: 8px; }
        .sy-pk5-t { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; background: ${T3.bg}; }
        .lesson-root p.sy-pk5-q { position: relative; padding-left: 12px; font-size: 12.5px; line-height: 1.5; color: ${T3.ink}; }
        .sy-pk5-q i { position: absolute; left: 0; top: 3px; bottom: 3px; width: 3px; border-radius: 2px; background: var(--qr); }
        .sy-chip { display: inline; padding: 0 3px; border: 0; border-bottom: 2px dashed ${T3.accent}; border-radius: 3px; background: ${T3.accentSoft}; font: inherit; font-weight: 700; color: ${T3.ink}; cursor: pointer; }
        .sy-chip.on { background: ${T3.accent}; color: #FFFFFF; }
        .sy-nusxa { margin-left: auto; min-height: 34px; padding: 5px 14px; border-radius: 10px; border: 1.5px solid ${T3.ink}; background: ${T3.paper}; font: 700 13px 'Manrope', sans-serif; color: ${T3.ink}; cursor: pointer; white-space: nowrap; }
        .sy-nusxa:hover { background: ${T3.ink}; color: #FFFFFF; }
        .sy-nusxa.ok { border-color: ${T3.ok}; color: ${T3.ok}; background: ${T3.okFon}; }
        .sy-chip-panel { padding: 10px 12px; animation: sy-kir 0.3s ease-out both; }
        .sy-tk5 { display: flex; flex-direction: column; gap: 9px; padding: 12px 14px; border-radius: 16px; background: ${T3.paper}; border: 1.5px solid ${T3.ink}; }
        .sy-tk5-bosh { display: flex; flex-direction: column; gap: 2px; } .sy-tk5-bosh b { font-size: 15px; }
        .sy-tk5-yorliq { font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T3.accent}; }
        .sy-tk5-r { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
        .sy-tk5-r li { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px; background: ${T3.bg}; }
        .sy-tk5-r li.ha { background: ${T3.okFon}; } .sy-tk5-r li.yoq { background: ${T3.accentSoft}; }
        .sy-tk5-s { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T3.paper}; font: 800 12px 'Manrope', sans-serif; color: ${T3.ink2}; }
        .sy-tk5-r li.ha .sy-tk5-s { background: ${T3.ok}; color: #FFFFFF; }
        .sy-tk5-t { font-size: 13px; line-height: 1.35; color: ${T3.ink}; }
        .sy-tk5-b { display: flex; gap: 4px; }
        .sy-ha, .sy-yoq { min-width: 50px; min-height: 36px; padding: 4px 10px; border-radius: 9px; border: 1.5px solid ${T3.line}; background: ${T3.paper}; font: 700 12.5px 'Manrope', sans-serif; color: ${T3.ink}; cursor: pointer; }
        .sy-ha.on { border-color: ${T3.ok}; background: ${T3.ok}; color: #FFFFFF; } .sy-yoq.on { border-color: ${T3.accent}; background: ${T3.accent}; color: #FFFFFF; }
        .lesson-root p.sy-tk5-n { padding: 8px 11px; border-radius: 10px; background: ${T3.accentSoft}; font-size: 13px; line-height: 1.45; color: ${T3.ink}; animation: sy-kir 0.35s ease-out both; }
        .lesson-root p.sy-tk5-n.ok { background: ${T3.okFon}; }
        .lesson-root p.sy-tk5-yoq { padding: 10px 12px; border-radius: 10px; background: ${T3.bg}; font-size: 13.5px; color: ${T3.ink2}; }
        .sy-matnli { align-self: flex-start; min-height: 34px; padding: 4px 2px; border: 0; background: none; font: 700 12.5px 'Manrope', sans-serif; color: ${T3.ink2}; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .sy-matnli:hover { color: ${T3.accent}; }

        /* 6-ekran: topshiriqlar · kod oynasi · telefon (uch ustun bir balandlikda) */
        .sy-s6 .q-kod { grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr); }
        .sy-s6 .q-kod > .q-col:first-child > .q-karta { max-height: max(330px, calc(var(--vh, 800px) - 372px)); overflow-y: auto; scrollbar-width: thin; }
        .sy-s6 .q-kod > .q-col > .q-karta { padding: 12px 13px; gap: 8px; }
        .sy-topsh { display: flex; flex-direction: column; gap: 8px; }
        .sy-topsh-r { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .sy-topsh-r li { display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px; padding: 6px 9px; border-radius: 11px; background: ${T3.bg}; border: 1px solid transparent; transition: background 0.3s, border-color 0.3s; }
        .sy-topsh-r li.ok { background: ${T3.okFon}; border-color: rgba(31, 122, 77, 0.25); }
        .sy-topsh-r li.yangi { animation: sy-yashil 0.9s ease-out; }
        @keyframes sy-yashil { 0% { box-shadow: 0 0 0 0 rgba(31, 122, 77, 0.5); } 100% { box-shadow: 0 0 0 8px rgba(31, 122, 77, 0); } }
        .sy-topsh-n { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: ${T3.paper}; border: 1.5px solid ${T3.line}; font: 800 12px 'Manrope', sans-serif; color: ${T3.ink2}; }
        .sy-topsh-r li.ok .sy-topsh-n { background: ${T3.ok}; border-color: ${T3.ok}; color: #FFFFFF; }
        .sy-topsh-b { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .sy-topsh-bosh { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; } .sy-topsh-bosh b { font-size: 13.5px; }
        .sy-topsh-y { font-size: 12.5px; line-height: 1.4; color: ${T3.ink}; }
        .sy-topsh-chip { align-self: flex-start; font-size: 11.5px; font-weight: 700; color: ${T3.ink2}; padding: 1px 8px; border-radius: 999px; background: ${T3.paper}; border: 1px dashed ${T3.line}; }
        .sy-topsh-h { font-size: 12px; line-height: 1.35; font-weight: 700; }
        .sy-topsh-h.err { color: ${T3.ink2}; font-weight: 600; } .sy-topsh-h.ok { color: ${T3.ok}; }
        .sy-topsh-sabab { font-size: 12px; line-height: 1.35; color: ${T3.ink}; }
        .sy-topsh-ranglar { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 2px; }
        .sy-kv { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; padding: 0; border-radius: 50%; border: 1.5px solid ${T3.line}; background: ${T3.paper}; cursor: pointer; }
        .sy-kv i { width: 20px; height: 20px; border-radius: 50%; background: var(--r); }
        .sy-kv:hover { border-color: ${T3.ink2}; }
        .sy-gal { display: flex; flex-direction: column; gap: 5px; }
        .sy-gal-y { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T3.ink2}; }
        .sy-gal-r { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }
        .sy-gal-k { display: grid; grid-template-columns: 30px minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 6px; align-items: center; min-height: 42px; padding: 4px 6px; text-align: left; border-radius: 10px; border: 1.5px solid ${T3.line}; background: ${T3.paper}; cursor: pointer; font: inherit; color: ${T3.ink}; }
        .sy-gal-k:hover { border-color: ${T3.ink2}; }
        .sy-gal-k.on { border-color: ${T3.ok}; background: ${T3.okFon}; }
        .sy-gal-k img { width: 30px; height: 30px; grid-row: 1 / 3; }
        .sy-gal-k code { font-size: 10px; font-weight: 700; color: ${T3.ink}; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .sy-gal-k span { font-size: 10.5px; color: ${T3.ink2}; line-height: 1.15; }
        .lesson-root p.sy-eslat { padding: 6px 10px; border-radius: 9px; background: ${T3.accentSoft}; font-size: 12px; line-height: 1.4; color: ${T3.ink}; }
        .lesson-root p.sy-tekshir6 { font-size: 12.5px; font-weight: 700; color: ${T3.ink2}; }
        .lesson-root p.sy-tekshir6.ok { color: ${T3.ok}; }
        .lesson-root .sy-xul6 { margin: 0; font-size: 13px; }
        .sy-yordam summary { cursor: pointer; font-weight: 700; color: ${T3.ink2}; font-size: 13px; min-height: 30px; display: flex; align-items: center; }
        .lesson-root .sy-yordam p { font-size: 12.5px; line-height: 1.5; color: ${T3.ink2}; padding-top: 4px; }
        .sy-s6-ong { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: stretch; height: 100%; min-height: 0; }
        .sy-s6-tab { display: none; }
        .sy-s6-kod { position: relative; display: flex; flex-direction: column; gap: 6px; min-width: 0; min-height: 0; }
        .sy-s6-kod .sy-kod { flex: none; height: max(300px, calc(var(--vh, 800px) - 412px)); }
        .sy-s6-tel { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .sy-qaytar { margin-left: auto; min-height: 28px; padding: 3px 10px; border-radius: 8px; border: 1px solid ${KOD_RANG.chiziq}; background: transparent; font: 700 11.5px 'Manrope', sans-serif; color: ${KOD_RANG.nom}; cursor: pointer; white-space: nowrap; }
        .sy-qaytar:hover { color: #FFFFFF; border-color: ${KOD_RANG.nom}; }
        .sy-tasdiq { position: absolute; z-index: 3; top: 44px; right: 10px; left: 10px; display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 12px; background: ${T3.paper}; box-shadow: 0 16px 32px -12px rgba(0, 0, 0, 0.5); animation: sy-kir 0.25s ease-out both; }
        .lesson-root .sy-tasdiq p { font-size: 13.5px; color: ${T3.ink}; }
        .sy-tasdiq span { display: flex; align-items: center; gap: 12px; }
        .sy-tugma2 { min-height: 38px; padding: 6px 16px; border-radius: 10px; border: 0; background: ${T3.ink}; color: #FFFFFF; font: 700 13.5px 'Manrope', sans-serif; cursor: pointer; }
        .sy-tugma2:hover { background: ${T3.accent}; }

        /* 7-ekran: savol ostidagi kod parchasi */
        .sy-savol7 { display: flex; flex-direction: column; gap: 10px; }
        .sy-kod-parcha .sy-kod-tana { overflow-x: auto; overflow-y: hidden; }
        .sy-kod-parcha { font-weight: 400; }
        .sy-kod-parcha .sy-kod-qat { font-size: 12.5px; }

        /* 8-ekran: QR, link, «Linkda nima bor» */
        .sy-s8 .q-split { grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr); }
        .sy-qr-k { gap: 12px; }
        .sy-qr-qator { display: grid; grid-template-columns: 158px minmax(0, 1fr); gap: 14px; align-items: start; }
        .sy-qr-joy { width: 158px; } .sy-qr-joy svg { display: block; width: 100%; height: auto; border-radius: 8px; }
        .sy-qr-past { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
        .lesson-root p.sy-izoh-q.chap { text-align: left; }
        .sy-link { display: block; padding: 8px 10px; border-radius: 9px; background: ${T3.bg}; border: 1px solid ${T3.line}; font: 600 11.5px 'JetBrains Mono', monospace; color: ${T3.ink}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .sy-qr-tugmalar { display: flex; flex-wrap: wrap; gap: 8px; }
        .sy-qr-tugmalar .sy-nusxa { margin-left: 0; }
        .sy-tel { min-height: 40px; padding: 7px 16px; border-radius: 10px; border: 0; background: ${T3.accent}; color: #FFFFFF; font: 700 13.5px 'Manrope', sans-serif; cursor: pointer; box-shadow: 0 8px 18px -8px rgba(255, 79, 40, 0.7); }
        .sy-tel.ok { background: ${T3.ok}; box-shadow: none; }
        .lesson-root p.sy-ogoh { padding: 8px 11px; border-radius: 10px; background: ${T3.accentSoft}; font-size: 12.5px; line-height: 1.45; color: ${T3.ink}; }
        .sy-qr-yoq { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 158px; padding: 12px; border-radius: 12px; background: ${T3.errFon}; border: 1.5px solid ${T3.err}; }
        .lesson-root .sy-qr-yoq p { font-size: 13.5px; font-weight: 700; color: ${T3.ink}; }
        .sy-linkda { display: flex; flex-direction: column; gap: 6px; }
        .sy-linkda dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; margin: 0; padding: 9px 12px; border-radius: 12px; background: ${T3.bg}; font-size: 12.5px; line-height: 1.35; }
        .sy-linkda dt { color: ${T3.ink2}; font-weight: 600; }
        .sy-linkda dd { margin: 0; color: ${T3.ink}; font-weight: 700; display: flex; align-items: center; gap: 6px; min-width: 0; overflow-wrap: anywhere; }
        .sy-dd-rang { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
        .sy-linkda dd img { width: 22px; height: 22px; }
        .sy-s8-tel { display: flex; justify-content: center; }

        /* 10-ekran: sxematik xarita + kompaniya kartasi */
        .sy-s10 .q-split { grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr); }
        .sy-xarita { border-radius: 16px; overflow: hidden; border: 1px solid ${T3.line}; box-shadow: 0 12px 26px -20px rgba(${T3.shadowBase}, 0.6); background: #CFE5F5; }
        .sy-xarita svg { display: block; width: 100%; height: auto; }
        .sy-xr-okean { font: italic 600 10px 'Manrope', sans-serif; fill: #4F7EA6; letter-spacing: 0.04em; }
        .sy-xr-vodiy { font: 800 9.5px 'Manrope', sans-serif; fill: #2C7A37; }
        .sy-xr-kompas text { font: 800 7px 'Manrope', sans-serif; fill: #1D2433; }
        .sy-xr-pin { cursor: pointer; }
        .sy-xr-pin:focus-visible { outline: none; } .sy-xr-pin:focus-visible circle { stroke: ${T3.accent}; stroke-width: 3; }
        .sy-xr-pin.on circle { animation: sy-pin 1.6s ease-in-out infinite; }
        @keyframes sy-pin { 0%, 100% { stroke-width: 2; } 50% { stroke-width: 4.5; } }
        .sy-xr-pin-n { font: 800 9px 'Manrope', sans-serif; fill: #FFFFFF; pointer-events: none; }
        .sy-xr-nom { font: 800 10px 'Manrope', sans-serif; fill: #1D2433; paint-order: stroke; stroke: #FFF7E3; stroke-width: 3px; }
        .sy-xr-joy { font: italic 600 9px 'Manrope', sans-serif; fill: #6B5A35; }
        .sy-komp { gap: 9px; animation: sy-kir 0.35s ease-out both; }
        .sy-komp-y { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T3.accent}; }
        .sy-komp-bosh { display: flex; align-items: baseline; gap: 10px; }
        .sy-komp-bosh b { font-size: 22px; letter-spacing: -0.01em; }
        .sy-komp-yil { font: 700 13px 'JetBrains Mono', monospace; color: ${T3.ink2}; padding: 1px 8px; border-radius: 6px; background: ${T3.bg}; }
        .sy-komp-v, .sy-bekat-v { display: flex; flex-direction: column; gap: 6px; }
        .lesson-root .sy-komp-v .q-variant.ok, .lesson-root .sy-bekat-v .q-variant.ok { border-color: ${T3.ok}; background: ${T3.okFon}; color: ${T3.ok}; }
        .lesson-root .sy-komp-v .q-variant.xato, .lesson-root .sy-bekat-v .q-variant.xato { border-color: ${T3.err}; background: ${T3.errFon}; color: ${T3.err}; }
        .sy-komp-fakt { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 10px; align-items: center; padding: 9px 11px; border-radius: 12px; background: ${T3.bg}; animation: sy-kir 0.35s ease-out both; }
        .sy-komp-fakt.ok { background: ${T3.okFon}; }
        .lesson-root .sy-komp-fakt p { font-size: 13px; line-height: 1.45; color: ${T3.ink}; }
        .sy-startap { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; border: 1.5px solid ${T3.ok}; background: ${T3.paper}; }
        .lesson-root .sy-startap p { font-size: 13px; line-height: 1.45; color: ${T3.ink}; } .lesson-root p.sy-startap-n { font-weight: 800; color: ${T3.ok}; }
        .sy-maosh { margin-top: 8px; scroll-margin-top: 12px; }

        /* 11-ekran: Demo Day va «qaysi bekat» */
        .sy-s11 .q-split { grid-template-columns: minmax(0, 1.34fr) minmax(0, 0.66fr); }
        .sy-s11 .q-split > .q-col:first-child { order: 2; }
        .sy-s11-past { display: flex; flex-direction: column; gap: 10px; }
        .sy-s11-past .q-karta { padding: 12px 14px; gap: 8px; }
        .sy-s11-past .q-variant { min-height: 40px; padding: 8px 14px; }
        .lesson-root .sy-demo p { font-size: 13.5px; line-height: 1.5; color: ${T3.ink}; }

        /* 12-ekran: bosqichlar, ovoz qoidasi, viktorina */
        .sy-s12 { display: flex; flex-direction: column; gap: 12px; }
        .sy-y-cta { display: flex; flex-direction: column; gap: 10px; }
        .sy-y-cta-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
        .sy-y-nat { font-size: 15px; font-weight: 800; color: ${T3.ok}; }
        .sy-y-nat.bosh { color: ${T3.ink2}; font-weight: 600; }
        .sy-qoida .sa-doska-ochar { margin-top: 6px; align-self: flex-start; }
        .sy-ovoz { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; align-items: start; animation: sy-kir 0.35s ease-out both; }
        .sy-ovoz-tel { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .sy-qoida ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
        .sy-qoida li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; align-items: center; font-size: 14px; line-height: 1.4; color: ${T3.ink}; }
        .sy-qoida li span { display: flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: ${T3.accentSoft}; color: ${T3.accent}; font-weight: 800; }
        .sy-qoida .q-btn { align-self: flex-start; margin-top: 6px; }

        @media (max-width: 860px) {
          .sy-s0 .q-split, .sy-s2 .q-split, .sy-s3 .q-split, .sy-s5 .q-split, .sy-s8 .q-split, .sy-s10 .q-split, .sy-s11 .q-split { grid-template-columns: minmax(0, 1fr); }
          .sy-s6 .q-kod { grid-template-columns: minmax(0, 1fr); }
          .sy-s11 .q-split > .q-col:first-child { order: 0; }
        }
        @media (max-width: 640px) {
          .sy-kod { --lh: 24px; }
          .sy-hook-sayt { grid-template-columns: minmax(0, 1fr); justify-items: center; }
          .sy-hook-kod .sy-kod { height: 420px; }
          .sy-reja { flex-direction: column; }
          .sy-mavzular { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .sy-ranglar { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .sy-eskiz svg { width: 100%; height: auto; }
          .sy-chat-puf { gap: 6px; padding: 8px; }
          .sy-s6-ong { grid-template-columns: minmax(0, 1fr); height: auto; }
          .sy-s6-tab { display: inline-flex; }
          .sy-s6-ong .sy-s6-tel { display: none; }
          .sy-s6-ong.tel .sy-s6-tel { display: flex; }
          .sy-s6-ong.tel .sy-s6-kod { display: none; }
          .sy-s6-kod .sy-kod { height: 460px; max-height: 460px; }
          .sy-s6 .q-kod > .q-col:first-child > .q-karta { max-height: none; overflow: visible; }
          .sy-gal-r { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sy-qr-qator { grid-template-columns: minmax(0, 1fr); justify-items: center; }
          .sy-ovoz { grid-template-columns: minmax(0, 1fr); justify-items: center; }
          .sy-tk5-r li { grid-template-columns: 24px minmax(0, 1fr); } .sy-tk5-b { grid-column: 2; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sy-hamyon.tush .sy-hamyon-t, .sy-tf.yon .sy-tf-ramka, .sy-belgi.yon, .sy-esk-yangi, .sy-pq.yangi, .sy-topsh-r li.yangi, .sy-xr-pin.on circle, .sy-sabab, .sy-komp, .sy-komp-fakt, .sy-kir, .sy-ovoz, .sy-vik, .sy-chip-panel, .sy-tasdiq, .lesson-root p.sy-tk5-n, .lesson-root p.sy-sabab { animation: none !important; }
        }
        .btn-white-accent { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; background: ${T3.paper}; color: ${T3.accent}; border: none; border-radius: 12px; letter-spacing: 0.01em; box-shadow: 0 8px 22px -4px rgba(255,79,40,0.35), 0 0 0 1px rgba(255,79,40,0.12); }
        .btn-white-accent:hover:not(:disabled) { background: ${T3.accent}; color: #fff; box-shadow: 0 12px 28px -6px rgba(255,79,40,0.55); }
        .btn-white-accent:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: 0 4px 12px -4px rgba(${T3.shadowBase},0.14); }
        .btn-ghost { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; background: transparent; color: ${T3.ink}; border: none; border-radius: 12px; box-shadow: none; }
        .btn-ghost:hover:not(:disabled) { background: ${T3.paper}; box-shadow: 0 6px 18px -6px rgba(${T3.shadowBase},0.18); }
        .btn-ghost:disabled { opacity: 0.4; cursor: not-allowed; }

        /* === MENTOR === */
        .mentor { display: flex; gap: 12px; align-items: flex-start; }
        .zoomable { position: relative; }
        .zoomable.z-float > .zoom-btn { visibility: hidden; } /* ⛶ bo'sh joy ustida osilmasin (ZBTN, 159-qonun) */
        .flow-label:has(+ .zoomable.z-empty) { display: none; } /* bo'sh ustun ustida yorliq yolg'iz osilmasin (bridge 40-band, F-0926-01) */
        .zoom-btn { position: absolute; top: 6px; right: 6px; z-index: 5; width: 30px; height: 30px; border-radius: 8px; border: none; background: rgba(255,255,255,0.82); color: ${T3.ink2}; font-size: 14px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px -4px rgba(${T3.shadowBase},0.22); transition: all 0.2s; }
        .zoom-btn:hover { background: ${T3.paper}; color: ${T3.accent}; transform: scale(1.08); }
        /* F-1004-12: ⛶ matn ustiga tushmasin. Keng ekranda tugma kontentdan tashqarida, o'ng chetda turadi;
           torroq ekranda ichkarida qoladi va o'ng ustunning birinchi yorlig'iga o'ngdan 40 px joy beriladi. */
        @media (min-width: 1200px) { .zoomable:not(.zoom-on) > .zoom-btn { top: 0; right: -42px; } .zoomable.z-float:not(.zoom-on) > .zoom-btn { visibility: visible; } }
        @media (max-width: 1199px) { .zoomable:not(.z-float):not(.zoom-on) > .split > :last-child > :is(p, h2, h3, h4, .eyebrow, .flow-label, .note-h):first-child, .zoomable:not(.z-float):not(.zoom-on) > .zoom-btn + :is(p, h2, h3, h4, .eyebrow, .flow-label, .note-h) { padding-right: 40px; } }
        .zoom-backdrop { position: fixed; inset: 0; background: rgba(14,14,16,0.55); z-index: 1000; animation: fade-step 0.25s ease; }
        /* F-1127-07: kattalashgan holat — ekran o'rtasida, tabiiy kengligida, --zs marta kattalashtirilgan; tugma (×) o'z o'lchamida qoladi */
        .zoomable.zoom-on { position: fixed; z-index: 1001; top: 50%; left: 50%; box-sizing: content-box; width: var(--zw); max-width: none; margin: 0; padding: 14px; transform: translate(-50%, -50%) scale(var(--zs)); transform-origin: center; background: ${T3.bg}; border-radius: 18px; box-shadow: 0 30px 80px -20px rgba(${T3.shadowBase}, 0.55); animation: zoom-kir 0.2s ease-out; }
        .zoomable.zoom-on > .zoom-btn { top: 6px; right: 6px; visibility: visible; transform: scale(calc(1 / var(--zs))); transform-origin: top right; }
        .zoomable.z-foydasiz:not(.zoom-on) > .zoom-btn { display: none; }
        @keyframes zoom-kir { from { opacity: 0; } to { opacity: 1; } }
        @keyframes zoom-pop { from { opacity: 0; transform: translate(-50%,-50%) scale(0.93); } to { opacity: 1; transform: translate(-50%,-50%) scale(1); } }
        .mentor-ava { width: 40px; height: 40px; border-radius: 50%; overflow: hidden; flex-shrink: 0; background: ${T3.accentSoft}; box-shadow: 0 4px 12px -4px rgba(${T3.shadowBase},0.28); }
        .mentor-ava img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .mentor-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
        .mentor-name { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 13px; color: ${T3.accent}; letter-spacing: 0.01em; }
        .mentor-msg { background: ${T3.paper}; border-radius: 4px 14px 14px 14px; padding: 13px 16px; color: ${T3.ink}; box-shadow: 0 6px 18px -6px rgba(${T3.shadowBase},0.16); }

        /* === HOOK OPSIYALARI (radio) === */
        .hook-ack { margin: 2px 0 0; font-family: 'Manrope', sans-serif; font-weight: 500; font-size: clamp(13px,1.5vw,14.5px); color: ${T3.ink2}; }


        .h-title { font-size: clamp(22px,4vw,36px); letter-spacing: -0.015em; text-wrap: balance; }
        .h-ask { font-size: clamp(19px,2.6vw,27px); line-height: 1.32; letter-spacing: -0.01em; text-wrap: balance; }
        .body { font-size: clamp(14px,1.6vw,16px); line-height: 1.5; }
        .eyebrow { font-size: clamp(11px,1.3vw,12px); letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600; }
        .small { font-size: clamp(12.5px,1.4vw,13.5px); }

        /* === STAGE === */
        .stage { max-width: 1100px; margin: 0 auto; height: calc(100dvh / var(--lz, 1)); display: flex; flex-direction: column; }
        .stage-header { flex-shrink: 0; background: ${T3.bg}; padding-top: clamp(12px,2vw,18px); padding-bottom: clamp(8px,1.5vw,12px); }
        .stage-content { flex: 1; min-height: 0; padding-top: clamp(10px,1.7vw,16px); padding-bottom: clamp(17px,3.4vw,34px); display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; }
        .stage-content.narrow { max-width: 680px; width: 100%; margin: 0 auto; }
        .stage-nav { flex-shrink: 0; background: ${T3.bg}; border-top: 1px solid rgba(167,166,162,0.25); padding-top: clamp(12px,2vw,15px); padding-bottom: clamp(12px,2vw,15px); display: flex; gap: 12px; align-items: center; }
        .chrome { display: flex; align-items: center; justify-content: space-between; }
        .chrome-left { display: flex; align-items: center; gap: 10px; color: ${T3.ink2}; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: ${T3.accent}; box-shadow: 0 0 8px rgba(255,79,40,0.55); }
        .progress-track { height: 3px; background: rgba(167,166,162,0.25); width: 100%; margin-bottom: 12px; border-radius: 99px; }
        .progress-bar { height: 100%; background: ${T3.accent}; transition: width 0.5s cubic-bezier(.4,0,.2,1); border-radius: 99px; box-shadow: 0 0 10px rgba(255,79,40,0.55), 0 0 3px rgba(255,79,40,0.4); }
        .frame-soft { background: ${T3.accentSoft}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(255,79,40,0.22); }
        .frame-success { background: ${T3.okFon}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(31,122,77,0.22); }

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
        .ring-num { font-family: 'Fraunces', serif; font-size: 30px; font-weight: 400; line-height: 1; } .ring-den { color: ${T3.ink2}; font-size: 20px; } .ring-lbl { font-size: 10px; color: ${T3.ink2}; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 3px; }
        .card { background: ${T3.paper}; border-radius: 16px; padding: 18px 20px; box-shadow: 0 8px 22px -6px rgba(${T3.shadowBase},0.14); }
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
        .mentor-cue { font-family: 'Manrope'; font-weight: 600; font-size: 11px; color: ${T3.accent}; letter-spacing: 0.01em; }

        /* === 🃏 FLASHCARDS — qolipda: QKartochka (DE-204) === */

        /* === 🔤 KOD-ATAMA CHIP (fmtCode) === */
        .qcode { font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 0.92em; background: rgba(20,17,14,0.08); border-radius: 6px; padding: 1px 6px; white-space: nowrap; }

        /* === Konfetti (yakun bayrami) === */
        .confetti { position: fixed; inset: 0; pointer-events: none; z-index: 1200; overflow: hidden; }
        .confetti-bit { position: absolute; top: -24px; opacity: 0; will-change: transform, opacity; animation-name: confetti-fall; animation-timing-function: cubic-bezier(.25,.6,.45,1); animation-iteration-count: 1; animation-fill-mode: forwards; box-shadow: 0 2px 6px -2px rgba(${T3.shadowBase},0.3); }
        @keyframes confetti-fall { 0% { transform: translateY(-24px) rotate(0deg); opacity: 0; } 8% { opacity: 1; } 55% { transform: translateY(48vh) translateX(22px) rotate(320deg); } 100% { transform: translateY(104vh) translateX(-12px) rotate(680deg); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .confetti { display: none; } }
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
        .mstats { background: ${T3.paper}; border: 1.5px solid rgba(${T3.shadowBase},0.12); border-radius: 16px; padding: clamp(14px,2vw,20px); display: flex; flex-direction: column; gap: 12px; box-shadow: 0 10px 30px -12px rgba(${T3.shadowBase},0.18); }
        .mstats-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
        .mstats-lbl { font-family: 'Manrope'; font-weight: 800; font-size: 12.5px; letter-spacing: 0.07em; text-transform: uppercase; color: ${T3.accent}; }
        .mstats-n { font-family: 'Manrope'; font-size: 13.5px; font-weight: 600; color: ${T3.ink2}; }
        .mstats-reveal { font-family: 'Manrope'; font-weight: 700; font-size: 12.5px; background: ${T3.paper}; color: ${T3.accent}; border: 1px solid ${T3.accent}; border-radius: 99px; padding: 7px 14px; cursor: pointer; white-space: nowrap; box-shadow: 0 4px 12px -4px rgba(${T3.shadowBase},0.35); transition: all 0.2s; }
        .mstats-reveal:hover { color: #fff; background: ${T3.accent}; box-shadow: 0 6px 16px -4px rgba(255,79,40,0.5); }
        .mstats-reveal.ready { color: #fff; background: ${T3.accent}; animation: mstats-pulse 1.6s ease-in-out infinite; }
        @keyframes mstats-pulse { 0%,100% { box-shadow: 0 4px 12px -4px rgba(255,79,40,0.5); } 50% { box-shadow: 0 4px 18px 0 rgba(255,79,40,0.55); } }
        .mstats-prog { height: 7px; background: rgba(${T3.shadowBase},0.09); border-radius: 99px; overflow: hidden; }
        .mstats-prog-fill { display: block; height: 100%; border-radius: 99px; background: ${T3.accent}; transition: width 0.6s cubic-bezier(.4,0,.2,1); }
        .mstats-prog-fill.full { background: ${T3.ok}; }
        .mstats-big { display: flex; gap: 10px; flex-wrap: wrap; }
        .mstats-chip { flex: 1; min-width: 96px; display: flex; flex-direction: column; align-items: center; gap: 2px; border-radius: 14px; padding: clamp(10px,1.6vw,14px) 8px; }
        .mstats-chip-n { font-family: 'Manrope'; font-weight: 800; font-size: clamp(24px,3.4vw,34px); line-height: 1; }
        .mstats-chip-t { font-family: 'Manrope'; font-weight: 600; font-size: 12px; }
        .mstats-chip.okc  { background: ${T3.okFon}; } .mstats-chip.okc .mstats-chip-n, .mstats-chip.okc .mstats-chip-t { color: ${T3.ok}; }
        .mstats-chip.badc { background: ${T3.accentSoft}; } .mstats-chip.badc .mstats-chip-n, .mstats-chip.badc .mstats-chip-t { color: ${T3.accent}; }
        .mstats-chip.waitc { background: rgba(${T3.shadowBase},0.06); } .mstats-chip.waitc .mstats-chip-n, .mstats-chip.waitc .mstats-chip-t { color: ${T3.ink2}; }
        .mstats-chip.ansc { background: rgba(255,79,40,0.10); } .mstats-chip.ansc .mstats-chip-n, .mstats-chip.ansc .mstats-chip-t { color: ${T3.accent}; }
        .mstats-hidden { margin: 0; font-family: 'Manrope'; font-size: 12.5px; font-style: italic; color: ${T3.ink2}; }
        .mstats-bars { display: flex; flex-direction: column; gap: 8px; }
        .mstats-row { display: flex; align-items: center; gap: 10px; transition: opacity 0.4s; }
        .mstats-row.dimmed { opacity: 0.4; }
        .mstats-abc { width: 28px; height: 28px; border-radius: 9px; color: #fff; font-family: 'Manrope'; font-weight: 800; font-size: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 3px 8px -3px rgba(${T3.shadowBase},0.3); }
        .mstats-track { flex: 1; height: 16px; background: rgba(${T3.shadowBase},0.07); border-radius: 99px; overflow: hidden; }
        .mstats-fill { display: block; height: 100%; border-radius: 99px; transition: width 0.6s cubic-bezier(.4,0,.2,1); opacity: 0.85; }
        .mstats-count { min-width: 108px; text-align: right; font-size: 12px; font-weight: 600; color: ${T3.ink2}; white-space: nowrap; }
        .mstats-waitrow { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .mstats-wait-lbl { font-family: 'Manrope'; font-weight: 700; font-size: 12px; color: ${T3.ink2}; }
        .mstats-wait-chip { font-family: 'Manrope'; font-weight: 600; font-size: 12px; color: ${T3.ink2}; background: rgba(${T3.shadowBase},0.07); border-radius: 99px; padding: 3px 10px; }
        .mstats-wait-chip.more { color: ${T3.ink2}; }
        .mstats-warn.mstats-warn { margin: 0; font-family: 'Manrope'; font-weight: 600; font-size: 13px; color: ${T3.accent}; background: ${T3.accentSoft}; border-radius: 10px; padding: 9px 12px; }
        .mstats-wait { margin: 0; font-size: 12.5px; color: ${T3.ink2}; font-style: italic; }
        @media (max-width: 560px) { .mstats-count { min-width: 78px; font-size: 11px; } }
        .mstats-verdict-t { margin: 0; font-family: 'Manrope', sans-serif; font-size: clamp(13px,1.6vw,15px); line-height: 1.45; color: ${T3.ink}; }
        .rc-open { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13px,1.6vw,15px); background: ${T3.accent}; color: #fff; border: none; border-radius: 10px; padding: 10px 18px; cursor: pointer; box-shadow: 0 8px 20px -6px rgba(255,79,40,0.5); transition: all 0.2s; }
        .rc-open:hover { transform: translateY(-1px); box-shadow: 0 12px 26px -6px rgba(255,79,40,0.55); }
        .rc-open.soft { background: ${T3.paper}; color: ${T3.accent}; box-shadow: 0 4px 12px -5px rgba(${T3.shadowBase},0.2); }
        .rc-open-mini { align-self: flex-start; margin-top: 10px; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; background: ${T3.paper}; color: ${T3.accent}; border: none; border-radius: 99px; padding: 8px 14px; cursor: pointer; box-shadow: 0 4px 12px -5px rgba(${T3.shadowBase},0.2); transition: all 0.2s; }
        .rc-open-mini:hover { transform: translateY(-1px); }

        /* === 📖 QAYTA TUSHUNTIRISH (recap overlay) — proyektorga katta shrift === */
        .rc-overlay { position: fixed; inset: 0; z-index: 10005; background: ${T3.bg}; display: flex; flex-direction: column; align-items: center; padding: clamp(14px,3vw,32px); overflow-y: auto; animation: fade-step 0.3s ease-out; font-family: 'Manrope', sans-serif; }
        .rc-head { width: 100%; max-width: 880px; display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .rc-tag { font-weight: 800; font-size: clamp(11px,1.4vw,13px); letter-spacing: 0.1em; text-transform: uppercase; color: ${T3.accent}; background: ${T3.accentSoft}; border-radius: 99px; padding: 6px 14px; white-space: nowrap; }
        .rc-title { font-family: 'Source Serif 4', serif; font-weight: 600; font-size: clamp(16px,2.4vw,22px); color: ${T3.ink}; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .rc-x { background: ${T3.paper}; border: none; border-radius: 10px; width: 36px; height: 36px; font-size: 15px; color: ${T3.ink2}; cursor: pointer; flex-shrink: 0; box-shadow: 0 4px 12px -4px rgba(${T3.shadowBase},0.22); transition: all 0.2s; }
        .rc-x:hover { color: ${T3.accent}; }
        .rc-card { flex: 1; width: 100%; max-width: 880px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: clamp(10px,2.2vw,20px); padding: clamp(16px,3vw,28px) 0; animation: fade-step 0.35s ease-out; }
        .rc-ic { font-size: clamp(44px,8vw,76px); line-height: 1; }
        .rc-h { font-family: 'Source Serif 4', serif; font-weight: 600; font-size: clamp(24px,4.6vw,44px); color: ${T3.ink}; line-height: 1.12; max-width: 800px; margin: 0; }
        .rc-body { font-size: clamp(15px,2.4vw,21px); line-height: 1.55; color: ${T3.ink2}; max-width: 720px; margin: 0; }
        .rc-body b { color: ${T3.ink}; }
        .rc-vis { margin-top: clamp(4px,1vw,10px); display: flex; justify-content: center; width: 100%; }
        .rc-flow { display: flex; align-items: center; justify-content: center; gap: clamp(6px,1.4vw,12px); flex-wrap: wrap; }
        .rc-chip { font-weight: 700; font-size: clamp(13px,2vw,18px); background: ${T3.paper}; color: ${T3.ink}; border-radius: 12px; padding: clamp(8px,1.4vw,13px) clamp(12px,2vw,18px); box-shadow: 0 6px 16px -6px rgba(${T3.shadowBase},0.2); white-space: nowrap; }
        .rc-arr { font-size: clamp(15px,2.2vw,22px); color: ${T3.accent}; font-weight: 800; }
        .rc-ask { font-weight: 600; font-size: clamp(13px,1.8vw,16px); color: ${T3.accent}; background: ${T3.accentSoft}; border-radius: 12px; padding: 10px 18px; max-width: 660px; }
        .rc-nav { width: 100%; max-width: 880px; display: flex; align-items: center; gap: 14px; flex-shrink: 0; padding-top: 8px; }
        .rc-dots { flex: 1; display: flex; justify-content: center; gap: 8px; }
        .rc-dot { width: 10px; height: 10px; border-radius: 99px; background: rgba(167,166,162,0.4); cursor: pointer; transition: all 0.25s; border: none; padding: 0; }
        .rc-dot.fill { background: ${T3.ink2}; }
        .rc-dot.cur { background: ${T3.accent}; width: 26px; }
        .rc-btn { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13px,1.7vw,16px); border: none; border-radius: 12px; padding: clamp(11px,1.6vw,14px) clamp(18px,2.6vw,26px); cursor: pointer; background: ${T3.accent}; color: #fff; box-shadow: 0 6px 18px -4px rgba(${T3.shadowBase},0.32); transition: all 0.2s; white-space: nowrap; }
        .rc-btn:hover:not(:disabled) { background: ${T3.accent}; }
        .rc-btn:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }
        .rc-btn.ghost { background: transparent; color: ${T3.ink2}; box-shadow: none; }
        .rc-btn.ghost:hover:not(:disabled) { background: ${T3.paper}; color: ${T3.ink}; }
        .rc-btn.done { background: ${T3.ok}; color: #fff; }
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
        @keyframes tap-hint-pulse { 0% { box-shadow: 0 4px 12px -5px rgba(${T3.shadowBase},0.18), 0 0 0 0 rgba(255,79,40,0.4); } 70%,100% { box-shadow: 0 4px 12px -5px rgba(${T3.shadowBase},0.18), 0 0 0 8px rgba(255,79,40,0); } }
        .bnode.on { opacity: 1; transform: scale(1); }
        .bnode.trig.on { box-shadow: inset 0 0 0 1.5px ${T3.accent}, 0 8px 18px -6px rgba(255,79,40,0.3); }
        .bnode.sheet.on { box-shadow: inset 0 0 0 1.5px ${T3.accent}, 0 8px 18px -6px rgba(255,79,40,0.3); }
        .bnode.act.on { background: ${T3.okFon}; box-shadow: inset 0 0 0 1.5px ${T3.ok}, 0 8px 18px -6px rgba(31,122,77,0.3); }
        .bflow-arrow.on { color: ${T3.accent}; opacity: 1; }
        @keyframes think-pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .gear-slot.on { opacity: 1; box-shadow: inset 0 0 0 1.5px ${T3.ok}, 0 6px 16px -6px rgba(31,122,77,0.26); background: ${T3.okFon}; }
        .bot-status.on .bot-status-dot { background: ${T3.ok}; box-shadow: 0 0 8px rgba(31,122,77,0.55); }
        @keyframes bot-status-danger { 0%,100% { box-shadow: 0 5px 14px -7px rgba(${T3.shadowBase},0.16), 0 0 0 1.5px ${T3.err}55; } 50% { box-shadow: 0 5px 14px -7px rgba(${T3.shadowBase},0.16), 0 0 0 5px ${T3.err}22; } }

        /* to'g'ri terilganda — qadamlar KETMA-KET tasdiqlanadi (yuqoridan pastga to'lqin) */
        /* SNAP — bo'lak slotga tushganda "qulflandi" hissi (fill-mode YO'Q — sudrash transform'i erkin qolsin) */

        /* tap-hint affordance — bosilmagan kartalar "meni bos" deb pulslaydi (11.7). Bosilgach pulsatsiya TO'XTAYDI = progress signali. */
        /* 11.15 — jonli badge xira, hover'da tiniq (proyektorda xalaqit bermaydi) */
        .live-badge { opacity: 0.4; transition: opacity 0.25s ease, box-shadow 0.25s ease; }
        .live-badge:hover, .live-badge:focus-within { opacity: 1; box-shadow: 0 8px 24px -6px rgba(58,53,48,0.32) !important; }
        @media (hover: none) { .live-badge { opacity: 0.62; } }

        /* ===== 🏙️ SHAHAR KONTENT KOMPONENTLARI (arxitektura darsi) ===== */

        /* qaytarilgan keyframes (saralashdan keyin) */
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-step { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <SaytCtx.Provider value={sayt}>
      <AchMissCtx.Provider value={achMissVal}>
      <LiveGateCtx.Provider value={{ locked, live }}>
        <div className="lesson-root">
          {live.mode === "choosing" ? <LiveGate live={live} title={tr3(LESSON_META.lessonTitle)} /> : <>
            <Current screen={screen} storedAnswer={answers[screen]} answers={answers} onAnswer={recordAnswer} onNext={next} onPrev={prev} goTo={goTo} onReset={reset} onFinish={finishLesson} live={live} />
            <LiveBadge live={live} total={TOTAL_SCREENS} />
            </>}
        </div>
      </LiveGateCtx.Provider>
      </AchMissCtx.Provider>
      </SaytCtx.Provider>
    </LangContext.Provider>;
}

// src/sinov/lms-entry:SaytimSinov.jsx
function CcLessonEntry(props) {
  const r = __ccRef(false);
  if (!r.current) {
    r.current = true;
    startLessonRun(props);
  }
  return __ccEl(SaytimSinov, props);
}
CcLessonEntry.startRun = startLessonRun;
CcLessonEntry.localStorage = previewLocalStorage;
export {
  CcLessonEntry as default
};
