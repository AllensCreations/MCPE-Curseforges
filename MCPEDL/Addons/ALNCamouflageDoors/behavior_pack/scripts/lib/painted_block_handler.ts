import {
  world,
  system,
  BlockPermutation,
  ItemStack,
  Direction,
  Block,
  Player,
  BlockComponentRegistry,
  PlayerInteractWithBlockBeforeEvent,
  PlayerPlaceBlockAfterEvent,
  PlayerBreakBlockAfterEvent,
} from "@minecraft/server";
import {
  DOOR_BLOCK_IDS,
  TRAPDOOR_BLOCK_IDS,
  DOOR_NAMES,
  TRAPDOOR_NAMES,
  DOOR_VANILLA_COUNT,
  TRAP_VANILLA_COUNT,
  splitIndex,
  joinIndex,
  vanillaDoorIndex,
  vanillaTrapdoorIndex,
} from "./itemCatalog.js";

type Kind = "wood" | "iron";
type Edge = "north" | "south" | "east" | "west";

interface DoorPaint {
  type: "door";
  kind: Kind;
  bottom: number;
  top: number;
  dir: Edge;
  tick: number;
}

interface TrapPaint {
  type: "trap";
  kind: Kind;
  block: number;
  dir: Edge;
  half: "bottom" | "top";
  tick: number;
}

type Pending = DoorPaint | TrapPaint;

const pending = new Map<string, Pending>();
const OPPOSITE: Record<Edge, Edge> = { north: "south", south: "north", east: "west", west: "east" };

function stateOf(permutation: BlockPermutation, name: string): string | number | boolean | undefined {
  return permutation.getState(name as never);
}

function withStateOf(permutation: BlockPermutation, name: string, value: boolean): BlockPermutation {
  return permutation.withState(name as never, value as never);
}

function stripCodes(line: string): string {
  return line.replace(/§./g, "");
}

function findName(names: string[], vanillaCount: number, name: string): number {
  for (let i = vanillaCount; i < names.length; i++) {
    if (names[i] === name) {
      return i;
    }
  }
  return -1;
}

export function createPaintedDoorItem(kind: Kind, bottom: number, top: number): ItemStack {
  const item = new ItemStack(DOOR_BLOCK_IDS[0], 1);
  item.setLore([
    "§b" + (kind === "iron" ? "Iron" : "Wooden") + " Door, painted",
    "§aBottom: §f" + DOOR_NAMES[bottom],
    "§dTop: §f" + DOOR_NAMES[top],
  ]);
  return item;
}

export function createPaintedTrapdoorItem(kind: Kind, block: number): ItemStack {
  const item = new ItemStack(TRAPDOOR_BLOCK_IDS[0], 1);
  item.setLore([
    "§b" + (kind === "iron" ? "Iron" : "Wooden") + " Trapdoor, painted",
    "§aBlock: §f" + TRAPDOOR_NAMES[block],
  ]);
  return item;
}

function readDoorItem(item: ItemStack): { kind: Kind; bottom: number; top: number } {
  let kind: Kind = "wood";
  let bottomName = "";
  let topName = "";
  for (const raw of item.getLore()) {
    const line = stripCodes(raw);
    if (line.startsWith("Iron Door")) {
      kind = "iron";
    } else if (line.startsWith("Bottom: ")) {
      bottomName = line.slice(8);
    } else if (line.startsWith("Top: ")) {
      topName = line.slice(5);
    }
  }
  const bottom = findName(DOOR_NAMES, DOOR_VANILLA_COUNT, bottomName);
  const top = findName(DOOR_NAMES, DOOR_VANILLA_COUNT, topName);
  return {
    kind,
    bottom: bottom >= 0 ? bottom : vanillaDoorIndex(kind, "lower"),
    top: top >= 0 ? top : vanillaDoorIndex(kind, "upper"),
  };
}

