import { world } from "@minecraft/server";
import { RECEIVER_TYPES } from "./constants.js";
import { dropReceiverEverywhere, makeKey, removeHopper } from "./registry.js";
import { clearFilter } from "./filters.js";
import { refreshRings } from "./ring_entity.js";
export function initCleanup() {
    world.afterEvents.playerBreakBlock.subscribe((event) => {
        try {
            if (!RECEIVER_TYPES.has(event.brokenBlockPermutation.type.id))
                return;
            const location = event.block.location;
            const key = makeKey(event.dimension.id, location.x, location.y, location.z);
            removeHopper(key);
            dropReceiverEverywhere(key);
            clearFilter(key);
            refreshRings();
        }
        catch {
            return;
        }
    });
}
