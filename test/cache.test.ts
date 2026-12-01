import { expect, it } from "vitest";
import { LruCache } from "../src/cache.js";

it("evicts the least recently used", () => {
  const c = new LruCache<number>(2);
  c.set("a", 1);
  c.set("b", 2);
  c.get("a");
  c.set("c", 3);
  expect(c.get("b")).toBeUndefined();
  expect(c.get("a")).toBe(1);
  expect(c.size).toBe(2);
});
