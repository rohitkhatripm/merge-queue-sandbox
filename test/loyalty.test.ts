import { expect, it } from "vitest";
import { pointsFor, tier } from "../src/loyalty.js";

it("earns a point per euro", () => expect(pointsFor(1999)).toBe(19));
it("assigns tiers", () => {
  expect(tier(10)).toBe("bronze");
  expect(tier(250)).toBe("silver");
  expect(tier(1000)).toBe("gold");
});
