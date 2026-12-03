import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { clubs, events } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { recommendedClubs, upcomingEvents } from "@/lib/discovery";
import { InterestPicker } from "@/components/beinvolved/interest-picker";
import { ClubCard } from "@/components/beinvolved/club-card";
import { EventRow } from "@/components/beinvolved/event-row";
import { MiniCalendar } from "@/components/beinvolved/mini-calendar";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Discover student organizations and upcoming events at Indiana University Bloomington.",
    ),
  component: Index,
});

function Index() {
  const { selectedInterests } = usePrototype();
  const recommendations = recommendedClubs(clubs, selectedInterests);
  return (
    <div className="home-content">
      <h1 className="sr-only">BeInvolved at Indiana University Bloomington</h1>
      <InterestPicker />
      <section aria-labelledby="recommendations-heading">
        <div className="section-heading">
          <h2 id="recommendations-heading">Recommended for you</h2>
          <Link to="/orgs" className="see-all">
            See all <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="recommended-grid" key={selectedInterests.join(",")}>
          {recommendations.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      </section>
      <div className="home-bottom-grid">
        <section aria-labelledby="upcoming-heading">
          <div className="section-heading">
            <h2 id="upcoming-heading">Upcoming events</h2>
          </div>
          <div className="upcoming-event-list">
            {upcomingEvents(events).map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        </section>
        <MiniCalendar />
      </div>
    </div>
  );
}
