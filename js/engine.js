/**
 * Local-first learning state for Madeira Deutsch.
 * No network, clock timers, or DOM dependency. Public mutators change the supplied
 * state; callers persist it with saveState after each completed interaction.
 */
export const STORAGE_KEY = 'madeira-deutsch-v1';

const APP_ID = 'madeira-deutsch';
const VERSION = 1;
const MAX_BACKUP_BYTES = 2_000_000;
const MAX_SESSION_BYTES = 200_000;
const MAX_XP = 10_000_000;
const LEVEL_XP = 250;
const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
const FORBIDDEN_KEYS = new Set(['__proto__', 'prototype', 'constructor']);
const CARD_TYPES = new Set(['word', 'phrase', 'dialogue']);
const dayFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Atlantic/Madeira', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function defaultState() {
  return {
    version: VERSION,
    profile: { name: 'Petr', dailyGoal: 50 },
    xp: 0,
    activity: {},
    lessons: {},
    cards: {},
    bookmarks: [],
    lastLessonId: null,
    activeSession: null,
  };
}

/** Use Madeira's calendar day even when the device is travelling elsewhere. */
export function todayKey(now = new Date()) {
  const date = now instanceof Date ? now : new Date(now);
  if (!Number.isFinite(date.getTime())) throw new TypeError('A valid date is required.');
  const parts = Object.fromEntries(dayFormatter.formatToParts(date).map(p => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function addDays(day, offset) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, date + offset)).toISOString().slice(0, 10);
}

function isDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  if (value < '1970-01-01' || value > '2199-12-31') return false;
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isId(value) {
  return typeof value === 'string'
    && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,119}$/.test(value)
    && !FORBIDDEN_KEYS.has(value);
}

function requireId(value) {
  if (!isId(value)) throw new TypeError('A valid lesson or vocabulary ID is required.');
  return value;
}

function getStorage(storage) {
  // Access inside try/catch: Safari can throw when reading localStorage itself.
  const target = storage === undefined ? globalThis.localStorage : storage;
  if (!target || typeof target.getItem !== 'function' || typeof target.setItem !== 'function') {
    throw new Error('Storage unavailable');
  }
  return target;
}

export function loadState(storage) {
  try {
    const raw = getStorage(storage).getItem(STORAGE_KEY);
    if (raw === null || raw === undefined || raw === '') return { state: defaultState(), warning: null };
    const parsed = parseBackup(raw);
    const state = sanitizeState(parsed, undefined, true);
    return { state, warning: null };
  } catch (error) {
    const storageFailure = error?.name === 'SecurityError'
      || error?.message === 'Storage unavailable';
    return {
      state: defaultState(),
      warning: storageFailure
        ? 'This browser cannot save progress right now. You can still practise; export a backup before closing the app.'
        : 'Your saved progress could not be loaded. A fresh session is open; restore an exported backup in Settings if you have one.',
    };
  }
}

export function saveState(state, storage) {
  try {
    const target = getStorage(storage);
    const raw = JSON.stringify(state);
    if (typeof raw !== 'string' || raw.length > MAX_BACKUP_BYTES) throw new Error('State is too large');
    target.setItem(STORAGE_KEY, raw);
    return { ok: true, warning: null };
  } catch {
    return {
      ok: false,
      warning: 'Progress could not be saved in this browser. Export a backup in Settings before closing the app.',
    };
  }
}

