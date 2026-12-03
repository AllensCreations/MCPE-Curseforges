import { world, BlockPermutation, ItemStack, Block, Player, GameMode, EntityComponentTypes, BlockComponentRegistry, BlockCustomComponent, BlockComponentRedstoneUpdateEvent, PlayerBreakBlockAfterEvent, BlockExplodeAfterEvent } from "@minecraft/server";
import {
  DOOR_BLOCK_IDS,
  TRAPDOOR_BLOCK_IDS,
  splitIndex,
  joinIndex,
  vanillaDoorIndex,
  metalKind,
  isDoorItem,
  isTrapdoorItem,
} from "./itemCatalog.js";

type Kind = "wood" | "iron";
type Edge = "north" | "south" | "east" | "west";

const BRUSH_ID = "aln:paintbrush";
const DOOR_DIRECTION_EDGE: Record<Edge, Edge> = { north: "west", south: "east", east: "south", west: "north" };
const TRAP_DIRECTION_EDGE: Edge[] = ["east", "west", "north", "south"];

function stateOf(permutation: BlockPermutation, name: string): string | number | boolean | undefined {
  return permutation.getState(name as never);
}

function withStateOf(permutation: BlockPermutation, name: string, value: boolean): BlockPermutation {
  return permutation.withState(name as never, value as never);
}

function toEdge(value: string | number | boolean | undefined): Edge {
  return value === "north" || value === "south" || value === "east" || value === "west" ? value : "north";
}

