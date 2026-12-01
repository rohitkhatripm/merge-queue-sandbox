import { expect, it } from "vitest";
import { bulkPrice, priceWithMargin } from "../src/pricing.js";

it("discounts bulk", () => {
  expect(bulkPrice(1000, 1)).toBe(1000);
  expect(bulkPrice(1000, 5)).toBe(4750);
  expect(bulkPrice(1000, 10)).toBe(9000);
});
it("adds margin", () => expect(priceWithMargin(1000, 25)).toBe(1250));
