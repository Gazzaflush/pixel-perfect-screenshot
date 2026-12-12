import { CONTACT_EMAIL, PROD_LINKS, SOCIAL, STODLINJEN } from "@/lib/site";

import { Ext, SiteLink } from "./SiteLink";

const linkClass = "text-muted-foreground underline-offset-4 hover:text-foreground hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-base">Behöver du prata med någon nu?</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Stödlinjen är kostnadsfri och du kan vara anonym – både som spelare och som anhörig.
          </p>
          <p className="mt-3">
            <a href={STODLINJEN.tel} className="text-lg font-semibold text-brand-soft underline underline-offset-4">
              {STODLINJEN.phone}
            </a>
          </p>
          <p className="mt-2 text-sm">
            <Ext href={STODLINJEN.url} className={linkClass}>
              stodlinjen.se (chatt och öppettider)
            </Ext>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Vid fara för livet: ring 112.</p>
        </div>

        <nav aria-label="Kunskap om spelberoende">
          <h2 className="text-base">Kunskap</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><SiteLink to="/spelberoende" className={linkClass}>Vad är spelberoende?</SiteLink></li>
            <li><SiteLink to="/spelberoende/tecken" className={linkClass}>Tecken på spelproblem</SiteLink></li>
            <li><SiteLink to="/spelberoende/behandling" className={linkClass}>Behandling och stöd</SiteLink></li>
            <li><SiteLink to="/sluta-spela" className={linkClass}>Sluta spela om pengar</SiteLink></li>
            <li><SiteLink to="/anhorig" className={linkClass}>För anhöriga</SiteLink></li>
            <li><SiteLink to="/blockera-spelsidor" className={linkClass}>Blockera spelsidor</SiteLink></li>
            <li><SiteLink to="/testa-dina-spelvanor" className={linkClass}>Testa dina spelvanor</SiteLink></li>
          </ul>
        </nav>

        <nav aria-label="Om Spelinsikt">
          <h2 className="text-base">Spelinsikt</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><SiteLink to="/about-us" className={linkClass}>Om oss</SiteLink></li>
            <li><SiteLink to="/contact" className={linkClass}>Kontakt</SiteLink></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></li>
            <li><a href={PROD_LINKS.login} className={linkClass}>Logga in</a></li>
            <li><a href={PROD_LINKS.terms} className={linkClass}>Villkor</a></li>
            <li><a href={PROD_LINKS.privacy} className={linkClass}>Integritetspolicy</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-base">Följ oss</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SOCIAL.map((item) => (
              <li key={item.label}>
                <Ext href={item.href} className={linkClass}>{item.label}</Ext>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted-foreground">
          © Spelinsikt, ideell förening. Spelinsikt ersätter inte vård eller behandling.
        </p>
      </div>
    </footer>
  );
}
