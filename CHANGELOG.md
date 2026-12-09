# Repo Changelog (spec ledger)

One entry per delivered spec, newest first. `## [vN]` is the spec number (`spec_vN.txt`); the next spec is `REPO_VERSION` + 1. Pack release notes live in each pack's own `CHANGELOG.md`, never here.

---

## [v393] - 2026-12-09 - Safety Update

**Spec**: spec_v393.txt | **Target**: MCPEDL/Addons/ALNMysteryCreeper | **Files edited**: 8

### Fixed
- **Safety Fixes Included**: Falling-block cleanup spares existing terrain, temporary traps clear after rejoining, and summoned mobs are limited.

## [v392] - 2026-12-09 - Mystery Overload

**Spec**: spec_v392.txt | **Target**: MCPEDL/Addons/ALNMysteryCreeper | **Files edited**: 7

### Added
- **142 New Outcomes**: 173 total, including Falling Anvils, TNT From Above, Cluster Explosion, Five Creeper Reunion, Rainbow Sheep Disco, Pumpkin Head and Raid Party.

### Fixed
- **Baby Zombie Ambush**: Spawns with the baby spawn event option, with a fallback, and armor is equipped by command.

## 2026-12-09 - New Addon ALNMysteryCreeper

### Added
- **ALNMysteryCreeper**: New addon project created from a pack script.

## 2026-12-09 - New Script ALN-AlphabetGone

### Added
- **ALN-AlphabetGone**: New script project created from a pack script.

## [v391] - 2026-12-07 - Normal Plant Behavior And Texture Fix

**Spec**: spec_v391.txt | **Target**: MCPEDL/Addons/ALNPlantableOres | **Files edited**: 9

### Fixed
- **Overlapping textures**: Ore crops now use the single sided alpha test render method with no ambient occlusion or face dimming, which is what the cross model needs. This removes the flickering and overlapping look.

### Changed
- **Normal plant behavior**: Ore crops now carry the vanilla crop tag and only stay on farmland. Farmland with a crop is kept from drying into dirt, and the crop breaks and drops its loot when the farmland is trampled or removed.
- **Block format**: Ore crop blocks use format version 1.26.60, the pack's minimum game version, and the range form of block states.

## [v390] - 2026-12-07 - Double Harvest And Light Needs

**Spec**: spec_v390.txt | **Target**: MCPEDL/Addons/ALNPlantableOres | **Files edited**: 13

### Added
- **Double harvest**: The first shears harvest of each planted crop has a 10% chance to give double yield. Later harvests of the same crop are normal.
- **Light needs**: Every crop now has its own minimum and ideal light level (Coal 7/10, Iron 9/12, Gold 12/14, Redstone 4/8, Diamond 10/13, Emerald 12/14) on top of its own growth speed.

### Changed
- **Block state**: Ore crop blocks gain an `aln:regrown` state that remembers whether a crop was already harvested.

## [v389] - 2026-12-07 - Farmland And Shears

**Spec**: spec_v389.txt | **Target**: MCPEDL/Addons/ALNPlantableOres | **Files edited**: 14

### Changed
- **Plant on farmland**: Seeds are now planted on normal farmland. Nutrient Soil and its recipe are removed.
- **Shears harvest**: Right-click a mature crop with shears to collect its ore. Each harvest uses 1 shears durability, and the crop regrows from its third stage instead of starting over.
- **Unique plants**: Every ore crop has its own plant style with four redrawn growth stages: Coal fern, Iron reeds, Gold bloom, Redstone vine, Diamond crystals and Emerald clover.

### Removed
- **Nutrient Soil**: The block, its recipe and its textures are gone. Raising the version to 2 also drops any Nutrient Soil already placed in a world.

## [v388] - 2026-12-07 - Custom Component Fix

**Spec**: spec_v388.txt | **Target**: MCPEDL/Addons/ALNPlantableOres | **Files edited**: 14

### Fixed
- **Loads on current Minecraft**: Ore crops and seeds now attach the `aln:ore_crop` and `aln:ore_seed` custom components directly in `components` instead of the removed `minecraft:custom_components` list. Crops, seeds and their icons parse again.
- **Nutrient Soil**: Added the missing geometry so the block loads, which also restores the Nutrient Soil crafting recipe.

## 2026-12-07 - New Addon ALNPlantableOres

### Added
- **ALNPlantableOres**: New addon project created from a pack script.

## [v387] - 2026-12-07 - Geode Art and Loot Chances

**Spec**: spec_v387.txt | **Target**: MCPEDL/Addons/ALNOreGeode | **Files edited**: 14

### Improved & Balanced
- **Lower bonus drops**: Every extra item in a Geode now has a chance below 5% (0.5% to 4%). Each Geode still always drops its own main resource.
- **New Geode artwork**: All ten Geode icons and the thrown Geode are redrawn at 32x32 as a rough stone shell with a cream calcite ring and an ore-colored core, lit from the top left.

## [v386] - 2026-12-07 - Mount Jump and Step Height

**Spec**: spec_v386.txt | **Target**: MCPEDL/Addons/Monster-Companions | **Files edited**: 10

### Added

- **Jumping on mounts**: Pressing jump while riding a tamed Spider, Cave Spider, Ravager, Iron Golem, Hoglin, Zoglin, Breeze or Warden now makes it jump instead of dismounting you.
- **Step height**: Ridden ground mounts now walk up a full block without needing to jump.

## [v385] - 2026-12-07 - Vanilla Taming Effect

**Spec**: spec_v385.txt | **Target**: MCPEDL/Addons/Monster-Companions | **Files edited**: 36

### Improved & Balanced

- **Taming effect**: Taming a mob now uses the normal Minecraft taming effect. The extra totem sparkle and level-up sound are gone.

## [v384] - 2026-12-07 - Helmet Interaction Fix

**Spec**: spec_v384.txt | **Target**: MCPEDL/Addons/Monster-Companions | **Files edited**: 6

### Fixed

- **Tamed undead companions**: Tamed Zombies, Drowned, Husks, Skeletons and Strays now load correctly, and tapping them with a helmet puts it on as described.

## [v383] - 2026-12-07 - Improved Spawn Rates

**Spec**: spec_v383.txt | **Target**: MCPEDL/Script/ALNSpawnControl | **Files edited**: 8

### Added
- **Spawn Boost**: A new Spawn Boost menu multiplies enabled mobs. Each time an enabled mob spawns, extra copies appear at the same spot. Pick a default multiplier from x1 to x6.
- **Per-Mob Multipliers**: Every mob group has its own boost screen to give single mobs a different multiplier. Disabled mobs are hidden there.
- **Nearby Limit**: Choose how many of the same mob may be within 32 blocks before the boost stops adding copies (4 to 40).
- **Boost Dashboard Lines**: The dashboard shows whether Spawn Boost is on, its default multiplier and how many extra mobs it added this session.

### Improved & Balanced
- **Safe Defaults**: Spawn Boost is off by default. Bosses, Villager, golems, raid mobs, Allay, Bee, Shulker, Creaking, Slime and Magma Cube are never boosted.

## [v382] - 2026-12-07 - Helmets, Slimes and Creaking

**Spec**: spec_v382.txt | **Target**: MCPEDL/Addons/Monster-Companions | **Files edited**: 11

### Added

- **Helmets for undead companions**: Hold a helmet and tap your tamed Zombie, Drowned, Husk, Skeleton or Stray to put it on. Touch controls show a Put on helmet button.
- **Tameable Creaking**: Feed a Creaking a Primal Beast Biscuit for a 50% chance to tame it. A tamed Creaking follows and defends you, keeps moving when you look at it, and has 20 health.

### Fixed

- **Tamed Slimes and Magma Cubes**: They now damage hostile mobs. Before, they only hit players and golems, so they never hurt the monsters they fought.

## [v381] - 2026-12-06 - Hinge Attaches to Blocks

**Spec**: spec_v381.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 4

### Fixed
- **Hinge placement**: The hinge of a side trapdoor now attaches to a block beside it instead of empty space. When only one side has a block, the hinge goes on that side. With a block on both sides or on neither, the half of the block face you click still decides. A neighboring side trapdoor still gives the opposite hinge for double doors.

## [v380] - 2026-12-06 - North and South Placement Facing

**Spec**: spec_v380.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 14

### Fixed
- **North and south placement**: Side trapdoors placed facing north or south now sit on the same edge of the block as the east and west ones, with the hinge on the same side. Open panels and their hitboxes follow. East and west are unchanged.

## [v379] - 2026-12-06 - North and South Hinge Texture

**Spec**: spec_v379.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 2

### Fixed
- **Hinge texture direction**: Side trapdoors that run east to west, closed when facing north or south and open when facing east or west, now show the hinge pieces on the correct end. Panels that run north to south are unchanged.

## [v378] - 2026-12-06 - Hinge Texture Direction

**Spec**: spec_v378.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 15

### Fixed
- **Hinge texture**: The hinge pieces of the vanilla trapdoor texture now sit on the hinge edge of each side trapdoor, the edge that touches the neighboring block or the other panel of a double door, closed or open and for both hinge sides. Opening, hitboxes and redstone are unchanged.

## [v377] - 2026-12-06 - Door Placement Facing

**Spec**: spec_v377.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 15

### Fixed
- **Placement facing**: The closed panel now sits on the opposite edge of the block from before, matching where a vanilla door sits. Hinge side, double doors and opening are unchanged.

## [v376] - 2026-12-06 - Door Placement and Trapdoor Textures

**Spec**: spec_v376.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 5

### Improved & Balanced
- **Door-style hinge**: The hinge now follows where you click, left or right half of the block face, like a vanilla door. A neighboring side trapdoor still gives the opposite hinge for double doors. Sneaking no longer changes the hinge.
- **Trapdoor textures**: The 13 side trapdoors now use the vanilla trapdoor texture of their wood instead of the door textures.

## [v375] - 2026-12-06 - Side Trapdoor Group

**Spec**: spec_v375.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 16

### Added
- **Side Trapdoors group**: The 13 side trapdoors now sit together in their own expandable group in the Construction tab. Vanilla trapdoors are not touched or moved.

### Fixed
- **Side trapdoor loading**: Collision boxes now use the `origin`/`size` form, so the blocks no longer need the Upcoming Creator Features experiment and load with their crafting recipes.

## [v374] - 2026-12-06 - Side Trapdoor Component Fix

**Spec**: spec_v374.txt | **Target**: MCPEDL/Addons/ALNSideTrapdoors | **Files edited**: 14

### Fixed
- **Side trapdoor loading**: The `aln:side_trapdoor` script component is now listed directly in each block's `components`, the form block format 1.21.90 and newer expects, so the 13 side trapdoors and their crafting recipes can load again.

## 2026-12-06 - New Addon ALNSideTrapdoors

### Added
- **ALNSideTrapdoors**: New addon project created from a pack script.

## [v373] - 2026-12-06 - Biscuit Recipe Unlock Fix

**Spec**: spec_v373.txt | **Target**: MCPEDL/Addons/Monster-Companions | **Files edited**: 3

### Fixed

- **Biscuit recipes**: The Primal Beast Biscuit and Golden Beast Biscuit recipes now use the current recipe format, so the game accepts them and unlocks them from the start.

## [v372] - 2026-12-06 - Button Names Fix

**Spec**: spec_v372.txt | **Target**: MCPEDL/Addons/Tameable-Companion-Fox | **Files edited**: 2

### Fixed

- **Button Names**: The Give Tool, Take Tool, Pet and Play buttons showed raw text like "action.interact.fox_pet". The Behavior Pack now requires its Resource Pack, so the button names always load.

## [v371] - 2026-12-06 - Companion Stability Fixes

**Spec**: spec_v371.txt | **Target**: MCPEDL/Addons/Monster-Companions | **Files edited**: 35

### Fixed

- **Companions no longer vanish**: Tamed mobs that could disappear when you traveled far away now stay in the world until they are defeated.
- **Fall damage**: Tamed Blazes, Ghasts, Magma Cubes, Snow Golems, Iron Golems and Breezes take no fall damage again, like their wild versions.
- **Tamed Creeper and Wither**: A tamed Creeper again reacts to lightning instead of being hurt by it, and a tamed Wither again ignores damage from undead mobs.
- **Golden Beast Biscuit**: It now fully heals every companion, including the Piglin Brute, Iron Golem, Ravager, Warden and Wither.
- **Sit and stay**: Rideable and flying companions always follow you, as described, and no longer switch to sitting.
- **Companion family**: A tamed Breeze, Wither Skeleton, Warden and Wither are now classed as companions like every other tamed mob, so they are no longer counted as wild monsters.

### Improved & Balanced

- **Taming note**: The description now says that mobs already in a world before the pack was added may not be tameable.

## [v370] - 2026-12-06 - Ore Geodes

**Spec**: spec_v370.txt | **Target**: MCPEDL/Addons/ALNOreGeode | **Files edited**: 51

### Added
- **Ten ore Geodes**: Coal, Iron, Copper, Gold, Redstone, Lapis Lazuli, Diamond, Emerald, Quartz, and Ancient Debris each have their own Geode with its own icon.
- **Ore-specific loot**: Each Geode always drops its own resource and has a percentage chance of other ores, ingots, and gems. A Coal Geode always drops Coal and has a 10% chance of Raw Iron.

### Improved & Balanced
- **Ores always give a Geode**: Mining an ore in survival mode now gives its Geode every time instead of a 15% chance, and the normal ore drop is replaced. Silk Touch and creative mode keep the normal behavior.
- **New Geode artwork**: Geode icons and the thrown Geode use Minecraft-style 16x16 pixel art.
- **Ore Geode replaced**: The single Ore Geode and its shared random loot are removed in favor of the ten ore Geodes.

### Fixed
- **Items next to ores**: Mining an ore no longer removes unrelated items lying next to it. Only that ore's own normal drop is replaced.

## 2026-12-06 - New Script ALNSneakKillAura

### Added
- **ALNSneakKillAura**: New script project created from a pack script.

## 2026-12-04 - New Addon More Pets

### Added
- **More Pets**: New addon project created from a pack script.

## [v369] - 2026-12-04 - Fox Care and Balance

**Spec**: spec_v369.txt | **Target**: MCPEDL/Addons/Tameable-Companion-Fox | **Files edited**: 4

### Added

- **More Toys**: Feathers and string now work for playing with your fox, as well as sticks.

### Improved & Balanced

- **Axe Damage**: A fox holding an axe now deals 6 to 10 damage, down from 7 to 11, so axes no longer outclass swords.
- **Pet and Take Tool**: Petting now works only on a fox with no tool, and sneaking with an empty hand on an armed fox always takes its tool back.
- **Pack Description**: The Behavior Pack description now mentions petting and play.

## [v368] - 2026-12-04 - Pet and Play

**Spec**: spec_v368.txt | **Target**: MCPEDL/Addons/Tameable-Companion-Fox | **Files edited**: 4

### Added

- **Petting**: Sneak and interact with your own unarmed fox using an empty hand to pet it. Hearts appear and the fox makes a happy sound.
- **Playtime**: Interact with your own fox while holding a stick to play. The fox hops, hearts appear, and it runs faster for 6 seconds. The stick is not used up.
- **Prompts**: The new actions show Pet and Play prompts on touch controls.

## [v367] - 2026-12-04 - Blaze Powder Recipe

**Spec**: spec_v367.txt | **Target**: MCPEDL/Addons/ALNHarderEnderEye | **Files edited**: 3

### Improved & Balanced
- **Blaze Powder Replaces Rabbit's Foot**: The Eye of Ender recipe now uses Blaze Powder in the bottom-left slot instead of Rabbit's Foot. Rabbit's Foot is no longer needed.

## 2026-12-04 - New Addon ALNHarderEnderEye

### Added
- **ALNHarderEnderEye**: New addon project created from a pack script.

## 2026-12-04 - New Script Confetti Creeper

### Added
- **Confetti Creeper**: New script project created from a pack script.

## [v366] - 2026-12-03 - Safer Door Painting

**Spec**: spec_v366.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 4

### Fixed
- **Door painting**: If painting a door fails partway, the door now goes back to how it was instead of being left half painted.
- **Missing paint sets**: If a door or trapdoor paint set does not load, the Paintbrush now says which one is missing instead of a general paint error.
- **Broken powered doors**: Breaking a powered painted door or trapdoor now clears its saved redstone state, so a door placed there later starts clean.

## [v365] - 2026-12-03 - Simple Names and Silent Commands

**Spec**: spec_v365.txt | **Target**: MCPEDL/Script/Command-Vault | **Files edited**: 2

### Improved & Balanced
- **Simple Names**: Saved and preset commands now show just their name in the menus and the action bar, without the raw command text.
- **Silent Commands**: Command feedback no longer fills the chat when a command runs from the vault.
- **Copy and Paste Hints**: The Copy Code and Paste Code screens now explain how to copy and paste the code.

## [v364] - 2026-12-03 - Repeat, Saved Commands and Copy Codes

**Spec**: spec_v364.txt | **Target**: MCPEDL/Script/Command-Vault | **Files edited**: 6

### Added
- **Repeat Toggle**: Execute and Saved Commands screens can repeat a command a set number of times, or until stopped, with a seconds delay. A Stop Repeat button appears in the vault while a repeat runs.
- **Saved Commands Button**: 19 ready-made survival commands (heal, hunger, night vision, time, weather, keep inventory and more) you can run directly or add to your vault.
- **Copy Code and Paste Code**: Export your saved commands as one text code and paste it in another world to restore them, adding to or replacing the current list.

### Improved & Balanced
- **Auto Close**: Executing a command now closes the menu instead of returning to it.

## 2026-12-02 - New Addon ALNOreGeode

### Added
- **ALNOreGeode**: New addon project created from a pack script.

## [v363] - 2026-12-02 - Brush And Grass

**Spec**: spec_v363.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 5

### Improved & Balanced
- **Paintbrush icon**: The Paintbrush icon is redrawn as a diagonal brush with a wooden handle, a metal band with rivets and a paint-dipped tip.

### Fixed
- **Brush messages**: Sneak-clicking a block the brush cannot paint no longer causes script errors. The message shows on the action bar again.
- **Grass Block paint**: Paint made with Grass Block now uses the same green textures the game shows for the Grass Block in your inventory. Blocks already painted with it update by themselves.

## [v362] - 2026-12-02 - Doors Load

**Spec**: spec_v362.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 7

### Fixed
- **Doors and trapdoors**: Painted doors and trapdoors load again, so the Paintbrush can paint them. Their collision shape used the old format.
- **Redstone**: Painted doors and trapdoors now load with the redstone component, so they can follow redstone power.

## [v361] - 2026-12-02 - Brush Checks

**Spec**: spec_v361.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 4

### Improved & Balanced
- **Brush messages**: The brush now shows a message when a block is not paintable, when painted blocks did not load, or when painting fails.

### Fixed
- **Redstone start**: If the redstone hook is not available, doors and trapdoors still register and can be painted.

## [v360] - 2026-12-02 - Full Blocks

**Spec**: spec_v360.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 14

### Added
- **Grass Block**: Grass Block can now be used as paint.
- **Supported list**: All paint blocks are now listed in one file.

### Improved & Balanced
- **Full blocks only**: Slabs, stairs, fences, plants, buttons and other partial blocks can no longer be used as paint. Doors already painted with them keep their look.

### Fixed
- **Paintbrush**: The Paintbrush works again. The redstone update needed a newer pack format, so doors and trapdoors did not load. The pack now needs Minecraft 1.26.60 or newer.
- **Paint name**: The brush message now shows the right block name.

## [v359] - 2026-12-02 - Redstone

**Spec**: spec_v359.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 16

### Added
- **Redstone**: Painted doors and trapdoors open and close with redstone power.

### Fixed
- **Painted glass vanishing**: Painted glass shows again. Replace glass painted in v10 and v11.

## [v358] - 2026-12-02 - Shifter Names And Sound Fix

**Spec**: spec_v358.txt | **Target**: MCPEDL/Maps/OneBlock-Void-Survival | **Files edited**: 11

### Improved & Balanced

- **Readable Item Names In The Shifter Menu**: The Dimension Shifter trade menu now shows capitalized item and payment names, for example "Iron Ingot", "Golden Apple" and "Bottle o' Enchanting", instead of lowercase names.
- **Clearer Pack Description**: The pack description shown in the game now lists the main features: the regenerating block, phases, 43 mystery islands and the Dimension Shifter.

### Fixed

- **Liquid Protection Sound**: The warning sound played when pouring liquid onto the OneBlock core now uses its intended volume and pitch.

## [v357] - 2026-12-01 - Shifter Variety

**Spec**: spec_v357.txt | **Target**: MCPEDL/Maps/OneBlock-Void-Survival | **Files edited**: 8

### Improved & Balanced

- **Five Different Offers Per Visit**: The Dimension Shifter no longer offers the same item twice in one visit. Each of the 5 offers is now a different item.
- **End Legendary Offer**: In the End, the Legendary tier now sells a Netherite Ingot instead of a second Elytra, which is already offered at the Fabled tier.

## [v356] - 2026-12-01 - Safe Blocks

**Spec**: spec_v356.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 14

### Added
- **Explosion drops**: Painted doors, trapdoors and glass now drop their item when blown up.

### Improved & Balanced
- **Pack text**: The pack description no longer mentions the Door Painter.

### Fixed
- **Pistons**: Pistons can no longer move or destroy painted blocks.

## [v355] - 2026-12-01 - Clean Glass

**Spec**: spec_v355.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 14

### Added
- **Clear a side**: Paint a Glass side with Glass to remove its paint.

### Improved & Balanced
- **One painted glass block**: Glass painted with different blocks now joins together. Replace glass painted before this update.

### Fixed
- **Inner frames**: Faces between painted glass blocks and against solid blocks are hidden.
- **Doors and trapdoors**: The back side no longer shows through see-through paint.

## [v354] - 2026-12-01 - One-Way Glass

**Spec**: spec_v354.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 12

### Added
- **One-way glass**: Paint any side of a Glass block, one side or several.

### Improved & Balanced
- **Brush message**: The failure message now says block instead of door.

### Fixed
- **Door position**: A painted door now stays on the same side of its space instead of turning. Replace doors painted before this update.

## [v353] - 2026-12-01 - Hotbar Paint

**Spec**: spec_v353.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 15

### Added
- **Any block**: Over 1,000 vanilla blocks can now be used as paint, including slabs, stairs, glass and more.

### Improved & Balanced
- **Hotbar paint**: The brush now paints with the block in the hotbar slot to the right of it. You no longer click a block to copy it.

### Fixed
- **Door type**: The half you don't paint now keeps the look of its own door type instead of turning into an oak door.
- **Sneak and click**: Sneaking with the brush no longer opens or closes the door.
- **Brush name**: The Paintbrush now shows its proper name.

## [v352] - 2026-12-01 - Paintbrush

**Spec**: spec_v352.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 15

### Added
- **Paintbrush**: Right-click a block to copy it as the paint color, then sneak and right-click a door or trapdoor to paint it.
- **Vanilla drops**: Breaking a painted door or trapdoor drops the original vanilla item.

### Improved & Balanced
- **Door Painter replaced**: The Door Painter block and its screen are gone. Use the Paintbrush instead.
- **Painted doors**: Painted doors keep the direction, open state and hinge side of the door they replace.

## [v351] - 2026-11-30 - Box Bar and Sneak Refill

**Spec**: spec_v351.txt | **Target**: MCPEDL/Addons/ALNDoubleJump | **Files edited**: 4

### Added
- **Sneak Refill**: Sneaking on the ground refills boosts twice as fast, so a boost returns in 2.5 seconds instead of 5.

### Improved & Balanced
- **Box Bar**: The Boost Count bar now shows five boxes instead of five vertical lines.

## [v350] - 2026-11-30 - HUD Black Box Fix

**Spec**: spec_v350.txt | **Target**: MCPEDL/Addons/ALNDoubleJump | **Files edited**: 2

### Fixed
- **Black Box**: Hid the small dark box that stayed in the middle of the screen behind the Boost Count label.

### Improved & Balanced
- **Boost Count Label**: Moved the label lower so it sits below the coordinates and days count.

## [v349] - 2026-11-30 - Entrance Fanfare

**Spec**: spec_v349.txt | **Target**: MCPEDL/Addons/ALNTriviaBot | **Files edited**: 8

### Added
- **Entrance Fanfare**: A new game-show entrance sound plays for every player within 40 blocks when a bot arrives, with a rising drum roll, a brass hit, a cymbal crash and sparkling bells.

### Improved & Balanced
- **Single Arrival Sound**: Sky visits no longer play the short alert chime on arrival. The chime still plays when a bot opens a question.

## [v348] - 2026-11-30 - Mob Surprises

**Spec**: spec_v348.txt | **Target**: MCPEDL/Addons/ALNTriviaBot | **Files edited**: 7

### Added
- **37 Mob Consequences**: A wrong answer can now spawn surprise mobs around you: raining creepers, a zombie jockey, a spider jockey, zombies, skeletons, spiders, silverfish, endermites, phantoms, slimes, bats and a crowd of friendly animals such as chickens, cows, pigs, sheep, frogs, cats and pandas.
- **Temporary Mobs**: Every spawned mob is tagged, limited to 10 per event and removed after a short time without drops. Raining creepers vanish before they can explode. Leftover mobs are cleaned up when the world loads or a player first spawns.

### Improved & Balanced
- **93 Consequences In Total**: The 56 potion-effect consequences stay and share the same random pool with the new mob ones.

## [v347] - 2026-11-30 - More Rewards and Consequences

**Spec**: spec_v347.txt | **Target**: MCPEDL/Addons/ALNTriviaBot | **Files edited**: 5

### Added
- **59 Rewards**: Correct answers now draw from 59 weighted rewards, including food, ores, tools, Ender Pearls, Totems of Undying and a rare Music Disc.
- **56 Consequences**: A wrong answer or timeout now gives one of 56 random, harmless consequences, each with its own name, chat line, effects, sound and particles.

### Fixed
- **Reward Skipped On Sound Error**: A failed sound no longer cancels the reward or the consequence.

## [v346] - 2026-11-30 - Unkillable Host and Hermitcraft Inspiration

**Spec**: spec_v346.txt | **Target**: MCPEDL/Addons/ALNTriviaBot | **Files edited**: 5

### Added
- **Hermitcraft Inspiration**: The description now says the bot is inspired by the Hermitcraft Trivia Bot.
- **Hermitcraft Disclaimer**: Added a disclaimer that this add-on is inspired by the YouTubers called HermitCraft and is not affiliated with or endorsed by them.
- **About Hooks**: Added the hook questions "How well do you know Hermitcraft? How well do you know Minecraft?" to the About section.

### Improved & Balanced
- **Cannot Be Killed**: The bot is now fire immune, never drowns or suffocates and has a very large health pool on top of ignoring all damage. If it ever falls out of the world it is lifted back up.

## [v345] - 2026-11-30 - Follow and Sky Visits

**Spec**: spec_v345.txt | **Target**: MCPEDL/Addons/ALNTriviaBot | **Files edited**: 11

### Added
- **Following Bot**: The bot sometimes floats along behind a nearby player.
- **Sky Visits**: Now and then the bot hovers down from the sky beside you with a quiz.
- **Reward and Wrong Animations**: The bot cheers with bouncing rings and raised arms on a correct answer and shakes its head sadly on a wrong one.
- **Hover Away**: After every quiz the bot spins upward and vanishes.

### Improved & Balanced
- **30 Second Timer**: You have 30 seconds to answer and the time left shows above your hotbar. Closing the question does not stop the clock, and a timeout counts as a wrong answer.
- **Reopen Question**: Interact with the bot to bring the question back.

## [v344] - 2026-11-30 - HUD Label Fix

**Spec**: spec_v344.txt | **Target**: MCPEDL/Addons/ALNDoubleJump | **Files edited**: 4

### Fixed
- **Boost Count Label**: Rewrote the label's HUD file with valid bindings so the label shows under the coordinates and days count and the title text no longer appears in the middle of the screen.

## [v343] - 2026-11-30 - HUD Label

**Spec**: spec_v343.txt | **Target**: MCPEDL/Addons/ALNDoubleJump | **Files edited**: 7

