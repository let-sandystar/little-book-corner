import { CSSProperties } from "react";
import { FLOOR_BOTTOM, ShopCategory, ShopItem } from "@/data/shopItems";
import styles from "./RoomScene.module.css";

const ROOM_WIDTH = 960;
const ROOM_HEIGHT = 540;

// Order for layers
const DRAW_ORDER: ShopCategory[] = [
  "wallpaper",
  "window",
  "curtains",
  "floor",
  "furniture",
  "decorations",
];

interface IRoomSceneProps {
  placedItems: ShopItem[];
  className?: string;
}

// Decoration on top of furniture, if furniture is missing they go on the floor
const isOnFloor = (item: ShopItem, placedIds: string[]) =>
  !!item.restsOn && !item.restsOn.some((id) => placedIds.includes(id));

const getPlacementStyle = (
  item: ShopItem,
  placedIds: string[],
): CSSProperties | undefined => {
  if (!item.placement) {
    return undefined;
  }

  const { width } = item.placement;
  let { left, bottom } = item.placement;

  if (isOnFloor(item, placedIds)) {
    left = item.floorPlacement?.left ?? left;
    bottom = item.floorPlacement?.bottom ?? FLOOR_BOTTOM;
  }

  return {
    left: `${(left / ROOM_WIDTH) * 100}%`,
    bottom: `${(bottom / ROOM_HEIGHT) * 100}%`,
    width: `${(width / ROOM_WIDTH) * 100}%`,
  };
};

const RoomScene = ({ placedItems, className = "" }: IRoomSceneProps) => {
  const placedIds = placedItems.map((item) => item.id);
  const sortedItems = [...placedItems].sort(
    (a, b) => DRAW_ORDER.indexOf(a.category) - DRAW_ORDER.indexOf(b.category),
  );

  const description =
    placedItems.length > 0
      ? `Your reading room with ${placedItems.map((item) => item.name).join(", ")}`
      : "Your empty reading room";

  return (
    <div
      className={`${styles.Scene} ${className}`}
      role="img"
      aria-label={description}
    >
      <img src="/inventory/default_room.png" alt="" className={styles.Layer} />

      {sortedItems.map((item) =>
        item.placement ? (
          <img
            key={item.id}
            src={item.roomImageUrl ?? item.imageUrl}
            alt=""
            className={styles.Item}
            style={getPlacementStyle(item, placedIds)}
          />
        ) : (
          <img
            key={item.id}
            src={item.roomImageUrl ?? item.imageUrl}
            alt=""
            className={styles.Layer}
          />
        ),
      )}
    </div>
  );
};

export default RoomScene;
