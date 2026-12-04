import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, addMonths, weekday, longArabic, short, parse } from '../src/lib/dates.ts';
import { holidayOn, holidaysOf } from '../src/lib/holidays.ts';
import { addPeriod, proposeHearingDates } from '../src/lib/hearingDate.ts';
import { initialState, postpone, reserve, remaining } from '../src/lib/hearingDemo.ts';

// ── dates ──
test('addDays crosses months and years', () => {
  assert.equal(addDays('2026-12-30', 3), '2027-01-02');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});
test('addMonths clamps to the end of the month', () => {
  assert.equal(addMonths('2026-01-31', 1), '2026-02-28');
  assert.equal(addMonths('2028-01-31', 1), '2028-02-29');
  assert.equal(addMonths('2026-11-15', 2), '2027-01-15');
});
test('weekday and Arabic labels', () => {
  assert.equal(weekday('2026-12-04'), 5); // vendredi
  assert.equal(longArabic('2026-12-09'), 'الأربعاء 9 ديسمبر 2026');
  assert.equal(short('2026-12-09'), '09/12/2026');
});
test('invalid dates are rejected', () => {
  assert.throws(() => parse('2026-02-30'));
  assert.throws(() => parse('09/12/2026'));
});

// ── jours fériés ──
test('fixed Tunisian holidays', () => {
  assert.equal(holidayOn('2026-12-17')[0].name, 'عيد الثورة');
  assert.equal(holidayOn('2027-03-20')[0].name, 'عيد الاستقلال');
  assert.equal(holidayOn('2026-12-18').length, 0);
});
test('religious holidays are flagged approximate', () => {
  const eid = holidaysOf(2026).find((h) => h.name === 'عيد الأضحى');
  assert.ok(eid?.approximate);
});

// ── outil date d'audience ──
test('addPeriod units', () => {
  assert.equal(addPeriod('2026-12-01', 2, 'weeks'), '2026-12-15');
  assert.equal(addPeriod('2026-12-01', 1, 'months'), '2027-01-01');
  assert.throws(() => addPeriod('2026-12-01', -1, 'days'));
});
test('proposals land on the chamber weekday and skip holidays', () => {
  // Chambre du jeudi ; +10 jours depuis le lundi 7 déc. 2026 → 17 déc. (jeudi, عيد الثورة) est écarté.
  const r = proposeHearingDates('2026-12-07', 10, 'days', [4], 2);
  assert.equal(r.earliest, '2026-12-17');
  assert.deepEqual(r.proposals.map((p) => p.date), ['2026-12-24', '2026-12-31']);
  assert.equal(r.proposals[0].skipped[0].reason, 'عيد الثورة');
});
test('no weekday filter means any working day, weekends skipped', () => {
  const r = proposeHearingDates('2026-12-04', 1, 'days', [], 1); // samedi 5 → lundi 7
  assert.equal(r.proposals[0].date, '2026-12-07');
});
test('dates beyond known religious holidays raise a warning', () => {
  assert.equal(proposeHearingDates('2028-06-01', 1, 'days', [], 1).outsideCoverage, true);
  assert.equal(proposeHearingDates('2026-06-01', 1, 'days', [], 1).outsideCoverage, false);
});

// ── démonstration F2 / F3 ──
const today = '2026-12-09';
test('F2 adds a numbered procedure and enrols the case at the new date', () => {
  const r = postpone(initialState(today), 'a3', '2027-01-13', 'لاستدعاء المطلوب');
  assert.ok(r.ok);
  if (!r.ok) return;
  const a3 = r.state.affairs.find((a) => a.id === 'a3')!;
  assert.deepEqual(a3.procedures.at(-1), { n: 3, label: 'تأخير: لاستدعاء المطلوب', date: '2027-01-13' });
  assert.deepEqual(r.state.roll['2027-01-13'], ['a3']);
  assert.equal(remaining(r.state), 3);
});
test('F2 to a date not after today is refused (INV-J03)', () => {
  const r = postpone(initialState(today), 'a1', today, 'لتبادل التقارير');
  assert.equal(r.ok, false);
});
test('a case decided today cannot be decided again', () => {
  const s1 = reserve(initialState(today), 'a2', '2026-12-23');
  assert.ok(s1.ok);
  if (!s1.ok) return;
  assert.equal(postpone(s1.state, 'a2', '2027-01-06', 'لتبادل التقارير').ok, false);
});
test('F3 requires a pronouncement date after today', () => {
  assert.equal(reserve(initialState(today), 'a1', '2026-12-01').ok, false);
});
