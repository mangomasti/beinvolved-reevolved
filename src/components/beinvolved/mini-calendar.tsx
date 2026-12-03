import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { TODAY, events } from "@/data/mock";
import { decemberDays } from "@/lib/discovery";

export function MiniCalendar() {
  const eventDates = new Set(events.map((event) => event.date));
  return (
    <section className="mini-calendar" aria-label="December 2026 calendar">
      <div className="calendar-heading">
        <h3>December 2026</h3>
        <CalendarDays size={20} className="text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="mini-calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <span className="calendar-weekday" key={day}>
            {day}
          </span>
        ))}
        {decemberDays().map((date, index) =>
          date ? (
            <Link
              key={date}
              to="/events"
              search={{ date }}
              className="mini-calendar-day"
              aria-label={`December ${Number(date.slice(-2))}, 2026${eventDates.has(date) ? ", events scheduled" : ""}`}
              aria-current={date === TODAY ? "date" : undefined}
            >
              <span className="calendar-day-number">{Number(date.slice(-2))}</span>
              <span
                className={eventDates.has(date) ? "calendar-event-dot" : "calendar-dot-space"}
                aria-hidden="true"
              />
            </Link>
          ) : (
            <span className="calendar-empty" key={`empty-${index}`} />
          ),
        )}
      </div>
    </section>
  );
}
