import Card from "@/Components/Blocks/Card/Card";
import styles from "./RoomPreview.module.css";

const RoomPreview = () => {
  return (
    <Card>
      <img
        src={"/inventory/default_room.png"}
        alt="Your reading room"
        className={styles.Img}
      />
    </Card>
  );
};

export default RoomPreview;
