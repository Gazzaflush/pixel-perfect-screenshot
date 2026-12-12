// PGSI (Problem Gambling Severity Index), Folkhälsomyndighetens svenska version.
// Ren logik utan lagring: inget här läser eller skriver till server, webbläsarlagring eller URL.

export const PGSI_PERIOD = "de senaste 12 månaderna";

/** De nio frågorna i officiell ordning och ordalydelse (Folkhälsomyndigheten, faktablad 26144). */
export const PGSI_QUESTIONS = [
  "Har du spelat för mer än du verkligen haft råd att förlora?",
  "Har du behövt spela med större summor för att få samma känsla av spänning?",
  "Har det hänt att du återvänt någon annan dag för att vinna tillbaka det du förlorat?",
  "Har du lånat pengar eller sålt något för att ha pengar att spela för?",
  "Har du känt att du kanske har problem med ditt spelande?",
  "Har spelandet orsakat dig några problem med din hälsa, inräknat stress eller ångest?",
  "Har någon kritiserat ditt spelande eller sagt att du har problem med spelandet, oavsett om du tyckt det varit sant eller inte?",
  "Har ditt spelande orsakat några ekonomiska problem för dig eller ditt hushåll?",
  "Har du känt skuld över hur du spelar, eller vad som händer när du spelar?",
] as const;

export const PGSI_OPTIONS = [
  { label: "Aldrig", score: 0 },
  { label: "Ibland", score: 1 },
  { label: "Ofta", score: 2 },
  { label: "Nästan alltid", score: 3 },
] as const;

export const PGSI_MAX_SCORE = PGSI_QUESTIONS.length * 3;

export type PgsiAnswers = readonly (number | null)[];
export type PgsiCategory = "inga" | "viss" | "forhojd" | "spelproblem";

const isValidAnswer = (value: number | null | undefined): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 3;

/** Index (0–8) för frågor som saknar giltigt svar. */
export function pgsiMissing(answers: PgsiAnswers): number[] {
  return PGSI_QUESTIONS.map((_, index) => index).filter((index) => !isValidAnswer(answers[index]));
}

/** Summapoäng 0–27, eller null om inte alla nio frågor har ett giltigt svar. */
export function pgsiScore(answers: PgsiAnswers): number | null {
  if (answers.length !== PGSI_QUESTIONS.length || pgsiMissing(answers).length > 0) return null;
  return answers.reduce<number>((sum, value) => sum + (value ?? 0), 0);
}

/** Intervall: 0, 1–2, 3–7 och 8–27. */
export function pgsiCategory(score: number): PgsiCategory {
  if (!Number.isInteger(score) || score < 0 || score > PGSI_MAX_SCORE) {
    throw new RangeError(`Ogiltig PGSI-poäng: ${score}`);
  }
  if (score === 0) return "inga";
  if (score <= 2) return "viss";
  if (score <= 7) return "forhojd";
  return "spelproblem";
}

export function pgsiResult(answers: PgsiAnswers): { score: number; category: PgsiCategory } | null {
  const score = pgsiScore(answers);
  return score === null ? null : { score, category: pgsiCategory(score) };
}
