import { Link } from "@tanstack/react-router";
import { type Club } from "@/data/mock";
import { ImagePlaceholder } from "./image-placeholder";
import { SaveButton } from "./save-button";

export function ClubCard({ club }: { club: Club }) {
  return (
    <article className="club-card">
      <Link
        to="/orgs/$id"
        params={{ id: String(club.id) }}
        className="club-card-link"
        aria-label={`View ${club.name}`}
      >
        <ImagePlaceholder label="Club photo" />
        <div className="club-card-body">
          <h3>{club.name}</h3>
          <p className="club-card-description">{club.cardDescription}</p>
          <div className="club-facts">
            <span>Meets {club.meetsDay}</span>
            <span>~{club.hoursPerWeek} hrs/wk</span>
            <span>{club.dues === 0 ? "Free" : `$${club.dues}`}</span>
          </div>
        </div>
      </Link>
      <div className="club-card-save">
        <SaveButton clubId={club.id} name={club.name} iconOnly />
      </div>
    </article>
  );
}
