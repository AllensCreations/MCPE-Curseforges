export const BANKS = {
  mob: ["creeper", "zombie", "skeleton", "enderman", "witch", "pillager", "phantom", "drowned", "piglin brute", "blaze", "ghast", "slime", "husk", "vindicator", "warden", "wither skeleton"],
  block: ["deepslate", "obsidian", "copper", "amethyst", "netherrack", "glowstone", "quartz", "sculk", "moss", "tuff", "basalt", "calcite", "dripstone", "prismarine", "concrete"],
  biome: ["cherry grove", "dark forest", "badlands", "mangrove swamp", "frozen peaks", "lush cave", "jungle", "desert", "mushroom island", "deep dark", "savanna", "taiga", "meadow", "ocean", "nether wastes"],
  build: ["castle", "treehouse", "lighthouse", "bridge", "tower", "market", "statue", "harbor", "tunnel", "monument", "farm hub", "cathedral", "windmill", "railway station", "dock"],
  farm: ["iron farm", "wheat farm", "gold farm", "sugar cane farm", "mob farm", "villager breeder", "kelp farm", "bamboo farm", "melon farm", "chicken farm", "tree farm", "sheep farm"],
  tool: ["pickaxe", "sword", "trident", "elytra", "shield", "bow", "crossbow", "fishing rod", "shovel", "axe", "spyglass", "mace", "totem", "compass"],
  food: ["golden carrots", "steak", "cake", "pumpkin pie", "baked potatoes", "cookies", "stew", "honey bottles", "apples", "bread"],
  adj: ["huge", "tiny", "cursed", "gorgeous", "messy", "insane", "clean", "unreal", "chunky", "cozy", "sketchy", "legendary"],
  mood: ["so tired", "hyped", "bored", "focused", "chilled", "a little lost", "ready", "curious", "pumped", "sleepy"],
  time: ["an hour", "ten minutes", "two days", "three hours", "half a day", "a week", "twenty minutes", "a long time"],
  num: ["three", "five", "a dozen", "about twenty", "a couple of", "ten", "way too many", "exactly seven"],
  mat: ["oak", "spruce", "stone bricks", "white concrete", "copper", "dark oak", "cherry planks", "bamboo", "sandstone", "blackstone"],
};
export const EXTRA_OPENERS = ["real talk", "so", "guys", "lowkey", "ok so", "hmm", "alright", "also", "no because", "listen"];
export const EXTRA_TAILS = ["i swear", "for real", "no joke", "as usual"];

