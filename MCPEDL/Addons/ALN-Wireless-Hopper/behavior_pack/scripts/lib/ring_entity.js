import { world, system } from "@minecraft/server";
import { COLOR_PROP, HOPPER_TYPE, RING_ENTITY, RING_SYNC_INTERVAL } from "./constants.js";
import { colorOf, isSender, makeKey, parseKey, registeredKeys } from "./registry.js";
const DIMENSION_IDS = ["minecraft:overworld", "minecraft:nether", "minecraft:the_end"];
function ringKey(dimensionId, ring) {
    const location = ring.location;
    return makeKey(dimensionId, Math.floor(location.x), Math.round(location.y), Math.floor(location.z));
}
function ringsByKey(dimension) {
    const map = new Map();
    let rings;
    try {
        rings = dimension.getEntities({ type: RING_ENTITY });
    }
    catch {
        return map;
    }
    for (const ring of rings) {
        try {
            const key = ringKey(dimension.id, ring);
            const list = map.get(key);
            if (list)
                list.push(ring);
            else
                map.set(key, [ring]);
        }
        catch {
            continue;
        }
    }
    return map;
}
function discard(ring) {
    try {
        ring.remove();
    }
    catch {
        try {
            ring.kill();
        }
        catch {
            return;
        }
    }
}
function applyColor(ring, color) {
    try {
        if (ring.getProperty(COLOR_PROP) !== color)
            ring.setProperty(COLOR_PROP, color);
    }
    catch {
        return;
    }
}
function spawn(dimension, info, color) {
    const at = { x: info.x + 0.5, y: info.y, z: info.z + 0.5 };
    try {
        applyColor(dimension.spawnEntity(RING_ENTITY, at), color);
    }
    catch {
        return;
    }
}
function isLoadedHopper(dimension, info) {
    try {
        return dimension.getBlock({ x: info.x, y: info.y, z: info.z })?.typeId === HOPPER_TYPE;
    }
    catch {
        return false;
    }
}
function reconcile(dimension, onlyKey) {
    const rings = ringsByKey(dimension);
    for (const key of registeredKeys()) {
        if (onlyKey && key !== onlyKey)
            continue;
        const info = parseKey(key);
        if (!info || info.dimensionId !== dimension.id)
            continue;
        if (!isLoadedHopper(dimension, info))
            continue;
        const list = rings.get(key);
        const color = colorOf(key);
        if (!list || list.length === 0) {
            spawn(dimension, info, color);
        }
        else {
            applyColor(list[0], color);
            for (let i = 1; i < list.length; i += 1)
                discard(list[i]);
        }
        rings.delete(key);
    }
    for (const [key, list] of rings) {
        if (onlyKey && key !== onlyKey)
            continue;
        if (isSender(key))
            continue;
        for (const ring of list)
            discard(ring);
    }
}
function reconcileKey(key) {
    const info = parseKey(key);
    if (!info)
        return;
    try {
        reconcile(world.getDimension(info.dimensionId), key);
    }
    catch {
        return;
    }
}
export function placeRing(key) {
    reconcileKey(key);
}
export function removeRing(key) {
    reconcileKey(key);
}
export function syncRings() {
    for (const id of DIMENSION_IDS) {
        try {
            reconcile(world.getDimension(id));
        }
        catch {
            continue;
        }
    }
}
export function initRingSync() {
    system.runInterval(syncRings, RING_SYNC_INTERVAL);
}
