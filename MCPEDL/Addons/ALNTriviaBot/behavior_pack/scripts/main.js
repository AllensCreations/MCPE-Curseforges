import { Player, world } from "@minecraft/server";
import { forgetPlayer, requestInteract, startBotSystem } from "./lib/bot_manager.js";
import { BOT_TYPE_ID } from "./lib/bot_state.js";
import { startEventSpawner } from "./lib/event_spawner.js";
import { purgeTemporaryMobs } from "./lib/mob_events.js";
import { SOUND_ENTRANCE } from "./lib/reward_handler.js";
export const ENTRANCE_HEARING_RANGE = 40;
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
world.afterEvents.entitySpawn.subscribe((event) => {
    if (event.entity.typeId !== BOT_TYPE_ID || String(event.cause) === "Loaded") {
        return;
    }
    try {
        const bot = event.entity;
        const listeners = bot.dimension.getPlayers({ location: bot.location, maxDistance: ENTRANCE_HEARING_RANGE });
        for (const listener of listeners) {
            listener.playSound(SOUND_ENTRANCE, { volume: 1, pitch: 1 });
        }
    }
    catch {
        return;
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
