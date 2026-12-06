import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY, defaultState, todayKey, loadState, saveState, checkAnswer,
  recordAnswer, completeLesson, getStats, getDueCards, validateImport,
  exportProgress, toggleBookmark,
} from '../js/engine.js';

const date = value => new Date(`${value}T12:00:00Z`);
const storage = () => {
  const values = new Map();
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
  };
};

test('default state is independent and starts without invented progress', () => {
  const first = defaultState();
  const second = defaultState();
  first.profile.name = 'Changed';
  first.bookmarks.push('word-1');
  assert.equal(second.profile.name, 'Petr');
  assert.deepEqual(second.bookmarks, []);
  assert.equal(getStats(second, date('2026-12-06')).totalXp, 0);
  assert.equal(getStats(second, date('2026-12-06')).streak, 0);
});

test('answer matching handles case, punctuation, and explicit natural variants', () => {
  assert.equal(checkAnswer('  DIE AUSSICHT!!! ', 'die Aussicht').correct, true);
  assert.equal(checkAnswer('Wir halten hier.', 'Hier halten wir.', ['Wir halten hier.']).kind, 'alternative');
  assert.equal(checkAnswer('Willkommen in Funchal', 'Willkommen in Funchal!').correct, true);
  assert.equal(checkAnswer(' ', 'der Hafen').kind, 'empty');
  assert.equal(checkAnswer('Hallo', '', []).correct, false);
});

test('German keyboard alternatives are accepted without losing meaning', () => {
  assert.equal(checkAnswer('die Gaerten', 'die Gärten').kind, 'spelling');
  assert.equal(checkAnswer('die Hoehe', 'die Höhe').correct, true);
  assert.equal(checkAnswer('die Kuestenstrasse', 'die Küstenstraße').correct, true);
  assert.equal(checkAnswer('grüßen', 'gruessen').correct, true);
  assert.equal(checkAnswer('die Garten', 'die Gärten').correct, false);
});

test('wrong articles, missing negation, and plausible different words never earn correctness', () => {
  assert.equal(checkAnswer('der Aussicht', 'die Aussicht').correct, false);
  assert.equal(checkAnswer('Aussicht', 'die Aussicht').correct, false);
  assert.equal(checkAnswer('Wir fahren weiter.', 'Wir fahren nicht weiter.').correct, false);
  assert.equal(checkAnswer('Er ist hier.', 'Er isst hier.').correct, false);
  assert.equal(checkAnswer('Wir fahren nach Monte.', 'Wir fahren von Monte.').correct, false);
  assert.equal(checkAnswer('Bitte steigen Sie aus.', 'Bitte steigen Sie ein.').correct, false);
});

test('near miss gives a model answer but remains incorrect', () => {
  const answer = checkAnswer('die Ausicht', 'die Aussicht');
  assert.equal(answer.kind, 'typo');
  assert.equal(answer.correct, false);
  assert.match(answer.message, /die Aussicht/u);
});

test('optional missing-article leniency never accepts a wrong article', () => {
  assert.equal(checkAnswer('Hafen', 'der Hafen', [], { allowMissingArticle: true }).correct, true);
  assert.equal(checkAnswer('die Hafen', 'der Hafen', [], { allowMissingArticle: true }).correct, false);
});

test('Madeira date handles summer UTC+1 and winter UTC calendar boundaries', () => {
  assert.equal(todayKey(new Date('2026-07-14T23:30:00Z')), '2026-07-15');
  assert.equal(todayKey(new Date('2026-12-06T23:30:00Z')), '2026-12-06');
  assert.equal(todayKey(new Date('2026-12-07T00:01:00Z')), '2026-12-07');
  assert.throws(() => todayKey('bad date'), /valid date/u);
});

