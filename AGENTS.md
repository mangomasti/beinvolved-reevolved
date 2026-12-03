<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Prototype architecture
- Keep fictional clubs, events, the fixed reference date and join rules in `src/data/mock.ts` so every screen shares the same source.
- Use `PrototypeProvider` for validated, hydration-safe localStorage state; this front-end prototype must not depend on server services.
- Put the shared header, navigation and footer in `AppShell` around the root Outlet so all four screens share a consistent frame.
- Use TanStack file routes and validated search parameters for navigation; keep page-specific metadata on every content route.
- Keep discovery ranking and date calculations in browser-safe pure helpers and reuse small club, event, Save and calendar components so later screens share tested behavior.
- Define organization filter options and matching in one pure module, and reuse the controlled checkbox dropdown so AND/OR behavior stays consistent across discovery screens.
- Reuse `JoiningFacts` in the profile sidebar and Join dialog, with pure profile helpers for joining eligibility and upcoming events to prevent contradictory club details.
- Keep calendar generation, inherited event filters and date ranges in pure UTC helpers; use Sunday–Saturday weeks to match the calendar headings and share event detail rendering between Month and List.
- Keep featured event navigation in `EventCarousel`, synchronized with the selected URL date and shared filtered events, so the side calendar and large event card stay consistent.
