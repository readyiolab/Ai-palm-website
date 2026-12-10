import { describe, expect, it } from "vitest";
import {
  birthNumber,
  chaldeanValues,
  compatibilityScore,
  lifePathNumber,
  nameNumber,
  reduceNumber,
} from "./numerology";

describe("chaldean numerology", () => {
  it("maps letters to values 1 to 8 and never 9", () => {
    expect(chaldeanValues.A).toBe(1);
    expect(chaldeanValues.F).toBe(8);
    expect(chaldeanValues.O).toBe(7);
    expect(Object.values(chaldeanValues)).not.toContain(9);
    expect(Object.keys(chaldeanValues)).toHaveLength(26);
  });

  it("reduces numbers while keeping master numbers", () => {
    expect(reduceNumber(28)).toBe(1);
    expect(reduceNumber(29)).toBe(11);
    expect(reduceNumber(22)).toBe(22);
    expect(reduceNumber(9)).toBe(9);
  });

  it("calculates the name number ignoring spaces and punctuation", () => {
    expect(nameNumber("Maya Lin")).toEqual({ compound: 16, reduced: 7 });
    expect(nameNumber("maya-lin")).toEqual({ compound: 16, reduced: 7 });
  });

  it("calculates birth and life path numbers from an ISO date", () => {
    expect(birthNumber("1993-10-14")).toBe(5);
    expect(lifePathNumber("1993-10-14")).toBe(1);
    expect(lifePathNumber("not-a-date")).toBeNull();
  });

  it("scores matching numbers highest", () => {
    expect(compatibilityScore(7, 7)).toBe(92);
    expect(compatibilityScore(1, 5)).toBe(84);
    expect(compatibilityScore(1, 2)).toBeLessThan(84);
  });
});
