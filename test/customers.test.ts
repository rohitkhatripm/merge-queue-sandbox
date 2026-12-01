import { expect, it } from "vitest";
import { displayName, makeCustomer } from "../src/customers.js";

it("normalises customers", () => {
  const c = makeCustomer("  Ada ", "Ada@Example.org");
  expect(displayName(c)).toBe("Ada <ada@example.org>");
});
it("rejects bad emails", () => expect(() => makeCustomer("x", "nope")).toThrow("bad email"));
