import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
interface OrganizationSearch {
  q?: string;
}
export const Route = createFileRoute("/orgs/")({
  validateSearch: (search: Record<string, unknown>): OrganizationSearch =>
    typeof search["q"] === "string" && search["q"].trim() ? { q: search["q"].trim() } : {},
  head: () =>
    pageHead(
      "Organizations",
      "Explore fictional IU Bloomington student organizations by interest and activity.",
    ),
  component: Organizations,
});
function Organizations() {
  return (
    <section className="foundation-page">
      <h1>Organizations</h1>
    </section>
  );
}
