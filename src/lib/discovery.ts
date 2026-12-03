import { TODAY, type Club, type ClubEvent, type Interest } from "@/data/mock";

export function recommendedClubs(clubs: Club[], interests: Interest[]): Club[] {
  const score = (club: Club) =>
    club.interests.filter((interest) => interests.includes(interest)).length;
  return clubs
    .filter((club) => club.accepting)
    .sort((a, b) => score(b) - score(a) || b.lastUpdated.localeCompare(a.lastUpdated))
    .slice(0, 3);
}
export function upcomingEvents(events: ClubEvent[], limit = 3): ClubEvent[] {
  return events
    .filter((event) => event.date >= TODAY)
    .sort((a, b) => a.date.localeCompare(b.date) || eventMinutes(a.time) - eventMinutes(b.time))
    .slice(0, limit);
}
function eventMinutes(time: string): number {
  const match = /^(\d+):(\d+) (AM|PM)$/.exec(time);
  if (!match) return 0;
  return ((Number(match[1]) % 12) + (match[3] === "PM" ? 12 : 0)) * 60 + Number(match[2]);
}
export function dateParts(date: string) {
  const value = new Date(`${date}T00:00:00Z`);
  return {
    month: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(value),
    day: value.getUTCDate(),
  };
}
export function decemberDays(): (string | null)[] {
  return [
    ...Array.from({ length: 2 }, () => null),
    ...Array.from({ length: 31 }, (_, index) => `2026-12-${String(index + 1).padStart(2, "0")}`),
    ...Array.from({ length: 2 }, () => null),
  ];
}
