import { beforeEach, expect, it } from "vitest";
import { isId, nextId, resetIds } from "../src/ids.js";

beforeEach(() => resetIds());

it("generates sequential prefixed ids", () => {
  expect(nextId("ord")).toBe("ord_0001");
  expect(nextId("ord")).toBe("ord_0002");
});

it("recognises ids", () => {
  expect(isId(nextId("cus"), "cus")).toBe(true);
  expect(isId("cus-1", "cus")).toBe(false);
});
