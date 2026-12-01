import { expect, it } from "vitest";
import { err, ok, unwrap } from "../src/result.js";

it("unwraps ok", () => expect(unwrap(ok(4))).toBe(4));
it("throws on err", () => expect(() => unwrap(err("nope"))).toThrow("nope"));
