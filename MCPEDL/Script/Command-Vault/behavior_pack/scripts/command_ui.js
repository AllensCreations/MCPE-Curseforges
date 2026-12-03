import { system, world } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import {
  addCommands,
  deleteCommandsByIndex,
  getSavedCommands,
  replaceCommands,
  saveCommand,
} from "./command_storage.js";
import { decodeCommands, encodeCommands } from "./command_codec.js";
import { SURVIVAL_PRESETS } from "./command_presets.js";

const activeRepeats = new Map();

function labelOf(c) {
  return c.label && c.label.trim() ? c.label.trim() : `/${c.command}`;
}

function quiet(command, fn) {
  let changed = false;
  try {
    if (world.gameRules.sendCommandFeedback && !/sendcommandfeedback/i.test(command)) {
      world.gameRules.sendCommandFeedback = false;
      changed = true;
    }
  } catch {}
  try {
    return fn();
  } finally {
    if (changed) {
      try {
        world.gameRules.sendCommandFeedback = true;
      } catch {}
    }
  }
}

function bar(player, text) {
  try {
    player.onScreenDisplay.setActionBar(text);
  } catch {}
}

export function isRepeating(player) {
  return activeRepeats.has(player.id);
}

export function stopRepeat(player, finished) {
  const run = activeRepeats.get(player.id);
  if (run === undefined) return false;
  system.clearRun(run.id);
  activeRepeats.delete(player.id);
  bar(player, finished ? "§a[CommandVault] §fRepeat finished." : "§e[CommandVault] §fRepeat stopped.");
  return true;
}

function runOnce(player, command) {
  try {
    quiet(command, () => player.runCommand(command));
    return true;
  } catch (err) {
    bar(player, `§c[CommandVault] §fError: ${err?.message || "Execution failed."}`);
    return false;
  }
}

function runCommandWithRepeat(player, command, name, repeat, times, seconds) {
  stopRepeat(player);
  if (!runOnce(player, command)) return;
  if (!repeat) {
    bar(player, `§a[CommandVault] §fExecuted: §e${name}`);
    return;
  }
  let count = 1;
  const id = system.runInterval(() => {
    try {
      quiet(command, () => player.runCommand(command));
    } catch {
      stopRepeat(player);
      return;
    }
    count++;
    bar(player, `§b[CommandVault] §fRepeat §e${count}${times > 0 ? "/" + times : ""} §7${name}`);
    if (times > 0 && count >= times) stopRepeat(player, true);
  }, Math.max(1, seconds) * 20);
  activeRepeats.set(player.id, { id });
  bar(player, `§a[CommandVault] §fRepeating: §e${name} §7(open the vault to stop)`);
}

function addRepeatControls(form) {
  return form
    .toggle("Repeat", { defaultValue: false, tooltip: "Run the command again and again" })
    .slider("Repeat Times (0 = until stopped)", 0, 100, { defaultValue: 5, valueStep: 1 })
    .slider("Seconds Between Runs", 1, 10, { defaultValue: 1, valueStep: 1 });
}

export function openMainMenu(player) {
  const commands = getSavedCommands(player);
  const actions = [];
  const form = new ActionFormData()
    .title("§3§lALN:CommandVault")
    .body(`§7Saved Commands: §b${commands.length}`);

  const add = (text, icon, fn) => {
    form.button(text, icon);
    actions.push(fn);
  };

  if (isRepeating(player)) {
    add("§c§lStop Repeat", "textures/ui/cancel", () => stopRepeat(player));
  }
  add("§aCreate Command", "textures/items/book_writable", () => openCreateCommandScreen(player));
  add("§eExecute Command", "textures/items/repeater", () => openExecuteCommandScreen(player));
  add("§6Saved Commands", "textures/items/book_enchanted", () => openPresetScreen(player));
  add("§dCopy Code (Export)", "textures/items/map_filled", () => openExportScreen(player));
  add("§dPaste Code (Import)", "textures/items/map_empty", () => openImportScreen(player));
  add("§cDelete Command", "textures/ui/cancel", () => openDeleteCommandScreen(player));
  add("§bAbout", "textures/items/paper", () => openAboutScreen(player));
  add("§8Exit", "textures/ui/cancel", () => {});

  form.show(player).then((res) => {
    if (res.canceled) return;
    const fn = actions[res.selection];
    if (!fn) return;
    system.run(() => fn());
  }).catch(() => {});
}

