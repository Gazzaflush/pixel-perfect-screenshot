import { AppBox, ArticlePage, Callout, Cite, NextSteps, Review, Section, SupportBox } from "@/components/site/Article";
import { Ext, SiteLink } from "@/components/site/SiteLink";
import { PAGES } from "@/lib/site";

export function AnhorigPage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Anhörig" }]}
      h1={PAGES.anhorig.h1}
      sources={["s1177", "stodlinjen", "sos"]}
      lead={
        <>
          <p>
            <strong>Min partner spelar bort pengar – vad gör jag nu?</strong> Börja med att skydda
            din egen ekonomi, låna inte ut pengar och berätta lugnt vad du har sett och hur det
            påverkar dig. Sök stöd för egen del – Stödlinjen hjälper även anhöriga.
            <Cite s="s1177" />
          </p>
          <p>Det är aldrig ditt fel att någon annan spelar.</p>
        </>
      }
    >
      <Section title="Det första du kan göra" kind="fakta">
        <ol>
          <li>
            <strong>Skydda din ekonomi.</strong> Gör det svårare för den som spelar att komma åt
            dina pengar, till exempel genom egna konton.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Låna inte ut pengar och betala inte spelskulder.</strong> Det gäller även om
            personen lovar att sluta när skulden är betald. Det kan kännas hårt i stunden, men är
            det som håller i längden.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Skaffa dig en bild av läget.</strong> Har ni gemensam ekonomi kan kommunens
            budget- och skuldrådgivning hjälpa er.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Prata med någon själv.</strong> Du behöver inte vänta tills den som spelar är
            redo att söka hjälp.
          </li>
        </ol>
      </Section>

      <Section title="Så kan du inleda samtalet">
        <p>
          Välj ett lugnt tillfälle, inte mitt i ett bråk eller direkt efter en förlust. Berätta
          sakligt vad du har sett, hur du känner och vad du tänker göra.
          <Cite s="s1177" />
        </p>
        <Callout title="Exempel på hur du kan börja">
          <ul>
            <li>
              ”Jag har sett att det har försvunnit pengar från kontot, och jag är orolig. Kan vi
              prata om det?”
            </li>
            <li>
              ”Jag säger inte det här för att anklaga dig. Jag bryr mig om dig och om oss.”
            </li>
            <li>
              ”Jag vill att du tar hjälp. Jag kan sitta med när du ringer Stödlinjen.”
            </li>
            <li>
              ”Jag kommer inte att låna ut mer pengar, men jag finns här för dig.”
            </li>
          </ul>
        </Callout>
        <p>
          Räkna med att första samtalet kan mötas av förnekelse eller ilska. Det betyder inte att
          det var fel att ta upp det. Ofta behövs flera samtal.
        </p>
      </Section>
      <Review>
        Exempelfraserna och stycket om förnekelse är Spelinsikts egna förslag. Granska ton och
        innehåll.
      </Review>

      <Section title="Sätt gränser som håller" kind="fakta">
        <ul>
          <li>
            Hjälp bara till med sådant som stöttar livet utanför spelandet, som mat, busskort,
            bensin och kläder.
            <Cite s="s1177" />
          </li>
          <li>
            Låt den som spelar själv ta ansvar för att betala tillbaka sina skulder.
            <Cite s="s1177" />
          </li>
          <li>
            Erbjud hjälp, men bestäm hur långt du är beredd att gå.
            <Cite s="s1177" />
          </li>
          <li>
            Acceptera aldrig hot eller våld – varken fysiskt eller psykiskt.
            <Cite s="s1177" />
          </li>
        </ul>
        <p>
          Du är inte ansvarig för den som spelar, men du ansvarar för ditt eget och eventuella
          barns mående.
          <Cite s="s1177" />
        </p>
      </Section>

      <Section title="Här kan du själv få stöd" kind="fakta">
        <ul>
          <li>
            <strong>Stödlinjen</strong> har stor erfarenhet av att stötta anhöriga och erbjuder
            även självhjälp för anhöriga via nätet.
            <Cite s="stodlinjen" />
          </li>
          <li>
            <strong>Socialtjänsten i din kommun</strong> kan ge råd och stöd till närstående, och
            det kan finnas särskilt stöd för barn.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Föreningar</strong> som{" "}
            <Ext href="https://spelberoende.se">Spelberoendes riksförbund</Ext> drivs av personer
            med egen erfarenhet och tar emot både spelare och anhöriga.
            <Cite s="s1177" />
          </li>
          <li>
            <strong>Vården</strong> – sök hjälp för egen del om du mår dåligt.
          </li>
        </ul>
        <p>
          Ta hand om dig själv också: försök att äta och sova ordentligt, rör på dig och träffa
          människor du mår bra av.
          <Cite s="s1177" />
        </p>
      </Section>

      <SupportBox audience="anhorig" />

      <AppBox title="Anhörigdelen i Spelinsikts app">
        <ul>
          <li>Ett eget anonymt forum där anhöriga delar erfarenheter</li>
          <li>Innehåll om gränssättning, kommunikation och egenomsorg</li>
          <li>Kunskap om spelberoende och hur det fungerar</li>
          <li>Möjlighet att kopplas in som stödperson åt den som spelar</li>
          <li>Som stödperson får du en notis och ett mejl om spelblockeraren stängs av</li>
          <li>Du kan använda appen även om den som spelar inte gör det</li>
        </ul>
      </AppBox>

      <NextSteps
        items={[
          { to: "/spelberoende/tecken", title: "Tecken på spelproblem", text: "Det här kan du lägga märke till." },
          { to: "/spelberoende/behandling", title: "Behandling och stöd", text: "Hjälp för den som spelar." },
          { to: "/blockera-spelsidor", title: "Blockera spelsidor", text: "Spelpaus och spelblockerare." },
          { to: "/spelberoende", title: "Vad är spelberoende?", text: "Förstå vad som händer." },
        ]}
      />
    </ArticlePage>
  );
}
