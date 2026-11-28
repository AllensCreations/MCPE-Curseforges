import { ActionFormData } from "@minecraft/server-ui";
import { PAINTABLE, DOOR_NAMES, TRAPDOOR_NAMES, isDoorItem, isTrapdoorItem, metalKind, vanillaDoorIndex, vanillaTrapdoorIndex, itemLabel, iconFor, } from "./palette.js";
import { snapshot, consume, giveOrDrop } from "./inventory_utils.js";
import { createPaintedDoorItem, createPaintedTrapdoorItem } from "./painted_block_handler.js";
const SCREEN_KEY = "ALNPAINTER";
const SLOT_KEY = "ALNSLOT";
const ROWS = [
    [9, 10, 11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24, 25, 26],
    [27, 28, 29, 30, 31, 32, 33, 34, 35],
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
];
const sessions = new Map();
function getSession(player) {
    let session = sessions.get(player.id);
    if (!session) {
        session = { selected: "door" };
        sessions.set(player.id, session);
    }
    return session;
}
function isTrapMode(session) {
    return session.door !== undefined && isTrapdoorItem(session.door.typeId);
}
function stillValid(slots, selection) {
    if (!selection) {
        return false;
    }
    const info = slots[selection.slot];
    return info !== undefined && info.typeId === selection.typeId;
}
function refresh(session, slots) {
    if (!stillValid(slots, session.door)) {
        session.door = undefined;
    }
    if (!stillValid(slots, session.bottom)) {
        session.bottom = undefined;
    }
    if (!stillValid(slots, session.top) || isTrapMode(session)) {
        session.top = undefined;
    }
}
function labelOf(selection, fallback) {
    return selection ? itemLabel(selection.typeId) : fallback;
}
function mark(session, name) {
    return session.selected === name ? "§l§a> " : "§l";
}
function resultLine(session) {
    if (!session.door) {
        return "§cAdd a door or trapdoor first";
    }
    if (isTrapMode(session)) {
        return "§bPainted trapdoor §f(" + labelOf(session.bottom, "Vanilla") + ")";
    }
    return "§bPainted door §f(" + labelOf(session.bottom, "Vanilla") + " / " + labelOf(session.top, "Vanilla") + ")";
}
function buildBody(session) {
    const target = session.selected === "door" ? "a door or trapdoor" : "a block";
    return [
        "§fSelected slot is marked >. Tap an item below to put " + target + " in it.",
        "§bResult: §f" + resultLine(session),
        "§fPainting uses 1 door or trapdoor and 1 of each chosen block.",
    ].join("\n");
}
function iconOf(selection) {
    return selection ? iconFor(selection.typeId) : undefined;
}
function nextSlot(session, name) {
    if (name === "door") {
        return "bottom";
    }
    if (name === "bottom" && !isTrapMode(session)) {
        return "top";
    }
    return name;
}
function assign(session, info) {
    const selection = { slot: info.slot, typeId: info.typeId };
    if (isDoorItem(info.typeId) || isTrapdoorItem(info.typeId)) {
        session.door = selection;
        if (isTrapdoorItem(info.typeId)) {
            session.top = undefined;
        }
        session.selected = "bottom";
        return;
    }
    if (PAINTABLE[info.typeId] === undefined) {
        return;
    }
    let target = session.selected === "door" ? "bottom" : session.selected;
    if (target === "top" && isTrapMode(session)) {
        target = "bottom";
    }
    session[target] = selection;
    session.selected = nextSlot(session, target);
}
function pressSlot(session, name) {
    if (name === "top" && isTrapMode(session)) {
        return;
    }
    if (session.selected === name && session[name]) {
        session[name] = undefined;
        return;
    }
    session.selected = name;
}
function addNeed(needs, selection) {
    if (!selection) {
        return;
    }
    const current = needs.get(selection.slot);
    if (current) {
        current.count += 1;
    }
    else {
        needs.set(selection.slot, { typeId: selection.typeId, count: 1 });
    }
}
function paint(player, session) {
    const door = session.door;
    if (!door) {
        player.sendMessage("§cPut a door or trapdoor in the first slot.");
        return;
    }
    const needs = new Map();
    addNeed(needs, door);
    addNeed(needs, session.bottom);
    if (!isTrapMode(session)) {
        addNeed(needs, session.top);
    }
    if (!consume(player, needs)) {
        player.sendMessage("§cYour inventory changed. Pick the items again.");
        return;
    }
    const kind = metalKind(door.typeId);
    let result;
    if (isTrapMode(session)) {
        const entry = session.bottom ? PAINTABLE[session.bottom.typeId] : undefined;
        result = createPaintedTrapdoorItem(kind, entry ? entry.trap : vanillaTrapdoorIndex(kind));
    }
    else {
        const bottom = session.bottom ? PAINTABLE[session.bottom.typeId] : undefined;
        const top = session.top ? PAINTABLE[session.top.typeId] : undefined;
        result = createPaintedDoorItem(kind, bottom ? bottom.door : vanillaDoorIndex(kind, "lower"), top ? top.door : vanillaDoorIndex(kind, "upper"));
    }
    giveOrDrop(player, result);
    player.sendMessage("§aPainted item ready.");
    session.door = undefined;
    session.bottom = undefined;
    session.top = undefined;
    session.selected = "door";
}
async function showMain(player) {
    const session = getSession(player);
    const slots = snapshot(player);
    refresh(session, slots);
    const trap = isTrapMode(session);
    const form = new ActionFormData();
    form.title("§l§bDoor Painter§r " + SCREEN_KEY);
    form.body(buildBody(session));
    form.button(SLOT_KEY + mark(session, "door") + "§eDoor\n§f" + labelOf(session.door, "Empty"), iconOf(session.door));
    form.button(SLOT_KEY + mark(session, "bottom") + "§a" + (trap ? "Block\n§fTop view: " : "Bottom\n§f") + labelOf(session.bottom, "Vanilla"), iconOf(session.bottom));
    form.button(SLOT_KEY + mark(session, "top") + (trap ? "§cUnused\n§fTrapdoor" : "§dTop\n§f" + labelOf(session.top, "Vanilla")), trap ? undefined : iconOf(session.top));
    form.button(SLOT_KEY + "§l" + (session.door ? "§bResult\n§fTake it" : "§cResult\n§fNeeds a door"), iconOf(session.door));
    for (let row = 0; row < ROWS.length; row++) {
        for (const slot of ROWS[row]) {
            const info = slots[slot];
            const icon = info ? iconFor(info.typeId) : undefined;
            const count = info && icon !== undefined && info.amount > 1 ? "§f" + info.amount : "";
            form.button("ALNR" + row + count, icon);
        }
    }
    const response = await form.show(player);
    if (response.canceled || response.selection === undefined) {
        return;
    }
    const choice = response.selection;
    if (choice === 0) {
        pressSlot(session, "door");
    }
    else if (choice === 1) {
        pressSlot(session, "bottom");
    }
    else if (choice === 2) {
        pressSlot(session, "top");
    }
    else if (choice === 3) {
        paint(player, session);
    }
    else {
        const flat = ROWS.reduce((all, row) => all.concat(row), []);
        const slot = flat[choice - 4];
        const info = slot === undefined ? undefined : snapshot(player)[slot];
        if (info) {
            assign(session, info);
        }
    }
    await showMain(player);
}
export function registerPainterBlock(registry) {
    registry.registerCustomComponent("aln:door_painter_use", {
        onPlayerInteract(event) {
            const player = event.player;
            if (player) {
                showMain(player).catch(() => undefined);
            }
        },
    });
}
export const PAINTER_NAME_COUNT = DOOR_NAMES.length + TRAPDOOR_NAMES.length;
