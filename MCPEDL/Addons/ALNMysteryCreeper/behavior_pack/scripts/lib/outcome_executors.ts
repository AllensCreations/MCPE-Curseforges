import { EquipmentSlot, ItemStack, system } from "@minecraft/server";
import type { Dimension, Entity, Player, Vector3 } from "@minecraft/server";
import type { BlastContext, MysteryOutcome } from "./mystery_pools.js";

type Executor = (ctx: BlastContext) => void;

const AOE_RADIUS = 12;
const TRAP_RADIUS = 8;
const MAX_SPAWNS = 8;
const MAX_TRAPPED_PLAYERS = 4;
const TRAP_LIFETIME_TICKS = 600;
const ANVIL_CLEANUP_TICKS = 200;

function safe(action: () => void): void {
  try {
    action();
  } catch {
    return;
  }
}

function at(ctx: BlastContext, dx: number, dy: number, dz: number): BlastContext {
  return { dimension: ctx.dimension, location: { x: ctx.location.x + dx, y: ctx.location.y + dy, z: ctx.location.z + dz } };
}

function playersNear(ctx: BlastContext, radius: number): Player[] {
  try {
    return ctx.dimension.getPlayers({ location: ctx.location, maxDistance: radius });
  } catch {
    return [];
  }
}

function randomSpread(spread: number): number {
  return (Math.random() * 2 - 1) * spread;
}

function dropItems(ctx: BlastContext, itemId: string, perPiece: number, pieces: number): void {
  for (let i = 0; i < pieces; i++) {
    system.runTimeout(() => {
      safe(() => {
        const drop = ctx.dimension.spawnItem(new ItemStack(itemId, perPiece), {
          x: ctx.location.x,
          y: ctx.location.y + 0.8,
          z: ctx.location.z,
        });
        drop.applyImpulse({ x: randomSpread(0.2), y: 0.35, z: randomSpread(0.2) });
      });
    }, i * 2);
  }
}

function dropper(itemId: string, perPiece: number, pieces: number): Executor {
  return (ctx) => dropItems(ctx, itemId, perPiece, pieces);
}

function effectAura(effectId: string, seconds: number, amplifier: number, radius: number = AOE_RADIUS): Executor {
  return (ctx) => {
    for (const player of playersNear(ctx, radius)) {
      safe(() => {
        player.addEffect(effectId, seconds * 20, { amplifier, showParticles: true });
      });
    }
  };
}

function combine(...executors: Executor[]): Executor {
  return (ctx) => {
    for (const executor of executors) executor(ctx);
  };
}

function placeTemporary(dimension: Dimension, position: Vector3, blockId: string, ticks: number): void {
  safe(() => {
    const block = dimension.getBlock(position);
    if (!block || !block.isAir) return;
    block.setType(blockId);
    system.runTimeout(() => {
      safe(() => {
        const current = dimension.getBlock(position);
        if (current && current.typeId === blockId) current.setType("minecraft:air");
      });
    }, ticks);
  });
}

function trappedPlayers(ctx: BlastContext): Player[] {
  return playersNear(ctx, TRAP_RADIUS).slice(0, MAX_TRAPPED_PLAYERS);
}

function cobwebCage(ctx: BlastContext): void {
  for (const player of trappedPlayers(ctx)) {
    const base = { x: Math.floor(player.location.x), y: Math.floor(player.location.y), z: Math.floor(player.location.z) };
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        for (let dy = 0; dy <= 1; dy++) {
          placeTemporary(ctx.dimension, { x: base.x + dx, y: base.y + dy, z: base.z + dz }, "minecraft:web", TRAP_LIFETIME_TICKS);
        }
      }
    }
  }
}

function obsidianBox(ctx: BlastContext): void {
  const sides = [
    { x: 1, z: 0 },
    { x: -1, z: 0 },
    { x: 0, z: 1 },
    { x: 0, z: -1 },
  ];
  for (const player of trappedPlayers(ctx)) {
    const base = { x: Math.floor(player.location.x), y: Math.floor(player.location.y), z: Math.floor(player.location.z) };
    for (const side of sides) {
      for (let dy = 0; dy <= 1; dy++) {
        placeTemporary(ctx.dimension, { x: base.x + side.x, y: base.y + dy, z: base.z + side.z }, "minecraft:obsidian", TRAP_LIFETIME_TICKS);
      }
    }
    placeTemporary(ctx.dimension, { x: base.x, y: base.y + 2, z: base.z }, "minecraft:obsidian", TRAP_LIFETIME_TICKS);
  }
}

function anvilRain(ctx: BlastContext): void {
  const targets = playersNear(ctx, TRAP_RADIUS);
  const columns: Vector3[] = [];
  for (let i = 0; i < 6; i++) {
    const anchor = targets.length > 0 ? targets[i % targets.length].location : ctx.location;
    columns.push({
      x: Math.floor(anchor.x + randomSpread(2.5)),
      y: Math.floor(anchor.y) + 8,
      z: Math.floor(anchor.z + randomSpread(2.5)),
    });
  }
  columns.forEach((column, index) => {
    system.runTimeout(() => {
      safe(() => {
        const block = ctx.dimension.getBlock(column);
        if (block && block.isAir) block.setType("minecraft:anvil");
      });
    }, index * 6);
    system.runTimeout(() => {
      for (let y = column.y + 1; y >= column.y - 14; y--) {
        safe(() => {
          const block = ctx.dimension.getBlock({ x: column.x, y, z: column.z });
          if (block && block.typeId === "minecraft:anvil") block.setType("minecraft:air");
        });
      }
    }, ANVIL_CLEANUP_TICKS + index * 6);
  });
}

