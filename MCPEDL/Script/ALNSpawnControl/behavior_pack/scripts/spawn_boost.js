import { world, system, EntityInitializationCause } from "@minecraft/server";
import { getSpawnBoost, getMobMultiplier, isBoostable } from "./spawn_registry.js";

const BOOST_TAG = "aln_sc_boost";
const NEARBY_RADIUS = 32;
const MAX_EXTRA_PER_TICK = 16;

let boostedCount = 0;
let extraThisTick = 0;
let resetQueued = false;

export function getBoostedCount() {
  return boostedCount;
}

function takeBudget() {
  if (extraThisTick >= MAX_EXTRA_PER_TICK) {
    return false;
  }
  extraThisTick++;
  if (!resetQueued) {
    resetQueued = true;
    system.run(() => {
      extraThisTick = 0;
      resetQueued = false;
    });
  }
  return true;
}

function rollExtra(multiplier) {
  const extra = multiplier - 1;
  const whole = Math.floor(extra);
  return Math.random() < extra - whole ? whole + 1 : whole;
}

function countNearby(dimension, location, typeId) {
  let count = 0;
  try {
    const found = dimension.getEntities({ location: location, maxDistance: NEARBY_RADIUS, type: typeId });
    for (const other of found) {
      if (other.typeId === typeId) {
        count++;
      }
    }
  } catch (e) {
  }
  return count;
}

export function applySpawnBoost(event) {
  if (event.cause !== EntityInitializationCause.Spawned) {
    return;
  }

  const entity = event.entity;
  try {
    const typeId = entity.typeId;
    if (!isBoostable(typeId)) {
      return;
    }

    const boost = getSpawnBoost(world);
    if (!boost.enabled) {
      return;
    }

    if (entity.hasTag(BOOST_TAG)) {
      return;
    }

    const extra = rollExtra(getMobMultiplier(boost, typeId));
    if (extra <= 0) {
      return;
    }

    const dimension = entity.dimension;
    const location = entity.location;
    let nearby = countNearby(dimension, location, typeId);

    for (let i = 0; i < extra && nearby < boost.nearbyCap; i++) {
      if (!takeBudget()) {
        break;
      }
      const copy = dimension.spawnEntity(typeId, location, { initialPersistence: false });
      try {
        copy.addTag(BOOST_TAG);
      } catch (e) {
        try {
          copy.remove();
        } catch (e2) {
        }
        break;
      }
      nearby++;
      boostedCount++;
    }
  } catch (e) {
  }
}
