import type { Dimension, Player, Vector3 } from "@minecraft/server";
import { EXTRA_OUTCOMES } from "./extra_outcomes.js";

export type MysteryTier = "good_luck" | "status_effects" | "bad_luck_traps" | "explosions";
export type MysteryMood = "goodluck" | "badluck" | "confetti";

export interface MysteryOutcome {
  readonly id: number;
  readonly key: string;
  readonly title: string;
  readonly weight: number;
  readonly category: MysteryTier;
  readonly mood: MysteryMood;
}

export interface BlastContext {
  readonly dimension: Dimension;
  readonly location: Vector3;
  readonly winner?: Player;
}

const o = (id: number, key: string, title: string, weight: number, category: MysteryTier, mood: MysteryMood): MysteryOutcome => ({
  id, key, title, weight, category, mood,
});

export const MYSTERY_OUTCOMES: readonly MysteryOutcome[] = [
  o(1, "emerald_pouch", "Emerald Pouch", 25, "good_luck", "goodluck"),
  o(2, "bottle_bundle", "XP Bottle Bundle", 20, "good_luck", "goodluck"),
  o(3, "cookie_jar", "Cookie Jar", 20, "good_luck", "goodluck"),
  o(4, "xp_sprinkle", "XP Sprinkle", 10, "good_luck", "goodluck"),
  o(5, "speed_rush", "Speed Rush", 8, "good_luck", "goodluck"),
  o(6, "regeneration_glow", "Regeneration Glow", 8, "good_luck", "goodluck"),
  o(7, "jump_boost", "Jump Boost", 6, "good_luck", "goodluck"),
  o(8, "lucky_diamond", "Lucky Diamond", 3, "good_luck", "goodluck"),
  o(9, "levitation_lift", "Levitation Lift", 2, "status_effects", "badluck"),
  o(10, "blindness_fog", "Blindness Fog", 2, "status_effects", "badluck"),
  o(11, "mining_fatigue_haze", "Mining Fatigue Haze", 2, "status_effects", "badluck"),
  o(12, "slowness_mud", "Slowness Mud", 3, "status_effects", "badluck"),
  o(13, "nausea_swirl", "Nausea Swirl", 2, "status_effects", "badluck"),
  o(14, "cobweb_cage", "Cobweb Cage", 2, "bad_luck_traps", "badluck"),
  o(15, "obsidian_box", "Obsidian Box", 2, "bad_luck_traps", "badluck"),
  o(16, "anvil_rain", "Anvil Rain", 2, "bad_luck_traps", "badluck"),
  o(17, "zombie_ambush", "Armored Baby Zombie Ambush", 2, "bad_luck_traps", "badluck"),
  o(18, "slime_burst", "Slime Burst", 2, "bad_luck_traps", "badluck"),
  o(19, "witch_spawn", "Witch Spawn", 1, "bad_luck_traps", "badluck"),
  o(20, "silverfish_swarm", "Silverfish Swarm", 2, "bad_luck_traps", "badluck"),
  o(21, "lightning_strike", "Lightning Strike", 1, "bad_luck_traps", "badluck"),
  o(22, "hunger_curse", "Hunger Curse", 1, "bad_luck_traps", "badluck"),
  o(23, "poison_cloud", "Poison Cloud", 1, "bad_luck_traps", "badluck"),
  o(24, "confetti_pop", "Confetti Pop", 5, "explosions", "confetti"),
  o(25, "fizzle_pop", "Fizzle Pop", 4, "explosions", "confetti"),
  o(26, "party_poppers", "Party Poppers", 3, "explosions", "confetti"),
  o(27, "normal_blast", "Normal Blast", 3, "explosions", "badluck"),
  o(28, "fiery_blast", "Fiery Blast", 3, "explosions", "badluck"),
  o(29, "mega_blast", "Mega Blast", 2, "explosions", "badluck"),
  o(30, "lightning_super_blast", "Lightning Super Explosion", 1, "explosions", "badluck"),
  o(31, "chain_super_blast", "Chain Super Blast", 1, "explosions", "badluck"),
  ...EXTRA_OUTCOMES.map((extra, index) => o(32 + index, extra.key, extra.title, extra.weight, extra.category, extra.mood)),
];

export const GOOD_LUCK_CHANCE = 0.1;

function pick(pool: readonly MysteryOutcome[], random: () => number): MysteryOutcome {
  let roll = random() * pool.reduce((sum, outcome) => sum + outcome.weight, 0);
  for (const outcome of pool) {
    roll -= outcome.weight;
    if (roll < 0) return outcome;
  }
  return pool[pool.length - 1];
}

export function rollOutcome(random: () => number = Math.random): MysteryOutcome {
  const good = random() < GOOD_LUCK_CHANCE;
  return pick(MYSTERY_OUTCOMES.filter((outcome) => (outcome.mood === "goodluck") === good), random);
}

export function consolationOutcome(): MysteryOutcome {
  return MYSTERY_OUTCOMES.find((outcome) => outcome.key === "confetti_pop")!;
}
