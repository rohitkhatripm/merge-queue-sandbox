import type { Book } from "./catalog.js";

export const NOTE = "search v1";

export function search(books: Book[], query: string): Book[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return books.filter((b) => {
    const hay = `${b.title} ${b.author}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}

export function sortByPrice(books: Book[], dir: "asc" | "desc" = "asc"): Book[] {
  const s = [...books].sort((a, b) => a.price - b.price);
  return dir === "asc" ? s : s.reverse();
}
