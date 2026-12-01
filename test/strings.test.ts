import { expect, it } from "vitest";
import { countWords, titleCase, truncate } from "../src/strings.js";

it("title-cases", () => expect(titleCase("the  quiet HARBOUR")).toBe("The Quiet Harbour"));
it("truncates", () => {
  expect(truncate("abcdef", 4)).toBe("abc…");
  expect(truncate("abc", 4)).toBe("abc");
});
it("counts words", () => expect(countWords("  one two\tthree ")).toBe(3));
