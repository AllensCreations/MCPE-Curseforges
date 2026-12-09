import { EquipmentSlot, ItemStack, system, world, WeatherType } from "@minecraft/server";
import type { Dimension, Entity, Player, Vector3 } from "@minecraft/server";
import type { BlastContext, MysteryMood, MysteryTier } from "./mystery_pools.js";
import { EXPIRY_KEY, MOB_TAG, mobExpiry, placeTracked, track } from "./temp_blocks.js";

type Run = (ctx: BlastContext) => void;

export interface ExtraOutcome {
  readonly key: string;
  readonly title: string;
  readonly weight: number;
  readonly category: MysteryTier;
  readonly mood: MysteryMood;
  readonly run: Run;
}

const RADIUS = 10;
const CREEPER_CAP = 8;
const MOB_CAP = 30;
const NOT_MOBS = ["minecraft:tnt", "minecraft:arrow", "minecraft:lightning_bolt", "minecraft:fireworks_rocket"];
const KEPT = ["minecraft:allay", "minecraft:iron_golem", "minecraft:wolf", "minecraft:cat", "minecraft:snow_golem", "minecraft:horse"];
const LARGE = ["minecraft:ravager", "minecraft:iron_golem", "minecraft:sniffer"];
const PLANTS = ["minecraft:short_grass", "minecraft:tall_grass", "minecraft:fern"];

function safe(action: () => void): void {
  try {
    action();
  } catch {
    return;
  }
}

const later = (ticks: number, action: () => void) => system.runTimeout(() => safe(action), ticks);
const spread = (n: number) => (Math.random() * 2 - 1) * n;
const add = (p: Vector3, x: number, y: number, z: number): Vector3 => ({ x: p.x + x, y: p.y + y, z: p.z + z });
const floor = (p: Vector3): Vector3 => ({ x: Math.floor(p.x), y: Math.floor(p.y), z: Math.floor(p.z) });

function players(ctx: BlastContext): Player[] {
  try {
    return ctx.dimension.getPlayers({ location: ctx.location, maxDistance: RADIUS }).slice(0, 4);
  } catch {
    return [];
  }
}

function anchors(ctx: BlastContext): Vector3[] {
  const found = players(ctx).map((p) => p.location);
  return found.length > 0 ? found : [ctx.location];
}

function eachPlayer(action: (player: Player, ctx: BlastContext) => void): Run {
  return (ctx) => {
    for (const player of players(ctx)) safe(() => action(player, ctx));
  };
}

function ring(center: Vector3, radius: number, count: number): Vector3[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return add(center, Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
  });
}

function create(dimension: Dimension, id: string, position: Vector3, spawnEvent?: string): Entity | undefined {
  try {
    return spawnEvent ? dimension.spawnEntity(id, position, { spawnEvent }) : dimension.spawnEntity(id, position);
  } catch {
    if (!spawnEvent) return undefined;
    try {
      const entity = dimension.spawnEntity(id, position);
      entity.triggerEvent(spawnEvent);
      return entity;
    } catch {
      return undefined;
    }
  }
}

export function spawn(dimension: Dimension, id: string, position: Vector3, spawnEvent?: string): Entity | undefined {
  if (NOT_MOBS.includes(id)) return create(dimension, id, position, spawnEvent);
  try {
    if (dimension.getEntities({ tags: [MOB_TAG], location: position, maxDistance: 64 }).length >= MOB_CAP) return undefined;
  } catch {
    return undefined;
  }
  const mob = create(dimension, id, position, spawnEvent);
  if (mob) safe(() => {
    mob.addTag(MOB_TAG);
    if (!KEPT.includes(id)) mob.setDynamicProperty(EXPIRY_KEY, mobExpiry());
  });
  return mob;
}

