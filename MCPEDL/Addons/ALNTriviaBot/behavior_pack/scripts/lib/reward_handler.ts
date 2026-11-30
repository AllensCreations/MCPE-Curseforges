import { Entity, ItemStack, Player, Vector3 } from "@minecraft/server";

export const SOUND_ALERT = "aln.triviabot.bot.alert";
export const SOUND_CORRECT = "aln.triviabot.guess.correct";
export const SOUND_WRONG = "aln.triviabot.guess.wrong";

export const PARTICLE_HAPPY = "minecraft:villager_happy";
export const PARTICLE_SMOKE = "minecraft:basic_smoke_particle";

export const PROP_SCORE = "aln_trivia:correct_total";

export interface RewardEntry {
  itemId: string;
  displayName: string;
  min: number;
  max: number;
  weight: number;
}

export const REWARD_CONFIG = {
  table: [
    { itemId: "minecraft:emerald", displayName: "Emerald", min: 1, max: 3, weight: 50 },
    { itemId: "minecraft:experience_bottle", displayName: "Bottle o' Enchanting", min: 2, max: 4, weight: 25 },
    { itemId: "minecraft:golden_apple", displayName: "Golden Apple", min: 1, max: 1, weight: 15 },
    { itemId: "minecraft:diamond", displayName: "Diamond", min: 1, max: 1, weight: 10 },
  ] as RewardEntry[],
  bonusEveryCorrect: 5,
  bonusRolls: 1,
  wrongSlownessSeconds: 6,
  wrongSlownessAmplifier: 1,
  happyParticles: 24,
  smokeParticles: 16,
};

function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function rollReward(): RewardEntry {
  const table = REWARD_CONFIG.table;
  let total = 0;
  for (const entry of table) {
    total += entry.weight;
  }
  let roll = Math.random() * total;
  for (const entry of table) {
    roll -= entry.weight;
    if (roll < 0) {
      return entry;
    }
  }
  return table[0];
}

function burst(entity: Entity, particleId: string, count: number, height: number): void {
  try {
    const base = entity.location;
    for (let i = 0; i < count; i++) {
      const point: Vector3 = {
        x: base.x + (Math.random() - 0.5) * 1.8,
        y: base.y + height + Math.random() * 1.2,
        z: base.z + (Math.random() - 0.5) * 1.8,
      };
      entity.dimension.spawnParticle(particleId, point);
    }
  } catch {
    return;
  }
}

export function getScore(player: Player): number {
  const value = player.getDynamicProperty(PROP_SCORE);
  return typeof value === "number" ? value : 0;
}

export function rewardCorrect(player: Player, bot: Entity | undefined): void {
  const total = getScore(player) + 1;
  player.setDynamicProperty(PROP_SCORE, total);
  try {
    player.playSound(SOUND_CORRECT, { volume: 1, pitch: 1 });
  } catch {
    return;
  }
  burst(player, PARTICLE_HAPPY, REWARD_CONFIG.happyParticles, 0.4);
  if (bot) {
    burst(bot, PARTICLE_HAPPY, REWARD_CONFIG.happyParticles, 0.6);
  }
  let rolls = 1;
  if (REWARD_CONFIG.bonusEveryCorrect > 0 && total % REWARD_CONFIG.bonusEveryCorrect === 0) {
    rolls += REWARD_CONFIG.bonusRolls;
  }
  const won: string[] = [];
  for (let i = 0; i < rolls; i++) {
    const reward = rollReward();
    const amount = randomInt(reward.min, reward.max);
    try {
      const at: Vector3 = { x: player.location.x, y: player.location.y + 1, z: player.location.z };
      player.dimension.spawnItem(new ItemStack(reward.itemId, amount), at);
      won.push(`${amount} ${reward.displayName}`);
    } catch {
      continue;
    }
  }
  const bonus = rolls > 1 ? " §6(Bonus round!)" : "";
  player.sendMessage(`§a§lCORRECT!§r §7Score: ${total}. You won: ${won.join(", ") || "nothing"}${bonus}`);
}

export function rewardWrong(player: Player, bot: Entity | undefined, correctText: string, timedOut: boolean = false): void {
  try {
    player.playSound(SOUND_WRONG, { volume: 1, pitch: 1 });
  } catch {
    return;
  }
  burst(player, PARTICLE_SMOKE, REWARD_CONFIG.smokeParticles, 0.4);
  if (bot) {
    burst(bot, PARTICLE_SMOKE, REWARD_CONFIG.smokeParticles, 0.6);
  }
  try {
    player.addEffect("slowness", REWARD_CONFIG.wrongSlownessSeconds * 20, {
      amplifier: REWARD_CONFIG.wrongSlownessAmplifier,
      showParticles: true,
    });
  } catch {
    return;
  }
  const headline = timedOut ? "§c§lTIME'S UP!§r" : "§c§lWRONG!§r";
  player.sendMessage(`${headline} §7The answer was: §f${correctText}§7. You feel sluggish for ${REWARD_CONFIG.wrongSlownessSeconds} seconds.`);
}
