import { Instagram, MessageCircle, Mail } from "lucide-react";
import { toast } from "sonner";
import { events, isActive, type Club } from "@/data/mock";
import { dateParts } from "@/lib/discovery";
import { clubUpcomingEvents } from "@/lib/profile";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ImagePlaceholder } from "./image-placeholder";
import { SaveButton } from "./save-button";
import { JoinDialog } from "./join-dialog";
import { JoiningFacts } from "./joining-facts";
import { PhotoCarousel } from "./photo-carousel";
import { EventRow } from "./event-row";
function shortDate(date: string) {
  const parts = dateParts(date);
  return `${parts.month} ${parts.day}`;
}
export function ClubProfile({ club }: { club: Club }) {
  const active = isActive(club);
  const upcoming = clubUpcomingEvents(events, club.id);
  return (
    <div className="club-profile">
      <ImagePlaceholder label="Club banner" className="club-banner" />
      <div className="profile-identity">
        <div className={`club-logo logo-tone-${club.id % 3}`} aria-hidden="true">
          {club.initials}
        </div>
        <div className="profile-name">
          <h1>{club.name}</h1>
          <p>{club.category}</p>
        </div>
        <div className="profile-actions">
          <JoinDialog club={club} />
          <SaveButton clubId={club.id} name={club.name} />
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="secondary">Contact</Button>
            </PopoverTrigger>
            <PopoverContent align="end">
              <div className="contact-details">
                <strong>{club.president.name}</strong>
                <span>President</span>
                <a href={`mailto:${club.president.email}`}>{club.president.email}</a>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <div className="profile-columns">
        <div className="profile-main">
          <section>
            <h2>What we do</h2>
            <p className="what-we-do">{club.whatWeDo}</p>
          </section>
          <section>
            <h2>Photos and highlights</h2>
            <PhotoCarousel />
          </section>
          <section>
            <div className="activity-heading">
              <h2>Recent activity</h2>
              <span className="last-updated">
                <i
                  className={active ? "status-dot active" : "status-dot stale"}
                  aria-hidden="true"
                />
                Last updated: {shortDate(club.lastUpdated)}
              </span>
            </div>
            <ol className="activity-timeline">
              {club.recentActivity.map((activity) => (
                <li key={activity.date}>
                  <time dateTime={activity.date}>{shortDate(activity.date)}</time>
                  <p>{activity.text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2>Find us</h2>
            <div className="profile-links">
              <Button variant="chip" onClick={() => toast("Prototype link")}>
                <Instagram />
                Instagram
              </Button>
              <Button variant="chip" onClick={() => toast("Prototype link")}>
                <MessageCircle />
                GroupMe
              </Button>
              <Button variant="chip" onClick={() => toast(club.president.email)}>
                <Mail />
                Email
              </Button>
            </div>
          </section>
        </div>
        <aside className="profile-sidebar">
          <section className="before-join">
            <h2>Before you join</h2>
            <JoiningFacts club={club} />
          </section>
          <section className="profile-events">
            <h2>Upcoming events</h2>
            {upcoming.length ? (
              upcoming.map((event) => <EventRow key={event.id} event={event} compact />)
            ) : (
              <p className="no-upcoming">No upcoming events posted.</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
