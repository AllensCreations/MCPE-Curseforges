export interface LootEntry {
  readonly id: string;
  readonly chance: number;
  readonly min: number;
  readonly max: number;
}

export interface LootDrop {
  readonly id: string;
  readonly count: number;
}

function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function rollLoot(table: readonly LootEntry[]): LootDrop[] {
  const merged = new Map<string, number>();
  for (const entry of table) {
    if (Math.random() * 100 >= entry.chance) {
      continue;
    }
    const count = randomInt(entry.min, entry.max);
    merged.set(entry.id, (merged.get(entry.id) ?? 0) + count);
  }
  const drops: LootDrop[] = [];
  for (const [id, count] of merged) {
    drops.push({ id, count });
  }
  return drops;
}
