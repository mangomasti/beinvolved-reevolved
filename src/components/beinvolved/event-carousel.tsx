import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ClubEvent } from "@/data/mock";
import { calendarLabel } from "@/lib/event-calendar";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "./image-placeholder";
import { EventDetails } from "./event-details";

export function EventCarousel({
  events,
  date,
  onSelect,
}: {
  events: ClubEvent[];
  date: string;
  onSelect: (date: string) => void;
}) {
  const [activeId, setActiveId] = useState<number | null>(null);
  const event = events.find((item) => item.id === activeId && item.date === date)
    ?? events.find((item) => item.date === date);
  const index = event ? events.findIndex((item) => item.id === event.id) : -1;

  function slide(direction: number) {
    const previousIndex = events.reduce((last, item, position) => item.date < date ? position : last, -1);
    const nextIndex = index < 0
      ? (direction > 0 ? events.findIndex((item) => item.date > date) : previousIndex)
      : (index + direction + events.length) % events.length;
    const next = events[nextIndex < 0 ? (direction > 0 ? 0 : events.length - 1) : nextIndex];
    if (!next) return;
    setActiveId(next.id);
    onSelect(next.date);
  }

  return (
    <section className="event-carousel" aria-label="Featured events" aria-roledescription="carousel">
      <div className="event-carousel-heading">
        <h2>{calendarLabel(date)}</h2>
        <div className="event-carousel-navigation">
          <span>{event ? `${index + 1} of ${events.length}` : `${events.length} events`}</span>
          <Button variant="secondary" size="icon" aria-label="Previous event" title="Previous event" disabled={!events.length} onClick={() => slide(-1)}>
            <ChevronLeft />
          </Button>
          <Button variant="secondary" size="icon" aria-label="Next event" title="Next event" disabled={!events.length} onClick={() => slide(1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      {event ? (
        <div key={event.id} className="featured-event-slide" aria-live="polite" aria-atomic="true">
          <ImagePlaceholder label="Event photo" className="featured-event-image" />
          <EventDetails event={event} />
        </div>
      ) : (
        <div className="featured-event-empty">
          <h3>No events on this day.</h3>
          <Button variant="secondary" onClick={() => slide(1)}>Next event <ChevronRight /></Button>
        </div>
      )}
    </section>
  );
}