import { WEEKDAYS, type Weekday } from './planSchema';

/** Local calendar date as YYYY-MM-DD (not UTC). */
export function isoDate(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseIso(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(s: string, n: number): string {
  const d = parseIso(s);
  d.setDate(d.getDate() + n);
  return isoDate(d);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((parseIso(b).getTime() - parseIso(a).getTime()) / 86_400_000);
}

/** Mon=0 .. Sun=6 */
export function weekdayIndex(s: string): number {
  return (parseIso(s).getDay() + 6) % 7;
}

export function weekdayOf(s: string): Weekday {
  return WEEKDAYS[weekdayIndex(s)];
}

/** Which meal-plan day (0-based) applies on `date`, rotating from `planStart`. */
export function mealDayIndex(planStart: string, date: string, mealDays: number): number {
  const n = daysBetween(planStart, date);
  return ((n % mealDays) + mealDays) % mealDays;
}

export function prettyDate(s: string): string {
  return parseIso(s).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}
