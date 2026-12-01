import { expect, it } from "vitest";
import { Cart } from "../src/cart.js";

it("merges lines and sums", () => {
  const c = new Cart();
  c.addLine({ sku: "FIC-00001", qty: 1, unit: 1499 });
  c.addLine({ sku: "FIC-00001", qty: 2, unit: 1499 });
  c.addLine({ sku: "SCI-00001", qty: 1, unit: 2499 });
  expect(c.lines).toHaveLength(2);
  expect(c.subtotal()).toBe(1499 * 3 + 2499);
  c.remove("SCI-00001");
  expect(c.subtotal()).toBe(1499 * 3);
});
