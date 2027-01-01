import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { findPaper, PAPERS } from "@/content/papers";

describe("No. 170 One Rule for Everything, Paper 52, Brain Quarks 311–320", () => {
  it("adds file No. 170 as RR 172", () => {
    const added = library.filter((e) => Number(e.no) >= 172);
    expect(added.map((e) => e.slug)).toEqual(["one-rule-for-everything"]);
    expect(added[0]?.dek).toBe("Nothing is special. Everything is ordinary.");
  });

  it("adds Paper 52 with its full text and companion essay", () => {
    const added = PAPERS.filter((p) => Number(p.no) >= 52);
    expect(added.map((p) => p.no)).toEqual(["052"]);
    expect((texts as Record<string, string>)["one-law-beneath-all-others"]).toMatch(/^## Abstract/);
    expect(findPaper("one-law-beneath-all-others")?.essaySlugs).toEqual(["one-rule-for-everything"]);
  });

  it("adds Brain Quarks 311–320 linked only to essays that exist", () => {
    const added = PENSAMIENTOS.filter((p) => Number(p.no) >= 311 && Number(p.no) <= 320);
    expect(added).toHaveLength(10);
    for (const line of added) if (line.essaySlug) expect(library.some((e) => e.slug === line.essaySlug)).toBe(true);
  });
});
