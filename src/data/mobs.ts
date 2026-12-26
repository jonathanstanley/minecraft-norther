export type MobGroup = "Passive" | "Neutral" | "Hostile" | "Boss";

export type Mob = {
  current: string;
  proposed: string;
  concept: string;
  role: string;
  hostile: string;
  creep: number;
  group: MobGroup;
  vanillaGroup?: MobGroup;
  lookChanged?: boolean;
};

export const mobs: Mob[] = [
  { current: "Allay", proposed: "", concept: "", role: "Finds and brings matching items.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Armadillo", proposed: "", concept: "", role: "Only source of armadillo scutes. Wolf armor.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Axolotl", proposed: "", concept: "", role: "Hunts drowned and guardians. Plays dead.", hostile: "Hunts drowned and guardians. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Bat", proposed: "", concept: "No significant effect on gameplay.", role: "", hostile: "None", creep: 6, group: "Passive" },
  { current: "Camel", proposed: "", concept: "", role: "Two riders.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Camel Husk", proposed: "", concept: "No significant effect on gameplay. Mount and husk jockeys only.", role: "Undead camel mount. Husk jockeys.", hostile: "None as a mount. Husk jockeys still attack.", creep: 7, group: "Passive" },
  { current: "Cat", proposed: "", concept: "Cats will gift string more often, so string stays available after spiders and cobwebs are dropped.", role: "Scares creepers and phantoms. Morning gifts, including string.", hostile: "Hunts rabbits and baby turtles. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Chicken", proposed: "", concept: "Chickens will also give bone meal after skeletons are dropped.", role: "Eggs and feathers.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Cod", proposed: "", concept: "Fish will also give bone meal after skeletons are dropped.", role: "Food.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Copper Golem", proposed: "", concept: "", role: "Sorts items from copper chests.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Cow", proposed: "", concept: "", role: "Milk and leather.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Donkey", proposed: "", concept: "", role: "Chest mount.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Frog", proposed: "", concept: "", role: "Eats magma cubes for froglights.", hostile: "Hunts small slimes and magma cubes. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Glow Squid", proposed: "", concept: "Keep the Minecraft name. Box cuttlefish look, with cyan glow and sparkles.", role: "Glow ink sacs.", hostile: "None", creep: 1, group: "Passive", lookChanged: true },
  { current: "Happy Ghast", proposed: "Gas", concept: "Same flying mount. Not hostile.", role: "Rideable flying mount.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Horse", proposed: "", concept: "", role: "Rideable mount.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Mooshroom", proposed: "", concept: "Mooshroom stays dropped. Bloom stew still comes from cocoa blooms and berry blooms.", role: "Mushroom stew. Suspicious stew.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Mule", proposed: "", concept: "", role: "Chest mount.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Ocelot", proposed: "", concept: "", role: "Scares creepers.", hostile: "Hunts chickens and baby turtles. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Parrot", proposed: "", concept: "", role: "Imitates nearby mobs.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Pig", proposed: "", concept: "", role: "Rideable with saddle and carrot on a stick.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Rabbit", proposed: "", concept: "", role: "Rabbit hide and rabbit's foot.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Salmon", proposed: "", concept: "Fish will also give bone meal after skeletons are dropped.", role: "Food.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Sheep", proposed: "", concept: "Wool will also craft into string, so string stays available after spiders and cobwebs are dropped.", role: "Wool.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Skeleton Horse", proposed: "", concept: "Skeleton traps go away. No unique drop.", role: "Skeleton trap mount.", hostile: "Trap riders attack. The horse itself does not.", creep: 7, group: "Passive" },
  { current: "Sniffer", proposed: "", concept: "", role: "Only source of torchflower seeds and pitcher pods.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Snow Golem", proposed: "Snowman", concept: "Traditional snowman name.", role: "Throws snowballs. Leaves snow.", hostile: "Throws snowballs at monsters. Snowballs knock back and do not damage most mobs.", creep: 1, group: "Passive" },
  { current: "Squid", proposed: "", concept: "Keep the Minecraft name. Box cuttlefish look: wide teal body, side fins, orange spots. In Java, squid are the survival source of ink sacs. Fishing ink is rare. Spawn rate can be lowered.", role: "Ink sacs.", hostile: "None", creep: 1, group: "Passive", lookChanged: true },
  { current: "Strider", proposed: "", concept: "Keep the Minecraft name. Same lava walker. Winter coat.", role: "Walks on lava. Rideable.", hostile: "None", creep: 2, group: "Passive", lookChanged: true },
  { current: "Sulfur Cube", proposed: "", concept: "", role: "Absorbs a block.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Tadpole", proposed: "", concept: "", role: "Grows into a frog.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Tropical Fish", proposed: "", concept: "Fish will also give bone meal after skeletons are dropped.", role: "Bucket fish and food.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Turtle", proposed: "", concept: "", role: "Turtle scutes. Turtle helmet.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Villager", proposed: "", concept: "", role: "Trading and village jobs.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Wandering Trader", proposed: "", concept: "", role: "Traveling trades.", hostile: "None. Trader llamas defend the trader.", creep: 0, group: "Passive" },
  { current: "Zombie Horse", proposed: "", concept: "No significant effect on gameplay. Mount only.", role: "Undead horse mount.", hostile: "None as a mount.", creep: 7, group: "Passive" },
  { current: "Bee", proposed: "", concept: "", role: "Honey and honeycomb.", hostile: "Attacks if hit, if the hive is broken, or if honey is taken without a campfire. Stings once.", creep: 1, group: "Neutral" },
  { current: "Cave Spider", proposed: "", concept: "Poison goes away. String comes from cats and wool. Witches still drop spider eyes.", role: "Poison. String and spider eyes.", hostile: "Hostile in the dark. Neutral in light unless already angry. Poison on Normal and Hard.", creep: 7, group: "Neutral" },
  { current: "Dolphin", proposed: "", concept: "", role: "Dolphin's Grace.", hostile: "If one dolphin is hit, nearby dolphins attack.", creep: 0, group: "Neutral" },
  { current: "Drowned", proposed: "", concept: "Tridents mainly come from drowned. Tridents are optional combat, not an End gate. Nautilus shells still come from fishing.", role: "Tridents. Can hold nautilus shells.", hostile: "Hostile in water by day. Hostile on land at night.", creep: 8, group: "Neutral" },
  { current: "Enderman", proposed: "", concept: "Keep the Minecraft name.", role: "Ender pearls. Eyes of ender.", hostile: "Attacks if looked at or hit.", creep: 6, group: "Neutral" },
  { current: "Fox", proposed: "", concept: "", role: "Holds and drops items.", hostile: "Hunts chickens, rabbits, fish, and baby turtles. Defends a trusted player. Does not attack the player when hit.", creep: 1, group: "Neutral" },
  { current: "Goat", proposed: "", concept: "", role: "Goat horns.", hostile: "Rams players and mobs. Does not fight back when hit.", creep: 1, group: "Neutral" },
  { current: "Ghast", proposed: "Gas", concept: "Neutral. Same tears. Sounds like ghast.", role: "Ghast tears. Regeneration and end crystals.", hostile: "Shoots if hit.", creep: 7, group: "Neutral", vanillaGroup: "Hostile" },
  { current: "Hoglin", proposed: "Yak", concept: "Same charge and breeding. Starts neutral and can become an angry yak.", role: "Pork and leather in the Nether.", hostile: "Charges if hit.", creep: 4, group: "Neutral" },
  { current: "Iron Golem", proposed: "", concept: "Keep the Minecraft name. Eyes are cream, never red.", role: "Village defense. Iron ingots.", hostile: "Attacks monsters. Attacks the player if the player hurts villagers or the golem.", creep: 2, group: "Neutral", lookChanged: true },
  { current: "Llama", proposed: "", concept: "", role: "Caravan. Chest storage.", hostile: "Spits if hit.", creep: 1, group: "Neutral" },
  { current: "Guardian", proposed: "", concept: "Keep the Minecraft name. Prismarine keeper look: prismarine cube, two open eyes, no mouth, short fins, and a crystal on top. The beam locks on and does not hurt.", role: "Prismarine shards and crystals.", hostile: "Fights if hit. Shoots a beam.", creep: 2, group: "Neutral", vanillaGroup: "Hostile", lookChanged: true },
  { current: "Nautilus", proposed: "", concept: "", role: "Underwater mount. Rare nautilus shells.", hostile: "Hunts pufferfish. Dashes if hit.", creep: 1, group: "Neutral" },
  { current: "Panda", proposed: "", concept: "", role: "Bamboo. Weak pandas can sneeze slimeballs.", hostile: "Bites if hit. Aggressive pandas keep attacking.", creep: 1, group: "Neutral" },
  { current: "Piglin", proposed: "Guard", concept: "Same sword, gold rule, chests, and barter. Red wind-up toy look with metal legs. Emotionless face, no mouth.", role: "Barters gold.", hostile: "Hostile unless the player wears gold. Also if a chest is opened or gold is mined nearby.", creep: 4, group: "Neutral" },
  { current: "Polar Bear", proposed: "", concept: "", role: "", hostile: "Attacks if hit. Adults attack if a cub is nearby or hurt.", creep: 1, group: "Neutral" },
  { current: "Pufferfish", proposed: "", concept: "", role: "Pufferfish for water breathing potions.", hostile: "Inflates and poisons if a player or mob comes close.", creep: 1, group: "Neutral" },
  { current: "Spider", proposed: "", concept: "Also dropping cobwebs. Increase string through cats, wool to string, and other leftover sources.", role: "String and spider eyes.", hostile: "Hostile in the dark. Neutral in light unless already angry.", creep: 6, group: "Neutral" },
  { current: "Trader Llama", proposed: "", concept: "", role: "Follows the wandering trader.", hostile: "Spits if the trader or the llama is hit.", creep: 1, group: "Neutral" },
  { current: "Wolf", proposed: "", concept: "", role: "Tameable. Wolf armor.", hostile: "Wild wolves pack-attack if one is hit. Hunts sheep, rabbits, foxes, and some monsters.", creep: 1, group: "Neutral" },
  { current: "Zombie Nautilus", proposed: "", concept: "Drowned lose their mount. No unique drop.", role: "Mount for drowned.", hostile: "Dashes if hit. Hostile while a drowned is riding.", creep: 7, group: "Neutral" },
  { current: "Zombified Piglin", proposed: "", concept: "Gold nuggets go away. Gold is also mined.", role: "Gold nuggets.", hostile: "If one is hit, nearby zombified piglins join the attack.", creep: 8, group: "Neutral" },
  { current: "Blaze", proposed: "Frost", concept: "Same shots. Ice instead of fire.", role: "Only source of blaze rods. Brewing and eyes of ender.", hostile: "Always hostile.", creep: 7, group: "Hostile" },
  { current: "Bogged", proposed: "", concept: "Poison arrows go away. Bone meal comes from chickens, fish, kelp, and other sources. Shearable blooms stay in the world.", role: "Poison arrows. Shearable blooms.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Breeze", proposed: "", concept: "Keep the Minecraft name.", role: "Only source of breeze rods. Mace and wind charges.", hostile: "Always hostile.", creep: 3, group: "Hostile" },
  { current: "Creaking", proposed: "", concept: "Resin still comes from mining a creaking heart and from woodland mansion chests. The renewable resin farm goes away.", role: "Tied to the creaking heart. Resin clumps.", hostile: "Always hostile while the heart is active.", creep: 7, group: "Hostile" },
  { current: "Creeper", proposed: "", concept: "Keep the Minecraft name.", role: "Gunpowder. Music discs if hit by a skeleton.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Elder Guardian", proposed: "", concept: "Wet sponges and Tide armor trim go away. Mining fatigue from ocean monuments goes away. Guardians still give prismarine.", role: "Wet sponge. Mining fatigue. Tide trim.", hostile: "Always hostile.", creep: 6, group: "Hostile" },
  { current: "Endermite", proposed: "", concept: "No significant effect on gameplay.", role: "", hostile: "Always hostile.", creep: 5, group: "Hostile" },
  { current: "Evoker", proposed: "Politician", concept: "Same fangs, vexes, and totem. Politician costume, not a spellcaster.", role: "Only source of the totem of undying.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Frostbite", proposed: "", concept: "Ice balls and freezing go away. No unique craft item.", role: "Ice balls. Freezing effect.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Husk", proposed: "", concept: "Hunger on hit goes away. Little other effect.", role: "A hit gives Hunger, so the food bar drains faster.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Magma Cube", proposed: "Hail Cube", concept: "Same split and bounce. Ice instead of magma.", role: "Magma cream. Frogs make froglights.", hostile: "Always hostile.", creep: 5, group: "Hostile" },
  { current: "Parched", proposed: "", concept: "Weakness arrows go away. Bone meal comes from chickens, fish, kelp, and other sources.", role: "Weakness arrows.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Phantom", proposed: "Buzzard", concept: "Rare high-flying bird with a different skin. Same sleepless-night dive. Regular bats are dropped.", role: "Phantom membranes. Elytra repair.", hostile: "Hostile if the player has not slept.", creep: 8, group: "Hostile" },
  { current: "Piglin Brute", proposed: "Nutcracker", concept: "Bastion guard goes away. No unique drop.", role: "Bastion guard.", hostile: "Always hostile. Gold does not calm it.", creep: 5, group: "Hostile" },
  { current: "Pillager", proposed: "", concept: "Keep the Minecraft name.", role: "Raids. Ominous bottles from captains.", hostile: "Always hostile.", creep: 6, group: "Hostile" },
  { current: "Ravager", proposed: "", concept: "Keep the Minecraft name.", role: "Raid beast. Saddle.", hostile: "Always hostile.", creep: 6, group: "Hostile" },
  { current: "Shulker", proposed: "", concept: "Keep the Minecraft name.", role: "Only source of shulker shells.", hostile: "Always hostile.", creep: 4, group: "Hostile" },
  { current: "Silverfish", proposed: "", concept: "Infested blocks go away. No significant effect on gameplay.", role: "Hides in infested blocks.", hostile: "Always hostile.", creep: 4, group: "Hostile" },
  { current: "Skeleton", proposed: "", concept: "Bone meal comes from chickens, fish, kelp, and other sources. Arrows still come from fletching. Music discs need another source.", role: "Bones and arrows.", hostile: "Always hostile.", creep: 9, group: "Hostile" },
  { current: "Slime", proposed: "", concept: "Kept. Mild fantasy, not evil.", role: "Slimeballs.", hostile: "Always hostile.", creep: 3, group: "Hostile" },
  { current: "Stray", proposed: "", concept: "Slowness arrows go away. Bone meal comes from chickens, fish, kelp, and other sources.", role: "Slowness arrows.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Vex", proposed: "", concept: "Kept. Hostile, but not innately evil or creepy.", role: "Summoned by evokers.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Vindicator", proposed: "", concept: "Keep the Minecraft name.", role: "Raid axe attacker.", hostile: "Always hostile.", creep: 7, group: "Hostile" },
  { current: "Warden", proposed: "", concept: "Keep the Minecraft name.", role: "Sculk catalyst.", hostile: "Always hostile. Hunts by sound and vibration.", creep: 8, group: "Hostile" },
  { current: "Witch", proposed: "Bureaucrat", concept: "Same bottles and drinks. Bureaucrat costume, not a spellcaster. Add paper to the drops on defeat.", role: "Potion ingredients.", hostile: "Always hostile.", creep: 9, group: "Hostile" },
  { current: "Wither Skeleton", proposed: "Royal Guard", concept: "Same sword and wither effect. Human royal guard in the navy and gold outfit.", role: "Wither skeleton skulls. Needed to summon the wither.", hostile: "Always hostile.", creep: 10, group: "Hostile" },
  { current: "Zoglin", proposed: "", concept: "No significant effect on gameplay.", role: "", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Zombie", proposed: "", concept: "Rotten flesh and rare iron go away. Food and iron have other sources. Zombie Villager stays.", role: "Can infect villagers.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Zombie Villager", proposed: "Sick Villager", concept: "Same cure loop. Sick villager look.", role: "Can be cured back into a villager.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Ender Dragon", proposed: "", concept: "Keep the Minecraft original unchanged.", role: "End fight. Dragon egg. Exit portal.", hostile: "Boss fight.", creep: 6, group: "Boss" },
  { current: "Wither", proposed: "", concept: "Keep the Minecraft name.", role: "Only source of the nether star. Beacons.", hostile: "Boss fight.", creep: 10, group: "Boss" },
];

export const droppedNames = ["Bat", "Mooshroom", "Endermite", "Silverfish", "Creaking", "Zombie", "Husk", "Frostbite", "Zombie Horse", "Camel Husk", "Zombie Nautilus", "Zombified Piglin", "Zoglin", "Skeleton Horse", "Spider", "Cave Spider", "Skeleton", "Stray", "Bogged", "Parched", "Drowned", "Piglin Brute", "Elder Guardian"] as const;

export function isDropped(name: string): boolean {
  return (droppedNames as readonly string[]).includes(name);
}

export function isRenamed(mob: Mob): boolean {
  return Boolean(mob.proposed) && mob.proposed !== mob.current && !isDropped(mob.current);
}

export function hasNewLook(mob: Mob): boolean {
  return Boolean(mob.lookChanged) && !isDropped(mob.current);
}

export function vanillaGroupOf(mob: Mob): MobGroup {
  return mob.vanillaGroup ?? mob.group;
}

export function groupChanged(mob: Mob): boolean {
  return vanillaGroupOf(mob) !== mob.group;
}

export function isChanged(mob: Mob): boolean {
  return isRenamed(mob) || hasNewLook(mob);
}

export function listedMobs(): Mob[] {
  return mobs.filter((mob) => !isDropped(mob.current));
}

// Hidden by Usual: player-spawned, illager or raid, or skippable conditions such as insomnia.
export const unusualNames = [
  "Copper Golem",
  "Happy Ghast",
  "Snow Golem",
  "Endermite",
  "Skeleton Horse",
  "Evoker",
  "Phantom",
  "Pillager",
  "Ravager",
  "Vex",
  "Vindicator",
  "Warden",
  "Wither",
] as const;

export function isUsualMob(name: string): boolean {
  return !(unusualNames as readonly string[]).includes(name);
}

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export const retiredRelations: Record<string, string> = {
  nautilus: "sea",
  guardian: "sea",
  ghast: "unrelated",
  golem: "unrelated",
};

export const relationLabels: Record<string, string> = {
  skeleton: "Skeleton",
  zombie: "Zombie",
  piglin: "Guard",
  illager: "Illager",
  horse: "Horse",
  cube: "Cube",
  villager: "Villager",
  food: "Food",
  tamable: "Tamable",
  sea: "Sea",
  wild: "Wild",
  unrelated: "Unrelated",
};

const relationMembers: Record<string, string[]> = {
  skeleton: ["Skeleton", "Stray", "Bogged", "Parched", "Wither Skeleton", "Skeleton Horse", "Wither"],
  zombie: ["Zombie", "Zombie Villager", "Husk", "Frostbite", "Drowned", "Zombie Horse", "Camel Husk", "Zombie Nautilus", "Zombified Piglin", "Zoglin"],
  piglin: ["Piglin", "Piglin Brute", "Zombified Piglin", "Hoglin", "Zoglin"],
  illager: ["Pillager", "Vindicator", "Evoker", "Ravager"],
  horse: ["Horse", "Donkey", "Mule", "Zombie Horse", "Skeleton Horse", "Camel", "Camel Husk"],
  cube: ["Slime", "Magma Cube", "Sulfur Cube"],
  villager: ["Villager", "Wandering Trader", "Zombie Villager"],
  food: ["Cow", "Mooshroom", "Sheep", "Chicken", "Pig", "Rabbit", "Cod", "Salmon", "Tropical Fish"],
  tamable: ["Wolf", "Cat", "Parrot", "Llama", "Trader Llama"],
  sea: ["Squid", "Glow Squid", "Dolphin", "Axolotl", "Turtle", "Pufferfish", "Frog", "Tadpole", "Nautilus", "Zombie Nautilus", "Guardian", "Elder Guardian", "Drowned"],
  wild: ["Fox", "Panda", "Polar Bear", "Goat", "Armadillo", "Sniffer", "Bee", "Ocelot", "Spider", "Cave Spider"],
};

export const defaultSatisfiedWild = [
  "fox",
  "panda",
  "aggressive-panda",
  "polar-bear",
  "aggressive-polar-bear",
  "goat",
  "armadillo",
  "sniffer",
  "bee",
  "angry-bee",
  "ocelot",
] as const;

export const defaultSatisfiedSea = [
  "dolphin",
  "angry-dolphin",
  "axolotl",
  "turtle",
  "pufferfish",
  "inflated-pufferfish",
  "frog",
  "tadpole",
  "nautilus",
  "angry-nautilus",
  "squid",
  "glow-squid",
  "guardian",
] as const;

export const defaultSatisfiedSquids = [
  "squid",
  "glow-squid",
] as const;

export const defaultSatisfiedGuardian = [
  "guardian",
] as const;

export const defaultSatisfiedTamable = [
  "wolf",
  "angry-wolf",
  "cat",
  "parrot",
  "llama",
  "angry-llama",
  "trader-llama",
  "angry-trader-llama",
] as const;

export const defaultSatisfiedFood = [
  "cow",
  "sheep",
  "chicken",
  "pig",
  "rabbit",
  "cod",
  "salmon",
  "tropical-fish",
] as const;

export const defaultSatisfiedVillager = [
  "villager",
  "wandering-trader",
  "zombie-villager",
] as const;

export const defaultSatisfiedCube = [
  "slime",
  "magma-cube",
  "sulfur-cube",
] as const;

export const defaultSatisfiedHorse = [
  "horse",
  "donkey",
  "mule",
  "camel",
] as const;

export const defaultSatisfiedIllager = [
  "pillager",
  "vindicator",
  "evoker",
  "ravager",
] as const;

export const defaultSatisfiedSkeleton = [
  "wither-skeleton",
  "wither",
] as const;

export const defaultSatisfiedNamed = [
  "phantom",
  "vex",
  "blaze",
  "ender-dragon",
  "hoglin",
  "angry-hoglin",
  "snow-golem",
  "strider",
  "allay",
  "breeze",
  "shulker",
] as const;

export const defaultSatisfiedEndermenGolems = [
  "enderman",
  "angry-enderman",
  "witch",
  "iron-golem",
  "angry-iron-golem",
  "copper-golem",
  "snow-golem",
] as const;

export const defaultSatisfiedGas = [
  "ghast",
  "happy-ghast",
] as const;

export const defaultSatisfiedCreeperWarden = [
  "creeper",
  "warden",
] as const;

export const defaultSatisfiedGuard = [
  "piglin",
  "hostile-piglin",
] as const;

export const defaultSatisfiedYak = [
  "hoglin",
  "angry-hoglin",
] as const;

export function relationsFor(name: string): string[] {
  const rels = Object.keys(relationLabels)
    .filter((rel) => rel !== "unrelated" && relationMembers[rel]?.includes(name));
  if (!rels.length) return ["unrelated"];
  const overlay = new Set(["zombie", "skeleton"]);
  const primary = rels.filter((rel) => !overlay.has(rel));
  const extra = rels.filter((rel) => overlay.has(rel));
  return primary.length ? [...primary, ...extra] : rels;
}

export function hostileShort(hostile: string): string {
  if (hostile === "None" || hostile.startsWith("None")) return "None";
  if (hostile.startsWith("Always")) return "Always";
  if (hostile.startsWith("Boss")) return "Boss";
  if (hostile.includes("dark")) return "In dark";
  if (hostile.includes("looked")) return "If looked at";
  if (hostile.includes("wears gold")) return "No gold";
  if (hostile.includes("water")) return "In water";
  if (hostile.includes("slept")) return "No sleep";
  if (hostile.includes("cub")) return "Cub nearby";
  if (hostile.includes("hive") || hostile.includes("campfire")) return "Hive";
  if (hostile.includes("Rams")) return "Rams";
  if (hostile.includes("Inflates")) return "Inflates";
  if (hostile.includes("Hunts") || hostile.includes("Throws snowballs")) return "Hunts";
  if (hostile.includes("hit") || hostile.includes("Spits") || hostile.includes("Bites") || hostile.includes("Dashes") || hostile.includes("pack")) return "If hit";
  if (hostile.includes("jockey") || hostile.includes("riders") || hostile.includes("riding")) return "Riders";
  return "Can fight";
}

export type HostileVariant = {
  parent: string;
  current: string;
  image: string;
  group?: MobGroup;
  proposed?: string;
  skinChanged?: boolean;
};

export const hostileVariants: HostileVariant[] = [
  { parent: "Wolf", current: "Angry Wolf", image: "wolf-angry", skinChanged: true },
  { parent: "Bee", current: "Angry Bee", image: "bee-angry", skinChanged: true },
  { parent: "Enderman", current: "Angry Enderman", image: "enderman-angry" },
  { parent: "Panda", current: "Aggressive Panda", image: "panda-angry" },
  { parent: "Polar Bear", current: "Aggressive Polar Bear", image: "polar-bear-angry" },
  { parent: "Pufferfish", current: "Inflated Pufferfish", image: "pufferfish-angry" },
  { parent: "Iron Golem", current: "Angry Iron Golem", image: "iron-golem-angry", skinChanged: true },
  { parent: "Llama", current: "Angry Llama", image: "llama-angry" },
  { parent: "Trader Llama", current: "Angry Trader Llama", image: "trader-llama-angry" },
  { parent: "Dolphin", current: "Angry Dolphin", image: "dolphin-angry" },
  { parent: "Nautilus", current: "Angry Nautilus", image: "nautilus-angry" },
  { parent: "Piglin", current: "Hostile Piglin", image: "piglin", proposed: "Hostile Guard" },
  { parent: "Hoglin", current: "Angry Hoglin", image: "hoglin", skinChanged: true },
];

export function variantFor(parent: string): HostileVariant | undefined {
  return hostileVariants.find((variant) => variant.parent === parent);
}

export function hostileTone(hostile: string): string {
  const short = hostileShort(hostile);
  if (short === "None") return "none";
  if (short === "Always" || short === "Boss") return "always";
  if (short === "Hunt") return "hunt";
  return "maybe";
}

export type DropImpact = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

type DropInfo = { impact: DropImpact; note: string };

const dropImpact: Record<string, DropInfo> = {
  Allay: { impact: 3, note: "Helps gather matching items. Play is slower without it. No unique craft item." },
  Armadillo: { impact: 3, note: "Only source of armadillo scutes for wolf armor. Wolf armor is optional." },
  Axolotl: { impact: 2, note: "Hunts drowned and guardians. No unique drop." },
  Bat: { impact: 1, note: "No significant effect on gameplay." },
  Camel: { impact: 3, note: "Two-rider mount. Other mounts still work." },
  "Camel Husk": { impact: 1, note: "No significant effect on gameplay. Mount and husk jockeys only." },
  Cat: { impact: 4, note: "Scares creepers and phantoms. Morning gifts." },
  Chicken: { impact: 5, note: "Eggs and feathers. Feathers matter for arrows." },
  Cod: { impact: 4, note: "Food." },
  "Copper Golem": { impact: 3, note: "Sorts copper chests. Storage still works by hand." },
  Cow: { impact: 6, note: "Milk and leather. Leather is the usual path to books and enchanting." },
  Donkey: { impact: 4, note: "Chest mount. Other storage and mounts remain." },
  Frog: { impact: 3, note: "Eats magma cubes for froglights. Froglights are decorative light." },
  "Glow Squid": { impact: 2, note: "Glow ink for glowing signs and frames. Cosmetic." },
  "Happy Ghast": { impact: 3, note: "Flying mount. Other travel remains." },
  Horse: { impact: 4, note: "Rideable mount. Other travel remains." },
  Mooshroom: { impact: 3, note: "Mushroom stew. Suspicious stew." },
  Mule: { impact: 4, note: "Chest mount. Other storage and mounts remain." },
  Ocelot: { impact: 2, note: "Scares creepers. No unique drop." },
  Parrot: { impact: 1, note: "Imitates nearby mobs. No unique drop." },
  Pig: { impact: 3, note: "Food and a saddle mount. Other food remains." },
  Rabbit: { impact: 3, note: "Hide and rabbit's foot. Jump boost is optional." },
  Salmon: { impact: 4, note: "Food." },
  Sheep: { impact: 7, note: "Wool and beds. Beds skip night." },
  "Skeleton Horse": { impact: 1, note: "Skeleton trap mount. No unique drop." },
  Sniffer: { impact: 2, note: "Torchflower seeds and pitcher pods. Decorative plants." },
  "Snow Golem": { impact: 2, note: "Throws snowballs and leaves snow. No progression drop." },
  Squid: { impact: 4, note: "Ink sacs for books and black dye. In Java, squid are the survival source. Fishing ink is rare." },
  Strider: { impact: 4, note: "Walks on lava. Nether travel is harder without it, still possible." },
  "Sulfur Cube": { impact: 2, note: "Absorbs a block. No progression drop." },
  Tadpole: { impact: 1, note: "Grows into a frog. No drop of its own." },
  "Tropical Fish": { impact: 2, note: "Bucket fish and food." },
  Turtle: { impact: 3, note: "Scutes for the turtle helmet. Water breathing helmet is optional." },
  Villager: { impact: 7, note: "Trading and village jobs. You can still reach the End without trading." },
  "Wandering Trader": { impact: 3, note: "Traveling trades. Villagers still trade." },
  "Zombie Horse": { impact: 1, note: "No significant effect on gameplay. Mount only." },
  Bee: { impact: 4, note: "Honey and honeycomb. Useful, not a progression gate." },
  "Cave Spider": { impact: 4, note: "Poison. String and spider eyes." },
  Dolphin: { impact: 3, note: "Dolphin's Grace. Optional swim boost." },
  Drowned: { impact: 5, note: "Tridents. Can hold nautilus shells. Tridents are optional combat, not an End gate." },
  Enderman: { impact: 9, note: "Ender pearls. Eyes of ender need pearls. Guard barter can also give pearls." },
  Fox: { impact: 1, note: "Holds items. No unique drop." },
  Goat: { impact: 2, note: "Goat horns. Cosmetic sound items." },
  "Iron Golem": { impact: 3, note: "Village defense and iron. Iron is also mined." },
  Llama: { impact: 3, note: "Caravan storage. Other storage remains." },
  Nautilus: { impact: 5, note: "Nautilus shells for conduits. Shells also come from fishing." },
  Panda: { impact: 2, note: "Bamboo and occasional slimeballs. No progression gate." },
  Piglin: { impact: 7, note: "Gold bartering. Can give ender pearls, fire charges, and other Nether goods." },
  "Polar Bear": { impact: 1, note: "No unique drop." },
  Pufferfish: { impact: 3, note: "Water breathing potions. Optional underwater help." },
  Spider: { impact: 6, note: "String and spider eyes. String matters for bows." },
  "Trader Llama": { impact: 1, note: "Follows the wandering trader. No unique drop." },
  Wolf: { impact: 3, note: "Tameable helper and wolf armor. Optional." },
  "Zombie Nautilus": { impact: 1, note: "Mount for drowned. No unique drop." },
  "Zombified Piglin": { impact: 3, note: "Gold nuggets. Gold is also mined." },
  Blaze: { impact: 10, note: "Only source of blaze rods. Brewing and eyes of ender. Hard to reach the End without them." },
  Bogged: { impact: 3, note: "Poison arrows. Shearable blooms." },
  Breeze: { impact: 4, note: "Only source of breeze rods for the mace and wind charges. The mace is optional." },
  Creaking: { impact: 2, note: "Tied to the creaking heart. Resin clumps." },
  Creeper: { impact: 6, note: "Gunpowder for TNT and fireworks. Ghasts and witches also drop gunpowder." },
  "Elder Guardian": { impact: 3, note: "Wet sponge. Mining fatigue. Tide trim." },
  Endermite: { impact: 1, note: "No significant effect on gameplay." },
  Evoker: { impact: 6, note: "Only source of the totem of undying. Totems are optional survival insurance." },
  Frostbite: { impact: 3, note: "Ice balls. Freezing effect. No unique craft item." },
  Ghast: { impact: 6, note: "Ghast tears for regeneration and end crystals. End crystals respawn the dragon." },
  Guardian: { impact: 4, note: "Prismarine shards and crystals. Optional building and sea lanterns." },
  Hoglin: { impact: 3, note: "Pork and leather in the Nether. Overworld food and leather remain." },
  Husk: { impact: 3, note: "A hit gives Hunger." },
  "Magma Cube": { impact: 5, note: "Magma cream for fire resistance. Cream can also be crafted from slime and blaze powder." },
  Parched: { impact: 3, note: "Weakness arrows." },
  Phantom: { impact: 5, note: "Phantom membranes repair elytra. Elytra is optional late travel." },
  "Piglin Brute": { impact: 1, note: "Bastion guard. No unique drop." },
  Pillager: { impact: 3, note: "Raids and ominous bottles. Raid loot is optional." },
  Ravager: { impact: 3, note: "Raid beast. Saddles also come from fishing and chests." },
  Shulker: { impact: 6, note: "Only source of shulker shells. Shulker boxes are optional storage." },
  Silverfish: { impact: 1, note: "Hides in infested blocks. No significant effect on gameplay." },
  Skeleton: { impact: 6, note: "Bones and arrows. Music discs if a creeper is hit by a skeleton." },
  Slime: { impact: 6, note: "Slimeballs for sticky pistons, leads, and magma cream." },
  Stray: { impact: 3, note: "Slowness arrows." },
  Vex: { impact: 1, note: "Summoned by evokers. No unique drop." },
  Vindicator: { impact: 3, note: "Raid axe attacker. No unique craft item." },
  Warden: { impact: 3, note: "Sculk catalyst. Optional sculk spreading." },
  Witch: { impact: 3, note: "Potion ingredients. Most of those items have other sources." },
  "Wither Skeleton": { impact: 9, note: "Only source of wither skeleton skulls. Three skulls summon the wither." },
  Zoglin: { impact: 1, note: "No significant effect on gameplay." },
  Zombie: { impact: 3, note: "Rotten flesh and rare iron. Can infect villagers." },
  "Zombie Villager": { impact: 4, note: "Cure loop for cheaper trades. Villagers still trade." },
  "Ender Dragon": { impact: 10, note: "End fight, dragon egg, and exit portal." },
  Wither: { impact: 8, note: "Only source of the nether star. Beacons are optional late-game power." },
};

export function dropOf(name: string): DropInfo {
  return dropImpact[name] ?? { impact: 1, note: "No drop rating yet." };
}

export function mobsForGroup(group: string): Mob[] {
  if (group === "dropped") return mobs.filter((mob) => isDropped(mob.current));
  const listed = listedMobs();
  if (group === "renamed" || group === "changed") return listed.filter((mob) => isChanged(mob) || groupChanged(mob));
  if (group === "gate" || group === "unique") return listed.filter((mob) => dropOf(mob.current).impact >= 9);
  if (group === "hostile-state") return listed.filter((mob) => mob.hostile !== "None");
  if (group === "unchosen") return listed.filter((mob) => isUnchosenHostile(mob));
  if (group === "hostile") {
    return listed.filter((mob) => mob.group === "Hostile" || vanillaGroupOf(mob) === "Hostile");
  }
  return listed.filter((mob) => mob.group.toLowerCase() === group);
}

export function isUnchosenHostile(mob: Mob): boolean {
  return mob.group === "Hostile" && !isDropped(mob.current) && !relationsFor(mob.current).includes("illager");
}

export function sortMobs(list: Mob[], key: string): Mob[] {
  const copy = [...list];
  copy.sort((a, b) => {
    if (key === "name") return a.current.localeCompare(b.current);
    if (key === "proposed") return a.proposed.localeCompare(b.proposed) || a.current.localeCompare(b.current);
    if (key === "concept") return a.concept.localeCompare(b.concept) || a.current.localeCompare(b.current);
    if (key === "role") return a.role.localeCompare(b.role) || a.current.localeCompare(b.current);
    if (key === "hostile") return a.hostile.localeCompare(b.hostile) || a.current.localeCompare(b.current);
    if (key === "group") return a.group.localeCompare(b.group) || a.current.localeCompare(b.current);
    if (key === "impact") return dropOf(b.current).impact - dropOf(a.current).impact || a.current.localeCompare(b.current);
    return b.creep - a.creep || a.current.localeCompare(b.current);
  });
  return copy;
}
