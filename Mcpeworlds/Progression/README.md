# OneBlock Progression Data Pool

Centralized, authoritative **Data Pool** for Minecraft Bedrock (MCPE) OneBlock worlds, add-ons, and minigames.
Targets **Minecraft Bedrock 1.26.50**. All ids are Bedrock ids (for example `minecraft:magma`, `minecraft:quartz_ore`, `minecraft:hardened_clay`).

---

## 🏛️ Architecture & Separation of Concerns

> [!IMPORTANT]
> **`Oneblock_Progression.js` ONLY holds the Data Pools.**
> It specifies what blocks, items, mobs, and milestone thresholds exist in each phase.
>
> **Pack-Specific Rules Belong in the Pack:**
> All gameplay logic, chest spawn conditions, entity spawn rates, custom events, cooldowns, island mechanics, and marketplace triggers must remain in the **individual pack's scripts**. The pack reads from this data pool and applies its own rules.

---

## What `Oneblock_Progression.js` Contains

- **Blocks Pool**: Weighted list of full solid block ids per phase (no plants, fluids, or planks).
- **Chests Pool**: Weighted loot with item counts per phase (no buckets, fluids, powders, spawn eggs, spawners, or shulker items).
- **Mobs Pool**: Weighted entity spawn list per phase.
- **Milestones**: Per-phase `blocksRequired` and a fallback `bedrockReplacement` block.
- **Pool Provider**: `OneblockPoolProvider` helper for clean sampling without hardcoding rates.

---

## Progression Order (29 phases)

Classic OneBlock flow: Overworld biomes, then caves, then the Nether, then the End.

| # | Phase | Blocks to finish | Theme |
|---|-------|------------------|-------|
| 1 | Plains & Early Roots | 300 | Dirt, oak, farm basics |
| 2 | Underground Cavern | 500 | Stone, coal, iron, copper |
| 3 | Beach & Stony Shore | 550 | Sand, gravel, rocky coast |
| 4 | Snowy Taiga & Tundra | 600 | Spruce, snow, ice |
| 5 | Ocean Floor | 700 | Prismarine, coral, sand |
| 6 | Ocean Monument | 800 | Prismarine, sea lanterns, guardians |
| 7 | Jungle Canopy | 800 | Jungle, bamboo, moss |
| 8 | Desert Dunes | 800 | Sandstone, gold |
| 9 | Badlands Mesa | 900 | Red sand, clay, gold |
| 10 | Savanna Plains | 900 | Acacia, hay, horses |
| 11 | Dark Forest & Mushroom Fields | 1000 | Dark oak, giant mushrooms, mycelium |
| 12 | Mangrove Swamp | 900 | Mud, mangrove roots, froglights |
| 13 | Cherry Grove | 1000 | Cherry wood, petals |
| 14 | Pale Garden | 1000 | Pale oak, resin, creaking |
| 15 | Windswept Highlands | 1100 | Emerald ore, spruce, mossy stone |
| 16 | Frozen Peaks & Ice Spikes | 1100 | Packed and blue ice, calcite |
| 17 | Craftsman's Workshop | 1200 | Wool, glass, concrete, bookshelves, colored terracotta, copper |
| 18 | Lush & Dripstone Caves | 1200 | Moss, azalea, dripstone |
| 19 | Deepslate Depths | 1200 | Deepslate ores, gem and metal blocks |
| 20 | Trial Chambers | 1300 | Tuff bricks, copper, breeze |
| 21 | Deep Dark | 1200 | Sculk, echo shards |
| 22 | Ancient City | 1300 | Deepslate tiles, sculk, warden |
| 23 | Nether Wastes | 1400 | Netherrack, quartz, ghasts |
| 24 | Nether Fortress | 1400 | Nether brick, soul sand, blazes |
| 25 | Crimson & Warped Forests | 1400 | Nylium, stems, hoglins |
| 26 | Bastion & Basalt Deltas | 1600 | Blackstone, gold, ancient debris |
| 27 | Stronghold | 1600 | Stone bricks, libraries |
| 28 | The End | 1600 | End stone, obsidian |
| 29 | End City & Void Horizon | 2000 (endless) | Purpur, gem blocks, elytra, final phase |

`blocksRequired` is per phase, not cumulative. The last phase never ends. Total to reach phase 29: 29,350 blocks.

### Unlock model

Each phase lists only what it **unlocks**. Nothing is removed when you advance.

- `sampleBlock(phase)`, `sampleChestItem(phase)`, and `sampleMob(phase)` sample from phases 1 to the current phase.
- The newest phase's share of the weight ramps from 40% (phase 2) to 60% (last phase). Older phases share the rest evenly, so new content feels fresh.
- At phase 29 the full pool (239 blocks) stays active forever, with phase 29 still weighted highest.
- Duplicate ids are merged. Chest counts use the lowest min and highest max.
- Options: `{ exclusive: true }` samples the current phase only. `{ currentShare: 0.5 }` fixes the newest-phase share.
- `getUnlockedPool(phase, "blocks" | "chests" | "mobs")` returns the merged weighted list if your pack wants to apply its own rules.

