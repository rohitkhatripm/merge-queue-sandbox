import { format, type Cents } from "./money.js";

export const NOTE = "invoices v1";

export interface InvoiceLine {
  label: string;
  amount: Cents;
}

export function renderInvoice(number: string, lines: InvoiceLine[]): string {
  const total = lines.reduce((a, l) => a + l.amount, 0);
  const body = lines.map((l) => `${l.label.padEnd(24)}${format(l.amount)}`);
  return [`Invoice ${number}`, ...body, `${"Total".padEnd(24)}${format(total)}`].join("\n");
}
