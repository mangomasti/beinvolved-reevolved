import { useState, useEffect } from "react";
import { events } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import {
  EVENT_FILTERS,
  filterEvents,
  monthForDate,
  calendarLabel,
  type EventFilterKey,
  type EventFilters,
} from "@/lib/event-calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { FilterDropdown } from "./filter-dropdown";
import { EventMonth } from "./event-month";
import { EventDetails } from "./event-details";
export function EventsScreen({
  date,
  onSelect,
}: {
  date: string;
  onSelect: (date: string) => void;
}) {
  const { savedClubIds } = usePrototype();
  const [filters, setFilters] = useState<EventFilters>({});
  const [savedOnly, setSavedOnly] = useState(false);
  const [openFilter, setOpenFilter] = useState<EventFilterKey | null>(null);
  const [view, setView] = useState<"month" | "list">("month");
  const [month, setMonth] = useState(monthForDate(date));
  const [expandedId, setExpandedId] = useState<number | null>(null);
  useEffect(() => {
    setMonth(monthForDate(date));
    setExpandedId(null);
  }, [date]);
  const filtered = filterEvents(events, filters, savedClubIds, savedOnly);
  const dayEvents = filtered.filter((event) => event.date === date);
  const openId = dayEvents.some((event) => event.id === expandedId) ? expandedId : dayEvents[0]?.id;
  const dates = [...new Set(filtered.map((event) => event.date))];
  function clear() {
    setFilters({});
    setSavedOnly(false);
  }
  return (
    <div className="events-screen">
      <h1 className="sr-only">Events</h1>
      <div className="events-controls">
        <div className="events-filter-row">
          {EVENT_FILTERS.map((filter) => (
            <FilterDropdown
              key={filter.key}
              label={filter.label}
              options={filter.options}
              selected={filters[filter.key] ?? []}
              open={openFilter === filter.key}
              onOpen={() => setOpenFilter(openFilter === filter.key ? null : filter.key)}
              onToggle={(option) => {
                setExpandedId(null);
                setFilters((current) => {
                  const selected = current[filter.key] ?? [];
                  return {
                    ...current,
                    [filter.key]: selected.includes(option)
                      ? selected.filter((item) => item !== option)
                      : [...selected, option],
                  };
                });
              }}
              {...(filter.key === "interest" ? { initialOptionCount: 6 } : {})}
            />
          ))}
        </div>
        <div className="events-secondary-controls">
          <label className="saved-events-option">
            <Checkbox
              checked={savedOnly}
              onCheckedChange={(value) => {
                setSavedOnly(value === true);
                setExpandedId(null);
              }}
            />
            Saved clubs only
          </label>
          <div className="event-view-toggle" role="group" aria-label="Calendar view">
            <Button
              variant="segment"
              aria-pressed={view === "month"}
              onClick={() => setView("month")}
            >
              Month
            </Button>
            <Button
              variant="segment"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              List
            </Button>
          </div>
        </div>
      </div>
      {!filtered.length ? (
        <div className="organizations-empty">
          <h2>No events match these filters.</h2>
          <Button variant="secondary" onClick={clear}>
            Clear filters
          </Button>
        </div>
      ) : view === "month" ? (
        <div className="events-month-layout">
          <EventMonth
            month={month}
            selectedDate={date}
            events={filtered}
            savedIds={savedClubIds}
            onMonth={setMonth}
            onSelect={onSelect}
          />
          <section className="event-day-panel" aria-label="Selected day events">
            <h2>{calendarLabel(date)}</h2>
            {dayEvents.length ? (
              <div className="day-event-list">
                {dayEvents.map((event) => (
                  <EventDetails
                    key={event.id}
                    event={event}
                    expanded={event.id === openId}
                    onToggle={() => setExpandedId(event.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="no-day-events">No events on this day.</p>
            )}
          </section>
        </div>
      ) : (
        <div className="events-list">
          {dates.map((date) => (
            <section key={date}>
              <h2>{calendarLabel(date)}</h2>
              <div className="event-list-group">
                {filtered
                  .filter((event) => event.date === date)
                  .map((event) => (
                    <EventDetails key={event.id} event={event} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
