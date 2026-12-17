"use client";

import { useState } from "react";
import Button from "@/Components/Elements/Button/Button";
import Card from "@/Components/Blocks/Card/Card";
import Currency from "@/Components/Elements/Currency/Currency";
import RoomScene from "@/Components/Features/Room/RoomScene/RoomScene";
import ShopPanel from "@/Components/Features/Room/ShopPanel/ShopPanel";
import useLocalStorage from "@/hooks/useLocalStorage";
import useWallet from "@/hooks/useWallet";
import useRoom from "@/hooks/useRoom";
import { ShopItem } from "@/data/shopItems";
import { FinishedBook } from "@/types/Book.types";
import styles from "./page.module.css";

const Room = () => {
  const [showShop, setShowShop] = useState(false);
  const [finishedBooks] = useLocalStorage<FinishedBook[]>("finishedBooks", []);
  const { balance, isOwned, canAfford, buyItem } = useWallet(finishedBooks);
  const { placedItems, isPlaced, placeItem, togglePlaced } = useRoom();

  const handleBuy = (item: ShopItem) => {
    if (buyItem(item)) {
      placeItem(item);
    }
  };

  return (
    <main className={styles.Page}>
      <header className={styles.Header}>
        <div>
          <p className={styles.Eyebrow}>Room</p>
          <h1>Your room</h1>
          <p className={styles.Count}>
            {placedItems.length} {placedItems.length === 1 ? "item" : "items"}{" "}
            placed
          </p>
        </div>
        <div className={styles.Actions}>
          <Card className={styles.Wallet}>
            <span className={styles.WalletLabel}>Your coins</span>
            <Currency amount={balance} size="large" />
          </Card>
          <Button
            label="Open shop"
            buttonType="primary"
            size="large"
            onClick={() => setShowShop(true)}
          />
        </div>
      </header>

      <div className={styles.Frame}>
        <RoomScene placedItems={placedItems} />
      </div>

      <ShopPanel
        show={showShop}
        onClose={() => setShowShop(false)}
        balance={balance}
        isOwned={isOwned}
        canAfford={canAfford}
        onBuy={handleBuy}
        isPlaced={isPlaced}
        onTogglePlaced={togglePlaced}
      />
    </main>
  );
};

export default Room;