test('recall advances through 1, 3, 7, 14, 30 days and not on same-day repetition', () => {
  const state = defaultState();
  const dates = ['2026-12-06', '2026-12-07', '2026-12-10', '2026-12-17', '2026-12-31', '2027-01-30'];
  const intervals = [1, 3, 7, 14, 30, 30];
  const due = ['2026-12-07', '2026-12-10', '2026-12-17', '2026-12-31', '2027-01-30', '2027-03-01'];
  dates.forEach((value, index) => {
    recordAnswer(state, 'view', true, { now: date(value) });
    assert.equal(state.cards.view.interval, intervals[index]);
    assert.equal(state.cards.view.due, due[index]);
  });
  const streak = state.cards.view.streak;
  recordAnswer(state, 'view', true, { now: date('2027-01-30') });
  assert.equal(state.cards.view.streak, streak);
  assert.equal(getStats(state, date('2027-01-30')).wordsMastered, 1);
});

test('mistakes and hints return a card to today without advancing recall mastery', () => {
  const state = defaultState();
  recordAnswer(state, 'coast', true, { now: date('2026-12-06') });
  const wrong = recordAnswer(state, 'coast', false, { now: date('2026-12-07') });
  assert.equal(wrong.xpGained, 0);
  assert.equal(state.cards.coast.due, '2026-12-07');
  assert.equal(state.cards.coast.streak, 0);
  const hinted = recordAnswer(state, 'coast', true, { now: date('2026-12-07'), hinted: true });
  assert.equal(hinted.xpGained, 5);
  assert.equal(state.cards.coast.streak, 0);
  assert.equal(state.cards.coast.interval, 0);
  assert.equal(state.cards.coast.due, '2026-12-07');
  recordAnswer(state, 'coast', true, { now: date('2026-12-07'), awardXp: false });
  assert.equal(state.cards.coast.streak, 1);
  assert.equal(state.cards.coast.due, '2026-12-08');
  assert.equal(state.xp, 15);
});

test('multiple choice rewards recognition without advancing recall before typing', () => {
  const state = defaultState();
  const day = date('2026-12-06');
  const result = recordAnswer(state, 'view', true, { now: day, recognition: true, attemptId: 's1:choice' });
  assert.equal(result.xpGained, 10);
  assert.equal(state.cards.view.streak, 0);
  assert.equal(state.cards.view.interval, 0);
  assert.equal(state.cards.view.lapses, 0);
  assert.equal(state.cards.view.due, '2026-12-06');
  assert.equal(state.cards.view.lastAdvanced, null);
  recordAnswer(state, 'view', true, { now: day, attemptId: 's1:type' });
  assert.equal(state.cards.view.streak, 1);
  assert.equal(state.cards.view.interval, 1);
  assert.equal(state.cards.view.due, '2026-12-07');
  assert.equal(state.cards.view.lapses, 0);
});

test('correct recognition preserves an established recall schedule; wrong recognition revisits today', () => {
  const state = defaultState();
  for (const day of ['2026-12-01', '2026-12-02', '2026-12-05']) {
    recordAnswer(state, 'garden', true, { now: date(day) });
  }
  assert.equal(state.cards.garden.due, '2026-12-12');
  recordAnswer(state, 'garden', true, { now: date('2026-12-06'), recognition: true });
  assert.equal(state.cards.garden.streak, 3);
  assert.equal(state.cards.garden.due, '2026-12-12');
  assert.equal(state.cards.garden.lastAdvanced, '2026-12-05');
  recordAnswer(state, 'garden', false, { now: date('2026-12-07'), recognition: true });
  assert.equal(state.cards.garden.streak, 0);
  assert.equal(state.cards.garden.due, '2026-12-07');
});

test('attempt IDs prevent double-submission XP and schedule updates, including after reload', () => {
  const state = defaultState();
  const options = { now: date('2026-12-06'), attemptId: 'session-1:question-1' };
  assert.equal(recordAnswer(state, 'harbour', true, options).xpGained, 10);
  assert.equal(recordAnswer(state, 'harbour', true, options).duplicate, true);
  const memory = storage();
  saveState(state, memory);
  const { state: reloaded } = loadState(memory);
  assert.equal(recordAnswer(reloaded, 'harbour', true, options).xpGained, 0);
  assert.equal(reloaded.cards.harbour.seen, 1);
  assert.equal(reloaded.xp, 10);
  assert.equal(reloaded.activity['2026-12-06'].answers, 1);
});

