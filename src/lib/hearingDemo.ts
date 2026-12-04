// Démonstration interactive du « تأخير F2 » : mêmes règles que le logiciel, sur des données FICTIVES.
// - un renvoi ajoute une procédure numérotée à l'affaire et l'inscrit au rôle de la date choisie ;
// - la date du renvoi doit être postérieure à la date de l'audience (INV-J03) ;
// - une affaire déjà tranchée ou renvoyée aujourd'hui ne peut pas l'être une seconde fois.
import { type IsoDate } from './dates.ts';

export interface Procedure { n: number; label: string; date: IsoDate }
export interface Affair { id: string; number: string; matter: string; parties: string; procedures: Procedure[] }
export type Outcome = { kind: 'postponed'; to: IsoDate; cause: string } | { kind: 'reserved'; pronounce: IsoDate };

export interface DemoState {
  today: IsoDate;
  affairs: Affair[];
  roll: Record<IsoDate, string[]>;     // date → ids des affaires inscrites
  outcomes: Record<string, Outcome>;   // décisions prises à l'audience du jour
}

export const causes = ['لتبادل التقارير', 'لاستدعاء المطلوب', 'للاطلاع والرد', 'لإجراء اختبار', 'بطلب من نائب المدعي'];

export function initialState(today: IsoDate): DemoState {
  const affairs: Affair[] = [
    { id: 'a1', number: '24817', matter: 'مدني', parties: 'شركة النور ضد محمد الصغير', procedures: [{ n: 1, label: 'جلسة أولى', date: '2026-10-14' }] },
    { id: 'a2', number: '24903', matter: 'شيكات', parties: 'الحبيب العياري ضد سامي بن صالح', procedures: [{ n: 1, label: 'جلسة أولى', date: '2026-11-04' }] },
    { id: 'a3', number: '25011', matter: 'شغلي', parties: 'فاطمة الزهراء ضد مصنع الجنوب', procedures: [{ n: 1, label: 'جلسة أولى', date: '2026-09-30' }, { n: 2, label: 'تأخير: للاطلاع والرد', date: '2026-11-11' }] },
    { id: 'a4', number: '25120', matter: 'عقاري', parties: 'ورثة علي القاسمي ضد بلدية الساحل', procedures: [{ n: 1, label: 'جلسة أولى', date: '2026-11-18' }] },
  ];
  return { today, affairs, roll: { [today]: affairs.map((a) => a.id) }, outcomes: {} };
}

export type DemoResult = { ok: true; state: DemoState } | { ok: false; error: string };

function checkOpen(state: DemoState, id: string): string | null {
  if (!state.affairs.some((a) => a.id === id)) return 'القضية غير موجودة.';
  if (!(state.roll[state.today] ?? []).includes(id)) return 'القضية غير مدرجة بجلسة اليوم.';
  if (state.outcomes[id]) return 'تم البتّ في هذه القضية في جلسة اليوم.';
  return null;
}

/** F2 : renvoi à une audience ultérieure. */
export function postpone(state: DemoState, id: string, to: IsoDate, cause: string): DemoResult {
  const err = checkOpen(state, id);
  if (err) return { ok: false, error: err };
  if (!(to > state.today)) return { ok: false, error: 'تاريخ الجلسة القادمة يجب أن يكون بعد تاريخ جلسة اليوم.' };
  if (!cause.trim()) return { ok: false, error: 'يرجى اختيار سبب التأخير.' };

  const affairs = state.affairs.map((a) => a.id !== id ? a : {
    ...a,
    procedures: [...a.procedures, { n: a.procedures.length + 1, label: `تأخير: ${cause}`, date: to }],
  });
  const roll = { ...state.roll, [to]: [...(state.roll[to] ?? []), id] };
  return { ok: true, state: { ...state, affairs, roll, outcomes: { ...state.outcomes, [id]: { kind: 'postponed', to, cause } } } };
}

/** F3 : mise en délibéré avec date de prononcé. */
export function reserve(state: DemoState, id: string, pronounce: IsoDate): DemoResult {
  const err = checkOpen(state, id);
  if (err) return { ok: false, error: err };
  if (!(pronounce > state.today)) return { ok: false, error: 'تاريخ التصريح بالحكم يجب أن يكون بعد تاريخ جلسة اليوم.' };

  const affairs = state.affairs.map((a) => a.id !== id ? a : {
    ...a,
    procedures: [...a.procedures, { n: a.procedures.length + 1, label: 'حجز للمفاوضة والتصريح بالحكم', date: pronounce }],
  });
  return { ok: true, state: { ...state, affairs, outcomes: { ...state.outcomes, [id]: { kind: 'reserved', pronounce } } } };
}

export function remaining(state: DemoState): number {
  return (state.roll[state.today] ?? []).filter((id) => !state.outcomes[id]).length;
}
