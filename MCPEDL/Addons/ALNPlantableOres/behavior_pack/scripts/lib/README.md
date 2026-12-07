# Script library

TypeScript source (`.ts`) is compiled in place to `.js`; the manifest entry is `scripts/main.js`.

- `../main.ts`: registers the block component `aln:ore_crop` and the item component `aln:ore_seed` on startup; starts the growth loop and seed-drop listener on world load.
- `ore_crop_data.ts`: ore crop definitions (ids, harvest yields, seed chances, growth rates), lookup maps, `randomInt`.
- `crop_state.ts`: read and write the `aln:growth` block state (0 to 3), block center helper.
- `crop_sounds.ts`: plays `aln.crop.plant`, `aln.crop.growth`, `aln.crop.harvest` with the `playsound` command.
- `crop_planting.ts`: item component `aln:ore_seed` (`onUseOn`): plants a seed on the top face of `aln:nutrient_soil`, consumes one seed, plays the plant sound.
- `crop_growth_manager.ts`: `system.runInterval` loop (every 20 ticks, 32 crops per run) that advances tracked crops; needs light 9 or more, water within 3 blocks on the soil layer speeds growth; crops are tracked on place and on block tick; a crop whose soil is gone is cleared and drops its seed.
- `crop_harvest.ts`: block component `onPlayerInteract`: mature crops (stage 3) drop the ore item and maybe a seed, then reset to stage 0.
- `ore_seed_drop.ts`: `world.afterEvents.playerBreakBlock` listener: breaking a vanilla ore with a pickaxe can drop the matching seed.

Script events used: `system.beforeEvents.startup`, `world.afterEvents.worldLoad`, `world.afterEvents.playerBreakBlock`.
Custom ids: blocks `aln:crop_coal|iron|gold|redstone|diamond|emerald`, `aln:nutrient_soil`; items `aln:seed_<ore>`.

Known limits: light uses the engine light level when the block exposes it, otherwise sky exposure and time of day; crops outside loaded chunks do not grow; at most 2048 crops are tracked at once.