test('lesson completion gives one bonus and retains best accuracy on replays', () => {
  const state = defaultState();
  const initial = completeLesson(state, 'welcome', { correct: 8, total: 10, now: date('2026-12-06'), attemptId: 'session-1' });
  assert.equal(initial.firstCompletion, true);
  assert.equal(initial.xpGained, 25);
  assert.equal(completeLesson(state, 'welcome', { correct: 8, total: 10, now: date('2026-12-06'), attemptId: 'session-1' }).duplicate, true);
  const replay = completeLesson(state, 'welcome', { correct: 6, total: 10, now: date('2026-12-07'), attemptId: 'session-2' });
  assert.equal(replay.firstCompletion, false);
  assert.equal(replay.xpGained, 0);
  assert.equal(state.lessons.welcome.bestAccuracy, 80);
  assert.equal(state.lessons.welcome.attempts, 2);
  assert.equal(state.lastLessonId, 'welcome');
  assert.equal(state.xp, 25);
});

test('streak retains yesterday until today ends, and breaks across missing dates', () => {
  const state = defaultState();
  recordAnswer(state, 'garden', true, { now: date('2026-12-04') });
  recordAnswer(state, 'garden', false, { now: date('2026-12-05') });
  assert.equal(getStats(state, date('2026-12-06')).streak, 2);
  assert.equal(getStats(state, date('2026-12-07')).streak, 0);
  recordAnswer(state, 'garden', true, { now: date('2026-12-07') });
  assert.equal(getStats(state, date('2026-12-07')).streak, 1);
  assert.equal(getStats(state, date('2026-12-07')).activeDays, 3);
});

test('level and vocabulary metrics exclude phrase/dialogue cards', () => {
  const state = defaultState();
  recordAnswer(state, 'tree', true, { now: date('2026-12-06') });
  recordAnswer(state, 'welcome-phrase', true, { now: date('2026-12-06'), cardType: 'phrase' });
  recordAnswer(state, 'guest-question', true, { now: date('2026-12-06'), cardType: 'dialogue' });
  const stats = getStats(state, date('2026-12-06'));
  assert.equal(stats.wordsSeen, 1);
  assert.equal(stats.totalXp, 30);
  assert.equal(stats.todayXp, 30);
  assert.equal(stats.level, 1);
  assert.equal(stats.levelProgress, 30);
  assert.equal(stats.levelTarget, 250);
});

test('due review includes only known due cards, sorted oldest first, without duplicates', () => {
  const state = defaultState();
  recordAnswer(state, 'old', false, { now: date('2026-12-04') });
  recordAnswer(state, 'today', false, { now: date('2026-12-06') });
  recordAnswer(state, 'later', true, { now: date('2026-12-06') });
  const cards = ['today', 'old', 'later', 'unseen', 'old'].map(id => ({ id }));
  assert.deepEqual(getDueCards(state, cards, date('2026-12-06')).map(card => card.id), ['old', 'today']);
});

test('bookmarks toggle without duplicates', () => {
  const state = defaultState();
  assert.equal(toggleBookmark(state, 'word-1'), true);
  assert.deepEqual(state.bookmarks, ['word-1']);
  assert.equal(toggleBookmark(state, 'word-1'), false);
  assert.deepEqual(state.bookmarks, []);
});

test('progress export/import round trip preserves results and intentionally clears active session', () => {
  const state = defaultState();
  recordAnswer(state, 'tree', true, { now: date('2026-12-06'), attemptId: 'q1' });
  completeLesson(state, 'garden', { correct: 3, total: 4, now: date('2026-12-06') });
  toggleBookmark(state, 'tree');
  state.activeSession = { index: 2, lessonId: 'garden', questions: [{ type: 'write', answer: 'der Baum' }] };
  const restored = validateImport(exportProgress(state));
  assert.equal(restored.xp, state.xp);
  assert.deepEqual(restored.cards, state.cards);
  assert.deepEqual(restored.lessons, state.lessons);
  assert.deepEqual(restored.bookmarks, state.bookmarks);
  assert.equal(restored.activeSession, null);
  const memory = storage();
  assert.equal(saveState(state, memory).ok, true);
  assert.deepEqual(loadState(memory).state.activeSession, state.activeSession);
});

