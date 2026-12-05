import { ItemStack, world } from "@minecraft/server";
import type { Dimension, Entity, ProjectileHitBlockAfterEvent, ProjectileHitEntityAfterEvent, Vector3 } from "@minecraft/server";
import { SHARD_PARTICLE_ID, SMASH_SOUND_ID } from "./config.js";
import { geodeById } from "./geodes.js";
import type { GeodeDef } from "./geodes.js";
import { rollLoot } from "./loot_table.js";

function geodeOf(projectile: Entity): GeodeDef | undefined {
  try {
    return geodeById(projectile.typeId);
  } catch {
    return undefined;
  }
}

function spawnLoot(dimension: Dimension, location: Vector3, geode: GeodeDef): void {
  for (const drop of rollLoot(geode.loot)) {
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

function shatterAt(dimension: Dimension, location: Vector3, geode: GeodeDef): void {
  attempt(() => dimension.playSound(SMASH_SOUND_ID, location));
  attempt(() => dimension.spawnParticle(SHARD_PARTICLE_ID, location));
  spawnLoot(dimension, location, geode);
}

function onHitBlock(event: ProjectileHitBlockAfterEvent): void {
  const geode = geodeOf(event.projectile);
  if (!geode) {
    return;
  }
  shatterAt(event.dimension, event.location, geode);
}

function onHitEntity(event: ProjectileHitEntityAfterEvent): void {
  const geode = geodeOf(event.projectile);
  if (!geode) {
    return;
  }
  shatterAt(event.dimension, event.location, geode);
}

export function registerGeodeShatter(): void {
  world.afterEvents.projectileHitBlock.subscribe(onHitBlock);
  world.afterEvents.projectileHitEntity.subscribe(onHitEntity);
}
