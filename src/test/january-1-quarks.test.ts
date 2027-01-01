import { describe, expect, it } from "vitest";
import { PENSAMIENTOS } from "@/content/pensamientos";

describe("January 1 catch-up: Brain Quarks 321–377", () => {
  it("adds 57 quarks numbered 321 to 377 in order", () => {
    const added = PENSAMIENTOS.filter((p) => Number(p.no) >= 321);
    expect(added).toHaveLength(57);
    expect(added.map((p) => Number(p.no))).toEqual(Array.from({ length: 57 }, (_, i) => 321 + i));
  });

  it("ends with the Holy Grails quark", () => {
    expect(PENSAMIENTOS.at(-1)?.text).toBe("Holy Grails must first exist for you to search for them.");
  });

  it("keeps every quark number unique", () => {
    expect(new Set(PENSAMIENTOS.map((p) => p.no)).size).toBe(PENSAMIENTOS.length);
  });
});