export function openCreateCommandScreen(player) {
  const form = new ModalFormData()
    .title("§a§lCreate Command")
    .textField("Command Name (Optional)", "e.g., Clear Weather / Full Heal")
    .textField("Enter Command", "e.g., /weather clear or time set day")
    .submitButton("Save Command");

  form.show(player).then((res) => {
    if (res.canceled) {
      system.run(() => openMainMenu(player));
      return;
    }

    const [labelInput, commandInput] = res.formValues;
    const result = saveCommand(player, labelInput, commandInput);

    if (result.success) {
      player.playSound("random.orb");
      bar(player, `§a[CommandVault] §fSaved: §e${(labelInput && labelInput.trim()) || "/" + result.command}`);
    } else {
      bar(player, `§c[CommandVault] §fError: ${result.message || "Failed to save command."}`);
    }

    system.run(() => openMainMenu(player));
  }).catch(() => {});
}

export function openExecuteCommandScreen(player) {
  const commands = getSavedCommands(player);
  if (commands.length === 0) {
    bar(player, "§c[CommandVault] §fNo saved commands yet! Use Create Command first.");
    system.run(() => openMainMenu(player));
    return;
  }

  const form = new ModalFormData()
    .title("§e§lExecute Command")
    .dropdown("Select Saved Command", commands.map(labelOf));
  addRepeatControls(form).submitButton("Execute Command");

  form.show(player).then((res) => {
    if (res.canceled) {
      system.run(() => openMainMenu(player));
      return;
    }

    const [selectedIndex, repeat, times, seconds] = res.formValues;
    const target = commands[selectedIndex];
    if (!target || !target.command) {
      system.run(() => openMainMenu(player));
      return;
    }

    runCommandWithRepeat(player, target.command, labelOf(target), repeat === true, times, seconds);
  }).catch(() => {});
}

export function openPresetScreen(player) {
  const form = new ModalFormData()
    .title("§6§lSaved Commands")
    .dropdown("Survival Command", SURVIVAL_PRESETS.map(labelOf))
    .toggle("Add to My Vault instead of running", { defaultValue: false });
  addRepeatControls(form).submitButton("Use Command");

  form.show(player).then((res) => {
    if (res.canceled) {
      system.run(() => openMainMenu(player));
      return;
    }

    const [selectedIndex, addToVault, repeat, times, seconds] = res.formValues;
    const target = SURVIVAL_PRESETS[selectedIndex];
    if (!target) {
      system.run(() => openMainMenu(player));
      return;
    }

    if (addToVault === true) {
      const result = addCommands(player, [target]);
      if (result.success) {
        player.playSound("random.orb");
        bar(player, `§a[CommandVault] §fAdded to vault: §e${target.label}`);
      } else {
        bar(player, `§c[CommandVault] §fError: ${result.message || "Failed to add command."}`);
      }
      system.run(() => openMainMenu(player));
      return;
    }

    runCommandWithRepeat(player, target.command, labelOf(target), repeat === true, times, seconds);
  }).catch(() => {});
}

export function openExportScreen(player) {
  const commands = getSavedCommands(player);
  if (commands.length === 0) {
    bar(player, "§c[CommandVault] §fNo saved commands to copy!");
    system.run(() => openMainMenu(player));
    return;
  }

  const form = new ModalFormData()
    .title("§d§lCopy Code")
    .textField(
      `Your code (${commands.length} commands). Tap the box, Select All, Copy. Paste it in another world with Paste Code.`,
      "code",
      { defaultValue: encodeCommands(commands) }
    )
    .submitButton("Done");

  form.show(player).then(() => {
    system.run(() => openMainMenu(player));
  }).catch(() => {});
}

