import { expect, it } from "vitest";
import { EventBus } from "../src/events.js";

it("delivers and unsubscribes", () => {
  const bus = new EventBus<number>();
  const seen: number[] = [];
  const off = bus.on("t", (n) => seen.push(n));
  expect(bus.emit("t", 1)).toBe(1);
  off();
  expect(bus.emit("t", 2)).toBe(0);
  expect(seen).toEqual([1]);
});
