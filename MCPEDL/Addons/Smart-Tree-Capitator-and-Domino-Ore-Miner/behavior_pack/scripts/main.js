/**
 * Smart Tree Capitator & Domino Ore Miner
 * Created by ALNStudios — MCPE Curseforges
 *
 * Single-file self-contained Script API implementation.
 * Target: Minecraft Bedrock 1.21+ / Script API @minecraft/server 1.13.0+
 */

import { world, system, EquipmentSlot, ItemStack } from "@minecraft/server";

// ─── Configuration ────────────────────────────────────────────────────────────

const CONFIG = {
  TREE_CAPITATOR_ENABLED: true,
  DOMINO_ORE_MINER_ENABLED: true,
  MAX_TREE_BLOCKS: 128,
  MAX_TREE_HEIGHT: 320,
  TREE_HORIZONTAL_RANGE: 1,
  TREE_DOWNWARD_RANGE: 0,
  MATCH_TREE_SPECIES: true,
  MAX_ORE_CLUSTER_SIZE: 64,
  INSTANT_BURST: true,
  BLOCKS_PER_TICK: 6,
  DURABILITY_SAFETY_THRESHOLD: 5,
  ALERT_SOUND: "note.bass",
  ALERT_PITCH: 0.7,
  ALERT_VOLUME: 1.0,
  NETHER_GOLD_POLICY: "nether_gold",
};

// ─── Tool & Block Identifiers ─────────────────────────────────────────────────

const AXE_IDENTIFIERS = new Set([
  "minecraft:wooden_axe",
  "minecraft:stone_axe",
  "minecraft:iron_axe",
  "minecraft:golden_axe",
  "minecraft:diamond_axe",
  "minecraft:netherite_axe",
]);

const PICKAXE_TIERS = {
  "minecraft:wooden_axe": 1,
  "minecraft:golden_axe": 1,
  "minecraft:wooden_pickaxe": 1,
  "minecraft:golden_pickaxe": 1,
  "minecraft:stone_pickaxe": 2,
  "minecraft:iron_pickaxe": 3,
  "minecraft:diamond_pickaxe": 4,
  "minecraft:netherite_pickaxe": 5,
};

function isAxe(typeId) {
  if (!typeId) return false;
  return AXE_IDENTIFIERS.has(typeId) || typeId.endsWith("_axe");
}

function isPickaxe(typeId) {
  if (!typeId) return false;
  return Boolean(PICKAXE_TIERS[typeId]) || typeId.endsWith("_pickaxe");
}

function getPickaxeTier(typeId) {
  return PICKAXE_TIERS[typeId] || (typeId?.endsWith("_pickaxe") ? 3 : 0);
}

const ELIGIBLE_LOGS = new Set([
  // Oak
  "minecraft:oak_log", "minecraft:stripped_oak_log", "minecraft:oak_wood", "minecraft:stripped_oak_wood",
  // Spruce
  "minecraft:spruce_log", "minecraft:stripped_spruce_log", "minecraft:spruce_wood", "minecraft:stripped_spruce_wood",
  // Birch
  "minecraft:birch_log", "minecraft:stripped_birch_log", "minecraft:birch_wood", "minecraft:stripped_birch_wood",
  // Jungle
  "minecraft:jungle_log", "minecraft:stripped_jungle_log", "minecraft:jungle_wood", "minecraft:stripped_jungle_wood",
  // Acacia
  "minecraft:acacia_log", "minecraft:stripped_acacia_log", "minecraft:acacia_wood", "minecraft:stripped_acacia_wood",
  // Dark Oak
  "minecraft:dark_oak_log", "minecraft:stripped_dark_oak_log", "minecraft:dark_oak_wood", "minecraft:stripped_dark_oak_wood",
  // Mangrove
  "minecraft:mangrove_log", "minecraft:stripped_mangrove_log", "minecraft:mangrove_wood", "minecraft:stripped_mangrove_wood",
  "minecraft:mangrove_roots", "minecraft:muddy_mangrove_roots",
  // Cherry
  "minecraft:cherry_log", "minecraft:stripped_cherry_log", "minecraft:cherry_wood", "minecraft:stripped_cherry_wood",
  // Pale Oak
  "minecraft:pale_oak_log", "minecraft:stripped_pale_oak_log", "minecraft:pale_oak_wood", "minecraft:stripped_pale_oak_wood",
  // Nether Fungi
  "minecraft:crimson_stem", "minecraft:stripped_crimson_stem", "minecraft:crimson_hyphae", "minecraft:stripped_crimson_hyphae",
  "minecraft:warped_stem", "minecraft:stripped_warped_stem", "minecraft:warped_hyphae", "minecraft:stripped_warped_hyphae",
]);

