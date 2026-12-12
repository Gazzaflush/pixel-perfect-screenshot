import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";

import {
  SHOW_REVIEW_FLAGS,
  SOURCES,
  STODLINJEN,
  STORE,
  type SitePath,
  type SourceKey,
} from "@/lib/site";

import { Ext, SiteLink, btnPrimary, btnSecondary } from "./SiteLink";

/** Sidmall för kunskapssidor: brödsmulor, H1, kort svar, innehåll och källista. */
export function ArticlePage({
  crumbs,
  h1,
  lead,
  children,
  sources,
}: {
  crumbs: { label: string; to?: SitePath }[];
  h1: string;
  lead: ReactNode;
  children: ReactNode;
  sources: SourceKey[];
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:pt-10">
      <nav aria-label="Brödsmulor" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-x-2 gap-y-1">
          <li>
            <SiteLink to="/" className="underline underline-offset-4 hover:text-foreground">Start</SiteLink>
          </li>
          {crumbs.map((crumb) => (
            <li key={crumb.label} className="flex gap-2">
              <span aria-hidden="true">/</span>
              {crumb.to ? (
                <SiteLink to={crumb.to} className="underline underline-offset-4 hover:text-foreground">
                  {crumb.label}
                </SiteLink>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <h1 className="mt-5 text-3xl sm:text-4xl">{h1}</h1>
      <div className="rich mt-5 rounded-xl border-l-4 border-brand bg-card p-5 text-lg">{lead}</div>

      <div className="mt-10 space-y-12">{children}</div>

      <SourceList keys={sources} />
    </article>
  );
}

export type ContentKind = "fakta" | "rekommendation" | "erfarenhet" | "appen";

const KIND_LABEL: Record<ContentKind, string> = {
  fakta: "Fakta från vård och myndigheter",
  rekommendation: "Behandlingsrekommendation",
  erfarenhet: "Personlig erfarenhet",
  appen: "Det här erbjuder Spelinsikts app",
};

/** Etikett som visar vilken sorts innehåll ett avsnitt bygger på. */
export function Kind({ type }: { type: ContentKind }) {
  return (
    <p className="mb-2 inline-block rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-soft">
      {KIND_LABEL[type]}
    </p>
  );
}

export function Section({
  id,
  title,
  kind,
  children,
}: {
  id?: string;
  title: string;
  kind?: ContentKind;
  children: ReactNode;
}) {
  return (
    <section {...(id ? { id } : {})}>
      {kind ? <Kind type={kind} /> : null}
      <h2 className="text-2xl">{title}</h2>
      <div className="rich mt-4 text-base text-muted-foreground">{children}</div>
    </section>
  );
}

/** Källhänvisning i löptext. */
export function Cite({ s }: { s: SourceKey }) {
  const source = SOURCES[s];
  return (
    <>
      {" "}
      <span className="whitespace-nowrap text-sm">
        (<Ext href={source.href}>{source.short}</Ext>)
      </span>
    </>
  );
}

/** Gul ruta för uppgifter som ska granskas eller bekräftas före publicering. */
export function Review({ children }: { children: ReactNode }) {
  if (!SHOW_REVIEW_FLAGS) return null;
  return (
    <aside className="rounded-lg border-2 border-dashed border-review bg-background p-4 text-sm text-foreground">
      <p className="font-semibold text-review">Att granska före publicering</p>
      <div className="mt-1">{children}</div>
    </aside>
  );
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-lg text-foreground">{title}</h3>
      <div className="rich mt-2 text-base text-muted-foreground">{children}</div>
    </div>
  );
}

/** Stödlinjen och vägar till vård. Används på alla sidor där det är relevant. */
export function SupportBox({ audience = "alla" }: { audience?: "alla" | "anhorig" }) {
  return (
    <aside aria-labelledby="stod-nu" className="rounded-xl bg-primary p-5 text-primary-foreground sm:p-6">
      <h2 id="stod-nu" className="text-xl">
        {audience === "anhorig" ? "Stöd för dig som anhörig – redan i dag" : "Prata med någon redan i dag"}
      </h2>
      <p className="mt-2">
        Stödlinjen ger råd och stöd till både spelare och anhöriga via telefon, chatt och mejl. Det
        kostar ingenting och du kan vara anonym.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a
          href={STODLINJEN.tel}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-background px-5 py-3 font-semibold text-foreground hover:bg-accent"
        >
          <Phone aria-hidden="true" className="size-5" />
          Ring {STODLINJEN.phone}
        </a>
        <Ext
          href={STODLINJEN.url}
          className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary-foreground px-5 py-3 font-semibold hover:bg-brand"
        >
          Chatta på stodlinjen.se
        </Ext>
      </div>
      <ul className="mt-4 space-y-1 text-sm">
        <li>
          Vård: kontakta en vårdcentral eller beroendemottagning, eller ring 1177 för rådgivning.
        </li>
        <li>Kommunen: socialtjänsten kan ge stöd samt budget- och skuldrådgivning.</li>
        <li>
          <strong>Har du tankar på att ta ditt liv, eller är någon i fara? Ring 112.</strong>
        </li>
      </ul>
    </aside>
  );
}

export function NextSteps({
  title = "Nästa steg",
  items,
}: {
  title?: string;
  items: { to: SitePath; title: string; text: string }[];
}) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.to}>
            <SiteLink
              to={item.to}
              className="group grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand-soft"
            >
              <span className="min-w-0">
                <span className="block font-semibold text-foreground">{item.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.text}</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-brand-soft" />
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StoreButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Ext href={STORE.appStore} className={btnPrimary}>Ladda ner i App Store</Ext>
      <Ext href={STORE.googlePlay} className={btnSecondary}>Hämta på Google Play</Ext>
    </div>
  );
}

/** Ruta som beskriver vad appen erbjuder – tydligt skild från fakta och rekommendationer. */
export function AppBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-surface-deep p-5 sm:p-6">
      <Kind type="appen" />
      <h2 className="text-2xl">{title}</h2>
      <div className="rich mt-3 text-muted-foreground">{children}</div>
      <p className="mt-3 text-sm text-muted-foreground">
        Appen är ett stöd för självhjälp och gemenskap. Den ersätter inte vård eller behandling.
      </p>
      <div className="mt-5">
        <StoreButtons />
      </div>
    </section>
  );
}

export function SourceList({ keys }: { keys: SourceKey[] }) {
  return (
    <section className="mt-14 border-t border-border pt-6">
      <h2 className="text-lg">Källor</h2>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {keys.map((key) => (
          <li key={key}>
            <Ext href={SOURCES[key].href} className="underline underline-offset-4 hover:text-foreground">
              {SOURCES[key].title}
            </Ext>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        Texten är skriven av Spelinsikt med stöd i källorna ovan. Den ersätter inte råd från vården.
      </p>
    </section>
  );
}