### Improved & Balanced
- **Boost Count Label**: The label now sits in the top-left corner under the coordinates and days count, drawn by a new resource pack instead of the action bar, so other packs' action bar text no longer replaces it.

## 2026-11-30 - New Addon ALNDoubleJump

### Added
- **ALNDoubleJump**: New addon project created from a pack script.

## [v342] - 2026-11-29 - Currency Block Shop and Demand Selling

**Spec**: spec_v342.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Added
- **Currency Blocks section**: the 30 Currency Blocks can now be bought as building blocks once they are unlocked. They cannot be sold back, so they work as a Coin sink for the endgame.
- **Session earnings**: the Ledger shows how many Coins you earned this session and the rate per hour.
- **Phase info**: the Ledger shows the core phase, the shared breaks left until the next phase, and the Bedrock countdown.
- **Recent searches**: Search remembers your last five searches and lets you pick one from a list.
- **Cooldown sound**: a sound plays when the core comes back after a cooldown.

### Improved & Balanced
- **Sell demand**: selling a lot of one item lowers its sell price, down to 40 percent, and it recovers over time like buy prices.
- **Rare price climb**: rarer supplies rise faster per purchase than common ones.
- **Shared cooldown**: the 50-break limit now grows with the number of players online, so a busy server is not paused constantly.
- **Cleaner sell list**: Spawn Eggs and Currency Blocks no longer appear in the sell and lock lists.
- **Script notes**: the script notes file in the pack was refreshed to match the current scripts.

## 2026-11-29 - New Addon ALNTriviaBot

### Added
- **ALNTriviaBot**: New addon project created from a pack script.

## [v341] - 2026-11-29 - Workstation Screen

**Spec**: spec_v341.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 8

### Added
- **Anvil-style look**: The Door Painter screen now looks like the vanilla Anvil screen, with a title bar, a summary bar, framed slots with a gold highlight on the selected slot, and plus and arrow signs between the slots.

### Improved & Balanced
- **Screen stays open**: The screen stays open after each tap until you close it.
- **Anvil sound**: Taking the painted item plays the anvil sound.

### Fixed
- **Chat messages**: Removed the last chat messages from the Door Painter.

## [v340] - 2026-11-29 - Markers, Filters and Preview

**Spec**: spec_v340.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 15

### Added
- **Receiver Bands**: Every container linked to a registered Hopper now wears a band in that Hopper's color, so you can see which containers belong to which Hopper.
- **Link Preview**: Sneak and right-click a registered Hopper with its Linked Wireless Remote to list its linked containers, their coordinates and their filters.
- **Receiver Filters**: Limit a linked container to chosen items. Put the item in the hotbar slot to the right of the Linked Remote, then sneak and right-click the container. A blank Wireless Remote in that slot clears the filter.

### Improved & Balanced
- **Filters Skip Ahead**: An item that no container accepts stays in the Hopper while the other items keep moving.
- **Clean Unlinking**: Unlinking or breaking a container, or unregistering its Hopper, clears its filter and band.

## [v339] - 2026-11-29 - Toggle Overlay

**Spec**: spec_v339.txt | **Target**: MCPEDL/Addons/Light-Hostile-Overlay | **Files edited**: 21

### Added
- **Toggle**: Run /aln:light on to keep the light numbers following you and /aln:light off to hide them. Each player has their own switch.
### Improved & Balanced
- **Flat Numbers**: The numbers now lie flat one pixel above each floor block instead of floating, and the overlay shows the 300 nearest blocks.

## [v338] - 2026-11-29 - Command Fix

**Spec**: spec_v338.txt | **Target**: MCPEDL/Addons/Light-Hostile-Overlay | **Files edited**: 2

### Fixed
- **Command**: The overlay starts with the command /aln:light, because the chat message trigger is pre-release only and stopped the pack from loading. No cheats are needed.

## 2026-11-28 - New Addon ALNAutoDoorCloser

### Added
- **ALNAutoDoorCloser**: New addon project created from a pack script.

## [v337] - 2026-11-28 - Band Colors

**Spec**: spec_v337.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 12

### Added
- **Band Colors**: Each newly registered Hopper gets a different band color from a set of 12, so you can tell your Hoppers apart at a glance.
- **Color on the Remote**: The Linked Wireless Remote's tooltip and the registration message name the band color of its Hopper.

### Improved & Balanced
- **Older Bands**: Hoppers registered before this update get a color automatically the next time they are checked.

## [v336] - 2026-11-28 - Normal Hopper Speed

**Spec**: spec_v336.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 5

### Improved & Balanced
- **Normal Hopper Speed**: A registered Hopper now moves one item at a time at the same pace as a normal Hopper, instead of emptying itself every game tick.

## [v335] - 2026-11-28 - Hopper Band

**Spec**: spec_v335.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 15

### Added
- **Registered Hopper Band**: A blue band now wraps around the body of a registered Hopper. It appears the moment you register the Hopper, even before you link any container.

### Improved & Balanced
- **Band Instead of Flames**: The floating blue flame ring is replaced by the band.
- **Unregister Cleans Up**: Right-clicking a registered Hopper with its Linked Remote now unregisters it, clears its links and removes its band.
- **Safer Remotes**: A Linked Remote for a Hopper that is no longer registered is cleared instead of registering the Hopper again.

### Fixed
- **Hoppers Without Containers**: A registered Hopper is now remembered even when no container is linked to it yet.

## [v334] - 2026-11-28 - Ring, Redstone Lock and Names

**Spec**: spec_v334.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 9

### Added
- **Registered Hopper Ring**: A registered Hopper now shows a blue ring of flames above it, so you can tell which Hoppers are wireless.
- **Redstone Lock**: A registered Hopper stops sending while it is powered by redstone, like a normal Hopper.

### Improved & Balanced
- **Instant Delivery**: Items now leave a registered Hopper on every game tick instead of four times per second.
- **One Remote in the Inventory**: Only the Wireless Remote is listed in the creative inventory. The Linked Wireless Remote appears only after you register a Hopper.

### Fixed
- **Item Names**: The Wireless Remote and the Linked Wireless Remote now show their proper names instead of a raw identifier.

## [v333] - 2026-11-28 - Everything Paintable

**Spec**: spec_v333.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 16

### Added
- **Inventory in the Anvil screen**: The Door Painter screen now shows your own inventory under the slot row. Tap a slot, then tap an item to fill it.
- **Painted Trapdoor**: Trapdoors can be painted with one block and show that block's top view.
- **Every full block**: Any full vanilla block can now be painted onto a door or trapdoor.

### Improved & Balanced
- **Door textures**: Painted doors use the side view of the chosen block.

### Fixed
- **Chat messages**: Removed the debug messages that appeared in chat.

## 2026-11-28 - New Addon Light Hostile Overlay

### Added
- **Light Hostile Overlay**: New addon project created from a pack script.

## [v332] - 2026-11-28 - Wireless Remote Rework

**Spec**: spec_v332.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 17

### Added
- **Linked Wireless Remote**: Right-click any Hopper with the Wireless Remote to register it. The Remote gets a new texture and shows which Hopper it controls.
- **Hopper Registration**: Right-click the registered Hopper again with its Linked Remote to turn it back into a blank Remote.

### Improved & Balanced
- **Any Hopper Sends**: A normal Hopper is now the sender. Items it takes in are delivered to every linked Chest, Barrel or Hopper about four times per second.
- **Wireless Hopper Block Removed**: The custom block and its recipe are gone. Wireless Hopper blocks already placed in a world disappear.
- **Link Rules**: A sending Hopper cannot be a receiver, and a Hopper cannot be its own receiver.

## [v331] - 2026-11-28 - Direct Inventory Delivery

**Spec**: spec_v331.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 6

### Improved & Balanced
- **Kit delivery**: The filled shulker box now goes straight into your inventory, with no chest or dropped items.

## [v330] - 2026-11-28 - Sizes and Smoother Bodies

**Spec**: spec_v330.txt | **Target**: MCPEDL/Addons/Serpent-Realms | **Files edited**: 14

### Added
- **Size Variety**: Every snake now spawns as a hatchling, normal, large or giant, from about 0.6x up to 1.8x its normal size.

### Improved & Balanced
- **Smoother Bodies**: Snakes now have 24 to 32 body segments instead of 12 to 14, so they bend and slither more like real snakes.
- **Tapered Shape**: The neck narrows and the tail tapers smoothly to a thin tip.
- **Python Belly**: A larger part of the python's body now swells after a meal, with a smooth bulge.
- **Health**: Health now scales with size, so a giant snake is much tougher than a hatchling.

## [v329] - 2026-11-28 - Block Loading Fix

**Spec**: spec_v329.txt | **Target**: MCPEDL/Addons/ALN-Wireless-Hopper | **Files edited**: 2

### Fixed
- **Wireless Hopper Not Appearing**: The Wireless Hopper now loads correctly in the world, and its crafting recipe works again.

## 2026-11-28 - New Addon ALN Wireless Hopper

### Added
- **ALN Wireless Hopper**: New addon project created from a pack script.

## [v328] - 2026-11-28 - Anvil Screen

**Spec**: spec_v328.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 6

### Added
- **Anvil-style screen**: The Door Painter now opens a custom screen with Door, Bottom Block, Top Block and Result slots, each showing an item icon.

### Improved & Balanced
- **Item picker**: Choosing an item shows a scrolling list with icons, and Empty slot clears a slot.

## [v327] - 2026-11-28 - Painted Door Fix

**Spec**: spec_v327.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 5

### Fixed
- **Painted Door item**: Taking the result in the Door Painter no longer fails, and the painted door keeps its bottom and top blocks.

## [v326] - 2026-11-28 - Right-Click Fix

**Spec**: spec_v326.txt | **Target**: MCPEDL/Addons/ALNCamouflageDoors | **Files edited**: 10

### Added
- **Chat diagnostics**: The add-on posts a start-up check result when you join and a chat message for each Door Painter and Painted Door step, so a failing step shows up in chat.

### Fixed
- **Door Painter menu**: Right-clicking the Door Painter now opens the paint menu.
- **Painted Door**: Right-clicking a placed Painted Door now opens and closes it.
- **Silent failures**: Menu, placing and opening errors now report the failing step instead of doing nothing.

## [v325] - 2026-11-27 - Clear View

**Spec**: spec_v325.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 41

### Improved & Balanced
- **Lighter particles**: All particle sprites are about 40 percent smaller and fewer particles are drawn, so the effects no longer cover the screen.
- **Clear view**: The charging sphere now floats 3.2 blocks ahead instead of 2.4, and the long energy arms from your shoulders are removed. The energy hands stay, with fewer fingers.
- **Density setting**: A single FX_DENSITY value in the elements script (0.6 now, 1 for the full effect) controls how many of the charge, orb and impact particles are drawn.

## [v324] - 2026-11-27 - Working Trades

**Spec**: spec_v324.txt | **Target**: MCPEDL/Maps/ALN-LegendaryPiglin | **Files edited**: 2

### Fixed
- **Bartering**: The Legendary One now accepts a Gold Ingot: hold one and interact with him, or throw it near him, and he admires it before handing over his trade.

## [v323] - 2026-11-27 - Legendary Station

**Spec**: spec_v323.txt | **Target**: MCPEDL/Maps/ALN-LegendaryPiglin | **Files edited**: 7

### Improved & Balanced
- **Island Height**: The OneBlock island now sits at height 64 like every ALN map, with spawn standing on top of the block.
- **Pre-built Merchant**: The Legendary One now arrives as a named merchant at his blackstone station.

## [v322] - 2026-11-27 - Craftable OP Book

**Spec**: spec_v322.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 6

### Added
- **OP book recipe**: Craft the book from 1 Book, 4 Diamonds and 4 Netherite Ingots.

### Improved & Balanced
- **No free book**: The pack no longer gives the OP book when you join.

## [v321] - 2026-11-27 - Elytra and Supplies Kit

**Spec**: spec_v321.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 6

### Added
- **Elytra**: The armor box now holds an elytra with Unbreaking and Mending.
- **Supplies kit**: A new Supplies button gives long flight rockets, totems, food, arrows, experience bottles and utility tools.

## [v320] - 2026-11-27 - More Weapons and Tools

**Spec**: spec_v320.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 4

### Added
- **New gear**: The tools box now holds hoes, tridents, crossbows, a mace and a spear, for 17 items in total.

### Improved & Balanced
- **Balance**: Most enchantments are level 255, while Riptide, Loyalty, Quick Charge, Wind Burst and Lunge stay at 3.

## [v319] - 2026-11-27 - Full Enchantment Kits

**Spec**: spec_v319.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 5

### Added
- **More enchantments**: Gear now carries Mending, Feather Falling and the other enchantments that fit each piece. The Mending bow and Infinity bow are separate.
- **Paired copies**: Pickaxe, axe and shovel come in Fortune and Silk Touch versions, and boots in Depth Strider and Frost Walker versions.

### Improved & Balanced
- **Movement and push limits**: Knockback, Punch and the boot and legging movement enchantments stay at normal levels.

## [v318] - 2026-11-27 - Shulker Box Drop

**Spec**: spec_v318.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 5

### Fixed
- **Kit delivery**: The filled shulker box now drops straight to you so you can pick it up.

## [v317] - 2026-11-27 - Menu Command and Delivery Fix

**Spec**: spec_v317.txt | **Target**: MCPEDL/Addons/ALNOpCodex | **Files edited**: 6

### Added
- **Menu command**: Typing /aln:alnop opens the OP book menu without the book.

### Improved & Balanced
- **Plain menu buttons**: Menu buttons no longer show emojis.
- **OP book**: A player who joins without the book receives a new one.

### Fixed
- **Kit delivery**: The pack now waits longer for a kit before reporting that it failed.

## 2026-11-27 - New Addon ALNOpCodex

### Added
- **ALNOpCodex**: New addon project created from a pack script.

## [v316] - 2026-11-27 - Element Particles

**Spec**: spec_v316.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 24

### Added
- **Element particles**: Each of the ten spheres now has its own particle shapes and motion, 20 new particle designs in total, used for the charge rings, the core, the orb sparks and the impact burst.
- **Crosshair sphere**: The charging sphere now sits at the center of your crosshair and the orb launches from that point.

### Improved & Balanced
- **Energy arms**: The energy arms from your shoulders now use more points so they read as a line reaching the sphere.

## [v315] - 2026-11-27 - Icon Projectile

**Spec**: spec_v315.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 15

### Added
- **Icon projectile**: The flying orb is now drawn as the sphere's own icon texture instead of the generic glowing blob.

### Improved & Balanced
- **No gravity**: Orbs are no longer pulled down. Quick releases fly straight, and Blaze Solar and Terra Quake fly straight while Frost Nova now glides in a gentle wave.
- **Unlimited range**: Orbs keep flying until they hit something, with a 5 minute safety limit so stray orbs do not pile up.

## [v314] - 2026-11-27 - Floating Item Display and Click to Insert

**Spec**: spec_v314.txt | **Target**: MCPEDL/Addons/ALNLootSpawner-Arcane-Relic-Duplicator | **Files edited**: 3

### Added
- **Floating item display**: The inserted item now floats, spins and bobs inside the glass case, and spins faster as the next duplicate gets closer.
- **Click to insert and remove**: Interact with an empty Loot Spawner while holding an item to insert it, and interact with it again to take the item back out.
### Improved & Balanced
- **Status panel**: Sneak and interact with a filled Loot Spawner to open the status panel, which still shows the item, rarity, progress and countdown.
### Fixed
- **Stray blocks**: Interacting with the Loot Spawner while holding a block no longer places that block beside it.
- **Break safety**: Breaking a Loot Spawner is now saved immediately, so the template item cannot drop twice if the world is closed right afterward.

## 2026-11-27 - New Addon Serpent Realms

### Added
- **Serpent Realms**: New addon project created from a pack script.

## 2026-11-27 - New Addon ALNUncraftableCraftable

### Added
- **ALNUncraftableCraftable**: New addon project created from a pack script.

## 2026-11-27 - New Addon ALNCamouflageDoors

### Added
- **ALNCamouflageDoors**: New addon project created from a pack script.

## [v313] - 2026-11-27 - Bedrock Structure and NBT Support

**Spec**: spec_v313.txt | **Target**: repo | **Files edited**: 6

### Added
- **Bedrock Structure Support**: Added support for `.mcstructure` and raw `.nbt` files under `behavior_pack/structures/` across all project types.
- **NBT Structural Validation**: Added zero-dependency little-endian NBT parsing in `build_payload.py` to validate headers, format versions, and compound tag trees.
- **Structure Self-Tests**: Added end-to-end tests in `selftest_project_types.py` verifying acceptance of valid structures and rejection of truncated, wrongly placed, or corrupted files.

### Improved
- **Documentation Standards**: Updated `INSTRUCTIONS.md` (v47) and `PACK_GENERATOR_INSTRUCTIONS.md` (v42) with structure placement rules, size caps (2 MB), and gameplay limits.
- **Folder Structure Reference**: Updated `docs/bedrock-guide.md` to formally document `behavior_pack/structures/`.

## 2026-11-26 - New Map ALN-LegendaryPiglin

### Added
- **ALN-LegendaryPiglin**: New map project created from a pack script.

## [v312] - 2026-11-26 - Biome Fix and Aurora Palette

**Spec**: spec_v312.txt | **Target**: MCPEDL/Addons/ALNAuroraBorealis | **Files edited**: 100

### Added
- **Aurora Palette**: Up to 47 Overworld biomes get an emerald, cyan or violet sky tint, with a matching haze at the edge of your view distance.
- **Tinted Water**: Water surfaces match the biome's aurora color.
- **Pack Icon**: A pixel-art aurora over snowy peaks shows in the pack list.

### Fixed
- **Biome Tints**: The sky, haze and water tints now load in game; they were stored where Minecraft does not read them.

## 2026-11-26 - New Addon ALNAuroraBorealis

### Added
- **ALNAuroraBorealis**: New addon project created from a pack script.

## 2026-11-26 - New Addon ALN HyperPipes

### Added
- **ALN HyperPipes**: New addon project created from a pack script.

## [v311] - 2026-11-26 - Scroll Retexture

**Spec**: spec_v311.txt | **Target**: MCPEDL/Addons/ALNWarpScrolls | **Files edited**: 2

### Improved & Balanced
- **Warp Scroll texture**: Redrawn as a tilted parchment scroll with curled ends, a purple band, a gold-framed gem and a purple glow outline.

## [v310] - 2026-11-26 - Crafting Recipe and Hub Settings

**Spec**: spec_v310.txt | **Target**: MCPEDL/Addons/Smart-Tool-Hub | **Files edited**: 5

### Added
- **Crafting recipe**: The Tool Hub can be crafted with a diamond, 4 iron ingots and 4 redstone. The recipe is always unlocked.
- **More Hub settings**: New toggles for keeping your current tool, skipping swords while mining, natural trees only, and requiring the Hub in the offhand for Tree Capitator and Domino Ore Miner. New sliders set the maximum blocks for each.
- **Status message**: An action bar message shows when the Tool Hub enters or leaves the offhand.

### Improved & Balanced
- **Swap delay**: After a swap, the same tool type waits 5 ticks before it can swap again, so a block is not re-swapped while you break it.

## [v309] - 2026-11-26 - Per-Tick Auto Switch

**Spec**: spec_v309.txt | **Target**: MCPEDL/Addons/Smart-Tool-Hub | **Files edited**: 4

### Improved & Balanced
- **Per-tick Auto Switch**: While you keep mining, Auto Switch re-checks the block under your crosshair every tick and switches to the best tool.

## 2026-11-26 - New Addon Smart Tool Hub

### Added
- **Smart Tool Hub**: New addon project created from a pack script.

## [v308] - 2026-11-26 - Cooldown Bedrock and Market Search

**Spec**: spec_v308.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 33

### Added
- **Cooldown Bedrock**: after every 50 core breaks the core turns into Bedrock for 30 seconds, with a countdown on screen, so the Coins cannot be farmed without a pause.
- **Phase countdown**: every time the shared progress reaches a new phase, the core turns into Bedrock for 1 minute with a countdown before the next block appears.
- **Market Search**: a new Search button in the Ledger finds any unlocked supply by name and lets you buy it from the results. Locked supplies are not listed.

### Improved & Balanced
- **Break time**: Currency Blocks take about 25 percent longer to break, now from 0.5 to 2.2 seconds, still the same with any tool or bare hands.

## [v307] - 2026-11-26 - Natural Market Currency Blocks

**Spec**: spec_v307.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 36

### Added
- **Currency Blocks**: the central block is now 30 custom banknote-style blocks, numbered 1 to 30, one per tier. Each has its own break time, from 0.4 to 1.7 seconds, and it is the same with any tool or bare hands.
- **Market demand**: every supply gets more expensive as it is bought. Each bundle bought raises that item's price by about 15 percent, up to 12 times the normal price, and a red percentage shows the current rise. Prices fall back by half every 8 to 25 minutes, and rare items take longer to settle.
- **New natural supplies**: Raw Iron, Raw Copper, Raw Gold, Raw Beef, Raw Porkchop, Raw Chicken, Raw Mutton, Raw Rabbit, Raw Cod and Raw Salmon.

### Improved & Balanced
- **Natural supplies only**: the market no longer sells crafted items such as tools, weapons, planks, ingots, cooked food, redstone parts, glass or bricks. The Tools & Gear, Combat and Redstone sections are gone and Building Blocks is now Natural Blocks.
- **Tool wear**: breaking the core costs more tool durability on higher Currency Blocks, from 1 to 3 times the usual amount.
- **Prices**: late-tier supplies cost more to match the new Coin income and break times.
- **Locked by default**: the Trident, Elytra and Totem of Undying start locked in the sell list.

### Fixed
- **Old core blocks**: a vanilla core block already in an existing world still pays Coins when broken and is then replaced by a Currency Block.

## [v306] - 2026-11-26 - Flight Paths and Energy Hands

**Spec**: spec_v306.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 5

### Added
- **Flight paths**: Each of the ten spheres now flies its own path, from a spiral and a zigzag to arcs, homing, a wobble, a side curve and a speed-up.
- **Energy hands**: Glowing particle hands and arms now appear on both sides of the sphere while you charge, so it looks held in two hands.

### Improved & Balanced
- **Sphere position**: The charging sphere and the launch point now sit in front of your chest instead of beside your right hand.
- **Chrono Stasis speed**: The orb now starts at about 40 percent of its old speed and speeds up in flight.

## [v305] - 2026-11-26 - Add Inventory Icon for Recipe Diagram

**Spec**: spec_v305.txt | **Target**: MCPEDL/Addons/ALNLootSpawner-Arcane-Relic-Duplicator | **Files edited**: 2

### Added
- **Inventory icon**: Added an inventory-style icon of the Loot Spawner so its crafting recipe diagram can be built for the pack page.

## [v304] - 2026-11-26 - Sponges Simplified

**Spec**: spec_v304.txt | **Target**: MCPEDL/Addons/OP-Sponge | **Files edited**: 9

### Removed

- **Sponge books**: Super Sponge I to X Book and Extreme Sponge I Book, with their crafting recipes and the chest loot changes. Chests use the game's normal loot again.
- **Super Sponges and Extreme Sponge**: all ten Super Sponges, the Extreme Sponge, their Water-Filled versions, recipes, names and icons.

### Changed

- **OP Sponge**: It is now the only sponge. Choose Normal, Extremely or Unlimited power with the pack subpacks.

## [v303] - 2026-11-26 - Letter S Flicker Fix

**Spec**: spec_v303.txt | **Target**: MCPEDL/Addons/OP-Sponge | **Files edited**: 2

### Fixed

- **Letter S**: The S layer now sits a little further off the sponge surface, so it no longer flickers.

## [v302] - 2026-11-26 - Power Levels And Water Recheck

**Spec**: spec_v302.txt | **Target**: MCPEDL/Addons/OP-Sponge | **Files edited**: 8

### Added

- **Power Levels**: Three subpacks for the OP Sponge. Normal OP absorbs up to 256 water blocks, Extremely OP up to 1,024, and Unlimited OP has no block limit. Unlimited OP is the default. Choose one in the pack settings.

### Fixed

- **Sponges**: After draining, every sponge now re-checks the cleared cells up to 3 times and removes water that flowed back in.

## [v301] - 2026-11-26 - Ally Combat Fix

**Spec**: spec_v301.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 3

### Fixed
- **Spectral Ally**: The spirit now seeks out and attacks nearby monsters itself instead of relying on its AI, which did not attack.

## [v300] - 2026-11-26 - Island Protection and Co-op

**Spec**: spec_v300.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 12

### Added
- **Island Protection**: Only the owner, co-op members and trusted players can build, break or use blocks on an island.
- **Visit Requests**: Players can ask an online island owner for a visit from Friends & Co-op or the Top Islands page. Owners accept or decline.
- **Trusted Players**: Island owners can trust up to eight players to build on their island.
- **Co-op Islands**: Up to four players can share one island and one phase. Invited players join from the startup window, keep their own coins and split phase rewards.
- **Gifts**: Players can send ALN Coins or items to any island player, online or offline.
- **Buy Requests**: Players can post requests with a price, hold their coins until another player fills it, and get a refund if it expires or is cancelled.
- **Daily Trade Bonus**: The first sale to another player each day earns bonus ALN Coins, with a larger bonus when the buyer's island has a different trait.

## [v299] - 2026-11-26 - Beacon Gate Model

**Spec**: spec_v299.txt | **Target**: MCPEDL/Addons/ALNWarpScrolls | **Files edited**: 4

### Added
- **Beacon Gate model**: The block now has a custom 3D model with a gold plinth, four obsidian pillars topped with gold and amethyst, gold rails and a floating crystal.

## [v298] - 2026-11-26 - Channel Cancel and Full Blackout

**Spec**: spec_v298.txt | **Target**: MCPEDL/Addons/ALNWarpScrolls | **Files edited**: 6

### Added
- **Channel cancel**: Moving during the 3-second charge now interrupts the warp. The scroll is kept, the Nausea and the charge sound stop, and the eyelids open.

### Improved & Balanced
- **Full-screen blackout**: The eyelid screen now reaches past the screen edges, and a black veil fades in over the whole screen as the eyelids close.

## [v297] - 2026-11-26 - Light Beam

**Spec**: spec_v297.txt | **Target**: MCPEDL/Addons/ALNWarpScrolls | **Files edited**: 5

### Added
- **Light beam**: A pillar of light shoots up from you while the scroll charges, and a second beam shines over the Beacon Gate for a couple of seconds after you arrive.

## [v296] - 2026-11-26 - Recall Sphere and Eyelid Screen

**Spec**: spec_v296.txt | **Target**: MCPEDL/Addons/ALNWarpScrolls | **Files edited**: 6

### Added
- **Recall sphere**: A hollow sphere of portal particles now rises from your feet to above your head while the scroll charges, and a second sphere rises around you on arrival.
- **Eyelid screen**: Your eyelids slowly close over the screen during the 3-second charge and snap open when you arrive.

### Improved & Balanced
- **Stronger Nausea**: The Nausea applied during the warp now uses a higher strength setting.

## 2026-11-25 - New Script ALN QualityOfLife Part 2

### Added
- **ALN QualityOfLife Part 2**: New script project created from a pack script.

## 2026-11-25 - New Addon ALNWarpScrolls

### Added
- **ALNWarpScrolls**: New addon project created from a pack script.

## [v295] - 2026-11-25 - Soul Lantern Expansion

**Spec**: spec_v295.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 22

### Added
- **More mobs**: Ten more mobs get their own lantern icon and spirit figure: Cat, Horse, Bee, Axolotl, Fox, Witch, Slime, Ghast, Rabbit, and Polar Bear.

### Improved & Balanced
- **Lantern icons**: Every lantern icon is now 32x32.

### Fixed
- **Spectral Ally**: The spirit no longer turns on you if you hit it.
- **Release**: The lantern now checks that the mob appeared before it empties, and a lantern whose soul is gone is emptied instead of staying stuck.

## [v294] - 2026-11-25 - Go Home, Top Islands and Offer Expiry

**Spec**: spec_v294.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 6

