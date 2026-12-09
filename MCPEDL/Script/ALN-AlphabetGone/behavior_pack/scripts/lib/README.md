# Script Library Notes

Behavior Pack only. No Resource Pack, no custom items, blocks or entities. Scripts are TypeScript under `scripts/` and compile to `.js` files next to them. Entry is `scripts/main.js`.

## Files

- `scripts/main.ts`: Subscribes to `world.afterEvents.worldLoad` and calls `startCycle()` once. Depends on `lib/letter_wipe_engine.ts`.
- `scripts/lib/config.ts`: Exports `CONFIG` (spin, countdown, Gone window and rest ticks, layers per tick, chunk size, shield sizes, restore retry limits) and `SOUNDS` (four vanilla sound event ids). No dependencies.
- `scripts/lib/letter_matcher.ts`: Exports `LETTERS`, `stripId`, `matchesLetter`, `isProtectedBlockId`, `isProtectedEntityId`, `pickLetter` and two entity id constants. Strips the namespace and turns underscores into spaces before comparing the first character. No dependencies.
- `scripts/lib/letter_wipe_engine.ts`: Exports `startCycle()`. Runs the round cycle with `system.runTimeout` and `system.runInterval`: spin, reveal countdown, Gone sweep, restore, rest. Per player chunk job: top-down sweep of `layersPerTick` layers per tick, bottom-up restore. Depends on `config.ts` and `letter_matcher.ts`.

## Script events and ids

- Event: `world.afterEvents.worldLoad`. No custom items, entities or script events. Only vanilla ids and sound events.

## Known limits

- State lives in memory. If the world closes during a Gone window, cleared blocks are not restored.
- Matching mobs are removed for good. Dropped items are restored as clones of the original stacks.
- Attached blocks such as torches pop off when their support is cleared and do not return. Gravity blocks resting on a cleared block fall.
- Blocks in unloaded chunks or under a player at restore time are retried for about 12 seconds, then skipped.
