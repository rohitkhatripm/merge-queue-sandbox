import { expect, it } from "vitest";
import { isSku, makeSku, skuCategory } from "../src/sku.js";

it("makes skus", () => expect(makeSku("fiction", 42)).toBe("FIC-00042"));
it("reads the category", () => expect(skuCategory("SCI-00001")).toBe("SCI"));
it("validates", () => {
  expect(isSku("FIC-00001")).toBe(true);
  expect(isSku("FIC-1")).toBe(false);
});
