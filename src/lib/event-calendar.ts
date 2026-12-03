import { clubs, TODAY, type ClubEvent } from "@/data/mock";
import { FILTER_DEFINITIONS } from "@/lib/organization-filters";
export const EVENT_FILTERS = [
  { key: "interest", label: "Interest", options: FILTER_DEFINITIONS[0].options },
  { key: "category", label: "Category", options: FILTER_DEFINITIONS[1].options },
  { key: "date", label: "Date", options: ["This week", "This weekend", "Next week"] },
  { key: "cost", label: "Cost", options: ["Free", "Paid"] },
  { key: "club", label: "Club", options: clubs.map((club) => club.name) },
] as const;
export type EventFilterKey = (typeof EVENT_FILTERS)[number]["key"];
export type EventFilters = Partial<Record<EventFilterKey, string[]>>;
export function matchesDateRange(date: string, range: string): boolean {
  // Calendar weeks run Sunday through Saturday, matching the visible calendar.
  const today = new Date(`${TODAY}T00:00:00Z`);
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() - today.getUTCDay());
  const offset = Math.round((Date.parse(`${date}T00:00:00Z`) - start.getTime()) / 86400000);
  if (range === "This week") return offset >= 0 && offset <= 6;
  if (range === "This weekend") return offset >= 6 && offset <= 7;
  if (range === "Next week") return offset >= 7 && offset <= 13;
  return false;
}
function minutes(time: string) {
  const match = /^(\d+):(\d+) (AM|PM)$/.exec(time);
  return match
    ? ((Number(match[1]) % 12) + (match[3] === "PM" ? 12 : 0)) * 60 + Number(match[2])
    : 0;
}
export function filterEvents(
  events: ClubEvent[],
  filters: EventFilters,
  savedIds: number[],
  savedOnly: boolean,
): ClubEvent[] {
  return events
    .filter((event) => {
      const club = clubs.find((club) => club.id === event.clubId);
      if (!club || (savedOnly && !savedIds.includes(event.clubId))) return false;
      return EVENT_FILTERS.every(({ key }) => {
        const options = filters[key] ?? [];
        return (
          !options.length ||
          options.some((option) => {
            switch (key) {
              case "interest":
                return club.interests.some((interest) => interest === option);
              case "category":
                return club.category === option;
              case "club":
                return club.name === option;
              case "cost":
                return (event.cost === 0 ? "Free" : "Paid") === option;
              case "date":
                return matchesDateRange(event.date, option);
            }
          })
        );
      });
    })
    .sort((a, b) => a.date.localeCompare(b.date) || minutes(a.time) - minutes(b.time));
}
export function monthCells(month: number): (string | null)[] {
  const start = new Date(Date.UTC(2026, month, 1));
  const count = new Date(Date.UTC(2026, month + 1, 0)).getUTCDate();
  const slots = Math.ceil((start.getUTCDay() + count) / 7) * 7;
  return Array.from({ length: slots }, (_, index) => {
    const day = index - start.getUTCDay() + 1;
    return day > 0 && day <= count
      ? `${2026 + Math.floor(month / 12)}-${String((month % 12) + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      : null;
  });
}
export function monthForDate(date: string): number {
  const value = new Date(`${date}T00:00:00Z`);
  return (value.getUTCFullYear() - 2026) * 12 + value.getUTCMonth();
}
export function calendarLabel(date: string, full = false) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: full ? "long" : "short",
    month: full ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
export function eventDots(events: ClubEvent[], date: string, savedIds: number[]) {
  return events
    .filter((event) => event.date === date)
    .slice(0, 3)
    .map((event) => ({ id: event.id, saved: savedIds.includes(event.clubId) }));
}
