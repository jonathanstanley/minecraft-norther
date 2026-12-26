import { readFileSync, writeFileSync } from "fs";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";

type Mob = {
  current: string;
  said: string;
  proposed: string;
  concept: string;
  creep: number;
  group: string;
};

const mobs: Mob[] = [
  { current: "Allay", said: "", proposed: "", concept: "", creep: 2, group: "Passive" },
  { current: "Armadillo", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Axolotl", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Bat", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Camel", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Camel Husk", said: "", proposed: "Dusty Camel", concept: "Same mount. Looks dried out, not undead.", creep: 7, group: "Passive" },
  { current: "Cat", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Chicken", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Cod", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Copper Golem", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Cow", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Donkey", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Frog", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Glow Squid", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Happy Ghast", said: "", proposed: "", concept: "", creep: 2, group: "Passive" },
  { current: "Horse", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Mooshroom", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Mule", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Ocelot", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Parrot", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Pig", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Rabbit", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Salmon", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Sheep", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Skeleton Horse", said: "", proposed: "Toy Horse", concept: "Same trap horse. Wooden toy, not bones.", creep: 7, group: "Passive" },
  { current: "Sniffer", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Snow Golem", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Squid", said: "", proposed: "", concept: "", creep: 1, group: "Passive" },
  { current: "Strider", said: "", proposed: "", concept: "Keep the Minecraft name. Same lava walker. Winter coat.", creep: 2, group: "Passive" },
  { current: "Sulfur Cube", said: "", proposed: "", concept: "", creep: 2, group: "Passive" },
  { current: "Tadpole", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Tropical Fish", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Turtle", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Villager", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Wandering Trader", said: "", proposed: "", concept: "", creep: 0, group: "Passive" },
  { current: "Zombie Horse", said: "", proposed: "Tired Horse", concept: "Same mount. Worn out, not rotting.", creep: 7, group: "Passive" },
  { current: "Bee", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Cave Spider", said: "", proposed: "Young Raccoon", concept: "Same cave climber and poison. Smaller raccoon.", creep: 7, group: "Neutral" },
  { current: "Dolphin", said: "", proposed: "", concept: "", creep: 0, group: "Neutral" },
  { current: "Drowned", said: "", proposed: "Soaked Sailor", concept: "Same water hunter and trident. Wet person, not undead.", creep: 8, group: "Neutral" },
  { current: "Enderman", said: "spaceman", proposed: "Spaceman", concept: "Already said. Tall figure who does not want to be looked at.", creep: 6, group: "Neutral" },
  { current: "Fox", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Goat", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Iron Golem", said: "", proposed: "", concept: "", creep: 2, group: "Neutral" },
  { current: "Llama", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Nautilus", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Panda", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Piglin", said: "elves or snowmen", proposed: "Workshop Elf", concept: "Already said elves or snowmen. Same gold rule.", creep: 4, group: "Neutral" },
  { current: "Polar Bear", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Pufferfish", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Spider", said: "raccoon", proposed: "Raccoon", concept: "Already said. Same climb and night chase.", creep: 6, group: "Neutral" },
  { current: "Trader Llama", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Wolf", said: "", proposed: "", concept: "", creep: 1, group: "Neutral" },
  { current: "Zombie Nautilus", said: "", proposed: "Soaked Nautilus", concept: "Same ridden mount. Wet, not undead.", creep: 7, group: "Neutral" },
  { current: "Zombified Piglin", said: "", proposed: "Snowy Elf", concept: "Frostbitten elf was rejected. Same group-anger rule.", creep: 8, group: "Neutral" },
  { current: "Blaze", said: "Jack Frost", proposed: "Jack Frost", concept: "Already said. Same shots. Ice instead of fire.", creep: 7, group: "Hostile" },
  { current: "Bogged", said: "", proposed: "Holly Archer", concept: "Same poison arrows. Skeleton costume with holly.", creep: 8, group: "Hostile" },
  { current: "Breeze", said: "", proposed: "Snow Flurry", concept: "Same wind shots. Soft winter wind, not a ghost.", creep: 3, group: "Hostile" },
  { current: "Creaking", said: "", proposed: "Wooden Toy", concept: "Same look-away movement. Toy that freezes when watched.", creep: 7, group: "Hostile" },
  { current: "Creeper", said: "Stinker / skunk", proposed: "Skunk", concept: "Already said. Same fuse and blast. Stink instead of hiss.", creep: 8, group: "Hostile" },
  { current: "Elder Guardian", said: "", proposed: "Frost Narwhal", concept: "Same mining fatigue and monument fight.", creep: 6, group: "Hostile" },
  { current: "Endermite", said: "", proposed: "Snow Mite", concept: "Same pearl spawn and short life.", creep: 5, group: "Hostile" },
  { current: "Evoker", said: "", proposed: "Nutcracker Captain", concept: "Same fangs, vexes, and totem.", creep: 8, group: "Hostile" },
  { current: "Frostbite", said: "", proposed: "Snowball Kid", concept: "Frostbite as a name was rejected. Same ice balls and freezing.", creep: 8, group: "Hostile" },
  { current: "Ghast", said: "", proposed: "Cloud Puff", concept: "Same flying blast. Cloud, not a ghost.", creep: 7, group: "Hostile" },
  { current: "Guardian", said: "", proposed: "Ice Fish", concept: "Same laser and monument.", creep: 5, group: "Hostile" },
  { current: "Hoglin", said: "", proposed: "Snow Hog", concept: "Same charge and breeding.", creep: 4, group: "Hostile" },
  { current: "Husk", said: "", proposed: "Dusty Traveler", concept: "Same desert zombie. Dusty person, not undead.", creep: 8, group: "Hostile" },
  { current: "Magma Cube", said: "", proposed: "Hail Cube", concept: "Same split and bounce. Ice instead of magma.", creep: 5, group: "Hostile" },
  { current: "Parched", said: "", proposed: "Dry Archer", concept: "Same desert skeleton and weakness arrows.", creep: 8, group: "Hostile" },
  { current: "Phantom", said: "", proposed: "Owl", concept: "Same sleepless-night dive. Real night bird.", creep: 8, group: "Hostile" },
  { current: "Piglin Brute", said: "", proposed: "Nutcracker Guard", concept: "Same bastion guard. Ignores gold.", creep: 5, group: "Hostile" },
  { current: "Pillager", said: "", proposed: "Snowball Raider", concept: "Same crossbow and raids.", creep: 6, group: "Hostile" },
  { current: "Ravager", said: "", proposed: "Sled Beast", concept: "Same raid mount.", creep: 6, group: "Hostile" },
  { current: "Shulker", said: "", proposed: "Gift Box", concept: "Same shells and levitation.", creep: 4, group: "Hostile" },
  { current: "Silverfish", said: "", proposed: "Silverfish", concept: "Real tiny bug. Soften the swarm look if needed.", creep: 4, group: "Hostile" },
  { current: "Skeleton", said: "", proposed: "Nutcracker Archer", concept: "Same bow. Toy soldier, not bones.", creep: 9, group: "Hostile" },
  { current: "Slime", said: "slime", proposed: "Slime", concept: "Already said to keep. Mild fantasy, not evil.", creep: 3, group: "Hostile" },
  { current: "Stray", said: "", proposed: "Snowy Lookout", concept: "Same slowness arrows.", creep: 8, group: "Hostile" },
  { current: "Vex", said: "", proposed: "Tin Sprite", concept: "Same flying summon.", creep: 8, group: "Hostile" },
  { current: "Vindicator", said: "", proposed: "Toy Soldier", concept: "Same axe and raids.", creep: 7, group: "Hostile" },
  { current: "Warden", said: "", proposed: "Cave Guardian", concept: "Same vibration hunt. Guardian, not a horror monster.", creep: 8, group: "Hostile" },
  { current: "Witch", said: "", proposed: "Winter Herbalist", concept: "Same potions. Listed as imaginary evil to replace.", creep: 9, group: "Hostile" },
  { current: "Wither Skeleton", said: "nutcracker / royal guard", proposed: "Royal Guard", concept: "Already said. Same sword and wither effect.", creep: 10, group: "Hostile" },
  { current: "Zoglin", said: "", proposed: "Grumpy Snow Hog", concept: "Same rampage after leaving the dimension.", creep: 8, group: "Hostile" },
  { current: "Zombie", said: "", proposed: "Night Wanderer", concept: "Same night chase. Tired person, not undead.", creep: 8, group: "Hostile" },
  { current: "Zombie Villager", said: "", proposed: "Sleepy Villager", concept: "Same cure loop.", creep: 8, group: "Hostile" },
  { current: "Ender Dragon", said: "", proposed: "Aurora Dragon", concept: "Same End fight.", creep: 6, group: "Boss" },
  { current: "Wither", said: "", proposed: "Frost King", concept: "Same summon and star. Listed as something to remove as imaginary evil.", creep: 10, group: "Boss" },
  { current: "Giant", said: "", proposed: "Giant Nutcracker", concept: "Unused giant zombie. Same unused body, toy costume.", creep: 8, group: "Unused" },
  { current: "Illusioner", said: "", proposed: "Toy Illusionist", concept: "Unused illager. Same unused spells.", creep: 8, group: "Unused" },
];

const roles: Record<string, string> = {
  Allay: "Finds and brings matching items.",
  Armadillo: "Only source of armadillo scutes. Wolf armor.",
  Axolotl: "Hunts drowned and guardians. Plays dead.",
  Bat: "",
  Camel: "Two riders.",
  "Camel Husk": "Undead camel mount. Husk jockeys.",
  Cat: "Scares creepers and phantoms. Morning gifts.",
  Chicken: "Eggs and feathers.",
  Cod: "",
  "Copper Golem": "Sorts items from copper chests.",
  Cow: "Milk and leather.",
  Donkey: "Chest mount.",
  Frog: "Eats magma cubes for froglights.",
  "Glow Squid": "Glow ink sacs.",
  "Happy Ghast": "Rideable flying mount.",
  Horse: "Rideable mount.",
  Mooshroom: "Mushroom stew. Suspicious stew.",
  Mule: "Chest mount.",
  Ocelot: "Scares creepers.",
  Parrot: "Imitates nearby mobs.",
  Pig: "Rideable with saddle and carrot on a stick.",
  Rabbit: "Rabbit hide and rabbit's foot.",
  Salmon: "",
  Sheep: "Wool.",
  "Skeleton Horse": "Skeleton trap mount.",
  Sniffer: "Only source of torchflower seeds and pitcher pods.",
  "Snow Golem": "Throws snowballs. Leaves snow.",
  Squid: "Ink sacs.",
  Strider: "Walks on lava. Rideable.",
  "Sulfur Cube": "Absorbs a block.",
  Tadpole: "Grows into a frog.",
  "Tropical Fish": "",
  Turtle: "Turtle scutes. Turtle helmet.",
  Villager: "Trading and village jobs.",
  "Wandering Trader": "Traveling trades.",
  "Zombie Horse": "Undead horse mount.",
  Bee: "Honey and honeycomb.",
  "Cave Spider": "Poison. String and spider eyes.",
  Dolphin: "Dolphin's Grace.",
  Drowned: "Tridents. Can hold nautilus shells.",
  Enderman: "Ender pearls. Eyes of ender.",
  Fox: "Holds and drops items.",
  Goat: "Goat horns.",
  "Iron Golem": "Village defense. Iron ingots.",
  Llama: "Caravan. Chest storage.",
  Nautilus: "Underwater mount. Rare nautilus shells.",
  Panda: "Bamboo. Weak pandas can sneeze slimeballs.",
  Piglin: "Barters gold.",
  "Polar Bear": "",
  Pufferfish: "Pufferfish for water breathing potions.",
  Spider: "String and spider eyes.",
  "Trader Llama": "Follows the wandering trader.",
  Wolf: "Tameable. Wolf armor.",
  "Zombie Nautilus": "Mount for drowned.",
  "Zombified Piglin": "Gold nuggets.",
  Blaze: "Only source of blaze rods. Brewing and eyes of ender.",
  Bogged: "Poison arrows. Shearable mushrooms.",
  Breeze: "Only source of breeze rods. Mace and wind charges.",
  Creaking: "Tied to the creaking heart. Resin clumps.",
  Creeper: "Gunpowder. Music discs if killed by a skeleton.",
  "Elder Guardian": "Wet sponge. Mining fatigue. Tide trim.",
  Endermite: "",
  Evoker: "Only source of the totem of undying.",
  Frostbite: "Ice balls. Freezing effect.",
  Ghast: "Ghast tears. Regeneration and end crystals.",
  Guardian: "Prismarine shards and crystals.",
  Hoglin: "Pork and leather in the Nether.",
  Husk: "Hunger on hit.",
  "Magma Cube": "Magma cream. Frogs make froglights.",
  Parched: "Weakness arrows.",
  Phantom: "Phantom membranes. Elytra repair.",
  "Piglin Brute": "Bastion guard.",
  Pillager: "Raids. Ominous bottles from captains.",
  Ravager: "Raid beast. Saddle.",
  Shulker: "Only source of shulker shells.",
  Silverfish: "Hides in infested blocks.",
  Skeleton: "Bones and arrows.",
  Slime: "Slimeballs.",
  Stray: "Slowness arrows.",
  Vex: "Summoned by evokers.",
  Vindicator: "Raid axe attacker.",
  Warden: "Sculk catalyst.",
  Witch: "Potion ingredients.",
  "Wither Skeleton": "Wither skeleton skulls. Needed to summon the wither.",
  Zoglin: "",
  Zombie: "Can infect villagers.",
  "Zombie Villager": "Can be cured back into a villager.",
  "Ender Dragon": "End fight. Dragon egg. Exit portal.",
  Wither: "Only source of the nether star. Beacons.",
  Giant: "",
  Illusioner: "",
};

const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

function imgTag(name: string) {
  const file = `${root}/docs/mobs/thumbs/${slug(name)}.png`;
  const b64 = readFileSync(file).toString("base64");
  return `<img src="data:image/png;base64,${b64}" alt="${name}" />`;
}

const rows = mobs
  .map((m) => {
    const creepy = m.creep >= 4 ? "yes" : "no";
    const role = roles[m.current] ?? "";
    return `<tr data-group="${m.group}" data-creepy="${creepy}" data-creep="${m.creep}" data-role="${role ? "yes" : "no"}">
      <td class="pic">${imgTag(m.current)}</td>
      <td>${m.current}</td>
      <td>${m.proposed}</td>
      <td>${m.concept}</td>
      <td>${role}</td>
      <td class="num">${m.creep}</td>
      <td>${m.group}</td>
    </tr>`;
  })
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Mob names</title>
  <style>
    :root {
      color-scheme: light dark;
      --foreground: CanvasText;
      --muted: GrayText;
      --card: Canvas;
      --border: color-mix(in srgb, CanvasText 18%, transparent);
      --secondary: color-mix(in srgb, CanvasText 8%, Canvas);
      --secondary-foreground: CanvasText;
      --radius: 10px;
      --font-sans: system-ui, sans-serif;
    }
    html, body { margin: 0; padding: 12px; background: var(--card); color: var(--foreground); font-family: var(--font-sans); }
    h1 { font-size: 1.05rem; margin: 0 0 0.25rem; font-weight: 650; }
    p { font-size: 0.8rem; line-height: 1.35; margin: 0 0 0.5rem; color: var(--muted); }
    .bar { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; }
    button { border: 1px solid var(--border); background: var(--card); color: var(--foreground); border-radius: 999px; padding: 4px 10px; font: inherit; font-size: 0.75rem; cursor: pointer; }
    button.on { background: var(--secondary); }
    .scroll { overflow: auto; max-height: 780px; border: 1px solid var(--border); border-radius: var(--radius); }
    table { width: 100%; border-collapse: collapse; font-size: 0.76rem; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--border); vertical-align: middle; }
    th { position: sticky; top: 0; background: var(--secondary); color: var(--secondary-foreground); cursor: pointer; }
    td { background: var(--card); }
    td.num { text-align: right; font-variant-numeric: tabular-nums; }
    td.pic { width: 52px; }
    img { display: block; width: 40px; height: 40px; object-fit: contain; image-rendering: pixelated; }
    .count { font-size: 0.75rem; color: var(--muted); margin: 0 0 6px; }
  </style>
</head>
<body>
  <h1>Mob names</h1>
  <p>Proposed names are ideas. Creepiness is 0 to 10. Click a heading to sort.</p>
  <div class="bar" id="filters">
    <button class="on" data-group="All">All</button>
    <button data-group="Passive">Passive</button>
    <button data-group="Neutral">Neutral</button>
    <button data-group="Hostile">Hostile</button>
    <button data-group="Boss">Boss</button>
    <button data-group="Unused">Unused</button>
    <button data-group="Creepy">Creepy only</button>
    <button data-group="Unique">Has unique job</button>
  </div>
  <p class="count" id="count"></p>
  <div class="scroll">
    <table id="mobs">
      <thead>
        <tr>
          <th>Picture</th>
          <th data-key="1">Current name</th>
          <th data-key="2">Proposed name</th>
          <th data-key="3">Concept</th>
          <th data-key="4">Unique job</th>
          <th data-key="5">Creepiness</th>
          <th data-key="6">Group</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  </div>
  <script>
    const table = document.getElementById("mobs");
    const tbody = table.tBodies[0];
    const count = document.getElementById("count");
    let group = "All";
    let lastKey = "5";
    let asc = false;

    function visibleRows() {
      return [...tbody.rows].filter((row) => row.style.display !== "none");
    }

    function applyFilter() {
      for (const row of tbody.rows) {
        const matchGroup = group === "All"
          || (group === "Creepy" ? row.dataset.creepy === "yes"
          : group === "Unique" ? row.dataset.role === "yes"
          : row.dataset.group === group);
        row.style.display = matchGroup ? "" : "none";
      }
      count.textContent = visibleRows().length + " mobs";
    }

    document.getElementById("filters").addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      group = button.dataset.group;
      for (const other of document.querySelectorAll("#filters button")) other.classList.toggle("on", other === button);
      applyFilter();
    });

    table.tHead.addEventListener("click", (event) => {
      const th = event.target.closest("th");
      if (!th || !th.dataset.key) return;
      const key = th.dataset.key;
      asc = lastKey === key ? !asc : key !== "5";
      lastKey = key;
      const rows = [...tbody.rows];
      rows.sort((a, b) => {
        const av = a.cells[key].textContent.trim();
        const bv = b.cells[key].textContent.trim();
        const an = Number(av);
        const bn = Number(bv);
        const cmp = key === "5" ? an - bn : av.localeCompare(bv);
        return asc ? cmp : -cmp;
      });
      rows.forEach((row) => tbody.appendChild(row));
    });

    applyFilter();
  </script>
</body>
</html>
`;

writeFileSync(`${root}/language/mobs.html`, html);
console.log(`wrote ${mobs.length} mobs`);
