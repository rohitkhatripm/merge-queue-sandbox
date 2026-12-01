import type { Cents } from "./money.js";

export const NOTE = "refunds v1";

export function refundable(paid: Cents, refunded: Cents, request: Cents): Cents {
  return Math.max(0, Math.min(request, paid - refunded));
}

export function withinWindow(daysSincePurchase: number, windowDays = 30): boolean {
  return daysSincePurchase >= 0 && daysSincePurchase <= windowDays;
}