function isEligibleLog(blockId) {
  if (!blockId) return false;
  if (ELIGIBLE_LOGS.has(blockId)) return true;
  return /(log|wood|stem|hyphae|mangrove_roots)$/i.test(blockId);
}

function getWoodSpecies(typeId) {
  if (!typeId) return null;
  const match = typeId.match(/(dark_oak|pale_oak|oak|spruce|birch|jungle|acacia|mangrove|cherry|crimson|warped)/i);
  return match ? match[1].toLowerCase() : null;
}

function isMatchingLog(blockId, targetSpecies) {
  if (!isEligibleLog(blockId)) return false;
  if (!CONFIG.MATCH_TREE_SPECIES || !targetSpecies) return true;
  const species = getWoodSpecies(blockId);
  return !species || species === targetSpecies;
}

const ORE_DEFINITIONS = {
  // Coal (Tier 1: Wood+)
  "minecraft:coal_ore": { category: "coal", minTier: 1, dropItem: "minecraft:coal" },
  "minecraft:deepslate_coal_ore": { category: "coal", minTier: 1, dropItem: "minecraft:coal" },

  // Iron (Tier 2: Stone+)
  "minecraft:iron_ore": { category: "iron", minTier: 2, dropItem: "minecraft:raw_iron" },
  "minecraft:deepslate_iron_ore": { category: "iron", minTier: 2, dropItem: "minecraft:raw_iron" },

  // Copper (Tier 2: Stone+)
  "minecraft:copper_ore": { category: "copper", minTier: 2, dropItem: "minecraft:raw_copper", minDrop: 2, maxDrop: 5 },
  "minecraft:deepslate_copper_ore": { category: "copper", minTier: 2, dropItem: "minecraft:raw_copper", minDrop: 2, maxDrop: 5 },

  // Lapis Lazuli (Tier 2: Stone+)
  "minecraft:lapis_ore": { category: "lapis", minTier: 2, dropItem: "minecraft:lapis_lazuli", minDrop: 4, maxDrop: 9 },
  "minecraft:deepslate_lapis_ore": { category: "lapis", minTier: 2, dropItem: "minecraft:lapis_lazuli", minDrop: 4, maxDrop: 9 },

  // Gold (Tier 3: Iron+)
  "minecraft:gold_ore": { category: "gold", minTier: 3, dropItem: "minecraft:raw_gold" },
  "minecraft:deepslate_gold_ore": { category: "gold", minTier: 3, dropItem: "minecraft:raw_gold" },

  // Nether Gold (Tier 1: Wood+)
  "minecraft:nether_gold_ore": {
    category: CONFIG.NETHER_GOLD_POLICY,
    minTier: 1,
    dropItem: "minecraft:gold_nugget",
    minDrop: 2,
    maxDrop: 6,
  },

  // Redstone (Tier 3: Iron+)
  "minecraft:redstone_ore": { category: "redstone", minTier: 3, dropItem: "minecraft:redstone", minDrop: 4, maxDrop: 5 },
  "minecraft:deepslate_redstone_ore": { category: "redstone", minTier: 3, dropItem: "minecraft:redstone", minDrop: 4, maxDrop: 5 },
  "minecraft:lit_redstone_ore": { category: "redstone", minTier: 3, dropItem: "minecraft:redstone", minDrop: 4, maxDrop: 5 },
  "minecraft:lit_deepslate_redstone_ore": { category: "redstone", minTier: 3, dropItem: "minecraft:redstone", minDrop: 4, maxDrop: 5 },

  // Diamond (Tier 3: Iron+)
  "minecraft:diamond_ore": { category: "diamond", minTier: 3, dropItem: "minecraft:diamond" },
  "minecraft:deepslate_diamond_ore": { category: "diamond", minTier: 3, dropItem: "minecraft:diamond" },

  // Emerald (Tier 3: Iron+)
  "minecraft:emerald_ore": { category: "emerald", minTier: 3, dropItem: "minecraft:emerald" },
  "minecraft:deepslate_emerald_ore": { category: "emerald", minTier: 3, dropItem: "minecraft:emerald" },

  // Nether Quartz (Tier 1: Wood+)
  "minecraft:quartz_ore": { category: "quartz", minTier: 1, dropItem: "minecraft:quartz" },
  "minecraft:nether_quartz_ore": { category: "quartz", minTier: 1, dropItem: "minecraft:quartz" },

  // Ancient Debris (Tier 4: Diamond+)
  "minecraft:ancient_debris": { category: "ancient_debris", minTier: 4, dropItem: "minecraft:ancient_debris" },
};

