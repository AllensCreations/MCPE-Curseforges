import { world, system, EntityComponentTypes, BlockTypes, Player, Dimension, Vector3, Direction, PlayerInteractWithBlockBeforeEvent } from "@minecraft/server";
import { isPaintableGlassBlock, paintGlass } from "./glass_paint.js";
import { PAINTABLE, colorName, DOOR_BLOCK_IDS, TRAPDOOR_BLOCK_IDS, splitIndex } from "./itemCatalog.js";
import { isSupportedBlock } from "./supportedBlocks.js";
import { isPaintableDoorBlock, isPaintableTrapdoorBlock, paintDoor, paintTrapdoor, currentOpen } from "./painted_block_handler.js";

const BRUSH_ID = "aln:paintbrush";
const LAST_HOTBAR_SLOT = 8;

function say(player: Player, text: string): void {
  system.run(() => {
    try {
      player.onScreenDisplay.setActionBar(text);
    } catch (error) {
      console.warn("ALN:CamouflageDoors message error: " + String(error));
    }
  });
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

function loaded(id: string | undefined): boolean {
  return id !== undefined && BlockTypes.get(id) !== undefined;
}

function paintTarget(player: Player, dimension: Dimension, location: Vector3, color: string | undefined, wasOpen: boolean | undefined, face: Direction): void {
  try {
    paintChecked(player, dimension, location, color, wasOpen, face);
  } catch (error) {
    console.warn("ALN:CamouflageDoors paint error: " + String(error));
    say(player, "§cPaint error: " + String(error));
  }
}

function paintChecked(player: Player, dimension: Dimension, location: Vector3, color: string | undefined, wasOpen: boolean | undefined, face: Direction): void {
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
    if (!loaded(DOOR_BLOCK_IDS[splitIndex(entry.door).block])) {
      say(player, "§cPainted door blocks did not load. Check the pack version and the Content Log");
      return;
    }
    painted = paintDoor(block, entry.door, wasOpen);
  } else if (isPaintableTrapdoorBlock(block.typeId)) {
    if (!loaded(TRAPDOOR_BLOCK_IDS[splitIndex(entry.trap).block])) {
      say(player, "§cPainted trapdoor blocks did not load. Check the pack version and the Content Log");
      return;
    }
    painted = paintTrapdoor(block, entry.trap, wasOpen);
  } else if (isPaintableGlassBlock(block.typeId)) {
    if (!loaded("aln:painted_glass")) {
      say(player, "§cPainted glass blocks did not load. Check the pack version and the Content Log");
      return;
    }
    painted = paintGlass(block, entry.door, face);
  }
  say(player, painted ? "§aPainted with §f" + colorName(color) : "§cCould not paint " + block.typeId);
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
    say(player, "§eNot paintable: " + block.typeId);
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