test('optional curriculum IDs remove stale cards/lessons/bookmarks without losing earned XP', () => {
  const state = defaultState();
  recordAnswer(state, 'keep', true, { now: date('2026-12-06') });
  recordAnswer(state, 'removed', true, { now: date('2026-12-06') });
  completeLesson(state, 'old-lesson', { correct: 1, total: 1, now: date('2026-12-06') });
  state.bookmarks = ['keep', 'removed'];
  const restored = validateImport(exportProgress(state), { cardIds: ['keep'], lessonIds: [] });
  assert.deepEqual(Object.keys(restored.cards), ['keep']);
  assert.deepEqual(restored.lessons, {});
  assert.deepEqual(restored.bookmarks, ['keep']);
  assert.equal(restored.lastLessonId, null);
  assert.equal(restored.xp, 45);
});

test('malformed, unrelated, oversized, and prototype-polluting imports are rejected', () => {
  assert.throws(() => validateImport('not JSON'), /choose a JSON file/u);
  assert.throws(() => validateImport('x'.repeat(2_000_001)), /larger than 2 MB/u);
  assert.throws(() => validateImport({ app: 'another-app', state: defaultState() }), /different app/u);
  assert.throws(() => validateImport('{"__proto__":{"polluted":true}}'), /unsafe property/u);
  const unsafe = defaultState();
  unsafe.activeSession = JSON.parse('{"constructor":{"prototype":{"polluted":true}}}');
  assert.throws(() => validateImport(unsafe), /unsafe property/u);
  assert.equal({}.polluted, undefined);
});

test('invalid counters and dates cannot silently replace valid progress', () => {
  const wrongXp = defaultState();
  wrongXp.xp = 10_000_001;
  assert.throws(() => validateImport(wrongXp), /Total XP/u);
  const inconsistent = defaultState();
  inconsistent.xp = 100;
  assert.throws(() => validateImport(inconsistent), /does not match/u);
  const wrongDate = defaultState();
  wrongDate.activity['2026-02-31'] = { xp: 0, answers: 1 };
  assert.throws(() => validateImport(wrongDate), /activity date/u);
  const wrongCards = defaultState();
  wrongCards.cards.tree = { seen: 1, correct: 2, streak: 1, due: '2026-12-07', interval: 1, lapses: 0 };
  assert.throws(() => validateImport(wrongCards), /Correct answers/u);
});

test('storage quota, blocked storage, and corrupted data return actionable warnings', () => {
  const blocked = {
    getItem() { throw new DOMException('Denied', 'SecurityError'); },
    setItem() { throw new DOMException('Full', 'QuotaExceededError'); },
  };
  assert.equal(loadState(blocked).state.xp, 0);
  assert.match(loadState(blocked).warning, /export a backup/u);
  assert.equal(saveState(defaultState(), blocked).ok, false);
  assert.match(saveState(defaultState(), blocked).warning, /Export a backup/u);
  assert.equal(loadState(null).state.xp, 0);
  assert.equal(saveState(defaultState(), null).ok, false);
  const corrupt = storage();
  corrupt.setItem(STORAGE_KEY, '{broken');
  assert.match(loadState(corrupt).warning, /could not be loaded/u);
  assert.equal(corrupt.getItem(STORAGE_KEY), '{broken');
});

test('unsafe IDs and wrong argument types cannot pollute state maps', () => {
  const state = defaultState();
  assert.throws(() => recordAnswer(state, '__proto__', true), /valid lesson/u);
  assert.throws(() => completeLesson(state, 'constructor'), /valid lesson/u);
  assert.throws(() => toggleBookmark(state, 'prototype'), /valid lesson/u);
  assert.throws(() => recordAnswer(state, 'valid', 'true'), /true or false/u);
  assert.throws(() => recordAnswer(state, 'valid', true, { attemptId: {} }), /attempt ID/u);
  assert.deepEqual(state.cards, {});
});