function fits(dimension: Dimension, spot: Vector3, wide: number): boolean {
  try {
    for (let x = -wide; x <= wide; x++) {
      for (let z = -wide; z <= wide; z++) {
        for (let y = 0; y <= 1 + wide; y++) {
          if (!dimension.getBlock(add(spot, x, y, z))?.isAir) return false;
        }
      }
    }
    const ground = dimension.getBlock(add(spot, 0, -1, 0));
    return !!ground && !ground.isAir && !ground.isLiquid;
  } catch {
    return false;
  }
}

export function openSpot(dimension: Dimension, center: Vector3, area: number, id: string): Vector3 {
  const wide = LARGE.includes(id) ? 1 : 0;
  for (let attempt = 0; attempt < 12; attempt++) {
    const base = floor(add(center, spread(area), 0, spread(area)));
    for (const dy of [0, 1, -1, 2, -2, 3, -3]) {
      const spot = add(base, 0.5, dy, 0.5);
      if (fits(dimension, spot, wide)) return spot;
    }
  }
  return center;
}

function mobs(id: string, count: number, height = 0, event?: string, setup?: (mob: Entity) => void): Run {
  return (ctx) => {
    for (let i = 0; i < count; i++) {
      const spot = height === 0 ? openSpot(ctx.dimension, ctx.location, 2.5, id) : add(ctx.location, spread(2.5), height, spread(2.5));
      const mob = spawn(ctx.dimension, id, spot, event);
      if (mob && setup) safe(() => setup(mob));
    }
  };
}

function wear(slot: string, item: string): (mob: Entity) => void {
  return (mob) => {
    mob.runCommand(`replaceitem entity @s slot.armor.${slot} 0 ${item}`);
  };
}

function armor(material: string): (mob: Entity) => void {
  return (mob) => {
    wear("head", `${material}_helmet`)(mob);
    wear("chest", `${material}_chestplate`)(mob);
    wear("legs", `${material}_leggings`)(mob);
    wear("feet", `${material}_boots`)(mob);
  };
}

export function armoredBabyZombies(ctx: BlastContext): void {
  mobs("minecraft:zombie", 3, 0, "minecraft:as_baby", armor("iron"))(ctx);
}

function drop(item: string, per: number, pieces: number): Run {
  return (ctx) => {
    for (let i = 0; i < pieces; i++) {
      later(i * 2 + 1, () => {
        const stack = ctx.dimension.spawnItem(new ItemStack(item, per), add(ctx.location, 0, 0.8, 0));
        stack.applyImpulse({ x: spread(0.2), y: 0.35, z: spread(0.2) });
      });
    }
  };
}

function buff(effect: string, seconds: number, amplifier = 0): Run {
  return (ctx) => safe(() => {
    ctx.winner?.addEffect(effect, seconds * 20, { amplifier });
  });
}

function aura(...effects: [string, number, number][]): Run {
  return eachPlayer((player) => {
    for (const [effect, seconds, amplifier] of effects) {
      safe(() => player.addEffect(effect, seconds * 20, { amplifier }));
    }
  });
}

function temporary(dimension: Dimension, position: Vector3, block: string, ticks = 400): void {
  safe(() => {
    if (dimension.getBlock(position)?.isAir) placeTracked(dimension, position, block, "minecraft:air", ticks);
  });
}

function circle(blocks: string[], radius: number, count = 16): Run {
  return (ctx) => {
    for (const anchor of anchors(ctx)) {
      ring(floor(anchor), radius, count).forEach((spot, i) => temporary(ctx.dimension, floor(spot), blocks[i % blocks.length]));
    }
  };
}

function shell(block: string): Run {
  return (ctx) => {
    for (const anchor of anchors(ctx)) {
      const base = floor(anchor);
      for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        temporary(ctx.dimension, add(base, x, 0, z), block);
        temporary(ctx.dimension, add(base, x, 1, z), block);
      }
      temporary(ctx.dimension, add(base, 0, 2, 0), block);
    }
  };
}

