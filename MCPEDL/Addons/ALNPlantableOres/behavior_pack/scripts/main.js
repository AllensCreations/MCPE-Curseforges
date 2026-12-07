import { system, world } from "@minecraft/server";
import { startCropGrowthLoop, trackCrop } from "./lib/crop_growth_manager.js";
import { harvestMatureCrop } from "./lib/crop_harvest.js";
import { plantSeed } from "./lib/crop_planting.js";
import { initOreSeedDrops } from "./lib/ore_seed_drop.js";
system.beforeEvents.startup.subscribe((event) => {
    event.blockComponentRegistry.registerCustomComponent("aln:ore_crop", {
        onPlace: (e) => trackCrop(e.block),
        onTick: (e) => trackCrop(e.block),
        onPlayerInteract: harvestMatureCrop,
    });
    event.itemComponentRegistry.registerCustomComponent("aln:ore_seed", {
        onUseOn: plantSeed,
    });
});
world.afterEvents.worldLoad.subscribe(() => {
    startCropGrowthLoop();
    initOreSeedDrops();
});