function normaliseBase(value) {
  return String(value ?? '')
    .normalize('NFC')
    .trim()
    .toLocaleLowerCase('de-DE')
    .replace(/[\p{P}\p{S}]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
}

function normaliseKeyboard(value) {
  return normaliseBase(value)
    .replace(/ä/gu, 'ae')
    .replace(/ö/gu, 'oe')
    .replace(/ü/gu, 'ue')
    .replace(/ß/gu, 'ss');
}

function withoutArticle(value) {
  return value.replace(/^(der|die|das|ein|eine|einen|einem|einer|eines)\s+/u, '');
}

function levenshtein(a, b) {
  // Only short, plausible near misses need spelling feedback.
  if (a.length > 300 || b.length > 300 || Math.abs(a.length - b.length) > 2) return 99;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

/**
 * Finite answer matching, not an AI grammar judge. Natural variants must appear
 * in alternatives. Case and punctuation are lenient; articles and negation are
 * never silently removed. Plain ae/oe/ue/ss are valid German keyboard forms.
 */
export function checkAnswer(input, expected, alternatives = [], options = {}) {
  const answer = normaliseBase(input);
  if (!answer) return { correct: false, kind: 'empty', message: 'Type your answer first.' };
  const candidates = [expected, ...(Array.isArray(alternatives) ? alternatives : [])]
    .filter(value => typeof value === 'string' && value.trim().length > 0);
  if (!candidates.length) return { correct: false, kind: 'incorrect', message: 'This exercise has no answer to compare.' };

  for (let index = 0; index < candidates.length; index++) {
    if (answer === normaliseBase(candidates[index])) {
      return {
        correct: true,
        kind: index === 0 ? 'exact' : 'alternative',
        message: index === 0 ? 'Richtig! Well done.' : 'Richtig! That is another good way to say it.',
      };
    }
  }

  const keyboardAnswer = normaliseKeyboard(input);
  for (const candidate of candidates) {
    if (keyboardAnswer === normaliseKeyboard(candidate)) {
      return {
        correct: true,
        kind: 'spelling',
        message: 'Richtig! ae, oe, ue and ss are accepted keyboard alternatives.',
      };
    }
  }

  // Optional leniency is narrowly for a missing leading article, never a wrong
  // article. The default makes learners retrieve the noun together with gender.
  if (options.allowMissingArticle === true && !/^(der|die|das|ein|eine|einen|einem|einer|eines)\s/u.test(keyboardAnswer)) {
    for (const candidate of candidates) {
      const normal = normaliseKeyboard(candidate);
      if (withoutArticle(normal) !== normal && keyboardAnswer === withoutArticle(normal)) {
        return { correct: true, kind: 'alternative', message: `Richtig! Remember the full form: ${expected}` };
      }
    }
  }

  const near = candidates.some(candidate => {
    const normal = normaliseKeyboard(candidate);
    const limit = normal.length >= 12 ? 2 : 1;
    return normal.length >= 4 && levenshtein(keyboardAnswer, normal) <= limit;
  });
  return near
    ? { correct: false, kind: 'typo', message: `Almost. Check the spelling and exact meaning: ${expected}` }
    : { correct: false, kind: 'incorrect', message: `A model answer is: ${expected}` };
}

function ensureActivity(state, day) {
  if (!Object.hasOwn(state.activity, day)) state.activity[day] = { xp: 0, answers: 0 };
  return state.activity[day];
}

function grantXp(state, day, requested) {
  const amount = Math.max(0, Math.min(requested, MAX_XP - state.xp));
  state.xp += amount;
  ensureActivity(state, day).xp += amount;
  return amount;
}

function attemptKey(value) {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string' || !value.length || value.length > 180 || /[\u0000-\u001f]/u.test(value)) {
    throw new TypeError('An attempt ID must be a short string.');
  }
  return value;
}

function rememberAttempt(record, id) {
  if (!id) return;
  record.recentAttempts = [...(record.recentAttempts || []), id].slice(-30);
}

/**
 * 10 XP for an independent correct answer, 5 for one answered with a hint.
 * An optional unique attemptId makes repeated submit events/reloads idempotent.
 * Only one independent recall per Madeira day advances the review interval.
 * recognition:true rewards multiple choice/word-bank practice without claiming
 * independent recall. A new recognised card stays due until it is recalled.
 */
export function recordAnswer(state, cardId, correct, options = {}) {
  requireId(cardId);
  if (typeof correct !== 'boolean') throw new TypeError('Answer correctness must be true or false.');
  const {
    now = new Date(), hinted = false, awardXp = true, recognition = false,
    attemptId = null, cardType = 'word',
  } = options;
  if (!CARD_TYPES.has(cardType)) throw new TypeError('Unknown vocabulary card type.');
  const id = attemptKey(attemptId);
  const day = todayKey(now);
  let card = Object.hasOwn(state.cards, cardId) ? state.cards[cardId] : null;
  if (card && id && card.recentAttempts?.includes(id)) return { xpGained: 0, duplicate: true };
  if (!card) {
    card = {
      seen: 0, correct: 0, streak: 0, due: day, interval: 0, lapses: 0,
      cardType, lastAdvanced: null, lastSeen: null, recentAttempts: [],
    };
    state.cards[cardId] = card;
  }
  card.cardType = cardType;
  card.seen += 1;
  card.lastSeen = day;
  if (correct) card.correct += 1;

  if (correct && !hinted && recognition) {
    // Recognition is useful practice, but it does not demonstrate that the
    // learner could produce the word without seeing it. Preserve an existing
    // recall schedule instead of treating recognition as a hint or a lapse.
  } else if (correct && !hinted) {
    if (card.lastAdvanced !== day || card.streak === 0) card.streak += 1;
    card.lastAdvanced = day;
    card.interval = REVIEW_INTERVALS[Math.min(card.streak - 1, REVIEW_INTERVALS.length - 1)];
    card.due = addDays(day, card.interval);
  } else {
    card.streak = 0;
    card.interval = 0;
    card.due = day;
    card.lapses += 1;
  }

  rememberAttempt(card, id);
  ensureActivity(state, day).answers += 1;
  const xpGained = correct && awardXp ? grantXp(state, day, hinted ? 5 : 10) : 0;
  return { xpGained, duplicate: false };
}

export function completeLesson(state, lessonId, options = {}) {
  requireId(lessonId);
  const { correct = 0, total = 0, now = new Date(), attemptId = null } = options;
  if (!Number.isFinite(correct) || !Number.isFinite(total) || total < 0 || correct < 0 || correct > total) {
    throw new TypeError('Lesson accuracy needs a valid correct and total count.');
  }
  const day = todayKey(now);
  const id = attemptKey(attemptId);
  const previous = Object.hasOwn(state.lessons, lessonId) ? state.lessons[lessonId] : null;
  if (previous && id && previous.recentAttempts?.includes(id)) {
    return { xpGained: 0, firstCompletion: false, duplicate: true };
  }
  const firstCompletion = !previous?.completed;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const lesson = {
    completed: true,
    bestAccuracy: Math.max(previous?.bestAccuracy || 0, accuracy),
    attempts: (previous?.attempts || 0) + 1,
    lastCompleted: day,
    recentAttempts: previous?.recentAttempts || [],
  };
  rememberAttempt(lesson, id);
  state.lessons[lessonId] = lesson;
  state.lastLessonId = lessonId;
  const xpGained = firstCompletion ? grantXp(state, day, 25) : 0;
  return { xpGained, firstCompletion, duplicate: false };
}

export function getStats(state, now = new Date()) {
  const day = todayKey(now);
  const active = date => {
    const entry = state.activity[date];
    return Boolean(entry && (entry.answers > 0 || entry.xp > 0));
  };
  let cursor = active(day) ? day : addDays(day, -1);
  let streak = 0;
  while (active(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  const cards = Object.values(state.cards).filter(card => (card.cardType || 'word') === 'word');
  const totalXp = state.xp;
  return {
    todayXp: state.activity[day]?.xp || 0,
    streak,
    totalXp,
    level: Math.floor(totalXp / LEVEL_XP) + 1,
    levelProgress: totalXp % LEVEL_XP,
    levelTarget: LEVEL_XP,
    wordsSeen: cards.filter(card => card.seen > 0).length,
    wordsMastered: cards.filter(card => card.streak >= 3).length,
    lessonsCompleted: Object.values(state.lessons).filter(lesson => lesson.completed).length,
    activeDays: Object.keys(state.activity).filter(date => date <= day && active(date)).length,
  };
}

export function getDueCards(state, allCards, now = new Date()) {
  const day = todayKey(now);
  const seen = new Set();
  return allCards.filter(card => {
    if (!card || !isId(card.id) || seen.has(card.id)) return false;
    seen.add(card.id);
    const progress = state.cards[card.id];
    return Boolean(progress && progress.seen > 0 && isDay(progress.due) && progress.due <= day);
  }).sort((a, b) => {
    const first = state.cards[a.id];
    const second = state.cards[b.id];
    return first.due.localeCompare(second.due)
      || second.lapses - first.lapses
      || first.streak - second.streak
      || a.id.localeCompare(b.id);
  });
}

export function toggleBookmark(state, id) {
  requireId(id);
  if (state.bookmarks.includes(id)) {
    state.bookmarks = state.bookmarks.filter(bookmark => bookmark !== id);
    return false;
  }
  state.bookmarks.push(id);
  return true;
}

function fail(message) {
  throw new Error(`Invalid progress backup: ${message}`);
}

function plainObject(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
      || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    fail(`${label} must be an object.`);
  }
  return value;
}

function safeTree(value, depth = 0, budget = { count: 0 }) {
  if (depth > 18 || ++budget.count > 150_000) fail('the file is too complex.');
  if (value === null || typeof value === 'boolean') return;
  if (typeof value === 'string') {
    if (value.length > MAX_SESSION_BYTES) fail('a text field is too long.');
    return;
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) fail('numbers must be finite.');
    return;
  }
  if (Array.isArray(value)) {
    if (value.length > 10_000) fail('a list is too long.');
    for (const item of value) safeTree(item, depth + 1, budget);
    return;
  }
  plainObject(value, 'Each record');
  for (const [key, item] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(key)) fail('the file contains an unsafe property name.');
    safeTree(item, depth + 1, budget);
  }
}

