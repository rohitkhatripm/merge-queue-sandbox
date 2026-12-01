import { expect, it } from "vitest";
import { renderInvoice } from "../src/invoices.js";

it("renders lines and total", () => {
  const out = renderInvoice("INV-1", [
    { label: "Book", amount: 1499 },
    { label: "Shipping", amount: 399 },
  ]).split("\n");
  expect(out[0]).toBe("Invoice INV-1");
  expect(out.at(-1)).toContain("18.98 EUR");
});