export function openImportScreen(player) {
  const form = new ModalFormData()
    .title("§d§lPaste Code")
    .textField("Tap the box, Paste your code, then press Import", "CV1.xxxxx")
    .dropdown("Import Mode", ["Add to my saved commands", "Replace all my saved commands"])
    .submitButton("Import");

  form.show(player).then((res) => {
    if (res.canceled) {
      system.run(() => openMainMenu(player));
      return;
    }

    const [code, mode] = res.formValues;
    const decoded = decodeCommands(code);
    if (!decoded.success) {
      bar(player, `§c[CommandVault] §fImport failed: ${decoded.message}`);
      system.run(() => openMainMenu(player));
      return;
    }

    const result = mode === 1
      ? replaceCommands(player, decoded.commands)
      : addCommands(player, decoded.commands);

    if (result.success) {
      player.playSound("random.orb");
      bar(player, `§a[CommandVault] §fImported §e${result.count} §fcommand(s).`);
    } else {
      bar(player, `§c[CommandVault] §fError: ${result.message || "Failed to import."}`);
    }
    system.run(() => openMainMenu(player));
  }).catch(() => {});
}

export function openDeleteCommandScreen(player) {
  const commands = getSavedCommands(player);
  if (commands.length === 0) {
    bar(player, "§c[CommandVault] §fNo saved commands to delete!");
    system.run(() => openMainMenu(player));
    return;
  }

  const form = new ModalFormData()
    .title("§c§lDelete Commands");

  for (const c of commands) {
    form.toggle(`Delete ${labelOf(c)}`, { defaultValue: false });
  }

  form.submitButton("Delete Selected");

  form.show(player).then((res) => {
    if (res.canceled) {
      system.run(() => openMainMenu(player));
      return;
    }

    const indicesToDelete = [];
    if (Array.isArray(res.formValues)) {
      res.formValues.forEach((val, idx) => {
        if (val === true) {
          indicesToDelete.push(idx);
        }
      });
    }

    if (indicesToDelete.length === 0) {
      bar(player, "§e[CommandVault] §fNo commands selected for deletion.");
    } else {
      const result = deleteCommandsByIndex(player, indicesToDelete);
      if (result.success) {
        player.playSound("random.break");
        bar(player, `§c[CommandVault] §fDeleted §e${result.deletedCount} §fcommand(s).`);
      } else {
        bar(player, `§c[CommandVault] §fError: ${result.message || "Failed to delete commands."}`);
      }
    }

    system.run(() => openMainMenu(player));
  }).catch(() => {});
}

export function openAboutScreen(player) {
  const form = new ActionFormData()
    .title("§b§lAbout ALN:CommandVault")
    .body(
      "ALN:CommandVault by ALNStudios\n\n" +
      "Save frequently used commands as quick-execute macros and trigger them from an interactive UI menu.\n\n" +
      "§eHow to Use:§r\n" +
      "1. Rename a vanilla Book or Quill to 'Command Vault' on an Anvil.\n" +
      "2. Right-click or hold the book to open the vault menu.\n" +
      "3. Use 'Create Command' to save commands with custom labels.\n" +
      "4. 'Execute Command' runs a saved macro and closes the menu. Turn on Repeat to loop it; open the vault and press Stop Repeat to end it.\n" +
      "5. 'Saved Commands' holds ready-made survival commands you can run or add to your vault.\n" +
      "6. 'Copy Code' gives you a text code of your saved commands. 'Paste Code' imports it in any world.\n" +
      "7. Use 'Delete Command' to toggle and remove multiple saved macros."
    )
    .button("§7Back to Menu", "textures/ui/refresh_light");

  form.show(player).then((res) => {
    if (res.canceled) return;
    system.run(() => openMainMenu(player));
  }).catch(() => {});
}