function readTrapItem(item: ItemStack): { kind: Kind; block: number } {
  let kind: Kind = "wood";
  let blockName = "";
  for (const raw of item.getLore()) {
    const line = stripCodes(raw);
    if (line.startsWith("Iron Trapdoor")) {
      kind = "iron";
    } else if (line.startsWith("Block: ")) {
      blockName = line.slice(7);
    }
  }
  const block = findName(TRAPDOOR_NAMES, TRAP_VANILLA_COUNT, blockName);
  return { kind, block: block >= 0 ? block : vanillaTrapdoorIndex(kind) };
}

function facingEdge(player: Player): Edge {
  const yaw = player.getRotation().y;
  if (yaw >= -45 && yaw < 45) {
    return "south";
  }
  if (yaw >= 45 && yaw < 135) {
    return "west";
  }
  if (yaw >= -135 && yaw < -45) {
    return "east";
  }
  return "north";
}

function trapHalf(face: Direction, y: number): "bottom" | "top" {
  if (face === Direction.Down) {
    return "top";
  }
  if (face === Direction.Up) {
    return "bottom";
  }
  return y >= 0.5 ? "top" : "bottom";
}

function doorPermutation(index: number, half: string, kind: Kind, dir: Edge, open: boolean): BlockPermutation {
  const parts = splitIndex(index);
  return BlockPermutation.resolve(DOOR_BLOCK_IDS[parts.block], {
    "aln:half": half,
    "aln:a": parts.a,
    "aln:b": parts.b,
    "aln:kind": kind,
    "aln:dir": dir,
    "aln:open": open,
  });
}

function trapPermutation(index: number, half: string, kind: Kind, dir: Edge, open: boolean): BlockPermutation {
  const parts = splitIndex(index);
  return BlockPermutation.resolve(TRAPDOOR_BLOCK_IDS[parts.block], {
    "aln:half": half,
    "aln:a": parts.a,
    "aln:b": parts.b,
    "aln:kind": kind,
    "aln:dir": dir,
    "aln:open": open,
  });
}

function indexOfPermutation(permutation: BlockPermutation, ids: string[]): number {
  const block = ids.indexOf(permutation.type.id);
  const a = Number(stateOf(permutation, "aln:a"));
  const b = Number(stateOf(permutation, "aln:b"));
  return joinIndex(block < 0 ? 0 : block, a, b);
}

function kindOf(permutation: BlockPermutation): Kind {
  return stateOf(permutation, "aln:kind") === "iron" ? "iron" : "wood";
}

function centerOf(block: Block): { x: number; y: number; z: number } {
  return { x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 };
}

function onInteractBefore(event: PlayerInteractWithBlockBeforeEvent): void {
  const item = event.itemStack;
  if (!item) {
    return;
  }
  if (item.typeId === DOOR_BLOCK_IDS[0]) {
    const data = readDoorItem(item);
    pending.set(event.player.id, {
      type: "door",
      kind: data.kind,
      bottom: data.bottom,
      top: data.top,
      dir: OPPOSITE[facingEdge(event.player)],
      tick: system.currentTick,
    });
  } else if (item.typeId === TRAPDOOR_BLOCK_IDS[0]) {
    const data = readTrapItem(item);
    pending.set(event.player.id, {
      type: "trap",
      kind: data.kind,
      block: data.block,
      dir: facingEdge(event.player),
      half: trapHalf(event.blockFace, event.faceLocation.y),
      tick: system.currentTick,
    });
  }
}

function placeDoor(event: PlayerPlaceBlockAfterEvent, info: Pending | undefined): void {
  const block = event.block;
  const data: DoorPaint =
    info && info.type === "door" && system.currentTick - info.tick <= 10
      ? info
      : {
          type: "door",
          kind: "wood",
          bottom: vanillaDoorIndex("wood", "lower"),
          top: vanillaDoorIndex("wood", "upper"),
          dir: OPPOSITE[facingEdge(event.player)],
          tick: 0,
        };
  const upper = block.above();
  if (!upper || !upper.isAir) {
    block.setPermutation(BlockPermutation.resolve("minecraft:air"));
    event.player.dimension.spawnItem(createPaintedDoorItem(data.kind, data.bottom, data.top), centerOf(block));
    return;
  }
  block.setPermutation(doorPermutation(data.bottom, "lower", data.kind, data.dir, false));
  upper.setPermutation(doorPermutation(data.top, "upper", data.kind, data.dir, false));
}

