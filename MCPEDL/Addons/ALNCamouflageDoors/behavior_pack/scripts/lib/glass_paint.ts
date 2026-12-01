import { world, BlockPermutation, ItemStack, Block, Direction, PlayerBreakBlockAfterEvent } from "@minecraft/server";
import { splitIndex } from "./itemCatalog.js";

const GLASS_ID = "minecraft:glass";
const GLASS_BLOCK_IDS = ["aln:painted_glass", "aln:painted_glass_1", "aln:painted_glass_2"];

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
  if (GLASS_BLOCK_IDS.indexOf(permutation.type.id) < 0) {
    return 0;
  }
  return Number(permutation.getState("aln:f1" as never)) | (Number(permutation.getState("aln:f2" as never)) << 3);
}

export function isPaintableGlassBlock(typeId: string): boolean {
  return typeId === GLASS_ID || GLASS_BLOCK_IDS.indexOf(typeId) >= 0;
}

export function paintGlass(block: Block, index: number, face: Direction): boolean {
  if (!isPaintableGlassBlock(block.typeId)) {
    return false;
  }
  const faces = paintedFaces(block.permutation) | faceBit(face);
  const parts = splitIndex(index);
  block.setPermutation(
    BlockPermutation.resolve(GLASS_BLOCK_IDS[parts.block], {
      "aln:a": parts.a,
      "aln:b": parts.b,
      "aln:f1": faces & 7,
      "aln:f2": faces >> 3,
    }),
  );
  return true;
}

function onBroken(event: PlayerBreakBlockAfterEvent): void {
  if (GLASS_BLOCK_IDS.indexOf(event.brokenBlockPermutation.type.id) < 0) {
    return;
  }
  const block = event.block;
  event.dimension.spawnItem(new ItemStack(GLASS_ID, 1), { x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 });
}

export function initGlassPaintEvents(): void {
  world.afterEvents.playerBreakBlock.subscribe(onBroken);
}
