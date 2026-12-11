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
    <Card>
      <RoomScene placedItems={placedItems} className={styles.Img} />
      {onOpenRoom && (
        <div className="button-group">
          <Button label="Go to my room" onClick={onOpenRoom} />
        </div>
      )}
    </Card>
  );
};

export default RoomPreview;
