import { world, system, EntityDamageCause } from "@minecraft/server";

const CRIT_MULTIPLIER = 1.5;
const CRIT_PARTICLE = "minecraft:critical_hit_emitter";

function isVanillaCrit(player) {
  return (
    player.isFalling &&
    !player.isOnGround &&
    !player.isInWater &&
    !player.isClimbing
  );
}

world.beforeEvents.entityHurt.subscribe(
  (event) => {
    if (event.damage <= 0) return;
    const attacker = event.damageSource.damagingEntity;
    if (!attacker || attacker.typeId !== "minecraft:player") return;
    if (isVanillaCrit(attacker)) return;
    const target = event.hurtEntity;
    if (!target) return;
    let dimension;
    let location;
    try {
      dimension = target.dimension;
      location = target.getHeadLocation();
    } catch (error) {
      return;
    }
    event.damage = event.damage * CRIT_MULTIPLIER;
    system.run(() => {
      try {
        dimension.spawnParticle(CRIT_PARTICLE, location);
      } catch (error) {
        return;
      }
    });
  },
  { allowedDamageCauses: [EntityDamageCause.entityAttack] }
);
