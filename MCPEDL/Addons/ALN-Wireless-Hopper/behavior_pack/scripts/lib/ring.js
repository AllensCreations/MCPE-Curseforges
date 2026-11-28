import { MolangVariableMap } from "@minecraft/server";
import { RING_BLUE, RING_GREEN, RING_HEIGHT, RING_PARTICLE, RING_POINTS, RING_RADIUS, RING_RED, } from "./constants.js";
let color;
function getColor() {
    if (!color) {
        color = new MolangVariableMap();
        color.setColorRGB("variable.color", { red: RING_RED, green: RING_GREEN, blue: RING_BLUE });
    }
    return color;
}
export function spawnRing(block) {
    const origin = block.location;
    const molang = getColor();
    for (let i = 0; i < RING_POINTS; i += 1) {
        const angle = (2 * Math.PI * i) / RING_POINTS;
        try {
            block.dimension.spawnParticle(RING_PARTICLE, {
                x: origin.x + 0.5 + RING_RADIUS * Math.cos(angle),
                y: origin.y + RING_HEIGHT,
                z: origin.z + 0.5 + RING_RADIUS * Math.sin(angle),
            }, molang);
        }
        catch {
            return;
        }
    }
}
