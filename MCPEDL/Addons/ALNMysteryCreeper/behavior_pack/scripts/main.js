import { system, world } from "@minecraft/server";
import { startCleanup } from "./lib/temp_blocks.js";
import { claimGoodLuck } from "./lib/luck_cooldown.js";
import { announce } from "./lib/mystery_announcer.js";
import { executeOutcome } from "./lib/outcome_executors.js";
import { consolationOutcome, rollOutcome } from "./lib/mystery_pools.js";
const CREEPER_ID = "minecraft:creeper";
let registered = false;
function registerMysteryEngine() {
    if (registered)
        return;
    registered = true;
    startCleanup();
    world.beforeEvents.explosion.subscribe((event) => {
        const source = event.source;
        if (!source || source.typeId !== CREEPER_ID)
            return;
        const dimension = event.dimension;
        const location = { x: source.location.x, y: source.location.y, z: source.location.z };
        event.cancel = true;
        system.run(() => {
            if (source.isValid)
                source.remove();
            let outcome = rollOutcome();
            let winner;
            if (outcome.mood === "goodluck") {
                winner = claimGoodLuck({ dimension, location });
                if (!winner)
                    outcome = consolationOutcome();
            }
            const ctx = { dimension, location, winner };
            announce(ctx, outcome);
            executeOutcome(outcome, ctx);
        });
    });
}
world.afterEvents.worldLoad.subscribe(registerMysteryEngine);
