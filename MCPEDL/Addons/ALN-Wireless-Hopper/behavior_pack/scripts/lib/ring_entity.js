import { world, system } from "@minecraft/server";
import { BARREL_RING_ENTITY, CHEST_RING_ENTITY, COLOR_PROP, RING_ENTITY, RING_SYNC_INTERVAL, } from "./constants.js";
import { colorOf, getReceivers, makeKey, parseKey, registeredKeys } from "./registry.js";
const DIMENSION_IDS = ["minecraft:overworld", "minecraft:nether", "minecraft:the_end"];
const RING_TYPES = [RING_ENTITY, CHEST_RING_ENTITY, BARREL_RING_ENTITY];
function entityFor(blockType) {
    if (blockType === "minecraft:hopper")
        return RING_ENTITY;
    if (blockType === "minecraft:chest" || blockType === "minecraft:trapped_chest")
        return CHEST_RING_ENTITY;
    if (blockType === "minecraft:barrel")
        return BARREL_RING_ENTITY;
    return undefined;
}
function wantedBands() {
    const wanted = new Map();
    const senders = registeredKeys();
    for (const sender of senders) {
        const info = parseKey(sender);
        if (info)
            wanted.set(sender, { info, color: colorOf(sender) });
    }
    for (const sender of senders) {
        const color = colorOf(sender);
        for (const receiver of getReceivers(sender)) {
            if (wanted.has(receiver))
                continue;
            const info = parseKey(receiver);
            if (info)
                wanted.set(receiver, { info, color });
        }
    }
    return wanted;
}
function ringKey(dimensionId, ring) {
    const location = ring.location;
    return makeKey(dimensionId, Math.floor(location.x), Math.round(location.y), Math.floor(location.z));
}
function foundByKey(dimension) {
    const map = new Map();
    for (const type of RING_TYPES) {
        let rings;
        try {
            rings = dimension.getEntities({ type });
        }
        catch {
            continue;
        }
        for (const ring of rings) {
            try {
                const key = ringKey(dimension.id, ring);
                const list = map.get(key);
                if (list)
                    list.push({ ring, type });
                else
                    map.set(key, [{ ring, type }]);
            }
            catch {
                continue;
            }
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
function spawn(dimension, info, type, color) {
    const at = { x: info.x + 0.5, y: info.y, z: info.z + 0.5 };
    try {
        applyColor(dimension.spawnEntity(type, at), color);
    }
    catch {
        return;
    }
}
function blockTypeAt(dimension, info) {
    try {
        return dimension.getBlock({ x: info.x, y: info.y, z: info.z })?.typeId;
    }
    catch {
        return undefined;
    }
}
function reconcile(dimension) {
    const wanted = wantedBands();
    const found = foundByKey(dimension);
    for (const [key, want] of wanted) {
        if (want.info.dimensionId !== dimension.id)
            continue;
        const blockType = blockTypeAt(dimension, want.info);
        if (blockType === undefined)
            continue;
        const list = found.get(key) ?? [];
        found.delete(key);
        const type = entityFor(blockType);
        if (!type) {
            for (const entry of list)
                discard(entry.ring);
            continue;
        }
        let keep;
        for (const entry of list) {
            if (!keep && entry.type === type)
                keep = entry;
            else
                discard(entry.ring);
        }
        if (keep)
            applyColor(keep.ring, want.color);
        else
            spawn(dimension, want.info, type, want.color);
    }
    for (const [key, list] of found) {
        if (wanted.has(key))
            continue;
        for (const entry of list)
            discard(entry.ring);
    }
}
export function refreshRings() {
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
    system.runInterval(refreshRings, RING_SYNC_INTERVAL);
}
