import { describe, expect, it } from "vitest";
import { dailyPensamiento, newestPensamientos, PENSAMIENTOS } from "@/content/pensamientos";
import { findPaper } from "@/content/papers";

describe("Pensamientos", () => {
  it("holds 276 unique lines from David's collection, keeping existing numbers stable", () => {
    expect(PENSAMIENTOS).toHaveLength(276);
    expect(PENSAMIENTOS[0]?.text).toBe("Intelligence should always be respected, no matter what form it comes in.");
    expect(PENSAMIENTOS[157]?.no).toBe("158");
    expect(PENSAMIENTOS[157]?.text).toBe("Not to be wise. To be made wise.");
  });

  it("points lines taken from a paper at that paper", () => {
    const line = PENSAMIENTOS.find((p) => p.text === "The genius is his. The century isn’t.");
    expect(line?.paperSlug).toBe("at-home-in-the-cosmos");
    if (!line?.paperSlug) throw new Error("Missing source paper");
    expect(findPaper(line.paperSlug)).toBeDefined();
  });

  it("keeps the full-collection choice identical throughout an odd UTC day", () => {
    expect(dailyPensamiento(new Date("2026-11-24T00:00:00Z"))?.no).toBe("016");
    expect(dailyPensamiento(new Date("2026-11-24T23:59:59Z"))?.no).toBe("016");
  });

  it("selects from the twelve newest thoughts on even UTC days", () => {
    expect(dailyPensamiento(new Date("2026-11-25T00:00:00Z"))?.no).toBe("265");
    expect(dailyPensamiento(new Date("2026-11-25T23:59:59Z"))?.no).toBe("265");
  });

  it("handles leap years and the new year", () => {
    expect(dailyPensamiento(new Date("2028-12-31T12:00:00Z"))?.no).toBe("148");
    expect(dailyPensamiento(new Date("2029-01-01T00:00:00Z"))?.no).toBe("265");
    expect(dailyPensamiento(new Date("2026-10-22"), [])).toBeUndefined();
  });

  it("orders newest first and keeps accession order for equal dates", () => {
    expect(newestPensamientos().slice(0, 3).map((line) => line.no)).toEqual(["276", "275", "274"]);
    const line = PENSAMIENTOS[0];
    if (!line) throw new Error("Missing thought");
    expect(newestPensamientos([...PENSAMIENTOS, { ...line, no: "159", added: "2026-12-31" }])[0]?.no).toBe("159");
  });
});
