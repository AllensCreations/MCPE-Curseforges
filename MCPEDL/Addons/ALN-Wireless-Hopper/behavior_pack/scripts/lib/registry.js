import { world } from "@minecraft/server";
import { DIM_CODES, MAX_HOPPERS, MAX_RECEIVERS, PROP_COLORS, PROP_LINKS, RING_COLOR_NAMES } from "./constants.js";
let cache;
function load() {
    if (cache)
        return cache;
    let raw;
    try {
        raw = world.getDynamicProperty(PROP_LINKS);
    }
    catch {
        raw = undefined;
    }
    let parsed = {};
    if (typeof raw === "string") {
        try {
            parsed = JSON.parse(raw);
        }
        catch {
            parsed = {};
        }
    }
    const links = {};
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [key, value] of Object.entries(parsed)) {
            if (Array.isArray(value)) {
                links[key] = value.filter((entry) => typeof entry === "string");
            }
        }
    }
    cache = links;
    return links;
}
function save() {
    try {
        world.setDynamicProperty(PROP_LINKS, JSON.stringify(load()));
    }
    catch {
        return;
    }
}
export function makeKey(dimensionId, x, y, z) {
    const code = DIM_CODES[dimensionId] ?? dimensionId;
    return `${code}|${x}|${y}|${z}`;
}
export function blockKey(block) {
    const location = block.location;
    return makeKey(block.dimension.id, location.x, location.y, location.z);
}
export function parseKey(key) {
    const parts = key.split("|");
    if (parts.length !== 4)
        return undefined;
    const entry = Object.entries(DIM_CODES).find(([, code]) => code === parts[0]);
    const dimensionId = entry ? entry[0] : parts[0];
    const x = Number(parts[1]);
    const y = Number(parts[2]);
    const z = Number(parts[3]);
    if (![x, y, z].every(Number.isFinite))
        return undefined;
    return { dimensionId, x, y, z };
}
export function getReceivers(senderKey) {
    return (load()[senderKey] ?? []).slice();
}
export function hasHoppers() {
    return Object.keys(load()).length > 0;
}
export function registeredKeys() {
    return Object.keys(load());
}
let colorCache;
function loadColors() {
    if (colorCache)
        return colorCache;
    let parsed = {};
    try {
        const raw = world.getDynamicProperty(PROP_COLORS);
        if (typeof raw === "string")
            parsed = JSON.parse(raw);
    }
    catch {
        parsed = {};
    }
    const colors = {};
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [key, value] of Object.entries(parsed)) {
            if (typeof value === "number" && Number.isInteger(value) && value >= 0 && value < RING_COLOR_NAMES.length) {
                colors[key] = value;
            }
        }
    }
    colorCache = colors;
    return colors;
}
function saveColors() {
    try {
        world.setDynamicProperty(PROP_COLORS, JSON.stringify(loadColors()));
    }
    catch {
        return;
    }
}
function pickColor() {
    const used = new Array(RING_COLOR_NAMES.length).fill(0);
    const colors = loadColors();
    for (const key of Object.keys(load())) {
        const color = colors[key];
        if (color !== undefined)
            used[color] += 1;
    }
    let best = 0;
    for (let i = 1; i < used.length; i += 1) {
        if (used[i] < used[best])
            best = i;
    }
    return best;
}
export function colorOf(key) {
    const colors = loadColors();
    const existing = colors[key];
    if (existing !== undefined)
        return existing;
    const color = pickColor();
    colors[key] = color;
    saveColors();
    return color;
}
export function colorName(key) {
    return RING_COLOR_NAMES[colorOf(key)];
}
export function registerHopper(key) {
    const links = load();
    if (key in links)
        return "exists";
    if (isReceiver(key))
        return "chain";
    if (Object.keys(links).length >= MAX_HOPPERS)
        return "limit";
    links[key] = [];
    save();
    colorOf(key);
    return "added";
}
export function isSender(key) {
    return key in load();
}
export function isReceiver(key) {
    return Object.values(load()).some((list) => list.includes(key));
}
export function toggleReceiver(senderKey, receiverKey) {
    const links = load();
    const list = links[senderKey] ?? [];
    const index = list.indexOf(receiverKey);
    if (index >= 0) {
        list.splice(index, 1);
        links[senderKey] = list;
        save();
        return "removed";
    }
    if (receiverKey === senderKey)
        return "self";
    if (isSender(receiverKey))
        return "chain";
    if (list.length === 0 && isReceiver(senderKey))
        return "chain";
    if (list.length >= MAX_RECEIVERS)
        return "full";
    if (!(senderKey in links) && Object.keys(links).length >= MAX_HOPPERS)
        return "limit";
    list.push(receiverKey);
    links[senderKey] = list;
    save();
    return "added";
}
export function dropReceiver(senderKey, receiverKey) {
    const links = load();
    const list = links[senderKey];
    if (!list)
        return;
    const index = list.indexOf(receiverKey);
    if (index < 0)
        return;
    list.splice(index, 1);
    save();
}
export function dropReceiverEverywhere(receiverKey) {
    for (const senderKey of Object.keys(load())) {
        dropReceiver(senderKey, receiverKey);
    }
}
export function removeHopper(senderKey) {
    const links = load();
    if (!(senderKey in links))
        return;
    delete links[senderKey];
    save();
    const colors = loadColors();
    if (senderKey in colors) {
        delete colors[senderKey];
        saveColors();
    }
}
