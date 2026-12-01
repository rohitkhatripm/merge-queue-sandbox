import { existsSync } from "node:fs";
import { expect, it } from "vitest";

it("has no stray dry-run note 5", () => expect(existsSync("docs/dry-run-5.txt")).toBe(false));
