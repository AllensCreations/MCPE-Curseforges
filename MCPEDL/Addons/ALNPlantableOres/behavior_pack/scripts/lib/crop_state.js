import { GROWTH_STATE, MAX_GROWTH } from "./ore_crop_data.js";
function custom(permutation) {
    return permutation;
}
export function getGrowth(block) {
    const value = custom(block.permutation).getState(GROWTH_STATE);
    return typeof value === "number" ? value : 0;
}
export function setGrowth(block, stage) {
    const clamped = Math.max(0, Math.min(MAX_GROWTH, stage));
    block.setPermutation(custom(block.permutation).withState(GROWTH_STATE, clamped));
}
export function blockCenter(block, yOffset = 0.5) {
    return { x: block.location.x + 0.5, y: block.location.y + yOffset, z: block.location.z + 0.5 };
}
