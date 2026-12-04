import { EntityComponentTypes, ItemStack, system, world, } from "@minecraft/server";
import { formatEntityDisplayName, getPodItemIdFromTier } from "./pod_tier_rules.js";
const DROP_KIND_PROP = "aln:drop_kind";
const POD_TIER_PROP = "aln:pod_tier";
const MOB_TYPE_PROP = "aln:mob_type";
const MOB_HEALTH_PROP = "aln:mob_health";
const MOB_MAX_HEALTH_PROP = "aln:mob_max_health";
const MOB_NAME_PROP = "aln:mob_name";
const SPAWN_TICK_PROP = "aln:spawn_tick";
const DROP_ENTITY_IDS = new Set([
    "aln:pod_drop_normal",
    "aln:pod_drop_strong",
    "aln:pod_drop_end",
    "aln:pod_drop_filled",
]);
function getDropEntityId(kind) {
    if (kind === "filled")
        return "aln:pod_drop_filled";
    if (kind === "end")
        return "aln:pod_drop_end";
    if (kind === "strong")
        return "aln:pod_drop_strong";
    return "aln:pod_drop_normal";
}
function reconstructItemFromEntity(entity) {
    const kind = entity.getDynamicProperty(DROP_KIND_PROP);
    if (kind !== "filled") {
        const tier = kind === "end" || kind === "strong" ? kind : "normal";
        return new ItemStack(getPodItemIdFromTier(tier), 1);
    }
    const mobType = entity.getDynamicProperty(MOB_TYPE_PROP);
    if (typeof mobType !== "string" || mobType.length === 0) {
        return new ItemStack("aln:capture_pod_normal", 1);
    }
    const rawHealth = entity.getDynamicProperty(MOB_HEALTH_PROP);
    const rawMax = entity.getDynamicProperty(MOB_MAX_HEALTH_PROP);
    const rawName = entity.getDynamicProperty(MOB_NAME_PROP);
    const rawTier = entity.getDynamicProperty(POD_TIER_PROP);
    const currentHealth = typeof rawHealth === "number" ? rawHealth : 20;
    const maxHealth = typeof rawMax === "number" ? rawMax : 20;
    const customName = typeof rawName === "string" ? rawName : "";
    const tier = rawTier === "end" || rawTier === "strong" ? rawTier : "normal";
    const displayMob = customName.length > 0 ? customName : formatEntityDisplayName(mobType);
    const filled = new ItemStack("aln:filled_pod", 1);
    filled.setDynamicProperty(MOB_TYPE_PROP, mobType);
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
export function spawn3DPodDrop(dimension, location, stack, kind) {
    try {
        const dropEntity = dimension.spawnEntity(getDropEntityId(kind), {
            x: location.x,
            y: location.y + 0.15,
            z: location.z,
        });
        dropEntity.setDynamicProperty(DROP_KIND_PROP, kind);
        dropEntity.setDynamicProperty(SPAWN_TICK_PROP, system.currentTick);
        if (kind === "filled") {
            const mobType = stack.getDynamicProperty(MOB_TYPE_PROP);
            const mobHealth = stack.getDynamicProperty(MOB_HEALTH_PROP);
            const mobMax = stack.getDynamicProperty(MOB_MAX_HEALTH_PROP);
            const mobName = stack.getDynamicProperty(MOB_NAME_PROP);
            const podTier = stack.getDynamicProperty(POD_TIER_PROP);
            if (typeof mobType === "string")
                dropEntity.setDynamicProperty(MOB_TYPE_PROP, mobType);
            if (typeof mobHealth === "number")
                dropEntity.setDynamicProperty(MOB_HEALTH_PROP, mobHealth);
            if (typeof mobMax === "number")
                dropEntity.setDynamicProperty(MOB_MAX_HEALTH_PROP, mobMax);
            if (typeof mobName === "string")
                dropEntity.setDynamicProperty(MOB_NAME_PROP, mobName);
            if (typeof podTier === "string")
                dropEntity.setDynamicProperty(POD_TIER_PROP, podTier);
        }
    }
    catch {
        try {
            dimension.spawnItem(stack, { x: location.x, y: location.y + 0.2, z: location.z });
        }
        catch {
        }
    }
}
function tryPickupPodEntity(player, entity) {
    if (!player.isValid || !entity.isValid) {
        return false;
    }
    const stack = reconstructItemFromEntity(entity);
    if (!stack) {
        return false;
    }
    const inv = player.getComponent(EntityComponentTypes.Inventory);
    const container = inv?.container;
    if (!container) {
        return false;
    }
    const leftover = container.addItem(stack);
    if (leftover) {
        return false;
    }
    try {
        player.playSound("random.pop");
    }
    catch {
    }
    try {
        entity.remove();
    }
    catch {
    }
    return true;
}
export function initPodDropPickupListeners() {
    world.afterEvents.playerInteractWithEntity.subscribe((event) => {
        const target = event.target;
        if (!target.isValid || !DROP_ENTITY_IDS.has(target.typeId)) {
            return;
        }
        tryPickupPodEntity(event.player, target);
    });
    system.runInterval(() => {
        const now = system.currentTick;
        for (const player of world.getAllPlayers()) {
            if (!player.isValid) {
                continue;
            }
            const nearby = player.dimension.getEntities({
                location: player.location,
                maxDistance: 1.5,
            });
            for (const ent of nearby) {
                if (!ent.isValid || !DROP_ENTITY_IDS.has(ent.typeId)) {
                    continue;
                }
                const spawnTick = ent.getDynamicProperty(SPAWN_TICK_PROP);
                if (typeof spawnTick === "number" && now - spawnTick < 15) {
                    continue;
                }
                tryPickupPodEntity(player, ent);
            }
        }
    }, 5);
}
