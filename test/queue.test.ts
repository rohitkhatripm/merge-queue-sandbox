import { expect, it } from "vitest";
import { WorkQueue } from "../src/queue.js";

it("pops by priority", () => {
  const q = new WorkQueue<string>();
  q.push("low");
  q.push("high", 5);
  expect(q.pop()).toBe("high");
  expect(q.length).toBe(1);
});
