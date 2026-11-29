import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { PAPERS, papersForEssay } from "@/content/papers";
import { PENSAMIENTOS } from "@/content/pensamientos";

describe("David's November 28 additions", () => {
  it("adds The Final Betrayal? as RR 127, backed by Paper 36", () => {
    expect(library.find((e) => e.slug === "the-final-betrayal")?.no).toBe("127");
    expect(papersForEssay("the-final-betrayal").map((p) => p.no)).toEqual(["036"]);
    expect(PAPERS.find((p) => p.no === "036")?.title).toBe("The Ultimate Placeholder");
    expect((texts as Record<string, string>)["the-ultimate-placeholder"]).toContain("10⁵⁰⁰");
  });
  it("adds nine Brain Quarks as P · 234–242", () => {
    expect(PENSAMIENTOS.filter((p) => p.added === "2026-11-28").map((p) => p.no)).toEqual(
      Array.from({ length: 9 }, (_, i) => String(234 + i)),
    );
  });
});
