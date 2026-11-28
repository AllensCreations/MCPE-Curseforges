import { EntityComponentTypes, Container, ItemStack, Player } from "@minecraft/server";

export interface SlotInfo {
  slot: number;
  typeId: string;
  amount: number;
}

export interface Need {
  typeId: string;
  count: number;
}

export function getContainer(player: Player): Container | undefined {
  const inventory = player.getComponent(EntityComponentTypes.Inventory);
  return inventory ? inventory.container : undefined;
}

export function snapshot(player: Player): (SlotInfo | undefined)[] {
  const container = getContainer(player);
  const result: (SlotInfo | undefined)[] = [];
  if (!container) {
    return result;
  }
  for (let slot = 0; slot < container.size; slot++) {
    const item = container.getItem(slot);
    result.push(item ? { slot, typeId: item.typeId, amount: item.amount } : undefined);
  }
  return result;
}

export function consume(player: Player, needs: Map<number, Need>): boolean {
  const container = getContainer(player);
  if (!container) {
    return false;
  }
  for (const [slot, need] of needs) {
    const item = container.getItem(slot);
    if (!item || item.typeId !== need.typeId || item.amount < need.count) {
      return false;
    }
  }
  for (const [slot, need] of needs) {
    const item = container.getItem(slot);
    if (!item) {
      continue;
    }
    if (item.amount <= need.count) {
      container.setItem(slot, undefined);
    } else {
      item.amount -= need.count;
      container.setItem(slot, item);
    }
  }
  return true;
}

export function giveOrDrop(player: Player, item: ItemStack): void {
  const container = getContainer(player);
  let leftover: ItemStack | undefined = item;
  if (container) {
    leftover = container.addItem(item);
  }
  if (leftover) {
    player.dimension.spawnItem(leftover, player.location);
  }
}
