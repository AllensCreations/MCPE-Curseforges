import { GameMode, ItemStack, system, world } from "@minecraft/server";
import type {
  Dimension,
  Entity,
  EntityItemComponent,
  ItemEnchantableComponent,
  PlayerBreakBlockAfterEvent,
  Vector3,
} from "@minecraft/server";
import {
  DROP_CLEANUP_RADIUS,
  ENCHANTABLE_COMPONENT_ID,
  ITEM_COMPONENT_ID,
  ITEM_ENTITY_TYPE_ID,
  SILK_TOUCH_ENCHANTMENT_ID,
} from "./config.js";
import { geodeForOre } from "./geodes.js";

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

function isVanillaDrop(entity: Entity, vanillaDrops: readonly string[]): boolean {
  try {
    const component = entity.getComponent(ITEM_COMPONENT_ID) as EntityItemComponent | undefined;
    return component ? vanillaDrops.includes(component.itemStack.typeId) : false;
  } catch {
    return false;
  }
}

function removeVanillaDrops(dimension: Dimension, center: Vector3, vanillaDrops: readonly string[]): boolean {
  let candidates: Entity[];
  try {
    candidates = dimension.getEntities({
      type: ITEM_ENTITY_TYPE_ID,
      location: center,
      maxDistance: DROP_CLEANUP_RADIUS,
    });
  } catch {
    return false;
  }
  let removed = false;
  for (const drop of candidates) {
    if (!isVanillaDrop(drop, vanillaDrops)) {
      continue;
    }
    try {
      drop.remove();
      removed = true;
    } catch {
      continue;
    }
  }
  return removed;
}

function onPlayerBreakBlock(event: PlayerBreakBlockAfterEvent): void {
  let typeId: string;
  try {
    typeId = event.brokenBlockPermutation.type.id;
  } catch {
    return;
  }
  const geode = geodeForOre(typeId);
  if (!geode) {
    return;
  }
  if (isCreative(event) || usedSilkTouch(event)) {
    return;
  }
  const dimension = event.dimension;
  const origin = event.block.location;
  const center = { x: origin.x + 0.5, y: origin.y + 0.5, z: origin.z + 0.5 };
  system.run(() => {
    if (!removeVanillaDrops(dimension, center, geode.vanillaDrops)) {
      return;
    }
    try {
      dimension.spawnItem(new ItemStack(geode.id, 1), center);
    } catch {
      return;
    }
  });
}

export function registerGeodeDropHandler(): void {
  world.afterEvents.playerBreakBlock.subscribe(onPlayerBreakBlock);
}
