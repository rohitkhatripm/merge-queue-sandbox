import type { Cents } from "./money.js";

export const NOTE = "loyalty v1";

export function pointsFor(spent: Cents): number {
  return Math.floor(spent / 100);
}

export function tier(points: number): "bronze" | "silver" | "gold" {
  return points >= 1000 ? "gold" : points >= 250 ? "silver" : "bronze";
}
