import { expect, it } from "vitest";
import { slugify, uniqueSlug } from "../src/slug.js";

it("slugifies", () => expect(slugify("  Crème Brûlée: A History! ")).toBe("creme-brulee-a-history"));
it("makes unique slugs", () => {
  const taken = new Set(["paper", "paper-2"]);
  expect(uniqueSlug("Paper", taken)).toBe("paper-3");
  expect(uniqueSlug("!!!", new Set())).toBe("item");
});
