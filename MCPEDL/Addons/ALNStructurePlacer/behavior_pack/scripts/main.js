import {
  world,
  system,
  GameMode,
  StructureRotation,
  StructureSaveMode,
  Direction,
} from "@minecraft/server";

const STRUCTURE_PREFIX = "aln_struct:";
const UNDO_ITEM_ID = "aln_struct:undo_tool";
const MAX_UNDO_HISTORY = 5;

/** @type {Map<string, Array<{ undoId: string, dimensionId: string, origin: { x: number, y: number, z: number }, structureId: string }>>} */
const undoHistory = new Map();

/**
 * Maps player yaw to a cardinal direction label and Bedrock StructureRotation.
 * Yaw: 0 = South (+Z), 90 = West (-X), 180/-180 = North (-Z), -90/270 = East (+X).
 * @param {number} yaw
 * @returns {{ cardinal: string, rotation: StructureRotation }}
 */
function getCardinalRotation(yaw) {
  const normalized = ((yaw % 360) + 360) % 360;
  if (normalized >= 315 || normalized < 45) {
    return { cardinal: "South", rotation: StructureRotation.None };
  }
  if (normalized >= 45 && normalized < 135) {
    return { cardinal: "West", rotation: StructureRotation.Rotate90 };
  }
  if (normalized >= 135 && normalized < 225) {
    return { cardinal: "North", rotation: StructureRotation.Rotate180 };
  }
  return { cardinal: "East", rotation: StructureRotation.Rotate270 };
}

/**
 * Computes the placement origin on top of or adjacent to the clicked block face.
 * @param {{ x: number, y: number, z: number }} blockLoc
 * @param {Direction} face
 * @returns {{ x: number, y: number, z: number }}
 */
function getPlacementOrigin(blockLoc, face) {
  const origin = { x: blockLoc.x, y: blockLoc.y, z: blockLoc.z };
  if (face === Direction.Up) origin.y += 1;
  else if (face === Direction.Down) origin.y -= 1;
  else if (face === Direction.North) origin.z -= 1;
  else if (face === Direction.South) origin.z += 1;
  else if (face === Direction.West) origin.x -= 1;
  else if (face === Direction.East) origin.x += 1;
  return origin;
}

/**
 * Returns rotated dimensions (swapping X and Z for 90/270 degree rotations).
 * @param {{ x: number, y: number, z: number }} size
 * @param {StructureRotation} rotation
 * @returns {{ x: number, y: number, z: number }}
 */
function getRotatedSize(size, rotation) {
  if (rotation === StructureRotation.Rotate90 || rotation === StructureRotation.Rotate270) {
    return { x: size.z, y: size.y, z: size.x };
  }
  return { x: size.x, y: size.y, z: size.z };
}

/**
 * Draws a particle bounding box around the target placement region.
 * @param {import("@minecraft/server").Dimension} dimension
 * @param {{ x: number, y: number, z: number }} origin
 * @param {{ x: number, y: number, z: number }} size
 */
function spawnBoundingBoxPreview(dimension, origin, size) {
  const maxX = origin.x + size.x;
  const maxY = origin.y + size.y;
  const maxZ = origin.z + size.z;
  const step = Math.max(1, Math.floor(Math.max(size.x, size.y, size.z) / 16));

  const trySpawn = (x, y, z) => {
    try {
      dimension.spawnParticle("minecraft:villager_happy", { x, y, z });
    } catch {
      // Ignore particles outside loaded/valid world bounds
    }
  };

  for (let x = origin.x; x <= maxX; x += step) {
    trySpawn(x, origin.y + 0.1, origin.z);
    trySpawn(x, origin.y + 0.1, maxZ);
    trySpawn(x, maxY, origin.z);
    trySpawn(x, maxY, maxZ);
  }
  for (let z = origin.z; z <= maxZ; z += step) {
    trySpawn(origin.x, origin.y + 0.1, z);
    trySpawn(maxX, origin.y + 0.1, z);
    trySpawn(origin.x, maxY, z);
    trySpawn(maxX, maxY, z);
  }
  for (let y = origin.y; y <= maxY; y += step) {
    trySpawn(origin.x, y, origin.z);
    trySpawn(maxX, y, origin.z);
    trySpawn(origin.x, y, maxZ);
    trySpawn(maxX, y, maxZ);
  }
}

/**
 * Consumes 1 item from the player's selected hotbar slot unless in Creative mode.
 * @param {import("@minecraft/server").Player} player
 */
function consumeHeldItem(player) {
  if (player.getGameMode() === GameMode.Creative) return;
  const equippable = player.getComponent("minecraft:equippable");
  if (!equippable) return;
  const held = equippable.getEquipment("Mainhand");
  if (!held) return;
  if (held.amount > 1) {
    held.amount -= 1;
    equippable.setEquipment("Mainhand", held);
  } else {
    equippable.setEquipment("Mainhand", undefined);
  }
}

