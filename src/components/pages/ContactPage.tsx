import { Review, SupportBox } from "@/components/site/Article";
import { Ext, btnPrimary } from "@/components/site/SiteLink";
import { CONTACT_EMAIL, PAGES, PROD_LINKS, SOCIAL } from "@/lib/site";

export function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 pb-16 pt-8 sm:pt-12">
      <header>
        <h1 className="text-3xl sm:text-4xl">{PAGES.contact.h1}</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Har du frågor om appen, vill samarbeta eller engagera dig som volontär? Hör av dig till
          föreningen – vi svarar så snart vi kan.
        </p>
      </header>

      <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <h2 className="text-2xl">Mejla oss</h2>
        <p className="mt-2 text-muted-foreground">
          Skriv inte känsliga uppgifter om din hälsa eller ekonomi i mejlet.
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`} className={`${btnPrimary} mt-4`}>
          {CONTACT_EMAIL}
        </a>
        <div className="mt-5">
          <Review>
            Kontaktformuläret på nuvarande spelinsikt.se är inte återskapat i det här fristående
            projektet. Det ligger kvar i produktionsrepot och placeras här vid sammanslagningen.
          </Review>
        </div>
      </section>

      <section>
        <h2 className="text-2xl">Sociala medier</h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {SOCIAL.map((item) => (
            <li key={item.label}>
              <Ext
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 font-medium hover:border-brand-soft"
              >
                {item.label}
              </Ext>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl">Villkor och integritet</h2>
        <ul className="rich mt-3 list-disc pl-5 text-muted-foreground">
          <li><a href={PROD_LINKS.terms}>Användarvillkor</a></li>
          <li><a href={PROD_LINKS.privacy}>Integritetspolicy</a></li>
        </ul>
      </section>

      <div>
        <p className="mb-4 text-muted-foreground">
          Spelinsikt är inte en akuttjänst och vi kan inte ge personlig rådgivning via mejl. Behöver
          du stöd nu finns hjälp här:
        </p>
        <SupportBox />
      </div>
    </article>
  );
}
