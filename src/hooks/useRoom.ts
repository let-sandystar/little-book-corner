"use client";

import useLocalStorage from "@/hooks/useLocalStorage";
import { ShopItem, shopItems } from "@/data/shopItems";
import { placeInSlot } from "@/utils/roomSlots";

export default function useRoom() {
  const [placedItemIds, setPlacedItemIds] = useLocalStorage<string[]>(
    "placedItems",
    [],
  );

  const isPlaced = (item: ShopItem) => placedItemIds.includes(item.id);

  const placeItem = (item: ShopItem) => {
    setPlacedItemIds(placeInSlot(placedItemIds, item));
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
