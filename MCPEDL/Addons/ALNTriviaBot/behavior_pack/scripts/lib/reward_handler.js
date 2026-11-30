import { ItemStack } from "@minecraft/server";
import { WRONG_CONSEQUENCES } from "./consequences.js";
import { spawnMobs } from "./mob_events.js";
export const SOUND_ALERT = "aln.triviabot.bot.alert";
export const SOUND_ENTRANCE = "aln.triviabot.bot.entrance";
export const SOUND_CORRECT = "aln.triviabot.guess.correct";
export const SOUND_WRONG = "aln.triviabot.guess.wrong";
export const PARTICLE_HAPPY = "minecraft:villager_happy";
export const PARTICLE_SMOKE = "minecraft:basic_smoke_particle";
export const PROP_SCORE = "aln_trivia:correct_total";
export const REWARD_CONFIG = {
    table: [
        { itemId: "minecraft:emerald", displayName: "Emerald", min: 1, max: 3, weight: 60 },
        { itemId: "minecraft:experience_bottle", displayName: "Bottle o' Enchanting", min: 2, max: 4, weight: 40 },
        { itemId: "minecraft:iron_ingot", displayName: "Iron Ingot", min: 2, max: 5, weight: 45 },
        { itemId: "minecraft:gold_ingot", displayName: "Gold Ingot", min: 1, max: 4, weight: 35 },
        { itemId: "minecraft:copper_ingot", displayName: "Copper Ingot", min: 3, max: 8, weight: 40 },
        { itemId: "minecraft:coal", displayName: "Coal", min: 4, max: 10, weight: 40 },
        { itemId: "minecraft:lapis_lazuli", displayName: "Lapis Lazuli", min: 4, max: 10, weight: 35 },
        { itemId: "minecraft:redstone", displayName: "Redstone Dust", min: 5, max: 12, weight: 35 },
        { itemId: "minecraft:quartz", displayName: "Nether Quartz", min: 3, max: 8, weight: 30 },
        { itemId: "minecraft:amethyst_shard", displayName: "Amethyst Shard", min: 3, max: 8, weight: 30 },
        { itemId: "minecraft:glowstone_dust", displayName: "Glowstone Dust", min: 3, max: 8, weight: 28 },
        { itemId: "minecraft:arrow", displayName: "Arrow", min: 8, max: 16, weight: 35 },
        { itemId: "minecraft:bread", displayName: "Bread", min: 3, max: 6, weight: 40 },
        { itemId: "minecraft:cooked_beef", displayName: "Steak", min: 2, max: 5, weight: 40 },
        { itemId: "minecraft:cooked_porkchop", displayName: "Cooked Porkchop", min: 2, max: 5, weight: 38 },
        { itemId: "minecraft:cooked_chicken", displayName: "Cooked Chicken", min: 2, max: 5, weight: 36 },
        { itemId: "minecraft:cooked_salmon", displayName: "Cooked Salmon", min: 2, max: 5, weight: 34 },
        { itemId: "minecraft:baked_potato", displayName: "Baked Potato", min: 3, max: 6, weight: 34 },
        { itemId: "minecraft:golden_carrot", displayName: "Golden Carrot", min: 2, max: 4, weight: 26 },
        { itemId: "minecraft:pumpkin_pie", displayName: "Pumpkin Pie", min: 1, max: 3, weight: 28 },
        { itemId: "minecraft:cookie", displayName: "Cookie", min: 4, max: 10, weight: 32 },
        { itemId: "minecraft:honey_bottle", displayName: "Honey Bottle", min: 1, max: 3, weight: 24 },
        { itemId: "minecraft:apple", displayName: "Apple", min: 2, max: 5, weight: 36 },
        { itemId: "minecraft:ender_pearl", displayName: "Ender Pearl", min: 1, max: 3, weight: 18 },
        { itemId: "minecraft:blaze_rod", displayName: "Blaze Rod", min: 1, max: 3, weight: 16 },
        { itemId: "minecraft:slime_ball", displayName: "Slimeball", min: 2, max: 5, weight: 22 },
        { itemId: "minecraft:string", displayName: "String", min: 3, max: 8, weight: 28 },
        { itemId: "minecraft:feather", displayName: "Feather", min: 3, max: 8, weight: 26 },
        { itemId: "minecraft:leather", displayName: "Leather", min: 2, max: 5, weight: 26 },
        { itemId: "minecraft:bone", displayName: "Bone", min: 3, max: 8, weight: 26 },
        { itemId: "minecraft:name_tag", displayName: "Name Tag", min: 1, max: 1, weight: 14 },
        { itemId: "minecraft:saddle", displayName: "Saddle", min: 1, max: 1, weight: 8 },
        { itemId: "minecraft:lead", displayName: "Lead", min: 1, max: 2, weight: 16 },
        { itemId: "minecraft:book", displayName: "Book", min: 2, max: 5, weight: 22 },
        { itemId: "minecraft:golden_apple", displayName: "Golden Apple", min: 1, max: 1, weight: 14 },
        { itemId: "minecraft:diamond", displayName: "Diamond", min: 1, max: 1, weight: 10 },
        { itemId: "minecraft:enchanted_golden_apple", displayName: "Enchanted Golden Apple", min: 1, max: 1, weight: 2 },
        { itemId: "minecraft:netherite_scrap", displayName: "Netherite Scrap", min: 1, max: 1, weight: 3 },
        { itemId: "minecraft:totem_of_undying", displayName: "Totem of Undying", min: 1, max: 1, weight: 2 },
        { itemId: "minecraft:nautilus_shell", displayName: "Nautilus Shell", min: 1, max: 1, weight: 6 },
        { itemId: "minecraft:echo_shard", displayName: "Echo Shard", min: 1, max: 2, weight: 6 },
        { itemId: "minecraft:spyglass", displayName: "Spyglass", min: 1, max: 1, weight: 10 },
        { itemId: "minecraft:compass", displayName: "Compass", min: 1, max: 1, weight: 14 },
        { itemId: "minecraft:clock", displayName: "Clock", min: 1, max: 1, weight: 14 },
        { itemId: "minecraft:fishing_rod", displayName: "Fishing Rod", min: 1, max: 1, weight: 14 },
        { itemId: "minecraft:firework_rocket", displayName: "Firework Rocket", min: 3, max: 8, weight: 22 },
        { itemId: "minecraft:torch", displayName: "Torch", min: 8, max: 24, weight: 34 },
        { itemId: "minecraft:obsidian", displayName: "Obsidian", min: 2, max: 5, weight: 16 },
        { itemId: "minecraft:golden_pickaxe", displayName: "Golden Pickaxe", min: 1, max: 1, weight: 8 },
        { itemId: "minecraft:iron_pickaxe", displayName: "Iron Pickaxe", min: 1, max: 1, weight: 8 },
        { itemId: "minecraft:shield", displayName: "Shield", min: 1, max: 1, weight: 8 },
        { itemId: "minecraft:wind_charge", displayName: "Wind Charge", min: 3, max: 8, weight: 12 },
        { itemId: "minecraft:glow_berries", displayName: "Glow Berries", min: 3, max: 8, weight: 28 },
        { itemId: "minecraft:honeycomb", displayName: "Honeycomb", min: 2, max: 5, weight: 24 },
        { itemId: "minecraft:phantom_membrane", displayName: "Phantom Membrane", min: 1, max: 3, weight: 10 },
        { itemId: "minecraft:ghast_tear", displayName: "Ghast Tear", min: 1, max: 1, weight: 8 },
        { itemId: "minecraft:prismarine_shard", displayName: "Prismarine Shard", min: 2, max: 6, weight: 16 },
        { itemId: "minecraft:ink_sac", displayName: "Ink Sac", min: 2, max: 6, weight: 22 },
        { itemId: "minecraft:music_disc_cat", displayName: "Music Disc (Cat)", min: 1, max: 1, weight: 3 },
    ],
    bonusEveryCorrect: 5,
    bonusRolls: 1,
    happyParticles: 24,
    smokeParticles: 16,
};
function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}
function rollReward() {
    const table = REWARD_CONFIG.table;
    let total = 0;
    for (const entry of table) {
        total += entry.weight;
    }
    let roll = Math.random() * total;
    for (const entry of table) {
        roll -= entry.weight;
        if (roll < 0) {
            return entry;
        }
    }
    return table[0];
}
function burst(entity, particleId, count, height) {
    try {
        const base = entity.location;
        for (let i = 0; i < count; i++) {
            const point = {
                x: base.x + (Math.random() - 0.5) * 1.8,
                y: base.y + height + Math.random() * 1.2,
                z: base.z + (Math.random() - 0.5) * 1.8,
            };
            entity.dimension.spawnParticle(particleId, point);
        }
    }
    catch {
        return;
    }
}
export function getScore(player) {
    const value = player.getDynamicProperty(PROP_SCORE);
    return typeof value === "number" ? value : 0;
}
export function rewardCorrect(player, bot) {
    const total = getScore(player) + 1;
    player.setDynamicProperty(PROP_SCORE, total);
    safeSound(player, SOUND_CORRECT);
    burst(player, PARTICLE_HAPPY, REWARD_CONFIG.happyParticles, 0.4);
    if (bot) {
        burst(bot, PARTICLE_HAPPY, REWARD_CONFIG.happyParticles, 0.6);
    }
    let rolls = 1;
    if (REWARD_CONFIG.bonusEveryCorrect > 0 && total % REWARD_CONFIG.bonusEveryCorrect === 0) {
        rolls += REWARD_CONFIG.bonusRolls;
    }
    const won = [];
    for (let i = 0; i < rolls; i++) {
        const reward = rollReward();
        const amount = randomInt(reward.min, reward.max);
        try {
            const at = { x: player.location.x, y: player.location.y + 1, z: player.location.z };
            player.dimension.spawnItem(new ItemStack(reward.itemId, amount), at);
            won.push(`${amount} ${reward.displayName}`);
        }
        catch {
            continue;
        }
    }
    const bonus = rolls > 1 ? " §6(Bonus round!)" : "";
    player.sendMessage(`§a§lCORRECT!§r §7Score: ${total}. You won: ${won.join(", ") || "nothing"}${bonus}`);
}
function safeSound(player, soundId) {
    try {
        player.playSound(soundId, { volume: 1, pitch: 1 });
    }
    catch {
        return;
    }
}
function pickConsequence() {
    return WRONG_CONSEQUENCES[Math.floor(Math.random() * WRONG_CONSEQUENCES.length)];
}
function applyConsequence(player, consequence) {
    for (const [effectId, seconds, amplifier] of consequence.effects) {
        try {
            player.addEffect(effectId, seconds * 20, { amplifier, showParticles: true });
        }
        catch {
            continue;
        }
    }
    if (consequence.sound) {
        safeSound(player, consequence.sound);
    }
    if (consequence.particle) {
        burst(player, consequence.particle, 12, 0.6);
    }
    if (consequence.spawns && consequence.spawns.length > 0) {
        spawnMobs(player, consequence.spawns);
    }
}
export function rewardWrong(player, bot, correctText, timedOut = false) {
    safeSound(player, SOUND_WRONG);
    burst(player, PARTICLE_SMOKE, REWARD_CONFIG.smokeParticles, 0.4);
    if (bot) {
        burst(bot, PARTICLE_SMOKE, REWARD_CONFIG.smokeParticles, 0.6);
    }
    const consequence = pickConsequence();
    applyConsequence(player, consequence);
    const headline = timedOut ? "§c§lTIME'S UP!§r" : "§c§lWRONG!§r";
    player.sendMessage(`${headline} §7The answer was: §f${correctText}§7.`);
    player.sendMessage(`§6Consequence: §e${consequence.title}§7 - ${consequence.text}`);
}
