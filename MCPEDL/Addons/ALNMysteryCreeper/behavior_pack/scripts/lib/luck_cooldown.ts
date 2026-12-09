import type { Player } from "@minecraft/server";
import type { BlastContext } from "./mystery_pools.js";

const LAST_WIN_KEY = "aln:mc_goodluck_at";
const COOLDOWN_MS = 5 * 60 * 1000;
const WINNER_RADIUS = 16;

export function claimGoodLuck(ctx: BlastContext): Player | undefined {
  try {
    const player = ctx.dimension.getPlayers({ location: ctx.location, maxDistance: WINNER_RADIUS, closest: 1 })[0];
    if (!player) return undefined;
    const last = player.getDynamicProperty(LAST_WIN_KEY);
    const now = Date.now();
    if (typeof last === "number" && now - last < COOLDOWN_MS) return undefined;
    player.setDynamicProperty(LAST_WIN_KEY, now);
    return player;
  } catch {
    return undefined;
  }
}