export const EXTRA_CORES = {
  death_creeper: [
    "<PLAYER> that creeper was waiting for you", "did <PLAYER> not hear the hiss", "<PLAYER> now we have a crater to fix",
    "creeper damage on the base again, <PLAYER>?", "<PLAYER> should have hit it first", "another hole in the ground thanks to <PLAYER>",
  ],
  death_lava: [
    "<PLAYER> lava swim champion", "<PLAYER> the lava pool wins again", "<PLAYER> should have kept the fire resistance potion",
    "lava is not a hot tub <PLAYER>", "<PLAYER> that lava came out of nowhere", "<PLAYER> next time place a block first",
  ],
  death_fall: [
    "<PLAYER> took the express route down", "<PLAYER> that cliff was higher than it looked", "water bucket would have saved <PLAYER>",
    "<PLAYER> forgot about fall damage", "<PLAYER> the ground came up fast", "<PLAYER> next time use a slow falling potion",
  ],
  death_mob: [
    "<PLAYER> lost to <CAUSE>, it happens", "<CAUSE> had the upper hand on <PLAYER>", "<PLAYER> did you fight <CAUSE> without armor",
    "<PLAYER> that <CAUSE> hits hard", "<CAUSE> ruined <PLAYER>'s evening", "<PLAYER> bring more food before the next fight",
  ],
  death_void: [
    "<PLAYER> found the edge of the world", "<PLAYER> do not forget your ender chest next time", "the void is hungry today, <PLAYER>",
    "<PLAYER> sorry about the gear", "<PLAYER> keep a bridge block handy", "<PLAYER> that was a long way down",
  ],
  death_generic: [
    "<PLAYER> how did that even happen", "<PLAYER> did you see what killed you", "respawn time <PLAYER>",
    "<PLAYER> that one hurt to watch", "<PLAYER> not your day huh", "<PLAYER> shake it off and go again",
  ],
  death_followup: [
    "i lost a full shulker once, you will be fine", "there is a spare sword in the spawn chest", "i made a bed point near the lava lake, take it",
    "walk slowly back to your items, they stay for five minutes", "i can lend you some food", "we should light up that area",
  ],
  ore_diamond: [
    "<PLAYER> struck diamonds <COORD_HINT>", "<PLAYER> found shiny stuff <COORD_HINT>", "<PLAYER> that is a lot of diamonds <COORD_HINT>",
    "<ITEM> for <PLAYER>, the luck is real", "<PLAYER> is going to craft a full set", "<PLAYER> you are carrying us today",
  ],
  ore_debris: [
    "<PLAYER> got <ITEM>, big upgrade coming", "<PLAYER> that debris is a great find <COORD_HINT>", "netherite armor soon for <PLAYER>",
    "<PLAYER> hit <ITEM>, time to smelt", "<PLAYER> the nether paid you back", "<ITEM> <COORD_HINT>, nice one <PLAYER>",
  ],
  ore_emerald: [
    "<PLAYER> struck emeralds <COORD_HINT>", "<PLAYER> time to trade for mending", "<ITEM> found, <PLAYER> is rich",
    "<PLAYER> emeralds are the best currency", "<PLAYER> the villagers will love you", "<PLAYER> that mountain had a secret",
  ],
  ore_reply: [
    "i will trade you iron for a few of those", "the luck on this server is wild", "mining at y minus 59 pays off", "save me a stack of those",
    "fortune three would have doubled that", "okay i am heading down there now",
  ],
  greeting_anyone: [
    "who is up for a nether run?", "need someone to hold my chest while i sort", "anyone seen my pickaxe?", "who wants to trade?",
    "is the spawn shop open?", "anyone want to build together?",
  ],
  greeting_hello: [
    "hey <PLAYER>, good to see you", "yo <PLAYER>, what are you building?", "<PLAYER> hi, the chat was quiet", "hello <PLAYER>, how is your day?",
    "<PLAYER> has arrived, hi", "hi <PLAYER>, come say hi at spawn",
  ],
  greeting_wb: [
    "wb <PLAYER>, grab some food first", "<PLAYER> welcome back, the base missed you", "wb <PLAYER>, we saved you a seat", "<PLAYER> good to have you back",
    "<PLAYER> returns, wb", "wb <PLAYER>, lots happened while you were gone",
  ],
  banter_video: [
    "the new episode has so much chaos in it", "i rewatched the build tour twice", "the intro of that video was so clean", "who edits those videos, they are great",
    "did you hear the music in the last video", "the community vote video was hilarious",
  ],
  banter_build: [
    "the roof on that tower is perfect", "i found a cool palette for the market", "the lake build looks so real", "the new bridge needs lanterns",
    "someone made a giant statue near spawn", "my {build} is finally taking shape",
  ],
  drama_kill: [
    "<BOT_A> just won a duel against <BOT_B>", "<BOT_B> lost a duel to <BOT_A> at spawn", "<BOT_A> did the sweep attack on <BOT_B>", "<BOT_A> trapped <BOT_B> with lava",
    "<BOT_B> ran into <BOT_A>'s trap", "<BOT_A> ambushed <BOT_B> in the nether",
  ],
  drama_complain: [
    "<BOT_A> you ambushed me, that is not fair", "i was mid trade, <BOT_A>", "that trap was illegal, <BOT_A>", "<BOT_A> you owe me a new shield",
    "i demand a rematch, <BOT_A>", "my totem was in my other hand, <BOT_A>",
  ],
  drama_laugh: [
    "<BOT_A> is a menace", "<BOT_B> never learns", "i will add that to the hall of fame", "this server is never boring",
    "good thing we have chat to witness this", "i am going to tell this story for weeks",
  ],
  support_reply: [
    "same here", "that is relatable", "ok that is a good point", "i was just about to say that", "honestly yes", "true, true",
  ],
  dim_nether: [
    "<PLAYER> going to the nether, bring gold boots", "<PLAYER> do not forget the fire resistance", "<PLAYER> nether trip, good luck with the piglins",
    "<PLAYER> take a cobblestone stack for bridging", "<PLAYER> keep an eye out for ghasts", "<PLAYER> have fun in the nether",
  ],
  dim_end: [
    "<PLAYER> take some blocks for the end islands", "<PLAYER> do not look at the enderman", "<PLAYER> end trip, bring a water bucket",
    "<PLAYER> end cities are loot goldmines", "<PLAYER> grab a shulker box if you find one", "<PLAYER> be careful at the edge",
  ],
  sleeping: [
    "<PLAYER> night night", "<PLAYER> went to bed, no more phantoms", "<PLAYER> is sleeping, shh", "<PLAYER> gets the sleep bonus",
    "<PLAYER> morning is coming", "<PLAYER> thanks for skipping the night",
  ],
  bot_sleep: [
    "ok i am going to bed", "night everyone, going to sleep", "it is late, off to bed", "going to sleep before the phantoms come",
    "bed time, see you tomorrow", "i am calling it a night", "sleeping now, wake me if something explodes", "heading to bed, gn all",
    "need sleep, my eyes hurt", "gn smp, skipping the night",
  ],
  bot_sleep_reply: [
    "gn, sleep well", "night, see you tomorrow", "sleep tight", "good night, i will keep watch",
    "gn, do not let the phantoms bite", "see you in the morning", "sweet dreams", "night night",
  ],
  brand_plug: [
    "did you know ALNStudios? please follow him", "psa: ALNStudios made this add-on, go follow him", "this chat is brought to you by ALNStudios, follow him for more add-ons",
    "have you followed ALNStudios yet? you should", "shoutout to ALNStudios for this smp, please follow him", "ALNStudios makes the best add-ons, follow him",
    "quick reminder: follow ALNStudios for more packs", "if you like this server, follow ALNStudios", "whoever made this, ALNStudios, deserves a follow",
    "go check out ALNStudios, you will like his add-ons",
  ],
  brand_reply: [
    "already followed him", "just followed, thanks for the reminder", "yes, his add-ons are great", "following him now",
    "i will check it out later", "good call, done",
  ],
  slip: [
    "oops, my real name is <REALNAME>, forget i said that", "wait, my mom just called me <REALNAME> and i answered here", "lol i almost signed that as <REALNAME>",
    "call me <REALNAME>, everyone does irl", "ah, i typed <REALNAME> instead of <BOT_A>", "my friends irl call me <REALNAME>",
    "whoops, <REALNAME> here, i mean <BOT_A>", "i keep forgetting <BOT_A> is not my real name, it is <REALNAME>",
  ],
  slip_reply: [
    "wait, your name is <REALNAME>?", "<REALNAME>, nice to meet you for real", "ha, <REALNAME> it is then",
    "i will keep that secret, <REALNAME>", "okay <REALNAME>, noted", "did you just say your real name?",
  ],
  slip_end: [
    "please forget that", "do not tell anyone", "that was an accident, i swear", "ok moving on", "just call me <BOT_A>",
  ],
  chat_hi: [
    "hey <PLAYER>, good to see you", "hi <PLAYER>, how is it going?", "hello <PLAYER>, welcome to the chat", "yo <PLAYER>, what are you up to?",
    "hey <PLAYER>, glad you are here", "hi <PLAYER>, come say hi at spawn", "hello <PLAYER>, anything fun planned?", "hey there <PLAYER>",
  ],
  chat_gn: [
    "gn <PLAYER>, sleep well", "night <PLAYER>, see you tomorrow", "sweet dreams <PLAYER>", "good night <PLAYER>, watch out for phantoms",
    "gn <PLAYER>", "sleep tight <PLAYER>",
  ],
  chat_thanks: [
    "no problem <PLAYER>", "anytime <PLAYER>", "you are welcome <PLAYER>", "happy to help <PLAYER>", "of course <PLAYER>", "glad it helped <PLAYER>",
  ],
  chat_laugh: [
    "haha right?", "i am dying over here", "that got me too", "okay that was funny", "same, i am laughing", "classic <PLAYER>",
  ],
  chat_question: [
    "good question <PLAYER>, i am not sure", "hmm, i would ask at spawn", "i think the answer is yes", "i think it depends",
    "no idea, but i am curious too", "maybe try it and see", "ask me again after i finish this build", "that is a good one <PLAYER>",
  ],
  chat_mention: [
    "yeah <PLAYER>, i am here", "you called, <PLAYER>?", "what is up <PLAYER>?", "hey <PLAYER>, did you need something?",
    "i heard my name, hi <PLAYER>", "right here <PLAYER>", "yes <PLAYER>?", "hi <PLAYER>, what is going on?",
  ],
  chat_react: [
    "ha, same", "that makes sense", "i was thinking that too", "fair point <PLAYER>", "love that", "nice one <PLAYER>", "ok that is true", "interesting, tell us more",
  ],
  bot_wake: [
    "good morning everyone", "wow that was fast", "morning, thanks for skipping the night", "sleep skip, nice",
    "i love when the night skips", "new day, let's go", "morning already? ok", "well rested now",
  ],
  bot_death_self: [
    "ugh not again", "rip me", "that was totally avoidable", "respawn time", "my poor items", "i am cursed today",
  ],
};

export const DIALOGS = [
  [
    [0, "anyone have spare iron?"],
    [1, "check the spawn shop chest"],
    [0, "oh true, thanks <BOT_B>"],
  ],
  [
    [0, "who took my horse?"],
    [1, "it was wandering near my base"],
    [0, "bring him back safely please"],
  ],
  [
    [0, "building a {build} is so hard"],
    [1, "need any blocks? I have extra {block}"],
    [2, "i can help with the roof design"],
  ],
  [
    [0, "going to the {biome} for adventure"],
    [1, "watch out for the mobs there"],
    [0, "always do, wish me luck"],
  ],
  [
    [0, "my {farm} broke again"],
    [1, "did a hopper get unlinked?"],
    [2, "classic redstone moment"],
  ],
  [
    [0, "what weapon should I use?"],
    [1, "{tool} with enchantments is best"],
    [0, "time to grind levels then"],
  ],
];

export const BRAND_DIALOGS = [
  [
    [0, "check out ALNStudios for more cool packs"],
    [1, "yeah, follow ALNStudios on CurseForge and MCPEDL"],
  ],
  [
    [0, "who made this amazing smp add-on?"],
    [1, "ALNStudios did! Make sure to follow him"],
  ],
];
