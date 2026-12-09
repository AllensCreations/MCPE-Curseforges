# Script modules

Pure TypeScript, compiled to JavaScript at build time. Entry: `scripts/main.js`.

- `scripts/main.ts`: after the world loads, subscribes once to the explosion before-event. For a Creeper source it cancels the blast, then removes the Creeper and runs a random outcome in the next tick. Depends on all four `lib/` modules.
- `lib/mystery_pools.ts`: the 31 weighted outcomes (id, key, title, weight, category, mood), `rollOutcome()` and the `BlastContext` type. Good Luck is a 10% roll. Tiers: good_luck 8, status_effects 5, bad_luck_traps 10, explosions 8.
- `lib/outcome_executors.ts`: one handler per outcome key and `executeOutcome()`. Drops items, applies effects within 12 blocks, places temporary cobweb and obsidian (cleared after 600 ticks), drops and cleans up anvils, spawns capped mobs, runs explosions. Every handler is wrapped so one failure never stops the engine.
- `lib/luck_cooldown.ts`: 5 minute Good Luck cooldown per player, stored as a player dynamic property.
- `lib/mystery_announcer.ts`: action-bar reveal text, one custom particle burst per mood and the three reveal sounds. Depends on `lib/mystery_pools.ts` types.

Ids used: `minecraft:creeper` (source), sound events `aln.mysterycreeper.reveal.jackpot`, `.badluck`, `.confetti`. Particles `aln:mc_star`, `aln:mc_confetti`, `aln:mc_gloom`. No custom items or entities.

Known limits: the module `@minecraft/server` is pinned to 2.11.0. Item, block, effect, particle and entity ids and the spawn event for baby Zombies were not verified against vanilla data. Not tested in game.
