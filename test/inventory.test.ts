import { expect, it } from "vitest";
import { Inventory } from "../src/inventory.js";

it("tracks stock", () => {
  const inv = new Inventory();
  inv.receive("FIC-00001", 5);
  expect(inv.level("FIC-00001")).toBe(5);
});

it("reserves only what is in stock", () => {
  const inv = new Inventory();
  inv.receive("FIC-00001", 2);
  expect(inv.reserve("FIC-00001", 3)).toBe(false);
  expect(inv.reserve("FIC-00001", 2)).toBe(true);
  expect(inv.level("FIC-00001")).toBe(0);
});
