import { EntityComponentTypes } from "@minecraft/server";
export function getContainer(player) {
    const inventory = player.getComponent(EntityComponentTypes.Inventory);
    return inventory ? inventory.container : undefined;
}
export function snapshot(player) {
    const container = getContainer(player);
    const result = [];
    if (!container) {
        return result;
    }
    for (let slot = 0; slot < container.size; slot++) {
        const item = container.getItem(slot);
        result.push(item ? { slot, typeId: item.typeId, amount: item.amount } : undefined);
    }
    return result;
}
export function consume(player, needs) {
    const container = getContainer(player);
    if (!container) {
        return false;
    }
    for (const [slot, need] of needs) {
        const item = container.getItem(slot);
        if (!item || item.typeId !== need.typeId || item.amount < need.count) {
            return false;
        }
    }
    for (const [slot, need] of needs) {
        const item = container.getItem(slot);
        if (!item) {
            continue;
        }
        if (item.amount <= need.count) {
            container.setItem(slot, undefined);
        }
        else {
            item.amount -= need.count;
            container.setItem(slot, item);
        }
    }
    return true;
}
export function giveOrDrop(player, item) {
    const container = getContainer(player);
    let leftover = item;
    if (container) {
        leftover = container.addItem(item);
    }
    if (leftover) {
        player.dimension.spawnItem(leftover, player.location);
    }
}
