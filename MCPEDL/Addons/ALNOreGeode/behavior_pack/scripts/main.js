import { world } from "@minecraft/server";
import { registerGeodeDropHandler } from "./lib/geode_drop_handler.js";
import { registerGeodeShatter } from "./lib/geode_shatter.js";
world.afterEvents.worldLoad.subscribe(() => {
    registerGeodeDropHandler();
    registerGeodeShatter();
});
