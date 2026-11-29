import { Player, world } from "@minecraft/server";
import { BOT_TYPE_ID, forgetPlayer, requestTrivia, startProximityScanner } from "./lib/bot_manager.js";
world.afterEvents.worldLoad.subscribe(() => {
    startProximityScanner();
});
world.afterEvents.playerLeave.subscribe((event) => {
    forgetPlayer(event.playerId);
});
const interactEvent = world.afterEvents.playerInteractWithEntity;
if (interactEvent) {
    interactEvent.subscribe((event) => {
        if (event.target.typeId === BOT_TYPE_ID && event.player instanceof Player) {
            requestTrivia(event.player, event.target, true);
        }
    });
}
