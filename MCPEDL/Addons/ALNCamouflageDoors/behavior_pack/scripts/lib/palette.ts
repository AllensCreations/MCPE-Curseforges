export interface PaintEntry {
  name: string;
}

export const DOOR_VANILLA_COUNT = 4;
export const TRAP_VANILLA_COUNT = 2;

export const DOOR_BLOCK_IDS: string[] = ["aln:painted_door", "aln:painted_door_1"];
export const TRAPDOOR_BLOCK_IDS: string[] = ["aln:painted_trapdoor", "aln:painted_trapdoor_1"];

export const DOOR_NAMES: string[] = ["Vanilla", "Vanilla", "Vanilla", "Vanilla", "Acacia Log", "Acacia Planks", "Amethyst Block", "Ancient Debris", "Andesite", "Basalt", "Bedrock", "Birch Log", "Birch Planks", "Black Concrete", "Black Concrete Powder", "Black Glazed Terracotta", "Black Terracotta", "Black Wool", "Blackstone", "Blue Concrete", "Blue Concrete Powder", "Blue Glazed Terracotta", "Blue Terracotta", "Blue Wool", "Bone Block", "Brain Coral Block", "Brick Block", "Brown Concrete", "Brown Concrete Powder", "Brown Glazed Terracotta", "Brown Mushroom Block", "Brown Terracotta", "Brown Wool", "Bubble Coral Block", "Budding Amethyst", "Calcite", "Cartography Table", "Carved Pumpkin", "Cherry Log", "Cherry Planks", "Chiseled Cinnabar", "Chiseled Copper", "Chiseled Deepslate", "Chiseled Nether Bricks", "Chiseled Polished Blackstone", "Chiseled Quartz Block", "Chiseled Red Sandstone", "Chiseled Resin Bricks", "Chiseled Sandstone", "Chiseled Stone Bricks", "Chiseled Sulfur", "Chiseled Tuff", "Chiseled Tuff Bricks", "Cinnabar", "Cinnabar Bricks", "Clay", "Coal Block", "Coal Ore", "Coarse Dirt", "Cobbled Deepslate", "Cobblestone", "Copper Block", "Copper Bulb", "Copper Grate", "Copper Ore", "Coral Block", "Cracked Deepslate Bricks", "Cracked Deepslate Tiles", "Cracked Nether Bricks", "Cracked Polished Blackstone Bricks", "Cracked Stone Bricks", "Crafting Table", "Crimson Nylium", "Crimson Planks", "Cut Copper", "Cut Red Sandstone", "Cut Sandstone", "Cyan Concrete", "Cyan Concrete Powder", "Cyan Glazed Terracotta", "Cyan Terracotta", "Cyan Wool", "Dark Oak Log", "Dark Oak Planks", "Dark Prismarine", "Dead Brain Coral Block", "Dead Bubble Coral Block", "Dead Fire Coral Block", "Dead Horn Coral Block", "Dead Tube Coral Block", "Deepslate", "Deepslate Bricks", "Deepslate Coal Ore", "Deepslate Copper Ore", "Deepslate Diamond Ore", "Deepslate Emerald Ore", "Deepslate Gold Ore", "Deepslate Iron Ore", "Deepslate Lapis Ore", "Deepslate Redstone Ore", "Deepslate Tiles", "Diamond Block", "Diamond Ore", "Diorite", "Dirt", "Dripstone Block", "Emerald Block", "Emerald Ore", "End Bricks", "End Stone", "Exposed Chiseled Copper", "Exposed Copper", "Exposed Copper Bulb", "Exposed Copper Grate", "Exposed Cut Copper", "Fire Coral Block", "Fletching Table", "Gilded Blackstone", "Glowstone", "Gold Block", "Gold Ore", "Granite", "Gravel", "Gray Concrete", "Gray Concrete Powder", "Gray Glazed Terracotta", "Gray Terracotta", "Gray Wool", "Green Concrete", "Green Concrete Powder", "Green Glazed Terracotta", "Green Terracotta", "Green Wool", "Hay Block", "Honey Block", "Honeycomb Block", "Horn Coral Block", "Infested Mossy Stone Bricks", "Infested Stone", "Infested Stone Bricks", "Iron Block", "Iron Ore", "Jungle Log", "Jungle Planks", "Lapis Block", "Lapis Ore", "Light Blue Concrete", "Light Blue Concrete Powder", "Light Blue Glazed Terracotta", "Light Blue Terracotta", "Light Blue Wool", "Light Gray Concrete", "Light Gray Concrete Powder", "Light Gray Terracotta", "Light Gray Wool", "Lime Concrete", "Lime Concrete Powder", "Lime Glazed Terracotta", "Lime Terracotta", "Lime Wool", "Lodestone", "Magenta Concrete", "Magenta Concrete Powder", "Magenta Glazed Terracotta", "Magenta Terracotta", "Magenta Wool", "Mangrove Log", "Mangrove Planks", "Melon Block", "Mossy Cobblestone", "Mud", "Nether Brick", "Nether Gold Ore", "Netherite Block", "Netherrack", "Oak Log", "Oak Planks", "Obsidian", "Ochre Froglight", "Orange Concrete", "Orange Concrete Powder", "Orange Glazed Terracotta", "Orange Terracotta", "Orange Wool", "Oxidized Chiseled Copper", "Oxidized Copper", "Oxidized Copper Bulb", "Oxidized Copper Grate", "Oxidized Cut Copper", "Packed Mud", "Pale Oak Log", "Pale Oak Planks", "Pearlescent Froglight", "Pink Concrete", "Pink Concrete Powder", "Pink Glazed Terracotta", "Pink Terracotta", "Pink Wool", "Polished Andesite", "Polished Basalt", "Polished Blackstone", "Polished Blackstone Bricks", "Polished Cinnabar", "Polished Deepslate", "Polished Diorite", "Polished Granite", "Polished Sulfur", "Polished Tuff", "Poplar Log", "Poplar Planks", "Potent Sulfur", "Prismarine Bricks", "Purple Concrete", "Purple Concrete Powder", "Purple Glazed Terracotta", "Purple Terracotta", "Purple Wool", "Purpur Block", "Purpur Pillar", "Quartz Block", "Quartz Bricks", "Quartz Ore", "Quartz Pillar", "Raw Copper Block", "Raw Gold Block", "Raw Iron Block", "Red Concrete", "Red Concrete Powder", "Red Glazed Terracotta", "Red Nether Brick", "Red Sand", "Red Sandstone", "Red Terracotta", "Red Wool", "Redstone Block", "Redstone Lamp", "Redstone Ore", "Resin Block", "Resin Bricks", "Sand", "Sandstone", "Shroomlight", "Silver Glazed Terracotta", "Slime", "Smithing Table", "Smooth Basalt", "Smooth Quartz", "Smooth Red Sandstone", "Smooth Sandstone", "Smooth Stone", "Snow", "Soul Sand", "Soul Soil", "Sponge", "Spruce Log", "Spruce Planks", "Stripped Acacia Log", "Stripped Birch Log", "Stripped Cherry Log", "Stripped Crimson Hyphae", "Stripped Dark Oak Log", "Stripped Jungle Log", "Stripped Mangrove Log", "Stripped Oak Log", "Stripped Pale Oak Log", "Stripped Poplar Log", "Stripped Spruce Log", "Stripped Warped Hyphae", "Sulfur", "Sulfur Bricks", "Suspicious Gravel", "Suspicious Sand", "Tuff", "Tuff Bricks", "Verdant Froglight", "Warped Nylium", "Warped Planks", "Warped Wart Block", "Waxed Weathered Chiseled Copper", "Waxed Weathered Copper", "Waxed Weathered Copper Bulb", "Waxed Weathered Copper Grate", "Waxed Weathered Cut Copper", "Wet Sponge", "White Concrete", "White Concrete Powder", "White Glazed Terracotta", "White Terracotta", "White Wool", "Yellow Concrete", "Yellow Concrete Powder", "Yellow Glazed Terracotta", "Yellow Terracotta", "Yellow Wool"];
export const TRAPDOOR_NAMES: string[] = ["Vanilla", "Vanilla", "Acacia Log", "Acacia Planks", "Acacia Wood", "Amethyst Block", "Ancient Debris", "Andesite", "Basalt", "Bedrock", "Birch Log", "Birch Planks", "Birch Wood", "Black Concrete", "Black Concrete Powder", "Black Glazed Terracotta", "Black Terracotta", "Black Wool", "Blackstone", "Blue Concrete", "Blue Concrete Powder", "Blue Glazed Terracotta", "Blue Terracotta", "Blue Wool", "Bone Block", "Brain Coral Block", "Brick Block", "Brown Concrete", "Brown Concrete Powder", "Brown Glazed Terracotta", "Brown Mushroom Block", "Brown Terracotta", "Brown Wool", "Bubble Coral Block", "Budding Amethyst", "Calcite", "Cartography Table", "Carved Pumpkin", "Cherry Log", "Cherry Planks", "Cherry Wood", "Chiseled Cinnabar", "Chiseled Copper", "Chiseled Deepslate", "Chiseled Nether Bricks", "Chiseled Polished Blackstone", "Chiseled Quartz Block", "Chiseled Red Sandstone", "Chiseled Resin Bricks", "Chiseled Sandstone", "Chiseled Stone Bricks", "Chiseled Sulfur", "Chiseled Tuff", "Chiseled Tuff Bricks", "Cinnabar", "Cinnabar Bricks", "Clay", "Coal Block", "Coal Ore", "Coarse Dirt", "Cobbled Deepslate", "Cobblestone", "Copper Block", "Copper Bulb", "Copper Grate", "Copper Ore", "Coral Block", "Cracked Deepslate Bricks", "Cracked Deepslate Tiles", "Cracked Nether Bricks", "Cracked Polished Blackstone Bricks", "Cracked Stone Bricks", "Crafting Table", "Crimson Nylium", "Crimson Planks", "Cut Copper", "Cyan Concrete", "Cyan Concrete Powder", "Cyan Glazed Terracotta", "Cyan Terracotta", "Cyan Wool", "Dark Oak Log", "Dark Oak Planks", "Dark Oak Wood", "Dark Prismarine", "Dead Brain Coral Block", "Dead Bubble Coral Block", "Dead Fire Coral Block", "Dead Horn Coral Block", "Dead Tube Coral Block", "Deepslate", "Deepslate Bricks", "Deepslate Coal Ore", "Deepslate Copper Ore", "Deepslate Diamond Ore", "Deepslate Emerald Ore", "Deepslate Gold Ore", "Deepslate Iron Ore", "Deepslate Lapis Ore", "Deepslate Redstone Ore", "Deepslate Tiles", "Diamond Block", "Diamond Ore", "Diorite", "Dirt", "Dripstone Block", "Emerald Block", "Emerald Ore", "End Bricks", "End Stone", "Exposed Chiseled Copper", "Exposed Copper", "Exposed Copper Bulb", "Exposed Copper Grate", "Exposed Cut Copper", "Fire Coral Block", "Fletching Table", "Gilded Blackstone", "Glowstone", "Gold Block", "Gold Ore", "Granite", "Gravel", "Gray Concrete", "Gray Concrete Powder", "Gray Glazed Terracotta", "Gray Terracotta", "Gray Wool", "Green Concrete", "Green Concrete Powder", "Green Glazed Terracotta", "Green Terracotta", "Green Wool", "Hay Block", "Honey Block", "Honeycomb Block", "Horn Coral Block", "Infested Mossy Stone Bricks", "Infested Stone", "Infested Stone Bricks", "Iron Block", "Iron Ore", "Jungle Log", "Jungle Planks", "Jungle Wood", "Lapis Block", "Lapis Ore", "Light Blue Concrete", "Light Blue Concrete Powder", "Light Blue Glazed Terracotta", "Light Blue Terracotta", "Light Blue Wool", "Light Gray Concrete", "Light Gray Concrete Powder", "Light Gray Terracotta", "Light Gray Wool", "Lime Concrete", "Lime Concrete Powder", "Lime Glazed Terracotta", "Lime Terracotta", "Lime Wool", "Lodestone", "Magenta Concrete", "Magenta Concrete Powder", "Magenta Glazed Terracotta", "Magenta Terracotta", "Magenta Wool", "Mangrove Log", "Mangrove Planks", "Mangrove Wood", "Melon Block", "Mossy Cobblestone", "Mud", "Nether Brick", "Nether Gold Ore", "Netherite Block", "Netherrack", "Oak Log", "Oak Planks", "Oak Wood", "Obsidian", "Ochre Froglight", "Orange Concrete", "Orange Concrete Powder", "Orange Glazed Terracotta", "Orange Terracotta", "Orange Wool", "Oxidized Chiseled Copper", "Oxidized Copper", "Oxidized Copper Bulb", "Oxidized Copper Grate", "Oxidized Cut Copper", "Packed Mud", "Pale Oak Log", "Pale Oak Planks", "Pale Oak Wood", "Pearlescent Froglight", "Pink Concrete", "Pink Concrete Powder", "Pink Glazed Terracotta", "Pink Terracotta", "Pink Wool", "Polished Andesite", "Polished Basalt", "Polished Blackstone", "Polished Blackstone Bricks", "Polished Cinnabar", "Polished Deepslate", "Polished Diorite", "Polished Granite", "Polished Sulfur", "Polished Tuff", "Poplar Log", "Poplar Planks", "Poplar Wood", "Potent Sulfur", "Prismarine Bricks", "Purple Concrete", "Purple Concrete Powder", "Purple Glazed Terracotta", "Purple Terracotta", "Purple Wool", "Purpur Block", "Purpur Pillar", "Quartz Block", "Quartz Bricks", "Quartz Ore", "Quartz Pillar", "Raw Copper Block", "Raw Gold Block", "Raw Iron Block", "Red Concrete", "Red Concrete Powder", "Red Glazed Terracotta", "Red Nether Brick", "Red Sand", "Red Terracotta", "Red Wool", "Redstone Block", "Redstone Lamp", "Redstone Ore", "Resin Block", "Resin Bricks", "Sand", "Shroomlight", "Silver Glazed Terracotta", "Slime", "Smithing Table", "Smooth Basalt", "Smooth Quartz", "Smooth Stone", "Snow", "Soul Sand", "Soul Soil", "Sponge", "Spruce Log", "Spruce Planks", "Spruce Wood", "Stripped Acacia Log", "Stripped Acacia Wood", "Stripped Birch Log", "Stripped Birch Wood", "Stripped Cherry Log", "Stripped Cherry Wood", "Stripped Crimson Hyphae", "Stripped Dark Oak Log", "Stripped Dark Oak Wood", "Stripped Jungle Log", "Stripped Jungle Wood", "Stripped Mangrove Log", "Stripped Mangrove Wood", "Stripped Oak Log", "Stripped Oak Wood", "Stripped Pale Oak Log", "Stripped Pale Oak Wood", "Stripped Poplar Log", "Stripped Poplar Wood", "Stripped Spruce Log", "Stripped Spruce Wood", "Stripped Warped Hyphae", "Sulfur", "Sulfur Bricks", "Suspicious Gravel", "Suspicious Sand", "Tuff", "Tuff Bricks", "Verdant Froglight", "Warped Nylium", "Warped Planks", "Warped Wart Block", "Waxed Weathered Chiseled Copper", "Waxed Weathered Copper", "Waxed Weathered Copper Bulb", "Waxed Weathered Copper Grate", "Waxed Weathered Cut Copper", "Wet Sponge", "White Concrete", "White Concrete Powder", "White Glazed Terracotta", "White Terracotta", "White Wool", "Yellow Concrete", "Yellow Concrete Powder", "Yellow Glazed Terracotta", "Yellow Terracotta", "Yellow Wool"];

