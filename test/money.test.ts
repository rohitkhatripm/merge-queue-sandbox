import { describe, expect, it } from "vitest";
import { add, cents, format, multiply } from "../src/money.js";

describe("money", () => {
  it("converts units to cents", () => expect(cents(12.345)).toBe(1235));
  it("adds", () => expect(add(100, 250, 5)).toBe(355));
  it("multiplies with rounding", () => expect(multiply(999, 1.5)).toBe(1499));
  it("formats", () => {
    expect(format(1205)).toBe("12.05 EUR");
    expect(format(-7, "USD")).toBe("-0.07 USD");
  });
});
