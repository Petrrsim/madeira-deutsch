import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { course } from '../data/course.js';
import * as engine from '../js/engine.js';
import * as i18n from '../js/i18n.js';
import { createSync } from '../js/sync.js';

const allCards = course.lessons.flatMap(lesson => [
  ...lesson.words,
  ...lesson.phrases,
  { id: `${lesson.id}-dialogue`, de: lesson.dialogue.reply, alternatives: lesson.dialogue.alternatives },
]);

function unique(values, label) {
  assert.equal(new Set(values).size, values.length, `${label} must be unique`);
}

function nonempty(value, label) {
  assert.equal(typeof value, 'string', `${label} must be text`);
  assert.ok(value.trim(), `${label} must not be empty`);
}

// Exercise the actual app's deck/session functions without a rendering engine.
// Browser layout, focus, touch input and offline behavior are tested separately.
function appHarness({ withServiceWorker = false } = {}) {
  const main = { innerHTML: '', focus() {} };
  const toast = { textContent: '', classList: { add() {}, remove() {} } };
  const selectors = { '#app': main, '#toast': toast, '#main': main, '#modal': {} };
  const documentHandlers = {};
  const serviceHandlers = {};
  const workerMessages = [];
  const registrationCalls = [];
  let reloads = 0;
  const registration = {
    waiting: { postMessage: message => workerMessages.push(message) },
    addEventListener() {},
  };
  const serviceWorker = {
    controller: null,
    ready: Promise.resolve(registration),
    register: (...args) => { registrationCalls.push(args); return Promise.resolve(registration); },
    addEventListener: (name, handler) => { serviceHandlers[name] = handler; },
  };
  const context = {
    ...engine,
    ...i18n,
    createSync,
    course,
    loadState: () => ({ state: engine.defaultState(), warning: null }),
    saveState: () => ({ ok: true, warning: null }),
    document: {
      querySelector: selector => selectors[selector] || null,
      addEventListener: (name, handler) => { documentHandlers[name] = handler; },
      title: '',
    },
    window: { addEventListener() {}, scrollTo() {} },
    location: { hash: '', protocol: 'https:', reload: () => { reloads += 1; } },
    history: { replaceState() {} },
    navigator: withServiceWorker ? { serviceWorker } : {},
    matchMedia: () => ({ matches: false }),
    setTimeout: () => 1,
    clearTimeout() {},
    console,
    URL,
    Blob,
  };
  vm.createContext(context);
  const source = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8')
    .replace(/^import .*;\s*$/gm, '');
  vm.runInContext(`${source}\n;globalThis.testApp = {
    makeDeck, startLesson, startReview, startDialogue, submitAnswer, nextExercise,
    navigate, renderSession, validSession, getState: () => state, getSession: () => session,
  };`, context);
  const clickAction = (action, data = {}) => {
    const button = { dataset: { action, ...data }, disabled: false };
    documentHandlers.click({ target: { closest: () => button }, preventDefault() {} });
  };
  return {
    app: context.testApp, main, clickAction, serviceHandlers, workerMessages,
    registrationCalls, getReloads: () => reloads,
  };
}

function answerCurrent(app, wrong = false) {
  const session = app.getSession();
  const exercise = session.deck[session.index];
  const card = allCards.find(candidate => candidate.id === exercise.cardId);
  assert.ok(card, `Exercise refers to a known card: ${exercise.cardId}`);
  if (exercise.kind === 'choice') {
    session.chosen = exercise.options.findIndex(value => wrong ? value !== card.de : value === card.de);
  } else if (exercise.kind === 'order') {
    const available = exercise.tokens.map((value, index) => ({ value, index }));
    session.order = card.de.split(/\s+/).map(value => {
      const position = available.findIndex(token => token.value === value);
      assert.ok(position >= 0, 'Word bank contains the entire model sentence');
      return available.splice(position, 1)[0].index;
    });
  } else {
    session.typed = wrong ? 'This answer is deliberately incorrect.' : card.de;
  }
  app.submitAnswer();
  assert.equal(session.feedback.correct, !wrong);
  app.nextExercise();
}

