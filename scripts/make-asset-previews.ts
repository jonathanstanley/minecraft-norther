import { existsSync, mkdirSync, readdirSync, unlinkSync } from "fs";
import { join } from "path";
import sharp from "sharp";
import { assets, hasNewLook, slug } from "../src/data/assets";
import { applyLook } from "../src/lib/look-render";

const root = join(import.meta.dir, "..");
const srcDir = `${root}/public/assets`;
const outDir = `${root}/public/assets/renamed`;
mkdirSync(outDir, { recursive: true });

const keep = new Set<string>();

for (const asset of assets) {
  if (!hasNewLook(asset)) continue;
  const src = `${srcDir}/${slug(asset.current)}.png`;
  const destName = `${slug(asset.current)}.png`;
  const dest = `${outDir}/${destName}`;
  if (!existsSync(src)) throw new Error(`missing source ${src}`);
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  applyLook({ data, width: info.width, height: info.height }, asset.palette ?? "snow", asset.current);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(dest);
  keep.add(destName);
}

for (const name of readdirSync(outDir)) {
  if (!name.endsWith(".png")) continue;
  if (!keep.has(name)) unlinkSync(`${outDir}/${name}`);
}

console.log(`wrote ${keep.size} replacement assets`);
