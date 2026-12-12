"use client";

import useLocalStorage from "@/hooks/useLocalStorage";
import { LAYER_CATEGORIES, ShopItem, shopItems } from "@/data/shopItems";

const getSlot = (item: ShopItem) =>
  item.slot ??
  (LAYER_CATEGORIES.includes(item.category) ? item.category : undefined);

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

    const slot = getSlot(item);
    const keptIds = slot
      ? placedItemIds.filter((id) => {
          const placedItem = shopItems.find((shopItem) => shopItem.id === id);
          return !placedItem || getSlot(placedItem) !== slot;
        })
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
