import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import Currency from "@/Components/Elements/Currency/Currency";
import { ShopItem } from "@/data/shopItems";
import styles from "./ShopItemCard.module.css";

interface IShopItemCardProps {
  item: ShopItem;
  owned: boolean;
  canAfford: boolean;
  onBuy: (item: ShopItem) => void;
}

const ShopItemCard = ({
  item,
  owned,
  canAfford,
  onBuy,
}: IShopItemCardProps) => {
  const buttonLabel = owned ? "Owned" : canAfford ? "Buy" : "Not enough coins";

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
      <Currency amount={item.price} size="small" />
      <Button
        label={buttonLabel}
        size="xsmall"
        buttonType={owned ? "secondary" : "success"}
        disabled={owned || !canAfford}
        onClick={() => onBuy(item)}
        ariaLabel={owned ? `${item.name} owned` : `Buy ${item.name}`}
      />
    </Card>
  );
};

export default ShopItemCard;
