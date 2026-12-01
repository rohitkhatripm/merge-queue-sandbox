export const NOTE = "money v1";

/** Amounts are integer cents. */
export type Cents = number;

export function cents(units: number): Cents {
  return Math.round(units * 100);
}

export function add(...xs: Cents[]): Cents {
  return xs.reduce((a, b) => a + b, 0);
}

export function multiply(c: Cents, factor: number): Cents {
  return Math.round(c * factor);
}

export function format(c: Cents, currency = "EUR"): string {
  const sign = c < 0 ? "-" : "";
  const abs = Math.abs(c);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")} ${currency}`;
}
