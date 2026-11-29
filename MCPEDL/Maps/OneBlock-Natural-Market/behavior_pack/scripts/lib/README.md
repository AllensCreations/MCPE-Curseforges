# OneBlock Natural Market: script notes (scripts/lib)

For the AI review. Keep this file in step with the scripts: update it whenever a file in `scripts/` changes.
Extracted from the script files; nothing here was run in game.

## Files

| File | Lines | Purpose |
| :-- | --: | :-- |
| `scripts/lib/Oneblock_Progression.js` | 1173 | Oneblock_Progression.js |
| `scripts/main.js` | 962 | (no header comment) |

## Imports

- `@minecraft/server` (in `main.js`)
- `@minecraft/server-ui` (in `main.js`)

## Events

- `system.afterEvents.scriptEventReceive`
- `world.afterEvents.itemUse`
- `world.afterEvents.playerLeave`
- `world.afterEvents.playerSpawn`
- `world.beforeEvents.playerBreakBlock`
- script events (`scriptEventReceive`) are handled

## Custom ids

- `allenscreations:core_` (`main.js`)
- `allenscreations:obm_status` (`main.js`)
- `allenscreations:oneblock_ready` (`main.js`)
- `allenscreations:trader_ledger` (`main.js`)
- plus 403 vanilla `minecraft:` id(s)

## Features found

- ActionFormData
- MessageFormData
- ModalFormData
- delayed task (system.runTimeout)
- dynamic properties (saved data)
- repeating timer (system.runInterval)

## Notes (AI review)

Known limits, design decisions and things to check on the next update:

- Core blocks are 30 custom blocks (`allenscreations:core_NN_note`); vanilla blocks from older worlds still pay Coins and are then replaced.
- Buy and sell prices use a saved demand value per item (`obm_market`, `obm_sold`) that halves over time (world absolute time).
- The core turns to Bedrock after a burst of breaks and at each phase; the state is saved in `obm_cooldown` and `obm_burst`.
- Not tested in game: custom block loading, the Search form, the cooldown countdown and the sound.
