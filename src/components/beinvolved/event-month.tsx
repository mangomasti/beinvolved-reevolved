import { ChevronLeft, ChevronRight } from "lucide-react";
import { TODAY, type ClubEvent } from "@/data/mock";
import { monthCells, eventDots, calendarLabel } from "@/lib/event-calendar";
import { Button } from "@/components/ui/button";
export function EventMonth({
  month,
  selectedDate,
  events,
  savedIds,
  onMonth,
  onSelect,
}: {
  month: number;
  selectedDate: string;
  events: ClubEvent[];
  savedIds: number[];
  onMonth: (month: number) => void;
  onSelect: (date: string) => void;
}) {
  const heading = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2026, month, 1)));
  return (
    <div>
      <section className="event-month" aria-label={`${heading} calendar`}>
        <div className="event-month-heading">
          <Button
            variant="ghost"
            size="icon"
            disabled={month <= 10}
            aria-label="Previous month"
            title="Previous month"
            onClick={() => onMonth(month - 1)}
          >
            <ChevronLeft />
          </Button>
          <h2>{heading}</h2>
          <Button
            variant="ghost"
            size="icon"
            disabled={month >= 12}
            aria-label="Next month"
            title="Next month"
            onClick={() => onMonth(month + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
        <div className="month-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <span className="month-weekday" key={day}>
              {day}
            </span>
          ))}
          {monthCells(month).map((date, index) =>
            date ? (
              <Button
                key={date}
                variant="calendarDay"
                className="month-cell"
                aria-label={calendarLabel(date, true)}
                aria-pressed={date === selectedDate}
                aria-current={date === TODAY ? "date" : undefined}
                onClick={() => onSelect(date)}
              >
                <span className="month-number">{Number(date.slice(-2))}</span>
                <span className="month-dots">
                  {eventDots(events, date, savedIds).map((dot) => (
                    <i
                      key={dot.id}
                      className={dot.saved ? "event-dot saved" : "event-dot"}
                      aria-label={dot.saved ? "Saved club event" : "Other club event"}
                    />
                  ))}
                </span>
              </Button>
            ) : (
              <span className="month-cell empty" key={`empty-${index}`} />
            ),
          )}
        </div>
      </section>
      <div className="calendar-legend">
        <span>
          <i className="event-dot saved" />
          Filled dot: saved club event
        </span>
        <span>
          <i className="event-dot" />
          Hollow dot: other club event
        </span>
      </div>
    </div>
  );
}
