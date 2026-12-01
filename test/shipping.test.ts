import { expect, it } from "vitest";
import { freeShipping, shippingCost } from "../src/shipping.js";

it("charges by weight and country", () => {
  expect(shippingCost(800, "DE")).toBe(399);
  expect(shippingCost(1600, "DE")).toBe(399 + 300);
  expect(shippingCost(800, "FR")).toBe(899);
});
it("ships free above 50 EUR", () => expect(freeShipping(5000)).toBe(true));
