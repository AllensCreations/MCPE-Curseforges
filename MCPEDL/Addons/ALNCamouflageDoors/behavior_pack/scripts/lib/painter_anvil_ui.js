import { ActionFormData } from "@minecraft/server-ui";
import { PAINTABLE, isDoorItem, isTrapdoorItem, metalKind, vanillaDoorIndex, vanillaTrapdoorIndex, itemLabel, iconFor, } from "./itemCatalog.js";
import { snapshot, consume, giveOrDrop } from "./inventory_utils.js";
import { createPaintedDoorItem, createPaintedTrapdoorItem } from "./painted_block_handler.js";
const SCREEN_ID = "ALNPAINTER";
const FLAG_SLOT = "|SLOT";
const FLAG_SEL = "|SEL";
const FLAG_UNUSED = "|UNUSED";
const SLOT_COUNT = 4;
const ROWS = [
    [9, 10, 11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24, 25, 26],
    [27, 28, 29, 30, 31, 32, 33, 34, 35],
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
];
const FLAT_ORDER = ROWS.reduce((all, row) => all.concat(row), []);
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
function summary(session) {
    if (!session.door) {
        return "Tap a slot, then tap an item below";
    }
    if (isTrapMode(session)) {
        return labelOf(session.door, "") + " + " + labelOf(session.bottom, "Vanilla");
    }
    return labelOf(session.door, "") + " + " + labelOf(session.bottom, "Vanilla") + " / " + labelOf(session.top, "Vanilla");
}
function pad(text, width) {
    let padded = text;
    while (padded.length < width) {
        padded += " ";
    }
    return padded.slice(0, width);
}
function slotText(session, name, caption, unused) {
    const selected = name !== "result" && session.selected === name;
    return pad(caption, 8) + FLAG_SLOT + (selected ? FLAG_SEL : "") + (unused ? FLAG_UNUSED : "");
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
        return;
    }
    const needs = new Map();
    addNeed(needs, door);
    addNeed(needs, session.bottom);
    if (!isTrapMode(session)) {
        addNeed(needs, session.top);
    }
    if (!consume(player, needs)) {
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
    player.playSound("random.anvil_use");
    session.door = undefined;
    session.bottom = undefined;
    session.top = undefined;
    session.selected = "door";
}
function buildForm(session, slots) {
    const trap = isTrapMode(session);
    const form = new ActionFormData();
    form.title(SCREEN_ID);
    form.body(summary(session));
    form.button(slotText(session, "door", "Door", false), iconOf(session.door));
    form.button(slotText(session, "bottom", trap ? "Block" : "Bottom", false), iconOf(session.bottom));
    form.button(slotText(session, "top", trap ? "Unused" : "Top", trap), trap ? undefined : iconOf(session.top));
    form.button(slotText(session, "result", "Result", false), session.door ? iconOf(session.door) : undefined);
    for (let row = 0; row < ROWS.length; row++) {
        for (const slot of ROWS[row]) {
            const info = slots[slot];
            const icon = info ? iconFor(info.typeId) : undefined;
            const count = info && icon !== undefined && info.amount > 1 ? String(info.amount) : "";
            form.button(count + "|R" + row, icon);
        }
    }
    return form;
}
async function runScreen(player) {
    const session = getSession(player);
    while (true) {
        const slots = snapshot(player);
        refresh(session, slots);
        const response = await buildForm(session, slots).show(player);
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
            const slot = FLAT_ORDER[choice - SLOT_COUNT];
            const info = slot === undefined ? undefined : snapshot(player)[slot];
            if (info) {
                assign(session, info);
            }
        }
    }
}
export function registerPainterBlock(registry) {
    registry.registerCustomComponent("aln:door_painter_use", {
        onPlayerInteract(event) {
            const player = event.player;
            if (player) {
                runScreen(player).catch(() => undefined);
            }
        },
    });
}
