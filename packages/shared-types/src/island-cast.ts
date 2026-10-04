/** NPCs are supporting actors, never replacements for ChildProfile.chosenAvatarId. */
export const ISLAND_NPCS = [
  {
    "assetId": "npc_village_cat",
    "nameVi": "Mèo Cam",
    "islandNameVi": "Làng Phép Cộng"
  },
  {
    "assetId": "npc_village_puppy",
    "nameVi": "Cún Bưu Tá",
    "islandNameVi": "Làng Phép Cộng"
  },
  {
    "assetId": "npc_river_duck",
    "nameVi": "Vịt Vàng",
    "islandNameVi": "Sông Phép Trừ"
  },
  {
    "assetId": "npc_river_otter",
    "nameVi": "Rái Cá",
    "islandNameVi": "Sông Phép Trừ"
  },
  {
    "assetId": "npc_mountain_goat",
    "nameVi": "Dê Núi",
    "islandNameVi": "Núi Đo Lường"
  },
  {
    "assetId": "npc_mountain_alpaca",
    "nameVi": "Alpaca Bông",
    "islandNameVi": "Núi Đo Lường"
  },
  {
    "assetId": "npc_city_panda",
    "nameVi": "Gấu Trúc",
    "islandNameVi": "Thành Phố Hình Học"
  },
  {
    "assetId": "npc_city_penguin",
    "nameVi": "Cánh Cụt",
    "islandNameVi": "Thành Phố Hình Học"
  },
  {
    "assetId": "npc_castle_owl",
    "nameVi": "Cú Thông Thái",
    "islandNameVi": "Lâu Đài Thời Gian"
  },
  {
    "assetId": "npc_castle_turtle",
    "nameVi": "Rùa Nhỏ",
    "islandNameVi": "Lâu Đài Thời Gian"
  }
] as const;
export const ISLAND_BOSSES = [
  {
    "assetId": "boss_addition_lion",
    "nameVi": "Sư Tử Bánh Bao",
    "islandNameVi": "Làng Phép Cộng"
  },
  {
    "assetId": "boss_subtraction_beaver",
    "nameVi": "Hải Ly Bến Nước",
    "islandNameVi": "Sông Phép Trừ"
  },
  {
    "assetId": "boss_measurement_yeti",
    "nameVi": "Gấu Tuyết",
    "islandNameVi": "Núi Đo Lường"
  },
  {
    "assetId": "boss_geometry_robot",
    "nameVi": "Rô-bốt Khối Mộc",
    "islandNameVi": "Thành Phố Hình Học"
  },
  {
    "assetId": "boss_time_dragon",
    "nameVi": "Rồng Thời Gian",
    "islandNameVi": "Lâu Đài Thời Gian"
  }
] as const;
export const BUS_PASSENGER_ASSETS:string[]=[...ISLAND_NPCS.map(n=>n.assetId),'white_rabbit_npc','hedgehog_npc'];
export const CLOCK_ACTIVITY_ASSETS=['phase3_food_cake','phase3_food_icecream','phase3_food_chocolate','phase3_food_breakfast','backpack_dino','life_round_plate','life_square_cookie','tree_apple'] as const;
export const CLOCK_FOOD_ASSETS=['phase3_food_cake','phase3_food_icecream','phase3_food_chocolate','phase3_food_breakfast'] as const;
export function islandBossAsset(value:unknown){return ISLAND_BOSSES.find(b=>b.assetId===value)?.assetId||ISLAND_BOSSES[0].assetId;}
