# ALN:OreGeode scripts

Entry: `scripts/main.js`, compiled from `main.ts`. Every `.ts` file is compiled to a comment-free `.js` next to it.

## Files

- `main.ts`: registers both handlers inside `world.afterEvents.worldLoad`. Depends on the two handler files below.
- `lib/config.ts`: constants only: geode item id, drop chance (0.15), sound id, particle id, cleanup radius, loot roll counts, ore detection ids.
- `lib/loot_table.ts`: exports `LOOT_TABLE` (weighted ores, ingots, gems) and `rollLoot()` which makes 2 to 4 weighted rolls and merges equal items.
- `lib/geode_drop_handler.ts`: exports `registerGeodeDropHandler()` and `isOreBlock()`. On `world.afterEvents.playerBreakBlock` it rolls the drop chance for ore blocks, removes vanilla item drops next tick and spawns `aln:ore_geode`.
- `lib/geode_shatter.ts`: exports `registerGeodeShatter()`. On `world.afterEvents.projectileHitBlock` and `projectileHitEntity` for the `aln:ore_geode` projectile it plays `aln.geode.smash`, spawns the `aln:geode_shards` particle and spawns the rolled loot.

## Ids used

- Item and projectile entity: `aln:ore_geode`.
- Sound event: `aln.geode.smash`. Particle: `aln:geode_shards`.

## Known limits

- The break event fires after vanilla drops spawn, so every `minecraft:item` entity within 1 block of the broken ore is removed next tick. A different item lying right next to a mined ore can be removed too.
- Verified against the module reference: `worldLoad`, `playerBreakBlock` fields, `projectileHitBlock` fields, `projectileHitEntity` signal, `spawnItem`, `spawnParticle`, `playSound`, `hasEnchantment`, the `maxDistance` query option.
- Not verified: the hit-entity event fields (`dimension`, `location`, `projectile`), `getEntities`, `Entity.remove`, `Entity.typeId`, `ItemStack.getComponent`, the `silk_touch` enchantment id, `getGameMode`, `BlockPermutation.type.id` and `Block.location`. Each call is wrapped so a failure skips the effect instead of stopping the script.
- Vanilla ore and loot item ids were not verified against vanilla data. An unknown loot id is skipped.
- Not tested in game.
