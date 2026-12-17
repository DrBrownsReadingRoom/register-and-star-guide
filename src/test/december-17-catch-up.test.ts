import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { MINI_ESSAYS } from "@/content/mini-essays";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { findPaper, PAPERS } from "@/content/papers";

describe("Catch-up to David's essay No. 167 and Paper 49", () => {
  it("adds file Nos. 160–167 as RR 162–169", () => {
    const added = library.filter((e) => Number(e.no) >= 162 && Number(e.no) <= 169);
    expect(added.map((e) => e.no)).toEqual(Array.from({ length: 8 }, (_, i) => String(162 + i)));
    expect(added[0]?.slug).toBe("the-lowest-common-denominator-of-reality");
    expect(added.at(-1)?.slug).toBe("a-place-too-far");
    expect(added.at(-1)?.body).toContain("Nobody ever needed certainty to feed a horse.");
    for (const essay of added) expect(essay.body.length).toBeGreaterThan(500);
  });

  it("adds Papers 48 and 49 with full texts linked to their companion essays", () => {
    const added = PAPERS.filter((p) => Number(p.no) >= 48 && Number(p.no) <= 49);
    expect(added.map((p) => p.no)).toEqual(["048", "049"]);
    const fullTexts = texts as Record<string, string>;
    for (const paper of added) {
      expect(fullTexts[paper.slug]).toMatch(/^## Abstract/);
      for (const slug of paper.essaySlugs ?? []) expect(library.some((e) => e.slug === slug)).toBe(true);
    }
    expect(findPaper("who-needs-a-big-bang-after-all")?.essaySlugs).toEqual(["one-quark-the-spark"]);
    expect(fullTexts["principles-of-a-practical-natural-philosophy"]).toContain("### Principle 36.");
  });

  it("adds Brain Quarks 277–306 with valid sources", () => {
    const added = PENSAMIENTOS.filter((p) => Number(p.no) >= 277 && Number(p.no) <= 306);
    expect(added.map((p) => p.no)).toEqual(Array.from({ length: 30 }, (_, i) => String(277 + i)));
    for (const line of added) {
      if (line.essaySlug) expect(library.some((e) => e.slug === line.essaySlug)).toBe(true);
    }
  });

  it("adds Mini Essay No. 2", () => {
    expect(MINI_ESSAYS.map((m) => m.title)).toEqual(["Lifestyle Choices on Old Earth", "One Story"]);
  });
});
