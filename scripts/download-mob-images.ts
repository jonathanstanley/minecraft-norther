import { mkdirSync, writeFileSync, existsSync } from "fs";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = `${root}/docs/mobs`;
mkdirSync(outDir, { recursive: true });

const names = [
  "Allay","Armadillo","Axolotl","Bat","Camel","Camel Husk","Cat","Chicken","Cod","Copper Golem","Cow","Donkey","Frog","Glow Squid","Happy Ghast","Horse","Mooshroom","Mule","Ocelot","Parrot","Pig","Rabbit","Salmon","Sheep","Skeleton Horse","Sniffer","Snow Golem","Squid","Strider","Sulfur Cube","Tadpole","Tropical Fish","Turtle","Villager","Wandering Trader","Zombie Horse",
  "Bee","Cave Spider","Dolphin","Drowned","Enderman","Fox","Goat","Iron Golem","Llama","Nautilus","Panda","Piglin","Polar Bear","Pufferfish","Spider","Trader Llama","Wolf","Zombie Nautilus","Zombified Piglin",
  "Blaze","Bogged","Breeze","Creaking","Creeper","Elder Guardian","Endermite","Evoker","Frostbite","Ghast","Guardian","Hoglin","Husk","Magma Cube","Parched","Phantom","Piglin Brute","Pillager","Ravager","Shulker","Silverfish","Skeleton","Slime","Stray","Vex","Vindicator","Warden","Witch","Wither Skeleton","Zoglin","Zombie","Zombie Villager",
  "Ender Dragon","Wither","Giant","Illusioner",
];

const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

async function fetchJson(url: string) {
  const res = await fetch(url, { headers: { "User-Agent": "minecraft-norther-plan/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

const missing: string[] = [];
const saved: Record<string, string> = {};

for (let i = 0; i < names.length; i += 20) {
  const batch = names.slice(i, i + 20);
  const url =
    "https://minecraft.wiki/api.php?action=query&prop=pageimages&format=json&pithumbsize=96&titles=" +
    encodeURIComponent(batch.join("|"));
  const data = await fetchJson(url);
  const pages = Object.values(data.query.pages) as Array<{
    title: string;
    missing?: boolean;
    thumbnail?: { source: string };
  }>;
  for (const page of pages) {
    if (page.missing || !page.thumbnail?.source) {
      missing.push(page.title);
      continue;
    }
    const file = `${slug(page.title)}.png`;
    const dest = `${outDir}/${file}`;
    if (!existsSync(dest)) {
      const img = await fetch(page.thumbnail.source, {
        headers: { "User-Agent": "minecraft-norther-plan/1.0" },
      });
      if (!img.ok) {
        missing.push(page.title);
        continue;
      }
      writeFileSync(dest, Buffer.from(await img.arrayBuffer()));
    }
    saved[page.title] = file;
  }
}

writeFileSync(`${root}/docs/mobs/index.json`, JSON.stringify({ saved, missing }, null, 2));
console.log(`saved ${Object.keys(saved).length}, missing ${missing.length}`);
if (missing.length) console.log(missing.join(", "));
