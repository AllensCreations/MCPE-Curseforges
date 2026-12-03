# Command Vault: script notes (scripts/lib)

For the AI review. Keep this file in step with the scripts: update it whenever a file in `scripts/` changes.
Extracted from the script files; nothing here was run in game.

## Files

| File | Purpose |
| :-- | :-- |
| `scripts/command_storage.js` | Per-player saved commands in a dynamic property (save, add, replace, delete) |
| `scripts/command_codec.js` | Encodes saved commands to a copyable `CV1.` text code and decodes it back |
| `scripts/command_presets.js` | Built-in survival command list |
| `scripts/command_ui.js` | All menus, repeat runner, import and export screens |
| `scripts/main.js` | Opens the menu when a renamed Book is used |

## Imports

- `@minecraft/server` (in `command_ui.js`, `main.js`)
- `@minecraft/server-ui` (in `command_ui.js`)

## Events

- `world.afterEvents.itemUse`
- `world.afterEvents.worldLoad`

## Features found

- ActionFormData
- ModalFormData (dropdown, toggle, slider, textField)
- dynamic properties (saved data)
- runCommand
- system.runInterval and system.clearRun (repeat)

## Notes (AI review)

The copy code is encoded and checksummed, not secure encryption. Not tested in game: textField defaultValue option, slider signature, preset command syntax on the current game version.
