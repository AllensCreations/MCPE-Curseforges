import { world, BlockPermutation, ItemStack, GameMode, EntityComponentTypes } from "@minecraft/server";
import { DOOR_BLOCK_IDS, TRAPDOOR_BLOCK_IDS, splitIndex, joinIndex, vanillaDoorIndex, metalKind, isDoorItem, isTrapdoorItem, } from "./itemCatalog.js";
const BRUSH_ID = "aln:paintbrush";
const DOOR_DIRECTION_EDGE = { north: "west", south: "east", east: "south", west: "north" };
const TRAP_DIRECTION_EDGE = ["east", "west", "north", "south"];
function stateOf(permutation, name) {
    return permutation.getState(name);
}
function withStateOf(permutation, name, value) {
    return permutation.withState(name, value);
}
function toEdge(value) {
    return value === "north" || value === "south" || value === "east" || value === "west" ? value : "north";
}
function doorPermutation(index, half, kind, dir, open, hinge) {
    const parts = splitIndex(index);
    return BlockPermutation.resolve(DOOR_BLOCK_IDS[parts.block], {
        "aln:half": half,
        "aln:a": parts.a,
        "aln:b": parts.b,
        "aln:kind": kind,
        "aln:dir": dir,
        "aln:open": open,
        "aln:hinge": hinge,
    });
}
function trapPermutation(index, half, kind, dir, open) {
    const parts = splitIndex(index);
    return BlockPermutation.resolve(TRAPDOOR_BLOCK_IDS[parts.block], {
        "aln:half": half,
        "aln:a": parts.a,
        "aln:b": parts.b,
        "aln:kind": kind,
        "aln:dir": dir,
        "aln:open": open,
    });
}
function indexOfPermutation(permutation, ids) {
    const block = ids.indexOf(permutation.type.id);
    return joinIndex(block < 0 ? 0 : block, Number(stateOf(permutation, "aln:a")), Number(stateOf(permutation, "aln:b")));
}
function kindOf(permutation) {
    return stateOf(permutation, "aln:kind") === "iron" ? "iron" : "wood";
}
function originKey(dimensionId, x, y, z) {
    return "aln_orig:" + dimensionId + ":" + x + ":" + y + ":" + z;
}
function isPaintedDoor(typeId) {
    return DOOR_BLOCK_IDS.indexOf(typeId) >= 0;
}
function isPaintedTrapdoor(typeId) {
    return TRAPDOOR_BLOCK_IDS.indexOf(typeId) >= 0;
}
export function isPaintableDoorBlock(typeId) {
    return isPaintedDoor(typeId) || isDoorItem(typeId);
}
export function isPaintableTrapdoorBlock(typeId) {
    return isPaintedTrapdoor(typeId) || isTrapdoorItem(typeId);
}
export function currentOpen(block) {
    const permutation = block.permutation;
    const id = block.typeId;
    if (isPaintedDoor(id) || isPaintedTrapdoor(id)) {
        return stateOf(permutation, "aln:open") === true;
    }
    if (isDoorItem(id)) {
        const isUpper = stateOf(permutation, "upper_block_bit") === true;
        const lower = isUpper ? block.below() : block;
        return lower ? stateOf(lower.permutation, "open_bit") === true : undefined;
    }
    if (isTrapdoorItem(id)) {
        return stateOf(permutation, "open_bit") === true;
    }
    return undefined;
}
function repaintDoor(block, index, forceOpen) {
    const permutation = block.permutation;
    const open = forceOpen !== undefined ? forceOpen : stateOf(permutation, "aln:open") === true;
    const half = String(stateOf(permutation, "aln:half"));
    const painted = doorPermutation(index, half, kindOf(permutation), toEdge(stateOf(permutation, "aln:dir")), open, stateOf(permutation, "aln:hinge") === true);
    const other = half === "lower" ? block.above() : block.below();
    const synced = other && isPaintedDoor(other.typeId) ? withStateOf(other.permutation, "aln:open", open) : undefined;
    block.setPermutation(painted);
    if (other && synced) {
        other.setPermutation(synced);
    }
    return true;
}
function convertDoor(block, index, forceOpen) {
    const isUpper = stateOf(block.permutation, "upper_block_bit") === true;
    const lower = isUpper ? block.below() : block;
    const upper = isUpper ? block : block.above();
    if (!lower || !upper || lower.typeId !== block.typeId || upper.typeId !== block.typeId) {
        return false;
    }
    const kind = metalKind(block.typeId);
    const edge = DOOR_DIRECTION_EDGE[toEdge(stateOf(lower.permutation, "minecraft:cardinal_direction"))];
    const open = forceOpen !== undefined ? forceOpen : stateOf(lower.permutation, "open_bit") === true;
    const hinge = stateOf(upper.permutation, "door_hinge_bit") === true || stateOf(lower.permutation, "door_hinge_bit") === true;
    const lowerIndex = isUpper ? vanillaDoorIndex(block.typeId, "lower") : index;
    const upperIndex = isUpper ? index : vanillaDoorIndex(block.typeId, "upper");
    const lowerPermutation = doorPermutation(lowerIndex, "lower", kind, edge, open, hinge);
    const upperPermutation = doorPermutation(upperIndex, "upper", kind, edge, open, hinge);
    const lowerBefore = lower.permutation;
    const key = originKey(block.dimension.id, lower.x, lower.y, lower.z);
    world.setDynamicProperty(key, block.typeId);
    try {
        lower.setPermutation(lowerPermutation);
        upper.setPermutation(upperPermutation);
    }
    catch (error) {
        try {
            lower.setPermutation(lowerBefore);
        }
        catch {
            console.warn("ALN:CamouflageDoors could not restore the door after a paint error");
        }
        world.setDynamicProperty(key, undefined);
        throw error;
    }
    return true;
}
export function paintDoor(block, index, forceOpen) {
    if (isPaintedDoor(block.typeId)) {
        return repaintDoor(block, index, forceOpen);
    }
    if (isDoorItem(block.typeId)) {
        return convertDoor(block, index, forceOpen);
    }
    return false;
}
function repaintTrapdoor(block, index, forceOpen) {
    const permutation = block.permutation;
    const open = forceOpen !== undefined ? forceOpen : stateOf(permutation, "aln:open") === true;
    block.setPermutation(trapPermutation(index, String(stateOf(permutation, "aln:half")), kindOf(permutation), toEdge(stateOf(permutation, "aln:dir")), open));
    return true;
}
function convertTrapdoor(block, index, forceOpen) {
    const permutation = block.permutation;
    const kind = metalKind(block.typeId);
    const edge = TRAP_DIRECTION_EDGE[Number(stateOf(permutation, "direction"))] ?? "north";
    const half = stateOf(permutation, "upside_down_bit") === true ? "top" : "bottom";
    const open = forceOpen !== undefined ? forceOpen : stateOf(permutation, "open_bit") === true;
    world.setDynamicProperty(originKey(block.dimension.id, block.x, block.y, block.z), block.typeId);
    block.setPermutation(trapPermutation(index, half, kind, edge, open));
    return true;
}
export function paintTrapdoor(block, index, forceOpen) {
    if (isPaintedTrapdoor(block.typeId)) {
        return repaintTrapdoor(block, index, forceOpen);
    }
    if (isTrapdoorItem(block.typeId)) {
        return convertTrapdoor(block, index, forceOpen);
    }
    return false;
}
function dropOrigin(dimensionId, x, y, z, fallback) {
    const key = originKey(dimensionId, x, y, z);
    const stored = world.getDynamicProperty(key);
    world.setDynamicProperty(key, undefined);
    return new ItemStack(typeof stored === "string" ? stored : fallback, 1);
}
function isCreative(player) {
    try {
        return player !== undefined && player.getGameMode() === GameMode.Creative;
    }
    catch {
        return false;
    }
}
function breakDoorAt(lower, upper, kind, creative) {
    const air = BlockPermutation.resolve("minecraft:air");
    if (isPaintedDoor(lower.typeId)) {
        lower.setPermutation(air);
    }
    if (upper && isPaintedDoor(upper.typeId)) {
        upper.setPermutation(air);
    }
    const item = dropOrigin(lower.dimension.id, lower.x, lower.y, lower.z, kind === "iron" ? "minecraft:iron_door" : "minecraft:wooden_door");
    clearPower(lower, lower.y);
    if (!creative) {
        lower.dimension.spawnItem(item, { x: lower.x + 0.5, y: lower.y + 0.5, z: lower.z + 0.5 });
    }
}
function onBroken(event) {
    const permutation = event.brokenBlockPermutation;
    const id = permutation.type.id;
    const block = event.block;
    const creative = isCreative(event.player);
    const kind = kindOf(permutation);
    if (isPaintedTrapdoor(id)) {
        const item = dropOrigin(event.dimension.id, block.x, block.y, block.z, kind === "iron" ? "minecraft:iron_trapdoor" : "minecraft:trapdoor");
        clearPower(block, block.y);
        if (!creative) {
            event.dimension.spawnItem(item, { x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 });
        }
        return;
    }
    if (isPaintedDoor(id)) {
        const isLower = stateOf(permutation, "aln:half") === "lower";
        const other = isLower ? block.above() : block.below();
        if (other && isPaintedDoor(other.typeId)) {
            other.setPermutation(BlockPermutation.resolve("minecraft:air"));
        }
        const lowerY = isLower ? block.y : block.y - 1;
        const item = dropOrigin(event.dimension.id, block.x, lowerY, block.z, kind === "iron" ? "minecraft:iron_door" : "minecraft:wooden_door");
        clearPower(block, lowerY);
        if (!creative) {
            event.dimension.spawnItem(item, { x: block.x + 0.5, y: lowerY + 0.5, z: block.z + 0.5 });
        }
        return;
    }
    const above = block.above();
    if (above && isPaintedDoor(above.typeId) && stateOf(above.permutation, "aln:half") === "lower") {
        breakDoorAt(above, above.above(), kindOf(above.permutation), creative);
    }
}
function onExploded(event) {
    const permutation = event.explodedBlockPermutation;
    const id = permutation.type.id;
    const isDoor = isPaintedDoor(id);
    if (!isDoor && !isPaintedTrapdoor(id)) {
        return;
    }
    const block = event.block;
    const isUpper = isDoor && stateOf(permutation, "aln:half") === "upper";
    const y = isUpper ? block.y - 1 : block.y;
    if (isDoor) {
        const other = isUpper ? block.below() : block.above();
        if (other && isPaintedDoor(other.typeId)) {
            other.setPermutation(BlockPermutation.resolve("minecraft:air"));
        }
    }
    const key = originKey(event.dimension.id, block.x, y, block.z);
    clearPower(block, y);
    const stored = world.getDynamicProperty(key);
    if (typeof stored !== "string") {
        return;
    }
    world.setDynamicProperty(key, undefined);
    event.dimension.spawnItem(new ItemStack(stored, 1), { x: block.x + 0.5, y: y + 0.5, z: block.z + 0.5 });
}
function holdingBrushSneaking(player) {
    if (!player || !player.isSneaking) {
        return false;
    }
    const inventory = player.getComponent(EntityComponentTypes.Inventory);
    const container = inventory ? inventory.container : undefined;
    const item = container ? container.getItem(player.selectedSlotIndex) : undefined;
    return item !== undefined && item.typeId === BRUSH_ID;
}
function setDoorOpen(block, open) {
    const isLower = stateOf(block.permutation, "aln:half") === "lower";
    const other = isLower ? block.above() : block.below();
    block.setPermutation(withStateOf(block.permutation, "aln:open", open));
    if (other && isPaintedDoor(other.typeId)) {
        other.setPermutation(withStateOf(other.permutation, "aln:open", open));
    }
}
function toggleDoor(block) {
    setDoorOpen(block, stateOf(block.permutation, "aln:open") !== true);
}
function toggleTrapdoor(block) {
    const permutation = block.permutation;
    block.setPermutation(withStateOf(permutation, "aln:open", stateOf(permutation, "aln:open") !== true));
}
function powerKey(block, y) {
    return "aln_pow:" + block.dimension.id + ":" + block.x + ":" + y + ":" + block.z;
}
function clearPower(block, y) {
    world.setDynamicProperty(powerKey(block, y), undefined);
}
function powerOf(block) {
    if (!block || !isPaintedDoor(block.typeId)) {
        return 0;
    }
    try {
        return block.getRedstonePower() ?? 0;
    }
    catch {
        return 0;
    }
}
function applyPower(block, level, isDoor) {
    const isLower = stateOf(block.permutation, "aln:half") === "lower";
    const other = isDoor ? (isLower ? block.above() : block.below()) : undefined;
    const powered = Math.max(level, powerOf(other)) > 0;
    const key = powerKey(block, isDoor && !isLower ? block.y - 1 : block.y);
    if ((world.getDynamicProperty(key) === true) === powered) {
        return;
    }
    world.setDynamicProperty(key, powered ? true : undefined);
    if ((stateOf(block.permutation, "aln:open") === true) === powered) {
        return;
    }
    if (isDoor) {
        setDoorOpen(block, powered);
    }
    else {
        block.setPermutation(withStateOf(block.permutation, "aln:open", powered));
    }
}
function registerWithFallback(registry, name, component, redstone) {
    try {
        registry.registerCustomComponent(name, { ...component, onRedstoneUpdate: redstone });
    }
    catch (error) {
        console.warn("ALN:CamouflageDoors: redstone hook unavailable for " + name + ": " + String(error));
        registry.registerCustomComponent(name, component);
    }
}
export function registerPaintedBlocks(registry) {
    registerWithFallback(registry, "aln:painted_door_use", {
        onPlayerInteract(event) {
            if (!holdingBrushSneaking(event.player) && kindOf(event.block.permutation) !== "iron") {
                toggleDoor(event.block);
            }
        },
    }, (event) => applyPower(event.block, event.powerLevel, true));
    registerWithFallback(registry, "aln:painted_trapdoor_use", {
        onPlayerInteract(event) {
            if (!holdingBrushSneaking(event.player) && kindOf(event.block.permutation) !== "iron") {
                toggleTrapdoor(event.block);
            }
        },
    }, (event) => applyPower(event.block, event.powerLevel, false));
}
export function initPaintedBlockEvents() {
    world.afterEvents.playerBreakBlock.subscribe(onBroken);
    world.afterEvents.blockExplode.subscribe(onExploded);
}
