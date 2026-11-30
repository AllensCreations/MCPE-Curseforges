import { Dimension, Entity, Player, Vector3 } from "@minecraft/server";
import { PARTICLE_HAPPY } from "./reward_handler.js";

export const BOT_TYPE_ID = "aln:trivia_bot";
export const POSE_PROPERTY = "aln:pose";
export const POSE = { idle: 0, talk: 1, reward: 2, wrong: 3, leave: 4 };

export type BotMode = "wander" | "follow" | "descend" | "quiz" | "celebrate" | "leave";

export const MOVE_CONFIG = {
  followSpeed: 0.2,
  descendSpeed: 0.4,
  leaveSpeed: 0.38,
  leaveSteps: 34,
  orbitDistance: 3.2,
  hoverHeight: 1.6,
  descendExtraHeight: 0.8,
  orbitStep: 0.05,
  followRange: 24,
  followMinMs: 10000,
  followMaxMs: 20000,
  restMinMs: 8000,
  restMaxMs: 20000,
  holdDurationTicks: 30,
  holdRefreshMs: 700,
  holdAmplifier: 6,
};

export interface BotState {
  entity: Entity;
  mode: BotMode;
  target: Player | undefined;
  modeUntil: number;
  nextFollowAt: number;
  nextHoldAt: number;
  stepsLeft: number;
  offsetX: number;
  offsetZ: number;
  angle: number;
}

const states = new Map<string, BotState>();

export function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function distanceBetween(a: Vector3, b: Vector3): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function registerBot(entity: Entity): BotState {
  const existing = states.get(entity.id);
  if (existing) {
    return existing;
  }
  const state: BotState = {
    entity,
    mode: "wander",
    target: undefined,
    modeUntil: 0,
    nextFollowAt: Date.now() + randomRange(MOVE_CONFIG.restMinMs, MOVE_CONFIG.restMaxMs),
    nextHoldAt: 0,
    stepsLeft: 0,
    offsetX: 0,
    offsetZ: 0,
    angle: Math.random() * Math.PI * 2,
  };
  states.set(entity.id, state);
  return state;
}

export function getBotState(entity: Entity): BotState | undefined {
  return states.get(entity.id);
}

export function setPose(entity: Entity, pose: number): void {
  try {
    entity.setProperty(POSE_PROPERTY, pose);
  } catch {
    return;
  }
}

export function engage(state: BotState, mode: BotMode, target: Player | undefined, durationMs: number): void {
  state.mode = mode;
  state.target = target;
  state.modeUntil = Date.now() + durationMs;
}

export function returnToWander(state: BotState): void {
  state.mode = "wander";
  state.target = undefined;
  state.nextFollowAt = Date.now() + randomRange(MOVE_CONFIG.restMinMs, MOVE_CONFIG.restMaxMs);
}

export function startLeaving(state: BotState): void {
  state.mode = "leave";
  state.stepsLeft = MOVE_CONFIG.leaveSteps;
  setPose(state.entity, POSE.leave);
}

function isPassable(dimension: Dimension, point: Vector3): boolean {
  try {
    const block = dimension.getBlock(point);
    if (!block) {
      return false;
    }
    return block.typeId.endsWith("air") || block.typeId === "minecraft:water";
  } catch {
    return false;
  }
}

function isClear(dimension: Dimension, point: Vector3): boolean {
  return (
    isPassable(dimension, point) &&
    isPassable(dimension, { x: point.x, y: point.y + 1, z: point.z }) &&
    isPassable(dimension, { x: point.x, y: point.y + 1.8, z: point.z })
  );
}

function moveToward(bot: Entity, goal: Vector3, speed: number, facing: Vector3): number {
  const here = bot.location;
  const dist = distanceBetween(here, goal);
  if (dist < 0.05) {
    return dist;
  }
  const k = Math.min(1, speed / dist);
  let next: Vector3 = {
    x: here.x + (goal.x - here.x) * k,
    y: here.y + (goal.y - here.y) * k,
    z: here.z + (goal.z - here.z) * k,
  };
  if (!isClear(bot.dimension, next)) {
    const raised: Vector3 = { x: next.x, y: next.y + 0.6, z: next.z };
    if (!isClear(bot.dimension, raised)) {
      return dist;
    }
    next = raised;
  }
  bot.teleport(next, { facingLocation: facing });
  return dist;
}

function holdAI(state: BotState, now: number): void {
  if (now < state.nextHoldAt) {
    return;
  }
  state.nextHoldAt = now + MOVE_CONFIG.holdRefreshMs;
  try {
    state.entity.addEffect("slowness", MOVE_CONFIG.holdDurationTicks, {
      amplifier: MOVE_CONFIG.holdAmplifier,
      showParticles: false,
    });
  } catch {
    return;
  }
}