### Added
- **Go Home Button**: The TRADERS Item menu has a Go Home button that teleports you to your island, with a 60 second cooldown.
- **Top Islands Page**: A new page ranks islands by OneBlock breaks and shows each island's phase and your own rank.
- **Phase Rewards**: The first time an island reaches a new phase, its owner earns 25 ALN Coins multiplied by the phase number.
- **Bonus Drop Notice**: A bonus drop now shows its name on the action bar and plays a sound for the player who broke the block.
- **Offer Expiry**: Offers that do not sell return their items to the seller after about 7 days.
### Fixed
- **Creative Market Sale**: Creative mode players can no longer sell items to the market.

## [v293] - 2026-11-25 - Letter S And Waterlogged Blocks

**Spec**: spec_v293.txt | **Target**: MCPEDL/Addons/OP-Sponge | **Files edited**: 9

### Changed

- **Textures**: Back to the vanilla sponge textures. The OP Sponge and the Water-Filled OP Sponge now show a letter S on every side.
- **Sponges**: Every sponge now also drains water inside waterlogged blocks, such as stairs and slabs.

### Removed

- The v5 gold and blue sponge textures.

## [v292] - 2026-11-25 - Sponge Fix And New Textures

**Spec**: spec_v292.txt | **Target**: MCPEDL/Addons/OP-Sponge | **Files edited**: 5

### Fixed

- **OP Sponge**: Water is now removed while the sponge scans, so you see it draining right away instead of waiting for the whole scan to finish. Big oceans now use much less memory.

### Added

- **Textures**: New 64x64 pixel textures for the dry and the water-filled sponge (gold with a diamond sparkle, and a wet blue version). All sponge tiers share them.

## [v291] - 2026-11-25 - Translucent Glass and Redrawn Textures

**Spec**: spec_v291.txt | **Target**: MCPEDL/Addons/ALNLootSpawner-Arcane-Relic-Duplicator | **Files edited**: 4

### Fixed
- **See-through glass**: The glass panes are translucent again, and the lid is now a gilded rim around a glass top, so the base core can be seen inside the case.
- **Textures**: The frame, glass and core textures were redrawn with even gold trim, amethyst studs and corner gems, a vanilla-style glass sheen, and a centered rune pad on the base.

## [v290] - 2026-11-25 - Ten Spheres

**Spec**: spec_v290.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 30

### Added
- **Five new spheres**: Players can craft Terra Quake, Toxic Bloom, Gravity Warp, Life Bloom and Chrono Stasis spheres, each with its own recipe, color, icon and impact effect.
- **New sounds**: Each new sphere has its own charge, burst, launch and impact sound, 20 more in total.
- **Cooldown**: Each sphere now has a 3 second cooldown after a shot, and the action bar shows the time left.
- **Sweet spot**: Releasing between 50 and 62 ticks gives full power and a 25 percent larger blast.

### Improved & Balanced
- **32x32 textures**: All sphere icons and the orb texture are redrawn at 32x32 with shading and an element detail on each.
- **Overcharge**: Holding past the sweet spot now weakens the shot over 3 seconds down to 40 percent power, with the sphere shrinking and the charge tone falling in pitch.
- **Action bar**: The charge display now shows the current power percentage.

## [v289] - 2026-11-24 - Unlimited OP Sponge

**Spec**: spec_v289.txt | **Target**: MCPEDL/Addons/OP-Sponge | **Files edited**: 3

### Changed

- **OP Sponge**: It now absorbs all the connected water around it instead of stopping at 256 water blocks and 16 blocks of reach. Water in chunks that are not loaded is not reached.

## [v288] - 2026-11-24 - Ally Speed

**Spec**: spec_v288.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 2

### Fixed
- **Spectral Ally**: The floating spirit now moves at Allay-like speed instead of flying too fast.

## [v287] - 2026-11-24 - Versioning Clarification and Instruction File Fixes

**Spec**: spec_v287.txt | **Target**: repo | **Files edited**: 2

### Added
- **Versioning Rule Clarification**: Section 1.3 now explicitly separates Bedrock manifest format (`[X, Y, Z]` / `"X.Y.Z"`) from per-pack user-facing format (`vX`).
- **CHANGELOG Heading Standard**: `DOCS_RULES.md` template and `scripts/doc_template.py` accept `## [vX]` as the canonical changelog heading format.
### Fixed
- **Duplicate Section Heading**: `INSTRUCTIONS.md` had two `### 1.15` headings. Custom Sounds stays 1.15; Bedrock Developer Role → 1.16; Documentation Lookup → 1.17. All cross-references updated.
- **`doc_template.py` Changelog Validator**: `vtuple()` strips leading `v`/`V`; `check_changelog()` regex accepts `## [vX]`; version comparison uses normalized tuples.
- **`PACK_GENERATOR_INSTRUCTIONS.md` Sync**: Section 1.3, section numbers (1.16, 1.17), and cross-references updated to match `INSTRUCTIONS.md`.

## [v286] - 2026-11-24 - Sneak Controls

**Spec**: spec_v286.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 19

### Improved & Balanced
- **Controls**: Sneak and interact with a mob to seal it, sneak and click to release it, and use the lantern to call or recall the Spectral Ally.

## [v285] - 2026-11-24 - No-UI Update

**Spec**: spec_v285.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 23

### Added
- **Mob lanterns**: Each kind of captured mob gives the Soul-Bound lantern its own icon.

### Improved & Balanced
- **Controls**: The Spirit menu and sneaking are gone. Interact with a mob to seal it, tap to release it, and hold to call or recall the Spectral Ally.
- **Spectral Ally**: The spirit now floats like an Allay, each lantern has one spirit, and the recharge is 10 seconds. A Kamikaze Spirit shrinks after exploding and slowly grows back.

## [v284] - 2026-11-24 - Workflow Hardening and Delete Toolchain Sync

**Spec**: spec_v284.txt | **Target**: repo | **Files edited**: 12

### Fixed & Hardened
- **Base64 Importer Workflow Crash**: Added fallback wildcard handler to `case "$MODE"` in `.github/workflows/create-project-from-base64.yml`, preventing unbound variable failures under `set -u` when default `auto` mode is used. Switched direct push to `git_push_retry.py`.
- **Delete Project Completeness**: Updated `scripts/delete_project.py` and `.github/workflows/delete-project.yml` to purge orphaned `Package/<name>.listing.md`, `MCPEDL/AI Review/<name>.*` files, and `MCPEDL/README.md` catalog rows when a package is removed.
- **Workflow Push Retries**: Upgraded `.github/workflows/sync-oneblock-progression.yml`, `optimize-images.yml`, `generate-recipe-images.yml`, and `register-curseforge-id.yml` to use `git_push_retry.py` across current branches instead of bare/hardcoded pushes.
- **Publish Workflow MCPEDL Sync**: Added `scripts/build_mcpedl_readme.py` execution to `.github/workflows/publish-curseforge.yml` so `MCPEDL/README.md` stays synchronized on pack publishing.
- **Test Discovery Fix**: Replaced `sys.exit(0)` with `unittest.SkipTest` in `scripts/test_crafting_template.py` when `cairosvg` is missing so unittest discovery completes cleanly.
- **Catalog Builder Sparse-Checkout Support**: Added git fallback to `scripts/build_mcpedl_readme.py` so reference kit links remain accurate even when `reference/` is excluded by sparse-checkout.
- **Test Coverage**: Added dedicated unit test suite in `scripts/test_build_mcpedl_readme.py`.

## [v283] - 2026-11-24 - Changelog Standard and Function Linter Compliance

**Spec**: spec_v283.txt | **Target**: repo | **Files edited**: 7

### Fixed & Standardized
- **Changelog Header Standardization**: Aligned `MCPEDL/Addons/Grimoire-Relics-V2/CHANGELOG.md` and `MCPEDL/Maps/OneBlock-Void-Survival/CHANGELOG.md` with the em-dash title format (`# Changelog — <Name>`), allowing all 61 packages to generate changelog views.
- **Robust Changelog View Parser**: Updated `scripts/build_changelog_views.py` title regex to support hyphens, en-dashes, and em-dashes transparently.
- **Strict MCFunction Comment Purge**: Stripped remaining comments from `oneblock_setup.mcfunction`, `oneblock_tick.mcfunction`, and `void_cleaner.mcfunction` across OneBlock maps to comply with Bedrock function performance standards and eliminate test warnings.

## [v282] - 2026-11-24 - Automated MCPEDL and CurseForge Sync Tooling

**Spec**: spec_v282.txt | **Target**: repo | **Files edited**: 2

### Added
- **Workflow & Publish Auto-Sync**: Added automatic `MCPEDL/README.md` catalog rebuilding to `scripts/sync_curseforge_status.py`, executing on every package build and during CurseForge publishing workflows.
- **Publish Workflow Integration**: Updated `.github/workflows/publish-curseforge.yml` to automatically synchronize and commit `MCPEDL/README.md`, root README tables, and pack README badges immediately upon publishing.

## [v281] - 2026-11-24 - Optimization and Repository Bug Fixes

**Spec**: spec_v281.txt | **Target**: repo | **Files edited**: 6

### Fixed & Cleaned
- **Catalog Duplicate & Placement Cleanup**: Removed miscategorized duplicates (`Waypoint Helper`, `ALNOneClickSort`) and dead placeholder rows from `MCPEDL/Script/README.md`.
- **Dead Link Purge**: Removed obsolete link to `reference/typescript-definitions` in `MCPEDL/Addons/README.md`.
- **Automated Badge Preservation**: Updated `scripts/auto_bump_and_build.py` to preserve live CurseForge status badges across package README updates.
- **Documentation Standard Alignment**: Rewrote `MCPEDL/Maps/Oneblock-SM/DESCRIPTION.md` to conform strictly with commercial player-first showcase guidelines.
- **Context7 & Discovery Rules**: Synchronized `context7.json` and `llms.txt` with self-contained update script workflows, custom audio synthesis standards, and SEO tags.

## [v280] - 2026-11-24 - Barrel Chest Update

**Spec**: spec_v280.txt | **Target**: MCPEDL/Addons/ALN-FarmerGolem | **Files edited**: 7

### Added
- **Golem Wrench**: The Farmer Golem now carries a wrench in its hand, and it swings as the golem walks.
- **Problem Notices**: When the golem keeps running into the same problem, a red message appears near it and is written to the game log, so the problem can be reported.

### Improved & Balanced
- **Tap to Open Chest**: The Farmer Chest is now a Barrel. Tap it to open it, and its lid opens and closes like any other Barrel. Farmer Chests from earlier versions turn into Barrels, keeping their items, when their golem is nearby.
- **Golem Strength**: The Farmer Golem now has 40 health instead of 60, deals 5 damage instead of 7 and guards within 8 blocks instead of 10.
- **Healing**: The golem eats when it is missing 6 health instead of 4, each food item heals less, and meals are four seconds apart instead of three.
- **Smoother Walking**: The golem moves in smaller steps, so its walk looks smoother at the same speed.
- **Full Chest Notice**: When the Farmer Chest is full and the harvest drops next to it, the golem tells nearby players.
- **Dismantling**: Breaking the Farmer Chest now drops a Carved Pumpkin along with the Barrel and its items, and no longer drops a Hay Bale.

## [v279] - 2026-11-24 - Calmer Towers

**Spec**: spec_v279.txt | **Target**: MCPEDL/Script/ALN-MobStacker | **Files edited**: 5

### Added
- **Tower Copy Protection**: Feeding, shearing, milking, naming or leashing the copies above a stack tower is now blocked, so they cannot be used to breed animals or farm wool.

### Improved & Balanced
- **Steadier Towers**: Tower copies now fall slowly and are only moved when they drift away from their spot, so they bob less and need fewer moves.

## [v278] - 2026-11-24 - Custom Sounds Workflow and Direct Update Script Delivery

**Spec**: spec_v278.txt | **Target**: repo | **Files edited**: 3

### Added
- **Custom Sounds workflow**: Documented rules and structure for custom audio synthesized via `sound_sources/make_sounds.py` (`.ogg` output, `sound_definitions.json` at format 1.14.0, `aln.<project>.<element>.<kind>` naming pattern, and player-facing description rules) in both `INSTRUCTIONS.md` and `PACK_GENERATOR_INSTRUCTIONS.md`.

### Improved & Balanced
- **Direct update script delivery**: Streamlined pack update instructions to deliver self-contained `<Repofilename>_<Version>_<Rand>.sh` files containing the embedded payload and rich terminal UI directly, matching the single-file execution workflow.

## [v277] - 2026-11-24 - Stack Towers

**Spec**: spec_v277.txt | **Target**: MCPEDL/Script/ALN-MobStacker | **Files edited**: 8

### Added
- **Stack Towers**: Farm animal stacks now show up to 3 mobs standing on top of each other, with the number label on the bottom mob. The mobs above are cosmetic copies that cannot be hurt.

## [v276] - 2026-11-24 - Element Sounds

**Spec**: spec_v276.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 9

### Added
- **Custom element sounds**: Each of the five spheres now has its own charge, burst, launch and impact sound, 20 sounds in total.

### Improved & Balanced
- **Shared sounds removed**: The old shared pulse, launch and explosion sounds are replaced by the per-element sounds, including the Void Singularity landing pulse.

## [v275] - 2026-11-24 - Inward Pull Particles

**Spec**: spec_v275.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 7

### Added
- **Inward pull particles**: Particles now stream inward toward your hand while charging and toward the orb in flight for every element.
- **Void Singularity pull**: The hover phase shows a wide inward stream across its 10 block range and a tighter collapse stream in the last second.

## [v274] - 2026-11-24 - Core Tool Durability

**Spec**: spec_v274.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 2

### Improved & Balanced
- **Tool durability**: breaking the central block uses up durability on your pickaxe, axe, shovel, hoe, shears or sword again, and Unbreaking works. Swords lose 2 per break. Nothing is used in creative mode.

## [v273] - 2026-11-24 - Block Values And No Drops

**Spec**: spec_v273.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Added
- **Block values**: every block type pays its own Coin value, rising with each tier from 1 Coin for Dirt to 60 for Obsidian.

### Improved & Balanced
- **No drops**: the central block no longer drops items or experience. Breaking it only earns Coins.
- **Tier prices**: market prices now rise faster with tier, up to about 10 times at the last tier, to match the new Coin income. Items in the first 6 tiers cost the same as before.
- **Regeneration pool**: purchased blocks no longer join the central block's pool, and any already added are ignored.

## [v272] - 2026-11-24 - Coins Scoreboard Hidden Names

**Spec**: spec_v272.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Added
- **Coins scoreboard**: the sidebar always shows every player's Coins, highest first.
- **Hide my name**: the About screen has a switch that replaces your name on the scoreboard with "Hidden" and a number.

### Improved & Balanced
- **About screen**: the sidebar on and off switch from the last update is replaced by the hide-name switch.

## [v271] - 2026-11-24 - Coins Scoreboard Switch

**Spec**: spec_v271.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Added
- **Coins scoreboard switch**: the About screen is now a form with a switch that shows or hides a Coins scoreboard on the sidebar. It is off by default, and the sidebar is shared by all players.

## [v270] - 2026-11-24 - Remove ALN Coins

**Spec**: spec_v270.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Improved & Balanced
- **ALN Coins removed**: breaking the central block no longer gives ALN Coins, and they no longer show in the market menu or the action bar. Coins, rewards and prices are unchanged.

## [v269] - 2026-11-24 - Fix Missing Glass and Core Textures

**Spec**: spec_v269.txt | **Target**: MCPEDL/Addons/ALNLootSpawner-Arcane-Relic-Duplicator | **Files edited**: 2

### Fixed
- **Glass and core textures**: Every part of the block model was left on the default frame texture, so the glass panes and the glowing core base could not use their own textures. Each part now uses the texture made for it.

## 2026-11-24 - New Addon ALNChronoStop

### Added
- **ALNChronoStop**: New addon project created from a pack script.

## [v268] - 2026-11-24 - Pet Spirit Update

**Spec**: spec_v268.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 9

### Added
- **Spirit figurine**: A small figure of the captured mob floats inside the Spectral Ally, with a glowing orb for mobs that have no figure yet.

### Improved & Balanced
- **Spectral Ally**: The ally now wanders and fights like a pet instead of circling you, and its attack depends on the captured mob. Creepers explode, Skeletons fire arrows, Snow Golems throw snowballs, and Iron Golems hit hard.

## [v267] - 2026-11-24 - Individual Phases and Market Balance

**Spec**: spec_v267.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 12

### Added
- **Individual Island Phases**: Every island now has its own OneBlock phase. Breaking blocks on your island moves only your island forward, and the phase message goes to the island owner and the breaker. Existing islands keep their current phase until they break their next block.
- **Market Fee**: Sellers pay a 5% fee when a player offer sells. The fee leaves the economy.
### Improved & Balanced
- **Creative Mode Restriction**: Players in Creative mode cannot create offers, sell to the market or earn ALN Coins from OneBlock breaks.
- **Rare Items**: Items worth 40 ALN Coins or more (diamonds, emeralds, netherite scrap, nautilus shells, name tags, saddles) are no longer doubled as bonus drops, and the market pays a quarter of the recommended price for them instead of half.
- **Faster Coin Reward**: Players now earn 1 ALN Coin for every 5 OneBlock breaks instead of every 10.

## [v266] - 2026-11-24 - Claim Lock

**Spec**: spec_v266.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 4

### Improved & Balanced
- **Claim Lock**: A player who has not claimed an island yet is frozen in place at the lobby spawn by a maximum Slowness effect while the startup window is active. If they close the window it opens again, and the effect is removed as soon as they press Start or the window stops reopening.

## [v265] - 2026-11-24 - Rare Bonus Drops

**Spec**: spec_v265.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 3

### Improved & Balanced
- **Rare Bonus Drops**: Richness bonus drops now happen on about 5% of OneBlock breaks instead of 30%.

## [v264] - 2026-11-24 - TRADERS Item Sale Fix

**Spec**: spec_v264.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 3

### Fixed
- **TRADERS Item Sale Bug**: The TRADERS Item can no longer be listed or sold. It is hidden from the sell lists, and any old offer that held it is removed.

## [v263] - 2026-11-24 - Void Singularity Rework

**Spec**: spec_v263.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 11

### Added
- **Void Singularity hold**: The orb now stops where it lands, hovers for 5 seconds, pulls all mobs within 10 blocks into its core, then explodes with a larger blast.

### Fixed
- **Recipes**: The six sphere recipes now use the object form of the unlock entry.
- **Spirit Orb model**: The orb now uses the entity_alphatest material instead of entity_alpha.

## [v262] - 2026-11-24 - Element Spheres

**Spec**: spec_v262.txt | **Target**: MCPEDL/Addons/ALNSpiritSphere | **Files edited**: 21

### Added
- **Five Spirit Spheres**: Players can craft Aero Vortex, Blaze Solar, Frost Nova, Storm Surge and Void Singularity spheres, each with its own icon and recipe.
- **Bow zoom**: The view zooms in through the three charge phases and eases back on release.
- **Charge sound**: A tone rises in pitch while the sphere charges.

### Improved & Balanced
- **Element choice**: Each element is now its own item, so sneak-switching is gone and the Spirit Focus is removed.

## [v261] - 2026-11-24 - Market Income and Coin Scoreboard

**Spec**: spec_v261.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 10

### Added
- **Sell to Market**: A new hub button sells items that have a recommended price straight to the market for half of the recommended price.
- **OneBlock Coin Reward**: Players earn 1 ALN Coin for every 10 OneBlock breaks.
- **@ALNStudios Scoreboard**: A sidebar scoreboard titled @ALNStudios ranks island owners by their ALN Coins and refreshes every two seconds.
### Improved & Balanced
- **Price Guard**: The lowest allowed offer price is now half of the recommended price, so nobody can buy cheaply from a player and resell to the market for a profit.

## 2026-11-24 - New Addon ALNSpiritSphere

### Added
- **ALNSpiritSphere**: New addon project created from a pack script.

## [v260] - 2026-11-23 - ALN Coins

**Spec**: spec_v260.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Added
- **ALN Coins**: every central-block break now also gives 1 ALN Coin, a separate currency kept on the `aln_coins` scoreboard. It shows in the market menu and in the action bar. The market still uses Coins.

## [v259] - 2026-11-23 - Starter Chest Fix

**Spec**: spec_v259.txt | **Target**: MCPEDL/Maps/One-Block-Skyblock-Lucky-Blocks | **Files edited**: 2

### Fixed
- **Starter chest**: The island function now fills the starter chest with the command Bedrock accepts, so the function loads without errors.

## [v258] - 2026-11-23 - Price Guard and Weighted Richness

**Spec**: spec_v258.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 6

### Added
- **Offline Earnings Message**: Sellers who were offline when an offer sold are told how many ALN Coins they earned when they join.
### Improved & Balanced
- **Price Guard**: For items with a recommended price, an offer must stay between one quarter and four times the recommended price, which blocks typo and scam prices.
- **Weighted Richness**: New islands still get a random Richness trait, but traits that many islands already have are less likely.
### Fixed
- **Recipe Errors**: The TRADERS Item crafting recipe was removed, which also removes its recipe errors from the content log. The item is now only given when an island is claimed and returns to you if thrown.

## [v257] - 2026-11-23 - ALN Coins and Random Islands

**Spec**: spec_v257.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 11

### Added
- **ALN Coins**: The Global Trade Hub now uses ALN Coins instead of item-for-item swaps. Every player starts with 500 ALN Coins, offers are priced in coins, and a sale pays the seller right away, even when offline.
- **Recommended Prices**: Every item shows a recommended price and amount when you create an offer, and empty fields use them.
### Improved & Balanced
- **Random Richness**: Each new island now gets a random Richness trait instead of an evenly balanced one.
- **Random Island Spots**: Each new island now takes a random free spot of the innermost ring that still has room instead of the next spot in order.
- **Old Offers**: Open item-for-item offers from the previous version are cancelled and the items are returned to their sellers.

## [v256] - 2026-11-23 - TRADERS Item Return Fix

**Spec**: spec_v256.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 3

### Fixed
- **TRADERS Item Return**: A thrown TRADERS Item is now returned even when the game has not finished creating the dropped item yet. A second check every few ticks finds and removes a dropped copy and returns it, and it is delivered as soon as a slot is free when the inventory is full.
- **TRADERS Item on Death**: After dying, the dropped copy is removed and a new TRADERS Item is delivered when you respawn, using the player's current entity instead of the one from before death.

## [v255] - 2026-11-23 - TRADERS Item

**Spec**: spec_v255.txt | **Target**: MCPEDL/Maps/ALNMultiIslandOneBlock | **Files edited**: 11

### Added
- **Permanent TRADERS Item**: If you throw the TRADERS Item away it returns to you. If your inventory is full and you hold none, it is delivered as soon as a slot is free, and you get it back after respawning.
### Improved & Balanced
- **TRADERS Item**: The Global Pirate Ledger is now named TRADERS Item and is the only trade item in the map.
- **Removed Unused Item**: The OneBlock Trader item that had no role in this map was removed.

## 2026-11-23 - New Map ALNMultiIslandOneBlock

### Added
- **ALNMultiIslandOneBlock**: New map project created from a pack script.

## 2026-11-23 - New Addon ALNMultiIslandOneBlock

### Added
- **ALNMultiIslandOneBlock**: New addon project created from a pack script.

## [v255] - 2026-11-23 - Automation List

**Spec**: spec_v255.txt | **Target**: MCPEDL/Addons/ALNOneClickSort | **Files edited**: 4

### Added
- **Auto Stock**: While the Restock Feather is in your inventory, your backpack items are sent every 5 seconds into nearby containers that already hold the same item. The hotbar and the feathers are never moved.

### Improved & Balanced
- **Automation List**: The Automatic Restock toggle in the Sort Settings Book is now an Automation list with Off, Auto Stock and Auto Restock. Players who had Automatic Restock on are moved to Auto Restock.

## [v254] - 2026-11-23 - Include Pixel To PNG and MCIcons Index in Kits

**Spec**: spec_v254.txt | **Target**: repo | **Files edited**: 3

### Added
- **`pixel_json_to_png.py`**: Added to update kits and pack review packages so AI agents can render custom pixel-art item textures during pack updates.
- **`docs/mcicons-index.md`**: Packaged into all review and update kits as a lightweight reference for vanilla icon names and item identifiers, avoiding heavy image archives.

## [v253] - 2026-11-23 - Tiered Crate Prizes

**Spec**: spec_v253.txt | **Target**: MCPEDL/Addons/ALNPirateTokens | **Files edited**: 5

### Added
- **54 crate prizes**: Prizes now come in 5 tiers (Common, Uncommon, Rare, Epic, Legendary), from cooked fish and arrows up to a Dragon Egg and 5 Cursed Captain's Coins.
- **Tier odds**: The Buccaneer Crate rolls all 54 prizes. The Cursed Captain's Crate skips Common prizes and rolls 40 with better odds for Rare, Epic and Legendary.
- **Prize lists**: View Prizes has a list for each crate, sorted from Legendary down, with each prize's tier and exact chance.

### Changed
- **Win titles**: The roll ends with the prize tier as the title, and Legendary prizes show JACKPOT.

## [v252] - 2026-11-23 - Shorter Menu Text

**Spec**: spec_v252.txt | **Target**: MCPEDL/Addons/ALNPirateTokens | **Files edited**: 2

### Fixed
- **Cut-off text**: The ledger title and the Hunter's Compass button no longer end in "..." or lose their price line.

## [v251] - 2026-11-23 - Crate Rewards and MC Icons

**Spec**: spec_v251.txt | **Target**: MCPEDL/Addons/ALNPirateTokens | **Files edited**: 5

### Added
- **More crate prizes**: The Buccaneer Crate and Cursed Captain's Crate now share 33 prizes, including cooked salmon, sea lanterns, prismarine crystals, a Conduit, a Nether Star and a Netherite Sword.
- **Prize list icons**: View Prizes shows every prize with its icon and chance.

### Changed
- **MC icons**: Black Market and prize icons now use the MCicons set shipped in the resource pack instead of the game's own texture paths.
- **After a win**: The menu closes once the prize is awarded, so the loot title stays on screen.

### Fixed
- **Missing icons**: Shop buttons that showed a missing-texture square now show their item icon.

## [v250] - 2026-11-23 - Ledger Moved To Context7

**Spec**: spec_v250.txt | **Target**: repo | **Files edited**: 2

### Improved & Balanced
- **Kits no longer carry the ledger**: the AI kits and pack reviews no longer paste REPO_VERSION and the newest spec entries. They point to `docs/where-we-left-off.md` in Context7 instead.

## [v249] - 2026-11-23 - Sell Form Toggles

**Spec**: spec_v249.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 2

### Improved & Balanced
- **Sell form**: Sell Items now has three buttons: Lock / Unlock Items, Sell All and Exit. Sell All keeps locked items.
- **Lock editor**: Lock / Unlock Items opens a form with one toggle per item. Switch an item on to lock it, then press Save.

## [v248] - 2026-11-23 - Sell Lock List

**Spec**: spec_v248.txt | **Target**: MCPEDL/Maps/OneBlock-Natural-Market | **Files edited**: 3

### Added
- **Sell Items screen**: lists every sellable item in your inventory with its icon, amount and value. Tap an item to lock it so it is never sold, and tap again to unlock it.
- **Lock All and Unlock All**: two buttons on the Sell Items screen.
- **Saved locks**: locks are kept per player by item type and stay after you rejoin.

### Improved & Balanced
- **Tools and weapons start locked**: pickaxes, axes, shovels, hoes, swords, shears, fishing rod, bow, crossbow, trident and shield are locked until you unlock them.
- **Sell Items**: replaces Sell Eligible Items and only sells unlocked items.

## [v247] - 2026-11-23 - Dwarf Golem Update

**Spec**: spec_v247.txt | **Target**: MCPEDL/Addons/ALN-FarmerGolem | **Files edited**: 8

### Added
- **Dwarf Farmer Golem**: The Farmer Golem is now a one block tall bearded dwarf wearing a straw hat and overalls.

### Fixed
- **Chest storage**: When the Farmer Chest storage goes missing without being hit, it is rebuilt empty instead of removing the golem and dropping a Hay Bale and a Carved Pumpkin.
- **Chest breaking**: The Farmer Chest storage now has 40 health, so it takes several hits to break the chest.

