import { describe, it, expect } from "vitest";
import { clubs, events } from "@/data/mock";
import { joiningFacts, canMarkInterested, clubUpcomingEvents } from "@/lib/profile";
function club(id: number) {
  const result = clubs.find((item) => item.id === id);
  if (!result) throw new Error("Missing fixture");
  return result;
}
describe("Club profile rules", () => {
  it("uses the actual meeting, time and dues for open clubs", () => {
    expect(joiningFacts(club(1))).toEqual({
      meets: "Tue 7:00 PM, Maple Hall 204",
      time: "about 2 hrs / week",
      dues: "Free",
      requirements: "None",
      steps: ["Come to any meeting", "Fill out the 1-minute interest form", "Join the GroupMe"],
    });
  });
  it("uses application requirements and actual semester dues", () => {
    expect(joiningFacts(club(2)).dues).toBe("$20/semester");
    expect(joiningFacts(club(2)).requirements).toBe("Short application (3 questions)");
    expect(joiningFacts(club(2)).steps[2]).toBe("Hear back within 1 week");
  });
  it("uses interview or audition requirements", () => {
    expect(joiningFacts(club(6)).requirements).toBe(
      "Call-out attendance and a 10-minute interview (or audition for dance)",
    );
    expect(joiningFacts(club(10)).steps[2]).toBe("Results emailed within 3 days");
  });
  it("prevents marking closed clubs interested", () => {
    expect(canMarkInterested(club(6))).toBe(false);
    expect(canMarkInterested(club(1))).toBe(true);
  });
  it("only shows future events belonging to the club", () => {
    expect(clubUpcomingEvents(events, 1).map((event) => event.id)).toEqual([3]);
    expect(clubUpcomingEvents(events, 2)).toEqual([]);
  });
  it("limits upcoming club events to three", () => {
    const fixture = events.find((event) => event.id === 3);
    if (!fixture) throw new Error("Missing fixture");
    expect(
      clubUpcomingEvents(
        [0, 1, 2, 3].map((id) => ({ ...fixture, id })),
        1,
      ),
    ).toHaveLength(3);
  });
});
