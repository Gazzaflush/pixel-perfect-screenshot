import { useRef, useState } from "react";

import {
  PGSI_MAX_SCORE,
  PGSI_OPTIONS,
  PGSI_QUESTIONS,
  pgsiMissing,
  pgsiResult,
  type PgsiCategory,
} from "@/lib/pgsi";
import { STODLINJEN } from "@/lib/site";

import { Review } from "./Article";
import { Ext, SiteLink, btnPrimary, btnSecondary } from "./SiteLink";

// Integritet: svar och resultat finns bara i komponentens minne (useState) och försvinner
// när sidan lämnas eller laddas om. Ingen <form> används, så svaren kan aldrig hamna i
// adressfältet. Lägg inte till lagring, analys-händelser eller nätverksanrop här.

/** Resultattexter – förslag som ska sakgranskas före publicering. */
export const PGSI_RESULT_TEXT: Record<PgsiCategory, { label: string; range: string; text: string }> = {
  inga: {
    label: "Inga spelproblem",
    range: "0 poäng",
    text: "Dina svar tyder inte på några problem med spel om pengar under de senaste tolv månaderna. Känner du dig ändå orolig över ditt eget eller någon annans spelande är du välkommen att söka stöd.",
  },
  viss: {
    label: "Viss risk för spelproblem",
    range: "1–2 poäng",
    text: "Dina svar tyder på att spelandet ibland har fått negativa följder. Det kan vara ett bra tillfälle att se över dina spelvanor, till exempel genom att sätta gränser för tid och pengar och lägga märke till om något förändras.",
  },
  forhojd: {
    label: "Förhöjd risk för spelproblem",
    range: "3–7 poäng",
    text: "Dina svar tyder på att spelandet påverkar dig på flera sätt. Många i den här situationen har hjälp av att prata med någon och av att begränsa tillgången till spel. Stödlinjen kan ge råd och visa vägen vidare.",
  },
  spelproblem: {
    label: "Spelproblem",
    range: "8–27 poäng",
    text: "Dina svar tyder på att spelandet har fått tydliga negativa följder för dig. Du behöver inte reda ut det på egen hand. Kontakta Stödlinjen eller vården – det finns stöd och behandling som hjälper.",
  },
};

type Stage = "start" | "ej-spelat" | "fragor" | "resultat";

const emptyAnswers = (): (number | null)[] => PGSI_QUESTIONS.map(() => null);

function HelpLinks() {
  return (
    <div className="mt-5 rounded-lg border border-border bg-background p-4">
      <h3 className="text-lg">Vägar till hjälp – oavsett resultat</h3>
      <ul className="rich mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
        <li>
          Stödlinjen, kostnadsfritt och anonymt: <a href={STODLINJEN.tel}>{STODLINJEN.phone}</a> eller{" "}
          <Ext href={STODLINJEN.url}>chatta på stodlinjen.se</Ext>
        </li>
        <li>
          <SiteLink to="/sluta-spela">Första stegen för att sluta spela</SiteLink>
        </li>
        <li>
          <SiteLink to="/spelberoende/behandling">Behandling och stöd vid spelberoende</SiteLink>
        </li>
        <li>
          <SiteLink to="/anhorig">Stöd för dig som är anhörig</SiteLink>
        </li>
      </ul>
    </div>
  );
}

