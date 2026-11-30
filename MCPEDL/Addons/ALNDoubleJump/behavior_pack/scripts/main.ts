import { world, system, GameMode, Player } from "@minecraft/server";

const MAX_BOOSTS = 3;
const REFILL_TICKS = 100;
const BAR_SEGMENTS = 5;
const CONFIG_OBJECTIVE = "aln_dj_cfg";
const CONFIG_NAME = "enabled";
const CONFIG_FUNCTION = "function aln_dj/state";
const CONFIG_REFRESH_TICKS = 100;
const MIN_AIR_TICKS = 4;
const COOLDOWN_TICKS = 6;
const LIFT_STRENGTH = 0.55;
const PUSH_STRENGTH = 0.25;
const HUD_RESEND_TICKS = 30;
const HUD_STAY_TICKS = 60;
const HUD_PREFIX = "aln_dj:";
const SNEAK_REFILL_RATE = 2;

interface BoostState {
  boosts: number;
  progress: number;
  wasJumping: boolean;
  released: boolean;
  airTicks: number;
  cooldown: number;
  hudText: string;
  hudAge: number;
}

interface KnockbackPlayer {
  applyKnockback(...args: unknown[]): void;
}

const states = new Map<string, BoostState>();
let enabled = true;
let tickCount = 0;

function newState(): BoostState {
  return {
    boosts: MAX_BOOSTS,
    progress: 0,
    wasJumping: false,
    released: false,
    airTicks: 0,
    cooldown: 0,
    hudText: "",
    hudAge: 0,
  };
}

function getState(player: Player): BoostState {
  let state = states.get(player.id);
  if (!state) {
    state = newState();
    states.set(player.id, state);
  }
  return state;
}

function refreshConfig(): void {
  try {
    if (!world.scoreboard.getObjective(CONFIG_OBJECTIVE)) {
      world.scoreboard.addObjective(CONFIG_OBJECTIVE, "ALN Double Jump");
    }
    world.getDimension("overworld").runCommand(CONFIG_FUNCTION);
    const value = world.scoreboard.getObjective(CONFIG_OBJECTIVE)?.getScore(CONFIG_NAME);
    enabled = value === undefined ? true : value !== 0;
  } catch {
    enabled = true;
  }
}

function canBoost(player: Player): boolean {
  if (player.isFlying || player.isGliding || player.isInWater || player.isClimbing || player.isSwimming) {
    return false;
  }
  const mode = player.getGameMode();
  return mode === GameMode.Survival || mode === GameMode.Adventure;
}

function lift(player: Player): void {
  const view = player.getViewDirection();
  const length = Math.hypot(view.x, view.z) || 1;
  const pushX = (view.x / length) * PUSH_STRENGTH;
  const pushZ = (view.z / length) * PUSH_STRENGTH;
  const target = player as unknown as KnockbackPlayer;
  try {
    target.applyKnockback({ x: pushX, z: pushZ }, LIFT_STRENGTH);
  } catch {
    try {
      target.applyKnockback(pushX, pushZ, 1, LIFT_STRENGTH);
    } catch {
      return;
    }
  }
}

function buildHud(state: BoostState): string {
  const filled = state.boosts >= MAX_BOOSTS
    ? BAR_SEGMENTS
    : Math.floor(state.progress / (REFILL_TICKS / BAR_SEGMENTS));
  let bar = "";
  for (let i = 0; i < BAR_SEGMENTS; i++) {
    bar += (i < filled ? "§a" : "§8") + "■";
  }
  return "§bBoost Count §f" + state.boosts + "/" + MAX_BOOSTS + " §7(" + bar + "§7)";
}

function showHud(player: Player, state: BoostState): void {
  const text = buildHud(state);
  state.hudAge++;
  if (text !== state.hudText || state.hudAge >= HUD_RESEND_TICKS) {
    state.hudText = text;
    state.hudAge = 0;
    player.onScreenDisplay.setTitle(HUD_PREFIX + text, {
      fadeInDuration: 0,
      stayDuration: HUD_STAY_TICKS,
      fadeOutDuration: 0,
    });
  }
}

function step(player: Player): void {
  const state = getState(player);

  if (state.boosts < MAX_BOOSTS) {
    state.progress += player.isSneaking && player.isOnGround ? SNEAK_REFILL_RATE : 1;
    if (state.progress >= REFILL_TICKS) {
      state.boosts++;
      state.progress = 0;
    }
  } else {
    state.progress = 0;
  }

  const jumping = player.isJumping;
  const grounded = player.isOnGround;
  if (grounded) {
    state.airTicks = 0;
    state.released = false;
  } else {
    state.airTicks++;
    if (!jumping) {
      state.released = true;
    }
  }
  if (state.cooldown > 0) {
    state.cooldown--;
  }

  const pressed = jumping && !state.wasJumping;
  state.wasJumping = jumping;

  if (
    pressed &&
    !grounded &&
    state.released &&
    state.airTicks >= MIN_AIR_TICKS &&
    state.cooldown === 0 &&
    state.boosts > 0 &&
    canBoost(player)
  ) {
    state.boosts--;
    state.cooldown = COOLDOWN_TICKS;
    state.released = false;
    lift(player);
  }

  showHud(player, state);
}

function tick(): void {
  tickCount++;
  if (tickCount % CONFIG_REFRESH_TICKS === 0) {
    refreshConfig();
  }
  if (!enabled) {
    states.clear();
    return;
  }
  const live = new Set<string>();
  for (const player of world.getAllPlayers()) {
    live.add(player.id);
    step(player);
  }
  for (const id of states.keys()) {
    if (!live.has(id)) {
      states.delete(id);
    }
  }
}

world.afterEvents.worldLoad.subscribe(() => {
  refreshConfig();
  system.runInterval(tick, 1);
});

world.afterEvents.playerSpawn.subscribe((event) => {
  states.delete(event.player.id);
});
