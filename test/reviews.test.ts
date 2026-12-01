import { expect, it } from "vitest";
import { averageStars, isValidReview } from "../src/reviews.js";

it("averages to one decimal", () => {
  expect(averageStars([])).toBe(0);
  expect(averageStars([{ sku: "a", stars: 5, text: "x" }, { sku: "a", stars: 4, text: "y" }, { sku: "a", stars: 4, text: "z" }])).toBe(4.3);
});
it("validates", () => expect(isValidReview({ sku: "a", stars: 6, text: "x" })).toBe(false));
