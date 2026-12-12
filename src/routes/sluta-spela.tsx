import { createFileRoute } from "@tanstack/react-router";

import { SlutaSpelaPage } from "@/components/pages/SlutaSpelaPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/sluta-spela")({
  head: () => pageHead("slutaSpela"),
  component: SlutaSpelaPage,
});
