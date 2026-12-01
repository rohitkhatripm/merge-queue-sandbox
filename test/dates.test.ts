import { expect, it } from "vitest";
import { addDays, daysBetween, isoDate } from "../src/dates.js";

const d = new Date("2026-01-30T12:00:00Z");

it("adds days across months", () => expect(isoDate(addDays(d, 3))).toBe("2026-02-02"));
it("counts days between", () => expect(daysBetween(d, addDays(d, -10))).toBe(-10));
