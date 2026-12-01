// ============================================================
//  AVTO-YIG'ILGAN FAYL — QO'LDA TAHRIRLAMANG.
//  Manba:  src/sinov/AiOrgatSinov.jsx
//  Kompilyator: yo'q (dars uni import qilmaydi)
//  Qayta yig'ish:  node scripts/build-lms.mjs src/sinov/AiOrgatSinov.jsx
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

// src/sinov/lms-entry:AiOrgatSinov.jsx
import { createElement as __ccEl, useRef as __ccRef } from "react";

// src/sinov/AiOrgatSinov.jsx
import React5, { useState as useState6, useEffect as useEffect7, useLayoutEffect, useRef as useRef6, createContext as createContext2, useContext as useContext2, useCallback as useCallback3, useMemo as useMemo3 } from "react";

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
  const openChannel = useCallback((tok, att) => {
    if (!att || att.status !== "active") {
      setProgressChannel(lessonId, null);
      return;
    }
    setProgressChannel(lessonId, {
      token: tok,
      attemptId: att.id,
      status: "active",
      lessonVersion,
      onFinished: (info) => setAttempt((a) => a && a.id === att.id ? { ...a, status: "finished", finish_reason: info?.reason || "completed" } : a)
    });
  }, [lessonId, lessonVersion]);
  const applyServerSession = useCallback((p, tok) => {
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
      openChannel(tok, p.attempt);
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
      openChannel(tok, p.attempt);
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
    const tok = lmsTokenRef.current;
    if (!tok) return;
    setLms((s) => ({ ...s, state: "joining", message: "" }));
    try {
      const body = { lesson_id: lessonId };
      if (lessonVersion) body.lesson_version = lessonVersion;
      if (sessionId) body.session_id = sessionId;
      if (keyRef.current && peekTokenRole(tok) === "mentor") body.answer_key = keyRef.current;
      const res = await withLangRetry((lang) => lmsJoin(tok, lang ? { ...body, lang } : body));
      if (res && Array.isArray(res.choose)) {
        setLms({ state: "choose", choices: res.choose, message: "" });
        return;
      }
      if (applyServerSession(res, tok)) {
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
    const tok = lmsTokenRef.current;
    if (!tok) return false;
    setBusy(true);
    try {
      const res = await withLangRetry((lang) => lmsRestart(tok, lessonId, lessonVersion, lang));
      return applyServerSession(res, tok);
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
    const tok = lmsTokenRef.current;
    if (!tok || peekTokenRole(tok) !== "student") return;
    let on2 = true, inFlight = false;
    const recheck = async () => {
      if (!on2 || inFlight || typeof document !== "undefined" && document.hidden) return;
      inFlight = true;
      try {
        const body = { lesson_id: lessonId };
        if (lessonVersion) body.lesson_version = lessonVersion;
        const res = await withLangRetry((lang) => lmsJoin(tok, lang ? { ...body, lang } : body));
        if (!on2 || !res || res.mode !== "student") return;
        resetResultDetails(lessonId, { keepArena: true });
        if (applyServerSession(res, tok)) setLiveJoinedNote(true);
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
var QChip = ({ holat, silk, className, children, ...p }) => <button type="button" className={cx("q-chip", holat, silk && "q-silk", className)} {...p}>{children}</button>;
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

// src/sinov/SinovAsos.jsx
import React4, { useState as useState5, useEffect as useEffect6, useRef as useRef5, useMemo as useMemo2, useCallback as useCallback2, useId } from "react";
import { createPortal } from "react-dom";
var IMG_H01 = "https://go.coddycamp.uz/uploads/media_library/40677b9ee6a5cffdddd0c3d6c25690da.jpg";
var IMG_H02 = "https://go.coddycamp.uz/uploads/media_library/442709ab403ae3619d3e95a969d23f91.jpg";
var IMG_H03 = "https://go.coddycamp.uz/uploads/media_library/4143dca4f756810c158b0550fb585a5a.jpg";
var IMG_H04 = "https://go.coddycamp.uz/uploads/media_library/6cd95f56b9a2fe97086a35daa69d2a55.jpg";
var IMG_H05 = "https://go.coddycamp.uz/uploads/media_library/7ae4ae6a589f02dd54c6d8750206dba8.jpg";
var IMG_H06 = "https://go.coddycamp.uz/uploads/media_library/874fd96172765ad16b83779945cb81ae.jpg";
var IMG_H07 = "https://go.coddycamp.uz/uploads/media_library/f79b90cad4be48350e02a88d64ddb401.jpg";
var IMG_H08 = "https://go.coddycamp.uz/uploads/media_library/e6a49dbb3cde5e26de63c5ac4daf947f.jpg";
var IMG_H09 = "https://go.coddycamp.uz/uploads/media_library/93b12388b4400243015614086160c6fa.jpg";
var IMG_H10 = "https://go.coddycamp.uz/uploads/media_library/7006dbb75694ce656c90f9a078df10b5.jpg";
var IMG_H11 = "https://go.coddycamp.uz/uploads/media_library/3b686504df2ce4cad0eaf249b9d4b0ed.jpg";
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
var T = { ...qolipRang("tex"), shadowBase: "58, 53, 48" };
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
var RASM = {
  hakaton: [IMG_H01, IMG_H02, IMG_H03, IMG_H04, IMG_H05, IMG_H06, IMG_H07, IMG_H08, IMG_H09, IMG_H10, IMG_H11, IMG_H12],
  musobaqa: [IMG_M1, IMG_M2, IMG_M3, IMG_M4],
  tadbir: [IMG_T1, IMG_T2, IMG_T3, IMG_T4, IMG_T5],
  bitiruv: [IMG_B1, IMG_B2, IMG_B3, IMG_B4],
  ochiqEshik: IMG_OCHIQ,
  sovga: { macbook: IMG_MACBOOK, iphone: IMG_IPHONE, matepad: IMG_MATEPAD, lenovo: IMG_LENOVO },
  coin: IMG_COIN
};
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
  const manba = useRef5(Math.random().toString(36).slice(2));
  const oqi = useCallback2(() => {
    const a = lsOqi(kalit, []);
    return Array.isArray(a) ? a.filter((x) => typeof x === "string") : [];
  }, [kalit]);
  const [ids, setIds] = useState5(oqi);
  const ref = useRef5(ids);
  useEffect6(() => {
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
  const saqla = useCallback2((a) => {
    ref.current = a;
    setIds(a);
    lsYoz(kalit, a.length ? a : null);
    try {
      window.dispatchEvent(new CustomEvent(COIN_HODISA, { detail: { kalit, manba: manba.current } }));
    } catch (_) {
    }
  }, [kalit]);
  const qosh = useCallback2((vazifaId) => {
    const id = String(vazifaId);
    if (ref.current.includes(id)) return false;
    saqla([...ref.current, id]);
    return true;
  }, [saqla]);
  const bormi = useCallback2((vazifaId) => ref.current.includes(String(vazifaId)), []);
  const tozala = useCallback2(() => saqla([]), [saqla]);
  return { soni: ids.length, qosh, bormi, tozala, vazifalar: ids };
}
function CoinHamyon({ soni = 0, til = "uz", ixcham = false, className }) {
  const oldin = useRef5(soni);
  const [tush, setTush] = useState5(0);
  useEffect6(() => {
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
  const [faol, setFaol] = useState5(boshlash);
  const [korildi, setKorildi] = useState5(() => [boshlash]);
  const [savol, setSavol] = useState5(null);
  const [berilgan, setBerilgan] = useState5([]);
  const [sovga, setSovga] = useState5(null);
  const tugadi = useRef5(false);
  const och = (i) => {
    setFaol(i);
    setKorildi((a) => a.includes(i) ? a : [...a, i]);
    if (onBolak) onBolak(i);
  };
  useEffect6(() => {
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
  const [joriy, setJoriy] = useState5(boshId);
  const [i, setI] = useState5(0);
  const [ochiq, setOchiq] = useState5(null);
  const [toxta, setToxta] = useState5(false);
  useEffect6(() => {
    setJoriy(boshId);
    setI(0);
    setOchiq(null);
  }, [boshId]);
  const tur = TADBIR_TUR.find((x) => x.id === joriy) || TADBIR_TUR[0];
  const n = tur.fotolar.length;
  const f = tur.fotolar[Math.min(i, n - 1)];
  const harakatsiz = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect6(() => {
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
  const yopRef = useRef5(null);
  const oldingiFokus = useRef5(null);
  const tegish = useRef5(null);
  const yur = useCallback2((d) => onI((i + d + n) % n), [i, n, onI]);
  useEffect6(() => {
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
  useEffect6(() => {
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
  const [tanlov, setTanlov] = useState5(fi);
  useEffect6(() => {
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
  const [q, setQ] = useState5(taxmin != null ? Number(taxmin) : 1500);
  const [ochiq, setOchiq] = useState5(taxmin != null);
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
  const [q, setQ] = useState5(() => doskaToza(lsOqi(k, null)));
  const [tahrir, setTahrir] = useState5(false);
  const birinchi = useRef5(null);
  useEffect6(() => {
    setQ(doskaToza(lsOqi(k, null)));
  }, [k]);
  useEffect6(() => {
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
  const [ochiq, setOchiq] = useState5(true);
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
  const [ochiq, setOchiq] = useState5(false);
  const yopRef = useRef5(null);
  useEffect6(() => {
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
  const yol = String(sahifa || "").replace(/^\/+/, "");
  const havola = SAYT_MANZIL + "/" + yol + "#" + b64urlYoz(JSON.stringify(data == null ? {} : data));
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
  const q = useMemo2(() => t ? qrMatritsa(t) : null, [t]);
  if (!q) return null;
  const s = q.n + 8;
  let d = "";
  for (let y = 0; y < q.n; y++) for (let x = 0; x < q.n; x++) if (q.m[y][x]) d += "M" + (x + 4) + " " + (y + 4) + "h1v1h-1z";
  return <svg className={cx2("sa-qr", className)} viewBox={"0 0 " + s + " " + s} shapeRendering="crispEdges" role="img" aria-label={mt(S.qrAria, til)} data-versiya={q.v}>
      <rect width={s} height={s} fill="#FFFFFF" />
      <path d={d} fill="#000000" />
    </svg>;
}
var qisqaHavola = (h) => {
  const s = h.replace(/^https?:\/\//, "");
  return s.length > 64 ? s.slice(0, 44) + "…" + s.slice(-14) : s;
};
function QrKarta({ havola, til = "uz", sarlavha, izoh }) {
  const h = havolaMatn(havola);
  const ogoh = havola && typeof havola === "object" ? havola.ogohlantirish : h.length > HAVOLA_CHEGARA ? S.ogoh : null;
  const sigmaydi = !!h && qrBayt(h).length > QR_SIGIM;
  const [nusxa, setNusxa] = useState5(0);
  useEffect6(() => {
    setNusxa(0);
  }, [h]);
  const v = useMemo2(() => {
    const q = h ? qrMatritsa(h) : null;
    return q ? q.v : 0;
  }, [h]);
  const nusxala = async () => {
    try {
      await navigator.clipboard.writeText(h);
      setNusxa(1);
    } catch (_) {
      setNusxa(2);
    }
  };
  if (!h) return null;
  return <div className="sa-qrk">
      <div className={cx2("sa-qrk-qr", v > 12 ? "katta" : v > 6 && "orta", sigmaydi && "yoq")}>
        {sigmaydi ? <span className="sa-qrk-yoq"><Ikon nom="yop" />{mt(S.qrSigmaydi, til)}</span> : <QrKod matn={h} til={til} />}
        <span className="sa-qrk-burchak" aria-hidden="true"><i /><i /><i /><i /></span>
      </div>
      <div className="sa-qrk-ong">
        <b className="sa-qrk-sar"><span className="sa-qrk-sar-i"><Ikon nom="telefon" /></span>{sarlavha ? mt(sarlavha, til) : mt(S.qrSar, til)}</b>
        <ol className="sa-qrk-qadam"><li>{mt(S.qr1, til)}</li><li>{mt(S.qr2, til)}</li></ol>
        <code className="sa-qrk-havola" title={h}>{qisqaHavola(h)}</code>
        <div className="sa-qrk-tugma">
          <a className="sa-qrk-och" href={h} target="_blank" rel="noopener noreferrer">{mt(S.ochish, til)}<Ikon nom="havola" /></a>
          <QTugma ikkinchi className="sa-qrk-nusxa" onClick={nusxala}><Ikon nom={nusxa === 1 ? "chek" : "nusxa"} />{mt(nusxa === 1 ? S.nusxalandi : nusxa === 2 ? S.nusxaXato : S.nusxa, til)}</QTugma>
        </div>
        {ogoh && !sigmaydi && <div className="sa-qrk-ogoh" role="status">{mt(ogoh, til)}</div>}
        {izoh && <p className="sa-qrk-izoh">{mt(izoh, til)}</p>}
      </div>
    </div>;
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
var sinovAsosCss = (t = T) => {
  const sb = t.shadowBase || "58, 53, 48";
  const soya = "0 1px 2px rgba(" + sb + ", 0.06), 0 10px 26px -18px rgba(" + sb + ", 0.55)";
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
  .sa-yorliqlar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; padding: 6px; background: ${t.paper}; border: 1px solid ${t.line}; border-radius: 16px; box-shadow: ${soya}; }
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
  .sa-ustoz-btn { display: flex; align-items: center; gap: 12px; min-height: 66px; padding: 12px 16px; border: 1.5px solid ${t.line}; border-radius: 15px; background: ${t.paper}; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; box-shadow: ${soya}; transition: border-color 0.15s, background 0.15s, transform 0.15s; }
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
  .sa-dars-t { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 104px; padding: 16px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; font-size: 16px; font-weight: 700; line-height: 1.45; box-shadow: ${soya}; text-wrap: balance; }
  .sa-dars-hafta { display: flex; align-items: center; justify-content: center; gap: 12px; align-self: center; padding: 10px 18px 10px 10px; border-radius: 999px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; font-size: 15.5px; }
  .sa-dars-hafta-ikon { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: ${t.accentSoft}; color: ${t.accent}; }
  .sa-dars-nuqta { display: inline-flex; gap: 5px; }
  .sa-dars-nuqta i { width: 10px; height: 10px; border-radius: 3px; background: ${t.accent}; }

  /* 3 · Coin do'koni: vitrina + coin izohi + bugungi hamyon */
  .sa-dokon { display: flex; flex-direction: column; gap: 14px; }
  .sa-vitrina { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .sa-sovga { position: relative; display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 10px 12px; border: 1.5px solid ${t.line}; border-radius: 16px; background: #FFFFFF; color: ${t.ink}; font-family: ${shrift}; text-align: left; cursor: pointer; transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s; box-shadow: ${soya}; }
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
  .sa-dokon-past { display: flex; flex-direction: column; gap: 4px; padding: 12px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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
  .sa-yol-xarita { position: relative; width: 100%; aspect-ratio: 1000 / 250; border-radius: 18px; border: 1px solid ${t.line}; background-color: ${t.paper}; background-image: radial-gradient(rgba(${sb}, 0.13) 1px, transparent 1.3px); background-size: 16px 16px; box-shadow: ${soya}; }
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
  .sa-yol-izoh { display: flex; align-items: flex-start; gap: 14px; min-height: 86px; padding: 12px 18px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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
  .sa-maosh-chap, .sa-mj { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 20px 22px; border-radius: 18px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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
  .sa-doska-taxta { position: relative; padding: 14px 18px 0; border-radius: 20px; border: 1px solid ${t.line}; background: radial-gradient(60% 85% at 50% 0%, #FFF0E8 0%, ${t.paper} 72%); box-shadow: ${soya}; overflow: hidden; }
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
  .sa-qrk { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 24px; padding: 20px 22px; border-radius: 20px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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
  .sa-yakun-karta { display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; border-radius: 18px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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
  .sa-yakun-dars { display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 12px; padding: 14px 16px; border-radius: 16px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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
    .sa-yb-izoh { display: flex; flex-direction: column; gap: 8px; margin: 0 0 8px 56px; padding: 12px 14px; border-radius: 14px; background: ${t.paper}; border: 1px solid ${t.line}; box-shadow: ${soya}; }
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

// src/sinov/AiOrgatSinov.jsx
var MENTOR_IMG = "https://go.coddycamp.uz/uploads/media_library/c7b711619071c92bef604c7ad68380dd.png";
var T2 = { ...qolipRang("tex"), shadowBase: "58, 53, 48" };
var __lang = "uz";
var tr2 = (node) => {
  if (node === null || node === void 0) return "";
  if (typeof node === "string") return node;
  if (React5.isValidElement(node)) return node;
  return node[__lang] ?? node.uz ?? node.ru ?? "";
};
var ou = (o) => o && typeof o === "object" && !React5.isValidElement(o) ? o.uz ?? "" : o;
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
  const [isMobile, setIsMobile] = useState6(typeof window !== "undefined" ? window.innerWidth < breakpoint : false);
  useEffect7(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);
  return isMobile;
}
var LESSON_META = { lessonId: "sinov-01-ai-v1", lessonTitle: { uz: "AI'ni o'zim o'rgataman", ru: "Я сам обучаю ИИ" } };
var SCREEN_META = [
  { id: "s0", type: "hook", template: "custom", scored: false, scope: "hook" },
  { id: "s1", type: "rule", template: "custom", scored: false, scope: null },
  { id: "s2", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s3", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s4", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s5", type: "test", template: "MCScreen", scored: true, scope: "module-mikro" },
  { id: "s6", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s7", type: "practice", template: "custom", scored: false, scope: null },
  { id: "s8", type: "test", template: "MCScreen", scored: true, scope: "module-mikro" },
  { id: "s9", type: "info", template: "custom", scored: false, scope: null },
  { id: "s10", type: "exploration", template: "custom", scored: false, scope: null },
  { id: "s11", type: "info", template: "custom", scored: false, scope: null },
  { id: "s12", type: "practice", template: "custom", scored: false, scope: null },
  { id: "s13", type: "summary", template: "custom", scored: false, scope: null }
  // F-1130-02: viktorina alohida ekran emas — yakunda (AI Startup'dagidek)
];
var USTOZ = {
  s0: { m: 3, v: { uz: "Bola kamerani o'zi yoqadi va AI hali hech narsani bilmasligini ko'radi.", ru: "Ученик сам включает камеру и видит, что ИИ пока ничего не знает." }, d: { uz: "Kamerani yoqishga ruxsat bering (brauzer so'raganda «Ruxsat berish»). Kamera ishlamagan bolaga «Kamerasiz, chizib ko'rsataman»ni bosishni ayting.", ru: "Разрешите доступ к камере (когда браузер спросит — «Разрешить»). Если камера не работает, пусть ученик нажмёт «Без камеры, нарисую»." } },
  s1: { m: 2, v: { uz: "Dars oxirida qo'lda nima bo'lishini ko'rsatadi: o'z AI'ining kartasi.", ru: "Показывает, что будет в руках в конце урока: карточка своего ИИ." }, d: { uz: "4 qadamni ovoz chiqarib o'qing. Savol bermang — darhol 3-ekranga o'ting.", ru: "Прочитайте 4 шага вслух. Вопросов не задавайте — сразу переходите к 3-му экрану." } },
  s2: { m: 7, v: { uz: "«AI misoldan o'rganadi» — kodsiz va tez: bola xabarlarni saralaydi, keyin bitta xabarni ataylab buzib, AI ham adashishini ko'radi.", ru: "«ИИ учится на примерах» — без кода и быстро: ученик сортирует сообщения, потом нарочно «ломает» одно и видит, что ИИ тоже ошибается." }, d: { uz: "Sinfdan so'rang: «Kim AI'ni adashtira oldi?» Bittasi ekranini ko'rsatsin.", ru: "Спросите класс: «Кто смог обмануть ИИ?» Пусть один покажет свой экран." } },
  s3: { m: 10, v: { uz: "AI'ning hamma bilimi shu yerda yig'iladi: har ishoraga 10 tadan surat.", ru: "Здесь собираются все знания ИИ: по 10 снимков на каждый жест." }, d: { uz: "Qo'l oq ramka ichida bo'lsin, yuz emas — sinf bo'ylab yurib tekshiring. Qo'lni sekin qimirlatib, yaqin-uzoq ko'rsatishni ayting.", ru: "Рука должна быть в белой рамке, а не лицо — пройдите по классу и проверьте. Скажите медленно двигать рукой: ближе и дальше." } },
  s4: { m: 8, v: { uz: "AI haqiqatan o'rganadi; foiz — «eng o'xshash 10 ta suratdan nechtasi».", ru: "ИИ учится по-настоящему; процент — «сколько из 10 самых похожих снимков»." }, d: { uz: "Kimda AI adashsa: «O'sha ishoraga yana surat qo'shing» deng — bu darsning asosiy saboqi.", ru: "Если у кого-то ИИ ошибается, скажите: «Добавьте ещё снимков этого жеста» — это главный урок занятия." } },
  s5: { m: 2, v: { uz: "Bugungi asosiy fikrni tekshiradigan birinchi savol.", ru: "Первый вопрос — проверяет главную мысль урока." }, d: { uz: "Hamma javob bergach «Natijani ochish»ni bosing va to'g'ri javobni bir gap bilan tushuntiring.", ru: "Когда все ответят, нажмите «Открыть результат» и объясните верный ответ одной фразой." } },
  s6: { m: 8, v: { uz: "AI faqat o'zi bilgan turlardan tanlaydi — bola chegarani o'zi topadi va yangi tur bilan tuzatadi.", ru: "ИИ выбирает только из видов, которые знает, — ученик сам находит предел и исправляет его новым видом." }, d: { uz: "Har sinovdan oldin sinfdan so'rang: «Taniydimi yoki adashadimi?» Kitob sinovida kulgi bo'ladi — shuni tushuntirishga ishlating.", ru: "Перед каждой проверкой спросите класс: «Узнает или ошибётся?» Проверка с книгой рассмешит — используйте это для объяснения." } },
  s7: { m: 10, v: { uz: "Darsning eng qiziq joyi: bola o'zi o'rgatgan AI bilan kompyuterga qarshi o'ynaydi.", ru: "Самое интересное место урока: ученик играет против компьютера со своим ИИ." }, d: { uz: "«Bir, ikki, uch!»ni sinf bilan birga ayting. Yutganlarning hisobini «Sinf doskasi»ga yozing (tugma pastda).", ru: "Говорите «Раз, два, три!» вместе с классом. Счёт победителей запишите на «Доску класса» (кнопка внизу)." } },
  s8: { m: 2, v: { uz: "AI nega «o'xshashini» tanlashini tekshiradigan savol.", ru: "Вопрос о том, почему ИИ выбирает «самое похожее»." }, d: { uz: "«Natijani ochish»dan keyin: «AI bilmagan narsani ham o'zi bilgan turlardan biriga o'xshatadi.»", ru: "После «Открыть результат»: «То, чего ИИ не знает, он тоже приравнивает к одному из знакомых видов.»" } },
  s9: { m: 8, v: { uz: "CoddyCamp hayoti: siz bilan tanishuv, dars qanday o'tadi, coin do'koni, tadbirlar.", ru: "Жизнь CoddyCamp: знакомство с вами, как проходит урок, магазин коинов, мероприятия." }, d: { uz: "3 savolga o'zingiz javob bering, 1–2 bolaga savol berish imkonini bering. Coin LMS'da yozilishini ayting.", ru: "Ответьте сами на 3 вопроса, дайте 1–2 ученикам задать вопрос. Скажите, что коины начисляются в LMS." } },
  s10: { m: 8, v: { uz: "Bugungi ish bola telefonidagi ilovalarda ham bor; keyin dasturchi maoshi.", ru: "То, что делали сегодня, есть и в приложениях на телефоне ученика; затем — зарплата разработчика." }, d: { uz: "Maoshdan oldin sinfdan taxmin so'rang — keyin javobni birga oching.", ru: "Перед зарплатой спросите у класса догадки — потом откройте ответ вместе." } },
  s11: { m: 5, v: { uz: "Bugungi dars kursning qayerida turishi.", ru: "Где сегодняшний урок находится в курсе." }, d: { uz: "Bekatlarni bosib, har biri haqida bir gapdan ayting. Demo Day'ni alohida ta'kidlang.", ru: "Нажимайте на остановки и говорите о каждой одну фразу. Отдельно подчеркните Demo Day." } },
  s12: { m: 5, v: { uz: "Uyga natija: «Mening AI'im» kartasi va QR.", ru: "Результат домой: карточка «Мой ИИ» и QR." }, d: { uz: "Hamma kartani saqlaganini yoki QR'ni telefonda ochganini tekshiring.", ru: "Проверьте, что все сохранили карточку или открыли QR на телефоне." } },
  s13: { m: 8, v: { uz: "Yakun va CODE STRIKE viktorinasi — butun sinf bir vaqtda.", ru: "Итог и викторина CODE STRIKE — весь класс одновременно." }, d: { uz: "CODE STRIKE'ni oching va hamma qo'shilgach «Testni boshlash»ni bosing. G'oliblarni e'lon qiling, keyin kursga yozilish haqida ayting.", ru: "Откройте CODE STRIKE и, когда все подключатся, нажмите «Начать тест». Объявите победителей, затем расскажите о записи на курс." } }
};
var TOTAL_SCREENS = SCREEN_META.length;
var SCORED_IDX = SCREEN_META.map((m, i) => m.scored ? i : null).filter((i) => i !== null);
var Zoomable = ({ children }) => {
  const [big, setBig] = useState6(false);
  const zref = useRef6(null);
  const [hasContent, setHasContent] = useState6(true);
  const [zFloat, setZFloat] = useState6(false);
  const [zo, setZo] = useState6(null);
  const [foyda, setFoyda] = useState6(true);
  const olch = () => {
    const el = zref.current;
    if (!el) return null;
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return null;
    return { w, h, s: Math.min((window.innerWidth * 0.94 - 28) / w, (window.innerHeight * 0.9 - 28) / h, 2) };
  };
  useEffect7(() => {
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
  useLayoutEffect(() => {
    const el = zref.current;
    if (!el) return;
    const kids = [...el.childNodes].filter((n) => !(n.nodeType === 1 && n.classList.contains("zoom-btn")));
    const c = kids.some((n) => (n.textContent || "").trim().length > 0 || n.nodeType === 1 && n.querySelector("img,svg,canvas,input,textarea,video,iframe,button"));
    if (c !== hasContent) setHasContent(c);
  });
  useEffect7(() => {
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
  }} aria-label={big ? tr2({ uz: "Kichraytirish", ru: "Уменьшить" }) : tr2({ uz: "Kattalashtirish", ru: "Увеличить" })} title={big ? tr2({ uz: "Kichraytirish", ru: "Уменьшить" }) : tr2({ uz: "Kattalashtirish", ru: "Увеличить" })}>{big ? "✕" : "⛶"}</button>}
        {children}
      </div>
    </>;
};
var CoinChip = () => {
  const { soni } = useContext2(CoinCtx);
  return <CoinHamyon soni={soni} til={__lang} />;
};
var Stage = ({ children, eyebrow, screen, totalScreens = TOTAL_SCREENS, navContent, narrow, mentorStatic, scrollSignal }) => {
  const isMobile = useIsMobile();
  const isNarrow = useIsMobile(768);
  const collapseOn = isNarrow && !mentorStatic;
  const padH = isMobile ? 12 : 60;
  const [mCollapsed, setMCollapsed] = useState6(false);
  const contentRef = useRef6(null);
  useEffect7(() => {
    setMCollapsed(false);
  }, [screen]);
  useEffect7(() => {
    if (!scrollSignal || !isNarrow) return;
    const el = contentRef.current;
    if (!el) return;
    const t = setTimeout(() => {
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }, 240);
    return () => clearTimeout(t);
  }, [scrollSignal, isNarrow]);
  const setCollapsed = useCallback3((v) => {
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
            <div className="chrome-left eyebrow"><span className="dot" /><span>{tr2(eyebrow)}</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <CoinChip />
              <div className="mono small" style={{ color: T2.ink2 }}>{String(screen + 1).padStart(2, "0")} / {String(totalScreens).padStart(2, "0")}</div>
            </div>
          </div>
        </div>
        <div ref={contentRef} onClick={onContentClick} onScroll={onContentScroll} className={`stage-content ${narrow ? "narrow" : ""}`} style={{ paddingLeft: padH, paddingRight: padH }}><UstozEslatma til={__lang} live={(useContext2(LiveGateCtx) || {}).live} e={SCREEN_META[screen] ? USTOZ[SCREEN_META[screen].id] : null} />{children}</div>
        {navContent && <div className="stage-nav" style={{ paddingLeft: padH, paddingRight: padH }}>{navContent}</div>}
      </div>
    </MentorCtx.Provider>;
};
var NavBack = ({ onPrev }) => <button className="btn-ghost" onClick={onPrev} style={{ padding: "clamp(11px,1.6vw,13px) clamp(16px,2.2vw,22px)", fontSize: "clamp(13px,1.5vw,15px)" }}>{tr2({ uz: "Orqaga", ru: "Назад" })}</button>;
var NavNext = ({ disabled, label, onClick, optionalLive }) => {
  const lbl = tr2(label) || tr2({ uz: "Davom etish", ru: "Продолжить" });
  const gate = useContext2(LiveGateCtx);
  const locked = !!(gate && gate.locked);
  const live = gate && gate.live;
  const freeRide = !!(optionalLive && live && live.mode === "student" && live.status !== "ended" && live.mentorAlive);
  return <button className="btn-white-accent" disabled={(freeRide ? false : disabled) || locked} onClick={onClick} title={locked ? tr2({ uz: "Mentor hali bu sahifaga o'tmadi", ru: "Ментор ещё не перешёл на эту страницу" }) : void 0} style={{ padding: "clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)", fontSize: "clamp(13px,1.5vw,15px)", marginLeft: "auto" }}>{locked ? tr2({ uz: "Mentorni kuting", ru: "Ждите ментора" }) : freeRide && disabled ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : lbl}</button>;
};
var MSTATS_COLORS = ["#019ACB", "#8B5CF6", "#E8A13A", "#E0559A"];
var RECAP_NEED_PCT = 60;
var RECAP_GOOD_PCT = 75;
var RECAP_MIN_ANSWERS = 3;
var INLINE_KEYS = { s5: 1, s8: 2 };
var RECAPS = {
  5: {
    title: { uz: "Misol yetmasa", ru: "Если примеров мало" },
    cards: [
      { ic: null, h: { uz: "Misol", ru: "Пример" }, body: { uz: <>AI har turni <b>siz ko'rsatgan suratlardan</b> o'rganadi.</>, ru: <>ИИ учится каждому виду <b>по снимкам, которые показали вы</b>.</> } },
      { ic: null, h: { uz: "Har xil surat", ru: "Разные снимки" }, body: { uz: <>Yaqin va uzoq, chap va o'ng qo'l: AI <b>ko'proq holatni</b> taniydi.</>, ru: <>Ближе и дальше, левая и правая рука: ИИ узнаёт <b>больше положений</b>.</> } },
      { ic: null, h: { uz: "Adashsa", ru: "Если ошибся" }, body: { uz: <>O'sha turga <b>yangi suratlar</b> qo'shasiz, AI darhol yangilanadi.</>, ru: <>Добавляете <b>новые снимки</b> этому виду — ИИ сразу обновляется.</> } }
    ]
  },
  8: {
    title: { uz: "AI faqat o'z turlarini biladi", ru: "ИИ знает только свои виды" },
    cards: [
      { ic: null, h: { uz: "Faqat o'z turlari", ru: "Только свои виды" }, body: { uz: <>AI har kadrni <b>o'zi bilgan turlardan</b> biriga o'xshatadi.</>, ru: <>ИИ приравнивает каждый кадр <b>к одному из знакомых видов</b>.</> } },
      { ic: null, h: { uz: "Eng o'xshashi", ru: "Самое похожее" }, body: { uz: <>Kitob qog'ozga o'xshasa, AI «Qog'oz» deydi.</>, ru: <>Если книга похожа на бумагу, ИИ скажет «Бумага».</> } },
      { ic: null, h: { uz: "Yangi tur", ru: "Новый вид" }, body: { uz: <>«Hech narsa» kabi tur qo'shsangiz, AI <b>uni ham ajratadi</b>.</>, ru: <>Добавите вид вроде «Ничего» — ИИ <b>научится отличать и его</b>.</> } }
    ]
  }
};
var TEST_IDX = (() => {
  const t = SCORED_IDX.filter((i) => INLINE_KEYS[SCREEN_META[i].id] !== -1);
  return t.length ? t : SCORED_IDX;
})();
function RecapOverlay({ screenIdx, onClose }) {
  const rc = RECAPS[screenIdx];
  const [i, setI] = useState6(0);
  useEffect7(() => {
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
        <span className="rc-tag">{tr2({ uz: "Qayta tushuntirish", ru: "Повторное объяснение" })}</span>
        <span className="rc-title">{tr2(rc.title)}</span>
        <button className="rc-x" onClick={onClose} aria-label={tr2({ uz: "Yopish", ru: "Закрыть" })}>✕</button>
      </div>
      <div className="rc-card" key={i}>
        {card.ic && <div className="rc-ic">{card.ic}</div>}
        <h2 className="rc-h">{tr2(card.h)}</h2>
        <p className="rc-body">{tr2(card.body)}</p>
        {card.vis && <div className="rc-vis">{card.vis}</div>}
        {card.ask && <div className="rc-ask">{tr2({ uz: "Sinfga savol:", ru: "Вопрос классу:" })} {tr2(card.ask)}</div>}
      </div>
      <div className="rc-nav">
        <button className="rc-btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{tr2({ uz: "← Oldingi", ru: "← Предыдущая" })}</button>
        <div className="rc-dots">{rc.cards.map((_, k) => <button key={k} className={`rc-dot ${k === i ? "cur" : k < i ? "fill" : ""}`} onClick={() => setI(k)} aria-label={`${k + 1}${tr2({ uz: "-karta", ru: "-я карта" })}`} />)}</div>
        {last ? <button className="rc-btn done" onClick={onClose}>{tr2({ uz: "✓ Tushunarli — davom etamiz", ru: "✓ Понятно — продолжаем" })}</button> : <button className="rc-btn" onClick={() => setI(i + 1)}>{tr2({ uz: "Keyingisi →", ru: "Дальше →" })}</button>}
      </div>
    </div>;
}
function MentorTestStats({ live, screenIdx, options, correctIdx, reveal, onReveal, onOpenRecap }) {
  const [data, setData] = useState6({ players: null, rows: [] });
  useEffect7(() => {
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
        <span className="mstats-lbl">{tr2({ uz: "Jonli natija", ru: "Живой результат" })}</span>
        <span className="mstats-n">{allIn ? tr2({ uz: "✓ Hamma javob berdi", ru: "✓ Все ответили" }) : <>{tr2({ uz: "Javob berdi:", ru: "Ответили:" })} <b>{answered}</b> / {total}</>}</span>
        {!reveal && onReveal && <button className={`mstats-reveal ${allIn ? "ready" : ""}`} onClick={onReveal}>{tr2({ uz: "Natijani ochish", ru: "Открыть результат" })}</button>}
      </div>
      <div className="mstats-prog"><span className={`mstats-prog-fill ${allIn ? "full" : ""}`} style={{ width: `${total ? Math.round(answered / total * 100) : 0}%` }} /></div>
      {reveal ? <div className="mstats-big">
          <div className="mstats-chip okc"><span className="mstats-chip-n">{ok}</span><span className="mstats-chip-t">{tr2({ uz: "to'g'ri", ru: "верно" })}</span></div>
          <div className="mstats-chip badc"><span className="mstats-chip-n">{bad}</span><span className="mstats-chip-t">{tr2({ uz: "xato", ru: "неверно" })}</span></div>
          <div className="mstats-chip waitc"><span className="mstats-chip-n">{total - answered}</span><span className="mstats-chip-t">{tr2({ uz: "kutilmoqda", ru: "ожидаем" })}</span></div>
        </div> : <div className="mstats-big">
          <div className="mstats-chip ansc"><span className="mstats-chip-n">{answered}</span><span className="mstats-chip-t">{tr2({ uz: "javob berdi", ru: "ответили" })}</span></div>
          <div className="mstats-chip waitc"><span className="mstats-chip-n">{total - answered}</span><span className="mstats-chip-t">{tr2({ uz: "kutilmoqda", ru: "ожидаем" })}</span></div>
        </div>}
      {!reveal && answered > 0 && <p className="mstats-hidden">{tr2({ uz: "Kim nimani tanlagani va to'g'ri/xato soni yashirin — «Natijani ochish» bosilganda sizda ham, o'quvchilar ekranida ham birdan ochiladi.", ru: "Кто что выбрал и число верных/неверных скрыто — при нажатии «Открыть результат» всё появится сразу и у вас, и на экранах учеников." })}</p>}
      {reveal && <div className="mstats-bars">
        {options.map((opt, i) => {
    const n = data.rows.filter((a) => a.picked === i).length;
    const pct = answered ? Math.round(n / answered * 100) : 0;
    const isC = reveal && i === correctIdx;
    const col = isC ? T2.ok : MSTATS_COLORS[i % 4];
    return <div key={i} className={`mstats-row ${reveal && !isC ? "dimmed" : ""}`}>
              <span className="mstats-abc" style={{ background: col }}>{isC ? "✓" : String.fromCharCode(65 + i)}</span>
              <span className="mstats-track"><span className="mstats-fill" style={{ width: `${answered ? Math.round(n / maxN * 100) : 0}%`, background: col }} /></span>
              <span className="mono mstats-count" style={isC ? { color: T2.ok, fontWeight: 800 } : void 0}>{n > 0 ? `${n} ${tr2({ uz: "o'quvchi", ru: "уч." })} · ${pct}%` : "—"}</span>
            </div>;
  })}
      </div>}
      {reveal && answered > 0 && (() => {
    const pct = Math.round(ok / answered * 100);
    const level = answered < RECAP_MIN_ANSWERS ? "few" : pct < RECAP_NEED_PCT ? "need" : pct < RECAP_GOOD_PCT ? "maybe" : "good";
    return <div className={`mstats-verdict ${level}`}>
            {level === "need" && <>
              <p className="mstats-verdict-t">{tr2({ uz: <>Faqat <b>{pct}%</b> to'g'ri — bu mavzu sinfga tushunarsiz qolgan. Davom etishdan oldin qisqa takrorlab oling.</>, ru: <>Только <b>{pct}%</b> верных — тема осталась непонятной классу. Перед продолжением коротко повторите.</> })}</p>
              {onOpenRecap && <button className="rc-open" onClick={onOpenRecap}>{tr2({ uz: "Qayta tushuntirish — ", ru: "Объяснить заново — " })}{tr2(RECAPS[screenIdx]?.title)}</button>}
            </>}
            {level === "maybe" && <>
              <p className="mstats-verdict-t">{tr2({ uz: <><b>{pct}%</b> to'g'ri — yomon emas. Xohlasangiz, davom etishdan oldin qisqa takrorlab oling.</>, ru: <><b>{pct}%</b> верных — неплохо. При желании коротко повторите перед продолжением.</> })}</p>
              {onOpenRecap && <button className="rc-open soft" onClick={onOpenRecap}>{tr2({ uz: "Qisqa takrorlash", ru: "Короткое повторение" })}</button>}
            </>}
            {level === "good" && <p className="mstats-verdict-t">{tr2({ uz: <><b>{pct}%</b> to'g'ri — sinf mavzuni o'zlashtirdi. Bemalol davom eting!</>, ru: <><b>{pct}%</b> верных — класс усвоил тему. Смело продолжайте!</> })}</p>}
            {level === "few" && <p className="mstats-verdict-t">{tr2({ uz: <>Javob berganlar kam ({answered} ta) — foiz bo'yicha xulosa chiqarish qiyin. O'zingiz baholang.</>, ru: <>Ответивших мало ({answered}) — по процентам судить трудно. Оцените сами.</> })}</p>}
          </div>;
  })()}
      {waiting.length > 0 && answered > 0 && <div className="mstats-waitrow">
          <span className="mstats-wait-lbl">{tr2({ uz: "Kutilmoqda:", ru: "Ожидаем:" })}</span>
          {waiting.slice(0, 8).map((p) => <span key={p.id} className="mstats-wait-chip">{p.nickname}</span>)}
          {waiting.length > 8 && <span className="mstats-wait-chip more">+{waiting.length - 8}</span>}
        </div>}
      {reveal && struggling && <p className="mstats-warn">{tr2({ uz: "Ko'pchilik xato qildi — bu mavzu tushunarsiz bo'lgan ko'rinadi. Qayta tushuntiring.", ru: "Большинство ошиблось — похоже, тема осталась непонятной. Объясните ещё раз." })}</p>}
      {answered === 0 && <p className="mstats-wait">{tr2({ uz: "O'quvchilar javoblari shu yerda jonli ko'rinadi…", ru: "Ответы учеников появятся здесь в реальном времени…" })}</p>}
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
  const mountTs = useRef6(Date.now());
  const [picked, setPicked] = useState6(storedAnswer?.lastPicked ?? storedAnswer?.picked ?? null);
  const [solved, setSolved] = useState6(storedAnswer ? storedAnswer.solved ?? storedAnswer.picked === correctIdx : false);
  const firstCorrectRef = useRef6(storedAnswer ? storedAnswer.firstAttemptCorrect ?? storedAnswer.correct ?? null : null);
  const [mReveal, setMReveal] = useState6(() => !!(isMentorLive && storedAnswer));
  const [recapOpen, setRecapOpen] = useState6(false);
  const hasRecap = !!RECAPS[screen];
  const doReveal = () => {
    setMReveal(true);
    if (live) live.mentorReveal(screen);
    if (storedAnswer === void 0) onAnswer(screen, { mentorRevealed: true });
  };
  const liveRevealScreen = live ? live.revealScreen : -1;
  useEffect7(() => {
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
    if (live && live.recordAttempt && !fpPractice) live.recordAttempt(screen, SCREEN_META[screen]?.id || `s${screen}`, i, Date.now() - mountTs.current, { question: questionText, options: options.map(ou), picked: ou(options[i]), correct: ou(options[correctIdx]), lang: typeof __lang !== "undefined" && __lang === "ru" ? "ru" : "uz" });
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
  return <Stage eyebrow={eyebrow} screen={screen} narrow audioState={audioText ? audio : void 0} navContent={<><NavBack onPrev={onPrev} /><NavNext disabled={isMentorLive ? !mReveal : !solved} label={isMentorLive ? mReveal ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : tr2({ uz: "Avval natijani oching", ru: "Сначала откройте результат" }) : solved ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : oneShot ? tr2({ uz: "Javob tanlang", ru: "Выберите ответ" }) : tr2({ uz: "To'g'ri javobni toping", ru: "Найдите верный ответ" })} onClick={onNext} /></>}>
      {
    /* D1/DE-203: ko'rinish — qolip QTest (texnik darslar standarti); mantiq (jonli ball, bitta urinish, mentor ochishi) — shu yerda */
  }
      <QTest
    savol={tr2(question)}
    ogoh={oneShot && !solved && tr2({ uz: "Jonli dars — bitta urinish, o'ylab bosing!", ru: "Живой урок — одна попытка, подумайте перед нажатием!" })}
    variantlar={options.map((opt) => fmtCode(tr2(opt)))}
    ixcham={picked !== null}
    yopiq={solved || isMentorLive}
    onTanla={pick}
    holat={(i) => isMentorLive ? mReveal ? i === correctIdx ? "ok" : "xira" : void 0 : solved ? waiting ? i === picked ? "kutish" : void 0 : i === correctIdx ? "ok" : wrongLocked && i === picked ? "xato" : "xira" : i === picked ? "xato" : void 0}
    javob={(isMentorLive ? mReveal : picked !== null) && <QTestJavob
      key={`${picked}-${solved}-${waiting}`}
      tur={waiting ? "kutish" : isMentorLive || solved && !wrongLocked ? "ok" : "qayta"}
      sarlavha={isMentorLive ? <>{tr2({ uz: "✓ To'g'ri javob:", ru: "✓ Верный ответ:" })} {String.fromCharCode(65 + correctIdx)} — {fmtCode(tr2(options[correctIdx]))}</> : waiting ? tr2({ uz: "Javobingiz qabul qilindi", ru: "Ваш ответ принят" }) : wrongLocked ? <>{tr2({ uz: "To'g'ri javob:", ru: "Верный ответ:" })} {String.fromCharCode(65 + correctIdx)} — {fmtCode(tr2(options[correctIdx]))}</> : solved ? tr2({ uz: "To'g'ri", ru: "Верно" }) : tr2({ uz: "Qaytadan urinib ko'ring", ru: "Попробуйте ещё раз" })}
    >
            <p>{isMentorLive ? fmtCode(tr2(explainCorrect)) : waiting ? tr2({ uz: "Hozir to'g'ri javobni bilib olasiz.", ru: "Сейчас узнаете верный ответ." }) : wrongLocked ? fmtCode(tr2(explainWrong[picked] ?? explainWrong.default)) : solved ? fmtCode(tr2(explainCorrect)) : fmtCode(tr2(explainWrong[picked] ?? explainWrong.default))}</p>
            {
      /* Xato qilgan o'quvchi mavzuni qisqa kartalarda qayta ko'radi; jonli darsda — reveal'dan keyin */
    }
            {hasRecap && !isMentorLive && firstCorrectRef.current === false && (!oneShot || revealed) && <button className="rc-open-mini" onClick={() => setRecapOpen(true)}>{tr2({ uz: "Qisqa takrorlash — mavzuni yana bir ko'rish", ru: "Короткое повторение — взглянуть на тему ещё раз" })}</button>}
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
        <span className="mentor-name">{tr2({ uz: "Mentor", ru: "Ментор" })}{collapsed && <span className="mentor-cue"> · {tr2({ uz: "ko'rsatmani ochish ▾", ru: "открыть подсказку ▾" })}</span>}</span>
        <div className="mentor-msg body">{children}</div>
      </div>
    </div>;
};
var kamaytir = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var OLAM = {
  qora: "#14171F",
  qoraYuz: "#1F2430",
  qoraChet: "#2C3240",
  kulMatn: "#AEB6C6",
  qizil: "#FF4B4B",
  teri: "#F1C6A0",
  teriSoya: "#D9A27A",
  teriChet: "#8A5A3C",
  yeng: "#3B5BA9",
  yengChet: "#25407F",
  qalam: "#1A2436",
  varaq: "#FFFFFF",
  tor: "#E3E7EF",
  spam: "#D9432F",
  spamFon: "#FDEBE7",
  oddiy: "#1F8A70",
  oddiyFon: "#E2F4EE",
  kul: "#9AA1AD",
  kulFon: "#EEF0F3",
  chat: "#E9E3D6",
  pufak: "#FFFFFF",
  meniki: "#DDF4C8",
  telFon: "#0E1016",
  tablo: "#101318",
  tabloRaqam: "#FFC93C",
  chiroq: "#FFC93C",
  chiroqOch: "#3A3F4B",
  oltin: "#F2B705",
  kartaFon: "#16233F",
  kartaFon2: "#223764",
  kartaChet: "#E7C66A"
};
var TF_URL = "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js";
var MOBILENET_URL = "https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js";
var MODEL_KUTISH = 25e3;
var TURLAR = {
  kamera: [
    { id: "tosh", nom: { uz: "Tosh", ru: "Камень" }, ishora: { uz: "musht", ru: "кулак" } },
    { id: "qaychi", nom: { uz: "Qaychi", ru: "Ножницы" }, ishora: { uz: "ikki barmoq", ru: "два пальца" } },
    { id: "qogoz", nom: { uz: "Qog'oz", ru: "Бумага" }, ishora: { uz: "ochiq kaft", ru: "открытая ладонь" } }
  ],
  chizish: [
    { id: "doira", nom: { uz: "Doira", ru: "Круг" }, ishora: { uz: "tosh", ru: "камень" } },
    { id: "uchburchak", nom: { uz: "Uchburchak", ru: "Треугольник" }, ishora: { uz: "qaychi", ru: "ножницы" } },
    { id: "yulduz", nom: { uz: "Yulduz", ru: "Звезда" }, ishora: { uz: "qog'oz", ru: "бумага" } }
  ]
};
var YANGI_TUR = { kamera: { id: "hech", nom: { uz: "Hech narsa", ru: "Ничего" } }, chizish: { id: "boshqa", nom: { uz: "Boshqa", ru: "Другое" } } };
var KERAK = { kamera: 10, chizish: 6 };
var MAKS = { kamera: 40, chizish: 30 };
var K_KNN = { kamera: 10, chizish: 3 };
var ZONA = { cx: 0.74, cy: 0.56, tomon: 0.62, nisbat: 4 / 3 };
var CHEGARA = { kamera: 70, chizish: 60 };
var OYIN_TUR = { doira: "tosh", uchburchak: "qaychi", yulduz: "qogoz", tosh: "tosh", qaychi: "qaychi", qogoz: "qogoz" };
var AI = {
  rejim: null,
  yangiTur: false,
  model: "yoq",
  net: null,
  // model: yoq | yuklanmoqda | tayyor | xato
  kamera: "yoq",
  oqim: null,
  video: null,
  // kamera: yoq | ochilmoqda | ishlayapti | ruxsat | topilmadi | band
  misol: {},
  organgan: false,
  ogoh: null,
  versiya: 0
};
var aiTinglovchi = /* @__PURE__ */ new Set();
var aiYangila = () => {
  AI.versiya++;
  aiTinglovchi.forEach((f) => f(AI.versiya));
};
function useAi() {
  const [, setV] = useState6(0);
  useEffect7(() => {
    aiTinglovchi.add(setV);
    return () => {
      aiTinglovchi.delete(setV);
    };
  }, []);
  return AI;
}
var kut = (ms) => new Promise((r) => setTimeout(r, ms));
var faolTurlar = () => {
  const rj = AI.rejim || "kamera";
  return AI.yangiTur ? [...TURLAR[rj], YANGI_TUR[rj]] : TURLAR[rj];
};
var turNomi = (id) => {
  const t = [...TURLAR.kamera, ...TURLAR.chizish, YANGI_TUR.kamera, YANGI_TUR.chizish].find((x) => x.id === id);
  return t ? tr2(t.nom) : id;
};
var sanoq = (id) => (AI.misol[id] || []).length;
var misollarniTozala = () => {
  AI.misol = {};
  AI.organgan = false;
  AI.yangiTur = false;
};
var skriptYukla = (src) => new Promise((ok, xato) => {
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  s.crossOrigin = "anonymous";
  s.onload = () => ok();
  s.onerror = () => xato(new Error("skript yuklanmadi"));
  document.head.appendChild(s);
});
var modelVada = null;
function modelYukla() {
  if (modelVada) return modelVada;
  AI.model = "yuklanmoqda";
  aiYangila();
  const vaqt = new Promise((_, x) => setTimeout(() => x(new Error("vaqt tugadi")), MODEL_KUTISH));
  const yukla = async () => {
    if (!window.tf) await skriptYukla(TF_URL);
    if (!window.mobilenet) await skriptYukla(MOBILENET_URL);
    return window.mobilenet.load({ version: 2, alpha: 0.5 });
  };
  modelVada = Promise.race([yukla(), vaqt]).then((net2) => {
    AI.net = net2;
    AI.model = "tayyor";
    aiYangila();
    return net2;
  }).catch(() => {
    AI.model = "xato";
    aiYangila();
    return null;
  });
  return modelVada;
}
async function kameraYoq() {
  if (AI.oqim && AI.oqim.active) {
    AI.kamera = "ishlayapti";
    aiYangila();
    return true;
  }
  if (typeof navigator === "undefined" || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    AI.kamera = "topilmadi";
    aiYangila();
    return false;
  }
  AI.kamera = "ochilmoqda";
  aiYangila();
  try {
    AI.oqim = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
    AI.kamera = "ishlayapti";
  } catch (e) {
    const n = e && e.name;
    AI.kamera = n === "NotAllowedError" || n === "SecurityError" ? "ruxsat" : n === "NotReadableError" || n === "AbortError" ? "band" : "topilmadi";
  }
  aiYangila();
  return AI.kamera === "ishlayapti";
}
function kameraOchir() {
  if (AI.oqim) AI.oqim.getTracks().forEach((t) => t.stop());
  AI.oqim = null;
  AI.video = null;
  if (AI.kamera === "ishlayapti" || AI.kamera === "ochilmoqda") AI.kamera = "yoq";
}
function kadrOl() {
  const v = AI.video;
  if (!v || !v.videoWidth || v.readyState < 2) return null;
  const W = v.videoWidth, H = v.videoHeight;
  const visW = W / H > ZONA.nisbat ? H * ZONA.nisbat : W;
  const visH = W / H > ZONA.nisbat ? H : W / ZONA.nisbat;
  const offX = (W - visW) / 2, offY = (H - visH) / 2;
  const t = ZONA.tomon * visH;
  const x = Math.max(0, Math.min(W - t, offX + (1 - ZONA.cx) * visW - t / 2));
  const y = Math.max(0, Math.min(H - t, offY + ZONA.cy * visH - t / 2));
  const c = document.createElement("canvas");
  c.width = c.height = 160;
  c.getContext("2d").drawImage(v, x, y, t, t, 0, 0, 160, 160);
  return c;
}
function kozguKadr(kanvas) {
  const c = document.createElement("canvas");
  c.width = kanvas.width;
  c.height = kanvas.height;
  const g = c.getContext("2d");
  g.translate(c.width, 0);
  g.scale(-1, 1);
  g.drawImage(kanvas, 0, 0);
  return c;
}
function kichikRasm(kanvas, kozgu) {
  const c = document.createElement("canvas");
  c.width = c.height = 48;
  const g = c.getContext("2d");
  if (kozgu) {
    g.translate(48, 0);
    g.scale(-1, 1);
  }
  g.drawImage(kanvas, 0, 0, 48, 48);
  return c.toDataURL("image/jpeg", 0.72);
}
var vekNorm = (v) => {
  let s = 0;
  for (let i = 0; i < v.length; i++) s += v[i] * v[i];
  s = Math.sqrt(s) || 1;
  const o = new Float32Array(v.length);
  for (let i = 0; i < v.length; i++) o[i] = v[i] / s;
  return o;
};
function rasmVek(kanvas) {
  const tf = window.tf;
  if (!AI.net || !tf) return null;
  let d = null;
  tf.tidy(() => {
    const e = AI.net.infer(kanvas, true);
    d = e.dataSync().slice();
  });
  return d ? vekNorm(d) : null;
}
var CH = 24;
function chizmaVek(chiziqlar) {
  const nuqtalar = chiziqlar.flat();
  if (nuqtalar.length < 2) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  nuqtalar.forEach(([x, y]) => {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  });
  const w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1);
  if (Math.max(w, h) < 4) return null;
  const sk = (CH - 5) / Math.max(w, h);
  const ox = (CH - w * sk) / 2, oy = (CH - h * sk) / 2;
  const c = document.createElement("canvas");
  c.width = c.height = CH;
  const g = c.getContext("2d");
  g.lineCap = "round";
  g.lineJoin = "round";
  g.lineWidth = 1.7;
  g.strokeStyle = "#000";
  chiziqlar.forEach((ch) => {
    if (!ch.length) return;
    g.beginPath();
    ch.forEach(([x, y], i) => {
      const px = ox + (x - x0) * sk, py = oy + (y - y0) * sk;
      if (i) g.lineTo(px, py);
      else g.moveTo(px, py);
    });
    if (ch.length === 1) g.lineTo(ox + (ch[0][0] - x0) * sk + 0.1, oy + (ch[0][1] - y0) * sk);
    g.stroke();
  });
  const a = g.getImageData(0, 0, CH, CH).data;
  const m = new Float32Array(CH * CH);
  for (let i = 0; i < CH * CH; i++) m[i] = a[i * 4 + 3] / 255;
  const b = new Float32Array(CH * CH);
  for (let y = 0; y < CH; y++) for (let x = 0; x < CH; x++) {
    let s = 0, n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const yy = y + dy, xx = x + dx;
      if (yy >= 0 && yy < CH && xx >= 0 && xx < CH) {
        s += m[yy * CH + xx] * (dx || dy ? 0.5 : 1);
        n += dx || dy ? 0.5 : 1;
      }
    }
    b[y * CH + x] = s / n;
  }
  return vekNorm(b);
}
function chizmaRasm(chiziqlar, olcham = 48) {
  const nuqtalar = chiziqlar.flat();
  const c = document.createElement("canvas");
  c.width = c.height = olcham;
  const g = c.getContext("2d");
  g.fillStyle = "#FFFFFF";
  g.fillRect(0, 0, olcham, olcham);
  if (!nuqtalar.length) return c.toDataURL("image/png");
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  nuqtalar.forEach(([x, y]) => {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  });
  const w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1);
  const sk = olcham * 0.74 / Math.max(w, h);
  const ox = (olcham - w * sk) / 2, oy = (olcham - h * sk) / 2;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.lineWidth = Math.max(2, olcham / 18);
  g.strokeStyle = OLAM.qalam;
  chiziqlar.forEach((ch) => {
    g.beginPath();
    ch.forEach(([x, y], i) => {
      const px = ox + (x - x0) * sk, py = oy + (y - y0) * sk;
      if (i) g.lineTo(px, py);
      else g.moveTo(px, py);
    });
    g.stroke();
  });
  return c.toDataURL("image/png");
}
function misolQosh(tur, m) {
  if (!AI.misol[tur]) AI.misol[tur] = [];
  if (AI.misol[tur].length >= MAKS[AI.rejim || "kamera"]) return false;
  AI.misol[tur].push(m);
  aiYangila();
  return true;
}
async function organ(onQadam) {
  const hamma = faolTurlar().flatMap((t) => AI.misol[t.id] || []);
  const n = hamma.length;
  for (let i = 0; i < n; i++) {
    const m = hamma[i];
    if (AI.rejim === "chizish") m.vek = chizmaVek(m.ch);
    else if (!m.vek && m.k) {
      m.vek = rasmVek(m.k);
      m.vek2 = rasmVek(kozguKadr(m.k));
      m.k = null;
    }
    if (onQadam) onQadam(i + 1, n);
    if (i % 3 === 2 || AI.rejim === "chizish") await kut(AI.rejim === "chizish" ? 40 : 0);
  }
  AI.organgan = true;
  aiYangila();
  return n;
}
function yangiMisolniOrgat(m) {
  if (!AI.organgan) return;
  if (AI.rejim === "chizish") m.vek = chizmaVek(m.ch);
  else if (m.k && AI.net) {
    m.vek = rasmVek(m.k);
    m.vek2 = rasmVek(kozguKadr(m.k));
    m.k = null;
  }
}
function taxminQil(vek) {
  if (!vek) return null;
  const turlar = faolTurlar();
  const roy = [];
  turlar.forEach((t) => (AI.misol[t.id] || []).forEach((m) => {
    if (!m.vek) return;
    let s = 0;
    for (let i = 0; i < vek.length; i++) s += vek[i] * m.vek[i];
    if (m.vek2) {
      let s2 = 0;
      for (let i = 0; i < vek.length; i++) s2 += vek[i] * m.vek2[i];
      if (s2 > s) s = s2;
    }
    roy.push({ tur: t.id, s });
  }));
  if (!roy.length) return null;
  roy.sort((a, b) => b.s - a.s);
  const k = Math.min(K_KNN[AI.rejim || "kamera"], roy.length);
  const top = roy.slice(0, k);
  const son2 = {}, yig = {};
  top.forEach((r) => {
    son2[r.tur] = (son2[r.tur] || 0) + 1;
    yig[r.tur] = (yig[r.tur] || 0) + r.s;
  });
  let eng = null;
  turlar.forEach((t) => {
    if (!son2[t.id]) return;
    if (!eng || son2[t.id] > son2[eng] || son2[t.id] === son2[eng] && yig[t.id] > yig[eng]) eng = t.id;
  });
  const foiz = {};
  turlar.forEach((t) => {
    foiz[t.id] = Math.round(100 * (son2[t.id] || 0) / k);
  });
  return { top: eng, foiz, k, son: son2 };
}
function useJonliTaxmin(faol) {
  const [t, setT] = useState6(null);
  useEffect7(() => {
    if (!faol) return void 0;
    let on2 = true;
    (async () => {
      while (on2) {
        if (AI.rejim === "kamera" && AI.net && AI.organgan && AI.video && typeof document !== "undefined" && !document.hidden) {
          const k = kadrOl();
          if (k) {
            const v = rasmVek(k);
            const r = taxminQil(v);
            if (on2 && r) setT(r);
          }
        }
        await kut(125);
      }
    })();
    return () => {
      on2 = false;
    };
  }, [faol]);
  return t;
}
async function lahzaTaxmin(n = 6, oraliq2 = 90) {
  const roy = [];
  let kadr = null;
  for (let i = 0; i < n; i++) {
    const k = kadrOl();
    if (k) {
      const r = taxminQil(rasmVek(k));
      if (r) {
        roy.push(r);
        kadr = k;
      }
    }
    await kut(oraliq2);
  }
  if (!roy.length) return null;
  const son2 = {};
  roy.forEach((r) => {
    son2[r.top] = (son2[r.top] || 0) + 1;
  });
  const top = Object.keys(son2).sort((a, b) => son2[b] - son2[a])[0];
  const foiz = {};
  faolTurlar().forEach((t) => {
    foiz[t.id] = Math.round(roy.reduce((s, r) => s + (r.foiz[t.id] || 0), 0) / roy.length);
  });
  return { top, foiz, k: roy[0].k, ishonch: son2[top] / roy.length, kadr: kadr ? kichikRasm(kadr, true) : null };
}
var Yeng = () => <><rect x="21" y="52" width="22" height="12" rx="3" fill={OLAM.yeng} stroke={OLAM.yengChet} strokeWidth="1.5" /><path d="M23 55h18" stroke={OLAM.yengChet} strokeWidth="1.2" opacity="0.6" /></>;
var QolBelgi = ({ tur, kichik }) => {
  const st = { fill: OLAM.teri, stroke: OLAM.teriChet, strokeWidth: 1.6, strokeLinejoin: "round" };
  const ch = { stroke: OLAM.teriSoya, strokeWidth: 1.2, fill: "none", strokeLinecap: "round" };
  return <svg className={"ai-belgi" + (kichik ? " kichik" : "")} viewBox="0 0 64 64" aria-hidden="true">
      {tur === "tosh" && <g>
        <Yeng />
        <path d="M18 30c0-6 3-9 7-9h15c5 0 8 3 8 8v13c0 6-4 10-10 10H27c-5 0-9-4-9-9z" {...st} />
        <path d="M24 21v9M31 20.5v9M38 21v9" {...ch} />
        <path d="M18 33c4-2 9-2 14 0 3 1 6 1 8 0" {...ch} />
        <path d="M16 34c0-3 2-5 5-5h11c2 0 3 1.5 3 3s-1 3-3 3H22" {...st} />
        <path d="M21 25c1-2 3-3 5-3M28 24.5c1-2 3-3 5-3M35 25c1-2 3-3 5-3" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" fill="none" />
      </g>}
      {tur === "qaychi" && <g>
        <Yeng />
        <path d="M24 34l-6-22c-.6-2.4.6-4.4 2.6-5s4 .6 4.7 2.8L31 30" {...st} />
        <path d="M31 31l3.5-23c.4-2.4 2.3-3.8 4.4-3.5s3.4 2.2 3 4.6L39 33" {...st} />
        <path d="M19 33c0-3 2-5 5-5h15c5 0 8 3 8 8v6c0 6-4 10-10 10H28c-5 0-9-4-9-9z" {...st} />
        <path d="M33 33.5h10M33 39h10" {...ch} />
        <path d="M17 38c0-3 2-5 5-5h9c2 0 3 1.4 3 3s-1 3-3 3h-8" {...st} />
        <circle cx="21.3" cy="9.6" r="1.4" fill="#FFFFFF" opacity="0.7" /><circle cx="38.6" cy="7.4" r="1.4" fill="#FFFFFF" opacity="0.7" />
      </g>}
      {tur === "qogoz" && <g>
        <Yeng />
        <path d="M17 38l-5-11c-1-2.4 0-4.2 1.8-4.9s3.6.2 4.6 2.4l4.6 8.5" {...st} />
        <path d="M22 36V12c0-2.4 1.5-4 3.4-4s3.4 1.6 3.4 4v19" {...st} />
        <path d="M28.8 30V8.5c0-2.4 1.5-4 3.4-4s3.4 1.6 3.4 4V30" {...st} />
        <path d="M35.6 30.5V11c0-2.4 1.5-4 3.4-4s3.4 1.6 3.4 4v21" {...st} />
        <path d="M42.4 32V17c0-2.2 1.4-3.6 3.2-3.6s3.2 1.4 3.2 3.6v20" {...st} />
        <path d="M21 33c0-1 1-2 2-2h24c1 0 2 1 2 3v6c0 7-5 12-12 12h-4c-7 0-12-5-12-12z" {...st} />
        <path d="M29 30.5h6M36 31h6" {...ch} />
        <path d="M25.4 9.4h.1M32.2 6h.1M39 8.6h.1M45.6 15h.1" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      </g>}
      {tur === "hech" && <g fill="none" stroke={OLAM.kul} strokeWidth="2.4" strokeLinecap="round">
        <path d="M14 22v-8h8M42 14h8v8M50 42v8h-8M22 50h-8v-8" />
        <path d="M27 32h10" strokeDasharray="2 4" />
      </g>}
      {tur === "doira" && <circle cx="32" cy="32" r="19" fill="none" stroke={OLAM.qalam} strokeWidth="4" />}
      {tur === "uchburchak" && <path d="M32 11L53 50H11z" fill="none" stroke={OLAM.qalam} strokeWidth="4" strokeLinejoin="round" />}
      {tur === "yulduz" && <path d="M32 9l6.3 14.4 15.7 1.4-11.9 10.4 3.5 15.4L32 42.6 18.4 50.6l3.5-15.4L10 24.8l15.7-1.4z" fill="none" stroke={OLAM.qalam} strokeWidth="3.6" strokeLinejoin="round" />}
      {tur === "boshqa" && <g fill="none" stroke={OLAM.qalam} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><rect x="11" y="14" width="20" height="20" rx="1" /><path d="M36 48l7-14 7 14M38.5 43h9" /><path d="M12 48h16" /></g>}
    </svg>;
};
var AiBelgi = () => <svg className="ai-ai-belgi" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 17L12 6l6 11z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="6" r="3" fill="currentColor" /><circle cx="6" cy="17" r="3" fill="currentColor" /><circle cx="18" cy="17" r="3" fill="currentColor" />
  </svg>;
var AiCtx = createContext2({ rejim: null, setRejim: () => {
} });
var CoinCtx = createContext2({ soni: 0, qosh: () => false });
var useCoinQosh = () => useContext2(CoinCtx).qosh;
var birlik = (rejim) => rejim === "chizish" ? tr2({ uz: "chizma", ru: "рисунок" }) : tr2({ uz: "surat", ru: "снимок" });
var ruKop2 = (n, [a, b, c]) => {
  const m = Math.abs(n) % 100, k = m % 10;
  return m > 10 && m < 20 ? c : k === 1 ? a : k >= 2 && k <= 4 ? b : c;
};
var nBirlik = (n, rejim) => __lang === "ru" ? `${n} ${ruKop2(n, rejim === "chizish" ? ["рисунок", "рисунка", "рисунков"] : ["снимок", "снимка", "снимков"])}` : `${n} ta ${birlik(rejim)}`;
function KameraOyna({ ustida, yozish, chaqnash, ixcham }) {
  const ai = useAi();
  const { setRejim } = useContext2(AiCtx);
  const vref = useRef6(null);
  useEffect7(() => {
    const v = vref.current;
    if (!v || !ai.oqim) return void 0;
    if (v.srcObject !== ai.oqim) v.srcObject = ai.oqim;
    const p = v.play();
    if (p && p.catch) p.catch(() => {
    });
    AI.video = v;
    return () => {
      if (AI.video === v) AI.video = null;
    };
  }, [ai.oqim, ai.kamera]);
  const ishlayapti = ai.kamera === "ishlayapti" && ai.oqim;
  const holat = {
    ochilmoqda: { t: { uz: "Kamera ochilmoqda…", ru: "Камера включается…" } },
    ruxsat: { t: { uz: "Kamera ruxsati berilmadi. Ustozdan ruxsatni yoqishni so'rang yoki chizib ko'rsating.", ru: "Доступ к камере не разрешён. Попросите преподавателя включить доступ или нарисуйте." }, qayta: true, chiz: true },
    topilmadi: { t: { uz: "Bu kompyuterda kamera topilmadi — chizish rejimida davom etamiz.", ru: "На этом компьютере нет камеры — продолжим в режиме рисования." }, chiz: true },
    band: { t: { uz: "Kamerani boshqa dastur ishlatyapti. O'sha dasturni yoping va «Qayta urinish»ni bosing.", ru: "Камеру занимает другая программа. Закройте её и нажмите «Повторить»." }, qayta: true, chiz: true }
  }[ai.kamera];
  return <div className={"ai-kam" + (yozish ? " yozmoqda" : "") + (ixcham ? " ixcham" : "")}>
      <div className="ai-kam-bosh">
        <span className="ai-kam-nuqta" aria-hidden="true" /><b>{tr2({ uz: "Kamera", ru: "Камера" })}</b>
        <span className="ai-kam-tag">{tr2({ uz: "Faqat shu kompyuterda", ru: "Только на этом компьютере" })}</span>
      </div>
      <div className="ai-kam-ekran">
        {ishlayapti ? <video ref={vref} className="ai-kam-video" muted playsInline autoPlay /> : <div className="ai-kam-bosh-holat">
            <svg viewBox="0 0 48 48" className="ai-kam-ikon" aria-hidden="true"><rect x="5" y="13" width="28" height="22" rx="5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M33 21l10-6v18l-10-6z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg>
            {holat ? <p className="ai-kam-xabar" role="status">{tr2(holat.t)}</p> : null}
            {(!holat || holat.qayta) && ai.kamera !== "ochilmoqda" && <button type="button" className="ai-kam-btn" onClick={() => kameraYoq()}>{holat && holat.qayta ? tr2({ uz: "Qayta urinish", ru: "Повторить" }) : tr2({ uz: "Kamerani yoqish", ru: "Включить камеру" })}</button>}
            {!holat && <p className="ai-kam-izoh">{tr2({ uz: "Brauzer ruxsat so'raydi — ustoz «Ruxsat berish»ni bosadi.", ru: "Браузер спросит разрешение — преподаватель нажмёт «Разрешить»." })}</p>}
            {holat && holat.chiz && <button type="button" className="ai-kam-btn ikkinchi" onClick={() => setRejim("chizish")}>{tr2({ uz: "Chizib ko'rsataman", ru: "Нарисую" })}</button>}
          </div>}
        {ishlayapti && <span className="ai-kam-zona" aria-hidden="true" style={{ left: `${(ZONA.cx - ZONA.tomon * 0.75 / 2) * 100}%`, top: `${(ZONA.cy - ZONA.tomon / 2) * 100}%`, width: `${ZONA.tomon * 0.75 * 100}%`, height: `${ZONA.tomon * 100}%` }}><em>{tr2({ uz: "Qo'l shu yerda", ru: "Рука здесь" })}</em></span>}
        <i className="ai-kam-q tl" /><i className="ai-kam-q tr" /><i className="ai-kam-q bl" /><i className="ai-kam-q br" />
        {yozish && <span className="ai-kam-yoz"><span className="ai-kam-nuqta" />{yozish}</span>}
        {chaqnash && <span key={chaqnash} className="ai-kam-chaqnash" aria-hidden="true" />}
        {ustida}
      </div>
    </div>;
}
function ChizishOyna({ ctl, onKotarildi, yangidanTozala = false, ustida, pastda }) {
  const cref = useRef6(null);
  const chiziqlar = useRef6([]);
  const chizmoqda = useRef6(false);
  const taymer = useRef6(0);
  const bormi = useRef6(false);
  const ai = useAi();
  const [bosh, setBosh] = useState6(true);
  const chiz = useCallback3(() => {
    const c = cref.current;
    if (!c) return;
    const g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    g.lineCap = "round";
    g.lineJoin = "round";
    g.lineWidth = 9;
    g.strokeStyle = OLAM.qalam;
    chiziqlar.current.forEach((ch) => {
      if (!ch.length) return;
      g.beginPath();
      ch.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
      if (ch.length === 1) g.lineTo(ch[0][0] + 0.1, ch[0][1]);
      g.stroke();
    });
  }, []);
  const tozala = useCallback3(() => {
    chiziqlar.current = [];
    bormi.current = false;
    setBosh(true);
    clearTimeout(taymer.current);
    chiz();
  }, [chiz]);
  if (ctl) ctl.current = { tozala, chiziqlar: () => chiziqlar.current.map((c) => c.slice()) };
  const joy = (e) => {
    const c = cref.current;
    const r = c.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width * c.width, (e.clientY - r.top) / r.height * c.height];
  };
  const pastga = (e) => {
    e.preventDefault();
    clearTimeout(taymer.current);
    if (yangidanTozala && bormi.current) {
      chiziqlar.current = [];
    }
    bormi.current = false;
    chizmoqda.current = true;
    setBosh(false);
    try {
      cref.current.setPointerCapture(e.pointerId);
    } catch (_) {
    }
    chiziqlar.current.push([joy(e)]);
    chiz();
  };
  const harakat = (e) => {
    if (!chizmoqda.current) return;
    const ch = chiziqlar.current[chiziqlar.current.length - 1];
    ch.push(joy(e));
    chiz();
  };
  const tepaga = () => {
    if (!chizmoqda.current) return;
    chizmoqda.current = false;
    if (!onKotarildi) return;
    clearTimeout(taymer.current);
    taymer.current = setTimeout(() => {
      bormi.current = true;
      onKotarildi(chiziqlar.current.map((c) => c.slice()));
    }, 600);
  };
  useEffect7(() => () => clearTimeout(taymer.current), []);
  return <div className="ai-chiz">
      <div className="ai-chiz-bosh"><b>{tr2({ uz: "Chizish oynasi", ru: "Поле для рисования" })}</b><button type="button" className="ai-chiz-toz" onClick={tozala}>{tr2({ uz: "Tozalash", ru: "Очистить" })}</button></div>
      {ai.ogoh && <p className="ai-chiz-ogoh" role="status">{tr2(ai.ogoh)}</p>}
      <div className="ai-chiz-varaq">
        <canvas ref={cref} width={320} height={320} className="ai-chiz-kanvas" onPointerDown={pastga} onPointerMove={harakat} onPointerUp={tepaga} onPointerCancel={tepaga} onPointerLeave={tepaga} aria-label={tr2({ uz: "Chizish oynasi", ru: "Поле для рисования" })} />
        {bosh && <span className="ai-chiz-ipucha" aria-hidden="true">{tr2({ uz: "Shu yerga chizing", ru: "Рисуйте здесь" })}</span>}
        {ustida}
      </div>
      {pastda}
    </div>;
}
function useYozish(onTola) {
  const [tur, setTur] = useState6(null);
  const iv = useRef6(0);
  const toxta = useCallback3(() => {
    clearInterval(iv.current);
    iv.current = 0;
    setTur(null);
  }, []);
  const boshla = useCallback3((t) => {
    if (iv.current || AI.kamera !== "ishlayapti") return;
    setTur(t);
    iv.current = setInterval(() => {
      const k = kadrOl();
      if (!k) return;
      const m = { k, kichik: kichikRasm(k, true), vek: null };
      yangiMisolniOrgat(m);
      if (!misolQosh(t, m)) {
        clearInterval(iv.current);
        iv.current = 0;
        setTur(null);
        if (onTola) onTola(t);
      }
    }, 150);
  }, [onTola]);
  useEffect7(() => () => clearInterval(iv.current), []);
  return { tur, boshla, toxta };
}
function YozTugma({ tur, yoz, disabled }) {
  const on2 = yoz.tur === tur;
  const tut = (e) => {
    e.preventDefault();
    yoz.boshla(tur);
  };
  return <button
    type="button"
    className={"ai-yoz-btn" + (on2 ? " on" : "")}
    disabled={disabled}
    onPointerDown={tut}
    onPointerUp={yoz.toxta}
    onPointerLeave={yoz.toxta}
    onPointerCancel={yoz.toxta}
    onContextMenu={(e) => e.preventDefault()}
    onKeyDown={(e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        yoz.boshla(tur);
      }
    }}
    onKeyUp={(e) => {
      if (e.key === " " || e.key === "Enter") yoz.toxta();
    }}
  >
      <span className="ai-yoz-nuqta" aria-hidden="true" />{on2 ? tr2({ uz: "Yozilmoqda…", ru: "Записывается…" }) : tr2({ uz: "Bosib turing", ru: "Удерживайте" })}
    </button>;
}
function AiPanel({ turlar, pufak, taxmin, kerak, yoz, yozTurlar, tanlangan, onTanla, tepada, pastda, jonli, sabab, ixcham }) {
  const ai = useAi();
  const rejim = ai.rejim || "kamera";
  return <div className={"ai-panel" + (ixcham ? " ixcham" : "")}>
      <div className="ai-panel-bosh">
        <span className="ai-panel-nom"><AiBelgi />AI</span>
        {rejim === "kamera" && <span className={"ai-model " + ai.model}>{ai.model === "tayyor" ? tr2({ uz: "AI tayyor", ru: "ИИ готов" }) : ai.model === "xato" ? tr2({ uz: "AI yuklanmadi", ru: "ИИ не загрузился" }) : tr2({ uz: "AI yuklanmoqda…", ru: "ИИ загружается…" })}</span>}
      </div>
      {pufak && <div className="ai-pufak" key={typeof pufak === "string" ? pufak : void 0}>{pufak}</div>}
      {tepada}
      <ul className="ai-turlar">
        {turlar.map((t) => {
    const ro = AI.misol[t.id] || [];
    const n = ro.length;
    const f = taxmin ? taxmin.foiz[t.id] || 0 : null;
    const eng = taxmin && taxmin.top === t.id;
    const tanla = onTanla && rejim === "chizish";
    const Ichi = <>
              <QolBelgi tur={t.id} />
              <span className="ai-tur-m">
                <b>{tr2(t.nom)}</b>
                <small>{nBirlik(n, rejim)}{kerak ? <span className={"ai-tur-kerak" + (n >= kerak ? " ok" : "")}> · {Math.min(n, kerak)}/{kerak}</span> : null}</small>
                {kerak ? <span className="ai-tur-chiziq"><i style={{ width: `${Math.min(100, n / kerak * 100)}%` }} /></span> : null}
              </span>
              <span className="ai-tur-rasmlar" aria-hidden="true">{ro.slice(-5).map((m, i) => <img key={n - 5 + i} src={m.kichik} alt="" />)}</span>
            </>;
    return <li key={t.id} className={"ai-tur" + (eng ? " eng" : "") + (tanlangan === t.id ? " tanlangan" : "") + (yoz && yoz.tur === t.id ? " yozmoqda" : "")}>
              {tanla ? <button type="button" className="ai-tur-tanla" onClick={() => onTanla(t.id)} aria-pressed={tanlangan === t.id}>{Ichi}</button> : <div className="ai-tur-ichi">{Ichi}</div>}
              {yoz && (!yozTurlar || yozTurlar.includes(t.id)) && rejim === "kamera" && <YozTugma tur={t.id} yoz={yoz} disabled={ai.kamera !== "ishlayapti" || yoz.tur && yoz.tur !== t.id} />}
              {f !== null && <span className="ai-foiz"><span className="ai-foiz-chiziq"><i style={{ width: `${f}%` }} /></span><b>{f}%</b></span>}
            </li>;
  })}
      </ul>
      {sabab}
      {jonli && taxmin && <p className="ai-foiz-izoh">{tr2({ uz: `Foiz — eng o'xshash ${taxmin.k} ta ${birlik(rejim)}dan nechtasi shu ${rejim === "chizish" ? "shakl" : "ishora"}.`, ru: `Процент — сколько из ${taxmin.k} самых похожих (${birlik(rejim)}) относятся к этому ${rejim === "chizish" ? "рисунку" : "жесту"}.` })}</p>}
      {pastda}
    </div>;
}
var HolatQatori = ({ oq }) => <div className={"ai-tel-holat" + (oq ? " oq" : "")}>
    <b>9:41</b><span className="ai-tel-orol" aria-hidden="true" />
    <span className="ai-tel-belgi" aria-hidden="true">
      <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" opacity="0.35" /></svg>
      <svg viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" /><rect x="2" y="2" width="15" height="8" rx="2" /><rect x="23.5" y="4" width="2" height="4" rx="1" /></svg>
    </span>
  </div>;
var Telefon = ({ children, oq, className }) => <div className={"ai-tel" + (className ? " " + className : "")}>
    <span className="ai-tel-yon a" /><span className="ai-tel-yon b" /><span className="ai-tel-yon c" />
    <div className="ai-tel-ekran"><HolatQatori oq={oq} />{children}</div>
  </div>;
var Avatar = ({ harf, rang }) => <span className="ai-ava" style={{ background: rang }}>{harf}</span>;
var HOOK_OPTS = {
  kamera: [
    { id: "a", label: { uz: "Ishoraning qoidasini yozib beraman", ru: "Напишу правило жеста" } },
    { id: "b", label: { uz: "Har ishoradan ko'p surat ko'rsataman", ru: "Покажу много снимков каждого жеста" } },
    { id: "c", label: { uz: "Yaxshiroq kamera topib ulayman", ru: "Найду и подключу камеру получше" } }
  ],
  chizish: [
    { id: "a", label: { uz: "Shaklning qoidasini yozib beraman", ru: "Напишу правило фигуры" } },
    { id: "b", label: { uz: "Har shakldan ko'p chizma ko'rsataman", ru: "Покажу много рисунков каждой фигуры" } },
    { id: "c", label: { uz: "Kattaroq oynada chizib beraman", ru: "Нарисую в окне побольше" } }
  ]
};
var HOOK_JAVOB = {
  kamera: { b: { uz: "AI misollardan o'rganadi.", ru: "ИИ учится на примерах." }, a: { uz: "Qo'l har safar boshqacha — qoida yozish qiyin.", ru: "Рука каждый раз разная — правило написать трудно." }, c: { uz: "Kamera ko'radi, lekin tanimaydi.", ru: "Камера видит, но не узнаёт." }, bugun: { uz: "Bugun AI'ni o'rgatasiz — 20 daqiqada u qo'lingizni taniydi.", ru: "Сегодня вы обучите ИИ — через 20 минут он узнает вашу руку." } },
  chizish: { b: { uz: "AI misollardan o'rganadi.", ru: "ИИ учится на примерах." }, a: { uz: "Har kim boshqacha chizadi — qoida yozish qiyin.", ru: "Каждый рисует по-своему — правило написать трудно." }, c: { uz: "Oyna kattalashsa ham, AI shaklni tanimaydi.", ru: "Даже в большом окне ИИ не узнает фигуру." }, bugun: { uz: "Bugun AI'ni o'rgatasiz — 20 daqiqada u shaklingizni taniydi.", ru: "Сегодня вы обучите ИИ — через 20 минут он узнает вашу фигуру." } }
};
var BoshChiziqlar = () => <ul className="ai-turlar bosh" aria-hidden="true">{[0, 1, 2].map((i) => <li key={i} className="ai-tur"><span className="ai-bosh-belgi" /><span className="ai-foiz"><span className="ai-foiz-chiziq titra"><i /></span><b>—</b></span></li>)}</ul>;
var Screen0 = ({ screen, storedAnswer, onAnswer, onNext }) => {
  const ai = useAi();
  const { rejim, setRejim } = useContext2(AiCtx);
  const qosh = useCoinQosh();
  const rj = rejim || "kamera";
  const [picked, setPicked] = useState6(storedAnswer?.picked ?? null);
  const [chizildi, setChizildi] = useState6(!!storedAnswer);
  const ochiq = rj === "kamera" ? ai.kamera === "ishlayapti" : chizildi;
  useEffect7(() => {
    if (rj === "kamera" && ai.kamera === "ishlayapti" && rejim !== "kamera") setRejim("kamera");
  }, [ai.kamera]);
  const pick = (v) => {
    if (picked !== null) return;
    setPicked(v);
    onAnswer(screen, { stage: "hook", screenIdx: screen, picked: v, correct: true, rejim: rj });
    qosh("s0-kirish");
  };
  const J = HOOK_JAVOB[rj];
  const maket = <div className="ai-kirish">
      {rj === "kamera" ? <KameraOyna /> : <ChizishOyna onKotarildi={() => setChizildi(true)} />}
      {rj === "kamera" && ai.kamera !== "ishlayapti" && <div className="ai-kirish-alt"><QTugma ikkinchi onClick={() => {
    kameraOchir();
    setRejim("chizish");
  }}>{tr2({ uz: "Kamerasiz, chizib ko'rsataman", ru: "Без камеры, нарисую" })}</QTugma></div>}
      {rj === "kamera" && <p className="ai-maxfiy">{tr2({ uz: "Suratlar hech qayerga yuborilmaydi: ular faqat shu sahifada, sahifa yopilsa o'chadi.", ru: "Снимки никуда не отправляются: они только на этой странице и удалятся, когда страницу закроют." })}</p>}
    </div>;
  return <Stage
    eyebrow={tr2({ uz: "Kirish", ru: "Введение" })}
    screen={screen}
    scrollSignal={picked ? 1 : 0}
    navContent={<NavNext optionalLive disabled={picked === null} label={picked !== null ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : !ochiq ? rj === "kamera" ? tr2({ uz: "Avval kamerani yoqing", ru: "Сначала включите камеру" }) : tr2({ uz: "Avval shakl chizing", ru: "Сначала нарисуйте фигуру" }) : tr2({ uz: "Javobni tanlang", ru: "Выберите ответ" })} onClick={onNext} />}
  >
      <QKirish
    zoom={Zoomable}
    sarlavha={rj === "kamera" ? tr2({ uz: <>AI qo'lingizni tanishi uchun <span className="italic" style={{ color: T2.accent }}>nima kerak?</span></>, ru: <>Что нужно, чтобы ИИ <span className="italic" style={{ color: T2.accent }}>узнал вашу руку?</span></> }) : tr2({ uz: <>AI shaklingizni tanishi uchun <span className="italic" style={{ color: T2.accent }}>nima kerak?</span></>, ru: <>Что нужно, чтобы ИИ <span className="italic" style={{ color: T2.accent }}>узнал вашу фигуру?</span></> })}
    mentor={<Mentor>{rj === "kamera" ? tr2({ uz: "Kamerani yoqing va qo'lingizni ko'rsating: AI hozircha uni tanimaydi. Javobni tanlang — AI qanday o'rganishini ko'rasiz.", ru: "Включите камеру и покажите руку: ИИ пока её не узнаёт. Выберите ответ — увидите, как ИИ учится." }) : tr2({ uz: "Oynaga istalgan shaklni chizing: AI hozircha uni tanimaydi. Javobni tanlang — AI qanday o'rganishini ko'rasiz.", ru: "Нарисуйте в окне любую фигуру: ИИ пока её не узнаёт. Выберите ответ — увидите, как ИИ учится." })}</Mentor>}
    maket={maket}
    savol={ochiq ? tr2({ uz: "AI tanishi uchun nima qilasiz?", ru: "Что вы сделаете, чтобы ИИ узнал?" }) : null}
    yopiq={!ochiq}
    variantlar={HOOK_OPTS[rj].map((o) => ({ id: o.id, t: tr2(o.label) }))}
    tanlov={picked}
    onTanla={pick}
    javob={<>
          {picked !== null && <p className="hook-ack fade-step">{picked === "b" ? <b>{tr2({ uz: "Aynan!", ru: "Точно!" })}</b> : <b>{tr2({ uz: "Qiziq fikr!", ru: "Интересная мысль!" })}</b>} {tr2(J[picked])} {tr2(J.bugun)}</p>}
          <AiPanel
      turlar={picked !== null ? TURLAR[rj] : []}
      pufak={picked !== null ? tr2({ uz: "Misol ko'rsating — keyin taniyman.", ru: "Покажите примеры — тогда узнаю." }) : tr2({ uz: "Bu nima? Bilmayman.", ru: "Что это? Не знаю." })}
      pastda={picked === null ? <BoshChiziqlar /> : null}
    />
        </>}
  />
    </Stage>;
};
var REJA = (rj) => [
  { t: { uz: "AI misoldan qanday o'rganishini ko'ring", ru: "Посмотрите, как ИИ учится на примерах" }, teg: { uz: "misol", ru: "пример" } },
  { t: rj === "chizish" ? { uz: "AI'ga 3 ta shaklni o'rgating", ru: "Научите ИИ 3 фигурам" } : { uz: "AI'ga 3 ta ishorani o'rgating", ru: "Научите ИИ 3 жестам" }, teg: { uz: "o'rgatish", ru: "обучение" } },
  { t: { uz: "AI'ni aldab, xatosini tuzating", ru: "Обманите ИИ и исправьте ошибку" }, teg: { uz: "sinash", ru: "проверка" } },
  { t: { uz: "O'z AI'ingiz bilan kompyuterga qarshi o'ynang", ru: "Сыграйте против компьютера своим ИИ" }, teg: { uz: "o'yin", ru: "игра" } }
];
var Screen1 = ({ screen, onNext, onPrev }) => {
  const { rejim } = useContext2(AiCtx);
  const rj = rejim || "kamera";
  return <Stage eyebrow={tr2({ uz: "Reja", ru: "План" })} screen={screen} mentorStatic navContent={<><NavBack onPrev={onPrev} /><NavNext label={tr2({ uz: "Boshlaymiz →", ru: "Начинаем →" })} onClick={onNext} /></>}>
      <QReja
    zoom={Zoomable}
    sarlavha={tr2({ uz: <>Bugun AI'ni o'rgatib, <span className="italic" style={{ color: T2.accent }}>u bilan o'ynaysiz</span></>, ru: <>Сегодня вы обучите ИИ и <span className="italic" style={{ color: T2.accent }}>сыграете с ним</span></> })}
    mentor={<Mentor>{tr2({ uz: "Dars oxirida AI'ingizning kartasi telefoningizda bo'ladi.", ru: "В конце урока карточка вашего ИИ будет у вас на телефоне." })}</Mentor>}
    chapYorliq={tr2({ uz: "Dars oxirida", ru: "В конце урока" })}
    chap={<div className="ai-reja-karta"><AiKarta d={kartaNamuna(rj)} namuna /></div>}
    ongYorliq={tr2({ uz: "Bugungi 4 qadam", ru: "4 шага на сегодня" })}
    qadamlar={REJA(rj).map((r) => ({ t: tr2(r.t), teg: tr2(r.teg) }))}
  />
    </Stage>;
};
var XABARLAR = [
  { id: 1, kim: "+998 ** *** 41 17", harf: "+", rang: "#8C96A8", matn: "Tabriklaymiz! Siz sovg'a yutdingiz. Linkni bosing", matnRu: "Поздравляем! Вы выиграли подарок. Нажмите ссылку", savat: "S", sabab: { uz: "notanish raqam, «yutdingiz» va link — aldov.", ru: "незнакомый номер, «вы выиграли» и ссылка — обман." } },
  { id: 2, kim: "7-«B» sinf", harf: "7B", harfRu: "7Б", rang: "#3E7BFA", matn: "Ertaga matematikadan nazorat bor", matnRu: "Завтра контрольная по математике", kimRu: "7 «Б» класс", savat: "O", sabab: { uz: "sinf chatidagi oddiy xabar.", ru: "обычное сообщение из чата класса." } },
  { id: 3, kim: "Futbol jamoasi", harf: "F", harfRu: "Ф", rang: "#1F9D57", matn: "Kechqurun stadionda futbol o'ynaymiz", matnRu: "Вечером играем в футбол на стадионе", kimRu: "Футбольная команда", savat: "O", sabab: { uz: "do'stlar futbolga chaqiryapti.", ru: "друзья зовут на футбол." } },
  { id: 4, kim: "O'yin sovg'alari", harf: "O", harfRu: "П", rang: "#B24BD6", matn: "Faqat bugun: o'yinda bepul olmos", matnRu: "Только сегодня: бесплатные алмазы в игре", kimRu: "Подарки в игре", savat: "S", sabab: { uz: "«bepul olmos» va'dasi — aldov.", ru: "обещание «бесплатных алмазов» — обман." } },
  { id: 5, kim: "7-«B» sinf", harf: "7B", harfRu: "7Б", rang: "#3E7BFA", matn: "Uy vazifasini kim yubora oladi?", matnRu: "Кто может прислать домашнее задание?", kimRu: "7 «Б» класс", savat: "O", sabab: { uz: "sinfdosh uy vazifasini so'rayapti.", ru: "одноклассник спрашивает домашку." } },
  { id: 6, kim: "+998 ** *** 03 52", harf: "+", rang: "#8C96A8", matn: "Kartangiz bloklandi. SMS kodni yuboring", matnRu: "Ваша карта заблокирована. Пришлите SMS код", savat: "S", sabab: { uz: "SMS kodni so'rash — aldov.", ru: "просят SMS-код — обман." } },
  { id: 7, kim: "Noma'lum kanal", harf: "N", harfRu: "Н", rang: "#E0832D", matn: "Bu xabarni 10 ta do'stingizga yuboring", matnRu: "Пришлите это сообщение 10 друзьям", kimRu: "Неизвестный канал", savat: "S", sabab: { uz: "xabarni tarqatishni so'raydi — spam.", ru: "просят разослать сообщение — спам." } },
  { id: 8, kim: "Do'stingiz", harf: "D", harfRu: "Д", rang: "#F05A7E", matn: "Yangi o'yin chiqdi, kirasanmi?", matnRu: "Вышла новая игра, зайдёшь?", kimRu: "Ваш друг", savat: "O", sabab: { uz: "do'stingiz o'yinga chaqiryapti.", ru: "друг зовёт в игру." } }
];
var SINOV_XABAR = [
  { id: 9, kim: "+998 ** *** 77 08", harf: "+", rang: "#8C96A8", matn: "Kechqurun bepul olmos beramiz, linkni bosing", matnRu: "Вечером дарим бесплатные алмазы, нажмите ссылку", kalit: "S" },
  { id: 10, kim: "7-«B» sinf", harf: "7B", harfRu: "7Б", rang: "#3E7BFA", matn: "Ertaga nazorat, uy vazifasini yuboring", matnRu: "Завтра контрольная, пришлите домашнее задание", kimRu: "7 «Б» класс", kalit: "O" },
  { id: 11, kim: "Do'stingiz", harf: "D", harfRu: "Д", rang: "#F05A7E", matn: "Bugun kechqurun futbol yoki yangi o'yin?", matnRu: "Сегодня вечером футбол или новая игра?", kimRu: "Ваш друг", kalit: "O" }
];
var SAVAT_NOM = { S: { uz: "Spam", ru: "Спам" }, O: { uz: "Oddiy", ru: "Обычное" } };
var xm = (x) => __lang === "ru" && x.matnRu ? x.matnRu : x.matn;
var xk = (x) => __lang === "ru" && x.kimRu ? x.kimRu : x.kim;
var sozlar = (t) => t.toLowerCase().replace(/ё/g, "е").replace(/[\u02bc\u2019\u2018`]/g, "'").replace(/[^a-z0-9а-я' ]+/g, " ").split(/\s+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean);
var savatSana = (joy) => {
  const c = { S: {}, O: {} };
  XABARLAR.forEach((x) => {
    const s = joy[x.id];
    if (!s) return;
    sozlar(xm(x)).forEach((w) => {
      c[s][w] = (c[s][w] || 0) + 1;
    });
  });
  return c;
};
var sozTaxmin = (c, matn) => {
  let s = 0, o = 0;
  const roy = sozlar(matn).map((w) => {
    const a = c.S[w] || 0, b = c.O[w] || 0;
    const v = a > b ? "S" : b > a ? "O" : "=";
    if (v === "S") s++;
    if (v === "O") o++;
    return { w, v };
  });
  const natija = s > o ? "S" : o > s ? "O" : "?";
  const g = natija === "S" ? s : o;
  return { s, o, natija, foiz: s + o ? Math.round(100 * g / (s + o)) : 50, roy };
};
var sozBolaklar = (matn) => matn.split(/(\s+)/).filter(Boolean).map((b) => ({ b, w: sozlar(b)[0] || null }));
function XabarPufak({ x, rangla, c, otkazilgan, kichik, onClick, holat }) {
  const t = rangla ? sozTaxmin(c, xm(x)) : null;
  const ichi = <>
      <Avatar harf={__lang === "ru" && x.harfRu ? x.harfRu : x.harf} rang={x.rang} />
      <span className="ai-xb-m">
        <span className="ai-xb-kim">{xk(x)}</span>
        <span className="ai-xb-matn">
          {rangla ? sozBolaklar(xm(x)).map((p, i) => {
    if (!p.w) return <React5.Fragment key={i}>{p.b}</React5.Fragment>;
    const v = t.roy.find((r) => r.w === p.w);
    return <span key={i} className={"ai-soz " + (v ? v.v === "S" ? "s" : v.v === "O" ? "o" : "k" : "k")}>{p.b}</span>;
  }) : xm(x)}
        </span>
      </span>
    </>;
  if (onClick) return <button type="button" className={"ai-xb tugma" + (kichik ? " kichik" : "") + (otkazilgan ? " otkazilgan" : "") + (holat ? " " + holat : "")} onClick={onClick}>{ichi}</button>;
  return <div className={"ai-xb" + (kichik ? " kichik" : "") + (holat ? " " + holat : "")}>{ichi}</div>;
}
var Screen2 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const qosh = useCoinQosh();
  const tugagan = !!storedAnswer?.tugadi;
  const bosh = () => {
    const j = {};
    XABARLAR.forEach((x2) => {
      j[x2.id] = x2.savat;
    });
    return j;
  };
  const [joy, setJoy] = useState6(() => tugagan ? bosh() : {});
  const [xatolar, setXatolar] = useState6(() => storedAnswer?.saralash || []);
  const [idx, setIdx] = useState6(tugagan ? XABARLAR.length : 0);
  const [otk, setOtk] = useState6([]);
  const [adashdi, setAdashdi] = useState6(tugagan);
  const [kAdash, setKAdash] = useState6(storedAnswer?.adashtirdi || 0);
  const [qator, setQator] = useState6(null);
  const [uchgan, setUchgan] = useState6(null);
  const saralandi = idx >= XABARLAR.length;
  const c = savatSana(joy);
  const natijalar = SINOV_XABAR.map((x2) => ({ x: x2, t: sozTaxmin(c, xm(x2)) }));
  const bosqich = !saralandi ? "saralash" : tugagan || adashdi && otk.length === 0 ? "tugadi" : adashdi ? "tuzat" : "adashtir";
  const sarala = (savat2) => {
    if (saralandi || uchgan) return;
    const x2 = XABARLAR[idx];
    const ok = savat2 === x2.savat;
    const yangiX = [...xatolar];
    yangiX[idx] = ok;
    setXatolar(yangiX);
    setUchgan({ id: x2.id, savat: x2.savat });
    setQator({ ok, key: Date.now(), t: ok ? `✓ ${tr2(SAVAT_NOM[x2.savat])}: ${tr2(x2.sabab)}` : `✗ ${tr2({ uz: "Aslida", ru: "На самом деле" })} ${tr2(SAVAT_NOM[x2.savat]).toLowerCase()}: ${tr2(x2.sabab)}` });
    setTimeout(() => {
      setJoy((j) => ({ ...j, [x2.id]: x2.savat }));
      setUchgan(null);
      setIdx((i) => i + 1);
      if (idx + 1 >= XABARLAR.length) {
        qosh("s2-saralash");
        setQator(null);
      }
    }, kamaytir() ? 0 : 650);
  };
  const otkaz = (x2) => {
    if (bosqich !== "adashtir" && bosqich !== "tuzat") return;
    const qaytar = otk.includes(x2.id);
    if (bosqich === "tuzat" && !qaytar) return;
    const yangiJoy = { ...joy, [x2.id]: qaytar ? x2.savat : x2.savat === "S" ? "O" : "S" };
    const yangiOtk = qaytar ? otk.filter((i) => i !== x2.id) : [...otk, x2.id];
    setJoy(yangiJoy);
    setOtk(yangiOtk);
    const c2 = savatSana(yangiJoy);
    const yangi = SINOV_XABAR.map((s) => ({ s, t: sozTaxmin(c2, xm(s)) }));
    if (qaytar) {
      if (!yangiOtk.length) {
        setQator({ ok: true, key: Date.now(), t: tr2({ uz: "Misollar to'g'ri — AI uchala xabarni yana to'g'ri topdi.", ru: "Примеры верные — ИИ снова правильно определил все три сообщения." }) });
        qosh("s2-adashtir");
        onAnswer(screen, { correct: true, picked: true, tugadi: true, saralash: xatolar, adashtirdi: kAdash });
      } else setQator({ ok: true, key: Date.now(), t: tr2({ uz: `Joyiga qaytdi. Yana ${yangiOtk.length} ta qizil ramkali xabar qoldi.`, ru: `Вернули на место. Осталось сообщений в красной рамке: ${yangiOtk.length}.` }) });
      return;
    }
    const xat = yangi.find((y) => y.t.natija !== y.s.kalit);
    const sozX = sozlar(xm(x2));
    if (xat) {
      const umumiy = [...new Set(sozlar(xm(xat.s)).filter((w) => sozX.includes(w)))];
      const sv = yangiJoy[x2.id];
      const holat = xat.t.natija === "?" ? tr2({ uz: "Teng", ru: "Поровну" }) : `${tr2(SAVAT_NOM[xat.t.natija])} ${xat.t.foiz}%`;
      setQator({ ok: false, key: Date.now(), t: tr2({ uz: `AI adashdi: «${xm(xat.s)}» endi ${holat}. ${umumiy.map((w) => "«" + w.charAt(0).toUpperCase() + w.slice(1) + "»").join(", ")} endi ${tr2(SAVAT_NOM[sv])} savatida ko'proq.`, ru: `ИИ ошибся: «${xm(xat.s)}» теперь ${holat}. ${umumiy.map((w) => "«" + w.charAt(0).toUpperCase() + w.slice(1) + "»").join(", ")} теперь чаще в корзине «${tr2(SAVAT_NOM[sv])}».` }) });
      if (!adashdi) {
        setAdashdi(true);
        setKAdash(yangiOtk.length);
      }
    } else {
      const umumiy = [...new Set(SINOV_XABAR.flatMap((s) => sozlar(xm(s))).filter((w) => sozX.includes(w)))];
      setQator({ ok: true, key: Date.now(), t: umumiy.length ? tr2({ uz: `AI hali to'g'ri: sinov xabarlarida bu xabardan faqat ${umumiy.map((w) => "«" + w + "»").join(", ")} bor. Sinov xabarlariga o'xshash xabarni o'tkazing.`, ru: `ИИ пока прав: из этого сообщения в проверочных есть только ${umumiy.map((w) => "«" + w + "»").join(", ")}. Перенесите сообщение, похожее на проверочные.` }) : tr2({ uz: "AI hali to'g'ri: sinov xabarlarida bu xabarning so'zlari yo'q. Sinov xabarlariga o'xshash xabarni o'tkazing.", ru: "ИИ пока прав: слов этого сообщения нет в проверочных. Перенесите сообщение, похожее на проверочные." }) });
    }
  };
  const togriSoni = xatolar.filter(Boolean).length;
  const x = !saralandi ? XABARLAR[idx] : null;
  const harakat = <div className="q-col">
      <Telefon className="ai-tel-chat">
        <div className="ai-chat-bosh"><span className="ai-chat-orqa" aria-hidden="true">‹</span><b>{tr2({ uz: "Xabarlar", ru: "Сообщения" })}</b><small>{saralandi ? tr2({ uz: "3 ta yangi xabar", ru: "3 новых сообщения" }) : `${tr2({ uz: "Xabar", ru: "Сообщение" })} · ${idx + 1}/${XABARLAR.length}`}</small></div>
        <div className="ai-chat-tana">
          {!saralandi && x && <div key={x.id} className={"ai-chat-kel" + (uchgan ? " ketdi " + (uchgan.savat === "S" ? "chapga" : "ongga") : "")}><XabarPufak x={x} /><span className="ai-chat-vaqt">{tr2({ uz: "hozir", ru: "сейчас" })}</span></div>}
          {saralandi && natijalar.map(({ x: s, t }) => {
    const xato = t.natija !== s.kalit;
    return <div key={s.id} className={"ai-chat-sinov" + (xato ? " xato" : "")}>
                <span className={"ai-yorliq " + (t.natija === "S" ? "s" : t.natija === "O" ? "o" : "k")}>{t.natija === "?" ? tr2({ uz: "Teng", ru: "Поровну" }) : `${tr2(SAVAT_NOM[t.natija])} ${t.foiz}%`}</span>
                <XabarPufak x={s} rangla c={c} />
                <small className="ai-chat-ovoz">{t.natija === "?" ? tr2({ uz: "AI ikkilandi: so'zlar ikki savatda teng.", ru: "ИИ сомневается: слов поровну в обеих корзинах." }) : tr2({ uz: `Ovoz bergan ${t.s + t.o} ta so'zdan ${t.natija === "S" ? t.s : t.o} tasi — ${tr2(SAVAT_NOM[t.natija])} savati tomonda.`, ru: `Из ${t.s + t.o} слов с голосом ${t.natija === "S" ? t.s : t.o} — за корзину «${tr2(SAVAT_NOM[t.natija])}».` })}</small>
                {xato && <span className="ai-muhr">{tr2({ uz: "AI adashdi", ru: "ИИ ошибся" })}</span>}
              </div>;
  })}
        </div>
        <div className="ai-chat-yoz"><span>{tr2({ uz: "Xabar…", ru: "Сообщение…" })}</span></div>
      </Telefon>
      {saralandi && <div className="ai-hisob-izoh"><p className="ai-hisob-qator">{tr2({ uz: "AI har so'zni sanaydi: so'z qaysi savatda ko'proq uchragan bo'lsa, o'sha savatga ovoz beradi.", ru: "ИИ считает каждое слово: в какой корзине слово встречалось чаще, за ту корзину оно и голосует." })}</p>
        <span className="ai-rang-izoh"><i className="s" />{tr2({ uz: "spam savatida ko'p", ru: "чаще в «Спам»" })}<i className="o" />{tr2({ uz: "oddiy savatida ko'p", ru: "чаще в «Обычное»" })}<i className="k" />{tr2({ uz: "savatlarda yo'q", ru: "нет в корзинах" })}</span></div>}
    </div>;
  const savat = (sv) => {
    const roy = XABARLAR.filter((m) => joy[m.id] === sv);
    return <div className={"ai-savat " + (sv === "S" ? "s" : "o")}>
        <div className="ai-savat-bosh"><span className={"ai-savat-ikon " + (sv === "S" ? "s" : "o")} aria-hidden="true" /><b>{tr2(SAVAT_NOM[sv])}</b><small>{roy.length} {tr2({ uz: "ta xabar", ru: "сообщ." })}</small></div>
        <div className="ai-savat-ichi">
          {roy.length === 0 && <span className="ai-savat-bosh-joy">{tr2({ uz: "Hali bo'sh", ru: "Пока пусто" })}</span>}
          {roy.map((m) => <XabarPufak
      key={m.id}
      x={m}
      kichik
      otkazilgan={otk.includes(m.id)}
      holat={xatolar[XABARLAR.indexOf(m)] === false ? "qizil-belgi" : ""}
      onClick={bosqich === "adashtir" || bosqich === "tuzat" && otk.includes(m.id) ? () => otkaz(m) : void 0}
    />)}
        </div>
      </div>;
  };
  const vizual = <div className="ai-savatlar">
      {!saralandi && <div className="ai-sarala">
        <span className="q-yorliq">{tr2({ uz: "Bu xabar qaysi savatga?", ru: "В какую корзину это сообщение?" })}</span>
        <div className="ai-ikki-tugma">
          <QChip onClick={() => sarala("S")} disabled={!!uchgan}><span className="ai-savat-ikon s" aria-hidden="true" />{tr2({ uz: "Spam", ru: "Спам" })}</QChip>
          <QChip onClick={() => sarala("O")} disabled={!!uchgan}><span className="ai-savat-ikon o" aria-hidden="true" />{tr2({ uz: "Oddiy", ru: "Обычное" })}</QChip>
        </div>
      </div>}
      {bosqich === "adashtir" && <p className="ai-bosqich-yorliq">{tr2({ uz: "Endi AI'ni adashtiring: savatdagi bitta xabarni bosing — u boshqa savatga o'tadi.", ru: "Теперь обманите ИИ: нажмите одно сообщение в корзине — оно перейдёт в другую." })}</p>}
      {bosqich === "tuzat" && <p className="ai-bosqich-yorliq">{tr2({ uz: "Endi tuzating: qizil ramkali xabarni bosib, joyiga qaytaring.", ru: "Теперь исправьте: нажмите сообщение в красной рамке и верните его на место." })}</p>}
      <div className="ai-savat-juft">{savat("S")}{savat("O")}</div>
      {qator && <div key={qator.key} className={"ai-oqibat fade-step " + (qator.ok ? "ok" : "err")} role="status"><span>{qator.t}</span></div>}
      {bosqich === "tugadi" && <p className="ai-tugadi-qator">{togriSoni === XABARLAR.length || tugagan ? tr2({ uz: `Saralash: hammasi to'g'ri · AI'ni ${kAdash || 1} ta xabar bilan adashtirdingiz.`, ru: `Сортировка: всё верно · ИИ обманут сообщениями: ${kAdash || 1}.` }) : tr2({ uz: `Saralash: ${XABARLAR.length} tadan ${togriSoni} tasi to'g'ri · AI'ni ${kAdash || 1} ta xabar bilan adashtirdingiz.`, ru: `Сортировка: верно ${togriSoni} из ${XABARLAR.length} · ИИ обманут сообщениями: ${kAdash || 1}.` })}</p>}
    </div>;
  const navLbl = { saralash: tr2({ uz: `Xabarlarni saralang (${idx}/${XABARLAR.length})`, ru: `Рассортируйте сообщения (${idx}/${XABARLAR.length})` }), adashtir: tr2({ uz: "AI'ni adashtiring", ru: "Обманите ИИ" }), tuzat: tr2({ uz: "Xatoni tuzating", ru: "Исправьте ошибку" }), tugadi: tr2({ uz: "Davom etish", ru: "Продолжить" }) }[bosqich];
  return <Stage eyebrow={tr2({ uz: "Bitta g'oya · misol", ru: "Одна идея · пример" })} screen={screen} scrollSignal={idx + otk.length} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={bosqich !== "tugadi"} label={navLbl} onClick={onNext} /></>}>
      <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval={false}
    sarlavha={tr2({ uz: <>Spamni ajratadigan AI'ni <span className="italic" style={{ color: T2.accent }}>misollar bilan o'rgating</span></>, ru: <>Научите ИИ отличать спам — <span className="italic" style={{ color: T2.accent }}>на примерах</span></> })}
    mentor={<Mentor>{tr2({ uz: "Telegram'ingizga 8 ta xabar keldi. Har birini o'z savatiga qo'ying — AI savatlardagi so'zlardan o'rganadi.", ru: "Вам в Telegram пришло 8 сообщений. Положите каждое в свою корзину — ИИ учится на словах в корзинах." })}</Mentor>}
    harakat={harakat}
    vizual={vizual}
    xulosa={bosqich === "tugadi" && tr2({ uz: "AI misollardan o'rganadi: misol to'g'ri bo'lsa — to'g'ri topadi, misol xato bo'lsa — o'zi ham adashadi.", ru: "ИИ учится на примерах: верные примеры — верный ответ, ошибочные примеры — он и сам ошибается." })}
  />
    </Stage>;
};
var tayyorMi = (rj) => TURLAR[rj].every((t) => sanoq(t.id) >= KERAK[rj]);
function ChizibQosh({ turlar, tanlangan, setTanlangan, onQoshildi, xabar, setXabar }) {
  const ctl = useRef6(null);
  const qoshish = () => {
    const ch = ctl.current ? ctl.current.chiziqlar() : [];
    if (!ch.flat().length || !chizmaVek(ch)) {
      setXabar({ ok: false, t: tr2({ uz: "Avval shaklni chizing.", ru: "Сначала нарисуйте фигуру." }), key: Date.now() });
      return;
    }
    const m = { ch, kichik: chizmaRasm(ch), vek: chizmaVek(ch) };
    if (!misolQosh(tanlangan, m)) {
      setXabar({ ok: true, t: tr2({ uz: `${turNomi(tanlangan)}: ${MAKS.chizish} ta chizma — yetarli.`, ru: `${turNomi(tanlangan)}: ${MAKS.chizish} рисунков — достаточно.` }), key: Date.now() });
      return;
    }
    ctl.current.tozala();
    onQoshildi(tanlangan);
  };
  return <ChizishOyna
    ctl={ctl}
    pastda={<>
        <div className="ai-shakl-tanla" role="group" aria-label={tr2({ uz: "Qaysi shakl?", ru: "Какая фигура?" })}>
          {turlar.map((t) => <QChip key={t.id} holat={tanlangan === t.id ? "on" : void 0} onClick={() => setTanlangan(t.id)}><QolBelgi tur={t.id} kichik />{tr2(t.nom)}</QChip>)}
        </div>
        <div className="ai-chiz-amal"><QTugma onClick={qoshish}>{tr2({ uz: "Qo'shish", ru: "Добавить" })}</QTugma></div>
        {xabar && <div key={xabar.key} className={"ai-oqibat fade-step " + (xabar.ok ? "ok" : "err")} role="status"><span>{xabar.t}</span></div>}
      </>}
  />;
}
var Screen3 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext2(AiCtx);
  const rj = rejim || "kamera";
  const qosh = useCoinQosh();
  const [xabar, setXabar] = useState6(null);
  const birinchiKam = () => (TURLAR[rj].find((t) => sanoq(t.id) < KERAK[rj]) || TURLAR[rj][0]).id;
  const [tanlangan, setTanlangan] = useState6(birinchiKam);
  const yoz = useYozish((t) => setXabar({ ok: true, t: tr2({ uz: `${turNomi(t)}: ${MAKS.kamera} ta surat — yetarli.`, ru: `${turNomi(t)}: ${MAKS.kamera} снимков — достаточно.` }), key: Date.now() }));
  const oldingi = useRef6({});
  const tayyor = tayyorMi(rj);
  const bajarilgan = tayyor || !!storedAnswer;
  useEffect7(() => {
    TURLAR[rj].forEach((t) => {
      const n = sanoq(t.id), was = oldingi.current[t.id] || 0;
      if (was < KERAK[rj] && n >= KERAK[rj]) setXabar({ ok: true, key: Date.now(), t: tr2({ uz: `${tr2(t.nom)}: ${KERAK[rj]} ta ${birlik(rj)} — AI'ga yetadi. Har xil bo'lsa, u yaxshiroq taniydi.`, ru: `${tr2(t.nom)}: ${KERAK[rj]} шт. — ИИ хватит. Чем разнообразнее, тем лучше он узнаёт.` }) });
      oldingi.current[t.id] = n;
    });
    if (tayyor) {
      qosh("s3-misollar");
      if (!storedAnswer) onAnswer(screen, { correct: true, picked: true, rejim: rj, sanoq: Object.fromEntries(TURLAR[rj].map((t) => [t.id, sanoq(t.id)])) });
    }
  }, [ai.versiya]);
  const onQoshildi = (t) => {
    setXabar(null);
    const kam = TURLAR[rj].find((x) => x.id !== t && sanoq(x.id) < KERAK[rj]);
    if (sanoq(t) >= KERAK[rj] && kam) setTanlangan(kam.id);
  };
  const yigTur = TURLAR[rj].filter((t) => sanoq(t.id) >= KERAK[rj]).length;
  const pufak = tayyor ? tr2({ uz: `Misollar tayyor: ${TURLAR[rj].map((t) => `${tr2(t.nom)} ${sanoq(t.id)}`).join(" · ")}.`, ru: `Примеры готовы: ${TURLAR[rj].map((t) => `${tr2(t.nom)} ${sanoq(t.id)}`).join(" · ")}.` }) : rj === "kamera" ? tr2({ uz: "Har ishorani ko'rsating — suratlardan o'rganaman.", ru: "Покажите каждый жест — я учусь по снимкам." }) : tr2({ uz: "Har shaklni chizib ko'rsating — chizmalardan o'rganaman.", ru: "Нарисуйте каждую фигуру — я учусь по рисункам." });
  return <Stage eyebrow={tr2({ uz: "O'rgatish · misol yig'ish", ru: "Обучение · сбор примеров" })} screen={screen} scrollSignal={yigTur} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!bajarilgan} label={bajarilgan ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : tr2({ uz: `Misollarni yig'ing (${yigTur}/3)`, ru: `Соберите примеры (${yigTur}/3)` })} onClick={onNext} /></>}>
      <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval={false}
    sarlavha={rj === "kamera" ? tr2({ uz: <>Har ishoradan kamida <span className="italic" style={{ color: T2.accent }}>10 ta surat</span> yig'ing</>, ru: <>Соберите не меньше <span className="italic" style={{ color: T2.accent }}>10 снимков</span> каждого жеста</> }) : tr2({ uz: <>Har shakldan kamida <span className="italic" style={{ color: T2.accent }}>6 ta chizma</span> chizing</>, ru: <>Нарисуйте не меньше <span className="italic" style={{ color: T2.accent }}>6 рисунков</span> каждой фигуры</> })}
    mentor={<Mentor>{rj === "kamera" ? tr2({ uz: "Qo'lingizni o'ngdagi oq ramkaga keltiring va tugmani bosib turing. Qo'lni sekin qimirlating: yaqin va uzoq, sal qiyshiq.", ru: "Поднесите руку к белой рамке справа и удерживайте кнопку. Медленно двигайте рукой: ближе и дальше, чуть наклонно." }) : tr2({ uz: "Shaklni tanlang, chizing va «Qo'shish»ni bosing. Har safar boshqacha chizing: katta va kichik, tekis va qiyshiq.", ru: "Выберите фигуру, нарисуйте и нажмите «Добавить». Каждый раз рисуйте по-разному: большую и маленькую, ровную и кривую." })}</Mentor>}
    harakat={rj === "kamera" ? <div className="q-col"><KameraOyna yozish={yoz.tur ? `${turNomi(yoz.tur)} +1` : null} /><p className="ai-maxfiy">{tr2({ uz: "Suratlar hech qayerga yuborilmaydi: ular faqat shu sahifada, sahifa yopilsa o'chadi.", ru: "Снимки никуда не отправляются: они только на этой странице и удалятся, когда страницу закроют." })}</p></div> : <ChizibQosh turlar={TURLAR.chizish} tanlangan={tanlangan} setTanlangan={setTanlangan} onQoshildi={onQoshildi} xabar={xabar} setXabar={setXabar} />}
    vizual={<AiPanel
      turlar={TURLAR[rj]}
      kerak={KERAK[rj]}
      yoz={rj === "kamera" ? yoz : null}
      pufak={pufak}
      tanlangan={rj === "chizish" ? tanlangan : null}
      onTanla={rj === "chizish" ? setTanlangan : null}
      sabab={rj === "kamera" && xabar && <div key={xabar.key} className={"ai-oqibat fade-step " + (xabar.ok ? "ok" : "err")} role="status"><span>{xabar.t}</span></div>}
    />}
    xulosa={bajarilgan && tr2({ uz: "Misollar tayyor. Ular qancha ko'p va har xil bo'lsa, AI shuncha yaxshi taniydi.", ru: "Примеры готовы. Чем их больше и чем они разнообразнее, тем лучше ИИ узнаёт." })}
  />
    </Stage>;
};
function MisolYoq({ rj }) {
  return <p className="ai-ogoh-qator" role="status">{rj === "kamera" ? tr2({ uz: "Suratlar o'chgan — sahifa yangilandi. Shu yerda qaytadan yig'ing:", ru: "Снимки удалились — страница обновилась. Соберите заново здесь:" }) : tr2({ uz: "Chizmalar o'chgan — sahifa yangilandi. Shu yerda qaytadan chizing:", ru: "Рисунки удалились — страница обновилась. Нарисуйте заново здесь:" })}</p>;
}
var Screen4 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext2(AiCtx);
  const rj = rejim || "kamera";
  const qosh = useCoinQosh();
  const turlar = TURLAR[rj];
  const [jarayon, setJarayon] = useState6(null);
  const [tanildi, setTanildi] = useState6(() => storedAnswer?.tanildi || {});
  const [navbat, setNavbat] = useState6(() => turlar.findIndex((t) => !(storedAnswer?.tanildi || {})[t.id]));
  const [sabab, setSabab] = useState6(null);
  const [ishora, setIshora] = useState6(null);
  const [chizT, setChizT] = useState6(null);
  const [urinish, setUrinish] = useState6(0);
  const [birinchi, setBirinchi] = useState6(false);
  const barqaror = useRef6(0);
  const boshVaqt = useRef6(Date.now());
  const yoz = useYozish();
  const yetarli = tayyorMi(rj);
  const organgan = ai.organgan;
  const tugadi = navbat < 0 || turlar.every((t) => tanildi[t.id]);
  const jonli = useJonliTaxmin(rj === "kamera" && organgan && !tugadi);
  const taxmin = rj === "kamera" ? jonli : chizT;
  const maqsad = !tugadi && navbat >= 0 ? turlar[navbat] : null;
  const organBosh = async () => {
    if (jarayon && jarayon !== "tayyor") return;
    setJarayon({ i: 0, n: 1 });
    const n = await organ((i, m) => setJarayon({ i, n: m }));
    setJarayon("tayyor");
    boshVaqt.current = Date.now();
    setSabab({ ok: true, key: Date.now(), t: tr2({ uz: rj === "kamera" ? "AI har suratdan belgilarni oldi va eslab qoldi." : "AI har chizmadan belgilarni oldi va eslab qoldi.", ru: rj === "kamera" ? "ИИ взял признаки из каждого снимка и запомнил их." : "ИИ взял признаки из каждого рисунка и запомнил их." }), n });
  };
  const belgila = useCallback3((t, r, qiymat) => {
    const yangi = { ...tanildi, [t.id]: { ...qiymat, foiz: r.foiz[t.id] } };
    setTanildi(yangi);
    setSabab({ ok: true, key: Date.now(), t: tr2({ uz: `Tanidi: eng o'xshash ${r.k} ta ${birlik(rj)}dan ${r.son ? r.son[t.id] : Math.round(r.foiz[t.id] * r.k / 100)} tasi — ${tr2(t.nom).toLowerCase()}.`, ru: `Узнал: из ${r.k} самых похожих ${r.son ? r.son[t.id] : Math.round(r.foiz[t.id] * r.k / 100)} — «${tr2(t.nom)}».` }) });
    setIshora(null);
    setUrinish(0);
    barqaror.current = 0;
    boshVaqt.current = Date.now();
    const keyingi = turlar.findIndex((x) => !yangi[x.id]);
    setNavbat(keyingi);
    if (keyingi < 0) {
      qosh("s4-tanidi");
      onAnswer(screen, { correct: true, picked: true, rejim: rj, tanildi: yangi });
    }
  }, [tanildi, turlar, rj]);
  useEffect7(() => {
    if (rj !== "kamera" || !jonli || !maqsad) return;
    if (!birinchi) setBirinchi(true);
    if (jonli.top === maqsad.id && jonli.foiz[maqsad.id] >= CHEGARA.kamera) {
      barqaror.current += 1;
      if (barqaror.current >= 8) belgila(maqsad, jonli, { soniya: Math.max(1, Math.round((Date.now() - boshVaqt.current) / 1e3)) });
    } else barqaror.current = 0;
    if (!ishora && Date.now() - boshVaqt.current > 15e3) setIshora({ tur: maqsad.id, eng: jonli.top });
  }, [jonli]);
  const chizildi = (ch) => {
    if (!organgan || !maqsad) return;
    const r = taxminQil(chizmaVek(ch));
    if (!r) return;
    setChizT(r);
    if (!birinchi) setBirinchi(true);
    if (r.top === maqsad.id && r.foiz[maqsad.id] >= CHEGARA.chizish) belgila(maqsad, r, { urinish: urinish + 1 });
    else {
      const u = urinish + 1;
      setUrinish(u);
      setSabab({ ok: false, key: Date.now(), t: tr2({ uz: `AI «${turNomi(r.top)}» dedi (${r.foiz[r.top]}%). ${tr2(maqsad.nom)}ni yana chizing.`, ru: `ИИ сказал «${turNomi(r.top)}» (${r.foiz[r.top]}%). Нарисуйте «${tr2(maqsad.nom)}» ещё раз.` }) });
      if (u >= 3) setIshora({ tur: maqsad.id, eng: r.top });
    }
  };
  const ctl = useRef6(null);
  const ishoraTur = ishora && turlar.find((t) => t.id === ishora.tur);
  const [qoshXabar, setQoshXabar] = useState6(null);
  const [chTan, setChTan] = useState6(() => (turlar.find((t) => sanoq(t.id) < KERAK.chizish) || turlar[0]).id);
  const chizYig = rj === "chizish" && !yetarli && !organgan;
  const progress = jarayon && jarayon !== "tayyor" ? jarayon : null;
  const tepada = <div className="ai-organ">
      {!organgan && !progress && <QTugma onClick={organBosh} disabled={!yetarli || rj === "kamera" && ai.model !== "tayyor"}>{rj === "kamera" && ai.model !== "tayyor" ? tr2({ uz: "AI yuklanmoqda…", ru: "ИИ загружается…" }) : tr2({ uz: "O'rgatish", ru: "Обучить" })}</QTugma>}
      {(progress || organgan) && <div className="ai-organ-chiziq"><span><i style={{ width: `${progress ? Math.round(progress.i / Math.max(progress.n, 1) * 100) : 100}%` }} /></span>
        <small>{progress ? tr2({ uz: `${rj === "kamera" ? "Suratlar" : "Chizmalar"} o'rganilmoqda: ${progress.i}/${progress.n}`, ru: `${rj === "kamera" ? "Снимки" : "Рисунки"} изучаются: ${progress.i}/${progress.n}` }) : tr2({ uz: `AI tayyor: ${faolTurlar().reduce((s, t) => s + sanoq(t.id), 0)} ta ${birlik(rj)}`, ru: `ИИ готов: ${faolTurlar().reduce((s, t) => s + sanoq(t.id), 0)} шт.` })}</small></div>}
    </div>;
  const pufak = !organgan ? tr2({ uz: rj === "kamera" ? "«O'rgatish»ni bosing — suratlaringizdan o'rganaman." : "«O'rgatish»ni bosing — chizmalaringizdan o'rganaman.", ru: rj === "kamera" ? "Нажмите «Обучить» — я учусь по вашим снимкам." : "Нажмите «Обучить» — я учусь по вашим рисункам." }) : tugadi ? tr2({ uz: rj === "kamera" ? "AI uchala ishorani tanidi." : "AI uchala shaklni tanidi.", ru: rj === "kamera" ? "ИИ узнал все три жеста." : "ИИ узнал все три фигуры." }) : taxmin ? <>{tr2({ uz: "Bu — ", ru: "Это — " })}<b>{turNomi(taxmin.top)}</b> ({taxmin.foiz[taxmin.top]}%)</> : tr2({ uz: rj === "kamera" ? "Ishorani ko'rsating." : "Shaklni chizing." });
  const vazifa = <div className="ai-vazifa">
      {turlar.map((t, i) => {
    const v = tanildi[t.id];
    return <span key={t.id} className={"ai-vazifa-k" + (v ? " ok" : i === navbat ? " joriy" : "")}><QolBelgi tur={t.id} kichik /><b>{i + 1} · {tr2(t.nom)}</b>{v && <small>✓ {v.foiz}%</small>}</span>;
  })}
    </div>;
  return <Stage eyebrow={tr2({ uz: "O'rgatish · sinash", ru: "Обучение · проверка" })} screen={screen} scrollSignal={Object.keys(tanildi).length} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!tugadi} label={tugadi ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : !organgan ? tr2({ uz: "Avval «O'rgatish»ni bosing", ru: "Сначала нажмите «Обучить»" }) : tr2({ uz: `${rj === "kamera" ? "Ishoralarni" : "Shakllarni"} toptiring (${Object.keys(tanildi).length}/3)`, ru: `Пусть ИИ узнает ${rj === "kamera" ? "жесты" : "фигуры"} (${Object.keys(tanildi).length}/3)` })} onClick={onNext} /></>}>
      <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval={false}
    sarlavha={rj === "kamera" ? tr2({ uz: <>AI'ni o'rgating va <span className="italic" style={{ color: T2.accent }}>3 ta ishorani toptiring</span></>, ru: <>Обучите ИИ и <span className="italic" style={{ color: T2.accent }}>пусть он узнает 3 жеста</span></> }) : tr2({ uz: <>AI'ni o'rgating va <span className="italic" style={{ color: T2.accent }}>3 ta shaklni toptiring</span></>, ru: <>Обучите ИИ и <span className="italic" style={{ color: T2.accent }}>пусть он узнает 3 фигуры</span></> })}
    mentor={<Mentor>{rj === "kamera" ? tr2({ uz: "«O'rgatish»ni bosing: AI har suratdan belgilarni oladi va eslab qoladi. Keyin ishoralarni bittadan ko'rsating — AI har lahzada taxmin qiladi.", ru: "Нажмите «Обучить»: ИИ возьмёт признаки из каждого снимка и запомнит их. Потом показывайте жесты по одному — ИИ угадывает каждое мгновение." }) : tr2({ uz: "«O'rgatish»ni bosing: AI har chizmadan belgilarni oladi va eslab qoladi. Keyin shakllarni bittadan chizing — qalamni ko'targaningizda AI taxmin qiladi.", ru: "Нажмите «Обучить»: ИИ возьмёт признаки из каждого рисунка и запомнит их. Потом рисуйте фигуры по одной — когда отпустите карандаш, ИИ угадает." })}</Mentor>}
    harakat={<div className="q-col">
          {rj === "kamera" ? <KameraOyna yozish={yoz.tur ? `${turNomi(yoz.tur)} +1` : null} /> : chizYig ? <ChizibQosh turlar={turlar} tanlangan={chTan} setTanlangan={setChTan} onQoshildi={(t) => {
      const kam = turlar.find((x) => sanoq(x.id) < KERAK.chizish);
      if (sanoq(t) >= KERAK.chizish && kam) setChTan(kam.id);
    }} xabar={qoshXabar} setXabar={setQoshXabar} /> : <ChizishOyna ctl={ctl} yangidanTozala onKotarildi={chizildi} />}
          {vazifa}
        </div>}
    vizual={<AiPanel
      turlar={turlar}
      taxmin={organgan ? taxmin : null}
      pufak={pufak}
      tepada={tepada}
      tanlangan={chizYig ? chTan : null}
      onTanla={chizYig ? setChTan : null}
      yoz={rj === "kamera" && (!yetarli || ishora) ? yoz : null}
      yozTurlar={!yetarli ? null : ishora ? [ishora.tur] : null}
      kerak={!yetarli ? KERAK[rj] : null}
      sabab={<>
            {!yetarli && !organgan && <MisolYoq rj={rj} />}
            {organgan && birinchi && taxmin && <p className="ai-foiz-izoh">{tr2({ uz: `Foiz — eng o'xshash ${taxmin.k} ta ${birlik(rj)}dan nechtasi shu ${rj === "kamera" ? "ishora" : "shakl"}: ${taxmin.son ? taxmin.son[taxmin.top] : ""} tasi ${turNomi(taxmin.top).toLowerCase()} bo'lsa — ${taxmin.foiz[taxmin.top]}%.`, ru: `Процент — сколько из ${taxmin.k} самых похожих относятся к ${rj === "kamera" ? "жесту" : "фигуре"}: если ${taxmin.son ? taxmin.son[taxmin.top] : ""} из них — «${turNomi(taxmin.top)}», то ${taxmin.foiz[taxmin.top]}%.` })}</p>}
            {ishoraTur && !tugadi && <p className="ai-ogoh-qator" role="status">{rj === "kamera" ? tr2({ uz: `AI ${tr2(ishoraTur.nom).toLowerCase()}ni tanimayapti — ko'proq «${turNomi(ishora.eng)}» deyapti. ${tr2(ishoraTur.nom)}ga yana surat qo'shing.`, ru: `ИИ не узнаёт «${tr2(ishoraTur.nom)}» — чаще говорит «${turNomi(ishora.eng)}». Добавьте снимков для «${tr2(ishoraTur.nom)}».` }) : tr2({ uz: `AI ${tr2(ishoraTur.nom).toLowerCase()}ni tanimayapti. ${tr2(ishoraTur.nom)}ga yana chizma qo'shing: chizing, «Qo'shish»ni bosing.`, ru: `ИИ не узнаёт «${tr2(ishoraTur.nom)}». Добавьте рисунков: нарисуйте и нажмите «Добавить».` })}</p>}
            {ishoraTur && !tugadi && rj === "chizish" && <div className="ai-chiz-amal"><QTugma ikkinchi onClick={() => {
        const ch = ctl.current ? ctl.current.chiziqlar() : [];
        const v = chizmaVek(ch);
        if (!v) return;
        const m = { ch, kichik: chizmaRasm(ch), vek: v };
        misolQosh(ishoraTur.id, m);
        ctl.current.tozala();
        setSabab({ ok: true, key: Date.now(), t: tr2({ uz: `${tr2(ishoraTur.nom)}: ${sanoq(ishoraTur.id)} ta chizma. Yana chizing.`, ru: `${tr2(ishoraTur.nom)}: рисунков ${sanoq(ishoraTur.id)}. Нарисуйте ещё.` }) });
        setUrinish(0);
      }}>{tr2({ uz: "Qo'shish", ru: "Добавить" })}</QTugma></div>}
            {sabab && <div key={sabab.key} className={"ai-oqibat fade-step " + (sabab.ok ? "ok" : "err")} role="status"><span>{sabab.t}</span></div>}
          </>}
    />}
    xulosa={tugadi && tr2({ uz: "AI yangi kadrni o'zi ko'rgan suratlar bilan solishtiradi va eng o'xshash turni aytadi.", ru: "ИИ сравнивает новый кадр с увиденными снимками и называет самый похожий вид." })}
  />
    </Stage>;
};
var SavolPanel = ({ qol, chiziqlar }) => <div className="ai-savol-p" aria-hidden="true">
    <div className="ai-savol-kadr"><QolBelgi tur={qol} />{qol === "kitob" && null}</div>
    <ul>{chiziqlar.map(([id, f]) => <li key={id} className={f === Math.max(...chiziqlar.map((x) => x[1])) ? "eng" : ""}><span>{turNomi(id)}</span><i><b style={{ width: `${f}%` }} /></i><em>{f}%</em></li>)}</ul>
    <small>{tr2({ uz: "Namuna", ru: "Образец" })}</small>
  </div>;
var KitobBelgi = () => <svg className="ai-belgi" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M10 16c7-3 15-3 22 2 7-5 15-5 22-2v34c-7-3-15-3-22 2-7-5-15-5-22-2z" fill="#E9533A" stroke="#9A2D1C" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M32 18v34" stroke="#9A2D1C" strokeWidth="1.8" />
    <path d="M14 22c5-2 10-2 14 1M14 28c5-2 10-2 14 1M36 23c4-3 9-3 14-1M36 29c4-3 9-3 14-1" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.7" fill="none" strokeLinecap="round" />
  </svg>;
var Screen5 = (props) => <QuestionScreen
  {...props}
  scope="module-mikro"
  eyebrow={tr2({ uz: "Mashq · 1-savol", ru: "Тренировка · вопрос 1" })}
  questionText={tr2({ uz: "AI qog'ozni «Tosh» deyapti. Nima qilasiz?", ru: "ИИ называет бумагу «Камнем». Что вы сделаете?" })}
  question={tr2({ uz: <><p className="eyebrow" style={{ color: T2.accent }}>To'g'ri javobni tanlang</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>AI qog'ozni «Tosh» deyapti. <span className="italic" style={{ color: T2.accent }}>Nima qilasiz?</span></h2><SavolPanel qol="qogoz" chiziqlar={[["tosh", 60], ["qogoz", 30], ["qaychi", 10]]} /></div></>, ru: <><p className="eyebrow" style={{ color: T2.accent }}>Выберите правильный ответ</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>ИИ называет бумагу «Камнем». <span className="italic" style={{ color: T2.accent }}>Что вы сделаете?</span></h2><SavolPanel qol="qogoz" chiziqlar={[["tosh", 60], ["qogoz", 30], ["qaychi", 10]]} /></div></> })}
  options={[
    { uz: "«Tosh» suratlarini o'chirib tashlayman", ru: "Удалю все снимки «Камня»" },
    { uz: "«Qog'oz»ga har xil suratlar qo'shaman", ru: "Добавлю разные снимки «Бумаги»" },
    { uz: "Kamerani boshqa tomonga burib qo'yaman", ru: "Поверну камеру в другую сторону" },
    { uz: "Sahifani yopib, qayta ochib ko'raman", ru: "Закрою страницу и открою снова" }
  ]}
  correctIdx={1}
  explainCorrect={{ uz: "Qog'oz misollari ko'paysa, AI uni ko'proq holatda taniydi.", ru: "Больше примеров бумаги — ИИ узнаёт её в большем числе положений." }}
  explainWrong={{
    0: { uz: "Tosh suratlarisiz AI toshni ham tanimay qoladi.", ru: "Без снимков камня ИИ перестанет узнавать и камень." },
    2: { uz: "Kamera burilsa ham, AI'dagi misollar o'sha-o'sha.", ru: "Камеру повернули, а примеры у ИИ всё те же." },
    3: { uz: "Sahifa yopilsa, suratlar o'chadi — AI hammasini unutadi.", ru: "Закроете страницу — снимки удалятся, ИИ всё забудет." },
    default: { uz: "AI'ga qog'ozning har xil misollari kerak.", ru: "ИИ нужны разные примеры бумаги." }
  }}
/>;
var SINOVLAR = {
  kamera: [
    { id: 1, nom: { uz: "Qo'lni ramkadan oling", ru: "Уберите руку из рамки" }, top: { uz: "Qo'lingizni oq ramkadan butunlay oling: ramkada faqat fon qolsin.", ru: "Полностью уберите руку из белой рамки: в рамке пусть останется только фон." }, kutilgan: null, sahna: "chet" },
    { id: 2, nom: { uz: "Boshqa qo'l", ru: "Другая рука" }, top: { uz: "Qaychini boshqa qo'lingiz bilan ko'rsating.", ru: "Покажите ножницы другой рукой." }, kutilgan: "qaychi", sahna: "qaychi" },
    { id: 3, nom: { uz: "Uzoqlashing", ru: "Отойдите" }, top: { uz: "Kameradan 2 qadam orqaga o'ting va toshni ko'rsating.", ru: "Отойдите от камеры на 2 шага и покажите камень." }, kutilgan: "tosh", sahna: "uzoq" },
    { id: 4, nom: { uz: "Kitob", ru: "Книга" }, top: { uz: "Kameraga kitob ko'rsating.", ru: "Покажите камере книгу." }, kutilgan: null, sahna: "kitob" }
  ],
  chizish: [
    { id: 1, nom: { uz: "Chiziq", ru: "Линия" }, top: { uz: "Bitta to'g'ri chiziq chizing.", ru: "Нарисуйте одну прямую линию." }, kutilgan: null, sahna: "chiziq" },
    { id: 2, nom: { uz: "Boshqa qo'l", ru: "Другая рука" }, top: { uz: "Doirani boshqa qo'lingiz bilan chizing.", ru: "Нарисуйте круг другой рукой." }, kutilgan: "doira", sahna: "doira" },
    { id: 3, nom: { uz: "Juda kichik", ru: "Очень маленький" }, top: { uz: "Uchburchakni juda kichik qilib chizing.", ru: "Нарисуйте треугольник совсем маленьким." }, kutilgan: "uchburchak", sahna: "kichik" },
    { id: 4, nom: { uz: "Kvadrat", ru: "Квадрат" }, top: { uz: "Kvadrat chizing.", ru: "Нарисуйте квадрат." }, kutilgan: null, sahna: "kvadrat" }
  ]
};
var sinovSabab = (rj, id, tanidi, tur) => {
  const T22 = turNomi(tur);
  if (rj === "kamera") {
    if (id === 1) return { uz: `AI baribir «${T22}» dedi: u faqat 3 turni biladi — bo'sh ramkani ham ulardan biriga o'xshatdi.`, ru: `ИИ всё равно сказал «${T22}»: он знает только 3 вида — и пустую рамку приравнял к одному из них.` };
    if (id === 2) return tanidi ? { uz: "Tanidi: qo'l boshqa, lekin ikki barmoq ochiq — misollarga o'xshash.", ru: "Узнал: рука другая, но два пальца раскрыты — похоже на примеры." } : { uz: "Adashdi: AI bu qo'lni misollarda deyarli ko'rmagan.", ru: "Ошибся: эту руку ИИ в примерах почти не видел." };
    if (id === 3) return tanidi ? { uz: "Tanidi: uzoqdan ham qo'l shakli misollarga o'xshadi.", ru: "Узнал: и издалека форма руки похожа на примеры." } : { uz: "Adashdi: uzoqda qo'l kichik, ramkada ko'proq fon.", ru: "Ошибся: издалека рука маленькая, в рамке больше фона." };
    return { uz: `AI «${T22}» dedi: u kitobni bilmaydi va eng o'xshash turni tanladi.`, ru: `ИИ сказал «${T22}»: книгу он не знает и выбрал самый похожий вид.` };
  }
  if (id === 1) return { uz: `AI baribir «${T22}» dedi: u faqat 3 shaklni biladi — chiziqni ham ulardan biriga o'xshatdi.`, ru: `ИИ всё равно сказал «${T22}»: он знает только 3 фигуры — и линию приравнял к одной из них.` };
  if (id === 2) return tanidi ? { uz: "Tanidi: chizma boshqacha, lekin baribir doiraga o'xshash.", ru: "Узнал: рисунок другой, но всё же похож на круг." } : { uz: "Adashdi: bu qo'l bilan chizilgan doira misollarga o'xshamadi.", ru: "Ошибся: круг, нарисованный этой рукой, не похож на примеры." };
  if (id === 3) return tanidi ? { uz: "Tanidi: AI chizmani bir xil o'lchamga keltirib solishtiradi.", ru: "Узнал: ИИ приводит рисунок к одному размеру и сравнивает." } : { uz: "Adashdi: juda kichik chizmada shakl misollarga o'xshamay qoldi.", ru: "Ошибся: в очень маленьком рисунке фигура перестала быть похожей." };
  return { uz: `AI «${T22}» dedi: u kvadratni bilmaydi va eng o'xshash shaklni tanladi.`, ru: `ИИ сказал «${T22}»: квадрат он не знает и выбрал самую похожую фигуру.` };
};
var SinovSahna = ({ s }) => <div className={"ai-sinov-sahna " + s}>
    {s === "chet" && <><span className="ai-ss-kadr" /><span className="ai-ss-qol chet"><QolBelgi tur="qogoz" /></span></>}
    {s === "qaychi" && <><span className="ai-ss-kadr" /><span className="ai-ss-qol oyna"><QolBelgi tur="qaychi" /></span></>}
    {s === "uzoq" && <><span className="ai-ss-kadr" /><span className="ai-ss-qol uzoq"><QolBelgi tur="tosh" /></span></>}
    {s === "kitob" && <><span className="ai-ss-kadr" /><span className="ai-ss-qol"><KitobBelgi /></span></>}
    {s === "chiziq" && <svg viewBox="0 0 64 40"><path d="M12 30L52 10" stroke={OLAM.qalam} strokeWidth="4" strokeLinecap="round" /></svg>}
    {s === "doira" && <svg viewBox="0 0 64 40"><path d="M32 6c11 1 18 7 16 15-2 9-12 13-21 11S12 22 16 14c2-4 7-7 14-8" fill="none" stroke={OLAM.qalam} strokeWidth="3.6" strokeLinecap="round" /></svg>}
    {s === "kichik" && <svg viewBox="0 0 64 40"><path d="M32 17l4 7h-8z" fill="none" stroke={OLAM.qalam} strokeWidth="2.4" strokeLinejoin="round" /></svg>}
    {s === "kvadrat" && <svg viewBox="0 0 64 40"><rect x="18" y="6" width="28" height="28" fill="none" stroke={OLAM.qalam} strokeWidth="3.6" strokeLinejoin="round" /></svg>}
  </div>;
var Screen6 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext2(AiCtx);
  const rj = rejim || "kamera";
  const qosh = useCoinQosh();
  const kartalar = SINOVLAR[rj];
  const yt = YANGI_TUR[rj];
  const [natija, setNatija] = useState6(() => storedAnswer?.sinovlar || []);
  const [joriy, setJoriy] = useState6(() => Math.min((storedAnswer?.sinovlar || []).length, 3));
  const [fikr, setFikr] = useState6(null);
  const [hisob, setHisob] = useState6(null);
  const [chaqnash, setChaqnash] = useState6(0);
  const [sabab, setSabab] = useState6(null);
  const [qayta, setQayta] = useState6(storedAnswer?.yangiTur ? "tanidi" : null);
  const [qaytaNat, setQaytaNat] = useState6(null);
  const [muz, setMuz] = useState6(null);
  const ctl = useRef6(null);
  const yoz = useYozish();
  const organgan = ai.organgan;
  const jonli = useJonliTaxmin(rj === "kamera" && organgan);
  const torttasi = natija.length >= 4;
  const adashdiSoni = natija.filter((n) => !n.tanidi).length;
  const bajarildi = !!storedAnswer?.yangiTur || qayta === "tanidi";
  const qaytaKarta = rj === "kamera" ? kartalar[0] : kartalar[3];
  useEffect7(() => {
    if (torttasi && !qayta) {
      qosh("s6-aldash");
      AI.yangiTur = true;
      aiYangila();
      setQayta("yig");
    }
  }, [torttasi]);
  useEffect7(() => {
    if (qayta === "yig" && sanoq(yt.id) >= KERAK[rj]) {
      setQayta("sina");
      setSabab({ ok: true, key: Date.now(), t: tr2({ uz: rj === "kamera" ? "AI yangilandi: 4 tur. Endi qo'lni yana ramkadan oling." : "AI yangilandi: 4 tur. Endi yana kvadrat chizing.", ru: rj === "kamera" ? "ИИ обновился: 4 вида. Теперь снова уберите руку из рамки." : "ИИ обновился: 4 вида. Теперь снова нарисуйте квадрат." }) });
    }
  }, [ai.versiya]);
  const yakunla = (r, karta2, f) => {
    const tanidi = !!karta2.kutilgan && r.top === karta2.kutilgan;
    const yangi = [...natija, { id: karta2.id, fikr: f, tur: r.top, foiz: r.foiz[r.top], tanidi }];
    setNatija(yangi);
    setFikr(null);
    setMuz(r);
    setSabab({ ok: tanidi, key: Date.now(), kadr: r.kadr, t: tr2(sinovSabab(rj, karta2.id, tanidi, r.top)) });
    if (yangi.length < 4) setTimeout(() => setJoriy(yangi.length), 900);
  };
  const qaytaYakunla = (r) => {
    const ok = r.top === yt.id;
    setQaytaNat(r);
    setMuz(r);
    if (ok) {
      setQayta("tanidi");
      setSabab({ ok: true, key: Date.now(), t: tr2({ uz: rj === "kamera" ? "Endi tanidi: bo'sh kadr ham misol bilan o'rgatildi." : "Endi tanidi: AI bilmagan shakllar ham misol bilan o'rgatildi.", ru: rj === "kamera" ? "Теперь узнал: пустому кадру тоже научили на примерах." : "Теперь узнал: незнакомым фигурам тоже научили на примерах." }) });
      qosh("s6-yangi-tur");
      onAnswer(screen, { correct: true, picked: true, rejim: rj, sinovlar: natija, yangiTur: true, yangiSanoq: sanoq(yt.id) });
    } else setSabab({ ok: false, key: Date.now(), t: tr2({ uz: rj === "kamera" ? `Hali «${turNomi(r.top)}» deyapti — «Hech narsa»ga boshqa joydan ham surat qo'shing.` : `Hali «${turNomi(r.top)}» deyapti — «Boshqa»ga yana chizma qo'shing.`, ru: rj === "kamera" ? `Пока говорит «${turNomi(r.top)}» — добавьте в «Ничего» снимки и с другого места.` : `Пока говорит «${turNomi(r.top)}» — добавьте в «Другое» ещё рисунков.` }) });
  };
  const sana = async (onTayyor) => {
    for (const n of [3, 2, 1]) {
      setHisob(n);
      await kut(kamaytir() ? 300 : 900);
    }
    setHisob(null);
    setChaqnash(Date.now());
    const r = await lahzaTaxmin(6, 90);
    if (r) onTayyor(r);
    else setSabab({ ok: false, key: Date.now(), t: tr2({ uz: "Kamera kadrni bermadi — qaytadan urinib ko'ring.", ru: "Камера не дала кадр — попробуйте ещё раз." }) });
  };
  const tanla = (f) => {
    if (fikr || torttasi || hisob) return;
    setFikr(f);
    setSabab(null);
    setMuz(null);
    if (rj === "kamera") sana((r) => yakunla(r, kartalar[joriy], f));
    else setSabab({ ok: true, key: Date.now(), t: tr2({ uz: "Endi oynaga chizing — qalamni ko'targaningizda AI javob beradi.", ru: "Теперь рисуйте в окне — когда отпустите карандаш, ИИ ответит." }) });
  };
  const chizildi = (ch) => {
    const r = taxminQil(chizmaVek(ch));
    if (!r) return;
    if (qayta === "sina") {
      qaytaYakunla(r);
      return;
    }
    if (!fikr || torttasi) return;
    yakunla(r, kartalar[joriy], fikr);
  };
  const qoshBoshqa = () => {
    const ch = ctl.current ? ctl.current.chiziqlar() : [];
    const v = chizmaVek(ch);
    if (!v) {
      setSabab({ ok: false, key: Date.now(), t: tr2({ uz: "Avval shaklni chizing.", ru: "Сначала нарисуйте фигуру." }) });
      return;
    }
    misolQosh(yt.id, { ch, kichik: chizmaRasm(ch), vek: v });
    ctl.current.tozala();
  };
  const karta = kartalar[Math.min(joriy, 3)];
  const jadval = <table className="ai-jadval">
        <thead><tr><th>{tr2({ uz: "Sinov", ru: "Проверка" })}</th><th>{tr2({ uz: "Siz", ru: "Вы" })}</th><th>AI</th><th>{tr2({ uz: "Natija", ru: "Итог" })}</th></tr></thead>
        <tbody>{kartalar.map((k) => {
    const n = natija.find((x) => x.id === k.id);
    const mos = n && n.fikr === "taniydi" === n.tanidi;
    return <tr key={k.id} className={n ? n.tanidi ? "ok" : "err" : ""}><td>{tr2(k.nom)}</td><td>{n ? <>{n.fikr === "taniydi" ? tr2({ uz: "Taniydi", ru: "Узнает" }) : tr2({ uz: "Adashadi", ru: "Ошибётся" })}{mos ? " ✓" : ""}</> : "—"}</td><td>{n ? `${turNomi(n.tur)} ${n.foiz}%` : "—"}</td><td>{n ? n.tanidi ? tr2({ uz: "tanidi", ru: "узнал" }) : tr2({ uz: "adashdi", ru: "ошибся" }) : "—"}</td></tr>;
  })}</tbody>
      </table>;
  const harakat = <div className="q-col">
      {!torttasi ? <div className="ai-sinov-karta fade-step" key={karta.id}>
          <span className="q-yorliq">{tr2({ uz: "Sinov", ru: "Проверка" })} · {Math.min(natija.length + 1, 4)}/4</span>
          <div className="ai-sinov-tepa"><SinovSahna s={karta.sahna} /><div><b>{tr2(karta.nom)}</b><p>{tr2(karta.top)}</p></div></div>
          <span className="ai-savol-y">{tr2({ uz: "Sizningcha, AI taniydimi?", ru: "Как думаете, ИИ узнает?" })}</span>
          <div className="ai-ikki-tugma">
            <QChip holat={fikr === "taniydi" ? "on" : void 0} onClick={() => tanla("taniydi")} disabled={!!fikr || !organgan}>{tr2({ uz: "Taniydi", ru: "Узнает" })}</QChip>
            <QChip holat={fikr === "adashadi" ? "on" : void 0} onClick={() => tanla("adashadi")} disabled={!!fikr || !organgan}>{tr2({ uz: "Adashadi", ru: "Ошибётся" })}</QChip>
          </div>
          {!organgan && <p className="ai-ogoh-qator">{tr2({ uz: "Avval oldingi ekranda «O'rgatish»ni bosing.", ru: "Сначала нажмите «Обучить» на прошлом экране." })}</p>}
        </div> : <div className="ai-sinov-karta fade-step">
          <b className="ai-sinov-jami">{tr2({ uz: `4 sinovdan ${adashdiSoni} tasida AI adashdi.`, ru: `В ${adashdiSoni} из 4 проверок ИИ ошибся.` })}</b>
          <p>{rj === "kamera" ? tr2({ uz: `Bo'sh ramkada u baribir «${turNomi(natija[0] ? natija[0].tur : "tosh")}» dedi — «Hech narsa» degan turni bilmaydi.`, ru: `На пустую рамку он всё равно сказал «${turNomi(natija[0] ? natija[0].tur : "tosh")}» — вида «Ничего» он не знает.` }) : tr2({ uz: `Chiziqni u baribir «${turNomi(natija[0] ? natija[0].tur : "doira")}» dedi — «Boshqa» degan turni bilmaydi.`, ru: `Линию он всё равно назвал «${turNomi(natija[0] ? natija[0].tur : "doira")}» — вида «Другое» он не знает.` })}</p>
          <span className="ai-savol-y">{rj === "kamera" ? tr2({ uz: "Qo'lingizni ramkadan oling va faqat fonni ko'rsating: 10 ta surat.", ru: "Уберите руку из рамки и покажите только фон: 10 снимков." }) : tr2({ uz: "AI bilmagan shakllar uchun yangi tur. Unga 6 ta har xil chizma qo'shing: chiziq, kvadrat, harf.", ru: "Новый вид для фигур, которых ИИ не знает. Добавьте 6 разных рисунков: линия, квадрат, буква." })}</span>
          {qayta === "sina" && rj === "kamera" && <QTugma onClick={() => {
    setSabab(null);
    sana(qaytaYakunla);
  }} disabled={!!hisob}>{tr2({ uz: "Qo'lni olib, qayta sinash", ru: "Убрать руку и проверить снова" })}</QTugma>}
          {qayta === "sina" && rj === "chizish" && <p className="ai-savol-y">{tr2({ uz: "Endi yana kvadrat chizing.", ru: "Теперь снова нарисуйте квадрат." })}</p>}
        </div>}
      {rj === "chizish" && <ChizishOyna
    ctl={ctl}
    yangidanTozala={qayta !== "yig"}
    onKotarildi={qayta === "yig" ? void 0 : chizildi}
    pastda={qayta === "yig" ? <div className="ai-chiz-amal"><QTugma onClick={qoshBoshqa}>{tr2({ uz: "Qo'shish", ru: "Добавить" })}</QTugma></div> : null}
  />}
      {rj === "kamera" && jadval}
    </div>;
  const pufak = hisob ? tr2({ uz: "Ramkaga qarayapman…", ru: "Смотрю в рамку…" }) : qaytaNat && qayta !== "yig" ? <>{tr2({ uz: "Bu — ", ru: "Это — " })}<b>{turNomi(qaytaNat.top)}</b> ({qaytaNat.foiz[qaytaNat.top]}%)</> : natija.length ? <>{tr2({ uz: "Bu — ", ru: "Это — " })}<b>{turNomi(natija[natija.length - 1].tur)}</b> ({natija[natija.length - 1].foiz}%)</> : tr2({ uz: "Sinovni tanlang — keyin ko'rsating.", ru: "Выберите проверку — потом покажите." });
  const vizual = <div className="q-col">
      {rj === "kamera" && <KameraOyna ixcham chaqnash={chaqnash} yozish={yoz.tur ? `${turNomi(yoz.tur)} +1` : null} ustida={hisob ? <span className="ai-hisob" key={hisob}>{hisob}</span> : null} />}
      <AiPanel
    ixcham={rj === "kamera"}
    turlar={faolTurlar()}
    pufak={pufak}
    taxmin={rj === "kamera" && organgan && !hisob ? muz || jonli : null}
    yoz={qayta === "yig" && rj === "kamera" ? yoz : null}
    yozTurlar={[yt.id]}
    kerak={qayta === "yig" ? KERAK[rj] : null}
    sabab={sabab && <div key={sabab.key} className={"ai-oqibat fade-step " + (sabab.ok ? "ok" : "err") + (sabab.kadr ? " kadrli" : "")} role="status">{sabab.kadr && <figure className="ai-korgan"><img src={sabab.kadr} alt="" /><figcaption>{tr2({ uz: "AI ko'rgan", ru: "ИИ видел" })}</figcaption></figure>}<span>{sabab.t}</span></div>}
  />
      {rj !== "kamera" && jadval}
    </div>;
  const navLbl = bajarildi ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : torttasi ? tr2({ uz: "Yangi tur qo'shing", ru: "Добавьте новый вид" }) : tr2({ uz: `Sinovlarni o'tkazing (${natija.length}/4)`, ru: `Проведите проверки (${natija.length}/4)` });
  return <Stage eyebrow={tr2({ uz: "Sinash · AI'ni aldash", ru: "Проверка · обман ИИ" })} screen={screen} scrollSignal={natija.length + (qayta ? 5 : 0)} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!bajarildi} label={navLbl} onClick={onNext} /></>}>
      <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval={false}
    sarlavha={tr2({ uz: <>AI'ni aldab ko'ring: <span className="italic" style={{ color: T2.accent }}>u qachon adashadi?</span></>, ru: <>Обманите ИИ: <span className="italic" style={{ color: T2.accent }}>когда он ошибается?</span></> })}
    mentor={<Mentor>{rj === "kamera" ? tr2({ uz: "Har sinovdan oldin tanlang: AI taniydimi yoki adashadimi. Keyin 3 soniya ichida kameraga ko'rsating.", ru: "Перед каждой проверкой выберите: узнает ИИ или ошибётся. Потом за 3 секунды покажите камере." }) : tr2({ uz: "Har sinovdan oldin tanlang: AI taniydimi yoki adashadimi. Keyin oynaga chizing.", ru: "Перед каждой проверкой выберите: узнает ИИ или ошибётся. Потом нарисуйте в окне." })}</Mentor>}
    harakat={harakat}
    vizual={vizual}
    xulosa={bajarildi && tr2({ uz: "AI faqat o'zi bilgan turlardan tanlaydi. Yangi narsani tanishi uchun unga yangi tur va misollar kerak.", ru: "ИИ выбирает только из видов, которые знает. Чтобы узнать новое, ему нужен новый вид и примеры." })}
  />
    </Stage>;
};
var YUTADI = { tosh: "qaychi", qaychi: "qogoz", qogoz: "tosh" };
var YUTISH_GAP = { tosh: { uz: "tosh qaychini sindiradi", ru: "камень ломает ножницы" }, qaychi: { uz: "qaychi qog'ozni kesadi", ru: "ножницы режут бумагу" }, qogoz: { uz: "qog'oz toshni o'raydi", ru: "бумага заворачивает камень" } };
var tasodifiy = () => {
  const a = new Uint32Array(1);
  (window.crypto || window.msCrypto).getRandomValues(a);
  return ["tosh", "qaychi", "qogoz"][a[0] % 3];
};
var SANOQ_SOZ = [{ uz: "Tosh", ru: "Камень" }, { uz: "Qaychi", ru: "Ножницы" }, { uz: "Qog'oz", ru: "Бумага" }, { uz: "Bir, ikki, uch!", ru: "Раз, два, три!" }];
var Screen7 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const ai = useAi();
  const { rejim } = useContext2(AiCtx);
  const rj = rejim || "kamera";
  const qosh = useCoinQosh();
  const [hisob, setHisob] = useState6(() => storedAnswer ? { siz: storedAnswer.siz, komp: storedAnswer.komp } : { siz: 0, komp: 0 });
  const [aiXato, setAiXato] = useState6(storedAnswer?.aiXato || 0);
  const [raund, setRaund] = useState6(null);
  const [tarix, setTarix] = useState6([]);
  const [soz, setSoz] = useState6(null);
  const [chaqnash, setChaqnash] = useState6(0);
  const [bekor, setBekor] = useState6(false);
  const ctl = useRef6(null);
  const tugadi = hisob.siz >= 5 || hisob.komp >= 5;
  const saqlandi = !!storedAnswer;
  const organgan = ai.organgan;
  const band = soz !== null;
  const hal = (r, kadr) => {
    const sizTur = OYIN_TUR[r.top];
    const f = r.foiz[r.top];
    const ishonchsiz = rj === "kamera" && r.ishonch != null && r.ishonch < 0.67;
    if (!sizTur || f < 60 || ishonchsiz || r.top === "hech" || r.top === "boshqa") {
      setRaund({ qayta: true, kadr, matn: tr2({ uz: rj === "kamera" ? "Qo'lingizni oq ramka ichida aniq ko'rsating — ochko hech kimga yozilmadi." : "Shaklni aniqroq chizing — ochko hech kimga yozilmadi.", ru: rj === "kamera" ? "Чётко покажите руку в белой рамке — очко никому не засчитано." : "Нарисуйте фигуру чётче — очко никому не засчитано." }) });
      return;
    }
    const komp = tasodifiy();
    const natija = komp === sizTur ? "durang" : YUTADI[sizTur] === komp ? "siz" : "komp";
    const yangi = { siz: hisob.siz + (natija === "siz" ? 1 : 0), komp: hisob.komp + (natija === "komp" ? 1 : 0) };
    setRaund({ siz: sizTur, rasm: r.top, foiz: f, komp, natija, kadr });
    setBekor(false);
    setHisob(yangi);
    setTarix((t) => [...t, natija].slice(-9));
    if ((yangi.siz >= 5 || yangi.komp >= 5) && !saqlandi) {
      qosh("s7-oyin");
      onAnswer(screen, { correct: true, picked: true, siz: yangi.siz, komp: yangi.komp, aiXato });
    }
  };
  const boshla = async () => {
    if (band || tugadi) return;
    setRaund(null);
    setBekor(false);
    if (rj === "chizish") {
      const ch = ctl.current ? ctl.current.chiziqlar() : [];
      const r2 = taxminQil(chizmaVek(ch));
      if (!r2) {
        setRaund({ qayta: true, matn: tr2({ uz: "Avval shaklni chizing.", ru: "Сначала нарисуйте фигуру." }) });
        return;
      }
      hal(r2, chizmaRasm(ch, 96));
      ctl.current.tozala();
      return;
    }
    for (let i = 0; i < SANOQ_SOZ.length; i++) {
      setSoz(i);
      await kut(kamaytir() ? 260 : i < 3 ? 620 : 520);
    }
    setChaqnash(Date.now());
    const r = await lahzaTaxmin(6, 80);
    setSoz(null);
    if (!r) {
      setRaund({ qayta: true, matn: tr2({ uz: "Kamera kadrni bermadi — qaytadan urinib ko'ring.", ru: "Камера не дала кадр — попробуйте ещё раз." }) });
      return;
    }
    hal(r, r.kadr);
  };
  const xatoAyt = () => {
    if (!raund || raund.qayta || bekor) return;
    setHisob((h) => ({ siz: h.siz - (raund.natija === "siz" ? 1 : 0), komp: h.komp - (raund.natija === "komp" ? 1 : 0) }));
    setTarix((t) => t.slice(0, -1));
    setAiXato((x) => x + 1);
    setBekor(true);
  };
  const qaytaOyna = () => {
    setHisob({ siz: 0, komp: 0 });
    setRaund(null);
    setBekor(false);
    setTarix([]);
  };
  const Chiroqlar = ({ n }) => <span className="ai-chiroqlar">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i < n ? "on" : ""} />)}</span>;
  const banner = (() => {
    if (!raund) return null;
    if (raund.qayta) return { tur: "qayta", b: tr2({ uz: "Aniq ko'rinmadi", ru: "Не видно чётко" }), t: raund.matn };
    if (bekor) return { tur: "qayta", b: tr2({ uz: "Raund bekor qilindi", ru: "Раунд отменён" }), t: tr2({ uz: `AI xatosi kartangizga yoziladi: ${aiXato}.`, ru: `Ошибка ИИ записывается в вашу карточку: ${aiXato}.` }) };
    const sizN = turNomi(raund.siz), kN = turNomi(raund.komp);
    if (raund.natija === "durang") return { tur: "durang", b: tr2({ uz: "Durang", ru: "Ничья" }), t: tr2({ uz: `Ikkalangiz ham ${sizN.toLowerCase()} — ochko yo'q.`, ru: `У обоих «${sizN}» — очков нет.` }) };
    if (raund.natija === "siz") return { tur: "siz", b: tr2({ uz: "Raund sizniki!", ru: "Раунд ваш!" }), t: tr2({ uz: `${sizN} — ${kN}: ${tr2(YUTISH_GAP[raund.siz])}.`, ru: `${sizN} — ${kN}: ${tr2(YUTISH_GAP[raund.siz])}.` }) };
    return { tur: "komp", b: tr2({ uz: "Raund kompyuterniki", ru: "Раунд за компьютером" }), t: tr2({ uz: `${kN} — ${sizN}: ${tr2(YUTISH_GAP[raund.komp])}.`, ru: `${kN} — ${sizN}: ${tr2(YUTISH_GAP[raund.komp])}.` }) };
  })();
  const yutdi = hisob.siz >= 5;
  return <Stage eyebrow={tr2({ uz: "O'yin · o'z AI'ingiz bilan", ru: "Игра · со своим ИИ" })} screen={screen} scrollSignal={tugadi ? 1 : 0} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!tugadi && !saqlandi} label={tugadi || saqlandi ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : tr2({ uz: `O'yinni oxirigacha o'ynang (${hisob.siz}:${hisob.komp})`, ru: `Доиграйте до конца (${hisob.siz}:${hisob.komp})` })} onClick={onNext} /></>}>
      <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    keng
    harakatAvval
    sarlavha={tr2({ uz: <>AI'ingiz bilan <span className="italic" style={{ color: T2.accent }}>kompyuterga qarshi o'ynang</span></>, ru: <>Сыграйте со своим ИИ <span className="italic" style={{ color: T2.accent }}>против компьютера</span></> })}
    mentor={<Mentor>{rj === "kamera" ? tr2({ uz: "«Raundni boshlash»ni bosing: so'nggi so'zda qo'lingizni ramkaga keltiring. 5 ochkoga birinchi yetgan yutadi.", ru: "Нажмите «Начать раунд»: на последнем слове поднесите руку к рамке. Побеждает тот, кто первым наберёт 5 очков." }) : tr2({ uz: "Shaklni chizing va «Yurish»ni bosing — AI uni o'qiydi, kompyuter tasodifiy tanlaydi. 5 ochkoga birinchi yetgan yutadi.", ru: "Нарисуйте фигуру и нажмите «Ход» — ИИ её прочитает, компьютер выберет случайно. Побеждает тот, кто первым наберёт 5 очков." })}</Mentor>}
    harakat={<div className="ai-oyin-tepa">
          <div className="ai-tablo">
            <div className="ai-tablo-t"><span className="ai-tablo-n">{tr2({ uz: "SIZ", ru: "ВЫ" })}</span><b key={"s" + hisob.siz} className="ai-tablo-son">{hisob.siz}</b><Chiroqlar n={hisob.siz} /></div>
            <span className="ai-tablo-orta">:</span>
            <div className="ai-tablo-t ong"><Chiroqlar n={hisob.komp} /><b key={"k" + hisob.komp} className="ai-tablo-son">{hisob.komp}</b><span className="ai-tablo-n">{tr2({ uz: "KOMPYUTER", ru: "КОМПЬЮТЕР" })}</span></div>
          </div>
          {tarix.length > 0 && <ol className="ai-tarix" aria-label={tr2({ uz: "Raundlar", ru: "Раунды" })}>{tarix.map((t, i) => <li key={i} className={t}>{t === "siz" ? tr2({ uz: "S", ru: "В" }) : t === "komp" ? tr2({ uz: "K", ru: "К" }) : "="}</li>)}</ol>}
          {!tugadi && <div className="ai-oyin-amal">
            {raund && !raund.qayta && raund.natija !== "durang" && !bekor && <QTugma ikkinchi onClick={xatoAyt}>{tr2({ uz: "AI meni noto'g'ri o'qidi", ru: "ИИ неверно меня прочитал" })}</QTugma>}
            <QTugma onClick={boshla} disabled={band || !organgan || rj === "kamera" && ai.kamera !== "ishlayapti"}>{rj === "kamera" ? raund ? tr2({ uz: "Keyingi raund", ru: "Следующий раунд" }) : tr2({ uz: "Raundni boshlash", ru: "Начать раунд" }) : tr2({ uz: "Yurish", ru: "Ход" })}</QTugma>
          </div>}
        </div>}
    vizual={<div className="q-col">
          <div className={"ai-oyin" + (band ? " sanoqda" : "")}>
            <div className="ai-oyin-siz">
              <span className="ai-oyin-yorliq">{tr2({ uz: "Siz", ru: "Вы" })}</span>
              {rj === "kamera" ? <KameraOyna ixcham chaqnash={chaqnash} /> : <ChizishOyna ctl={ctl} ustida={null} />}
              {!organgan && <p className="ai-ogoh-qator">{tr2({ uz: "AI hali o'rgatilmagan — avval «O'rgatish va sinash» qismida «O'rgatish»ni bosing.", ru: "ИИ ещё не обучен — сначала нажмите «Обучить» в разделе «Обучение и проверка»." })}</p>}
            </div>
            <div className="ai-oyin-ong">
              <div className="ai-oyin-qarshi">
                <div className="ai-oyin-orta" aria-live="polite">
                  {band ? <span key={soz} className={"ai-sanoq-soz" + (soz === 3 ? " oxirgi" : "")}>{tr2(SANOQ_SOZ[soz])}</span> : <span className="ai-vs">VS</span>}
                </div>
                <div className={"ai-komp" + (raund && raund.komp ? " ochiq" : "") + (band ? " kutmoqda" : "")}>
                  <span className="ai-oyin-yorliq">{tr2({ uz: "Kompyuter", ru: "Компьютер" })}</span>
                  <div className="ai-komp-karta">{raund && raund.komp ? <QolBelgi tur={raund.komp} /> : <span className="ai-komp-q">?</span>}</div>
                  <b className="ai-komp-nomi">{raund && raund.komp ? turNomi(raund.komp) : " "}</b>
                </div>
              </div>
              {banner && !tugadi && <div key={raund && raund.kadr || banner.b} className={"ai-raund " + banner.tur} role="status">
                {raund && raund.kadr && <figure className="ai-raund-kadr"><img src={raund.kadr} alt="" /><figcaption>{tr2({ uz: "AI ko'rdi", ru: "ИИ видел" })}</figcaption></figure>}
                {raund && !raund.qayta && <span className="ai-raund-belgi"><QolBelgi tur={raund.siz} /><small>{turNomi(raund.rasm)} · {raund.foiz}%</small></span>}
                <div className="ai-raund-m"><b>{banner.b}</b><span>{banner.t}</span></div>
              </div>}
              {!banner && !tugadi && <p className="ai-qoida">{rj === "kamera" ? tr2({ uz: "Tosh qaychini sindiradi · qaychi qog'ozni kesadi · qog'oz toshni o'raydi.", ru: "Камень ломает ножницы · ножницы режут бумагу · бумага заворачивает камень." }) : tr2({ uz: "Doira — tosh · uchburchak — qaychi · yulduz — qog'oz", ru: "Круг — камень · треугольник — ножницы · звезда — бумага" })}</p>}
              {(tugadi || saqlandi) && <div className={"ai-oyin-yakun fade-step" + (tugadi && yutdi ? " yutdi" : "")}>
                <div className="ai-oyin-yakun-m">
                  <b>{tugadi ? yutdi ? tr2({ uz: `Siz yutdingiz — ${hisob.siz}:${hisob.komp}`, ru: `Вы победили — ${hisob.siz}:${hisob.komp}` }) : tr2({ uz: `Kompyuter yutdi — ${hisob.siz}:${hisob.komp}`, ru: `Компьютер победил — ${hisob.siz}:${hisob.komp}` }) : tr2({ uz: `O'yin natijasi saqlandi — ${storedAnswer.siz}:${storedAnswer.komp}`, ru: `Результат игры сохранён — ${storedAnswer.siz}:${storedAnswer.komp}` })}</b>
                  <span>{tr2({ uz: "Hisobingizni ustozga ayting: eng katta farq bilan yutgan 3 kishi «Sinf doskasi»ga yoziladi.", ru: "Скажите счёт преподавателю: 3 человека, победившие с самым большим отрывом, попадут на «Доску класса»." })}</span>
                </div>
                <div className="ai-oyin-yakun-t">
                  <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="oyin" />
                  <QTugma ikkinchi onClick={qaytaOyna}>{tr2({ uz: "Qayta o'ynash", ru: "Сыграть ещё" })}</QTugma>
                </div>
              </div>}
            </div>
          </div>
        </div>}
    xulosa={(tugadi || saqlandi) && tr2({ uz: "O'yinni siz o'rgatgan AI o'ynadi: u har raundda ishorangizni misollar bilan solishtirdi.", ru: "Играл ИИ, которого обучили вы: в каждом раунде он сравнивал ваш жест с примерами." })}
  />
    </Stage>;
};
var Screen8 = (props) => <QuestionScreen
  {...props}
  scope="module-mikro"
  eyebrow={tr2({ uz: "Mashq · 2-savol", ru: "Тренировка · вопрос 2" })}
  questionText={tr2({ uz: "Do'stingizning AI'i kitobni «Qog'oz» dedi. Sabab nima?", ru: "ИИ друга назвал книгу «Бумагой». Почему?" })}
  question={tr2({ uz: <><p className="eyebrow" style={{ color: T2.accent }}>To'g'ri javobni tanlang</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>Do'stingizning AI'i kitobni «Qog'oz» dedi. <span className="italic" style={{ color: T2.accent }}>Sabab nima?</span></h2>
      <div className="ai-savol-p" aria-hidden="true"><div className="ai-savol-kadr"><KitobBelgi /></div><ul>{[["qogoz", 70], ["tosh", 20], ["qaychi", 10]].map(([id, f], i) => <li key={id} className={i ? "" : "eng"}><span>{turNomi(id)}</span><i><b style={{ width: `${f}%` }} /></i><em>{f}%</em></li>)}</ul><small>{tr2({ uz: "Namuna", ru: "Образец" })}</small></div></div></>, ru: <><p className="eyebrow" style={{ color: T2.accent }}>Выберите правильный ответ</p><div className="ai-savol"><h2 className="title h-ask" style={{ marginTop: 8 }}>ИИ друга назвал книгу «Бумагой». <span className="italic" style={{ color: T2.accent }}>Почему?</span></h2>
      <div className="ai-savol-p" aria-hidden="true"><div className="ai-savol-kadr"><KitobBelgi /></div><ul>{[["qogoz", 70], ["tosh", 20], ["qaychi", 10]].map(([id, f], i) => <li key={id} className={i ? "" : "eng"}><span>{turNomi(id)}</span><i><b style={{ width: `${f}%` }} /></i><em>{f}%</em></li>)}</ul><small>{tr2({ uz: "Namuna", ru: "Образец" })}</small></div></div></> })}
  options={[
    { uz: "Kitob ham qog'ozdan yasalgani uchun", ru: "Потому что книга тоже из бумаги" },
    { uz: "Kitob kameraga yaqin turgani uchun", ru: "Потому что книга близко к камере" },
    { uz: "Kitob degan turni bilmagani uchun", ru: "Потому что не знает вида «книга»" },
    { uz: "Qog'oz misollari ko'p bo'lgani uchun", ru: "Потому что примеров бумаги много" }
  ]}
  correctIdx={2}
  explainCorrect={{ uz: "AI faqat o'zi bilgan 3 turdan tanlaydi — kitobga eng o'xshashi qog'oz chiqdi.", ru: "ИИ выбирает только из 3 знакомых видов — самой похожей на книгу оказалась бумага." }}
  explainWrong={{
    0: { uz: "AI material bilmaydi — u faqat suratni solishtiradi.", ru: "ИИ не знает материалов — он только сравнивает снимки." },
    1: { uz: "Masofa sabab emas — AI kitobni hech ko'rmagan.", ru: "Дело не в расстоянии — ИИ никогда не видел книгу." },
    3: { uz: "Misollar soni sabab emas — AI'ning turlariga qarang.", ru: "Дело не в числе примеров — посмотрите на виды ИИ." },
    default: { uz: "AI'ning turlariga qarang: kitob ular orasida bormi?", ru: "Посмотрите на виды ИИ: есть ли среди них книга?" }
  }}
/>;
var ScreenCoddyCamp = ({ screen, onNext, onPrev }) => {
  const { soni } = useContext2(CoinCtx);
  return <Stage eyebrow={tr2({ uz: "CoddyCamp", ru: "CoddyCamp" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive label={tr2({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
      <QNatija
    sarlavha={tr2({ uz: <>CoddyCamp: <span className="italic" style={{ color: T2.accent }}>ustoz, darslar, coin va tadbirlar</span></>, ru: <>CoddyCamp: <span className="italic" style={{ color: T2.accent }}>преподаватель, уроки, коины и мероприятия</span></> })}
    mentor={<Mentor>{tr2({ uz: "Ustoz o'zi haqida gapirib beradi — siz ham bitta savol bering. Coin do'konida bugungi vazifalaringiz soni ham chiqadi.", ru: "Преподаватель расскажет о себе — задайте и вы один вопрос. В магазине коинов видно и число сегодняшних заданий." })}</Mentor>}
    karta={<CoddyCampBlok til={__lang} toplam="hakaton" vazifalar={soni} />}
  />
    </Stage>;
};
var ILOVALAR = [
  { id: "kamera", nom: { uz: "Kamera", ru: "Камера" }, rang: "#2B2F3A", izoh: { uz: "surat oladi", ru: "снимает фото" } },
  { id: "yuz", nom: { uz: "Yuz bilan qulf", ru: "Вход по лицу" }, rang: "#1F9D57", izoh: { uz: "telefonni ochadi", ru: "разблокирует телефон" } },
  { id: "tarjimon", nom: { uz: "Tarjimon", ru: "Переводчик" }, rang: "#3E7BFA", izoh: { uz: "tillar bilan ishlaydi", ru: "работает с языками" } },
  { id: "video", nom: { uz: "Video", ru: "Видео" }, rang: "#E5352B", izoh: { uz: "video ko'rsatadi", ru: "показывает видео" } },
  { id: "pochta", nom: { uz: "Pochta", ru: "Почта" }, rang: "#F0A020", izoh: { uz: "xatlar bilan ishlaydi", ru: "работает с письмами" } },
  { id: "klaviatura", nom: { uz: "Klaviatura", ru: "Клавиатура" }, rang: "#6C5CE7", izoh: { uz: "yozishga yordam beradi", ru: "помогает печатать" } }
];
var ISHLAR = [
  { ilova: "yuz", ai: { uz: "AI yuzni tanidi — telefon ochildi", ru: "ИИ узнал лицо — телефон разблокирован" }, ish: { uz: "Yuzingizga qarab telefonni ochadi", ru: "Разблокирует телефон по вашему лицу" }, gap: { uz: "Sozlashda telefon yuzingizni ko'p marta ko'rib oladi. Keyin har safar yangi kadrni o'sha misollar bilan solishtiradi.", ru: "При настройке телефон много раз смотрит на ваше лицо. Потом каждый новый кадр сравнивает с этими примерами." } },
  { ilova: "pochta", ai: { uz: "AI aldov xatni Spam papkasiga oldi", ru: "ИИ отправил письмо-обман в «Спам»" }, ish: { uz: "Aldov xatlarni alohida papkaga ajratadi", ru: "Отправляет письма-обманы в отдельную папку" }, gap: { uz: "Pochta ham xat so'zlariga qarab spamni ajratadi. Siz 8 ta xabar bilan qilgan ishni u juda ko'p xat bilan qiladi.", ru: "Почта тоже отделяет спам по словам письма. То, что вы сделали с 8 сообщениями, она делает с огромным числом писем." } },
  { ilova: "klaviatura", ai: { uz: "AI keyingi so'zni taklif qildi", ru: "ИИ подсказал следующее слово" }, ish: { uz: "Yozayotganingizda keyingi so'zni taklif qiladi", ru: "Подсказывает следующее слово, пока вы печатаете" }, gap: { uz: "Klaviatura ko'p yozilgan gaplardan keyingi so'zni taxmin qiladi. Siz ko'p yozadigan so'zlarni ham eslab qoladi.", ru: "Клавиатура угадывает следующее слово по множеству написанных фраз. Она запоминает и слова, которые вы пишете часто." } },
  { ilova: "tarjimon", ai: { uz: "AI yozuvni tanib, o'girdi", ru: "ИИ узнал надпись и перевёл" }, ish: { uz: "Kameradagi yozuvni boshqa tilga o'giradi", ru: "Переводит надпись в камере на другой язык" }, gap: { uz: "Tarjimon avval suratdagi harflarni taniydi. Keyin matnni boshqa tilga o'giradi.", ru: "Переводчик сначала узнаёт буквы на снимке. Потом переводит текст на другой язык." } },
  { ilova: "kamera", ai: { uz: "AI odamni topdi — fonni xiralashtirdi", ru: "ИИ нашёл человека — размыл фон" }, ish: { uz: "Suratda fonni xiralashtiradi", ru: "Размывает фон на фото" }, gap: { uz: "Kamera suratdagi asosiy narsani topib, fondan ajratadi. Keyin faqat fonni xiralashtiradi.", ru: "Камера находит на фото главное и отделяет его от фона. Потом размывает только фон." } },
  { ilova: "video", ai: { uz: "AI siz ko'rgan mavzu bo'yicha tanladi", ru: "ИИ подобрал по теме, которую вы смотрели" }, ish: { uz: "Ko'rgan videolaringizga qarab keyingisini tanlaydi", ru: "Выбирает следующее видео по тем, что вы смотрели" }, gap: { uz: "Video ilovasi siz ko'rgan videolarga qarab keyingisini tanlaydi. Ko'p ko'rgan mavzuingizdagi videolar oldinga chiqadi.", ru: "Видеоприложение выбирает следующее видео по тем, что вы смотрели. Видео на ваши частые темы выходят вперёд." } }
];
var IlovaIkon = ({ id }) => <svg viewBox="0 0 32 32" aria-hidden="true" className="ai-ilova-svg">
    {id === "kamera" && <><rect x="4" y="9" width="24" height="17" rx="4" fill="none" stroke="#fff" strokeWidth="2.2" /><path d="M11 9l2-3h6l2 3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><circle cx="16" cy="17.5" r="5" fill="none" stroke="#fff" strokeWidth="2.2" /></>}
    {id === "yuz" && <><path d="M5 11V7a2 2 0 012-2h4M21 5h4a2 2 0 012 2v4M27 21v4a2 2 0 01-2 2h-4M11 27H7a2 2 0 01-2-2v-4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /><circle cx="12.5" cy="13" r="1.4" fill="#fff" /><circle cx="19.5" cy="13" r="1.4" fill="#fff" /><path d="M16 13v4h-1.5M12 20.5c2.2 2 5.8 2 8 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>}
    {id === "tarjimon" && <><path d="M4 7h13v11H10l-4 3v-3H4z" fill="#fff" /><path d="M8 15l2.5-6 2.5 6M9 13h3" fill="none" stroke="#3E7BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 13h13v11h-2v3l-4-3h-7z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" /><path d="M18.5 17h6M21.5 16v1.5c0 2-1.4 3.8-3 4.5M20 19.5c1 1.3 2.6 2.2 4.5 2.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" /></>}
    {id === "video" && <><rect x="4" y="7" width="24" height="18" rx="5" fill="#fff" /><path d="M13.5 11.5v9l7.5-4.5z" fill="#E5352B" /></>}
    {id === "pochta" && <><rect x="4" y="8" width="24" height="17" rx="3" fill="#fff" /><path d="M5 10l11 8 11-8" fill="none" stroke="#F0A020" strokeWidth="2.2" strokeLinejoin="round" /></>}
    {id === "klaviatura" && <><rect x="3" y="9" width="26" height="15" rx="3" fill="#fff" /><g fill="#6C5CE7"><rect x="6" y="12" width="3" height="3" rx="0.8" /><rect x="11" y="12" width="3" height="3" rx="0.8" /><rect x="16" y="12" width="3" height="3" rx="0.8" /><rect x="21" y="12" width="3" height="3" rx="0.8" /><rect x="9" y="18" width="14" height="3" rx="1" /></g></>}
  </svg>;
var IlovaSahna = ({ id }) => {
  if (id === "yuz") return <div className="ai-is qulf rasmli"><b className="ai-is-soat">9:41</b>
      <div className="ai-is-foto yuz"><img src={RASM.hakaton[1]} alt="" /><span className="ai-is-skan" aria-hidden="true"><i /></span></div>
      <span className="ai-is-ochildi"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor" /><path d="M8 11V8a4 4 0 017.6-1.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>{tr2({ uz: "Ochildi", ru: "Разблокирован" })}</span></div>;
  if (id === "pochta") return <div className="ai-is pochta"><div className="ai-is-bosh">{tr2({ uz: "Pochta", ru: "Почта" })}</div>
      <div className="ai-is-papka"><span className="on">{tr2({ uz: "Kiruvchi", ru: "Входящие" })}</span><span>{tr2({ uz: "Spam", ru: "Спам" })}</span></div>
      <ul className="ai-is-xatlar">
        <li><b>{tr2({ uz: "Maktab", ru: "Школа" })}</b><span>{tr2({ uz: "Chorak baholari tayyor", ru: "Четвертные оценки готовы" })}</span></li>
        <li className="ketadi"><b>{tr2({ uz: "Noma'lum", ru: "Неизвестный" })}</b><span>{tr2({ uz: "Siz telefon yutdingiz! Linkni…", ru: "Вы выиграли телефон! Ссылка…" })}</span></li>
        <li><b>{tr2({ uz: "Futbol to'garagi", ru: "Футбольная секция" })}</b><span>{tr2({ uz: "Shanba kuni mashg'ulot", ru: "Тренировка в субботу" })}</span></li>
      </ul></div>;
  if (id === "klaviatura") return <div className="ai-is klav"><div className="ai-is-chat"><span className="ai-is-p chap">{tr2({ uz: "Ertaga nima bor?", ru: "Что завтра?" })}</span></div>
      <div className="ai-is-input">{tr2({ uz: "Ertaga maktabda", ru: "Завтра в школе" })}<i /></div>
      <div className="ai-is-taklif"><span>{tr2({ uz: "ko'rishamiz", ru: "увидимся" })}</span><b>{tr2({ uz: "nazorat", ru: "контрольная" })}</b><span>{tr2({ uz: "futbol", ru: "футбол" })}</span></div>
      <div className="ai-is-tugmalar">{["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((q) => <div key={q}>{q.split("").map((h) => <i key={h}>{h}</i>)}</div>)}</div></div>;
  if (id === "tarjimon") return <div className="ai-is tarj"><div className="ai-is-devor"><div className="ai-is-belgi"><span className="asl">EXIT</span><span className="tarjima">CHIQISH</span></div></div>
      <div className="ai-is-til"><span>{tr2({ uz: "Ingliz tili", ru: "Английский" })}</span><i>→</i><span>{tr2({ uz: "O'zbek tili", ru: "Русский" })}</span></div></div>;
  if (id === "kamera") return <div className="ai-is kam rasmli"><span className="ai-is-portret">{tr2({ uz: "Portret", ru: "Портрет" })}</span>
      <div className="ai-is-foto portret"><img className="fon" src={RASM.hakaton[3]} alt="" /><img className="asosiy" src={RASM.hakaton[3]} alt="" /><span className="ai-is-ramka" aria-hidden="true" /></div>
      <span className="ai-is-tugma" /></div>;
  return <div className="ai-is vid"><div className="ai-is-bosh">{tr2({ uz: "Siz uchun", ru: "Для вас" })}</div>
      <span className="ai-is-mavzu">{tr2({ uz: "Siz ko'rgan: dasturlash, hakaton", ru: "Вы смотрели: программирование, хакатон" })}</span>
      {[[RASM.hakaton[0], { uz: "Kids Hackathon: 100 dan ortiq o'quvchi", ru: "Kids Hackathon: больше 100 учеников" }], [RASM.bitiruv[3], { uz: "Bitiruv kechasi: sertifikatlar", ru: "Выпускной вечер: сертификаты" }], [RASM.tadbir[1], { uz: "VR ko'zoynak bilan birinchi marta", ru: "Впервые в VR-очках" }]].map(([r, t], i) => <div key={i} className="ai-is-vk"><span className="ai-is-muqova"><img src={r} alt="" /><b /></span><span>{tr2(t)}</span></div>)}
    </div>;
};
var Screen10 = ({ screen, storedAnswer, onAnswer, onNext, onPrev }) => {
  const qosh = useCoinQosh();
  const [n, setN] = useState6(storedAnswer ? ISHLAR.length : 0);
  const [ochiq, setOchiq] = useState6(null);
  const [qator, setQator] = useState6(null);
  const [chayqal, setChayqal] = useState6(null);
  const [maosh, setMaosh] = useState6(storedAnswer?.maosh ?? null);
  const tugadi = n >= ISHLAR.length;
  const ish = !tugadi ? ISHLAR[n] : null;
  const bos = (il) => {
    if (tugadi || ochiq) return;
    if (il.id === ish.ilova) {
      setOchiq(il.id);
      setQator({ ok: true, key: Date.now(), t: `✓ ${tr2(il.nom)}: ${tr2(ish.gap)}` });
    } else {
      setChayqal(il.id + Date.now());
      setQator({ ok: false, key: Date.now(), t: tr2({ uz: `«${tr2(il.nom)}» — ${tr2(il.izoh)}. Bu boshqa ish — yana tanlang.`, ru: `«${tr2(il.nom)}» — ${tr2(il.izoh)}. Это другое — выберите ещё раз.` }) });
    }
  };
  const keyingiIsh = () => {
    setOchiq(null);
    setQator(null);
    const k = n + 1;
    setN(k);
    if (k >= ISHLAR.length) {
      qosh("s10-ilovalar");
      onAnswer(screen, { correct: true, picked: true });
    }
  };
  const topilgan = ISHLAR.slice(0, n + (ochiq ? 1 : 0)).map((x) => x.ilova);
  return <Stage eyebrow={tr2({ uz: "IT olami · AI telefonda", ru: "IT-мир · ИИ в телефоне" })} screen={screen} scrollSignal={n + (maosh ? 9 : 0)} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!tugadi} label={tugadi ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : tr2({ uz: `Ilovalarni toping (${n}/${ISHLAR.length})`, ru: `Найдите приложения (${n}/${ISHLAR.length})` })} onClick={onNext} /></>}>
      <QTushuncha
    zoom={Zoomable}
    tugadi={false}
    vizualAvval={false}
    sarlavha={tr2({ uz: <>Telefoningizda AI <span className="italic" style={{ color: T2.accent }}>qayerda ishlaydi?</span></>, ru: <>Где в вашем телефоне <span className="italic" style={{ color: T2.accent }}>работает ИИ?</span></> })}
    mentor={<Mentor>{tr2({ uz: "AI siz har kuni ochadigan ilovalarda ham bor. Har ishni qiladigan ilovani toping — u telefonda ochiladi.", ru: "ИИ есть и в приложениях, которые вы открываете каждый день. Найдите приложение для каждой задачи — оно откроется на телефоне." })}</Mentor>}
    harakat={<div className="q-col">
          {!tugadi ? <div className="ai-ish-karta fade-step" key={n}>
              <span className="q-yorliq">{tr2({ uz: "Ish", ru: "Задача" })} · {n + 1}/{ISHLAR.length}</span>
              <b className="ai-ish-matn">{tr2(ish.ish)}</b>
              <span className="ai-savol-y">{tr2({ uz: "Bu ishni qaysi ilovada AI qiladi?", ru: "В каком приложении это делает ИИ?" })}</span>
            </div> : <div className="ai-ish-karta fade-step"><b className="ai-ish-matn">{tr2({ uz: "Bu ilovalardagi AI ham misollardan o'rgangan — xuddi siz bugun o'rgatgandek.", ru: "ИИ в этих приложениях тоже учился на примерах — как вы сегодня обучали своего." })}</b></div>}
          <ol className="ai-topilgan" aria-label={tr2({ uz: "Topilgan ilovalar", ru: "Найденные приложения" })}>{ISHLAR.map((x, i) => {
      const il = ILOVALAR.find((y) => y.id === x.ilova);
      const bor = topilgan.includes(x.ilova);
      return <li key={i} className={bor ? "bor" : ""} title={bor ? tr2(il.nom) : void 0}>{bor ? <span className="ai-ilova-i" style={{ background: il.rang }}><IlovaIkon id={il.id} /></span> : <span className="ai-topilgan-bosh">{i + 1}</span>}</li>;
    })}</ol>
          {qator && <div key={qator.key} className={"ai-oqibat fade-step " + (qator.ok ? "ok" : "err")} role="status"><span>{qator.t}</span></div>}
          {ochiq && !tugadi && <QTugma onClick={keyingiIsh}>{n + 1 >= ISHLAR.length ? tr2({ uz: "Tayyor →", ru: "Готово →" }) : tr2({ uz: "Keyingi ish →", ru: "Следующая задача →" })}</QTugma>}
          {tugadi && <div className="ai-maosh fade-up">
            <p className="ai-maosh-kirish">{tr2({ uz: "AI'li ilovalarni dasturchilar yasaydi. Ular qancha topadi?", ru: "Приложения с ИИ делают разработчики. Сколько они зарабатывают?" })}</p>
            <MaoshTaxmin til={__lang} taxmin={maosh} onTugadi={(r) => {
      setMaosh(r && r.taxmin != null ? r.taxmin : 1);
      qosh("s10-maosh");
      onAnswer(screen, { correct: true, picked: true, maosh: r && r.taxmin != null ? r.taxmin : null });
    }} />
          </div>}
        </div>}
    vizual={<div className="ai-tel-joy">
          <Telefon oq className="ai-tel-uy">
            {ochiq ? <div className="ai-ilova-ochiq" key={ochiq}><IlovaSahna id={ochiq} /><span className="ai-is-ai" role="status"><i aria-hidden="true" />{tr2(ISHLAR[n].ai)}</span></div> : <div className="ai-uy">
                <div className="ai-uy-tor">{ILOVALAR.map((il) => <button type="button" key={il.id} className={"ai-ilova" + (chayqal && chayqal.startsWith(il.id) ? " chayqal" : "")} onClick={() => bos(il)} disabled={tugadi}>
                    <span className="ai-ilova-i" style={{ background: il.rang }}><IlovaIkon id={il.id} /></span><span className="ai-ilova-n">{tr2(il.nom)}</span>
                  </button>)}</div>
                <span className="ai-uy-chiziq" aria-hidden="true" />
              </div>}
          </Telefon>
          <p className="ai-namuna-izoh">{tr2({ uz: "Ilova ichidagi sahnalar — namuna.", ru: "Экраны приложений — образец." })}</p>
        </div>}
    xulosa={tugadi && tr2({ uz: "Telefoningizdagi ko'p ilovada AI bor: u misollardan o'rganib, yuz, xat, so'z va suratni taniydi.", ru: "Во многих приложениях вашего телефона есть ИИ: он учится на примерах и узнаёт лица, письма, слова и фото." })}
  />
    </Stage>;
};
var ScreenKursYoli = ({ screen, onNext, onPrev }) => <Stage eyebrow={tr2({ uz: "CoddyCamp · kurs yo'li", ru: "CoddyCamp · путь курса" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive label={tr2({ uz: "Davom etish", ru: "Продолжить" })} onClick={onNext} /></>}>
    <QNatija
  sarlavha={tr2({ uz: <>Kursda nimalarni <span className="italic" style={{ color: T2.accent }}>o'zingiz yasaysiz?</span></>, ru: <>Что вы будете <span className="italic" style={{ color: T2.accent }}>создавать на курсе?</span></> })}
  mentor={<Mentor>{tr2({ uz: "Ustoz yo'lni ko'rsatadi. AI bilan ishlash birinchi bekatdan — Foundation'dan boshlanadi.", ru: "Преподаватель покажет путь. Работа с ИИ начинается с первой остановки — Foundation." })}</Mentor>}
  karta={<KursYoli til={__lang} faol="foundation" />}
/>
  </Stage>;
var bugunSana = () => {
  const d = /* @__PURE__ */ new Date();
  return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`;
};
var kartaNamuna = (rj) => rj === "chizish" ? { rejim: "chizish", nom: "", turlar: [["doira", 8], ["uchburchak", 7], ["yulduz", 9], ["boshqa", 6]], qiyin: { tur: "yulduz", urinish: 3 }, aldash: [2, 4], oyin: [5, 3], aiXato: 0, sana: bugunSana() } : { rejim: "kamera", nom: "", turlar: [["tosh", 24], ["qaychi", 31], ["qogoz", 22], ["hech", 20]], qiyin: { tur: "qogoz", soniya: 12 }, aldash: [2, 4], oyin: [5, 3], aiXato: 0, sana: bugunSana() };
function kartaMalumot(answers, rj, nom) {
  const a3 = answers[3] || {}, a4 = answers[4] || {}, a6 = answers[6] || {}, a7 = answers[7] || {};
  const tur = TURLAR[rj].map((t) => [t.id, sanoq(t.id) || a3.sanoq && a3.sanoq[t.id] || 0]);
  const yt = YANGI_TUR[rj];
  const yn = sanoq(yt.id) || a6.yangiSanoq || 0;
  if (yn) tur.push([yt.id, yn]);
  const jami = tur.reduce((s, x) => s + x[1], 0);
  if (!jami) return null;
  let qiyin = null;
  const tn = a4.tanildi || {};
  Object.entries(tn).forEach(([id, v]) => {
    const q = v.soniya != null ? v.soniya : v.urinish;
    if (q != null && (!qiyin || q > (qiyin.soniya != null ? qiyin.soniya : qiyin.urinish))) qiyin = v.soniya != null ? { tur: id, soniya: v.soniya } : { tur: id, urinish: v.urinish };
  });
  const sinov = a6.sinovlar || [];
  return {
    rejim: rj,
    nom: nom || "",
    turlar: tur,
    qiyin,
    aldash: sinov.length ? [sinov.filter((s) => !s.tanidi).length, sinov.length] : null,
    oyin: a7.siz != null ? [a7.siz, a7.komp] : null,
    aiXato: a7.aiXato || 0,
    sana: bugunSana()
  };
}
var kartaJami = (d) => d.turlar.reduce((s, x) => s + x[1], 0);
var qiyinMatn = (d) => !d.qiyin ? null : d.qiyin.soniya != null ? tr2({ uz: `Eng qiyin ishora: ${turNomi(d.qiyin.tur)} — AI uni ${d.qiyin.soniya} soniyada tanidi`, ru: `Самый трудный жест: ${turNomi(d.qiyin.tur)} — ИИ узнал его за ${d.qiyin.soniya} с` }) : tr2({ uz: `Eng qiyin shakl: ${turNomi(d.qiyin.tur)} — ${d.qiyin.urinish} urinishda tanidi`, ru: `Самая трудная фигура: ${turNomi(d.qiyin.tur)} — узнал с попытки ${d.qiyin.urinish}` });
var AiKarta = React5.forwardRef(function AiKarta2({ d, namuna }, ref) {
  const b = d.rejim === "chizish" ? tr2({ uz: "chizma", ru: "рисунков" }) : tr2({ uz: "surat", ru: "снимков" });
  return <div ref={ref} className={"ai-karta" + (namuna ? " namuna" : "")}>
      {namuna && <span className="ai-karta-namuna">{tr2({ uz: "Namuna", ru: "Образец" })}</span>}
      <div className="ai-karta-bosh"><span className="ai-karta-ai"><AiBelgi /></span><div><b>{tr2({ uz: "Mening AI'im", ru: "Мой ИИ" })}</b>{d.nom ? <span className="ai-karta-nom">{d.nom}</span> : null}</div></div>
      <span className="ai-karta-y">{tr2({ uz: "Biladigan turlari", ru: "Какие виды знает" })}</span>
      <div className="ai-karta-turlar">{d.turlar.map(([id, n]) => <div key={id} className="ai-karta-tur" data-tur={id}><span className="ai-karta-b"><QolBelgi tur={id} /></span><b>{turNomi(id)}</b><small>{nBirlik(n, d.rejim)}</small></div>)}</div>
      <ul className="ai-karta-q">
        <li>{tr2({ uz: `Jami: ${kartaJami(d)} ta ${b}`, ru: `Всего: ${nBirlik(kartaJami(d), d.rejim)}` })}</li>
        {d.qiyin && <li>{qiyinMatn(d)}</li>}
        {d.aldash && <li>{tr2({ uz: `Aldash sinovi: ${d.aldash[1]} tadan ${d.aldash[0]} tasida adashdi`, ru: `Проверка обманом: ошибся в ${d.aldash[0]} из ${d.aldash[1]}` })}</li>}
        {d.oyin && <li>{tr2({ uz: `Kompyuterga qarshi: ${d.oyin[0]}:${d.oyin[1]}`, ru: `Против компьютера: ${d.oyin[0]}:${d.oyin[1]}` })}{d.aiXato ? tr2({ uz: ` · AI xatosi: ${d.aiXato}`, ru: ` · ошибок ИИ: ${d.aiXato}` }) : ""}</li>}
        <li>{tr2({ uz: `Sana: ${d.sana}`, ru: `Дата: ${d.sana}` })}</li>
      </ul>
      <div className="ai-karta-pas"><b>CoddyCamp</b><span>{tr2({ uz: "Sinov darsi · AI'ni o'zim o'rgataman", ru: "Пробный урок · Я сам обучаю ИИ" })}</span></div>
    </div>;
});
async function kartaPng(d, kartaEl) {
  const W = 1080, H = 1350;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
  } catch (_) {
  }
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, OLAM.kartaFon2);
  gr.addColorStop(1, OLAM.kartaFon);
  const yumaloq = (x, y, w, h, r) => {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  g.fillStyle = gr;
  yumaloq(0, 0, W, H, 64);
  g.fill();
  g.strokeStyle = OLAM.kartaChet;
  g.lineWidth = 10;
  yumaloq(22, 22, W - 44, H - 44, 48);
  g.stroke();
  const shrift = (o, w) => `${w || 700} ${o}px Manrope, system-ui, sans-serif`;
  g.fillStyle = "#FFFFFF";
  g.font = shrift(78, 800);
  g.fillText(tr2({ uz: "Mening AI'im", ru: "Мой ИИ" }), 96, 190);
  if (d.nom) {
    g.fillStyle = OLAM.kartaChet;
    g.font = shrift(52, 700);
    g.fillText(d.nom, 96, 262, W - 192);
  }
  g.fillStyle = "rgba(255,255,255,0.65)";
  g.font = shrift(30, 800);
  g.fillText(tr2({ uz: "BILADIGAN TURLARI", ru: "КАКИЕ ВИДЫ ЗНАЕТ" }), 96, 350);
  const svglar = kartaEl ? [...kartaEl.querySelectorAll(".ai-karta-tur svg")] : [];
  const rasmOl = (svg) => new Promise((ok) => {
    const s = new XMLSerializer().serializeToString(svg).replace("<svg", '<svg width="128" height="128"');
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => ok(null);
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  });
  const rasmlar = await Promise.all(svglar.map(rasmOl));
  const b = d.rejim === "chizish" ? tr2({ uz: "chizma", ru: "рисунков" }) : tr2({ uz: "surat", ru: "снимков" });
  const kw = (W - 192 - 3 * 24) / 4;
  d.turlar.forEach(([id, n], i) => {
    const x = 96 + i * (kw + 24), y = 380;
    g.fillStyle = "rgba(255,255,255,0.1)";
    yumaloq(x, y, kw, 300, 28);
    g.fill();
    g.fillStyle = "#FFFFFF";
    yumaloq(x + (kw - 150) / 2, y + 24, 150, 150, 75);
    g.fill();
    if (rasmlar[i]) g.drawImage(rasmlar[i], x + (kw - 120) / 2, y + 39, 120, 120);
    g.fillStyle = "#FFFFFF";
    g.font = shrift(36, 800);
    g.textAlign = "center";
    g.fillText(turNomi(id), x + kw / 2, y + 222, kw - 16);
    g.fillStyle = "rgba(255,255,255,0.7)";
    g.font = shrift(28, 600);
    g.fillText(nBirlik(n, d.rejim), x + kw / 2, y + 266);
    g.textAlign = "left";
  });
  const qatorlar = [tr2({ uz: `Jami: ${kartaJami(d)} ta ${b}`, ru: `Всего: ${nBirlik(kartaJami(d), d.rejim)}` })];
  if (d.qiyin) qatorlar.push(qiyinMatn(d));
  if (d.aldash) qatorlar.push(tr2({ uz: `Aldash sinovi: ${d.aldash[1]} tadan ${d.aldash[0]} tasida adashdi`, ru: `Проверка обманом: ошибся в ${d.aldash[0]} из ${d.aldash[1]}` }));
  if (d.oyin) qatorlar.push(tr2({ uz: `Kompyuterga qarshi: ${d.oyin[0]}:${d.oyin[1]}`, ru: `Против компьютера: ${d.oyin[0]}:${d.oyin[1]}` }) + (d.aiXato ? tr2({ uz: ` · AI xatosi: ${d.aiXato}`, ru: ` · ошибок ИИ: ${d.aiXato}` }) : ""));
  qatorlar.push(tr2({ uz: `Sana: ${d.sana}`, ru: `Дата: ${d.sana}` }));
  g.font = shrift(38, 600);
  qatorlar.forEach((q, i) => {
    const y = 790 + i * 82;
    g.fillStyle = OLAM.kartaChet;
    g.beginPath();
    g.arc(112, y - 13, 9, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#FFFFFF";
    g.fillText(q, 140, y, W - 236);
  });
  g.fillStyle = "rgba(255,255,255,0.18)";
  g.fillRect(96, H - 190, W - 192, 2);
  g.fillStyle = "#FFFFFF";
  g.font = shrift(44, 800);
  g.fillText("CoddyCamp", 96, H - 110);
  g.fillStyle = "rgba(255,255,255,0.7)";
  g.font = shrift(28, 600);
  g.fillText(tr2({ uz: "Sinov darsi · AI'ni o'zim o'rgataman", ru: "Пробный урок · Я сам обучаю ИИ" }), 96, H - 66);
  return new Promise((ok) => c.toBlob(ok, "image/png"));
}
var kartaLink = (d) => ({ v: 1, l: __lang === "ru" ? "ru" : void 0, r: d.rejim === "chizish" ? "c" : "k", n: d.nom || void 0, t: d.turlar, q: d.qiyin ? [d.qiyin.tur, d.qiyin.soniya != null ? d.qiyin.soniya : d.qiyin.urinish, d.qiyin.soniya != null ? "s" : "u"] : void 0, a: d.aldash || void 0, o: d.oyin || void 0, x: d.aiXato || void 0, d: d.sana });
var ScreenKarta = ({ screen, storedAnswer, answers, onAnswer, onNext, onPrev }) => {
  const { rejim } = useContext2(AiCtx);
  const rj = rejim || "kamera";
  const qosh = useCoinQosh();
  const [nom, setNom] = useState6(storedAnswer?.nom || "");
  const [holat, setHolat] = useState6(storedAnswer?.saqlandi ? "saqlandi" : null);
  const [chaqnash, setChaqnash] = useState6(0);
  const kref = useRef6(null);
  const toza = nom.replace(/["<>\n\r]/g, "").slice(0, 20);
  const d = kartaMalumot(answers, rj, toza.trim());
  const namuna = !d;
  const k = d || kartaNamuna(rj);
  const link = d ? havolaYasa("ai.html", kartaLink(d)) : null;
  const saqla = async () => {
    if (!d || holat === "saqlanmoqda") return;
    setHolat("saqlanmoqda");
    setChaqnash(Date.now());
    try {
      const blob = await kartaPng(d, kref.current);
      if (!blob) throw new Error("png");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mening-ai.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4e3);
      setHolat("saqlandi");
      qosh("s13-karta");
      onAnswer(screen, { correct: true, picked: true, nom: toza.trim(), saqlandi: true });
    } catch (_) {
      setHolat("xato");
    }
  };
  return <Stage eyebrow={tr2({ uz: "Uyga natija", ru: "Результат домой" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><NavNext optionalLive disabled={!namuna && holat !== "saqlandi"} label={namuna || holat === "saqlandi" ? tr2({ uz: "Davom etish", ru: "Продолжить" }) : tr2({ uz: "Kartani saqlang", ru: "Сохраните карточку" })} onClick={onNext} /></>}>
      <QNatija
    sarlavha={tr2({ uz: <>AI'ingiz kartasini <span className="italic" style={{ color: T2.accent }}>rasm qilib saqlang</span></>, ru: <>Сохраните карточку ИИ <span className="italic" style={{ color: T2.accent }}>картинкой</span></> })}
    mentor={<Mentor>{tr2({ uz: "Kartada bugun AI'ingizga nima o'rgatganingiz yozilgan. Saqlang va ota-onangizga ko'rsating.", ru: "На карточке записано, чему вы сегодня научили ИИ. Сохраните и покажите родителям." })}</Mentor>}
    karta={<div className="ai-karta-ekran">
          <div className="ai-karta-joy">
            <div className={"ai-karta-o" + (chaqnash ? " chaqnadi" : "")} key={chaqnash}><AiKarta ref={kref} d={k} namuna={namuna} /></div>
            {namuna && <p className="ai-namuna-izoh">{tr2({ uz: "Bu — namuna. AI'ni o'rgatsangiz, shu yerda o'z kartangiz chiqadi.", ru: "Это — образец. Обучите ИИ — здесь появится ваша карточка." })}</p>}
          </div>
          {!namuna && <div className="q-col ai-karta-amal">
            <label className="ai-maydon"><span>{tr2({ uz: "AI'ingiz nomi", ru: "Имя вашего ИИ" })}</span>
              <input type="text" value={nom} maxLength={20} placeholder="Tosh-Bot" onChange={(e) => setNom(e.target.value)} />
              <small>{tr2({ uz: "Ismingizni emas — AI'ingiz nomini yozing.", ru: "Не своё имя — напишите имя вашего ИИ." })}</small>
            </label>
            {holat === "saqlandi" ? <p className="ai-saqlandi">{tr2({ uz: "✓ Saqlandi: mening-ai.png", ru: "✓ Сохранено: mening-ai.png" })}</p> : <QTugma onClick={saqla} disabled={holat === "saqlanmoqda"}>{tr2({ uz: "Rasm qilib saqlash", ru: "Сохранить картинкой" })}</QTugma>}
            {holat === "saqlandi" && <QTugma ikkinchi onClick={saqla}>{tr2({ uz: "Yana saqlash", ru: "Сохранить ещё раз" })}</QTugma>}
            {holat === "xato" && <p className="ai-ogoh-qator" role="status">{tr2({ uz: "Saqlab bo'lmadi — kartani telefoningiz bilan suratga oling.", ru: "Не удалось сохранить — сфотографируйте карточку телефоном." })}</p>}
            <p className="ai-maxfiy">{tr2({ uz: "Kartada suratlaringiz yo'q — ular faqat shu sahifada edi.", ru: "На карточке нет ваших снимков — они были только на этой странице." })}</p>
            {link && <div className="ai-qr-blok">
              <span className="q-yorliq">{tr2({ uz: "Telefoningizda oching", ru: "Откройте на телефоне" })}</span>
              <QrKarta havola={link.havola} til={__lang} izoh={tr2({ uz: "QR kodni telefon kamerasi bilan skanerlang — karta telefonda ochiladi. Linkda faqat sonlar va AI nomi bor.", ru: "Наведите камеру телефона на QR-код — карточка откроется на телефоне. В ссылке только числа и имя ИИ." })} />
            </div>}
          </div>}
        </div>}
  />
    </Stage>;
};
var ScreenYakun = ({ screen, answers, storedAnswer, onAnswer, onPrev, onFinish }) => {
  const qosh = useCoinQosh();
  const [arena, setArena] = useState6(false);
  const [nat, setNat] = useState6(storedAnswer || null);
  const _gate = useContext2(LiveGateCtx) || {};
  const _live = _gate.live;
  const [arenaSolo, setArenaSolo] = useState6(false);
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
  const csHint = csLocked ? tr2({ uz: "CodeStrike sinfda, ustoz bilan o'ynaladi", ru: "CodeStrike — в классе, с преподавателем" }) : studentWait ? tr2({ uz: "Ustozni kuting", ru: "Дождитесь преподавателя" }) : null;
  const viktorina = (natija) => {
    setNat(natija);
    qosh("s12-viktorina");
    onAnswer(screen, { correct: true, picked: true, ok: natija.ok, jami: natija.jami, ball: natija.ball });
  };
  const togri = SCORED_IDX.filter((i) => answers[i]?.correct).length;
  const { rejim } = useContext2(AiCtx);
  const { soni } = useContext2(CoinCtx);
  const rj = rejim || "kamera";
  const d = kartaMalumot(answers, rj, "");
  const asos = d ? d.turlar.filter(([id]) => TURLAR[rj].some((t) => t.id === id)).reduce((s, x) => s + x[1], 0) : 0;
  const qator = (fel, matn) => ({ uz: <><b>{fel}</b> {matn}</>, ru: <><b>{fel}</b> {matn}</> });
  const bugun = [
    qator(tr2({ uz: "O'rgatdim", ru: "Обучил" }), rj === "kamera" ? asos ? tr2({ uz: `— AI'ga 3 ta ishorani ${asos} ta surat bilan`, ru: `— ИИ 3 жестам на ${asos} снимках` }) : tr2({ uz: "— AI'ga 3 ta ishorani suratlar bilan", ru: "— ИИ 3 жестам на снимках" }) : asos ? tr2({ uz: `— AI'ga 3 ta shaklni ${asos} ta chizma bilan`, ru: `— ИИ 3 фигурам на ${asos} рисунках` }) : tr2({ uz: "— AI'ga 3 ta shaklni chizmalar bilan", ru: "— ИИ 3 фигурам на рисунках" })),
    qator(tr2({ uz: "Aldadim", ru: "Обманул" }), d && d.aldash ? tr2({ uz: `— ${d.aldash[1]} sinovdan ${d.aldash[0]} tasida AI adashdi, keyin uni yangi tur bilan tuzatdim`, ru: `— в ${d.aldash[0]} из ${d.aldash[1]} проверок ИИ ошибся, потом исправил новым видом` }) : tr2({ uz: "— AI'ni ataylab adashtirib, keyin tuzatdim", ru: "— нарочно сбил ИИ с толку, потом исправил" })),
    qator(tr2({ uz: "O'ynadim", ru: "Сыграл" }), d && d.oyin ? tr2({ uz: `— o'z AI'im bilan kompyuterga qarshi: ${d.oyin[0]}:${d.oyin[1]}`, ru: `— своим ИИ против компьютера: ${d.oyin[0]}:${d.oyin[1]}` }) : tr2({ uz: "— o'z AI'im bilan kompyuterga qarshi", ru: "— своим ИИ против компьютера" }))
  ];
  return <Stage eyebrow={tr2({ uz: "Yakun", ru: "Итог" })} screen={screen} navContent={<><NavBack onPrev={onPrev} /><FinishBtn className="btn-white-accent" onClick={onFinish} style={{ marginLeft: "auto", padding: "clamp(11px,1.6vw,13px) clamp(22px,2.6vw,30px)", fontSize: "clamp(13px,1.5vw,15px)" }}>{tr2({ uz: "Yakunlash ✓", ru: "Завершить ✓" })}</FinishBtn></>}>
      <QYakun
    til={__lang}
    chip={tr2({ uz: "Sinov darsi tugadi", ru: "Пробный урок окончен" })}
    togri={togri}
    jami={SCORED_IDX.length}
    sarlavha={tr2({ uz: <>Bugun AI'ni <span className="italic" style={{ color: T2.accent }}>o'zingiz o'rgatdingiz</span></>, ru: <>Сегодня вы <span className="italic" style={{ color: T2.accent }}>сами обучили ИИ</span></> })}
    cta={<div className="ai-yakun-cta fade-up d2">
          <div className={"qz-cta cs-cta " + (_live && _live.mode !== "self" ? studentLive ? "ready" : "" : nat ? "" : "ready")}>
            <CsWordmark stats={false} liveOn={studentLive} disabled={studentWait || csLocked} onClick={studentWait || csLocked ? void 0 : openArena} hint={csHint || (nat ? tr2({ uz: "Qayta o'ynash", ru: "Сыграть ещё" }) : tr2({ uz: "Viktorina — 12 savol", ru: "Викторина — 12 вопросов" }))} />
          </div>
          <div className="ai-yakun-cta-past">
            {nat ? <span className="ai-viktorina-nat">{tr2({ uz: `Viktorina: ${nat.jami} tadan ${nat.ok} ta to'g'ri · ${nat.ball} ball`, ru: `Викторина: верно ${nat.ok} из ${nat.jami} · ${nat.ball} баллов` })}</span> : <span className="ai-viktorina-nat bosh">{tr2({ uz: "Bugungi dars bo'yicha 12 savol — natijangiz ekraningizda chiqadi.", ru: "12 вопросов по сегодняшнему уроку — результат появится на вашем экране." })}</span>}
            <DoskaTugma til={__lang} lessonId={LESSON_META.lessonId} kalit="viktorina" />
          </div>
          {arena && <QuizArena live={arenaLiveObj} startSolo={arenaSolo || !_live || _live.mode === "self"} onClose={() => setArena(false)} onTugadi={viktorina} />}
        </div>}
  >
        <SinovYakun til={__lang} lessonId={LESSON_META.lessonId} bugun={bugun} vazifalar={soni} />
      </QYakun>
    </Stage>;
};
var Confetti = () => {
  const COLORS = [T2.accent, T2.ok, T2.accent, "#FFD380", "#FF7755", "#7DD181"];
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
var QUIZ_MS = 15e3;
var QZ_BG_SHAPES = [
  { ch: { uz: "misol", ru: "пример" }, l: 5, t: 10, s: 26, d: 19, dl: 0 },
  { ch: "AI", l: 82, t: 8, s: 26, d: 23, dl: 1.5 },
  { ch: { uz: "Tosh", ru: "Камень" }, l: 8, t: 72, s: 24, d: 27, dl: 0.8 },
  { ch: "90%", l: 76, t: 68, s: 28, d: 21, dl: 2.2 },
  { ch: { uz: "tur", ru: "вид" }, l: 45, t: 86, s: 24, d: 25, dl: 1.1 },
  { ch: { uz: "Qaychi", ru: "Ножницы" }, l: 64, t: 26, s: 22, d: 17, dl: 0.4 },
  { ch: { uz: "Qog'oz", ru: "Бумага" }, l: 24, t: 34, s: 22, d: 20, dl: 1.9 },
  { ch: { uz: "spam", ru: "спам" }, l: 20, t: 16, s: 22, d: 18, dl: 2.9 }
];
var QUIZ_BANK = [
  { q: { uz: "AI ishorani tanishni qanday o'rganadi?", ru: "Как ИИ учится узнавать жест?" }, opts: [{ uz: "Siz ko'rsatgan suratlardan", ru: "По снимкам, которые показали вы" }, { uz: "Internetdagi tayyor qoidadan", ru: "По готовому правилу из интернета" }, { uz: "Kameraning o'z sozlamasidan", ru: "По собственной настройке камеры" }, { uz: "Telefondagi boshqa ilovadan", ru: "Из другого приложения в телефоне" }], correct: 0 },
  { q: { uz: "Spam saralagich so'zlarga qarab nimani sanaydi?", ru: "Что считает сортировщик спама по словам?" }, opts: [{ uz: "Xabardagi harflarning sonini", ru: "Сколько букв в сообщении" }, { uz: "Qaysi savatda ko'p uchraganini", ru: "В какой корзине слово чаще" }, { uz: "Xabar kelgan aniq soat va daqiqani", ru: "Точный час и минуту сообщения" }, { uz: "Yuboruvchining nomidagi harflarni", ru: "Буквы в имени отправителя" }], correct: 1 },
  { q: { uz: "Aldov xabarni «Oddiy» savatga qo'ysangiz, nima bo'ladi?", ru: "Что будет, если положить обман в корзину «Обычное»?" }, opts: [{ uz: "AI xatoni o'zi topib, o'zi tuzatadi", ru: "ИИ сам найдёт и исправит ошибку" }, { uz: "Spam savati butunlay o'chib qoladi", ru: "Корзина «Спам» полностью удалится" }, { uz: "O'xshash aldovni o'tkazib yuboradi", ru: "Пропустит похожий обман" }, { uz: "Natijada hech narsa o'zgarmaydi", ru: "В результате ничего не изменится" }], correct: 2 },
  { q: { uz: "AI «Qog'oz 90%» dedi. 90% nimani bildiradi?", ru: "ИИ сказал «Бумага 90%». Что значит 90%?" }, opts: [{ uz: "Kamera kadrni 90% aniqlikda olib berdi", ru: "Камера сняла кадр с точностью 90%" }, { uz: "Hamma suratlaringizning 90% i — qog'oz", ru: "90% всех ваших снимков — бумага" }, { uz: "AI javobni 9 soniyada topib berdi", ru: "ИИ нашёл ответ за 9 секунд" }, { uz: "O'xshash 10 suratdan 9 tasi qog'oz", ru: "9 из 10 похожих снимков — бумага" }], correct: 3 },
  { q: { uz: "Kadrda qo'l yo'q, lekin AI «Tosh» deyapti. Nega?", ru: "В кадре нет руки, а ИИ говорит «Камень». Почему?" }, opts: [{ uz: "U faqat o'z turlaridan tanlaydi", ru: "Он выбирает только из своих видов" }, { uz: "Kamera qo'lni yashirib qo'ydi", ru: "Камера спрятала руку" }, { uz: "Tosh eng oson ishora bo'lgani uchun", ru: "Потому что камень — самый лёгкий жест" }, { uz: "AI buzilib, ishlamay qolgani uchun", ru: "Потому что ИИ сломался" }], correct: 0 },
  { q: { uz: "AI bo'sh kadrni tanishi uchun nima qilasiz?", ru: "Что сделать, чтобы ИИ узнавал пустой кадр?" }, opts: [{ uz: "Kamerani o'chirib, qayta yoqaman", ru: "Выключу и снова включу камеру" }, { uz: "«Hech narsa» turini qo'shaman", ru: "Добавлю вид «Ничего»" }, { uz: "Toshni ko'proq ko'rsatib turaman", ru: "Буду дольше показывать камень" }, { uz: "Qo'limni tezroq qimirlataman", ru: "Буду быстрее двигать рукой" }], correct: 1 },
  { q: { uz: "Qaysi suratlar AI'ni yaxshiroq o'rgatadi?", ru: "Какие снимки лучше обучают ИИ?" }, opts: [{ uz: "Bir xil burchakdan olinganlari", ru: "Снятые с одного ракурса" }, { uz: "Faqat yaqindan olingan suratlari", ru: "Только снятые вблизи" }, { uz: "Har xil masofa va burchakdagilari", ru: "С разных расстояний и ракурсов" }, { uz: "Faqat bitta qo'l bilan olinganlari", ru: "Снятые только одной рукой" }], correct: 2 },
  { q: { uz: "Darsda kamera suratlari qayerda saqlanadi?", ru: "Где хранятся снимки с камеры на уроке?" }, opts: [{ uz: "Ustozning kompyuterida", ru: "На компьютере преподавателя" }, { uz: "CoddyCamp'ning serverida", ru: "На сервере CoddyCamp" }, { uz: "Sinfning umumiy Telegram kanalida", ru: "В общем Telegram-канале класса" }, { uz: "Faqat shu sahifaning o'zida", ru: "Только на этой странице" }], correct: 3 },
  { q: { uz: "Telefonda qaysi ilova spam xatlarni ajratadi?", ru: "Какое приложение в телефоне отделяет спам?" }, opts: [{ uz: "Pochta", ru: "Почта" }, { uz: "Kamera", ru: "Камера" }, { uz: "Klaviatura", ru: "Клавиатура" }, { uz: "Tarjimon", ru: "Переводчик" }], correct: 0 },
  { q: { uz: "O'yinda kompyuter qanday yuradi?", ru: "Как ходит компьютер в игре?" }, opts: [{ uz: "AI'ingizdan nusxa oladi", ru: "Копирует ваш ИИ" }, { uz: "Tasodifiy tanlab yuradi", ru: "Выбирает случайно" }, { uz: "Har safar qog'oz qo'yadi", ru: "Всегда ставит бумагу" }, { uz: "Ishorangizni kutib turadi", ru: "Ждёт ваш жест" }], correct: 1 },
  { q: { uz: "Qo'lni uzoqdan ko'rsatsangiz, AI nega adashishi mumkin?", ru: "Почему ИИ может ошибиться, если показать руку издалека?" }, opts: [{ uz: "Uzoqda kamera o'chib qoladi", ru: "Издалека камера выключается" }, { uz: "Uzoqdagi narsa ko'rinmaydi", ru: "Далёкое не видно совсем" }, { uz: "Qo'l kichik, fon ko'p ko'rinadi", ru: "Рука маленькая, видно много фона" }, { uz: "Uzoqda ishora boshqacha bo'ladi", ru: "Издалека жест становится другим" }], correct: 2 },
  { q: { uz: "Mushukni taniydigan AI uchun birinchi qadam qaysi?", ru: "Какой первый шаг для ИИ, узнающего кошек?" }, opts: [{ uz: "AI'ni o'sha zahotiyoq sinab ko'rish", ru: "Сразу же проверить ИИ" }, { uz: "Kamerani yangisiga almashtirish", ru: "Заменить камеру на новую" }, { uz: "Internetdan qoida ko'chirib olish", ru: "Скопировать правило из интернета" }, { uz: "Mushukning ko'p suratini yig'ish", ru: "Собрать много фото кошек" }], correct: 3 }
];
var CsNeonBolt = ({ flip }) => <span className={`csn-boltwrap ${flip ? "flip" : ""}`} aria-hidden="true">
    <svg className="csn-bolt" viewBox="0 0 60 100">
      <defs><linearGradient id="csnb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#B08CFF" /></linearGradient></defs>
      <path d="M38 4 L10 52 L27 52 L20 96 L52 40 L33 40 Z" fill="url(#csnb)" stroke="rgba(255,255,255,.65)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
    <i className="cs-spark s1" /><i className="cs-spark s2" /><i className="cs-spark s3" />
  </span>;
var CsWordmark = ({ onClick, disabled, hint, stats = true, bolt = true, liveOn = false }) => {
  const clickable = !!onClick && !disabled;
  const [charge, setCharge] = useState6(false);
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
        {QZ_BG_SHAPES.map((s, i) => <span key={i} className={`cs-tok ${i % 2 ? "back" : "front"}`} style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: `clamp(9px, ${Math.round(s.s * 0.4)}px, ${Math.round(s.s * 0.6)}px)`, "--d": `${s.d}s`, animationDelay: `-${s.dl * 3}s` }}>{tr2(s.ch)}</span>)}
        {[[14, 30, 24], [38, 66, 15], [57, 20, 27], [76, 60, 18], [88, 36, 13]].map(([l, t, w], i) => <i key={i} className="cs-dash" style={{ left: `${l}%`, top: `${t}%`, width: w, animationDelay: `-${i * 1.7}s` }} />)}
        <span className="cs-thunder" />
      </div>
      <div className="cs-row">
        {bolt && <CsNeonBolt />}
        <div className="cs-word" data-text="CODE STRIKE" aria-label="CodeStrike">CODE STRIKE</div>
        {bolt && <CsNeonBolt flip />}
      </div>
      {stats && <div className="cs-hud">
          <span className="cs-hud-i"><b>{QUIZ_BANK.length}</b> {tr2({ uz: "SAVOL", ru: "ВОПРОСОВ" })}</span>
          <span className="cs-hud-dot">·</span>
          <span className="cs-hud-i"><b>{QUIZ_MS / 1e3}</b> {tr2({ uz: "SONIYA", ru: "СЕКУНД" })}</span>
          <span className="cs-hud-dot">·</span>
          <span className="cs-hud-i">🏆 {tr2({ uz: "SINF DOSKASI", ru: "ДОСКА КЛАССА" })}</span>
        </div>}
      {hint && <span className={`cs-enter ${disabled ? "wait" : ""}`}>{tr2(hint)}</span>}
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
  const ref = useRef6(null);
  useEffect7(() => {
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
    const TOK = __lang === "ru" ? ["пример", "вид", "ИИ", "Камень", "Ножницы", "Бумага", "процент", "спам", "90%", "снимок", "KNN", "Ничего"] : ["misol", "tur", "AI", "Tosh", "Qaychi", "Qog'oz", "foiz", "spam", "90%", "surat", "KNN", "Hech narsa"];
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
function QuizArena({ live, onClose, startSolo, onTugadi }) {
  const isMentor = live.mode === "mentor";
  const isStudent = live.mode === "student";
  const [soloMode, setSoloMode] = useState6(!!startSolo);
  const [arenaRun] = useState6(() => Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
  const solo = soloMode || !isMentor && !isStudent;
  const soloRef = useRef6(solo);
  soloRef.current = solo;
  const [phase, setPhase] = useState6("lobby");
  const [qi, setQi] = useState6(-1);
  const [remaining, setRemaining] = useState6(QUIZ_MS);
  const [myAnswers, setMyAnswers] = useState6({});
  const [players, setPlayers] = useState6([]);
  const [qRows, setQRows] = useState6([]);
  const [answeredN, setAnsweredN] = useState6(0);
  const [classEnded, setClassEnded] = useState6(false);
  const seenQRef = useRef6(-1);
  const qStartRef = useRef6(0);
  const deadlineRef = useRef6(0);
  const phaseRef = useRef6(phase);
  phaseRef.current = phase;
  useEffect7(() => {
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
  useEffect7(() => {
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
  useEffect7(() => {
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
  const tugadiRef = useRef6(false);
  useEffect7(() => {
    if (phase === "done" && solo && !tugadiRef.current && onTugadi) {
      tugadiRef.current = true;
      onTugadi({ ok: soloScore.ok, jami: QUIZ_BANK.length, ball: soloScore.pts });
    }
  }, [phase]);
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
      if (typeof window !== "undefined" && !window.confirm(tr2({ uz: "Test hali yakunlanmadi — yopsangiz o'quvchilar arenada kutib qoladi.\nBaribir yopilsinmi?", ru: "Тест ещё не завершён — если закрыть, ученики останутся ждать на арене.\nВсё равно закрыть?" }))) return;
    }
    onClose();
  };
  return <div className="qz-arena">
      <div className="qz-bg" aria-hidden="true">
        {QZ_BG_SHAPES.map((s, i) => <span key={i} className="qz-shp" style={{ left: `${s.l}%`, top: `${s.t}%`, fontSize: s.s, color: s.c, animationDuration: `${s.d}s`, animationDelay: `${s.dl}s` }}>{tr2(s.ch)}</span>)}
      </div>
      <QzFX />
      <button className="qz-x" onClick={closeArena} aria-label={tr2({ uz: "Yopish", ru: "Закрыть" })}>✕</button>

      {classEnded && isStudent && !solo && phase !== "done" && <div className="qz-endnote fade-step">
          <span>{tr2({ uz: "⚠️ Jonli dars yakunlandi — CodeStrike to'xtadi.", ru: "⚠️ Живой урок завершён — CodeStrike остановлен." })}</span>
          <button className="qz-btn" onClick={closeArena}>{tr2({ uz: "Yopish", ru: "Закрыть" })}</button>
        </div>}

      {phase === "lobby" && <div className="qz-view fade-step">
          <CsWordmark />
          <p className="qz-sub" style={{ marginTop: -4 }}>{tr2({ uz: "Tezroq to'g'ri bossangiz — ko'proq ball. Ketma-ket to'g'ri javoblar 🔥 bonus beradi!", ru: "Чем быстрее верный ответ — тем больше баллов. Верные ответы подряд дают 🔥 бонус!" })}</p>
          {!solo && <div className="qz-lobby-players">
              {players.map((p) => <span key={p.id} className={`qz-pchip ${p.id === live.playerId ? "me" : ""}`}>{p.nickname}</span>)}
              {players.length === 0 && <span className="qz-dimtxt">{tr2({ uz: "O'quvchilar kutilmoqda…", ru: "Ждём учеников…" })}</span>}
            </div>}
          {isMentor && <button className="qz-btn big" disabled={players.length === 0} onClick={() => ctrl("q", 0)}>{tr2({ uz: "▶ Testni boshlash", ru: "▶ Начать тест" })}</button>}
          {isStudent && !solo && <p className="qz-waitmsg">{tr2({ uz: "⏳ Mentor testni boshlashini kuting…", ru: "⏳ Ждите, пока ментор начнёт тест…" })}</p>}
          {solo && <button className="qz-btn big" onClick={() => soloStart(0)}>{tr2({ uz: "▶ Boshlash", ru: "▶ Начать" })}</button>}
        </div>}

      {phase === "q" && Q && <div className="qz-view qz-qview fade-step" key={`q${qi}`}>
          <div className="qz-top">
            <span className="qz-count">{tr2({ uz: "Savol", ru: "Вопрос" })} <b>{qi + 1}</b>/{QUIZ_BANK.length}</span>
            <QzTimer remaining={remaining} />
            {isMentor ? <span className="qz-ansn">📨 {answeredN}/{players.length}</span> : <span className="qz-ansn">{streakUpTo(qi - 1) >= 2 ? `🔥 x${streakUpTo(qi - 1)}` : " "}</span>}
          </div>
          <h2 className="qz-q">{fmtCode(tr2(Q.q))}</h2>
          <div className="qz-grid">
            {Q.opts.map((o, i) => {
    const pickedThis = my && my.picked === i;
    return <button key={i} className={`qz-tile ${my ? pickedThis ? "picked" : "faded" : ""}`} style={{ background: QUIZ_COLORS[i] }} disabled={isMentor || !!my} onClick={() => answer(i)}>
                  <span className="qz-shape">{QUIZ_SHAPES[i]}</span>
                  <span className="qz-opt">{fmtCode(tr2(o))}</span>
                  {pickedThis && <span className="qz-pbadge">✔</span>}
                </button>;
  })}
          </div>
          {my && !isMentor && !solo && <p className="qz-waitmsg">{tr2({ uz: "✔ Javob qabul qilindi — natijani kuting…", ru: "✔ Ответ принят — ждите результат…" })}</p>}
          {isMentor && <div className="qz-mrow">
              {answeredN >= players.length && players.length > 0 && <span className="qz-allin">{tr2({ uz: "✓ Hamma javob berdi!", ru: "✓ Все ответили!" })}</span>}
              <button className="qz-btn" onClick={() => ctrl("r", qi)}>{tr2({ uz: "⏹ Natijani ochish", ru: "⏹ Открыть результат" })}</button>
            </div>}
        </div>}

      {phase === "reveal" && Q && <div className="qz-view qz-qview fade-step" key={`r${qi}`}>
          <div className="qz-top">
            <span className="qz-count">{tr2({ uz: "Savol", ru: "Вопрос" })} <b>{qi + 1}</b>/{QUIZ_BANK.length} — {tr2({ uz: "natija", ru: "результат" })}</span>
          </div>
          <h2 className="qz-q">{fmtCode(tr2(Q.q))}</h2>
          <div className="qz-grid">
            {Q.opts.map((o, i) => {
    const win = i === Q.correct;
    const pickedThis = my && my.picked === i;
    return <div key={i} className={`qz-tile rv ${win ? "win" : "lose"} ${pickedThis ? "picked" : ""}`} style={{ background: QUIZ_COLORS[i] }}>
                  <span className="qz-shape">{QUIZ_SHAPES[i]}</span>
                  <span className="qz-opt">{fmtCode(tr2(o))}</span>
                  <span className="qz-cnt">{win ? "✓ " : ""}{counts[i]}</span>
                </div>;
  })}
          </div>
          {!isMentor && <div className={`qz-res ${my?.correct ? "good" : "bad"}`}>
              {my?.correct ? <><span className="qz-res-pts">+{myPtsFor(qi)}</span><span className="qz-res-t">{tr2({ uz: "ball", ru: "баллов" })}{streakUpTo(qi) >= 2 ? ` · 🔥 x${streakUpTo(qi)} streak` : ""}</span></> : <span className="qz-res-t">{my ? tr2({ uz: "Adashdingiz — 0 ball. Keyingisida olasiz.", ru: "Мимо — 0 баллов. Возьмёте на следующем." }) : tr2({ uz: "Vaqt tugadi — 0 ball. Keyingisida tezroq javob bering.", ru: "Время вышло — 0 баллов. В следующий раз отвечайте быстрее." })}</span>}
              {!solo && myRank >= 0 && <span className="qz-res-rank">{tr2({ uz: "Siz hozir:", ru: "Вы сейчас:" })} {myRank + 1}{tr2({ uz: "-o'rin", ru: "-е место" })}</span>}
            </div>}
          {!solo && <div className="qz-board">
              <div className="qz-board-h">🏆 TOP-5</div>
              {board.slice(0, 5).map((b, i) => <div key={b.id} className={`qz-brow ${b.id === live.playerId ? "me" : ""}`}>
                  <span className="qz-brank">{i + 1}</span><span className="qz-bname">{b.nickname}</span>
                  {b.maxStreak >= 2 && <span className="qz-bstreak">🔥</span>}
                  <span className="qz-bpts">{b.pts}</span>
                </div>)}
            </div>}
          {isMentor && <button className="qz-btn big" onClick={() => lastQ ? ctrl("done", qi) : autoNext.fireNow()}>{lastQ ? tr2({ uz: "🏁 G'oliblarni e'lon qilish", ru: "🏁 Объявить победителей" }) : tr2({ uz: "Keyingi savol →", ru: "Следующий вопрос →" })}</button>}
          {isMentor && !lastQ && <button className="qz-btn ghost qz-auto" onClick={autoNext.auto ? autoNext.pause : autoNext.resume} title={tr2({ uz: "Avto o'tishni to'xtatish — javobni tushuntirish uchun (arena oxirigacha)", ru: "Остановить авто-переход — чтобы объяснить ответ (до конца арены)" })}>{autoNext.auto ? `${tr2({ uz: "To'xtatish", ru: "Пауза" })}${autoNext.sec ? ` · ${autoNext.sec}` : ""}` : tr2({ uz: "▶ Avto", ru: "▶ Авто" })}</button>}
          {solo && <button className="qz-btn big" onClick={soloNext}>{lastQ ? tr2({ uz: "🏁 Natijani ko'rish", ru: "🏁 Посмотреть результат" }) : tr2({ uz: "Keyingi →", ru: "Дальше →" })}</button>}
        </div>}

      {phase === "done" && <div className="qz-view fade-step">
          <Confetti />
          <h2 className="qz-h">{tr2({ uz: "🏆 Test yakunlandi!", ru: "🏆 Тест завершён!" })}</h2>
          {solo ? <div className="qz-solo-res">
              <div className="qz-solo-pts">{soloScore.pts}</div>
              <p className="qz-sub">{tr2({ uz: "ball", ru: "баллов" })} · {soloScore.ok}/{QUIZ_BANK.length} {tr2({ uz: "to'g'ri", ru: "верно" })}{soloScore.maxStreak >= 2 ? ` · ${tr2({ uz: "eng uzun streak", ru: "лучший стрик" })} 🔥x${soloScore.maxStreak}` : ""}</p>
              <button className="qz-btn big" onClick={soloReplay}>{tr2({ uz: "↻ Qayta ishlash", ru: "↻ Пройти заново" })}</button>
            </div> : <>
              <div className="qz-pod">
                {[1, 0, 2].map((rank) => {
    const b = board[rank];
    return <div key={rank} className={`qz-pod-col p${rank + 1} ${b && b.id === live.playerId ? "me" : ""}`}>
                      {rank === 0 && <span className="qz-crown">👑</span>}
                      <span className="qz-pod-medal">{["🥇", "🥈", "🥉"][rank]}</span>
                      <span className="qz-pod-name">{b ? b.nickname : "—"}</span>
                      {b && <span className="qz-pod-pts">{b.pts} {tr2({ uz: "ball", ru: "баллов" })} · {b.ok}/{QUIZ_BANK.length}</span>}
                      <div className="qz-pod-bar" />
                    </div>;
  })}
              </div>
              {myRank >= 0 && <p className="qz-mypl">{tr2({ uz: "Siz", ru: "Вы" })} — <b>{myRank + 1}{tr2({ uz: "-o'rin", ru: "-е место" })}</b> · {board[myRank].pts} {tr2({ uz: "ball", ru: "баллов" })}</p>}
              <div className="qz-board wide">
                {board.map((b, i) => <div key={b.id} className={`qz-brow ${b.id === live.playerId ? "me" : ""}`}>
                    <span className="qz-brank">{i + 1}</span><span className="qz-bname">{b.nickname}</span>
                    {b.maxStreak >= 2 && <span className="qz-bstreak">🔥x{b.maxStreak}</span>}
                    <span className="qz-bok">{b.ok}/{QUIZ_BANK.length}</span>
                    <span className="qz-bpts">{b.pts}</span>
                  </div>)}
              </div>
              {isStudent && <button className="qz-btn" onClick={startPractice}>{tr2({ uz: "↻ Testni qayta ishlash — mashq (jadvalga yozilmaydi)", ru: "↻ Пройти тест заново — практика (в таблицу не идёт)" })}</button>}
            </>}
          <button className="qz-btn ghost" onClick={closeArena}>{tr2({ uz: "Arenani yopish", ru: "Закрыть арену" })}</button>
        </div>}
    </div>;
}
function AiOrgatSinov({ lang: langProp, onFinished, liveToken }) {
  const lang = langProp || "uz";
  __lang = lang;
  setLiveLang(lang);
  const savedRef = useRef6(void 0);
  if (savedRef.current === void 0) {
    const p = progRead(LESSON_META.lessonId, TOTAL_SCREENS);
    if (p) {
      const li = LIVE_ENABLED ? liveRead(LESSON_META.lessonId) : null;
      if (li && li.mode === "student" && typeof li.lastScreen === "number")
        p.screen = Math.min(p.screen || 0, Math.max(0, li.lastScreen - 1));
    }
    savedRef.current = p;
  }
  const saved = savedRef.current;
  const [screen, setScreen] = useState6(() => saved ? Math.min(Math.max(saved.screen || 0, 0), TOTAL_SCREENS - 1) : 0);
  const [answers, setAnswers] = useState6(() => saved && saved.answers || {});
  const startTimeRef = useRef6(saved?.startedAt || Date.now());
  const soloSentRef = useRef6(/* @__PURE__ */ new Set());
  const achMissVal = useMemo3(() => ({ missed: /* @__PURE__ */ new Set(), miss: () => {
  }, practice: false }), []);
  useEffect7(() => {
    const upd = () => {
      const z = Math.min(1.5, Math.max(1, Math.min(window.innerWidth / 1920, window.innerHeight / 1e3)));
      document.documentElement.style.setProperty("--lz", String(Math.round(z * 1e3) / 1e3));
    };
    upd();
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);
  const coin = useCoin(LESSON_META.lessonId);
  const [rejim, setRejimS] = useState6(() => saved && saved.answers && saved.answers[0] && saved.answers[0].rejim || null);
  if (AI.rejim !== rejim) AI.rejim = rejim;
  const setRejim = useCallback3((r) => {
    if (r === AI.rejim) return;
    if (AI.rejim && r !== AI.rejim) misollarniTozala();
    if (r === "chizish") kameraOchir();
    AI.rejim = r;
    setRejimS(r);
    aiYangila();
    setAnswers((a) => a[0] ? { ...a, 0: { ...a[0], rejim: r } } : a);
  }, []);
  const ai = useAi();
  useEffect7(() => {
    if ((rejim || "kamera") === "kamera") modelYukla();
  }, []);
  useEffect7(() => {
    if ((rejim || "kamera") !== "kamera") return;
    if (ai.model === "xato") {
      AI.ogoh = { uz: "AI yuklanmadi — internet yo'q yoki juda sekin. Chizish rejimida davom etamiz.", ru: "ИИ не загрузился — нет интернета или он очень медленный. Продолжим в режиме рисования." };
      setRejim("chizish");
    } else if (ai.kamera === "topilmadi") {
      AI.ogoh = { uz: "Bu kompyuterda kamera topilmadi — chizish rejimida davom etamiz.", ru: "На этом компьютере нет камеры — продолжим в режиме рисования." };
      setRejim("chizish");
    }
  }, [ai.versiya]);
  useEffect7(() => {
    const yop = () => kameraOchir();
    window.addEventListener("pagehide", yop);
    return () => {
      window.removeEventListener("pagehide", yop);
      kameraOchir();
    };
  }, []);
  const answerKey = { ...INLINE_KEYS, ...Object.fromEntries(QUIZ_BANK.map((q, i) => [`quiz-${i}`, q.correct])) };
  const live = useLiveSession(LESSON_META.lessonId, answerKey, { liveToken, screenMeta: SCREEN_META, arena: { total: QUIZ_BANK.length, quizMs: QUIZ_MS, baseIdx: QUIZ_BASE_IDX } });
  const earnedRef = useRef6(/* @__PURE__ */ new Set());
  const setEarned = useCallback3(() => {
  }, []);
  useServerProgress(live, { setScreen, setAnswers, setEarned, earnedRef, startTimeRef, total: TOTAL_SCREENS });
  const isStudentLive = live.mode === "student" && live.status !== "ended" && live.mentorAlive;
  const locked = isStudentLive && screen + 1 > live.mentorScreen;
  useEffect7(() => {
    live.reportScreen(screen);
  }, [screen, live.mode, live.pin]);
  const next = () => setScreen((s) => Math.min(s + 1, TOTAL_SCREENS - 1));
  const prev = () => setScreen((s) => Math.max(s - 1, 0));
  const recordAnswer = (idx, data) => {
    setAnswers((a) => ({ ...a, [idx]: data }));
    const _m = SCREEN_META[idx];
    if (_m && _m.scored && live.mode === "solo" && data && (data.solved === true || data.correct === true) && !soloSentRef.current.has(idx)) {
      const key = INLINE_KEYS[_m.id];
      if (Number.isInteger(key)) {
        soloSentRef.current.add(idx);
        live.submitAnswer(idx, _m.id, data.correct ? key : key === 0 ? 1 : 0, !!data.correct, data.elapsedMs || 0);
      }
    }
  };
  useEffect7(() => {
    if (answers[5] && answers[5].firstAttemptCorrect) coin.qosh("s5-savol");
    if (answers[8] && answers[8].firstAttemptCorrect) coin.qosh("s8-savol");
  }, [answers]);
  useEffect7(() => {
    progWrite(LESSON_META.lessonId, { screen, answers, earned: [], startedAt: startTimeRef.current, total: TOTAL_SCREENS, savedAt: Date.now() });
  }, [screen, answers]);
  const finishLesson = () => {
    if (typeof live.holdFinish === "function" && live.holdFinish(finishLesson)) return;
    progClear(LESSON_META.lessonId);
    live.endSession();
    kameraOchir();
    const scoredMeta = SCREEN_META.filter((s) => s.scored);
    const scoredAnswers = SCREEN_META.map((s, i) => s.scored ? answers[i] : null).filter(Boolean);
    const correctAnswers = scoredAnswers.filter((a) => a.correct).length;
    const payload = {
      lessonId: LESSON_META.lessonId,
      lessonTitle: LESSON_META.lessonTitle,
      durationSec: Math.floor((Date.now() - startTimeRef.current) / 1e3),
      totalQuestions: scoredMeta.length,
      correctAnswers,
      scorePercent: scoredMeta.length ? Math.round(correctAnswers / scoredMeta.length * 100) : 0,
      finalScore: correctAnswers,
      finalTotal: scoredMeta.length,
      passed: scoredMeta.length ? correctAnswers / scoredMeta.length >= 0.6 : false,
      answers: SCREEN_META.map((s, i) => answers[i]).filter(Boolean),
      ...buildResultDetails({ lessonId: LESSON_META.lessonId, screenMeta: SCREEN_META, answers, earned: /* @__PURE__ */ new Set(), achievements: {}, arenaBank: QUIZ_BANK })
    };
    if (typeof onFinished === "function") onFinished(sealPayload(LESSON_META.lessonId, payload));
  };
  const screens = [Screen0, Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, ScreenCoddyCamp, Screen10, ScreenKursYoli, ScreenKarta, ScreenYakun];
  const Current = screens[screen];
  const aiCtxVal = useMemo3(() => ({ rejim, setRejim }), [rejim, setRejim]);
  return <LangContext.Provider value={lang}>
      <style>{`
/* PRODUCTION: shu @import OLIB TASHLANADI — shriftlarni LMS yuklaydi (platform_contract). */
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,500&family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400&family=JetBrains+Mono:wght@400;500;700&display=swap');
        html, body { margin: 0; padding: 0; }
        .lesson-root, .lesson-root * { box-sizing: border-box; }
        .lesson-root { font-family: 'Manrope', system-ui, sans-serif; color: ${T2.ink}; background: ${T2.bg}; zoom: var(--lz, 1); height: calc(100dvh / var(--lz, 1)); overflow: hidden; -webkit-font-smoothing: antialiased; font-feature-settings: "ss01","cv11"; }
        .lesson-root h1,.lesson-root h2,.lesson-root h3,.lesson-root h4,.lesson-root h5,.lesson-root h6,.lesson-root p,.lesson-root ul,.lesson-root ol { margin: 0; padding: 0; }
        ${qolipCss(T2)}
        ${sinovAsosCss(T2)}
        /* ===== 1-sinov darsi «AI'ni o'zim o'rgataman» — darsning o'z olami (DE-227/228): kamera ilovasi, chizma taxtasi, AI paneli, telefon, tablo, karta. Ranglar: T.* va OLAM ===== */
        .ai-kirish { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 440px; margin: 0 auto; }
        .q-kirish .ai-panel { margin-top: 4px; }
        .ai-kirish-alt { display: flex; justify-content: center; }
        .ai-kirish-alt .q-btn { align-self: center; }
        .lesson-root p.ai-maxfiy { display: flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 600; color: ${T2.ink2}; }
        .lesson-root p.ai-maxfiy::before { content: ''; flex-shrink: 0; width: 13px; height: 15px; border-radius: 3px; background: ${T2.ink2}; clip-path: polygon(50% 0, 100% 18%, 100% 55%, 50% 100%, 0 55%, 0 18%); opacity: 0.75; }
        /* Kamera oynasi */
        .ai-kam { position: relative; width: 100%; max-width: 440px; margin: 0 auto; border-radius: 18px; background: linear-gradient(180deg, ${OLAM.qoraYuz}, ${OLAM.qora}); padding: 0 8px 8px; box-shadow: 0 18px 34px -20px rgba(${T2.shadowBase}, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08); }
        .ai-kam.ixcham { max-width: 252px; }
        .ai-kam-bosh { display: flex; align-items: center; gap: 8px; padding: 9px 6px 8px; color: #FFFFFF; font-size: 13px; }
        .ai-kam-bosh b { font-weight: 800; letter-spacing: 0.02em; }
        .ai-kam-nuqta { width: 9px; height: 9px; border-radius: 50%; background: ${OLAM.qizil}; box-shadow: 0 0 0 3px rgba(255, 75, 75, 0.22); animation: ai-miltillash 1.6s ease-in-out infinite; }
        .ai-kam-tag { margin-left: auto; font-size: 11.5px; font-weight: 700; color: ${OLAM.kulMatn}; padding: 3px 9px; border-radius: 20px; background: rgba(255, 255, 255, 0.07); }
        .ai-kam-ekran { position: relative; aspect-ratio: 4 / 3; border-radius: 12px; overflow: hidden; background: radial-gradient(circle at 50% 40%, ${OLAM.qoraChet}, ${OLAM.qora} 75%); }
        .ai-hisob-izoh { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .ai-rang-izoh { display: inline-flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4px 10px; font-size: 12.5px; font-weight: 700; color: ${T2.ink2}; }
        .ai-rang-izoh i { width: 22px; height: 4px; border-radius: 2px; display: inline-block; margin-right: -4px; }
        .ai-rang-izoh i.s { background: ${OLAM.spam}; } .ai-rang-izoh i.o { background: ${OLAM.oddiy}; } .ai-rang-izoh i.k { background: #9AA1AD; }
        .ai-panel.ixcham { gap: 6px; padding: 10px 12px; }
        .q-col > .ai-kam.ixcham + .ai-panel.ixcham { margin-top: -2px; }

        .ai-panel.ixcham .ai-tur { padding: 3px 6px; }
        .ai-panel.ixcham .ai-tur .ai-belgi { width: 30px; height: 30px; }
        .ai-panel.ixcham .ai-tur-rasmlar img { width: 26px; height: 26px; }
        .ai-panel.ixcham .ai-pufak { padding: 6px 12px; font-size: 13.5px; }
        .ai-panel.ixcham .ai-turlar { gap: 4px; }
        .ai-panel.ixcham .ai-tur-m { flex-direction: row; align-items: baseline; gap: 8px; }
        .ai-panel.ixcham .ai-tur-m b { font-size: 14px; }
        .ai-panel.ixcham .ai-tur-m small { font-size: 12px; }
        .ai-panel.ixcham .ai-panel-bosh { margin-bottom: -2px; }
        .ai-sarala { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 16px; background: ${T2.paper}; border: 1.5px solid ${T2.accent}; box-shadow: 0 10px 22px -16px rgba(${T2.shadowBase}, 0.7); }
        .ai-sarala .ai-ikki-tugma .q-chip { min-height: 48px; font-size: 16px; }
        .ai-oqibat.kadrli { display: flex; align-items: center; gap: 12px; }
        .ai-korgan { flex: none; margin: 0; display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .ai-korgan img { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; border: 2px solid rgba(255, 255, 255, 0.9); box-shadow: 0 4px 10px -6px rgba(0, 0, 0, 0.5); }
        .ai-korgan figcaption { font-size: 10.5px; font-weight: 800; letter-spacing: 0.02em; opacity: 0.75; }
        .ai-kam-zona { position: absolute; border: 3px dashed rgba(255, 255, 255, 0.92); border-radius: 16px; box-shadow: 0 0 0 999px rgba(10, 12, 18, 0.38); pointer-events: none; }
        .ai-kam-zona em { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); white-space: nowrap; font-style: normal; font-size: 12px; font-weight: 800; color: #FFFFFF; background: rgba(14, 16, 22, 0.7); padding: 3px 10px; border-radius: 20px; }
        .ai-kam-video { display: block; width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); background: ${OLAM.qora}; }
        .ai-kam-bosh-holat { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 18px; text-align: center; color: ${OLAM.kulMatn}; }
        .ai-kam-ikon { width: 46px; height: 46px; color: ${OLAM.kulMatn}; }
        .lesson-root p.ai-kam-xabar { font-size: 14px; font-weight: 600; color: #FFFFFF; line-height: 1.45; max-width: 300px; }
        .lesson-root p.ai-kam-izoh { font-size: 12.5px; line-height: 1.4; color: ${OLAM.kulMatn}; max-width: 280px; }
        .ai-kam-btn { min-height: 42px; padding: 10px 20px; border-radius: 22px; border: 0; background: ${T2.accent}; color: #FFFFFF; font: 800 14.5px 'Manrope', sans-serif; cursor: pointer; box-shadow: 0 10px 20px -10px rgba(255, 79, 40, 0.7); }
        .ai-kam-btn:hover { filter: brightness(1.07); }
        .ai-kam-btn.ikkinchi { background: transparent; border: 1.5px solid rgba(255, 255, 255, 0.35); box-shadow: none; }
        .ai-kam-q { position: absolute; width: 22px; height: 22px; border: 3px solid rgba(255, 255, 255, 0.85); pointer-events: none; }
        .ai-kam-q.tl { top: 10px; left: 10px; border-right: 0; border-bottom: 0; border-radius: 6px 0 0 0; }
        .ai-kam-q.tr { top: 10px; right: 10px; border-left: 0; border-bottom: 0; border-radius: 0 6px 0 0; }
        .ai-kam-q.bl { bottom: 10px; left: 10px; border-right: 0; border-top: 0; border-radius: 0 0 0 6px; }
        .ai-kam-q.br { bottom: 10px; right: 10px; border-left: 0; border-top: 0; border-radius: 0 0 6px 0; }
        .ai-kam.yozmoqda .ai-kam-ekran { box-shadow: inset 0 0 0 4px ${OLAM.qizil}; }
        .ai-kam-yoz { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border-radius: 20px; background: rgba(14, 16, 22, 0.72); color: #FFFFFF; font-size: 13px; font-weight: 800; pointer-events: none; }
        .ai-kam-chaqnash { position: absolute; inset: 0; background: #FFFFFF; pointer-events: none; animation: ai-chaqnash 0.45s ease-out forwards; }
        .ai-hisob { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: 800 96px 'Manrope', sans-serif; color: #FFFFFF; text-shadow: 0 6px 24px rgba(0, 0, 0, 0.6); pointer-events: none; animation: ai-sanoq 0.8s ease-out both; }
        @keyframes ai-miltillash { 50% { opacity: 0.35; } }
        @keyframes ai-chaqnash { from { opacity: 0.85; } to { opacity: 0; } }
        @keyframes ai-sanoq { from { opacity: 0; transform: scale(1.5); } 30% { opacity: 1; transform: scale(1); } to { opacity: 0.9; transform: scale(0.94); } }
        /* Chizish oynasi */
        .ai-chiz { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 400px; margin: 0 auto; }
        .ai-chiz-bosh { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px 8px 14px; border-radius: 14px 14px 0 0; background: linear-gradient(180deg, ${OLAM.qoraYuz}, ${OLAM.qora}); color: #FFFFFF; font-size: 13px; margin-bottom: -10px; }
        .ai-chiz-bosh b { font-weight: 800; }
        .ai-chiz-toz { min-height: 34px; padding: 6px 13px; border-radius: 9px; border: 1.5px solid rgba(255, 255, 255, 0.3); background: transparent; color: #FFFFFF; font: 700 13px 'Manrope', sans-serif; cursor: pointer; }
        .ai-chiz-toz:hover { border-color: #FFFFFF; }
        .ai-chiz-varaq { position: relative; padding: 8px; border-radius: 0 0 16px 16px; background: ${OLAM.qora}; box-shadow: 0 18px 30px -20px rgba(${T2.shadowBase}, 0.8); }
        .ai-chiz-kanvas { display: block; width: 100%; aspect-ratio: 1 / 1; max-height: 300px; margin: 0 auto; border-radius: 10px; background-color: ${OLAM.varaq}; background-image: radial-gradient(${OLAM.tor} 1.4px, transparent 1.6px); background-size: 20px 20px; touch-action: none; cursor: crosshair; object-fit: contain; }
        .ai-chiz-ipucha { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 15px; font-weight: 700; color: ${OLAM.kul}; pointer-events: none; }
        .lesson-root p.ai-chiz-ogoh { padding: 9px 12px; border-radius: 10px; background: ${T2.accentSoft}; color: ${T2.ink}; font-size: 13.5px; font-weight: 600; line-height: 1.4; }
        .ai-chiz-amal { display: flex; justify-content: flex-end; }
        .ai-shakl-tanla { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
        .ai-shakl-tanla .q-chip { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 6px 8px; }
        /* Belgilar */
        .ai-belgi { display: block; width: 44px; height: 44px; flex-shrink: 0; }
        .ai-belgi.kichik { width: 26px; height: 26px; }
        .ai-ai-belgi { width: 18px; height: 18px; }
        /* AI paneli */
        .ai-panel { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px 14px; border-radius: 18px; background: ${T2.paper}; border: 1px solid ${T2.line}; box-shadow: 0 14px 28px -22px rgba(${T2.shadowBase}, 0.7); min-width: 0; }
        .ai-panel-bosh { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .ai-panel-nom { display: inline-flex; align-items: center; gap: 7px; font: 800 14px 'Manrope', sans-serif; color: ${T2.ink}; }
        .ai-panel-nom svg { color: ${T2.accent}; }
        .ai-model { font-size: 11.5px; font-weight: 800; padding: 3px 10px; border-radius: 20px; background: ${T2.bg}; color: ${T2.ink2}; }
        .ai-model.tayyor { background: ${T2.okFon}; color: ${T2.ok}; }
        .ai-model.xato { background: ${T2.errFon}; color: ${T2.err}; }
        .ai-model.yuklanmoqda::before, .ai-model.yoq::before { content: ''; display: inline-block; width: 9px; height: 9px; margin-right: 6px; border-radius: 50%; border: 2px solid ${T2.ink2}; border-right-color: transparent; vertical-align: -1px; animation: ai-aylan 0.8s linear infinite; }
        @keyframes ai-aylan { to { transform: rotate(360deg); } }
        .ai-pufak { position: relative; align-self: flex-start; max-width: 100%; padding: 9px 14px; border-radius: 4px 16px 16px 16px; background: ${T2.bg}; font-size: 15px; font-weight: 600; color: ${T2.ink}; line-height: 1.4; animation: fade-step 0.35s ease both; }
        .ai-pufak b { color: ${T2.accent}; }
        .lesson-root .ai-turlar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .ai-tur { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4px 10px; padding: 6px 8px; border-radius: 12px; border: 1.5px solid transparent; background: ${T2.bg}; transition: border-color 0.2s, background 0.2s; }
        .ai-tur.eng { border-color: ${T2.accent}; background: ${T2.accentSoft}; }
        .ai-tur.tanlangan { border-color: ${T2.accent}; }
        .ai-tur.yozmoqda { border-color: ${OLAM.qizil}; }
        .ai-tur-ichi, .ai-tur-tanla { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .ai-tur-tanla { width: 100%; border: 0; background: transparent; padding: 0; text-align: left; cursor: pointer; font: inherit; color: inherit; }
        .ai-tur-m { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
        .ai-tur-m b { font-size: 15px; font-weight: 800; color: ${T2.ink}; }
        .ai-tur-m small { font-size: 12.5px; font-weight: 600; color: ${T2.ink2}; }
        .ai-tur-kerak.ok { color: ${T2.ok}; }
        .ai-tur-chiziq { display: block; height: 5px; border-radius: 3px; background: ${T2.line}; overflow: hidden; max-width: 140px; }
        .ai-tur-chiziq i { display: block; height: 100%; border-radius: 3px; background: ${T2.accent}; transition: width 0.25s; }
        .ai-tur-rasmlar { display: flex; gap: 3px; flex-shrink: 0; }
        .ai-tur-rasmlar img { width: 30px; height: 30px; border-radius: 6px; object-fit: cover; background: ${T2.paper}; border: 1px solid ${T2.line}; animation: ai-tushdi 0.35s ease both; }
        @keyframes ai-tushdi { from { opacity: 0; transform: translateY(-8px) scale(0.8); } to { opacity: 1; transform: none; } }
        .ai-yoz-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 8px 14px; border-radius: 22px; border: 1.5px solid ${T2.line}; background: ${T2.paper}; font: 800 13.5px 'Manrope', sans-serif; color: ${T2.ink}; cursor: pointer; user-select: none; -webkit-user-select: none; touch-action: none; white-space: nowrap; }
        .ai-yoz-btn:hover:not(:disabled) { border-color: ${OLAM.qizil}; }
        .ai-yoz-btn:disabled { opacity: 0.45; cursor: not-allowed; }
        .ai-yoz-btn.on { background: ${OLAM.qizil}; border-color: ${OLAM.qizil}; color: #FFFFFF; }
        .ai-yoz-nuqta { width: 10px; height: 10px; border-radius: 50%; background: ${OLAM.qizil}; }
        .ai-yoz-btn.on .ai-yoz-nuqta { background: #FFFFFF; animation: ai-miltillash 0.8s infinite; }
        .ai-foiz { grid-column: 1 / -1; display: flex; align-items: center; gap: 8px; }
        .ai-foiz-chiziq { flex: 1; height: 10px; border-radius: 5px; background: ${T2.line}; overflow: hidden; }
        .ai-foiz-chiziq i { display: block; height: 100%; border-radius: 5px; background: ${T2.ink2}; transition: width 0.25s ease; }
        .ai-tur.eng .ai-foiz-chiziq i { background: ${T2.accent}; }
        .ai-foiz b { min-width: 42px; text-align: right; font: 800 14px 'JetBrains Mono', monospace; color: ${T2.ink}; }
        .ai-turlar.bosh .ai-tur { grid-template-columns: auto 1fr; }
        .ai-bosh-belgi { width: 30px; height: 30px; border-radius: 50%; background: ${T2.line}; }
        .ai-turlar.bosh .ai-foiz { grid-column: auto; }
        .ai-foiz-chiziq.titra i { width: 18%; background: ${T2.line}; animation: ai-titra 1.2s ease-in-out infinite; }
        @keyframes ai-titra { 0%, 100% { width: 8%; } 50% { width: 26%; } }
        .lesson-root p.ai-foiz-izoh { font-size: 13px; font-weight: 600; color: ${T2.ink2}; line-height: 1.45; }
        .lesson-root p.ai-ogoh-qator { padding: 9px 12px; border-radius: 10px; background: ${T2.accentSoft}; font-size: 13.5px; font-weight: 600; color: ${T2.ink}; line-height: 1.45; }
        .ai-organ { display: flex; flex-direction: column; gap: 6px; }
        .ai-organ .q-btn { align-self: stretch; text-align: center; }
        .ai-organ-chiziq { display: flex; flex-direction: column; gap: 4px; }
        .ai-organ-chiziq > span { display: block; height: 10px; border-radius: 5px; background: ${T2.line}; overflow: hidden; }
        .ai-organ-chiziq > span i { display: block; height: 100%; background: ${T2.ok}; transition: width 0.15s linear; }
        .ai-organ-chiziq small { font-size: 12.5px; font-weight: 700; color: ${T2.ink2}; }
        .ai-vazifa { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; width: 100%; max-width: 440px; margin: 0 auto; }
        .ai-vazifa-k { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 6px; border-radius: 12px; border: 1.5px solid ${T2.line}; background: ${T2.paper}; text-align: center; }
        .ai-vazifa-k b { font-size: 13px; color: ${T2.ink2}; }
        .ai-vazifa-k small { font-size: 12px; font-weight: 800; color: ${T2.ok}; }
        .ai-vazifa-k.joriy { border-color: ${T2.accent}; box-shadow: 0 0 0 3px ${T2.accentSoft}; }
        .ai-vazifa-k.joriy b { color: ${T2.ink}; }
        .ai-vazifa-k.ok { border-color: ${T2.ok}; background: ${T2.okFon}; }
        .ai-vazifa-k.ok b { color: ${T2.ok}; }
        .ai-oqibat { display: flex; flex-direction: column; gap: 3px; padding: 10px 12px; border-radius: 10px; border: 1.5px solid ${T2.line}; background: ${T2.paper}; font-size: 14px; font-weight: 600; line-height: 1.45; color: ${T2.ink}; }
        .ai-oqibat.ok { border-color: ${T2.ok}; background: ${T2.okFon}; }
        .ai-oqibat.err { border-color: ${T2.err}; background: ${T2.errFon}; }
        .ai-ikki-tugma { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ai-ikki-tugma .q-chip { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; font-size: 15.5px; }
        /* Telefon */
        .ai-tel { position: relative; width: 100%; max-width: 300px; margin: 0 auto; padding: 9px; border-radius: 42px; background: linear-gradient(145deg, #2A2E38, #0D0F14); box-shadow: 0 26px 44px -24px rgba(${T2.shadowBase}, 0.9), inset 0 0 0 1.5px rgba(255, 255, 255, 0.08); }
        .ai-tel-yon { position: absolute; width: 3px; border-radius: 2px; background: #1C1F27; }
        .ai-tel-yon.a { left: -3px; top: 96px; height: 28px; } .ai-tel-yon.b { left: -3px; top: 134px; height: 44px; } .ai-tel-yon.c { right: -3px; top: 118px; height: 62px; }
        .ai-tel-ekran { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 440px; border-radius: 34px; overflow: hidden; background: ${OLAM.chat}; }
        .ai-tel-holat { position: relative; display: flex; align-items: center; justify-content: space-between; padding: 10px 22px 4px; font-size: 13px; color: #111; }
        .ai-tel-holat.oq { color: #FFFFFF; }
        .ai-tel-holat b { font-weight: 800; }
        .ai-tel-orol { position: absolute; left: 50%; top: 8px; transform: translateX(-50%); width: 84px; height: 22px; border-radius: 12px; background: #000; }
        .ai-tel-belgi { display: inline-flex; gap: 5px; align-items: center; }
        .ai-tel-belgi svg { height: 11px; width: auto; fill: currentColor; }
        .ai-tel-chat .ai-tel-ekran { height: 404px; min-height: 0; }
        .ai-chat-bosh { display: flex; align-items: center; gap: 10px; padding: 8px 14px 10px; background: rgba(255, 255, 255, 0.92); border-bottom: 1px solid rgba(0, 0, 0, 0.06); }
        .ai-chat-bosh b { font-size: 15px; font-weight: 800; color: #111; }
        .ai-chat-bosh small { margin-left: auto; font-size: 12px; font-weight: 700; color: #6B7280; }
        .ai-chat-orqa { font-size: 22px; line-height: 1; color: #2F80ED; }
        .ai-chat-tana { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; justify-content: flex-start; gap: 9px; padding: 12px 10px; }
        .ai-chat-yoz { margin: 0 10px 12px; padding: 9px 14px; border-radius: 20px; background: #FFFFFF; color: #9AA1AD; font-size: 13px; }
        .ai-chat-kel { display: flex; flex-direction: column; gap: 4px; animation: ai-kirdi 0.4s ease both; transition: transform 0.6s ease, opacity 0.6s ease; }
        .ai-chat-kel.ketdi.chapga { transform: translate(60%, 10%) scale(0.6); opacity: 0; }
        .ai-chat-kel.ketdi.ongga { transform: translate(120%, 10%) scale(0.6); opacity: 0; }
        @keyframes ai-kirdi { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .ai-chat-vaqt { align-self: flex-end; font-size: 11px; color: #7A7F8A; padding-right: 6px; }
        .ai-xb { display: flex; align-items: flex-start; gap: 9px; padding: 10px 12px; border-radius: 4px 16px 16px 16px; background: ${OLAM.pufak}; box-shadow: 0 1px 1.5px rgba(0, 0, 0, 0.12); text-align: left; font: inherit; color: #111; border: 1.5px solid transparent; }
        .ai-xb.tugma { cursor: pointer; width: 100%; }
        .ai-xb.tugma:hover { border-color: ${T2.accent}; }
        .ai-xb.kichik { padding: 6px 8px; gap: 7px; border-radius: 10px; }
        .ai-xb.kichik .ai-ava { width: 22px; height: 22px; font-size: 9.5px; }
        .ai-xb.kichik .ai-xb-kim { display: none; }
        .ai-xb.kichik .ai-xb-matn { font-size: 12px; line-height: 1.3; }
        .ai-xb.otkazilgan { border: 2px dashed ${T2.err}; background: ${T2.errFon}; }
        .ai-xb.qizil-belgi { box-shadow: inset 3px 0 0 ${T2.err}, 0 1px 1.5px rgba(0, 0, 0, 0.12); }
        .ai-ava { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 12px; font-weight: 800; }
        .ai-xb-m { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .ai-xb-kim { font-size: 12.5px; font-weight: 800; color: #2F80ED; }
        .ai-xb-matn { font-size: 14px; line-height: 1.4; overflow-wrap: anywhere; }
        .ai-soz { border-radius: 5px; padding: 0 2px; }
        .ai-soz.s { background: ${OLAM.spamFon}; color: ${OLAM.spam}; box-shadow: inset 0 -2px 0 ${OLAM.spam}; }
        .ai-soz.o { background: ${OLAM.oddiyFon}; color: ${OLAM.oddiy}; box-shadow: inset 0 -2px 0 ${OLAM.oddiy}; }
        .ai-soz.k { background: ${OLAM.kulFon}; color: #6B7280; }
        .ai-chat-sinov { position: relative; display: flex; flex-direction: column; gap: 4px; animation: ai-kirdi 0.4s ease both; }
        .ai-chat-sinov:nth-child(2) { animation-delay: 0.25s; } .ai-chat-sinov:nth-child(3) { animation-delay: 0.5s; }
        .ai-yorliq { align-self: flex-start; padding: 2px 9px; border-radius: 20px; font-size: 11.5px; font-weight: 800; color: #FFFFFF; }
        .ai-yorliq.s { background: ${OLAM.spam}; } .ai-yorliq.o { background: ${OLAM.oddiy}; } .ai-yorliq.k { background: ${OLAM.kul}; }
        .ai-chat-ovoz { font-size: 11.5px; font-weight: 600; color: #565C68; padding-left: 4px; }
        .ai-chat-sinov.xato .ai-xb { box-shadow: 0 0 0 2px ${T2.err}; }
        .ai-muhr { position: absolute; right: 6px; top: 0; padding: 2px 9px; border: 2px solid ${T2.err}; border-radius: 6px; color: ${T2.err}; background: rgba(255, 255, 255, 0.85); font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; transform: rotate(-4deg); animation: ai-muhr 0.4s ease both; }
        @keyframes ai-muhr { from { opacity: 0; transform: rotate(-4deg) scale(1.6); } to { opacity: 1; transform: rotate(-4deg) scale(1); } }
        .lesson-root p.ai-hisob-qator { font-size: 13.5px; font-weight: 600; color: ${T2.ink2}; line-height: 1.45; text-align: center; max-width: 320px; margin: 0 auto; }
        .ai-savat-ikon { display: inline-block; width: 18px; height: 16px; border-radius: 0 0 6px 6px; border: 2.5px solid currentColor; border-top-width: 3px; position: relative; flex-shrink: 0; }
        .ai-savat-ikon::before { content: ''; position: absolute; left: 2px; right: 2px; top: -9px; height: 8px; border: 2.5px solid currentColor; border-bottom: 0; border-radius: 8px 8px 0 0; }
        .ai-savat-ikon.s { color: ${OLAM.spam}; } .ai-savat-ikon.o { color: ${OLAM.oddiy}; }
        .ai-savatlar { display: flex; flex-direction: column; gap: 10px; }
        .lesson-root p.ai-bosqich-yorliq { padding: 9px 12px; border-radius: 10px; background: ${T2.accentSoft}; font-size: 14px; font-weight: 700; color: ${T2.ink}; line-height: 1.4; }
        .ai-savat-juft { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ai-savat { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 16px; border: 2px solid; min-width: 0; }
        .ai-savat.s { border-color: rgba(217, 67, 47, 0.35); background: linear-gradient(180deg, ${OLAM.spamFon}, ${T2.paper} 70%); }
        .ai-savat.o { border-color: rgba(31, 138, 112, 0.35); background: linear-gradient(180deg, ${OLAM.oddiyFon}, ${T2.paper} 70%); }
        .ai-savat-bosh { display: flex; align-items: center; gap: 8px; padding-top: 8px; }
        .ai-savat-bosh b { font-size: 15px; font-weight: 800; color: ${T2.ink}; }
        .ai-savat-bosh small { margin-left: auto; font-size: 12px; font-weight: 700; color: ${T2.ink2}; }
        .ai-savat-ichi { display: flex; flex-direction: column; gap: 5px; min-height: 60px; }
        .ai-savat-bosh-joy { padding: 16px 8px; border: 1.5px dashed ${T2.line}; border-radius: 10px; text-align: center; font-size: 12.5px; color: ${T2.ink2}; }
        .ai-savat-sozlar { display: flex; flex-direction: column; gap: 5px; }
        .ai-savat-sozlar > span { font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T2.ink2}; }
        .ai-savat-sozlar > div { display: flex; flex-wrap: wrap; gap: 4px; }
        .ai-savat-sozlar i { font-style: normal; font-size: 11.5px; font-weight: 700; padding: 2px 6px; border-radius: 6px; background: ${T2.paper}; border: 1px solid ${T2.line}; color: ${T2.ink}; animation: ai-tushdi 0.3s ease both; }
        .ai-savat-sozlar em { font-size: 12px; color: ${T2.ink2}; }
        .lesson-root p.ai-tugadi-qator { font-size: 14px; font-weight: 800; color: ${T2.ink}; }
        /* Savol rasmi */
        .ai-savol { display: flex; align-items: center; justify-content: space-between; gap: 18px; }
        .ai-savol-p { position: relative; flex-shrink: 0; width: 200px; display: flex; flex-direction: column; gap: 6px; padding: 10px; border-radius: 14px; background: ${T2.paper}; border: 1px solid ${T2.line}; }
        .ai-savol-kadr { display: flex; align-items: center; justify-content: center; height: 76px; border-radius: 10px; background: radial-gradient(circle at 50% 40%, ${OLAM.qoraChet}, ${OLAM.qora} 75%); }
        .ai-savol-kadr .ai-belgi { width: 58px; height: 58px; }
        .lesson-root .ai-savol-p ul { list-style: none; display: flex; flex-direction: column; gap: 4px; }
        .ai-savol-p li { display: grid; grid-template-columns: 56px 1fr 34px; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: ${T2.ink2}; }
        .ai-savol-p li i { height: 7px; border-radius: 4px; background: ${T2.line}; overflow: hidden; }
        .ai-savol-p li i b { display: block; height: 100%; background: ${T2.ink2}; }
        .ai-savol-p li.eng { color: ${T2.ink}; } .ai-savol-p li.eng i b { background: ${T2.accent}; }
        .ai-savol-p li em { font-style: normal; text-align: right; font-family: 'JetBrains Mono', monospace; }
        .ai-savol-p small { position: absolute; top: 14px; right: 14px; font-size: 10px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #FFFFFF; background: rgba(255, 255, 255, 0.16); padding: 2px 6px; border-radius: 6px; }
        /* Aldash sinovlari */
        .ai-sinov-karta { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border-radius: 16px; background: ${T2.paper}; border: 1px solid ${T2.line}; }
        .ai-sinov-tepa { display: flex; align-items: center; gap: 12px; }
        .ai-sinov-tepa b { font-size: 16px; font-weight: 800; color: ${T2.ink}; }
        .lesson-root .ai-sinov-tepa p { font-size: 14px; color: ${T2.ink2}; line-height: 1.4; margin-top: 2px; }
        .ai-sinov-sahna { position: relative; flex-shrink: 0; width: 96px; height: 64px; border-radius: 10px; overflow: hidden; background: radial-gradient(circle at 50% 40%, ${OLAM.qoraChet}, ${OLAM.qora} 75%); }
        .ai-sinov-sahna.chiziq, .ai-sinov-sahna.doira, .ai-sinov-sahna.kichik, .ai-sinov-sahna.kvadrat { background: ${OLAM.varaq}; border: 2px solid ${OLAM.qora}; }
        .ai-sinov-sahna svg { width: 100%; height: 100%; }
        .ai-ss-kadr { position: absolute; inset: 6px; border: 1.5px dashed rgba(255, 255, 255, 0.4); border-radius: 6px; }
        .ai-ss-qol { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }
        .ai-ss-qol .ai-belgi { width: 48px; height: 48px; }
        .ai-ss-qol.chet { left: 96%; } .ai-ss-qol.oyna { transform: translate(-50%, -50%) scaleX(-1); } .ai-ss-qol.uzoq .ai-belgi { width: 20px; height: 20px; }
        .ai-savol-y { font-size: 14px; font-weight: 800; color: ${T2.ink}; }
        .ai-sinov-jami { font-size: 16px; color: ${T2.ink}; }
        .lesson-root .ai-sinov-karta > p { font-size: 14px; color: ${T2.ink2}; line-height: 1.45; }
        .ai-jadval { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 13.5px; background: ${T2.paper}; border: 1px solid ${T2.line}; border-radius: 12px; overflow: hidden; }
        .ai-jadval th { text-align: left; padding: 7px 10px; font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T2.ink2}; background: ${T2.bg}; }
        .ai-jadval td { padding: 7px 10px; border-top: 1px solid ${T2.line}; color: ${T2.ink}; font-weight: 600; }
        .ai-jadval tr.ok td:last-child { color: ${T2.ok}; font-weight: 800; } .ai-jadval tr.err td:last-child { color: ${T2.err}; font-weight: 800; }
        /* O'yin */
        .ai-oyin-tepa { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
        .ai-tablo { display: inline-flex; align-items: center; gap: 14px; padding: 10px 18px; border-radius: 14px; background: linear-gradient(180deg, #1A1E26, ${OLAM.tablo}); box-shadow: 0 14px 26px -16px rgba(0, 0, 0, 0.8), inset 0 0 0 2px #2A303B; }
        .ai-tablo-t { display: flex; align-items: center; gap: 10px; }
        .ai-tablo-t b { font: 800 34px 'JetBrains Mono', monospace; color: ${OLAM.tabloRaqam}; text-shadow: 0 0 12px rgba(255, 201, 60, 0.45); min-width: 24px; text-align: center; }
        .ai-tablo-n { font-size: 11px; font-weight: 800; letter-spacing: 0.1em; color: #C9CED8; }
        .ai-tablo-orta { font: 800 28px 'JetBrains Mono', monospace; color: #5C6370; }
        .ai-chiroqlar { display: grid; grid-template-columns: repeat(5, 9px); gap: 3px; }
        .ai-chiroqlar i { width: 9px; height: 9px; border-radius: 50%; background: ${OLAM.chiroqOch}; }
        .ai-chiroqlar i.on { background: ${OLAM.chiroq}; box-shadow: 0 0 8px rgba(255, 201, 60, 0.8); }
        .ai-oyin-amal { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; margin-left: auto; }
        .ai-tablo-son { animation: ai-son 0.45s ease; }
        @keyframes ai-son { 0% { transform: scale(1.6); } 100% { transform: scale(1); } }
        .ai-tarix { display: flex; gap: 5px; list-style: none; margin: 0; padding: 0; }
        .ai-tarix li { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 8px; font: 800 12px 'JetBrains Mono', monospace; color: #FFFFFF; background: #9AA1AD; }
        .ai-tarix li.siz { background: ${T2.ok}; }
        .ai-tarix li.komp { background: ${T2.err}; }
        .ai-oyin { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 18px; }
        .ai-oyin-ong { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
        .ai-oyin-qarshi { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px; }
        .ai-oyin-siz { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .ai-oyin-yorliq { font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: ${T2.ink2}; text-align: center; }
        .ai-oyin-orta { display: flex; align-items: center; justify-content: center; min-height: 150px; }
        .ai-vs { display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 50%; background: ${T2.ink}; color: #FFFFFF; font-weight: 800; font-size: 16px; }
        .ai-sanoq-soz { font: 800 34px 'Manrope', sans-serif; color: ${T2.ink}; text-align: center; line-height: 1.05; animation: ai-soz 0.5s cubic-bezier(.2,1.4,.4,1); }
        .ai-sanoq-soz.oxirgi { font-size: 26px; color: ${T2.accent}; }
        @keyframes ai-soz { 0% { transform: scale(0.4); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        .ai-oyin.sanoqda .ai-kam-ekran { box-shadow: inset 0 0 0 4px ${T2.accent}; }
        .ai-komp { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .ai-komp-karta { display: flex; align-items: center; justify-content: center; width: 138px; height: 156px; border-radius: 18px; background: repeating-linear-gradient(45deg, #2C3B66 0 12px, #26345C 12px 24px); border: 4px solid #FFFFFF; box-shadow: 0 16px 30px -18px rgba(${T2.shadowBase}, 0.8); }
        .ai-komp.kutmoqda .ai-komp-karta { animation: ai-silkin 0.5s ease-in-out infinite; }
        @keyframes ai-silkin { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-4deg); } 75% { transform: rotate(4deg); } }
        .ai-komp.ochiq .ai-komp-karta { background: ${T2.paper}; animation: ai-ochildi 0.45s ease; }
        .ai-komp-karta .ai-belgi { width: 104px; height: 104px; }
        .ai-komp-q { font: 800 56px 'Manrope', sans-serif; color: rgba(255, 255, 255, 0.85); }
        .ai-komp-nomi { font-size: 16px; color: ${T2.ink}; min-height: 22px; }
        .ai-raund { display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 16px; border: 2px solid; animation: ai-raund 0.4s ease; }
        @keyframes ai-raund { 0% { transform: translateY(8px); opacity: 0; } 100% { transform: none; opacity: 1; } }
        .ai-raund.siz { background: #E6F5EC; border-color: ${T2.ok}; }
        .ai-raund.komp { background: #FDECEA; border-color: #D8452F; }
        .ai-raund.durang, .ai-raund.qayta { background: ${T2.paper}; border-color: ${T2.line}; }
        .ai-raund.qayta { border-color: #E8A13A; background: #FFF6E6; }
        .ai-raund-kadr { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 3px; flex: none; }
        .ai-raund-kadr img { width: 72px; height: 72px; border-radius: 12px; object-fit: cover; border: 2px solid #FFFFFF; box-shadow: 0 4px 12px -6px rgba(0, 0, 0, 0.5); }
        .ai-raund-kadr figcaption { font-size: 10.5px; font-weight: 800; color: ${T2.ink2}; }
        .ai-raund-belgi { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: none; }
        .ai-raund-belgi .ai-belgi { width: 56px; height: 56px; }
        .ai-raund-belgi small { font-size: 11.5px; font-weight: 800; color: ${T2.ink2}; white-space: nowrap; }
        .ai-raund-m { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .ai-raund-m b { font: 800 22px 'Manrope', sans-serif; color: ${T2.ink}; }
        .ai-raund.siz .ai-raund-m b { color: #1F7A45; }
        .ai-raund.komp .ai-raund-m b { color: #B3321D; }
        .ai-raund-m span { font-size: 14px; font-weight: 600; color: ${T2.ink2}; }
        .lesson-root p.ai-qoida { font-size: 13px; font-weight: 700; color: ${T2.ink2}; text-align: center; }
        .ai-oyin-yakun { display: flex; align-items: center; justify-content: space-between; gap: 12px 16px; flex-wrap: wrap; padding: 14px 18px; border-radius: 16px; background: ${OLAM.tablo}; color: #FFFFFF; }
        .ai-oyin-yakun.yutdi { background: linear-gradient(120deg, ${OLAM.tablo}, #3A2C0C); }
        .ai-oyin-yakun-m { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .ai-oyin-yakun-m b { font-size: 20px; color: ${OLAM.tabloRaqam}; }
        .ai-oyin-yakun-m span { font-size: 13.5px; color: #C9CED8; }
        .ai-oyin-yakun-t { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .ai-doska-blok { display: flex; flex-direction: column; gap: 8px; }
        .lesson-root p.ai-doska-yo { font-size: 14px; font-weight: 600; color: ${T2.ink2}; }
        /* IT olami */
        .ai-ish-karta { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border-radius: 16px; background: ${T2.paper}; border: 1px solid ${T2.line}; }
        .ai-ish-matn { font-size: 18px; font-weight: 800; color: ${T2.ink}; line-height: 1.35; }
        .ai-tel-joy { display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .ai-tel-uy { max-width: 250px; }
        .ai-tel-uy .ai-tel-ekran { height: 424px; min-height: 0; background: linear-gradient(160deg, #3B5BDB, #7048E8 55%, #9C36B5); }
        .ai-uy { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 26px 16px 12px; }
        .ai-uy-tor { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px 10px; }
        .ai-ilova { display: flex; flex-direction: column; align-items: center; gap: 6px; border: 0; background: transparent; cursor: pointer; padding: 0; font: inherit; }
        .ai-ilova:disabled { cursor: default; }
        .ai-ilova-i { display: flex; align-items: center; justify-content: center; width: 54px; height: 54px; border-radius: 15px; box-shadow: 0 6px 12px -6px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.25); transition: transform 0.15s; }
        .ai-ilova:hover:not(:disabled) .ai-ilova-i { transform: scale(1.07); }
        .ai-ilova-svg { width: 32px; height: 32px; }
        .ai-ilova-n { font-size: 11px; font-weight: 700; color: #FFFFFF; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4); text-align: center; line-height: 1.2; }
        .ai-ilova.chayqal .ai-ilova-i { animation: rz-shake 0.4s ease; }
        .ai-uy-chiziq { align-self: center; width: 110px; height: 5px; border-radius: 3px; background: rgba(255, 255, 255, 0.8); }
        .ai-ilova-ochiq { flex: 1; display: flex; animation: ai-ilova-och 0.4s cubic-bezier(.2, .9, .3, 1.1) both; }
        @keyframes ai-ilova-och { from { opacity: 0; transform: scale(0.3); } to { opacity: 1; transform: none; } }
        .lesson-root p.ai-namuna-izoh { font-size: 12.5px; font-weight: 600; color: ${T2.ink2}; text-align: center; }
        .ai-is { flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px; background: #FFFFFF; color: #111; }
        .ai-is-bosh { font-size: 18px; font-weight: 800; }
        .ai-is.qulf { align-items: center; justify-content: center; background: linear-gradient(180deg, #102A43, #1B4965); color: #FFFFFF; }
        .ai-is-soat { font-size: 46px; font-weight: 300; }
        .ai-is-yuz { width: 86px; height: 86px; border-radius: 22px; display: flex; align-items: center; justify-content: center; background: rgba(31, 157, 87, 0.25); animation: ai-yuz 1.4s ease both; }
        .ai-is-yuz .ai-ilova-svg { width: 60px; height: 60px; }
        @keyframes ai-yuz { 0% { background: rgba(255, 255, 255, 0.1); } 60%, 100% { background: rgba(31, 157, 87, 0.55); } }
        .ai-is-qulf { width: 26px; height: 26px; }
        .ai-is-ochildi { font-weight: 800; color: #7CE3A6; }
        .ai-is-papka { display: flex; gap: 6px; }
        .ai-is-papka span { padding: 4px 10px; border-radius: 14px; background: #F1F3F5; font-size: 12px; font-weight: 700; }
        .ai-is-papka span.on { background: #FFE8CC; color: #D9480F; }
        .lesson-root .ai-is-xatlar { list-style: none; display: flex; flex-direction: column; gap: 6px; }
        .ai-is-xatlar li { display: flex; flex-direction: column; gap: 1px; padding: 8px; border-radius: 10px; background: #F8F9FA; font-size: 12px; }
        .ai-is-xatlar li b { font-size: 12.5px; }
        .ai-is-xatlar li.ketadi { animation: ai-spamga 1.8s ease 0.6s forwards; background: #FFF0F0; }
        @keyframes ai-spamga { 60% { transform: translateX(0); opacity: 1; } 100% { transform: translate(40%, -150%) scale(0.4); opacity: 0; } }
        .ai-is.klav { background: ${OLAM.chat}; padding: 0; justify-content: flex-end; }
        .ai-is-chat { flex: 1; padding: 12px; }
        .ai-is-p { display: inline-block; padding: 7px 11px; border-radius: 4px 14px 14px 14px; background: #FFFFFF; font-size: 13px; }
        .ai-is-input { margin: 0 8px 6px; padding: 8px 12px; border-radius: 18px; background: #FFFFFF; font-size: 13px; }
        .ai-is-input i { display: inline-block; width: 2px; height: 14px; margin-left: 2px; vertical-align: -2px; background: #2F80ED; animation: ai-miltillash 1s infinite; }
        .ai-is-taklif { display: grid; grid-template-columns: 1fr 1fr 1fr; background: #D3D7DE; padding: 7px 4px; font-size: 12px; text-align: center; }
        .ai-is-taklif b { border-left: 1px solid #B8BDC6; border-right: 1px solid #B8BDC6; }
        .ai-is-tugmalar { display: flex; flex-direction: column; gap: 5px; padding: 6px 3px 10px; background: #D3D7DE; }
        .ai-is-tugmalar div { display: flex; justify-content: center; gap: 3px; }
        .ai-is-tugmalar i { width: 18px; height: 26px; border-radius: 4px; background: #FFFFFF; box-shadow: 0 1px 0 #8E949E; font-style: normal; font-size: 11px; display: flex; align-items: center; justify-content: center; }
        .ai-is.tarj { padding: 0; background: #2B3A2F; }
        .ai-is-devor { flex: 1; display: flex; align-items: center; justify-content: center; background: repeating-linear-gradient(0deg, #6B5B4D 0 18px, #5E4F42 18px 20px); }
        .ai-is-belgi { position: relative; padding: 14px 18px; border-radius: 8px; background: #1F8A4C; border: 3px solid #FFFFFF; color: #FFFFFF; font-weight: 800; font-size: 26px; letter-spacing: 0.08em; }
        .ai-is-belgi .tarjima { position: absolute; inset: -3px; display: flex; align-items: center; justify-content: center; border-radius: 8px; background: #1F8A4C; border: 3px solid #FFD43B; font-size: 19px; animation: ai-tarjima 1.6s ease 0.6s both; }
        @keyframes ai-tarjima { from { opacity: 0; } to { opacity: 1; } }
        .ai-is-til { display: flex; justify-content: center; gap: 8px; padding: 10px; background: #FFFFFF; font-size: 12px; font-weight: 700; }
        .ai-is-til i { font-style: normal; color: #2F80ED; }
        .ai-is.kam { position: relative; padding: 0; background: #111; align-items: center; justify-content: center; }
        .ai-is-portret { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 2; padding: 3px 10px; border-radius: 12px; background: #FFD43B; color: #111; font-size: 11.5px; font-weight: 800; }
        .ai-is-fon { position: absolute; inset: 0; background: linear-gradient(180deg, #4C6EF5 0 35%, #2B8A3E 35%); filter: blur(5px); }
        .ai-is-fon i { position: absolute; bottom: 64%; width: 30%; height: 18%; background: #DEE2E6; }
        .ai-is-fon .t1 { left: 4%; } .ai-is-fon .t2 { left: 38%; height: 24%; } .ai-is-fon .t3 { left: 72%; }
        .ai-is-top { position: relative; z-index: 1; width: 96px; height: 96px; filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.45)); }
        .ai-is-tugma { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); width: 46px; height: 46px; border-radius: 50%; border: 4px solid #FFFFFF; background: rgba(255, 255, 255, 0.3); }
        .ai-ilova-ochiq { position: relative; }
        .ai-is-ai { position: absolute; left: 8px; right: 8px; bottom: 10px; z-index: 5; display: flex; align-items: center; gap: 7px; padding: 7px 10px; border-radius: 12px; background: rgba(14, 16, 22, 0.86); color: #FFFFFF; font-size: 12px; font-weight: 800; line-height: 1.3; box-shadow: 0 8px 18px -8px rgba(0, 0, 0, 0.6); animation: ai-is-ai 0.5s 0.35s both; }
        .ai-is-ai i { flex: none; width: 9px; height: 9px; border-radius: 50%; background: #3BD27A; box-shadow: 0 0 0 4px rgba(59, 210, 122, 0.25); animation: ai-miltillash 1.2s ease-in-out infinite; }
        @keyframes ai-is-ai { from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; } }
        .ai-is.rasmli { padding: 0; position: relative; overflow: hidden; }
        .ai-is-foto { position: absolute; inset: 0; overflow: hidden; }
        .ai-is-foto img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .ai-is-foto.portret img { object-position: 50% 8%; }
        .ai-is-foto.portret .fon { animation: ai-xira 1.4s 0.3s ease forwards; }
        .ai-is-foto.portret .asosiy { -webkit-mask-image: radial-gradient(ellipse 32% 46% at 50% 46%, #000 62%, transparent 78%); mask-image: radial-gradient(ellipse 32% 46% at 50% 46%, #000 62%, transparent 78%); }
        @keyframes ai-xira { from { filter: blur(0); transform: scale(1); } to { filter: blur(7px); transform: scale(1.06); } }
        .ai-is-ramka { position: absolute; left: 24%; right: 24%; top: 6%; bottom: 22%; border: 2.5px solid #FFD43B; border-radius: 14px; opacity: 0; animation: ai-ramka 0.5s 0.2s ease forwards; }
        @keyframes ai-ramka { from { opacity: 0; transform: scale(1.15); } to { opacity: 1; transform: none; } }
        .ai-is.kam .ai-is-tugma { position: absolute; bottom: 52px; left: 50%; transform: translateX(-50%); z-index: 3; }
        .ai-is.qulf.rasmli .ai-is-soat { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 3; color: #FFFFFF; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6); }
        .ai-is-foto.yuz::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10, 20, 35, 0.35), transparent 30%, transparent 60%, rgba(10, 20, 35, 0.6)); }
        .ai-is-skan { position: absolute; left: 18%; right: 18%; top: 16%; bottom: 30%; z-index: 2; border-radius: 22px; box-shadow: 0 0 0 3px rgba(124, 227, 166, 0.95); overflow: hidden; }
        .ai-is-skan i { position: absolute; left: 0; right: 0; height: 3px; background: #7CE3A6; box-shadow: 0 0 12px #7CE3A6; animation: ai-skan 1.1s ease-in-out 2; top: 0; }
        @keyframes ai-skan { 0% { top: 0; } 50% { top: calc(100% - 3px); } 100% { top: 0; } }
        .ai-is.qulf.rasmli .ai-is-ochildi { position: absolute; bottom: 58px; left: 50%; transform: translateX(-50%); z-index: 3; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 14px; background: #1F9D57; color: #FFFFFF; opacity: 0; animation: ai-ramka 0.4s 2.1s ease forwards; }
        .ai-is-ochildi svg { width: 16px; height: 16px; }
        .ai-is-mavzu { align-self: flex-start; font-size: 11px; font-weight: 800; padding: 3px 9px; border-radius: 10px; background: #FFF0EC; color: #C2361B; }
        .ai-is-muqova img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .ai-topilgan { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; list-style: none; margin: 0; padding: 0; max-width: 300px; }
        .ai-topilgan li { display: grid; place-items: center; aspect-ratio: 1; border-radius: 12px; border: 2px dashed ${T2.line}; }
        .ai-topilgan li.bor { border: 0; animation: ai-ramka 0.35s ease; }
        .ai-topilgan .ai-ilova-i { width: 100%; height: 100%; border-radius: 12px; display: grid; place-items: center; }
        .ai-topilgan .ai-ilova-svg { width: 62%; height: 62%; }
        .ai-topilgan-bosh { font: 800 12px 'JetBrains Mono', monospace; color: ${T2.ink2}; }
        .ai-is-vk { display: flex; flex-direction: column; gap: 4px; font-size: 12px; font-weight: 700; }
        .ai-is-muqova { position: relative; display: block; height: 62px; border-radius: 10px; background: linear-gradient(180deg, #74C0FC 0 30%, #37B24D 30%); overflow: hidden; }
        .ai-is-muqova b { position: absolute; right: 8px; bottom: 6px; width: 0; height: 0; border-left: 12px solid #FFFFFF; border-top: 8px solid transparent; border-bottom: 8px solid transparent; }
        .ai-maosh { display: flex; flex-direction: column; gap: 8px; }
        .lesson-root p.ai-maosh-kirish { font-size: 15px; font-weight: 700; color: ${T2.ink}; }
        /* Viktorina */
        .ai-yakun-cta { display: flex; flex-direction: column; gap: 10px; }
        .ai-yakun-cta-past { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
        .ai-viktorina-nat { font-size: 15px; font-weight: 800; color: ${T2.ok}; }
        .ai-viktorina-nat.bosh { color: ${T2.ink2}; font-weight: 600; }
        /* Karta */
        .ai-reja-karta { display: flex; justify-content: center; }
        .ai-reja-karta .ai-karta { max-width: 340px; }
        .ai-karta { position: relative; width: 100%; max-width: 360px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; padding: 20px 20px 16px; border-radius: 26px; background: linear-gradient(150deg, ${OLAM.kartaFon2}, ${OLAM.kartaFon}); color: #FFFFFF; box-shadow: 0 26px 40px -24px rgba(22, 35, 63, 0.9), inset 0 0 0 3px ${OLAM.kartaChet}; }
        .ai-karta-namuna { position: absolute; top: 14px; right: 14px; padding: 3px 9px; border-radius: 8px; background: rgba(255, 255, 255, 0.18); font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; }
        .ai-karta-bosh { display: flex; align-items: center; gap: 10px; }
        .ai-karta-bosh b { display: block; font-size: 22px; font-weight: 800; }
        .ai-karta-ai { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 12px; background: rgba(255, 255, 255, 0.12); color: ${OLAM.kartaChet}; }
        .ai-karta-ai .ai-ai-belgi { width: 24px; height: 24px; }
        .ai-karta-nom { display: block; font-size: 15px; font-weight: 700; color: ${OLAM.kartaChet}; }
        .ai-karta-y { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255, 255, 255, 0.65); }
        .ai-karta-turlar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
        .ai-karta-tur { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 4px; border-radius: 12px; background: rgba(255, 255, 255, 0.08); text-align: center; }
        .ai-karta-b { display: flex; align-items: center; justify-content: center; width: 46px; height: 46px; border-radius: 50%; background: #FFFFFF; }
        .ai-karta-b .ai-belgi { width: 36px; height: 36px; }
        .ai-karta-tur b { font-size: 12.5px; font-weight: 800; line-height: 1.2; }
        .ai-karta-tur small { font-size: 11px; color: rgba(255, 255, 255, 0.7); }
        .lesson-root .ai-karta-q { list-style: none; display: flex; flex-direction: column; gap: 5px; }
        .ai-karta-q li { position: relative; padding-left: 14px; font-size: 13px; font-weight: 600; line-height: 1.35; }
        .ai-karta-q li::before { content: ''; position: absolute; left: 0; top: 6px; width: 6px; height: 6px; border-radius: 50%; background: ${OLAM.kartaChet}; }
        .ai-karta-pas { display: flex; flex-direction: column; gap: 1px; padding-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.18); }
        .ai-karta-pas b { font-size: 15px; font-weight: 800; }
        .ai-karta-pas span { font-size: 11.5px; color: rgba(255, 255, 255, 0.7); }
        .ai-karta-ekran { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 22px; align-items: start; }
        .ai-karta-joy { display: flex; flex-direction: column; gap: 8px; }
        .ai-karta-o.chaqnadi .ai-karta { animation: ai-karta-ch 0.6s ease; }
        @keyframes ai-karta-ch { 30% { box-shadow: 0 0 0 10px rgba(231, 198, 106, 0.6), inset 0 0 0 3px ${OLAM.kartaChet}; } }
        .ai-karta-amal .q-btn { align-self: flex-start; }
        .ai-maydon { display: flex; flex-direction: column; gap: 5px; }
        .ai-maydon > span { font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: ${T2.ink2}; }
        .ai-maydon input { min-height: 46px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid ${T2.line}; background: ${T2.paper}; font: 600 16px 'Manrope', sans-serif; color: ${T2.ink}; }
        .ai-maydon input:focus { outline: none; border-color: ${T2.accent}; box-shadow: 0 0 0 3px ${T2.accentSoft}; }
        .ai-maydon small { font-size: 12.5px; color: ${T2.ink2}; }
        .lesson-root p.ai-saqlandi { font-size: 15px; font-weight: 800; color: ${T2.ok}; }
        .ai-qr-blok { display: flex; flex-direction: column; gap: 6px; }
        /* Telefon va tor ekran */
        @media (max-width: 860px) {
          .ai-savat-juft { grid-template-columns: 1fr 1fr; }
          .ai-karta-ekran { grid-template-columns: 1fr; }
          .ai-oyin { grid-template-columns: 1fr; justify-items: stretch; }
          .ai-oyin-siz { width: 100%; }
          .ai-tel-chat .ai-tel-ekran { height: 290px; }
          .ai-oyin-orta { min-height: 56px; }
          .ai-sanoq-soz { font-size: 28px; }
          .ai-raund { flex-wrap: wrap; }
          .ai-komp { flex-direction: row; }
          .ai-komp-karta { width: 110px; height: 124px; }
          .ai-komp-karta .ai-belgi { width: 76px; height: 76px; }
          .ai-savol { flex-direction: column; align-items: stretch; }
          .ai-savol-p { width: 100%; }
        }
        @media (max-width: 480px) {
          .ai-savat-juft { grid-template-columns: 1fr; }
          .ai-tur-rasmlar img:nth-child(-n+2) { display: none; }
          .ai-tablo { gap: 8px; padding: 8px 12px; }
          .ai-tablo-t b { font-size: 26px; }
          .ai-oyin-tepa { justify-content: center; }
          .ai-hisob { font-size: 72px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-kam-nuqta, .ai-yoz-btn.on .ai-yoz-nuqta, .ai-foiz-chiziq.titra i, .ai-hisob, .ai-kam-chaqnash, .ai-chat-kel, .ai-chat-sinov, .ai-muhr, .ai-tur-rasmlar img, .ai-savat-sozlar i,
          .ai-ilova-ochiq, .ai-is-ai, .ai-is-ai i, .ai-is-foto.portret .fon, .ai-is-ramka, .ai-is-skan i, .ai-is.qulf.rasmli .ai-is-ochildi, .ai-topilgan li.bor, .ai-is-yuz, .ai-is-xatlar li.ketadi, .ai-is-belgi .tarjima, .ai-komp.ochiq .ai-komp-karta, .ai-karta-o.chaqnadi .ai-karta, .ai-pufak, .ai-is-input i, .ai-model::before { animation: none !important; }
          .ai-is-ramka, .ai-is.qulf.rasmli .ai-is-ochildi, .ai-is-ai { opacity: 1 !important; }
          .ai-is-foto.portret .fon { filter: blur(7px); }
          .ai-chat-kel, .ai-tur-chiziq i, .ai-foiz-chiziq i, .ai-organ-chiziq > span i { transition: none !important; }
        }
        .btn-white-accent { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; background: ${T2.paper}; color: ${T2.accent}; border: none; border-radius: 12px; letter-spacing: 0.01em; box-shadow: 0 8px 22px -4px rgba(255,79,40,0.35), 0 0 0 1px rgba(255,79,40,0.12); }
        .btn-white-accent:hover:not(:disabled) { background: ${T2.accent}; color: #fff; box-shadow: 0 12px 28px -6px rgba(255,79,40,0.55); }
        .btn-white-accent:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: 0 4px 12px -4px rgba(${T2.shadowBase},0.14); }
        .btn-ghost { font-family: 'Manrope', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; background: transparent; color: ${T2.ink}; border: none; border-radius: 12px; box-shadow: none; }
        .btn-ghost:hover:not(:disabled) { background: ${T2.paper}; box-shadow: 0 6px 18px -6px rgba(${T2.shadowBase},0.18); }
        .btn-ghost:disabled { opacity: 0.4; cursor: not-allowed; }

        /* === MENTOR === */
        .mentor { display: flex; gap: 12px; align-items: flex-start; }
        .zoomable { position: relative; }
        .zoomable.z-float > .zoom-btn { visibility: hidden; } /* ⛶ bo'sh joy ustida osilmasin (ZBTN, 159-qonun) */
        .flow-label:has(+ .zoomable.z-empty) { display: none; } /* bo'sh ustun ustida yorliq yolg'iz osilmasin (bridge 40-band, F-0926-01) */
        .zoom-btn { position: absolute; top: 6px; right: 6px; z-index: 5; width: 30px; height: 30px; border-radius: 8px; border: none; background: rgba(255,255,255,0.82); color: ${T2.ink2}; font-size: 14px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px -4px rgba(${T2.shadowBase},0.22); transition: all 0.2s; }
        .zoom-btn:hover { background: ${T2.paper}; color: ${T2.accent}; transform: scale(1.08); }
        /* F-1004-12: ⛶ matn ustiga tushmasin. Keng ekranda tugma kontentdan tashqarida, o'ng chetda turadi;
           torroq ekranda ichkarida qoladi va o'ng ustunning birinchi yorlig'iga o'ngdan 40 px joy beriladi. */
        @media (min-width: 1200px) { .zoomable:not(.zoom-on) > .zoom-btn { top: 0; right: -42px; } .zoomable.z-float:not(.zoom-on) > .zoom-btn { visibility: visible; } }
        @media (max-width: 1199px) { .zoomable:not(.z-float):not(.zoom-on) > .split > :last-child > :is(p, h2, h3, h4, .eyebrow, .flow-label, .note-h):first-child, .zoomable:not(.z-float):not(.zoom-on) > .zoom-btn + :is(p, h2, h3, h4, .eyebrow, .flow-label, .note-h) { padding-right: 40px; } }
        .zoom-backdrop { position: fixed; inset: 0; background: rgba(14,14,16,0.55); z-index: 1000; animation: fade-step 0.25s ease; }
        /* F-1127-07: kattalashgan holat — ekran o'rtasida, tabiiy kengligida, --zs marta kattalashtirilgan; tugma (×) o'z o'lchamida qoladi */
        .zoomable.zoom-on { position: fixed; z-index: 1001; top: 50%; left: 50%; box-sizing: content-box; width: var(--zw); max-width: none; margin: 0; padding: 14px; transform: translate(-50%, -50%) scale(var(--zs)); transform-origin: center; background: ${T2.bg}; border-radius: 18px; box-shadow: 0 30px 80px -20px rgba(${T2.shadowBase}, 0.55); animation: zoom-kir 0.2s ease-out; }
        .zoomable.zoom-on > .zoom-btn { top: 6px; right: 6px; visibility: visible; transform: scale(calc(1 / var(--zs))); transform-origin: top right; }
        .zoomable.z-foydasiz:not(.zoom-on) > .zoom-btn { display: none; }
        @keyframes zoom-kir { from { opacity: 0; } to { opacity: 1; } }
        @keyframes zoom-pop { from { opacity: 0; transform: translate(-50%,-50%) scale(0.93); } to { opacity: 1; transform: translate(-50%,-50%) scale(1); } }
        .mentor-ava { width: 40px; height: 40px; border-radius: 50%; overflow: hidden; flex-shrink: 0; background: ${T2.accentSoft}; box-shadow: 0 4px 12px -4px rgba(${T2.shadowBase},0.28); }
        .mentor-ava img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .mentor-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
        .mentor-name { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 13px; color: ${T2.accent}; letter-spacing: 0.01em; }
        .mentor-msg { background: ${T2.paper}; border-radius: 4px 14px 14px 14px; padding: 13px 16px; color: ${T2.ink}; box-shadow: 0 6px 18px -6px rgba(${T2.shadowBase},0.16); }

        /* === HOOK OPSIYALARI (radio) === */
        .hook-ack { margin: 2px 0 0; font-family: 'Manrope', sans-serif; font-weight: 500; font-size: clamp(13px,1.5vw,14.5px); color: ${T2.ink2}; }


        .h-title { font-size: clamp(22px,4vw,36px); letter-spacing: -0.015em; text-wrap: balance; }
        .h-ask { font-size: clamp(19px,2.6vw,27px); line-height: 1.32; letter-spacing: -0.01em; text-wrap: balance; }
        .body { font-size: clamp(14px,1.6vw,16px); line-height: 1.5; }
        .eyebrow { font-size: clamp(11px,1.3vw,12px); letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600; }
        .small { font-size: clamp(12.5px,1.4vw,13.5px); }

        /* === STAGE === */
        .stage { max-width: 1100px; margin: 0 auto; height: calc(100dvh / var(--lz, 1)); display: flex; flex-direction: column; }
        .stage-header { flex-shrink: 0; background: ${T2.bg}; padding-top: clamp(12px,2vw,18px); padding-bottom: clamp(8px,1.5vw,12px); }
        .stage-content { flex: 1; min-height: 0; padding-top: clamp(10px,1.7vw,16px); padding-bottom: clamp(17px,3.4vw,34px); display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; }
        .stage-content.narrow { max-width: 680px; width: 100%; margin: 0 auto; }
        .stage-nav { flex-shrink: 0; background: ${T2.bg}; border-top: 1px solid rgba(167,166,162,0.25); padding-top: clamp(12px,2vw,15px); padding-bottom: clamp(12px,2vw,15px); display: flex; gap: 12px; align-items: center; }
        .chrome { display: flex; align-items: center; justify-content: space-between; }
        .chrome-left { display: flex; align-items: center; gap: 10px; color: ${T2.ink2}; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: ${T2.accent}; box-shadow: 0 0 8px rgba(255,79,40,0.55); }
        .progress-track { height: 3px; background: rgba(167,166,162,0.25); width: 100%; margin-bottom: 12px; border-radius: 99px; }
        .progress-bar { height: 100%; background: ${T2.accent}; transition: width 0.5s cubic-bezier(.4,0,.2,1); border-radius: 99px; box-shadow: 0 0 10px rgba(255,79,40,0.55), 0 0 3px rgba(255,79,40,0.4); }
        .frame-soft { background: ${T2.accentSoft}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(255,79,40,0.22); }
        .frame-success { background: ${T2.okFon}; border-radius: 12px; padding: clamp(14px,2.5vw,20px); box-shadow: 0 6px 16px -6px rgba(31,122,77,0.22); }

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
        .ring-num { font-family: 'Fraunces', serif; font-size: 30px; font-weight: 400; line-height: 1; } .ring-den { color: ${T2.ink2}; font-size: 20px; } .ring-lbl { font-size: 10px; color: ${T2.ink2}; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 3px; }
        .card { background: ${T2.paper}; border-radius: 16px; padding: 18px 20px; box-shadow: 0 8px 22px -6px rgba(${T2.shadowBase},0.14); }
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
        .mentor-cue { font-family: 'Manrope'; font-weight: 600; font-size: 11px; color: ${T2.accent}; letter-spacing: 0.01em; }
        .lp-step:hover:not(.on) { box-shadow: 0 8px 18px -7px rgba(${T2.shadowBase},0.24); }
        .lp-step.on { background: ${T2.okFon}; color: ${T2.ok}; box-shadow: inset 0 0 0 1.5px ${T2.ok}55; }
        .lp-step.on .lp-check { background: ${T2.ok}; color: #fff; box-shadow: none; animation: lp-check-pop 0.34s cubic-bezier(.3,1.5,.5,1); }
        @keyframes lp-check-pop { 0% { transform: scale(0.7); } 45% { transform: scale(1.3); } 100% { transform: scale(1); } }
        @keyframes lp-done-pop { 0% { transform: scale(1); } 32% { transform: scale(1.05) translateY(-2px); } 60% { transform: scale(0.98); } 100% { transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { .lp-step.on .lp-check, .lp-done-btn.is-done { animation: none !important; } }
        .lp-mstats { background: ${T2.accentSoft}; border-radius: 12px; padding: 13px 15px; display: flex; flex-direction: column; gap: 6px; }

        /* === 🃏 FLASHCARDS — qolipda: QKartochka (DE-204) === */

        /* === 🔤 KOD-ATAMA CHIP (fmtCode) === */
        .qcode { font-family: 'JetBrains Mono', monospace; font-feature-settings: "liga" 0, "calt" 0; font-weight: 700; font-size: 0.92em; background: rgba(20,17,14,0.08); border-radius: 6px; padding: 1px 6px; white-space: nowrap; }

        /* === Konfetti (yakun bayrami) === */
        .confetti { position: fixed; inset: 0; pointer-events: none; z-index: 1200; overflow: hidden; }
        .confetti-bit { position: absolute; top: -24px; opacity: 0; will-change: transform, opacity; animation-name: confetti-fall; animation-timing-function: cubic-bezier(.25,.6,.45,1); animation-iteration-count: 1; animation-fill-mode: forwards; box-shadow: 0 2px 6px -2px rgba(${T2.shadowBase},0.3); }
        @keyframes confetti-fall { 0% { transform: translateY(-24px) rotate(0deg); opacity: 0; } 8% { opacity: 1; } 55% { transform: translateY(48vh) translateX(22px) rotate(320deg); } 100% { transform: translateY(104vh) translateX(-12px) rotate(680deg); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .confetti { display: none; } }

        /* === 🏆 PODIUM / STATISTIKA SAHIFASI === */
        .pod-stage { display: flex; align-items: flex-end; justify-content: center; gap: clamp(10px,2vw,20px); padding-top: 8px; }
        .pod-medal { font-size: clamp(26px,4vw,38px); line-height: 1; }
        .pod-name { font-family: 'Manrope'; font-weight: 800; font-size: clamp(13px,1.8vw,16px); color: ${T2.ink}; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pod-score { font-size: clamp(11px,1.4vw,12.5px); color: ${T2.ink2}; }
        .pod-bar { width: 100%; border-radius: 10px 10px 0 0; background: linear-gradient(180deg, ${T2.accent}, ${T2.accent}BB); box-shadow: 0 8px 20px -8px rgba(${T2.shadowBase},0.35); }
        .pod-1 .pod-bar { height: clamp(74px,11vw,120px); }
        .pod-2 .pod-bar { height: clamp(52px,8vw,86px); background: linear-gradient(180deg, ${T2.ink2}, ${T2.ink2}); }
        .pod-3 .pod-bar { height: clamp(38px,6vw,62px); background: linear-gradient(180deg, #C98A3D, #DDA55C); }
        .pod-col.me .pod-name { color: ${T2.ok}; }
        .pod-my { margin: 0; text-align: center; font-family: 'Manrope'; font-size: 14px; color: ${T2.ink2}; }
        .pod-my b { color: ${T2.ok}; } /* 11.16: o'quvchining O'Z natijasi YASHIL (qizil faqat xato javob uchun) */
        .pod-list { display: flex; flex-direction: column; gap: 4px; max-height: 300px; overflow: auto; }
        .pod-row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; background: rgba(${T2.shadowBase},0.04); }
        .pod-row.me { background: ${T2.okFon}; outline: 1.5px solid ${T2.ok}66; }
        .pod-rank { min-width: 22px; font-size: 12px; font-weight: 700; color: ${T2.ink2}; }
        .pod-row-name { flex: 1; min-width: 0; font-family: 'Manrope'; font-weight: 700; font-size: 14px; color: ${T2.ink}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pod-row-dots { display: flex; gap: 4px; }
        .pod-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(${T2.shadowBase},0.15); }
        .pod-dot.ok { background: ${T2.ok}; }
        .pod-dot.bad { background: ${T2.accent}; }
        .pod-row-score { min-width: 34px; text-align: right; font-size: 12.5px; font-weight: 700; color: ${T2.ink}; }
        .pod-row-time { min-width: 46px; text-align: right; font-size: 11.5px; color: ${T2.ink2}; }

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
        .mstats { background: ${T2.paper}; border: 1.5px solid rgba(${T2.shadowBase},0.12); border-radius: 16px; padding: clamp(14px,2vw,20px); display: flex; flex-direction: column; gap: 12px; box-shadow: 0 10px 30px -12px rgba(${T2.shadowBase},0.18); }
        .mstats-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
        .mstats-lbl { font-family: 'Manrope'; font-weight: 800; font-size: 12.5px; letter-spacing: 0.07em; text-transform: uppercase; color: ${T2.accent}; }
        .mstats-n { font-family: 'Manrope'; font-size: 13.5px; font-weight: 600; color: ${T2.ink2}; }
        .mstats-reveal { font-family: 'Manrope'; font-weight: 700; font-size: 12.5px; background: ${T2.paper}; color: ${T2.accent}; border: 1px solid ${T2.accent}; border-radius: 99px; padding: 7px 14px; cursor: pointer; white-space: nowrap; box-shadow: 0 4px 12px -4px rgba(${T2.shadowBase},0.35); transition: all 0.2s; }
        .mstats-reveal:hover { color: #fff; background: ${T2.accent}; box-shadow: 0 6px 16px -4px rgba(255,79,40,0.5); }
        .mstats-reveal.ready { color: #fff; background: ${T2.accent}; animation: mstats-pulse 1.6s ease-in-out infinite; }
        @keyframes mstats-pulse { 0%,100% { box-shadow: 0 4px 12px -4px rgba(255,79,40,0.5); } 50% { box-shadow: 0 4px 18px 0 rgba(255,79,40,0.55); } }
        .mstats-prog { height: 7px; background: rgba(${T2.shadowBase},0.09); border-radius: 99px; overflow: hidden; }
        .mstats-prog-fill { display: block; height: 100%; border-radius: 99px; background: ${T2.accent}; transition: width 0.6s cubic-bezier(.4,0,.2,1); }
        .mstats-prog-fill.full { background: ${T2.ok}; }
        .mstats-big { display: flex; gap: 10px; flex-wrap: wrap; }
        .mstats-chip { flex: 1; min-width: 96px; display: flex; flex-direction: column; align-items: center; gap: 2px; border-radius: 14px; padding: clamp(10px,1.6vw,14px) 8px; }
        .mstats-chip-n { font-family: 'Manrope'; font-weight: 800; font-size: clamp(24px,3.4vw,34px); line-height: 1; }
        .mstats-chip-t { font-family: 'Manrope'; font-weight: 600; font-size: 12px; }
        .mstats-chip.okc  { background: ${T2.okFon}; } .mstats-chip.okc .mstats-chip-n, .mstats-chip.okc .mstats-chip-t { color: ${T2.ok}; }
        .mstats-chip.badc { background: ${T2.accentSoft}; } .mstats-chip.badc .mstats-chip-n, .mstats-chip.badc .mstats-chip-t { color: ${T2.accent}; }
        .mstats-chip.waitc { background: rgba(${T2.shadowBase},0.06); } .mstats-chip.waitc .mstats-chip-n, .mstats-chip.waitc .mstats-chip-t { color: ${T2.ink2}; }
        .mstats-chip.ansc { background: rgba(255,79,40,0.10); } .mstats-chip.ansc .mstats-chip-n, .mstats-chip.ansc .mstats-chip-t { color: ${T2.accent}; }
        .mstats-hidden { margin: 0; font-family: 'Manrope'; font-size: 12.5px; font-style: italic; color: ${T2.ink2}; }
        .mstats-bars { display: flex; flex-direction: column; gap: 8px; }
        .mstats-row { display: flex; align-items: center; gap: 10px; transition: opacity 0.4s; }
        .mstats-row.dimmed { opacity: 0.4; }
        .mstats-abc { width: 28px; height: 28px; border-radius: 9px; color: #fff; font-family: 'Manrope'; font-weight: 800; font-size: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 3px 8px -3px rgba(${T2.shadowBase},0.3); }
        .mstats-track { flex: 1; height: 16px; background: rgba(${T2.shadowBase},0.07); border-radius: 99px; overflow: hidden; }
        .mstats-fill { display: block; height: 100%; border-radius: 99px; transition: width 0.6s cubic-bezier(.4,0,.2,1); opacity: 0.85; }
        .mstats-count { min-width: 108px; text-align: right; font-size: 12px; font-weight: 600; color: ${T2.ink2}; white-space: nowrap; }
        .mstats-waitrow { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .mstats-wait-lbl { font-family: 'Manrope'; font-weight: 700; font-size: 12px; color: ${T2.ink2}; }
        .mstats-wait-chip { font-family: 'Manrope'; font-weight: 600; font-size: 12px; color: ${T2.ink2}; background: rgba(${T2.shadowBase},0.07); border-radius: 99px; padding: 3px 10px; }
        .mstats-wait-chip.more { color: ${T2.ink2}; }
        .mstats-warn.mstats-warn { margin: 0; font-family: 'Manrope'; font-weight: 600; font-size: 13px; color: ${T2.accent}; background: ${T2.accentSoft}; border-radius: 10px; padding: 9px 12px; }
        .mstats-wait { margin: 0; font-size: 12.5px; color: ${T2.ink2}; font-style: italic; }
        @media (max-width: 560px) { .mstats-count { min-width: 78px; font-size: 11px; } }
        .mstats-verdict-t { margin: 0; font-family: 'Manrope', sans-serif; font-size: clamp(13px,1.6vw,15px); line-height: 1.45; color: ${T2.ink}; }
        .rc-open { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13px,1.6vw,15px); background: ${T2.accent}; color: #fff; border: none; border-radius: 10px; padding: 10px 18px; cursor: pointer; box-shadow: 0 8px 20px -6px rgba(255,79,40,0.5); transition: all 0.2s; }
        .rc-open:hover { transform: translateY(-1px); box-shadow: 0 12px 26px -6px rgba(255,79,40,0.55); }
        .rc-open.soft { background: ${T2.paper}; color: ${T2.accent}; box-shadow: 0 4px 12px -5px rgba(${T2.shadowBase},0.2); }
        .rc-open-mini { align-self: flex-start; margin-top: 10px; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px; background: ${T2.paper}; color: ${T2.accent}; border: none; border-radius: 99px; padding: 8px 14px; cursor: pointer; box-shadow: 0 4px 12px -5px rgba(${T2.shadowBase},0.2); transition: all 0.2s; }
        .rc-open-mini:hover { transform: translateY(-1px); }

        /* === 📖 QAYTA TUSHUNTIRISH (recap overlay) — proyektorga katta shrift === */
        .rc-overlay { position: fixed; inset: 0; z-index: 10005; background: ${T2.bg}; display: flex; flex-direction: column; align-items: center; padding: clamp(14px,3vw,32px); overflow-y: auto; animation: fade-step 0.3s ease-out; font-family: 'Manrope', sans-serif; }
        .rc-head { width: 100%; max-width: 880px; display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .rc-tag { font-weight: 800; font-size: clamp(11px,1.4vw,13px); letter-spacing: 0.1em; text-transform: uppercase; color: ${T2.accent}; background: ${T2.accentSoft}; border-radius: 99px; padding: 6px 14px; white-space: nowrap; }
        .rc-title { font-family: 'Source Serif 4', serif; font-weight: 600; font-size: clamp(16px,2.4vw,22px); color: ${T2.ink}; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .rc-x { background: ${T2.paper}; border: none; border-radius: 10px; width: 36px; height: 36px; font-size: 15px; color: ${T2.ink2}; cursor: pointer; flex-shrink: 0; box-shadow: 0 4px 12px -4px rgba(${T2.shadowBase},0.22); transition: all 0.2s; }
        .rc-x:hover { color: ${T2.accent}; }
        .rc-card { flex: 1; width: 100%; max-width: 880px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: clamp(10px,2.2vw,20px); padding: clamp(16px,3vw,28px) 0; animation: fade-step 0.35s ease-out; }
        .rc-ic { font-size: clamp(44px,8vw,76px); line-height: 1; }
        .rc-h { font-family: 'Source Serif 4', serif; font-weight: 600; font-size: clamp(24px,4.6vw,44px); color: ${T2.ink}; line-height: 1.12; max-width: 800px; margin: 0; }
        .rc-body { font-size: clamp(15px,2.4vw,21px); line-height: 1.55; color: ${T2.ink2}; max-width: 720px; margin: 0; }
        .rc-body b { color: ${T2.ink}; }
        .rc-vis { margin-top: clamp(4px,1vw,10px); display: flex; justify-content: center; width: 100%; }
        .rc-flow { display: flex; align-items: center; justify-content: center; gap: clamp(6px,1.4vw,12px); flex-wrap: wrap; }
        .rc-chip { font-weight: 700; font-size: clamp(13px,2vw,18px); background: ${T2.paper}; color: ${T2.ink}; border-radius: 12px; padding: clamp(8px,1.4vw,13px) clamp(12px,2vw,18px); box-shadow: 0 6px 16px -6px rgba(${T2.shadowBase},0.2); white-space: nowrap; }
        .rc-arr { font-size: clamp(15px,2.2vw,22px); color: ${T2.accent}; font-weight: 800; }
        .rc-ask { font-weight: 600; font-size: clamp(13px,1.8vw,16px); color: ${T2.accent}; background: ${T2.accentSoft}; border-radius: 12px; padding: 10px 18px; max-width: 660px; }
        .rc-nav { width: 100%; max-width: 880px; display: flex; align-items: center; gap: 14px; flex-shrink: 0; padding-top: 8px; }
        .rc-dots { flex: 1; display: flex; justify-content: center; gap: 8px; }
        .rc-dot { width: 10px; height: 10px; border-radius: 99px; background: rgba(167,166,162,0.4); cursor: pointer; transition: all 0.25s; border: none; padding: 0; }
        .rc-dot.fill { background: ${T2.ink2}; }
        .rc-dot.cur { background: ${T2.accent}; width: 26px; }
        .rc-btn { font-family: 'Manrope', sans-serif; font-weight: 700; font-size: clamp(13px,1.7vw,16px); border: none; border-radius: 12px; padding: clamp(11px,1.6vw,14px) clamp(18px,2.6vw,26px); cursor: pointer; background: ${T2.accent}; color: #fff; box-shadow: 0 6px 18px -4px rgba(${T2.shadowBase},0.32); transition: all 0.2s; white-space: nowrap; }
        .rc-btn:hover:not(:disabled) { background: ${T2.accent}; }
        .rc-btn:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }
        .rc-btn.ghost { background: transparent; color: ${T2.ink2}; box-shadow: none; }
        .rc-btn.ghost:hover:not(:disabled) { background: ${T2.paper}; color: ${T2.ink}; }
        .rc-btn.done { background: ${T2.ok}; color: #fff; }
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
        @keyframes tap-hint-pulse { 0% { box-shadow: 0 4px 12px -5px rgba(${T2.shadowBase},0.18), 0 0 0 0 rgba(255,79,40,0.4); } 70%,100% { box-shadow: 0 4px 12px -5px rgba(${T2.shadowBase},0.18), 0 0 0 8px rgba(255,79,40,0); } }
        .bnode.on { opacity: 1; transform: scale(1); }
        .bnode.trig.on { box-shadow: inset 0 0 0 1.5px ${T2.accent}, 0 8px 18px -6px rgba(255,79,40,0.3); }
        .bnode.sheet.on { box-shadow: inset 0 0 0 1.5px ${T2.accent}, 0 8px 18px -6px rgba(255,79,40,0.3); }
        .bnode.act.on { background: ${T2.okFon}; box-shadow: inset 0 0 0 1.5px ${T2.ok}, 0 8px 18px -6px rgba(31,122,77,0.3); }
        .bflow-arrow.on { color: ${T2.accent}; opacity: 1; }
        @keyframes think-pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .gear-slot.on { opacity: 1; box-shadow: inset 0 0 0 1.5px ${T2.ok}, 0 6px 16px -6px rgba(31,122,77,0.26); background: ${T2.okFon}; }
        .bot-status.on .bot-status-dot { background: ${T2.ok}; box-shadow: 0 0 8px rgba(31,122,77,0.55); }
        @keyframes bot-status-danger { 0%,100% { box-shadow: 0 5px 14px -7px rgba(${T2.shadowBase},0.16), 0 0 0 1.5px ${T2.err}55; } 50% { box-shadow: 0 5px 14px -7px rgba(${T2.shadowBase},0.16), 0 0 0 5px ${T2.err}22; } }
        .ns-cell.filled { border-style: solid; border-color: ${T2.line}; }
        .ns-cust.ok { box-shadow: inset 0 0 0 1.5px ${T2.ok}; } .ns-cust.ok .ns-cust-msg { color: ${T2.ok}; }
        @keyframes ns-dots-pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes rz-shake { 0%,100% { transform: none; } 25% { transform: translateX(-4px); } 50% { transform: translateX(4px); } 75% { transform: translateX(-3px); } }
        .itm-card.on { box-shadow: inset 0 0 0 2px ${T2.accent}, 0 8px 18px -8px rgba(255,79,40,0.3); }

        /* to'g'ri terilganda — qadamlar KETMA-KET tasdiqlanadi (yuqoridan pastga to'lqin) */
        /* SNAP — bo'lak slotga tushganda "qulflandi" hissi (fill-mode YO'Q — sudrash transform'i erkin qolsin) */

        /* tap-hint affordance — bosilmagan kartalar "meni bos" deb pulslaydi (11.7). Bosilgach pulsatsiya TO'XTAYDI = progress signali. */
        /* 11.15 — jonli badge xira, hover'da tiniq (proyektorda xalaqit bermaydi) */
        .live-badge { opacity: 0.4; transition: opacity 0.25s ease, box-shadow 0.25s ease; }
        .live-badge:hover, .live-badge:focus-within { opacity: 1; box-shadow: 0 8px 24px -6px rgba(58,53,48,0.32) !important; }
        @media (hover: none) { .live-badge { opacity: 0.62; } }

        /* ===== 🏙️ SHAHAR KONTENT KOMPONENTLARI (arxitektura darsi) ===== */
        .hook-ack { margin: 2px 0 0; font-family: 'Manrope'; font-weight: 500; font-size: clamp(13px,1.5vw,14.5px); color: ${T2.ink2}; }
        @keyframes rev-in { from { opacity: 0; transform: translateY(-6px) scale(0.96); } to { opacity: 1; transform: none; } }
        .fl-node.done { opacity: 1; background: ${T2.okFon}; box-shadow: inset 0 0 0 1.5px ${T2.ok}; }
        .fl-node.on { opacity: 1; background: ${T2.accentSoft}; box-shadow: inset 0 0 0 2px ${T2.accent}, 0 6px 18px -4px rgba(255,79,40,0.45); transform: translateY(-3px); animation: fl-pulse 1.1s infinite ease-in-out; }
        @keyframes fl-pulse { 0%,100% { box-shadow: inset 0 0 0 2px ${T2.accent}, 0 6px 16px -6px rgba(255,79,40,0.4); } 50% { box-shadow: inset 0 0 0 2px ${T2.accent}, 0 8px 24px -2px rgba(255,79,40,0.65); } }
        @keyframes fl-move { from { left: -7px; opacity: 0; } 25% { opacity: 1; } to { left: calc(100% - 6px); opacity: 1; } }
        .cm-client.on { opacity: 1; box-shadow: inset 0 0 0 1.5px ${T2.ok}, 0 5px 14px -6px rgba(31,122,77,0.26); }
        .agent-step.done { background: ${T2.okFon}; }
        .agent-step.done .as-phase { color: ${T2.ok}; }

        /* S21 — har og'ir animatsiyaga TINCH variant. */
        @media (prefers-reduced-motion: reduce) {
          .itm-card.tap-hint, .gchip.tap-hint, .btn-soft.tap-hint,
          .shake, .fl-node.on { animation: none !important; }
        }
        /* qaytarilgan keyframes (saralashdan keyin) */
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-step { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

      `}</style>
      <CoinCtx.Provider value={coin}>
      <AiCtx.Provider value={aiCtxVal}>
      <AchMissCtx.Provider value={achMissVal}>
      <LiveGateCtx.Provider value={{ locked, live }}>
        <div className="lesson-root">
          {live.mode === "choosing" ? <LiveGate live={live} title={tr2(LESSON_META.lessonTitle)} /> : <>
              <Current screen={screen} storedAnswer={answers[screen]} answers={answers} onAnswer={recordAnswer} onNext={next} onPrev={prev} onFinish={finishLesson} live={live} />
              <LiveBadge live={live} total={TOTAL_SCREENS} />
            </>}
        </div>
      </LiveGateCtx.Provider>
      </AchMissCtx.Provider>
      </AiCtx.Provider>
      </CoinCtx.Provider>
    </LangContext.Provider>;
}

// src/sinov/lms-entry:AiOrgatSinov.jsx
function CcLessonEntry(props) {
  const r = __ccRef(false);
  if (!r.current) {
    r.current = true;
    startLessonRun(props);
  }
  return __ccEl(AiOrgatSinov, props);
}
CcLessonEntry.startRun = startLessonRun;
CcLessonEntry.localStorage = previewLocalStorage;
export {
  CcLessonEntry as default
};
