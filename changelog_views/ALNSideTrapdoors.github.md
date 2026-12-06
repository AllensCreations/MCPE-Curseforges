# Changelog — ALN:SideTrapdoors

## [v10] - 2026-12-06 - Hinge Attaches to Blocks

### Fixed
- **Hinge placement**: The hinge of a side trapdoor now attaches to a block beside it instead of empty space. When only one side has a block, the hinge goes on that side. With a block on both sides or on neither, the half of the block face you click still decides. A neighboring side trapdoor still gives the opposite hinge for double doors.

<details>
<summary><b>9.0.x</b> (1 release)</summary>

### [v9] - 2026-12-06 - North and South Placement Facing

#### Fixed
- **North and south placement**: Side trapdoors placed facing north or south now sit on the same edge of the block as the east and west ones, with the hinge on the same side. Open panels and their hitboxes follow. East and west are unchanged.

</details>

<details>
<summary><b>8.0.x</b> (1 release)</summary>

### [v8] - 2026-12-06 - North and South Hinge Texture

#### Fixed
- **Hinge texture direction**: Side trapdoors that run east to west, closed when facing north or south and open when facing east or west, now show the hinge pieces on the correct end. Panels that run north to south are unchanged.

</details>

<details>
<summary><b>7.0.x</b> (1 release)</summary>

### [v7] - 2026-12-06 - Hinge Texture Direction

#### Fixed
- **Hinge texture**: The hinge pieces of the vanilla trapdoor texture now sit on the hinge edge of each side trapdoor, the edge that touches the neighboring block or the other panel of a double door, closed or open and for both hinge sides. Opening, hitboxes and redstone are unchanged.

</details>

<details>
<summary><b>6.0.x</b> (1 release)</summary>

### [v6] - 2026-12-06 - Door Placement Facing

#### Fixed
- **Placement facing**: The closed panel now sits on the opposite edge of the block from before, matching where a vanilla door sits. Hinge side, double doors and opening are unchanged.

</details>

<details>
<summary><b>5.0.x</b> (1 release)</summary>

### [v5] - 2026-12-06 - Door Placement and Trapdoor Textures

#### Improved & Balanced
- **Door-style hinge**: The hinge now follows where you click, left or right half of the block face, like a vanilla door. A neighboring side trapdoor still gives the opposite hinge for double doors. Sneaking no longer changes the hinge.
- **Trapdoor textures**: The 13 side trapdoors now use the vanilla trapdoor texture of their wood instead of the door textures.

</details>

<details>
<summary><b>4.0.x</b> (1 release)</summary>

### [v4] - 2026-12-06 - Side Trapdoor Group

#### Added
- **Side Trapdoors group**: The 13 side trapdoors now sit together in their own expandable group in the Construction tab. Vanilla trapdoors are not touched or moved.

#### Fixed
- **Side trapdoor loading**: Collision boxes now use the `origin`/`size` form, so the blocks no longer need the Upcoming Creator Features experiment and load with their crafting recipes.

</details>

<details>
<summary><b>3.0.x</b> (1 release)</summary>

### [v3] - 2026-12-06 - Side Trapdoor Component Fix

#### Fixed
- **Side trapdoor loading**: The `aln:side_trapdoor` script component is now listed directly in each block's `components`, the form block format 1.21.90 and newer expects, so the 13 side trapdoors and their crafting recipes can load again.

</details>

<details>
<summary><b>2.0.x</b> (1 release)</summary>

### [v2] - 2026-12-06 - Side Trapdoor Loading Fix

#### Fixed
- **Side trapdoor loading**: Corrected the collision-box definitions that prevented the custom blocks and their crafting recipes from loading.

</details>

<details>
<summary><b>1.0.x</b> (1 release)</summary>

### [1.0.0] - 2026-12-06 - First Release

#### Added
- **Side Trapdoors**: 13 wooden side trapdoors use the upper-half door textures of their wood and stand upright like doors.
- **Door Opening**: Right-click a side trapdoor to open or close it around its hinge, and pair two side by side as a double door.
- **Redstone and Crafting**: Redstone opens and closes them, and one vanilla wooden trapdoor crafts one side trapdoor of the same wood.

</details>
