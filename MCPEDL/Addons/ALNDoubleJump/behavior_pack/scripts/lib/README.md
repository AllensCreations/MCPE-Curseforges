# Script notes

`lib/` holds no `.js` files yet: all logic lives in `scripts/main.ts`, compiled to `scripts/main.js`.

- `main.ts`: registers `world.afterEvents.worldLoad` (reads the on/off flag, starts a 1-tick loop), `world.afterEvents.playerSpawn` (refills boosts on respawn). Depends on `@minecraft/server`.
- Loop per player: refills one boost every 100 ticks up to 3 (twice as fast while sneaking on the ground), detects a second jump press while airborne, applies a small upward and forward knockback, sends `Boost Count` with a 5-box bar as title text starting with `aln_dj:`, resent every 30 ticks; the resource pack draws it.
- On/off: the scoreboard objective `aln_dj_cfg` (fake player `enabled`) is set by `functions/aln_dj/state.mcfunction`; the `on` and `off` subpacks each carry their own copy. The flag is re-read every 100 ticks. Missing flag means on.
- Ids used: objective `aln_dj_cfg`, function `aln_dj/state`. No custom items or entities.
- Known limits: survival and adventure only, skipped while flying, gliding, swimming, climbing or in water. Title text can clash with other packs that also send titles. `resource_pack/ui/hud_screen.json` shows the label top-left and hides that title in the middle of the screen. The subpack on/off switch and the label position are not verified in game.
