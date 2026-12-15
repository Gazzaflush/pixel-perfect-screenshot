## Project rules

- Page URL, title, description, H1, canonical, store links and sources live in `src/lib/site.ts`; routes call `pageHead(key)`. Why: one registry feeds head tags, sitemap and the handover table.
- Page bodies live in `src/components/pages/`, route files stay thin. Why: the bodies are exported to a production repo with a different router.
- Only `src/components/site/SiteLink.tsx` imports the router `Link` for page content. Why: one file to swap when porting.
- The PGSI test keeps answers in component state only: no `<form>`, storage, analytics events, network calls or URL state. Why: answers must never leave the browser.
- Canonical URLs point at `SITE_ORIGIN` (the GitHub Pages demo address), not the production origin. Why: this build is a non-production preview of spelinsikt.se and must stay `noindex`.
- Wrap unverified medical, product and PGSI result copy in `<Review>`; `SHOW_REVIEW_FLAGS` hides them for publishing. Keep `docs/HANDOVER.md` in sync when pages or metadata change.
- All site copy is Swedish (`<html lang="sv">`).
- HomePage renders app images through its local AppScreenshot helper and the app-screenshot CSS classes. Why: raw screenshots and embedded phone frames need different edge treatments without white outer borders.

## GitHub Pages conversion notes

- Built as a static multi-page site: TanStack Start prerenders every route in `PAGES` to its own HTML file under `dist/client/`.
- `BASE_PATH` in `vite.config.ts` and `src/lib/site.ts` must match the repository name (`/pixel-perfect-screenshot/`).
- No environment variables, secrets, Supabase or external runtime services are used.
- Deploy workflow: `.github/workflows/deploy.yml` (build + upload `dist/client` to GitHub Pages).
- Keep package-lock.json synchronized with package.json using npm's lockfile generation after dependency changes; verify npm ci on a clean copy. Why: GitHub Actions installs with npm ci, independently of bun.lock.
