import { describe, expect, it } from "vitest";
import { BOOKS } from "@/content/books";
import { ESSAYS } from "@/content/essays";
import { canPurchaseBook, populatedShelves } from "@/lib/site-presentation";

describe("publication and shelf availability", () => {
  it("offers only the released book for purchase, with a real Amazon link", () => {
    expect(BOOKS.map(canPurchaseBook)).toEqual([true, false, false, false]);
    expect(BOOKS[0]?.amazonUrl).toBe("https://www.amazon.com/dp/B0HX35XCCT");
  });

  it("hides any homepage shelf with zero essays", () => {
    expect(populatedShelves([])).toEqual([]);
    expect(populatedShelves(ESSAYS).map((shelf) => shelf.slug)).toEqual(["reflections"]);
    const essay = ESSAYS[0];
    if (!essay) throw new Error("Expected an essay");
    expect(populatedShelves([{ ...essay, shelf: "science" }]).map((shelf) => shelf.slug)).toEqual(["science"]);
  });
});