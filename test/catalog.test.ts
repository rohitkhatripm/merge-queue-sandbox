import { expect, it } from "vitest";
import { Catalog } from "../src/catalog.js";

it("adds and reads books", () => {
  const c = new Catalog();
  c.add({ sku: "FIC-00001", title: "T", author: "A", price: 100 });
  expect(c.get("FIC-00001")?.title).toBe("T");
  expect(c.all()).toHaveLength(1);
});

it("rejects duplicates", () => {
  const c = new Catalog();
  const b = { sku: "FIC-00001", title: "T", author: "A", price: 100 };
  c.add(b);
  expect(() => c.add(b)).toThrow("duplicate");
});
