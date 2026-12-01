import { expect, it } from "vitest";
import { makeLogger } from "../src/logger.js";

it("filters below the minimum level", () => {
  const lines: string[] = [];
  const log = makeLogger("warn", (l) => lines.push(l));
  log("info", "quiet");
  log("error", "loud");
  expect(lines).toEqual(["[error] loud"]);
});
