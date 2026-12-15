import { describe, expect, it } from "vitest";
import { getBookGenre, mapGoogleCategory } from "@/data/genres";

describe("mapGoogleCategory", () => {
  it.each([
    [["Fiction / Fantasy / Epic"], "Fantasy"],
    [["Juvenile Fiction"], "Young Adult"],
    [["Detective and mystery stories"], "Mystery & Crime"],
    [["Biography & Autobiography"], "Biography & Memoir"],
    [["Fiction"], "General Fiction"],
  ])("maps %j to %s", (categories, expected) => {
    expect(mapGoogleCategory(categories)).toBe(expected);
  });

  it("treats categories without fiction keywords as non-fiction", () => {
    expect(mapGoogleCategory(["History"])).toBe("Non-fiction");
    expect(mapGoogleCategory(["Science"])).toBe("Non-fiction");
  });

  it("returns Other when Google gives no categories", () => {
    expect(mapGoogleCategory([])).toBe("Other");
    expect(mapGoogleCategory(undefined)).toBe("Other");
  });
});

describe("getBookGenre", () => {
  it("keeps a genre that is already in our list", () => {
    expect(getBookGenre(["Romance"])).toBe("Romance");
  });

  it("maps old free-text genres saved before the genre list existed", () => {
    expect(getBookGenre(["epic fantasy"])).toBe("Fantasy");
  });
});
