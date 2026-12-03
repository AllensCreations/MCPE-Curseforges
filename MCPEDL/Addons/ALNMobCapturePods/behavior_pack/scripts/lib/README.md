# ALN:MobCapturePods Script Architecture

This directory contains the modular TypeScript modules for **ALN:MobCapturePods** (`@minecraft/server` 2.11.0).

## File Overview

- `../main.ts` — Entry point. Registers the `aln:throw_pod` and `aln:release_pod` custom item components in `system.beforeEvents.startup`, and initializes projectile capture listeners inside `world.afterEvents.worldLoad`.
- `pod_tier_rules.ts` — Defines the three pod tiers (`normal`, `strong`, `end`), projectile-to-tier mapping (`getPodTierFromProjectileId`), mob categorization sets, uncapturable entity exclusions (players, projectiles, `minecraft:ender_dragon`, `minecraft:wither`), tier compatibility checks (`canCaptureEntity`), and display name formatting.
- `capture_animation.ts` — Plays `aln.pod.throw` on `world.afterEvents.itemUse`, handles `world.afterEvents.projectileHitEntity` for custom projectile entities (`aln:capture_pod_*_proj`), spawns the hovering `aln:capture_pod_anim` 3D pod above the target, pulls the mob upward with a converging spiral particle beam, removes the mob, plays `aln.pod.capture`, creates `aln:filled_pod` with dynamic properties, and returns missed pods on `world.afterEvents.projectileHitBlock`.
- `pod_release.ts` — Handles `aln:release_pod` item use on `aln:filled_pod`, computes the player's crosshair spawn position (`getBlockFromViewDirection` with face offset or head/view fallback), spawns the stored mob, restores custom name and health, plays `aln.pod.release`, and returns an empty pod of the matching tier outside Creative mode.

## Custom Components & Events

- Custom Item Components: `aln:throw_pod`, `aln:release_pod`
- Custom Items: `aln:capture_pod_normal`, `aln:capture_pod_strong`, `aln:capture_pod_end`, `aln:filled_pod`
- Dynamic Properties: `aln:pod_tier`, `aln:mob_type`, `aln:mob_health`, `aln:mob_max_health`, `aln:mob_name`
- Sound Events: `aln.pod.throw`, `aln.pod.capture`, `aln.pod.release`

## Known Limits

- Dynamic properties on `ItemStack` store mob type, current/max health, custom name, and pod tier; full entity NBT (such as villager trades or worn armor) is not serialized.
- Custom `.ogg` sound files must be generated locally via `sound_sources/make_sounds.py` (requiring `ffmpeg`) and require a Minecraft client restart to load.