function getOreInfo(blockId) {
  if (!blockId) return null;
  return ORE_DEFINITIONS[blockId] || null;
}

const NEIGHBOR_OFFSETS_26 = [];
for (let dx = -1; dx <= 1; dx++) {
  for (let dy = -1; dy <= 1; dy++) {
    for (let dz = -1; dz <= 1; dz++) {
      if (dx === 0 && dy === 0 && dz === 0) continue;
      NEIGHBOR_OFFSETS_26.push({ x: dx, y: dy, z: dz });
    }
  }
}

// ─── Durability & Tool Protection Helpers ─────────────────────────────────────

function getMainhandTool(player) {
  if (!player || !player.isValid()) return undefined;
  const equippable = player.getComponent("minecraft:equippable");
  if (!equippable) return undefined;
  return equippable.getEquipment(EquipmentSlot.Mainhand);
}

function checkToolSafety(player) {
  if (!player || !player.isValid()) {
    return { safe: false, remaining: 0 };
  }

  const tool = getMainhandTool(player);
  if (!tool) {
    return { safe: false, remaining: 0 };
  }

  const durabilityComp = tool.getComponent("minecraft:durability");
  if (!durabilityComp) {
    return { safe: true, tool, remaining: 9999 };
  }

  const remaining = durabilityComp.maxDurability - durabilityComp.damage;
  if (remaining <= CONFIG.DURABILITY_SAFETY_THRESHOLD) {
    return { safe: false, tool, remaining };
  }

  return { safe: true, tool, remaining };
}

function applyToolDurabilityDamage(player) {
  if (!player || !player.isValid()) return false;

  const equippable = player.getComponent("minecraft:equippable");
  if (!equippable) return false;

  const tool = equippable.getEquipment(EquipmentSlot.Mainhand);
  if (!tool) return false;

  const durabilityComp = tool.getComponent("minecraft:durability");
  if (!durabilityComp) return true;

  let unbreakingLevel = 0;
  try {
    const enchantable = tool.getComponent("minecraft:enchantable");
    if (enchantable) {
      const unbreaking = enchantable.getEnchantment("unbreaking");
      if (unbreaking && typeof unbreaking.level === "number") {
        unbreakingLevel = unbreaking.level;
      }
    }
  } catch (err) {}

  const shouldTakeDamage = unbreakingLevel > 0
    ? (Math.random() < 1.0 / (unbreakingLevel + 1))
    : true;

  if (shouldTakeDamage) {
    durabilityComp.damage += 1;

    if (durabilityComp.damage >= durabilityComp.maxDurability) {
      equippable.setEquipment(EquipmentSlot.Mainhand, undefined);
      try {
        player.playSound("random.break", { volume: 1.0, pitch: 0.9 });
      } catch (e) {}
      return false;
    }

    equippable.setEquipment(EquipmentSlot.Mainhand, tool);
  }

  return true;
}

function notifyToolProtection(player, remainingDurability) {
  if (!player || !player.isValid()) return;

  try {
    player.playSound(CONFIG.ALERT_SOUND, {
      volume: CONFIG.ALERT_VOLUME,
      pitch: CONFIG.ALERT_PITCH,
    });
  } catch (e) {}

  try {
    player.onScreenDisplay.setActionBar(
      `§e[Tool Protection] §cStopped mining to save tool! §6(${remainingDurability} durability left)`
    );
  } catch (e) {}
}

