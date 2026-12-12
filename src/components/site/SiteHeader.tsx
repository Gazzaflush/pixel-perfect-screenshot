import { Menu, X } from "lucide-react";
import { useState } from "react";

import logoUrl from "@/assets/logo.svg";
import type { SitePath } from "@/lib/site";

import { SiteLink } from "./SiteLink";

export const NAV_ITEMS: { to: SitePath; label: string }[] = [
  { to: "/spelberoende", label: "Om spelberoende" },
  { to: "/sluta-spela", label: "Sluta spela" },
  { to: "/anhorig", label: "Anhörig" },
  { to: "/testa-dina-spelvanor", label: "Testa dina spelvanor" },
  { to: "/blockera-spelsidor", label: "Blockera spelsidor" },
  { to: "/about-us", label: "Om oss" },
  { to: "/contact", label: "Kontakt" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 xl:flex xl:justify-between">
        <SiteLink to="/" className="inline-flex shrink-0 items-center" onClick={close}>
          <img src={logoUrl} alt="Spelinsikt – till startsidan" width={173} height={56} className="h-10 w-auto" />
        </SiteLink>

        <div className="flex items-center gap-2 xl:order-3">
          <SiteLink
            to="/"
            hash="ladda-ner"
            onClick={close}
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand"
          >
            Ladda ner appen
          </SiteLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border xl:hidden"
            aria-expanded={open}
            aria-controls="huvudmeny"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="sr-only">{open ? "Stäng menyn" : "Öppna menyn"}</span>
          </button>
        </div>

        <nav
          id="huvudmeny"
          aria-label="Huvudmeny"
          className={`${open ? "block" : "hidden"} col-span-2 xl:order-2 xl:block`}
        >
          <ul className="flex flex-col gap-1 pb-2 xl:flex-row xl:items-center xl:gap-1 xl:pb-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <SiteLink
                  to={item.to}
                  onClick={close}
                  className="block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent xl:px-2.5 xl:py-2 xl:text-sm"
                >
                  {item.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
