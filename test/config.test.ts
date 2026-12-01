import { expect, it } from "vitest";
import { DEFAULTS, loadConfig } from "../src/config.js";

it("falls back to defaults", () => expect(loadConfig({})).toEqual(DEFAULTS));
it("reads the environment", () => expect(loadConfig({ PORT: "9000", COUNTRY: "FR" }).port).toBe(9000));
