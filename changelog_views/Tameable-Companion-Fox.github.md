# Changelog — Tameable Companion Fox

## [v5] - 2026-12-06 - Button Names Fix

### Fixed
- **Button Names**: The Give Tool, Take Tool, Pet and Play buttons showed raw text like "action.interact.fox_pet". The Behavior Pack now requires its Resource Pack, so the button names always load.

<details>
<summary><b>4.0.x</b> (1 release)</summary>

### [v4] - 2026-12-04 - Fox Care and Balance

#### Added
- **More Toys**: Feathers and string now work for playing with your fox, as well as sticks.

#### Improved & Balanced
- **Axe Damage**: A fox holding an axe now deals 6 to 10 damage, down from 7 to 11, so axes no longer outclass swords.
- **Pet and Take Tool**: Petting now works only on a fox with no tool, and sneaking with an empty hand on an armed fox always takes its tool back.
- **Pack Description**: The Behavior Pack description now mentions petting and play.

</details>

<details>
<summary><b>3.0.x</b> (1 release)</summary>

### [v3] - 2026-12-04 - Pet and Play

#### Added
- **Petting**: Sneak and interact with your own unarmed fox using an empty hand to pet it. Hearts appear and the fox makes a happy sound.
- **Playtime**: Interact with your own fox while holding a stick to play. The fox hops, hearts appear, and it runs faster for 6 seconds. The stick is not used up.
- **Prompts**: The new actions show Pet and Play prompts on touch controls.

</details>

<details>
<summary><b>2.0.x</b> (1 release)</summary>

### [v2] - 2026-11-16

#### Improved & Balanced
- **Material Damage**: A fox's damage now depends on the tool it holds. Wooden and golden tools hit the softest, then stone, iron, diamond, and netherite.
- **Effect Cooldowns**: Pickaxe slowness and hoe poison can only trigger once every 8 seconds.
- **Swap Protection**: Swapping tools starts the effect cooldown, so it cannot be reset by switching.
- **Attack Pace**: Axe attacks land every 1.5 seconds and hoe attacks every 1.2 seconds.
- **Warden Safety**: Tamed foxes no longer pick fights with wardens.
- **Tool Prompt**: The prompt for handing over a tool now reads Give Tool.
- **Owner Only Arming**: Only a fox's owner can hand it a weapon.
- **Translated Prompts**: The weapon prompts now use language files so they can be translated.

#### Fixed
- **Shovel Reach**: A shovel now lets the fox attack from farther away than a bare fox, as described.

#### Added
- **Tool Arming**: Pickaxes, shovels, and hoes can now be handed to a tamed fox along with swords and axes.
- **Pickaxe Style**: A pickaxe fox deals 5 damage and slows what it hits for 3 seconds.
- **Shovel Style**: A shovel fox deals 5 damage and attacks from farther away.
- **Hoe Style**: A hoe fox deals 4 damage and poisons what it hits for 4 seconds.
- **Weapon Styles**: A fox holding a sword chases targets faster, and a fox holding an axe leaps higher.
- **Take Weapon Back**: Sneak and interact with an empty hand to take the weapon from your fox.
- **Hostile Mob Defense**: Tamed foxes attack hostile mobs they can see within 16 blocks, except creepers.

</details>

<details>
<summary><b>1.8.x</b> (4 releases)</summary>

### [1.8.2] - 2026-11-16 - Give Weapon Prompt

#### Fixed
- **Give Weapon Prompt**: The prompt for handing a tamed fox a sword or axe now reads Give Weapon instead of showing a raw text key.

### [1.8.2] - 2026-11-15

#### Fixed
- **Give Weapon Prompt**: The prompt for handing a tamed fox a sword or axe now reads Give Weapon instead of showing a raw text key.

### [1.8.1] - 2026-11-15 - Fox Arming and Healing

#### Added
- **Weapon Arming**: Hand a tamed fox a sword or axe to raise its attack to 6 or 8 damage.
- **Healing Support**: Feeding a hurt tamed fox sweet berries or glow berries restores 4 health.

#### Improved & Balanced
- **Berry Taming Chance**: Each berry has a 75% chance of taming a wild fox.
- **Snowy Foxes**: Foxes that spawn on snow are arctic foxes again.
- **Leads and Name Tags**: Foxes can be leashed and named again.

#### Fixed
- **Fox Pack Folder**: The fox now sits in the same Behavior Pack folder as the pack manifest so it is included in the package.
- **Fox Settings**: Corrected misspelled and unsupported fox settings for leaping, equipment drops, name tags, taming chance, and sitting.

### [1.8.0] - 2026-10-29

#### Improved & Balanced
- **Changelog started**: Version history is recorded from this release onward.

</details>
