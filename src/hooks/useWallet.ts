"use client";

import useLocalStorage from "@/hooks/useLocalStorage";
import { ShopItem, shopItems } from "@/data/shopItems";
import { FinishedBook } from "@/types/Book.types";

export default function useWallet(finishedBooks: FinishedBook[]) {
  const [ownedItemIds, setOwnedItemIds] = useLocalStorage<string[]>(
    "ownedItems",
    [],
  );

  const earned = finishedBooks.reduce((sum, book) => sum + book.points, 0);

  const spent = shopItems
    .filter((item) => ownedItemIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);

  const balance = earned - spent;

  const isOwned = (item: ShopItem) => ownedItemIds.includes(item.id);

  const canAfford = (item: ShopItem) => balance >= item.price;

  const buyItem = (item: ShopItem) => {
    if (isOwned(item) || !canAfford(item)) {
      return false;
    }

    setOwnedItemIds([...ownedItemIds, item.id]);
    return true;
  };

  return { balance, earned, spent, ownedItemIds, isOwned, canAfford, buyItem };
}
