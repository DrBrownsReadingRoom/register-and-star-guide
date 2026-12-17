import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { findPaper } from "@/content/papers";

describe("David's December 10 additions", () => {
  it("adds file Nos. 130–134 as RR 132–136", () => {
    expect(library.filter((e) => Number(e.no) >= 132 && Number(e.no) <= 136).map((e) => e.no)).toEqual(["132", "133", "134", "135", "136"]);
  });

  it("adds Papers 37–39 with their full texts", () => {
    for (const slug of ["the-weight-of-information", "the-difference-between-is-and-isnt", "negotiated-order"]) {
      expect(findPaper(slug)).toBeDefined();
      expect((texts as Record<string, string>)[slug]).toMatch(/^## Abstract/);
    }
  });

  it("adds two Brain Quarks", () => {
    expect(PENSAMIENTOS.filter((p) => p.added === "2026-12-10").map((p) => p.no)).toEqual(["247", "248"]);
  });
});