export const PAINTABLE: Record<string, { door: number; trap: number; icon: string }> = {
  "minecraft:acacia_log": { door: 4, trap: 2, icon: "textures/blocks/log_acacia" },
  "minecraft:acacia_planks": { door: 5, trap: 3, icon: "textures/blocks/planks_acacia" },
  "minecraft:acacia_wood": { door: 4, trap: 4, icon: "textures/blocks/log_acacia" },
  "minecraft:amethyst_block": { door: 6, trap: 5, icon: "textures/blocks/amethyst_block" },
  "minecraft:ancient_debris": { door: 7, trap: 6, icon: "textures/blocks/ancient_debris_side" },
  "minecraft:andesite": { door: 8, trap: 7, icon: "textures/blocks/stone_andesite" },
  "minecraft:basalt": { door: 9, trap: 8, icon: "textures/blocks/basalt_side" },
  "minecraft:bedrock": { door: 10, trap: 9, icon: "textures/blocks/bedrock" },
  "minecraft:birch_log": { door: 11, trap: 10, icon: "textures/blocks/log_birch" },
  "minecraft:birch_planks": { door: 12, trap: 11, icon: "textures/blocks/planks_birch" },
  "minecraft:birch_wood": { door: 11, trap: 12, icon: "textures/blocks/log_birch" },
  "minecraft:black_concrete": { door: 13, trap: 13, icon: "textures/blocks/concrete_black" },
  "minecraft:black_concrete_powder": { door: 14, trap: 14, icon: "textures/blocks/concrete_powder_black" },
  "minecraft:black_glazed_terracotta": { door: 15, trap: 15, icon: "textures/blocks/glazed_terracotta_black" },
  "minecraft:black_terracotta": { door: 16, trap: 16, icon: "textures/blocks/hardened_clay_stained_black" },
  "minecraft:black_wool": { door: 17, trap: 17, icon: "textures/blocks/wool_colored_black" },
  "minecraft:blackstone": { door: 18, trap: 18, icon: "textures/blocks/blackstone" },
  "minecraft:blue_concrete": { door: 19, trap: 19, icon: "textures/blocks/concrete_blue" },
  "minecraft:blue_concrete_powder": { door: 20, trap: 20, icon: "textures/blocks/concrete_powder_blue" },
  "minecraft:blue_glazed_terracotta": { door: 21, trap: 21, icon: "textures/blocks/glazed_terracotta_blue" },
  "minecraft:blue_terracotta": { door: 22, trap: 22, icon: "textures/blocks/hardened_clay_stained_blue" },
  "minecraft:blue_wool": { door: 23, trap: 23, icon: "textures/blocks/wool_colored_blue" },
  "minecraft:bone_block": { door: 24, trap: 24, icon: "textures/blocks/bone_block_side" },
  "minecraft:brain_coral_block": { door: 25, trap: 25, icon: "textures/blocks/coral_pink" },
  "minecraft:brick_block": { door: 26, trap: 26, icon: "textures/blocks/brick" },
  "minecraft:brown_concrete": { door: 27, trap: 27, icon: "textures/blocks/concrete_brown" },
  "minecraft:brown_concrete_powder": { door: 28, trap: 28, icon: "textures/blocks/concrete_powder_brown" },
  "minecraft:brown_glazed_terracotta": { door: 29, trap: 29, icon: "textures/blocks/glazed_terracotta_brown" },
  "minecraft:brown_mushroom_block": { door: 30, trap: 30, icon: "textures/blocks/mushroom_block_inside" },
  "minecraft:brown_terracotta": { door: 31, trap: 31, icon: "textures/blocks/hardened_clay_stained_brown" },
  "minecraft:brown_wool": { door: 32, trap: 32, icon: "textures/blocks/wool_colored_brown" },
  "minecraft:bubble_coral_block": { door: 33, trap: 33, icon: "textures/blocks/coral_purple" },
  "minecraft:budding_amethyst": { door: 34, trap: 34, icon: "textures/blocks/budding_amethyst" },
  "minecraft:calcite": { door: 35, trap: 35, icon: "textures/blocks/calcite" },
  "minecraft:cartography_table": { door: 36, trap: 36, icon: "textures/blocks/cartography_table_side3" },
  "minecraft:carved_pumpkin": { door: 37, trap: 37, icon: "textures/blocks/pumpkin_side" },
  "minecraft:cherry_log": { door: 38, trap: 38, icon: "textures/blocks/cherry_log_side" },
  "minecraft:cherry_planks": { door: 39, trap: 39, icon: "textures/blocks/cherry_planks" },
  "minecraft:cherry_wood": { door: 38, trap: 40, icon: "textures/blocks/cherry_log_side" },
  "minecraft:chiseled_cinnabar": { door: 40, trap: 41, icon: "textures/blocks/chiseled_cinnabar" },
  "minecraft:chiseled_copper": { door: 41, trap: 42, icon: "textures/blocks/chiseled_copper" },
  "minecraft:chiseled_deepslate": { door: 42, trap: 43, icon: "textures/blocks/deepslate/chiseled_deepslate" },
  "minecraft:chiseled_nether_bricks": { door: 43, trap: 44, icon: "textures/blocks/chiseled_nether_bricks" },
  "minecraft:chiseled_polished_blackstone": { door: 44, trap: 45, icon: "textures/blocks/chiseled_polished_blackstone" },
  "minecraft:chiseled_quartz_block": { door: 45, trap: 46, icon: "textures/blocks/quartz_block_chiseled" },
  "minecraft:chiseled_red_sandstone": { door: 46, trap: 47, icon: "textures/blocks/red_sandstone_carved" },
  "minecraft:chiseled_resin_bricks": { door: 47, trap: 48, icon: "textures/blocks/chiseled_resin_bricks" },
  "minecraft:chiseled_sandstone": { door: 48, trap: 49, icon: "textures/blocks/sandstone_carved" },
  "minecraft:chiseled_stone_bricks": { door: 49, trap: 50, icon: "textures/blocks/stonebrick_carved" },
  "minecraft:chiseled_sulfur": { door: 50, trap: 51, icon: "textures/blocks/chiseled_sulfur" },
  "minecraft:chiseled_tuff": { door: 51, trap: 52, icon: "textures/blocks/chiseled_tuff" },
  "minecraft:chiseled_tuff_bricks": { door: 52, trap: 53, icon: "textures/blocks/chiseled_tuff_bricks" },
  "minecraft:cinnabar": { door: 53, trap: 54, icon: "textures/blocks/cinnabar" },
  "minecraft:cinnabar_bricks": { door: 54, trap: 55, icon: "textures/blocks/cinnabar_bricks" },
  "minecraft:clay": { door: 55, trap: 56, icon: "textures/blocks/clay" },
  "minecraft:coal_block": { door: 56, trap: 57, icon: "textures/blocks/coal_block" },
  "minecraft:coal_ore": { door: 57, trap: 58, icon: "textures/blocks/coal_ore" },
  "minecraft:coarse_dirt": { door: 58, trap: 59, icon: "textures/blocks/coarse_dirt" },
  "minecraft:cobbled_deepslate": { door: 59, trap: 60, icon: "textures/blocks/deepslate/cobbled_deepslate" },
  "minecraft:cobblestone": { door: 60, trap: 61, icon: "textures/blocks/cobblestone" },
  "minecraft:copper_block": { door: 61, trap: 62, icon: "textures/blocks/copper_block" },
  "minecraft:copper_bulb": { door: 62, trap: 63, icon: "textures/blocks/copper_bulb" },
  "minecraft:copper_grate": { door: 63, trap: 64, icon: "textures/blocks/copper_grate" },
  "minecraft:copper_ore": { door: 64, trap: 65, icon: "textures/blocks/copper_ore" },
  "minecraft:coral_block": { door: 65, trap: 66, icon: "textures/blocks/coral_blue" },
  "minecraft:cracked_deepslate_bricks": { door: 66, trap: 67, icon: "textures/blocks/deepslate/cracked_deepslate_bricks" },
  "minecraft:cracked_deepslate_tiles": { door: 67, trap: 68, icon: "textures/blocks/deepslate/cracked_deepslate_tiles" },
  "minecraft:cracked_nether_bricks": { door: 68, trap: 69, icon: "textures/blocks/cracked_nether_bricks" },
  "minecraft:cracked_polished_blackstone_bricks": { door: 69, trap: 70, icon: "textures/blocks/cracked_polished_blackstone_bricks" },
  "minecraft:cracked_stone_bricks": { door: 70, trap: 71, icon: "textures/blocks/stonebrick_cracked" },
  "minecraft:crafting_table": { door: 71, trap: 72, icon: "textures/blocks/crafting_table_front" },
  "minecraft:crimson_nylium": { door: 72, trap: 73, icon: "textures/blocks/crimson_nylium_side" },
  "minecraft:crimson_planks": { door: 73, trap: 74, icon: "textures/blocks/huge_fungus/crimson_planks" },
  "minecraft:cut_copper": { door: 74, trap: 75, icon: "textures/blocks/cut_copper" },
  "minecraft:cut_red_sandstone": { door: 75, trap: 47, icon: "textures/blocks/red_sandstone_smooth" },
  "minecraft:cut_sandstone": { door: 76, trap: 49, icon: "textures/blocks/sandstone_smooth" },
  "minecraft:cyan_concrete": { door: 77, trap: 76, icon: "textures/blocks/concrete_cyan" },
  "minecraft:cyan_concrete_powder": { door: 78, trap: 77, icon: "textures/blocks/concrete_powder_cyan" },
  "minecraft:cyan_glazed_terracotta": { door: 79, trap: 78, icon: "textures/blocks/glazed_terracotta_cyan" },
  "minecraft:cyan_terracotta": { door: 80, trap: 79, icon: "textures/blocks/hardened_clay_stained_cyan" },
  "minecraft:cyan_wool": { door: 81, trap: 80, icon: "textures/blocks/wool_colored_cyan" },
  "minecraft:dark_oak_log": { door: 82, trap: 81, icon: "textures/blocks/log_big_oak" },
  "minecraft:dark_oak_planks": { door: 83, trap: 82, icon: "textures/blocks/planks_big_oak" },
  "minecraft:dark_oak_wood": { door: 82, trap: 83, icon: "textures/blocks/log_big_oak" },
  "minecraft:dark_prismarine": { door: 84, trap: 84, icon: "textures/blocks/prismarine_dark" },
  "minecraft:dead_brain_coral_block": { door: 85, trap: 85, icon: "textures/blocks/coral_pink_dead" },
  "minecraft:dead_bubble_coral_block": { door: 86, trap: 86, icon: "textures/blocks/coral_purple_dead" },
  "minecraft:dead_fire_coral_block": { door: 87, trap: 87, icon: "textures/blocks/coral_red_dead" },
  "minecraft:dead_horn_coral_block": { door: 88, trap: 88, icon: "textures/blocks/coral_yellow_dead" },
  "minecraft:dead_tube_coral_block": { door: 89, trap: 89, icon: "textures/blocks/coral_blue_dead" },
  "minecraft:deepslate": { door: 90, trap: 90, icon: "textures/blocks/deepslate/deepslate" },
  "minecraft:deepslate_bricks": { door: 91, trap: 91, icon: "textures/blocks/deepslate/deepslate_bricks" },
  "minecraft:deepslate_coal_ore": { door: 92, trap: 92, icon: "textures/blocks/deepslate/deepslate_coal_ore" },
  "minecraft:deepslate_copper_ore": { door: 93, trap: 93, icon: "textures/blocks/deepslate/deepslate_copper_ore" },
  "minecraft:deepslate_diamond_ore": { door: 94, trap: 94, icon: "textures/blocks/deepslate/deepslate_diamond_ore" },
  "minecraft:deepslate_emerald_ore": { door: 95, trap: 95, icon: "textures/blocks/deepslate/deepslate_emerald_ore" },
  "minecraft:deepslate_gold_ore": { door: 96, trap: 96, icon: "textures/blocks/deepslate/deepslate_gold_ore" },
  "minecraft:deepslate_iron_ore": { door: 97, trap: 97, icon: "textures/blocks/deepslate/deepslate_iron_ore" },
  "minecraft:deepslate_lapis_ore": { door: 98, trap: 98, icon: "textures/blocks/deepslate/deepslate_lapis_ore" },
  "minecraft:deepslate_redstone_ore": { door: 99, trap: 99, icon: "textures/blocks/deepslate/deepslate_redstone_ore" },
  "minecraft:deepslate_tiles": { door: 100, trap: 100, icon: "textures/blocks/deepslate/deepslate_tiles" },
  "minecraft:diamond_block": { door: 101, trap: 101, icon: "textures/blocks/diamond_block" },
  "minecraft:diamond_ore": { door: 102, trap: 102, icon: "textures/blocks/diamond_ore" },
  "minecraft:diorite": { door: 103, trap: 103, icon: "textures/blocks/stone_diorite" },
  "minecraft:dirt": { door: 104, trap: 104, icon: "textures/blocks/dirt" },
  "minecraft:dripstone_block": { door: 105, trap: 105, icon: "textures/blocks/dripstone_block" },
  "minecraft:emerald_block": { door: 106, trap: 106, icon: "textures/blocks/emerald_block" },
  "minecraft:emerald_ore": { door: 107, trap: 107, icon: "textures/blocks/emerald_ore" },
  "minecraft:end_bricks": { door: 108, trap: 108, icon: "textures/blocks/end_bricks" },
  "minecraft:end_stone": { door: 109, trap: 109, icon: "textures/blocks/end_stone" },
  "minecraft:exposed_chiseled_copper": { door: 110, trap: 110, icon: "textures/blocks/exposed_chiseled_copper" },
  "minecraft:exposed_copper": { door: 111, trap: 111, icon: "textures/blocks/exposed_copper" },
  "minecraft:exposed_copper_bulb": { door: 112, trap: 112, icon: "textures/blocks/exposed_copper_bulb" },
  "minecraft:exposed_copper_grate": { door: 113, trap: 113, icon: "textures/blocks/exposed_copper_grate" },
  "minecraft:exposed_cut_copper": { door: 114, trap: 114, icon: "textures/blocks/exposed_cut_copper" },
  "minecraft:fire_coral_block": { door: 115, trap: 115, icon: "textures/blocks/coral_red" },
  "minecraft:fletching_table": { door: 116, trap: 116, icon: "textures/blocks/fletcher_table_side1" },
  "minecraft:gilded_blackstone": { door: 117, trap: 117, icon: "textures/blocks/gilded_blackstone" },
  "minecraft:glowstone": { door: 118, trap: 118, icon: "textures/blocks/glowstone" },
  "minecraft:gold_block": { door: 119, trap: 119, icon: "textures/blocks/gold_block" },
  "minecraft:gold_ore": { door: 120, trap: 120, icon: "textures/blocks/gold_ore" },
  "minecraft:granite": { door: 121, trap: 121, icon: "textures/blocks/stone_granite" },
  "minecraft:gravel": { door: 122, trap: 122, icon: "textures/blocks/gravel" },
  "minecraft:gray_concrete": { door: 123, trap: 123, icon: "textures/blocks/concrete_gray" },
  "minecraft:gray_concrete_powder": { door: 124, trap: 124, icon: "textures/blocks/concrete_powder_gray" },
  "minecraft:gray_glazed_terracotta": { door: 125, trap: 125, icon: "textures/blocks/glazed_terracotta_gray" },
  "minecraft:gray_terracotta": { door: 126, trap: 126, icon: "textures/blocks/hardened_clay_stained_gray" },
  "minecraft:gray_wool": { door: 127, trap: 127, icon: "textures/blocks/wool_colored_gray" },
  "minecraft:green_concrete": { door: 128, trap: 128, icon: "textures/blocks/concrete_green" },
  "minecraft:green_concrete_powder": { door: 129, trap: 129, icon: "textures/blocks/concrete_powder_green" },
  "minecraft:green_glazed_terracotta": { door: 130, trap: 130, icon: "textures/blocks/glazed_terracotta_green" },
  "minecraft:green_terracotta": { door: 131, trap: 131, icon: "textures/blocks/hardened_clay_stained_green" },
  "minecraft:green_wool": { door: 132, trap: 132, icon: "textures/blocks/wool_colored_green" },
  "minecraft:hay_block": { door: 133, trap: 133, icon: "textures/blocks/hay_block_side" },
  "minecraft:honey_block": { door: 134, trap: 134, icon: "textures/blocks/honey_side" },
  "minecraft:honeycomb_block": { door: 135, trap: 135, icon: "textures/blocks/honeycomb" },
  "minecraft:horn_coral_block": { door: 136, trap: 136, icon: "textures/blocks/coral_yellow" },
  "minecraft:infested_chiseled_stone_bricks": { door: 49, trap: 50, icon: "textures/blocks/stonebrick_carved" },
  "minecraft:infested_cobblestone": { door: 60, trap: 61, icon: "textures/blocks/cobblestone" },
  "minecraft:infested_cracked_stone_bricks": { door: 70, trap: 71, icon: "textures/blocks/stonebrick_cracked" },
  "minecraft:infested_deepslate": { door: 90, trap: 90, icon: "textures/blocks/deepslate/deepslate" },
  "minecraft:infested_mossy_stone_bricks": { door: 137, trap: 137, icon: "textures/blocks/stonebrick_mossy" },
  "minecraft:infested_stone": { door: 138, trap: 138, icon: "textures/blocks/stone" },
  "minecraft:infested_stone_bricks": { door: 139, trap: 139, icon: "textures/blocks/stonebrick" },
  "minecraft:iron_block": { door: 140, trap: 140, icon: "textures/blocks/iron_block" },
  "minecraft:iron_ore": { door: 141, trap: 141, icon: "textures/blocks/iron_ore" },
  "minecraft:jungle_log": { door: 142, trap: 142, icon: "textures/blocks/log_jungle" },
  "minecraft:jungle_planks": { door: 143, trap: 143, icon: "textures/blocks/planks_jungle" },
  "minecraft:jungle_wood": { door: 142, trap: 144, icon: "textures/blocks/log_jungle" },
  "minecraft:lapis_block": { door: 144, trap: 145, icon: "textures/blocks/lapis_block" },
  "minecraft:lapis_ore": { door: 145, trap: 146, icon: "textures/blocks/lapis_ore" },
  "minecraft:light_blue_concrete": { door: 146, trap: 147, icon: "textures/blocks/concrete_light_blue" },
  "minecraft:light_blue_concrete_powder": { door: 147, trap: 148, icon: "textures/blocks/concrete_powder_light_blue" },
  "minecraft:light_blue_glazed_terracotta": { door: 148, trap: 149, icon: "textures/blocks/glazed_terracotta_light_blue" },
  "minecraft:light_blue_terracotta": { door: 149, trap: 150, icon: "textures/blocks/hardened_clay_stained_light_blue" },
  "minecraft:light_blue_wool": { door: 150, trap: 151, icon: "textures/blocks/wool_colored_light_blue" },
  "minecraft:light_gray_concrete": { door: 151, trap: 152, icon: "textures/blocks/concrete_silver" },
  "minecraft:light_gray_concrete_powder": { door: 152, trap: 153, icon: "textures/blocks/concrete_powder_silver" },
  "minecraft:light_gray_terracotta": { door: 153, trap: 154, icon: "textures/blocks/hardened_clay_stained_silver" },
  "minecraft:light_gray_wool": { door: 154, trap: 155, icon: "textures/blocks/wool_colored_silver" },
  "minecraft:lime_concrete": { door: 155, trap: 156, icon: "textures/blocks/concrete_lime" },
  "minecraft:lime_concrete_powder": { door: 156, trap: 157, icon: "textures/blocks/concrete_powder_lime" },
  "minecraft:lime_glazed_terracotta": { door: 157, trap: 158, icon: "textures/blocks/glazed_terracotta_lime" },
  "minecraft:lime_terracotta": { door: 158, trap: 159, icon: "textures/blocks/hardened_clay_stained_lime" },
  "minecraft:lime_wool": { door: 159, trap: 160, icon: "textures/blocks/wool_colored_lime" },
  "minecraft:lodestone": { door: 160, trap: 161, icon: "textures/blocks/lodestone_side" },
  "minecraft:magenta_concrete": { door: 161, trap: 162, icon: "textures/blocks/concrete_magenta" },
  "minecraft:magenta_concrete_powder": { door: 162, trap: 163, icon: "textures/blocks/concrete_powder_magenta" },
  "minecraft:magenta_glazed_terracotta": { door: 163, trap: 164, icon: "textures/blocks/glazed_terracotta_magenta" },
  "minecraft:magenta_terracotta": { door: 164, trap: 165, icon: "textures/blocks/hardened_clay_stained_magenta" },
  "minecraft:magenta_wool": { door: 165, trap: 166, icon: "textures/blocks/wool_colored_magenta" },
  "minecraft:mangrove_log": { door: 166, trap: 167, icon: "textures/blocks/mangrove_log_side" },
  "minecraft:mangrove_planks": { door: 167, trap: 168, icon: "textures/blocks/mangrove_planks" },
  "minecraft:mangrove_wood": { door: 166, trap: 169, icon: "textures/blocks/mangrove_log_side" },
  "minecraft:melon_block": { door: 168, trap: 170, icon: "textures/blocks/melon_side" },
  "minecraft:mossy_cobblestone": { door: 169, trap: 171, icon: "textures/blocks/cobblestone_mossy" },
  "minecraft:mossy_stone_bricks": { door: 137, trap: 137, icon: "textures/blocks/stonebrick_mossy" },
  "minecraft:mud": { door: 170, trap: 172, icon: "textures/blocks/mud" },
  "minecraft:nether_brick": { door: 171, trap: 173, icon: "textures/blocks/nether_brick" },
  "minecraft:nether_gold_ore": { door: 172, trap: 174, icon: "textures/blocks/nether_gold_ore" },
  "minecraft:netherite_block": { door: 173, trap: 175, icon: "textures/blocks/netherite_block" },
  "minecraft:netherrack": { door: 174, trap: 176, icon: "textures/blocks/netherrack" },
  "minecraft:oak_log": { door: 175, trap: 177, icon: "textures/blocks/log_oak" },
  "minecraft:oak_planks": { door: 176, trap: 178, icon: "textures/blocks/planks_oak" },
  "minecraft:oak_wood": { door: 175, trap: 179, icon: "textures/blocks/log_oak" },
  "minecraft:obsidian": { door: 177, trap: 180, icon: "textures/blocks/obsidian" },
  "minecraft:ochre_froglight": { door: 178, trap: 181, icon: "textures/blocks/ochre_froglight_side" },
  "minecraft:orange_concrete": { door: 179, trap: 182, icon: "textures/blocks/concrete_orange" },
  "minecraft:orange_concrete_powder": { door: 180, trap: 183, icon: "textures/blocks/concrete_powder_orange" },
  "minecraft:orange_glazed_terracotta": { door: 181, trap: 184, icon: "textures/blocks/glazed_terracotta_orange" },
  "minecraft:orange_terracotta": { door: 182, trap: 185, icon: "textures/blocks/hardened_clay_stained_orange" },
  "minecraft:orange_wool": { door: 183, trap: 186, icon: "textures/blocks/wool_colored_orange" },
  "minecraft:oxidized_chiseled_copper": { door: 184, trap: 187, icon: "textures/blocks/oxidized_chiseled_copper" },
  "minecraft:oxidized_copper": { door: 185, trap: 188, icon: "textures/blocks/oxidized_copper" },
  "minecraft:oxidized_copper_bulb": { door: 186, trap: 189, icon: "textures/blocks/oxidized_copper_bulb" },
  "minecraft:oxidized_copper_grate": { door: 187, trap: 190, icon: "textures/blocks/oxidized_copper_grate" },
  "minecraft:oxidized_cut_copper": { door: 188, trap: 191, icon: "textures/blocks/oxidized_cut_copper" },
  "minecraft:packed_mud": { door: 189, trap: 192, icon: "textures/blocks/packed_mud" },
  "minecraft:pale_oak_log": { door: 190, trap: 193, icon: "textures/blocks/pale_oak_log_side" },
  "minecraft:pale_oak_planks": { door: 191, trap: 194, icon: "textures/blocks/pale_oak_planks" },
  "minecraft:pale_oak_wood": { door: 190, trap: 195, icon: "textures/blocks/pale_oak_log_side" },
  "minecraft:pearlescent_froglight": { door: 192, trap: 196, icon: "textures/blocks/pearlescent_froglight_side" },
  "minecraft:pink_concrete": { door: 193, trap: 197, icon: "textures/blocks/concrete_pink" },
  "minecraft:pink_concrete_powder": { door: 194, trap: 198, icon: "textures/blocks/concrete_powder_pink" },
  "minecraft:pink_glazed_terracotta": { door: 195, trap: 199, icon: "textures/blocks/glazed_terracotta_pink" },
  "minecraft:pink_terracotta": { door: 196, trap: 200, icon: "textures/blocks/hardened_clay_stained_pink" },
  "minecraft:pink_wool": { door: 197, trap: 201, icon: "textures/blocks/wool_colored_pink" },
  "minecraft:polished_andesite": { door: 198, trap: 202, icon: "textures/blocks/stone_andesite_smooth" },
  "minecraft:polished_basalt": { door: 199, trap: 203, icon: "textures/blocks/polished_basalt_side" },
  "minecraft:polished_blackstone": { door: 200, trap: 204, icon: "textures/blocks/polished_blackstone" },
  "minecraft:polished_blackstone_bricks": { door: 201, trap: 205, icon: "textures/blocks/polished_blackstone_bricks" },
  "minecraft:polished_cinnabar": { door: 202, trap: 206, icon: "textures/blocks/polished_cinnabar" },
  "minecraft:polished_deepslate": { door: 203, trap: 207, icon: "textures/blocks/deepslate/polished_deepslate" },
  "minecraft:polished_diorite": { door: 204, trap: 208, icon: "textures/blocks/stone_diorite_smooth" },
  "minecraft:polished_granite": { door: 205, trap: 209, icon: "textures/blocks/stone_granite_smooth" },
  "minecraft:polished_sulfur": { door: 206, trap: 210, icon: "textures/blocks/polished_sulfur" },
  "minecraft:polished_tuff": { door: 207, trap: 211, icon: "textures/blocks/polished_tuff" },
  "minecraft:poplar_log": { door: 208, trap: 212, icon: "textures/blocks/poplar_log_side" },
  "minecraft:poplar_planks": { door: 209, trap: 213, icon: "textures/blocks/poplar_planks" },
  "minecraft:poplar_wood": { door: 208, trap: 214, icon: "textures/blocks/poplar_log_side" },
  "minecraft:potent_sulfur": { door: 210, trap: 215, icon: "textures/blocks/potent_sulfur" },
  "minecraft:prismarine_bricks": { door: 211, trap: 216, icon: "textures/blocks/prismarine_bricks" },
  "minecraft:pumpkin": { door: 37, trap: 37, icon: "textures/blocks/pumpkin_side" },
  "minecraft:purple_concrete": { door: 212, trap: 217, icon: "textures/blocks/concrete_purple" },
  "minecraft:purple_concrete_powder": { door: 213, trap: 218, icon: "textures/blocks/concrete_powder_purple" },
  "minecraft:purple_glazed_terracotta": { door: 214, trap: 219, icon: "textures/blocks/glazed_terracotta_purple" },
  "minecraft:purple_terracotta": { door: 215, trap: 220, icon: "textures/blocks/hardened_clay_stained_purple" },
  "minecraft:purple_wool": { door: 216, trap: 221, icon: "textures/blocks/wool_colored_purple" },
  "minecraft:purpur_block": { door: 217, trap: 222, icon: "textures/blocks/purpur_block" },
  "minecraft:purpur_pillar": { door: 218, trap: 223, icon: "textures/blocks/purpur_pillar" },
  "minecraft:quartz_block": { door: 219, trap: 224, icon: "textures/blocks/quartz_block_side" },
  "minecraft:quartz_bricks": { door: 220, trap: 225, icon: "textures/blocks/quartz_bricks" },
  "minecraft:quartz_ore": { door: 221, trap: 226, icon: "textures/blocks/quartz_ore" },
  "minecraft:quartz_pillar": { door: 222, trap: 227, icon: "textures/blocks/quartz_block_lines" },
  "minecraft:raw_copper_block": { door: 223, trap: 228, icon: "textures/blocks/raw_copper_block" },
  "minecraft:raw_gold_block": { door: 224, trap: 229, icon: "textures/blocks/raw_gold_block" },
  "minecraft:raw_iron_block": { door: 225, trap: 230, icon: "textures/blocks/raw_iron_block" },
  "minecraft:red_concrete": { door: 226, trap: 231, icon: "textures/blocks/concrete_red" },
  "minecraft:red_concrete_powder": { door: 227, trap: 232, icon: "textures/blocks/concrete_powder_red" },
  "minecraft:red_glazed_terracotta": { door: 228, trap: 233, icon: "textures/blocks/glazed_terracotta_red" },
  "minecraft:red_mushroom_block": { door: 30, trap: 30, icon: "textures/blocks/mushroom_block_inside" },
  "minecraft:red_nether_brick": { door: 229, trap: 234, icon: "textures/blocks/red_nether_brick" },
  "minecraft:red_sand": { door: 230, trap: 235, icon: "textures/blocks/red_sand" },
  "minecraft:red_sandstone": { door: 231, trap: 47, icon: "textures/blocks/red_sandstone_normal" },
  "minecraft:red_terracotta": { door: 232, trap: 236, icon: "textures/blocks/hardened_clay_stained_red" },
  "minecraft:red_wool": { door: 233, trap: 237, icon: "textures/blocks/wool_colored_red" },
  "minecraft:redstone_block": { door: 234, trap: 238, icon: "textures/blocks/redstone_block" },
  "minecraft:redstone_lamp": { door: 235, trap: 239, icon: "textures/blocks/redstone_lamp_off" },
  "minecraft:redstone_ore": { door: 236, trap: 240, icon: "textures/blocks/redstone_ore" },
  "minecraft:resin_block": { door: 237, trap: 241, icon: "textures/blocks/resin_block" },
  "minecraft:resin_bricks": { door: 238, trap: 242, icon: "textures/blocks/resin_bricks" },
  "minecraft:sand": { door: 239, trap: 243, icon: "textures/blocks/sand" },
  "minecraft:sandstone": { door: 240, trap: 49, icon: "textures/blocks/sandstone_normal" },
  "minecraft:shroomlight": { door: 241, trap: 244, icon: "textures/blocks/shroomlight" },
  "minecraft:silver_glazed_terracotta": { door: 242, trap: 245, icon: "textures/blocks/glazed_terracotta_silver" },
  "minecraft:slime": { door: 243, trap: 246, icon: "textures/blocks/slime" },
  "minecraft:smithing_table": { door: 244, trap: 247, icon: "textures/blocks/smithing_table_front" },
  "minecraft:smooth_basalt": { door: 245, trap: 248, icon: "textures/blocks/smooth_basalt" },
  "minecraft:smooth_quartz": { door: 246, trap: 249, icon: "textures/blocks/quartz_block_bottom" },
  "minecraft:smooth_red_sandstone": { door: 247, trap: 47, icon: "textures/blocks/red_sandstone_top" },
  "minecraft:smooth_sandstone": { door: 248, trap: 49, icon: "textures/blocks/sandstone_top" },
  "minecraft:smooth_stone": { door: 249, trap: 250, icon: "textures/blocks/stone_slab_top" },
  "minecraft:snow": { door: 250, trap: 251, icon: "textures/blocks/snow" },
  "minecraft:soul_sand": { door: 251, trap: 252, icon: "textures/blocks/soul_sand" },
  "minecraft:soul_soil": { door: 252, trap: 253, icon: "textures/blocks/soul_soil" },
  "minecraft:sponge": { door: 253, trap: 254, icon: "textures/blocks/sponge" },
  "minecraft:spruce_log": { door: 254, trap: 255, icon: "textures/blocks/log_spruce" },
  "minecraft:spruce_planks": { door: 255, trap: 256, icon: "textures/blocks/planks_spruce" },
  "minecraft:spruce_wood": { door: 254, trap: 257, icon: "textures/blocks/log_spruce" },
  "minecraft:stone": { door: 138, trap: 138, icon: "textures/blocks/stone" },
  "minecraft:stone_bricks": { door: 139, trap: 139, icon: "textures/blocks/stonebrick" },
  "minecraft:stripped_acacia_log": { door: 256, trap: 258, icon: "textures/blocks/stripped_acacia_log" },
  "minecraft:stripped_acacia_wood": { door: 256, trap: 259, icon: "textures/blocks/stripped_acacia_log" },
  "minecraft:stripped_birch_log": { door: 257, trap: 260, icon: "textures/blocks/stripped_birch_log" },
  "minecraft:stripped_birch_wood": { door: 257, trap: 261, icon: "textures/blocks/stripped_birch_log" },
  "minecraft:stripped_cherry_log": { door: 258, trap: 262, icon: "textures/blocks/stripped_cherry_log_side" },
  "minecraft:stripped_cherry_wood": { door: 258, trap: 263, icon: "textures/blocks/stripped_cherry_log_side" },
  "minecraft:stripped_crimson_hyphae": { door: 259, trap: 264, icon: "textures/blocks/huge_fungus/stripped_crimson_stem_side" },
  "minecraft:stripped_dark_oak_log": { door: 260, trap: 265, icon: "textures/blocks/stripped_dark_oak_log" },
  "minecraft:stripped_dark_oak_wood": { door: 260, trap: 266, icon: "textures/blocks/stripped_dark_oak_log" },
  "minecraft:stripped_jungle_log": { door: 261, trap: 267, icon: "textures/blocks/stripped_jungle_log" },
  "minecraft:stripped_jungle_wood": { door: 261, trap: 268, icon: "textures/blocks/stripped_jungle_log" },
  "minecraft:stripped_mangrove_log": { door: 262, trap: 269, icon: "textures/blocks/stripped_mangrove_log_side" },
  "minecraft:stripped_mangrove_wood": { door: 262, trap: 270, icon: "textures/blocks/stripped_mangrove_log_side" },
  "minecraft:stripped_oak_log": { door: 263, trap: 271, icon: "textures/blocks/stripped_oak_log" },
  "minecraft:stripped_oak_wood": { door: 263, trap: 272, icon: "textures/blocks/stripped_oak_log" },
  "minecraft:stripped_pale_oak_log": { door: 264, trap: 273, icon: "textures/blocks/stripped_pale_oak_log_side" },
  "minecraft:stripped_pale_oak_wood": { door: 264, trap: 274, icon: "textures/blocks/stripped_pale_oak_log_side" },
  "minecraft:stripped_poplar_log": { door: 265, trap: 275, icon: "textures/blocks/stripped_poplar_log_side" },
  "minecraft:stripped_poplar_wood": { door: 265, trap: 276, icon: "textures/blocks/stripped_poplar_log_side" },
  "minecraft:stripped_spruce_log": { door: 266, trap: 277, icon: "textures/blocks/stripped_spruce_log" },
  "minecraft:stripped_spruce_wood": { door: 266, trap: 278, icon: "textures/blocks/stripped_spruce_log" },
  "minecraft:stripped_warped_hyphae": { door: 267, trap: 279, icon: "textures/blocks/huge_fungus/stripped_warped_stem_side" },
  "minecraft:sulfur": { door: 268, trap: 280, icon: "textures/blocks/sulfur" },
  "minecraft:sulfur_bricks": { door: 269, trap: 281, icon: "textures/blocks/sulfur_bricks" },
  "minecraft:suspicious_gravel": { door: 270, trap: 282, icon: "textures/blocks/suspicious_gravel_0" },
  "minecraft:suspicious_sand": { door: 271, trap: 283, icon: "textures/blocks/suspicious_sand_0" },
  "minecraft:tube_coral_block": { door: 65, trap: 66, icon: "textures/blocks/coral_blue" },
  "minecraft:tuff": { door: 272, trap: 284, icon: "textures/blocks/tuff" },
  "minecraft:tuff_bricks": { door: 273, trap: 285, icon: "textures/blocks/tuff_bricks" },
  "minecraft:verdant_froglight": { door: 274, trap: 286, icon: "textures/blocks/verdant_froglight_side" },
  "minecraft:warped_nylium": { door: 275, trap: 287, icon: "textures/blocks/warped_nylium_side" },
  "minecraft:warped_planks": { door: 276, trap: 288, icon: "textures/blocks/huge_fungus/warped_planks" },
  "minecraft:warped_wart_block": { door: 277, trap: 289, icon: "textures/blocks/warped_wart_block" },
  "minecraft:waxed_chiseled_copper": { door: 41, trap: 42, icon: "textures/blocks/chiseled_copper" },
  "minecraft:waxed_copper": { door: 61, trap: 62, icon: "textures/blocks/copper_block" },
  "minecraft:waxed_copper_bulb": { door: 62, trap: 63, icon: "textures/blocks/copper_bulb" },
  "minecraft:waxed_copper_grate": { door: 63, trap: 64, icon: "textures/blocks/copper_grate" },
  "minecraft:waxed_cut_copper": { door: 74, trap: 75, icon: "textures/blocks/cut_copper" },
  "minecraft:waxed_exposed_chiseled_copper": { door: 110, trap: 110, icon: "textures/blocks/exposed_chiseled_copper" },
  "minecraft:waxed_exposed_copper": { door: 111, trap: 111, icon: "textures/blocks/exposed_copper" },
  "minecraft:waxed_exposed_copper_bulb": { door: 112, trap: 112, icon: "textures/blocks/exposed_copper_bulb" },
  "minecraft:waxed_exposed_copper_grate": { door: 113, trap: 113, icon: "textures/blocks/exposed_copper_grate" },
  "minecraft:waxed_exposed_cut_copper": { door: 114, trap: 114, icon: "textures/blocks/exposed_cut_copper" },
  "minecraft:waxed_oxidized_chiseled_copper": { door: 184, trap: 187, icon: "textures/blocks/oxidized_chiseled_copper" },
  "minecraft:waxed_oxidized_copper": { door: 185, trap: 188, icon: "textures/blocks/oxidized_copper" },
  "minecraft:waxed_oxidized_copper_bulb": { door: 186, trap: 189, icon: "textures/blocks/oxidized_copper_bulb" },
  "minecraft:waxed_oxidized_copper_grate": { door: 187, trap: 190, icon: "textures/blocks/oxidized_copper_grate" },
  "minecraft:waxed_oxidized_cut_copper": { door: 188, trap: 191, icon: "textures/blocks/oxidized_cut_copper" },
  "minecraft:waxed_weathered_chiseled_copper": { door: 278, trap: 290, icon: "textures/blocks/weathered_chiseled_copper" },
  "minecraft:waxed_weathered_copper": { door: 279, trap: 291, icon: "textures/blocks/weathered_copper" },
  "minecraft:waxed_weathered_copper_bulb": { door: 280, trap: 292, icon: "textures/blocks/weathered_copper_bulb" },
  "minecraft:waxed_weathered_copper_grate": { door: 281, trap: 293, icon: "textures/blocks/weathered_copper_grate" },
  "minecraft:waxed_weathered_cut_copper": { door: 282, trap: 294, icon: "textures/blocks/weathered_cut_copper" },
  "minecraft:weathered_chiseled_copper": { door: 278, trap: 290, icon: "textures/blocks/weathered_chiseled_copper" },
  "minecraft:weathered_copper": { door: 279, trap: 291, icon: "textures/blocks/weathered_copper" },
  "minecraft:weathered_copper_bulb": { door: 280, trap: 292, icon: "textures/blocks/weathered_copper_bulb" },
  "minecraft:weathered_copper_grate": { door: 281, trap: 293, icon: "textures/blocks/weathered_copper_grate" },
  "minecraft:weathered_cut_copper": { door: 282, trap: 294, icon: "textures/blocks/weathered_cut_copper" },
  "minecraft:wet_sponge": { door: 283, trap: 295, icon: "textures/blocks/sponge_wet" },
  "minecraft:white_concrete": { door: 284, trap: 296, icon: "textures/blocks/concrete_white" },
  "minecraft:white_concrete_powder": { door: 285, trap: 297, icon: "textures/blocks/concrete_powder_white" },
  "minecraft:white_glazed_terracotta": { door: 286, trap: 298, icon: "textures/blocks/glazed_terracotta_white" },
  "minecraft:white_terracotta": { door: 287, trap: 299, icon: "textures/blocks/hardened_clay_stained_white" },
  "minecraft:white_wool": { door: 288, trap: 300, icon: "textures/blocks/wool_colored_white" },
  "minecraft:yellow_concrete": { door: 289, trap: 301, icon: "textures/blocks/concrete_yellow" },
  "minecraft:yellow_concrete_powder": { door: 290, trap: 302, icon: "textures/blocks/concrete_powder_yellow" },
  "minecraft:yellow_glazed_terracotta": { door: 291, trap: 303, icon: "textures/blocks/glazed_terracotta_yellow" },
  "minecraft:yellow_terracotta": { door: 292, trap: 304, icon: "textures/blocks/hardened_clay_stained_yellow" },
  "minecraft:yellow_wool": { door: 293, trap: 305, icon: "textures/blocks/wool_colored_yellow" },
};

