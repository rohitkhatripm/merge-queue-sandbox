import { expect, it } from "vitest";
import { applyDiscount, parseCode } from "../src/discounts.js";

it("applies percentage and fixed discounts", () => {
  expect(applyDiscount(2000, { kind: "pct", pct: 10 })).toBe(1800);
  expect(applyDiscount(500, { kind: "fixed", amount: 800 })).toBe(0);
});
it("parses codes", () => {
  expect(parseCode("save15")).toEqual({ kind: "pct", pct: 15 });
  expect(parseCode("OFF5")).toEqual({ kind: "fixed", amount: 500 });
  expect(parseCode("FREE")).toBeUndefined();
});
