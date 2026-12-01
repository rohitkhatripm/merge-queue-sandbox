import { expect, it } from "vitest";
import type { Order } from "../src/orders.js";
import { countByStatus, revenue } from "../src/reports.js";

const orders: Order[] = [
  { id: "1", total: 100, status: "paid" },
  { id: "2", total: 200, status: "shipped" },
  { id: "3", total: 400, status: "cancelled" },
];

it("sums revenue", () => expect(revenue(orders)).toBe(300));
it("counts by status", () => expect(countByStatus(orders)).toEqual({ paid: 1, shipped: 1, cancelled: 1 }));
