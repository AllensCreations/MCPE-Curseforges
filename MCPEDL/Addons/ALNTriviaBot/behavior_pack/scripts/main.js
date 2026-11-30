import { Player, world } from "@minecraft/server";
import { forgetPlayer, requestInteract, startBotSystem } from "./lib/bot_manager.js";
import { BOT_TYPE_ID } from "./lib/bot_state.js";
import { startEventSpawner } from "./lib/event_spawner.js";
import { purgeTemporaryMobs } from "./lib/mob_events.js";
world.afterEvents.worldLoad.subscribe(() => {
    purgeTemporaryMobs();
    startBotSystem();
    startEventSpawner();
});
world.afterEvents.playerSpawn.subscribe((event) => {
    if (event.initialSpawn) {
        purgeTemporaryMobs();
    }
});
world.afterEvents.playerLeave.subscribe((event) => {
    forgetPlayer(event.playerId);
});
const interactEvent = world.afterEvents.playerInteractWithEntity;
if (interactEvent) {
    interactEvent.subscribe((event) => {
        if (event.target.typeId === BOT_TYPE_ID && event.player instanceof Player) {
            requestInteract(event.player, event.target);
        }
    });
}
