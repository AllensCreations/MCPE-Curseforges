# ALN:SideTrapdoors script notes

- `main.js`: registers the `aln:side_trapdoor` block component for all 13 side trapdoor blocks (oak, spruce, birch, jungle, acacia, dark oak, mangrove, cherry, pale oak, bamboo, poplar, crimson, warped). It toggles `aln:open` on player interaction, links a hinge-left and hinge-right pair placed side by side, follows redstone power through `aln:powered`, and picks `aln:hinge` after placement. It depends on `@minecraft/server`.
- `main.ts`: TypeScript source compiled to `main.js`.
- `lib/`: no helper modules yet.

Events used: `system.beforeEvents.startup` (component registration), `world.beforeEvents.playerInteractWithBlock` (click position), `world.afterEvents.playerPlaceBlock` (hinge choice).

Known limits: hinge choice follows the vanilla door rule: a neighbor panel decides first, otherwise the clicked half of the block face; the click position is read from the interaction before placement. Solid neighbor blocks are not checked. Redstone hook falls back to no redstone support if the game rejects it. Not tested in game.
