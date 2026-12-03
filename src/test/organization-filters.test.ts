import { describe, expect, it } from "vitest";
import { clubs } from "@/data/mock";
import { filterOrganizations, FILTER_DEFINITIONS } from "@/lib/organization-filters";
const ids = (filters: Parameters<typeof filterOrganizations>[1], query = "") =>
  filterOrganizations(clubs, filters, query).map((club) => club.id);

describe("Organization discovery", () => {
  it("has all ten requested filters", () => {
    expect(FILTER_DEFINITIONS.map((filter) => filter.key)).toEqual([
      "interest",
      "category",
      "activity",
      "day",
      "hours",
      "dues",
      "size",
      "join",
      "format",
      "active",
    ]);
  });
  it("uses OR within a filter", () => {
    expect(ids({ interest: ["Music", "Sports"] })).toEqual([3, 9]);
  });
  it("uses AND across filters and the query", () => {
    expect(ids({ interest: ["Tech"], dues: ["Paid"] }, "career")).toEqual([2, 11]);
    expect(ids({ interest: ["Tech"], dues: ["Free"] })).toEqual([]);
  });
  it("searches names without case sensitivity", () => {
    expect(ids({}, "ROBOTICS")).toEqual([11]);
  });
  it("searches descriptions and interest tags", () => {
    expect(ids({}, "no broadcasting experience")).toEqual([9]);
    expect(ids({}, "outdoors")).toEqual([3, 8]);
  });
  it("filters category", () => {
    expect(ids({ category: ["Arts & Media"] })).toEqual([5, 6]);
  });
  it("filters activity type", () => {
    expect(ids({ activity: ["Competitive"] })).toEqual([6, 10, 11]);
  });
  it("matches both days for a twice-weekly club", () => {
    expect(ids({ day: ["Wed"] })).toEqual([2, 6, 12]);
  });
  it("uses the requested weekly-hour ranges", () => {
    expect(ids({ hours: ["1-2 hrs"] })).toEqual([1, 4, 7, 8, 12]);
    expect(ids({ hours: ["3-4 hrs"] })).toEqual([2, 3, 5, 9, 10]);
    expect(ids({ hours: ["5+ hrs"] })).toEqual([6, 11]);
  });
  it("distinguishes free and paid dues", () => {
    expect(ids({ dues: ["Paid"] })).toEqual([2, 4, 6, 10, 11]);
  });
  it("uses concrete member counts for all size ranges", () => {
    expect(ids({ size: ["Small (under 25)"] })).toEqual([4, 8, 9]);
    expect(ids({ size: ["Medium (25-75)"] })).toEqual([1, 5, 6, 7, 10, 11]);
    expect(ids({ size: ["Large (75+)"] })).toEqual([2, 3, 12]);
  });
  it("filters how to join", () => {
    expect(ids({ join: ["Interview"] })).toEqual([6, 10]);
  });
  it("filters meeting format", () => {
    expect(ids({ format: ["Hybrid"] })).toEqual([2, 7, 12]);
    expect(ids({ format: ["Online"] })).toEqual([]);
  });
  it("filters by the 30-day active cutoff", () => {
    expect(ids({ active: ["Not recently updated"] })).toEqual([5, 8, 12]);
  });
  it("shows all twelve clubs when filters are cleared", () => {
    expect(ids({})).toHaveLength(12);
  });
});
