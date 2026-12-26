export type MobGroup = "Passive" | "Neutral" | "Hostile" | "Boss" | "Unused";

export type Mob = {
  current: string;
  proposed: string;
  concept: string;
  role: string;
  hostile: string;
  creep: number;
  group: MobGroup;
};

export const mobs: Mob[] = [
  { current: "Allay", proposed: "", concept: "", role: "Finds and brings matching items.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Armadillo", proposed: "", concept: "", role: "Only source of armadillo scutes. Wolf armor.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Axolotl", proposed: "", concept: "", role: "Hunts drowned and guardians. Plays dead.", hostile: "Hunts drowned and guardians. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Bat", proposed: "", concept: "", role: "", hostile: "None", creep: 6, group: "Passive" },
  { current: "Camel", proposed: "", concept: "", role: "Two riders.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Camel Husk", proposed: "Toy Camel", concept: "Same mount. Toy camel. Same husk jockeys.", role: "Undead camel mount. Husk jockeys.", hostile: "None as a mount. Husk jockeys still attack.", creep: 7, group: "Passive" },
  { current: "Cat", proposed: "", concept: "", role: "Scares creepers and phantoms. Morning gifts.", hostile: "Hunts rabbits and baby turtles. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Chicken", proposed: "", concept: "", role: "Eggs and feathers.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Cod", proposed: "", concept: "", role: "", hostile: "None", creep: 0, group: "Passive" },
  { current: "Copper Golem", proposed: "", concept: "", role: "Sorts items from copper chests.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Cow", proposed: "", concept: "", role: "Milk and leather.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Donkey", proposed: "", concept: "", role: "Chest mount.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Frog", proposed: "", concept: "", role: "Eats magma cubes for froglights.", hostile: "Hunts small slimes and magma cubes. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Glow Squid", proposed: "", concept: "", role: "Glow ink sacs.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Happy Ghast", proposed: "", concept: "", role: "Rideable flying mount.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Horse", proposed: "", concept: "", role: "Rideable mount.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Mooshroom", proposed: "", concept: "", role: "Mushroom stew. Suspicious stew.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Mule", proposed: "", concept: "", role: "Chest mount.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Ocelot", proposed: "", concept: "", role: "Scares creepers.", hostile: "Hunts chickens and baby turtles. Does not attack the player.", creep: 0, group: "Passive" },
  { current: "Parrot", proposed: "", concept: "", role: "Imitates nearby mobs.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Pig", proposed: "", concept: "", role: "Rideable with saddle and carrot on a stick.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Rabbit", proposed: "", concept: "", role: "Rabbit hide and rabbit's foot.", hostile: "None, except the killer bunny.", creep: 0, group: "Passive" },
  { current: "Salmon", proposed: "", concept: "", role: "", hostile: "None", creep: 0, group: "Passive" },
  { current: "Sheep", proposed: "", concept: "", role: "Wool.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Skeleton Horse", proposed: "Toy Horse", concept: "Same trap horse. Wooden toy, not bones.", role: "Skeleton trap mount.", hostile: "Trap riders attack. The horse itself does not.", creep: 7, group: "Passive" },
  { current: "Sniffer", proposed: "", concept: "", role: "Only source of torchflower seeds and pitcher pods.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Snow Golem", proposed: "", concept: "", role: "Throws snowballs. Leaves snow.", hostile: "Throws snowballs at monsters. Snowballs knock back and do not damage most mobs.", creep: 1, group: "Passive" },
  { current: "Squid", proposed: "", concept: "", role: "Ink sacs.", hostile: "None", creep: 1, group: "Passive" },
  { current: "Strider", proposed: "Snow Strider", concept: "Same lava walker. Winter coat.", role: "Walks on lava. Rideable.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Sulfur Cube", proposed: "", concept: "", role: "Absorbs a block.", hostile: "None", creep: 2, group: "Passive" },
  { current: "Tadpole", proposed: "", concept: "", role: "Grows into a frog.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Tropical Fish", proposed: "", concept: "", role: "", hostile: "None", creep: 0, group: "Passive" },
  { current: "Turtle", proposed: "", concept: "", role: "Turtle scutes. Turtle helmet.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Villager", proposed: "", concept: "", role: "Trading and village jobs.", hostile: "None", creep: 0, group: "Passive" },
  { current: "Wandering Trader", proposed: "", concept: "", role: "Traveling trades.", hostile: "None. Trader llamas defend the trader.", creep: 0, group: "Passive" },
  { current: "Zombie Horse", proposed: "Toy Unicorn", concept: "Same mount and spawn. Unicorn look only. No new horn attack.", role: "Undead horse mount.", hostile: "None as a mount.", creep: 7, group: "Passive" },
  { current: "Bee", proposed: "", concept: "", role: "Honey and honeycomb.", hostile: "Attacks if hit, if the hive is broken, or if honey is taken without a campfire. Stings once.", creep: 1, group: "Neutral" },
  { current: "Cave Spider", proposed: "Young Raccoon", concept: "Same cave climber and poison. Smaller raccoon.", role: "Poison. String and spider eyes.", hostile: "Hostile in the dark. Neutral in light unless already angry. Poison on Normal and Hard.", creep: 7, group: "Neutral" },
  { current: "Dolphin", proposed: "", concept: "", role: "Dolphin's Grace.", hostile: "If one dolphin is hit, nearby dolphins attack.", creep: 0, group: "Neutral" },
  { current: "Drowned", proposed: "Toy Sailor", concept: "Same water hunter and trident. Toy sailor.", role: "Tridents. Can hold nautilus shells.", hostile: "Hostile in water by day. Hostile on land at night.", creep: 8, group: "Neutral" },
  { current: "Enderman", proposed: "Spaceman", concept: "Already said. Tall figure who does not want to be looked at.", role: "Ender pearls. Eyes of ender.", hostile: "Attacks if looked at or hit.", creep: 6, group: "Neutral" },
  { current: "Fox", proposed: "", concept: "", role: "Holds and drops items.", hostile: "Hunts chickens, rabbits, fish, and baby turtles. Defends a trusted player. Does not attack the player when hit.", creep: 1, group: "Neutral" },
  { current: "Goat", proposed: "", concept: "", role: "Goat horns.", hostile: "Rams players and mobs. Does not fight back when hit.", creep: 1, group: "Neutral" },
  { current: "Iron Golem", proposed: "", concept: "", role: "Village defense. Iron ingots.", hostile: "Attacks monsters. Attacks the player if the player hurts villagers or the golem.", creep: 2, group: "Neutral" },
  { current: "Llama", proposed: "", concept: "", role: "Caravan. Chest storage.", hostile: "Spits if hit.", creep: 1, group: "Neutral" },
  { current: "Nautilus", proposed: "", concept: "", role: "Underwater mount. Rare nautilus shells.", hostile: "Hunts pufferfish. Dashes if hit.", creep: 1, group: "Neutral" },
  { current: "Panda", proposed: "", concept: "", role: "Bamboo. Weak pandas can sneeze slimeballs.", hostile: "Bites if hit. Aggressive pandas keep attacking.", creep: 1, group: "Neutral" },
  { current: "Piglin", proposed: "Workshop Elf", concept: "Already said elves or snowmen. Same gold rule.", role: "Barters gold.", hostile: "Hostile unless the player wears gold. Also if a chest is opened or gold is mined nearby.", creep: 4, group: "Neutral" },
  { current: "Polar Bear", proposed: "", concept: "", role: "", hostile: "Attacks if hit. Adults attack if a cub is nearby or hurt.", creep: 1, group: "Neutral" },
  { current: "Pufferfish", proposed: "", concept: "", role: "Pufferfish for water breathing potions.", hostile: "Inflates and poisons if a player or mob comes close.", creep: 1, group: "Neutral" },
  { current: "Spider", proposed: "Raccoon", concept: "Already said. Same climb and night chase.", role: "String and spider eyes.", hostile: "Hostile in the dark. Neutral in light unless already angry.", creep: 6, group: "Neutral" },
  { current: "Trader Llama", proposed: "", concept: "", role: "Follows the wandering trader.", hostile: "Spits if the trader or the llama is hit.", creep: 1, group: "Neutral" },
  { current: "Wolf", proposed: "", concept: "", role: "Tameable. Wolf armor.", hostile: "Wild wolves pack-attack if one is hit. Hunts sheep, rabbits, foxes, and some monsters.", creep: 1, group: "Neutral" },
  { current: "Zombie Nautilus", proposed: "Toy Nautilus", concept: "Same ridden mount. Toy nautilus.", role: "Mount for drowned.", hostile: "Dashes if hit. Hostile while a drowned is riding.", creep: 7, group: "Neutral" },
  { current: "Zombified Piglin", proposed: "Toy Elf", concept: "Same group-anger rule. Toy elf.", role: "Gold nuggets.", hostile: "If one is hit, nearby toy elves join the attack.", creep: 8, group: "Neutral" },
  { current: "Blaze", proposed: "Jack Frost", concept: "Already said. Same shots. Ice instead of fire.", role: "Only source of blaze rods. Brewing and eyes of ender.", hostile: "Always hostile.", creep: 7, group: "Hostile" },
  { current: "Bogged", proposed: "Holly Archer", concept: "Same poison arrows. Skeleton costume with holly.", role: "Poison arrows. Shearable mushrooms.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Breeze", proposed: "Snow Flurry", concept: "Same wind shots. Soft winter wind, not a ghost.", role: "Only source of breeze rods. Mace and wind charges.", hostile: "Always hostile.", creep: 3, group: "Hostile" },
  { current: "Creaking", proposed: "Wooden Toy", concept: "Same look-away movement. Toy that freezes when watched.", role: "Tied to the creaking heart. Resin clumps.", hostile: "Always hostile while the heart is active.", creep: 7, group: "Hostile" },
  { current: "Creeper", proposed: "Skunk", concept: "Already said. Same fuse and blast. Stink instead of hiss.", role: "Gunpowder. Music discs if killed by a skeleton.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Elder Guardian", proposed: "Frost Narwhal", concept: "Same mining fatigue and monument fight.", role: "Wet sponge. Mining fatigue. Tide trim.", hostile: "Always hostile.", creep: 6, group: "Hostile" },
  { current: "Endermite", proposed: "Snow Mite", concept: "Same pearl spawn and short life.", role: "", hostile: "Always hostile.", creep: 5, group: "Hostile" },
  { current: "Evoker", proposed: "Politician", concept: "Same fangs, vexes, and totem. Politician costume, not a spellcaster.", role: "Only source of the totem of undying.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Frostbite", proposed: "Snowball Kid", concept: "Frostbite as a name was rejected. Same ice balls and freezing.", role: "Ice balls. Freezing effect.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Ghast", proposed: "Cloud Puff", concept: "Same flying blast. Cloud, not a ghost.", role: "Ghast tears. Regeneration and end crystals.", hostile: "Always hostile.", creep: 7, group: "Hostile" },
  { current: "Guardian", proposed: "Ice Fish", concept: "Same laser and monument.", role: "Prismarine shards and crystals.", hostile: "Always hostile.", creep: 5, group: "Hostile" },
  { current: "Hoglin", proposed: "Snow Hog", concept: "Same charge and breeding.", role: "Pork and leather in the Nether.", hostile: "Always hostile.", creep: 4, group: "Hostile" },
  { current: "Husk", proposed: "Toy Desert Walker", concept: "Same desert night walker. Same hunger on hit.", role: "Hunger on hit.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Magma Cube", proposed: "Hail Cube", concept: "Same split and bounce. Ice instead of magma.", role: "Magma cream. Frogs make froglights.", hostile: "Always hostile.", creep: 5, group: "Hostile" },
  { current: "Parched", proposed: "Desert Archer", concept: "Same desert archer and weakness arrows.", role: "Weakness arrows.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Phantom", proposed: "Owl", concept: "Same sleepless-night dive. Real night bird.", role: "Phantom membranes. Elytra repair.", hostile: "Hostile if the player has not slept.", creep: 8, group: "Hostile" },
  { current: "Piglin Brute", proposed: "Nutcracker Guard", concept: "Same bastion guard. Ignores gold.", role: "Bastion guard.", hostile: "Always hostile. Gold does not calm it.", creep: 5, group: "Hostile" },
  { current: "Pillager", proposed: "Snowball Raider", concept: "Same crossbow and raids.", role: "Raids. Ominous bottles from captains.", hostile: "Always hostile.", creep: 6, group: "Hostile" },
  { current: "Ravager", proposed: "Sled Beast", concept: "Same raid mount.", role: "Raid beast. Saddle.", hostile: "Always hostile.", creep: 6, group: "Hostile" },
  { current: "Shulker", proposed: "Gift Box", concept: "Same shells and levitation.", role: "Only source of shulker shells.", hostile: "Always hostile.", creep: 4, group: "Hostile" },
  { current: "Silverfish", proposed: "Silverfish", concept: "Real tiny bug. Soften the swarm look if needed.", role: "Hides in infested blocks.", hostile: "Always hostile.", creep: 4, group: "Hostile" },
  { current: "Skeleton", proposed: "Nutcracker Archer", concept: "Same bow. Toy soldier, not bones.", role: "Bones and arrows.", hostile: "Always hostile.", creep: 9, group: "Hostile" },
  { current: "Slime", proposed: "Slime", concept: "Already said to keep. Mild fantasy, not evil.", role: "Slimeballs.", hostile: "Always hostile.", creep: 3, group: "Hostile" },
  { current: "Stray", proposed: "Snowy Lookout", concept: "Same slowness arrows.", role: "Slowness arrows.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Vex", proposed: "", concept: "Kept. Hostile, but not innately evil or creepy.", role: "Summoned by evokers.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Vindicator", proposed: "Toy Soldier", concept: "Same axe and raids.", role: "Raid axe attacker.", hostile: "Always hostile.", creep: 7, group: "Hostile" },
  { current: "Warden", proposed: "Cave Guardian", concept: "Same vibration hunt. Guardian, not a horror monster.", role: "Sculk catalyst.", hostile: "Always hostile. Hunts by sound and vibration.", creep: 8, group: "Hostile" },
  { current: "Witch", proposed: "Bureaucrat", concept: "Same bottles and drinks. Bureaucrat costume, not a spellcaster.", role: "Potion ingredients.", hostile: "Always hostile.", creep: 9, group: "Hostile" },
  { current: "Wither Skeleton", proposed: "Nutcracker Royal Guard", concept: "Already said. Same sword and wither effect.", role: "Wither skeleton skulls. Needed to summon the wither.", hostile: "Always hostile.", creep: 10, group: "Hostile" },
  { current: "Zoglin", proposed: "Toy Hog", concept: "Same rampage after leaving the dimension. Toy hog look only.", role: "", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Zombie", proposed: "Toy Walker", concept: "Same night chase. Toy walker. Can still infect villagers.", role: "Can infect villagers.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Zombie Villager", proposed: "Toy Villager", concept: "Same cure loop. Toy villager look only.", role: "Can be cured back into a villager.", hostile: "Always hostile.", creep: 8, group: "Hostile" },
  { current: "Ender Dragon", proposed: "Aurora Dragon", concept: "Same End fight.", role: "End fight. Dragon egg. Exit portal.", hostile: "Boss fight.", creep: 6, group: "Boss" },
  { current: "Wither", proposed: "Frost King", concept: "Same summon and star. Listed as something to remove as imaginary evil.", role: "Only source of the nether star. Beacons.", hostile: "Boss fight.", creep: 10, group: "Boss" },
  { current: "Giant", proposed: "Giant Toy Walker", concept: "Unused giant zombie. Same unused body, toy costume.", role: "", hostile: "Unused. Would be hostile.", creep: 8, group: "Unused" },
  { current: "Illusioner", proposed: "Rival Candidate", concept: "Unused. Same unused fight. Doubles and blindness stay. No spells.", role: "", hostile: "Unused. Would be hostile.", creep: 8, group: "Unused" },
];

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export function sortMobs(list: Mob[], key: string): Mob[] {
  const copy = [...list];
  copy.sort((a, b) => {
    if (key === "name") return a.current.localeCompare(b.current);
    if (key === "proposed") return a.proposed.localeCompare(b.proposed) || a.current.localeCompare(b.current);
    if (key === "concept") return a.concept.localeCompare(b.concept) || a.current.localeCompare(b.current);
    if (key === "role") return a.role.localeCompare(b.role) || a.current.localeCompare(b.current);
    if (key === "hostile") return a.hostile.localeCompare(b.hostile) || a.current.localeCompare(b.current);
    if (key === "group") return a.group.localeCompare(b.group) || a.current.localeCompare(b.current);
    return b.creep - a.creep || a.current.localeCompare(b.current);
  });
  return copy;
}
