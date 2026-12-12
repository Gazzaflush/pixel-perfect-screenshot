import { describe, expect, it } from "vitest";

import {
  PGSI_OPTIONS,
  PGSI_QUESTIONS,
  pgsiCategory,
  pgsiMissing,
  pgsiResult,
  pgsiScore,
} from "@/lib/pgsi";

const nine = (value: number) => Array.from({ length: 9 }, () => value);

describe("PGSI", () => {
  it("har nio frågor och de fyra svarsalternativen med poäng 0–3", () => {
    expect(PGSI_QUESTIONS).toHaveLength(9);
    expect(PGSI_OPTIONS.map((o) => [o.label, o.score])).toEqual([
      ["Aldrig", 0],
      ["Ibland", 1],
      ["Ofta", 2],
      ["Nästan alltid", 3],
    ]);
  });

  it("summerar svaren", () => {
    expect(pgsiScore(nine(0))).toBe(0);
    expect(pgsiScore(nine(3))).toBe(27);
    expect(pgsiScore([0, 1, 2, 3, 0, 1, 2, 3, 0])).toBe(12);
  });

  it("följer intervallgränserna 0, 1–2, 3–7 och 8–27", () => {
    expect(pgsiCategory(0)).toBe("inga");
    expect(pgsiCategory(1)).toBe("viss");
    expect(pgsiCategory(2)).toBe("viss");
    expect(pgsiCategory(3)).toBe("forhojd");
    expect(pgsiCategory(7)).toBe("forhojd");
    expect(pgsiCategory(8)).toBe("spelproblem");
    expect(pgsiCategory(27)).toBe("spelproblem");
  });

  it("avvisar poäng utanför 0–27", () => {
    expect(() => pgsiCategory(-1)).toThrow(RangeError);
    expect(() => pgsiCategory(28)).toThrow(RangeError);
    expect(() => pgsiCategory(2.5)).toThrow(RangeError);
  });

  it("ger inget resultat förrän alla nio frågor är besvarade", () => {
    expect(pgsiResult(Array.from({ length: 9 }, () => null))).toBeNull();
    expect(pgsiResult([3, 3, 3, 3, 3, 3, 3, 3, null])).toBeNull();
    expect(pgsiResult([3, 3, 3, 3, 3, 3, 3, 3])).toBeNull();
    expect(pgsiResult([0, 0, 0, 0, 4, 0, 0, 0, 0])).toBeNull();
    expect(pgsiMissing([0, null, 0, 0, 0, 0, 0, 0, null])).toEqual([1, 8]);
  });

  it("ger poäng och kategori när allt är besvarat", () => {
    expect(pgsiResult([1, 1, 1, 0, 0, 0, 0, 0, 0])).toEqual({ score: 3, category: "forhojd" });
    expect(pgsiResult([3, 3, 2, 0, 0, 0, 0, 0, 0])).toEqual({ score: 8, category: "spelproblem" });
  });
});
