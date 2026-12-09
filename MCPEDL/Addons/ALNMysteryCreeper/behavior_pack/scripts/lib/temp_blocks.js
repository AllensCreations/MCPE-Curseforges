import { system, world } from "@minecraft/server";
const KEY = "aln:mc_temp";
const CHUNK = 30000;
const MAX_ENTRIES = 600;
const MOB_LIFETIME_MS = 5 * 60 * 1000;
export const MOB_TAG = "aln_mc";
export const EXPIRY_KEY = "aln:mc_expires";
let entries = [];
let queued = false;
function save() {
    if (queued)
        return;
    queued = true;
    system.run(() => {
        queued = false;
        const text = JSON.stringify(entries);
        const parts = Math.ceil(text.length / CHUNK);
        for (let i = 0; i < parts; i++)
            world.setDynamicProperty(`${KEY}_${i}`, text.slice(i * CHUNK, (i + 1) * CHUNK));
        world.setDynamicProperty(KEY, parts);
    });
}
function load() {
    try {
        const parts = world.getDynamicProperty(KEY);
        if (typeof parts !== "number")
            return;
        let text = "";
        for (let i = 0; i < parts; i++)
            text += world.getDynamicProperty(`${KEY}_${i}`);
        entries = entries.concat(JSON.parse(text));
    }
    catch {
        return;
    }
}
export function track(dimension, x, z, ys, placed, restore, ms) {
    if (entries.length >= MAX_ENTRIES)
        return false;
    entries.push([dimension.id, x, z, ys, placed, restore, Date.now() + ms]);
    save();
    return true;
}
export function placeTracked(dimension, position, block, restore, ticks) {
    try {
        const target = dimension.getBlock(position);
        if (!target)
            return;
        if (track(dimension, target.location.x, target.location.z, [target.location.y], block, restore, ticks * 50))
            target.setType(block);
    }
    catch {
        return;
    }
}
function matches(typeId, placed) {
    return typeId === placed || (placed === "minecraft:anvil" && /^minecraft:(chipped|damaged)_anvil$/.test(typeId));
}
function restoreDue() {
    const now = Date.now();
    let changed = false;
    entries = entries.filter((entry) => {
        const [dimensionId, x, z, ys, placed, restore, due] = entry;
        if (due > now)
            return true;
        const waiting = ys.filter((y) => {
            try {
                const block = world.getDimension(dimensionId).getBlock({ x, y, z });
                if (!block)
                    return true;
                if (matches(block.typeId, placed) || (restore !== "minecraft:air" && block.isAir))
                    block.setType(restore);
                return false;
            }
            catch {
                return true;
            }
        });
        changed = changed || waiting.length !== ys.length;
        entry[3] = waiting;
        return waiting.length > 0;
    });
    if (changed)
        save();
}
function expireMobs() {
    for (const id of ["overworld", "nether", "the_end"]) {
        try {
            for (const mob of world.getDimension(id).getEntities({ tags: [MOB_TAG] })) {
                const expires = mob.getDynamicProperty(EXPIRY_KEY);
                if (typeof expires === "number" && expires < Date.now() && !mob.nameTag)
                    mob.remove();
            }
        }
        catch {
            continue;
        }
    }
}
export const mobExpiry = () => Date.now() + MOB_LIFETIME_MS;
export function startCleanup() {
    load();
    system.runInterval(restoreDue, 20);
    system.runInterval(expireMobs, 200);
}