export const DOOR_ICONS: Record<string, string> = {
  "minecraft:acacia_door": "textures/items/door_acacia",
  "minecraft:bamboo_door": "textures/items/bamboo_door",
  "minecraft:birch_door": "textures/items/door_birch",
  "minecraft:cherry_door": "textures/items/cherry_door",
  "minecraft:copper_door": "textures/items/copper_door",
  "minecraft:crimson_door": "textures/items/crimson_door",
  "minecraft:dark_oak_door": "textures/items/door_dark_oak",
  "minecraft:exposed_copper_door": "textures/items/exposed_copper_door",
  "minecraft:iron_door": "textures/items/door_iron",
  "minecraft:jungle_door": "textures/items/door_jungle",
  "minecraft:mangrove_door": "textures/items/mangrove_door",
  "minecraft:oxidized_copper_door": "textures/items/oxidized_copper_door",
  "minecraft:pale_oak_door": "textures/items/pale_oak_door",
  "minecraft:poplar_door": "textures/items/poplar_door",
  "minecraft:spruce_door": "textures/items/door_spruce",
  "minecraft:warped_door": "textures/items/warped_door",
  "minecraft:weathered_copper_door": "textures/items/weathered_copper_door",
  "minecraft:wooden_door": "textures/items/door_wood",
  "minecraft:oak_door": "textures/items/door_wood"
};

