import { describe, expect, it } from "vitest";
import {
  TODAY,
  clubs,
  events,
  daysSinceUpdate,
  isActive,
  JOIN_RULES,
  type Interest,
} from "@/data/mock";
import {
  DEFAULT_SAVED_CLUB_IDS,
  MAX_INTERESTS,
  toggleInterestSelection,
  readPreferences,
} from "@/context/prototype-context";

describe("Prototype rules", () => {
  it("uses December 3, 2026 as its fixed reference date", () => {
    expect(TODAY).toBe("2026-12-03");
    expect(daysSinceUpdate("2026-11-30")).toBe(3);
  });
  it("marks updates at 30 days active and older updates stale", () => {
    expect(isActive({ lastUpdated: "2026-11-03" })).toBe(true);
    expect(isActive({ lastUpdated: "2026-11-02" })).toBe(false);
  });
  it("pre-saves only clubs 1 and 11", () => {
    expect(DEFAULT_SAVED_CLUB_IDS).toEqual([1, 11]);
    expect(readPreferences(null).selectedInterests).toEqual([]);
  });
  it("limits interests to five while allowing removal", () => {
    const selected: Interest[] = ["Music", "Sports", "Career", "Culture", "Service"];
    expect(MAX_INTERESTS).toBe(5);
    expect(toggleInterestSelection(selected, "Gaming")).toEqual(selected);
    expect(toggleInterestSelection(selected, "Music")).toHaveLength(4);
  });
  it("restores saved preferences while rejecting corrupt storage", () => {
    expect(readPreferences("{bad")).toEqual({ savedClubIds: [1, 11], selectedInterests: [] });
    expect(readPreferences('{"savedClubIds":[2,3],"selectedInterests":["Tech"]}')).toEqual({
      savedClubIds: [2, 3],
      selectedInterests: ["Tech"],
    });
  });
  it("has the specified twelve clubs and thirteen events", () => {
    expect(clubs).toHaveLength(12);
    expect(events).toHaveLength(13);
    expect(clubs.find((club) => club.id === 6)?.accepting).toBe(false);
  });
  it("uses three joining steps for every joining method", () => {
    expect(JOIN_RULES.Open.steps).toEqual([
      "Come to any meeting",
      "Fill out the 1-minute interest form",
      "Join the GroupMe",
    ]);
    expect(JOIN_RULES.Application.steps[2]).toBe("Hear back within 1 week");
    expect(JOIN_RULES.Interview.steps[2]).toBe("Results emailed within 3 days");
  });
  it("keeps recent activity at or before each last update", () => {
    for (const club of clubs) {
      expect(club.recentActivity).toHaveLength(3);
      for (const activity of club.recentActivity)
        expect(activity.date <= club.lastUpdated).toBe(true);
    }
  });
});
