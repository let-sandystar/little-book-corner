import Offcanvas from "@/Components/Blocks/Offcanvas/Offcanvas";
import Currency from "@/Components/Elements/Currency/Currency";
import ShopItemCard from "@/Components/Features/Room/ShopItemCard/ShopItemCard";
import { ShopCategory, ShopItem, shopItems } from "@/data/shopItems";
import styles from "./ShopPanel.module.css";

interface IShopPanelProps {
  show: boolean;
  onClose: () => void;
  balance: number;
  isOwned: (item: ShopItem) => boolean;
  canAfford: (item: ShopItem) => boolean;
  onBuy: (item: ShopItem) => void;
  isPlaced: (item: ShopItem) => boolean;
  onTogglePlaced: (item: ShopItem) => void;
}

const categoryLabels: Record<ShopCategory, string> = {
  wallpaper: "Wallpapers",
  floor: "Floors",
  window: "Windows",
  curtains: "Curtains",
  furniture: "Furniture",
  decorations: "Decorations",
};

const ShopPanel = ({
  show,
  onClose,
  balance,
  isOwned,
  canAfford,
  onBuy,
  isPlaced,
  onTogglePlaced,
}: IShopPanelProps) => {
  const categories = Object.keys(categoryLabels) as ShopCategory[];

  return (
    <Offcanvas show={show} closeCallback={onClose} title="Furniture shop">
      <p className={styles.Balance}>
        You have <Currency amount={balance} />
      </p>
      {categories.map((category) => (
        <section key={category} className={styles.Category}>
          <h3>{categoryLabels[category]}</h3>
          <div className={styles.Grid}>
            {shopItems
              .filter((item) => item.category === category)
              .map((item) => (
                <ShopItemCard
                  key={item.id}
                  item={item}
                  owned={isOwned(item)}
                  canAfford={canAfford(item)}
                  onBuy={onBuy}
                  placed={isPlaced(item)}
                  onTogglePlaced={onTogglePlaced}
                />
              ))}
          </div>
        </section>
      ))}
    </Offcanvas>
  );
};

export default ShopPanel;
