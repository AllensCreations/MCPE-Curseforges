# ALN:TriviaBot scripts

Reviewer notes for the TypeScript sources in `behavior_pack/scripts/`. The build compiles every `.ts` file to a comment-free `.js` file next to it.

## Files

- `main.ts`: entry point. Starts the proximity scanner when the world loads, forgets a player's in-memory state when they leave, and opens a question when a player interacts with the bot directly. Depends on `lib/bot_manager.ts`.
- `lib/bot_manager.ts`: finds the nearest bot within 5 blocks of each player every 10 ticks, holds the bot in place with a Slowness effect, enforces per-player cooldowns stored in a dynamic property, and shows the multiple-choice form. Exports `startProximityScanner`, `requestTrivia`, `forgetPlayer` and its timing constants. Depends on `lib/trivia_questions.ts` and `lib/reward_handler.ts`.
- `lib/trivia_questions.ts`: the question pool (34 questions, 4 options each, with the correct option index). Option order is shuffled each time a question is shown.
- `lib/reward_handler.ts`: plays the victory or buzzer sound, spawns happy or smoke particles, drops a weighted random reward on a correct answer (plus one bonus roll on every fifth correct answer) and applies a short Slowness penalty on a wrong answer. All rewards and timings are in `REWARD_CONFIG`.

## Ids used

- Entity: `aln:trivia_bot`
- Sound events: `aln.triviabot.bot.alert`, `aln.triviabot.guess.correct`, `aln.triviabot.guess.wrong`
- Dynamic properties on players: `aln_trivia:next_ask` (cooldown end, milliseconds) and `aln_trivia:correct_total` (correct answers)
- Particles: `minecraft:villager_happy`, `minecraft:basic_smoke_particle`

## Known limits

- The two script module versions in the Behavior Pack manifest are marked unverified placeholders and must be replaced with the current stable versions before release.
- Every API member and JSON component used here was written without a documentation lookup and is not verified. The TypeScript compile check ran against local type stubs, not the official type packages.
- The bot is held in place with Slowness, so a player standing nearby keeps it still until they leave.