function floorSwap(block: string, ticks = 200): Run {
  return (ctx) => {
    for (const anchor of anchors(ctx)) {
      const base = add(floor(anchor), 0, -1, 0);
      for (let x = -2; x <= 2; x++) {
        for (let z = -2; z <= 2; z++) {
          safe(() => {
            const position = add(base, x, 0, z);
            const target = ctx.dimension.getBlock(position);
            const old = target?.typeId;
            if (!target || !old || !/:(grass_block|dirt|stone|sand|deepslate|netherrack)$/.test(old)) return;
            placeTracked(ctx.dimension, position, block, old, ticks);
          });
        }
      }
    }
  };
}

function openColumn(dimension: Dimension, top: Vector3): number[] {
  const open: number[] = [];
  try {
    for (let y = top.y; y >= top.y - 32; y--) {
      const block = dimension.getBlock({ x: top.x, y, z: top.z });
      if (!block || !(block.isAir || PLANTS.includes(block.typeId))) return open;
      open.push(y);
    }
  } catch {
    return open;
  }
  return [];
}

export function falling(blocks: string[], count: number, area = 2.5, height = 9): Run {
  return (ctx) => {
    const targets = anchors(ctx);
    const drops = Array.from({ length: count }, (_, i) => {
      const spot = floor(add(targets[i % targets.length], spread(area), height, spread(area)));
      return { spot, block: blocks[i % blocks.length], open: openColumn(ctx.dimension, spot) };
    });
    drops.forEach(({ spot, block, open }, i) => {
      if (open.length === 0) return;
      later(i * 3 + 1, () => {
        if (track(ctx.dimension, spot.x, spot.z, open, `minecraft:${block}`, "minecraft:air", 10000)) {
          ctx.dimension.runCommand(`setblock ${spot.x} ${spot.y} ${spot.z} ${block} keep`);
        }
      });
    });
  };
}

function rain(id: string, count: number, height = 10, area = 4, gap = 3): Run {
  return (ctx) => {
    const targets = anchors(ctx);
    for (let i = 0; i < count; i++) {
      later(i * gap + 1, () => {
        spawn(ctx.dimension, id, add(targets[i % targets.length], spread(area), height, spread(area)));
      });
    }
  };
}

function boom(dimension: Dimension, position: Vector3, radius: number, fire = false, breaks = true): void {
  safe(() => {
    dimension.createExplosion(position, radius, { breaksBlocks: breaks, causesFire: fire });
  });
}

function blasts(points: (center: Vector3) => Vector3[], radius: number, gap: number, fire = false, breaks = true): Run {
  return (ctx) => {
    points(ctx.location).forEach((point, i) => later(10 + i * gap, () => boom(ctx.dimension, point, radius, fire, breaks)));
  };
}

const scatter = (count: number, area: number) => (c: Vector3) => Array.from({ length: count }, () => add(c, spread(area), 0, spread(area)));
const line = (c: Vector3) => {
  const angle = Math.random() * Math.PI * 2;
  return Array.from({ length: 6 }, (_, i) => add(c, Math.cos(angle) * i * 2.5, 0, Math.sin(angle) * i * 2.5));
};

function pumpkin(block: string): Run {
  return eachPlayer((player) => {
    const gear = player.getComponent("minecraft:equippable");
    const bag = player.getComponent("minecraft:inventory")?.container;
    if (!gear || !bag) return;
    const old = gear.getEquipment(EquipmentSlot.Head);
    if (old) {
      if (bag.emptySlotsCount === 0) return;
      bag.addItem(old);
    }
    gear.setEquipment(EquipmentSlot.Head, new ItemStack(block, 1));
  });
}

function rainbowSheep(count: number, event?: string): Run {
  return (ctx) => {
    const flock: Entity[] = [];
    for (let i = 0; i < count; i++) {
      const sheep = spawn(ctx.dimension, "minecraft:sheep", openSpot(ctx.dimension, ctx.location, 3, "minecraft:sheep"), event);
      if (sheep) flock.push(sheep);
    }
    let step = 0;
    const timer = system.runInterval(() => {
      flock.forEach((sheep, i) => safe(() => {
        const color = sheep.getComponent("minecraft:color");
        if (color) color.value = (step + i * 2) % 16;
      }));
      if (++step > 60) system.clearRun(timer);
    }, 10);
  };
}