export const TRAPDOOR_ICONS: Record<string, string> = {
  "minecraft:acacia_trapdoor": "textures/blocks/acacia_trapdoor",
  "minecraft:bamboo_trapdoor": "textures/blocks/bamboo_trapdoor",
  "minecraft:birch_trapdoor": "textures/blocks/birch_trapdoor",
  "minecraft:cherry_trapdoor": "textures/blocks/cherry_trapdoor",
  "minecraft:copper_trapdoor": "textures/blocks/copper_trapdoor",
  "minecraft:crimson_trapdoor": "textures/blocks/huge_fungus/crimson_trapdoor",
  "minecraft:dark_oak_trapdoor": "textures/blocks/dark_oak_trapdoor",
  "minecraft:exposed_copper_trapdoor": "textures/blocks/exposed_copper_trapdoor",
  "minecraft:iron_trapdoor": "textures/blocks/iron_trapdoor",
  "minecraft:jungle_trapdoor": "textures/blocks/jungle_trapdoor",
  "minecraft:mangrove_trapdoor": "textures/blocks/mangrove_trapdoor",
  "minecraft:oxidized_copper_trapdoor": "textures/blocks/oxidized_copper_trapdoor",
  "minecraft:pale_oak_trapdoor": "textures/blocks/pale_oak_trapdoor",
  "minecraft:poplar_trapdoor": "textures/blocks/poplar_trapdoor",
  "minecraft:spruce_trapdoor": "textures/blocks/spruce_trapdoor",
  "minecraft:trapdoor": "textures/blocks/trapdoor",
  "minecraft:warped_trapdoor": "textures/blocks/huge_fungus/warped_trapdoor",
  "minecraft:weathered_copper_trapdoor": "textures/blocks/weathered_copper_trapdoor",
  "minecraft:oak_trapdoor": "textures/blocks/trapdoor"
};

