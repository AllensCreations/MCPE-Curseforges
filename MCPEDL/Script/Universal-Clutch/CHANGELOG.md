# Changelog — Universal Clutch

---

## [v5] - 2026-12-24

### Fixed

- **Compatibility Update**: Updated internal requirements to ensure full compatibility with the latest Minecraft version.

## [v4] - 2026-11-23 - Existing Boat Clutch

### Added

- **Existing Boats**: If a boat with a free seat is already right below you, you now ride it instead of placing a new one, even with no boat in your inventory.

## [v3] - 2026-11-19 - Boat and Switching Fixes

### Improved & Balanced

- **Item Switching**: Your held item is no longer switched until it is time to place it.
- **Lighter Performance**: Less ground checking while falling.

### Fixed

- **Old Boats**: Fixed an old boat being removed when you die long after a boat clutch.

## [v2] - 2026-11-17

**What's new in v1.5.6:** Packed with 2 updates, from v1.5.5 through v1.5.6. Includes: Lighter Performance; Instant Boat Clutch.

### Improved & Balanced

- **Lighter Performance**: Universal Clutch does less work for players who are not falling.
- **Extreme Mode**: Checks your inventory less often during a fall.
- **Instant Boat Seating**: The boat is placed and you are seated in it at the same moment.

### Fixed

- **Boat After Death**: Fixed being moved into the boat after respawning when you died during a boat clutch.

## [1.5.4] - 2026-11-17

**What's new in v1.5.4:** Packed with 2 updates, from v1.5.3 through v1.5.4. Includes: Vanilla-Like Clutch Reach; Higher Clutch Reach.

### Improved & Balanced

- **Closer to Vanilla**: Clutch items now trigger at most about 7 blocks above the ground, closer to normal play.
- **Boat Reach**: The boat now appears up to 7 blocks above the ground.
- **Earlier Placement**: Clutch items are now placed from higher above the ground, giving you more time to land on them.
- **Boat Timing**: The boat now appears higher above the ground and seats you later, in time with your fall.

### Fixed

- **Late Placement**: Fixed falls that ended before the clutch item was placed.
- **Landing Inside Blocks**: Fixed landing inside a placed block instead of on top of it.



## [1.5.2] - 2026-11-14

**What's new in v1.5.2:** Packed with the v1.5.2 update.

### Added

- **On/Off Command**: Each player can turn Universal Clutch off or on with /scriptevent clutch:off and /scriptevent clutch:on. The choice is saved per player.

### Improved & Balanced

- **Natural Falling**: The camera is never moved or forced, and your falling speed is no longer reset.
- **Extreme Mode**: Now works without looking down.





## [1.5.1] - 2026-11-14

### Improved & Balanced

- **Script Pack**: Universal Clutch is now released as a Script pack (.mcpack).
- **Default Mode**: Full Mode is now the default subpack on every device.
- **Safer Landings**: No item is used when you would land in water, lava, or on a soft block.
- **Totem Fail-Safe**: The Totem of Undying is only equipped when the fall would be fatal, and keeps its name and data.
- **Creative and Spectator**: Clutching no longer triggers in Creative or Spectator mode.

### Fixed

- **Twisting Vines**: Twisting Vines are now recognized as a clutch item.
- **Waterlogging**: Removed the waterlogging claim; water is always placed in the air block above the ground.
- **Fall Height**: Fall height no longer carries over after swimming, gliding, or leaving the game.
- **Water Recovery**: Fixed an error when a player left within a moment of landing.
- **Minimum Version**: The Behavior Pack now requires Minecraft 1.21.20 or newer.







## [1.5.0] - 2026-10-29

### Improved & Balanced

- **Changelog started**: Version history is recorded from this release onward.
