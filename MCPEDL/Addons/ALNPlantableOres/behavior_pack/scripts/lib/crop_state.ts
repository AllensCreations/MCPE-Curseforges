import type { Block, BlockPermutation } from "@minecraft/server";
import { GROWTH_STATE, MAX_GROWTH, REGROWN_STATE } from "./ore_crop_data.js";

interface CustomStatePermutation {
  getState(name: string): boolean | number | string | undefined;
  withState(name: string, value: boolean | number | string): BlockPermutation;
}

function custom(permutation: BlockPermutation): CustomStatePermutation {
  return permutation as unknown as CustomStatePermutation;
}

export function getGrowth(block: Block): number {
  const value = custom(block.permutation).getState(GROWTH_STATE);
  return typeof value === "number" ? value : 0;
}

export function setGrowth(block: Block, stage: number): void {
  const clamped = Math.max(0, Math.min(MAX_GROWTH, stage));
  block.setPermutation(custom(block.permutation).withState(GROWTH_STATE, clamped));
}

export function hasRegrown(block: Block): boolean {
  const value = custom(block.permutation).getState(REGROWN_STATE);
  return typeof value === "number" && value > 0;
}

export function markRegrown(block: Block, stage: number): void {
  const clamped = Math.max(0, Math.min(MAX_GROWTH, stage));
  const grown = custom(block.permutation).withState(GROWTH_STATE, clamped);
  block.setPermutation(custom(grown).withState(REGROWN_STATE, 1));
}

export function blockCenter(block: Block, yOffset = 0.5): { x: number; y: number; z: number } {
  return { x: block.location.x + 0.5, y: block.location.y + yOffset, z: block.location.z + 0.5 };
}
