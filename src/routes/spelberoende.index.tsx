import { createFileRoute } from "@tanstack/react-router";

import { SpelberoendePage } from "@/components/pages/SpelberoendePage";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/spelberoende/")({
  head: () => pageHead("spelberoende"),
  component: SpelberoendePage,
});
