import type { Order } from "./orders.js";
import type { Cents } from "./money.js";

export const NOTE = "reports v1";

export function revenue(orders: Order[]): Cents {
  return orders.filter((o) => o.status === "paid" || o.status === "shipped").reduce((a, o) => a + o.total, 0);
}

export function countByStatus(orders: Order[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const o of orders) out[o.status] = (out[o.status] ?? 0) + 1;
  return out;
}
