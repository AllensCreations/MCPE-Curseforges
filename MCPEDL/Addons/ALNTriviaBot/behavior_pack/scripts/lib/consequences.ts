import { SpawnSpec } from "./mob_events.js";

export type EffectSpec = [string, number, number];

export interface Consequence {
  title: string;
  text: string;
  effects: EffectSpec[];
  sound: string | undefined;
  particle: string | undefined;
  spawns?: SpawnSpec[];
}

function mobs(type: string, count: number, radius: number, height: number, lifetimeTicks: number, event?: string): SpawnSpec {
  return { type, count, radius, height, lifetimeTicks, event, special: undefined };
}

function jockey(special: "jockey" | "spider_jockey", count: number, lifetimeTicks: number): SpawnSpec {
  return { type: "", count, radius: 6, height: 0, lifetimeTicks, event: undefined, special };
}

export const WRONG_CONSEQUENCES: Consequence[] = [
  { title: "Sluggish", text: "You feel sluggish.", effects: [["slowness", 6, 1]], sound: undefined, particle: undefined },
  { title: "Heavy Boots", text: "Your boots turned to lead.", effects: [["slowness", 8, 2]], sound: "random.anvil_land", particle: undefined },
  { title: "Frozen Feet", text: "Your feet are stuck in jelly.", effects: [["slowness", 5, 3]], sound: undefined, particle: undefined },
  { title: "Weak Arms", text: "Your arms feel like noodles.", effects: [["weakness", 10, 0]], sound: undefined, particle: undefined },
  { title: "Noodle Arms", text: "Spaghetti arms! You can barely lift a thing.", effects: [["weakness", 6, 1]], sound: undefined, particle: undefined },
  { title: "Sleepy Pickaxe", text: "Your tools got sleepy.", effects: [["mining_fatigue", 10, 0]], sound: undefined, particle: undefined },
  { title: "Butterfingers", text: "You can barely swing.", effects: [["mining_fatigue", 8, 1]], sound: undefined, particle: undefined },
  { title: "Dizzy", text: "The room is spinning.", effects: [["nausea", 7, 0]], sound: undefined, particle: undefined },
  { title: "Spin Cycle", text: "You are stuck in the washing machine.", effects: [["nausea", 9, 0], ["slowness", 5, 0]], sound: "random.splash", particle: undefined },
  { title: "Lights Out", text: "The studio lights went out.", effects: [["blindness", 4, 0]], sound: undefined, particle: undefined },
  { title: "Darkness Falls", text: "The stage goes dark.", effects: [["darkness", 8, 0]], sound: "ambient.cave", particle: undefined },
  { title: "Stage Fright", text: "Your knees will not stop shaking.", effects: [["darkness", 6, 0], ["slowness", 6, 1]], sound: undefined, particle: undefined },
  { title: "Rumbly Tummy", text: "Your tummy rumbles loudly.", effects: [["hunger", 10, 0]], sound: "mob.pig.say", particle: undefined },
  { title: "Starving Artist", text: "You are suddenly very hungry.", effects: [["hunger", 8, 2]], sound: undefined, particle: undefined },
  { title: "Spotlight", text: "Everyone can see you now.", effects: [["glowing", 15, 0]], sound: undefined, particle: undefined },
  { title: "Shame Spotlight", text: "The spotlight follows you everywhere.", effects: [["glowing", 20, 0], ["slowness", 5, 0]], sound: undefined, particle: undefined },
  { title: "Mini Lift-off", text: "Up you go, gently.", effects: [["levitation", 2, 0], ["slow_falling", 10, 0]], sound: undefined, particle: undefined },
  { title: "Balloon Head", text: "You float like a balloon.", effects: [["levitation", 1, 2], ["slow_falling", 10, 0], ["nausea", 4, 0]], sound: undefined, particle: undefined },
  { title: "Sour Berries", text: "That answer left a sour taste.", effects: [["poison", 2, 0]], sound: undefined, particle: undefined },
  { title: "Vanishing Act", text: "You turned invisible, perfect for hiding the shame.", effects: [["invisibility", 10, 0]], sound: undefined, particle: undefined },
  { title: "Zoomies", text: "Too fast to think straight.", effects: [["speed", 6, 2], ["nausea", 4, 0]], sound: undefined, particle: undefined },
  { title: "Trivia Hangover", text: "Too much thinking, not enough snacks.", effects: [["hunger", 8, 0], ["weakness", 8, 0], ["slowness", 6, 0]], sound: undefined, particle: undefined },
  { title: "Brain Fog", text: "Everything gets hazy.", effects: [["darkness", 5, 0], ["nausea", 5, 0]], sound: undefined, particle: undefined },
  { title: "Sad Trombone", text: "Womp womp.", effects: [["slowness", 3, 0]], sound: "mob.villager.no", particle: undefined },
  { title: "Cat Hiss", text: "The bot's cat impression is scarily good.", effects: [["weakness", 5, 0]], sound: "mob.cat.hiss", particle: undefined },
  { title: "Zombie Groan", text: "You feel a bit undead.", effects: [["slowness", 5, 1], ["hunger", 5, 0]], sound: "mob.zombie.say", particle: undefined },
  { title: "Chicken Out", text: "Bawk bawk! You lost your nerve.", effects: [["weakness", 6, 0]], sound: "mob.chicken.say", particle: undefined },
  { title: "Creeper Scare", text: "Ssssss...", effects: [["blindness", 2, 0], ["slowness", 4, 0]], sound: "mob.creeper.say", particle: "minecraft:large_explosion" },
  { title: "Anvil Drop", text: "An imaginary anvil lands near you.", effects: [["slowness", 4, 2]], sound: "random.anvil_land", particle: undefined },
  { title: "Witch Cackle", text: "The bot cackles. Your head swims.", effects: [["nausea", 6, 0]], sound: "mob.witch.ambient", particle: undefined },
  { title: "Angry Villager", text: "Hrmmmm! Even the villagers are disappointed.", effects: [["mining_fatigue", 6, 0]], sound: "mob.villager.no", particle: "minecraft:villager_angry" },
  { title: "Wolf Growl", text: "Grrr. You feel a bit weak.", effects: [["weakness", 6, 1]], sound: "mob.wolf.growl", particle: undefined },
  { title: "Pig Snort", text: "Oink. Your stomach agrees.", effects: [["hunger", 6, 1]], sound: "mob.pig.say", particle: undefined },
  { title: "Cave Noise", text: "Something spooky just echoed.", effects: [["darkness", 6, 0]], sound: "ambient.cave", particle: undefined },
  { title: "Hot Seat", text: "It suddenly got toasty.", effects: [["slowness", 4, 1]], sound: undefined, particle: "minecraft:lava_particle" },
  { title: "Soaked", text: "Splash! You feel soggy.", effects: [["slowness", 4, 0]], sound: "random.splash", particle: "minecraft:water_splash_particle" },
  { title: "Smoke Signal", text: "Everyone knows you got it wrong.", effects: [["glowing", 10, 0]], sound: undefined, particle: "minecraft:basic_smoke_particle" },
  { title: "Clumsy", text: "You trip over your own feet.", effects: [["nausea", 5, 0], ["mining_fatigue", 6, 0]], sound: undefined, particle: undefined },
  { title: "Tired Legs", text: "Leg day came early.", effects: [["slowness", 10, 0]], sound: undefined, particle: undefined },
  { title: "Mud Walk", text: "You are wading through mud.", effects: [["slowness", 7, 1], ["mining_fatigue", 5, 0]], sound: undefined, particle: undefined },
  { title: "Fuzzy Vision", text: "Is that a bot or two bots?", effects: [["blindness", 3, 0], ["nausea", 5, 0]], sound: undefined, particle: undefined },
  { title: "Short Circuit", text: "Bzzzt! You glitch for a moment.", effects: [["weakness", 5, 0], ["blindness", 2, 0]], sound: undefined, particle: undefined },
  { title: "Ghost Mode", text: "You faded away and lost your strength.", effects: [["invisibility", 8, 0], ["weakness", 8, 0]], sound: "mob.ghast.moan", particle: undefined },
  { title: "Cloud Walk", text: "You drift down like a cloud.", effects: [["slow_falling", 15, 0], ["slowness", 6, 0]], sound: undefined, particle: undefined },
  { title: "Moon Hop", text: "You bounce like you are on the moon.", effects: [["levitation", 1, 0], ["slow_falling", 12, 0], ["glowing", 10, 0]], sound: undefined, particle: undefined },
  { title: "Snack Attack", text: "You need a snack right now.", effects: [["hunger", 12, 1]], sound: undefined, particle: undefined },
  { title: "Midnight Snack", text: "Your stomach demands food in the dark.", effects: [["hunger", 10, 0], ["darkness", 5, 0]], sound: undefined, particle: undefined },
  { title: "Heavy Head", text: "Your head is full of wrong answers.", effects: [["slowness", 6, 0], ["nausea", 4, 0]], sound: undefined, particle: undefined },
  { title: "Jelly Legs", text: "Wobble wobble.", effects: [["slowness", 6, 2], ["weakness", 4, 0]], sound: undefined, particle: undefined },
  { title: "Quiz Fog", text: "A thick fog of confusion rolls in.", effects: [["darkness", 10, 0]], sound: undefined, particle: undefined },
  { title: "Tiny Dart", text: "A tiny dart pricks you.", effects: [["poison", 3, 0], ["slowness", 4, 0]], sound: undefined, particle: undefined },
  { title: "Fizzled Out", text: "You fizzle like a damp firework.", effects: [["weakness", 4, 0]], sound: undefined, particle: "minecraft:basic_smoke_particle" },
  { title: "Spooked", text: "Something tapped your shoulder.", effects: [["darkness", 5, 0], ["glowing", 8, 0]], sound: "mob.ghast.moan", particle: undefined },
  { title: "Gentle Tap", text: "A very mild penalty. The bot felt generous.", effects: [["slowness", 3, 0]], sound: undefined, particle: undefined },
  { title: "Stuck in Syrup", text: "Sticky, sticky syrup.", effects: [["slowness", 9, 3]], sound: undefined, particle: undefined },
  { title: "Slippery Fingers", text: "Everything slips out of your hands.", effects: [["mining_fatigue", 12, 0], ["weakness", 6, 0]], sound: undefined, particle: undefined },
  { title: "Creeper Rain", text: "It is raining creepers! They fizzle out before they can blow.", effects: [], sound: "mob.creeper.say", particle: undefined, spawns: [mobs("minecraft:creeper", 6, 6, 12, 38)] },
  { title: "Zombie Jockey", text: "A baby zombie on a chicken charges in!", effects: [], sound: "mob.zombie.say", particle: undefined, spawns: [jockey("jockey", 1, 240)] },
  { title: "Spider Jockey", text: "A skeleton riding a spider drops by.", effects: [], sound: "mob.spider.say", particle: undefined, spawns: [jockey("spider_jockey", 1, 240)] },
  { title: "Zombie Surprise", text: "Two zombies crashed the show.", effects: [], sound: "mob.zombie.say", particle: undefined, spawns: [mobs("minecraft:zombie", 2, 6, 0, 200)] },
  { title: "Baby Zombie Rush", text: "Tiny and very fast.", effects: [], sound: "mob.zombie.say", particle: undefined, spawns: [mobs("minecraft:zombie", 3, 6, 0, 200, "minecraft:as_baby")] },
  { title: "Skeleton Squad", text: "Two skeletons rattle in.", effects: [], sound: "mob.skeleton.say", particle: undefined, spawns: [mobs("minecraft:skeleton", 2, 7, 0, 200)] },
  { title: "Spider Drop", text: "Spiders lower themselves from above.", effects: [], sound: "mob.spider.say", particle: undefined, spawns: [mobs("minecraft:spider", 3, 6, 6, 200)] },
  { title: "Silverfish Swarm", text: "Eight silverfish pour out of nowhere.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:silverfish", 8, 5, 0, 200)] },
  { title: "Endermite Party", text: "Purple pests everywhere.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:endermite", 4, 5, 0, 200)] },
  { title: "Husk Visit", text: "Two husks wander over.", effects: [], sound: "mob.zombie.say", particle: undefined, spawns: [mobs("minecraft:husk", 2, 6, 0, 200)] },
  { title: "Drowned Surprise", text: "Two drowned climbed out of nowhere.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:drowned", 2, 6, 0, 200)] },
  { title: "Phantom Flyby", text: "Two phantoms swoop in.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:phantom", 2, 8, 6, 200)] },
  { title: "Vex Visit", text: "Two vexes buzz around you.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:vex", 2, 5, 3, 160)] },
  { title: "Witch Drop-in", text: "A witch stops by for a chat.", effects: [], sound: "mob.witch.ambient", particle: undefined, spawns: [mobs("minecraft:witch", 1, 6, 0, 240)] },
  { title: "Slime Shower", text: "Slimes rain from the sky.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:slime", 3, 6, 8, 300)] },
  { title: "Piglin Party", text: "Three piglins join the fun.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:piglin", 3, 6, 0, 300)] },
  { title: "Bat Cave", text: "A cloud of bats appears.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:bat", 8, 4, 2, 300)] },
  { title: "Chicken Shower", text: "Chickens fall from the sky.", effects: [], sound: "mob.chicken.say", particle: undefined, spawns: [mobs("minecraft:chicken", 8, 5, 10, 600)] },
  { title: "Cow Drop", text: "Moo! Cows fall from the sky.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:cow", 3, 6, 10, 600)] },
  { title: "Pig Parade", text: "Four pigs march in.", effects: [], sound: "mob.pig.say", particle: undefined, spawns: [mobs("minecraft:pig", 4, 5, 0, 600)] },
  { title: "Sheep Rain", text: "Fluffy sheep drop in.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:sheep", 5, 6, 10, 600)] },
  { title: "Llama Drama", text: "Two llamas show up.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:llama", 2, 6, 6, 600)] },
  { title: "Parrot Party", text: "Four parrots flap around you.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:parrot", 4, 4, 3, 600)] },
  { title: "Cat Cafe", text: "Three cats move in.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:cat", 3, 5, 0, 600)] },
  { title: "Frog Pond", text: "Five frogs hop in.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:frog", 5, 5, 0, 600)] },
  { title: "Rabbit Hole", text: "Six rabbits pop up.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:rabbit", 6, 5, 0, 600)] },
  { title: "Panda Surprise", text: "A panda wants a hug.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:panda", 1, 5, 6, 600)] },
  { title: "Goat Gang", text: "Two goats are looking for someone to ram.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:goat", 2, 6, 0, 400)] },
  { title: "Axolotl Rain", text: "Axolotls fall out of the sky.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:axolotl", 4, 5, 8, 300)] },
  { title: "Fox Friends", text: "Three foxes trot in.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:fox", 3, 6, 0, 600)] },
  { title: "Mooshroom Moment", text: "Two mooshrooms drop by.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:mooshroom", 2, 6, 8, 600)] },
  { title: "Villager Visit", text: "A villager shows up and judges you.", effects: [], sound: "mob.villager.no", particle: undefined, spawns: [mobs("minecraft:villager_v2", 1, 4, 0, 600)] },
  { title: "Turtle Crew", text: "Three turtles crawl in.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:turtle", 3, 5, 0, 600)] },
  { title: "Horse Arrival", text: "Two wild horses gallop over.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:horse", 2, 7, 0, 600)] },
  { title: "Camel Caravan", text: "A camel strolls by.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:camel", 1, 6, 0, 600)] },
  { title: "Armor Stand Statue", text: "A statue of your mistake appears.", effects: [], sound: undefined, particle: undefined, spawns: [mobs("minecraft:armor_stand", 1, 4, 0, 400)] },
  { title: "Mob Mix", text: "A random crowd of passive mobs falls in.", effects: [], sound: "mob.villager.no", particle: undefined, spawns: [mobs("minecraft:chicken", 2, 5, 8, 600), mobs("minecraft:pig", 2, 5, 8, 600), mobs("minecraft:cow", 1, 5, 8, 600)] },
];
