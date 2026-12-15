# Pixel-Perfect Screenshot

Spelinsikts kunskapssidor, självtest (PGSI) och startsida – byggd i Lovable som ett
TanStack Start-projekt och konverterad till en statisk webbplats för GitHub Pages.

Det här är en **förhandsversion/demo**, inte produktionssajten:

- Ingen koppling till Supabase, Lovable Cloud eller några miljövariabler/secrets.
- Alla sidor är statiskt förrenderade (`SSG`) vid bygget.
- `noindex, nofollow` och `robots.txt` med `Disallow: /` så att sajten inte indexeras.
- Canonical/OG pekar på GitHub Pages-adressen, inte på `spelinsikt.se`.

## Utveckling

```sh
npm ci
npm run dev
```

Sajten ligger under basvägen `/pixel-perfect-screenshot/`, så dev-servern nås på
`http://localhost:8080/pixel-perfect-screenshot/`.

```sh
npm test
npm run build
npm run preview
```

`npm run build` skapar `dist/client/` med en `index.html` per sida plus `404.html`,
`robots.txt` och `sitemap.xml`. Den mappen publiceras av GitHub Actions till GitHub Pages.

## Publicering

`.github/workflows/deploy.yml` bygger och publicerar till GitHub Pages vid push till `main`.
Inga GitHub-variabler, secrets eller environments behövs.

Om repot byter namn behöver basvägen `BASE_PATH` i `vite.config.ts`, `SITE_ORIGIN` i
`src/lib/site.ts`, `public/404.html` och `public/sitemap.xml` uppdateras.
