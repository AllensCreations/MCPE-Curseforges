# ALN:SideTrapdoors script notes

- `main.js`: registers the `aln:side_trapdoor` block component for all 13 side trapdoor blocks (oak, spruce, birch, jungle, acacia, dark oak, mangrove, cherry, pale oak, bamboo, poplar, crimson, warped). It toggles `aln:open` on player interaction, links a hinge-left and hinge-right pair placed side by side, follows redstone power through `aln:powered`, and picks `aln:hinge` after placement. It depends on `@minecraft/server`.
- `main.ts`: TypeScript source compiled to `main.js`.
- `lib/`: no helper modules yet.

Events used: `system.beforeEvents.startup` (component registration), `world.afterEvents.playerPlaceBlock` (hinge choice).

Known limits: hinge choice uses neighbors and sneaking, not the exact click position. Redstone hook falls back to no redstone support if the game rejects it. Not tested in game.
