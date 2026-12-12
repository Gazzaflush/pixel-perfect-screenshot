import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { SitePath } from "@/lib/site";

// Enda stället där sidkomponenterna möter routern. Byt ut <Link> här för att
// använda komponenterna med en annan router (t.ex. React Router i produktionsrepot).
export function SiteLink({
  to,
  hash,
  className,
  onClick,
  children,
}: {
  to: SitePath;
  hash?: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      {...(className ? { className } : {})}
      {...(onClick ? { onClick } : {})}
    >
      {children}
    </Link>
  );
}

export function Ext({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...(className ? { className } : {})}>
      {children}
    </a>
  );
}

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-brand";
export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-soft px-5 py-3 text-base font-semibold text-foreground transition-colors hover:bg-accent";