/**
 * Undoes the most recent structure placement for a player.
 * @param {import("@minecraft/server").Player} player
 */
function undoLastPlacement(player) {
  const stack = undoHistory.get(player.id);
  if (!stack || stack.length === 0) {
    player.onScreenDisplay.setActionBar("§cNothing to undo.");
    return;
  }

  const entry = stack.pop();
  try {
    const dimension = world.getDimension(entry.dimensionId);
    world.structureManager.place(entry.undoId, dimension, entry.origin, {
      includeBlocks: true,
      includeEntities: true,
    });
    world.structureManager.delete(entry.undoId);
    player.playSound("random.pop");
    player.onScreenDisplay.setActionBar(`§aUndid placement of §e${entry.structureId.replace(STRUCTURE_PREFIX, "")}`);
  } catch (err) {
    player.onScreenDisplay.setActionBar(`§cUndo failed: ${err?.message ?? "area unavailable"}`);
  }
}

/**
 * Places or previews a structure at the clicked block face.
 * @param {import("@minecraft/server").Player} player
 * @param {import("@minecraft/server").Block} block
 * @param {Direction} blockFace
 * @param {string} structureId
 */
function handleStructureUse(player, block, blockFace, structureId) {
  const structure = world.structureManager.get(structureId);
  if (!structure) {
    player.onScreenDisplay.setActionBar(`§cStructure not found: ${structureId}`);
    return;
  }

  const origin = getPlacementOrigin(block.location, blockFace);
  const { cardinal, rotation } = getCardinalRotation(player.getRotation().y);
  const rotatedSize = getRotatedSize(structure.size, rotation);
  const shortName = structureId.replace(STRUCTURE_PREFIX, "");

  if (player.isSneaking) {
    spawnBoundingBoxPreview(player.dimension, origin, rotatedSize);
    player.onScreenDisplay.setActionBar(
      `§bPreview: §f${shortName} §7(${rotatedSize.x}x${rotatedSize.y}x${rotatedSize.z}) §e[${cardinal}]`
    );
    return;
  }

  const undoId = `aln_undo:${player.id.slice(-8)}_${Date.now()}`;
  const end = {
    x: origin.x + rotatedSize.x - 1,
    y: origin.y + rotatedSize.y - 1,
    z: origin.z + rotatedSize.z - 1,
  };

  let savedUndo = false;
  try {
    world.structureManager.createFromWorld(undoId, player.dimension, origin, end, {
      includeBlocks: true,
      includeEntities: true,
      saveMode: StructureSaveMode.Memory,
    });
    savedUndo = true;
  } catch {
    // Structure may be larger than world bounds or max snapshot size; still allow placement.
  }

  try {
    world.structureManager.place(structureId, player.dimension, origin, {
      rotation,
      includeBlocks: true,
      includeEntities: true,
    });

    if (savedUndo) {
      const stack = undoHistory.get(player.id) ?? [];
      stack.push({
        undoId,
        dimensionId: player.dimension.id,
        origin,
        structureId,
      });
      while (stack.length > MAX_UNDO_HISTORY) {
        const oldest = stack.shift();
        if (oldest) {
          try {
            world.structureManager.delete(oldest.undoId);
          } catch {
            // Ignore cleanup errors
          }
        }
      }
      undoHistory.set(player.id, stack);
    }

    consumeHeldItem(player);
    player.playSound("random.anvil_use");
    player.onScreenDisplay.setActionBar(`§aPlaced §f${shortName} §e[${cardinal}]`);
  } catch (err) {
    if (savedUndo) {
      try {
        world.structureManager.delete(undoId);
      } catch {
        // Ignore cleanup errors
      }
    }
    player.onScreenDisplay.setActionBar(`§cFailed to place structure: ${err?.message ?? "out of bounds"}`);
  }
}

world.beforeEvents.itemUseOn.subscribe((ev) => {
  const { itemStack, source, block, blockFace } = ev;
  if (!itemStack || !source) return;

  if (itemStack.typeId === UNDO_ITEM_ID) {
    ev.cancel = true;
    system.run(() => undoLastPlacement(source));
    return;
  }

  if (itemStack.typeId.startsWith(STRUCTURE_PREFIX)) {
    ev.cancel = true;
    const structureId = itemStack.typeId;
    system.run(() => handleStructureUse(source, block, blockFace, structureId));
  }
});

world.beforeEvents.itemUse.subscribe((ev) => {
  const { itemStack, source } = ev;
  if (!itemStack || !source) return;

  if (itemStack.typeId === UNDO_ITEM_ID) {
    ev.cancel = true;
    system.run(() => undoLastPlacement(source));
  }
});
