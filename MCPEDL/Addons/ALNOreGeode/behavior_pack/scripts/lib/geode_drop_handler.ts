import { GameMode, ItemStack, system, world } from "@minecraft/server";
import type { ItemEnchantableComponent, PlayerBreakBlockAfterEvent } from "@minecraft/server";
import {
  ANCIENT_DEBRIS_ID,
  DROP_CLEANUP_RADIUS,
  ENCHANTABLE_COMPONENT_ID,
  GEODE_DROP_CHANCE,
  GEODE_ITEM_ID,
  ITEM_ENTITY_TYPE_ID,
  ORE_SUFFIX,
  SILK_TOUCH_ENCHANTMENT_ID,
} from "./config.js";

export function isOreBlock(typeId: string): boolean {
  return typeId.endsWith(ORE_SUFFIX) || typeId === ANCIENT_DEBRIS_ID;
}

function usedSilkTouch(event: PlayerBreakBlockAfterEvent): boolean {
  try {
    const tool = event.itemStackBeforeBreak;
    if (!tool) {
      return false;
    }
    const enchantable = tool.getComponent(ENCHANTABLE_COMPONENT_ID) as ItemEnchantableComponent | undefined;
    return enchantable ? enchantable.hasEnchantment(SILK_TOUCH_ENCHANTMENT_ID) : false;
  } catch {
    return false;
  }
}

function isCreative(event: PlayerBreakBlockAfterEvent): boolean {
  try {
    return event.player.getGameMode() === GameMode.Creative;
  } catch {
    return false;
  }
}

function onPlayerBreakBlock(event: PlayerBreakBlockAfterEvent): void {
  let typeId: string;
  try {
    typeId = event.brokenBlockPermutation.type.id;
  } catch {
    return;
  }
  if (!isOreBlock(typeId)) {
    return;
  }
  if (isCreative(event) || usedSilkTouch(event)) {
    return;
  }
  if (Math.random() >= GEODE_DROP_CHANCE) {
    return;
  }
  const dimension = event.dimension;
  const origin = event.block.location;
  const center = { x: origin.x + 0.5, y: origin.y + 0.5, z: origin.z + 0.5 };
  system.run(() => {
    try {
      const drops = dimension.getEntities({
        type: ITEM_ENTITY_TYPE_ID,
        location: center,
        maxDistance: DROP_CLEANUP_RADIUS,
      });
      for (const drop of drops) {
        try {
          drop.remove();
        } catch {
          continue;
        }
      }
    } catch {
      return;
    }
    try {
      dimension.spawnItem(new ItemStack(GEODE_ITEM_ID, 1), center);
    } catch {
      return;
    }
  });
}

export function registerGeodeDropHandler(): void {
  world.afterEvents.playerBreakBlock.subscribe(onPlayerBreakBlock);
}