## [v246] - 2026-11-23 - Where We Left Off Page

**Spec**: spec_v246.txt | **Target**: repo | **Files edited**: 1

### Added
- **Ledger page for Context7**: `scripts/build_context7_docs.py` writes `docs/where-we-left-off.md` (REPO_VERSION, next spec number, newest ledger entries, each project's latest version) so an update no longer needs a fresh kit upload to learn the current state.

## [v245] - 2026-11-23 - Existing Boat Clutch

**Spec**: spec_v245.txt | **Target**: MCPEDL/Script/Universal-Clutch | **Files edited**: 6

### Added

- **Existing Boats**: If a boat with a free seat is already right below you, you now ride it instead of placing a new one, even with no boat in your inventory.

## [v244] - 2026-11-23 - Fix Duplication Timer and Add Break Drops

**Spec**: spec_v244.txt | **Target**: MCPEDL/Addons/ALNLootSpawner-Arcane-Relic-Duplicator | **Files edited**: 3

### Added
- **Template drop on break**: Breaking a Loot Spawner now drops its template item, so the attuned relic is never lost.
- **Sparks and chime**: Gold sparks appear around the chamber and grow more frequent as the timer fills, with a burst and a chime each time a duplicate is produced.
### Fixed
- **Duplication timer**: The old timer loop searched a 64-block volume every tick through a call whose signature could not be verified. Spawners are now tracked in a saved list and checked once per second, and they keep counting after the world is reloaded.
- **Container output**: Duplicates now go into a chest, barrel, or hopper below through the container's own add-item routine, and pop out on top of the block when the container is full.
- **Description accuracy**: The block renders as solid tinted glass, so the description no longer promises see-through panels.

## [v243] - 2026-11-23 - Auto Restock and Chest Lock

**Spec**: spec_v243.txt | **Target**: MCPEDL/Addons/ALNOneClickSort | **Files edited**: 4

### Added
- **Automatic Restock**: A new toggle in the Sort Settings Book tops up your partial stacks from nearby containers every 5 seconds while the Restock Feather is in your inventory. It is off by default.
- **Lock Chest**: Sneak and right-click a container with the Sort Settings Book to lock or unlock it. Restock, including Automatic Restock and Get Everything, no longer takes items from a locked container.

## [v242] - 2026-11-23 - Restock Get Everything

**Spec**: spec_v242.txt | **Target**: MCPEDL/Addons/ALNOneClickSort | **Files edited**: 4

### Added
- **Get Everything**: A new toggle in the Sort Settings Book makes the Restock Feather pull every matching item from nearby chests, not just one full stack, until your inventory is full. It is off by default.

## [v241] - 2026-11-23 - Repo Tester progress

**Spec**: spec_v241.txt | **Target**: repo | **Files edited**: 2

- Repo tester: the tools stage prints each script as it finishes (with its time), a still-running line every 15 seconds, and the three slowest scripts at the end; --match TEXT runs only the scripts whose name contains TEXT.

## [v240] - 2026-11-23 - Self-test single-number versions

**Spec**: spec_v240.txt | **Target**: repo | **Files edited**: 1

- Project pipeline self-test: the two CurseForge map and add-on checks that still expected X.Y.Z versions ([1, 1, 0]) and the old " - Survival v(X.Y.Z)" file name now follow the single-number version format (vX, manifests [X, 0, 0]) and only require a Survival .mcworld for the map. Not tested in game.

## [v239] - 2026-11-23 - Self-test immutableWorld flag

**Spec**: spec_v239.txt | **Target**: repo | **Files edited**: 1

- Project pipeline self-test: the fabricated level.dat also carries the immutableWorld byte tag set to 0, which the OneBlock variant builder requires and must never turn on. Not tested in game.

## [v238] - 2026-11-23 - Self-test world lock flags

**Spec**: spec_v238.txt | **Target**: repo | **Files edited**: 1

- Project pipeline self-test: the fabricated Creative, Survival and Hardcore level.dat files now carry the isFromLockedTemplate, hasLockedBehaviorPack and hasLockedResourcePack byte tags, so the OneBlock variant builder can lock the settings of the sample map like it does for real maps. Not tested in game.

## [v237] - 2026-11-23 - Spirit Ally and Particle Fix

**Spec**: spec_v237.txt | **Target**: MCPEDL/Addons/ALN-SoulLantern | **Files edited**: 9

### Improved & Balanced
- **Spectral Ally**: The ally is now a light-blue, slightly transparent spirit that never attacks you, and every captured mob can be projected, including hostile ones.

### Fixed
- **Soul effects**: The swirl, burst and ally trail no longer flood the content log with errors.

## 2026-11-23 - New Addon ALN FarmerGolem

### Added
- **ALN FarmerGolem**: New addon project created from a pack script.

## [v236] - 2026-11-23 - Mystery Crate Block

**Spec**: spec_v236.txt | **Target**: MCPEDL/Addons/ALNPirateTokens | **Files edited**: 9

### Added
- **Mystery Crate block**: Craftable gold-cornered crate block that opens the Mystery Crate menu when tapped.
- **Crate recipe**: 4 Gold Nuggets, 4 Dark Oak Planks and 1 Gold Pirate Doubloon.

## 2026-11-23 - New Addon ALNPirateTokens

### Added
- **ALNPirateTokens**: New addon project created from a pack script.

## 2026-11-23 - New Addon Homes Warps and Back

### Added
- **Homes Warps and Back**: New addon project created from a pack script.

## [v235] - 2026-11-23 - Latest Minecraft Update Support

**Spec**: spec_v235.txt | **Target**: MCPEDL/Maps/OneBlock-Void-Survival | **Files edited**: 5

### Improved & Balanced

- **Updated For Minecraft 1.26.50**: The pack now asks for Minecraft Bedrock 1.26.50 or newer and uses the current stable script modules (`@minecraft/server` 2.10.0 and `@minecraft/server-ui` 2.2.0) instead of the old 1.15.0 and 1.3.0 modules. The scripts were checked against the changes listed for the 2.0 script modules and nothing in the pack uses a removed feature.

## [v234] - 2026-11-22 - Pack Stays Active Fix

**Spec**: spec_v234.txt | **Target**: MCPEDL/Maps/OneBlock-Void-Survival | **Files edited**: 2

### Fixed

- **Behavior Pack Active In The World**: The world's pack reference was still on an older version than the pack itself, so the game listed the behavior pack under Available instead of Active and the scripts did not run. The reference now matches the pack version.

## 2026-11-22 - New Addon ALN SoulLantern

### Added
- **ALN SoulLantern**: New addon project created from a pack script.

## [v233] - 2026-11-22 - Bow and Arrow Recipe

**Spec**: spec_v233.txt | **Target**: MCPEDL/Addons/ALN-Bow-Aimbot | **Files edited**: 6

### Improved & Balanced
- **Crafting Recipe**: The ALN: Bow Aimbot is now crafted from a Bow, 2 Arrows, an Eye of Ender and a String instead of 7 wool. Put the Eye of Ender in the top middle square, the Bow in the center with an Arrow on each side, and the String in the bottom middle square.
- **New Item Look**: The item is now drawn as a bow with a nocked arrow instead of a cursor, and its description says so.

## 2026-11-22 - New Addon ALN Bow Aimbot

### Added
- **ALN Bow Aimbot**: New addon project created from a pack script.

## [v232] - 2026-11-22 - Repo Tester baseline

**Spec**: spec_v232.txt | **Target**: repo | **Files edited**: 2

- Repo tester: the pack lint supports a known-problems file (scripts/tester_baseline.json, written with --write-baseline), so existing findings such as old comments stay visible as information and only new problems fail.
- Repo tester: the project pipeline self-test runs with --fake-foundation by default, like CI (use --real-foundation to turn it off); a failing script now shows its error lines first.

## [v231] - 2026-11-22 - Repo Tester accuracy

**Spec**: spec_v231.txt | **Target**: repo | **Files edited**: 2

- Repo tester: comments are found with a scanner that understands strings, template literals and regular expressions, so URLs and regex text are no longer reported; each comment finding now shows the line and the comment text.
- Repo tester: an unbounded loop is only reported when its body has no break, return or throw.
- Repo tester: unverified events are summarised in one line, and vanilla ids missing from the incomplete reference are information only.

## [v230] - 2026-11-22 - Repo Tester and publish variants

**Spec**: spec_v230.txt | **Target**: repo | **Files edited**: 4

- Publish to CurseForge: with a pack that is not a map, the map variant dropdown is now ignored and the pack publishes normally. Publish ALL with the variant set to all uploads Creative, Survival and Hardcore for every map and publishes every other pack once. A map without variant packages falls back to its default package. The rule follows the MCPEDL/Maps path, so new packs need no workflow change.
- Added scripts/run_repo_tests.py: one command that runs every scripts/test_*.py, the self-test and check scripts with a time limit and a ci.yml audit, lints every pack in MCPEDL/ for failures seen in real Minecraft ContentLog files, and with --logs groups the errors of ContentLog files.
- Added scripts/test_run_repo_tests.py: unit tests for every rule of the tester.
- CI runs the pack lint as an advisory step after the project pipeline self-test.

## [v229] - 2026-11-22 - Particle Removal

**Spec**: spec_v229.txt | **Target**: MCPEDL/Addons/ALN-MoreDiscs | **Files edited**: 5

### Fixed
- **Log Errors**: The Jukebox no longer spawns note particles, which removes the color errors that filled the game log.
### Improved & Balanced
- **Note Particles Removed**: Note particles no longer rise from the Jukebox while a track plays. The music, ejecting and headphones events work the same.

## [v228] - 2026-11-22 - Particle Fix

**Spec**: spec_v228.txt | **Target**: MCPEDL/Addons/ALN-MoreDiscs | **Files edited**: 4

### Fixed
- **Note Particles**: The Jukebox note particles now get the color they need, so they no longer fill the game log with color errors.
- **Menu Group**: The disc group entry now only names the existing Music Discs group instead of redefining it with an icon.

## [v227] - 2026-11-22 - Spec Ledger Changelog

### Added
- **Spec ledger**: the root `CHANGELOG.md` is now only the log of delivered specs. Each entry names its `spec_vN.txt`, target and file count. AI kits and pack reviews open with "Where we left off" (REPO_VERSION, next spec, newest entries), so any agent knows where the last spec ended.
### Fixed
- **Entries landing in the middle**: new root entries went under the first `---` found anywhere in the file, which buried v223 to v226 around line 650. They now go on top, and the file has a header with a rule. v223 to v226 were moved to the top.
- **Review prompt**: pack reviews now tell the AI to deliver a `spec_vN.txt`, not a `.sh`.

## [v226] - 2026-11-22 - OneBlock Locked Survival and Hardcore

### Added
- **World lock**: Survival and Hardcore OneBlock worlds are built with `isFromLockedTemplate`, `hasLockedBehaviorPack` and (with a resource pack) `hasLockedResourcePack` set in `level.dat`; Creative stays unlocked. `immutableWorld` is never set. Per map override: `"lock_settings"` in `oneblock.json`.
- **Safety check**: the archive check fails if the flags do not match the mode. New `test_oneblock_lock.py`.
- Not tested in game: the effect of these flags is not in the Bedrock docs.

## [v225] - 2026-11-22 - Survival Mode Lock

### Improved & Balanced

- **Survival Mode Lock**: In the Survival world the game mode is now locked. Anyone who switches to Creative, Adventure or Spectator is put back into Survival within a second. The Creative world is not affected.

## [v224] - 2026-11-22 - Brand Name Update

### Improved & Balanced

- **ALNStudios Branding**: The in-game credit messages (creator line and the phase reached message) now say ALNStudios instead of AllensCreations.

## [v223] - 2026-11-22 - MCicons Only, Smaller AI Reviews, Changelog Cleanup

### Improved & Balanced
- **MCicons only**: icons come only from MCicons, no Samples or Wiki fallback; recipe workflows no longer clone Samples.
- **Smaller AI reviews**: pack review files are size-budgeted (`AI_MAX_BYTES`, 150000 in the auto build), list the larger files with sizes, and carry no graph header (`enrich_ai_review.py` removed). `bedrock-samples.txt` is no longer linked from the catalog.
- **Skills and Context7**: `checkrm` is shorter; `context7.json` excludes generated folders.
### Fixed
- **Root changelog**: removed five pack-versioned entries that had landed at the top and moved v144 to its place.

## [v222] - 2026-11-22 - Arrow Guidance

### Added
- **Arrow Guidance**: After you release a Bow Aimbot arrow it is aimed again every tenth of a second for up to 4 seconds, so it corrects for arrow drag and for a target that moves, and long shots land more often.
- **Bow Zoom**: A new setting under Bow Aimbot in Combat Settings, Bow zoom while drawing (0 to 30 percent). While you draw a bow the aim circle grows to match the game's zoom. It is 0 by default, so the circle stays as it was until you set it.

## [v221] - 2026-11-22 - Update Spec Delivery

### Improved & Balanced
- **Update delivery**: Updates to an existing project or the repo are delivered as one `spec_vN.txt` that the user turns into the `.sh` with `make_update_script.py`. New packs still deliver the pack `.sh`.

## [v220] - 2026-11-22 - Brick Block MCicons Icon

### Changed
- Brick Block now uses its MCicons icon (the Bricks icon), so all market items use MCicons.

## [v219] - 2026-11-22 - MCicons Market Icons

### Changed
- Market icons now use the MCicons set (Minecraft item and block icons), shipped in the resource pack, instead of the game's own texture paths. This covers the 11 category buttons and every market item except Brick Block, which has no MCicons icon and keeps its old one.

### Added
- The MCicons notice file (`ASSET-NOTICE.md`) sits beside the icons in the resource pack.

### Fixed
- Shield now shows an icon in the market.

## [v218] - 2026-11-22 - ALN:LootSpawner v1.0.3 Render Fix

### Fixed
- **ALN:LootSpawner**: Unified all material instance render methods to opaque, fixing the block rendering as solid black in-game.

## [v217] - 2026-11-22 - Repo Tester

- Added scripts/run_repo_tests.py: one command that runs every scripts/test_*.py, the self-test and check scripts with a time limit and a ci.yml audit, lints every pack in MCPEDL/ for failures seen in real Minecraft ContentLog files (invalid recipes, vanilla item overrides, geometry comments, tick.json entries without a function, unguarded events that do not exist, loops that can trip the Watchdog, comments in shipped files, manifest metadata), and with --logs groups the errors of ContentLog files.
- Added scripts/test_run_repo_tests.py: unit tests for every rule of the tester.
- CI runs the pack lint as an advisory step after the project pipeline self-test.

## [v216] - 2026-11-22 - Shapeless Recipe Fix

### Fixed

- **Shapeless Recipes**: Uncrafting, recombining, recycling, stonecutter, and other shapeless recipes now use the unlock format shown in the game's own recipe documentation, so they load without errors.
- **Oak Trapdoor and Fence Gate**: The stonecutter recipes now use the Oak Trapdoor and Oak Fence Gate item names the game knows.

## [v215] - 2026-11-22 - Up To Loot Levels

### Improved & Balanced

- **Up to Loot levels**: The Booster menu, the status line and the About screen now say that Loot gives a random bonus up to the chosen level, instead of suggesting a fixed multiplier.

## [v214] - 2026-11-22 - Cleanup And Lighter Background Checks

### Improved & Balanced

- **Lighter Background Checks**: The checks that keep the OneBlock and the island cores healthy now skip dimensions nobody is in, remember island core positions and finished islands, and only look at finished islands every few seconds. In a test with all 43 islands set up, script data reads dropped by about 89% and block lookups by about 54%. Mining a block no longer reads every island's data first.
- **Quieter Nether And End**: The portal-side particles in the Nether and the End are only spawned while a player is in that dimension.
- **Admin Timer Off In Survival**: The admin auto-break timer is no longer started in this build, where it did nothing.
- **World Folder Cleanup**: The four old script files left in the bundled world pack (islands.js, mode.js, phases.js and rarities.js) are removed, and the bundled world pack reference now matches this version.

## [v213] - 2026-11-22 - Jukebox Rework

### Fixed
- **Discs Now Load**: The discs failed to load in the game because the Jukebox sound setting only accepts vanilla names without an experiment. The pack now plays and stops the tracks itself, so no experiments are needed.
### Improved & Balanced
- **Jukebox Handling**: Use a disc on a Jukebox to play it, use the Jukebox again to get the disc back, and breaking the Jukebox drops the disc.
- **Known Differences**: The Jukebox shows no spinning disc and gives no Comparator signal for these discs.
- **Pack Description**: The behavior pack description now says 30 discs.

## [v212] - 2026-11-22 - Island Completion Fix And Script Split

### Fixed

- **Finished Islands Always Register**: When the last island core block is removed by anything other than a direct player hit (TNT, creepers, pistons), the island now still finishes properly: the core turns into the island floor, the reward chest appears and the "Island Core Conquered" message and the Islands completed count update. Before, the island could show 43/43 mined, stay unfinished and keep a mineable block in its core.
- **Older Worlds Repair Themselves**: Islands finished by an earlier version that never got their floor, reward chest or message are detected when loaded and completed once. Islands that were already finished correctly are left alone.
- **Retry Until Done**: An island is only marked finished after its floor, chest and message step has really run, so an unloaded chunk or a failed block placement can no longer leave it half finished.

### Improved & Balanced

- **Scripts Split Into Modules**: The script code is now split into small files inside the scripts/lib folder (islands, phases, rarities, admin tools, events and more). Only main.js stays in the scripts folder and wires everything together. Gameplay is unchanged.

## [v211] - 2026-11-22 - Thirty Discs

### Added
- **Twenty New Discs**: Track 11 First Night, Track 12 Cobblestone Dawn, Track 13 Crafting Table Memories, Track 14 Alpha Sunrise, Track 15 Beta Lullaby, Track 16 Village Dusk, Track 17 Wooden Pickaxe, Track 18 Torchlight, Track 19 Dirt House Blues, Track 20 Bedtime Beacon, Track 21 Rainy Window, Track 22 Old World Seed, Track 23 Minecart Lullaby, Track 24 Lava Lamp Nights, Track 25 Sheep Counting, Track 26 Snowy Taiga Walk, Track 27 Floppy Disk Summer, Track 28 Creeper Waltz, Track 29 Pixel Postcards, Track 30 Sunset Hotbar, each an original track in a soft piano, music box and chiptune style.
- **New Recipes**: Tracks 11 to 20 use the earlier layout with the accent item in both bottom corners, and Tracks 21 to 30 use two different accent items there.
- **Disc Icons**: Each new disc has a tilted vanilla-style disc icon with a label color of its own.
### Improved & Balanced
- **Headphones Announcements**: The new discs announce their track number, name and length the same way as Tracks 1 to 10.

## [v210] - 2026-11-22 - Baby Shower and Split Scripts

### Added
- **Baby Shower**: About 10 baby cows, pigs, sheep and chickens spawn around the island.
- **49 more prizes**: The pool grows to 250 prizes, so each prize now has a 0.4% chance in the All-Round block.
### Improved & Balanced
- **Block chance on the action bar**: Each result now shows the chance of that block type.
- **One anvil only**: Falling Anvil drops a single anvil and removes it after it lands.
- **Split scripts**: The script is now split into modules in scripts/lib so it is easier to maintain.

## [v209] - 2026-11-22 - Entity and Item Fixes

### Improved & Balanced

- **Item Settings**: Removed the item settings for Potions, Splash Potions, Lingering Potions, Milk Buckets, Torches, Lanterns, Clocks, and Compasses that the game refuses to load. Potions and Milk Buckets keep their normal stack size, and offhand swapping still works through the add-on's own script.

### Fixed

- **Pet and Mount Protection**: Tamed wolves, cats, parrots, horses, donkeys, mules, and llamas now use the damage setting the game accepts.
- **Leash Distances**: Universal Leads now set their leash distances in the form the game accepts.
- **Cobblestone Stairs Recycling**: The recycle recipe now uses the Cobblestone Stairs item name the game knows.

## [v208] - 2026-11-22 - 20-Break Tutorial

### Added
- **20-break tutorial**: The first 20 breaks of the center block give 20 fixed, safe rewards in random order, such as wood, wooden tools, leather armor and building blocks, with the break number and a tip on the action bar.
### Improved & Balanced
- **Building is the most common type**: Building now appears 20% of the time, the highest of all types. All-Round is 17%, Farming, Combat and Mining 14% each, Mystic 12% and Treasure 9%.
- **Tutorial block**: The center block is always All-Round during the tutorial.

## [v207] - 2026-11-22 - 200 Equal Prizes

### Added
- **200 equal prizes**: Every break now picks from a flat list of 200 prizes. In the All-Round block each prize has the same 0.5% chance, and each themed block picks equally from its own list.
- **Falling Chest**: A loot chest falls next to the island and lightning strikes it 5 seconds after it lands.
- **New prizes**: 40 more prizes across farming, building, combat, mining, mystic and treasure, plus a few small setbacks.
### Improved & Balanced
- **Flat odds**: Luck tiers, the 70/30 split and the step-by-step progression are gone, and the heaviest setbacks (large hordes, wardens and chain explosions) were removed.
- **Luck Ledger removed**: The Luck Ledger item, its counters and its starter chest slot are gone.

## [v206] - 2026-11-22 - Stack Merging and Creative Fix

### Added

- **Merged extra drops**: Extra Loot drops from blocks and mobs are now combined into full stacks, so high Loot levels create far fewer items on the ground.

### Fixed

- **Creative mode**: Breaking ores and crops in Creative mode no longer gives extra loot, because those blocks drop nothing in Creative mode.

## [v207] - 2026-11-22 - ALN:LootSpawner v1.0.2 Render and Script Fixes

### Fixed
- **ALN:LootSpawner**: Unified all material instance render methods to alpha_test; fixed TypeError crash from blockKey reading dimension off a plain Vector3.

## [v206] - 2026-11-22 - ALN:LootSpawner Bug Fixes v1.0.1

### Fixed
- **ALN:LootSpawner**: Corrected block definition group identifier, glass render method, and blocks.json registry warning.

## [v205] - 2026-11-21 - Achievements Always Yes

- Every project now says `- Achievements: Yes, achievement-friendly.` (owner confirmed in game that a pack with `product_type` `addon` keeps achievements allowed). The doc template, `build_payload.py`, `remake_docs.py`, `check_readme_status.py` and the self-test use it, and all `DESCRIPTION.md` files were updated; cheat and command caveats stay as a following sentence.
- Rules: INSTRUCTIONS v37, generator v36, DOCS_RULES and the pack-update skill no longer allow Likely, Not or Unknown.

## [v204] - 2026-11-21 - Overhaul: Duplicates, Stray Files, CI

- Removed stray files from the repo root (three old update `.sh` files, `descriptions.zip`) and the duplicate `tests/test_crafting_template.py` (same file as `scripts/`).
- CI now runs every `scripts/test_*.py` automatically and fails when `docs/` is out of date (`build_context7_docs.py --check`).
- Context7 rules page no longer repeats the lines `PACK_GENERATOR_INSTRUCTIONS.md` copies from `INSTRUCTIONS.md` (about 13 KB smaller, no double answers).
- Removed unused imports in three scripts; `tests/output/` is ignored by git.
- Open: `MCPEDL/Maps/Oneblock-SM/DESCRIPTION.md` has no Overview and Features sections (needs real text).

## [v203] - 2026-11-21 - Forced Author and Add-on Type, MCicons Index

- Every manifest now MUST have `metadata.authors` = `["ALNStudios"]` and `metadata.product_type` = `"addon"`: `manifest_tools.ensure_metadata` forces both during the build and `validate_manifest_titles.py` reports a miss. The rule notes that product_type does not guarantee achievements from game 26.50.
- `docs/mcicons-index.md` lists every MCicons id so Context7 can check an icon exists; the skills point to it.

## 2026-11-21 - New Addon ALNLootSpawner Arcane Relic Duplicator

### Added
- **ALNLootSpawner Arcane Relic Duplicator**: New addon project created from a pack script.

## [v202] - 2026-11-21 - MCicons In AI Skills

- Vanilla item and block icons: MCicons first (INSTRUCTIONS v35 source priority 1b, generator v34, skills `mcpe-context7` Icons section, `mcpe-new-pack`, `checkrm`), then Samples.

## [v201] - 2026-11-21 - Shapeless Recipe Unlock Fix

### Fixed

- **Shapeless Recipes**: Uncrafting, recombining, recycling, stonecutter, and other shapeless recipes now use the unlock format the game expects, so they load without errors.

## [v200] - 2026-11-21 - Cleanup and Fixes

### Fixed
- **Menu Version**: The menu title and About screen showed v16. They now show the real pack version.
- **Locked On Text**: The Locked on message now only updates when the target changes or about every second and a half, so it no longer flickers or hides other action bar messages.
- **Aim Circle Timeout**: The aim circle is refreshed every 30 minutes so it no longer disappears after an hour of holding a bow.

### Changed
- **Description**: The page now matches the menus: Combat Settings with its groups, Quick Presets, the Tuning screen, and the Aura, Always Critical and Target Highlight cards.

### Removed
- **Unused Files**: The 10 old circle particle files from before the screen circle were deleted. Nothing in the add-on used them.

## [v199] - 2026-11-21 - Spider Model Fix

### Fixed

- **Spider and Cave Spider**: They no longer replace the game's own models, which fixes the animation and model errors.

## 2026-11-21 - New Addon ALN PortalDoors

### Added
- **ALN PortalDoors**: New addon project created from a pack script.

## [v198] - 2026-11-21 - Core Height Fix

### Fixed
- **Correct starting height:** The central block now sits at 0 64 0, with Bedrock at 0 63 0 and the world spawn at 0 65 0. The bonus Emerald Block appears at 1 65 0.

## [v197] - 2026-11-21 - Void Cleaner Guard

### Fixed
- **Reliable first-join setup:** Players are marked as set up only after the Bedrock footing exists, so setup retries if the starting chunk was not loaded yet.
- **No repeated notice:** The cleaning message is sent once, only to the player being set up.
- **Trader menu error text:** Removed the outdated Trader Post reference.
- **Shop item count:** Corrected the listed number of purchasable supplies to 173.

## [v196] - 2026-11-21 - Lucky Block Types

### Added
- **Lucky block types**: The center block now comes back as one of 7 types: All-Round, Farming, Building, Combat, Mining, Mystic or Treasure. Each has its own texture and favors matching good results.
- **14 new results**: Wooden Sword, Wooden Pickaxe, Experience Spark, Archer Starter, Coal Starter, Book Stack, Emerald Find, Stone Sword, Stone Pickaxe, Lapis Pinch, Lucky Coin, Iron Blade, Arrow Quiver and Spare Shield.
- **Falling Anvil**: A warning shows on the action bar, then an anvil drops from above you.
- **Thunder Pig and Thunder Villager**: A mob appears and lightning strikes it about a quarter of a second later.
### Improved & Balanced
- **Action bar only**: Results, the first-join tip and the Luck Ledger now show on the action bar instead of in chat.

## [v195] - 2026-11-21 - Island Setup Fix

### Improved & Balanced
- **Spawn point**: You now start standing on the lucky block in the center of the island, and the world spawn is set there.
- **Island setup on first join**: The island, lucky block, starter chest and spawn point are now built when you first join, and the empty-world platform below is cleared.

## [v194] - 2026-11-21 - MCicons, Lib READMEs, Samples In Build And Sync

- Minecraft icons now come from MCicons v2.1.1: `build-and-sync.yml` downloads the release file `mcicons-2.1.1.tgz` into `reference/mcicons/` (one file, hash-checked); recipe images and rule 1.5 use it first.
- Bedrock samples sync now runs inside `build-and-sync.yml` (Mondays, manual runs, or when `bedrock-samples.txt` is missing); `sync-bedrock-samples.yml` is removed.
- 53 packs got `behavior_pack/scripts/lib/README.md` (script notes for the AI review), made by `scripts/make_lib_readmes.py`.
- Old crafting and recipe image tests fixed (cairosvg tests skip when it is missing).

## [v193] - 2026-11-21 - OneBlock World Icon in mcworld

- OneBlock world builder: a `world_icon.jpeg` (or `world_icon.jpg`) in `MCPEDL/Maps/<map name>/` is now added automatically to every generated `.mcworld` as `world_icon.jpeg` in the world root, replacing any icon from the Mcpeworlds foundation. A file that is not a JPEG stops the build, and the archive check fails when the icon is missing.

## [v192] - 2026-11-21 - Stained Glass Recycling and Spider Fixes

### Fixed

- **Stained Glass Pane Recycling**: The recycle recipes for colored glass panes now give back the matching stained glass instead of failing to load.
- **Spider and Cave Spider**: Their models now load without animation errors.

## [v191] - 2026-11-21 - Leaf Clearing

### Added

- **Leaf Clearing**: Tree Capitator now clears the leaves of the tree it fells, and they still drop some saplings, sticks, and apples (Oak and Dark Oak only).

### Improved & Balanced

- **Auto-Switch Blocks**: Pistons, Sticky Pistons, and Observers now use a Pickaxe, Creaking Hearts and Cacti use an Axe, and Blocks of Dried Kelp use a Hoe.

## [v190] - 2026-11-21 - Kit Zips, Catalog Versions, OneBlock In Build And Sync

- Three kit zips only: `New-Pack.zip`, `Update-Pack.zip`, `Maintenance.zip` in `MCPEDL/AI Review/` (map text + scripts under `files/`); the six old kit files are removed.
- MCPEDL catalog versions now read `## [vN]` and `## [X.Y.Z]` changelog headings, fall back to the manifest, and warn when changelog and manifest differ.
- OneBlock world builds run inside `build-and-sync.yml` (optional `map_name` input); `build-oneblock-variants.yml` is removed.

## [v189] - 2026-11-21 - AI Review Folder

- AI review files, zips and kits now live in `MCPEDL/AI Review/` (links, workflow and scripts updated); the next build regenerates them and removes the old `ai-review/` folders.
- Every pack with a `main.js` also has `behavior_pack/scripts/lib/README.md` for the AI review (rule, checklist and payload warning).

## [v188] - 2026-11-21 - Tree Replanting

### Added

- **Tree Replanting**: After Tree Capitator fells a whole tree, a matching sapling is planted where the trunk stood, using one sapling from your inventory (free in Creative).

### Improved & Balanced

- **Crop Growth Setting**: The random tick speed the pack sets on first load is now listed in the description and can be turned off in the script settings.

## [v187] - 2026-11-21 - Startup Crash Fix

### Fixed
- Fixed the map script stopping at startup with "cannot read property 'subscribe' of undefined". The Ledger throw event is not available in the game's script version, so it was replaced with a scan that returns a dropped Ledger to its owner. The market, core regeneration and rewards run again.

## [v186] - 2026-11-21 - Inventory Icons And Core Height

### Fixed
- **Inventory icons**: market slots now use each item's inventory icon (the flat item sprite) wherever the game has one, and the block's own texture for full blocks. 26 slots with missing or wrong textures were corrected, including Lever, Hopper, Repeater, Comparator, Nautilus Shell, Dragon's Breath, Heart of the Sea, Furnace, Oak Door, Piston, Shulker Box, Bamboo, Observer, Tripwire Hook, Warped and Crimson Stem, Ender Chest, Conduit, Lantern and Sugar Cane.
- Shield and Magma Block have no flat icon in the game files, so they show text only instead of a broken picture.

### Changed
- **Core height**: the central block is now at 0, 64, 0 and the world spawn point is at 0, 65, 0 (on top of the block).
- Existing worlds: a block left at the old height (0, 0, 0) is not moved.

## [v185] - 2026-11-21 - Lucky Block Textures

### Added
- **Lucky block look**: The lucky block now has its own gold texture, with a question mark on the sides, a four-leaf clover on top and a plain gold bottom.

## [v184] - 2026-11-21 - Script Lib Folders

- Import-only Python modules moved to `scripts/lib/`; optional `behavior_pack/scripts/lib/` rule for pack scripts.

## [v183] - 2026-11-21 - Context7 Docs Folder

- Context7 now indexes only `docs/` (bedrock guide, instructions reference, scripts and workflows summary).
- AI review prompt is one short Context7 instruction; `docs/**` and `context7.json` pushes no longer start the build.
- Context7 lookups are batched: one query per library.

## [v182] - 2026-11-21 - Ledger Keep, Icon Fixes, Action Bar, About Button

- **OneBlock Natural Market v13**: Ledger keep/return, icon fixes, action bar feedback, About button.

## [v181] - 2026-11-20 - AI Review Kits: Directory Map and Skills

### Added
- **Context7 router skill** `.agents/skills/mcpe-context7/SKILL.md`: says which of the four Context7 libraries to query for what, and when a script must come from the kit zip.
- **Kit zips** `New-Pack_files.zip`, `Update-Pack_files.zip`, `tools_files.zip`: the complete, unchanged scripts a task has to run, as real files under `files/`. They cost no context.
- `scripts/test_ai_review_kits.py` (in CI).

### Changed
- **AI review kits are a directory map plus skills** (about 12 KB each, was 152 to 230 KB). The map lists directories only and is built from the working tree, so it cannot go stale.
- Per-package exports no longer include `changelog_views/*` and `Package/*.listing.md` (generated, never hand-edited) and no longer trigger on them. The prompt points to the skills instead of repeating their rules.
- Every package zip now carries the update scripts under `files/`.
- `context7.json`: indexes `.agents/skills`, stale exclude entries removed. `enrich_ai_review.py` no longer injects a repo map into the kits.

### Fixed
- `Update-Pack_tools.txt` was a byte-identical copy of `New-Pack_tools.txt` and had no update skill or update scripts.
- `mcpe-pack-update` pointed to the retired `collect-ai-review-files.yml`.

## [v180] - 2026-11-20 - AI Review Guard And Recipe Image Logger

### Added

- **Recipe image report**: Every build that generates recipe images now ends with a report that lists each pack, its recipes, the images in assets/recipes/ and the exact reason when a pack has no images. It shows in the run's Summary tab, as warnings in the log and as the recipe-image-report download.

### Improved & Balanced

- **AI review files**: The per-package AI review files in MCPEDL/*/*/ai-review/ are now rewritten only when that package changed, so unchanged packages no longer get a new commit on every build.

## [v179] - 2026-11-20 - Tutorial Platform Update

### Added
- **Tutorial platform**: each of the first 8 core breaks adds a grass block beside the core, building a 3x3 platform around it. Players get a short message for each step.
- **Anti-phase rescue**: a player inside the central block or the 3x3 platform is teleported on top of the central block.

### Changed
- **No bedrock**: the core no longer sits on a bedrock block. Existing worlds clear the old bedrock block automatically.
- **Standard market screen**: the market uses the game's standard form screen again. The chest-style screen files were moved to `resource_pack/ui_chest_disabled/` and are not loaded.

## [v178] - 2026-11-20 - Chest Market Screen Restored

### Fixed
- Fixed the blank chest-style market screen. The game's form container is 0 x 0 pixels, so the percentage sizes resolved to nothing. The container now fills the screen, and the market panel sizes itself from that.

### Changed
- The chest-style screen is active again. Run `/tag @s add obm_vanilla_ui` to use the game's standard form screen instead, and `/tag @s remove obm_vanilla_ui` to switch back.

## [v177] - 2026-11-20 - Standard Market Screen

### Fixed
- The market now opens in the game's standard form screen. The custom chest-style screen showed a blank menu in testing, and it also produced `Unknown property [orientation]` UI errors, so it has been taken out of the loaded resource pack.
- The market menus, purchases and selling work as before.

### Changed
- The chest-style screen files were moved to `resource_pack/ui_chest_disabled/` and are not loaded by the game. The `obm_vanilla_ui` tag from v9 is no longer needed.

## [v176] - 2026-11-20 - Standard Screen Option

### Added
- Added an option to use the game's standard form screen for the market. Run `/tag @s add obm_vanilla_ui` to switch to it, and `/tag @s remove obm_vanilla_ui` to switch back to the chest-style screen. The market menus and purchases work the same on both screens.

## [v175] - 2026-11-20 - Market Screen Fix

### Fixed
- Fixed the market screen showing blank. The screen is now created through the game's form factory, so it receives the form's title, text and slot buttons.

## [v174] - 2026-11-20 - Menu Icons Fix

### Added
- **Menu icons**: The Chest button, Deposit All and every chest in your list now show the ChestLog icon.

### Improved & Balanced
- **Readable text**: All gray text in the menus and item description is now white, yellow or aqua so it stands out from the background.
- **Simpler registration**: Chests are no longer labeled with a sign. The name you type shows in your Chest list.

### Fixed
- **Missing icons**: Menu buttons no longer show purple and black squares.

## [v173] - 2026-11-20 - Wireless Storage Upgrade

### Added
- **Unregister option**: Sneak and use the ChestLog on a registered chest and switch on Unregister to remove it. Waiting items are delivered or dropped.
- **Category sorting**: Chests now sort tools, armor, food, then everything else, alphabetically within each group.
- **Durability kept**: Items sent to an unloaded chest keep their durability as well as names, lore and enchantments.

### Improved & Balanced
- **Shared buffer**: Waiting items are stored per chest for the whole world and delivered as soon as the chunk loads, even while the owner is offline.
- **Busy screen retry**: The menu waits and reopens if another screen was open when you used the item.
- **Clearer messages**: Deposit All now says when nothing matched or when a chest could not buffer items.
- **Minimum version**: Requires Minecraft Bedrock 1.26.60 or newer.

### Fixed
- **Broken chests**: A registered chest that is broken is unregistered and its waiting items drop where it stood.
- **Double chests**: Breaking one half of a registered double chest keeps the other half registered.
- **Menu overlap**: The menu no longer opens on top of a chest screen.
- **Failed saves**: If a save fails, items stay in your inventory instead of being lost.
- **Shared chests**: Only the player who registered a chest can rename or unregister it.

## [v172] - 2026-11-20 - Offhand Torch, Grass, and Recipe Fixes

### Added

- **Redstone Torch Offhand**: Redstone Torches can now be held in your offhand like other torches.

### Improved & Balanced

- **Sleeping**: The add-on no longer changes how many players must sleep to skip the night.
- **Newer Game Support**: The Behavior Pack now targets the script version that ships with Minecraft 1.26.50.

### Fixed

- **Grass and Shears**: Auto-switch now also recognizes Short Grass and Tall Grass.
- **Stairs Recipes**: Stairs crafting recipes with uneven layouts now use full-width layouts, and the Bamboo Mosaic Stairs recipe file name is corrected.

## [v171] - 2026-11-20 - Script Split and Tool Fixes

### Improved & Balanced

- **Organized Scripts**: The add-on's code is now split into separate files in a lib folder, one for each feature, so it is easier to maintain. Nothing changes in game.

### Fixed

- **Auto-Switch Blocks**: Auto-switch now picks a Pickaxe for Blocks of Coal, Quartz blocks, Bone Blocks, Respawn Anchors, Conduits, and Lightning Rods, and Packed Mud no longer switches you to a shovel.
- **Fortune on Iron and Gold**: Domino Ore Miner now applies Fortune to Iron Ore and Gold Ore, including their Deepslate versions, like it already did for other ores.
- **Leaving the World**: Chain mining pause and pending tool wear are now cleared when a player leaves, so nothing carries over.

## [v170] - 2026-11-20 - Block Tool and Fortune Fixes

### Fixed

- **Auto-Switch Blocks**: Auto-switch now picks a Pickaxe for Blocks of Coal, Quartz blocks, Bone Blocks, Respawn Anchors, Conduits, and Lightning Rods, and Packed Mud no longer switches you to a shovel.
- **Fortune on Iron and Gold**: Domino Ore Miner now applies Fortune to Iron Ore and Gold Ore, including their Deepslate versions, like it already did for other ores.
- **Leaving the World**: Chain mining pause and pending tool wear are now cleared when a player leaves, so nothing carries over.

## [v169] - 2026-11-20 - Restock Get Everything

### Added
- **Get Everything**: A new toggle in the Sort Settings Book makes the Restock Feather pull every matching item from nearby chests, not just one full stack, until your inventory is full. It is off by default.

## [v168] - 2026-11-20 - Sneak Click Chest Controls

### Improved & Balanced
- **Chest Sorting**: Sneak and right-click a chest with the Auto-Sort Feather to sort it. Sorting your backpack stays a plain right-click.
- **Stock Chest**: Sneak and right-click a chest with the Restock Feather to stock it with the items your backpack shares with it. Restock stays a plain right-click.
- **Sneak Use**: Sneaking and right-clicking a feather in the air no longer does anything, so Quick Stack is gone.
- **Container Support**: Sorting, stocking and Restock now work with copper chests and every other chest type, as well as barrels and shulker boxes.

## [v167] - 2026-11-20 - Island Core Completion Fix

### Fixed

- **Finished Islands Keep No Bedrock**: When the last island block is mined, the bedrock under and around the core is now always cleared, the core turns into the island floor and the reward chest appears. Islands that got stuck with an empty core and leftover bedrock repair themselves within a few seconds of loading.
- **Completion Can't Be Skipped**: A failing sound or particle effect can no longer stop an island from finishing or from refilling its core.
- **Island Trees On Real Ground**: Trees now grow only on solid island ground. They no longer float at island edges or stand in empty space.
- **Right Soil For Every Tree**: Trees now stand on soil that suits them: grass, podzol, mud, moss, mycelium or nylium. A small soil patch is laid under a tree when the island floor is something else, but never over buildings.
- **No Stray Trees**: The Elytra Hangar no longer grows an oak tree on End stone, and second trees keep their distance from the first.
- **Effects Log Errors**: A few special effects no longer cause particle errors in the game log.
- **World Pack Reference**: The world's pack reference now matches the pack version, and map builds keep it in sync automatically.
- **Void End Dimension**: The End is now a void in every build of the map, matching the Overworld and Nether.

## [v166] - 2026-11-20 - Recipe Images For All Packs

### Improved & Balanced

- **Recipe images**: One generator now builds the crafting recipe images and item sprites for every pack, including Grand Banquets and Monster Companions. The two pack-specific generators and the --include-dedicated option are removed.

## [v165] - 2026-11-20 - Missing Recipe Images

### Improved & Balanced

- **Recipe images**: Build Changed Packs & Sync Catalogs now also generates crafting recipe images on a push when a pack has crafting recipes but no images in assets/recipes/.

## [v164] - 2026-11-20 - Recipe Image Trigger

### Improved & Balanced

- **Recipe images**: Build Changed Packs & Sync Catalogs now also regenerates crafting recipe images when a file in behavior_pack/items/ changes.

## [v163] - 2026-11-20 - Feather Only Chest Sorting

### Improved & Balanced
- **Chest Sorting**: Sneak and right-click now sorts a chest only while you hold the Auto-Sort Feather, so an empty hand no longer sorts it.

## [v162] - 2026-11-20 - Restock Stocking

### Added
- **Restock Stocking**: Sneak and right-click the Restock Feather to quick-stack your items into nearby chests, the same as the Auto-Sort Feather.
- **Leave 1 Item in Chest**: A new toggle in the Sort Settings Book keeps one item of each type in a chest when restocking, so Quick Stack still finds that chest.

## [v161] - 2026-11-20 - Add-on Package

### Improved & Balanced
- **Add-on Package**: The project is now built as a complete add-on with both packs, so it imports as one add-on file.

## [v160] - 2026-11-20 - Item Group

### Added
- **Item Group**: The Auto-Sort Feather, Restock Feather and Sort Settings Book are now grouped together as OneClickSort in the Creative inventory under Items.

## [v159] - 2026-11-20 - Crafting Recipes

### Added
- **Crafting Recipes**: Craft the Auto-Sort Feather from an Emerald, Feather and Hopper, the Restock Feather from a Gold Ingot, Feather and Chest, and the Sort Settings Book from a Book, Lapis Lazuli and Redstone Dust. All recipes are unlocked from the start.

## [v158] - 2026-11-20 - Custom Items

### Added
- **Custom Items**: The Auto-Sort Feather, Restock Feather and Sort Settings Book are now real items found in the Creative inventory under Items, so no Anvil renaming is needed.

### Improved & Balanced
- **Sort Settings**: Right-click the Sort Settings Book to open the menu.

### Fixed
- **Sorting**: Sorting a chest or backpack no longer fails when matching stacks merge completely into another stack.
- **Sort Settings**: The settings menu opens again.

## [v157] - 2026-11-20 - Pack Variants and Restock

### Added
- **Pack Variants**: Choose Simple (default) or Normal (with particles) in the pack settings; only Normal shows particles above sorted chests.
- **Restock**: Right-click a Feather renamed Restock to refill partial stacks in your hotbar and backpack from chests, trapped chests and barrels within 6 blocks.

## 2026-11-20 - New Script ALNOneClickSort

### Added
- **ALNOneClickSort**: New script project created from a pack script.

## [v156] - 2026-11-20 - Chest Market UI

### Fixed
- Fixed the UI errors `Unknown property [orientation]` for `dynamic_button`, `long_form_dynamic_buttons_panel` and `inside_header_panel`. The market screen no longer redefines the game's own form controls; it uses its own uniquely named controls instead.
- Other forms in your world (from other add-ons) use the normal game screen again. The market screen now appears only for Natural Market forms.

### Improved
- The market is now a large chest-style panel, 88% of the screen height, with 9 square slots per row. It scales with any screen size or UI scale.

## [v155] - 2026-11-20 - Responsive Market UI

### Fixed
- The market screen now sizes itself as a percentage of the screen, so it adjusts to any screen size or UI scale instead of using a fixed 460 x 350 panel.
- The slot grid is now 9 columns by 3 rows as described, instead of 3 columns by 9 rows, which ran past the bottom of the panel.

### Improved
- Slots, item icons and labels scale with the panel and keep square slots.

## [v154] - 2026-11-20 - README Sync Fix

### Fixed
- **OneBlock README sync**: a map with no current world archive no longer stops the whole build. The sync prints a warning and leaves that map's README unchanged, so the later build steps still run.

## [v153] - 2026-11-20 - Diagnostic Log

### Added
- Added a diagnostic log for map creators and testers. It records startup, core regeneration, Ledger use, core breaks, player spawns and errors in the content log.
- Added an optional in-game debug mode that shows the same messages in chat, and a status command that reports the current core state.

## [v152] - 2026-11-20 - Startup Fix

### Fixed
- Fixed the map script stopping during startup. Because of this, the Natural Market Ledger, core regeneration, Coin rewards and the automatic core restore from v3 did not run.
- The central block now regenerates after being broken, and is restored if something else removes it.

## [v151] - 2026-11-20 - Core Reliability Update

### Fixed
- The central block is now restored automatically if an explosion, piston or command removes it.
- Selling items no longer risks deleting items that were moved while the confirmation was open.
- Blocks that cannot stand on their own (torches, doors, saplings and similar) no longer enter the regeneration pool.
- The next-tier message now correctly shows personal breaks.

### Improved
- Saved regeneration-pool data is more compact and no longer repeats unlocked milestone blocks.

## 2026-11-20 - New Addon ALN ChestLog

### Added
- **ALN ChestLog**: New addon project created from a pack script.

## [v150] - 2026-11-20 - Island Trees And Effects Fix

### Fixed

- **Island Trees On Real Ground**: Trees now grow only on solid island ground. They no longer float at island edges or stand in empty space.
- **Right Soil For Every Tree**: Trees now stand on soil that suits them: grass, podzol, mud, moss, mycelium or nylium. A small soil patch is laid under a tree when the island floor is something else, but never over buildings.
- **No Stray Trees**: The Elytra Hangar no longer grows an oak tree on End stone, and second trees keep their distance from the first.
- **Effects Log Errors**: A few special effects no longer cause particle errors in the game log.
- **World Pack Reference**: The world's pack reference now matches the pack version, and map builds keep it in sync automatically.
- **Void End Dimension**: The End is now a void in every build of the map, matching the Overworld and Nether.

## [v149] - 2026-11-20 - World Loading Fix

### Fixed

- **World Pack Reference**: The world's pack reference now matches the pack version, and map builds keep it in sync automatically.
- **Void End Dimension**: The End is now a void in every build of the map, matching the Overworld and Nether.

## [v148] - 2026-11-20 - Leash Limit

### Improved & Balanced
- **Rope limit**: The tether is now 10 meters long. Partners can no longer get farther apart than that, including straight up or down, so building or flying away from your partner pulls you back.
- **Tension**: You feel tension from 6 meters and are pulled toward your partner beyond 8 meters. The pull now works up and down as well. Strain damage starts beyond 9 meters.
- **Leash look**: The beam is now a brown leash-style line that keeps the same color at every distance. The on-screen display still shows the four distance states.
- **Own beam particle**: The beam no longer uses the built-in flame, spark and happy particles, so it needs no extra particle variables.

## [v147] - 2026-11-20 - Test Dummy

### Added
- **Test Dummy**: The Controller has a new Spawn Test Dummy option for testing alone. It places a stand-in partner next to you that you are leashed to once you pick a role. Removing it, or ending the challenge, takes it away. A real partner who picks the other role replaces it.

## [v146] - 2026-11-20 - Faster Grinders

### Added
- **Grinder Batches**: A stack mob that dies to lava, fall damage, fire or anything else that is not a player now takes up to 5 stack mobs with it at once, dropping their normal items without experience or rare drops.

### Improved & Balanced
- **Idle Scanning**: Merging now checks less often after several quiet passes with nothing to merge, and checks normally again when a new mob appears.
- **Armor Drop Chance**: Looting now raises the chance that a Zombie or Husk stack drops armor in a Sneak Kill.

## [v145] - 2026-11-19 - Circle Size Matches Degrees

### Changed
- **Aim Circle**: The on-screen circle size is now exactly proportional to the Bow Aimbot angle. Each degree adds 1.6 pixels, so 25 degrees is the 40 by 40 size, 5 degrees is 8, 50 degrees is 80, and doubling the angle doubles the circle.

## [v120] - 2026-11-19 - Switch AI Review to Context7, Remove Bundled Reference Files

### Changed
- **AI Review**: Per-pack AI review downloads in `MCPEDL/README.md` now link directly to `<PackName>.txt`. Removed `bedrock-samples.txt`, `server.txt`, `server-ui.txt`, and `server-admin.txt` from per-pack zip bundles — no longer needed since Context7 provides live, up-to-date Minecraft Bedrock API and vanilla reference documentation.
- **Vanilla Reference Source**: Updated `scripts/collect_ai_review.py` instructions to use **Context7** (https://context7.com) as the primary vanilla reference API for AI agents working on pack updates.

### Cleanup
- Removed all 54 per-pack `ai-review/*.zip` files from `MCPEDL/*/ai-review/`.
- `scripts/auto_ai_review.py` no longer generates per-pack zip bundles.
- `scripts/build_mcpedl_readme.py` links `.txt` files directly in the AI Review column.

---

## [v144] - 2026-11-19 - Context7 Full Support, Build Pruning & AI Review Token Optimization

### Added
- **Context7 Configuration**: Added root `context7.json` and `llms.txt` with optimized exclusions and high-density Bedrock add-on development rules.
- **Build Snapshot Pruning**: Added `scripts/prune_old_builds.py` to prune builds while retaining at least 1 current and 1 old version snapshot per project, freeing 240+ MB.

### Improved & Balanced
- **Token-Efficient AI Review**: Streamlined `scripts/collect_ai_review.py` and `scripts/auto_ai_review.py` to use dynamic Action Notes (Update/Creation/Maintenance) and delegate instruction schemas and script formats to Context7 querying.
- **Cleaned Review Exports**: Excluded redundant upstream category READMEs and non-code marker files (`LOCK`, `.gitkeep`) from AI review bundles.
- **Build Retention Policy**: Updated `scripts/auto_bump_and_build.py` default `KEEP_VERSIONS` to 2.

---

## [v143] - 2026-11-19 - Tome Lore Stories

### Added
- **Tome Lore Stories**: Every tome now shows a short legend in its tooltip under the ability list.
### Improved & Balanced
- **Frost Weaver Durability**: Frost Walker II now costs 1 durability for every 4 freezes instead of every freeze, so a tome lasts much longer when crossing water.
- **Refreshing Tooltips**: Tome tooltips update themselves when their text changes, so older tomes pick up the new ability text and legends.
### Fixed
- **Void Phantom Tooltip**: The two over-long tooltip lines are shortened so they are no longer cut off.

## [v142] - 2026-11-19 - Upload Intro and Loot Table Check

### Added
- **Loot table check**: `scripts/check_loot_tables.py --project <folder> --samples <bedrock-samples clone>` compares a pack's loot tables with the vanilla ones. It fails when a pack table is spelled differently from a vanilla table (it would override nothing) and lists vanilla entries that the pack copy lost or added.
### Fixed
- **Upload changelog intro**: a CurseForge changelog entry for a single update no longer starts with the filler line "Packed with the vX update" when the version is the same. The line stays for merged updates.

## [v141] - 2026-11-19 - Mob Loot Rolls

### Improved & Balanced

- **Mob loot rolls**: Mobs are now boosted by rolling their loot again with the weapon you killed with, so rare drops stay rare but get more chances to appear.
- **Lighter mob farms**: The booster no longer tracks nearby items for mob kills, which reduces lag and removes the 2x limit on rare drops.

## [v140] - 2026-11-19 - Faster Mob Loot

### Improved & Balanced

- **Faster mob kills**: The booster now remembers each mob's rare drop list instead of rebuilding it on every kill, which reduces lag in mob farms.

## [v139] - 2026-11-19 - Circle Size By Degrees

### Changed
- **Aim Circle**: The on-screen circle is now sized by the Bow Aimbot angle. At the default 25 degrees it is shown at the 40 by 40 picture's own size, and other angles are scaled from that in proportion to the angle, from 8 pixels at 5 degrees up to 102 pixels at 50 degrees.

## [v138] - 2026-11-19 - One Circle Picture

### Changed
- **Aim Circle**: The screen circle now uses one 16 by 16 picture, resource_pack/textures/particle/aln_circle.png, and the game stretches it to the size that matches the Bow Aimbot angle. The 10 separate aln_circle_4 to aln_circle_13 pictures are no longer used.

## [v137] - 2026-11-19 - Crosshair Circle On Screen

### Changed
- **Aim Circle**: The circle is now drawn on the screen at your crosshair instead of in the world, so it stays exactly on the crosshair and does not lag when you turn. It uses the same 10 circle pictures, aln_circle_4.png to aln_circle_13.png, chosen by the Bow Aimbot angle. This adds a resource pack file, ui/hud_screen.json, and it uses the screen title while you hold a bow with Target Highlight on.

## [v136] - 2026-11-19 - Aim Circle Pictures

### Changed
- **Aim Circle**: The circle around your crosshair is now a picture instead of flame dots. There are 10 circle pictures, 4 by 4 up to 13 by 13 pixels, one for each Bow Aimbot angle from 5 to 50 degrees. They are the files aln_circle_4.png to aln_circle_13.png in resource_pack/textures/particle.
- **Smooth Following**: The target picture and the aim circle now refresh every tick instead of 4 times a second, so they follow the target and your crosshair without flickering.
- **Bow Aimbot Angle**: The angle slider in Tuning now goes up to 50 degrees.

## [v135] - 2026-11-19 - Parry Text Removed

### Changed
- **Parry Effect**: Blocking a hit with Shield Always Active no longer shows "Parried!" on the action bar. The sparks, the shield sound and the push on a melee attacker stay.

## [v134] - 2026-11-19 - Shield Parry Effect

### Added
- **Parry Effect**: Every hit that Shield Always Active blocks now shows sparks in front of you, plays the shield sound, shows "Parried!" on the action bar and pushes a melee attacker back.

## [v133] - 2026-11-19 - Target Image and Line Of Sight

### Added
- **Target Picture**: Target Highlight now shows a small picture above the target Bow Aimbot picks, only visible to you. The picture is the file resource_pack/textures/particle/aln_target.png, a 16 by 16 image.
- **Aim Circle**: Target Highlight also draws a circle of flame dots around your crosshair that shows the Bow Aimbot aim range. A new Tuning choice switches it on or off.

### Changed
- **Line Of Sight**: Bow Aimbot now ignores mobs and players that are hidden behind blocks, and picks the one closest to your crosshair among those you can see.

## [v132] - 2026-11-19 - Water Clutch Cleanup

### Fixed
- **Water Cleanup**: Always Water Clutch now removes its water as soon as you land, including the water that spread sideways from it, instead of leaving it behind. It still removes the water after about 2 seconds at most.

## [v131] - 2026-11-19 - Gear and Dummy

### Added
- **Keep Gear On Death**: Your items, armor and off hand are set aside when you die and given back when you respawn, for you only and without changing the world rules.
- **No Knockback**: Cancels the push you get from melee hits.
- **Target Highlight**: Shows particles above the target Bow Aimbot picks and names it on the action bar while you hold a bow.
- **Practice Dummy**: A new Combat Menu button that spawns a harmless zombie 3 blocks in front of you for testing, for 2 minutes.
- **Knockback Slider**: A Tuning slider that makes the knockback you deal weaker or stronger, from 0 to 200 percent.
- **Aura Options**: Tuning choices for Aura Mode to hit mobs and players, mobs only or players only, and to turn you to face the target with a hit sound.
- **Totem Pop Effect**: Never Die now shows the totem particles and plays the totem sound when it saves you from a deadly hit.

### Changed
- **Combat Toggles**: The toggles screen now has 13 switches, and the Combat Menu has a Practice Dummy button before Back.

## [v130] - 2026-11-19 - Never Die

### Added
- **Never Die**: A new toggle that keeps you at half a heart instead of dying, even from a one-hit explosion such as a creeper. The void and the kill command still work. The combat toggles screen now has 10 switches.

### Fixed
- **Totem After A Pop**: Auto Totem and Infinite Totem no longer ignore deadly hits that land within a quarter second after a totem pops, such as the second damage of an explosion.

## [v129] - 2026-11-19 - Friends and Tuning

### Added
- **Friends**: Pick online players as friends in the new Combat Menu. Aura Mode and Bow Aimbot skip your friends, and the list is kept when they go offline.
- **Tuning**: Six sliders change Aura range, Aura damage, Aura targets, Bow Aimbot range, Bow Aimbot angle and Always Critical damage. The starting values match the old fixed numbers, and a reset switch restores them.
- **Auto Golden Apple**: Eats a golden apple from your inventory for you when your health is 4 hearts or less, with a 20 second wait between apples.
- **Damage Display**: Shows the damage of each hit you land on the action bar.
- **Quick Toggle**: Sneak while using the Combat Helper to switch all your toggles off, and do it again to bring them back.
- **Starter Item Setting**: A pack choice between No Starter Item (default) and Give Starter Item, which gives each player a Combat Helper the first time they join.

### Changed
- **Combat Menu**: The first main menu button is now Combat Menu, which opens Combat Toggles, Friends and Tuning. The combat toggles screen now has 9 switches.
- **Starter Item**: The Combat Helper is no longer given automatically on first join. Turn on Give Starter Item in the pack settings to get the old behavior.

## [v128] - 2026-11-19 - New Name

### Changed
- **New Name**: The add-on is now called Combat Helper. The item, its menus, the pack titles and the description all use the new name. The item still uses the cursor look, and your existing item, saved toggles and worlds keep working.

## [v127] - 2026-11-19 - Context7 MCP Documentation Lookup

### Added
- **Context7 lookup rule (1.16)**: documentation, API, vanilla data and repo scripts are now read through Context7 query-docs from four fixed libraries instead of pasted URLs.

### Improved & Balanced
- **Source references**: source priority, version refs and trusted sources now point to the Context7 libraries; the generator, new-pack skill and docs rules follow.

## [v126] - 2026-11-19 - Rare Mob Drops

### Improved & Balanced

- **Rare mob drops**: Rare mob drops still drop and are now boosted by a smaller amount, up to 2x, while common drops keep your full Loot level.

## [v125] - 2026-11-19 - Loot Tables and Commands

### Added

- **Booster command**: Type /aln:booster in chat to open the Booster menu without renaming a Book.
- **Loot switches**: The XP & Loot Booster menu now has Ores, Crops and Mobs switches, so you can choose which kinds of loot are boosted.
- **Limit message**: A short Action Bar message tells you when the booster limit is reached and some extras were skipped.

### Improved & Balanced

- **Real loot rolls**: Ores and crops are now boosted by rolling the block's own loot again, so only items the block can really drop are multiplied and a wrong tool gives no bonus.
- **Matching mob drops**: Mob loot is matched against what that mob can drop, so items thrown or dropped nearby are no longer multiplied.

### Fixed

- **Version number**: The menu title and About screen now show the current add-on version.

## [v124] - 2026-11-19 - Wool Recipe

### Added
- **Wool Recipe**: The ALN Pointer can now be crafted from 7 wool of any color in a cursor shape: the top row, the left and middle squares of the middle row, and the left and right squares of the bottom row. The recipe is unlocked from the start.

### Fixed
- **Menu Version**: The menu title now shows the same version as the pack.
- **Totem Exclusions**: Auto Totem and Infinite Totem now skip the kill command and script-set deaths, which a totem cannot stop in vanilla Minecraft, instead of reacting to them.

## [v123] - 2026-11-19 - Publish to CurseForge accepts vX headings

### Fixed
- **Publish to CurseForge**: the latest changelog heading check now accepts the vX version format (for example [v3]) as well as X.Y.Z, so packs on the new version scheme can be published.

## [v128] - 2026-11-19 - Monster Companions Mount Hint Text Fix

### Fixed

- **Monster Companions riding hint**: Rideable companions show a readable dismount hint.



## [v127] - 2026-11-19 - Monster Companions Primal Beast Biscuit Recipe

### Fixed

- **Monster Companions Primal Beast Biscuit**: The recipe loads without errors and uses a 2x2 layout.



## [v126] - 2026-11-19 - Monster Companions Golden Beast Biscuit Recipe

### Changed

- **Monster Companions Golden Beast Biscuit**: Now crafted with a Primal Beast Biscuit surrounded by 8 Gold Ingots.



## [v125] - 2026-11-19 - Monster Companions Biscuit Recipe Format Fix

### Fixed

- **Monster Companions recipes**: Both biscuit recipes use a newer recipe format to stop loading errors.



## [v124] - 2026-11-19 - Monster Companions Biscuit Recipe Fix

### Fixed

- **Monster Companions recipes**: Both biscuit recipes load without errors and are available from the start.



## [v123] - 2026-11-19 - Monster Companions Recipe and Hoglin Load Fixes

### Fixed

- **Monster Companions recipes**: Both biscuit recipes load without errors and unlock on picking up an ingredient.
- **Monster Companions Hoglin**: The tamed Hoglin loads correctly and still becomes a tamed Zoglin outside the Nether.
- **Monster Companions Zombie**: Removed an invalid animation entry from the Zombie in the Resource Pack.


## [v121] - 2026-11-19 - Monster Companions Error Fixes

### Fixed

- **Monster Companions**: Fixed Behavior Pack loading errors for taming feedback, companion damage protection and loyal Vex particles.

## [v122] - 2026-11-19 - Equal Taming Chances

### Improved & Balanced

- **Taming chances**: Every mob is now tamed with a 50% chance per Primal Beast Biscuit, including the Warden and the Wither.
- **Tamed Warden**: Melee damage is halved from 30 to 15 once tamed.
- **Taming protection**: A newly tamed Warden or Wither gets 10 seconds of Resistance.
- **Wither mount**: The rider sits higher above the Wither's heads, and the Wither flies a little faster when ridden.

## [v121] - 2026-11-19 - Warden and Wither Companions

### Added

- **Boss Subpack**: Choose Default to keep the Warden and the Wither as vanilla bosses, or With Bosses to tame them, in the Behavior Pack settings.
- **Tameable Warden**: On the With Bosses subpack, a Primal Beast Biscuit has a 10% chance to tame a Warden into a companion.
- **Tameable Wither**: On the With Bosses subpack, a Primal Beast Biscuit has a 10% chance to tame a Wither into a companion.
- **Rideable Warden**: A tamed Warden can be ridden and steered on the ground.
- **Rideable Wither**: A tamed Wither can be ridden and steered through the air.

## [v117] - 2026-11-19 - ALN Wireless Headphones Steadier Music

### Fixed
- **ALN Wireless Headphones**: The headphone music now starts in sync with the Jukebox, keeps playing longer while you are away, and loaded-area warnings and muting are more accurate.

---

## [v116] - 2026-11-19 - Boat and Switching Fixes

### Improved & Balanced

- **Universal Clutch v3**: Held items are no longer switched before it is time to place them, and falling checks less ground.

### Fixed

- **Universal Clutch v3**: Fixed an old boat being removed when you die long after a boat clutch.

## [v115] - 2026-11-18 - ALN Wireless Headphones Music Restored

### Fixed
- **ALN Wireless Headphones**: The headphones play the music again, and the paired Jukebox is no longer silenced for people wearing them.

---

## [v119] - 2026-11-18 - Switch AI review vanilla reference to bedrock.dev

- **Vanilla Reference Source**: Updated `scripts/collect_ai_review.py` to use `https://bedrock.dev/` as the primary vanilla reference API instead of the gzipped local file. bedrock.dev mirrors the official Mojang add-on documentation for every version.

## [v118] - 2026-11-18 - MCPEDL AI Review Revert & Vanilla Reference Link

- **MCPEDL Catalog & AI Review**: Reverted back to single `.txt` exports for AI reviews in `MCPEDL/README.md`, removing `.zip` bundle generation.
- **Vanilla Reference in Kits Table**: Added `Vanilla Bedrock Reference (JSON.gz)` to the AI Review Kits table in `MCPEDL/README.md` via `scripts/build_mcpedl_readme.py` and updated `scripts/collect_ai_review.py` instructions with the direct download URL for external AI agents.

## [v114] - 2026-11-18 - ALN Wireless Headphones Music Follows You

### Fixed
- **ALN Wireless Headphones**: The paired Jukebox is now silent for headphone wearers, so the music no longer fades with distance, and it keeps playing until the track ends if the Jukebox is not loaded.

---

## [v113] - 2026-11-18 - [ALN Wireless Headphones Audio Streaming & Fix]
### Added
- **ALN Wireless Headphones**: Enabled live disc audio streaming directly into the player's headphones via `player.playMusic()` when worn.
### Improved & Balanced
- **ALN Wireless Headphones**: Updated unloaded chunk feedback to `Disconnected` and cleanly halted audio streaming when disconnected or unequipped.

---

## [v114] - 2026-11-18 - Headphones Disc Names

### Improved & Balanced
- **ALN MoreDiscs**: All ten discs now use the music disc naming that ALN Wireless Headphones expects. Discs from earlier versions in existing worlds must be crafted again.

## [v117] - 2026-11-18 - Revert MCPEDL AI Review to Single Text Export

- **MCPEDL Catalog & AI Review**: Reverted back to single `.txt` exports for AI reviews in `MCPEDL/README.md`. Removed `.zip` bundle generation from `scripts/auto_ai_review.py` and `scripts/build_mcpedl_readme.py` to prevent redundant tool downloads and save tokens.

## [v116] - 2026-11-18 - MCPEDL AI Review Combined Zip Bundles

- **AI Review Bundles**: Updated `scripts/auto_ai_review.py` and `scripts/build_mcpedl_readme.py` to package `<PackName>.txt` and `<PackName>_tools.txt` into a single downloadable `<PackName>.zip` bundle for each pack in MCPEDL catalog.

## [v118] - 2026-11-18 - Music-Only Audio

### Improved & Balanced
- **ALN Wireless Headphones**: The headphone music always plays as music, with a steady volume.

---

## [v117] - 2026-11-18 - Custom Disc Support

### Added
- **ALN Wireless Headphones**: Custom music discs from other add-ons now play through the headphones.

---

## [v116] - 2026-11-18 - Muted Jukebox & Worn Model

### Added
- **ALN Wireless Headphones**: Worn model, muted paired Jukebox, unpairing and long-distance listening.

### Fixed
- **ALN Wireless Headphones**: Pairing now works with a sneak and use on a Jukebox.

---

## [v115] - 2026-11-18 - ALN MoreDiscs Vanilla Record Group Alignment

### Fixed
- **ALN MoreDiscs**: Aligned custom disc items and crafting item catalog to standard vanilla record group `minecraft:itemGroup.name.record`, preventing custom group registration conflicts on Bedrock.

## [v114] - 2026-11-18 - Item menu_category Namespace Validation & Reply Format Standard

### Fixed
- **Item Group Namespaces**: Prefixed all creative menu_category `group` strings with `minecraft:` across ALN Wireless Headphones, Expanded Basic Arsenal, Grimoire Relics V2, and Mining Helmet, preventing Bedrock parsing errors.
### Improved & Balanced
- **Instructions & AI Review**: Enforced mandatory namespace prefixing on all item/block `menu_category.group` entries in `INSTRUCTIONS.md` and `scripts/collect_ai_review.py`, and reaffirmed strict Reply Format requirements for AI reviews.

## [v114] - 2026-11-18 - Headphones Item Fix

### Fixed
- **ALN Wireless Headphones**: The item now loads correctly, with its icon, a stack size of 1 and its place in the Helmet group.

---

## [v112] - 2026-11-18 - [New Pack Kit Restoration]
### Fixed
- **collect_ai_review.py**: Resolved an issue where `skip_tools` suppressed `New-Pack_tools.txt` generation in `new_pack` mode.
- **MCPEDL Catalog**: Built and linked `ai-review/New-Pack_tools.txt` as the New Pack Kit download in `MCPEDL/README.md`.

---

## [v111] - 2026-11-18 - [AI Review Pipeline Consolidation]
### Improved & Balanced
- **Workflow Automation**: Integrated the AI review bundle artifact upload directly into `build-and-sync.yml` and removed redundant `collect-ai-review-files.yml`.
- **Graph Context Persistence**: Configured `auto_ai_review.py` to unconditionally run `enrich_ai_review.py`, preserving Graphify repo maps and dependency graphs across automated builds.

---

## [v110] - 2026-11-18 - [Specific Minigame Controller Identifiers]
### Improved & Balanced
- **Minigames**: Standardized all 6 minigame controllers from generic \`aln:minigame_controller\` to specific isolated identifiers \`aln:<minigame_name>_controller\` (e.g. \`aln:alphabet_scavenger_hunt_controller\`, \`aln:trivia_vault_controller\`, etc.) across all items, scripts, and mcfunctions.
- **Instruction Files**: Updated \`INSTRUCTIONS.md\` and \`PACK_GENERATOR_INSTRUCTIONS.md\` to mandate \`aln:<minigame_name>_controller\`.
- **Tools Bundle**: Regenerated \`ai-review/tools.txt\` and all minigame review files.

---

## [v109] - 2026-11-18 - [Instruction Optimization & Manifest Template Alignment]
### Improved & Balanced
- **PACK_GENERATOR_INSTRUCTIONS.md (4.3)**: Corrected manifest template name field from legacy \`Add-on Name (v1.0.0)\` to single-version \`Add-on Name (v1)\`.
- **Instruction Audit**: Verified all excerpt sections between \`INSTRUCTIONS.md\` and \`PACK_GENERATOR_INSTRUCTIONS.md\` are 100% synchronized with zero line divergence or truncation.
- **Tools Bundle**: Regenerated \`ai-review/tools.txt\` and \`Update-Pack_tools.txt\`.

---

## [v108] - 2026-11-18 - [Conflict Prevention Standards & Instruction Updates]
### Added
- **INSTRUCTIONS.md (1.12)**: Formally added Conflict Prevention & Isolation rules (mandatory `aln:<name>` namespace and Script API event delegation over vanilla entity JSON replacement).
### Improved & Balanced
- **Instruction Files**: Updated `allenscreations:controller` references to `aln:minigame_controller` in `INSTRUCTIONS.md` and `PACK_GENERATOR_INSTRUCTIONS.md`.
- **Tools Bundle**: Regenerated `ai-review/tools.txt` and `Update-Pack_tools.txt` with the latest rules.

---

## [v107] - 2026-11-18 - [Fix Duplicate UUIDs and Standardize Minigame Controller]
### Fixed
- **OneBlock-Void-Survival**: Generated unique manifest and module UUIDs for the embedded world behavior pack to avoid client duplicate-pack UUID collisions.
- **Minigames**: Migrated custom item identifier from `allenscreations:controller` to `aln:minigame_controller` across all 6 minigame packs (functions, items, scripts).
### Added
- **AI Review**: Refreshed all package AI reviews with standardized identifiers and graph linkages.

---

## [v106] - 2026-11-18 - [AI Review + Graphify Integration]
### Added
- **enrich_ai_review.py**: New script injecting `## Graph Context` from graph.json into every pack ai-review file — combined deep-code + repo-map in one upload.
- **Repo Map in tools.txt**: tools.txt now includes a full project-version map from the graph.
### Improved & Balanced
- **auto_ai_review.py**: Now auto-runs enrich_ai_review.py after every rebuild so graph context stays fresh.

---

# Changelog — MCPE-Curseforges (whole repository)

---

## [v105] - 2026-11-18 - Revert Stick Trigger in 2-in-1 Loot & XP Booster Addon

### Fixed
- **Reverted Stick Trigger to Book**: Reverted the 2-in-1 Loot & XP Booster Addon back to its v2 book trigger requirement. Stick triggering is now exclusive to the standalone Script pack.

## 2026-11-18 - New Script Loot and XP Stick

### Added
- **Loot and XP Stick**: New script project created from a pack script.

## [v103] - 2026-11-18 - Fix Submenu Transitions

### Fixed
- **Submenu Dialog Stalling**: Wrapped submenu transitions in `system.run()` to prevent Minecraft Bedrock from silently ignoring consecutive modal form requests when clicking Delete Command.

## [v102] - 2026-11-18 - Bold Parenthesized Naming Convention & Engaging Hook Questions

### Improved & Balanced
- **Bold Parenthesized Naming Convention in Instructions**: Updated naming documentation rules across `INSTRUCTIONS.md` and `PACK_GENERATOR_INSTRUCTIONS.md` to format name references in bold with parentheses (e.g. **`(<Shortcut> VX.<ext>)`**).
- **Hook Questions Guidance in Docs**: Clarified in `DOCS_RULES.md` that optional Common Questions should act as engaging hook Q&As connected to the pack's best highlights and benefits while keeping HTML description views minimal.

## [v101] - 2026-11-18 - Package Filename vX Scheme & Auto-Build Views on Pack Creation

### Added
- **Auto-build Views on Pack Script Execution**: `make_pack_script.py` now runs `build_listing_kits.py` and `build_changelog_views.py` when creating a new pack, staging `description_views/` and `changelog_views/` into the initial commit.

### Improved & Balanced
- **Package Filename `vX` Format**: Updated `INSTRUCTIONS.md`, `PACK_GENERATOR_INSTRUCTIONS.md`, and `manifest_tools.py` so package filenames format as `<Shortcut> VX.<ext>` (e.g. `V2` instead of `V2.0.0`) when minor and patch versions are zero, maintaining compatibility with legacy `X.Y.Z`.

## [v100] - 2026-11-18 - Delete Command Feature

### Added
- **Delete Command Button**: New main menu button opens a multi-select modal form.
- **Multi-Toggle Deletion Form**: Individual toggle per saved command; delete multiple macros in one operation.
- **Batch Delete Feedback**: Action bar shows count deleted and plays a break sound on success.

## [v99] - 2026-11-18 - AI Review Kits (3-mode), MCPEDL Catalog Kits Table & Auto-Commit Views

### Added
- **3-Mode AI Review Kits in `auto_ai_review.py`**: Now generates all three root kits on every build — `ai-review/New-Pack_tools.txt`, `ai-review/Update-Pack_tools.txt`, and `ai-review/tools.txt` (repo-maintenance) — with per-kit hash stamps so unchanged kits are skipped.
- **AI Review Kits table in `MCPEDL/README.md`**: `build_mcpedl_readme.py` now inserts a `## AI Review Kits` section above the category tables with direct download links to all three root kits.
- **`UPDATE` and `REPO` PATHS keywords in `collect_ai_review.py`**: `PATHS=UPDATE` builds an update-pack tools kit; `PATHS=REPO` / `MAINTENANCE` / `TOOLS` builds the full repo-maintenance kit; `PATHS=NEW` unchanged.

### Improved & Balanced
- **Auto-commit changelog and description views**: `collect-ai-review-files.yml` now always commits refreshed `changelog_views/` and `description_views/` (no checkbox needed); the `commit_changelog_views` input is removed.
- **Remove `refresh_package_files` toggle**: The per-package AI review auto-refresh checkbox is removed; the step always runs (auto=true path) and only commits when files changed.

## 2026-11-18 - New Script Command Vault

### Added
- **Command Vault**: New script project created from a pack script.

## [v98] - 2026-11-18 - Auto AI Review & MCPEDL Catalog Sync in Build Workflow

### Added
- **Automated AI Review in Build & Sync**: Added `python3 scripts/auto_ai_review.py` to `.github/workflows/build-and-sync.yml` so changed packs automatically receive updated review files in their respective `MCPEDL/*/*/ai-review/` directories and root `ai-review/tools.txt`.
- **Automated MCPEDL Catalog Sync**: Integrated `python3 scripts/build_mcpedl_readme.py` to auto-regenerate `MCPEDL/README.md` and committed it alongside `ai-review/` on every push/nightly build.

## [v97] - 2026-11-18 - AI Review update_pack Fallback & Instruction Policy Alignment

### Fixed
- **AI Review update_pack empty path fallback**: When `mode=update_pack` is dispatched with an empty `pack_path`, fallback to standard `repo_maintenance` export instead of failing with `Nothing matched`.

### Improved & Balanced
- **Instruction Policy Alignment (v25 & v27)**: Updated `INSTRUCTIONS.md` and `PACK_GENERATOR_INSTRUCTIONS.md` (Section 1.3, Termux script rules, and manifest rules) to document the single-number `vX` scheme (manifest `[X, 0, 0]`, title `(vX)`), the 3-mode AI review selector, and the gzipped Bedrock samples reference.

## [v96] - 2026-11-18 - Restore Pack Generator Tools to AI Review Export

### Fixed
- **AI Review new_pack tool files**: Restored essential pack-generator scripts (`make_pack_script.py`, `build_payload.py`, `import_project_payload.py`, `doc_template.py`, `pixel_json_to_png.py`, `crafting_template.py`, `CRAFTING_TABLE.svg`) to `New-Pack_tools.txt` in accordance with `PACK_GENERATOR_INSTRUCTIONS.md` and `SKILL.md`.

## [v95] - 2026-11-18 - Workflow Toggles, Publish Fix & Tooling Polish

### Fixed
- **CurseForge Publish**: Filter blank lines from `--list-pending` output so an empty project name never causes `--project is required` failures when publishing ALL packs.
- **apply_update.py VER regex**: Bare integers (e.g. `2`) now correctly rejected for pack-level `@@ version` specs; only `vX` or `X.Y.Z` are accepted. All 11 update-tool tests pass.

### Added
- **AI Review 3-Mode Toggle**: `collect-ai-review-files.yml` now exposes a `mode` choice dropdown (`update_pack`, `new_pack`, `repo_maintenance`) plus a `pack_path` text input, replacing the opaque free-text `paths` field.
- **`collect_ai_review.py` EXPORT_MODE**: `update_pack` skips `tools.txt` entirely (~80 k tokens saved); `new_pack` emits a lean kit (SKILL.md + instruction markdowns only, no Python scripts); `repo_maintenance` keeps the full bundle.

### Improved & Balanced
- **SKILL.md reference**: Updated stale `export-repo-to-txt.yml` link to `collect-ai-review-files.yml` in `.agents/skills/mcpe-pack-update/SKILL.md`.

## [v94] - 2026-11-17 - Single-Version vX Scheme & Tooling Migration

### Added
- **Single-version support**: Added vX format compatibility across changelog parser, AI review collector, and manifest tooling.
- **ALNSpawnControl and ALN Pointer reviews**: Added comprehensive AI review export files and source hashes for ALNSpawnControl and ALN Pointer.

### Improved & Balanced
- **Manifest tooling alignment**: Updated manifest tools and manifest title validator to correctly reconcile single-version titles `(vN)` with 3-integer Bedrock array versions `[N, 0, 0]`.
- **Changelog views**: Rebuilt all package changelog views to reflect the updated release headers.

## 2026-11-17 - New Script ALNSpawnControl

### Added
- **ALNSpawnControl**: New script project created from a pack script.

## 2026-11-17 - New Addon ALN Pointer

### Added
- **ALN Pointer**: New addon project created from a pack script.

## [v93] - 2026-11-17 - Clearer Workflow Name

### Improved & Balanced
- **Clearer workflow file name**: The build workflow file is now build-and-sync.yml, because it never bumps versions. The name shown in Actions (Build Changed Packs & Sync Catalogs) is the same, and every workflow that starts it was updated.
- **Stronger CI check**: CI now checks the YAML of every workflow file, and fails if a workflow starts another workflow by a file name that does not exist.

## [v92] - 2026-11-17 - Bone Meal and Drop Timing

### Fixed

- **Bone meal crops**: Crops sped up with bone meal are no longer multiplied when broken.
- **Nearby items left alone**: Only items that drop the instant you break a block or kill a mob are multiplied, so items thrown or dropped nearby a moment earlier or later are no longer multiplied.

## [v91] - 2026-11-17 - Crop and Carrier Fixes

### Fixed

- **Fully grown crops only**: Wheat, carrots, potatoes, beetroot, nether wart and sweet berries are multiplied only when fully grown, so replanting and breaking young crops no longer gives free items.
- **Carrier mobs skipped**: Donkeys, mules, llamas, allays, foxes and villagers no longer multiply the items they carry when killed.

## [v90] - 2026-11-17 - Smoother Boosters and Safer Loot

### Improved & Balanced

- **No place-and-break farming**: Ancient debris, melons, glowstone and sea lanterns are no longer multiplied, because they drop themselves or can be crafted back into the same block.
- **Lighter XP checks**: The XP booster now works out which player an orb belongs to once per pass and no longer moves orbs that are already next to you, which reduces lag in busy XP farms.
- **Item tracking limit**: The Loot booster stops tracking new item drops once a very large number are waiting, which protects busy servers.

## [v93] - 2026-11-17 - Lighter Performance

### Improved & Balanced

- **Universal Clutch 1.5.6**: Less work per tick for players who are not falling, and fewer inventory checks in Extreme Mode.

## [v92] - 2026-11-17 - Instant Boat Clutch

### Improved & Balanced

- **Universal Clutch 1.5.5**: The boat is placed and the player is seated in it at the same moment.

### Fixed

- **Universal Clutch 1.5.5**: Fixed being moved into the boat after respawning following a boat clutch death.

## [v91] - 2026-11-17 - Vanilla-Like Clutch Reach

### Improved & Balanced

- **Universal Clutch 1.5.4**: Clutch and boat placement reach is now capped at about 7 blocks above the ground.

## [v90] - 2026-11-17 - Higher Clutch Reach

### Improved & Balanced

- **Universal Clutch 1.5.3**: Clutch items and boats are now placed from higher above the ground.

### Fixed

- **Universal Clutch 1.5.3**: Fixed late placement and landing inside placed blocks.

## [v89] - 2026-11-17 - Gzip Bedrock Reference

### Improved & Balanced
- **Smaller Bedrock reference**: the vanilla reference is now stored as `bedrock-samples.min.json.gz` (about 8 MB instead of about 39 MB). The next Sync Bedrock Samples Reference run replaces the old plain file; unchanged upstream still commits nothing.

## [v88] - 2026-11-17 - AI Review Direct Link

### Improved & Balanced
- **AI review download**: the AI review column in `MCPEDL/README.md` now links straight to the raw file instead of the GitHub viewer page.

## [v87] - 2026-11-17 - One Build for AI Review and MCPEDL README

### Added
- **AI review in the main build**: Build Changed Packs & Sync Catalogs now refreshes every package's AI review file in the same run and commit, so each update ships with its review.

### Improved & Balanced
- **Minimal MCPEDL README**: `MCPEDL/README.md` lists Pack, Version, Source and AI review. The download column is gone and the AI review links to each package's own file.
- **One workflow**: the separate MCPEDL README workflow is removed and Collect Files for AI Review no longer starts after the build (manual runs stay).

### Fixed
- **AI review link**: the README now points at `MCPEDL/<Type>/<Name>/ai-review/<Name>.txt` instead of looking for a zip.

## [v86] - 2026-11-17 - MCPEDL Index README

### Added
- **MCPEDL README**: `MCPEDL/README.md` lists every pack grouped by type with Source, Download pack and AI review links; `mcpedl-readme.yml` rebuilds it on every pack or build change and after the catalog build.

### Improved & Balanced
- **Docs rules**: `DOCS_RULES.md` 2.1 names the generated `MCPEDL/README.md`.

### Fixed
- **Cleanup**: removes leftover retired files (`test_world.json`, Test worlds, retired scripts and workflows) when tracked; missing ones are skipped.

## [v85] - 2026-11-17 - Bedrock Reference and Auto Review

### Added
- **Bedrock Reference**: A weekly workflow converts the vanilla Bedrock samples into one JSON file in reference/bedrock-samples for add-on work.
- **Package AI Review Files**: Every package update now refreshes an AI review file inside the package folder, plus one shared tools file.

## [v84] - 2026-11-17 - Armor Drops and Smoother Loot

### Added
- **Armor Drops**: A Sneak Kill on Zombie and Husk stacks now has a small chance per extra mob to drop a piece of armor.

### Improved & Balanced
- **Smoother Loot**: Sneak Kill drops now appear over a few ticks instead of all at once, and a single kill spawns at most 256 item piles.
- **Baby Farm Stacks**: Baby farm animal stacks now keep their original mob, so its growth timer is no longer reset when the stack forms.

## [v83] - 2026-11-17 - Separate Baby Stacks

### Improved & Balanced
- **Baby and Adult Stacks**: Babies and adults of every mob type stay in separate stacks again, and a killed stack mob is replaced by the same kind.
- **Zombie Variants**: Zombies, Husks, Drowned and Zombified Piglins each keep their own stack, and armored ones stay separate again.

### Fixed
- **Random Babies**: Adult stacks no longer turn into random baby mobs when a mob is killed.

## [v82] - 2026-11-17 - Mixed Zombie Stacks

### Added
- **Random Spawn Stacks**: Zombie, Husk, Drowned and Zombified Piglin stacks now mix babies and adults, and each mob that replaces a killed one is a fresh random spawn that can be a baby or wear armor like a normal spawn.

### Improved & Balanced
- **Mixed Merging**: These four mobs now merge even when wearing armor or holding items, so their gear is not kept.
- **Sneak Kill Experience**: A Sneak Kill on these four mobs now counts about one baby in twenty for the baby experience bonus.

## [v81] - 2026-11-17 - Leaner Review Bundle

### Improved & Balanced
- **Smaller review bundle**: The standard AI review download no longer holds the combined text copy, a second SKILL.md at the root, or the generated changelog views. Only the files an update needs are left.
- **Shorter autobump workflow**: The five repeated steps that log a result and add it to the run summary now use one small helper script, with a test.
### Fixed
- **Recipe image rule**: The instructions now point to the autobump workflow for recipe images, because the manual workflow no longer starts on pushes.

## [1.0.80] - 2026-11-17 - Autobump Cleanup and Single Repo Version

### Improved & Balanced
- **Single repo version**: The repository version is now one number (v80) instead of X.Y.Z. Every update adds 1. Pack versions stay X.Y.Z.
- **Faster builds**: Python packages are now cached between runs and installed in their own step.
- **One OneBlock build**: On code pushes, OneBlock worlds are rebuilt by one workflow instead of two workflows saving the same files at once.
- **Build time limit**: The autobump workflow now stops itself after 45 minutes if something hangs.
- **Matching recipe images**: The manual recipe image workflow now also makes item sprites from recipes, like the autobump does.
### Fixed
- **Duplicate checks**: The CI no longer runs the same two tests twice.
- **Cleaner build script**: Removed a duplicated check and a copied block of code from the autobump script, and closed a file it left open.

## [1.0.79] - 2026-11-17 - Disc Group

### Added
- **Creative Group**: All ten discs now sit together in their own ALN MoreDiscs group in the Items tab of the creative inventory.

### Fixed
- **Disc Group**: The discs now use their own group name instead of the vanilla music disc group name.

## [1.0.78] - 2026-11-16 - Drop Limit and Cleaner Menus

### Improved & Balanced

- **Drop limit**: Extra Loot drops are now capped per moment, which protects busy servers and big farms.
- **Lighter farms**: The Loot booster no longer tracks item drops while nobody online has it turned on.
- **Clean Action Bar**: Pressing Apply twice quickly no longer shows an outdated Action Bar message.

## [1.0.77] - 2026-11-16 - Orb XP Restored

### Improved & Balanced

- **Orb XP back**: The XP booster multiplies XP orbs again, so Mending repairs your gear from the extra XP. Orbs near you are collected instantly.
- **Your orbs only**: Only the orbs closest to you are multiplied, so other players' orbs are never touched.
- **XP orb limit**: Extra orbs are capped per moment to protect busy servers.

## [1.0.76] - 2026-11-16 - Bedrock Developer Rules

### Added
- **Bedrock developer rules**: New section 1.15 in the instructions: official NPM packages first, the trusted source list, PNG and texture-registration split, and the failure procedure. Generator instructions mirror it.

## 2026-11-16 - Update Addon ALN MoreDiscs

### Added
- **ALN MoreDiscs**: Ten music discs with new vanilla-style icons (version 1.1.0).

## [1.0.75] - 2026-11-16 - Direct XP and Fair Drops

### Improved & Balanced
- **Exact XP**: The XP booster now adds the extra XP straight to you instead of spawning extra orbs, so the amount is exact and there is far less lag. XP orbs are no longer pulled to you instantly.
- **Your XP only**: Other players' XP orbs are never touched.
- **Real mobs only**: Armor stands, boats and minecarts are no longer treated as mob loot.
- **Fair drops**: Block and mob drops now go to the nearest player who caused them, so nobody multiplies another player's drops on a shared server.

## [1.0.74] - 2026-11-16 - Normal Font Restored

### Improved & Balanced
- **Normal font restored**: The Booster menus use the normal Minecraft font again. The pixel font and its files are removed.

## [1.0.73] - 2026-11-16 - Silk Touch and Pixel Text

### Improved & Balanced
- **Silk Touch safe**: Mining with Silk Touch now drops the block once. The Loot booster no longer multiplies it.
- **Pixel text**: The Booster menus now use the Pixelify Sans pixel font. Enable the Redesigned UI Resource Pack together with the Behavior Pack.

## [1.0.72] - 2026-11-16 - Book Only Trigger

### Improved & Balanced
- **Book only**: The Booster menu now opens only from a plain Book renamed to Booster. A Book and Quill no longer opens it.

## [1.0.71] - 2026-11-16 - Fortune and Looting Style Loot

### Improved & Balanced
- **More Fortune-style loot**: The Loot booster now also multiplies drops from amethyst clusters, glowstone, sea lanterns, melons, nether wart, sweet berries, wheat, carrots, potatoes and beetroot, on top of ores, ancient debris, gilded blackstone and mob loot.

## [1.0.70] - 2026-11-16 - Ores and Mob Loot Only

### Improved & Balanced
- **Loot only where it counts**: The Loot booster now multiplies drops from ores, ancient debris, gilded blackstone and mobs you kill. Normal blocks such as dirt, stone, wood and crops drop as usual.

## [1.0.69] - 2026-11-16 - Item Sprites In The Build

### Added
- **Item sprites from recipes**: `generate_recipe_images.py --items-from-recipes` copies the sprite of every custom item that has a crafting recipe to `assets/items/` (128x128, nearest-neighbor), and the build runs it, so the Custom Items section of each description fills itself.
### Improved & Balanced
- **Recipe rule**: agents no longer run the recipe generator; the build makes the recipe images and item sprites (`INSTRUCTIONS.md` 1.5).

## [1.0.68] - 2026-11-16 - Persistent Stacks

### Added
- **Rare Drops**: A Sneak Kill now rolls the rare drops of Rabbits (Rabbit's Foot), Zombies (Iron Ingot, Carrot or Potato), Zombified Piglins (Gold Ingot) and Drowned (Copper Ingot) at their vanilla chances, raised by Looting.

### Improved & Balanced
- **Persistent Stacks**: Merged stacks are now spawned to stay in the world, so they should not despawn when you walk away.
- **Batched Merging**: Merging is now done in small batches and skips dimensions with no players, so large farms should cause less stutter.

### Fixed
- **Guardian Drops**: A Sneak Kill on a stack of Guardians now includes Raw Fish and Prismarine Crystals.

## [1.0.67] - 2026-11-16 - Apply Closes Menu

### Improved & Balanced

- **Apply closes the menu**: Pressing Apply on the XP & Loot Booster screen now closes the menu instead of returning to the main menu.

## [1.0.66] - 2026-11-16 - Shoutout Mini Chats

### Added
- **Shoutout Mini Chats**: about half of the ALNStudios shoutouts are now short back-and-forth chats between two or three players, like asking who made the add-on and suggesting a follow. The other half stay the single plug with a reply.

## [1.0.65] - 2026-11-16 - Replies and Personality

### Added
- **Replies to Your Chat**: virtual players answer when you say hello, thank them, ask a question, laugh, say goodnight, or type one of their names.
- **Catchphrases**: each virtual player now has a catchphrase they use now and then.
- **Name Slips**: once in a while a virtual player slips and uses a made-up first name, and the others react.
- **Quiet Options**: each option now also comes in a Quiet version where the virtual players chat about half as often.
- **Shoutouts**: now and then a virtual player asks if you know ALNStudios and suggests following him, at most once every 20 minutes.

## [1.0.64] - 2026-11-16 - Better Writing

### Changed
- **Smoother Sentences**: openers and endings that read oddly with some lines were removed, so chat messages sound more natural.
- **Questions Stay Questions**: lines that ask something no longer get a statement ending tacked on.
- **Fitting Side Remarks**: the extra personality remark is now only added to casual chat, never to reactions to deaths, ores, sleeping or fights.
- **Better Amounts**: the counts used in lines (like a dozen or a couple of) read more naturally.

## 2026-11-16 - New Addon ALN MoreDiscs

### Added
- **ALN MoreDiscs**: New addon project created from a pack script.

## [1.0.63] - 2026-11-16 - Recipes and Descriptions In One Build

### Improved & Balanced
- **One build for images and descriptions**: Build Changed Packs & Sync Catalogs now renders pixel textures, regenerates the crafting recipe images and then rebuilds the Listing Kits in one run and one commit, so a new recipe or texture reaches the description right away. Generator problems are warnings and never block the build.
- **Recipe workflow**: Generate Crafting Recipe Images is now manual only.
### Fixed
- **Update script version**: a repo-level update script now refuses to run when its `@@ version` is not the next repo version, so the `.sh` name, the root changelog and `REPO_VERSION` always agree.

## [1.0.62] - 2026-11-16 - Soft Description Design

### Improved & Balanced
- **Description Design**: The CurseForge description HTML has a new look: a rounded hero with the tagline in a green pill, green heading chips, feature cards with a green title header and rounded step badges. The pack logo is no longer in the hero.
### Fixed
- **Commands**: A command with a colon in its name, such as `/give @s aln:item`, is no longer cut in half in the Commands table.

## 2026-11-16 - New Addon ALN Wireless Headphones

### Added
- **ALN Wireless Headphones**: New addon project created from a pack script.

## [1.0.61] - 2026-11-16 - Loot Cap and Boosters Switch

### Improved & Balanced
- **Loot back to 32x**: The Loot slider has six levels, 1x up to 32x. XP keeps seven levels up to 64x. A saved Loot level above 32x drops to 32x.
- **Boosters switch**: A new on/off switch on the XP & Loot Booster screen turns both boosters off and on without losing your levels.
- **XP orb limit**: Extra XP orbs are now capped per moment across all players, which protects busy servers.

## [1.0.60] - 2026-11-16 - Pack Options

### Added
- **Two Options**: the pack now has a Just Chat SMP option and a World Changes option. Just Chat SMP keeps everything as chat messages, and World Changes lets the bedtime night skip really change the time and weather.
- **Default**: Just Chat SMP is the default, so the night no longer skips unless you choose World Changes.

## [1.0.59] - 2026-11-16 - Night Skip

### Changed
- **Real Night Skip**: when a virtual player goes to bed on one of those nights, the night now really skips to morning after the goodnight chat, the weather clears, and someone says good morning.
- **Docs**: the description now says plainly that this changes the time of day for everyone.

## [1.0.58] - 2026-11-16 - Bedtime and Mishaps

### Added
- **Bedtime Chat**: on about one night in twenty, a virtual player says they are going to bed and one or two others wish them goodnight.
- **Virtual Deaths**: now and then a virtual player dies to a creeper, a zombie, a skeleton, a spider, lava, a fall, the void, drowning or fire. The usual death message appears in chat, then the victim and the others react.

## [1.0.57] - 2026-11-16 - Lighter Lock Checks

### Improved & Balanced
- **Lighter Lock Checks**: Explosions, Pistons, Hopper Minecart checks and lock cleanup now do far less work. Worlds with many locks or large redstone farms run smoother.

## [1.0.56] - 2026-11-16 - Piston Safety and Iron Door Feel

### Added
- **Piston Safety**: A Piston cannot be placed aimed at a locked block, and a block cannot be locked while a Piston is aimed at it. If a locked block still gets moved, for example in a Slime Block machine, its lock moves with it and the block stays locked.
- **Lock Cleanup**: Locks left behind by a block that no longer exists are removed automatically, so a new block placed there never inherits an old lock.

### Improved & Balanced
- **Iron Door Feel**: Locked doors, trapdoors and fence gates cannot be opened by hand, like an Iron Door. If one still opens, it snaps shut again. Redstone can still open them.
- **Protected Door Floor**: The block under a locked door can no longer be broken or blown up until the door is unlocked.

### Fixed
- **Pistons Unlocked Blocks**: Pushing or pulling a locked block with a Piston no longer leaves it unlocked.
- **Copper Chest Pairs**: A Copper Chest next to a locked Copper Chest now counts as part of the same lock.

## [1.0.55] - 2026-11-16 - Simplified Booster Sliders

### Improved & Balanced
- **Plain multiplier sliders**: The Loot and XP sliders now use the same seven levels, 1x, 2x, 4x, 8x, 16x, 32x and 64x, and the tier names are gone.
- **Loot up to 64x**: Loot can now reach 64x, matching XP. Your saved Loot and XP levels carry over unchanged.
- **ALNStudios look**: The menus follow the ALNStudios Redesigned UI standard with a gold title, bold buttons with icons and a Back button on About.
- **Menus keep going**: After Apply or Back the main menu opens again. Exit or the close button closes it.
- **Action Bar feedback**: Applied settings now show on the Action Bar instead of in chat.

## 2026-11-16 - New Addon Expanded Basic Arsenal

### Added
- **Expanded Basic Arsenal**: New addon project created from a pack script.

## [1.0.54] - 2026-11-16 - Fox Tool Balance

### Improved & Balanced
- **Material Damage**: A fox's damage now depends on the tool it holds. Wooden and golden tools hit the softest, then stone, iron, diamond, and netherite.
- **Effect Cooldowns**: Pickaxe slowness and hoe poison can only trigger once every 8 seconds.
- **Swap Protection**: Swapping tools starts the effect cooldown, so it cannot be reset by switching.
- **Attack Pace**: Axe attacks land every 1.5 seconds and hoe attacks every 1.2 seconds.
- **Warden Safety**: Tamed foxes no longer pick fights with wardens.

### Fixed
- **Shovel Reach**: A shovel now lets the fox attack from farther away than a bare fox, as described.

## [1.0.53] - 2026-11-16 - Fox Tool Attacks

### Added
- **Tool Arming**: Pickaxes, shovels, and hoes can now be handed to a tamed fox along with swords and axes.
- **Pickaxe Style**: A pickaxe fox deals 5 damage and slows what it hits for 3 seconds.
- **Shovel Style**: A shovel fox deals 5 damage and attacks from farther away.
- **Hoe Style**: A hoe fox deals 4 damage and poisons what it hits for 4 seconds.

### Improved & Balanced
- **Tool Prompt**: The prompt for handing over a tool now reads Give Tool.

## [1.0.52] - 2026-11-16 - Fox Combat Upgrade

### Added
- **Weapon Styles**: A fox holding a sword chases targets faster, and a fox holding an axe leaps higher.
- **Take Weapon Back**: Sneak and interact with an empty hand to take the weapon from your fox.
- **Hostile Mob Defense**: Tamed foxes attack hostile mobs they can see within 16 blocks, except creepers.

### Improved & Balanced
- **Owner Only Arming**: Only a fox's owner can hand it a weapon.
- **Translated Prompts**: The weapon prompts now use language files so they can be translated.

## [1.0.51] - 2026-11-16 - Give Weapon Prompt

### Fixed
- **Give Weapon Prompt**: The prompt for handing a tamed fox a sword or axe now reads Give Weapon instead of showing a raw text key.

## [1.0.50] - 2026-11-16 - Gear Safe Stacking

### Added
- **Cooked Meat Drops**: A Sneak Kill on a burning stack of Cows, Pigs, Sheep, Chickens, Rabbits or Mooshrooms now drops cooked meat.

### Improved & Balanced
- **Gear Safe Stacking**: Mobs wearing armor or holding items are no longer merged, so their gear is never lost. Skeletons, Strays and Boggeds holding only their bow still stack.

### Fixed
- **Sheep Mutton Drops**: A Sneak Kill on a stack of Sheep now drops Raw Mutton.

## 2026-11-16 - New Script ALN MobStacker

### Added
- **ALN MobStacker**: New script project created from a pack script.

## [1.0.49] - 2026-11-16 - Listing Kit Only

### Improved & Balanced
- **Listing Kit Only**: The separate description views (.curseforge.html) and the image_prompts folder are gone. The Listing Kit of each pack holds the name, summary, description HTML and image prompts.
- **Cleanup**: This update deletes the old description_views HTML files and the image_prompts folder. Build Changed Packs & Sync Catalogs no longer rebuilds them.

## [1.0.48] - 2026-11-16 - Listing Kits

### Added
- **Listing Kit**: Every pack gets description_views/<Name>.listing.md with the package name, a summary of at most 256 characters, the description HTML and the Logo and Banner AI image prompts. Each one is in its own code block, so GitHub shows a Copy button.

### Improved & Balanced
- **Auto Refresh**: Build Changed Packs & Sync Catalogs and Collect Files now rebuild the Listing Kits. The summary is the DESCRIPTION tagline, shortened to 256 characters if needed.

## [1.0.47] - 2026-11-16 - Controller ALN UI

### Improved & Balanced
- **Controller Menu**: The Controller now opens the ALN UI Redesign main menu with Start, About and Exit, the ALNStudios title, bold text and the Pixelify font.
- **About Page**: Every minigame gets an About page with creator, version, a short pack line and profiles.
- **Skin Files**: The importer copies the skin font and About icon from assets/aln-ui-redesign into each minigame.
- **Controller Options**: registerController now needs version (same as the Behavior Pack version) and about.

## [1.0.46] - 2026-11-15 - Locator Removed

### Removed
- **Location Tips**: the virtual players no longer point out dungeons, strongholds, trial chambers or ancient cities, and the matching coordinate corrections are gone too.
- **Lighter Pack**: the background search for nearby structures was removed completely, so there is nothing left that scans blocks around you.

## [1.0.45] - 2026-11-15 - Structure Tips

### Changed
- **More Than Dungeons**: the rare location tip can now point to a real dungeon, stronghold, trial chamber or ancient city near you, with real coordinates.
- **Rarer Tips**: every 2 to 4 minutes there is only a 5% chance a search even starts, and tips stay at least 15 minutes apart. Rarer searches also mean less work for the game.
- **Why Not the Locate Command**: the game gives add-ons no way to read what the locate command finds, so the tip checks for real structure blocks close to you instead.

## [1.0.44] - 2026-11-15 - Smoother Performance

### Fixed
- **Lag Spikes**: the search for nearby spawners is now spread over a few seconds in small steps instead of one big sweep, and it skips repeat searches when you have not moved.
- **Lighter Background Work**: the checks for sleeping and dimension changes run half as often, and the startup count of chat lines was removed.
- **No Lag Jokes**: the virtual players no longer joke about lag spikes, so real lag is not confused with chat.

## [1.0.43] - 2026-11-15 - Piston Safety and Iron Door Feel

### Added
- **Piston Safety**: A Piston cannot be placed aimed at a locked block, and a block cannot be locked while a Piston is aimed at it. If a locked block still gets moved, for example in a Slime Block machine, its lock moves with it and the block stays locked.
- **Lock Cleanup**: Locks left behind by a block that no longer exists are removed automatically, so a new block placed there never inherits an old lock.

### Improved & Balanced
- **Iron Door Feel**: Locked doors, trapdoors and fence gates cannot be opened by hand, like an Iron Door. If one still opens, it snaps shut again. Redstone can still open them.
- **Protected Door Floor**: The block under a locked door can no longer be broken or blown up until the door is unlocked.

### Fixed
- **Pistons Unlocked Blocks**: Pushing or pulling a locked block with a Piston no longer leaves it unlocked.
- **Copper Chest Pairs**: A Copper Chest next to a locked Copper Chest now counts as part of the same lock.

## 2026-11-15 - New Script Gameplay Optimizer

### Added
- **Gameplay Optimizer**: New script project created from a pack script.

## [1.0.42] - 2026-11-15 - Give Weapon Prompt

### Fixed
- **Give Weapon Prompt**: The prompt for handing a tamed fox a sword or axe now reads Give Weapon instead of showing a raw text key.

## [1.0.41] - 2026-11-15 - Fox Arming and Healing

### Added
- **Weapon Arming**: Hand a tamed fox a sword or axe to raise its attack to 6 or 8 damage.
- **Healing Support**: Feeding a hurt tamed fox sweet berries or glow berries restores 4 health.

### Improved & Balanced
- **Berry Taming Chance**: Each berry has a 75% chance of taming a wild fox.
- **Snowy Foxes**: Foxes that spawn on snow are arctic foxes again.
- **Leads and Name Tags**: Foxes can be leashed and named again.

### Fixed
- **Fox Pack Folder**: The fox now sits in the same Behavior Pack folder as the pack manifest so it is included in the package.
- **Fox Settings**: Corrected misspelled and unsupported fox settings for leaping, equipment drops, name tags, taming chance, and sitting.

## [1.0.40] - 2026-11-15 - Burst Smoothing

### Fixed
- **Lag Spikes**: Large bursts of drops, such as a big tree, TNT or a mob farm, are now swapped a few at a time instead of all in one moment, so the game stays smooth.

## [1.0.39] - 2026-11-15 - Smoother Drops

### Fixed
- **Lag Spikes**: Drop swapping no longer scans the area around every broken block or defeated mob, so mining and fighting stay smooth.
### Removed
- **Chaos Drop Feed**: Rare swaps no longer show the original and the new item on the action bar.
### Improved & Balanced
- **Mystery Messages**: Starting and reshuffling now show scrambled text that signals something is happening, instead of an item count and a run code.

## [1.0.38] - 2026-11-15 - Status Effects and Defeated Flash

### Added

- **Status Effects**: Key effects on the target, such as Poison II 13s, now show with their level and time left, and Burning shows while the target is on fire.
- **Defeated Flash**: When you finish off a mob or player, Defeated and its name flash on the Action Bar for a moment.

### Improved & Balanced

- **Compact Layout**: When the line is too long for the screen, it switches to a shorter version with a 10-segment bar, shorter names and fewer effects.
- **Gear Reading**: Armor and the held item are now read piece by piece, so one unreadable piece no longer hides the rest.

### Fixed

- **Name Colors**: Mobs renamed with color or format codes no longer recolor or garble the display.
- **Dead Targets**: A target with no health left is no longer shown at 0 health.

## [1.0.37] - 2026-11-15 - Pack Skill and Assets

### Added
- **New Pack Skill**: Every AI review zip now has a SKILL.md at its root with the reading order and the checks for a new pack, so an AI follows the instructions.
- **Pack Assets Folder**: Every new pack gets assets/snapshots, assets/recipes and assets/items automatically.

### Improved & Balanced
- **Register CurseForge ID**: After the ID is saved it starts Build Changed Packs & Sync Catalogs by itself.
- **Test World Removed**: Add-ons, scripts and minigames no longer get a test world. A payload with test_world.json is rejected.

## [1.0.36] - 2026-11-15 - Controller Auto Destroy

### Improved & Balanced
- **Controller Auto Destroy**: The Controller is now used up when a game starts (Creative mode keeps it), and the host receives a new one when the game ends.

## [1.0.35] - 2026-11-15 - Min Engine Form

### Fixed
- **Minimum Game Version**: The instructions now require the minimum game version in the form 1.26.60 (1, release, patch), never 26.60, so packs import in Minecraft.

## [1.0.34] - 2026-11-15 - Import Fix

### Fixed
- **Pack Import**: The packs now import in Minecraft. The minimum game version they declared was higher than Minecraft accepts.

## 2026-11-15 - New Minigame Minecraft But Every Drop is Random Chaos Edition

### Added
- **Minecraft But Every Drop is Random Chaos Edition**: New minigame project created from a pack script.

## [1.0.33] - 2026-11-15 - Big Chat Expansion

### Added
- **40 Virtual Players**: 22 new virtual players join the roster of 18, and between 6 and 14 are online at a time.
- **550 New Lines and 24 New Topics**: weather, night and morning, farms, trading, raids, base tours, redstone, PvP, the dragon and the wither, the nether roof, fishing, exploring, pets, horses and boats, food, music, server events, build progress, lost items, mining and enchanting.
- **Scripted Mini Chats**: 40 short back-and-forth conversations between two or three players.
- **Bigger Variety**: new openers, endings and word banks lift the pool to millions of different lines, and the same line is not repeated back to back.

## [1.0.32] - 2026-11-15 - Spawner Tips

### Added
- **Spawner Tips**: once in a while a virtual player tells you the real position of a Monster Spawner close to you, usually a dungeon, and a second player replies. About one in three tips drops a minus sign and is corrected by the same player about two minutes later. Each spawner is announced only once, and nothing is said when none is nearby.

## 2026-11-15 - New Script Living SMP Chat

### Added
- **Living SMP Chat**: New script project created from a pack script.

## [1.0.31] - 2026-11-15 - Island Build And Shifter Safety Fixes

### Fixed

- **Islands Built Complete**: An island is now only generated once all of the chunks around it are loaded, so islands no longer appear with missing chunks, cut-off edges or missing buildings. If the area is not ready yet, the island is built as soon as you get close enough.
- **Island Trees**: Trees now grow on every island that is meant to have one, including the second tree on grassy and forest islands and the bee nests on the Cherry and Bee islands.
- **Dimension Shifter Purchases**: Buying from the Dimension Shifter can no longer take your payment without giving you the item. Items that do not stack, such as the double Elytra deal in the End, now arrive as separate items, and your payment is returned if a purchase cannot be completed.
- **Welcome Message**: The welcome message now shows only when you join the world, no longer every time you respawn after falling into the void.

## [1.0.30] - 2026-11-15 - Performance and Stability

### Added
- **Waiting for partner**: If your partner leaves or has not chosen a role yet, the screen says you are waiting and the leash timers pause.
- **Role menu protection**: Players are protected for five seconds while the role menu is open.
### Improved & Balanced
- **Smoother gameplay**: The leash, restrictions and on-screen display do far less work, which cuts lag, especially on phones and busy worlds.
- **Lighter beam**: The leash beam is drawn less often with fewer particles, and is hidden when partners are very close.
- **Steadier on-screen display**: The leash distance is shown in half-meter steps and only refreshes when it changes.
- **No cost between games**: The pack does no leash work until a challenge is started and stops when it ends.
### Fixed
- **Restriction messages**: Messages explaining blocked actions now appear right away, even before both roles are chosen.
- **Controller after respawn**: The host or an operator gets the Controller back after respawning when no challenge is running.

## [1.0.29] - 2026-11-15 - Victory Celebration

### Added

- **Victory Celebration**: Finishing all 20 rounds now shows a Congratulations title and a fireworks display, then the Controller comes back so you can play again.

### Improved & Balanced

- **Smoother Performance**: The challenge now updates once per second instead of every tick, which greatly reduces lag.
- **Co-op Eliminations**: A player who dies is eliminated, and the challenge only ends when every player is out.
- **Fair Matching**: Renaming an item in an anvil no longer counts toward a round.
- **Clearer Warm-up**: The countdown before Round 1 now shows Get Ready.

### Fixed

- **Round One Start**: The challenge no longer stops by itself when the first round begins.
- **Restart After Winning**: The Controller works again after a victory.
- **Health Penalties**: Lost maximum health is restored when a challenge ends.

## 2026-11-15 - Shared Hivemind Inventory 1.22.6 Personal Layout Removal

### Improved & Balanced

- **Personal Layout Removed**: Team Inventory no longer has the Personal layout, so every player shares one identical inventory and the add-on runs lighter.

## 2026-11-15 - Shared Hivemind Inventory 1.22.5 Death Drops and Joining Fix

### Fixed

- **Death Drops**: Team Inventory now reliably drops the shared inventory where a player dies.
- **Joining Players**: Players who join mid-game now add their own items to the team.

## 2026-11-15 - Shared Hivemind Inventory 1.22.4 Personal Layout Throw Fix

### Fixed

- **Thrown Items**: Team Inventory now removes items a player throws away from the whole team in Personal layout.

## [1.0.28] - 2026-11-14 - Description Rewrite

### Improved & Balanced
- **Clearer Description**: The listing now follows the new layout with an overview, feature cards, step-by-step instructions, common questions, and a compatibility summary.

### Fixed
- **Leash Details**: The description no longer says the Warden and Wither can be leashed, and no longer claims a fixed number of leashable mobs.
- **Creator Links**: The MCPEDL profile link and its image now appear once and point to the correct page.

## [1.0.29] - 2026-11-14 - [Universal Clutch Toggle]

### Added

- **Universal Clutch**: Per-player on/off commands.

### Improved & Balanced

- **Universal Clutch**: No camera movement or velocity reset; Extreme Mode no longer needs looking down.

## [1.0.28] - 2026-11-14 - [Universal Clutch Script Move]

### Improved & Balanced

- **Universal Clutch**: Moved to the Script catalog as a .mcpack release with safer landings and a Full Mode default.

### Fixed

- **Universal Clutch**: Twisting Vines support, creative and spectator handling, totem fail-safe, and fall tracking fixes.

## [1.0.27] - 2026-11-14 - Safer Update Scripts

### Fixed
- **Pull no longer blocked**: update and pack scripts now discard the generated view and prompt folders and use an autostash pull, so uncommitted generated files no longer stop a script with "cannot pull with rebase".

## [1.0.26] - 2026-11-14 - Image Prompts Keep Brand

### Improved & Balanced
- **Logo and Banner prompts**: the attached logo is now a brand reference only (colors and mood). The generator must make a new, original design with a different main symbol, not a copy or small tweak. "ALNStudios" always stays on the image and is never removed or changed.

## [1.0.25] - 2026-11-14 - Image Prompts And Changed-Only Views

### Added
- **Logo and Banner image prompts**: every pack gets `image_prompts/<n>.md` with a Logo Prompt and a Banner Prompt built from its DESCRIPTION. Each prompt tells the image generator to use your attached logo and your in-game snapshots as references. Run `python3 scripts/build_image_prompts.py --all`.
### Improved & Balanced
- **Changed-only views**: Build Changed Packs & Sync Catalogs now rebuilds CurseForge description views and image prompts only for packs whose description, changelog, icon or images changed, using `--changed`. A first run builds everything once.

## [1.0.24] - 2026-11-14 - Description Views On Build

### Improved & Balanced
- **Description Views Refresh**: CurseForge description pages in `description_views/` are now rebuilt and committed by Build Changed Packs & Sync Catalogs on every run, so new and changed projects stay current without a manual export.

## 2026-11-14 - New Script Always Critical

### Added
- **Always Critical**: New script project created from a pack script.

## [1.0.23] - 2026-11-14 - Byline Under Title

### Improved & Balanced
- **Byline**: the description page shows "by ALNStudios" under the pack title, in both styles.

## [1.0.22] - 2026-11-14 - Image Galleries and Pixel Textures

### Added
- **Description galleries**: the CurseForge page shows Screenshots, Custom Items and Crafting Recipes from each pack's `assets/snapshots`, `assets/items` and `assets/recipes` folders; the file name is the caption.
- **Minimal description style**: `build_description_views.py --style minimal` follows the reader's CurseForge theme; `--style all` builds both styles.
- **Pixel textures**: `pixel_json_to_png.py` turns `texture_sources/*.json` into PNG textures (standard library only); `PACK_GENERATOR_INSTRUCTIONS.md` 4.13 tells the agent how to write the JSON.
### Improved & Balanced
- **General recipe generator**: `generate_recipe_images.py` now covers every pack, lists all unresolved ingredients together, writes nothing on any problem and exports item sprites with `--item`; the workflow no longer names one pack.
- **Responsive dark description page**: tighter padding, wrapping cards and badges, icon beside the title.
- **Asset rule**: custom recipes and items always get their images in the pack's `assets` folders (`INSTRUCTIONS.md` 1.5, `DOCS_RULES.md`).

## [1.0.21] - 2026-11-14 - Remove Dead Code

### Improved & Balanced
- **Dead code removed**: six functions that nothing calls (`detect_unregistered_projects`, `patch_numeric_tag`, `add_root_numeric_tag`, `full_of`, `changelog_style`, `render_rollup`) and four unused imports.

## [1.0.20] - 2026-11-14 - Merge Docs Files and Shared Requirements

### Improved & Balanced
- **One docs file**: the audit procedure and Wiki and Samples references are now Part 3 of `DOCS_RULES.md`; `CHECKRM_REFERENCE.md` is removed.
- **Instructions**: the workflow entry-point list in 1.8 is removed because it drifts; read the workflow file instead.
- **Workflows**: one `requirements.txt` for every Python install, and one commit identity for all automated commits.

## [1.0.19] - 2026-11-14 - Rename And Move Removed

### Improved & Balanced
- **Rename And Move Removed**: The Rename and Move buttons are gone from the main menu. Name a slot when you save it, and save into the same slot again to change its name.
- **Empty Name**: Leaving the name empty when you save now always shows the coordinates, even on a slot that had a name.

## [1.0.18] - 2026-11-14 - Move Slots

### Added
- **Move Slot**: A new Move button on the main menu changes where a waypoint sits in your list. Pick the slot, then pick where it goes, and a filled slot swaps places with it.

## [1.0.17] - 2026-11-14 - Name On Save And Faster Fade

### Added
- **Name On Save**: After you pick a slot, Save now asks you to name it. Leave the name empty to show the coordinates, or to keep the slot's current name.

### Improved & Balanced
- **Menu Fade-In**: Menus fade in again with a quick 0.12 second fade, much faster than the old animation.

## [1.0.16] - 2026-11-14 - Bold Countdown Number

### Improved & Balanced
- **Countdown Number**: The seconds in the teleport countdown are now bold and white so they stand out from the rest of the message.

## [1.0.15] - 2026-11-14 - Tidy CI and Generator Rules

### Fixed
- **CI tests**: `test_rename_packages.py` was listed twice in the CI test step; it now runs once.
- **Build Center CI**: `actions/setup-node` is pinned to a commit SHA like the other workflows.

### Improved & Balanced
- **Vanilla limits rule**: the generator instructions now point to `INSTRUCTIONS.md` 1.12 instead of carrying a second copy.
- **Controller line**: removed a section number that does not exist in the generator instructions.

## [1.0.14] - 2026-11-14 - Single Source for Docs Rules

### Improved & Balanced
- **Docs rules in one file**: every README, DESCRIPTION and CHANGELOG rule and template now lives only in `DOCS_RULES.md`; both instruction files point to it, removing about 19 KB of duplicated text.
- **Generator excerpt**: the Part 1 excerpt in the generator instructions is synced to `INSTRUCTIONS.md`, and `check_instruction_files.py` now fails when any excerpt line differs.
- **Instruction sizes**: `INSTRUCTIONS.md` 32.8 KB (was 43.4 KB), generator instructions 33.2 KB (was 43.4 KB).

## [1.0.13] - 2026-11-14 - Instructions Cleanup

### Improved & Balanced
- **Instructions v12**: duplicate and contradicting rules removed; the docs audit part moved to `CHECKRM_REFERENCE.md`; the Dirtbound spec moved to its project folder; scripts are reference-only for AI agents (only test and spec-building scripts may run); size cap is now 60,000 bytes.

## 2026-11-14 - New Addon ALN Quiver

### Added
- **ALN Quiver**: New addon project created from a pack script.

## [1.0.12] - 2026-11-14 - Dimension Colors In Menus

### Improved & Balanced
- **Dimension Colors In Menus**: Saved slots and the Last Death button now show their text in green for the Overworld, red for the Nether and yellow for The End.

## [1.0.11] - 2026-11-14 - Swap-Back and Chain Mining Polish

### Added
- **Swap-Back After Mining**: A moment after you stop mining or fighting, the item that was in Slot 1 returns to its original slot instead of staying swapped.
- **Tree Size Message**: An action-bar message now tells you when a tree was too large to fell completely.

### Improved & Balanced
- **Faster Auto-Switch**: Auto-switch now waits only about a tenth of a second after a block breaks, so it keeps up with instant-break blocks.
- **Hotbar-Only Tool Search**: Auto-switch now only uses tools from your hotbar, so items in your backpack are never moved.
- **Chain Mining Experience**: Chain mining now spawns at most 10 experience orbs per chain and gives any extra experience straight to you, so far fewer orbs appear.
- **Lighter Held Light Checks**: The held-light update does less work while you carry no light item.

## [1.0.10] - 2026-11-14 - Smooth Bar and Mob Gear

### Added

- **Held Item**: The item in the target's main hand now appears beside its armor.
- **Armor on Mobs**: Mobs that wear armor now show their armor points, not only players.
- **Pet Owners**: Pets tamed by other players now show as Tamed with the owner's name when that player is online.

### Improved & Balanced

- **Smooth Health Bar**: The bar now has 20 segments and turns from green to yellow to red as health drops.
- **Adaptive Refresh**: The display updates every tick in a fight, every 2 ticks on a target and every 5 ticks while idle.
- **Steadier Display**: An unchanged line is no longer sent over and over, which removes needless flicker.
- **Absorption Marker**: A gold plus sign appears beside the health numbers when the target has Absorption.
- **More Mobs Recognized**: More vanilla mobs have a type, and unknown mobs use their game family before falling back to Neutral.
- **Any Tamed Animal**: Tamed animals other than Wolves and Cats now show as Tamed.

### Fixed

- **Hidden Targets**: Invisible mobs, invisible players and players in Spectator mode no longer show their health.

## [1.0.9] - 2026-11-14 - Last Death And Slot Cleanup

### Added
- **Last Death**: Your death location is now saved automatically and shown as the first button in Load.
- **Remove Extra Slots**: Delete now removes empty extra slots from the end of the list. The first 10 slots always stay.

### Fixed
- **Cooldown After Reload**: The teleport wait now carries over when the world reloads or you rejoin.

## [1.0.8] - 2026-11-14 - Delete And Safer Teleports

### Added
- **Delete Slot**: A new Delete button on the main menu clears a saved slot after you confirm.
- **Cancel On Move Or Damage**: Moving or taking damage during the countdown cancels the teleport.
- **Teleport Cooldown**: There is a 10 second wait after each teleport before you can teleport again.
- **Arrival Effect**: A portal particle effect plays where you arrive.
- **Fall Protection**: You get 5 seconds of slow falling after you arrive.

### Improved & Balanced
- **Menu Colors**: Menu buttons and text now use the default color. Colors only appear in the title bar and on action bar messages.
- **Action Bar Messages**: Rename, delete and spawn point messages now show on the action bar instead of in chat.

## [1.0.7] - 2026-11-13 - CI Test Coverage and Logo Icons

### Improved & Balanced
- **CI tests**: `test_rename_packages.py` now runs in the CI test step.
- **Agent rules**: `INSTRUCTIONS.md` now says scripts are reference only for AI agents; only test scripts may run.
- **Build Center CI**: `actions/checkout` pinned to the same commit SHA as the other workflows.
- **CurseForge logo**: registering a CurseForge ID now uses the project's CurseForge logo as `pack_icon.png` for any pack that has none (needs the `CURSEFORGE_API_KEY` secret). Packs with an icon are skipped.

## [1.0.6] - 2026-11-13 - CI Test Coverage

### Improved & Balanced
- **CI tests**: `test_rename_packages.py` now runs in the CI test step.
- **Build Center CI**: `actions/checkout` pinned to the same commit SHA as the other workflows.

## [1.0.5] - 2026-11-13 - Behavior Pack Add-on Tag

### Fixed
- **Add-on Tag**: The Behavior Pack is now marked as an add-on, matching the Resource Pack, so both packs are listed together as one add-on.

## [1.0.4] - 2026-11-13 - Safe Teleport Landing

### Added
- **Solid Ground Landing**: After a teleport, the Waypoint Helper checks the spot you arrive at. If it is now empty air you land on the ground below, and if it is inside blocks you are moved up to open space.

### Fixed
- **Mid-Air Landing**: Loading a waypoint whose spot is now in the air no longer drops you from a height.

## [1.0.3] - 2026-11-13 - Teleport Countdown And Sounds

### Added
- **Teleport Countdown**: Loading a waypoint now counts down 3 seconds on the action bar before you teleport.
- **Teleport Sounds**: A click plays on each countdown second and a teleport sound plays when you arrive.

### Improved & Balanced
- **Dimension Colors**: The save message is now green in the Overworld, red in the Nether and yellow in The End.
- **Action Bar Messages**: Save and teleport messages now show on the action bar instead of in chat.

## [1.0.2] - 2026-11-13 - Head Drops, Abilities and Fixes

### Fixed
- **Dragon Head in subpacks**: The Dragon variant was missing from the Natural Spawn and Manual Only subpacks, so the Dragon Head transformation could not apply there. All subpacks now include it.
- **Health mismatch**: The main file gave the default Ghast 40 HP while subpacks gave 10. Health is now defined per variant and identical across subpacks.
- **Creeper description**: The attack is no longer described as high-explosive. It uses the standard fireball; the Creeper's danger is now its death explosion.

### Added
- **Head drops on death**: Transformed Ghasts can drop their head when killed by a player (33%, Dragon 50%, Looting increases the chance) along with Ghast Tears and Gunpowder.
- **Per-head abilities**: Wither aura (Wither within 8 blocks), Zombie summons, Creeper death explosion, and Piglin calming with a Gold Ingot (30s).
- **Hard Mode subpack**: Doubled health and more frequent heads.

### Improved & Balanced
- **Per-variant health**: Classic 10, Skeleton 20, Wither 30, Zombie 25, Player 25, Creeper 20, Piglin 15, Dragon 100.
- **Fire rates**: Skeleton fires every 1.2s (was 1.0s); Piglin every 1.0s (was 0.8s).
- **XP**: Dragon kills give 50 XP; Wither Ghasts give 10 XP.
- **Compatibility notes**: The description now states what is and is not verified and warns about other Ghast add-ons.

### Needs in-game testing
- **New abilities**: They use `minecraft:on_death`, `minecraft:mob_effect`, `minecraft:spawn_entity` and `minecraft:timer`, which have not been run in Minecraft.

## [1.0.1] - 2026-11-13 - Public Repo README

### Improved & Balanced
- **Public Repo README**: The main README is now a short introduction for players: what ALNStudios makes, where to download, how to install, and links to each category list. It no longer lists every add-on, and the build no longer edits it.

## [1.0.0] - 2026-11-13 - Repo Version

### Added
- **Repo Version**: The whole repository now has one version, kept in REPO_VERSION. Every update raises it by one patch. It is the version in the root changelog headings, in the AI review bundle name and in its environment info.

## 2026-11-13 - ALNStudios UI Icon Rule

### Improved & Balanced
- **ALNStudios UI Icon Rule**: The main action button shows an icon that matches the pack only when the pack needs one and a verified icon exists.

## 2026-11-13 - ALNStudios UI Standard

### Added
- **ALNStudios Redesigned UI Standard**: Every add-on with a menu now follows one standard: a 3-button main menu, a fixed title, plain readable text, verified icons, an About screen and action bar feedback.

## 2026-11-13 - Enchanter Spear Icons and Readable Menus

### Improved & Balanced
- **Enchanter Readable Menus**: Menu text no longer uses colors that blend into the panel.

### Fixed
- **Enchanter Spear Icons**: Spears now show their icons in the item list.
- **Enchanter Nautilus Armor Icons**: Nautilus armor now shows its icon in the item list.

## 2026-11-13 - ALN UI Redesign and Publish ALL

### Added
- **Publish ALL**: The Publish to CurseForge workflow has a new ALL choice. It uploads every registered pack that was never published or is behind its newest changelog version, one pack at a time, each saved on its own, with failures listed at the end.
- **ALN UI Redesign rule**: Any pack that adds or changes a menu, form, HUD or screen now follows the shared ALN UI Redesign skin and ships it in its Resource Pack.

### Improved & Balanced
- **ALN UI Redesign**: The Cheatstick UI folder is now assets/aln-ui-redesign, and its README and design file are included in the AI tools export.

## 2026-11-13 - Enchanter Menu Redesign

### Added
- **Enchanter Main Menu**: Using the Enchanter Book opens a menu with Enchanter, About and Exit.
- **Enchanter About Screen**: Shows the creator, the version and where to find ALNStudios.
- **Enchanter Item Header**: The chosen item's name, slot and current enchantments appear above the sliders.

### Improved & Balanced
- **Enchanter Slider Dividers**: A divider now separates every slider.
- **Enchanter Action Bar Messages**: Results and warnings appear above the hotbar instead of in chat.
- **Enchanter Menus**: Gold and yellow title with the version, colored labels, button icons and Back buttons.

## 2026-11-13 - Shared Hivemind Inventory 1.22.3 Controller Merge

### Improved & Balanced

- **Single Controller**: Team Inventory now has the Team Settings options inside the Controller menu and no longer has a separate Team Settings item.

## 2026-11-13 - Team Inventory 1.22.2

### Added
- **Team Inventory Team Settings**: A new item holds the Mode and Layout switches, Hard Mode health and hunger options, and a team list.
- **Team Inventory Start Countdown**: Start now begins a five second countdown.

### Improved & Balanced
- **Team Inventory Controller**: The Controller now uses the standard menu, and inventory changes are picked up from the game's inventory-change event.
- **Team Inventory Package Name**: The download is now named TeamInventory.

## 2026-11-13 - Update Size Rule

### Improved & Balanced
- **Update size rule**: The AI now picks the method by size. A small update uses exact search-and-replace edits. A large update, such as most of a file, many new files or a redesign, uses the best method (new or fully replaced files in the same script) instead of many fragile edits.

## 2026-11-13 - Search And Replace Updates

### Added
- **Search-and-replace updates**: Every pack update is now a small list of exact find-and-replace edits instead of rewritten files. `scripts/make_update_script.py` builds the `.sh`, and `scripts/apply_update.py` applies the edits all-or-nothing, skips anything already applied, refuses a stale version, checks JSON and JavaScript, sets the manifest version and writes the pack and root changelog entries.

### Improved & Balanced
- **Smaller scripts**: The edits travel inside the `.sh` as readable text, so scripts are small, fast to review and cannot silently overwrite unrelated content.

## 2026-11-13 - One Reply Format And Vanilla Workarounds

### Added
- **Vanilla limit workarounds**: The AI instructions now say what to do when vanilla Minecraft hard-blocks a mechanic: use the lightest data-driven, script or structural workaround, keep each one in its own reusable module, never invent an API, and note the trade-off in the description.

### Improved & Balanced
- **One reply format**: Every reply, including a new pack, is now File Needed, Changelog and Termux Script. The Summary section is gone, and run commands sit alone in their own bash block.

## 2026-11-13 - New Addon Enchanter

### Added
- **Enchanter**: New addon project created from a pack script.

## 2026-11-13 - Shared Hivemind Inventory 1.22.2 Death Drops Fix

### Fixed

- **Death Drops**: Team Inventory now drops the shared inventory where a player dies and empties it for the team.

## 2026-11-13 - Team Inventory 1.22.1

### Added
- **Team Inventory Offline Shares**: Players who are offline when the game ends receive their share the next time they join.
- **Team Inventory End Game Confirmation**: The Controller menu asks for confirmation before ending the game.
- **Team Inventory Hard Mode Message**: Chat names the player whose death ended a Hard Mode game.

### Improved & Balanced
- **Team Inventory Version Line**: Version numbering continues from 1.22.0 again, and the changelog is cleaned up to the template.
- **Team Inventory Menu**: Start message shows Mode and Layout, locked buttons are marked, and the Controller is named ALNStudios Controller.
- **Team Inventory Saves**: Larger shared inventories can be saved, and item checks reuse earlier results.

### Fixed
- **Team Inventory Lost Items**: Items that did not fit when the game ended now drop on the ground.
- **Team Inventory Docs**: Fixed the duplicated creator links, outdated manifest description and the extra Compatibility lines in the description.

## 2026-11-13 - Team Inventory End Game Safety

### Added
- **Team Inventory End Game Confirmation**: The Controller menu asks for confirmation before ending the game.

### Improved & Balanced
- **Team Inventory Menu**: Start message shows Mode and Layout, locked buttons are marked, and the Controller is named ALNStudios Controller.

### Fixed
- **Team Inventory Lost Items**: Items that did not fit when the game ended now drop on the ground.
- **Team Inventory Docs**: Fixed the duplicated creator links in the description and the outdated manifest description.

## 2026-11-13 - New Packs As One Script

### Added
- **Pack script for new projects**: A new add-on, map, script or minigame now comes as ONE `.sh` file that carries the whole project inside it as base64. Run it in Termux with `bash <file>.sh`, which creates the project, builds the worlds, commits and pushes. `scripts/make_pack_script.py` builds it.
- **Run through GitHub**: `bash <file>.sh stage` copies the file to MCPEDL/incoming and pushes. Create Project from Base64 now accepts that `.sh` as payload_file and only reads its payload block; it never runs the file.

### Improved & Balanced
- **No loose files**: The AI no longer delivers separate zip, pack, json, js or base64 files. The instructions and the Collect Files for AI Review prompt require everything to live inside the one `.sh`.

## 2026-11-13 - Mining Helmet Mob Light and Falloff

### Added

- **Mining Helmet mob light**: Cursor Light lights the mob you look at.

### Improved & Balanced

- **Mining Helmet light tuning**: Distance falloff, a fixed level 2 self light, safer water handling and fewer checks while your view is steady.

## 2026-11-13 - Manifest Version On Every Update

### Improved & Balanced
- **Every update changes the build**: Update scripts now set the new version in every source manifest of the pack as well as in the CHANGELOG, using `python3 scripts/manifest_tools.py --project <folder> --set X.Y.Z`. The tool changes header, metadata, title, module and dependency versions together, keeps every pack UUID, and refuses to lower a version.
- **AI instructions**: The Termux script rules in INSTRUCTIONS.md, PACK_GENERATOR_INSTRUCTIONS.md and the Collect Files for AI Review prompt now require this step.

## 2026-11-13 - Mining Helmet Water Light

### Added

- **Mining Helmet water light**: Cursor Light works on water and underwater.

### Improved & Balanced

- **Mining Helmet dim self light**: The light at you is now level 1 to 3.

## 2026-11-13 - Mining Helmet Light From You

### Improved & Balanced

- **Mining Helmet light from you**: Cursor Light also glows just in front of you so the light looks like it comes from you.

## 2026-11-13 - Mining Helmet Unlimited Cursor Light

### Improved & Balanced

- **Mining Helmet cursor range**: Cursor Light has no distance limit and no longer falls back to the head when nothing is in view.

## 2026-11-13 - Mining Helmet Cursor Light

### Added

- **Mining Helmet cursor light**: The helmet light follows the block you are looking at, with a Head Light subpack to keep the old behavior.

### Improved & Balanced

- **Mining Helmet default mode**: Cursor Light is the default light mode.

## 2026-11-13 - Immortal Pets 1.10.1

### Improved & Balanced

- **Immortal Pets 1.10.1**: Streamlined damage checks and a clearer description page with a How to Use section.

### Fixed

- **Immortal Pets MCPEDL link**: The description page now links to the correct MCPEDL profile.

## 2026-11-13 - Description Page Questions and Notes

### Improved & Balanced
- **Common Questions on the page**: The CurseForge description page now shows the Common Questions section from DESCRIPTION.md instead of leaving it out.
- **Cleaner feature cards**: Each card shows what happens in normal text, and extra notes such as How It Works and Good To Know appear below it in smaller grey text.

## 2026-11-13 - Description Page Title Fix

### Fixed
- **Description pages for every pack**: The CurseForge description page now builds for packs whose DESCRIPTION.md title uses a different dash, a colon, a version tag or no subtitle at all. A missing title falls back to the folder name.
- **Export no longer stops**: A description page that cannot be built now shows a warning instead of failing Collect Files for AI Review.

## 2026-11-13 - CurseForge Description Page

### Added
- **CurseForge description page**: Every pack now gets a ready-to-paste CurseForge page built from its DESCRIPTION.md: a banner with the pack name and tagline, feature cards, short install steps, a compatibility table and collapsed permissions. It uses only the HTML and styling CurseForge supports. The Verification line stays in DESCRIPTION.md and is not shown on the page.

### Improved & Balanced
- **One AI export**: Collect Files for AI Review is now a single mode. Type pack folders in paths and get the pack as one .txt plus one tools .txt, or type NEW for a new-pack kit. The separate Pack Creator Kit toggle is gone.

## 2026-11-12 - Short Pack Filenames

### Added
- **Short package names**: Every package is now named like `MiningHelmet V1.0.2.mcaddon`, a short name close to the add-on name followed by the version. The long "by ALNStudios" part, hyphens, underscores and parentheses are gone, so imports no longer fail on long file names.
- **Rename run**: `scripts/rename_packages.py` renames every existing package, including saved version snapshots, and fixes every README and build file that mentioned the old names.

### Improved & Balanced
- **CurseForge uploads**: The uploaded file uses the same short name instead of the long "Release - ... v(1.0.0)" name.

### Fixed
- **README links**: Download links in READMEs now follow the new short names.

## 2026-11-12 - Emissive Glowing Ores source added

### Added
- **Emissive Glowing Ores by ALNStudios**: Resource Pack source for glowing ore veins with no light emission, plus the script that builds the package.

## 2026-11-12 - Names On Every Changelog

### Added
- **Repository changelog**: This file now tracks every repo-wide change, one named entry per update.
- **Entry names**: Every changelog heading, in packs and here, now ends with a short name saying what is new.
- **AI review bundle**: The Collect Files for AI Review bundle now includes this changelog.

### Improved & Balanced
- **Publish grouping**: Grouped CurseForge changelogs now list the names of the updates they include.
- **Changelog views**: GitHub and CurseForge changelog views show each entry name.

## 2026-11-12 - Passive Build, Separate Publish, Delete Package

### Added
- **Publish to CurseForge**: Publishing is now its own workflow. It does not bump versions; it uploads the newest changelog version and groups every entry since the last publish.
- **Delete Package**: Deletes a package and everything it touches: builds, changelog views, CurseForge registry entry, catalog rows, overview section, badge count and publish dropdown option.
- **Self-deleting scripts**: Update scripts remove themselves after a successful push.

### Improved & Balanced
- **Build Changed Packs & Sync Catalogs**: Runs on every push, always builds all packs, and never bumps a version.

### Fixed
- **Delete workflow**: It no longer crashes after deleting files, and it writes a correct Collection Size badge.
- **Publish version**: The new version can no longer land below the changelog entries it groups.
