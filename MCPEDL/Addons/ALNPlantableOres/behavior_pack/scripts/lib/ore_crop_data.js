export const SOIL_ID = "minecraft:farmland";
export const SHEARS_ID = "minecraft:shears";
export const GROWTH_STATE = "aln:growth";
export const REGROWN_STATE = "aln:regrown";
export const MAX_GROWTH = 3;
export const REGROW_GROWTH = 2;
export const DOUBLE_HARVEST_CHANCE = 0.1;
function def(kind, harvestItemId, harvestMin, harvestMax, harvestSeedChance, growthRate, minLight, idealLight, seedDropChance, sourceOreIds) {
    return {
        kind,
        cropId: `aln:crop_${kind}`,
        seedId: `aln:seed_${kind}`,
        harvestItemId,
        harvestMin,
        harvestMax,
        harvestSeedChance,
        growthRate,
        minLight,
        idealLight,
        sourceOreIds,
        seedDropChance,
    };
}
export const ORE_CROPS = [
    def("coal", "minecraft:coal", 2, 4, 0.9, 1.0, 7, 10, 0.08, ["minecraft:coal_ore", "minecraft:deepslate_coal_ore"]),
    def("iron", "minecraft:raw_iron", 1, 3, 0.75, 0.8, 9, 12, 0.06, ["minecraft:iron_ore", "minecraft:deepslate_iron_ore"]),
    def("gold", "minecraft:raw_gold", 1, 2, 0.6, 0.65, 12, 14, 0.05, [
        "minecraft:gold_ore",
        "minecraft:deepslate_gold_ore",
        "minecraft:nether_gold_ore",
    ]),
    def("redstone", "minecraft:redstone", 2, 4, 0.75, 0.8, 4, 8, 0.06, [
        "minecraft:redstone_ore",
        "minecraft:deepslate_redstone_ore",
        "minecraft:lit_redstone_ore",
        "minecraft:lit_deepslate_redstone_ore",
    ]),
    def("diamond", "minecraft:diamond", 1, 1, 0.45, 0.45, 10, 13, 0.03, [
        "minecraft:diamond_ore",
        "minecraft:deepslate_diamond_ore",
    ]),
    def("emerald", "minecraft:emerald", 1, 1, 0.4, 0.4, 12, 14, 0.025, [
        "minecraft:emerald_ore",
        "minecraft:deepslate_emerald_ore",
    ]),
];
export const CROP_BY_BLOCK = new Map(ORE_CROPS.map((c) => [c.cropId, c]));
export const CROP_BY_SEED = new Map(ORE_CROPS.map((c) => [c.seedId, c]));
export const CROP_BY_ORE = new Map(ORE_CROPS.flatMap((c) => c.sourceOreIds.map((id) => [id, c])));
export function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}
