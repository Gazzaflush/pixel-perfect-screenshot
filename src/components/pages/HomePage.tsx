import { ArrowRight, Ban, BellRing, ClipboardCheck, HeartHandshake, LifeBuoy, ListChecks, Users } from "lucide-react";

import anhoriga from "@/assets/anhoriga.webp.asset.json";
import app1 from "@/assets/app-01.webp.asset.json";
import app2 from "@/assets/app-02.webp.asset.json";
import app3 from "@/assets/app-03.webp.asset.json";
import appHumor from "@/assets/app-humor.webp.asset.json";
import appMilstolpe from "@/assets/app-milstolpe.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import stodBjudIn from "@/assets/stod-bjud-in.webp.asset.json";
import stodInstallningar from "@/assets/stod-installningar.webp.asset.json";
import stodKod from "@/assets/stod-kod.webp.asset.json";
import { Review, StoreButtons } from "@/components/site/Article";
import { SiteLink, btnSecondary } from "@/components/site/SiteLink";
import { CONTACT_EMAIL, PAGES, type SitePath } from "@/lib/site";

/** Vit ram runt skärmbilder som har ljus bakgrund, så att de sitter snyggt på mörk yta. */
const shotFrame = "rounded-2xl bg-foreground p-2";

const TOGETHER_STEPS = [
  {
    title: "Bjud in någon du litar på",
    text: "Du som spelar bjuder in en stödperson direkt i appen. Stödpersonen delar sin kod med dig, och sedan är ni kopplade till varandra.",
    img: stodBjudIn.url,
    alt: "Appens översikt där spelaren kan bjuda in en stödperson",
  },
  {
    title: "Du bestämmer vad som delas",
    text: "Välj om din stödperson ska se dina spelfria dagar, ditt humör och dina uppskattade besparingar. Du kan ändra dig när du vill.",
    img: stodInstallningar.url,
    alt: "Inställningar där spelaren väljer vad stödpersonen får se",
  },
  {
    title: "Ni följs åt i vardagen",
    text: "Stödpersonen ser hur det går och kan höra av sig i rätt stund – i stället för att gissa, oroa sig eller kontrollera.",
    img: stodKod.url,
    alt: "Stödpersonens vy med koden som delas med den som spelar",
  },
];

const FEATURES = [
  {
    icon: Users,
    title: "Gemenskap som förstår",
    text: "Ett anonymt, modererat forum där du läser, skriver och firar milstolpar med andra som är på samma resa. Anhöriga har ett eget forum.",
  },
  {
    icon: ListChecks,
    title: "Verktyg för varje dag",
    text: "Dagliga uppgifter, dagbok och humörlogg. Räkna spelfria dagar, se pengarna du inte spelat bort och påminn dig om dina skäl att sluta.",
  },
  {
    icon: Ban,
    title: "Spelblockerare",
    text: "Blockerar spelrelaterade webbplatser och appar på din enhet. Gratis i dagsläget.",
  },
  {
    icon: HeartHandshake,
    title: "Stödperson",
    text: "Koppla ihop dig med en anhörig eller vän som följer din resa och får veta om spelblockeraren stängs av.",
  },
];

const APP_SHOTS = [
  { src: app2.url, alt: "Appens gemenskap, där medlemmar delar inlägg och milstolpar", light: false },
  { src: app1.url, alt: "Appens översikt med kalender över spelfria dagar", light: false },
  { src: appMilstolpe.url, alt: "Appen visar pengar du inte spelat bort och hur långt du har kommit", light: true },
  { src: appHumor.url, alt: "Daglig incheckning i appen: hur mår du i dag?", light: true },
  { src: app3.url, alt: "Appens verktyg: stödperson, dina skäl att sluta och humörlogg", light: false },
];