function resolveTarget(state: BotState): Player | undefined {
  const target = state.target;
  if (!target) {
    return undefined;
  }
  try {
    const here = target.location;
    if (here && target.dimension.id !== state.entity.dimension.id) {
      return undefined;
    }
    return target;
  } catch {
    return undefined;
  }
}

function hoverAround(state: BotState, player: Player, baseSpeed: number): void {
  state.angle += MOVE_CONFIG.orbitStep;
  const p = player.location;
  const goal: Vector3 = {
    x: p.x + Math.cos(state.angle) * MOVE_CONFIG.orbitDistance,
    y: p.y + MOVE_CONFIG.hoverHeight,
    z: p.z + Math.sin(state.angle) * MOVE_CONFIG.orbitDistance,
  };
  const dist = distanceBetween(state.entity.location, goal);
  const speed = Math.min(baseSpeed * 4, Math.max(baseSpeed, dist * 0.18));
  moveToward(state.entity, goal, speed, { x: p.x, y: p.y + 1.2, z: p.z });
}

function pickNearbyPlayer(bot: Entity): Player | undefined {
  const here = bot.location;
  const players = bot.dimension.getPlayers({ location: here, maxDistance: MOVE_CONFIG.followRange });
  let nearest: Player | undefined;
  let best = Infinity;
  for (const player of players) {
    const d = distanceBetween(here, player.location);
    if (d < best) {
      best = d;
      nearest = player;
    }
  }
  return nearest;
}

function puff(bot: Entity, count: number): void {
  try {
    const base = bot.location;
    for (let i = 0; i < count; i++) {
      bot.dimension.spawnParticle(PARTICLE_HAPPY, {
        x: base.x + (Math.random() - 0.5) * 1.4,
        y: base.y + Math.random() * 1.8,
        z: base.z + (Math.random() - 0.5) * 1.4,
      });
    }
  } catch {
    return;
  }
}

function removeBot(bot: Entity): void {
  try {
    bot.remove();
  } catch {
    try {
      bot.kill();
    } catch {
      return;
    }
  }
}

function runWander(state: BotState, now: number): void {
  if (now < state.nextFollowAt) {
    return;
  }
  const player = pickNearbyPlayer(state.entity);
  if (!player) {
    state.nextFollowAt = now + 5000;
    return;
  }
  engage(state, "follow", player, randomRange(MOVE_CONFIG.followMinMs, MOVE_CONFIG.followMaxMs));
}

function runLeave(state: BotState, states: Map<string, BotState>): void {
  const bot = state.entity;
  const here = bot.location;
  state.stepsLeft -= 1;
  if (state.stepsLeft % 3 === 0) {
    puff(bot, 2);
  }
  if (state.stepsLeft <= 0) {
    puff(bot, 14);
    removeBot(bot);
    states.delete(bot.id);
    return;
  }
  bot.teleport({ x: here.x, y: here.y + MOVE_CONFIG.leaveSpeed, z: here.z });
}

function runState(state: BotState, now: number): void {
  const bot = state.entity;
  if (state.mode === "wander") {
    runWander(state, now);
    return;
  }
  if (state.mode === "leave") {
    holdAI(state, now);
    runLeave(state, states);
    return;
  }
  const player = resolveTarget(state);
  if (!player) {
    if (state.mode === "quiz" || state.mode === "celebrate") {
      startLeaving(state);
    } else {
      returnToWander(state);
    }
    return;
  }
  holdAI(state, now);
  if (state.mode === "follow") {
    if (now >= state.modeUntil) {
      returnToWander(state);
      return;
    }
    hoverAround(state, player, MOVE_CONFIG.followSpeed);
    return;
  }
  if (state.mode === "descend") {
    const p = player.location;
    const goal: Vector3 = {
      x: p.x + state.offsetX,
      y: p.y + MOVE_CONFIG.hoverHeight + MOVE_CONFIG.descendExtraHeight,
      z: p.z + state.offsetZ,
    };
    const dist = moveToward(bot, goal, MOVE_CONFIG.descendSpeed, { x: p.x, y: p.y + 1.2, z: p.z });
    if (dist < 0.6 || now >= state.modeUntil) {
      engage(state, "follow", player, 40000);
    }
    return;
  }
  hoverAround(state, player, MOVE_CONFIG.followSpeed);
}

function keepAboveVoid(bot: Entity): void {
  try {
    const floor = bot.dimension.heightRange.min;
    const here = bot.location;
    if (here.y < floor + 2) {
      bot.teleport({ x: here.x, y: floor + 8, z: here.z });
    }
  } catch {
    return;
  }
}

export function tickBots(): void {
  const now = Date.now();
  for (const [id, state] of states) {
    try {
      state.entity.location;
    } catch {
      states.delete(id);
      continue;
    }
    keepAboveVoid(state.entity);
    try {
      runState(state, now);
    } catch {
      states.delete(id);
    }
  }
}
