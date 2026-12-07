import { ItemStack, world } from "@minecraft/server";
import { CROP_BY_ORE } from "./ore_crop_data.js";
let subscribed = false;
export function initOreSeedDrops() {
    if (subscribed)
        return;
    subscribed = true;
    world.afterEvents.playerBreakBlock.subscribe((event) => {
        const def = CROP_BY_ORE.get(event.brokenBlockPermutation.type.id);
        if (!def)
            return;
        const tool = event.itemStackBeforeBreak;
        if (!tool || !tool.typeId.endsWith("_pickaxe"))
            return;
        if (Math.random() >= def.seedDropChance)
            return;
        const { x, y, z } = event.block.location;
        event.dimension.spawnItem(new ItemStack(def.seedId, 1), { x: x + 0.5, y: y + 0.3, z: z + 0.5 });
    });
}
