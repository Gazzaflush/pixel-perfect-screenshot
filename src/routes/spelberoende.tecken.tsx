import { createFileRoute } from "@tanstack/react-router";

import { TeckenPage } from "@/components/pages/TeckenPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/spelberoende/tecken")({
  head: () => pageHead("tecken"),
  component: TeckenPage,
});
