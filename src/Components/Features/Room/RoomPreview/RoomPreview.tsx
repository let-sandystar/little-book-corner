import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import RoomScene from "@/Components/Features/Room/RoomScene/RoomScene";
import { ShopItem } from "@/data/shopItems";
import styles from "./RoomPreview.module.css";

interface IRoomPreviewProps {
  placedItems: ShopItem[];
  onOpenRoom?: () => void;
}

const RoomPreview = ({ placedItems, onOpenRoom }: IRoomPreviewProps) => {
  return (
    <Card className={styles.RoomPreview}>
      <h2>Your room</h2>
      <div className={styles.Frame}>
        <RoomScene placedItems={placedItems} />
      </div>
      <p className={styles.Count}>
        {placedItems.length} {placedItems.length === 1 ? "item" : "items"}{" "}
        placed
      </p>
      {onOpenRoom && (
        <Button label="Manage room" buttonType="secondary" onClick={onOpenRoom} />
      )}
    </Card>
  );
};

export default RoomPreview;
