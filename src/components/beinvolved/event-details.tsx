import { Link } from "@tanstack/react-router";
import { MapPin, Clock, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { clubs, type ClubEvent } from "@/data/mock";
import { Button } from "@/components/ui/button";
export function prototypeRsvp() {
  toast("Prototype: RSVP is not part of this build.");
}
export function EventDetails({
  event,
  expanded = true,
  onToggle,
}: {
  event: ClubEvent;
  expanded?: boolean;
  onToggle?: () => void;
}) {
  const club = clubs.find((club) => club.id === event.clubId);
  return (
    <article className={expanded ? "calendar-event expanded" : "calendar-event"}>
      {onToggle ? (
        <Button
          variant="ghost"
          className="event-expand"
          aria-expanded={expanded}
          aria-label={`${expanded ? "Collapse" : "Expand"} ${event.title}`}
          onClick={onToggle}
        >
          <span className="event-expand-text">
            <span>{event.time}</span>
            <h3>{event.title}</h3>
          </span>
          <ChevronDown className={expanded ? "filter-chevron open" : "filter-chevron"} />
        </Button>
      ) : (
        <div className="list-event-title">
          <span>{event.time}</span>
          <h3>{event.title}</h3>
        </div>
      )}
      {expanded ? (
        <div className="event-expanded-details">
          {club && (
            <Link to="/orgs/$id" params={{ id: String(club.id) }} className="event-host">
              Hosted by {club.name} <span aria-hidden="true">›</span>
            </Link>
          )}
          <p className="event-location">
            <MapPin size={16} aria-hidden="true" />
            {event.location}
          </p>
          <p className="event-description">{event.description}</p>
          <p className="event-cost">{event.cost === 0 ? "Free" : `$${event.cost}`}</p>
          <div className="event-detail-actions">
            <Button onClick={prototypeRsvp} aria-label={`RSVP for ${event.title}`}>
              RSVP
            </Button>
            <Button variant="link" onClick={prototypeRsvp}>
              Add to my calendar
            </Button>
          </div>
        </div>
      ) : (
        <div className="collapsed-event-actions">
          <Clock size={14} aria-hidden="true" />
          <span>{event.time}</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={prototypeRsvp}
            aria-label={`RSVP for ${event.title}`}
          >
            RSVP
          </Button>
        </div>
      )}
    </article>
  );
}
