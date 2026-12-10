import Card from "@/Components/Blocks/Card/Card";
import Button from "@/Components/Elements/Button/Button";
import styles from "./RoomPreview.module.css";

interface IRoomPreviewProps {
  onOpenRoom?: () => void;
}

const RoomPreview = ({ onOpenRoom }: IRoomPreviewProps) => {
  return (
    <Card>
      <img
        src={"/inventory/default_room.png"}
        alt="Your reading room"
        className={styles.Img}
      />
      {onOpenRoom && (
        <div className="button-group">
          <Button label="Go to my room" onClick={onOpenRoom} />
        </div>
      )}
    </Card>
  );
};

export default RoomPreview;