export function PgsiTest() {
  const [stage, setStage] = useState<Stage>("start");
  const [answers, setAnswers] = useState<(number | null)[]>(emptyAnswers);
  const [showMissing, setShowMissing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const missing = pgsiMissing(answers);
  const answered = PGSI_QUESTIONS.length - missing.length;
  const result = pgsiResult(answers);

  const go = (next: Stage) => {
    setStage(next);
    // Flytta fokus till panelen så att skärmläsare och tangentbord följer med.
    requestAnimationFrame(() => panelRef.current?.focus());
  };

  const restart = () => {
    setAnswers(emptyAnswers());
    setShowMissing(false);
    go("start");
  };

  const submit = () => {
    if (missing.length > 0) {
      setShowMissing(true);
      const first = missing[0];
      if (first !== undefined) document.getElementById(`pgsi-${first}-0`)?.focus();
      return;
    }
    setShowMissing(false);
    go("resultat");
  };

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      data-testid="pgsi"
      className="rounded-xl border border-border bg-card p-5 outline-hidden sm:p-6"
    >
      {stage === "start" ? (
        <div>
          <h2 className="text-2xl">Innan du börjar</h2>
          <p className="mt-3 text-muted-foreground">
            Testet handlar om spel om pengar, till exempel nätkasino, sportspel, poker, bingo, lotter
            eller spelautomater.
          </p>
          <p className="mt-4 text-lg font-semibold">
            Har du spelat om pengar någon gång under de senaste 12 månaderna?
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" className={btnPrimary} onClick={() => go("fragor")}>
              Ja, jag har spelat
            </button>
            <button type="button" className={btnSecondary} onClick={() => go("ej-spelat")}>
              Nej, jag har inte spelat
            </button>
          </div>
        </div>
      ) : null}

      {stage === "ej-spelat" ? (
        <div>
          <h2 className="text-2xl">Testet gäller den som har spelat det senaste året</h2>
          <p className="mt-3 text-muted-foreground">
            Frågorna handlar om spelande under de senaste tolv månaderna. Eftersom du inte har spelat
            om pengar under den perioden går det inte att räkna fram något resultat, och du får därför
            ingen poäng.
          </p>
          <p className="mt-3 text-muted-foreground">
            Du kan ändå ha nytta av stöd – till exempel om du har slutat spela och vill hålla i det,
            om du känner spelsug eller om du är orolig för någon annan.
          </p>
          <HelpLinks />
          <button type="button" className={`${btnSecondary} mt-5`} onClick={restart}>
            Tillbaka till början
          </button>
        </div>
      ) : null}

      {stage === "fragor" ? (
        <div>
          <h2 className="text-2xl">Tänk på ditt spelande de senaste 12 månaderna</h2>
          <p className="mt-2 text-muted-foreground">
            Välj det alternativ som stämmer bäst för varje fråga. Alla nio frågor behöver ett svar.
          </p>

          <div className="mt-6 space-y-6">
            {PGSI_QUESTIONS.map((question, qIndex) => {
              const isMissing = showMissing && missing.includes(qIndex);
              return (
                <fieldset
                  key={question}
                  className={`rounded-lg border p-4 ${isMissing ? "border-review" : "border-border"}`}
                >
                  <legend className="px-1 text-base font-semibold">
                    {qIndex + 1}. {question}
                  </legend>
                  {isMissing ? (
                    <p className="mb-2 text-sm font-semibold text-review">Välj ett svar på den här frågan.</p>
                  ) : null}
                  <div className="mt-2 grid gap-2 sm:grid-cols-4">
                    {PGSI_OPTIONS.map((option, oIndex) => {
                      const id = `pgsi-${qIndex}-${oIndex}`;
                      const checked = answers[qIndex] === option.score;
                      return (
                        <label
                          key={option.label}
                          htmlFor={id}
                          className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 ${
                            checked ? "border-brand-soft bg-accent" : "border-border bg-background"
                          }`}
                        >
                          <input
                            id={id}
                            type="radio"
                            name={`pgsi-${qIndex}`}
                            autoComplete="off"
                            className="size-5 accent-(--brand-soft)"
                            checked={checked}
                            onChange={() =>
                              setAnswers((prev) => prev.map((v, i) => (i === qIndex ? option.score : v)))
                            }
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            {answered} av {PGSI_QUESTIONS.length} frågor besvarade
          </p>
          {showMissing && missing.length > 0 ? (
            <p role="alert" className="mt-2 font-semibold text-review">
              Svara på alla nio frågor för att se ditt resultat. Kvar att besvara: fråga{" "}
              {missing.map((i) => i + 1).join(", ")}.
            </p>
          ) : null}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" className={btnPrimary} onClick={submit}>
              Visa mitt resultat
            </button>
            <button type="button" className={btnSecondary} onClick={restart}>
              Börja om
            </button>
          </div>
        </div>
      ) : null}

      {stage === "resultat" && result ? (
        <div>
          <h2 className="text-2xl">Ditt resultat</h2>
          <p className="mt-3 text-muted-foreground">
            Din poäng: <strong className="text-foreground">{result.score} av {PGSI_MAX_SCORE}</strong>
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-soft" data-testid="pgsi-kategori">
            {PGSI_RESULT_TEXT[result.category].label}{" "}
            <span className="text-base font-normal text-muted-foreground">
              ({PGSI_RESULT_TEXT[result.category].range})
            </span>
          </p>
          <p className="mt-3">{PGSI_RESULT_TEXT[result.category].text}</p>
          <p className="mt-3 text-muted-foreground">
            Resultatet är en självskattning som ger en indikation. Det är ingen diagnos, och bara
            vården kan göra en bedömning av spelberoende.
          </p>
          <div className="mt-4">
            <Review>Resultattexten ovan är ett förslag och ska sakgranskas.</Review>
          </div>
          <HelpLinks />
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button type="button" className={btnPrimary} onClick={() => go("fragor")}>
              Ändra mina svar
            </button>
            <button type="button" className={btnSecondary} onClick={restart}>
              Börja om
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
