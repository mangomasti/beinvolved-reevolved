import { describe, expect, it } from "vitest";
import { showsInlineOptions } from "@/lib/filter-presentation";
import { FILTER_DEFINITIONS } from "@/lib/organization-filters";
describe("Filter option threshold", () => {
  it("keeps groups of three or fewer options inline", () => {
    expect(showsInlineOptions(["A"])).toBe(true);
    expect(showsInlineOptions(["A", "B", "C"])).toBe(true);
    expect(showsInlineOptions(["A", "B", "C", "D"])).toBe(false);
  });
  it("classifies all six short organization filters as inline", () => {
    expect(
      FILTER_DEFINITIONS.filter((filter) => showsInlineOptions(filter.options)).map(
        (filter) => filter.key,
      ),
    ).toEqual(["hours", "dues", "size", "join", "format", "active"]);
  });
});
