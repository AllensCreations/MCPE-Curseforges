import { system, world } from "@minecraft/server";
import { getPodTierFromItemId } from "./lib/pod_tier_rules.js";
import { initCaptureListeners, recordPodThrow } from "./lib/capture_animation.js";
import { initPodDropPickupListeners } from "./lib/pod_drop_pickup.js";
import { initReleaseListeners, releaseCapturedMob } from "./lib/pod_release.js";
system.beforeEvents.startup.subscribe((event) => {
    event.itemComponentRegistry.registerCustomComponent("aln:throw_pod", {
        onUse(useEvent) {
            const itemId = useEvent.itemStack?.typeId;
            if (!itemId) {
                return;
            }
            const tier = getPodTierFromItemId(itemId);
            if (tier) {
                recordPodThrow(useEvent.source, tier);
            }
        },
    });
    event.itemComponentRegistry.registerCustomComponent("aln:release_pod", {
        onUse(useEvent) {
            releaseCapturedMob(useEvent.source, useEvent.itemStack);
        },
    });
});
world.afterEvents.worldLoad.subscribe(() => {
    initCaptureListeners();
    initReleaseListeners();
    initPodDropPickupListeners();
});
