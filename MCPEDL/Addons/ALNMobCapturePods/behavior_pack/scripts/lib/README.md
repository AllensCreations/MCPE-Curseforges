# ALN:MobCapturePods Script Architecture

This directory contains the modular TypeScript modules for **ALN:MobCapturePods** (`@minecraft/server` 2.11.0).

## File Overview

- `../main.ts` — Entry point. Registers `aln:throw_pod` and `aln:release_pod` custom item components in `system.beforeEvents.startup`, and initializes capture, release, and 3D drop pickup listeners inside `world.afterEvents.worldLoad`.
- `pod_tier_rules.ts` — Defines the three pod tiers (`normal`, `strong`, `end`), projectile-to-tier mapping (`getPodTierFromProjectileId`), mob categorization sets, uncapturable entity exclusions (players, projectiles, `aln:capture_pod_*_proj`, `aln:filled_pod_proj`, `aln:capture_pod_anim`, `aln:pod_drop_*`, `minecraft:ender_dragon`, `minecraft:wither`), tier compatibility checks (`canCaptureEntity`), and display name formatting.
- `pod_drop_pickup.ts` — Spawns bobbing 3D pickup entities (`aln:pod_drop_normal`, `aln:pod_drop_strong`, `aln:pod_drop_end`, `aln:pod_drop_filled`) on the floor with serialized item dynamic properties and transfers the exact `ItemStack` to players who walk within 1.5 blocks or interact with the entity.
- `capture_animation.ts` — Handles pod throws and projectile hits, runs the 7-10 second 3-5 shake sequence (or 2-shake Critical Capture below 25% HP) with balanced tier/HP capture rates (Normal 30%-65%, Strong 60%-90%, End 85%-99%), and spawns 3D `aln:pod_drop_*` entities on the floor.
- `pod_release.ts` — Queues thrown `aln:filled_pod` data, spawns the stored mob at impact with `animation.aln_mob_grow`, restores custom name and health, plays `aln.pod.release`, and drops a 3D empty pod of the matching tier on the floor outside Creative mode.

## Custom Components & Events

- Custom Item Components: `aln:throw_pod`, `aln:release_pod`
- Custom Items: `aln:capture_pod_normal`, `aln:capture_pod_strong`, `aln:capture_pod_end`, `aln:filled_pod`
- Dynamic Properties: `aln:pod_tier`, `aln:mob_type`, `aln:mob_health`, `aln:mob_max_health`, `aln:mob_name`
- Sound Events: `aln.pod.throw`, `aln.pod.capture`, `aln.pod.release`

## Known Limits

- Dynamic properties on `ItemStack` store mob type, current/max health, custom name, and pod tier; full entity NBT (such as villager trades or worn armor) is not serialized.
- Custom `.ogg` sound files must be generated locally via `sound_sources/make_sounds.py` (requiring `ffmpeg`) and require a Minecraft client restart to load.
