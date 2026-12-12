import { createFileRoute } from "@tanstack/react-router";

import { BehandlingPage } from "@/components/pages/BehandlingPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/spelberoende/behandling")({
  head: () => pageHead("behandling"),
  component: BehandlingPage,
});
