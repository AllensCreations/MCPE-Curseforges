const POD_TIER_RANK = {
    normal: 1,
    strong: 2,
    end: 3,
};
const UNCAPTURABLE_ENTITIES = new Set([
    "minecraft:player",
    "minecraft:ender_dragon",
    "minecraft:wither",
    "minecraft:npc",
    "minecraft:armor_stand",
    "minecraft:item",
    "minecraft:xp_orb",
    "minecraft:snowball",
    "minecraft:arrow",
    "minecraft:egg",
    "minecraft:ender_pearl",
    "minecraft:fireball",
    "minecraft:small_fireball",
    "minecraft:wither_skull",
    "minecraft:tnt",
    "minecraft:falling_block",
    "minecraft:boat",
    "minecraft:chest_boat",
    "minecraft:minecart",
    "minecraft:chest_minecart",
    "minecraft:hopper_minecart",
    "minecraft:tnt_minecart",
    "minecraft:command_block_minecart",
    "minecraft:area_effect_cloud",
    "minecraft:evocation_fang",
    "minecraft:fishing_hook",
    "minecraft:leash_knot",
    "minecraft:lightning_bolt",
    "minecraft:painting",
    "minecraft:wind_charge_projectile",
    "minecraft:breeze_wind_charge_projectile",
    "aln:capture_pod_normal_proj",
    "aln:capture_pod_strong_proj",
    "aln:capture_pod_end_proj",
    "aln:filled_pod_proj",
    "aln:capture_pod_anim",
    "aln:pod_drop_normal",
    "aln:pod_drop_strong",
    "aln:pod_drop_end",
    "aln:pod_drop_filled",
]);
const NORMAL_MOBS = new Set([
    "minecraft:allay",
    "minecraft:armadillo",
    "minecraft:axolotl",
    "minecraft:bat",
    "minecraft:bee",
    "minecraft:camel",
    "minecraft:cat",
    "minecraft:chicken",
    "minecraft:cod",
    "minecraft:cow",
    "minecraft:dolphin",
    "minecraft:donkey",
    "minecraft:fox",
    "minecraft:frog",
    "minecraft:glow_squid",
    "minecraft:goat",
    "minecraft:happy_ghast",
    "minecraft:horse",
    "minecraft:llama",
    "minecraft:mooshroom",
    "minecraft:mule",
    "minecraft:ocelot",
    "minecraft:panda",
    "minecraft:parrot",
    "minecraft:pig",
    "minecraft:polar_bear",
    "minecraft:pufferfish",
    "minecraft:rabbit",
    "minecraft:salmon",
    "minecraft:sheep",
    "minecraft:sniffer",
    "minecraft:squid",
    "minecraft:strider",
    "minecraft:tadpole",
    "minecraft:trader_llama",
    "minecraft:tropical_fish",
    "minecraft:turtle",
    "minecraft:villager",
    "minecraft:villager_v2",
    "minecraft:wandering_trader",
    "minecraft:wolf",
]);
const STRONG_MOBS = new Set([
    "minecraft:blaze",
    "minecraft:bogged",
    "minecraft:breeze",
    "minecraft:cave_spider",
    "minecraft:copper_golem",
    "minecraft:creaking",
    "minecraft:creeper",
    "minecraft:drowned",
    "minecraft:evocation_illager",
    "minecraft:ghast",
    "minecraft:hoglin",
    "minecraft:husk",
    "minecraft:iron_golem",
    "minecraft:magma_cube",
    "minecraft:piglin",
    "minecraft:piglin_brute",
    "minecraft:pillager",
    "minecraft:ravager",
    "minecraft:silverfish",
    "minecraft:skeleton",
    "minecraft:skeleton_horse",
    "minecraft:slime",
    "minecraft:snow_golem",
    "minecraft:spider",
    "minecraft:stray",
    "minecraft:vindicator",
    "minecraft:witch",
    "minecraft:wither_skeleton",
    "minecraft:zoglin",
    "minecraft:zombie",
    "minecraft:zombie_horse",
    "minecraft:zombie_pigman",
    "minecraft:zombie_villager",
    "minecraft:zombie_villager_v2",
]);
const END_MOBS = new Set([
    "minecraft:elder_guardian",
    "minecraft:enderman",
    "minecraft:endermite",
    "minecraft:guardian",
    "minecraft:phantom",
    "minecraft:shulker",
    "minecraft:vex",
    "minecraft:warden",
]);
export function getPodTierFromItemId(itemId) {
    if (itemId === "aln:capture_pod_normal")
        return "normal";
    if (itemId === "aln:capture_pod_strong")
        return "strong";
    if (itemId === "aln:capture_pod_end")
        return "end";
    return undefined;
}
export function getPodTierFromProjectileId(projectileId) {
    if (projectileId === "aln:capture_pod_normal_proj")
        return "normal";
    if (projectileId === "aln:capture_pod_strong_proj")
        return "strong";
    if (projectileId === "aln:capture_pod_end_proj")
        return "end";
    return undefined;
}
export function getPodItemIdFromTier(tier) {
    if (tier === "end")
        return "aln:capture_pod_end";
    if (tier === "strong")
        return "aln:capture_pod_strong";
    return "aln:capture_pod_normal";
}
export function getRequiredPodTier(entityTypeId) {
    if (UNCAPTURABLE_ENTITIES.has(entityTypeId)) {
        return undefined;
    }
    if (NORMAL_MOBS.has(entityTypeId)) {
        return "normal";
    }
    if (STRONG_MOBS.has(entityTypeId)) {
        return "strong";
    }
    if (END_MOBS.has(entityTypeId)) {
        return "end";
    }
    return "strong";
}
export function canCaptureEntity(podTier, entityTypeId) {
    if (UNCAPTURABLE_ENTITIES.has(entityTypeId)) {
        return { allowed: false, reason: "This entity cannot be captured." };
    }
    const required = getRequiredPodTier(entityTypeId);
    if (!required) {
        return { allowed: false, reason: "This entity cannot be captured." };
    }
    if (POD_TIER_RANK[podTier] < POD_TIER_RANK[required]) {
        return {
            allowed: false,
            reason: `Requires a ${required.toUpperCase()} Capture Pod or higher.`,
        };
    }
    return { allowed: true };
}
export function formatEntityDisplayName(typeId) {
    const raw = typeId.includes(":") ? typeId.split(":")[1] : typeId;
    return raw
        .replace(/_v2$/, "")
        .split("_")
        .filter((part) => part.length > 0)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}
