import { useState, type ReactNode, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, UserRound } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { usePrototype } from "@/context/prototype-context";
import logo from "@/assets/iu-mark.png.asset.json";

export function AppShell({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { savedClubIds } = usePrototype();
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void navigate({ to: "/orgs", search: query.trim() ? { q: query.trim() } : {} });
  }
  return (
    <div className="app-frame">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="BeInvolved home">
            <span className="iu-logo-slot">
              <img src={logo.url} alt="Indiana University" />
            </span>
            <span className="brand-divider" />
            <span className="wordmark">BeInvolved</span>
          </Link>
          <form className="global-search" onSubmit={search} role="search">
            <Search size={20} aria-hidden="true" />
            <input
              aria-label="Search clubs, interests, events"
              placeholder="Search clubs, interests, events..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="student-chip" tabIndex={0}>
                <UserRound size={16} aria-hidden="true" />
                IU student
              </span>
            </TooltipTrigger>
            <TooltipContent>
              Prototype: open to IU students and faculty. Sign-in is not built.
            </TooltipContent>
          </Tooltip>
        </div>
      </header>
      <nav className="site-nav" aria-label="Main navigation">
        <div className="content-width nav-inner">
          <Link to="/" activeOptions={{ exact: true }} className="nav-link">
            Home
          </Link>
          <Link to="/orgs" className="nav-link">
            Orgs
          </Link>
          <Link to="/events" className="nav-link">
            Events
          </Link>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="disabled-nav" tabIndex={0}>
                <Button variant="ghost" disabled>
                  News
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>Coming soon</TooltipContent>
          </Tooltip>
          <Link to="/saved" className="nav-link">
            Saved clubs
            {savedClubIds.length > 0 && <span className="nav-count">{savedClubIds.length}</span>}
          </Link>
        </div>
      </nav>
      <main className="content-width main-content">{children}</main>
      <footer className="site-footer">
        Prototype for INFO-I370. All clubs and events are fictional. Open to IU students and
        faculty.
      </footer>
    </div>
  );
}
