import { Direction, EntityComponentTypes, GameMode, ItemStack, } from "@minecraft/server";
import { formatEntityDisplayName, getPodItemIdFromTier } from "./pod_tier_rules.js";
const POD_TIER_PROP = "aln:pod_tier";
const MOB_TYPE_PROP = "aln:mob_type";
const MOB_HEALTH_PROP = "aln:mob_health";
const MOB_NAME_PROP = "aln:mob_name";
function getFaceOffset(face) {
    switch (face) {
        case Direction.Up:
            return { x: 0.5, y: 1.05, z: 0.5 };
        case Direction.Down:
            return { x: 0.5, y: -1.1, z: 0.5 };
        case Direction.North:
            return { x: 0.5, y: 0.1, z: -0.6 };
        case Direction.South:
            return { x: 0.5, y: 0.1, z: 1.6 };
        case Direction.East:
            return { x: 1.6, y: 0.1, z: 0.5 };
        case Direction.West:
            return { x: -0.6, y: 0.1, z: 0.5 };
        default:
            return { x: 0.5, y: 1.05, z: 0.5 };
    }
}
function getCrosshairSpawnLocation(player) {
    const hit = player.getBlockFromViewDirection({ maxDistance: 6, includePassableBlocks: false });
    if (hit) {
        const offset = getFaceOffset(hit.face);
        return {
            x: hit.block.location.x + offset.x,
            y: hit.block.location.y + offset.y,
            z: hit.block.location.z + offset.z,
        };
    }
    const head = player.getHeadLocation();
    const dir = player.getViewDirection();
    return {
        x: head.x + dir.x * 3.0,
        y: head.y + dir.y * 3.0,
        z: head.z + dir.z * 3.0,
    };
}
export function releaseCapturedMob(player, itemStack) {
    if (!itemStack || itemStack.typeId !== "aln:filled_pod") {
        return;
    }
    const mobType = itemStack.getDynamicProperty(MOB_TYPE_PROP);
    if (typeof mobType !== "string" || mobType.length === 0) {
        player.onScreenDisplay.setActionBar("§cThis pod is empty or corrupted.");
        return;
    }
    const spawnPos = getCrosshairSpawnLocation(player);
    const dim = player.dimension;
    let spawned;
    try {
        spawned = dim.spawnEntity(mobType, spawnPos);
    }
    catch {
        player.onScreenDisplay.setActionBar("§cCould not release mob at this location.");
        return;
    }
    const savedName = itemStack.getDynamicProperty(MOB_NAME_PROP);
    if (typeof savedName === "string" && savedName.length > 0) {
        spawned.nameTag = savedName;
    }
    const savedHealth = itemStack.getDynamicProperty(MOB_HEALTH_PROP);
    if (typeof savedHealth === "number" && savedHealth > 0) {
        const healthComp = spawned.getComponent(EntityComponentTypes.Health);
        if (healthComp) {
            const clamped = Math.min(savedHealth, healthComp.effectiveMax);
            healthComp.setCurrentValue(Math.max(1, clamped));
        }
    }
    for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        try {
            dim.spawnParticle("minecraft:villager_happy", {
                x: spawnPos.x + Math.cos(angle) * 0.6,
                y: spawnPos.y + 0.5,
                z: spawnPos.z + Math.sin(angle) * 0.6,
            });
        }
        catch {
        }
    }
    try {
        dim.playSound("aln.pod.release", spawnPos);
    }
    catch {
    }
    const rawTier = itemStack.getDynamicProperty(POD_TIER_PROP);
    const tier = rawTier === "strong" || rawTier === "end" ? rawTier : "normal";
    if (player.getGameMode() !== GameMode.Creative) {
        const inv = player.getComponent(EntityComponentTypes.Inventory);
        const container = inv?.container;
        if (container) {
            container.setItem(player.selectedSlotIndex, new ItemStack(getPodItemIdFromTier(tier), 1));
        }
    }
    const displayMob = typeof savedName === "string" && savedName.length > 0 ? savedName : formatEntityDisplayName(mobType);
    player.onScreenDisplay.setActionBar(`§bReleased §f${displayMob}`);
}
