import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { daysSinceUpdate, isActive, type Club } from "@/data/mock";
import { ImagePlaceholder } from "./image-placeholder";
import { SaveButton } from "./save-button";

export function OrganizationCard({ club }: { club: Club }) {
  const active = isActive(club);
  return (
    <article className="organization-card">
      <Link
        to="/orgs/$id"
        params={{ id: String(club.id) }}
        className="organization-image"
        aria-label={`View ${club.name} photo`}
      >
        <ImagePlaceholder label="Club photo" />
      </Link>
      <div className="organization-card-body">
        <h3>
          <Link to="/orgs/$id" params={{ id: String(club.id) }}>
            {club.name}
          </Link>
        </h3>
        <p className="organization-description">{club.cardDescription}</p>
        <div className="organization-facts">
          <span>
            Meets {club.meetsDay} {club.meetsTime}
          </span>
          <span>~{club.hoursPerWeek} hrs/wk</span>
          <span>{club.dues === 0 ? "Free" : `$${club.dues}`}</span>
          <span
            className="update-chip"
            title={active ? "Active (updated in last 30 days)" : "Not recently updated"}
          >
            <i className={active ? "status-dot active" : "status-dot stale"} aria-hidden="true" />
            Updated {daysSinceUpdate(club.lastUpdated)} days ago
          </span>
        </div>
      </div>
      <div className="organization-actions">
        <SaveButton clubId={club.id} name={club.name} />
        <Button asChild>
          <Link to="/orgs/$id" params={{ id: String(club.id) }} aria-label={`View ${club.name}`}>
            View
          </Link>
        </Button>
      </div>
    </article>
  );
}
