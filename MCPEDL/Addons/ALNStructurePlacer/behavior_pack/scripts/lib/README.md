# ALN:StructurePlacer Scripts

This add-on places bundled `.mcstructure` files using custom `aln_struct:*` items, automatically rotating each structure to match the player's cardinal facing (North, East, South, West), with sneak bounding-box preview and per-player undo history.

## Files
- `scripts/main.ts` -> `scripts/main.js`: TypeScript source type-checked against `@minecraft/server` (`2.11.0`) and compiled to `scripts/main.js`. Lazily caches `world.structureManager.getPackStructureIds()` in a `Set` for O(1) lookup across both `alnsp:*` starter structures and any compatible expansion pack `.mcstructure` items; handles `world.afterEvents.itemUse`, `getBlockFromViewDirection({ maxDistance: 12 })`, N/E/S/W rotation, sneak particle preview, loot-free `alnsp:undo_tool` (with `playerLeave` cleanup), and Survival item consumption.
- `scripts/lib/`: Holds no `.js` files yet; all logic lives in `scripts/main.js`.

## IDs Used
- Structure & Item prefix: `aln_struct:` (`aln_struct:starter_hut`, `aln_struct:watchtower`)
- Undo item: `aln_struct:undo_tool`
- Memory undo structure prefix: `aln_undo:`

## Known Limits
- Undo snapshots are stored in memory (`StructureSaveMode.Memory`) and do not persist across world reloads.
- Very large structures exceeding Bedrock's `createFromWorld` bounds will still place, but without an undo snapshot.