function calculateFortuneDropCount(fortuneLevel, minBase = 1, maxBase = 1) {
  const baseCount = minBase === maxBase
    ? minBase
    : Math.floor(Math.random() * (maxBase - minBase + 1)) + minBase;

  if (fortuneLevel <= 0) return baseCount;
  const multiplier = Math.max(1, Math.floor(Math.random() * (fortuneLevel + 2)));
  return Math.min(baseCount * multiplier, 64);
}

function isTreeCanopy(dimension, blocks) {
  if (!blocks || blocks.length === 0) return false;
  const candidates = [...blocks].sort((a, b) => b.y - a.y).slice(0, 8);
  for (const pos of candidates) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        for (let dy = -1; dy <= 2; dy++) {
          try {
            const b = dimension.getBlock({ x: pos.x + dx, y: pos.y + dy, z: pos.z + dz });
            if (!b) continue;

            if (b.typeId.includes("wart_block") || b.typeId.includes("shroomlight")) {
              return true;
            }

            if (b.typeId.includes("leaves")) {
              const permutation = b.permutation;
              const isPersistent = permutation?.getState("persistent_bit");
              if (isPersistent === true) {
                continue;
              }
              return true;
            }
          } catch (e) {}
        }
      }
    }
  }
  return false;
}

// ─── Tree Capitator Execution ─────────────────────────────────────────────────

function executeTreeCapitator(player, dimension, startLoc, startBlockId, onComplete) {
  if (typeof startBlockId === "function") {
    onComplete = startBlockId;
    startBlockId = null;
  }
  if (!CONFIG.TREE_CAPITATOR_ENABLED) {
    if (onComplete) onComplete();
    return;
  }

  const targetSpecies = startBlockId ? getWoodSpecies(startBlockId) : null;
  const visited = new Set();
  visited.add(`${startLoc.x},${startLoc.y},${startLoc.z}`);

  const blocksToBreak = [];
  const queue = [{ x: startLoc.x, y: startLoc.y, z: startLoc.z }];

  while (queue.length > 0 && blocksToBreak.length < CONFIG.MAX_TREE_BLOCKS) {
    const current = queue.shift();
    try {
      const block = dimension.getBlock(current);
      if (!block) continue;
      const typeId = block.typeId;

      if (isMatchingLog(typeId, targetSpecies)) {
        blocksToBreak.push({ x: current.x, y: current.y, z: current.z });

        for (const offset of NEIGHBOR_OFFSETS_26) {
          const nx = current.x + offset.x;
          const ny = current.y + offset.y;
          const nz = current.z + offset.z;

          if (ny > CONFIG.MAX_TREE_HEIGHT || ny < startLoc.y) continue;

          const key = `${nx},${ny},${nz}`;
          if (!visited.has(key)) {
            visited.add(key);
            queue.push({ x: nx, y: ny, z: nz });
          }
        }
      }
    } catch (e) {}
  }

  if (blocksToBreak.length === 0) {
    if (onComplete) onComplete();
    return;
  }

  if (!isTreeCanopy(dimension, blocksToBreak)) {
    if (onComplete) onComplete();
    return;
  }

  let index = 0;
  function processBatch() {
    const batchLimit = Math.min(index + CONFIG.BLOCKS_PER_TICK, blocksToBreak.length);
    while (index < batchLimit) {
      const safety = checkToolSafety(player);
      if (!safety.safe) {
        notifyToolProtection(player, safety.remaining);
        if (onComplete) onComplete();
        return;
      }

      const pos = blocksToBreak[index++];
      try {
        const block = dimension.getBlock(pos);
        if (block && isEligibleLog(block.typeId)) {
          block.setType("minecraft:air");
          dimension.spawnItem(new ItemStack(block.typeId, 1), pos);
          applyToolDurabilityDamage(player);
        }
      } catch (e) {}
    }

    if (index < blocksToBreak.length) {
      system.run(processBatch);
    } else {
      if (onComplete) onComplete();
    }
  }

  processBatch();
}

