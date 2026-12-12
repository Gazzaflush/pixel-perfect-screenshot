import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/AboutPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead("about"),
  component: AboutPage,
});
