import { EntityComponentTypes, ItemStack, Player, system, world, } from "@minecraft/server";
import { canCaptureEntity, formatEntityDisplayName, getPodItemIdFromTier, } from "./pod_tier_rules.js";
const pendingThrows = new Map();
const POD_TIER_PROP = "aln:pod_tier";
const MOB_TYPE_PROP = "aln:mob_type";
const MOB_HEALTH_PROP = "aln:mob_health";
const MOB_MAX_HEALTH_PROP = "aln:mob_max_health";
const MOB_NAME_PROP = "aln:mob_name";
export function recordPodThrow(player, tier) {
    pendingThrows.set(player.id, { tier, tick: system.currentTick });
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
function spawnCaptureParticles(dimension, center) {
    const rings = [0, 1, 2];
    for (const step of rings) {
        system.runTimeout(() => {
            const radius = Math.max(0.25, 1.15 - step * 0.35);
            const yOffset = 0.35 + step * 0.35;
            const points = 10;
            for (let i = 0; i < points; i++) {
                const angle = (Math.PI * 2 * i) / points + step * 0.6;
                const px = center.x + Math.cos(angle) * radius;
                const py = center.y + yOffset;
                const pz = center.z + Math.sin(angle) * radius;
                try {
                    dimension.spawnParticle("minecraft:villager_happy", { x: px, y: py, z: pz });
                }
                catch {
                }
            }
        }, step * 2);
    }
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
export function initCaptureListeners() {
    world.afterEvents.entitySpawn.subscribe((event) => {
        const entity = event.entity;
        if (!entity.isValid || entity.typeId !== "minecraft:snowball") {
            return;
        }
        const now = system.currentTick;
        let matchedPlayerId;
        let matchedTier;
        let bestDistSq = 9;
        for (const [playerId, info] of pendingThrows.entries()) {
            if (now - info.tick > 3) {
                pendingThrows.delete(playerId);
                continue;
            }
            const players = world.getAllPlayers();
            const player = players.find((p) => p.id === playerId);
            if (!player || player.dimension.id !== entity.dimension.id) {
                continue;
            }
            const head = player.getHeadLocation();
            const dx = entity.location.x - head.x;
            const dy = entity.location.y - head.y;
            const dz = entity.location.z - head.z;
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < bestDistSq) {
                bestDistSq = distSq;
                matchedPlayerId = playerId;
                matchedTier = info.tier;
            }
        }
        if (matchedPlayerId && matchedTier) {
            pendingThrows.delete(matchedPlayerId);
            try {
                entity.setDynamicProperty(POD_TIER_PROP, matchedTier);
            }
            catch {
            }
        }
    });
    world.afterEvents.projectileHitEntity.subscribe((event) => {
        const projectile = event.projectile;
        if (!projectile.isValid) {
            return;
        }
        const rawTier = projectile.getDynamicProperty(POD_TIER_PROP);
        if (rawTier !== "normal" && rawTier !== "strong" && rawTier !== "end") {
            return;
        }
        const tier = rawTier;
        const hitInfo = event.getEntityHit();
        const target = hitInfo.entity;
        const sourcePlayer = event.source instanceof Player ? event.source : undefined;
        const hitLoc = event.location;
        const dim = event.dimension;
        if (!target || !target.isValid) {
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
        const targetLoc = { ...target.location };
        const filledPod = buildFilledPodItem(target, tier);
        spawnCaptureParticles(dim, targetLoc);
        try {
            dim.playSound("aln.pod.capture", targetLoc);
        }
        catch {
        }
        try {
            target.remove();
        }
        catch {
            giveOrDropItem(sourcePlayer, dim, hitLoc, new ItemStack(getPodItemIdFromTier(tier), 1));
            return;
        }
        giveOrDropItem(sourcePlayer, dim, targetLoc, filledPod);
        if (sourcePlayer) {
            const label = filledPod.nameTag ?? "Mob";
            sourcePlayer.onScreenDisplay.setActionBar(`§aCaptured ${label}`);
        }
    });
    world.afterEvents.projectileHitBlock.subscribe((event) => {
        const projectile = event.projectile;
        if (!projectile.isValid) {
            return;
        }
        const rawTier = projectile.getDynamicProperty(POD_TIER_PROP);
        if (rawTier !== "normal" && rawTier !== "strong" && rawTier !== "end") {
            return;
        }
        const tier = rawTier;
        const sourcePlayer = event.source instanceof Player ? event.source : undefined;
        giveOrDropItem(sourcePlayer, event.dimension, event.location, new ItemStack(getPodItemIdFromTier(tier), 1));
    });
}
