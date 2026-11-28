import * as mc from "@minecraft/server";
import { Player, system } from "@minecraft/server";
import type { CustomCommandRegistry } from "@minecraft/server";
import { COMMAND_DESCRIPTION, COMMAND_NAME, COOLDOWN_TICKS } from "./config.js";
import { scanLight } from "./light_scanner.js";

const cooling = new Set<string>();

function permissionLevel(): any {
  const api = mc as any;
  const levels = api.CommandPermissionLevel ?? api.CustomCommandPermissionLevel;
  return levels.Any ?? levels.Admin;
}

function runScan(player: Player): void {
  if (cooling.has(player.id)) {
    player.sendMessage("Light overlay is still active. Wait a moment.");
    return;
  }
  cooling.add(player.id);
  system.runTimeout(() => {
    cooling.delete(player.id);
  }, COOLDOWN_TICKS);
  const result = scanLight(player);
  player.sendMessage(
    "Light overlay: " + result.unsafe + " unsafe (red, light 7 or lower), " + result.safe + " safe (green)."
  );
}

export function registerLightCommand(registry: CustomCommandRegistry): void {
  registry.registerCommand(
    {
      name: COMMAND_NAME,
      description: COMMAND_DESCRIPTION,
      permissionLevel: permissionLevel(),
      cheatsRequired: false,
    } as any,
    (origin) => {
      const entity = origin.sourceEntity;
      if (entity instanceof Player) {
        system.run(() => {
          runScan(entity);
        });
      }
      return undefined;
    }
  );
}
