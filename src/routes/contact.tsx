import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/ContactPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("contact"),
  component: ContactPage,
});
