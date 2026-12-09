import { system, world } from "@minecraft/server";
import type { Dimension, Vector3 } from "@minecraft/server";

type Entry = [string, number, number, number[], string, string, number];

const KEY = "aln:mc_temp";
const CHUNK = 30000;
const MAX_ENTRIES = 600;
const MOB_LIFETIME_MS = 5 * 60 * 1000;
export const MOB_TAG = "aln_mc";
export const EXPIRY_KEY = "aln:mc_expires";

let entries: Entry[] = [];
let queued = false;

function save(): void {
  if (queued) return;
  queued = true;
  system.run(() => {
    queued = false;
    const text = JSON.stringify(entries);
    const parts = Math.ceil(text.length / CHUNK);
    for (let i = 0; i < parts; i++) world.setDynamicProperty(`${KEY}_${i}`, text.slice(i * CHUNK, (i + 1) * CHUNK));
    world.setDynamicProperty(KEY, parts);
  });
}

function load(): void {
  try {
    const parts = world.getDynamicProperty(KEY);
    if (typeof parts !== "number") return;
    let text = "";
    for (let i = 0; i < parts; i++) text += world.getDynamicProperty(`${KEY}_${i}`) as string;
    entries = entries.concat(JSON.parse(text) as Entry[]);
  } catch {
    return;
  }
}

export function track(dimension: Dimension, x: number, z: number, ys: number[], placed: string, restore: string, ms: number): boolean {
  if (entries.length >= MAX_ENTRIES) return false;
  entries.push([dimension.id, x, z, ys, placed, restore, Date.now() + ms]);
  save();
  return true;
}

export function placeTracked(dimension: Dimension, position: Vector3, block: string, restore: string, ticks: number): void {
  try {
    const target = dimension.getBlock(position);
    if (!target) return;
    if (track(dimension, target.location.x, target.location.z, [target.location.y], block, restore, ticks * 50)) target.setType(block);
  } catch {
    return;
  }
}

function matches(typeId: string, placed: string): boolean {
  return typeId === placed || (placed === "minecraft:anvil" && /^minecraft:(chipped|damaged)_anvil$/.test(typeId));
}

function restoreDue(): void {
  const now = Date.now();
  let changed = false;
  entries = entries.filter((entry) => {
    const [dimensionId, x, z, ys, placed, restore, due] = entry;
    if (due > now) return true;
    const waiting = ys.filter((y) => {
      try {
        const block = world.getDimension(dimensionId).getBlock({ x, y, z });
        if (!block) return true;
        if (matches(block.typeId, placed) || (restore !== "minecraft:air" && block.isAir)) block.setType(restore);
        return false;
      } catch {
        return true;
      }
    });
    changed = changed || waiting.length !== ys.length;
    entry[3] = waiting;
    return waiting.length > 0;
  });
  if (changed) save();
}

function expireMobs(): void {
  for (const id of ["overworld", "nether", "the_end"]) {
    try {
      for (const mob of world.getDimension(id).getEntities({ tags: [MOB_TAG] })) {
        const expires = mob.getDynamicProperty(EXPIRY_KEY);
        if (typeof expires === "number" && expires < Date.now() && !mob.nameTag) mob.remove();
      }
    } catch {
      continue;
    }
  }
}

export const mobExpiry = () => Date.now() + MOB_LIFETIME_MS;

export function startCleanup(): void {
  load();
  system.runInterval(restoreDue, 20);
  system.runInterval(expireMobs, 200);
}
