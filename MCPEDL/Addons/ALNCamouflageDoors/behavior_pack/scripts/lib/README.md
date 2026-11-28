# Script library

- `main.ts`: entry point. Registers the three block components on startup and starts the door and trapdoor events one tick later.
- `lib/palette.ts`: generated data. The paintable vanilla blocks (item id, display name, icon, door and trapdoor texture index), the painted block ids, and helpers for door and trapdoor item checks. Imported by the other files.
- `lib/inventory_utils.ts`: inventory helpers (snapshot of all slots, check and consume items, give or drop an item). Depends on `@minecraft/server`.
- `lib/painter_anvil_ui.ts`: registers the Door Painter right-click component and shows the Anvil-style screen: slot row, then the player's inventory grid. Exports `registerPainterBlock`. The form title key `ALNPAINTER` and the button text markers `ALNSLOT` and `ALNR0` to `ALNR3` are read by the resource pack's `ui/server_form.json`. Depends on `@minecraft/server-ui`, `palette.ts`, `inventory_utils.ts`, `painted_block_handler.ts`.
- `lib/painted_block_handler.ts`: builds the painted door and trapdoor items (the choices are kept in the item lore because block items are stackable), registers the open and close components, and handles placing and breaking. Exports `createPaintedDoorItem`, `createPaintedTrapdoorItem`, `registerPaintedBlocks`, `initPaintedBlockEvents`. Depends on `@minecraft/server`, `palette.ts`.
- Custom ids used: blocks `aln:door_painter`, `aln:painted_door`, `aln:painted_door_1`, `aln:painted_trapdoor`, `aln:painted_trapdoor_1`; components `aln:door_painter_use`, `aln:painted_door_use`, `aln:painted_trapdoor_use`.
- Each painted block holds 256 textures in two 16-value states (`aln:a`, `aln:b`), so one block id covers texture indexes 0 to 255 and the next covers 256 and up.
- Script events used: block startup registration, interact-with-block (before), block placed (after), block broken (after), player leave (after).
- Known limits: only full vanilla cube blocks are listed; explosions break a painted block without a drop.
