# Changelog — ALN:CamouflageDoors

## [v18] - 2026-12-03 - Safer Door Painting

### Fixed
- **Door painting**: If painting a door fails partway, the door now goes back to how it was instead of being left half painted.
- **Missing paint sets**: If a door or trapdoor paint set does not load, the Paintbrush now says which one is missing instead of a general paint error.
- **Broken powered doors**: Breaking a powered painted door or trapdoor now clears its saved redstone state, so a door placed there later starts clean.

<details>
<summary><b>17.0.x</b> (1 release)</summary>

### [v17] - 2026-12-02 - Door Directions And Iron Doors

#### Fixed
- **East and West doors**: Painting a door facing East or West now keeps it on the right side and swings open the same way as the door before it was painted.
- **North and South trapdoors**: Painting a trapdoor facing North or South no longer flips it to the opposite side.
- **Iron doors and iron trapdoors**: Painted iron doors and iron trapdoors now only open with redstone power, just like regular iron doors and trapdoors.
- **Breaking and Creative mode**: Painted doors, trapdoors, and glass no longer drop items in Creative mode, and breaking the block underneath a painted door breaks the door too.

</details>

<details>
<summary><b>16.0.x</b> (1 release)</summary>

### [v16] - 2026-12-02 - Brush And Grass

#### Improved & Balanced
- **Paintbrush icon**: The Paintbrush icon is redrawn as a diagonal brush with a wooden handle, a metal band with rivets and a paint-dipped tip.

#### Fixed
- **Brush messages**: Sneak-clicking a block the brush cannot paint no longer causes script errors. The message shows on the action bar again.
- **Grass Block paint**: Paint made with Grass Block now uses the same green textures the game shows for the Grass Block in your inventory. Blocks already painted with it update by themselves.

</details>

<details>
<summary><b>15.0.x</b> (1 release)</summary>

### [v15] - 2026-12-02 - Doors Load

#### Fixed
- **Doors and trapdoors**: Painted doors and trapdoors load again, so the Paintbrush can paint them. Their collision shape used the old format.
- **Redstone**: Painted doors and trapdoors now load with the redstone component, so they can follow redstone power.

</details>

<details>
<summary><b>14.0.x</b> (1 release)</summary>

### [v14] - 2026-12-02 - Brush Checks

#### Improved & Balanced
- **Brush messages**: The brush now shows a message when a block is not paintable, when painted blocks did not load, or when painting fails.

#### Fixed
- **Redstone start**: If the redstone hook is not available, doors and trapdoors still register and can be painted.

</details>

<details>
<summary><b>13.0.x</b> (1 release)</summary>

### [v13] - 2026-12-02 - Full Blocks

#### Added
- **Grass Block**: Grass Block can now be used as paint.
- **Supported list**: All paint blocks are now listed in one file.

#### Improved & Balanced
- **Full blocks only**: Slabs, stairs, fences, plants, buttons and other partial blocks can no longer be used as paint. Doors already painted with them keep their look.

#### Fixed
- **Paintbrush**: The Paintbrush works again. The redstone update needed a newer pack format, so doors and trapdoors did not load. The pack now needs Minecraft 1.26.60 or newer.
- **Paint name**: The brush message now shows the right block name.

</details>

<details>
<summary><b>12.0.x</b> (1 release)</summary>

### [v12] - 2026-12-02 - Redstone

#### Added
- **Redstone**: Painted doors and trapdoors open and close with redstone power.

#### Fixed
- **Painted glass vanishing**: Painted glass shows again. Replace glass painted in v10 and v11.

</details>

<details>
<summary><b>11.0.x</b> (1 release)</summary>

### [v11] - 2026-12-01 - Safe Blocks

#### Added
- **Explosion drops**: Painted doors, trapdoors and glass now drop their item when blown up.

#### Improved & Balanced
- **Pack text**: The pack description no longer mentions the Door Painter.

#### Fixed
- **Pistons**: Pistons can no longer move or destroy painted blocks.

</details>

<details>
<summary><b>10.0.x</b> (1 release)</summary>

### [v10] - 2026-12-01 - Clean Glass

#### Added
- **Clear a side**: Paint a Glass side with Glass to remove its paint.

#### Improved & Balanced
- **One painted glass block**: Glass painted with different blocks now joins together. Replace glass painted before this update.

#### Fixed
- **Inner frames**: Faces between painted glass blocks and against solid blocks are hidden.
- **Doors and trapdoors**: The back side no longer shows through see-through paint.

</details>

<details>
<summary><b>9.0.x</b> (1 release)</summary>

