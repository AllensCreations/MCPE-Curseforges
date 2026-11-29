import { system, world } from "@minecraft/server";
import { ActionFormData, FormCancelationReason } from "@minecraft/server-ui";
import { TRIVIA_QUESTIONS } from "./trivia_questions.js";
import { SOUND_ALERT, getScore, rewardCorrect, rewardWrong } from "./reward_handler.js";
export const BOT_TYPE_ID = "aln:trivia_bot";
export const DETECT_RADIUS = 5;
export const SCAN_INTERVAL_TICKS = 10;
export const HOLD_TICKS = 40;
export const HOLD_AMPLIFIER = 6;
export const COOLDOWN_ANSWERED_MS = 45000;
export const COOLDOWN_CLOSED_MS = 15000;
export const COOLDOWN_BUSY_MS = 3000;
export const PROP_NEXT_ASK = "aln_trivia:next_ask";
const openForms = new Set();
const lastQuestion = new Map();
let scannerHandle;
function getNextAsk(player) {
    const value = player.getDynamicProperty(PROP_NEXT_ASK);
    return typeof value === "number" ? value : 0;
}
function setCooldown(player, ms) {
    try {
        player.setDynamicProperty(PROP_NEXT_ASK, Date.now() + ms);
    }
    catch {
        return;
    }
}
function distanceSquared(a, b) {
    const dx = a.location.x - b.location.x;
    const dy = a.location.y - b.location.y;
    const dz = a.location.z - b.location.z;
    return dx * dx + dy * dy + dz * dz;
}
function findNearestBot(player) {
    try {
        const bots = player.dimension.getEntities({
            type: BOT_TYPE_ID,
            location: player.location,
            maxDistance: DETECT_RADIUS,
        });
        let nearest;
        let best = Infinity;
        for (const bot of bots) {
            const d = distanceSquared(player, bot);
            if (d < best) {
                best = d;
                nearest = bot;
            }
        }
        return nearest;
    }
    catch {
        return undefined;
    }
}
function holdBot(bot) {
    try {
        bot.addEffect("slowness", HOLD_TICKS, { amplifier: HOLD_AMPLIFIER, showParticles: false });
    }
    catch {
        return;
    }
}
function pickQuestion(playerId) {
    let index = Math.floor(Math.random() * TRIVIA_QUESTIONS.length);
    if (TRIVIA_QUESTIONS.length > 1 && index === lastQuestion.get(playerId)) {
        index = (index + 1) % TRIVIA_QUESTIONS.length;
    }
    lastQuestion.set(playerId, index);
    return { index, question: TRIVIA_QUESTIONS[index] };
}
function shuffledOrder(length) {
    const order = [];
    for (let i = 0; i < length; i++) {
        order.push(i);
    }
    for (let i = length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const swap = order[i];
        order[i] = order[j];
        order[j] = swap;
    }
    return order;
}
async function openTrivia(player, bot) {
    const id = player.id;
    openForms.add(id);
    try {
        try {
            player.playSound(SOUND_ALERT, { volume: 1, pitch: 1 });
        }
        catch {
            setCooldown(player, COOLDOWN_CLOSED_MS);
        }
        const { question } = pickQuestion(id);
        const order = shuffledOrder(question.options.length);
        const form = new ActionFormData()
            .title("§bALN:TriviaBot")
            .body(`§e[${question.category}]§r\n${question.question}\n\n§7Correct answers so far: ${getScore(player)}`);
        for (const optionIndex of order) {
            form.button(question.options[optionIndex]);
        }
        const response = await form.show(player);
        if (response.canceled || response.selection === undefined) {
            const busy = response.cancelationReason === FormCancelationReason.UserBusy;
            setCooldown(player, busy ? COOLDOWN_BUSY_MS : COOLDOWN_CLOSED_MS);
            return;
        }
        const chosen = order[response.selection];
        setCooldown(player, COOLDOWN_ANSWERED_MS);
        if (chosen === question.answer) {
            rewardCorrect(player, bot);
        }
        else {
            rewardWrong(player, bot, question.options[question.answer]);
        }
    }
    catch {
        setCooldown(player, COOLDOWN_CLOSED_MS);
    }
    finally {
        openForms.delete(id);
    }
}
export function requestTrivia(player, bot, forced) {
    if (openForms.has(player.id)) {
        return;
    }
    const wait = getNextAsk(player) - Date.now();
    if (wait > 0) {
        if (forced) {
            player.sendMessage(`§7The host is catching their breath. Come back in ${Math.ceil(wait / 1000)} seconds.`);
        }
        return;
    }
    holdBot(bot);
    openTrivia(player, bot).catch(() => {
        openForms.delete(player.id);
    });
}
function scan() {
    const players = world.getAllPlayers();
    for (const player of players) {
        const bot = findNearestBot(player);
        if (!bot) {
            continue;
        }
        holdBot(bot);
        requestTrivia(player, bot, false);
    }
}
export function startProximityScanner() {
    if (scannerHandle !== undefined) {
        return;
    }
    scannerHandle = system.runInterval(scan, SCAN_INTERVAL_TICKS);
}
export function forgetPlayer(playerId) {
    openForms.delete(playerId);
    lastQuestion.delete(playerId);
}
