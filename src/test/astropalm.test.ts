import { describe, expect, it } from "vitest";
import { offer } from "@/data/astropalm";

describe("AstroPalm offer rules", () => {
  it("prices the Destiny Blueprint at ₹399, reduced from ₹799", () => {
    expect(offer.price).toBe(399);
    expect(offer.compareAtPrice).toBe(799);
  });

  it("includes answers to exactly 10 personal questions", () => {
    expect(offer.personalQuestions).toBe(10);
  });

  it("allows a full refund request within 7 days", () => {
    expect(offer.refundDays).toBe(7);
  });
});
