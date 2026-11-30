import { system, world } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { TRIVIA_QUESTIONS } from "./trivia_questions.js";
import { BOT_TYPE_ID, POSE, engage, getBotState, registerBot, returnToWander, setPose, startLeaving, tickBots } from "./bot_state.js";
import { SOUND_ALERT, getScore, rewardCorrect, rewardWrong } from "./reward_handler.js";
export const DETECT_RADIUS = 5;
export const REGISTER_RADIUS = 48;
export const SCAN_INTERVAL_TICKS = 10;
export const SESSION_INTERVAL_TICKS = 20;
export const BOT_INTERVAL_TICKS = 2;
export const ANSWER_TIME_MS = 30000;
export const COOLDOWN_AFTER_SESSION_MS = 45000;
export const BUSY_RETRY_TICKS = 40;
export const CELEBRATE_TICKS = 56;
export const VANISH_AFTER = { correct: true, wrong: true, timeout: true };
export const PROP_NEXT_ASK = "aln_trivia:next_ask";
const sessions = new Map();
const botBusy = new Set();
const lastQuestion = new Map();
let started = false;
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
function pickQuestion(playerId) {
    let index = Math.floor(Math.random() * TRIVIA_QUESTIONS.length);
    if (TRIVIA_QUESTIONS.length > 1 && index === lastQuestion.get(playerId)) {
        index = (index + 1) % TRIVIA_QUESTIONS.length;
    }
    lastQuestion.set(playerId, index);
    return TRIVIA_QUESTIONS[index];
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
function releaseSession(session) {
    if (sessions.get(session.player.id) === session) {
        sessions.delete(session.player.id);
    }
    botBusy.delete(session.bot.id);
}
function finishBot(bot, outcome) {
    const state = getBotState(bot);
    if (!state) {
        return;
    }
    if (VANISH_AFTER[outcome]) {
        startLeaving(state);
        return;
    }
    setPose(bot, POSE.idle);
    returnToWander(state);
}
function conclude(session, outcome) {
    if (session.resolved) {
        return;
    }
    session.resolved = true;
    releaseSession(session);
    setCooldown(session.player, COOLDOWN_AFTER_SESSION_MS);
    const { player, bot, question } = session;
    if (outcome === "correct") {
        setPose(bot, POSE.reward);
        rewardCorrect(player, bot);
    }
    else {
        setPose(bot, POSE.wrong);
        rewardWrong(player, bot, question.options[question.answer], outcome === "timeout");
    }
    const state = getBotState(bot);
    if (state) {
        engage(state, "celebrate", player, CELEBRATE_TICKS * 50 + 2000);
    }
    system.runTimeout(() => finishBot(bot, outcome), CELEBRATE_TICKS);
}
function abandon(session) {
    if (session.resolved) {
        return;
    }
    session.resolved = true;
    releaseSession(session);
    const state = getBotState(session.bot);
    if (state) {
        startLeaving(state);
    }
}
function onResponse(session, response) {
    session.formOpen = false;
    if (session.resolved) {
        return;
    }
    if (Date.now() >= session.deadline) {
        conclude(session, "timeout");
        return;
    }
    if (response.canceled || response.selection === undefined) {
        if (String(response.cancelationReason) === "UserBusy") {
            system.runTimeout(() => showForm(session), BUSY_RETRY_TICKS);
        }
        else {
            session.player.sendMessage("§7You closed the question. The clock keeps running: interact with the bot to answer!");
        }
        return;
    }
    const chosen = session.order[response.selection];
    conclude(session, chosen === session.question.answer ? "correct" : "wrong");
}
function showForm(session) {
    if (session.resolved || session.formOpen) {
        return;
    }
    session.formOpen = true;
    const secondsLeft = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
    const form = new ActionFormData()
        .title("§bALN:TriviaBot")
        .body(`§e[${session.question.category}]§r\n${session.question.question}\n\n§7Time left: ${secondsLeft}s | Correct answers so far: ${getScore(session.player)}`);
    for (const optionIndex of session.order) {
        form.button(session.question.options[optionIndex]);
    }
    form
        .show(session.player)
        .then((response) => onResponse(session, response))
        .catch(() => {
        session.formOpen = false;
    });
}
function startSession(player, bot, forced) {
    if (sessions.has(player.id) || botBusy.has(bot.id)) {
        return false;
    }
    const state = registerBot(bot);
    if (state.mode !== "wander" && state.mode !== "follow") {
        return false;
    }
    const wait = getNextAsk(player) - Date.now();
    if (wait > 0) {
        if (forced) {
            player.sendMessage(`§7The host is catching their breath. Come back in ${Math.ceil(wait / 1000)} seconds.`);
        }
        return false;
    }
    const question = pickQuestion(player.id);
    const session = {
        player,
        bot,
        question,
        order: shuffledOrder(question.options.length),
        deadline: Date.now() + ANSWER_TIME_MS,
        formOpen: false,
        resolved: false,
    };
    sessions.set(player.id, session);
    botBusy.add(bot.id);
    engage(state, "quiz", player, ANSWER_TIME_MS + 5000);
    setPose(bot, POSE.talk);
    try {
        player.playSound(SOUND_ALERT, { volume: 1, pitch: 1 });
    }
    catch {
        session.formOpen = false;
    }
    player.sendMessage(`§b§lALN:TriviaBot§r §7You have ${ANSWER_TIME_MS / 1000} seconds to answer. Closing the question does not stop the clock.`);
    showForm(session);
    return true;
}
export function requestInteract(player, bot) {
    const session = sessions.get(player.id);
    if (session) {
        if (session.bot.id === bot.id) {
            showForm(session);
        }
        return;
    }
    startSession(player, bot, true);
}
function tickSessions() {
    const now = Date.now();
    for (const session of Array.from(sessions.values())) {
        if (session.resolved) {
            continue;
        }
        try {
            const here = session.player.location;
            const there = session.bot.location;
            if (!here || !there || session.player.dimension.id !== session.bot.dimension.id) {
                abandon(session);
                continue;
            }
        }
        catch {
            abandon(session);
            continue;
        }
        const left = session.deadline - now;
        if (left <= 0) {
            conclude(session, "timeout");
            continue;
        }
        const hint = session.formOpen ? "" : " §7| interact with the bot to answer";
        try {
            session.player.onScreenDisplay.setActionBar(`§6Trivia time left: §f${Math.ceil(left / 1000)}s${hint}`);
        }
        catch {
            continue;
        }
    }
}
function scan() {
    for (const player of world.getAllPlayers()) {
        let bots;
        try {
            bots = player.dimension.getEntities({
                type: BOT_TYPE_ID,
                location: player.location,
                maxDistance: REGISTER_RADIUS,
            });
        }
        catch {
            continue;
        }
        let nearest;
        let best = DETECT_RADIUS * DETECT_RADIUS;
        for (const bot of bots) {
            const state = registerBot(bot);
            if (botBusy.has(bot.id) || (state.mode !== "wander" && state.mode !== "follow")) {
                continue;
            }
            const d = distanceSquared(player, bot);
            if (d <= best) {
                best = d;
                nearest = bot;
            }
        }
        if (nearest && !sessions.has(player.id)) {
            startSession(player, nearest, false);
        }
    }
}
export function startBotSystem() {
    if (started) {
        return;
    }
    started = true;
    system.runInterval(scan, SCAN_INTERVAL_TICKS);
    system.runInterval(tickSessions, SESSION_INTERVAL_TICKS);
    system.runInterval(tickBots, BOT_INTERVAL_TICKS);
}
export function forgetPlayer(playerId) {
    const session = sessions.get(playerId);
    if (session) {
        abandon(session);
    }
    lastQuestion.delete(playerId);
}
