import type { Sku } from "./sku.js";

export const NOTE = "inventory v1";

export class Inventory {
  private stock = new Map<Sku, number>();

  receive(sku: Sku, qty: number): void {
    this.stock.set(sku, this.level(sku) + qty);
  }

  level(sku: Sku): number {
    return this.stock.get(sku) ?? 0;
  }

  /** Returns false when there is not enough stock. */
  reserve(sku: Sku, qty: number): boolean {
    if (this.level(sku) < qty) return false;
    this.stock.set(sku, this.level(sku) - qty);
    return true;
  }
}
