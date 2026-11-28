import { Block } from "@minecraft/server";

export function isLocked(block: Block): boolean {
  try {
    const states = block.permutation.getAllStates();
    return states["toggle_bit"] === true;
  } catch {
    return false;
  }
}
