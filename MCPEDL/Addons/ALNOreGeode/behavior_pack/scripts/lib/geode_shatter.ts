import { ItemStack, world } from "@minecraft/server";
import type { Dimension, Entity, ProjectileHitBlockAfterEvent, ProjectileHitEntityAfterEvent, Vector3 } from "@minecraft/server";
import { GEODE_ITEM_ID, SHARD_PARTICLE_ID, SMASH_SOUND_ID } from "./config.js";
import { rollLoot } from "./loot_table.js";

function isGeode(projectile: Entity): boolean {
  try {
    return projectile.typeId === GEODE_ITEM_ID;
  } catch {
    return false;
  }
}

function spawnLoot(dimension: Dimension, location: Vector3): void {
  for (const drop of rollLoot()) {
    try {
      const offset = {
        x: location.x + (Math.random() - 0.5) * 0.6,
        y: location.y + 0.2,
        z: location.z + (Math.random() - 0.5) * 0.6,
      };
      dimension.spawnItem(new ItemStack(drop.id, drop.count), offset);
    } catch {
      continue;
    }
  }
}

function attempt(action: () => void): void {
  try {
    action();
  } catch {
    return;
  }
}

function shatterAt(dimension: Dimension, location: Vector3): void {
  attempt(() => dimension.playSound(SMASH_SOUND_ID, location));
  attempt(() => dimension.spawnParticle(SHARD_PARTICLE_ID, location));
  spawnLoot(dimension, location);
}

function onHitBlock(event: ProjectileHitBlockAfterEvent): void {
  if (!isGeode(event.projectile)) {
    return;
  }
  shatterAt(event.dimension, event.location);
}

function onHitEntity(event: ProjectileHitEntityAfterEvent): void {
  if (!isGeode(event.projectile)) {
    return;
  }
  shatterAt(event.dimension, event.location);
}

export function registerGeodeShatter(): void {
  world.afterEvents.projectileHitBlock.subscribe(onHitBlock);
  world.afterEvents.projectileHitEntity.subscribe(onHitEntity);
}
