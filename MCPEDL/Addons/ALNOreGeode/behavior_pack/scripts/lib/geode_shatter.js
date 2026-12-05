import { ItemStack, world } from "@minecraft/server";
import { SHARD_PARTICLE_ID, SMASH_SOUND_ID } from "./config.js";
import { geodeById } from "./geodes.js";
import { rollLoot } from "./loot_table.js";
function geodeOf(projectile) {
    try {
        return geodeById(projectile.typeId);
    }
    catch {
        return undefined;
    }
}
function spawnLoot(dimension, location, geode) {
    for (const drop of rollLoot(geode.loot)) {
        try {
            const offset = {
                x: location.x + (Math.random() - 0.5) * 0.6,
                y: location.y + 0.2,
                z: location.z + (Math.random() - 0.5) * 0.6,
            };
            dimension.spawnItem(new ItemStack(drop.id, drop.count), offset);
        }
        catch {
            continue;
        }
    }
}
function attempt(action) {
    try {
        action();
    }
    catch {
        return;
    }
}
function shatterAt(dimension, location, geode) {
    attempt(() => dimension.playSound(SMASH_SOUND_ID, location));
    attempt(() => dimension.spawnParticle(SHARD_PARTICLE_ID, location));
    spawnLoot(dimension, location, geode);
}
function onHitBlock(event) {
    const geode = geodeOf(event.projectile);
    if (!geode) {
        return;
    }
    shatterAt(event.dimension, event.location, geode);
}
function onHitEntity(event) {
    const geode = geodeOf(event.projectile);
    if (!geode) {
        return;
    }
    shatterAt(event.dimension, event.location, geode);
}
export function registerGeodeShatter() {
    world.afterEvents.projectileHitBlock.subscribe(onHitBlock);
    world.afterEvents.projectileHitEntity.subscribe(onHitEntity);
}
