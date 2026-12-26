import { mkdirSync, writeFileSync } from "fs";
import { mobs, slug } from "../src/data/mobs";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = `${root}/public/mobs`;
mkdirSync(outDir, { recursive: true });

const headers = { "User-Agent": "minecraft-norther-plan/1.0" };

async function fetchJson(url: string) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

const missing: string[] = [];
const saved: string[] = [];

for (let i = 0; i < mobs.length; i += 15) {
  const batch = mobs.slice(i, i + 15).map((mob) => mob.current);
  const url =
    "https://minecraft.wiki/api.php?action=query&prop=pageimages&format=json&pithumbsize=320&pilicense=any&titles=" +
    encodeURIComponent(batch.join("|"));
  const data = await fetchJson(url);
  const pages = Object.values(data.query.pages) as Array<{
    title: string;
    missing?: boolean;
    thumbnail?: { source: string };
  }>;
  const byTitle = new Map(pages.map((page) => [page.title, page]));
  for (const name of batch) {
    const page = byTitle.get(name);
    if (!page || page.missing || !page.thumbnail?.source) {
      missing.push(name);
      continue;
    }
    const img = await fetch(page.thumbnail.source, { headers });
    if (!img.ok) {
      missing.push(name);
      continue;
    }
    const dest = `${outDir}/${slug(name)}.png`;
    writeFileSync(dest, Buffer.from(await img.arrayBuffer()));
    saved.push(name);
  }
}

console.log(`saved ${saved.length}, missing ${missing.length}`);
if (missing.length) console.log(missing.join(", "));
