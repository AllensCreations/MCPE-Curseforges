import { system, world } from "@minecraft/server";
import { BOT_TYPE_ID, engage, randomRange, registerBot } from "./bot_state.js";
import { SOUND_ALERT } from "./reward_handler.js";
export const EVENT_CONFIG = {
    checkIntervalTicks: 200,
    chancePercent: 35,
    firstDelayMinMs: 60000,
    firstDelayMaxMs: 120000,
    gapMinMs: 180000,
    gapMaxMs: 360000,
    retryMs: 30000,
    spawnHeight: 10,
    landDistance: 3.5,
    scanRadius: 48,
    maxBotsNearPlayer: 1,
    descendTimeoutMs: 20000,
};
export const PROP_NEXT_EVENT = "aln_trivia:next_event";
let started = false;
function getNextEvent(player) {
    const value = player.getDynamicProperty(PROP_NEXT_EVENT);
    return typeof value === "number" ? value : undefined;
}
function setNextEvent(player, atMs) {
    try {
        player.setDynamicProperty(PROP_NEXT_EVENT, atMs);
    }
    catch {
        return;
    }
}
function botsNear(player) {
    try {
        return player.dimension.getEntities({
            type: BOT_TYPE_ID,
            location: player.location,
            maxDistance: EVENT_CONFIG.scanRadius,
        }).length;
    }
    catch {
        return EVENT_CONFIG.maxBotsNearPlayer;
    }
}
function columnClear(player, x, z, fromY, toY) {
    try {
        for (let y = Math.floor(fromY); y <= Math.ceil(toY); y++) {
            const block = player.dimension.getBlock({ x, y, z });
            if (!block || !block.typeId.endsWith("air")) {
                return false;
            }
        }
        return true;
    }
    catch {
        return false;
    }
}
function spawnEventBot(player) {
    const base = player.location;
    const angle = Math.random() * Math.PI * 2;
    const offsetX = Math.cos(angle) * EVENT_CONFIG.landDistance;
    const offsetZ = Math.sin(angle) * EVENT_CONFIG.landDistance;
    const spawnAt = {
        x: base.x + offsetX,
        y: base.y + EVENT_CONFIG.spawnHeight,
        z: base.z + offsetZ,
    };
    if (!columnClear(player, spawnAt.x, spawnAt.z, base.y + 1, spawnAt.y + 2)) {
        return false;
    }
    try {
        const bot = player.dimension.spawnEntity(BOT_TYPE_ID, spawnAt);
        const state = registerBot(bot);
        state.offsetX = offsetX;
        state.offsetZ = offsetZ;
        state.angle = Math.atan2(offsetZ, offsetX);
        engage(state, "descend", player, EVENT_CONFIG.descendTimeoutMs);
    }
    catch {
        return false;
    }
    try {
        player.playSound(SOUND_ALERT, { volume: 1, pitch: 1 });
    }
    catch {
        return true;
    }
    player.sendMessage("§b§lALN:TriviaBot§r §7A game-show host is hovering down from the sky...");
    return true;
}
function rollEvents() {
    const now = Date.now();
    for (const player of world.getAllPlayers()) {
        const next = getNextEvent(player);
        if (next === undefined) {
            setNextEvent(player, now + randomRange(EVENT_CONFIG.firstDelayMinMs, EVENT_CONFIG.firstDelayMaxMs));
            continue;
        }
        if (now < next) {
            continue;
        }
        if (Math.random() * 100 >= EVENT_CONFIG.chancePercent || botsNear(player) >= EVENT_CONFIG.maxBotsNearPlayer) {
            setNextEvent(player, now + EVENT_CONFIG.retryMs);
            continue;
        }
        if (spawnEventBot(player)) {
            setNextEvent(player, now + randomRange(EVENT_CONFIG.gapMinMs, EVENT_CONFIG.gapMaxMs));
        }
        else {
            setNextEvent(player, now + EVENT_CONFIG.retryMs);
        }
    }
}
export function startEventSpawner() {
    if (started) {
        return;
    }
    started = true;
    system.runInterval(rollEvents, EVENT_CONFIG.checkIntervalTicks);
}
