import { ArticlePage, Cite, NextSteps, Review, Section, SupportBox } from "@/components/site/Article";
import { SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

export function TeckenPage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Om spelberoende", to: "/spelberoende" }, { label: "Tecken" }]}
      h1={PAGES.tecken.h1}
      sources={["s1177", "fohmPgsi", "sosPgsi", "stodlinjen"]}
      lead={
        <p>
          Vanliga tecken på spelproblem är att du tänker på spel ofta, jagar förluster, spelar för
          större summor än du tänkt, döljer spelandet och har svårt att sluta trots att det ställer
          till problem.
          <Cite s="s1177" /> Känner du igen dig i något av detta är det värt att ta på allvar.
        </p>
      }
    >
      <Section title="Så kan det märkas i vardagen" kind="fakta">
        <p>
          Vården utgår från nio kriterier när spelberoende bedöms.
          <Cite s="s1177" /> I vardagen kan de se ut så här:
        </p>
        <ul>
          <li>
            <strong>Tankarna kretsar kring spel.</strong> Du tänker på förra spelet, nästa spel
            eller hur du ska få fram pengar att spela för.
          </li>
          <li>
            <strong>Insatserna växer.</strong> Det krävs större summor för att få samma spänning.
          </li>
          <li>
            <strong>Du har försökt dra ner eller sluta</strong> flera gånger utan att lyckas.
          </li>
          <li>
            <strong>Du blir rastlös eller irriterad</strong> när du försöker låta bli.
          </li>
          <li>
            <strong>Du spelar för att slippa känna.</strong> Spelandet blir ett sätt att komma
            ifrån problem, ångest eller nedstämdhet.
          </li>
          <li>
            <strong>Du jagar förluster.</strong> Du går tillbaka för att vinna igen det du har
            förlorat.
          </li>
          <li>
            <strong>Du ljuger om spelandet</strong> för att dölja hur mycket det har blivit.
          </li>
          <li>
            <strong>Viktiga saker hamnar i kläm.</strong> En relation, ett arbete eller en
            utbildning har riskerats eller gått förlorad.
          </li>
          <li>
            <strong>Andra får lösa ekonomin.</strong> Du förlitar dig på att någon annan ordnar fram
            pengar när det har kört ihop sig.
          </li>
        </ul>
        <p>
          För diagnosen spelberoende ska fyra eller fler stämma in. Men du kan ha problem med
          spelandet även om färre stämmer, och då är risken större att det utvecklas till ett
          beroende.
          <Cite s="s1177" />
        </p>
      </Section>

      <Section title="Tecken som anhöriga ofta lägger märke till">
        <p>
          Spelproblem syns sällan utanpå. De som står nära brukar i stället märka förändringar runt
          omkring: pengar som saknas, nya lån, räkningar som inte betalas, hemlighetsfullhet kring
          mobilen eller att personen drar sig undan och verkar stressad.
        </p>
        <p>
          Är du orolig för någon? Läs våra <SiteLink to="/anhorig">råd för anhöriga</SiteLink>.
        </p>
      </Section>
      <Review>
        Stycket om vad anhöriga lägger märke till är skrivet utifrån erfarenhet och saknar egen
        källa. Granska formuleringen.
      </Review>

      <Section title="Testa dina spelvanor med PGSI" kind="fakta">
        <p>
          PGSI är ett frågeformulär med nio frågor som mäter spelproblem och risk för spelproblem
          under det senaste året.
          <Cite s="fohmPgsi" /> Det är ett av de mest använda formulären i forskning om spelproblem.
          <Cite s="sosPgsi" />
        </p>
        <p>
          Resultatet är en självskattning som ger en indikation – inte en diagnos. Testet görs
          direkt i webbläsaren och inga svar sparas.
        </p>
        <p>
          <SiteLink to="/testa-dina-spelvanor">Gör självtestet</SiteLink>
        </p>
      </Section>

      <Section title="Det här kan du göra nu">
        <ul>
          <li>
            Berätta för någon du litar på. Du behöver inte ha rett ut allt först.
          </li>
          <li>
            Kontakta Stödlinjen för råd – som spelare eller anhörig.
            <Cite s="stodlinjen" />
          </li>
          <li>
            Gör det svårare att spela. Se <SiteLink to="/blockera-spelsidor">hur du blockerar spelsidor</SiteLink>.
          </li>
          <li>
            Läs om <SiteLink to="/sluta-spela">första stegen för att sluta spela</SiteLink>.
          </li>
        </ul>
      </Section>

      <SupportBox />

      <NextSteps
        items={[
          { to: "/testa-dina-spelvanor", title: "Testa dina spelvanor", text: "Nio frågor, inget sparas." },
          { to: "/sluta-spela", title: "Hur slutar jag spela?", text: "Steg du kan ta i dag." },
          { to: "/spelberoende/behandling", title: "Behandling och stöd", text: "Vart du vänder dig." },
          { to: "/spelberoende", title: "Vad är spelberoende?", text: "Tillbaka till översikten." },
        ]}
      />
    </ArticlePage>
  );
}
