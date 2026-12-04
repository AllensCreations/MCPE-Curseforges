import { Direction, EntityComponentTypes, GameMode, ItemStack, Player, system, world, } from "@minecraft/server";
import { spawn3DPodDrop } from "./pod_drop_pickup.js";
import { formatEntityDisplayName, getPodItemIdFromTier } from "./pod_tier_rules.js";
const POD_TIER_PROP = "aln:pod_tier";
const MOB_TYPE_PROP = "aln:mob_type";
const MOB_HEALTH_PROP = "aln:mob_health";
const MOB_NAME_PROP = "aln:mob_name";
const pendingThrows = new Map();
const projectileMobData = new Map();
function getFaceOffset(face) {
    switch (face) {
        case Direction.Up:
            return { x: 0, y: 0.65, z: 0 };
        case Direction.Down:
            return { x: 0, y: -1.1, z: 0 };
        case Direction.North:
            return { x: 0, y: 0.1, z: -0.7 };
        case Direction.South:
            return { x: 0, y: 0.1, z: 0.7 };
        case Direction.East:
            return { x: 0.7, y: 0.1, z: 0 };
        case Direction.West:
            return { x: -0.7, y: 0.1, z: 0 };
        default:
            return { x: 0, y: 0.65, z: 0 };
    }
}
function dropEmptyPodOnFloor(player, dim, loc, tier) {
    if (player && player.isValid && player.getGameMode() === GameMode.Creative) {
        return;
    }
    spawn3DPodDrop(dim, loc, new ItemStack(getPodItemIdFromTier(tier), 1), tier);
}
function isFilledPodProj(projectile) {
    try {
        return projectile.typeId === "aln:filled_pod_proj";
    }
    catch {
        return false;
    }
}
function spawnReleasedMob(dim, spawnPos, data, sourcePlayer) {
    const groundPos = {
        x: spawnPos.x,
        y: spawnPos.y,
        z: spawnPos.z,
    };
    const airPos = {
        x: groundPos.x,
        y: groundPos.y + 1.55,
        z: groundPos.z,
    };
    let animPod;
    try {
        animPod = dim.spawnEntity("aln:capture_pod_anim", {
            x: groundPos.x,
            y: groundPos.y + 0.15,
            z: groundPos.z,
        });
    }
    catch {
    }
    const riseSteps = 4;
    for (let step = 0; step < riseSteps; step++) {
        system.runTimeout(() => {
            if (animPod && animPod.isValid) {
                const progress = (step + 1) / riseSteps;
                try {
                    animPod.teleport({
                        x: groundPos.x,
                        y: groundPos.y + 0.15 + (airPos.y - (groundPos.y + 0.15)) * progress,
                        z: groundPos.z,
                    });
                }
                catch {
                }
            }
        }, step * 2);
    }
    system.runTimeout(() => {
        let spawned;
        try {
            spawned = dim.spawnEntity(data.mobType, groundPos);
        }
        catch {
            if (animPod && animPod.isValid) {
                try {
                    animPod.remove();
                }
                catch {
                }
            }
            if (sourcePlayer && sourcePlayer.isValid) {
                sourcePlayer.onScreenDisplay.setActionBar("§cCould not release mob at this location.");
            }
            return;
        }
        if (data.mobName.length > 0) {
            spawned.nameTag = data.mobName;
        }
        if (data.mobHealth > 0) {
            const healthComp = spawned.getComponent(EntityComponentTypes.Health);
            if (healthComp) {
                const clamped = Math.min(data.mobHealth, healthComp.effectiveMax);
                healthComp.setCurrentValue(Math.max(1, clamped));
            }
        }
        try {
            spawned.playAnimation("animation.aln_mob_grow");
        }
        catch {
        }
        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 * i) / 12;
            try {
                dim.spawnParticle("minecraft:villager_happy", {
                    x: groundPos.x + Math.cos(angle) * 0.65,
                    y: groundPos.y + 0.45,
                    z: groundPos.z + Math.sin(angle) * 0.65,
                });
                if (i % 2 === 0) {
                    dim.spawnParticle("minecraft:endrod", {
                        x: groundPos.x + Math.cos(angle) * 0.35,
                        y: airPos.y - 0.3,
                        z: groundPos.z + Math.sin(angle) * 0.35,
                    });
                }
            }
            catch {
            }
        }
        try {
            dim.playSound("aln.pod.release", groundPos);
        }
        catch {
        }
        if (sourcePlayer && sourcePlayer.isValid) {
            const displayMob = data.mobName.length > 0 ? data.mobName : formatEntityDisplayName(data.mobType);
            sourcePlayer.onScreenDisplay.setActionBar(`§bReleased §f${displayMob}`);
        }
    }, 8);
    system.runTimeout(() => {
        if (animPod && animPod.isValid) {
            try {
                animPod.remove();
            }
            catch {
            }
        }
        dropEmptyPodOnFloor(sourcePlayer, dim, groundPos, data.podTier);
    }, 20);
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
    const savedHealth = itemStack.getDynamicProperty(MOB_HEALTH_PROP);
    const savedName = itemStack.getDynamicProperty(MOB_NAME_PROP);
    const rawTier = itemStack.getDynamicProperty(POD_TIER_PROP);
    pendingThrows.set(player.id, {
        mobType,
        mobHealth: typeof savedHealth === "number" ? savedHealth : 20,
        mobName: typeof savedName === "string" ? savedName : "",
        podTier: rawTier === "strong" || rawTier === "end" ? rawTier : "normal",
        tick: system.currentTick,
        playerId: player.id,
    });
    try {
        player.playSound("aln.pod.throw");
    }
    catch {
    }
}
export function initReleaseListeners() {
    world.afterEvents.itemUse.subscribe((event) => {
        if (event.itemStack.typeId === "aln:filled_pod") {
            releaseCapturedMob(event.source, event.itemStack);
        }
    });
    world.afterEvents.entitySpawn.subscribe((event) => {
        const entity = event.entity;
        if (!entity.isValid || entity.typeId !== "aln:filled_pod_proj") {
            return;
        }
        const now = system.currentTick;
        let matched;
        let bestDistSq = 9;
        const players = world.getAllPlayers();
        for (const [playerId, info] of pendingThrows.entries()) {
            if (now - info.tick > 4) {
                pendingThrows.delete(playerId);
                continue;
            }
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
                matched = info;
            }
        }
        if (matched) {
            pendingThrows.delete(matched.playerId);
            projectileMobData.set(entity.id, matched);
        }
    });
    world.afterEvents.projectileHitBlock.subscribe((event) => {
        if (!isFilledPodProj(event.projectile)) {
            return;
        }
        let projId = "";
        try {
            projId = event.projectile.id;
        }
        catch {
            return;
        }
        const data = projectileMobData.get(projId);
        projectileMobData.delete(projId);
        if (!data) {
            return;
        }
        const blockHit = event.getBlockHit();
        const offset = getFaceOffset(blockHit.face);
        const spawnPos = {
            x: event.location.x + offset.x,
            y: event.location.y + offset.y,
            z: event.location.z + offset.z,
        };
        const sourcePlayer = event.source instanceof Player ? event.source : undefined;
        spawnReleasedMob(event.dimension, spawnPos, data, sourcePlayer);
    });
    world.afterEvents.projectileHitEntity.subscribe((event) => {
        if (!isFilledPodProj(event.projectile)) {
            return;
        }
        let projId = "";
        try {
            projId = event.projectile.id;
        }
        catch {
            return;
        }
        const data = projectileMobData.get(projId);
        projectileMobData.delete(projId);
        if (!data) {
            return;
        }
        const spawnPos = {
            x: event.location.x,
            y: event.location.y + 0.35,
            z: event.location.z,
        };
        const sourcePlayer = event.source instanceof Player ? event.source : undefined;
        spawnReleasedMob(event.dimension, spawnPos, data, sourcePlayer);
    });
}
