# ALN:MobCapturePods Script Architecture

This directory contains the modular TypeScript modules for **ALN:MobCapturePods** (`@minecraft/server` 2.11.0).

## File Overview

- `../main.ts` — Entry point. Registers `aln:throw_pod` and `aln:release_pod` custom item components in `system.beforeEvents.startup`, and initializes capture and release listeners inside `world.afterEvents.worldLoad`.
- `pod_tier_rules.ts` — Defines the three pod tiers (`normal`, `strong`, `end`), projectile-to-tier mapping (`getPodTierFromProjectileId`), mob categorization sets, uncapturable entity exclusions (players, projectiles, `aln:capture_pod_*_proj`, `aln:filled_pod_proj`, `aln:capture_pod_anim`, `minecraft:ender_dragon`, `minecraft:wither`), tier compatibility checks (`canCaptureEntity`), and display name formatting.
- `capture_animation.ts` — Plays `aln.pod.throw` on `world.afterEvents.itemUse`, handles `world.afterEvents.projectileHitEntity` for custom projectile entities (`aln:capture_pod_*_proj`), spawns `aln:capture_pod_anim` above the target, plays `animation.aln_mob_shrink` while pulling the mob into the open pod, drops the pod to the ground for 3-5 shakes, rolls capture chance (tier + health), and drops either `aln:filled_pod` or the empty pod (with mob break-free) on the floor without auto-inserting into inventory.
- `pod_release.ts` — Queues thrown `aln:filled_pod` data on `world.afterEvents.itemUse`, attaches it to `aln:filled_pod_proj` on `world.afterEvents.entitySpawn`, and on `projectileHitBlock` / `projectileHitEntity` spawns the stored mob at the impact point with `animation.aln_mob_grow` (small-to-big) and an open-pod burst, restores custom name and health, plays `aln.pod.release`, and drops an empty pod of the matching tier on the floor outside Creative mode.

## Custom Components & Events

- Custom Item Components: `aln:throw_pod`, `aln:release_pod`
- Custom Items: `aln:capture_pod_normal`, `aln:capture_pod_strong`, `aln:capture_pod_end`, `aln:filled_pod`
- Dynamic Properties: `aln:pod_tier`, `aln:mob_type`, `aln:mob_health`, `aln:mob_max_health`, `aln:mob_name`
- Sound Events: `aln.pod.throw`, `aln.pod.capture`, `aln.pod.release`

## Known Limits

- Dynamic properties on `ItemStack` store mob type, current/max health, custom name, and pod tier; full entity NBT (such as villager trades or worn armor) is not serialized.
- Custom `.ogg` sound files must be generated locally via `sound_sources/make_sounds.py` (requiring `ffmpeg`) and require a Minecraft client restart to load.
