"use client";

import useLocalStorage from "@/hooks/useLocalStorage";
import { LAYER_CATEGORIES, ShopItem, shopItems } from "@/data/shopItems";

export default function useRoom() {
  const [placedItemIds, setPlacedItemIds] = useLocalStorage<string[]>(
    "placedItems",
    [],
  );

  const isPlaced = (item: ShopItem) => placedItemIds.includes(item.id);

  const placeItem = (item: ShopItem) => {
    if (isPlaced(item)) {
      return;
    }

    // A room can only have one wallpaper, floor, window and curtain,
    // so placing one removes the other items in the same layer category
    const isLayer = LAYER_CATEGORIES.includes(item.category);
    const keptIds = isLayer
      ? placedItemIds.filter(
          (id) =>
            shopItems.find((shopItem) => shopItem.id === id)?.category !==
            item.category,
        )
      : placedItemIds;

    setPlacedItemIds([...keptIds, item.id]);
  };

  const removeItem = (item: ShopItem) => {
    setPlacedItemIds(placedItemIds.filter((id) => id !== item.id));
  };

  const togglePlaced = (item: ShopItem) => {
    if (isPlaced(item)) {
      removeItem(item);
    } else {
      placeItem(item);
    }
  };

  const placedItems = shopItems.filter((item) => isPlaced(item));

  return { placedItems, isPlaced, placeItem, removeItem, togglePlaced };
}
