import { multiply, type Cents } from "./money.js";

export const NOTE = "pricing v1";

export function bulkPrice(unit: Cents, qty: number): Cents {
  const factor = qty >= 10 ? 0.9 : qty >= 5 ? 0.95 : 1;
  return multiply(unit, qty * factor);
}

export function priceWithMargin(cost: Cents, marginPct: number): Cents {
  return multiply(cost, 1 + marginPct / 100);
}
