import { createFileRoute } from "@tanstack/react-router";

import { TestaPage } from "@/components/pages/TestaPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/testa-dina-spelvanor")({
  head: () => pageHead("test"),
  component: TestaPage,
});