function creepers(count: number, event?: string): Run {
  return (ctx) => {
    let nearby = 0;
    safe(() => {
      nearby = ctx.dimension.getEntities({ type: "minecraft:creeper", location: ctx.location, maxDistance: 24 }).length;
    });
    const allowed = Math.max(0, Math.min(count, CREEPER_CAP - nearby));
    ring(ctx.location, 5, allowed).forEach((spot) => spawn(ctx.dimension, "minecraft:creeper", openSpot(ctx.dimension, spot, 1, "minecraft:creeper"), event));
  };
}

function raid(ctx: BlastContext): void {
  const waves: [string, number][][] = [
    [["minecraft:pillager", 4]],
    [["minecraft:vindicator", 3], ["minecraft:witch", 1]],
    [["minecraft:ravager", 1], ["minecraft:evocation_illager", 1], ["minecraft:pillager", 2]],
  ];
  waves.forEach((wave, i) => later(i * 300 + 20, () => {
    for (const player of players(ctx)) player.onScreenDisplay.setTitle(`§cRaid Wave ${i + 1}`);
    ctx.dimension.playSound("raid.horn", ctx.location, { volume: 4 });
    for (const [id, count] of wave) {
      for (let n = 0; n < count; n++) spawn(ctx.dimension, id, openSpot(ctx.dimension, ctx.location, 8, id));
    }
  }));
}

const launch = (power: number, safeFall: boolean): Run => eachPlayer((player) => {
  if (safeFall) player.addEffect("slow_falling", 300);
  player.applyKnockback({ x: 0, z: 0 }, power);
});

const move = (dx: () => number, dy: number, dz: () => number): Run => eachPlayer((player) => {
  if (dy > 0) player.addEffect("slow_falling", 400);
  player.tryTeleport(add(player.location, dx(), dy, dz()), { checkForBlocks: true });
});

const shuffleHotbar: Run = eachPlayer((player) => {
  const bag = player.getComponent("minecraft:inventory")?.container;
  if (!bag) return;
  for (let i = 8; i > 0; i--) bag.swapItems(i, Math.floor(Math.random() * (i + 1)), bag);
});

const swapPlaces: Run = (ctx) => {
  const group = players(ctx);
  if (group.length === 1) return move(() => spread(8), 0, () => spread(8))(ctx);
  const spots = group.map((p) => p.location);
  group.forEach((p, i) => safe(() => p.teleport(spots[(i + 1) % spots.length])));
};

const say = (title: string, subtitle: string): Run => eachPlayer((player) => player.onScreenDisplay.setTitle(title, { subtitle, fadeInDuration: 5, stayDuration: 50, fadeOutDuration: 10 }));
const clock = (time: number): Run => () => safe(() => world.setTimeOfDay(time));
const weather = (type: WeatherType): Run => (ctx) => safe(() => ctx.dimension.setWeather(type, 1200));
const both = (...runs: Run[]): Run => (ctx) => runs.forEach((run) => safe(() => run(ctx)));

