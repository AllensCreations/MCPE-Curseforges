import { world, system } from "@minecraft/server";
import { HOPPER_COOLDOWN, HOPPER_TYPE, SEND_INTERVAL } from "./constants.js";
import { distribute } from "./distribute.js";
import { isLocked } from "./hopper_state.js";
import { hasHoppers, parseKey, registeredKeys, removeHopper } from "./registry.js";
const cooldowns = new Map();
let now = 0;
function drain(senderKey) {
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
    if (isLocked(block))
        return;
    if ((cooldowns.get(senderKey) ?? 0) > now)
        return;
    const container = block.getComponent("inventory")?.container;
    if (!container)
        return;
    for (let slot = 0; slot < container.size; slot += 1) {
        const item = container.getItem(slot);
        if (!item)
            continue;
        const one = item.clone();
        one.amount = 1;
        const result = distribute(senderKey, one);
        if (result.receivers === 0)
            return;
        if (result.accepted === 0)
            continue;
        if (item.amount > 1) {
            item.amount -= 1;
            container.setItem(slot, item);
        }
        else {
            container.setItem(slot, undefined);
        }
        cooldowns.set(senderKey, now + HOPPER_COOLDOWN);
        return;
    }
}
export function initSenderLoop() {
    system.runInterval(() => {
        now += 1;
        if (!hasHoppers())
            return;
        for (const senderKey of registeredKeys()) {
            try {
                drain(senderKey);
            }
            catch {
                continue;
            }
        }
    }, SEND_INTERVAL);
}
