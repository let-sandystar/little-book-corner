import { describe, expect, it } from "vitest";
import { shopItems } from "@/data/shopItems";
import { getSlot, placeInSlot } from "@/utils/roomSlots";

const item = (id: string) => {
  const found = shopItems.find((shopItem) => shopItem.id === id);
  if (!found) {
    throw new Error(`No shop item with id ${id}`);
  }
  return found;
};

describe("getSlot", () => {
  it("uses the category as slot for layers like wallpaper", () => {
    expect(getSlot(item("wallpaper_pink"))).toBe("wallpaper");
  });

  it("uses the slot from the shop data", () => {
    expect(getSlot(item("sleeping_cat"))).toBe("pet");
  });

  it("returns undefined for items that can be combined freely", () => {
    expect(getSlot(item("golden_vine"))).toBeUndefined();
  });
});

describe("placeInSlot", () => {
  it("replaces the item in the same slot", () => {
    const placed = placeInSlot(["sleeping_cat"], item("sleeping_dog"));

    expect(placed).toEqual(["sleeping_dog"]);
  });

  it("replaces the old wallpaper but keeps other items", () => {
    const placed = placeInSlot(
      ["wallpaper_blue", "golden_vine"],
      item("wallpaper_pink"),
    );

    expect(placed).toEqual(["golden_vine", "wallpaper_pink"]);
  });

  it("keeps items without a slot next to each other", () => {
    const placed = placeInSlot(["golden_vine"], item("cactus"));

    expect(placed).toEqual(["golden_vine", "cactus"]);
  });

  it("does nothing if the item is already placed", () => {
    const placed = placeInSlot(["sleeping_cat"], item("sleeping_cat"));

    expect(placed).toEqual(["sleeping_cat"]);
  });
});