const GOOD: [string, string, number, Run][] = [
  ["iron_pocket", "Iron Pocket", 5, drop("minecraft:iron_ingot", 1, 3)],
  ["gold_pocket", "Gold Pocket", 4, drop("minecraft:gold_ingot", 1, 2)],
  ["coal_sack", "Coal Sack", 5, drop("minecraft:coal", 2, 3)],
  ["copper_coins", "Copper Coins", 5, drop("minecraft:copper_ingot", 2, 3)],
  ["redstone_spill", "Redstone Spill", 4, drop("minecraft:redstone", 2, 3)],
  ["lapis_splash", "Lapis Splash", 4, drop("minecraft:lapis_lazuli", 2, 3)],
  ["amethyst_gems", "Amethyst Gems", 3, drop("minecraft:amethyst_shard", 1, 3)],
  ["golden_snack", "Golden Apple Snack", 1, drop("minecraft:golden_apple", 1, 1)],
  ["golden_carrots", "Golden Carrots", 3, drop("minecraft:golden_carrot", 1, 3)],
  ["bakery_box", "Bakery Box", 4, drop("minecraft:bread", 1, 4)],
  ["steak_dinner", "Steak Dinner", 4, drop("minecraft:cooked_beef", 1, 3)],
  ["pie_party", "Pumpkin Pie Party", 3, drop("minecraft:pumpkin_pie", 1, 3)],
  ["glow_snack", "Glow Berry Bunch", 3, drop("minecraft:glow_berries", 2, 3)],
  ["honey_gift", "Honey Gift", 2, drop("minecraft:honey_bottle", 1, 2)],
  ["quiver_refill", "Quiver Refill", 4, drop("minecraft:arrow", 4, 3)],
  ["torch_bundle", "Torch Bundle", 4, drop("minecraft:torch", 4, 3)],
  ["pearl_pair", "Pearl Pair", 2, drop("minecraft:ender_pearl", 1, 2)],
  ["name_tag_gift", "Name Tag Gift", 2, drop("minecraft:name_tag", 1, 1)],
  ["saddle_up", "Saddle Up", 2, drop("minecraft:saddle", 1, 1)],
  ["slime_jar", "Slime Ball Jar", 3, drop("minecraft:slime_ball", 1, 4)],
  ["bone_meal_bag", "Bone Meal Bag", 3, drop("minecraft:bone_meal", 3, 3)],
  ["wind_gift", "Wind Charge Gift", 2, drop("minecraft:wind_charge", 2, 2)],
  ["firework_kit", "Firework Kit", 3, drop("minecraft:firework_rocket", 3, 2)],
  ["disc_drop", "Music Disc Drop", 1, drop("minecraft:music_disc_cat", 1, 1)],
  ["haste_hands", "Haste Hands", 4, buff("haste", 45, 1)],
  ["night_eyes", "Night Eyes", 3, buff("night_vision", 90)],
  ["fire_proof", "Fire Proof", 3, buff("fire_resistance", 60)],
  ["gills", "Temporary Gills", 2, buff("water_breathing", 90)],
  ["strong_arm", "Strong Arm", 3, buff("strength", 30)],
  ["bonus_hearts", "Bonus Hearts", 3, buff("absorption", 60, 1)],
  ["tough_skin", "Tough Skin", 3, buff("resistance", 30)],
  ["full_belly", "Full Belly", 3, buff("saturation", 3)],
  ["ghost_mode", "Ghost Mode", 2, buff("invisibility", 30)],
  ["village_hero", "Village Hero", 1, buff("village_hero", 120)],
  ["allay_friend", "Allay Friend", 2, mobs("minecraft:allay", 1)],
  ["golem_bodyguard", "Iron Golem Bodyguard", 1, mobs("minecraft:iron_golem", 1)],
  ["wolf_pack", "Wolf Pack", 2, mobs("minecraft:wolf", 3)],
  ["cat_cafe", "Cat Cafe", 2, mobs("minecraft:cat", 4)],
  ["snow_squad", "Snow Golem Squad", 2, mobs("minecraft:snow_golem", 3)],
  ["horse_ride", "Free Horse", 2, mobs("minecraft:horse", 1)],
];

