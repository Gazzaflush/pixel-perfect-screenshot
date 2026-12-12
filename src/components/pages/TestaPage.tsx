import { ArticlePage, Cite, NextSteps, Section, SupportBox } from "@/components/site/Article";
import { PgsiTest } from "@/components/site/PgsiTest";
import { PAGES } from "@/lib/site";

export function TestaPage() {
  return (
    <ArticlePage
      crumbs={[{ label: "Testa dina spelvanor" }]}
      h1={PAGES.test.h1}
      sources={["fohmPgsi", "sosPgsi", "stodlinjen", "s1177"]}
      lead={
        <>
          <p>
            Svara på nio frågor om ditt spelande om pengar under de senaste tolv månaderna. Du får
            direkt en indikation på om spelandet innebär en risk för dig.
            <Cite s="fohmPgsi" />
          </p>
          <p>Det tar några minuter. Du behöver inget konto och inga svar sparas.</p>
        </>
      }
    >
      <PgsiTest />

      <Section title="Så hanteras dina svar">
        <ul>
          <li>Resultatet räknas ut i din egen webbläsare.</li>
          <li>Svar, poäng och resultat sparas inte och skickas inte till oss eller till någon annan.</li>
          <li>När du lämnar eller laddar om sidan är allt borta.</li>
        </ul>
      </Section>

      <Section title="Om testet" kind="fakta">
        <p>
          Testet heter PGSI, Problem Gambling Severity Index. Vi använder Folkhälsomyndighetens
          svenska version med nio frågor och svarsalternativen Aldrig, Ibland, Ofta och Nästan
          alltid.
          <Cite s="fohmPgsi" />
        </p>
        <p>
          Svaren ger 0–3 poäng vardera och summeras till 0–27 poäng: 0 poäng räknas som inga
          spelproblem, 1–2 som viss risk, 3–7 som förhöjd risk och 8–27 som spelproblem.
          <Cite s="sosPgsi" />
        </p>
        <p>
          PGSI togs fram för undersökningar av större grupper. När det används för en enskild person
          bör det kompletteras med annan information.
          <Cite s="sosPgsi" /> Resultatet är därför en självskattning som ger en indikation. Det är
          ingen diagnos.
        </p>
      </Section>

      <SupportBox />

      <NextSteps
        items={[
          { to: "/spelberoende/tecken", title: "Tecken på spelproblem", text: "Så märks det i vardagen." },
          { to: "/sluta-spela", title: "Hur slutar jag spela?", text: "Steg du kan ta i dag." },
          { to: "/spelberoende/behandling", title: "Behandling och stöd", text: "Vart du vänder dig." },
          { to: "/anhorig", title: "För anhöriga", text: "Samtal, gränser och eget stöd." },
        ]}
      />
    </ArticlePage>
  );
}
