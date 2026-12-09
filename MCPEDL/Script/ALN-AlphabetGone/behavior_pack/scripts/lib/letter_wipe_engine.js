import { system, world } from "@minecraft/server";
import { CONFIG, SOUNDS } from "./config.js";
import { ITEM_ENTITY_ID, LETTERS, PLAYER_ENTITY_ID, isProtectedBlockId, isProtectedEntityId, matchesLetter, pickLetter, } from "./letter_matcher.js";
let currentLetter = "";
let previousLetter;
let jobs = [];
let goneTicks = 0;
let restoring = false;
let started = false;
function floorVec(v) {
    return { x: Math.floor(v.x), y: Math.floor(v.y), z: Math.floor(v.z) };
}
function broadcastActionBar(text) {
    for (const player of world.getAllPlayers()) {
        try {
            player.onScreenDisplay.setActionBar(text);
        }
        catch {
            continue;
        }
    }
}
function broadcastSound(soundId) {
    for (const player of world.getAllPlayers()) {
        try {
            player.playSound(soundId);
        }
        catch {
            continue;
        }
    }
}
function buildShields() {
    const shields = [];
    for (const player of world.getAllPlayers()) {
        try {
            const cell = floorVec(player.location);
            shields.push({ dimensionId: player.dimension.id, x: cell.x, y: cell.y, z: cell.z });
        }
        catch {
            continue;
        }
    }
    return shields;
}
function nearPlayer(shields, dimensionId, x, y, z, below, above) {
    for (const s of shields) {
        if (s.dimensionId !== dimensionId) {
            continue;
        }
        if (Math.abs(x - s.x) > CONFIG.shieldRadius || Math.abs(z - s.z) > CONFIG.shieldRadius) {
            continue;
        }
        if (y >= s.y - below && y <= s.y + above) {
            return true;
        }
    }
    return false;
}
function createJob(dimension, x0, z0) {
    const range = dimension.heightRange;
    const minY = range.min;
    const maxY = range.max - 1;
    return {
        dimension,
        x0,
        z0,
        minY,
        maxY,
        sweepY: maxY,
        restoreY: minY,
        phase: "sweep",
        layers: new Map(),
        entities: [],
        items: [],
        deferred: [],
        retries: 0,
        lastRetryTick: 0,
        itemsSpawned: false,
    };
}
function collectTargets(job, pool, letter) {
    const x1 = job.x0 + CONFIG.chunkSize;
    const z1 = job.z0 + CONFIG.chunkSize;
    for (const entity of pool) {
        try {
            if (!entity.isValid) {
                continue;
            }
            const typeId = entity.typeId;
            if (typeId === PLAYER_ENTITY_ID) {
                continue;
            }
            const loc = entity.location;
            if (loc.x < job.x0 || loc.x >= x1 || loc.z < job.z0 || loc.z >= z1) {
                continue;
            }
            if (typeId === ITEM_ENTITY_ID) {
                const component = entity.getComponent("minecraft:item");
                const stack = component ? component.itemStack : undefined;
                if (!stack || !matchesLetter(stack.typeId, letter)) {
                    continue;
                }
                job.items.push({
                    entity,
                    stack: stack.clone(),
                    location: { x: loc.x, y: loc.y, z: loc.z },
                    removed: false,
                });
                continue;
            }
            if (!matchesLetter(typeId, letter) || isProtectedEntityId(typeId)) {
                continue;
            }
            if (entity.nameTag) {
                continue;
            }
            if (entity.getComponent("minecraft:is_tamed")) {
                continue;
            }
            job.entities.push(entity);
        }
        catch {
            continue;
        }
    }
}
function sweepLayer(job, y, shields) {
    const removed = [];
    const dimensionId = job.dimension.id;
    for (let dx = 0; dx < CONFIG.chunkSize; dx++) {
        for (let dz = 0; dz < CONFIG.chunkSize; dz++) {
            const x = job.x0 + dx;
            const z = job.z0 + dz;
            const location = { x, y, z };
            try {
                const block = job.dimension.getBlock(location);
                if (!block || block.isAir) {
                    continue;
                }
                const typeId = block.typeId;
                if (!matchesLetter(typeId, currentLetter) || isProtectedBlockId(typeId)) {
                    continue;
                }
                if (nearPlayer(shields, dimensionId, x, y, z, CONFIG.shieldBelow, CONFIG.shieldAbove)) {
                    continue;
                }
                if (block.getComponent("minecraft:inventory")) {
                    continue;
                }
                const permutation = block.permutation;
                job.dimension.setBlockType(location, "minecraft:air");
                removed.push({ x, z, permutation });
            }
            catch {
                continue;
            }
        }
    }
    if (removed.length > 0) {
        job.layers.set(y, removed);
    }
}
function removeTargetsAtOrAbove(job, floorY) {
    const remaining = [];
    for (const entity of job.entities) {
        try {
            if (!entity.isValid) {
                continue;
            }
            if (Math.floor(entity.location.y) >= floorY) {
                entity.remove();
            }
            else {
                remaining.push(entity);
            }
        }
        catch {
            continue;
        }
    }
    job.entities = remaining;
    for (const held of job.items) {
        if (held.removed || Math.floor(held.location.y) < floorY) {
            continue;
        }
        try {
            if (held.entity.isValid) {
                held.entity.remove();
            }
            held.removed = true;
        }
        catch {
            held.removed = true;
        }
    }
}
function sweepStep(job, shields) {
    let done = 0;
    while (done < CONFIG.layersPerTick && job.sweepY >= job.minY) {
        sweepLayer(job, job.sweepY, shields);
        job.sweepY -= 1;
        done += 1;
    }
    removeTargetsAtOrAbove(job, job.sweepY + 1);
    if (job.sweepY < job.minY) {
        job.phase = "hold";
    }
}
function restoreOne(job, entry, shields) {
    if (nearPlayer(shields, job.dimension.id, entry.x, entry.y, entry.z, 0, CONFIG.shieldAbove)) {
        return false;
    }
    try {
        job.dimension.setBlockPermutation({ x: entry.x, y: entry.y, z: entry.z }, entry.permutation);
        return true;
    }
    catch {
        return false;
    }
}
function spawnHeldItems(job) {
    if (job.itemsSpawned) {
        return;
    }
    job.itemsSpawned = true;
    for (const held of job.items) {
        try {
            job.dimension.spawnItem(held.stack, held.location);
        }
        catch {
            continue;
        }
    }
}
function restoreStep(job, shields) {
    let done = 0;
    while (done < CONFIG.layersPerTick && job.restoreY <= job.maxY) {
        const list = job.layers.get(job.restoreY);
        if (list) {
            for (const removed of list) {
                const entry = { x: removed.x, y: job.restoreY, z: removed.z, permutation: removed.permutation };
                if (!restoreOne(job, entry, shields)) {
                    job.deferred.push(entry);
                }
            }
            job.layers.delete(job.restoreY);
        }
        job.restoreY += 1;
        done += 1;
    }
    if (job.restoreY <= job.maxY) {
        return;
    }
    if (job.deferred.length > 0) {
        if (goneTicks - job.lastRetryTick < CONFIG.restoreRetryTicks) {
            return;
        }
        job.lastRetryTick = goneTicks;
        job.retries += 1;
        const pending = job.deferred;
        job.deferred = [];
        for (const entry of pending) {
            if (!restoreOne(job, entry, shields)) {
                job.deferred.push(entry);
            }
        }
        if (job.deferred.length > 0 && job.retries < CONFIG.restoreRetryLimit) {
            return;
        }
        job.deferred = [];
    }
    spawnHeldItems(job);
    job.phase = "done";
}
function buildJobs(letter) {
    const built = new Map();
    const pools = new Map();
    for (const player of world.getAllPlayers()) {
        try {
            const dimension = player.dimension;
            const loc = player.location;
            const x0 = Math.floor(loc.x / CONFIG.chunkSize) * CONFIG.chunkSize;
            const z0 = Math.floor(loc.z / CONFIG.chunkSize) * CONFIG.chunkSize;
            const key = dimension.id + ":" + x0 + ":" + z0;
            if (built.has(key)) {
                continue;
            }
            const job = createJob(dimension, x0, z0);
            let pool = pools.get(dimension.id);
            if (!pool) {
                pool = dimension.getEntities();
                pools.set(dimension.id, pool);
            }
            collectTargets(job, pool, letter);
            built.set(key, job);
        }
        catch {
            continue;
        }
    }
    return Array.from(built.values());
}
function beginRest() {
    jobs = [];
    restoring = false;
    system.runTimeout(() => {
        beginSpin();
    }, CONFIG.restTicks);
}
function startRestore() {
    restoring = true;
    broadcastSound(SOUNDS.back);
    for (const job of jobs) {
        job.phase = "restore";
    }
}
function startGone() {
    jobs = buildJobs(currentLetter);
    goneTicks = 0;
    restoring = false;
    broadcastActionBar("Gone!");
    broadcastSound(SOUNDS.gone);
    if (jobs.length === 0) {
        beginRest();
        return;
    }
    const handle = system.runInterval(() => {
        goneTicks += 1;
        if (goneTicks % 20 === 0) {
            if (!restoring) {
                broadcastActionBar("Gone!");
            }
        }
        const shields = buildShields();
        let sweeping = 0;
        let working = 0;
        for (const job of jobs) {
            if (job.phase === "sweep") {
                sweepStep(job, shields);
            }
            if (job.phase === "sweep") {
                sweeping += 1;
            }
            if (job.phase === "restore") {
                restoreStep(job, shields);
            }
            if (job.phase !== "done") {
                working += 1;
            }
        }
        if (!restoring && sweeping === 0 && goneTicks >= CONFIG.goneWindowTicks) {
            startRestore();
        }
        if (restoring && working === 0) {
            system.clearRun(handle);
            beginRest();
        }
    }, 1);
}
function showCountdown(seconds) {
    broadcastActionBar(currentLetter + " - Gone in " + seconds + "s");
    broadcastSound(SOUNDS.count);
}
function beginReveal() {
    currentLetter = pickLetter(previousLetter);
    previousLetter = currentLetter;
    let remaining = CONFIG.revealSeconds;
    showCountdown(remaining);
    const handle = system.runInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
            system.clearRun(handle);
            startGone();
            return;
        }
        showCountdown(remaining);
    }, 20);
}
function beginSpin() {
    broadcastActionBar("Spinning...");
    const handle = system.runInterval(() => {
        const flicker = LETTERS.charAt(Math.floor(Math.random() * LETTERS.length));
        broadcastActionBar("Spinning... " + flicker);
        broadcastSound(SOUNDS.spin);
    }, CONFIG.spinStepTicks);
    system.runTimeout(() => {
        system.clearRun(handle);
        beginReveal();
    }, CONFIG.spinTicks);
}
export function startCycle() {
    if (started) {
        return;
    }
    started = true;
    jobs = [];
    restoring = false;
    beginSpin();
}
