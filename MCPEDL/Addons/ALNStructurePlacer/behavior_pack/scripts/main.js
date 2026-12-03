import { world, system, GameMode, StructureRotation, StructureSaveMode, Direction, EntityEquippableComponent, EquipmentSlot, } from "@minecraft/server";
const UNDO_ITEM_ID = "alnsp:undo_tool";
const MAX_UNDO_HISTORY = 5;
const undoHistory = new Map();
let cachedPackStructureIds = null;
function getPackStructureIdSet() {
    if (!cachedPackStructureIds) {
        cachedPackStructureIds = new Set(world.structureManager.getPackStructureIds());
    }
    return cachedPackStructureIds;
}
function getShortStructureName(structureId) {
    const idx = structureId.indexOf(":");
    return idx >= 0 ? structureId.slice(idx + 1) : structureId;
}
function getCardinalRotation(yaw) {
    const normalized = ((yaw % 360) + 360) % 360;
    if (normalized >= 315 || normalized < 45) {
        return { cardinal: "South", rotation: StructureRotation.None };
    }
    if (normalized >= 45 && normalized < 135) {
        return { cardinal: "West", rotation: StructureRotation.Rotate90 };
    }
    if (normalized >= 135 && normalized < 225) {
        return { cardinal: "North", rotation: StructureRotation.Rotate180 };
    }
    return { cardinal: "East", rotation: StructureRotation.Rotate270 };
}
function getPlacementOrigin(blockLoc, face) {
    const origin = { x: blockLoc.x, y: blockLoc.y, z: blockLoc.z };
    if (face === Direction.Up)
        origin.y += 1;
    else if (face === Direction.Down)
        origin.y -= 1;
    else if (face === Direction.North)
        origin.z -= 1;
    else if (face === Direction.South)
        origin.z += 1;
    else if (face === Direction.West)
        origin.x -= 1;
    else if (face === Direction.East)
        origin.x += 1;
    return origin;
}
function getRotatedSize(size, rotation) {
    if (rotation === StructureRotation.Rotate90 || rotation === StructureRotation.Rotate270) {
        return { x: size.z, y: size.y, z: size.x };
    }
    return { x: size.x, y: size.y, z: size.z };
}
function spawnBoundingBoxPreview(dimension, origin, size) {
    const maxX = origin.x + size.x;
    const maxY = origin.y + size.y;
    const maxZ = origin.z + size.z;
    const step = Math.max(1, Math.floor(Math.max(size.x, size.y, size.z) / 16));
    const trySpawn = (x, y, z) => {
        try {
            dimension.spawnParticle("minecraft:villager_happy", { x, y, z });
        }
        catch {
        }
    };
    for (let x = origin.x; x <= maxX; x += step) {
        trySpawn(x, origin.y + 0.1, origin.z);
        trySpawn(x, origin.y + 0.1, maxZ);
        trySpawn(x, maxY, origin.z);
        trySpawn(x, maxY, maxZ);
    }
    for (let z = origin.z; z <= maxZ; z += step) {
        trySpawn(origin.x, origin.y + 0.1, z);
        trySpawn(maxX, origin.y + 0.1, z);
        trySpawn(origin.x, maxY, z);
        trySpawn(maxX, maxY, z);
    }
    for (let y = origin.y; y <= maxY; y += step) {
        trySpawn(origin.x, y, origin.z);
        trySpawn(maxX, y, origin.z);
        trySpawn(origin.x, y, maxZ);
        trySpawn(maxX, y, maxZ);
    }
}
function consumeHeldItem(player) {
    if (player.getGameMode() === GameMode.Creative)
        return;
    const equippable = player.getComponent(EntityEquippableComponent.componentId);
    if (!equippable)
        return;
    const held = equippable.getEquipment(EquipmentSlot.Mainhand);
    if (!held)
        return;
    if (held.amount > 1) {
        held.amount -= 1;
        equippable.setEquipment(EquipmentSlot.Mainhand, held);
    }
    else {
        equippable.setEquipment(EquipmentSlot.Mainhand, undefined);
    }
}
function clearDroppedLootInBounds(dimension, origin, size) {
    const center = {
        x: origin.x + size.x / 2,
        y: origin.y + size.y / 2,
        z: origin.z + size.z / 2,
    };
    const radius = Math.ceil(Math.hypot(size.x, size.y, size.z) / 2) + 2;
    const items = dimension.getEntities({
        type: "minecraft:item",
        location: center,
        maxDistance: radius,
    });
    for (const item of items) {
        const loc = item.location;
        if (loc.x >= origin.x - 1 &&
            loc.x <= origin.x + size.x + 1 &&
            loc.y >= origin.y - 1 &&
            loc.y <= origin.y + size.y + 1 &&
            loc.z >= origin.z - 1 &&
            loc.z <= origin.z + size.z + 1) {
            item.remove();
        }
    }
}
function undoLastPlacement(player) {
    const stack = undoHistory.get(player.id);
    if (!stack || stack.length === 0) {
        player.onScreenDisplay.setActionBar("§cNothing to undo.");
        return;
    }
    const entry = stack.pop();
    if (!entry)
        return;
    try {
        const dimension = world.getDimension(entry.dimensionId);
        world.structureManager.place(entry.undoId, dimension, entry.origin, {
            includeBlocks: true,
            includeEntities: true,
        });
        clearDroppedLootInBounds(dimension, entry.origin, entry.size);
        system.run(() => {
            try {
                clearDroppedLootInBounds(dimension, entry.origin, entry.size);
            }
            catch {
            }
        });
        world.structureManager.delete(entry.undoId);
        player.playSound("random.pop");
        player.onScreenDisplay.setActionBar(`§aUndid placement of §e${getShortStructureName(entry.structureId)}`);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : "area unavailable";
        player.onScreenDisplay.setActionBar(`§cUndo failed: ${message}`);
    }
}
function handleStructureUse(player, block, blockFace, structureId) {
    const structure = world.structureManager.get(structureId);
    if (!structure && !getPackStructureIdSet().has(structureId)) {
        player.onScreenDisplay.setActionBar(`§cStructure not found: ${structureId}`);
        return;
    }
    const origin = getPlacementOrigin(block.location, blockFace);
    const { cardinal, rotation } = getCardinalRotation(player.getRotation().y);
    const baseSize = structure?.size ?? { x: 5, y: 5, z: 5 };
    const rotatedSize = getRotatedSize(baseSize, rotation);
    const shortName = getShortStructureName(structureId);
    if (player.isSneaking) {
        spawnBoundingBoxPreview(player.dimension, origin, rotatedSize);
        const sizeLabel = structure ? `${rotatedSize.x}x${rotatedSize.y}x${rotatedSize.z}` : "pack";
        player.onScreenDisplay.setActionBar(`§bPreview: §f${shortName} §7(${sizeLabel}) §e[${cardinal}]`);
        return;
    }
    const undoId = `aln_undo:${player.id.slice(-8)}_${Date.now()}`;
    const undoSpan = structure ? rotatedSize : { x: 16, y: 16, z: 16 };
    const end = {
        x: origin.x + undoSpan.x - 1,
        y: origin.y + undoSpan.y - 1,
        z: origin.z + undoSpan.z - 1,
    };
    let savedUndo = false;
    try {
        world.structureManager.createFromWorld(undoId, player.dimension, origin, end, {
            includeBlocks: true,
            includeEntities: true,
            saveMode: StructureSaveMode.Memory,
        });
        savedUndo = true;
    }
    catch {
    }
    try {
        world.structureManager.place(structureId, player.dimension, origin, {
            rotation,
            includeBlocks: true,
            includeEntities: true,
        });
        if (savedUndo) {
            const stack = undoHistory.get(player.id) ?? [];
            stack.push({
                undoId,
                dimensionId: player.dimension.id,
                origin,
                size: undoSpan,
                structureId,
            });
            while (stack.length > MAX_UNDO_HISTORY) {
                const oldest = stack.shift();
                if (oldest) {
                    try {
                        world.structureManager.delete(oldest.undoId);
                    }
                    catch {
                    }
                }
            }
            undoHistory.set(player.id, stack);
        }
        consumeHeldItem(player);
        player.playSound("random.anvil_use");
        player.onScreenDisplay.setActionBar(`§aPlaced §f${shortName} §e[${cardinal}]`);
    }
    catch (err) {
        if (savedUndo) {
            try {
                world.structureManager.delete(undoId);
            }
            catch {
            }
        }
        const message = err instanceof Error ? err.message : "out of bounds";
        player.onScreenDisplay.setActionBar(`§cFailed to place structure: ${message}`);
    }
}
world.afterEvents.itemUse.subscribe((ev) => {
    const { itemStack, source } = ev;
    if (!itemStack || !source)
        return;
    if (itemStack.typeId === UNDO_ITEM_ID) {
        undoLastPlacement(source);
        return;
    }
    if (getPackStructureIdSet().has(itemStack.typeId)) {
        const hit = source.getBlockFromViewDirection({ maxDistance: 12 });
        if (!hit) {
            source.onScreenDisplay.setActionBar("§cAim at a block within 12 blocks.");
            return;
        }
        handleStructureUse(source, hit.block, hit.face, itemStack.typeId);
    }
});
world.afterEvents.playerLeave.subscribe((ev) => {
    const stack = undoHistory.get(ev.playerId);
    if (!stack)
        return;
    for (const entry of stack) {
        try {
            world.structureManager.delete(entry.undoId);
        }
        catch {
        }
    }
    undoHistory.delete(ev.playerId);
});
