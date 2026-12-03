import { system, world } from "@minecraft/server";
const CONFETTI_PARTICLES = [
    "minecraft:totem_particle",
    "minecraft:note_particle",
    "minecraft:heart_particle",
    "minecraft:colored_flame_particle"
];
function spawnConfettiBurst(dimension, center) {
    for (let i = 0; i < 18; i++) {
        const particleId = CONFETTI_PARTICLES[i % CONFETTI_PARTICLES.length];
        const offsetX = (Math.random() - 0.5) * 2.4;
        const offsetY = Math.random() * 1.8 + 0.2;
        const offsetZ = (Math.random() - 0.5) * 2.4;
        try {
            dimension.spawnParticle(particleId, {
                x: center.x + offsetX,
                y: center.y + offsetY,
                z: center.z + offsetZ
            });
        }
        catch { }
    }
}
world.beforeEvents.explosion.subscribe((event) => {
    const source = event.source;
    if (!source || source.typeId !== "minecraft:creeper") {
        return;
    }
    event.cancel = true;
    const dimension = event.dimension;
    const location = {
        x: source.location.x,
        y: source.location.y,
        z: source.location.z
    };
    system.run(() => {
        try {
            if (source.isValid) {
                source.remove();
            }
        }
        catch { }
        spawnConfettiBurst(dimension, location);
        try {
            dimension.playSound("firework.blast", location);
            dimension.playSound("firework.twinkle", location);
        }
        catch { }
    });
});
