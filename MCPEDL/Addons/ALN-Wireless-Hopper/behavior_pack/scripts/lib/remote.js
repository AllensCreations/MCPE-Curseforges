import { world, system, ItemStack } from "@minecraft/server";
import { HOPPER_TYPE, LINKED_ID, RECEIVER_TYPES, REMOTE_ID } from "./constants.js";
import { notify } from "./feedback.js";
import { decodeSender, encodeSender } from "./lore.js";
import { colorName, getReceivers, isReceiver, isSender, makeKey, parseKey, registerHopper, removeHopper, toggleReceiver, } from "./registry.js";
import { clearFilter, getFilter, prettyItem, toggleFilter } from "./filters.js";
import { refreshRings } from "./ring_entity.js";
function safeBlock(dimension, loc) {
    try {
        return dimension.getBlock(loc);
    }
    catch {
        return undefined;
    }
}
function setHeld(player, item) {
    const container = player.getComponent("inventory")?.container;
    if (!container)
        return;
    container.setItem(player.selectedSlotIndex, item);
}
function blankRemote() {
    return new ItemStack(REMOTE_ID, 1);
}
function register(ctx) {
    const block = safeBlock(ctx.dimension, ctx.loc);
    if (!block || block.typeId !== HOPPER_TYPE) {
        notify(ctx.player, "That Hopper is gone.", "error");
        return;
    }
    const key = makeKey(ctx.dimension.id, ctx.loc.x, ctx.loc.y, ctx.loc.z);
    const status = registerHopper(key);
    if (status === "chain") {
        notify(ctx.player, "That Hopper is a receiver, so it cannot send.", "error");
        return;
    }
    if (status === "limit") {
        notify(ctx.player, "The world has the maximum number of registered Hoppers.", "error");
        return;
    }
    refreshRings();
    const linked = new ItemStack(LINKED_ID, 1);
    linked.setLore(encodeSender(key));
    setHeld(ctx.player, linked);
    const count = getReceivers(key).length;
    notify(ctx.player, `Hopper registered with a ${colorName(key)} band (${count} linked). Right-click containers to link them.`, "ok");
}
function unregister(ctx) {
    const key = makeKey(ctx.dimension.id, ctx.loc.x, ctx.loc.y, ctx.loc.z);
    const old = getReceivers(key);
    removeHopper(key);
    for (const receiver of old) {
        if (!isReceiver(receiver))
            clearFilter(receiver);
    }
    refreshRings();
    setHeld(ctx.player, blankRemote());
    notify(ctx.player, "Hopper unregistered and its links cleared. Right-click a Hopper to register it.", "warn");
}
function bind(ctx, senderKey) {
    const info = parseKey(senderKey);
    if (!info) {
        setHeld(ctx.player, blankRemote());
        notify(ctx.player, "This Remote has no valid Hopper. It was cleared.", "error");
        return;
    }
    if (!isSender(senderKey)) {
        setHeld(ctx.player, blankRemote());
        notify(ctx.player, "That Hopper is no longer registered. Remote cleared.", "error");
        return;
    }
    let senderBlock;
    try {
        senderBlock = world.getDimension(info.dimensionId).getBlock({ x: info.x, y: info.y, z: info.z });
    }
    catch {
        senderBlock = undefined;
    }
    if (!senderBlock) {
        notify(ctx.player, "The registered Hopper is not loaded right now.", "warn");
        return;
    }
    if (senderBlock.typeId !== HOPPER_TYPE) {
        removeHopper(senderKey);
        setHeld(ctx.player, blankRemote());
        notify(ctx.player, "The registered Hopper no longer exists. Remote cleared.", "error");
        return;
    }
    const target = safeBlock(ctx.dimension, ctx.loc);
    if (!target || !RECEIVER_TYPES.has(target.typeId)) {
        notify(ctx.player, "That is not a Chest, Barrel or Hopper.", "error");
        return;
    }
    const targetKey = makeKey(ctx.dimension.id, ctx.loc.x, ctx.loc.y, ctx.loc.z);
    const result = toggleReceiver(senderKey, targetKey);
    if (result === "removed" && !isReceiver(targetKey))
        clearFilter(targetKey);
    refreshRings();
    const count = getReceivers(senderKey).length;
    switch (result) {
        case "added":
            notify(ctx.player, `Receiver linked (${count} total).`, "ok");
            break;
        case "removed":
            notify(ctx.player, `Receiver unlinked (${count} total).`, "warn");
            break;
        case "full":
            notify(ctx.player, "This Hopper has the maximum number of receivers.", "error");
            break;
        case "limit":
            notify(ctx.player, "The world has the maximum number of registered Hoppers.", "error");
            break;
        case "self":
            notify(ctx.player, "A Hopper cannot be its own receiver.", "error");
            break;
        default:
            notify(ctx.player, "A sending Hopper cannot be a receiver, and a receiver cannot send.", "error");
            break;
    }
}
function receiverLine(key) {
    const info = parseKey(key);
    if (!info)
        return key;
    let type = "not loaded";
    try {
        const block = world.getDimension(info.dimensionId).getBlock({ x: info.x, y: info.y, z: info.z });
        if (block)
            type = prettyItem(block.typeId);
    }
    catch {
        type = "not loaded";
    }
    const filter = getFilter(key);
    const suffix = filter.length > 0 ? ` (only ${filter.map(prettyItem).join(", ")})` : "";
    return `${type} at ${info.x} ${info.y} ${info.z}${suffix}`;
}
function preview(ctx, senderKey) {
    const receivers = getReceivers(senderKey);
    const title = `${colorName(senderKey)} Hopper: ${receivers.length} linked`;
    const lines = [`§b${title}`];
    receivers.slice(0, 12).forEach((key, index) => lines.push(`§7${index + 1}. ${receiverLine(key)}`));
    if (receivers.length > 12)
        lines.push(`§7...and ${receivers.length - 12} more`);
    try {
        ctx.player.sendMessage(lines.join("\n"));
    }
    catch {
        return;
    }
    notify(ctx.player, title, "ok");
}
function setFilter(ctx, receiverKey) {
    const container = ctx.player.getComponent("inventory")?.container;
    if (!container)
        return;
    const item = container.getItem((ctx.player.selectedSlotIndex + 1) % 9);
    const current = getFilter(receiverKey);
    if (item && item.typeId === REMOTE_ID) {
        clearFilter(receiverKey);
        notify(ctx.player, "Filter cleared. This container accepts everything.", "warn");
        return;
    }
    if (!item || item.typeId === LINKED_ID) {
        const text = current.length > 0 ? current.map(prettyItem).join(", ") : "everything";
        notify(ctx.player, `Accepts ${text}. Put an item in the next hotbar slot to change it.`, "warn");
        return;
    }
    const result = toggleFilter(receiverKey, item.typeId);
    if (result === "full") {
        notify(ctx.player, "This container already has the maximum number of filter items.", "error");
        return;
    }
    const verb = result === "added" ? "now accepts" : "no longer filters";
    notify(ctx.player, `This container ${verb} ${prettyItem(item.typeId)}.`, "ok");
}
export function initRemote() {
    world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
        if (!event.isFirstEvent)
            return;
        const held = event.itemStack;
        if (!held)
            return;
        const isBlank = held.typeId === REMOTE_ID;
        const isLinked = held.typeId === LINKED_ID;
        if (!isBlank && !isLinked)
            return;
        const block = event.block;
        const typeId = block.typeId;
        if (!RECEIVER_TYPES.has(typeId))
            return;
        const player = event.player;
        const dimension = block.dimension;
        const loc = { x: block.location.x, y: block.location.y, z: block.location.z };
        const ctx = { player, dimension, loc };
        const isHopper = typeId === HOPPER_TYPE;
        const senderKey = isLinked ? decodeSender(held.getLore()) : undefined;
        event.cancel = true;
        if (!senderKey) {
            if (isHopper)
                system.run(() => register(ctx));
            else
                system.run(() => notify(player, "Right-click a Hopper with the Remote first.", "warn"));
            return;
        }
        const key = makeKey(dimension.id, loc.x, loc.y, loc.z);
        const sneaking = player.isSneaking;
        if (isHopper && key === senderKey)
            system.run(() => (sneaking ? preview(ctx, senderKey) : unregister(ctx)));
        else if (sneaking && isReceiver(key))
            system.run(() => setFilter(ctx, key));
        else
            system.run(() => bind(ctx, senderKey));
    });
}
