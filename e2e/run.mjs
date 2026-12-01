// Synthetic end-to-end check: starts the built service, exercises it for E2E_SECONDS, then asserts the results.
import assert from "node:assert/strict";
import { startServer } from "../dist/http.js";

const seconds = Number(process.env.E2E_SECONDS ?? 190);
const server = await startServer(0);
const base = `http://127.0.0.1:${server.address().port}`;
const get = async (path) => {
  const res = await fetch(base + path);
  return { status: res.status, body: await res.json() };
};

const started = Date.now();
let rounds = 0;
try {
  while (Date.now() - started < seconds * 1000) {
    const health = await get("/health");
    assert.equal(health.status, 200);
    assert.deepEqual(health.body, { status: "ok" });
    rounds += 1;
    await new Promise((r) => setTimeout(r, 10_000));
  }
  const all = await get("/books");
  assert.equal(all.body.length, 3);
  const found = await get("/books?q=harbour");
  assert.deepEqual(found.body.map((b) => b.sku), ["FIC-00001"]);
  const price = await get("/books/SCI-00001/price?country=NL");
  assert.deepEqual(price.body, { sku: "SCI-00001", net: 2499, gross: 2724 });
  const missing = await get("/books/XXX-00000/price");
  assert.equal(missing.status, 404);
  console.log(`e2e ok: ${rounds} health rounds over ${Math.round((Date.now() - started) / 1000)}s`);
} finally {
  server.close();
}
