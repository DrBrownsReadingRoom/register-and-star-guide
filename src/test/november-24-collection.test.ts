import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { PAPERS, papersForEssay } from "@/content/papers";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { HIGHLIGHTS } from "@/content/highlights";
import { dailyEssay } from "@/lib/daily-reading";
import type { EssayCard } from "@/content/essays";
import type { LibraryEssay } from "@/content/library";

describe("David's November 24 collection", () => {
  it("adds Nos. 116–122 as RR 118–124 without reassigning earlier numbers", () => {
    expect(library.filter((e) => Number(e.no) >= 118 && Number(e.no) <= 124).map((e) => e.no)).toEqual(["118", "119", "120", "121", "122", "123", "124"]);
    expect(library.find((e) => e.slug === "back-to-earth")?.no).toBe("092");
  });

  it("adds Papers 31–34, each with its complete text and valid short versions", () => {
    const added = PAPERS.filter((p) => Number(p.no) >= 31 && Number(p.no) <= 34);
    expect(added.map((p) => p.no)).toEqual(["031", "032", "033", "034"]);
    const fullTexts: Record<string, string> = texts;
    for (const paper of added) {
      expect(fullTexts[paper.slug]?.length ?? 0).toBeGreaterThan(10000);
      for (const essaySlug of paper.essaySlugs ?? []) expect(library.some((e) => e.slug === essaySlug)).toBe(true);
    }
    expect(papersForEssay("postage-stamps-and-the-postal-service").map((p) => p.no)).toEqual(["032"]);
    expect(papersForEssay("leviathan-redux").map((p) => p.no)).toEqual(["033"]);
  });

  it("appends fifteen Brain Quarks with stable numbers and valid sources", () => {
    const added = PENSAMIENTOS.filter((p) => p.added === "2026-11-24");
    expect(added.map((p) => p.no)).toEqual(Array.from({ length: 15 }, (_, i) => String(215 + i)));
    for (const line of added) {
      if (line.essaySlug) expect(library.some((e) => e.slug === line.essaySlug)).toBe(true);
      if (line.paperSlug) expect(PAPERS.some((p) => p.slug === line.paperSlug)).toBe(true);
    }
  });

  it("adds Paper 32 as the foundation highlight with its short version", () => {
    expect(HIGHLIGHTS).toHaveLength(10);
    expect(HIGHLIGHTS[0]?.slug).toBe("the-other-end-of-the-telescope");
    expect(HIGHLIGHTS[0]?.paper).toBe(true);
    expect(HIGHLIGHTS[0]?.essaySlug).toBe("postage-stamps-and-the-postal-service");
  });

  const essays: EssayCard[] = (library as LibraryEssay[]).map(({ body: _body, ...essay }) => ({ ...essay, date: "2026-11-24" }));
  it("walks backwards through numbered essays from November 18, 2026", () => {
    expect(dailyEssay(new Date("2026-11-18T00:00:00Z"), essays)?.no).toBe("127");
    expect(dailyEssay(new Date("2026-11-24T00:00:00Z"), essays)?.no).toBe("121");
    expect(dailyEssay(new Date("2026-11-24T23:59:59Z"), essays)?.no).toBe("121");
    expect(dailyEssay(new Date("2026-11-25T00:00:00Z"), essays)?.no).toBe("120");
  });

  it("wraps daily essays and handles an empty collection", () => {
    expect(dailyEssay(new Date("2026-11-17T00:00:00Z"), essays)?.no).toBe("002");
    expect(dailyEssay(new Date("2026-11-24T00:00:00Z"), [])).toBeUndefined();
  });
});