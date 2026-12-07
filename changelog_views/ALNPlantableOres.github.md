# Changelog — ALN:PlantableOres

## [2.0.2] - 2026-12-07 - Normal Plant Behavior And Texture Fix

### Fixed
- **Overlapping textures**: Ore crops now use the single sided alpha test render method with no ambient occlusion or face dimming, which is what the cross model needs. This removes the flickering and overlapping look.

### Changed
- **Normal plant behavior**: Ore crops now carry the vanilla crop tag and only stay on farmland. Farmland with a crop is kept from drying into dirt, and the crop breaks and drops its loot when the farmland is trampled or removed.
- **Block format**: Ore crop blocks use format version 1.26.60, the pack's minimum game version, and the range form of block states.

<details>
<summary><b>2.0.x</b> (2 releases)</summary>

### [2.0.1] - 2026-12-07 - Double Harvest And Light Needs

#### Added
- **Double harvest**: The first shears harvest of each planted crop has a 10% chance to give double yield. Later harvests of the same crop are normal.
- **Light needs**: Every crop now has its own minimum and ideal light level (Coal 7/10, Iron 9/12, Gold 12/14, Redstone 4/8, Diamond 10/13, Emerald 12/14) on top of its own growth speed.

#### Changed
- **Block state**: Ore crop blocks gain an `aln:regrown` state that remembers whether a crop was already harvested.

### [2.0.0] - 2026-12-07 - Farmland And Shears

#### Changed
- **Plant on farmland**: Seeds are now planted on normal farmland. Nutrient Soil and its recipe are removed.
- **Shears harvest**: Right-click a mature crop with shears to collect its ore. Each harvest uses 1 shears durability, and the crop regrows from its third stage instead of starting over.
- **Unique plants**: Every ore crop has its own plant style with four redrawn growth stages: Coal fern, Iron reeds, Gold bloom, Redstone vine, Diamond crystals and Emerald clover.

#### Removed
- **Nutrient Soil**: The block, its recipe and its textures are gone. Raising the version to 2 also drops any Nutrient Soil already placed in a world.

</details>

<details>
<summary><b>1.0.x</b> (2 releases)</summary>

### [1.0.1] - 2026-12-07 - Custom Component Fix

#### Fixed
- **Loads on current Minecraft**: Ore crops and seeds now attach the `aln:ore_crop` and `aln:ore_seed` custom components directly in `components` instead of the removed `minecraft:custom_components` list. Crops, seeds and their icons parse again.
- **Nutrient Soil**: Added the missing geometry so the block loads, which also restores the Nutrient Soil crafting recipe.

### [1.0.0] - 2026-12-07 - Cultivatable Mineral Flora

#### Added
- **Ore Seeds**: Mining Coal, Iron, Gold, Redstone, Diamond or Emerald Ore with a pickaxe can drop the matching seed. Gold Seeds also drop from Nether Gold Ore.
- **Nutrient Soil**: Craft 2 Nutrient Soil from Dirt, Bone Meal and a Clay Ball. Seeds can only be planted on its top face.
- **Six Ore Crops**: Each crop grows through four visible stages with its own 16x16 pixel art, from a sprout to a mature plant with a mineral cluster.
- **Light and Water Growth**: Crops need bright light to grow and grow faster with water within 3 blocks of the soil. Diamond and Emerald crops grow slowest.
- **Harvesting**: Right-click a mature crop to collect its ore and sometimes a seed. The crop returns to a sprout.
- **Crop Sounds**: Custom planting, growing and harvesting sounds. Restart Minecraft fully once so the new sounds load.

</details>
