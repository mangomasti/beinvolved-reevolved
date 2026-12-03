import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { EventsScreen } from "@/components/beinvolved/events-screen";
interface EventSearch {
  date?: string;
}
export const Route = createFileRoute("/events")({
  validateSearch: (search: Record<string, unknown>): EventSearch => {
    const date = search["date"];
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return {};
    const parsedDate = new Date(`${date}T00:00:00Z`);
    return Number.isFinite(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date
      ? { date }
      : {};
  },
  head: () =>
    pageHead(
      "Events",
      "Explore the IU Bloomington student events calendar and find events hosted by your favorite clubs.",
    ),
  component: Events,
});
function Events() {
  const { date } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <EventsScreen
      date={date ?? "2026-12-04"}
      onSelect={(selected) => {
        void navigate({ search: { date: selected }, resetScroll: false });
      }}
    />
  );
}
