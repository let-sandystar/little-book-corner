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
}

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
    imageUrl: "/inventory/warmax_wood_bookshelf.png",
  },
  {
    id: "warmax_white_bookshelf",
    name: "Warmax White Bookshelf",
    price: 270,
    category: "furniture",
    imageUrl: "/inventory/warmax_white_bookshelf.png",
  },
  {
    id: "small_bookshelf",
    name: "Small Bookshelf",
    price: 180,
    category: "furniture",
    imageUrl: "/inventory/small_bookshelf.png",
  },
  {
    id: "wall_mounted_shelf",
    name: "Wall Mounted Shelf",
    price: 120,
    category: "furniture",
    imageUrl: "/inventory/wall_mounted_shelf.png",
  },
  {
    id: "nightstand_wood",
    name: "Wood Nightstand",
    price: 180,
    category: "furniture",
    imageUrl: "/inventory/nightstand_wood.png",
  },
  {
    id: "nightstand_pale_pink",
    name: "Pale Pink Nightstand",
    price: 180,
    category: "furniture",
    imageUrl: "/inventory/nightstand_pale_pink.png",
  },
  {
    id: "warmax_side_table_white",
    name: "Warmax White Side Table",
    price: 140,
    category: "furniture",
    imageUrl: "/inventory/warmax_side_table_white.png",
  },
  {
    id: "green_lamp",
    name: "Green Reading Lamp",
    price: 80,
    category: "decorations",
    imageUrl: "/inventory/green_lamp.png",
  },
  {
    id: "cactus",
    name: "Cactus Plant",
    price: 90,
    category: "decorations",
    imageUrl: "/inventory/cactus.png",
  },
  {
    id: "golden_vine",
    name: "Golden Vine Plant",
    price: 90,
    category: "decorations",
    imageUrl: "/inventory/golden_vine.png",
  },
  {
    id: "cup_of_coffee",
    name: "Cup of Coffee",
    price: 30,
    category: "decorations",
    imageUrl: "/inventory/cup_of_coffee.png",
  },
  {
    id: "cup_of_matcha",
    name: "Cup of Matcha",
    price: 40,
    category: "decorations",
    imageUrl: "/inventory/cup_of_matcha.png",
  },
  {
    id: "candle_purple",
    name: "Purple Candle",
    price: 50,
    category: "decorations",
    imageUrl: "/inventory/candle_purple.png",
  },
];