test('all lessons, units and eleven real tours have valid cross references', () => {
  assert.equal(course.lessons.length, 48);
  assert.equal(course.units.length, 12);
  assert.equal(course.tours.length, 11);
  unique(course.lessons.map(value => value.id), 'Lesson IDs');
  unique(course.units.map(value => value.id), 'Unit IDs');
  unique(course.tours.map(value => value.id), 'Tour IDs');
  const lessons = new Map(course.lessons.map(value => [value.id, value]));
  const units = new Set(course.units.map(value => value.id));
  const tours = new Set(course.tours.map(value => value.id));
  const membership = course.units.flatMap(unit => unit.lessonIds);
  assert.equal(membership.length, course.lessons.length);
  unique(membership, 'Unit lesson membership');
  for (const unit of course.units) {
    assert.equal(unit.lessonIds.length, 4);
    for (const id of unit.lessonIds) assert.equal(lessons.get(id)?.unitId, unit.id);
  }
  for (const lesson of course.lessons) {
    assert.ok(units.has(lesson.unitId));
    assert.ok(tours.has(lesson.tourId));
    assert.equal(lesson.words.length, 5);
    assert.equal(lesson.phrases.length, 2);
    for (const key of ['title', 'subtitle', 'level']) nonempty(lesson[key], `${lesson.id}.${key}`);
    for (const key of ['title', 'text', 'example', 'translation']) nonempty(lesson.tip[key], `${lesson.id}.tip.${key}`);
    for (const key of ['title', 'guest', 'guestEn', 'reply', 'replyEn']) nonempty(lesson.dialogue[key], `${lesson.id}.dialogue.${key}`);
  }
  for (const tour of course.tours) {
    assert.ok(tour.lessonIds.length > 0, `${tour.id} has related practice`);
    for (const id of tour.lessonIds) assert.ok(lessons.has(id), `${tour.id}: ${id}`);
    assert.ok(tour.script.length >= 5);
    assert.equal(new URL(tour.sourceUrl).protocol, 'https:');
    for (const line of tour.script) {
      nonempty(line.de, `${tour.id} German script`);
      nonempty(line.en, `${tour.id} English script`);
    }
  }
});

test('384 cards have stable unique IDs and accept their model answers and alternatives', () => {
  assert.equal(allCards.length, 384);
  unique(allCards.map(card => card.id), 'Card IDs');
  unique(course.lessons.flatMap(lesson => lesson.words.map(word => word.de)), 'German vocabulary entries');
  for (const card of allCards) {
    nonempty(card.id, 'Card ID');
    nonempty(card.de, `${card.id} model answer`);
    assert.equal(engine.checkAnswer(card.de, card.de, card.alternatives).correct, true, card.id);
    for (const alternative of card.alternatives || []) {
      assert.equal(engine.checkAnswer(alternative, card.de, card.alternatives).correct, true, `${card.id}: ${alternative}`);
    }
  }
  for (const word of course.lessons.flatMap(lesson => lesson.words)) {
    nonempty(word.en, `${word.id} English meaning`);
    nonempty(word.example, `${word.id} German example`);
    nonempty(word.exampleEn, `${word.id} English example`);
  }
});

test('generated lesson decks cover every word, both phrases and the guest reply', () => {
  const { app } = appHarness();
  for (const lesson of course.lessons) {
    const deck = app.makeDeck(lesson);
    const typed = deck.filter(exercise => exercise.kind === 'type').map(exercise => exercise.cardId);
    for (const word of lesson.words) assert.ok(typed.includes(word.id), `${word.id} needs active recall`);
    for (const phrase of lesson.phrases) assert.ok(deck.some(exercise => exercise.cardId === phrase.id));
    assert.ok(deck.some(exercise => exercise.kind === 'dialogue' && exercise.cardId === `${lesson.id}-dialogue`));
    for (const exercise of deck.filter(value => value.kind === 'choice')) {
      assert.equal(exercise.options.length, 4);
      unique(exercise.options, 'Multiple-choice options');
      const card = allCards.find(value => value.id === exercise.cardId);
      assert.equal(exercise.options.filter(option => option === card.de).length, 1);
    }
  }
});

