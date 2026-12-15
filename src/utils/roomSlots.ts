import { LAYER_CATEGORIES, ShopItem, shopItems } from "@/data/shopItems";

export const getSlot = (item: ShopItem) =>
  item.slot ??
  (LAYER_CATEGORIES.includes(item.category) ? item.category : undefined);

export const placeInSlot = (placedIds: string[], item: ShopItem): string[] => {
  if (placedIds.includes(item.id)) {
    return placedIds;
  }

  const slot = getSlot(item);
  const keptIds = slot
    ? placedIds.filter((id) => {
        const placedItem = shopItems.find((shopItem) => shopItem.id === id);
        return !placedItem || getSlot(placedItem) !== slot;
      })
    : placedIds;

  return [...keptIds, item.id];
};
