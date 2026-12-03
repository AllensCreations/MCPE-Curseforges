# Confetti Creeper Scripts

This Behavior Pack converts Creeper explosions into harmless confetti particle bursts and firework sounds.

## Files

- `behavior_pack/scripts/main.js` (compiled from `main.ts`): Subscribes to `world.beforeEvents.explosion`, cancels explosions sourced from `minecraft:creeper`, removes the Creeper on the next tick via `system.run`, spawns 18 colorful particles (`minecraft:totem_particle`, `minecraft:note_particle`, `minecraft:heart_particle`, `minecraft:colored_flame_particle`), and plays `firework.blast` and `firework.twinkle`. Depends only on `@minecraft/server`.
- `behavior_pack/scripts/lib/`: Holds no `.js` files yet.

## Script Events & Custom IDs

- Custom script events: None.
- Custom item or entity IDs: None (targets vanilla `minecraft:creeper`).

## Known Limits

- Canceling Creeper explosions prevents block damage, player/entity damage, and Charged Creeper mob head drops.
- Non-Creeper explosions (such as TNT or beds) are unaffected.
