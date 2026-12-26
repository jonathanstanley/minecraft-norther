export type MobGroup = "Passive" | "Neutral" | "Hostile" | "Boss" | "Unused";

export type Mob = {
  current: string;
  proposed: string;
  concept: string;
  role: string;
  creep: number;
  group: MobGroup;
};

export const mobs: Mob[] = [
  { current: "Allay", proposed: "", concept: "", role: "Finds and brings matching items.", creep: 2, group: "Passive" },
  { current: "Armadillo", proposed: "", concept: "", role: "Only source of armadillo scutes. Wolf armor.", creep: 0, group: "Passive" },
  { current: "Axolotl", proposed: "", concept: "", role: "Hunts drowned and guardians. Plays dead.", creep: 0, group: "Passive" },
  { current: "Bat", proposed: "", concept: "", role: "", creep: 6, group: "Passive" },
  { current: "Camel", proposed: "", concept: "", role: "Two riders.", creep: 0, group: "Passive" },
  { current: "Camel Husk", proposed: "Toy Camel", concept: "Same mount. Toy camel, not undead. Same husk jockeys.", role: "Undead camel mount. Husk jockeys.", creep: 7, group: "Passive" },
  { current: "Cat", proposed: "", concept: "", role: "Scares creepers and phantoms. Morning gifts.", creep: 0, group: "Passive" },
  { current: "Chicken", proposed: "", concept: "", role: "Eggs and feathers.", creep: 0, group: "Passive" },
  { current: "Cod", proposed: "", concept: "", role: "", creep: 0, group: "Passive" },
  { current: "Copper Golem", proposed: "", concept: "", role: "Sorts items from copper chests.", creep: 1, group: "Passive" },
  { current: "Cow", proposed: "", concept: "", role: "Milk and leather.", creep: 0, group: "Passive" },
  { current: "Donkey", proposed: "", concept: "", role: "Chest mount.", creep: 0, group: "Passive" },
  { current: "Frog", proposed: "", concept: "", role: "Eats magma cubes for froglights.", creep: 0, group: "Passive" },
  { current: "Glow Squid", proposed: "", concept: "", role: "Glow ink sacs.", creep: 1, group: "Passive" },
  { current: "Happy Ghast", proposed: "", concept: "", role: "Rideable flying mount.", creep: 2, group: "Passive" },
  { current: "Horse", proposed: "", concept: "", role: "Rideable mount.", creep: 0, group: "Passive" },
  { current: "Mooshroom", proposed: "", concept: "", role: "Mushroom stew. Suspicious stew.", creep: 1, group: "Passive" },
  { current: "Mule", proposed: "", concept: "", role: "Chest mount.", creep: 0, group: "Passive" },
  { current: "Ocelot", proposed: "", concept: "", role: "Scares creepers.", creep: 0, group: "Passive" },
  { current: "Parrot", proposed: "", concept: "", role: "Imitates nearby mobs.", creep: 0, group: "Passive" },
  { current: "Pig", proposed: "", concept: "", role: "Rideable with saddle and carrot on a stick.", creep: 0, group: "Passive" },
  { current: "Rabbit", proposed: "", concept: "", role: "Rabbit hide and rabbit's foot.", creep: 0, group: "Passive" },
  { current: "Salmon", proposed: "", concept: "", role: "", creep: 0, group: "Passive" },
  { current: "Sheep", proposed: "", concept: "", role: "Wool.", creep: 0, group: "Passive" },
  { current: "Skeleton Horse", proposed: "Toy Horse", concept: "Same trap horse. Wooden toy, not bones.", role: "Skeleton trap mount.", creep: 7, group: "Passive" },
  { current: "Sniffer", proposed: "", concept: "", role: "Only source of torchflower seeds and pitcher pods.", creep: 1, group: "Passive" },
  { current: "Snow Golem", proposed: "", concept: "", role: "Throws snowballs. Leaves snow.", creep: 1, group: "Passive" },
  { current: "Squid", proposed: "", concept: "", role: "Ink sacs.", creep: 1, group: "Passive" },
  { current: "Strider", proposed: "Snow Strider", concept: "Same lava walker. Winter coat.", role: "Walks on lava. Rideable.", creep: 2, group: "Passive" },
  { current: "Sulfur Cube", proposed: "", concept: "", role: "Absorbs a block.", creep: 2, group: "Passive" },
  { current: "Tadpole", proposed: "", concept: "", role: "Grows into a frog.", creep: 0, group: "Passive" },
  { current: "Tropical Fish", proposed: "", concept: "", role: "", creep: 0, group: "Passive" },
  { current: "Turtle", proposed: "", concept: "", role: "Turtle scutes. Turtle helmet.", creep: 0, group: "Passive" },
  { current: "Villager", proposed: "", concept: "", role: "Trading and village jobs.", creep: 0, group: "Passive" },
  { current: "Wandering Trader", proposed: "", concept: "", role: "Traveling trades.", creep: 0, group: "Passive" },
  { current: "Zombie Horse", proposed: "Toy Unicorn", concept: "Same mount and spawn. Unicorn look only. No new horn attack.", role: "Undead horse mount.", creep: 7, group: "Passive" },
  { current: "Bee", proposed: "", concept: "", role: "Honey and honeycomb.", creep: 1, group: "Neutral" },
  { current: "Cave Spider", proposed: "Young Raccoon", concept: "Same cave climber and poison. Smaller raccoon.", role: "Poison. String and spider eyes.", creep: 7, group: "Neutral" },
  { current: "Dolphin", proposed: "", concept: "", role: "Dolphin's Grace.", creep: 0, group: "Neutral" },
  { current: "Drowned", proposed: "Sailor", concept: "Same water hunter and trident. Sailor costume, not undead.", role: "Tridents. Can hold nautilus shells.", creep: 8, group: "Neutral" },
  { current: "Enderman", proposed: "Spaceman", concept: "Already said. Tall figure who does not want to be looked at.", role: "Ender pearls. Eyes of ender.", creep: 6, group: "Neutral" },
  { current: "Fox", proposed: "", concept: "", role: "Holds and drops items.", creep: 1, group: "Neutral" },
  { current: "Goat", proposed: "", concept: "", role: "Goat horns.", creep: 1, group: "Neutral" },
  { current: "Iron Golem", proposed: "", concept: "", role: "Village defense. Iron ingots.", creep: 2, group: "Neutral" },
  { current: "Llama", proposed: "", concept: "", role: "Caravan. Chest storage.", creep: 1, group: "Neutral" },
  { current: "Nautilus", proposed: "", concept: "", role: "Underwater mount. Rare nautilus shells.", creep: 1, group: "Neutral" },
  { current: "Panda", proposed: "", concept: "", role: "Bamboo. Weak pandas can sneeze slimeballs.", creep: 1, group: "Neutral" },
  { current: "Piglin", proposed: "Workshop Elf", concept: "Already said elves or snowmen. Same gold rule.", role: "Barters gold.", creep: 4, group: "Neutral" },
  { current: "Polar Bear", proposed: "", concept: "", role: "", creep: 1, group: "Neutral" },
  { current: "Pufferfish", proposed: "", concept: "", role: "Pufferfish for water breathing potions.", creep: 1, group: "Neutral" },
  { current: "Spider", proposed: "Raccoon", concept: "Already said. Same climb and night chase.", role: "String and spider eyes.", creep: 6, group: "Neutral" },
  { current: "Trader Llama", proposed: "", concept: "", role: "Follows the wandering trader.", creep: 1, group: "Neutral" },
  { current: "Wolf", proposed: "", concept: "", role: "Tameable. Wolf armor.", creep: 1, group: "Neutral" },
  { current: "Zombie Nautilus", proposed: "Toy Nautilus", concept: "Same ridden mount. Toy nautilus, not undead.", role: "Mount for drowned.", creep: 7, group: "Neutral" },
  { current: "Zombified Piglin", proposed: "Snowy Elf", concept: "Frostbitten elf was rejected. Same group-anger rule.", role: "Gold nuggets.", creep: 8, group: "Neutral" },
  { current: "Blaze", proposed: "Jack Frost", concept: "Already said. Same shots. Ice instead of fire.", role: "Only source of blaze rods. Brewing and eyes of ender.", creep: 7, group: "Hostile" },
  { current: "Bogged", proposed: "Holly Archer", concept: "Same poison arrows. Skeleton costume with holly.", role: "Poison arrows. Shearable mushrooms.", creep: 8, group: "Hostile" },
  { current: "Breeze", proposed: "Snow Flurry", concept: "Same wind shots. Soft winter wind, not a ghost.", role: "Only source of breeze rods. Mace and wind charges.", creep: 3, group: "Hostile" },
  { current: "Creaking", proposed: "Wooden Toy", concept: "Same look-away movement. Toy that freezes when watched.", role: "Tied to the creaking heart. Resin clumps.", creep: 7, group: "Hostile" },
  { current: "Creeper", proposed: "Skunk", concept: "Already said. Same fuse and blast. Stink instead of hiss.", role: "Gunpowder. Music discs if killed by a skeleton.", creep: 8, group: "Hostile" },
  { current: "Elder Guardian", proposed: "Frost Narwhal", concept: "Same mining fatigue and monument fight.", role: "Wet sponge. Mining fatigue. Tide trim.", creep: 6, group: "Hostile" },
  { current: "Endermite", proposed: "Snow Mite", concept: "Same pearl spawn and short life.", role: "", creep: 5, group: "Hostile" },
  { current: "Evoker", proposed: "Nutcracker Captain", concept: "Same fangs, vexes, and totem.", role: "Only source of the totem of undying.", creep: 8, group: "Hostile" },
  { current: "Frostbite", proposed: "Snowball Kid", concept: "Frostbite as a name was rejected. Same ice balls and freezing.", role: "Ice balls. Freezing effect.", creep: 8, group: "Hostile" },
  { current: "Ghast", proposed: "Cloud Puff", concept: "Same flying blast. Cloud, not a ghost.", role: "Ghast tears. Regeneration and end crystals.", creep: 7, group: "Hostile" },
  { current: "Guardian", proposed: "Ice Fish", concept: "Same laser and monument.", role: "Prismarine shards and crystals.", creep: 5, group: "Hostile" },
  { current: "Hoglin", proposed: "Snow Hog", concept: "Same charge and breeding.", role: "Pork and leather in the Nether.", creep: 4, group: "Hostile" },
  { current: "Husk", proposed: "Desert Walker", concept: "Same desert night walker. Same hunger on hit.", role: "Hunger on hit.", creep: 8, group: "Hostile" },
  { current: "Magma Cube", proposed: "Hail Cube", concept: "Same split and bounce. Ice instead of magma.", role: "Magma cream. Frogs make froglights.", creep: 5, group: "Hostile" },
  { current: "Parched", proposed: "Desert Archer", concept: "Same desert archer and weakness arrows.", role: "Weakness arrows.", creep: 8, group: "Hostile" },
  { current: "Phantom", proposed: "Owl", concept: "Same sleepless-night dive. Real night bird.", role: "Phantom membranes. Elytra repair.", creep: 8, group: "Hostile" },
  { current: "Piglin Brute", proposed: "Nutcracker Guard", concept: "Same bastion guard. Ignores gold.", role: "Bastion guard.", creep: 5, group: "Hostile" },
  { current: "Pillager", proposed: "Snowball Raider", concept: "Same crossbow and raids.", role: "Raids. Ominous bottles from captains.", creep: 6, group: "Hostile" },
  { current: "Ravager", proposed: "Sled Beast", concept: "Same raid mount.", role: "Raid beast. Saddle.", creep: 6, group: "Hostile" },
  { current: "Shulker", proposed: "Gift Box", concept: "Same shells and levitation.", role: "Only source of shulker shells.", creep: 4, group: "Hostile" },
  { current: "Silverfish", proposed: "Silverfish", concept: "Real tiny bug. Soften the swarm look if needed.", role: "Hides in infested blocks.", creep: 4, group: "Hostile" },
  { current: "Skeleton", proposed: "Nutcracker Archer", concept: "Same bow. Toy soldier, not bones.", role: "Bones and arrows.", creep: 9, group: "Hostile" },
  { current: "Slime", proposed: "Slime", concept: "Already said to keep. Mild fantasy, not evil.", role: "Slimeballs.", creep: 3, group: "Hostile" },
  { current: "Stray", proposed: "Snowy Lookout", concept: "Same slowness arrows.", role: "Slowness arrows.", creep: 8, group: "Hostile" },
  { current: "Vex", proposed: "Tin Sprite", concept: "Same flying summon.", role: "Summoned by evokers.", creep: 8, group: "Hostile" },
  { current: "Vindicator", proposed: "Toy Soldier", concept: "Same axe and raids.", role: "Raid axe attacker.", creep: 7, group: "Hostile" },
  { current: "Warden", proposed: "Cave Guardian", concept: "Same vibration hunt. Guardian, not a horror monster.", role: "Sculk catalyst.", creep: 8, group: "Hostile" },
  { current: "Witch", proposed: "Winter Herbalist", concept: "Same potions. Listed as imaginary evil to replace.", role: "Potion ingredients.", creep: 9, group: "Hostile" },
  { current: "Wither Skeleton", proposed: "Nutcracker Royal Guard", concept: "Already said. Same sword and wither effect.", role: "Wither skeleton skulls. Needed to summon the wither.", creep: 10, group: "Hostile" },
  { current: "Zoglin", proposed: "Toy Hog", concept: "Same rampage after leaving the dimension. Toy hog look only.", role: "", creep: 8, group: "Hostile" },
  { current: "Zombie", proposed: "Night Walker", concept: "Same night chase. Costume only. Can still infect villagers.", role: "Can infect villagers.", creep: 8, group: "Hostile" },
  { current: "Zombie Villager", proposed: "Toy Villager", concept: "Same cure loop. Toy villager look only.", role: "Can be cured back into a villager.", creep: 8, group: "Hostile" },
  { current: "Ender Dragon", proposed: "Aurora Dragon", concept: "Same End fight.", role: "End fight. Dragon egg. Exit portal.", creep: 6, group: "Boss" },
  { current: "Wither", proposed: "Frost King", concept: "Same summon and star. Listed as something to remove as imaginary evil.", role: "Only source of the nether star. Beacons.", creep: 10, group: "Boss" },
  { current: "Giant", proposed: "Giant Nutcracker", concept: "Unused giant zombie. Same unused body, toy costume.", role: "", creep: 8, group: "Unused" },
  { current: "Illusioner", proposed: "Toy Illusionist", concept: "Unused illager. Same unused spells.", role: "", creep: 8, group: "Unused" },
];

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export function sortMobs(list: Mob[], key: string): Mob[] {
  const copy = [...list];
  copy.sort((a, b) => {
    if (key === "name") return a.current.localeCompare(b.current);
    if (key === "proposed") return a.proposed.localeCompare(b.proposed) || a.current.localeCompare(b.current);
    if (key === "concept") return a.concept.localeCompare(b.concept) || a.current.localeCompare(b.current);
    if (key === "role") return a.role.localeCompare(b.role) || a.current.localeCompare(b.current);
    if (key === "group") return a.group.localeCompare(b.group) || a.current.localeCompare(b.current);
    return b.creep - a.creep || a.current.localeCompare(b.current);
  });
  return copy;
}
