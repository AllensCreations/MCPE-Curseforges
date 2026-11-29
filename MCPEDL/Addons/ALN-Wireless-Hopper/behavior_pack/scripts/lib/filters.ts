import { world } from "@minecraft/server";
import { MAX_FILTER_ITEMS, PROP_FILTERS } from "./constants.js";

type FilterMap = Record<string, string[]>;

let cache: FilterMap | undefined;

function load(): FilterMap {
  if (cache) return cache;
  let parsed: unknown = {};
  try {
    const raw = world.getDynamicProperty(PROP_FILTERS);
    if (typeof raw === "string") parsed = JSON.parse(raw);
  } catch {
    parsed = {};
  }
  const filters: FilterMap = {};
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!Array.isArray(value)) continue;
      const list = value.filter((entry): entry is string => typeof entry === "string");
      if (list.length > 0) filters[key] = list;
    }
  }
  cache = filters;
  return filters;
}

function save(): void {
  try {
    world.setDynamicProperty(PROP_FILTERS, JSON.stringify(load()));
  } catch {
    return;
  }
}

export function prettyItem(typeId: string): string {
  return typeId.replace(/^[a-z0-9_.]+:/, "").replace(/_/g, " ");
}

export function getFilter(receiverKey: string): string[] {
  return (load()[receiverKey] ?? []).slice();
}

export function accepts(receiverKey: string, typeId: string): boolean {
  const list = load()[receiverKey];
  return !list || list.length === 0 || list.includes(typeId);
}

export function toggleFilter(receiverKey: string, typeId: string): "added" | "removed" | "full" {
  const filters = load();
  const list = filters[receiverKey] ?? [];
  const index = list.indexOf(typeId);
  if (index >= 0) {
    list.splice(index, 1);
    if (list.length === 0) delete filters[receiverKey];
    else filters[receiverKey] = list;
    save();
    return "removed";
  }
  if (list.length >= MAX_FILTER_ITEMS) return "full";
  list.push(typeId);
  filters[receiverKey] = list;
  save();
  return "added";
}

export function clearFilter(receiverKey: string): void {
  const filters = load();
  if (!(receiverKey in filters)) return;
  delete filters[receiverKey];
  save();
}