### [v9] - 2026-12-01 - One-Way Glass

#### Added
- **One-way glass**: Paint any side of a Glass block, one side or several.

#### Improved & Balanced
- **Brush message**: The failure message now says block instead of door.

#### Fixed
- **Door position**: A painted door now stays on the same side of its space instead of turning. Replace doors painted before this update.

</details>

<details>
<summary><b>8.0.x</b> (1 release)</summary>

### [v8] - 2026-12-01 - Hotbar Paint

#### Added
- **Any block**: Over 1,000 vanilla blocks can now be used as paint, including slabs, stairs, glass and more.

#### Improved & Balanced
- **Hotbar paint**: The brush now paints with the block in the hotbar slot to the right of it. You no longer click a block to copy it.

#### Fixed
- **Door type**: The half you don't paint now keeps the look of its own door type instead of turning into an oak door.
- **Sneak and click**: Sneaking with the brush no longer opens or closes the door.
- **Brush name**: The Paintbrush now shows its proper name.

</details>

<details>
<summary><b>7.0.x</b> (1 release)</summary>

### [v7] - 2026-12-01 - Paintbrush

#### Added
- **Paintbrush**: Right-click a block to copy it as the paint color, then sneak and right-click a door or trapdoor to paint it.
- **Vanilla drops**: Breaking a painted door or trapdoor drops the original vanilla item.

#### Improved & Balanced
- **Door Painter replaced**: The Door Painter block and its screen are gone. Use the Paintbrush instead.
- **Painted doors**: Painted doors keep the direction, open state and hinge side of the door they replace.

</details>

<details>
<summary><b>6.0.x</b> (1 release)</summary>

### [v6] - 2026-11-29 - Workstation Screen

#### Added
- **Anvil-style look**: The Door Painter screen now looks like the vanilla Anvil screen, with a title bar, a summary bar, framed slots with a gold highlight on the selected slot, and plus and arrow signs between the slots.

#### Improved & Balanced
- **Screen stays open**: The screen stays open after each tap until you close it.
- **Anvil sound**: Taking the painted item plays the anvil sound.

#### Fixed
- **Chat messages**: Removed the last chat messages from the Door Painter.

</details>

<details>
<summary><b>5.0.x</b> (1 release)</summary>

### [v5] - 2026-11-28 - Everything Paintable

#### Added
- **Inventory in the Anvil screen**: The Door Painter screen now shows your own inventory under the slot row. Tap a slot, then tap an item to fill it.
- **Painted Trapdoor**: Trapdoors can be painted with one block and show that block's top view.
- **Every full block**: Any full vanilla block can now be painted onto a door or trapdoor.

#### Improved & Balanced
- **Door textures**: Painted doors use the side view of the chosen block.

#### Fixed
- **Chat messages**: Removed the debug messages that appeared in chat.

</details>

<details>
<summary><b>4.0.x</b> (1 release)</summary>

### [v4] - 2026-11-28 - Anvil Screen

#### Added
- **Anvil-style screen**: The Door Painter now opens a custom screen with Door, Bottom Block, Top Block and Result slots, each showing an item icon.

#### Improved & Balanced
- **Item picker**: Choosing an item shows a scrolling list with icons, and Empty slot clears a slot.

</details>

<details>
<summary><b>3.0.x</b> (1 release)</summary>

### [v3] - 2026-11-28 - Painted Door Fix

#### Fixed
- **Painted Door item**: Taking the result in the Door Painter no longer fails, and the painted door keeps its bottom and top blocks.

</details>

<details>
<summary><b>2.0.x</b> (1 release)</summary>

### [v2] - 2026-11-28 - Right-Click Fix

#### Added
- **Chat diagnostics**: The add-on posts a start-up check result when you join and a chat message for each Door Painter and Painted Door step, so a failing step shows up in chat.

#### Fixed
- **Door Painter menu**: Right-clicking the Door Painter now opens the paint menu.
- **Painted Door**: Right-clicking a placed Painted Door now opens and closes it.
- **Silent failures**: Menu, placing and opening errors now report the failing step instead of doing nothing.

</details>

<details>
<summary><b>1.0.x</b> (1 release)</summary>

### [1.0.0] - 2026-11-27 - Door Painter

#### Added
- **Door Painter**: A craftable workstation with a custom 3D model that opens the paint menu on a normal right-click.
- **Anvil-Style Paint Menu**: Combine a door with a bottom block and a top block to get a Painted Door.
- **Painted Door**: A two-block-tall door that shows the chosen block textures on each half and opens and closes with a right-click.

</details>
