export const HOPPER_TYPE = "minecraft:hopper";
export const REMOTE_ID = "aln:wireless_remote";
export const LINKED_ID = "aln:wireless_remote_linked";

export const RECEIVER_TYPES: ReadonlySet<string> = new Set([
  "minecraft:chest",
  "minecraft:trapped_chest",
  "minecraft:barrel",
  "minecraft:hopper",
]);

export const PROP_LINKS = "aln:wh_links";
export const MAX_RECEIVERS = 24;
export const MAX_HOPPERS = 64;
export const SEND_INTERVAL = 1;
export const HOPPER_COOLDOWN = 8;

export const RING_ENTITY = "aln:hopper_ring";
export const RING_SYNC_INTERVAL = 20;
export const CHEST_RING_ENTITY = "aln:chest_ring";
export const BARREL_RING_ENTITY = "aln:barrel_ring";
export const PROP_FILTERS = "aln:wh_filters";
export const MAX_FILTER_ITEMS = 16;
export const COLOR_PROP = "aln:color";
export const PROP_COLORS = "aln:wh_colors";
export const RING_COLOR_NAMES: readonly string[] = [
  "Blue",
  "Red",
  "Green",
  "Yellow",
  "Orange",
  "Purple",
  "Cyan",
  "Pink",
  "White",
  "Lime",
  "Magenta",
  "Brown",
];

export const DIM_CODES: Readonly<Record<string, string>> = {
  "minecraft:overworld": "o",
  "minecraft:nether": "n",
  "minecraft:the_end": "e",
};
