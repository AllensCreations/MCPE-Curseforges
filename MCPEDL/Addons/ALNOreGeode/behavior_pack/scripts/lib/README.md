# ALN:OreGeode scripts

Entry: `scripts/main.js`, compiled from `main.ts`. Every `.ts` file is compiled to a comment-free `.js` next to it.

## Files

- `main.ts`: registers both handlers inside `world.afterEvents.worldLoad`. Depends on the two handler files below.
- `lib/config.ts`: constants only: sound id, particle id, cleanup radius, silk touch and item component ids.
- `lib/geodes.ts`: exports `GEODES` (10 geodes: item id, ore block ids, vanilla drop ids, loot list), `geodeForOre()` and `geodeById()`. Edit loot chances and counts here. `chance` is a percent from 0 to 100.
- `lib/loot_table.ts`: exports `rollLoot()`. Every loot entry is rolled on its own against its percent chance, then equal items merge.
- `lib/geode_drop_handler.ts`: exports `registerGeodeDropHandler()`. On `world.afterEvents.playerBreakBlock` for a mapped ore it removes the ore's own vanilla drop items within 1 block next tick and spawns that ore's geode. No vanilla drop found: no geode.
- `lib/geode_shatter.ts`: exports `registerGeodeShatter()`. On `world.afterEvents.projectileHitBlock` and `projectileHitEntity` for a geode projectile it plays `aln.geode.smash`, spawns the `aln:geode_shards` particle and spawns that geode's rolled loot.

## Ids used

- Item and projectile entity per geode: `aln:coal_geode`, `aln:iron_geode`, `aln:copper_geode`, `aln:gold_geode`, `aln:redstone_geode`, `aln:lapis_geode`, `aln:diamond_geode`, `aln:emerald_geode`, `aln:quartz_geode`, `aln:ancient_debris_geode`.
- Sound event: `aln.geode.smash`. Particle: `aln:geode_shards`.

## Known limits

- Creative mode and Silk Touch are skipped, so the normal ore drop stays.
- The geode is only given when one of that ore's own vanilla drop items is found next tick. A tool too weak for the ore drops nothing, so no geode is given.
- Only the ore's own vanilla drop ids are removed, so other items next to the ore stay.
- Verified against the module reference in an earlier update: `worldLoad`, `playerBreakBlock` fields, `projectileHitBlock` fields, `projectileHitEntity` signal, `spawnItem`, `spawnParticle`, `playSound`, `hasEnchantment`, the `maxDistance` query option.
- Not verified: the hit-entity event fields (`dimension`, `location`, `projectile`), `getEntities`, `Entity.remove`, `Entity.typeId`, `Entity.getComponent` with the item component and `EntityItemComponent.itemStack`, `ItemStack.getComponent`, the `silk_touch` enchantment id, `getGameMode`, `BlockPermutation.type.id` and `Block.location`. Each call is wrapped so a failure skips the effect instead of stopping the script.
- Vanilla ore block ids, vanilla drop ids and loot item ids were not verified against vanilla data. An unknown loot id is skipped. An unknown ore or drop id leaves that ore on its normal drop.
- The sound file for `aln.geode.smash` is not in the pack folder, so the smash sound may be silent.
- Not tested in game.