---

### Mobs

Every mob has one behavior tag (`passive`, `neutral`, or `hostile`) plus optional extras.

| Tag | Meaning | Mobs |
|-----|---------|------|
| `explosive` | Blows up the island | creeper, ghast |
| `knockback` | Pushes players into the void | breeze, ravager |
| `griefer` | Steals or infests blocks | enderman, silverfish, evoker |
| `aquatic` | Needs water | squid, guardian, elder guardian, axolotl |
| `boss` | Very strong | warden, elder guardian |
| `flying` | Flies | bat, parrot, ghast, happy ghast, vex, phantom, blaze, allay |
| `mycelium_only` | Only makes sense on mycelium | mooshroom |

- **Nothing is skipped by default:** every mob in the pool can spawn. To filter, pass tags: `sampleMob(phase, { excludeTags: ["aquatic", "boss", "explosive", "knockback"] })` skips water mobs, bosses, island-breakers, and void-pushers. Use any tag list you like.
- **Hostile ramp:** Hostile weights scale from 30% at phase 1 to 100% at the middle phase to 130% at the last phase, so early phases are mostly animals. Use `{ hostileRamp: false }` to turn it off or `{ hostileScale: 0.5 }` to fix it. `getHostileScale(phase)` returns the current multiplier.
- **Mob caps:** Each phase has `mobCap` and `hostileCap` (4 and 2 at phase 1, 9 and 5 at phase 29). They are suggestions only. Read them with `getMobCaps(phase)`. Your pack decides whether to enforce them, and handles despawning.
- **Boss fights:** Events like the Ender Dragon or Wither belong in your pack, not here.

## AI Prompt Template (Copy & Paste for Updates)

When editing or updating [`Oneblock_Progression.js`](./Oneblock_Progression.js), paste this prompt into your AI assistant session:

```markdown
You are an expert Minecraft Bedrock add-on and script developer.

I have updated or need to modify the OneBlock progression pools in `Mcpeworlds/Progression/Oneblock_Progression.js`.

### Architecture Rules:
1. `Oneblock_Progression.js` must ONLY contain Data Pools (blocks, chests, mobs, phase milestones). Do NOT embed map-specific game logic or hardcoded spawn rates here; packs implement their own rules.
2. All block, item, and entity identifiers must be valid Minecraft Bedrock IDs (e.g., `minecraft:grass_block`, `minecraft:oak_log`). Use Bedrock names, not Java names (`minecraft:magma`, `minecraft:quartz_ore`, `minecraft:hardened_clay`).
3. Keep the classic order: Overworld biomes, caves, Nether, End. The final phase is endless. Each phase lists only what it unlocks; the provider merges earlier phases (unlock model).
4. Block pools: full solid blocks only (no plants, fluids, portals, spawners) and no planks (use logs and wood blocks instead). Chest pools: no buckets, fluids, powders, spawn eggs, spawners, or shulker items.
5. Maintain ES Module exports: `ONEBLOCK_PROGRESSION_POOLS`, `ONEBLOCK_PROGRESSION`, `OneblockPoolProvider`, and `OneBlockProgressionManager`.
6. Validate that weights and min/max counts are balanced across phases (each pool sums to 100).
7. Every mob needs one behavior tag (passive, neutral, hostile). Tag mobs that explode, knock players back, or grief blocks.
8. Verify syntax using `node --input-type=module --check`.

### My Changes / Pool Requirements:
[INSERT YOUR NEW PHASES, BLOCKS, CHEST ITEMS, OR MOBS HERE]
```

---

## Example: How Packs Consume the Data Pool

Inside a specific pack (e.g. `behavior_pack/scripts/game.js`), the pack defines its own rules (like spawn rates) and uses the data pool:

```javascript
import { OneblockPoolProvider } from "./lib/Oneblock_Progression.js";

const pool = new OneblockPoolProvider();

// The pack decides its own rules:
const PACK_RULES = {
  chestChance: 0.05,       // Pack-specific rule
  mobChance: 0.03,         // Pack-specific rule
  spawnBossEvery: 500      // Pack-specific mechanic
};

export function handleBlockBreak(player, blockLocation, currentPhase) {
  // Pack rule: Check if a chest should spawn
  if (Math.random() < PACK_RULES.chestChance) {
    const itemReward = pool.sampleChestItem(currentPhase);
    spawnChestWithItem(blockLocation, itemReward);
    return;
  }

  // Otherwise spawn next block from pool
  const nextBlock = pool.sampleBlock(currentPhase);
  setBlock(blockLocation, nextBlock.id);
}
```
