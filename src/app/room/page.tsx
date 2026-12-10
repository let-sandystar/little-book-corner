"use client";

import { useState } from "react";
import Button from "@/Components/Elements/Button/Button";
import Card from "@/Components/Blocks/Card/Card";
import Currency from "@/Components/Elements/Currency/Currency";
import RoomPreview from "@/Components/Features/Room/RoomPreview/RoomPreview";
import ShopPanel from "@/Components/Features/Room/ShopPanel/ShopPanel";
import useLocalStorage from "@/hooks/useLocalStorage";
import useWallet from "@/hooks/useWallet";
import { FinishedBook } from "@/types/Book.types";

const Room = () => {
  const [showShop, setShowShop] = useState(false);
  const [finishedBooks] = useLocalStorage<FinishedBook[]>("finishedBooks", []);
  const { balance, isOwned, canAfford, buyItem } = useWallet(finishedBooks);

  return (
    <main>
      <h1>My room</h1>
      <Card>
        <Currency amount={balance} size="large" />
      </Card>
      <Button
        label="Open shop"
        buttonType="secondary"
        onClick={() => setShowShop(true)}
      />
      <RoomPreview />
      <ShopPanel
        show={showShop}
        onClose={() => setShowShop(false)}
        balance={balance}
        isOwned={isOwned}
        canAfford={canAfford}
        onBuy={buyItem}
      />
    </main>
  );
};

export default Room;
