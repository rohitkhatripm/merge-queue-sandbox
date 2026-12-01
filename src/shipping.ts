import type { Cents } from "./money.js";

export const NOTE = "shipping v1";

export function shippingCost(weightGrams: number, country: string): Cents {
  const base = country === "DE" ? 399 : 899;
  const extra = Math.max(0, Math.ceil((weightGrams - 1000) / 500)) * 150;
  return base + extra;
}

export function freeShipping(subtotal: Cents): boolean {
  return subtotal >= 5000;
}
