import { EntityComponentTypes, ItemStack, Player, system, world, } from "@minecraft/server";
import { canCaptureEntity, formatEntityDisplayName, getPodItemIdFromTier, getPodTierFromItemId, getPodTierFromProjectileId, } from "./pod_tier_rules.js";
const POD_TIER_PROP = "aln:pod_tier";
const MOB_TYPE_PROP = "aln:mob_type";
const MOB_HEALTH_PROP = "aln:mob_health";
const MOB_MAX_HEALTH_PROP = "aln:mob_max_health";
const MOB_NAME_PROP = "aln:mob_name";
const capturingEntities = new Set();
export function recordPodThrow(player, _tier) {
    try {
        player.playSound("aln.pod.throw");
    }
    catch {
    }
}
function giveOrDropItem(player, dimension, location, stack) {
    if (player && player.isValid) {
        const inv = player.getComponent(EntityComponentTypes.Inventory);
        const container = inv?.container;
        if (container) {
            const leftover = container.addItem(stack);
            if (!leftover) {
                return;
            }
            dimension.spawnItem(leftover, location);
            return;
        }
    }
    dimension.spawnItem(stack, location);
}
function buildFilledPodItem(target, tier) {
    const filled = new ItemStack("aln:filled_pod", 1);
    const healthComp = target.getComponent(EntityComponentTypes.Health);
    const currentHealth = healthComp ? Math.max(1, Math.round(healthComp.currentValue)) : 20;
    const maxHealth = healthComp ? Math.max(1, Math.round(healthComp.effectiveMax)) : 20;
    const customName = target.nameTag && target.nameTag.trim().length > 0 ? target.nameTag.trim() : "";
    const displayMob = customName.length > 0 ? customName : formatEntityDisplayName(target.typeId);
    filled.setDynamicProperty(MOB_TYPE_PROP, target.typeId);
    filled.setDynamicProperty(MOB_HEALTH_PROP, currentHealth);
    filled.setDynamicProperty(MOB_MAX_HEALTH_PROP, maxHealth);
    filled.setDynamicProperty(MOB_NAME_PROP, customName);
    filled.setDynamicProperty(POD_TIER_PROP, tier);
    filled.nameTag = `§aFilled Pod: §f${displayMob}`;
    filled.setLore([
        `§7Mob: §f${displayMob}`,
        `§7Health: §c${currentHealth}§7/§c${maxHealth}`,
        `§7Pod Tier: §b${tier.toUpperCase()}`,
    ]);
    return filled;
}
function runPokemonCaptureSequence(target, dim, sourcePlayer, tier, filledPod) {
    const startLoc = { ...target.location };
    const podLoc = {
        x: startLoc.x,
        y: startLoc.y + 1.75,
        z: startLoc.z,
    };
    let animPod;
    try {
        animPod = dim.spawnEntity("aln:capture_pod_anim", podLoc);
    }
    catch {
    }
    try {
        target.playAnimation("animation.aln_mob_shrink", {
            stopExpression: "!q.is_alive",
        });
    }
    catch {
    }
    const totalSteps = 8;
    for (let step = 0; step < totalSteps; step++) {
        system.runTimeout(() => {
            const progress = (step + 1) / totalSteps;
            if (target.isValid) {
                try {
                    target.clearVelocity();
                    target.teleport({
                        x: podLoc.x,
                        y: startLoc.y + (podLoc.y - 0.35 - startLoc.y) * progress,
                        z: podLoc.z,
                    });
                }
                catch {
                }
            }
            const radius = Math.max(0.12, 0.85 * (1.0 - progress));
            const beamY = startLoc.y + 0.3 + progress * 1.35;
            const points = 6;
            for (let i = 0; i < points; i++) {
                const angle = (Math.PI * 2 * i) / points + step * 0.8;
                const px = podLoc.x + Math.cos(angle) * radius;
                const pz = podLoc.z + Math.sin(angle) * radius;
                try {
                    dim.spawnParticle("minecraft:villager_happy", { x: px, y: beamY, z: pz });
                    if (i % 2 === 0) {
                        dim.spawnParticle("minecraft:endrod", { x: px, y: beamY + 0.1, z: pz });
                    }
                }
                catch {
                }
            }
        }, step * 2);
    }
    system.runTimeout(() => {
        if (target.isValid) {
            try {
                target.remove();
            }
            catch {
            }
        }
    }, totalSteps * 2);
    system.runTimeout(() => {
        capturingEntities.delete(target.id);
        if (animPod && animPod.isValid) {
            try {
                animPod.remove();
            }
            catch {
            }
        }
        try {
            dim.playSound("aln.pod.capture", podLoc);
            for (let i = 0; i < 10; i++) {
                const angle = (Math.PI * 2 * i) / 10;
                dim.spawnParticle("minecraft:villager_happy", {
                    x: podLoc.x + Math.cos(angle) * 0.45,
                    y: podLoc.y + 0.25,
                    z: podLoc.z + Math.sin(angle) * 0.45,
                });
            }
        }
        catch {
        }
        giveOrDropItem(sourcePlayer, dim, podLoc, filledPod);
        if (sourcePlayer && sourcePlayer.isValid) {
            const label = filledPod.nameTag ?? "Mob";
            sourcePlayer.onScreenDisplay.setActionBar(`§aCaptured ${label}`);
        }
    }, 27);
}
function safeGetProjectileTier(projectile) {
    try {
        return getPodTierFromProjectileId(projectile.typeId);
    }
    catch {
        return undefined;
    }
}
export function initCaptureListeners() {
    world.afterEvents.itemUse.subscribe((event) => {
        const tier = getPodTierFromItemId(event.itemStack.typeId);
        if (tier) {
            recordPodThrow(event.source, tier);
        }
    });
    world.afterEvents.projectileHitEntity.subscribe((event) => {
        const tier = safeGetProjectileTier(event.projectile);
        if (!tier) {
            return;
        }
        const hitInfo = event.getEntityHit();
        const target = hitInfo.entity;
        const sourcePlayer = event.source instanceof Player ? event.source : undefined;
        const hitLoc = event.location;
        const dim = event.dimension;
        if (!target || !target.isValid || capturingEntities.has(target.id)) {
            giveOrDropItem(sourcePlayer, dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
            return;
        }
        const healthComp = target.getComponent(EntityComponentTypes.Health);
        if (!healthComp) {
            if (sourcePlayer) {
                sourcePlayer.onScreenDisplay.setActionBar("§cThat target cannot be captured.");
            }
            giveOrDropItem(sourcePlayer, dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
            return;
        }
        const check = canCaptureEntity(tier, target.typeId);
        if (!check.allowed) {
            if (sourcePlayer) {
                sourcePlayer.onScreenDisplay.setActionBar(`§c${check.reason ?? "Cannot capture this mob."}`);
            }
            giveOrDropItem(sourcePlayer, dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
            return;
        }
        capturingEntities.add(target.id);
        const filledPod = buildFilledPodItem(target, tier);
        runPokemonCaptureSequence(target, dim, sourcePlayer, tier, filledPod);
    });
    world.afterEvents.projectileHitBlock.subscribe((event) => {
        const tier = safeGetProjectileTier(event.projectile);
        if (!tier) {
            return;
        }
        const sourcePlayer = event.source instanceof Player ? event.source : undefined;
        giveOrDropItem(sourcePlayer, event.dimension, event.location, new ItemStack(getPodItemIdFromTier(tier), 1));
    });
}