// ─── Domino Ore Miner Execution ───────────────────────────────────────────────

function executeOreMiner(player, dimension, startLoc, startBlockId, onComplete) {
  if (!CONFIG.DOMINO_ORE_MINER_ENABLED) {
    if (onComplete) onComplete();
    return;
  }

  const oreInfo = getOreInfo(startBlockId);
  if (!oreInfo) {
    if (onComplete) onComplete();
    return;
  }

  const tool = getMainhandTool(player);
  const toolTier = tool ? getPickaxeTier(tool.typeId) : 0;
  if (toolTier < oreInfo.minTier) {
    if (onComplete) onComplete();
    return;
  }

  let fortuneLevel = 0;
  let silkTouch = false;
  try {
    const enchantable = tool?.component?.getComponent?.("minecraft:enchantable");
    if (enchantable) {
      const fortune = enchantable.getEnchantment("fortune");
      if (fortune && typeof fortune.level === "number") fortuneLevel = fortune.level;
      const silk = enchantable.getEnchantment("silk_touch");
      if (silk) silkTouch = true;
    }
  } catch (e) {}

  const visited = new Set();
  visited.add(`${startLoc.x},${startLoc.y},${startLoc.z}`);

  const blocksToBreak = [];
  const queue = [{ x: startLoc.x, y: startLoc.y, z: startLoc.z }];

  while (queue.length > 0 && blocksToBreak.length < CONFIG.MAX_ORE_CLUSTER_SIZE) {
    const current = queue.shift();
    try {
      const block = dimension.getBlock(current);
      if (!block) continue;

      const currentOre = getOreInfo(block.typeId);
      if (currentOre && currentOre.category === oreInfo.category) {
        blocksToBreak.push({ x: current.x, y: current.y, z: current.z, blockId: block.typeId, ore: currentOre });

        for (const offset of NEIGHBOR_OFFSETS_26) {
          const nx = current.x + offset.x;
          const ny = current.y + offset.y;
          const nz = current.z + offset.z;

          const key = `${nx},${ny},${nz}`;
          if (!visited.has(key)) {
            visited.add(key);
            queue.push({ x: nx, y: ny, z: nz });
          }
        }
      }
    } catch (e) {}
  }

  if (blocksToBreak.length === 0) {
    if (onComplete) onComplete();
    return;
  }

  let index = 0;
  function processBatch() {
    const batchLimit = Math.min(index + CONFIG.BLOCKS_PER_TICK, blocksToBreak.length);
    while (index < batchLimit) {
      const safety = checkToolSafety(player);
      if (!safety.safe) {
        notifyToolProtection(player, safety.remaining);
        if (onComplete) onComplete();
        return;
      }

      const itemData = blocksToBreak[index++];
      try {
        const block = dimension.getBlock(itemData);
        if (block && getOreInfo(block.typeId)) {
          block.setType("minecraft:air");

          const dropId = silkTouch ? itemData.blockId : itemData.ore.dropItem;
          const dropCount = silkTouch
            ? 1
            : calculateFortuneDropCount(
                fortuneLevel,
                itemData.ore.minDrop || 1,
                itemData.ore.maxDrop || 1
              );

          if (dropId && dropCount > 0) {
            dimension.spawnItem(new ItemStack(dropId, dropCount), itemData);
          }

          applyToolDurabilityDamage(player);
        }
      } catch (e) {}
    }

    if (index < blocksToBreak.length) {
      system.run(processBatch);
    } else {
      if (onComplete) onComplete();
    }
  }

  processBatch();
}

// ─── World Event Listeners ────────────────────────────────────────────────────

world.afterEvents.playerBreakBlock.subscribe((event) => {
  const { player, block, dimension } = event;
  if (!player || !block) return;

  if (!player.isSneaking) return;

  const tool = getMainhandTool(player);
  if (!tool) return;

  const typeId = tool.typeId;
  const blockId = block.typeId;

  if (isAxe(typeId) && isEligibleLog(blockId)) {
    executeTreeCapitator(player, dimension, block, blockId);
    return;
  }

  if (isPickaxe(typeId) && getOreInfo(blockId)) {
    executeOreMiner(player, dimension, block, blockId);
    return;
  }
});
