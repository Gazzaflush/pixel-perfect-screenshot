import { AppBox, ArticlePage, Cite, NextSteps, Review, Section, SupportBox } from "@/components/site/Article";
import { Ext, SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

export function BlockeraPage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Blockera spelsidor" }]}
      h1={PAGES.blockera.h1}
      sources={["spelinspektionen", "s1177", "stodlinjen"]}
      lead={
        <p>
          Börja med Spelpaus – där stänger du av dig från allt spel som kräver registrering hos
          bolag med svensk licens.
          <Cite s="spelinspektionen" /> Komplettera sedan med en spelblockerare som stoppar
          spelsidor direkt på din mobil eller dator.
          <Cite s="s1177" />
        </p>
      }
    >
      <Section title="Steg 1: Stäng av dig via Spelpaus" kind="fakta">
        <p>
          <Ext href="https://www.spelpaus.se">Spelpaus.se</Ext> är det nationella
          avstängningsregistret. En avstängning där gäller hos alla spelbolag som har svensk
          spellicens.
          <Cite s="spelinspektionen" />
        </p>
        <h3>Det här omfattas</h3>
        <ul>
          <li>Nätkasino och spelautomater online</li>
          <li>Vadhållning online</li>
          <li>Bingo och lotterier online</li>
          <li>Värdeautomater, så kallade Vegas</li>
          <li>Spel hos spelombud i butik och på bana</li>
        </ul>
        <h3>Så länge gäller det</h3>
        <p>
          Du väljer 10 dagar, 1, 3 eller 6 månader eller tills vidare. En avstängning tills vidare
          gäller i minst 12 månader. Det går aldrig att avsluta en avstängning i förtid.
          <Cite s="spelinspektionen" />
        </p>
        <p>
          Du kan också stänga av dig direkt hos ett enskilt spelbolag.
          <Cite s="spelinspektionen" />
        </p>
      </Section>

      <Section title="Steg 2: Komplettera med en spelblockerare" kind="fakta">
        <p>
          Spelpaus gäller bolag med svensk licens. En spelblockerare är ett program som du
          installerar på enheten du spelar på och som blockerar spelsidor där. Det finns flera
          sådana program med olika funktioner.
          <Cite s="s1177" />
        </p>
        <p>
          Tillsammans gör de två skydden det svårare att spela i stunden när suget kommer – och det
          är ofta just de minuterna som avgör.
        </p>
      </Section>
      <Review>
        Sista meningen ovan (”de minuterna som avgör”) är vår egen formulering utan källa. Granska
        den.
      </Review>

      <AppBox title="Spelinsikts spelblockerare">
        <p>
          I Spelinsikts app finns en spelblockerare som hjälper dig att blockera spelrelaterade
          webbplatser och appar. Den är gratis i dagsläget.
        </p>
        <p>
          Har du bjudit in en stödperson i appen får den personen en notis och ett mejl om
          spelblockeraren stängs av. Då kan ni prata med varandra direkt.
        </p>
      </AppBox>
      <Review>
        Produktpåståenden: beskrivningen bygger på appens butikssidor (Google Play och App Stores
        versionshistorik). Bekräfta att den stämmer vid publicering.
      </Review>

      <Section title="Fler sätt att göra det svårare att spela" kind="fakta">
        <ul>
          <li>
            Låt en närstående få insyn i dina konton eller ta hand om ekonomin en period.
            <Cite s="s1177" />
          </li>
          <li>
            Berätta för någon att du har stängt av dig, så blir det lättare att hålla fast vid
            beslutet.
          </li>
          <li>
            Läs om fler <SiteLink to="/sluta-spela">steg för att sluta spela</SiteLink>.
          </li>
        </ul>
      </Section>

      <Section title="För dig som är anhörig">
        <p>
          Du kan inte stänga av någon annan från spel – det måste personen göra själv. Men du kan
          föreslå det, sitta med när det görs och finnas med som stödperson. Läs mer i våra{" "}
          <SiteLink to="/anhorig">råd för anhöriga</SiteLink>.
        </p>
      </Section>

      <SupportBox />

      <NextSteps
        items={[
          { to: "/sluta-spela", title: "Hur slutar jag spela?", text: "Steg du kan ta i dag." },
          { to: "/testa-dina-spelvanor", title: "Testa dina spelvanor", text: "Nio frågor, inget sparas." },
          { to: "/spelberoende/behandling", title: "Behandling och stöd", text: "Vart du vänder dig." },
          { to: "/anhorig", title: "För anhöriga", text: "Samtal, gränser och eget stöd." },
        ]}
      />
    </ArticlePage>
  );
}
