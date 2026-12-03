# Changelog — ALN:MobCapturePods

## [3.0.0] - 2026-12-03

### Fixed
- **Projectile Hit Capture**: Fixed projectile impact handling when pods are removed on impact so mob captures and missed-pod returns trigger reliably.
- **Held Item Render Controller**: Switched pod attachables to the custom pod render controller, resolving missing enchanted texture/material Molang errors.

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
