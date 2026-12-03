import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Discover student organizations and upcoming events at Indiana University Bloomington.",
    ),
  component: Index,
});

function Index() {
  return (
    <section className="foundation-page">
      <h1>BeInvolved</h1>
      <p className="text-muted-foreground">Indiana University Bloomington</p>
    </section>
  );
}
