import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { PAGES } from "./src/lib/site";

// GitHub Pages för ett projekt ligger under /<repo>/.
const BASE_PATH = "/pixel-perfect-screenshot/";

export default defineConfig({
  base: BASE_PATH,
  css: { transformer: "lightningcss" },
  plugins: [
    tailwindcss(),
    tanstackStart({
      router: { basepath: BASE_PATH.replace(/\/$/, "") },
      // Varje sida förrenderas till en egen HTML-fil (statisk SSG i stället för SSR).
      pages: Object.values(PAGES).map((page) => ({ path: page.path })),
      prerender: { enabled: true, crawlLinks: false },
    }),
    viteReact(),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
});
