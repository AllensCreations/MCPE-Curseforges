import { world } from "@minecraft/server";
import { MAX_FILTER_ITEMS, PROP_FILTERS } from "./constants.js";
let cache;
function load() {
    if (cache)
        return cache;
    let parsed = {};
    try {
        const raw = world.getDynamicProperty(PROP_FILTERS);
        if (typeof raw === "string")
            parsed = JSON.parse(raw);
    }
    catch {
        parsed = {};
    }
    const filters = {};
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [key, value] of Object.entries(parsed)) {
            if (!Array.isArray(value))
                continue;
            const list = value.filter((entry) => typeof entry === "string");
            if (list.length > 0)
                filters[key] = list;
        }
    }
    cache = filters;
    return filters;
}
function save() {
    try {
        world.setDynamicProperty(PROP_FILTERS, JSON.stringify(load()));
    }
    catch {
        return;
    }
}
export function prettyItem(typeId) {
    return typeId.replace(/^[a-z0-9_.]+:/, "").replace(/_/g, " ");
}
export function getFilter(receiverKey) {
    return (load()[receiverKey] ?? []).slice();
}
export function accepts(receiverKey, typeId) {
    const list = load()[receiverKey];
    return !list || list.length === 0 || list.includes(typeId);
}
export function toggleFilter(receiverKey, typeId) {
    const filters = load();
    const list = filters[receiverKey] ?? [];
    const index = list.indexOf(typeId);
    if (index >= 0) {
        list.splice(index, 1);
        if (list.length === 0)
            delete filters[receiverKey];
        else
            filters[receiverKey] = list;
        save();
        return "removed";
    }
    if (list.length >= MAX_FILTER_ITEMS)
        return "full";
    list.push(typeId);
    filters[receiverKey] = list;
    save();
    return "added";
}
export function clearFilter(receiverKey) {
    const filters = load();
    if (!(receiverKey in filters))
        return;
    delete filters[receiverKey];
    save();
}
