import { createFileRoute, redirect } from "@tanstack/react-router";
import { clubs } from "@/data/mock";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/orgs/$id")({
  beforeLoad: ({ params }) => {
    if (!clubs.some((club) => String(club.id) === params.id)) throw redirect({ to: "/orgs" });
  },
  head: ({ params }) =>
    pageHead(
      clubs.find((club) => String(club.id) === params.id)?.name ?? "Organization",
      "Meet an IU Bloomington student club and explore its activities, meetings and events.",
    ),
  component: Organization,
});
function Organization() {
  const { id } = Route.useParams();
  const club = clubs.find((item) => String(item.id) === id);
  return (
    <section className="foundation-page">
      <h1>{club?.name}</h1>
      <p className="text-muted-foreground">{club?.category}</p>
    </section>
  );
}
