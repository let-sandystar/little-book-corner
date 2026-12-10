import Offcanvas from "@/Components/Blocks/Offcanvas/Offcanvas";
import ShopItemCard from "@/Components/Features/Room/ShopItemCard/ShopItemCard";
import { ShopCategory, shopItems } from "@/data/shopItems";
import styles from "./ShopPanel.module.css";

interface IShopPanelProps {
  show: boolean;
  onClose: () => void;
}

const categoryLabels: Record<ShopCategory, string> = {
  wallpaper: "Wallpapers",
  floor: "Floors",
  window: "Windows",
  curtains: "Curtains",
  furniture: "Furniture",
  decorations: "Decorations",
};

const ShopPanel = ({ show, onClose }: IShopPanelProps) => {
  const categories = Object.keys(categoryLabels) as ShopCategory[];

  return (
    <Offcanvas show={show} closeCallback={onClose} title="Furniture shop">
      {categories.map((category) => (
        <section key={category} className={styles.Category}>
          <h3>{categoryLabels[category]}</h3>
          <div className={styles.Grid}>
            {shopItems
              .filter((item) => item.category === category)
              .map((item) => (
                <ShopItemCard key={item.id} item={item} />
              ))}
          </div>
        </section>
      ))}
    </Offcanvas>
  );
};

export default ShopPanel;