function placeTrapdoor(event: PlayerPlaceBlockAfterEvent, info: Pending | undefined): void {
  const data: TrapPaint =
    info && info.type === "trap" && system.currentTick - info.tick <= 10
      ? info
      : {
          type: "trap",
          kind: "wood",
          block: vanillaTrapdoorIndex("wood"),
          dir: facingEdge(event.player),
          half: "bottom",
          tick: 0,
        };
  event.block.setPermutation(trapPermutation(data.block, data.half, data.kind, data.dir, false));
}

function onPlaced(event: PlayerPlaceBlockAfterEvent): void {
  const typeId = event.block.typeId;
  if (typeId !== DOOR_BLOCK_IDS[0] && typeId !== TRAPDOOR_BLOCK_IDS[0]) {
    return;
  }
  const info = pending.get(event.player.id);
  pending.delete(event.player.id);
  if (typeId === DOOR_BLOCK_IDS[0]) {
    placeDoor(event, info);
  } else {
    placeTrapdoor(event, info);
  }
}

function onBroken(event: PlayerBreakBlockAfterEvent): void {
  const permutation = event.brokenBlockPermutation;
  const id = permutation.type.id;
  if (TRAPDOOR_BLOCK_IDS.indexOf(id) >= 0) {
    const index = indexOfPermutation(permutation, TRAPDOOR_BLOCK_IDS);
    event.dimension.spawnItem(createPaintedTrapdoorItem(kindOf(permutation), index), centerOf(event.block));
    return;
  }
  if (DOOR_BLOCK_IDS.indexOf(id) < 0) {
    return;
  }
  const kind = kindOf(permutation);
  const isLower = stateOf(permutation, "aln:half") === "lower";
  const own = indexOfPermutation(permutation, DOOR_BLOCK_IDS);
  const other = isLower ? event.block.above() : event.block.below();
  let otherIndex = vanillaDoorIndex(kind, isLower ? "upper" : "lower");
  if (other && DOOR_BLOCK_IDS.indexOf(other.typeId) >= 0) {
    otherIndex = indexOfPermutation(other.permutation, DOOR_BLOCK_IDS);
    other.setPermutation(BlockPermutation.resolve("minecraft:air"));
  }
  const bottom = isLower ? own : otherIndex;
  const top = isLower ? otherIndex : own;
  event.dimension.spawnItem(createPaintedDoorItem(kind, bottom, top), centerOf(event.block));
}

function toggleDoor(block: Block): void {
  const permutation = block.permutation;
  const open = stateOf(permutation, "aln:open") === true;
  const isLower = stateOf(permutation, "aln:half") === "lower";
  const other = isLower ? block.above() : block.below();
  block.setPermutation(withStateOf(permutation, "aln:open", !open));
  if (other && DOOR_BLOCK_IDS.indexOf(other.typeId) >= 0) {
    other.setPermutation(withStateOf(other.permutation, "aln:open", !open));
  }
}

function toggleTrapdoor(block: Block): void {
  const permutation = block.permutation;
  const open = stateOf(permutation, "aln:open") === true;
  block.setPermutation(withStateOf(permutation, "aln:open", !open));
}

export function registerPaintedBlocks(registry: BlockComponentRegistry): void {
  registry.registerCustomComponent("aln:painted_door_use", {
    onPlayerInteract(event) {
      toggleDoor(event.block);
    },
  });
  registry.registerCustomComponent("aln:painted_trapdoor_use", {
    onPlayerInteract(event) {
      toggleTrapdoor(event.block);
    },
  });
}

export function initPaintedBlockEvents(): void {
  world.beforeEvents.playerInteractWithBlock.subscribe(onInteractBefore);
  world.afterEvents.playerPlaceBlock.subscribe(onPlaced);
  world.afterEvents.playerBreakBlock.subscribe(onBroken);
  world.afterEvents.playerLeave.subscribe((event) => {
    pending.delete(event.playerId);
  });
}
