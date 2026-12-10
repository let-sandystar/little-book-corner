"use client";

import { useState } from "react";
import Button from "@/Components/Elements/Button/Button";
import RoomPreview from "@/Components/Features/Room/RoomPreview/RoomPreview";
import ShopPanel from "@/Components/Features/Room/ShopPanel/ShopPanel";

const Room = () => {
  const [showShop, setShowShop] = useState(false);

  return (
    <main>
      <h1>My room</h1>
      <Button
        label="Open shop"
        buttonType="secondary"
        onClick={() => setShowShop(true)}
      />
      <RoomPreview />
      <ShopPanel show={showShop} onClose={() => setShowShop(false)} />
    </main>
  );
};

export default Room;
