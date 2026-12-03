import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { clubs, type ClubEvent } from "@/data/mock";
import { dateParts } from "@/lib/discovery";

export function EventRow({ event, compact = false }: { event: ClubEvent; compact?: boolean }) {
  const date = dateParts(event.date);
  const club = clubs.find((club) => club.id === event.clubId);
  return (
    <article className="event-row">
      <time className="event-date" dateTime={event.date}>
        <span>{date.month}</span>
        <strong>{date.day}</strong>
      </time>
      <div className="event-row-details">
        <h3>{event.title}</h3>
        <p>
          {!compact && (
            <>
              {club?.name} <span aria-hidden="true">·</span>{" "}
            </>
          )}
          {event.time}
        </p>
      </div>
      <Button
        variant="secondary"
        size={compact ? "sm" : "default"}
        onClick={() => toast("Prototype: RSVP is not part of this build.")}
        aria-label={`RSVP for ${event.title}`}
      >
        RSVP
      </Button>
    </article>
  );
}
