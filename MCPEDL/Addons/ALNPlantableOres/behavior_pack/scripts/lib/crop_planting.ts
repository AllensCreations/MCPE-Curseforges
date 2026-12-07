import { Direction, EntityComponentTypes, Player } from "@minecraft/server";
import type { ItemComponentUseOnEvent } from "@minecraft/server";
import { CROP_BY_SEED, SOIL_ID } from "./ore_crop_data.js";
import { blockCenter } from "./crop_state.js";
import { trackCrop } from "./crop_growth_manager.js";
import { SOUND_PLANT, playCropSound } from "./crop_sounds.js";

function consumeHeldSeed(player: Player, seedId: string): void {
  const inventory = player.getComponent(EntityComponentTypes.Inventory);
  const container = inventory?.container;
  if (!container) return;
  const slot = container.getSlot(player.selectedSlotIndex);
  if (!slot.hasItem() || slot.typeId !== seedId) return;
  if (slot.amount > 1) {
    slot.amount -= 1;
  } else {
    slot.setItem(undefined);
  }
}

export function plantSeed(event: ItemComponentUseOnEvent): void {
  const seedId = event.itemStack?.typeId;
  if (seedId === undefined) return;
  const def = CROP_BY_SEED.get(seedId);
  if (!def) return;

  const soil = event.block;
  if (soil.typeId !== SOIL_ID || event.blockFace !== Direction.Up) return;
  const above = soil.above();
  if (!above || !above.isAir) return;

  above.setType(def.cropId);
  trackCrop(above);
  playCropSound(soil.dimension, blockCenter(above), SOUND_PLANT, 1, 0.95 + Math.random() * 0.15);

  if (event.source instanceof Player) {
    consumeHeldSeed(event.source, seedId);
  }
}
