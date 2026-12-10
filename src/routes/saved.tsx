import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { clubs } from "@/data/mock";
import { usePrototype } from "@/context/prototype-context";
import { OrganizationCard } from "@/components/beinvolved/organization-card";

export const Route = createFileRoute("/saved")({
  head: () => pageHead("Saved clubs", "Keep track of the clubs you have saved on BeInvolved."),
  component: SavedClubs,
});

function SavedClubs() {
  const { savedClubIds } = usePrototype();
  const saved = clubs.filter((club) => savedClubIds.includes(club.id));
  return (
    <div className="saved-page">
      <div className="section-heading">
        <h1>Saved clubs</h1>
        <p className="saved-count">
          {saved.length} {saved.length === 1 ? "club" : "clubs"} saved
        </p>
      </div>
      {saved.length === 0 ? (
        <div className="saved-empty">
          <p>You haven't saved any clubs yet.</p>
          <Link to="/orgs" className="see-all">Browse organizations</Link>
        </div>
      ) : (
        <div className="saved-list">
          {saved.map((club) => (
            <OrganizationCard key={club.id} club={club} />
          ))}
        </div>
      )}
    </div>
  );
}
