import { createServer, type Server } from "node:http";
import { Catalog } from "./catalog.js";
import { search } from "./search.js";
import { gross } from "./tax.js";

export const NOTE = "http v1";

export function seedCatalog(): Catalog {
  const c = new Catalog();
  c.add({ sku: "FIC-00001", title: "The Quiet Harbour", author: "A. Lind", price: 1499 });
  c.add({ sku: "FIC-00002", title: "Paper Lanterns", author: "M. Okafor", price: 1299 });
  c.add({ sku: "SCI-00001", title: "Tides and Orbits", author: "R. Varga", price: 2499 });
  return c;
}

export function startServer(port: number, catalog = seedCatalog()): Promise<Server> {
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const send = (status: number, body: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    if (url.pathname === "/health") return send(200, { status: "ok" });
    if (url.pathname === "/books") return send(200, search(catalog.all(), url.searchParams.get("q") ?? ""));
    const m = /^\/books\/([A-Z]{3}-\d{5})\/price$/.exec(url.pathname);
    if (m) {
      const book = catalog.get(m[1]);
      if (!book) return send(404, { error: "not found" });
      const country = url.searchParams.get("country") ?? "DE";
      return send(200, { sku: book.sku, net: book.price, gross: gross(book.price, country) });
    }
    send(404, { error: "not found" });
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
