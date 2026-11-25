import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { findPaper, papersForEssay } from "@/content/papers";
import { PENSAMIENTOS } from "@/content/pensamientos";

describe("David's November 25 collection", () => {
  it("adds Nos. 123–124 as RR 125–126", () => {
    expect(library.find((e) => e.slug === "heres-how-it-might-work")?.no).toBe("125");
    expect(library.find((e) => e.slug === "death-certificates-for-the-darks")?.no).toBe("126");
  });

  it("adds Paper 35 with its full text, backing both new essays", () => {
    expect(findPaper("the-three-faces-of-matter")?.no).toBe("035");
    expect((texts as Record<string, string>)["the-three-faces-of-matter"]?.length ?? 0).toBeGreaterThan(10000);
    expect(papersForEssay("death-certificates-for-the-darks").map((p) => p.no)).toEqual(["035"]);
  });

  it("appends four Brain Quarks as P · 230–233", () => {
    expect(PENSAMIENTOS.filter((p) => p.added === "2026-11-25").map((p) => p.no)).toEqual(["230", "231", "232", "233"]);
  });
});
