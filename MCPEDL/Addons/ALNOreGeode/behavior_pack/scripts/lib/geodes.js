export const GEODES = [
    {
        id: "aln:coal_geode",
        ores: ["minecraft:coal_ore", "minecraft:deepslate_coal_ore"],
        vanillaDrops: ["minecraft:coal"],
        loot: [
            { id: "minecraft:coal", chance: 100, min: 1, max: 3 },
            { id: "minecraft:raw_iron", chance: 10, min: 1, max: 2 },
            { id: "minecraft:raw_copper", chance: 6, min: 1, max: 2 },
            { id: "minecraft:raw_gold", chance: 2, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:iron_geode",
        ores: ["minecraft:iron_ore", "minecraft:deepslate_iron_ore"],
        vanillaDrops: ["minecraft:raw_iron"],
        loot: [
            { id: "minecraft:raw_iron", chance: 100, min: 1, max: 2 },
            { id: "minecraft:coal", chance: 25, min: 1, max: 3 },
            { id: "minecraft:raw_copper", chance: 12, min: 1, max: 2 },
            { id: "minecraft:iron_ingot", chance: 8, min: 1, max: 2 },
            { id: "minecraft:raw_gold", chance: 3, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:copper_geode",
        ores: ["minecraft:copper_ore", "minecraft:deepslate_copper_ore"],
        vanillaDrops: ["minecraft:raw_copper"],
        loot: [
            { id: "minecraft:raw_copper", chance: 100, min: 2, max: 4 },
            { id: "minecraft:coal", chance: 20, min: 1, max: 2 },
            { id: "minecraft:raw_iron", chance: 10, min: 1, max: 2 },
            { id: "minecraft:copper_ingot", chance: 8, min: 1, max: 2 },
            { id: "minecraft:amethyst_shard", chance: 4, min: 1, max: 2 },
        ],
    },
    {
        id: "aln:gold_geode",
        ores: ["minecraft:gold_ore", "minecraft:deepslate_gold_ore", "minecraft:nether_gold_ore"],
        vanillaDrops: ["minecraft:raw_gold", "minecraft:gold_nugget"],
        loot: [
            { id: "minecraft:raw_gold", chance: 100, min: 1, max: 2 },
            { id: "minecraft:gold_nugget", chance: 30, min: 2, max: 5 },
            { id: "minecraft:raw_iron", chance: 12, min: 1, max: 2 },
            { id: "minecraft:redstone", chance: 8, min: 2, max: 4 },
            { id: "minecraft:gold_ingot", chance: 6, min: 1, max: 1 },
            { id: "minecraft:emerald", chance: 2, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:redstone_geode",
        ores: ["minecraft:redstone_ore", "minecraft:lit_redstone_ore", "minecraft:deepslate_redstone_ore", "minecraft:lit_deepslate_redstone_ore"],
        vanillaDrops: ["minecraft:redstone"],
        loot: [
            { id: "minecraft:redstone", chance: 100, min: 4, max: 6 },
            { id: "minecraft:glowstone_dust", chance: 10, min: 1, max: 3 },
            { id: "minecraft:lapis_lazuli", chance: 10, min: 2, max: 4 },
            { id: "minecraft:raw_gold", chance: 4, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:lapis_geode",
        ores: ["minecraft:lapis_ore", "minecraft:deepslate_lapis_ore"],
        vanillaDrops: ["minecraft:lapis_lazuli"],
        loot: [
            { id: "minecraft:lapis_lazuli", chance: 100, min: 4, max: 8 },
            { id: "minecraft:redstone", chance: 12, min: 2, max: 4 },
            { id: "minecraft:amethyst_shard", chance: 6, min: 1, max: 2 },
            { id: "minecraft:raw_gold", chance: 4, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:diamond_geode",
        ores: ["minecraft:diamond_ore", "minecraft:deepslate_diamond_ore"],
        vanillaDrops: ["minecraft:diamond"],
        loot: [
            { id: "minecraft:diamond", chance: 100, min: 1, max: 1 },
            { id: "minecraft:gold_ingot", chance: 12, min: 1, max: 2 },
            { id: "minecraft:lapis_lazuli", chance: 10, min: 2, max: 4 },
            { id: "minecraft:emerald", chance: 4, min: 1, max: 1 },
            { id: "minecraft:diamond", chance: 4, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:emerald_geode",
        ores: ["minecraft:emerald_ore", "minecraft:deepslate_emerald_ore"],
        vanillaDrops: ["minecraft:emerald"],
        loot: [
            { id: "minecraft:emerald", chance: 100, min: 1, max: 1 },
            { id: "minecraft:gold_ingot", chance: 10, min: 1, max: 2 },
            { id: "minecraft:amethyst_shard", chance: 8, min: 1, max: 3 },
            { id: "minecraft:diamond", chance: 3, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:quartz_geode",
        ores: ["minecraft:quartz_ore"],
        vanillaDrops: ["minecraft:quartz"],
        loot: [
            { id: "minecraft:quartz", chance: 100, min: 1, max: 3 },
            { id: "minecraft:gold_nugget", chance: 20, min: 2, max: 4 },
            { id: "minecraft:glowstone_dust", chance: 10, min: 1, max: 3 },
            { id: "minecraft:gold_ingot", chance: 3, min: 1, max: 1 },
        ],
    },
    {
        id: "aln:ancient_debris_geode",
        ores: ["minecraft:ancient_debris"],
        vanillaDrops: ["minecraft:ancient_debris"],
        loot: [
            { id: "minecraft:ancient_debris", chance: 100, min: 1, max: 1 },
            { id: "minecraft:gold_ingot", chance: 15, min: 1, max: 2 },
            { id: "minecraft:diamond", chance: 4, min: 1, max: 1 },
            { id: "minecraft:netherite_scrap", chance: 2, min: 1, max: 1 },
        ],
    },
];
const BY_ORE = new Map();
const BY_ID = new Map();
for (const geode of GEODES) {
    BY_ID.set(geode.id, geode);
    for (const ore of geode.ores) {
        BY_ORE.set(ore, geode);
    }
}
export function geodeForOre(blockTypeId) {
    return BY_ORE.get(blockTypeId);
}
export function geodeById(typeId) {
    return BY_ID.get(typeId);
}