function doorPermutation(index: number, half: string, kind: Kind, dir: Edge, open: boolean, hinge: boolean): BlockPermutation {
  const parts = splitIndex(index);
  return BlockPermutation.resolve(DOOR_BLOCK_IDS[parts.block], {
    "aln:half": half,
    "aln:a": parts.a,
    "aln:b": parts.b,
    "aln:kind": kind,
    "aln:dir": dir,
    "aln:open": open,
    "aln:hinge": hinge,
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
  return joinIndex(block < 0 ? 0 : block, Number(stateOf(permutation, "aln:a")), Number(stateOf(permutation, "aln:b")));
}

function kindOf(permutation: BlockPermutation): Kind {
  return stateOf(permutation, "aln:kind") === "iron" ? "iron" : "wood";
}

function originKey(dimensionId: string, x: number, y: number, z: number): string {
  return "aln_orig:" + dimensionId + ":" + x + ":" + y + ":" + z;
}

function isPaintedDoor(typeId: string): boolean {
  return DOOR_BLOCK_IDS.indexOf(typeId) >= 0;
}

function isPaintedTrapdoor(typeId: string): boolean {
  return TRAPDOOR_BLOCK_IDS.indexOf(typeId) >= 0;
}

export function isPaintableDoorBlock(typeId: string): boolean {
  return isPaintedDoor(typeId) || isDoorItem(typeId);
}

export function isPaintableTrapdoorBlock(typeId: string): boolean {
  return isPaintedTrapdoor(typeId) || isTrapdoorItem(typeId);
}

export function currentOpen(block: Block): boolean | undefined {
  const permutation = block.permutation;
  const id = block.typeId;
  if (isPaintedDoor(id) || isPaintedTrapdoor(id)) {
    return stateOf(permutation, "aln:open") === true;
  }
  if (isDoorItem(id)) {
    const isUpper = stateOf(permutation, "upper_block_bit") === true;
    const lower = isUpper ? block.below() : block;
    return lower ? stateOf(lower.permutation, "open_bit") === true : undefined;
  }
  if (isTrapdoorItem(id)) {
    return stateOf(permutation, "open_bit") === true;
  }
  return undefined;
}

function repaintDoor(block: Block, index: number, forceOpen: boolean | undefined): boolean {
  const permutation = block.permutation;
  const open = forceOpen !== undefined ? forceOpen : stateOf(permutation, "aln:open") === true;
  const half = String(stateOf(permutation, "aln:half"));
  const painted = doorPermutation(index, half, kindOf(permutation), toEdge(stateOf(permutation, "aln:dir")), open, stateOf(permutation, "aln:hinge") === true);
  const other = half === "lower" ? block.above() : block.below();
  const synced = other && isPaintedDoor(other.typeId) ? withStateOf(other.permutation, "aln:open", open) : undefined;
  block.setPermutation(painted);
  if (other && synced) {
    other.setPermutation(synced);
  }
  return true;
}

function convertDoor(block: Block, index: number, forceOpen: boolean | undefined): boolean {
  const isUpper = stateOf(block.permutation, "upper_block_bit") === true;
  const lower = isUpper ? block.below() : block;
  const upper = isUpper ? block : block.above();
  if (!lower || !upper || lower.typeId !== block.typeId || upper.typeId !== block.typeId) {
    return false;
  }
  const kind = metalKind(block.typeId);
  const edge = DOOR_DIRECTION_EDGE[toEdge(stateOf(lower.permutation, "minecraft:cardinal_direction"))];
  const open = forceOpen !== undefined ? forceOpen : stateOf(lower.permutation, "open_bit") === true;
  const hinge = stateOf(upper.permutation, "door_hinge_bit") === true || stateOf(lower.permutation, "door_hinge_bit") === true;
  const lowerIndex = isUpper ? vanillaDoorIndex(block.typeId, "lower") : index;
  const upperIndex = isUpper ? index : vanillaDoorIndex(block.typeId, "upper");
  const lowerPermutation = doorPermutation(lowerIndex, "lower", kind, edge, open, hinge);
  const upperPermutation = doorPermutation(upperIndex, "upper", kind, edge, open, hinge);
  const lowerBefore = lower.permutation;
  const key = originKey(block.dimension.id, lower.x, lower.y, lower.z);
  world.setDynamicProperty(key, block.typeId);
  try {
    lower.setPermutation(lowerPermutation);
    upper.setPermutation(upperPermutation);
  } catch (error) {
    try {
      lower.setPermutation(lowerBefore);
    } catch {
      console.warn("ALN:CamouflageDoors could not restore the door after a paint error");
    }
    world.setDynamicProperty(key, undefined);
    throw error;
  }
  return true;
}

export function paintDoor(block: Block, index: number, forceOpen?: boolean): boolean {
  if (isPaintedDoor(block.typeId)) {
    return repaintDoor(block, index, forceOpen);
  }
  if (isDoorItem(block.typeId)) {
    return convertDoor(block, index, forceOpen);
  }
  return false;
}

function repaintTrapdoor(block: Block, index: number, forceOpen: boolean | undefined): boolean {
  const permutation = block.permutation;
  const open = forceOpen !== undefined ? forceOpen : stateOf(permutation, "aln:open") === true;
  block.setPermutation(
    trapPermutation(index, String(stateOf(permutation, "aln:half")), kindOf(permutation), toEdge(stateOf(permutation, "aln:dir")), open),
  );
  return true;
}

function convertTrapdoor(block: Block, index: number, forceOpen: boolean | undefined): boolean {
  const permutation = block.permutation;
  const kind = metalKind(block.typeId);
  const edge = TRAP_DIRECTION_EDGE[Number(stateOf(permutation, "direction"))] ?? "north";
  const half = stateOf(permutation, "upside_down_bit") === true ? "top" : "bottom";
  const open = forceOpen !== undefined ? forceOpen : stateOf(permutation, "open_bit") === true;
  world.setDynamicProperty(originKey(block.dimension.id, block.x, block.y, block.z), block.typeId);
  block.setPermutation(trapPermutation(index, half, kind, edge, open));
  return true;
}

export function paintTrapdoor(block: Block, index: number, forceOpen?: boolean): boolean {
  if (isPaintedTrapdoor(block.typeId)) {
    return repaintTrapdoor(block, index, forceOpen);
  }
  if (isTrapdoorItem(block.typeId)) {
    return convertTrapdoor(block, index, forceOpen);
  }
  return false;
}

function dropOrigin(dimensionId: string, x: number, y: number, z: number, fallback: string): ItemStack {
  const key = originKey(dimensionId, x, y, z);
  const stored = world.getDynamicProperty(key);
  world.setDynamicProperty(key, undefined);
  return new ItemStack(typeof stored === "string" ? stored : fallback, 1);
}

function isCreative(player: Player | undefined): boolean {
  try {
    return player !== undefined && player.getGameMode() === GameMode.Creative;
  } catch {
    return false;
  }
}

function breakDoorAt(lower: Block, upper: Block | undefined, kind: Kind, creative: boolean): void {
  const air = BlockPermutation.resolve("minecraft:air");
  if (isPaintedDoor(lower.typeId)) {
    lower.setPermutation(air);
  }
  if (upper && isPaintedDoor(upper.typeId)) {
    upper.setPermutation(air);
  }
  const item = dropOrigin(lower.dimension.id, lower.x, lower.y, lower.z, kind === "iron" ? "minecraft:iron_door" : "minecraft:wooden_door");
  clearPower(lower, lower.y);
  if (!creative) {
    lower.dimension.spawnItem(item, { x: lower.x + 0.5, y: lower.y + 0.5, z: lower.z + 0.5 });
  }
}

function onBroken(event: PlayerBreakBlockAfterEvent): void {
  const permutation = event.brokenBlockPermutation;
  const id = permutation.type.id;
  const block = event.block;
  const creative = isCreative(event.player);
  const kind = kindOf(permutation);
  if (isPaintedTrapdoor(id)) {
    const item = dropOrigin(event.dimension.id, block.x, block.y, block.z, kind === "iron" ? "minecraft:iron_trapdoor" : "minecraft:trapdoor");
    clearPower(block, block.y);
    if (!creative) {
      event.dimension.spawnItem(item, { x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 });
    }
    return;
  }
  if (isPaintedDoor(id)) {
    const isLower = stateOf(permutation, "aln:half") === "lower";
    const other = isLower ? block.above() : block.below();
    if (other && isPaintedDoor(other.typeId)) {
      other.setPermutation(BlockPermutation.resolve("minecraft:air"));
    }
    const lowerY = isLower ? block.y : block.y - 1;
    const item = dropOrigin(event.dimension.id, block.x, lowerY, block.z, kind === "iron" ? "minecraft:iron_door" : "minecraft:wooden_door");
    clearPower(block, lowerY);
    if (!creative) {
      event.dimension.spawnItem(item, { x: block.x + 0.5, y: lowerY + 0.5, z: block.z + 0.5 });
    }
    return;
  }
  const above = block.above();
  if (above && isPaintedDoor(above.typeId) && stateOf(above.permutation, "aln:half") === "lower") {
    breakDoorAt(above, above.above(), kindOf(above.permutation), creative);
  }
}

function onExploded(event: BlockExplodeAfterEvent): void {
  const permutation = event.explodedBlockPermutation;
  const id = permutation.type.id;
  const isDoor = isPaintedDoor(id);
  if (!isDoor && !isPaintedTrapdoor(id)) {
    return;
  }
  const block = event.block;
  const isUpper = isDoor && stateOf(permutation, "aln:half") === "upper";
  const y = isUpper ? block.y - 1 : block.y;
  if (isDoor) {
    const other = isUpper ? block.below() : block.above();
    if (other && isPaintedDoor(other.typeId)) {
      other.setPermutation(BlockPermutation.resolve("minecraft:air"));
    }
  }
  const key = originKey(event.dimension.id, block.x, y, block.z);
  clearPower(block, y);
  const stored = world.getDynamicProperty(key);
  if (typeof stored !== "string") {
    return;
  }
  world.setDynamicProperty(key, undefined);
  event.dimension.spawnItem(new ItemStack(stored, 1), { x: block.x + 0.5, y: y + 0.5, z: block.z + 0.5 });
}

function holdingBrushSneaking(player: Player | undefined): boolean {
  if (!player || !player.isSneaking) {
    return false;
  }
  const inventory = player.getComponent(EntityComponentTypes.Inventory);
  const container = inventory ? inventory.container : undefined;
  const item = container ? container.getItem(player.selectedSlotIndex) : undefined;
  return item !== undefined && item.typeId === BRUSH_ID;
}

function setDoorOpen(block: Block, open: boolean): void {
  const isLower = stateOf(block.permutation, "aln:half") === "lower";
  const other = isLower ? block.above() : block.below();
  block.setPermutation(withStateOf(block.permutation, "aln:open", open));
  if (other && isPaintedDoor(other.typeId)) {
    other.setPermutation(withStateOf(other.permutation, "aln:open", open));
  }
}

function toggleDoor(block: Block): void {
  setDoorOpen(block, stateOf(block.permutation, "aln:open") !== true);
}

function toggleTrapdoor(block: Block): void {
  const permutation = block.permutation;
  block.setPermutation(withStateOf(permutation, "aln:open", stateOf(permutation, "aln:open") !== true));
}

function powerKey(block: Block, y: number): string {
  return "aln_pow:" + block.dimension.id + ":" + block.x + ":" + y + ":" + block.z;
}

function clearPower(block: Block, y: number): void {
  world.setDynamicProperty(powerKey(block, y), undefined);
}

function powerOf(block: Block | undefined): number {
  if (!block || !isPaintedDoor(block.typeId)) {
    return 0;
  }
  try {
    return block.getRedstonePower() ?? 0;
  } catch {
    return 0;
  }
}

function applyPower(block: Block, level: number, isDoor: boolean): void {
  const isLower = stateOf(block.permutation, "aln:half") === "lower";
  const other = isDoor ? (isLower ? block.above() : block.below()) : undefined;
  const powered = Math.max(level, powerOf(other)) > 0;
  const key = powerKey(block, isDoor && !isLower ? block.y - 1 : block.y);
  if ((world.getDynamicProperty(key) === true) === powered) {
    return;
  }
  world.setDynamicProperty(key, powered ? true : undefined);
  if ((stateOf(block.permutation, "aln:open") === true) === powered) {
    return;
  }
  if (isDoor) {
    setDoorOpen(block, powered);
  } else {
    block.setPermutation(withStateOf(block.permutation, "aln:open", powered));
  }
}

function registerWithFallback(
  registry: BlockComponentRegistry,
  name: string,
  component: BlockCustomComponent,
  redstone: (event: BlockComponentRedstoneUpdateEvent) => void,
): void {
  try {
    registry.registerCustomComponent(name, { ...component, onRedstoneUpdate: redstone });
  } catch (error) {
    console.warn("ALN:CamouflageDoors: redstone hook unavailable for " + name + ": " + String(error));
    registry.registerCustomComponent(name, component);
  }
}

export function registerPaintedBlocks(registry: BlockComponentRegistry): void {
  registerWithFallback(
    registry,
    "aln:painted_door_use",
    {
      onPlayerInteract(event) {
        if (!holdingBrushSneaking(event.player) && kindOf(event.block.permutation) !== "iron") {
          toggleDoor(event.block);
        }
      },
    },
    (event) => applyPower(event.block, event.powerLevel, true),
  );
  registerWithFallback(
    registry,
    "aln:painted_trapdoor_use",
    {
      onPlayerInteract(event) {
        if (!holdingBrushSneaking(event.player) && kindOf(event.block.permutation) !== "iron") {
          toggleTrapdoor(event.block);
        }
      },
    },
    (event) => applyPower(event.block, event.powerLevel, false),
  );
}

export function initPaintedBlockEvents(): void {
  world.afterEvents.playerBreakBlock.subscribe(onBroken);
  world.afterEvents.blockExplode.subscribe(onExploded);
}
