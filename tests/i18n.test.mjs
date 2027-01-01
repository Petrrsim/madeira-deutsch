import test from 'node:test';
import assert from 'node:assert/strict';
import { course } from '../data/course.js';
import { tr, currentLanguage, setLanguage } from '../js/i18n.js';
test('German is the default, with English available', () => {
  assert.equal(currentLanguage(), 'de');
  assert.equal(tr('Learn'), 'Lernen');
  setLanguage('en');
  assert.equal(tr('Learn'), 'Learn');
  setLanguage('de');
});
test('all lesson, grammar, chapter and tour labels are localized', () => {
  for (const lesson of course.lessons) {
    for (const key of [lesson.subtitle, lesson.tip.text]) assert.notEqual(tr(key), key);
    assert.ok(tr(lesson.title));
    assert.ok(tr(lesson.dialogue.title));
  }
  for (const unit of course.units) assert.notEqual(tr(unit.subtitle), unit.subtitle);
  for (const tour of course.tours) assert.notEqual(tr(tour.description), tour.description);
});
test('dynamic review, streak and feedback messages are translated', () => {
  assert.equal(tr('12 XP to your daily goal'), 'Noch 12 XP bis zum Tagesziel');
  assert.equal(tr('DAY 03 OF 48 · ABOUT 8 MIN'), 'TAG 03 VON 48 · CA. 8 MIN.');
  assert.equal(tr('28 / 48 lessons'), '28 / 48 Lektionen');
  assert.equal(tr('Finish all 48 lessons'), 'Schließe alle 48 Lektionen ab');
  assert.equal(tr('Richtig! Well done.'), 'Richtig! Gut gemacht.');
  assert.equal(tr('2 cards are ready for more practice. You can find them in Review.'), '2 Karten brauchen noch Übung. Du findest sie unter Wiederholen.');
});
