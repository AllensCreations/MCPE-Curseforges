import { world, system, Block, BlockComponentRegistry, BlockComponentPlayerInteractEvent, BlockComponentRedstoneUpdateEvent } from "@minecraft/server";

const WOODS: string[] = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "pale_oak", "bamboo", "poplar", "crimson", "warped"];
const IDS: Set<string> = new Set(WOODS.map((wood) => "aln:" + wood + "_side_trapdoor"));
const COMPONENT = "aln:side_trapdoor";
const DIRECTION = "minecraft:cardinal_direction";
const LEFT: Record<string, { x: number; z: number }> = {
  north: { x: -1, z: 0 },
  south: { x: 1, z: 0 },
  east: { x: 0, z: -1 },
  west: { x: 0, z: 1 },
};

function isPanel(block: Block | undefined): block is Block {
  if (!block) return false;
  try {
    return IDS.has(block.typeId);
  } catch {
    return false;
  }
}

function stateOf(block: Block, name: string): string | number | boolean | undefined {
  try {
    return block.permutation.getState(name as never);
  } catch {
    return undefined;
  }
}

function neighbor(block: Block, dx: number, dz: number): Block | undefined {
  try {
    return block.dimension.getBlock({ x: block.x + dx, y: block.y, z: block.z + dz });
  } catch {
    return undefined;
  }
}

function setState(block: Block, name: string, value: string | number | boolean): void {
  try {
    block.setPermutation(block.permutation.withState(name as never, value as never));
  } catch {
    return;
  }
}

function partnerOf(block: Block): Block | undefined {
  const direction = stateOf(block, DIRECTION);
  const hinge = stateOf(block, "aln:hinge");
  if (typeof direction !== "string") return undefined;
  const left = LEFT[direction];
  if (!left) return undefined;
  const sign = hinge === "left" ? -1 : 1;
  const other = neighbor(block, left.x * sign, left.z * sign);
  if (!isPanel(other)) return undefined;
  if (stateOf(other, DIRECTION) !== direction) return undefined;
  if (stateOf(other, "aln:hinge") === hinge) return undefined;
  return other;
}

function toggle(block: Block): void {
  const open = stateOf(block, "aln:open") !== true;
  const other = partnerOf(block);
  setState(block, "aln:open", open);
  if (other) setState(other, "aln:open", open);
}

function applyPower(block: Block, level: number): void {
  const powered = level > 0;
  if ((stateOf(block, "aln:powered") === true) === powered) return;
  try {
    block.setPermutation(block.permutation.withState("aln:powered" as never, powered as never).withState("aln:open" as never, powered as never));
  } catch {
    return;
  }
}

function chooseHinge(block: Block, sneaking: boolean): void {
  const direction = stateOf(block, DIRECTION);
  if (typeof direction !== "string") return;
  const left = LEFT[direction];
  if (!left) return;
  const leftNeighbor = neighbor(block, left.x, left.z);
  const rightNeighbor = neighbor(block, -left.x, -left.z);
  let hinge = sneaking ? "right" : "left";
  if (isPanel(leftNeighbor) && stateOf(leftNeighbor, DIRECTION) === direction && stateOf(leftNeighbor, "aln:hinge") === "left") {
    hinge = "right";
  } else if (isPanel(rightNeighbor) && stateOf(rightNeighbor, DIRECTION) === direction && stateOf(rightNeighbor, "aln:hinge") === "right") {
    hinge = "left";
  }
  if (stateOf(block, "aln:hinge") !== hinge) setState(block, "aln:hinge", hinge);
}

function register(registry: BlockComponentRegistry): void {
  const base = {
    onPlayerInteract(event: BlockComponentPlayerInteractEvent): void {
      if (!isPanel(event.block)) return;
      if (event.player && event.player.isSneaking) return;
      toggle(event.block);
    },
  };
  try {
    registry.registerCustomComponent(COMPONENT, {
      ...base,
      onRedstoneUpdate(event: BlockComponentRedstoneUpdateEvent): void {
        if (isPanel(event.block)) applyPower(event.block, event.powerLevel);
      },
    });
  } catch (error) {
    console.warn("ALN:SideTrapdoors redstone hook unavailable: " + String(error));
    registry.registerCustomComponent(COMPONENT, base);
  }
}

system.beforeEvents.startup.subscribe((init) => {
  register(init.blockComponentRegistry);
});

world.afterEvents.playerPlaceBlock.subscribe((event) => {
  if (!isPanel(event.block)) return;
  chooseHinge(event.block, event.player.isSneaking);
});
