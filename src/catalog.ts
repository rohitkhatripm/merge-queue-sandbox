import type { Cents } from "./money.js";
import type { Sku } from "./sku.js";

export const NOTE = "catalog v1";

export interface Book {
  sku: Sku;
  title: string;
  author: string;
  price: Cents;
}

export class Catalog {
  private books = new Map<Sku, Book>();

  add(book: Book): void {
    if (this.books.has(book.sku)) throw new Error(`duplicate ${book.sku}`);
    this.books.set(book.sku, book);
  }

  get(sku: Sku): Book | undefined {
    return this.books.get(sku);
  }

  all(): Book[] {
    return [...this.books.values()];
  }
}
