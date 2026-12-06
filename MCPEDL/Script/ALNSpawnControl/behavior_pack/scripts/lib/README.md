# ALN:SpawnControl: script notes (scripts/lib)

For the AI review. Keep this file in step with the scripts: update it whenever a file in `scripts/` changes.
Extracted from the script files; nothing here was run in game.

## Files

| File | Lines | Purpose |
| :-- | --: | :-- |
| `scripts/main.js` | 9 | (no header comment) |
| `scripts/spawn_boost.js` | 101 | (no header comment) |
| `scripts/spawn_filter.js` | 82 | (no header comment) |
| `scripts/spawn_registry.js` | 242 | (no header comment) |
| `scripts/spawn_ui.js` | 718 | (no header comment) |

## Imports

- `@minecraft/server` (in `main.js`, `spawn_boost.js`, `spawn_filter.js`, `spawn_ui.js`)
- `@minecraft/server-ui` (in `spawn_ui.js`)
- `./spawn_filter.js` (in `main.js`, `spawn_ui.js`)
- `./spawn_boost.js` (in `spawn_filter.js`, `spawn_ui.js`)
- `./spawn_registry.js` (in `spawn_boost.js`, `spawn_filter.js`, `spawn_ui.js`)
- `./spawn_ui.js` (in `main.js`)

## Events

- `world.afterEvents.entitySpawn`
- `world.afterEvents.itemUse`
- `world.afterEvents.worldLoad`

## Custom ids

- none found
- plus 92 vanilla `minecraft:` id(s)

## Features found

- ActionFormData
- MessageFormData
- ModalFormData
- dynamic properties (saved data)
- ModalFormData sliders (Spawn Boost multipliers)

## Notes (AI review)

- Spawn Boost (v4): `applySpawnBoost` runs from the `entitySpawn` handler for allowed mobs when `cause` is `Spawned` and spawns extra copies at the source entity's own location with `initialPersistence: false`. Copies get the tag `aln_sc_boost` and are never boosted again. Limits: nearby cap per type within 32 blocks, 16 extra spawns per tick. No block checks are made.
- Not verified in game: whether Spawn Eggs, spawners and summon commands arrive with the same cause as natural spawns (they may be boosted), and whether copies stack above the vanilla mob cap.
- Docs queried (2026-12-07): `/microsoftdocs/minecraft-creator`. Verified: `Dimension.spawnEntity`, `SpawnEntityOptions`, `EntityQueryOptions.maxDistance`, `ModalFormData` slider, dropdown, toggle, `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0 as latest stable.
- Not verified against docs: `EntityInitializationCause` members, `EntitySpawnAfterEvent.cause`, `Entity.location`, `Entity.dimension`, `Entity.hasTag`/`addTag`, `EntityQueryOptions.type`/`location`, `Entity.remove`. Re-check on the next module bump.
