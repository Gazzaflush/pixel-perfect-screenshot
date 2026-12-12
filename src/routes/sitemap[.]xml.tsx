import { createFileRoute } from "@tanstack/react-router";

import { PAGES, PROD_ORIGIN, type PageKey } from "@/lib/site";

// Sitemap för produktionsadressen. Byggs från sidregistret i src/lib/site.ts.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = (Object.keys(PAGES) as PageKey[])
          .map((key) => `  <url><loc>${PROD_ORIGIN}${PAGES[key].path}</loc></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