const CURSES: [string, string, number, Run][] = [
  ["dark_veil", "Dark Veil", 2, aura(["darkness", 12, 0])],
  ["noodle_arms", "Noodle Arms", 2, aura(["weakness", 30, 1])],
  ["wither_touch", "Wither Touch", 1, aura(["wither", 6, 0])],
  ["rocket_levitation", "Rocket Levitation", 1, aura(["levitation", 4, 3], ["slow_falling", 20, 0])],
  ["frozen_feet", "Frozen Feet", 2, aura(["slowness", 6, 5])],
  ["dizzy_dark", "Dizzy Dark", 1, aura(["nausea", 10, 0], ["blindness", 5, 0])],
  ["infested", "Infested", 1, aura(["infested", 45, 0])],
  ["oozing", "Oozing", 1, aura(["oozing", 45, 0])],
  ["weaving", "Weaving", 1, aura(["weaving", 45, 0])],
  ["wind_charged", "Wind Charged", 1, aura(["wind_charged", 45, 0])],
  ["moon_gravity", "Moon Gravity", 2, aura(["jump_boost", 25, 3], ["slow_falling", 25, 0])],
  ["turbo_legs", "Uncontrollable Turbo Legs", 2, aura(["speed", 20, 6])],
  ["sky_launch", "Sky Launch", 2, launch(2, true)],
  ["bunny_hop", "Surprise Hop", 2, launch(0.8, false)],
  ["sky_drop", "Skydiving Lesson", 1, move(() => 0, 30, () => 0)],
  ["blink", "Random Blink", 2, move(() => spread(12), 0, () => spread(12))],
  ["place_swap", "Place Swap", 1, swapPlaces],
  ["hotbar_scramble", "Hotbar Scramble", 2, shuffleHotbar],
  ["spin_out", "Spin Out", 2, eachPlayer((p) => p.setRotation({ x: 0, y: Math.random() * 360 - 180 }))],
];

const FUN: [string, string, number, Run][] = [
  ["rainbow_sheep", "Rainbow Sheep Disco", 3, rainbowSheep(6)],
  ["rainbow_lambs", "Rainbow Lambs", 2, rainbowSheep(8, "spawn_baby")],
  ["pumpkin_head", "Pumpkin Head", 3, pumpkin("minecraft:carved_pumpkin")],
  ["lantern_head", "Jack o'Lantern Head", 1, pumpkin("minecraft:lit_pumpkin")],
  ["pig_parade", "Pig Parade", 2, mobs("minecraft:pig", 5)],
  ["chicken_rain", "Chicken Rain", 2, rain("minecraft:chicken", 8)],
  ["cow_drop", "Falling Cows", 1, rain("minecraft:cow", 4, 4)],
  ["bunny_burst", "Bunny Burst", 2, mobs("minecraft:rabbit", 6)],
  ["frog_chorus", "Frog Chorus", 1, mobs("minecraft:frog", 5)],
  ["goat_gang", "Goat Gang", 1, mobs("minecraft:goat", 3)],
  ["panda_picnic", "Panda Picnic", 1, mobs("minecraft:panda", 2)],
  ["llama_drama", "Llama Drama", 1, mobs("minecraft:llama", 3)],
  ["bat_cloud", "Bat Cloud", 2, mobs("minecraft:bat", 8, 2)],
  ["bee_buzz", "Bee Buzz", 1, mobs("minecraft:bee", 4, 1)],
  ["fox_den", "Fox Den", 1, mobs("minecraft:fox", 3)],
  ["axolotl_oops", "Axolotl Oops", 1, mobs("minecraft:axolotl", 3)],
  ["mooshroom_visit", "Mooshroom Visit", 1, mobs("minecraft:mooshroom", 2)],
  ["camel_caravan", "Camel Caravan", 1, mobs("minecraft:camel", 2)],
  ["armadillo_roll", "Armadillo Roll", 1, mobs("minecraft:armadillo", 3)],
  ["turtle_trip", "Turtle Trip", 1, mobs("minecraft:turtle", 3)],
  ["sniffer_surprise", "Sniffer Surprise", 1, mobs("minecraft:sniffer", 1)],
  ["flower_ring", "Flower Ring", 2, circle(["minecraft:poppy", "minecraft:dandelion", "minecraft:cornflower"], 3)],
  ["rainbow_ring", "Rainbow Wool Ring", 2, circle(["red", "orange", "yellow", "lime", "light_blue", "purple"].map((c) => `minecraft:${c}_wool`), 4, 24)],
  ["fake_jackpot", "Totally Real Jackpot", 2, say("§bJACKPOT!", "§7...just kidding")],
  ["boo", "Boo!", 2, both(say("§4BOO!", ""), (ctx) => ctx.dimension.playSound("mob.ghast.scream", ctx.location))],
  ["instant_night", "Instant Night", 1, clock(18000)],
  ["instant_noon", "Instant Noon", 1, clock(6000)],
  ["thunder_call", "Thunder Call", 1, weather(WeatherType.Thunder)],
  ["rain_dance", "Rain Dance", 1, weather(WeatherType.Rain)],
  ["clear_sky", "Clear Sky", 1, weather(WeatherType.Clear)],
];

