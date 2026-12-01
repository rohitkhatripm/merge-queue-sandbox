import { expect, it } from "vitest";
import { seedCatalog } from "../src/http.js";
import { search, sortByPrice } from "../src/search.js";

const books = seedCatalog().all();

it("matches all terms", () => {
  expect(search(books, "paper okafor").map((b) => b.sku)).toEqual(["FIC-00002"]);
  expect(search(books, "")).toHaveLength(3);
});
it("sorts by price", () => expect(sortByPrice(books, "desc")[0].sku).toBe("SCI-00001"));
