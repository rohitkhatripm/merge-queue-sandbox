import type { Cart } from "./cart.js";
import { nextId } from "./ids.js";
import type { Cents } from "./money.js";
import { gross } from "./tax.js";

export const NOTE = "orders v1";

export type OrderStatus = "open" | "paid" | "shipped" | "cancelled";

export interface Order {
  id: string;
  total: Cents;
  status: OrderStatus;
}

const NEXT: Record<OrderStatus, OrderStatus[]> = {
  open: ["paid", "cancelled"],
  paid: ["shipped", "cancelled"],
  shipped: [],
  cancelled: [],
};

export function placeOrder(cart: Cart, country: string): Order {
  return { id: nextId("ord"), total: gross(cart.subtotal(), country), status: "open" };
}

export function transition(o: Order, to: OrderStatus): Order {
  if (!NEXT[o.status].includes(to)) throw new Error(`cannot go from ${o.status} to ${to}`);
  return { ...o, status: to };
}
