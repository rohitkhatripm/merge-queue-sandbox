import { beforeEach, expect, it } from "vitest";
import { Cart } from "../src/cart.js";
import { resetIds } from "../src/ids.js";
import { placeOrder, transition } from "../src/orders.js";

beforeEach(() => resetIds());

it("places an order with tax", () => {
  const c = new Cart();
  c.addLine({ sku: "FIC-00001", qty: 2, unit: 1000 });
  const o = placeOrder(c, "DE");
  expect(o).toEqual({ id: "ord_0001", total: 2140, status: "open" });
});

it("enforces transitions", () => {
  const o = { id: "ord_x", total: 1, status: "open" as const };
  expect(transition(o, "paid").status).toBe("paid");
  expect(() => transition(o, "shipped")).toThrow("cannot go from open to shipped");
});
