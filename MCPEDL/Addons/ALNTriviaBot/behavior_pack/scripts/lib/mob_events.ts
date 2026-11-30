import { Dimension, Entity, Player, Vector3, system, world } from "@minecraft/server";

export interface SpawnSpec {
  type: string;
  count: number;
  radius: number;
  height: number;
  lifetimeTicks: number;
  event: string | undefined;
  special: "jockey" | "spider_jockey" | undefined;
}

export const TEMP_TAG = "aln_trivia_temp";

export const MOB_CONFIG = {
  maxPerEvent: 10,
  placeAttempts: 8,
  minDistance: 3,
  puffParticle: "minecraft:large_explosion",
  puffCount: 2,
  dimensions: ["overworld", "nether", "the_end"],
};

function isAir(dimension: Dimension, point: Vector3): boolean {
  try {
    const block = dimension.getBlock(point);
    return !!block && block.typeId.endsWith("air");
  } catch {
    return false;
  }
}

function columnClear(dimension: Dimension, x: number, z: number, fromY: number, toY: number): boolean {
  for (let y = Math.floor(fromY); y <= Math.ceil(toY); y += 2) {
    if (!isAir(dimension, { x, y, z })) {
      return false;
    }
  }
  return isAir(dimension, { x, y: toY, z });
}

function pickPoint(player: Player, radius: number, height: number): Vector3 {
  const base = player.location;
  const dimension = player.dimension;
  for (let attempt = 0; attempt < MOB_CONFIG.placeAttempts; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = radius <= 0 ? 0 : MOB_CONFIG.minDistance + Math.random() * Math.max(0.5, radius - MOB_CONFIG.minDistance);
    const x = base.x + Math.cos(angle) * dist;
    const z = base.z + Math.sin(angle) * dist;
    const y = base.y + 1 + height;
    if (columnClear(dimension, x, z, base.y + 1, y) && isAir(dimension, { x, y: y + 1, z })) {
      return { x, y, z };
    }
  }
  return { x: base.x, y: base.y + 1, z: base.z };
}

function spawnOne(dimension: Dimension, type: string, event: string | undefined, point: Vector3): Entity | undefined {
  const id = event ? `${type}<${event}>` : type;
  try {
    return dimension.spawnEntity(id, point);
  } catch {
    return event ? spawnOne(dimension, type, undefined, point) : undefined;
  }
}

function removeTemporary(entity: Entity): void {
  try {
    const here = entity.location;
    entity.dimension.spawnParticle(MOB_CONFIG.puffParticle, here);
    entity.remove();
  } catch {
    return;
  }
}

function track(entity: Entity, lifetimeTicks: number): void {
  try {
    entity.addTag(TEMP_TAG);
  } catch {
    return;
  }
  system.runTimeout(() => removeTemporary(entity), lifetimeTicks);
}

function spawnJockey(player: Player, spec: SpawnSpec): number {
  const spider = spec.special === "spider_jockey";
  const point = pickPoint(player, spec.radius, spec.height);
  const mount = spawnOne(player.dimension, spider ? "minecraft:spider" : "minecraft:chicken", undefined, point);
  const rider = spawnOne(player.dimension, spider ? "minecraft:skeleton" : "minecraft:zombie", spider ? undefined : "minecraft:as_baby", point);
  let spawned = 0;
  if (mount) {
    track(mount, spec.lifetimeTicks);
    spawned += 1;
  }
  if (rider) {
    track(rider, spec.lifetimeTicks);
    spawned += 1;
  }
  if (mount && rider) {
    try {
      const rideable = mount.getComponent("minecraft:rideable");
      if (rideable) {
        rideable.addRider(rider);
      }
    } catch {
      return spawned;
    }
  }
  return spawned;
}

export function spawnMobs(player: Player, specs: SpawnSpec[]): void {
  let used = 0;
  for (const spec of specs) {
    const count = Math.min(spec.count, MOB_CONFIG.maxPerEvent - used);
    for (let i = 0; i < count; i++) {
      if (spec.special) {
        used += spawnJockey(player, spec);
        continue;
      }
      const point = pickPoint(player, spec.radius, spec.height);
      const entity = spawnOne(player.dimension, spec.type, spec.event, point);
      if (entity) {
        track(entity, spec.lifetimeTicks);
        used += 1;
      }
    }
  }
}

export function purgeTemporaryMobs(): void {
  for (const id of MOB_CONFIG.dimensions) {
    try {
      for (const entity of world.getDimension(id).getEntities({ tags: [TEMP_TAG] })) {
        try {
          entity.remove();
        } catch {
          continue;
        }
      }
    } catch {
      continue;
    }
  }
}
