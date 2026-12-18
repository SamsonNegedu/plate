import { describe, expect, it } from "vitest";
import { DEFAULT_WEIGHT_RANGE, parseWeightRange } from "./weightRange";

describe("parseWeightRange", () => {
  it("keeps a known range from the URL", () => {
    expect(parseWeightRange("30")).toBe("30");
    expect(parseWeightRange("all")).toBe("all");
  });

  it("falls back to the default for a missing or unknown range", () => {
    expect(parseWeightRange(null)).toBe(DEFAULT_WEIGHT_RANGE);
    expect(parseWeightRange("7")).toBe(DEFAULT_WEIGHT_RANGE);
  });
});
