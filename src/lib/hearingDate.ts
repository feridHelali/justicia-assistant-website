// Outil gratuit : à partir d'une date de jalsa et d'un délai, proposer les prochaines dates d'audience
// de la chambre (son jour de la semaine), en écartant les week-ends et les jours fériés.
// Outil d'organisation : il ne calcule PAS les délais légaux de procédure.
import { addDays, addMonths, weekday, type IsoDate } from './dates.ts';
import { holidayOn, coveredYears, type Holiday } from './holidays.ts';

export type Unit = 'days' | 'weeks' | 'months';

export interface Proposal { date: IsoDate; skipped: { date: IsoDate; reason: string }[] }

export interface Result {
  earliest: IsoDate;          // date de départ + délai
  proposals: Proposal[];      // prochaines dates d'audience possibles
  outsideCoverage: boolean;   // une date tombe hors des années dont les fêtes religieuses sont connues
}

export function addPeriod(start: IsoDate, amount: number, unit: Unit): IsoDate {
  if (!Number.isInteger(amount) || amount < 0 || amount > 3650) throw new Error('Délai invalide');
  if (unit === 'days') return addDays(start, amount);
  if (unit === 'weeks') return addDays(start, amount * 7);
  return addMonths(start, amount);
}

function reasonFor(iso: IsoDate): string | null {
  const d = weekday(iso);
  if (d === 0 || d === 6) return 'عطلة نهاية الأسبوع';
  const h: Holiday[] = holidayOn(iso);
  if (h.length) return h[0].name + (h[0].approximate ? ' (تقريبي)' : '');
  return null;
}

/**
 * @param hearingDays jours d'audience de la chambre (1 = lundi … 5 = vendredi) ; vide = tout jour ouvrable.
 */
export function proposeHearingDates(start: IsoDate, amount: number, unit: Unit, hearingDays: number[], count = 3): Result {
  const earliest = addPeriod(start, amount, unit);
  const wanted = hearingDays.length ? new Set(hearingDays) : new Set([1, 2, 3, 4, 5]);
  const proposals: Proposal[] = [];
  let skipped: { date: IsoDate; reason: string }[] = [];
  let outsideCoverage = false;

  for (let day = earliest, guard = 0; proposals.length < count && guard < 400; day = addDays(day, 1), guard++) {
    if (!coveredYears.includes(Number(day.slice(0, 4)))) outsideCoverage = true;
    if (!wanted.has(weekday(day))) continue;
    const reason = reasonFor(day);
    if (reason) { skipped.push({ date: day, reason }); continue; }
    proposals.push({ date: day, skipped });
    skipped = [];
  }
  return { earliest, proposals, outsideCoverage };
}
