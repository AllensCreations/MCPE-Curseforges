# ALN:TriviaBot scripts

Reviewer notes for the TypeScript sources in `behavior_pack/scripts/`. The build compiles every `.ts` file to a comment-free `.js` file next to it.

## Files

- `../../sound_sources/make_sounds.py` (project root `sound_sources/`): synthesizes the entrance fanfare `entrance.ogg` (drum roll, brass hit, cymbal, bells) into `resource_pack/sounds/aln/triviabot/`. It needs ffmpeg and only writes that one file.
- `main.ts`: entry point. When the world loads it starts the bot system and the event spawner, forgets a player's in-memory state when they leave, and reopens or starts a question when a player interacts with the bot, and plays the entrance fanfare to players within 40 blocks whenever a bot is newly spawned (sky visit or spawn egg). Depends on `lib/bot_manager.ts`, `lib/bot_state.ts` and `lib/event_spawner.ts`.
- `lib/bot_state.ts`: per-bot state machine and movement. Modes are `wander`, `follow`, `descend`, `quiz`, `celebrate` and `leave`. Scripted movement is a small teleport step every 2 ticks with a block-clearance check, the native hover AI is held with Slowness during scripted modes, and `leave` rises, puffs particles and removes the bot. Sets the entity property `aln:pose` (0 idle, 1 talk, 2 reward, 3 wrong, 4 leave) that the client animations read. All timings are in `MOVE_CONFIG`.
- `lib/bot_manager.ts`: every 10 ticks it registers bots within 48 blocks of each player and opens a question for the nearest available bot within 5 blocks. Each player has one session with a 30 second deadline (`ANSWER_TIME_MS`) that keeps running when the form is closed, an action bar countdown every second, a reopen on interact, and a 45 second cooldown after a session. `VANISH_AFTER` decides per outcome whether the bot hovers away.
- `lib/event_spawner.ts`: every 10 seconds it may spawn a bot 10 blocks above a player when the column above is clear, then the bot hovers down next to them. Timing, chance and height are in `EVENT_CONFIG`. The next-event time is stored per player in a dynamic property.
- `lib/trivia_questions.ts`: the question pool (34 questions, 4 options each, with the correct option index). Option order is shuffled each time a question is shown.
- `lib/consequences.ts`: the list of 93 wrong-answer consequences (56 potion-effect ones and 37 mob spawns). Each one has a title, a chat line, up to three potion effects as `[effect id, seconds, amplifier]`, an optional sound and particle, and an optional list of mob spawns.
- `lib/mob_events.ts`: spawns the mobs of a consequence around the player (at most 10 per event), tags every one with `aln_trivia_temp`, removes it with a small puff after its lifetime, builds jockeys by seating a rider on a chicken or spider, and purges leftover tagged mobs when the world loads or a player first spawns. Counts, radius, height and lifetimes are set per consequence in `consequences.ts`; limits are in `MOB_CONFIG`.
- `lib/reward_handler.ts`: plays the victory or buzzer sound, spawns happy or smoke particles, drops a weighted random reward on a correct answer (plus one bonus roll on every fifth correct answer) and picks a random consequence on a wrong answer or a timeout. The reward table (59 items with weights) and timings are in `REWARD_CONFIG`.

## Ids used

- Entity: `aln:trivia_bot` with the integer property `aln:pose`
- Sound events: `aln.triviabot.bot.alert`, `aln.triviabot.bot.entrance`, `aln.triviabot.guess.correct`, `aln.triviabot.guess.wrong`
- Dynamic properties on players: `aln_trivia:next_ask` (cooldown end, milliseconds), `aln_trivia:next_event` (next sky visit, milliseconds) and `aln_trivia:correct_total` (correct answers)
- Particles: `minecraft:villager_happy`, `minecraft:basic_smoke_particle`

## Known limits

- Every API member and JSON component used here was written without a documentation lookup and is not verified. The first compile against the official type packages is the real check.
- Scripted movement uses teleport steps, so a bot can look slightly steppy and only moves through air or water blocks.
- A bot that is spawned by hand also hovers away after its first question. Set the flags in `VANISH_AFTER` to change that.
