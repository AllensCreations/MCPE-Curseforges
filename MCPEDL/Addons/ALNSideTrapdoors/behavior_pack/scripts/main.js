import { world, system } from "@minecraft/server";
const WOODS = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "pale_oak", "bamboo", "poplar", "crimson", "warped"];
const IDS = new Set(WOODS.map((wood) => "aln:" + wood + "_side_trapdoor"));
const COMPONENT = "aln:side_trapdoor";
const DIRECTION = "minecraft:cardinal_direction";
const LEFT = {
    north: { x: -1, z: 0 },
    south: { x: 1, z: 0 },
    east: { x: 0, z: -1 },
    west: { x: 0, z: 1 },
};
function isPanel(block) {
    if (!block)
        return false;
    try {
        return IDS.has(block.typeId);
    }
    catch {
        return false;
    }
}
function hasBlock(block) {
    if (!block)
        return false;
    try {
        return !block.isAir && !block.isLiquid;
    }
    catch {
        return false;
    }
}
function stateOf(block, name) {
    try {
        return block.permutation.getState(name);
    }
    catch {
        return undefined;
    }
}
function neighbor(block, dx, dz) {
    try {
        return block.dimension.getBlock({ x: block.x + dx, y: block.y, z: block.z + dz });
    }
    catch {
        return undefined;
    }
}
function setState(block, name, value) {
    try {
        block.setPermutation(block.permutation.withState(name, value));
    }
    catch {
        return;
    }
}
function partnerOf(block) {
    const direction = stateOf(block, DIRECTION);
    const hinge = stateOf(block, "aln:hinge");
    if (typeof direction !== "string")
        return undefined;
    const left = LEFT[direction];
    if (!left)
        return undefined;
    const sign = hinge === "left" ? -1 : 1;
    const other = neighbor(block, left.x * sign, left.z * sign);
    if (!isPanel(other))
        return undefined;
    if (stateOf(other, DIRECTION) !== direction)
        return undefined;
    if (stateOf(other, "aln:hinge") === hinge)
        return undefined;
    return other;
}
function toggle(block) {
    const open = stateOf(block, "aln:open") !== true;
    const other = partnerOf(block);
    setState(block, "aln:open", open);
    if (other)
        setState(other, "aln:open", open);
}
function applyPower(block, level) {
    const powered = level > 0;
    if ((stateOf(block, "aln:powered") === true) === powered)
        return;
    try {
        block.setPermutation(block.permutation.withState("aln:powered", powered).withState("aln:open", powered));
    }
    catch {
        return;
    }
}
let pendingClick;
function takeClick(block) {
    const click = pendingClick;
    pendingClick = undefined;
    if (!click)
        return undefined;
    const dx = block.x - click.x;
    const dy = block.y - click.y;
    const dz = block.z - click.z;
    if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 1)
        return undefined;
    let x = click.fx - dx;
    let z = click.fz - dz;
    if (x < -0.001 || x > 1.001)
        x = click.fx;
    if (z < -0.001 || z > 1.001)
        z = click.fz;
    return { x, z };
}
function clickedRight(direction, point) {
    if (!point)
        return false;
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
function chooseHinge(block) {
    const point = takeClick(block);
    const direction = stateOf(block, DIRECTION);
    if (typeof direction !== "string")
        return;
    const left = LEFT[direction];
    if (!left)
        return;
    const leftSide = neighbor(block, left.x, left.z);
    const rightSide = neighbor(block, -left.x, -left.z);
    const hasLeft = isPanel(leftSide);
    const hasRight = isPanel(rightSide);
    const blockLeft = hasBlock(leftSide);
    const blockRight = hasBlock(rightSide);
    let hinge = "left";
    if (hasLeft && !hasRight) {
        hinge = "right";
    }
    else if (hasRight && !hasLeft) {
        hinge = "left";
    }
    else if (blockLeft && !blockRight) {
        hinge = "left";
    }
    else if (blockRight && !blockLeft) {
        hinge = "right";
    }
    else if (clickedRight(direction, point)) {
        hinge = "right";
    }
    if (stateOf(block, "aln:hinge") !== hinge)
        setState(block, "aln:hinge", hinge);
}
function register(registry) {
    const base = {
        onPlayerInteract(event) {
            if (!isPanel(event.block))
                return;
            if (event.player && event.player.isSneaking)
                return;
            toggle(event.block);
        },
    };
    try {
        registry.registerCustomComponent(COMPONENT, {
            ...base,
            onRedstoneUpdate(event) {
                if (isPanel(event.block))
                    applyPower(event.block, event.powerLevel);
            },
        });
    }
    catch (error) {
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
    if (!isPanel(event.block))
        return;
    chooseHinge(event.block);
});
