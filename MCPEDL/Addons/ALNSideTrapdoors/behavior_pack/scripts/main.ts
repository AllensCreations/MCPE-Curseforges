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

function hasBlock(block: Block | undefined): boolean {
  if (!block) return false;
  try {
    return !block.isAir && !block.isLiquid;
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

interface ClickPoint {
  x: number;
  y: number;
  z: number;
  fx: number;
  fz: number;
}

let pendingClick: ClickPoint | undefined;

function takeClick(block: Block): { x: number; z: number } | undefined {
  const click = pendingClick;
  pendingClick = undefined;
  if (!click) return undefined;
  const dx = block.x - click.x;
  const dy = block.y - click.y;
  const dz = block.z - click.z;
  if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 1) return undefined;
  let x = click.fx - dx;
  let z = click.fz - dz;
  if (x < -0.001 || x > 1.001) x = click.fx;
  if (z < -0.001 || z > 1.001) z = click.fz;
  return { x, z };
}

function clickedRight(direction: string, point: { x: number; z: number } | undefined): boolean {
  if (!point) return false;
  switch (direction) {
    case "east":
      return point.z > 0.5;
    case "west":
      return point.z < 0.5;
    case "north":
      return point.x > 0.5;
    case "south":
      return point.x < 0.5;
    default:
      return false;
  }
}

function chooseHinge(block: Block): void {
  const point = takeClick(block);
  const direction = stateOf(block, DIRECTION);
  if (typeof direction !== "string") return;
  const left = LEFT[direction];
  if (!left) return;
  const leftSide = neighbor(block, left.x, left.z);
  const rightSide = neighbor(block, -left.x, -left.z);
  const hasLeft = isPanel(leftSide);
  const hasRight = isPanel(rightSide);
  const blockLeft = hasBlock(leftSide);
  const blockRight = hasBlock(rightSide);
  let hinge = "left";
  if (hasLeft && !hasRight) {
    hinge = "right";
  } else if (hasRight && !hasLeft) {
    hinge = "left";
  } else if (blockLeft && !blockRight) {
    hinge = "left";
  } else if (blockRight && !blockLeft) {
    hinge = "right";
  } else if (clickedRight(direction, point)) {
    hinge = "right";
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

world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
  const location = event.faceLocation;
  pendingClick = { x: event.block.x, y: event.block.y, z: event.block.z, fx: location.x, fz: location.z };
});

world.afterEvents.playerPlaceBlock.subscribe((event) => {
  if (!isPanel(event.block)) return;
  chooseHinge(event.block);
});
