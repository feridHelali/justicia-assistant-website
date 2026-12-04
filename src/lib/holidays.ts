// Jours fériés tunisiens pour l'outil « حساب تاريخ الجلسة القادمة ».
// Fêtes civiles : dates fixes. Fêtes religieuses : calendrier hégirien, dates ESTIMÉES (l'annonce officielle
// dépend de l'observation du croissant) — à corriger chaque année ici ; l'outil les signale comme « تقريبي ».
import { type IsoDate } from './dates.ts';

export interface Holiday { date: IsoDate; name: string; approximate?: boolean }

const fixed: { md: string; name: string }[] = [
  { md: '01-01', name: 'رأس السنة الإدارية' },
  { md: '03-20', name: 'عيد الاستقلال' },
  { md: '04-09', name: 'عيد الشهداء' },
  { md: '05-01', name: 'عيد الشغل' },
  { md: '07-25', name: 'عيد الجمهورية' },
  { md: '08-13', name: 'عيد المرأة' },
  { md: '10-15', name: 'عيد الجلاء' },
  { md: '12-17', name: 'عيد الثورة' },
];

// Estimations astronomiques ; vérifier et ajuster dès l'annonce officielle.
const religious: Holiday[] = [
  { date: '2026-03-20', name: 'عيد الفطر', approximate: true },
  { date: '2026-03-21', name: 'عيد الفطر (اليوم الثاني)', approximate: true },
  { date: '2026-05-27', name: 'عيد الأضحى', approximate: true },
  { date: '2026-05-28', name: 'عيد الأضحى (اليوم الثاني)', approximate: true },
  { date: '2026-06-16', name: 'رأس السنة الهجرية', approximate: true },
  { date: '2026-08-25', name: 'المولد النبوي الشريف', approximate: true },
  { date: '2027-03-10', name: 'عيد الفطر', approximate: true },
  { date: '2027-03-11', name: 'عيد الفطر (اليوم الثاني)', approximate: true },
  { date: '2027-05-16', name: 'عيد الأضحى', approximate: true },
  { date: '2027-05-17', name: 'عيد الأضحى (اليوم الثاني)', approximate: true },
  { date: '2027-06-06', name: 'رأس السنة الهجرية', approximate: true },
  { date: '2027-08-15', name: 'المولد النبوي الشريف', approximate: true },
];

/** Années couvertes par les fêtes religieuses (au-delà, l'outil prévient). */
export const coveredYears = [2026, 2027];

export function holidaysOf(year: number): Holiday[] {
  const civil = fixed.map((f) => ({ date: `${year}-${f.md}`, name: f.name }));
  return [...civil, ...religious.filter((r) => r.date.startsWith(`${year}-`))];
}

export function holidayOn(iso: IsoDate): Holiday[] {
  const year = Number(iso.slice(0, 4));
  return holidaysOf(year).filter((h) => h.date === iso);
}
