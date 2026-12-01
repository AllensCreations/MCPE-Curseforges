# Script library

- `main.ts`: entry point. Registers the two painted block components on startup and starts the paintbrush and block break events one tick later.
- `lib/itemCatalog.ts`: generated data. The paintable vanilla blocks (item id, display name, icon, door and trapdoor texture index), the painted block ids, and helpers for door and trapdoor id checks. Imported by the other files.
- `lib/paintbrush.ts`: the paintbrush. A right-click on a paintable block stores that block as the brush color (item dynamic property and lore). A sneak and right-click on a door or trapdoor paints it. Depends on `@minecraft/server`, `itemCatalog.ts`, `painted_block_handler.ts`.
- `lib/painted_block_handler.ts`: swaps vanilla doors and trapdoors for painted blocks (keeping direction, open state and hinge), repaints painted blocks, opens and closes them, and drops the original vanilla item when a painted block breaks. The original item id is kept in world dynamic properties keyed by dimension and position. Exports `paintDoor`, `paintTrapdoor`, `isPaintableDoorBlock`, `isPaintableTrapdoorBlock`, `registerPaintedBlocks`, `initPaintedBlockEvents`.
- Custom ids used: item `aln:paintbrush`; blocks `aln:painted_door`, `aln:painted_door_1`, `aln:painted_trapdoor`, `aln:painted_trapdoor_1`; components `aln:painted_door_use`, `aln:painted_trapdoor_use`.
- Each painted block holds 256 textures in two 16-value states (`aln:a`, `aln:b`), so one block id covers texture indexes 0 to 255 and the next covers 256 and up.
- Script events used: block startup registration, interact-with-block (before), block broken (after).
- Known limits: only full vanilla cube blocks are listed; explosions and pistons break a painted block without a drop.
