import { multiply, type Cents } from "./money.js";

export const NOTE = "tax v1";

export const RATES: Record<string, number> = { DE: 0.07, FR: 0.055, NL: 0.09 };

export function taxFor(net: Cents, country: string): Cents {
  const rate = RATES[country] ?? 0;
  return multiply(net, rate);
}

export function gross(net: Cents, country: string): Cents {
  return net + taxFor(net, country);
}
