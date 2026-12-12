import { AppBox, ArticlePage, Cite, NextSteps, Review, Section, SupportBox } from "@/components/site/Article";
import { Ext, SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

export function BehandlingPage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Om spelberoende", to: "/spelberoende" }, { label: "Behandling" }]}
      h1={PAGES.behandling.h1}
      sources={["sos", "s1177", "stodlinjen"]}
      lead={
        <p>
          Den behandling som rekommenderas vid spelberoende är kognitiv beteendeterapi, KBT, som är
          anpassad för spel om pengar.
          <Cite s="sos" /> Du kan söka hjälp via en vårdcentral, en beroendemottagning eller
          socialtjänsten – och Stödlinjen kan visa dig vägen.
          <Cite s="s1177" />
        </p>
      }
    >
      <Section title="Anpassad KBT – det här rekommenderas" kind="rekommendation">
        <p>
          Socialstyrelsens kunskapsstöd riktar sig till hälso- och sjukvården och socialtjänsten.
          Huvudbudskapen är att använda korta frågeformulär för att fånga upp spelproblem och att
          erbjuda anpassad KBT till personer med missbruk eller beroende av spel om pengar.
          <Cite s="sos" />
        </p>
        <ul>
          <li>
            I KBT arbetar du med tankar, känslor och beteenden kring spelandet och övar på att
            hantera spelsug och risksituationer.
          </li>
          <li>
            Den som ger behandlingen behöver ha kunskap om spel och spelberoende, eftersom det
            delvis skiljer sig från andra beroenden.
            <Cite s="s1177" />
          </li>
          <li>
            Ibland kombineras KBT med motiverande samtal.
            <Cite s="s1177" />
          </li>
          <li>
            KBT finns också via nätet som en behandling på tolv veckor, oavsett var i landet du bor.
            <Cite s="s1177" />
          </li>
        </ul>
        <p>
          Kunskapsstödet publicerades 2018. Socialstyrelsen följer kunskapsläget och bedömer
          regelbundet om det behöver uppdateras.
          <Cite s="sos" />
        </p>
      </Section>
      <Review>
        Medicinsk text. Beskrivningen av vad KBT innebär (första punkten) är vår egen förklaring –
        sakgranska den.
      </Review>

      <Section title="Vart vänder jag mig?" kind="fakta">
        <ul>
          <li>
            <strong>Stödlinjen</strong> – ett bra första steg. De ger råd och kan hänvisa dig
            vidare till vård.
            <Cite s="stodlinjen" />
          </li>
          <li>
            <strong>Vårdcentral eller beroendemottagning</strong> – du kan söka vård på vilken
            mottagning du vill i hela landet.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Socialtjänsten i din kommun</strong> – kan ge stöd och hjälpa till med budget-
            och skuldrådgivning.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Företagshälsovården</strong> – om du har ett arbete.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Kronofogden</strong> – för skuldsanering om spelandet har lett till stora
            skulder.
            <Cite s="s1177" />
          </li>
        </ul>
      </Section>

      <Section title="Behandling, självhjälp och kamratstöd – vad är skillnaden?">
        <h3>Behandling</h3>
        <p>
          Ges av vården eller socialtjänsten av personer med utbildning för det, till exempel
          anpassad KBT. Det är behandling som har stöd i Socialstyrelsens rekommendationer.
          <Cite s="sos" />
        </p>
        <h3>Självhjälp</h3>
        <p>
          Sådant du gör på egen hand: stänga av dig via Spelpaus, föra speldagbok, begränsa
          tillgången till pengar och använda verktyg och övningar.
          <Cite s="s1177" /> Självhjälp kan vara ett första steg eller ett komplement, men ersätter
          inte behandling för den som behöver det.
        </p>
        <h3>Kamratstöd</h3>
        <p>
          Att möta andra med egen erfarenhet, till exempel i ideella föreningar som{" "}
          <Ext href="https://spelberoende.se">Spelberoendes riksförbund</Ext> eller i självhjälpsgrupper.
          <Cite s="s1177" /> Kamratstöd ger gemenskap och igenkänning, men är inte vård.
        </p>
        <p>
          Spelinsikts app hör hemma i de två sista grupperna: den är ett stöd för självhjälp och
          kamratstöd, inte en behandling.
        </p>
      </Section>

      <SupportBox />

      <AppBox title="Ett komplement – före, under och efter behandling">
        <p>
          I appen hittar du en anonym gemenskap, dagliga övningar, dagbok och möjligheten att bjuda
          in en stödperson. Många använder sådant stöd vid sidan av kontakten med vården.
        </p>
      </AppBox>

      <NextSteps
        items={[
          { to: "/sluta-spela", title: "Hur slutar jag spela?", text: "Steg du kan ta i dag." },
          { to: "/testa-dina-spelvanor", title: "Testa dina spelvanor", text: "Nio frågor, inget sparas." },
          { to: "/anhorig", title: "För anhöriga", text: "Samtal, gränser och eget stöd." },
          { to: "/spelberoende", title: "Vad är spelberoende?", text: "Tillbaka till översikten." },
        ]}
      />
      <p className="text-sm text-muted-foreground">
        Mer om att förebygga återfall hittar du under{" "}
        <SiteLink to="/sluta-spela" className="underline underline-offset-4">sluta spela</SiteLink>.
      </p>
    </ArticlePage>
  );
}
