# Changelog — Command Vault

## [v6] - 2026-12-03 - Simple Names and Silent Commands

### Improved & Balanced
- **Simple Names**: Saved and preset commands now show just their name in the menus and the action bar, without the raw command text.
- **Silent Commands**: Command feedback no longer fills the chat when a command runs from the vault.
- **Copy and Paste Hints**: The Copy Code and Paste Code screens now explain how to copy and paste the code.

<details>
<summary><b>5.0.x</b> (1 release)</summary>

### [v5] - 2026-12-03 - Repeat, Saved Commands and Copy Codes

#### Added
- **Repeat Toggle**: Execute and Saved Commands screens can repeat a command a set number of times, or until stopped, with a seconds delay. A Stop Repeat button appears in the vault while a repeat runs.
- **Saved Commands Button**: 19 ready-made survival commands (heal, hunger, night vision, time, weather, keep inventory and more) you can run directly or add to your vault.
- **Copy Code and Paste Code**: Export your saved commands as one text code and paste it in another world to restore them, adding to or replacing the current list.

#### Improved & Balanced
- **Auto Close**: Executing a command now closes the menu instead of returning to it.

</details>

<details>
<summary><b>4.0.x</b> (1 release)</summary>

### [v4] - 2026-12-03

#### Improved & Balanced
- **Smoother Menu Navigation**: Improved command vault menus to return smoothly to the main screen after executing or deleting macros.

</details>

<details>
<summary><b>3.0.x</b> (1 release)</summary>

### [v3] - 2026-11-18 - Fix Submenu Transitions

#### Fixed
- **Submenu Dialog Stalling**: Wrapped submenu transitions in `system.run()` to prevent Minecraft Bedrock from silently ignoring consecutive modal form requests when clicking Delete Command.

</details>

<details>
<summary><b>2.0.x</b> (1 release)</summary>

### [v2] - 2026-11-17

#### Added
- **Delete Command Button**: New main menu button opens a multi-select modal form.
- **Multi-Toggle Deletion Form**: Individual toggle per saved command; delete multiple macros in one operation.
- **Batch Delete Feedback**: Action bar shows count deleted and plays a break sound on success.

</details>

<details>
<summary><b>1.0.x</b> (1 release)</summary>

### [v1] - 2026-11-18

#### Added
- **Command Vault Form UI**: Action and modal menus for saving, browsing, and executing command macros.
- **Dynamic Property Storage**: Persistent per-player command list storage.
- **Anvil Key Activation**: Trigger the menu using an Anvil-renamed book.

</details>