export interface IndexParts {
  block: number;
  a: number;
  b: number;
}

export function splitIndex(index: number): IndexParts {
  const within = index % 256;
  return { block: Math.floor(index / 256), a: Math.floor(within / 16), b: within % 16 };
}

export function joinIndex(block: number, a: number, b: number): number {
  return block * 256 + a * 16 + b;
}

export function isDoorItem(typeId: string): boolean {
  return typeId.startsWith("minecraft:") && typeId.endsWith("_door");
}

export function isTrapdoorItem(typeId: string): boolean {
  return typeId.startsWith("minecraft:") && typeId.endsWith("trapdoor");
}

export function metalKind(typeId: string): "wood" | "iron" {
  return typeId.includes("iron") || typeId.includes("copper") ? "iron" : "wood";
}

export function vanillaDoorIndex(kind: string, half: string): number {
  return (kind === "iron" ? 2 : 0) + (half === "upper" ? 1 : 0);
}

export function vanillaTrapdoorIndex(kind: string): number {
  return kind === "iron" ? 1 : 0;
}

export function isVanillaDoorIndex(index: number): boolean {
  return index < DOOR_VANILLA_COUNT;
}

export function isVanillaTrapdoorIndex(index: number): boolean {
  return index < TRAP_VANILLA_COUNT;
}

export function prettyName(typeId: string): string {
  const raw = typeId.includes(":") ? typeId.split(":")[1] : typeId;
  return raw
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function itemLabel(typeId: string): string {
  const entry = PAINTABLE[typeId];
  return entry ? DOOR_NAMES[entry.door] : prettyName(typeId);
}

export function iconFor(typeId: string): string | undefined {
  const entry = PAINTABLE[typeId];
  if (entry) {
    return entry.icon;
  }
  if (isDoorItem(typeId)) {
    return DOOR_ICONS[typeId] ?? "textures/items/door_wood";
  }
  if (isTrapdoorItem(typeId)) {
    return TRAPDOOR_ICONS[typeId] ?? "textures/blocks/trapdoor";
  }
  return undefined;
}
