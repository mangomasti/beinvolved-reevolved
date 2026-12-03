import { useEffect, useRef } from "react";
import { type ClubEvent } from "@/data/mock";
import { calendarLabel } from "@/lib/event-calendar";
import { ImagePlaceholder } from "./image-placeholder";
import { EventDetails } from "./event-details";

export function EventFeed({ events, date }: { events: ClubEvent[]; date: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dates = [...new Set(events.map((event) => event.date))];
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(`[data-event-date="${date}"]`);
    if (target) {
      container.scrollTo({ top: target.offsetTop, behavior: "instant" });
    } else {
      container.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [date, events]);

  return (
    <section className="event-feed" aria-label="Event cards">
      <div className="event-feed-heading">
        <h2>Events</h2>
        <span>{events.length} events</span>
      </div>
      <div className="event-feed-scroll" ref={scrollRef} tabIndex={0} role="region" aria-label="Scrollable events">
        {!events.some((event) => event.date === date) && (
          <p className="event-feed-notice">No events on {calendarLabel(date)}.</p>
        )}
        {dates.map((eventDate) => (
          <section key={eventDate} data-event-date={eventDate} className="event-feed-group">
            <h3 className="event-feed-date">{calendarLabel(eventDate)}</h3>
            {events.filter((event) => event.date === eventDate).map((event) => (
              <div key={event.id} className={eventDate === date ? "event-feed-card selected" : "event-feed-card"}>
                <ImagePlaceholder label="Event photo" className="event-feed-image" />
                <EventDetails event={event} />
              </div>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}