# Script library

TypeScript source (`.ts`) is compiled in place to `.js`; the manifest entry is `scripts/main.js`.

- `../main.ts`: registers the block component `aln:ore_crop` and the item component `aln:ore_seed` on startup; starts the growth loop and seed-drop listener on world load.
- `ore_crop_data.ts`: ore crop definitions (ids, harvest yields, seed chances, growth rates, minimum and ideal light), farmland and shears ids, regrow stage, double harvest chance, lookup maps, `randomInt`.
- `crop_state.ts`: read and write the `aln:growth` block state (0 to 3) and the `aln:regrown` flag (0 or 1, set on the first shears harvest), block center helper.
- `crop_sounds.ts`: plays `aln.crop.plant`, `aln.crop.growth`, `aln.crop.harvest` with the `playsound` command.
- `crop_planting.ts`: item component `aln:ore_seed` (`onUseOn`): plants a seed on the top face of `minecraft:farmland`, consumes one seed, plays the plant sound.
- `crop_growth_manager.ts`: `system.runInterval` loop (every 20 ticks, 32 crops per run) that advances tracked crops; needs the crop's own minimum light (Coal 7, Iron 9, Gold 12, Redstone 4, Diamond 10, Emerald 12; faster at its ideal light), water within 3 blocks on the soil layer speeds growth; crops are tracked on place and on block tick; a crop whose farmland is gone (trampled or dried to dirt) is cleared and drops its seed.
- `crop_harvest.ts`: block component `onPlayerInteract`: a mature crop (stage 3) right-clicked with shears in the main hand drops the ore item (doubled with a 10% chance on the first harvest of each planting) and maybe a seed, costs the shears 1 durability, then regrows at stage 2. Without shears nothing happens.
- `ore_seed_drop.ts`: `world.afterEvents.playerBreakBlock` listener: breaking a vanilla ore with a pickaxe can drop the matching seed.

Script events used: `system.beforeEvents.startup`, `world.afterEvents.worldLoad`, `world.afterEvents.playerBreakBlock`.
Custom ids: blocks `aln:crop_coal|iron|gold|redstone|diamond|emerald`; items `aln:seed_<ore>`.

Known limits: light uses the engine light level when the block exposes it, otherwise sky exposure and time of day; crops outside loaded chunks do not grow; shears are the only harvest tool; the crop blocks carry the `minecraft:crop` tag and a farmland placement filter, so they pop off (dropping their loot) when the farmland is trampled or removed; at most 2048 crops are tracked at once.
