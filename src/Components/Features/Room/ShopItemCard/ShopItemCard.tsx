import Card from "@/Components/Blocks/Card/Card";
import { ShopItem } from "@/data/shopItems";
import styles from "./ShopItemCard.module.css";

interface IShopItemCardProps {
  item: ShopItem;
}

const ShopItemCard = ({ item }: IShopItemCardProps) => {
  return (
    <Card className={styles.ShopItemCard}>
      <div className={styles.ImgWrapper}>
        <img
          src={item.imageUrl}
          alt={item.name}
          className={styles.Img}
          loading="lazy"
        />
      </div>
      <h3 className={styles.Title}>{item.name}</h3>
      <p className={styles.Price}>{item.price} gold</p>
    </Card>
  );
};

export default ShopItemCard;
