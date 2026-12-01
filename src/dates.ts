export const NOTE = "dates v1";

const DAY = 24 * 60 * 60 * 1000;

export function addDays(d: Date, n: number): Date {
  return new Date(d.getTime() + n * DAY);
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / DAY);
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
