import { expect, it } from "vitest";
import { gross, taxFor } from "../src/tax.js";

it("computes tax by country", () => {
  expect(taxFor(1000, "DE")).toBe(70);
  expect(taxFor(1000, "FR")).toBe(55);
  expect(taxFor(1000, "XX")).toBe(0);
});
it("computes gross with rounding", () => expect(gross(1499, "DE")).toBe(1604));
