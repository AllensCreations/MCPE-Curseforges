import { system } from "@minecraft/server";
import { registerPaintedBlocks, initPaintedBlockEvents } from "./lib/painted_block_handler.js";
import { initPaintbrush } from "./lib/paintbrush.js";
import { initGlassPaintEvents } from "./lib/glass_paint.js";
system.beforeEvents.startup.subscribe((initEvent) => {
    registerPaintedBlocks(initEvent.blockComponentRegistry);
});
system.run(() => {
    initPaintedBlockEvents();
    initPaintbrush();
    initGlassPaintEvents();
});
