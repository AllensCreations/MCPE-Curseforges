import { LOOT_ROLLS_MAX, LOOT_ROLLS_MIN } from "./config.js";

export interface LootEntry {
  readonly id: string;
  readonly weight: number;
  readonly min: number;
  readonly max: number;
}

export interface LootDrop {
  readonly id: string;
  readonly count: number;
}

export const LOOT_TABLE: readonly LootEntry[] = [
  { id: "minecraft:coal", weight: 20, min: 2, max: 4 },
  { id: "minecraft:raw_copper", weight: 16, min: 2, max: 4 },
  { id: "minecraft:raw_iron", weight: 14, min: 1, max: 3 },
  { id: "minecraft:redstone", weight: 10, min: 2, max: 5 },
  { id: "minecraft:lapis_lazuli", weight: 10, min: 2, max: 5 },
  { id: "minecraft:copper_ingot", weight: 8, min: 1, max: 3 },
  { id: "minecraft:iron_ingot", weight: 7, min: 1, max: 2 },
  { id: "minecraft:raw_gold", weight: 6, min: 1, max: 2 },
  { id: "minecraft:amethyst_shard", weight: 5, min: 1, max: 3 },
  { id: "minecraft:gold_ingot", weight: 4, min: 1, max: 2 },
  { id: "minecraft:emerald", weight: 2.5, min: 1, max: 1 },
  { id: "minecraft:diamond", weight: 2, min: 1, max: 1 },
  { id: "minecraft:netherite_scrap", weight: 0.5, min: 1, max: 1 },
];

function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function pickEntry(table: readonly LootEntry[]): LootEntry {
  let total = 0;
  for (const entry of table) {
    total += entry.weight;
  }
  let roll = Math.random() * total;
  for (const entry of table) {
    roll -= entry.weight;
    if (roll < 0) {
      return entry;
    }
  }
  return table[table.length - 1];
}

export function rollLoot(table: readonly LootEntry[] = LOOT_TABLE): LootDrop[] {
  const rolls = randomInt(LOOT_ROLLS_MIN, LOOT_ROLLS_MAX);
  const merged = new Map<string, number>();
  for (let i = 0; i < rolls; i++) {
    const entry = pickEntry(table);
    const count = randomInt(entry.min, entry.max);
    merged.set(entry.id, (merged.get(entry.id) ?? 0) + count);
  }
  const drops: LootDrop[] = [];
  for (const [id, count] of merged) {
    drops.push({ id, count });
  }
  return drops;
}
