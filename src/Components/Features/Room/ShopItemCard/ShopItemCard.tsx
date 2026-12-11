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
  placed: boolean;
  onTogglePlaced: (item: ShopItem) => void;
}

const ShopItemCard = ({
  item,
  owned,
  canAfford,
  onBuy,
  placed,
  onTogglePlaced,
}: IShopItemCardProps) => {
  const buyLabel = canAfford ? "Buy" : "Not enough coins";
  const placeLabel = placed ? "Remove from room" : "Place in room";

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
      {owned ? (
        <Button
          label={placeLabel}
          size="xsmall"
          buttonType={placed ? "secondary" : "primary"}
          onClick={() => onTogglePlaced(item)}
          ariaLabel={`${placeLabel}: ${item.name}`}
        />
      ) : (
        <Button
          label={buyLabel}
          size="xsmall"
          buttonType="success"
          disabled={!canAfford}
          onClick={() => onBuy(item)}
          ariaLabel={`Buy ${item.name}`}
        />
      )}
    </Card>
  );
};

export default ShopItemCard;
