import { AppBox, ArticlePage, Cite, NextSteps, Review, Section, SupportBox } from "@/components/site/Article";
import { Ext, SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

export function SlutaSpelaPage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Sluta spela" }]}
      h1={PAGES.slutaSpela.h1}
      sources={["s1177", "stodlinjen", "spelinspektionen", "sos"]}
      lead={
        <>
          <p>
            Börja med tre saker i dag: berätta för någon du litar på, stäng av dig från spel via
            Spelpaus och gör det svårare att komma åt pengar att spela för.
            <Cite s="s1177" />
          </p>
          <p>Du behöver inte klara det ensam, och du behöver inte ha en plan för resten av livet.</p>
        </>
      }
    >
      <Section title="Fem steg du kan ta i dag" kind="fakta">
        <ol>
          <li>
            <strong>Berätta för någon.</strong> Många håller spelandet hemligt och tänker att de
            ska reda upp allt först. Det är ofta ett misstag – stöd från andra gör det lättare att
            få kontroll. Du kan börja med en enda mening: ”Jag har spelat mer än jag klarar av och
            behöver hjälp.”
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Stäng av dig via Spelpaus.</strong> På{" "}
            <Ext href="https://www.spelpaus.se">Spelpaus.se</Ext> stänger du av dig från allt spel
            som kräver registrering hos bolag med svensk licens. Du väljer 10 dagar, 1, 3 eller 6 månader
            eller tills vidare, och avstängningen går inte att ångra i förtid.
            <Cite s="spelinspektionen" />
          </li>
          <li>
            <strong>Blockera spelsidor på dina enheter.</strong> Ett blockeringsprogram kan
            komplettera Spelpaus genom att stoppa spelsidor på mobilen eller datorn.
            <Cite s="s1177" /> Läs mer om att{" "}
            <SiteLink to="/blockera-spelsidor">blockera spelsidor</SiteLink>.
          </li>
          <li>
            <strong>Begränsa tillgången till pengar.</strong> Låt en närstående få insyn i dina
            konton eller ta hand om ekonomin en period. Ta inte nya lån för att betala gamla
            skulder.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Bestäm ett nära mål.</strong> Sikta på att inte spela den här veckan. Förläng
            målet efter hand, och fyll tiden med något annat som känns meningsfullt.
            <Cite s="s1177" />
          </li>
        </ol>
        <p>
          Stödlinjen har också en egen guide med fem steg för att sluta eller minska sitt spelande.
          <Cite s="stodlinjen" />
        </p>
      </Section>

      <Section title="När spelsuget kommer" kind="fakta">
        <ul>
          <li>
            <strong>För speldagbok.</strong> Skriv ner när suget kom, vad som satte igång det och
            hur du mådde före och efter. Då ser du vilka situationer du behöver undvika.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Hör av dig till någon.</strong> Be en närstående finnas till hands när suget
            är som starkast.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Var uppmärksam på alkohol och droger.</strong> Det är inte ovanligt att byta
            ett beroende mot ett annat.
            <Cite s="s1177" />
          </li>
        </ul>
      </Section>

      <Section title="Om du spelar igen" kind="erfarenhet">
        <p>
          Många av oss som har slutat har haft återfall på vägen. Ett återfall betyder inte att allt
          är förlorat. Berätta för någon så snart du kan, se över vad som hände och ta nästa steg.
        </p>
      </Section>
      <Review>Stycket om återfall bygger på grundarnas egna erfarenheter. Granska formuleringen.</Review>

      <Section title="Hitta stöd och behandling" kind="fakta">
        <p>
          Räcker det inte med egna åtgärder finns det hjälp. Den behandling som rekommenderas vid
          spelberoende är KBT, och den finns även via nätet.
          <Cite s="s1177" /> Du kan vända dig till en vårdcentral, en beroendemottagning eller
          socialtjänsten i din kommun.
        </p>
        <p>
          Läs mer om <SiteLink to="/spelberoende/behandling">behandling och stöd</SiteLink>.
        </p>
      </Section>

      <SupportBox />

      <AppBox title="Det här kan appen hjälpa dig med">
        <ul>
          <li>Räkna spelfria dagar och påminn dig om dina skäl att sluta</li>
          <li>Dagliga övningar, dagbok och humörlogg</li>
          <li>En anonym gemenskap med andra som också vill sluta</li>
          <li>Bjud in en stödperson</li>
          <li>Spelblockerare – gratis i dagsläget</li>
        </ul>
      </AppBox>

      <NextSteps
        items={[
          { to: "/blockera-spelsidor", title: "Blockera spelsidor", text: "Spelpaus och spelblockerare." },
          { to: "/spelberoende/behandling", title: "Behandling och stöd", text: "Vart du vänder dig." },
          { to: "/testa-dina-spelvanor", title: "Testa dina spelvanor", text: "Nio frågor, inget sparas." },
          { to: "/spelberoende/tecken", title: "Tecken på spelproblem", text: "Så märks det i vardagen." },
        ]}
      />
    </ArticlePage>
  );
}
