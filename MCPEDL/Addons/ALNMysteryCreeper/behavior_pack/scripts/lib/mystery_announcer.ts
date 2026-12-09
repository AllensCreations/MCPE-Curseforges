import type { Vector3 } from "@minecraft/server";
import type { BlastContext, MysteryMood, MysteryOutcome } from "./mystery_pools.js";

const ANNOUNCE_RADIUS = 48;

const PARTICLE_BY_MOOD: Record<MysteryMood, string> = {
  goodluck: "aln:mc_star",
  badluck: "aln:mc_gloom",
  confetti: "aln:mc_confetti",
};

const SOUND_BY_MOOD: Record<MysteryMood, string> = {
  goodluck: "aln.mysterycreeper.reveal.jackpot",
  badluck: "aln.mysterycreeper.reveal.badluck",
  confetti: "aln.mysterycreeper.reveal.confetti",
};

const TITLE_COLOR_BY_MOOD: Record<MysteryMood, string> = {
  goodluck: "§b",
  badluck: "§c",
  confetti: "§6",
};

export function revealText(outcome: MysteryOutcome): string {
  return `§d[Mystery Creeper] §eOutcome #${outcome.id}: ${TITLE_COLOR_BY_MOOD[outcome.mood]}${outcome.title}!`;
}

function burst(ctx: BlastContext, particleId: string): void {
  try {
    ctx.dimension.spawnParticle(particleId, { x: ctx.location.x, y: ctx.location.y + 1, z: ctx.location.z });
  } catch {
    return;
  }
}

export function announce(ctx: BlastContext, outcome: MysteryOutcome): void {
  const text = revealText(outcome);
  try {
    for (const player of ctx.dimension.getPlayers({ location: ctx.location, maxDistance: ANNOUNCE_RADIUS })) {
      player.onScreenDisplay.setActionBar(text);
    }
  } catch {
    return;
  }
  burst(ctx, PARTICLE_BY_MOOD[outcome.mood]);
  try {
    ctx.dimension.playSound(SOUND_BY_MOOD[outcome.mood], ctx.location, { volume: 1, pitch: 1 });
  } catch {
    return;
  }
}
