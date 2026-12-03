# ALN:StructurePlacer — Instant Structure Items with Auto Rotation and Undo

**By ALNStudios**

[![Minecraft Bedrock](https://img.shields.io/badge/Minecraft%20Bedrock-Stable%20Release-brightgreen?style=flat-square&logo=minecraft)](https://github.com/AllensCreations/MCPE-Curseforges)
[![Format](https://img.shields.io/badge/Format-.MCPACK%20%7C%20.MCADDON%20%7C%20.MCWORLD-blue?style=flat-square)](https://github.com/AllensCreations/MCPE-Curseforges)

**Place `.mcstructure` builds in one click using custom inventory items that automatically rotate to face North, East, South, or West.**

> Sneak while using a structure item to preview its exact bounding box with particles before placing, or use the Undo tool to restore the last placement.

## Overview

**Do you want to add community `.mcstructure` builds to your world in seconds—without wrestling with Structure Block coordinates?**

ALN:StructurePlacer turns `.mcstructure` files into placeable inventory items. Hold any structure item and use it on a block to place the build immediately, oriented to the cardinal direction you are facing. It ships with ready-to-place starter structures (`Starter Hut` and `Watchtower`) plus an `Undo Last Structure` tool that restores up to 5 recent placements per player.

If you want to upload community `.mcstructure` files (or your own exports) and turn them into a custom `.mcaddon`, use the **MC Structure Placer Builder**: [https://mc-structure-placer-builder.vercel.app/](https://mc-structure-placer-builder.vercel.app/)

## Key Features

### Automatic N/E/S/W Rotation
- **What Happens**: Each placed structure rotates to match your cardinal facing direction (North, East, South, or West).
- **How It Works**: Look in the direction you want the structure to face and use the structure item on a block face.
- **Good To Know**: The actionbar shows the cardinal direction and structure name after placement.

### Sneak Bounding-Box Preview
- **What Happens**: Sneaking while using a structure item draws a particle outline around the exact rotated footprint instead of placing blocks.
- **How It Works**: Hold Sneak and use the structure item on a block to inspect the `X x Y x Z` size and facing.
- **Good To Know**: No items are consumed when previewing.

### Built-in Undo Tool
- **What Happens**: Using the `Undo Last Structure` item restores the terrain and blocks from before your last placement.
- **How It Works**: Before placing a structure, the add-on saves an in-memory snapshot of the target area (up to 5 placements per player).
- **Good To Know**: Undo snapshots are kept in memory for the current session.

## How to Use

1. Enable both the Behavior Pack and Resource Pack in your world settings.
2. Take a structure item (`Starter Hut` or `Watchtower`) and the `Undo Last Structure` tool from the Creative inventory.
3. Aim at a block within 12 blocks: Sneak + Use to preview the bounding box, or Use normally to place the structure facing your direction.
4. In Survival or Adventure mode, placing a structure consumes 1 item; in Creative mode, items are not consumed.
5. Want to upload community `.mcstructure` files or your own Structure Block exports? Use [https://mc-structure-placer-builder.vercel.app/](https://mc-structure-placer-builder.vercel.app/) to package them into a ready-to-download `.mcaddon`.

## Compatibility

- Minecraft Bedrock Edition: 1.26.60
- Experimental features: No experiment requirement detected in the inspected files.
- Achievements: Yes, achievement-friendly. (no cheats or experimental toggles required).
- Verification: Source created, not tested in game.
- Disclaimer: Always back up your world before placing large structures. Structure placement overwrites blocks in the target footprint; undo snapshots are stored in memory only for the current session.

## Creator and Permissions

- Creator: ALNStudios
- Profiles: [CurseForge Profile](https://www.curseforge.com/members/allenscreations/projects) · [MCPEDL Profile](https://mcpedl.com/user/alnstudios/)

<a href="https://www.curseforge.com/members/allenscreations/projects"><img src="https://raw.githubusercontent.com/AllensCreations/MCPE-Curseforges/main/assets/Images/curseforge.jpg" alt="CurseForge" width="45%"></a> <a href="https://mcpedl.com/user/alnstudios/"><img src="https://raw.githubusercontent.com/AllensCreations/MCPE-Curseforges/main/assets/Images/MCPEDL.jpg" alt="MCPEDL" width="45%"></a>

## Guidelines and Attribution

- Creator: ALNStudios
- Rights & Reservation: All rights reserved for ALNStudios.
- Content Creators: Content creators are permitted to feature this creation in videos and streams with credit to ALNStudios.
- Redistribution: Do not re-upload this pack or provide direct monetized download bypasses. Link directly to the official repository page.
- Disclaimer: This is an unofficial community creation. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.

---

© All rights reserved for ALNStudios.

---

## Search & Discovery Keywords

Minecraft Bedrock add-on, ALN:StructurePlacer Bedrock mod, mcstructure placer, instant structure builder, structure rotation, undo structure, Minecraft PE building, MCPEDL add-on, CurseForge Bedrock, ALNStudios.

