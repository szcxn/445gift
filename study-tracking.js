(function () {
  "use strict";

  const HISTORY_KEY = "gift445-mistakes-v1";
  const REVIEW_KEY = "gift445-mistake-review-v1";
  const RESET_KEY = "gift445-mistakes-reset-v1";

  function answerMap(value) {
    return Object.assign(Object.create(null), Object.fromEntries(Object.entries(value || {})
      .filter(([id, answer]) => id && typeof answer === "string" && answer)));
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (_) { return null; }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function getResetId() {
    const id = read(RESET_KEY);
    return typeof id === "string" && id ? id : null;
  }

  function historyKey(resetId = getResetId()) {
    return resetId ? `${HISTORY_KEY}:${resetId}` : HISTORY_KEY;
  }

  function reviewKey(resetId = getResetId()) {
    return resetId ? `${REVIEW_KEY}:${resetId}` : REVIEW_KEY;
  }

  function loadHistory(resetId = getResetId()) {
    const history = Object.create(null);
    const saved = read(historyKey(resetId));
    if (saved?.version !== 1 || !saved.entries) return history;
    for (const [id, entry] of Object.entries(saved.entries)) {
      if (!Number.isSafeInteger(entry?.misses) || entry.misses < 1) continue;
      history[id] = {
        misses: entry.misses,
        retries: Number.isSafeInteger(entry.retries) && entry.retries >= 0 ? entry.retries : 0,
        mastered: entry.mastered === true,
        lastMissedAt: Number(entry.lastMissedAt) || 0
      };
    }
    return history;
  }

  function record(history, id, correct, retry = false, now = Date.now()) {
    const previous = history[id];
    if (correct && (!retry || !previous)) return false;
    history[id] = {
      misses: (previous?.misses || 0) + Number(!correct),
      retries: (previous?.retries || 0) + Number(retry),
      mastered: correct,
      lastMissedAt: correct ? previous.lastMissedAt : now
    };
    return true;
  }

  function withHistoryLock(action) {
    const locks = typeof navigator !== "undefined" ? navigator.locks : null;
    return locks?.request
      ? locks.request(HISTORY_KEY, action).catch(action)
      : action();
  }

  function commitHistory(updates, resetId = getResetId()) {
    return withHistoryLock(() => {
      if (resetId !== getResetId()) return true;
      const history = loadHistory(resetId);
      for (const { id, correct, retry, now, seed } of updates) {
        if (seed && (resetId || history[id])) continue;
        record(history, id, correct, retry, now);
      }
      return write(historyKey(resetId), { version: 1, entries: history });
    });
  }

  function loadReview() {
    const saved = read(reviewKey());
    if (saved?.version !== 1 || !Array.isArray(saved.ids)) return null;
    const ids = [...new Set(saved.ids.filter(id => typeof id === "string" && id))];
    if (!ids.length) return null;
    const index = Number.isSafeInteger(saved.index) ? Math.max(0, Math.min(saved.index, ids.length - 1)) : 0;
    return {
      ids,
      index,
      answers: answerMap(saved.answers),
      ...(Number.isSafeInteger(saved.optionLayoutVersion) ? { optionLayoutVersion: saved.optionLayoutVersion } : {})
    };
  }

  function saveReview(review, resetId = getResetId()) {
    return resetId !== getResetId() || write(reviewKey(resetId), { version: 1, ...review });
  }

  function resetMistakes() {
    return withHistoryLock(() => {
      const previous = getResetId();
      const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      if (!write(RESET_KEY, id)) return false;
      // Switch both stores together so an older tab cannot restore the cleared data.
      for (const key of [historyKey(previous), reviewKey(previous)]) {
        try { localStorage.removeItem(key); } catch (_) {}
      }
      return true;
    });
  }

  function summarize(questions, answers, gradingFor) {
    const result = { correct: 0, incorrect: 0, ungraded: 0, unanswered: [], missed: [] };
    for (const question of questions) {
      const { options, correct } = gradingFor(question);
      if (!correct.size) {
        result.ungraded += 1;
        continue;
      }
      const answer = answers[question.id];
      if (!options.has(answer)) {
        result.unanswered.push(question.id);
      } else if (correct.has(answer)) {
        result.correct += 1;
      } else {
        result.incorrect += 1;
        result.missed.push(question.id);
      }
    }
    result.scored = result.correct + result.incorrect + result.unanswered.length;
    result.complete = questions.length > 0 && result.unanswered.length === 0;
    return result;
  }

  window.GIFT445_STUDY_TRACKING = {
    RESET_KEY, getResetId, historyKey, reviewKey, answerMap, loadHistory, commitHistory, record,
    loadReview, saveReview, resetMistakes, summarize
  };
}());
