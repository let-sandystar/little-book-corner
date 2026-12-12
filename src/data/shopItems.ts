export type ShopCategory =
  | "wallpaper"
  | "floor"
  | "window"
  | "curtains"
  | "furniture"
  | "decorations";

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  category: ShopCategory;
  imageUrl: string;
  roomImageUrl?: string;
  placement?: RoomPlacement;
  // If none of them is placed in the room, the decoration is moved down to the floor.
  restsOn?: string[];
  // Optional own spot on the floor, for items that would overlap or float with FLOOR_BOTTOM
  floorPlacement?: { left: number; bottom: number };
  // Items with the same slot replace each other in the room (e.g. only one pet or one drink).
  // Layer categories (wallpaper, floor...) work as slots automatically.
  slot?: string;
}

export interface RoomPlacement {
  left: number;
  bottom: number;
  width: number;
}

// Where decorations end up when the furniture they stand on is missing
export const FLOOR_BOTTOM = 100;

export const LAYER_CATEGORIES: ShopCategory[] = [
  "wallpaper",
  "floor",
  "window",
  "curtains",
];

export const shopItems: ShopItem[] = [
  {
    id: "wallpaper_beige",
    name: "Beige Wallpaper",
    price: 300,
    category: "wallpaper",
    imageUrl: "/inventory/wallpaper_beige.png",
  },
  {
    id: "wallpaper_blue",
    name: "Blue Wallpaper",
    price: 300,
    category: "wallpaper",
    imageUrl: "/inventory/wallpaper_blue.png",
  },
  {
    id: "wallpaper_pink",
    name: "Pink Wallpaper",
    price: 300,
    category: "wallpaper",
    imageUrl: "/inventory/wallpaper_pink.png",
  },
  {
    id: "wooden_floor_dark_oak",
    name: "Dark Oak Floor",
    price: 240,
    category: "floor",
    imageUrl: "/inventory/wooden_floor_dark_oak_shop.png",
    roomImageUrl: "/inventory/wooden_floor_dark_oak.png",
  },
  {
    id: "wooden_floor_oak",
    name: "Oak Floor",
    price: 240,
    category: "floor",
    imageUrl: "/inventory/wooden_floor_oak_shop.png",
    roomImageUrl: "/inventory/wooden_floor_oak.png",
  },
  {
    id: "wooden_floor_oak_washed",
    name: "Washed Oak Floor",
    price: 260,
    category: "floor",
    imageUrl: "/inventory/wooden_floor_oak_washed_shop.png",
    roomImageUrl: "/inventory/wooden_floor_oak_washed.png",
  },
  {
    id: "wooden_floor_white",
    name: "White Wooden Floor",
    price: 260,
    category: "floor",
    imageUrl: "/inventory/wooden_floor_white_shop.png",
    roomImageUrl: "/inventory/wooden_floor_white.png",
  },
  {
    id: "window_white",
    name: "White Framed Window",
    price: 200,
    category: "window",
    imageUrl: "/inventory/window_white_shop.png",
    roomImageUrl: "/inventory/window_white.png",
  },
  {
    id: "window_wood",
    name: "Wood Framed Window",
    price: 200,
    category: "window",
    imageUrl: "/inventory/window_wood_shop.png",
    roomImageUrl: "/inventory/window_wood.png",
  },
  {
    id: "curtains_polka",
    name: "Polka Curtains",
    price: 60,
    category: "curtains",
    imageUrl: "/inventory/curtains_polka_shop.png",
    roomImageUrl: "/inventory/curtains_polka.png",
  },
  {
    id: "curtains_pale_purple",
    name: "Pale Purple Curtains",
    price: 60,
    category: "curtains",
    imageUrl: "/inventory/curtains_pale_purple_shop.png",
    roomImageUrl: "/inventory/curtains_pale_purple.png",
  },
  {
    id: "curtains_yellow",
    name: "Yellow Curtains",
    price: 60,
    category: "curtains",
    imageUrl: "/inventory/curtains_yellow_shop.png",
    roomImageUrl: "/inventory/curtains_yellow.png",
  },
  {
    id: "warmax_wood_bookshelf",
    name: "Warmax Wood Bookshelf",
    price: 270,
    category: "furniture",
    slot: "bookshelf",
    imageUrl: "/inventory/warmax_wood_bookshelf.png",
    placement: { left: 185, bottom: 110, width: 192 },
  },
  {
    id: "warmax_white_bookshelf",
    name: "Warmax White Bookshelf",
    price: 270,
    category: "furniture",
    slot: "bookshelf",
    imageUrl: "/inventory/warmax_white_bookshelf.png",
    placement: { left: 185, bottom: 110, width: 192 },
  },
  {
    id: "wall_mounted_shelf",
    name: "Wall Mounted Shelf",
    price: 120,
    category: "furniture",
    imageUrl: "/inventory/wall_mounted_shelf.png",
    placement: { left: 706, bottom: 330, width: 128 },
  },
  {
    id: "nightstand_wood",
    name: "Wood Nightstand",
    price: 180,
    category: "furniture",
    slot: "nightstand",
    imageUrl: "/inventory/nightstand_wood.png",
    placement: { left: 515, bottom: 110, width: 96 },
  },
  {
    id: "nightstand_pale_pink",
    name: "Pale Pink Nightstand",
    price: 180,
    category: "furniture",
    slot: "nightstand",
    imageUrl: "/inventory/nightstand_pale_pink.png",
    placement: { left: 515, bottom: 110, width: 96 },
  },
  {
    id: "warmax_side_table_white",
    name: "Warmax White Side Table",
    price: 140,
    category: "furniture",
    imageUrl: "/inventory/warmax_side_table_white.png",
    placement: { left: 400, bottom: 110, width: 96 },
  },
  {
    id: "green_lamp",
    name: "Green Reading Lamp",
    price: 80,
    category: "decorations",
    slot: "light",
    imageUrl: "/inventory/green_lamp.png",
    placement: { left: 417, bottom: 206, width: 64 },
    restsOn: ["warmax_side_table_white"],
  },
  {
    id: "cactus",
    name: "Cactus Plant",
    price: 90,
    category: "decorations",
    imageUrl: "/inventory/cactus.png",
    placement: { left: 700, bottom: 365, width: 64 },
    restsOn: ["wall_mounted_shelf"],
    floorPlacement: { left: 560, bottom: 100 },
  },
  {
    id: "golden_vine",
    name: "Golden Vine Plant",
    price: 90,
    category: "decorations",
    imageUrl: "/inventory/golden_vine.png",
    placement: { left: 745, bottom: 322, width: 128 },
    restsOn: ["wall_mounted_shelf"],
    floorPlacement: { left: 600, bottom: 76 },
  },
  {
    id: "cup_of_coffee",
    name: "Cup of Coffee",
    price: 30,
    category: "decorations",
    slot: "drink",
    imageUrl: "/inventory/cup_of_coffee.png",
    placement: { left: 529, bottom: 195, width: 64 },
    restsOn: ["nightstand_wood", "nightstand_pale_pink"],
  },
  {
    id: "cup_of_matcha",
    name: "Cup of Matcha",
    price: 40,
    category: "decorations",
    slot: "drink",
    imageUrl: "/inventory/cup_of_matcha.png",
    placement: { left: 537, bottom: 203, width: 51 },
    restsOn: ["nightstand_wood", "nightstand_pale_pink"],
  },
  {
    id: "candle_purple",
    name: "Purple Candle",
    price: 50,
    category: "decorations",
    slot: "light",
    imageUrl: "/inventory/candle_purple.png",
    placement: { left: 417, bottom: 194, width: 64 },
    restsOn: ["warmax_side_table_white"],
  },
  {
    id: "red_lamp",
    name: "Red Reading Lamp",
    price: 80,
    category: "decorations",
    slot: "light",
    imageUrl: "/inventory/red_lamp.png",
    placement: { left: 417, bottom: 206, width: 64 },
    restsOn: ["warmax_side_table_white"],
  },
  {
    id: "pink_lamp",
    name: "Pink Reading Lamp",
    price: 80,
    category: "decorations",
    slot: "light",
    imageUrl: "/inventory/pink_lamp.png",
    placement: { left: 417, bottom: 206, width: 64 },
    restsOn: ["warmax_side_table_white"],
  },
  {
    id: "sofa",
    name: "Blue Sofa",
    price: 350,
    category: "furniture",
    slot: "sofa",
    imageUrl: "/inventory/sofa.png",
    placement: { left: 640, bottom: 100, width: 260 },
  },
  {
    id: "sofa_green",
    name: "Green Sofa",
    price: 350,
    category: "furniture",
    slot: "sofa",
    imageUrl: "/inventory/sofa_green.png",
    placement: { left: 640, bottom: 100, width: 260 },
  },
  {
    id: "sofa_white",
    name: "White Sofa",
    price: 350,
    category: "furniture",
    slot: "sofa",
    imageUrl: "/inventory/sofa_white.png",
    placement: { left: 640, bottom: 100, width: 260 },
  },
  {
    id: "sleeping_cat",
    name: "Sleeping Cat",
    price: 200,
    category: "decorations",
    slot: "pet",
    imageUrl: "/inventory/sleeping_cat.png",
    placement: { left: 205, bottom: 15, width: 160 },
  },
  {
    id: "sleeping_dog",
    name: "Sleeping Dog",
    price: 200,
    category: "decorations",
    slot: "pet",
    imageUrl: "/inventory/sleeping_dog.png",
    placement: { left: 205, bottom: 15, width: 160 },
  },
];
