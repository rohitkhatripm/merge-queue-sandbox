import { add, multiply, type Cents } from "./money.js";
import type { Sku } from "./sku.js";

export const NOTE = "cart v1";

export interface Line {
  sku: Sku;
  qty: number;
  unit: Cents;
}

export class Cart {
  readonly lines: Line[] = [];

  addLine(line: Line): void {
    const same = this.lines.find((l) => l.sku === line.sku);
    if (same) same.qty += line.qty;
    else this.lines.push({ ...line });
  }

  remove(sku: Sku): void {
    const i = this.lines.findIndex((l) => l.sku === sku);
    if (i >= 0) this.lines.splice(i, 1);
  }

  subtotal(): Cents {
    return add(...this.lines.map((l) => multiply(l.unit, l.qty)));
  }
}
