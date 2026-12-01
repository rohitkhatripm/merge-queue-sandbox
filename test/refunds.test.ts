import { expect, it } from "vitest";
import { refundable, withinWindow } from "../src/refunds.js";

it("caps refunds", () => {
  expect(refundable(1000, 300, 900)).toBe(700);
  expect(refundable(1000, 1000, 1)).toBe(0);
});
it("checks the window", () => {
  expect(withinWindow(30)).toBe(true);
  expect(withinWindow(31)).toBe(false);
});
