import { world, BlockPermutation, ItemStack, Block, Direction, GameMode, PlayerBreakBlockAfterEvent, BlockExplodeAfterEvent } from "@minecraft/server";
import { splitIndex, PAINTABLE } from "./itemCatalog.js";

const GLASS_ID = "minecraft:glass";
const PAINTED_IDS = ["aln:painted_glass", "aln:painted_glass_1", "aln:painted_glass_2"];

function faceBit(face: Direction): number {
  switch (face) {
    case Direction.North:
      return 1;
    case Direction.South:
      return 2;
    case Direction.East:
      return 4;
    case Direction.West:
      return 8;
    case Direction.Up:
      return 16;
    default:
      return 32;
  }
}

function paintedFaces(permutation: BlockPermutation): number {
  if (PAINTED_IDS.indexOf(permutation.type.id) < 0) {
    return 0;
  }
  return Number(permutation.getState("aln:f1" as never)) | (Number(permutation.getState("aln:f2" as never)) << 3);
}

export function isPaintableGlassBlock(typeId: string): boolean {
  return typeId === GLASS_ID || PAINTED_IDS.indexOf(typeId) >= 0;
}

export function paintGlass(block: Block, index: number, face: Direction): boolean {
  if (!isPaintableGlassBlock(block.typeId)) {
    return false;
  }
  const glassIndex = PAINTABLE[GLASS_ID].door;
  const permutation = block.permutation;
  const erase = index === glassIndex;
  const faces = erase ? paintedFaces(permutation) & ~faceBit(face) : paintedFaces(permutation) | faceBit(face);
  const keep = erase && PAINTED_IDS.indexOf(permutation.type.id) >= 0;
  const parts = splitIndex(index);
  const blockIndex = keep ? PAINTED_IDS.indexOf(permutation.type.id) : parts.block;
  block.setPermutation(
    BlockPermutation.resolve(PAINTED_IDS[blockIndex], {
      "aln:a": keep ? Number(permutation.getState("aln:a" as never)) : parts.a,
      "aln:b": keep ? Number(permutation.getState("aln:b" as never)) : parts.b,
      "aln:f1": faces & 7,
      "aln:f2": faces >> 3,
    }),
  );
  return true;
}

function onBroken(event: PlayerBreakBlockAfterEvent): void {
  if (PAINTED_IDS.indexOf(event.brokenBlockPermutation.type.id) < 0) {
    return;
  }
  try {
    if (event.player.getGameMode() === GameMode.Creative) {
      return;
    }
  } catch {
  }
  const block = event.block;
  event.dimension.spawnItem(new ItemStack(GLASS_ID, 1), { x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 });
}

function onExploded(event: BlockExplodeAfterEvent): void {
  if (PAINTED_IDS.indexOf(event.explodedBlockPermutation.type.id) < 0) {
    return;
  }
  const block = event.block;
  event.dimension.spawnItem(new ItemStack(GLASS_ID, 1), { x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 });
}

export function initGlassPaintEvents(): void {
  world.afterEvents.blockExplode.subscribe(onExploded);
  world.afterEvents.playerBreakBlock.subscribe(onBroken);
}
