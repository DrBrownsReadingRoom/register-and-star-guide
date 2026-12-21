import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { findPaper, PAPERS } from "@/content/papers";

describe("No. 168 The Birth of Life, No. 169 It Is What It Is!, Papers 50–51", () => {
  it("adds file Nos. 168–169 as RR 170–171", () => {
    const added = library.filter((e) => Number(e.no) >= 170 && Number(e.no) <= 171);
    expect(added.map((e) => e.slug)).toEqual(["the-birth-of-life", "it-is-what-it-is"]);
    expect(added[0]?.dek).toBe("Life is the first step toward Christmas.");
    expect(added[1]?.body.trim().endsWith("It is what it is!")).toBe(true);
  });

  it("adds Papers 50 and 51 with full texts and companion essays", () => {
    const added = PAPERS.filter((p) => Number(p.no) >= 50 && Number(p.no) <= 51);
    expect(added.map((p) => p.no)).toEqual(["050", "051"]);
    const fullTexts = texts as Record<string, string>;
    for (const paper of added) {
      expect(fullTexts[paper.slug]).toMatch(/^## Abstract/);
      for (const slug of paper.essaySlugs ?? []) expect(library.some((e) => e.slug === slug)).toBe(true);
    }
    expect(findPaper("only-when-it-is")?.essaySlugs).toEqual(["it-is-what-it-is"]);
  });

  it("adds Brain Quarks 307–310", () => {
    const added = PENSAMIENTOS.filter((p) => Number(p.no) >= 307 && Number(p.no) <= 310);
    expect(added.map((p) => p.no)).toEqual(["307", "308", "309", "310"]);
    for (const line of added) if (line.essaySlug) expect(library.some((e) => e.slug === line.essaySlug)).toBe(true);
  });
});
