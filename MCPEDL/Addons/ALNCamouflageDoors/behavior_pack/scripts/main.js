import { system } from "@minecraft/server";
import { registerPaintedBlocks, initPaintedBlockEvents } from "./lib/painted_block_handler.js";
import { initPaintbrush } from "./lib/paintbrush.js";
import { initGlassPaintEvents } from "./lib/glass_paint.js";
system.beforeEvents.startup.subscribe((initEvent) => {
    try {
        registerPaintedBlocks(initEvent.blockComponentRegistry);
    }
    catch (error) {
        console.warn("ALN:CamouflageDoors could not register block components: " + String(error));
    }
});
system.run(() => {
    console.warn("ALN:CamouflageDoors v14 script loaded");
    initPaintedBlockEvents();
    initPaintbrush();
    initGlassPaintEvents();
});
