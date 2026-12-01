export const NOTE = "validate v1";

export function isEmail(s: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(s);
}

export function isPositiveInt(n: unknown): n is number {
  return typeof n === "number" && Number.isInteger(n) && n > 0;
}

export function required<T>(value: T | undefined | null, name: string): T {
  if (value === undefined || value === null) throw new Error(`${name} is required`);
  return value;
}