const TRAPS: [string, string, number, Run][] = [
  ["falling_anvils", "Falling Anvils", 3, falling(["anvil"], 10)],
  ["anvil_hailstorm", "Anvil Hailstorm", 1, falling(["anvil"], 24, 5, 14)],
  ["sand_slide", "Sand Slide", 2, falling(["sand"], 20, 1.5)],
  ["gravel_dump", "Gravel Dump", 2, falling(["gravel"], 20, 1.5)],
  ["powder_paint", "Paint Powder Storm", 2, falling(["red_concrete_powder", "yellow_concrete_powder", "lime_concrete_powder", "blue_concrete_powder"], 20, 4)],
  ["five_creepers", "Five Creeper Reunion", 3, creepers(5)],
  ["charged_visitor", "Charged Visitor", 1, creepers(1, "minecraft:become_charged")],
  ["raid_party", "Raid Party", 2, raid],
  ["bad_omen", "Ominous Mark", 1, aura(["bad_omen", 600, 0])],
  ["spider_nest", "Spider Nest", 2, mobs("minecraft:spider", 4)],
  ["cave_crawlers", "Cave Crawlers", 1, mobs("minecraft:cave_spider", 3)],
  ["skeleton_squad", "Skeleton Squad", 2, mobs("minecraft:skeleton", 3, 0, undefined, wear("head", "leather_helmet"))],
  ["stray_patrol", "Frosty Stray Patrol", 1, mobs("minecraft:stray", 3)],
  ["bogged_ambush", "Bogged Ambush", 1, mobs("minecraft:bogged", 3)],
  ["husk_horde", "Husk Horde", 2, mobs("minecraft:husk", 4)],
  ["drowned_visit", "Lost Drowned", 1, mobs("minecraft:drowned", 3)],
  ["villager_zombies", "Zombie Villager Meeting", 1, mobs("minecraft:zombie_villager_v2", 3)],
  ["pumpkin_zombies", "Pumpkin Zombies", 2, mobs("minecraft:zombie", 4, 0, "minecraft:as_adult", wear("head", "carved_pumpkin"))],
  ["diamond_zombie", "Diamond Dressed Zombie", 1, mobs("minecraft:zombie", 1, 0, "minecraft:as_adult", armor("diamond"))],
  ["tiny_golds", "Golden Baby Gang", 2, mobs("minecraft:zombie", 4, 0, "minecraft:as_baby", armor("golden"))],
  ["phantom_flight", "Phantom Flight", 1, mobs("minecraft:phantom", 3, 12)],
  ["blaze_trio", "Blaze Trio", 1, mobs("minecraft:blaze", 3, 2)],
  ["magma_bounce", "Magma Bounce", 1, mobs("minecraft:magma_cube", 4)],
  ["vex_swarm", "Vex Swarm", 1, mobs("minecraft:vex", 4, 2)],
  ["endermite_itch", "Endermite Itch", 1, mobs("minecraft:endermite", 5)],
  ["enderman_stare", "Staring Contest", 1, mobs("minecraft:enderman", 2)],
  ["breeze_blow", "Breeze Brawl", 1, mobs("minecraft:breeze", 2)],
  ["wither_guards", "Wither Skeleton Guards", 1, mobs("minecraft:wither_skeleton", 2)],
  ["ravager_rampage", "Ravager Rampage", 1, mobs("minecraft:ravager", 1)],
  ["slime_sky", "Slime From Above", 1, rain("minecraft:slime", 6)],
  ["arrow_shower", "Arrow Shower", 2, rain("minecraft:arrow", 30, 14, 4, 1)],
  ["lightning_storm", "Lightning Storm", 1, rain("minecraft:lightning_bolt", 8, 0, 7, 8)],
  ["glass_jar", "Glass Jar", 2, shell("minecraft:glass")],
  ["ice_prison", "Ice Prison", 1, shell("minecraft:packed_ice")],
  ["jail_time", "Jail Time", 1, shell("minecraft:iron_bars")],
  ["hay_stack", "Stuck In The Hay", 1, shell("minecraft:hay_block")],
  ["pumpkin_patch", "Pumpkin Patch Wall", 1, circle(["minecraft:pumpkin"], 2, 12)],
  ["web_circle", "Web Circle", 1, circle(["minecraft:web"], 2, 12)],
  ["hot_floor", "The Floor Is Magma", 1, floorSwap("minecraft:magma")],
  ["sticky_floor", "Sticky Honey Floor", 1, floorSwap("minecraft:honey_block")],
  ["slippery_floor", "Slippery Ice Floor", 1, floorSwap("minecraft:blue_ice")],
  ["bouncy_floor", "Bouncy Slime Floor", 2, floorSwap("minecraft:slime")],
  ["soul_floor", "Soul Sand Swamp", 1, floorSwap("minecraft:soul_sand")],
];

