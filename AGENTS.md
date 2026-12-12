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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Page URL, title, description, H1, canonical, store links and sources live in `src/lib/site.ts`; routes call `pageHead(key)`. Why: one registry feeds head tags, sitemap and the handover table.
- Page bodies live in `src/components/pages/`, route files stay thin. Why: the bodies are exported to a production repo with a different router.
- Only `src/components/site/SiteLink.tsx` imports the router `Link` for page content. Why: one file to swap when porting.
- The PGSI test keeps answers in component state only: no `<form>`, storage, analytics events, network calls or URL state. Why: answers must never leave the browser.
- Canonical URLs point at the production origin (`PROD_ORIGIN`), not the preview host. Why: the build is a staging copy of spelinsikt.se.
- Wrap unverified medical, product and PGSI result copy in `<Review>`; `SHOW_REVIEW_FLAGS` hides them for publishing. Keep `docs/HANDOVER.md` in sync when pages or metadata change.
- All site copy is Swedish (`<html lang="sv">`).
