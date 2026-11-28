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

export const RING_INTERVAL = 4;
export const RING_POINTS = 10;
export const RING_RADIUS = 0.5;
export const RING_HEIGHT = 0.8;
export const RING_PARTICLE = "minecraft:colored_flame_particle";
export const RING_RED = 0.2;
export const RING_GREEN = 0.55;
export const RING_BLUE = 1;

export const DIM_CODES: Readonly<Record<string, string>> = {
  "minecraft:overworld": "o",
  "minecraft:nether": "n",
  "minecraft:the_end": "e",
};
