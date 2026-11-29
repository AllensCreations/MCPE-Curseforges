# Script notes

`lib/` holds no `.js` files yet: all logic lives in `scripts/main.ts`, compiled to `scripts/main.js`.

- `main.ts`: registers `world.afterEvents.worldLoad` (reads the on/off flag, starts a 1-tick loop), `world.afterEvents.playerSpawn` (refills boosts on respawn). Depends on `@minecraft/server`.
- Loop per player: refills one boost every 100 ticks up to 3, detects a second jump press while airborne, applies a small upward and forward knockback, shows `Boost Count` with a 5-segment bar through the action bar.
- On/off: the scoreboard objective `aln_dj_cfg` (fake player `enabled`) is set by `functions/aln_dj/state.mcfunction`; the `on` and `off` subpacks each carry their own copy. The flag is re-read every 100 ticks. Missing flag means on.
- Ids used: objective `aln_dj_cfg`, function `aln_dj/state`. No custom items or entities.
- Known limits: survival and adventure only, skipped while flying, gliding, swimming, climbing or in water. The action bar can clash with other packs that also use it. The subpack on/off switch and the jump-input property are not verified in game.
