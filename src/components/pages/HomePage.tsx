import { ArrowRight, Ban, ClipboardCheck, HeartHandshake, LifeBuoy } from "lucide-react";

import anhoriga from "@/assets/anhoriga.webp.asset.json";
import app1 from "@/assets/app-01.webp.asset.json";
import app2 from "@/assets/app-02.webp.asset.json";
import app3 from "@/assets/app-03.webp.asset.json";
import app4 from "@/assets/app-04.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import { Review, StoreButtons, SupportBox } from "@/components/site/Article";
import { SiteLink, btnSecondary } from "@/components/site/SiteLink";
import { CONTACT_EMAIL, PAGES, type SitePath } from "@/lib/site";

const ENTRIES: { to: SitePath; title: string; text: string; icon: typeof Ban }[] = [
  { to: "/sluta-spela", title: "Jag vill sluta spela", text: "Första stegen du kan ta redan i dag.", icon: LifeBuoy },
  { to: "/anhorig", title: "Jag är anhörig", text: "Råd om samtal, gränser och eget stöd.", icon: HeartHandshake },
  { to: "/testa-dina-spelvanor", title: "Testa mina spelvanor", text: "Nio frågor. Anonymt – inget sparas.", icon: ClipboardCheck },
  { to: "/blockera-spelsidor", title: "Blockera spelsidor", text: "Spelpaus och spelblockerare, steg för steg.", icon: Ban },
];

const APP_SHOTS = [
  { src: app2.url, alt: "Appens gemenskap, där medlemmar delar inlägg och milstolpar" },
  { src: app1.url, alt: "Appens översikt med kalender över spelfria dagar" },
  { src: app3.url, alt: "Appens verktyg: sponsor, dina skäl att sluta och humörlogg" },
  { src: app4.url, alt: "Profil i appen med antal spelfria dagar" },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Vad är Spelinsikt?",
    a: "Spelinsikt är en ideell förening och en app för dig som har problem med spel om pengar och för dig som är anhörig. Vi erbjuder en trygg och anonym plats med gemenskap, övningar och verktyg.",
  },
  {
    q: "Vad kostar appen?",
    a: "Appen är gratis att ladda ner och använda. Spelblockeraren i appen är också gratis i dagsläget.",
  },
  {
    q: "Var finns appen?",
    a: "Appen finns att ladda ner i App Store och på Google Play.",
  },
  {
    q: "Hur vet jag om jag har spelproblem?",
    a: "Om du ofta tänker på spel, jagar förluster eller har svårt att sluta trots att det får negativa följder kan det vara tecken på spelproblem. Du kan göra vårt självtest eller läsa mer om tecknen. Bara vården kan ställa en diagnos.",
  },
  {
    q: "Är Spelinsikt anonymt?",
    a: "Ja. Du bestämmer själv vad du delar och med vem.",
  },
  {
    q: "Kan jag få hjälp som anhörig?",
    a: "Ja. Appen har en egen del för anhöriga med innehåll om gränssättning, kommunikation och egenomsorg samt ett eget forum.",
  },
  {
    q: "Vem ligger bakom Spelinsikt?",
    a: "Föreningen startades av Gabriel och Peter, som båda har egen erfarenhet av spelberoende. Appen har byggts ideellt tillsammans med utvecklare, designers, testare och researchers.",
  },
  {
    q: "Ersätter appen vård eller behandling?",
    a: "Nej. Spelinsikt är ett stöd för självhjälp och gemenskap. Behöver du vård kan Stödlinjen, en vårdcentral eller en beroendemottagning hjälpa dig vidare.",
  },
  {
    q: "Hur kan jag bidra eller stötta föreningen?",
    a: `Hör av dig till ${CONTACT_EMAIL}. Vi tar tacksamt emot volontärer, samarbeten och hjälp med att sprida ordet.`,
  },
];

