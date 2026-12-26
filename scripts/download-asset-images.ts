import { mkdirSync, writeFileSync, existsSync } from "fs";
import sharp from "sharp";
import { assets, slug } from "../src/data/assets";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = `${root}/public/assets`;
mkdirSync(outDir, { recursive: true });

const headers = { "User-Agent": "minecraft-norther-plan/1.0" };
const SIZE = 320;

async function fetchJson(url: string) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function fetchBuffer(url: string) {
  const res = await fetch(url, { headers });
  if (!res.ok) return null;
  return Buffer.from(await res.arrayBuffer());
}

async function savePng(buf: Buffer, dest: string) {
  const png = await sharp(buf, { animated: false, pages: 1 }).ensureAlpha().png().toBuffer();
  const trimmed = await sharp(png).trim({ threshold: 1 }).png().toBuffer();
  const fitted = await sharp(trimmed)
    .resize({ width: SIZE, height: SIZE, fit: "inside", kernel: "nearest" })
    .png()
    .toBuffer();
  const meta = await sharp(fitted).metadata();
  const fw = meta.width ?? SIZE;
  const fh = meta.height ?? SIZE;
  await sharp({
    create: {
      width: SIZE,
      height: SIZE,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fitted, left: Math.round((SIZE - fw) / 2), top: Math.round((SIZE - fh) / 2) }])
    .png()
    .toFile(dest);
}

function inviconName(title: string) {
  return title.replaceAll(" ", "_").replaceAll("(", "%28").replaceAll(")", "%29");
}

const thumbs = new Map<string, string>();
const titles = [...new Set(assets.map((asset) => asset.wiki))];

for (let i = 0; i < titles.length; i += 20) {
  const batch = titles.slice(i, i + 20);
  const url =
    "https://minecraft.wiki/api.php?action=query&prop=pageimages&format=json&pithumbsize=320&pilicense=any&titles=" +
    encodeURIComponent(batch.join("|"));
  const data = await fetchJson(url);
  const pages = Object.values(data.query.pages) as Array<{
    title: string;
    missing?: boolean;
    thumbnail?: { source: string };
  }>;
  for (const page of pages) {
    if (!page.missing && page.thumbnail?.source) thumbs.set(page.title, page.thumbnail.source);
  }
}

const missing: string[] = [];
const saved: string[] = [];

for (const asset of assets) {
  const dest = `${outDir}/${slug(asset.current)}.png`;
  if (existsSync(dest)) {
    saved.push(asset.current);
    continue;
  }
  const candidates = [
    thumbs.get(asset.wiki),
    `https://minecraft.wiki/images/Invicon_${inviconName(asset.wiki)}.png`,
    `https://minecraft.wiki/images/Invicon_${inviconName(asset.current)}.png`,
    `https://minecraft.wiki/w/Special:FilePath/${encodeURIComponent(asset.wiki.replaceAll(" ", "_"))}.png`,
  ].filter(Boolean) as string[];

  let buf: Buffer | null = null;
  for (const url of candidates) {
    buf = await fetchBuffer(url);
    if (buf) break;
  }
  if (!buf) {
    missing.push(`${asset.current} (${asset.wiki})`);
    continue;
  }
  await savePng(buf, dest);
  saved.push(asset.current);
}

writeFileSync(`${root}/docs/assets-index.json`, JSON.stringify({ saved, missing }, null, 2));
console.log(`saved ${saved.length}, missing ${missing.length}`);
if (missing.length) console.log(missing.join("\n"));
