# Changelog — ALN:MobCapturePods

## [9.0.0] - 2026-12-04

### Fixed
- **True In-Pod Containment During Shakes**: Mobs are now removed from the world as soon as they enter the pod (instead of turning invisible), preventing them from attacking, shooting, or exploding while the pod shakes; if the mob breaks free, it respawns with its saved health and custom name intact.

<details>
<summary><b>8.0.x</b> (1 release)</summary>

### [8.0.0] - 2026-12-04

#### Improved & Balanced
- **Choreographed Open-and-Grow Release**: Throwing a Filled Capture Pod now raises the 3D pod into the air after impact, opens its top shell, and then spawns the stored mob growing from small to full size before dropping the 3D empty pod on the floor.

</details>

<details>
<summary><b>7.0.x</b> (1 release)</summary>

### [7.0.0] - 2026-12-04

#### Added
- **3D Dropped Pods on the Floor**: Dropped empty and filled Capture Pods now render on the floor as gently bobbing 8x8 3D spheres that you pick up by walking near or interacting with them.
- **7-10 Second Pokémon-Style Shake Sequence**: Capture shaking now spans 7-10 seconds across 3-5 dramatic rocking shakes with sound/particle pulses and action-bar status cues (`Shake 1...`, `Gotcha!`, or `broke free!`).
- **Critical Capture**: Weakening a mob below 25% health grants a 15% chance for a fast 2-shake Critical Capture.

#### Improved & Balanced
- **Rebalanced Capture Rates**: Tuned base full-health rates to 30% for Normal Capture Pods (up to 65% when weakened), 60% for Strong Capture Pods (75% on Normal-tier mobs, up to 90% when weakened), and 85% for End Capture Pods (95% on lower tiers, up to 99% when weakened).

</details>

<details>
<summary><b>6.0.x</b> (1 release)</summary>

### [6.0.0] - 2026-12-03

#### Added
- **Floor Drop & 3-5 Shake Capture Roll**: After pulling and shrinking the mob into the open pod, the pod now drops to the ground and shakes 3 to 5 times to roll capture success (with higher chances for stronger pods and damaged mobs). On success, the Filled Capture Pod drops on the floor to pick up; if the mob breaks free, it pops back out and drops the empty pod.
- **Small-to-Big Release Growth**: Releasing a mob from a thrown Filled Capture Pod now plays a growth animation from small to full size alongside the open-pod burst, and drops the empty pod on the floor instead of auto-inserting into your inventory.

</details>

<details>
<summary><b>5.0.x</b> (1 release)</summary>

### [5.0.0] - 2026-12-03

#### Improved & Balanced
- **2D Held Pod Icons**: Reverted held pods in hand to their 32x32 2D icons to avoid foot-offset attachable rendering, while keeping the 8x8 3D sphere model for thrown projectiles, open-pod capture animations, and throwable Filled Capture Pods.

</details>

<details>
<summary><b>4.0.x</b> (1 release)</summary>

### [4.0.0] - 2026-12-03

#### Added
- **Throwable Filled Capture Pod**: Filled Capture Pods can now be thrown like a Capture Pod; on impact with a block or entity, the pod bursts open, releases the stored mob with its saved health and name, and returns an empty pod of the matching tier.
- **Mob Shrinking & Capture Shake**: Target mobs now visually shrink while being pulled into the hovering open pod, followed by a brief hover-and-shake confirmation before awarding the Filled Capture Pod.

#### Fixed
- **Held 3D Pod Hand Attachment**: Bound the held 3D sphere model to the player's hand bone with palm-sized first-person and third-person wield positioning so it renders in your hand instead of at your feet.

</details>

<details>
<summary><b>3.0.x</b> (1 release)</summary>

### [3.0.0] - 2026-12-03

#### Fixed
- **Projectile Hit Capture**: Fixed projectile impact handling when pods are removed on impact so mob captures and missed-pod returns trigger reliably.
- **Held Item Render Controller**: Switched pod attachables to the custom pod render controller, resolving missing enchanted texture/material Molang errors.

</details>

<details>
<summary><b>2.0.x</b> (1 release)</summary>

### [2.0.0] - 2026-12-03

#### Added
- **3D 8x8 Tech-Sphere Model**: Added an 8x8x8 stepped 3D sphere model and held-item attachables for all three empty pod tiers and the Filled Capture Pod while keeping 32x32 inventory icons.
- **Custom Thrown Projectile Entities**: Replaced the placeholder snowball projectile with custom 3D spinning pod projectiles so thrown pods render with their own tier colors and textures.
- **Open-Pod Capture Sequence**: Added a timed capture sequence where the 3D pod opens above the target mob, pulls the mob upward into a converging particle beam, and snaps shut before awarding the Filled Capture Pod.

#### Fixed
- **Projectile Capture Detection**: Fixed an issue where throwing a Capture Pod failed to trigger mob capture.

</details>

<details>
<summary><b>1.0.x</b> (1 release)</summary>

### [1.0.0] - 2026-12-03

#### Added
- **Three Capture Pod Tiers**: Added craftable Normal, Strong, and End Capture Pods with unlocked Crafting Table recipes and 32x32 metallic tech-sphere textures.
- **Swirling Capture Sequence**: Throwing a pod at a compatible mob triggers swirling capture particles, plays a custom capture sound, and stores the mob's type, health, and custom name inside a Filled Capture Pod.
- **Crosshair Mob Release**: Using a Filled Capture Pod releases the stored mob at your crosshair and returns an empty pod of the matching tier.
- **Custom Pod Audio**: Added custom throw, capture, and release sound effects for all pod interactions.

</details>
