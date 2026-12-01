export const NOTE = "sku v1";

export type Sku = string;

export function makeSku(category: string, n: number): Sku {
  return `${category.slice(0, 3).toUpperCase()}-${String(n).padStart(5, "0")}`;
}

export function skuCategory(sku: Sku): string {
  return sku.split("-")[0];
}

export function isSku(s: string): boolean {
  return /^[A-Z]{3}-\d{5}$/.test(s);
}
