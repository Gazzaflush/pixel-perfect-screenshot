import { createFileRoute } from "@tanstack/react-router";

import { AnhorigPage } from "@/components/pages/AnhorigPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/anhorig")({
  head: () => pageHead("anhorig"),
  component: AnhorigPage,
});
