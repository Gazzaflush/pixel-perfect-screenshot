import { AppBox, ArticlePage, Cite, NextSteps, Review, Section, SupportBox } from "@/components/site/Article";
import { Ext, SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

export function SpelberoendePage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Om spelberoende" }]}
      h1={PAGES.spelberoende.h1}
      sources={["s1177", "sos", "stodlinjen", "spelinspektionen"]}
      lead={
        <>
          <p>
            Spelberoende innebär att du har tappat kontrollen över ditt spelande om pengar. Spelandet
            går ut över relationer, arbete eller ekonomi, och försöken att sluta misslyckas.
            <Cite s="s1177" />
          </p>
          <p>Det går att få hjälp, och det finns behandling som fungerar.</p>
        </>
      }
    >
      <Section title="Spelproblem och spelberoende – vad är skillnaden?" kind="fakta">
        <p>
          Spelberoende kallas också hasardspelsyndrom och är en diagnos som ställs i vården. Den
          bygger på nio kriterier, och fyra eller fler ska stämma in.
          <Cite s="s1177" />
        </p>
        <p>
          Du kan ha problem med ditt spelande även om du inte uppfyller kriterierna för diagnosen.
          Då är risken större att du utvecklar ett beroende, och det är klokt att söka stöd tidigt.
          <Cite s="s1177" />
        </p>
        <p>
          Spelberoende handlar om spel om pengar. Att spela mycket dator- eller tv-spel är något
          annat och kallas dataspelsberoende.
          <Cite s="s1177" />
        </p>
      </Section>

      <Section title="Varför är det så svårt att sluta?" kind="fakta">
        <p>
          Spel om pengar påverkar hjärnans belöningssystem på ett sätt som liknar alkohol och
          droger. Med tiden kan det krävas större insatser för att få samma känsla, och lusten att
          spela kan tränga undan annat som brukar ge glädje.
          <Cite s="s1177" />
        </p>
        <ul>
          <li>
            Många spelar för att försöka vinna tillbaka det de har förlorat.
          </li>
          <li>
            För en del handlar spelandet mer om att dämpa oro, stress eller nedstämdhet än om att
            vinna pengar.
          </li>
          <li>
            Snabba spel, där det går fort mellan insats och resultat, ökar risken. Dit hör
            spelautomater, kasinospel och nätpoker.
          </li>
          <li>Alkohol och droger i samband med spel ökar risken ytterligare.</li>
        </ul>
        <p>
          Förändringarna i hjärnan är inte bestående. Det går att träna bort när du har tagit
          kontroll över spelandet.
          <Cite s="s1177" />
        </p>
      </Section>

      <Section title="Skam gör att många väntar för länge" kind="fakta">
        <p>
          Många skäms och döljer sitt spelande för omgivningen. Det kan leda till att man drar sig
          undan från andra, och en del får tankar på att ta sitt liv.
          <Cite s="s1177" /> Att berätta för någon är ofta det som gör att förändringen kan börja.
        </p>
      </Section>

      <Section title="Så söker du hjälp" kind="fakta">
        <ol>
          <li>
            <strong>Kontakta Stödlinjen.</strong> De ger råd och stöd via telefon, chatt och mejl
            och kan hänvisa dig vidare.
            <Cite s="stodlinjen" />
          </li>
          <li>
            <strong>Sök vård.</strong> Du kan vända dig till en vårdcentral, en beroendemottagning,
            socialtjänsten i din kommun eller företagshälsovården.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Stäng av dig från spel.</strong> På{" "}
            <Ext href="https://www.spelpaus.se">Spelpaus.se</Ext> stänger du av dig från spel hos
            alla bolag med svensk licens.
            <Cite s="spelinspektionen" />
          </li>
          <li>
            <strong>Ta hjälp med ekonomin.</strong> Kommunen erbjuder budget- och skuldrådgivning.
            <Cite s="s1177" />
          </li>
        </ol>
        <p>
          Läs mer om <SiteLink to="/spelberoende/behandling">behandling och stöd</SiteLink> och om{" "}
          <SiteLink to="/sluta-spela">första stegen för att sluta spela</SiteLink>.
        </p>
      </Section>

      <Review>Medicinsk text. Sakgranskas av er eller av en person med vårdkompetens.</Review>

      <SupportBox />

      <AppBox title="Stöd i vardagen – mellan samtalen">
        <p>
          I Spelinsikts app kan du anonymt möta andra med samma erfarenheter, göra dagliga övningar,
          föra dagbok och följa dina spelfria dagar.
        </p>
      </AppBox>

      <NextSteps
        title="Fördjupa dig"
        items={[
          { to: "/spelberoende/tecken", title: "Tecken på spelproblem", text: "Så märks det i vardagen." },
          { to: "/spelberoende/behandling", title: "Behandling och stöd", text: "Vad som rekommenderas och vart du vänder dig." },
          { to: "/sluta-spela", title: "Hur slutar jag spela?", text: "Steg du kan ta i dag." },
          { to: "/anhorig", title: "För anhöriga", text: "Samtal, gränser och eget stöd." },
          { to: "/testa-dina-spelvanor", title: "Testa dina spelvanor", text: "Nio frågor, inget sparas." },
          { to: "/blockera-spelsidor", title: "Blockera spelsidor", text: "Spelpaus och spelblockerare." },
        ]}
      />
    </ArticlePage>
  );
}