const ENTRIES: { to: SitePath; title: string; text: string; icon: typeof Ban }[] = [
  { to: "/sluta-spela", title: "Jag vill sluta spela", text: "Första stegen du kan ta redan i dag.", icon: LifeBuoy },
  { to: "/anhorig", title: "Jag är anhörig", text: "Råd om samtal, gränser och eget stöd.", icon: HeartHandshake },
  { to: "/testa-dina-spelvanor", title: "Testa mina spelvanor", text: "Nio frågor. Anonymt – inget sparas.", icon: ClipboardCheck },
  { to: "/blockera-spelsidor", title: "Blockera spelsidor", text: "Spelpaus och spelblockerare, steg för steg.", icon: Ban },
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
    q: "Vad är en stödperson?",
    a: "En stödperson är någon du litar på, till exempel en partner, förälder eller vän, som du bjuder in i appen. Du väljer själv vad stödpersonen får se, till exempel dina spelfria dagar och ditt humör.",
  },
  {
    q: "Vad händer om jag stänger av spelblockeraren?",
    a: "Har du en stödperson får den personen en notis och ett mejl om spelblockeraren stängs av. Det ger er en chans att prata innan det går längre.",
  },
  {
    q: "Kan jag använda appen som anhörig om den som spelar inte gör det?",
    a: "Ja. Appen har en egen del för anhöriga med innehåll om gränssättning, kommunikation och egenomsorg samt ett eget forum. Du kan använda den oavsett om den som spelar är med eller inte.",
  },
  {
    q: "Var finns appen?",
    a: "Appen finns att ladda ner i App Store och på Google Play.",
  },
  {
    q: "Är Spelinsikt anonymt?",
    a: "Ja. Du bestämmer själv vad du delar och med vem.",
  },
  {
    q: "Hur vet jag om jag har spelproblem?",
    a: "Om du ofta tänker på spel, jagar förluster eller har svårt att sluta trots att det får negativa följder kan det vara tecken på spelproblem. Du kan göra vårt självtest eller läsa mer om tecknen. Bara vården kan ställa en diagnos.",
  },
  {
    q: "Vem ligger bakom Spelinsikt?",
    a: "Föreningen startades av Gabriel och Peter, som båda har egen erfarenhet av spelberoende. Appen har byggts ideellt tillsammans med utvecklare, designers, testare och researchers.",
  },
  {
    q: "Ersätter appen vård eller behandling?",
    a: "Nej. Spelinsikt är ett stöd för självhjälp och gemenskap och fungerar som ett komplement. Behöver du vård kan en vårdcentral eller en beroendemottagning hjälpa dig vidare.",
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
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-12 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-soft">
              Gratis app från en ideell förening
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{PAGES.home.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Spelinsikt är appen för dig som vill sluta spela om pengar – och för dig som står
              bredvid. Här får du gemenskap, dagliga verktyg och en spelblockerare. Och du behöver
              inte göra det ensam: bjud in en anhörig som följer med dig hela vägen.
            </p>
            <div className="mt-7">
              <StoreButtons />
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <li>Gratis att använda</li>
              <li>Anonymt</li>
              <li>Byggd av människor med egen erfarenhet</li>
            </ul>
          </div>
          <div className={`${shotFrame} mx-auto hidden w-64 lg:block`}>
            <img
              src={stodInstallningar.url}
              alt="Appen: välj vad din stödperson får se"
              width={540}
              height={1100}
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl">Gör resan tillsammans</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Att sluta spela är lättare när någon vet om det. I Spelinsikt kopplar du som spelar ihop
            dig med en stödperson – en partner, förälder eller vän – så att ni kan följas åt.
          </p>

          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {TOGETHER_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-border bg-card p-5">
                <div className={`${shotFrame} mx-auto w-44`}>
                  <img
                    src={step.img}
                    alt={step.alt}
                    loading="lazy"
                    width={540}
                    height={1100}
                    className="h-auto w-full rounded-xl"
                  />
                </div>
                <p className="mt-5 text-sm font-semibold text-brand-soft">Steg {index + 1}</p>
                <h3 className="mt-1 text-xl">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid items-center gap-6 rounded-xl bg-primary p-5 text-primary-foreground sm:p-8 md:grid-cols-2">
            <div>
              <BellRing aria-hidden="true" className="size-8" />
              <h3 className="mt-3 text-2xl">Stängs spelblockeraren av? Då får din stödperson veta.</h3>
              <p className="mt-3">
                Suget kommer ofta plötsligt. Därför får stödpersonen både en notis i mobilen och ett
                mejl om spelblockeraren stängs av. Då kan ni prata med varandra direkt – innan det
                har gått för långt.
              </p>
            </div>
            <figure>
              <div className="rounded-2xl bg-background p-4 text-foreground">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-soft">Spelinsikt · nu</p>
                <p className="mt-1 font-semibold">Spelblockeraren är avstängd</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Spelblockeraren hos den du stöttar är inte längre aktiv. Hör gärna av dig.
                </p>
              </div>
              <figcaption className="mt-2 text-sm">Exempel på hur notisen kan se ut.</figcaption>
            </figure>
          </div>
          <div className="mt-4">
            <Review>
              Bekräfta att stödpersonen får både notis och mejl när spelblockeraren stängs av, och
              att notistexten i exemplet stämmer med appen. En av skärmbilderna visar appens egen
              rubrik ”BetBlocker”.
            </Review>
          </div>
        </div>
      </section>

      <section className="bg-surface-deep py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl">En app, två vägar in</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <h3 className="text-xl">För dig som spelar</h3>
              <ul className="rich mt-3 list-disc pl-5 text-muted-foreground">
                <li>Möt andra som vet precis hur det är – anonymt.</li>
                <li>Få struktur med små dagliga uppgifter, dagbok och humörlogg.</li>
                <li>Se dina spelfria dagar växa och fira varje milstolpe.</li>
                <li>Slå på spelblockeraren och gör det svårare att spela i stunden.</li>
                <li>Bjud in en stödperson som står bakom dig.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
              <h3 className="text-xl">För dig som är anhörig</h3>
              <ul className="rich mt-3 list-disc pl-5 text-muted-foreground">
                <li>En egen del av appen, med eget forum för anhöriga.</li>
                <li>Innehåll om gränser, kommunikation och att ta hand om dig själv.</li>
                <li>Du kan använda appen även om den som spelar inte gör det.</li>
                <li>Bli stödperson och följ resan på nära håll.</li>
                <li>Få notis och mejl om spelblockeraren stängs av.</li>
              </ul>
            </div>
          </div>

          <h2 className="mt-14 text-3xl">Det här får du i appen</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="rounded-xl border border-border bg-card p-5">
                <feature.icon aria-hidden="true" className="size-7 text-brand-soft" />
                <h3 className="mt-3 text-lg">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.text}</p>
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3" aria-label="Skärmbilder från appen">
            {APP_SHOTS.map((shot) => (
              <li key={shot.src} className="w-52 shrink-0 snap-start sm:w-60">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  width={600}
                  height={1300}
                  className={`h-auto w-full rounded-2xl border border-border ${shot.light ? "bg-foreground" : ""}`}
                />
              </li>
            ))}
          </ul>

          <div id="ladda-ner" className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-2xl">Ladda ner Spelinsikt – och ta första steget i dag</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Appen är gratis att ladda ner och använda och finns i App Store och på Google Play.
              Spelblockeraren är också gratis i dagsläget. Cirka 1 000 personer har redan gått med.
            </p>
            <div className="mt-4">
              <StoreButtons />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Appen är ett stöd för självhjälp och gemenskap. Den ersätter inte vård eller behandling.
            </p>
            <div className="mt-4">
              <Review>
                Bekräfta att funktionerna stämmer med den version som finns i butikerna, och att
                siffran ”cirka 1 000 personer” (intern uppgift från december 2026) får användas
                publikt.
              </Review>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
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
            <h2 className="text-3xl">Startad av oss som själva har varit där</h2>
            <p className="mt-3 text-muted-foreground">
              Spelinsikt startades av Gabriel och Peter, som båda har egen erfarenhet av
              spelberoende. Vi byggde appen vi själva hade behövt – en plats där ingen dömer, där
              det finns något att göra varje dag och där de som står en nära får vara med.
            </p>
            <SiteLink to="/about-us" className={`${btnSecondary} mt-5`}>
              Läs vår berättelse
            </SiteLink>
          </div>
        </div>
      </section>

      <section className="bg-surface-deep py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl">Läs mer och hitta rätt</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Vill du förstå mer innan du bestämmer dig? Här har vi samlat kunskap om spelberoende, med
            källor från vården och myndigheter.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {(
              [
                ["/spelberoende", "Vad är spelberoende?", "En översikt över spelproblem."],
                ["/spelberoende/tecken", "Tecken på spelproblem", "Så kan det märkas i vardagen."],
                ["/spelberoende/behandling", "Behandling och stöd", "Vård, stödlinjer och andra vägar till hjälp."],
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
          <div className="mt-8">
            <StoreButtons />
          </div>
        </div>
      </section>
    </>
  );
}
