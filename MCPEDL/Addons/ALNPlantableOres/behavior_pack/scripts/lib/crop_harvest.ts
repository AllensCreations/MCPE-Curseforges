import { ItemStack } from "@minecraft/server";
import type { BlockComponentPlayerInteractEvent } from "@minecraft/server";
import { CROP_BY_BLOCK, MAX_GROWTH, randomInt } from "./ore_crop_data.js";
import { blockCenter, getGrowth, setGrowth } from "./crop_state.js";
import { trackCrop } from "./crop_growth_manager.js";
import { SOUND_HARVEST, playCropSound } from "./crop_sounds.js";

export function harvestMatureCrop(event: BlockComponentPlayerInteractEvent): void {
  if (event.player === undefined) return;
  const block = event.block;
  const def = CROP_BY_BLOCK.get(block.typeId);
  if (!def) return;
  if (getGrowth(block) < MAX_GROWTH) return;

  const dimension = event.dimension;
  const at = blockCenter(block, 0.3);
  const amount = randomInt(def.harvestMin, def.harvestMax);
  dimension.spawnItem(new ItemStack(def.harvestItemId, amount), at);
  if (Math.random() < def.harvestSeedChance) {
    dimension.spawnItem(new ItemStack(def.seedId, 1), at);
  }

  setGrowth(block, 0);
  trackCrop(block);
  playCropSound(dimension, blockCenter(block), SOUND_HARVEST, 1, 0.95 + Math.random() * 0.15);
}
