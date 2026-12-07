import { system, world, ItemStack } from "@minecraft/server";
import type { Block, Dimension } from "@minecraft/server";
import { CROP_BY_BLOCK, MAX_GROWTH, SOIL_ID } from "./ore_crop_data.js";
import type { OreCropDefinition } from "./ore_crop_data.js";
import { blockCenter, getGrowth, setGrowth } from "./crop_state.js";
import { SOUND_GROWTH, playCropSound } from "./crop_sounds.js";

interface TrackedCrop {
  dimensionId: string;
  x: number;
  y: number;
  z: number;
  lastAttempt: number;
}

const RUN_INTERVAL_TICKS = 20;
const ATTEMPT_INTERVAL_TICKS = 100;
const BATCH_SIZE = 32;
const MAX_TRACKED = 2048;
const BASE_CHANCE = 0.04;
const WATER_RADIUS = 3;
const WATER_CACHE_TICKS = 400;
const WATER_IDS: readonly string[] = ["minecraft:water", "minecraft:flowing_water"];

const tracked = new Map<string, TrackedCrop>();
const waterCache = new Map<string, { tick: number; wet: boolean }>();
let queue: string[] = [];
let loopHandle: number | undefined;

function cropKey(dimensionId: string, x: number, y: number, z: number): string {
  return `${dimensionId}|${x}|${y}|${z}`;
}

export function trackCrop(block: Block): void {
  if (!CROP_BY_BLOCK.has(block.typeId)) return;
  if (getGrowth(block) >= MAX_GROWTH) return;
  const { x, y, z } = block.location;
  const key = cropKey(block.dimension.id, x, y, z);
  if (tracked.has(key) || tracked.size >= MAX_TRACKED) return;
  tracked.set(key, { dimensionId: block.dimension.id, x, y, z, lastAttempt: system.currentTick });
}

function lightLevelAt(block: Block): number {
  try {
    const probe = block as unknown as { getLightLevel?: () => number };
    if (typeof probe.getLightLevel === "function") {
      const level = probe.getLightLevel();
      if (typeof level === "number") return level;
    }
  } catch {
    return 8;
  }
  try {
    const top = block.dimension.getTopmostBlock({ x: block.location.x, z: block.location.z });
    const skyExposed = top !== undefined && top.location.y <= block.location.y;
    if (!skyExposed) return 8;
    return world.getTimeOfDay() < 12000 ? 15 : 5;
  } catch {
    return 8;
  }
}

function hasWaterNearby(soil: Block, now: number): boolean {
  const { x, y, z } = soil.location;
  const key = cropKey(soil.dimension.id, x, y, z);
  const cached = waterCache.get(key);
  if (cached && now - cached.tick < WATER_CACHE_TICKS) return cached.wet;
  let wet = false;
  for (let dx = -WATER_RADIUS; dx <= WATER_RADIUS && !wet; dx++) {
    for (let dz = -WATER_RADIUS; dz <= WATER_RADIUS && !wet; dz++) {
      const neighbour = soil.dimension.getBlock({ x: x + dx, y, z: z + dz });
      if (neighbour && WATER_IDS.includes(neighbour.typeId)) wet = true;
    }
  }
  if (waterCache.size > 4096) waterCache.clear();
  waterCache.set(key, { tick: now, wet });
  return wet;
}

function lightFactor(def: OreCropDefinition, light: number): number {
  if (light < def.minLight) return 0;
  if (light < def.idealLight) return 0.6;
  if (light <= 14) return 1;
  return 1.25;
}

function growthChance(def: OreCropDefinition, light: number, wet: boolean, elapsedTicks: number): number {
  const perAttempt = BASE_CHANCE * def.growthRate * lightFactor(def, light) * (wet ? 1.6 : 0.6);
  const attempts = Math.max(1, elapsedTicks) / ATTEMPT_INTERVAL_TICKS;
  return 1 - Math.pow(1 - Math.min(perAttempt, 0.95), attempts);
}

function dropSeedAndClear(block: Block, def: OreCropDefinition): void {
  const dimension = block.dimension;
  const at = blockCenter(block, 0.25);
  block.setType("minecraft:air");
  dimension.spawnItem(new ItemStack(def.seedId, 1), at);
}

function processCrop(key: string, now: number): void {
  const crop = tracked.get(key);
  if (!crop) return;
  let dimension: Dimension;
  try {
    dimension = world.getDimension(crop.dimensionId);
  } catch {
    tracked.delete(key);
    return;
  }
  const block = dimension.getBlock({ x: crop.x, y: crop.y, z: crop.z });
  if (!block) return;
  const def = CROP_BY_BLOCK.get(block.typeId);
  if (!def) {
    tracked.delete(key);
    return;
  }
  const stage = getGrowth(block);
  if (stage >= MAX_GROWTH) {
    tracked.delete(key);
    return;
  }
  const soil = block.below();
  if (!soil) return;
  if (soil.typeId !== SOIL_ID) {
    tracked.delete(key);
    dropSeedAndClear(block, def);
    return;
  }
  const elapsed = now - crop.lastAttempt;
  crop.lastAttempt = now;
  const light = lightLevelAt(block);
  if (light < def.minLight) return;
  const wet = hasWaterNearby(soil, now);
  if (Math.random() >= growthChance(def, light, wet, elapsed)) return;
  setGrowth(block, stage + 1);
  playCropSound(dimension, blockCenter(block), SOUND_GROWTH, 0.6, 0.9 + Math.random() * 0.3);
  if (stage + 1 >= MAX_GROWTH) tracked.delete(key);
}

function runCycle(): void {
  const now = system.currentTick;
  if (queue.length === 0) queue = [...tracked.keys()];
  const slice = queue.splice(0, BATCH_SIZE);
  for (const key of slice) {
    try {
      processCrop(key, now);
    } catch {
      tracked.delete(key);
    }
  }
}

export function startCropGrowthLoop(): void {
  if (loopHandle !== undefined) return;
  loopHandle = system.runInterval(runCycle, RUN_INTERVAL_TICKS);
}
