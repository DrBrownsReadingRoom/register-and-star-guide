import { describe, expect, it } from "vitest";
import library from "@/content/library/essays.json";
import texts from "@/content/library/papers.json";
import { PENSAMIENTOS } from "@/content/pensamientos";
import { MONOGRAPH } from "@/content/monograph";

describe("David's December 2 additions", () => {
  it("adds file Nos. 126–129 as RR 128–131", () => {
    expect(library.filter((e) => Number(e.no) >= 128 && Number(e.no) <= 131).map((e) => e.slug)).toEqual([
      "heres-what-we-failed-to-say", "quo-vadis-america", "science-maximus", "a-winter-solstice-elegy",
    ]);
  });

  it("has the full monograph text", () => {
    expect((texts as Record<string, string>)[MONOGRAPH.slug]?.split(/\s+/).length).toBeGreaterThan(15000);
  });

  it("adds four Brain Quarks, the first from its essay", () => {
    const added = PENSAMIENTOS.filter((p) => p.added === "2026-12-02");
    expect(added.map((p) => p.no)).toEqual(["243", "244", "245", "246"]);
    expect(added[0]?.essaySlug).toBe("heres-what-we-failed-to-say");
  });
});
