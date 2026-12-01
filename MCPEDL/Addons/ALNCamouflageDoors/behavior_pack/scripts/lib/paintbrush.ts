import { world, system, EntityComponentTypes, Player, Dimension, Vector3, PlayerInteractWithBlockBeforeEvent } from "@minecraft/server";
import { PAINTABLE, itemLabel } from "./itemCatalog.js";
import { isPaintableDoorBlock, isPaintableTrapdoorBlock, paintDoor, paintTrapdoor } from "./painted_block_handler.js";

const BRUSH_ID = "aln:paintbrush";
const COLOR_PROPERTY = "aln:color";

function say(player: Player, text: string): void {
  player.onScreenDisplay.setActionBar(text);
}

function storeColor(player: Player, typeId: string): void {
  const inventory = player.getComponent(EntityComponentTypes.Inventory);
  const container = inventory ? inventory.container : undefined;
  if (!container) {
    return;
  }
  const slot = player.selectedSlotIndex;
  const item = container.getItem(slot);
  if (!item || item.typeId !== BRUSH_ID) {
    return;
  }
  item.setDynamicProperty(COLOR_PROPERTY, typeId);
  item.setLore(["§bColor: §f" + itemLabel(typeId)]);
  container.setItem(slot, item);
  say(player, "§aPaint color: §f" + itemLabel(typeId));
}

function paintTarget(player: Player, dimension: Dimension, location: Vector3, color: string | undefined): void {
  const entry = color ? PAINTABLE[color] : undefined;
  if (!color || !entry) {
    say(player, "§eClick a block with the brush to pick a paint color first");
    return;
  }
  const block = dimension.getBlock(location);
  if (!block) {
    return;
  }
  let painted = false;
  if (isPaintableDoorBlock(block.typeId)) {
    painted = paintDoor(block, entry.door);
  } else if (isPaintableTrapdoorBlock(block.typeId)) {
    painted = paintTrapdoor(block, entry.trap);
  }
  say(player, painted ? "§aPainted with §f" + itemLabel(color) : "§cThat door could not be painted");
}

function onUse(event: PlayerInteractWithBlockBeforeEvent): void {
  const item = event.itemStack;
  if (!item || item.typeId !== BRUSH_ID) {
    return;
  }
  const player = event.player;
  const block = event.block;
  const typeId = block.typeId;
  if (player.isSneaking) {
    if (isPaintableDoorBlock(typeId) || isPaintableTrapdoorBlock(typeId)) {
      event.cancel = true;
      if (!event.isFirstEvent) {
        return;
      }
      const stored = item.getDynamicProperty(COLOR_PROPERTY);
      const color = typeof stored === "string" ? stored : undefined;
      const dimension = block.dimension;
      const location = block.location;
      system.run(() => paintTarget(player, dimension, location, color));
    }
    return;
  }
  if (PAINTABLE[typeId] !== undefined) {
    event.cancel = true;
    if (!event.isFirstEvent) {
      return;
    }
    system.run(() => storeColor(player, typeId));
  }
}

export function initPaintbrush(): void {
  world.beforeEvents.playerInteractWithBlock.subscribe(onUse);
}