function parseBackup(raw) {
  if (typeof raw === 'string') {
    if (raw.length > MAX_BACKUP_BYTES) fail('the file is larger than 2 MB.');
    try { return JSON.parse(raw); }
    catch (error) {
      if (error?.message?.startsWith('Invalid progress backup:')) throw error;
      fail('choose a JSON file exported from Madeira Deutsch.');
    }
  }
  plainObject(raw, 'The file');
  return raw;
}

function boundedNumber(value, label, min, max, integer = true) {
  if (typeof value !== 'number' || !Number.isFinite(value)
      || (integer && !Number.isInteger(value)) || value < min || value > max) {
    fail(`${label} is outside the supported range.`);
  }
  return value;
}

function dateOrNull(value, label) {
  if (value === null || value === undefined) return null;
  if (!isDay(value)) fail(`${label} needs a valid YYYY-MM-DD date.`);
  return value;
}

function allowedSet(validIds, key) {
  if (validIds?.[key] === undefined) return null;
  if (!Array.isArray(validIds[key]) && !(validIds[key] instanceof Set)) {
    throw new TypeError(`${key} must be an array or Set.`);
  }
  return new Set(validIds[key]);
}

function validateAttempts(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 30) fail('too many recent attempts.');
  if (value.some(id => typeof id !== 'string' || !id.length || id.length > 180 || /[\u0000-\u001f]/u.test(id))) {
    fail('a recent attempt ID is invalid.');
  }
  return [...new Set(value)];
}

