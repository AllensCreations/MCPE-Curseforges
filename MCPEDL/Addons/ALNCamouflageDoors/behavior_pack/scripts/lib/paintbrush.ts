import { world, system, EntityComponentTypes, Player, Dimension, Vector3, Direction, PlayerInteractWithBlockBeforeEvent } from "@minecraft/server";
import { isPaintableGlassBlock, paintGlass } from "./glass_paint.js";
import { PAINTABLE, colorName } from "./itemCatalog.js";
import { isSupportedBlock } from "./supportedBlocks.js";
import { isPaintableDoorBlock, isPaintableTrapdoorBlock, paintDoor, paintTrapdoor, currentOpen } from "./painted_block_handler.js";

const BRUSH_ID = "aln:paintbrush";
const LAST_HOTBAR_SLOT = 8;

function say(player: Player, text: string): void {
  player.onScreenDisplay.setActionBar(text);
}

function hotbarColor(player: Player): string | undefined {
  const slot = player.selectedSlotIndex + 1;
  if (slot > LAST_HOTBAR_SLOT) {
    return undefined;
  }
  const inventory = player.getComponent(EntityComponentTypes.Inventory);
  const container = inventory ? inventory.container : undefined;
  const item = container ? container.getItem(slot) : undefined;
  return item ? item.typeId : undefined;
}

function paintTarget(player: Player, dimension: Dimension, location: Vector3, color: string | undefined, wasOpen: boolean | undefined, face: Direction): void {
  if (!color) {
    say(player, "§ePut a block in the hotbar slot to the right of the brush");
    return;
  }
  const entry = PAINTABLE[color];
  if (!entry || !isSupportedBlock(color)) {
    say(player, "§cOnly full blocks can be used as paint");
    return;
  }
  const block = dimension.getBlock(location);
  if (!block) {
    return;
  }
  let painted = false;
  if (isPaintableDoorBlock(block.typeId)) {
    painted = paintDoor(block, entry.door, wasOpen);
  } else if (isPaintableTrapdoorBlock(block.typeId)) {
    painted = paintTrapdoor(block, entry.trap, wasOpen);
  } else if (isPaintableGlassBlock(block.typeId)) {
    painted = paintGlass(block, entry.door, face);
  }
  say(player, painted ? "§aPainted with §f" + colorName(color) : "§cThat block could not be painted");
}

function onUse(event: PlayerInteractWithBlockBeforeEvent): void {
  const item = event.itemStack;
  if (!item || item.typeId !== BRUSH_ID) {
    return;
  }
  const player = event.player;
  const block = event.block;
  if (!player.isSneaking) {
    return;
  }
  if (!isPaintableDoorBlock(block.typeId) && !isPaintableTrapdoorBlock(block.typeId) && !isPaintableGlassBlock(block.typeId)) {
    return;
  }
  event.cancel = true;
  if (!event.isFirstEvent) {
    return;
  }
  const color = hotbarColor(player);
  const wasOpen = currentOpen(block);
  const dimension = block.dimension;
  const location = block.location;
  const face = event.blockFace;
  system.run(() => paintTarget(player, dimension, location, color, wasOpen, face));
}

export function initPaintbrush(): void {
  world.beforeEvents.playerInteractWithBlock.subscribe(onUse);
}
