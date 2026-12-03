import { describe, expect, it } from "vitest";
import { events } from "@/data/mock";
import {
  filterEvents,
  monthCells,
  matchesDateRange,
  eventDots,
  monthForDate,
} from "@/lib/event-calendar";
const ids = (filters: Parameters<typeof filterEvents>[1], savedOnly = false) =>
  filterEvents(events, filters, [1, 11], savedOnly).map((event) => event.id);
describe("Events calendar rules", () => {
  it("keeps all thirteen events including November for unfiltered browsing", () => {
    expect(ids({})).toHaveLength(13);
  });
  it("inherits interest and category from the host", () => {
    expect(ids({ interest: ["Tech"] })).toEqual([2, 7]);
    expect(ids({ category: ["Music"] })).toEqual([5]);
  });
  it("uses OR within a filter and AND across filters", () => {
    expect(ids({ interest: ["Gaming", "Music"], cost: ["Free"] })).toEqual([1, 3, 5, 7]);
    expect(ids({ interest: ["Tech"], cost: ["Paid"] })).toEqual([]);
  });
  it("filters by cost", () => {
    expect(ids({ cost: ["Paid"] })).toEqual([10, 11]);
  });
  it("filters by exact host club", () => {
    expect(ids({ club: ["Crimson Tabletop Collective"] })).toEqual([1, 3]);
  });
  it("restricts saved clubs to ids 1 and 11", () => {
    expect(ids({}, true)).toEqual([1, 3, 7]);
  });
  it("uses Nov 29 through Dec 5 for this week", () => {
    expect(matchesDateRange("2026-11-29", "This week")).toBe(true);
    expect(matchesDateRange("2026-12-05", "This week")).toBe(true);
    expect(matchesDateRange("2026-12-06", "This week")).toBe(false);
  });
  it("uses Dec 5 and 6 for this weekend", () => {
    expect(matchesDateRange("2026-12-05", "This weekend")).toBe(true);
    expect(matchesDateRange("2026-12-06", "This weekend")).toBe(true);
    expect(matchesDateRange("2026-12-04", "This weekend")).toBe(false);
  });
  it("uses Dec 6 through 12 for next week", () => {
    expect(ids({ date: ["Next week"] })).toEqual([7, 8, 9, 10, 11]);
  });
  it("aligns December to Tuesday and January to Friday", () => {
    expect(monthCells(11)[2]).toBe("2026-12-01");
    expect(monthCells(12)[5]).toBe("2027-01-01");
    expect(monthCells(10).filter(Boolean)).toHaveLength(30);
  });
  it("maps date links to their month", () => {
    expect(monthForDate("2026-12-04")).toBe(11);
    expect(monthForDate("2027-01-15")).toBe(12);
  });
  it("marks Dec 4 saved club events filled and others hollow", () => {
    expect(eventDots(events, "2026-12-04", [1, 11])).toEqual([
      { id: 3, saved: true },
      { id: 4, saved: false },
      { id: 5, saved: false },
    ]);
  });
  it("limits dots to three per day", () => {
    const event = events[2];
    if (!event) throw new Error("Missing fixture");
    expect(
      eventDots(
        [1, 2, 3, 4].map((id) => ({ ...event, id })),
        event.date,
        [1],
      ),
    ).toHaveLength(3);
  });
});
