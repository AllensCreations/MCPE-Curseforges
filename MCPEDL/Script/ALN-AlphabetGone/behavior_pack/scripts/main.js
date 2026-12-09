import { world } from "@minecraft/server";
import { startCycle } from "./lib/letter_wipe_engine.js";
world.afterEvents.worldLoad.subscribe(() => {
    startCycle();
});
