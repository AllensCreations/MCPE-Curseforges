# Changelog — ALN Wireless Hopper

## [2.0.5] - 2026-11-29 - Markers, Filters and Preview

### Added
- **Receiver Bands**: Every container linked to a registered Hopper now wears a band in that Hopper's color, so you can see which containers belong to which Hopper.
- **Link Preview**: Sneak and right-click a registered Hopper with its Linked Wireless Remote to list its linked containers, their coordinates and their filters.
- **Receiver Filters**: Limit a linked container to chosen items. Put the item in the hotbar slot to the right of the Linked Remote, then sneak and right-click the container. A blank Wireless Remote in that slot clears the filter.

### Improved & Balanced
- **Filters Skip Ahead**: An item that no container accepts stays in the Hopper while the other items keep moving.
- **Clean Unlinking**: Unlinking or breaking a container, or unregistering its Hopper, clears its filter and band.

<details>
<summary><b>2.0.x</b> (5 releases)</summary>

### [2.0.4] - 2026-11-28 - Band Colors

#### Added
- **Band Colors**: Each newly registered Hopper gets a different band color from a set of 12, so you can tell your Hoppers apart at a glance.
- **Color on the Remote**: The Linked Wireless Remote's tooltip and the registration message name the band color of its Hopper.

#### Improved & Balanced
- **Older Bands**: Hoppers registered before this update get a color automatically the next time they are checked.

### [2.0.3] - 2026-11-28 - Normal Hopper Speed

#### Improved & Balanced
- **Normal Hopper Speed**: A registered Hopper now moves one item at a time at the same pace as a normal Hopper, instead of emptying itself every game tick.

### [2.0.2] - 2026-11-28 - Hopper Band

#### Added
- **Registered Hopper Band**: A blue band now wraps around the body of a registered Hopper. It appears the moment you register the Hopper, even before you link any container.

#### Improved & Balanced
- **Band Instead of Flames**: The floating blue flame ring is replaced by the band.
- **Unregister Cleans Up**: Right-clicking a registered Hopper with its Linked Remote now unregisters it, clears its links and removes its band.
- **Safer Remotes**: A Linked Remote for a Hopper that is no longer registered is cleared instead of registering the Hopper again.

#### Fixed
- **Hoppers Without Containers**: A registered Hopper is now remembered even when no container is linked to it yet.

### [2.0.1] - 2026-11-28 - Ring, Redstone Lock and Names

#### Added
- **Registered Hopper Ring**: A registered Hopper now shows a blue ring of flames above it, so you can tell which Hoppers are wireless.
- **Redstone Lock**: A registered Hopper stops sending while it is powered by redstone, like a normal Hopper.

#### Improved & Balanced
- **Instant Delivery**: Items now leave a registered Hopper on every game tick instead of four times per second.
- **One Remote in the Inventory**: Only the Wireless Remote is listed in the creative inventory. The Linked Wireless Remote appears only after you register a Hopper.

#### Fixed
- **Item Names**: The Wireless Remote and the Linked Wireless Remote now show their proper names instead of a raw identifier.

### [2.0.0] - 2026-11-28 - Wireless Remote Rework

#### Added
- **Linked Wireless Remote**: Right-click any Hopper with the Wireless Remote to register it. The Remote gets a new texture and shows which Hopper it controls.
- **Hopper Registration**: Right-click the registered Hopper again with its Linked Remote to turn it back into a blank Remote.

#### Improved & Balanced
- **Any Hopper Sends**: A normal Hopper is now the sender. Items it takes in are delivered to every linked Chest, Barrel or Hopper about four times per second.
- **Wireless Hopper Block Removed**: The custom block and its recipe are gone. Wireless Hopper blocks already placed in a world disappear.
- **Link Rules**: A sending Hopper cannot be a receiver, and a Hopper cannot be its own receiver.

</details>

<details>
<summary><b>1.0.x</b> (2 releases)</summary>

### [1.0.1] - 2026-11-28 - Block Loading Fix

#### Fixed
- **Wireless Hopper Not Appearing**: The Wireless Hopper now loads correctly in the world, and its crafting recipe works again.

### [1.0.0] - 2026-11-28 - Initial Release

#### Added
- **Wireless Hopper**: A hopper block with a radio antenna and glowing rings. Items sent into it are delivered to every linked container.
- **Wireless Remote**: A handheld tool that links a Wireless Hopper to Chests, Barrels and Hoppers with right-clicks, no menu needed.
- **Even Distribution**: Items are split evenly across all linked containers. Full or unloaded containers are skipped, and anything left over goes back to you.
- **Dropped Item Pickup**: Items dropped onto a Wireless Hopper are beamed to the linked containers.
- **Crafting Recipes**: Both the Wireless Hopper and the Wireless Remote are craftable from the start.

</details>
