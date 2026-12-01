import { afterAll, beforeAll, expect, it } from "vitest";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { startServer } from "../src/http.js";

let server: Server;
let base = "";

beforeAll(async () => {
  server = await startServer(0);
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => new Promise<void>((r) => server.close(() => r())));

it("answers health", async () => expect(await (await fetch(`${base}/health`)).json()).toEqual({ status: "ok" }));
it("prices a book", async () => {
  const body = await (await fetch(`${base}/books/FIC-00001/price?country=DE`)).json();
  expect(body).toEqual({ sku: "FIC-00001", net: 1499, gross: 1604 });
});
