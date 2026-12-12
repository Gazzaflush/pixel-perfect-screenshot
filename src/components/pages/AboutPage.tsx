import { Kind, Review, StoreButtons, SupportBox } from "@/components/site/Article";
import { SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

function Story({ name, items }: { name: string; items: [string, string][] }) {
  return (
    <section>
      <Kind type="erfarenhet" />
      <h2 className="text-2xl">{name}s historia</h2>
      <div className="mt-4 space-y-5">
        {items.map(([q, a]) => (
          <div key={q}>
            <h3 className="text-lg">{q}</h3>
            <p className="mt-1 text-muted-foreground">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-12 px-4 pb-16 pt-8 sm:pt-12">
      <header>
        <h1 className="text-3xl sm:text-4xl">{PAGES.about.h1}</h1>
        <p className="mt-4 text-xl text-foreground">
          Spelberoende skapar ensamhet. Vi vill skapa en väg ut.
        </p>
        <p className="mt-4 text-muted-foreground">
          Spelinsikt är en ideell förening som stöttar människor med problem med spel om pengar och
          deras anhöriga. Föreningen startades av Gabriel och Peter, som båda har levt med
          spelberoende och vet hur svårt det kan vara att hitta hjälp.
        </p>
      </header>

      <section>
        <h2 className="text-2xl">Varför Spelinsikt startade</h2>
        <div className="rich mt-4 text-muted-foreground">
          <p>
            Vi såg samma sak från två olika håll: stödet vid spelberoende är ojämnt fördelat och
            beror mycket på var i landet man bor. Många bär sitt spelande i tysthet, och anhöriga
            hamnar ofta i skymundan.
          </p>
          <p>
            Därför ville vi skapa en plats där man anonymt kan möta andra med samma erfarenheter –
            utan att bli dömd. Tillsammans kan vi minska stigmat kring spelberoende och göra det
            lättare att ta första steget.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl">Det här erbjuder föreningen i dag</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg">För dig som spelar</h3>
            <ul className="rich mt-2 list-disc pl-5 text-muted-foreground">
              <li>En anonym gemenskap i appen med forum, vänner och chatt</li>
              <li>Dagliga övningar, dagbok och humörlogg</li>
              <li>Självskattningar och spelfria dagar att följa över tid</li>
              <li>Stödperson och spelblockerare</li>
              <li>
                <SiteLink to="/sluta-spela">Konkreta första steg</SiteLink> och ett{" "}
                <SiteLink to="/testa-dina-spelvanor">självtest</SiteLink> här på webben
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg">För dig som är anhörig</h3>
            <ul className="rich mt-2 list-disc pl-5 text-muted-foreground">
              <li>En egen del i appen med ett forum för anhöriga</li>
              <li>Innehåll om gränssättning, kommunikation och egenomsorg</li>
              <li>Möjlighet att vara stödperson åt någon som spelar</li>
              <li>
                <SiteLink to="/anhorig">Råd för anhöriga</SiteLink> här på webben
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-muted-foreground">
          Appen utvecklas ideellt i dialog med personer som arbetar inom vård, forskning och
          civilsamhälle. Den är ett stöd för självhjälp och gemenskap och ersätter inte vård eller
          behandling.
        </p>
        <div className="mt-5">
          <StoreButtons />
        </div>
      </section>

      <Story
        name="Gabriel"
        items={[
          [
            "Vem är du?",
            "Jag heter Gabriel, är 36 år och bor i Skåne. Jag studerar mitt andra år till socialpedagog. Större delen av mitt yrkesliv har jag arbetat med produktutveckling inom olika bolag, men valde att byta riktning för att arbeta närmare mina egna värderingar. Fotboll är ett stort intresse, och jag följer Arsenal nära.",
          ],
          [
            "När och hur började spelandet påverka ditt liv?",
            "Jag började spela när jag var 14–15 år. Trots tidiga vinster kan jag i efterhand se att problemen fanns där från början. Jag spelade bort hela studiebidraget och fastnade i ett mönster där vinster aldrig ledde till att jag slutade. Den första stora kraschen kom 2014, då jag var så skuldsatt att jag inte kunde få mer pengar. Då sökte jag hjälp för första gången via Spelberoendes Riksförbund och självhjälpsgrupper i Stockholm, där jag fortfarande är aktiv. Trots terapi och stöd fick jag ett ännu större återfall 2017.",
          ],
          [
            "Hur såg vändpunkten ut?",
            "Vändpunkten kom när jag insåg att spelandet var en del av ett bredare beroendemönster, där även alkohol ingick. Även om jag varit spelfri sedan 2018 fanns beroendeproblematiken kvar. I maj 2023 tog jag ett helhetsgrepp, slutade med alkohol och påbörjade psykoterapi. Det gav mig en djupare förståelse för mig själv och vad jag behöver för att leva hållbart.",
          ],
          [
            "Vägen till Spelinsikt",
            "Spelinsikt växte fram ur samtal mellan mig och Peter. Vi kom från olika håll men såg samma sak: ett tydligt glapp i samhällets stöd. Spelinsikt blev en ideell ingång där människor anonymt kan hitta gemenskap och stöd utan att bli dömda.",
          ],
          [
            "Vad vill du att andra ska veta om spelberoende?",
            "Det är vanligare än många tror. I ett allt mer digitalt samhälle ökar risken för att fastna. Spelberoende är ett beroende som vilket annat som helst och behöver bemötas och behandlas därefter.",
          ],
        ]}
      />
      <Review>
        Gabriels ursprungliga text innehöll uppgiften ”cirka 4–6 % har spelproblem”. Den är borttagen
        här eftersom den saknar källa. Lägg tillbaka den med källhänvisning om ni vill behålla den.
        Kontrollera också att åldrar och årtal i berättelserna fortfarande stämmer.
      </Review>

      <Story
        name="Peter"
        items={[
          [
            "Vem är du?",
            "Jag heter Peter, är 45 år och bor i Sundbyberg utanför Stockholm. Jag lever tillsammans med min sambo och har två barn. Till vardags arbetar jag på kontor och min fritid spenderar jag helst med min familj. Idrott har alltid varit ett stort intresse, men under många år trängdes det undan av mitt spelande.",
          ],
          [
            "När och hur började spelandet påverka ditt liv?",
            "Mitt spelande kan spåras tillbaka till tidig ålder. Redan som 6–7-åring spelade jag på enarmade banditer ombord på Finlandsfärjor. Där skapades en tidig och missvisande koppling mellan spel och snabba pengar. Det som började med enkronor eskalerade över åren och pågick fram till jag var 42 år. Till slut stod inte pengar på spel längre, utan min familj. Där gick gränsen.",
          ],
          [
            "Hur såg vändpunkten ut?",
            "Vändpunkten kom när jag inte längre kunde låna mer pengar och skulderna inte gick att hantera, ens genom nya lån. Samtidigt satte min bästa vän ner foten och sa att det fick vara nog. Perioden som följde var mycket mörk. Vägen tillbaka har varit lång och krävande, men också möjlig tack vare stöd från vänner, terapi och självhjälpsmöten via Spelberoendes Riksförbund i Stockholm. Det allra viktigaste stödet har jag fått från min sambo.",
          ],
          [
            "Vägen till Spelinsikt",
            "Spelinsikt startade ur en enkel men smärtsam insikt: stödet vid spelberoende är ojämlikt och ofta otillräckligt. Mycket beror på var i landet man bor. När jag och Gabriel träffades på en tidigare arbetsplats delade vi samma erfarenhet och frustration. Spelinsikt blev vårt sätt att agera ideellt och skapa något bättre.",
          ],
          [
            "Vad vill du att andra ska veta om spelberoende?",
            "Spelberoende syns inte. Det luktar inte och lämnar inga tydliga yttre spår. Många lever i total ensamhet. Det kan vara vem som helst i din närhet, eller en anhörig som drabbas minst lika hårt men ofta glöms bort. Vår ambition är att minska avståndet mellan den som spelar och de anhöriga, och att göra hjälp tillgänglig oavsett hur man är påverkad av spelberoende.",
          ],
        ]}
      />

      <SupportBox />

      <p className="text-muted-foreground">
        Vill du engagera dig eller samarbeta med oss?{" "}
        <SiteLink to="/contact" className="text-brand-soft underline underline-offset-4">
          Kontakta oss
        </SiteLink>
        .
      </p>
    </article>
  );
}