const BOOMS: [string, string, number, string, Run][] = [
  ["tnt_above", "TNT From Above", 3, "badluck", rain("minecraft:tnt", 4, 8, 2, 6)],
  ["tnt_carpet", "TNT Carpet Bombing", 1, "badluck", rain("minecraft:tnt", 10, 14, 7, 4)],
  ["cluster_bomb", "Cluster Explosion", 3, "badluck", both(blasts((c) => [c], 3, 0), (ctx) => later(20, () => blasts(scatter(8, 7), 2, 3)(ctx)))],
  ["ring_of_fire", "Ring Of Fire", 1, "badluck", blasts((c) => ring(c, 6, 8), 2, 3, true)],
  ["shock_ring", "Shockwave Ring", 2, "badluck", blasts((c) => ring(c, 4, 6), 2, 0, false, false)],
  ["walking_blast", "Walking Explosion", 1, "badluck", blasts(line, 2.5, 6)],
  ["popcorn", "Popcorn Blasts", 2, "badluck", blasts(scatter(12, 5), 1, 4, false, false)],
  ["sky_burst", "Sky Burst", 2, "badluck", blasts((c) => scatter(5, 3)(add(c, 0, 10, 0)), 3, 5, false, false)],
  ["tower_blast", "Tower Of Booms", 1, "badluck", blasts((c) => [0, 3, 6, 9].map((y) => add(c, 0, y, 0)), 3, 5)],
  ["firework_show", "Firework Show", 3, "confetti", rain("minecraft:fireworks_rocket", 14, 1, 4, 5)],
];

const entry = (category: MysteryTier, mood: MysteryMood) => ([key, title, weight, run]: [string, string, number, Run]): ExtraOutcome => ({ key, title, weight, category, mood, run });

export const EXTRA_OUTCOMES: readonly ExtraOutcome[] = [
  ...GOOD.map(entry("good_luck", "goodluck")),
  ...CURSES.map(entry("status_effects", "badluck")),
  ...FUN.map(entry("bad_luck_traps", "confetti")),
  ...TRAPS.map(entry("bad_luck_traps", "badluck")),
  ...BOOMS.map(([key, title, weight, mood, run]): ExtraOutcome => ({ key, title, weight, category: "explosions", mood: mood as MysteryMood, run })),
];
