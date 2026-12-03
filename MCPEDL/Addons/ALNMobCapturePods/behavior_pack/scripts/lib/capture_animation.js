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
function dropItemOnFloor(dimension, location, stack) {
    try {
        dimension.spawnItem(stack, {
            x: location.x,
            y: location.y + 0.2,
            z: location.z,
        });
    }
    catch {
    }
}
function computeCaptureChance(tier, target) {
    const healthComp = target.getComponent(EntityComponentTypes.Health);
    const current = healthComp ? Math.max(1, healthComp.currentValue) : 20;
    const max = healthComp ? Math.max(1, healthComp.effectiveMax) : 20;
    const healthRatio = Math.min(1, current / max);
    const base = tier === "end" ? 0.9 : tier === "strong" ? 0.8 : 0.65;
    return Math.min(0.98, base + (1 - healthRatio) * 0.3);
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
    const groundLoc = { ...target.location };
    const podAirLoc = {
        x: groundLoc.x,
        y: groundLoc.y + 1.75,
        z: groundLoc.z,
    };
    const captureChance = computeCaptureChance(tier, target);
    const shakeCount = 3 + Math.floor(Math.random() * 3);
    let animPod;
    try {
        animPod = dim.spawnEntity("aln:capture_pod_anim", podAirLoc);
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
    const pullSteps = 8;
    for (let step = 0; step < pullSteps; step++) {
        system.runTimeout(() => {
            const progress = (step + 1) / pullSteps;
            if (target.isValid) {
                try {
                    target.clearVelocity();
                    target.teleport({
                        x: podAirLoc.x,
                        y: groundLoc.y + (podAirLoc.y - 0.35 - groundLoc.y) * progress,
                        z: podAirLoc.z,
                    });
                }
                catch {
                }
            }
            const radius = Math.max(0.12, 0.85 * (1.0 - progress));
            const beamY = groundLoc.y + 0.3 + progress * 1.35;
            const points = 6;
            for (let i = 0; i < points; i++) {
                const angle = (Math.PI * 2 * i) / points + step * 0.8;
                const px = podAirLoc.x + Math.cos(angle) * radius;
                const pz = podAirLoc.z + Math.sin(angle) * radius;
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
    const dropTick = pullSteps * 2;
    system.runTimeout(() => {
        if (animPod && animPod.isValid) {
            try {
                animPod.teleport(groundLoc);
            }
            catch {
            }
        }
        if (target.isValid) {
            try {
                target.clearVelocity();
                target.teleport(groundLoc);
                target.addEffect("invisibility", shakeCount * 8 + 10, { showParticles: false });
                target.addEffect("slowness", shakeCount * 8 + 10, { amplifier: 255, showParticles: false });
            }
            catch {
            }
        }
    }, dropTick);
    for (let s = 0; s < shakeCount; s++) {
        system.runTimeout(() => {
            if (target.isValid) {
                try {
                    target.clearVelocity();
                    target.teleport(groundLoc);
                }
                catch {
                }
            }
            try {
                dim.playSound("aln.pod.throw", groundLoc);
                dim.spawnParticle("minecraft:villager_happy", {
                    x: groundLoc.x,
                    y: groundLoc.y + 0.35,
                    z: groundLoc.z,
                });
            }
            catch {
            }
        }, dropTick + 4 + s * 7);
    }
    const resolveTick = dropTick + 4 + shakeCount * 7;
    system.runTimeout(() => {
        capturingEntities.delete(target.id);
        if (animPod && animPod.isValid) {
            try {
                animPod.remove();
            }
            catch {
            }
        }
        const succeeded = Math.random() < captureChance;
        if (succeeded) {
            if (target.isValid) {
                try {
                    target.remove();
                }
                catch {
                }
            }
            try {
                dim.playSound("aln.pod.capture", groundLoc);
                for (let i = 0; i < 10; i++) {
                    const angle = (Math.PI * 2 * i) / 10;
                    dim.spawnParticle("minecraft:villager_happy", {
                        x: groundLoc.x + Math.cos(angle) * 0.45,
                        y: groundLoc.y + 0.35,
                        z: groundLoc.z + Math.sin(angle) * 0.45,
                    });
                }
            }
            catch {
            }
            dropItemOnFloor(dim, groundLoc, filledPod);
            if (sourcePlayer && sourcePlayer.isValid) {
                const label = filledPod.nameTag ?? "Mob";
                sourcePlayer.onScreenDisplay.setActionBar(`§aCaptured ${label} §7(pick it up!)`);
            }
            return;
        }
        if (target.isValid) {
            try {
                target.removeEffect("invisibility");
                target.removeEffect("slowness");
                target.playAnimation("animation.aln_mob_grow");
            }
            catch {
            }
        }
        try {
            dim.playSound("aln.pod.release", groundLoc);
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI * 2 * i) / 6;
                dim.spawnParticle("minecraft:villager_angry", {
                    x: groundLoc.x + Math.cos(angle) * 0.4,
                    y: groundLoc.y + 0.5,
                    z: groundLoc.z + Math.sin(angle) * 0.4,
                });
            }
        }
        catch {
        }
        dropItemOnFloor(dim, groundLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
        if (sourcePlayer && sourcePlayer.isValid) {
            sourcePlayer.onScreenDisplay.setActionBar("§eThe mob broke free!");
        }
    }, resolveTick);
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
            dropItemOnFloor(dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
            return;
        }
        const healthComp = target.getComponent(EntityComponentTypes.Health);
        if (!healthComp) {
            if (sourcePlayer) {
                sourcePlayer.onScreenDisplay.setActionBar("§cThat target cannot be captured.");
            }
            dropItemOnFloor(dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
            return;
        }
        const check = canCaptureEntity(tier, target.typeId);
        if (!check.allowed) {
            if (sourcePlayer) {
                sourcePlayer.onScreenDisplay.setActionBar(`§c${check.reason ?? "Cannot capture this mob."}`);
            }
            dropItemOnFloor(dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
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
        dropItemOnFloor(event.dimension, event.location, new ItemStack(getPodItemIdFromTier(tier), 1));
    });
}
