import { system } from "@minecraft/server";
import { registerLightCommand } from "./lib/light_command.js";
system.beforeEvents.startup.subscribe((init) => {
    registerLightCommand(init.customCommandRegistry);
});
