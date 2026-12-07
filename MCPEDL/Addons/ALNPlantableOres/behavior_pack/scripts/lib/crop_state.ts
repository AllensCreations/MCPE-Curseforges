import type { Block, BlockPermutation } from "@minecraft/server";
import { GROWTH_STATE, MAX_GROWTH } from "./ore_crop_data.js";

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

export function blockCenter(block: Block, yOffset = 0.5): { x: number; y: number; z: number } {
  return { x: block.location.x + 0.5, y: block.location.y + yOffset, z: block.location.z + 0.5 };
}
