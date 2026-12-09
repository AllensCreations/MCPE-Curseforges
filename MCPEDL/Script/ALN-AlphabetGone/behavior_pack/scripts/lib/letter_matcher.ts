export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const ITEM_ENTITY_ID = "minecraft:item";
export const PLAYER_ENTITY_ID = "minecraft:player";

const PROTECTED_BLOCK_IDS: ReadonlySet<string> = new Set([
  "air",
  "cave_air",
  "void_air",
  "bedrock",
  "barrier",
  "border_block",
  "structure_void",
  "jigsaw",
  "allow",
  "deny",
  "end_portal",
  "end_portal_frame",
  "end_gateway",
  "portal",
  "reinforced_deepslate",
  "moving_block",
  "unknown",
]);

const PROTECTED_BLOCK_PATTERN =
  /(command_block|structure_block|light_block|sign|banner|skull|_head$|(^|_)bed$|spawner|beacon|decorated_pot|conduit)/;

const PROTECTED_ENTITY_IDS: ReadonlySet<string> = new Set([
  "player",
  "ender_dragon",
  "wither",
  "ender_crystal",
  "npc",
  "armor_stand",
  "painting",
  "item_frame",
  "glow_item_frame",
  "falling_block",
  "lightning_bolt",
  "xp_orb",
]);

export function stripId(typeId: string): string {
  const colon = typeId.indexOf(":");
  const raw = colon >= 0 ? typeId.slice(colon + 1) : typeId;
  return raw.replace(/_/g, " ").trim();
}

export function matchesLetter(typeId: string, letter: string): boolean {
  const name = stripId(typeId);
  if (name.length === 0) {
    return false;
  }
  return name.charAt(0).toUpperCase() === letter.toUpperCase();
}

export function isProtectedBlockId(typeId: string): boolean {
  const colon = typeId.indexOf(":");
  const raw = colon >= 0 ? typeId.slice(colon + 1) : typeId;
  return PROTECTED_BLOCK_IDS.has(raw) || PROTECTED_BLOCK_PATTERN.test(raw);
}

export function isProtectedEntityId(typeId: string): boolean {
  const colon = typeId.indexOf(":");
  const raw = colon >= 0 ? typeId.slice(colon + 1) : typeId;
  return PROTECTED_ENTITY_IDS.has(raw) || raw.endsWith("minecart") || raw.endsWith("boat");
}

export function pickLetter(previous: string | undefined): string {
  let next = LETTERS.charAt(Math.floor(Math.random() * LETTERS.length));
  while (next === previous) {
    next = LETTERS.charAt(Math.floor(Math.random() * LETTERS.length));
  }
  return next;
}
