function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}
export function rollLoot(table) {
    const merged = new Map();
    for (const entry of table) {
        if (Math.random() * 100 >= entry.chance) {
            continue;
        }
        const count = randomInt(entry.min, entry.max);
        merged.set(entry.id, (merged.get(entry.id) ?? 0) + count);
    }
    const drops = [];
    for (const [id, count] of merged) {
        drops.push({ id, count });
    }
    return drops;
}
