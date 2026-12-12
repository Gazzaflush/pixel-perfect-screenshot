import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/HomePage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("home"),
  component: HomePage,
});
