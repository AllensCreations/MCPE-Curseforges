import { EntityComponentTypes, EquipmentSlot, ItemComponentTypes, ItemStack } from "@minecraft/server";
import type {
  BlockComponentPlayerInteractEvent,
  EntityEquippableComponent,
  ItemDurabilityComponent,
  Player,
} from "@minecraft/server";
import { CROP_BY_BLOCK, DOUBLE_HARVEST_CHANCE, MAX_GROWTH, REGROW_GROWTH, SHEARS_ID, randomInt } from "./ore_crop_data.js";
import { blockCenter, getGrowth, hasRegrown, markRegrown } from "./crop_state.js";
import { trackCrop } from "./crop_growth_manager.js";
import { SOUND_HARVEST, playCropSound } from "./crop_sounds.js";

function useShears(player: Player): boolean {
  try {
    const equippable = player.getComponent(EntityComponentTypes.Equippable) as EntityEquippableComponent | undefined;
    if (!equippable) return false;
    const shears = equippable.getEquipment(EquipmentSlot.Mainhand);
    if (!shears || shears.typeId !== SHEARS_ID) return false;
    const durability = shears.getComponent(ItemComponentTypes.Durability) as ItemDurabilityComponent | undefined;
    if (durability) {
      if (durability.damage + 1 >= durability.maxDurability) {
        equippable.setEquipment(EquipmentSlot.Mainhand, undefined);
      } else {
        durability.damage += 1;
        equippable.setEquipment(EquipmentSlot.Mainhand, shears);
      }
    }
    return true;
  } catch {
    return false;
  }
}

export function harvestMatureCrop(event: BlockComponentPlayerInteractEvent): void {
  const player = event.player;
  if (player === undefined) return;
  const block = event.block;
  const def = CROP_BY_BLOCK.get(block.typeId);
  if (!def) return;
  if (getGrowth(block) < MAX_GROWTH) return;
  if (!useShears(player)) return;

  const dimension = event.dimension;
  const at = blockCenter(block, 0.3);
  const doubled = !hasRegrown(block) && Math.random() < DOUBLE_HARVEST_CHANCE;
  const amount = randomInt(def.harvestMin, def.harvestMax) * (doubled ? 2 : 1);
  dimension.spawnItem(new ItemStack(def.harvestItemId, amount), at);
  if (Math.random() < def.harvestSeedChance) {
    dimension.spawnItem(new ItemStack(def.seedId, 1), at);
  }

  markRegrown(block, REGROW_GROWTH);
  trackCrop(block);
  playCropSound(dimension, blockCenter(block), SOUND_HARVEST, 1, 0.95 + Math.random() * 0.15);
  if (doubled) {
    try {
      player.onScreenDisplay.setActionBar("Double harvest!");
    } catch {
      return;
    }
  }
}
