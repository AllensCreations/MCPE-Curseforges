# Changelog — ALN:TriviaBot

## [v6] - 2026-11-30 - Entrance Fanfare

### Added
- **Entrance Fanfare**: A new game-show entrance sound plays for every player within 40 blocks when a bot arrives, with a rising drum roll, a brass hit, a cymbal crash and sparkling bells.

### Improved & Balanced
- **Single Arrival Sound**: Sky visits no longer play the short alert chime on arrival. The chime still plays when a bot opens a question.

<details>
<summary><b>5.0.x</b> (1 release)</summary>

### [v5] - 2026-11-30 - Mob Surprises

#### Added
- **37 Mob Consequences**: A wrong answer can now spawn surprise mobs around you: raining creepers, a zombie jockey, a spider jockey, zombies, skeletons, spiders, silverfish, endermites, phantoms, slimes, bats and a crowd of friendly animals such as chickens, cows, pigs, sheep, frogs, cats and pandas.
- **Temporary Mobs**: Every spawned mob is tagged, limited to 10 per event and removed after a short time without drops. Raining creepers vanish before they can explode. Leftover mobs are cleaned up when the world loads or a player first spawns.

#### Improved & Balanced
- **93 Consequences In Total**: The 56 potion-effect consequences stay and share the same random pool with the new mob ones.

</details>

<details>
<summary><b>4.0.x</b> (1 release)</summary>

### [v4] - 2026-11-30 - More Rewards and Consequences

#### Added
- **59 Rewards**: Correct answers now draw from 59 weighted rewards, including food, ores, tools, Ender Pearls, Totems of Undying and a rare Music Disc.
- **56 Consequences**: A wrong answer or timeout now gives one of 56 random, harmless consequences, each with its own name, chat line, effects, sound and particles.

#### Fixed
- **Reward Skipped On Sound Error**: A failed sound no longer cancels the reward or the consequence.

</details>

<details>
<summary><b>3.0.x</b> (1 release)</summary>

### [v3] - 2026-11-30 - Unkillable Host and Hermitcraft Inspiration

#### Added
- **Hermitcraft Inspiration**: The description now says the bot is inspired by the Hermitcraft Trivia Bot.
- **Hermitcraft Disclaimer**: Added a disclaimer that this add-on is inspired by the YouTubers called HermitCraft and is not affiliated with or endorsed by them.
- **About Hooks**: Added the hook questions "How well do you know Hermitcraft? How well do you know Minecraft?" to the About section.

#### Improved & Balanced
- **Cannot Be Killed**: The bot is now fire immune, never drowns or suffocates and has a very large health pool on top of ignoring all damage. If it ever falls out of the world it is lifted back up.

</details>

<details>
<summary><b>2.0.x</b> (1 release)</summary>

### [2.0.0] - 2026-11-30 - Follow and Sky Visits

#### Added
- **Following Bot**: The bot sometimes floats along behind a nearby player.
- **Sky Visits**: Now and then the bot hovers down from the sky beside you with a quiz.
- **Reward and Wrong Animations**: The bot cheers with bouncing rings and raised arms on a correct answer and shakes its head sadly on a wrong one.
- **Hover Away**: After every quiz the bot spins upward and vanishes.

#### Improved & Balanced
- **30 Second Timer**: You have 30 seconds to answer and the time left shows above your hotbar. Closing the question does not stop the clock, and a timeout counts as a wrong answer.
- **Reopen Question**: Interact with the bot to bring the question back.

</details>

<details>
<summary><b>1.0.x</b> (1 release)</summary>

### [1.0.0] - 2026-11-29 - First Release

#### Added
- **ALN:TriviaBot**: A floating game-show robot with a slate-blue monitor head, a red suit with a tie, a microphone and glowing cyan hover rings.
- **Trivia Prompts**: Walk within 5 blocks of the bot, or interact with it, to answer one of 34 multiple-choice Minecraft questions.
- **Rewards and Penalties**: Correct answers drop an Emerald, Bottle o' Enchanting, Golden Apple or Diamond, and wrong answers give 6 seconds of Slowness.
- **Custom Sounds**: A game-show alert chime, a victory fanfare and a buzzer.

</details>
