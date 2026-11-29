# Script library

- `main.ts`: entry point. Registers the three block components on startup and starts the door and trapdoor events one tick later.
- `lib/itemCatalog.ts`: generated data. The paintable vanilla blocks (item id, display name, icon, door and trapdoor texture index), the painted block ids, and helpers for door and trapdoor item checks. Imported by the other files.
- `lib/inventory_utils.ts`: inventory helpers (snapshot of all slots, check and consume items, give or drop an item). Depends on `@minecraft/server`.
- `lib/painter_anvil_ui.ts`: registers the Door Painter right-click component and runs the Anvil-style screen in a loop until the player closes it. Buttons 0 to 3 are the slots (Door, Bottom, Top, Result) and buttons 4 to 39 are the inventory cells (three main rows, then the hotbar). The form title `ALNPAINTER` and the button text flags `|SLOT`, `|SEL`, `|UNUSED`, `|R0` to `|R3` are read by the resource pack's `ui/server_form.json`. Depends on `@minecraft/server-ui`, `itemCatalog.ts`, `inventory_utils.ts`, `painted_block_handler.ts`.
- `lib/painted_block_handler.ts`: builds the painted door and trapdoor items (the choices are kept in the item lore because block items are stackable), registers the open and close components, and handles placing and breaking. Exports `createPaintedDoorItem`, `createPaintedTrapdoorItem`, `registerPaintedBlocks`, `initPaintedBlockEvents`. Depends on `@minecraft/server`, `itemCatalog.ts`.
- Custom ids used: blocks `aln:door_painter`, `aln:painted_door`, `aln:painted_door_1`, `aln:painted_trapdoor`, `aln:painted_trapdoor_1`; components `aln:door_painter_use`, `aln:painted_door_use`, `aln:painted_trapdoor_use`.
- Each painted block holds 256 textures in two 16-value states (`aln:a`, `aln:b`), so one block id covers texture indexes 0 to 255 and the next covers 256 and up.
- Script events used: block startup registration, interact-with-block (before), block placed (after), block broken (after), player leave (after).
- UI textures: `texture_sources/ui_screen.json` renders six 32x32 images to `resource_pack/textures/items/ui/` (slot, slot highlight, slot disabled overlay, text plate, plus sign, arrow).
- Known limits: only full vanilla cube blocks are listed; explosions break a painted block without a drop.
