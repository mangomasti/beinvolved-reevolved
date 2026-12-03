import { describe, expect, it } from "vitest";
import { clubs, events } from "@/data/mock";
import { recommendedClubs, upcomingEvents, decemberDays } from "@/lib/discovery";

describe("Home discovery rules", () => {
  it("recommends the three most recently updated accepting clubs without interests", () => {
    expect(recommendedClubs(clubs, []).map((club) => club.id)).toEqual([11, 3, 1]);
  });
  it("ranks by matching interests, with the latest update breaking ties", () => {
    expect(recommendedClubs(clubs, ["Tech", "Career"]).map((club) => club.id)).toEqual([11, 2, 7]);
  });
  it("excludes clubs that are not accepting members even when interests match", () => {
    expect(
      recommendedClubs(clubs, ["Dance", "Arts", "Culture"]).some((club) => club.id === 6),
    ).toBe(false);
  });
  it("shows the next three events on or after December 3 in time order", () => {
    expect(upcomingEvents(events).map((event) => event.id)).toEqual([3, 4, 5]);
  });
  it("includes an event on the reference day and excludes past events", () => {
    const event = events[0];
    if (!event) throw new Error("Missing test fixture");
    expect(
      upcomingEvents([{ ...event, id: 99, date: "2026-12-03" }, event]).map((item) => item.id),
    ).toEqual([99]);
  });
  it("aligns December 1 to Tuesday and includes all 31 dates", () => {
    const days = decemberDays();
    expect(days[2]).toBe("2026-12-01");
    expect(days.filter(Boolean)).toHaveLength(31);
    expect(days[32]).toBe("2026-12-31");
  });
});
