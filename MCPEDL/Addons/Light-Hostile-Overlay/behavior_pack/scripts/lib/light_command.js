import * as mc from "@minecraft/server";
import { Player, system, world } from "@minecraft/server";
import { COMMAND_DESCRIPTION, COMMAND_NAME, REFRESH_TICKS, STATE_ENUM } from "./config.js";
import { scanLight } from "./light_scanner.js";
const enabled = new Set();
let handle;
function permissionLevel() {
    const api = mc;
    const levels = api.CustomCommandPermissionLevel ?? api.CommandPermissionLevel;
    return levels.Any ?? levels.Admin;
}
function stop() {
    if (handle !== undefined) {
        system.clearRun(handle);
        handle = undefined;
    }
}
function tick() {
    const active = new Set();
    for (const player of world.getAllPlayers()) {
        if (!enabled.has(player.id))
            continue;
        active.add(player.id);
        try {
            scanLight(player);
        }
        catch (e) {
            enabled.delete(player.id);
        }
    }
    for (const id of Array.from(enabled)) {
        if (!active.has(id))
            enabled.delete(id);
    }
    if (enabled.size === 0)
        stop();
}
function start() {
    if (handle === undefined) {
        handle = system.runInterval(tick, REFRESH_TICKS);
    }
}
function setState(player, on) {
    if (on) {
        enabled.add(player.id);
        start();
        player.sendMessage("Light overlay ON. Red is unsafe (light 7 or lower), green is safe.");
    }
    else {
        enabled.delete(player.id);
        if (enabled.size === 0)
            stop();
        player.sendMessage("Light overlay OFF.");
    }
}
export function registerLightCommand(registry) {
    registry.registerEnum(STATE_ENUM, ["on", "off"]);
    registry.registerCommand({
        name: COMMAND_NAME,
        description: COMMAND_DESCRIPTION,
        permissionLevel: permissionLevel(),
        cheatsRequired: false,
        mandatoryParameters: [{ type: mc.CustomCommandParamType.Enum, name: STATE_ENUM }],
    }, (origin, ...args) => {
        const entity = origin.sourceEntity;
        const raw = Array.isArray(args[0]) ? args[0][0] : args[0];
        const state = String(raw).toLowerCase();
        if (entity instanceof Player && (state === "on" || state === "off")) {
            system.run(() => {
                setState(entity, state === "on");
            });
        }
        return undefined;
    });
}