test('every page renders the current curriculum without missing property placeholders', () => {
  const { app, main } = appHarness();
  for (const page of ['learn', 'review', 'tours', 'words', 'progress', 'settings']) {
    app.navigate(page);
    assert.ok(main.innerHTML.length > 1000, `${page} rendered content`);
    assert.doesNotMatch(main.innerHTML, /\bundefined\b|\[object Object\]/, `${page} data binding`);
  }
});

test('all 48 real lesson decks can be completed using their model answers', () => {
  const { app } = appHarness();
  for (const lesson of course.lessons) {
    app.startLesson(lesson.id);
    const session = app.getSession();
    session.stage = 'practice';
    let safety = 50;
    while (session.stage !== 'complete' && safety-- > 0) answerCurrent(app);
    assert.ok(safety > 0, `${lesson.id} must terminate`);
    assert.equal(session.missed.length, 0);
    assert.equal(app.getState().lessons[lesson.id].bestAccuracy, 100);
    assert.equal(app.getState().activeSession, null);
  }
  assert.equal(engine.getStats(app.getState()).lessonsCompleted, 48);
  assert.equal(engine.getStats(app.getState()).wordsSeen, 240);
});

test('a missed answer gets a repair exercise without falsely advancing recall', () => {
  const { app } = appHarness();
  app.startLesson(course.lessons[0].id);
  const session = app.getSession();
  session.stage = 'practice';
  const failedId = session.deck[0].cardId;
  answerCurrent(app, true);
  let safety = 50;
  while (session.stage !== 'complete' && safety-- > 0) answerCurrent(app);
  assert.ok(safety > 0);
  assert.ok(session.deck.some(exercise => exercise.cardId === failedId && exercise.repair));
  assert.equal(app.getState().cards[failedId].due, engine.todayKey());
  assert.equal(app.getState().cards[failedId].streak, 0);
  assert.ok(app.getState().lessons[course.lessons[0].id].bestAccuracy < 100);
});

test('invalid interrupted sessions are cleared without discarding earned progress', () => {
  const { app, clickAction } = appHarness();
  app.startLesson(course.lessons[0].id);
  const interrupted = app.getSession();
  interrupted.stage = 'practice';
  answerCurrent(app);
  const xp = app.getState().xp;
  assert.ok(xp > 0);
  app.navigate('learn');
  assert.equal(app.validSession(app.getState().activeSession), true);
  app.getState().activeSession.index = 9999;
  assert.equal(app.validSession(app.getState().activeSession), false);
  clickAction('resume');
  assert.equal(app.getState().activeSession, null);
  assert.equal(app.getState().xp, xp);
});

test('initial service-worker claim preserves the lesson; an accepted update reloads once', async () => {
  const harness = appHarness({ withServiceWorker: true });
  const { app, clickAction, serviceHandlers, workerMessages, registrationCalls, getReloads } = harness;
  // Let the real app's registration and ready promise handlers run.
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(registrationCalls[0][0], './sw.js');
  assert.equal(registrationCalls[0][1].scope, './');
  assert.equal(registrationCalls[0][1].updateViaCache, 'none');
  app.startLesson(course.lessons[0].id);
  const interrupted = app.getSession();
  serviceHandlers.controllerchange();
  assert.equal(getReloads(), 0, 'First activation must not interrupt practice');
  assert.equal(app.getSession(), interrupted);
  clickAction('update');
  assert.equal(workerMessages.length, 1);
  assert.equal(workerMessages[0].type, 'SKIP_WAITING');
  serviceHandlers.controllerchange();
  serviceHandlers.controllerchange();
  assert.equal(getReloads(), 1);
  assert.equal(app.getState().activeSession, interrupted, 'Interrupted session is saved before update');
});
