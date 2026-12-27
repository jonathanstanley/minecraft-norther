import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, unlinkSync } from "fs";
import { dirname, join } from "path";
import sharp from "sharp";
import { assets, hasPackLook } from "../src/data/assets";
import { vanillaPreviewForAsset } from "../src/data/vanilla-preview";
import { applyLook } from "../src/lib/look-render";

const root = join(import.meta.dir, "..");
const vanillaRoot = `${root}/public/vanilla`;
const outRoot = `${root}/public/vanilla/proposed`;

const textureOwner = new Map<string, { current: string; palette: NonNullable<(typeof assets)[number]["palette"]>; rank: number }>();

function ownerRank(kind: string, current: string, texture: string) {
  const file = texture.split("/").pop()?.replace(/\.png$/i, "") ?? "";
  const slugName = current.toLowerCase().replaceAll(" ", "_").replaceAll("'", "");
  const named = file === slugName || file.startsWith(`${slugName}_`) ? 0 : 2;
  const solid = kind === "Block" || kind === "Item" || kind === "Fluid" ? 0 : 1;
  return named + solid;
}

function keepVanillaTexture(texture: string) {
  if (texture.endsWith("/palettes/trim_base.png")) return true;
  if (texture.includes("/palettes/trim/") && !texture.includes("/netherite")) return true;
  if (/\/(fire_0|fire_1|lava_still|lava_flow)\.png$/.test(texture)) return true;
  return /\/(obsidian|crying_obsidian|gravel|magma\.png|basalt_|smooth_basalt|polished_basalt|quartz_block|quartz_bricks|quartz_pillar|chiseled_quartz|smooth_quartz|bone_block|brown_mushroom|red_mushroom|bedrock|spawner)/.test(
    texture,
  );
}

for (const asset of assets) {
  if (!hasPackLook(asset) || !asset.palette || asset.palette === "keep") continue;
  const preview = vanillaPreviewForAsset(asset.current);
  for (const texture of preview?.textures ?? []) {
    if (!texture.endsWith(".png")) continue;
    if (keepVanillaTexture(texture)) continue;
    const rank = ownerRank(asset.kind, asset.current, texture);
    const existing = textureOwner.get(texture);
    if (!existing || rank < existing.rank) {
      textureOwner.set(texture, { current: asset.current, palette: asset.palette, rank });
    }
  }
}

function walkFiles(dir: string, acc: string[] = []): string[] {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) walkFiles(path, acc);
    else if (statSync(path).isFile()) acc.push(path);
  }
  return acc;
}

mkdirSync(outRoot, { recursive: true });
const keep = new Set<string>();
let wrote = 0;

for (const [rel, owner] of textureOwner) {
  const src = join(vanillaRoot, rel);
  if (!existsSync(src)) continue;
  const dest = join(outRoot, rel);
  mkdirSync(dirname(dest), { recursive: true });
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  applyLook({ data, width: info.width, height: info.height }, owner.palette, owner.current);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(dest);
  keep.add(dest);
  wrote += 1;
  const meta = `${src}.mcmeta`;
  if (existsSync(meta)) {
    copyFileSync(meta, `${dest}.mcmeta`);
    keep.add(`${dest}.mcmeta`);
  }
}

for (const path of walkFiles(outRoot)) {
  if (!keep.has(path)) unlinkSync(path);
}

console.log(`wrote ${wrote} proposed vanilla textures`);