function spawnMobs(ctx: BlastContext, entityId: string, count: number, setup?: (mob: Entity) => void): void {
  const total = Math.min(count, MAX_SPAWNS);
  for (let i = 0; i < total; i++) {
    safe(() => {
      const mob = ctx.dimension.spawnEntity(entityId, {
        x: ctx.location.x + randomSpread(2),
        y: ctx.location.y,
        z: ctx.location.z + randomSpread(2),
      });
      if (setup) setup(mob);
    });
  }
}

function armorUp(mob: Entity): void {
  const equippable = mob.getComponent("minecraft:equippable");
  if (!equippable) return;
  safe(() => equippable.setEquipment(EquipmentSlot.Head, new ItemStack("minecraft:iron_helmet", 1)));
  safe(() => equippable.setEquipment(EquipmentSlot.Chest, new ItemStack("minecraft:iron_chestplate", 1)));
  safe(() => equippable.setEquipment(EquipmentSlot.Legs, new ItemStack("minecraft:iron_leggings", 1)));
  safe(() => equippable.setEquipment(EquipmentSlot.Feet, new ItemStack("minecraft:iron_boots", 1)));
}

function xpShower(ctx: BlastContext): void {
  for (let i = 0; i < 6; i++) {
    system.runTimeout(() => {
      safe(() => {
        ctx.dimension.spawnEntity("minecraft:xp_orb", {
          x: ctx.location.x + randomSpread(1.2),
          y: ctx.location.y + 1,
          z: ctx.location.z + randomSpread(1.2),
        });
      });
    }, i * 2);
  }
}

function lightningStrike(ctx: BlastContext): void {
  const targets = playersNear(ctx, TRAP_RADIUS).slice(0, 3);
  const anchors = targets.length > 0 ? targets.map((player) => player.location) : [ctx.location];
  for (const anchor of anchors) {
    safe(() => {
      const side = Math.random() < 0.5 ? -1 : 1;
      ctx.dimension.spawnEntity("minecraft:lightning_bolt", {
        x: anchor.x + side * (2 + Math.random() * 2),
        y: anchor.y,
        z: anchor.z + (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 2),
      });
    });
  }
}

function harmlessPop(): void {
  return;
}

function winnerBuff(effectId: string, seconds: number): Executor {
  return (ctx) => {
    safe(() => {
      ctx.winner?.addEffect(effectId, seconds * 20, { amplifier: 0, showParticles: false });
    });
  };
}

function blast(radius: number, causesFire: boolean): Executor {
  return (ctx) => {
    safe(() => {
      ctx.dimension.createExplosion(ctx.location, radius, { breaksBlocks: true, causesFire });
    });
  };
}

function lightningSuperBlast(ctx: BlastContext): void {
  safe(() => {
    ctx.dimension.spawnEntity("minecraft:lightning_bolt", ctx.location);
  });
  blast(7, false)(ctx);
}

function chainSuperBlast(ctx: BlastContext): void {
  for (let i = 0; i < 3; i++) {
    system.runTimeout(() => {
      blast(4, false)(at(ctx, randomSpread(3), 0, randomSpread(3)));
    }, i * 8);
  }
}

const EXECUTORS: Record<string, Executor> = {
  emerald_pouch: dropper("minecraft:emerald", 1, 3),
  bottle_bundle: dropper("minecraft:experience_bottle", 2, 2),
  cookie_jar: dropper("minecraft:cookie", 2, 3),
  xp_sprinkle: xpShower,
  speed_rush: winnerBuff("speed", 30),
  regeneration_glow: winnerBuff("regeneration", 10),
  jump_boost: winnerBuff("jump_boost", 30),
  lucky_diamond: dropper("minecraft:diamond", 1, 1),
  levitation_lift: effectAura("levitation", 5, 0),
  blindness_fog: effectAura("blindness", 8, 0),
  mining_fatigue_haze: effectAura("mining_fatigue", 30, 1),
  slowness_mud: effectAura("slowness", 10, 2),
  nausea_swirl: effectAura("nausea", 10, 0),

  cobweb_cage: cobwebCage,
  obsidian_box: obsidianBox,
  anvil_rain: anvilRain,
  zombie_ambush: (ctx) => spawnMobs(ctx, "minecraft:zombie<minecraft:as_baby>", 3, armorUp),
  slime_burst: (ctx) => spawnMobs(ctx, "minecraft:slime", 4),
  witch_spawn: (ctx) => spawnMobs(ctx, "minecraft:witch", 1),
  silverfish_swarm: (ctx) => spawnMobs(ctx, "minecraft:silverfish", 5),
  lightning_strike: lightningStrike,
  hunger_curse: combine(effectAura("hunger", 20, 1), effectAura("weakness", 15, 0)),
  poison_cloud: effectAura("poison", 8, 0, TRAP_RADIUS),

  confetti_pop: harmlessPop,
  fizzle_pop: harmlessPop,
  party_poppers: harmlessPop,
  normal_blast: blast(3, false),
  fiery_blast: blast(4, true),
  mega_blast: blast(6, false),
  lightning_super_blast: lightningSuperBlast,
  chain_super_blast: chainSuperBlast,
};

export function hasExecutor(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(EXECUTORS, key);
}

export function executeOutcome(outcome: MysteryOutcome, ctx: BlastContext): void {
  const executor = EXECUTORS[outcome.key] ?? harmlessPop;
  safe(() => executor(ctx));
}
