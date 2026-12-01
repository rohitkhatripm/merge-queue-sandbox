import { expect, it } from "vitest";
import { isEmail, isPositiveInt, required } from "../src/validate.js";

it("checks emails", () => {
  expect(isEmail("a@b.io")).toBe(true);
  expect(isEmail("a@b")).toBe(false);
});
it("checks positive ints", () => {
  expect(isPositiveInt(3)).toBe(true);
  expect(isPositiveInt(0)).toBe(false);
  expect(isPositiveInt(1.5)).toBe(false);
});
it("requires values", () => expect(() => required(undefined, "name")).toThrow("name is required"));
