import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { clubs } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { FilterDropdown } from "@/components/beinvolved/filter-dropdown";
import { OrganizationCard } from "@/components/beinvolved/organization-card";
import {
  FILTER_DEFINITIONS,
  filterOrganizations,
  toggleFilter,
  type FilterKey,
  type OrganizationFilters,
} from "@/lib/organization-filters";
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
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filters, setFilters] = useState<OrganizationFilters>({});
  const [openFilter, setOpenFilter] = useState<FilterKey | null>("interest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [previousQuery, setPreviousQuery] = useState(q);
  if (q !== previousQuery) {
    setPreviousQuery(q);
    setVisibleCount(6);
  }
  const results = filterOrganizations(clubs, filters, q);
  function clearAll() {
    setFilters({});
    setVisibleCount(6);
    void navigate({ search: {} });
  }
  return (
    <div className="organizations-page">
      <h1 className="sr-only">Organizations</h1>
      <div className="organizations-top">
        <div className="organization-breadcrumb">
          Organizations <ChevronRight size={14} aria-hidden="true" /> Search
        </div>
        <strong aria-live="polite">Showing {results.length} of 12 clubs</strong>
      </div>
      <div className="organizations-layout">
        <aside className="organization-filters" aria-labelledby="filters-title">
          <div className="filters-heading">
            <h3 id="filters-title">Filters</h3>
            <Button variant="link" size="sm" onClick={clearAll}>
              Clear all
            </Button>
          </div>
          <div className="filters-stack">
            {FILTER_DEFINITIONS.map((filter) => (
              <FilterDropdown
                key={filter.key}
                label={filter.label}
                options={filter.options}
                selected={filters[filter.key] ?? []}
                open={openFilter === filter.key}
                onOpen={() => setOpenFilter(openFilter === filter.key ? null : filter.key)}
                onToggle={(option) => {
                  setFilters((current) => toggleFilter(current, filter.key, option));
                  setVisibleCount(6);
                }}
                {...(filter.key === "interest" ? { initialOptionCount: 6 } : {})}
              />
            ))}
          </div>
        </aside>
        <section className="organization-results" aria-label="Organization results">
          {q && (
            <div className="search-query-chip">
              <Button
                variant="chip"
                onClick={() => {
                  setVisibleCount(6);
                  void navigate({ search: {} });
                }}
                aria-label={`Remove search: ${q}`}
              >
                Search: {q}
                <X aria-hidden="true" />
              </Button>
            </div>
          )}
          {results.length ? (
            <>
              <div className="organization-result-list">
                {results.slice(0, visibleCount).map((club) => (
                  <OrganizationCard key={club.id} club={club} />
                ))}
              </div>
              {visibleCount < results.length && (
                <div className="show-more">
                  <Button variant="secondary" onClick={() => setVisibleCount(results.length)}>
                    Show more
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="organizations-empty">
              <h2>No clubs match these filters.</h2>
              <Button variant="secondary" onClick={clearAll}>
                Clear all filters
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
