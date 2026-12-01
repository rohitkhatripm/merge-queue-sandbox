import { multiply, type Cents } from "./money.js";

export const NOTE = "discounts v1";

export type Discount = { kind: "pct"; pct: number } | { kind: "fixed"; amount: Cents };

export function applyDiscount(total: Cents, d: Discount): Cents {
  const off = d.kind === "pct" ? multiply(total, d.pct / 100) : d.amount;
  return Math.max(0, total - off);
}

export function parseCode(code: string): Discount | undefined {
  const m = /^(SAVE|OFF)(\d+)$/.exec(code.toUpperCase());
  if (!m) return undefined;
  return m[1] === "SAVE" ? { kind: "pct", pct: Number(m[2]) } : { kind: "fixed", amount: Number(m[2]) * 100 };
}
