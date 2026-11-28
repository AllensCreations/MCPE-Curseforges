# Scripts Overview

- `scripts/main.ts`: entry. Registers the `/aln:light` command in `system.beforeEvents.startup`. Depends on `lib/light_command`.
- `scripts/lib/config.ts`: constants (command, enum name, refresh ticks, scan size, red/green threshold, marker cap, marker height, particle id prefix `aln:lho_`). No dependencies.
- `scripts/lib/light_command.ts`: exports `registerLightCommand`. Registers the `/aln:light on|off` custom command (no cheats needed) and keeps a per-player on/off set. While anyone is on, an interval rescans every 10 ticks around each enabled player. Depends on `config`, `light_scanner`.
- `scripts/lib/light_scanner.ts`: exports `scanLight`. Scans a 16 x 16 x 7 volume around the player, finds floor blocks with air above, reads the light level of the air block and spawns particle `aln:lho_<0-15>` flat, one pixel above the block. Depends on `config`.

Ids used: particles `aln:lho_0` to `aln:lho_15` (resource pack).

Known limits: markers are capped at 300 nearest floor blocks; each number lives 0.75 seconds and is respawned every 0.5 seconds while on; the switch resets when the world restarts; not tested in game.
