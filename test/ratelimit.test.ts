import { expect, it } from "vitest";
import { TokenBucket } from "../src/ratelimit.js";

it("limits and refills", () => {
  const b = new TokenBucket(2, 1, 0);
  expect(b.take(0)).toBe(true);
  expect(b.take(0)).toBe(true);
  expect(b.take(0)).toBe(false);
  expect(b.take(1000)).toBe(true);
});
