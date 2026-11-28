import { world, system } from "@minecraft/server";
import { HOPPER_TYPE, RING_INTERVAL, SEND_INTERVAL } from "./constants.js";
import { distribute } from "./distribute.js";
import { isLocked } from "./hopper_state.js";
import { hasLinks, linkedHopperKeys, parseKey, removeHopper } from "./registry.js";
import { spawnRing } from "./ring.js";
function drain(senderKey, showRing) {
    const info = parseKey(senderKey);
    if (!info) {
        removeHopper(senderKey);
        return;
    }
    let block;
    try {
        block = world.getDimension(info.dimensionId).getBlock({ x: info.x, y: info.y, z: info.z });
    }
    catch {
        return;
    }
    if (!block)
        return;
    if (block.typeId !== HOPPER_TYPE) {
        removeHopper(senderKey);
        return;
    }
    if (showRing)
        spawnRing(block);
    if (isLocked(block))
        return;
    const container = block.getComponent("inventory")?.container;
    if (!container)
        return;
    for (let slot = 0; slot < container.size; slot += 1) {
        const item = container.getItem(slot);
        if (!item)
            continue;
        const result = distribute(senderKey, item);
        if (result.receivers === 0)
            return;
        if (result.accepted === 0)
            continue;
        if (result.remaining > 0) {
            item.amount = result.remaining;
            container.setItem(slot, item);
        }
        else {
            container.setItem(slot, undefined);
        }
    }
}
export function initSenderLoop() {
    let ticks = 0;
    system.runInterval(() => {
        ticks += 1;
        if (!hasLinks())
            return;
        const showRing = ticks % RING_INTERVAL === 0;
        for (const senderKey of linkedHopperKeys()) {
            try {
                drain(senderKey, showRing);
            }
            catch {
                continue;
            }
        }
    }, SEND_INTERVAL);
}
