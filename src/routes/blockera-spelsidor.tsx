import { createFileRoute } from "@tanstack/react-router";

import { BlockeraPage } from "@/components/pages/BlockeraPage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/blockera-spelsidor")({
  head: () => pageHead("blockera"),
  component: BlockeraPage,
});