function sanitizeState(input, validIds, preserveSession = false) {
  safeTree(input);
  plainObject(input, 'The file');
  let source = input;
  if (Object.hasOwn(input, 'app')) {
    if (input.app !== APP_ID) fail('this file belongs to a different app.');
    source = plainObject(input.state, 'Progress');
  }
  if (source.version !== VERSION) fail('this backup version is not supported.');
  const result = defaultState();
  const profile = plainObject(source.profile, 'Profile');
  if (typeof profile.name !== 'string' || !profile.name.trim() || profile.name.length > 60 || /[\u0000-\u001f]/u.test(profile.name)) {
    fail('your name must contain 1–60 characters.');
  }
  result.profile = {
    name: profile.name.trim(),
    dailyGoal: boundedNumber(profile.dailyGoal, 'Daily goal', 10, 500),
  };
  result.xp = boundedNumber(source.xp, 'Total XP', 0, MAX_XP);
  const activity = plainObject(source.activity, 'Activity');
  if (Object.keys(activity).length > 10_000) fail('too many activity dates.');
  let activityXp = 0;
  for (const [day, entry] of Object.entries(activity)) {
    if (!isDay(day)) fail('an activity date is invalid.');
    plainObject(entry, 'Daily activity');
    const xp = boundedNumber(entry.xp, 'Daily XP', 0, 100_000);
    const answers = boundedNumber(entry.answers, 'Daily answer count', 0, 100_000);
    activityXp += xp;
    result.activity[day] = { xp, answers };
  }
  if (activityXp !== result.xp) fail('total XP does not match the daily activity records.');

  const lessonIds = allowedSet(validIds, 'lessonIds');
  const cardIds = allowedSet(validIds, 'cardIds');
  const lessons = plainObject(source.lessons, 'Lessons');
  if (Object.keys(lessons).length > 2_000) fail('too many lessons.');
  for (const [id, entry] of Object.entries(lessons)) {
    if (!isId(id)) fail('a lesson ID is invalid.');
    plainObject(entry, 'Lesson progress');
    if (typeof entry.completed !== 'boolean') fail('lesson completion must be true or false.');
    const lesson = {
      completed: entry.completed,
      bestAccuracy: boundedNumber(entry.bestAccuracy, 'Lesson accuracy', 0, 100, false),
      attempts: boundedNumber(entry.attempts, 'Lesson attempts', 0, 100_000),
      lastCompleted: dateOrNull(entry.lastCompleted, 'Last completed'),
      recentAttempts: validateAttempts(entry.recentAttempts),
    };
    if (lesson.completed && (lesson.attempts < 1 || !lesson.lastCompleted)) fail('a completed lesson is missing its history.');
    if (!lessonIds || lessonIds.has(id)) result.lessons[id] = lesson;
  }

  const cards = plainObject(source.cards, 'Vocabulary');
  if (Object.keys(cards).length > 10_000) fail('too many vocabulary cards.');
  for (const [id, entry] of Object.entries(cards)) {
    if (!isId(id)) fail('a vocabulary ID is invalid.');
    plainObject(entry, 'Vocabulary progress');
    const seen = boundedNumber(entry.seen, 'Vocabulary attempts', 0, 1_000_000);
    const correct = boundedNumber(entry.correct, 'Correct answers', 0, seen);
    const streak = boundedNumber(entry.streak, 'Recall streak', 0, Math.min(correct, 10_000));
    const interval = boundedNumber(entry.interval, 'Review interval', 0, 30);
    if (interval !== 0 && !REVIEW_INTERVALS.includes(interval)) fail('a review interval is not recognised.');
    const due = dateOrNull(entry.due, 'Review due');
    if (seen > 0 && due === null) fail('a learned card needs a review date.');
    if (entry.cardType !== undefined && !CARD_TYPES.has(entry.cardType)) fail('an exercise type is invalid.');
    const card = {
      seen, correct, streak, due, interval,
      lapses: boundedNumber(entry.lapses, 'Vocabulary lapses', 0, seen),
      cardType: entry.cardType || 'word',
      lastAdvanced: dateOrNull(entry.lastAdvanced, 'Last recall'),
      lastSeen: dateOrNull(entry.lastSeen, 'Last seen'),
      recentAttempts: validateAttempts(entry.recentAttempts),
    };
    if (!cardIds || cardIds.has(id)) result.cards[id] = card;
  }

  if (!Array.isArray(source.bookmarks) || source.bookmarks.length > 10_000 || source.bookmarks.some(id => !isId(id))) {
    fail('bookmarks must contain valid vocabulary IDs.');
  }
  result.bookmarks = [...new Set(source.bookmarks)].filter(id => !cardIds || cardIds.has(id));
  if (source.lastLessonId !== null && source.lastLessonId !== undefined && !isId(source.lastLessonId)) {
    fail('the last lesson ID is invalid.');
  }
  result.lastLessonId = source.lastLessonId && (!lessonIds || lessonIds.has(source.lastLessonId))
    ? source.lastLessonId : null;

  // Backups deliberately resume between lessons. A saved local session can be
  // restored on reload, but importing on another device starts a clean session.
  if (preserveSession && source.activeSession !== null && source.activeSession !== undefined) {
    plainObject(source.activeSession, 'Current lesson');
    const session = JSON.stringify(source.activeSession);
    if (session.length > MAX_SESSION_BYTES) fail('the current lesson is too large.');
    result.activeSession = JSON.parse(session);
  }
  return result;
}

export function validateImport(raw, validIds) {
  return sanitizeState(parseBackup(raw), validIds, false);
}

export function exportProgress(state) {
  const clean = sanitizeState(state, undefined, false);
  return JSON.stringify({ app: APP_ID, exportedAt: new Date().toISOString(), state: clean }, null, 2);
}