export function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={hero.url}
          alt=""
          fetchPriority="high"
          width={1600}
          height={918}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/70 via-background/85 to-background" />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:pb-16 sm:pt-20">
          <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{PAGES.home.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Spelinsikt är en ideell förening startad av personer med egen erfarenhet av spelberoende.
            Vi finns för dig som vill ta kontroll över ditt spelande om pengar – och för dig som
            lever nära någon som spelar. Anonymt och utan pekpinnar.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ENTRIES.map((entry) => (
              <li key={entry.to}>
                <SiteLink
                  to={entry.to}
                  className="grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand-soft lg:grid-cols-1 lg:items-start lg:p-5"
                >
                  <entry.icon aria-hidden="true" className="size-7 shrink-0 text-brand-soft" />
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold">{entry.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{entry.text}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-brand-soft lg:hidden" />
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <SupportBox />
      </div>

      <section className="bg-surface-deep py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl">Så fungerar appen</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            I appen möter du andra som vet hur det är, och du får små övningar som ger vardagen
            struktur. Du väljer själv hur mycket du vill dela.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-xl">Gemenskapen</h3>
              <ul className="rich mt-3 list-disc pl-5 text-muted-foreground">
                <li>Läs och skriv inlägg i ett anonymt, modererat forum.</li>
                <li>Dela milstolpar och peppa andra som är på samma resa.</li>
                <li>Lägg till vänner och fortsätt samtalet i en privat chatt.</li>
                <li>Bjud in en stödperson som följer med dig på vägen.</li>
                <li>Anhöriga har en egen del med eget forum.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl">Övningarna</h3>
              <ul className="rich mt-3 list-disc pl-5 text-muted-foreground">
                <li>Dagliga uppgifter som är enkla att genomföra.</li>
                <li>Dagbok och humörlogg för att se mönster och triggers.</li>
                <li>Anonyma självskattningar som du kan följa över tid.</li>
                <li>Räkna spelfria dagar och påminn dig om dina skäl att sluta.</li>
                <li>Spelblockerare som försvårar tillgången till spel.</li>
              </ul>
            </div>
          </div>

          <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3" aria-label="Skärmbilder från appen">
            {APP_SHOTS.map((shot) => (
              <li key={shot.src} className="w-52 shrink-0 snap-start sm:w-60">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  width={600}
                  height={1300}
                  className="h-auto w-full rounded-2xl border border-border"
                />
              </li>
            ))}
          </ul>

          <div id="ladda-ner" className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-2xl">Ladda ner appen</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Appen är gratis att ladda ner och använda och finns för iPhone, iPad och Android.
              Spelblockeraren är också gratis i dagsläget.
            </p>
            <div className="mt-4">
              <StoreButtons />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Appen är ett stöd för självhjälp och gemenskap. Den ersätter inte vård eller behandling.
            </p>
            <div className="mt-4">
              <Review>
                Bekräfta att listan över funktioner stämmer med den version som finns i butikerna vid
                publicering.
              </Review>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl">Om spelberoende</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Kunskap gör det lättare att förstå vad som händer och vad som hjälper. Här har vi samlat
            det viktigaste, med källor från vården och myndigheter.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {(
              [
                ["/spelberoende", "Vad är spelberoende?", "En översikt över spelproblem och hur du söker hjälp."],
                ["/spelberoende/tecken", "Tecken på spelproblem", "Så kan det märkas i vardagen."],
                ["/spelberoende/behandling", "Behandling och stöd", "Vad som rekommenderas och vart du vänder dig."],
              ] as const
            ).map(([to, title, text]) => (
              <li key={to}>
                <SiteLink to={to} className="block h-full rounded-xl border border-border bg-card p-5 hover:border-brand-soft">
                  <span className="block text-lg font-semibold">{title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface-deep py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
          <img
            src={anhoriga.url}
            alt=""
            loading="lazy"
            width={611}
            height={405}
            className="h-auto w-full rounded-2xl"
          />
          <div>
            <h2 className="text-3xl">För dig som är anhörig</h2>
            <p className="mt-3 text-muted-foreground">
              Spelproblem påverkar inte bara den som spelar. Som anhörig kan du känna oro, ilska
              eller maktlöshet – och du har rätt till eget stöd.
            </p>
            <ul className="rich mt-3 list-disc pl-5 text-muted-foreground">
              <li>Hur du kan ta upp spelandet utan att det blir ett bråk</li>
              <li>Hur du sätter gränser och skyddar din ekonomi</li>
              <li>Var du själv kan få stöd</li>
            </ul>
            <SiteLink to="/anhorig" className={`${btnSecondary} mt-5`}>
              Läs råden för anhöriga
            </SiteLink>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl">Vanliga frågor</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="group rounded-xl border border-border bg-card">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-3 text-lg font-semibold">
                  {item.q}
                  <span aria-hidden="true" className="text-brand-soft transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-muted-foreground">
            Vill du veta mer om oss?{" "}
            <SiteLink to="/about-us" className="text-brand-soft underline underline-offset-4">
              Läs om föreningen Spelinsikt
            </SiteLink>
            .
          </p>
        </div>
      </section>
    </>
  );
}
