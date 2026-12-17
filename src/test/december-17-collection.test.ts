import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { MINI_ESSAYS } from "@/content/mini-essays";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { findPaper, PAPERS } from "@/content/papers";

describe("David's December 17 additions", () => {
  it("adds file Nos. 135–159 as RR 137–161", () => {
    const added = library.filter((e) => Number(e.no) >= 137 && Number(e.no) <= 161);
    expect(added.map((e) => e.no)).toEqual(Array.from({ length: 25 }, (_, i) => String(137 + i)));
    expect(added[0]?.slug).toBe("reductio-ad-absurdum");
    expect(added.at(-1)?.slug).toBe("its-the-scale-stupid");
    expect(library.find((e) => e.slug === "leviathan-hes-back")?.body).toContain("/leviathan.html");
  });

  it("adds Papers 40–47 with full texts and valid short versions", () => {
    const added = PAPERS.filter((p) => Number(p.no) >= 40 && Number(p.no) <= 47);
    expect(added.map((p) => p.no)).toEqual(["040", "041", "042", "043", "044", "045", "046", "047"]);
    const fullTexts = texts as Record<string, string>;
    for (const paper of added) {
      expect(fullTexts[paper.slug]).toMatch(/^## Abstract/);
      for (const slug of paper.essaySlugs ?? []) expect(library.some((e) => e.slug === slug)).toBe(true);
    }
  });

  it("revises Paper 39 to three avenues and one warning, with its new short version", () => {
    const text = (texts as Record<string, string>)["negotiated-order"];
    expect(text).toContain("three avenues of investigation");
    expect(text).toContain("and one warning");
    expect(text).not.toContain("four avenues of investigation");
    expect(findPaper("negotiated-order")?.essaySlugs).toEqual(["from-eden-to-palomar"]);
  });

  it("adds 28 Brain Quarks with valid sources", () => {
    const added = PENSAMIENTOS.filter((p) => p.added === "2026-12-17" && Number(p.no) <= 276);
    expect(added.map((p) => p.no)).toEqual(Array.from({ length: 28 }, (_, i) => String(249 + i)));
    for (const line of added) {
      if (line.essaySlug) expect(library.some((e) => e.slug === line.essaySlug)).toBe(true);
    }
  });

  it("adds David's first Mini Essay with its supplied date", () => {
    expect(MINI_ESSAYS.length).toBeGreaterThanOrEqual(1);
    expect(MINI_ESSAYS[0]?.title).toBe("Lifestyle Choices on Old Earth");
    expect(MINI_ESSAYS[0]?.dateLabel).toBe("December 12, 2026");
    expect(MINI_ESSAYS[0]?.body).toContain("Luckily for us, Options #1 were generally preferred!");
  });
});
