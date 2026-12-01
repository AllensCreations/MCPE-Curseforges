# Script library

- `main.ts`: entry point. Registers the two painted block components on startup and starts the paintbrush and block break events one tick later.
- `lib/itemCatalog.ts`: generated data. Every paintable vanilla block (item id mapped to a door texture index and a trapdoor texture index), the vanilla look of each door and trapdoor type, the painted block ids, and helpers. Imported by the other files.
- `lib/paintbrush.ts`: the paintbrush. While sneaking, a right-click on a door or trapdoor paints it with the block item in the hotbar slot to the right of the brush. Depends on `@minecraft/server`, `itemCatalog.ts`, `painted_block_handler.ts`.
- `lib/painted_block_handler.ts`: swaps vanilla doors and trapdoors for painted blocks (keeping direction, open state, hinge and the door type's own look on unpainted halves), repaints painted blocks, opens and closes them (not while sneaking with the brush), and drops the original vanilla item when a painted block breaks. The original item id is kept in world dynamic properties keyed by dimension and position.
- Custom ids used: item `aln:paintbrush`; blocks `aln:painted_door`, `aln:painted_door_1`, `aln:painted_door_2`, `aln:painted_trapdoor`, `aln:painted_trapdoor_1`, `aln:painted_trapdoor_2`; components `aln:painted_door_use`, `aln:painted_trapdoor_use`.
- Each painted block holds 256 textures in two 16-value states (`aln:a`, `aln:b`), so each block id covers 256 texture indexes and the next id covers the next 256.
- Script events used: block startup registration, interact-with-block (before), block broken (after).
- Known limits: explosions and pistons break a painted block without a drop. The unpainted half of a door keeps the look of its own door type.
- `lib/glass_paint.ts`: paints single faces of glass by swapping it for the painted glass block (one paint texture per block, any mix of its six faces), removes a face when the paint is Glass, and drops glass when a player breaks it. Faces between painted glass blocks and against solid blocks are hidden by `block_culling/painted_glass.json`. Imported by `paintbrush.ts` and `main.ts`. Custom id: `aln:painted_glass`.
