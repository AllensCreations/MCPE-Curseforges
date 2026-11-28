import { system } from "@minecraft/server";
import { registerPainterBlock } from "./lib/painter_anvil_ui.js";
import { registerPaintedBlocks, initPaintedBlockEvents } from "./lib/painted_block_handler.js";
system.beforeEvents.startup.subscribe((initEvent) => {
    registerPainterBlock(initEvent.blockComponentRegistry);
    registerPaintedBlocks(initEvent.blockComponentRegistry);
});
system.run(() => {
    initPaintedBlockEvents();
});
