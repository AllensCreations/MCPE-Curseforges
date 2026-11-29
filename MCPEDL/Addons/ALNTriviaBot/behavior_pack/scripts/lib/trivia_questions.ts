export interface TriviaQuestion {
  category: string;
  question: string;
  options: string[];
  answer: number;
}

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  { category: "Mobs", question: "Which mob drops Ender Pearls?", options: ["Enderman", "Shulker", "Blaze", "Ghast"], answer: 0 },
  { category: "Mobs", question: "Which mob explodes when it gets close to a player?", options: ["Zombie", "Creeper", "Skeleton", "Witch"], answer: 1 },
  { category: "Mobs", question: "Which mob do Creepers run away from?", options: ["Wolves", "Iron Golems", "Cats", "Villagers"], answer: 2 },
  { category: "Mobs", question: "Which mob drops a Totem of Undying?", options: ["Vindicator", "Pillager", "Witch", "Evoker"], answer: 3 },
  { category: "Mobs", question: "What does a Pig struck by lightning turn into?", options: ["Zombified Piglin", "Hoglin", "Piglin", "Zoglin"], answer: 0 },
  { category: "Mobs", question: "Which Nether mob can be ridden with a Warped Fungus on a Stick?", options: ["Hoglin", "Strider", "Piglin", "Ghast"], answer: 1 },
  { category: "Mobs", question: "Which large floating Nether mob shoots fireballs?", options: ["Blaze", "Wither Skeleton", "Ghast", "Magma Cube"], answer: 2 },
  { category: "Mobs", question: "What do Pandas love to eat?", options: ["Sweet Berries", "Kelp", "Wheat", "Bamboo"], answer: 3 },
  { category: "Mobs", question: "Phantoms attack players who have not done what for several nights?", options: ["Slept", "Mined", "Fished", "Traded"], answer: 0 },
  { category: "Mobs", question: "Which mob guards Ocean Monuments?", options: ["Drowned", "Guardian", "Squid", "Dolphin"], answer: 1 },
  { category: "Mobs", question: "What happens when you look directly at an Enderman's head?", options: ["It teleports away", "It falls asleep", "It becomes hostile", "It drops a pearl"], answer: 2 },
  { category: "Mobs", question: "Which biome is the only natural home of Mooshrooms?", options: ["Swamp", "Taiga", "Jungle", "Mushroom Fields"], answer: 3 },
  { category: "Items", question: "An Eye of Ender is crafted from an Ender Pearl and which item?", options: ["Blaze Powder", "Ghast Tear", "Gunpowder", "Nether Star"], answer: 0 },
  { category: "Items", question: "Netherite Ingots are crafted from Netherite Scraps and which item?", options: ["Diamonds", "Gold Ingots", "Iron Ingots", "Emeralds"], answer: 1 },
  { category: "Items", question: "Which item do you use to steer a Pig while riding it?", options: ["Wheat", "Lead", "Carrot on a Stick", "Saddle"], answer: 2 },
  { category: "Items", question: "Which item lets a player glide through the air?", options: ["Feather", "Phantom Membrane", "Firework Rocket", "Elytra"], answer: 0 },
  { category: "Items", question: "Which item do you need to tame a Wolf?", options: ["Raw Beef", "Bones", "Rotten Flesh", "Fish"], answer: 1 },
  { category: "Items", question: "Which item do you use to breed Cows?", options: ["Carrots", "Seeds", "Wheat", "Apples"], answer: 2 },
  { category: "Items", question: "What does a Beacon need besides Obsidian and Glass?", options: ["Diamond", "Emerald", "Gold Ingot", "Nether Star"], answer: 3 },
  { category: "Items", question: "Which block do you break to sometimes get Flint?", options: ["Gravel", "Sand", "Clay", "Dirt"], answer: 0 },
  { category: "Items", question: "Which dye do you get from Lapis Lazuli?", options: ["Cyan Dye", "Blue Dye", "Light Blue Dye", "Purple Dye"], answer: 1 },
  { category: "Items", question: "What do you get from smelting Cobblestone?", options: ["Gravel", "Deepslate", "Stone", "Andesite"], answer: 2 },
  { category: "Blocks", question: "Which block do Librarian villagers use as their job site?", options: ["Lectern", "Composter", "Barrel", "Smithing Table"], answer: 0 },
  { category: "Blocks", question: "What is the lowest height level of the Overworld in modern Minecraft?", options: ["0", "-64", "-32", "-128"], answer: 1 },
  { category: "Blocks", question: "In which dimension is Ancient Debris found?", options: ["The Overworld", "The End", "The Nether", "The Deep Dark"], answer: 2 },
  { category: "Blocks", question: "Which block do you place beside bookshelves to enchant items?", options: ["Anvil", "Grindstone", "Brewing Stand", "Enchanting Table"], answer: 3 },
  { category: "Game", question: "How many hearts does a player have at full health by default?", options: ["10", "20", "5", "15"], answer: 0 },
  { category: "Game", question: "What is the maximum level of the Sharpness enchantment?", options: ["4", "5", "3", "6"], answer: 1 },
  { category: "Game", question: "How many End Portal frame blocks make a complete End Portal?", options: ["8", "10", "12", "16"], answer: 2 },
  { category: "Game", question: "Killing a raid captain gives you which status effect?", options: ["Hero of the Village", "Strength", "Luck", "Bad Omen"], answer: 3 },
  { category: "Game", question: "Which boss is summoned with Soul Sand and three Wither Skeleton Skulls?", options: ["The Wither", "The Ender Dragon", "The Warden", "The Elder Guardian"], answer: 0 },
  { category: "Game", question: "Curing a Zombie Villager needs a Golden Apple and a potion of what?", options: ["Healing", "Weakness", "Slowness", "Poison"], answer: 1 },
  { category: "Game", question: "What is the minimum number of Obsidian blocks for a Nether Portal frame, corners not needed?", options: ["14", "12", "10", "8"], answer: 2 },
  { category: "Game", question: "Who originally created Minecraft?", options: ["Jens Bergensten", "Axel Rose", "Yu Suzuki", "Markus Persson"], answer: 3 },
];
