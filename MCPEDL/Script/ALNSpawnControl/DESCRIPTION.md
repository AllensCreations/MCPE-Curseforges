# ALN:SpawnControl — Custom Mob Spawn Whitelist & Toggle UI

**By ALNStudios**

[![Minecraft Bedrock](https://img.shields.io/badge/Minecraft%20Bedrock-Stable%20Release-brightgreen?style=flat-square&logo=minecraft)](https://github.com/AllensCreations/MCPE-Curseforges)
[![Format](https://img.shields.io/badge/Format-.MCPACK%20%7C%20.MCADDON%20%7C%20.MCWORLD-blue?style=flat-square)](https://github.com/AllensCreations/MCPE-Curseforges)

**Control spawns for 58 creatures with switches, presets, filters and a spawn multiplier of up to x6, all from a Spawn Control book.**

> ALN:SpawnControl adds an interactive in-game control panel to configure individual mob spawning rules across 4 categorized rosters. It suits world builders, realm administrators, and survival players wanting a fine-tuned environment without custom entities.

## Overview

Rename a vanilla Book to "Spawn Control" on an Anvil and use it to open the control panel. From the dashboard, players can inspect active mob counts, configure 4 categorized mob rosters with individual toggles, apply one-tap presets, see how many disabled mobs are currently loaded, configure global filter modes, boost how many enabled mobs appear, or open the separate purge menu to remove existing disabled mobs. All preferences are saved persistently to world storage.

## Key Features

### Categorized Mob Rosters
- **What Happens**: Individual toggle switches govern 58 standard mobs organized across 4 distinct groups: Overworld Hostiles, Passive & Neutral Mobs, Nether & End Mobs, and Bosses & Rare Mobs.
- **How It Works**: Open any category to adjust individual toggles, such as turning off Creeper or Phantom while keeping Zombie and Skeleton active. Close a menu to leave it and use the book again to reopen the dashboard.
- **Good To Know**: All mobs are enabled by default. Mobs that are toggled off are removed immediately when spawning occurs. Each group menu also has a Group Action choice to enable or disable every mob in that group at once.

### Custom Mob Spawner & Farm Control
- **What Happens**: Fine-tune mob farms and monster spawners by permitting only chosen mob types to spawn while blocking all unwanted background spawns.
- **Good for Chosen Mob Spawner**: Perfect for mob spawner chambers and specialized drop farms (such as Skeleton, Blaze, Witch, or Creeper farms). Disabling other competing mob spawns maximizes spawner efficiency, frees up mob caps, and prevents unwanted entities from crowding your spawn areas.
- **How It Works**: Disable unneeded hostiles to maximize spawn rates for chosen creatures, or block specific mob types around complex farms without breaking the target mob grinder.

### Quick Presets
- **What Happens**: One-tap buttons allow bulk configuration: Enable All Mobs, Disable All Hostiles, Disable All Passive Mobs, or Disable Everything for an empty mob world.
- **How It Works**: Selecting "Disable All Hostiles" immediately switches off all Overworld monsters, Nether threats, and bosses simultaneously.

### Global Filter Rules
- **What Happens**: Global settings let you choose whether spawn restrictions apply only to natural world-gen spawns or also block Spawn Eggs and summon commands.
- **How It Works**: Leaving natural spawn mode active allows administrators to test mobs using Spawn Eggs while preventing wild spawns.

### Spawn Boost
- **What Happens**: Every time an enabled mob spawns, extra copies of it appear at the same spot. The default multiplier is x2 and can be set from x1 to x6 in steps of 0.5.
- **How It Works**: Open Spawn Boost from the dashboard, switch it on and set a default multiplier. Open a mob group to give single mobs their own multiplier, for example x4 for Zombie and x1 for Creeper. Mobs that are switched off stay blocked and are not boosted.
- **Good To Know**: Spawn Boost is off by default. No copies are added while 16 or more of the same mob are within 32 blocks; the limit can be set from 4 to 40. Bosses, Villager, Iron Golem, Snow Golem, Allay, Bee, Pillager, Vindicator, Evoker, Ravager, Shulker, Creaking, Slime and Magma Cube are never boosted. It has not been tested with Spawn Eggs or summon commands.

### Entity Purge
- **What Happens**: A dedicated Purge Disabled Mobs menu scans loaded chunks and removes mobs whose toggles are currently disabled.
- **How It Works**: Pick a dimension and a mob group, then choose whether tamed mobs, name-tagged mobs, leashed mobs, mobs with riders, and mobs carrying chests are included. A second screen lists each disabled mob type that is loaded with its count so you can purge only the types you pick.
- **Confirmation and Summary**: Before anything is removed, a confirmation screen shows how many mobs will be removed and how many are kept safe. After the purge, a summary screen lists what was removed.
- **Good To Know**: Tamed, name-tagged, leashed, ridden and chested mobs are kept by default, and your last purge choices are remembered.

### Admin Tag Lock
- **What Happens**: An optional permission lock restricts opening the control panel to players carrying the administrator tag.
- **How It Works**: When Admin Tag Lock is turned on, a player must carry the tag to open the book; the first player to open the book automatically receives the tag if none exists.

## How to Use

1. Import the .mcpack file and activate ALN:SpawnControl in your world's Behavior Packs.
2. Place a Book (not a Book and Quill) in an Anvil and rename it to "Spawn Control".
3. Hold the renamed book and use it to open the ALN:SpawnControl control panel.

## Common Questions

- **Do I need experimental toggles?**: No experimental toggles or cheats are required for normal menu usage.
- **Does it stop mob spawners?**: When set to block natural spawns or all sources, spawner-generated entities of disabled mob types are intercepted upon spawning.
- **Will turning off a mob remove existing ones?**: New spawns are blocked immediately; use the Purge Disabled Mobs menu to clear existing mobs. Tamed and name-tagged mobs are kept unless you include them.

## Compatibility

- Minecraft Bedrock Edition: 1.26.60
- Experimental features: No experiment requirement detected in the inspected files.
- Achievements: Yes, achievement-friendly.
- Verification: Source created, not tested in game.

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

Minecraft Bedrock add-on, ALN:SpawnControl Bedrock mod, mob spawn whitelist, custom mob toggle, spawn rate boost, mob spawn multiplier, spawn control book, Minecraft PE survival, MCPEDL add-on, CurseForge Bedrock, ALNStudios.

