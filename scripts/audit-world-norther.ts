import { existsSync, mkdirSync, readdirSync } from "fs";
import { join } from "path";
import sharp from "sharp";
import { assets, hasNewLook, slug } from "../src/data/assets";
import { vanillaPreviewForAsset } from "../src/data/vanilla-preview";
import { lum, rgbToHsl, type RGB } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = "/tmp/norther-world-audit";
mkdirSync(outDir, { recursive: true });

type Img = { data: Buffer; width: number; height: number };

async function load(path: string): Promise<Img> {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

function stats(img: Img) {
  let n = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  let hue = 0;
  let sat = 0;
  let light = 0;
  let gray = 0;
  let warm = 0;
  const lights: number[] = [];
  for (let i = 0; i < img.data.length; i += 4) {
    if (img.data[i + 3] < 16) continue;
    const [h, s, l] = rgbToHsl(img.data[i], img.data[i + 1], img.data[i + 2]);
    n += 1;
    r += img.data[i];
    g += img.data[i + 1];
    b += img.data[i + 2];
    hue += h;
    sat += s;
    light += l;
    lights.push(lum(img.data[i], img.data[i + 1], img.data[i + 2]));
    if (s < 0.18 && l > 0.18 && l < 0.82) gray += 1;
    if (img.data[i] > img.data[i + 2] + 8 && h < 70) warm += 1;
  }
  lights.sort((a, b) => a - b);
  const mean = (values: number[]) => (values.length ? values.reduce((s, v) => s + v, 0) / values.length : 0);
  return {
    n,
    rgb: [Math.round(r / Math.max(1, n)), Math.round(g / Math.max(1, n)), Math.round(b / Math.max(1, n))] as RGB,
    hue: hue / Math.max(1, n),
    sat: sat / Math.max(1, n),
    light: light / Math.max(1, n),
    aqua: g / Math.max(1, n) - r / Math.max(1, n),
    blue: b / Math.max(1, n) - r / Math.max(1, n),
    gray: gray / Math.max(1, n),
    warm: warm / Math.max(1, n),
    contrast: mean(lights.slice(Math.floor(lights.length * 0.92))) - mean(lights.slice(0, Math.max(1, Math.floor(lights.length * 0.08)))),
  };
}

function collect(
  img: Img,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  pred: (r: number, g: number, b: number, y: number, h: number, s: number, l: number) => boolean,
) {
  const pixels: RGB[] = [];
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * img.width + x) * 4;
      const r = img.data[i];
      const g = img.data[i + 1];
      const b = img.data[i + 2];
      const Y = lum(r, g, b);
      const [h, s, l] = rgbToHsl(r, g, b);
      if (pred(r, g, b, Y, h, s, l)) pixels.push([r, g, b]);
    }
  }
  return pixels;
}

function meanRgb(pixels: RGB[]) {
  if (!pixels.length) return { n: 0, rgb: [0, 0, 0] as RGB, hue: 0, sat: 0, light: 0, aqua: 0 };
  let r = 0;
  let g = 0;
  let b = 0;
  for (const p of pixels) {
    r += p[0];
    g += p[1];
    b += p[2];
  }
  const rgb: RGB = [Math.round(r / pixels.length), Math.round(g / pixels.length), Math.round(b / pixels.length)];
  const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  return { n: pixels.length, rgb, hue: Number(h.toFixed(1)), sat: Number(s.toFixed(3)), light: Number(l.toFixed(3)), aqua: rgb[1] - rgb[0] };
}

function dist(a: RGB, b: RGB) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

const land = await load(`${root}/public/reference/norther-landscape-mockup.jpg`);
const water = await load(`${root}/public/reference/norther-frigid-water-mockup.jpg`);
const bands = {
  castleBody: meanRgb(collect(land, 700, 200, 960, 400, (r, _g, b, y, h, s) => y > 165 && b >= r && h > 195 && h < 230 && s < 0.55)),
  castlePale: meanRgb(collect(land, 760, 250, 980, 430, (r, _g, b, y) => y > 180 && b >= r)),
  castleShadow: meanRgb(collect(land, 620, 180, 980, 430, (r, _g, b, y, h) => b > r + 8 && y > 50 && y < 140 && h > 195 && h < 230)),
  terraceTop: meanRgb(collect(land, 280, 430, 620, 560, (r, _g, b, y, h, s) => y > 150 && b >= r && h > 190 && h < 230 && s > 0.08)),
  lakeAqua: meanRgb(
    collect(land, 430, 380, 860, 640, (r, g, b, y, h, s) => y > 70 && y < 210 && b > r + 8 && g > r + 10 && h > 170 && h < 210 && s > 0.22),
  ),
  lakeDeep: meanRgb(
    collect(water, 430, 430, 860, 690, (r, g, b, y, h, s) => y > 12 && y < 90 && b > r + 16 && h > 185 && h < 220 && s > 0.28),
  ),
  cliff: meanRgb(collect(land, 20, 40, 300, 280, (r, _g, b, y) => b >= r && y < 90)),
  trees: meanRgb(collect(land, 40, 280, 300, 540, (r, g, b) => g > r + 8 && g > b)),
  aurora: meanRgb(
    collect(land, 240, 8, 1000, 150, (r, g, b) => {
      const [h, s, l] = rgbToHsl(r, g, b);
      return s > 0.22 && l > 0.32 && h > 155 && h < 310;
    }),
  ),
  lantern: meanRgb(collect(land, 70, 470, 160, 560, (r, g, b, y) => r > b + 20 && g > b && y > 80)),
};
console.log("MOCKUP", JSON.stringify(bands, null, 2));

const classTarget: Record<string, { rgb: RGB; name: string }> = {
  ice: { rgb: bands.castleBody.rgb, name: "castle ice" },
  snow: { rgb: bands.terraceTop.rgb, name: "terrace ice" },
  frost: { rgb: bands.castlePale.rgb, name: "pale ice" },
  deep: { rgb: bands.lakeDeep.rgb, name: "deep lake" },
  frigid: { rgb: bands.lakeAqua.rgb, name: "aqua lake" },
  icestone: { rgb: bands.cliff.rgb, name: "cliff" },
  glacial: { rgb: bands.cliff.rgb, name: "cliff" },
  sparkle: { rgb: bands.trees.rgb, name: "evergreen" },
  soul: { rgb: bands.castleShadow.rgb, name: "castle shadow" },
  hail: { rgb: bands.castlePale.rgb, name: "pale ice" },
  glow: { rgb: bands.aurora.rgb, name: "aurora" },
  aurora: { rgb: bands.aurora.rgb, name: "aurora" },
  glimmer: { rgb: bands.aurora.rgb, name: "aurora" },
};

const worldBlocks = assets.filter(
  (asset) => hasNewLook(asset) && asset.palette && (asset.kind === "Block" || asset.kind === "Fluid" || asset.kind === "Item"),
);

const flags: string[] = [];
for (const asset of worldBlocks) {
  const preview = vanillaPreviewForAsset(asset.current);
  const textures = (preview?.textures ?? []).filter((t) => t.endsWith(".png"));
  const catalogPath = `${root}/public/assets/renamed/${slug(asset.current)}.png`;
  if (existsSync(catalogPath)) {
    const baked = await load(catalogPath);
    const after = stats(baked);
    const target = classTarget[asset.palette!];
    const d = target ? dist(after.rgb, target.rgb) : 0;
    const row = {
      kind: "catalog",
      asset: asset.current,
      palette: asset.palette,
      rgb: after.rgb,
      hue: Number(after.hue.toFixed(1)),
      light: Number(after.light.toFixed(3)),
      sat: Number(after.sat.toFixed(3)),
      aqua: Number(after.aqua.toFixed(1)),
      blue: Number(after.blue.toFixed(1)),
      gray: Number(after.gray.toFixed(3)),
      warm: Number(after.warm.toFixed(3)),
      contrast: Number(after.contrast.toFixed(1)),
      dist: target ? Number(d.toFixed(1)) : null,
      target: target?.name ?? null,
    };
    const keepWarm = asset.palette === "cocoa" || asset.palette === "berry";
    if ((!keepWarm && after.warm > 0.18) || after.gray > 0.35 || (target && d > 56) || (asset.kind === "Block" && after.contrast < 16)) {
      flags.push(JSON.stringify(row));
    }
  }
  for (const rel of textures) {
    const bakedPath = `${root}/public/vanilla/proposed/${rel}`;
    if (!existsSync(bakedPath)) {
      flags.push(JSON.stringify({ asset: asset.current, missing: rel }));
      continue;
    }
    const baked = await load(bakedPath);
    const after = stats(baked);
    const target = classTarget[asset.palette!];
    const d = target ? dist(after.rgb, target.rgb) : 0;
    const row = {
      kind: "world",
      asset: asset.current,
      texture: rel.split("/").pop(),
      palette: asset.palette,
      rgb: after.rgb,
      hue: Number(after.hue.toFixed(1)),
      light: Number(after.light.toFixed(3)),
      sat: Number(after.sat.toFixed(3)),
      aqua: Number(after.aqua.toFixed(1)),
      blue: Number(after.blue.toFixed(1)),
      gray: Number(after.gray.toFixed(3)),
      warm: Number(after.warm.toFixed(3)),
      contrast: Number(after.contrast.toFixed(1)),
      dist: target ? Number(d.toFixed(1)) : null,
      target: target?.name ?? null,
    };
    const keepWarm = asset.palette === "cocoa" || asset.palette === "berry" || rel.includes("campfire_log") || rel.includes("soul_torch");
    if ((!keepWarm && after.warm > 0.18) || after.gray > 0.4 || (target && d > 64 && asset.kind !== "Item") || after.contrast < 10) {
      flags.push(JSON.stringify(row));
    }
  }
}

console.log("FLAGS", flags.length);
console.log(flags.join("\n"));

const blockDir = `${root}/public/vanilla/proposed/assets/minecraft/textures/block`;
const files = readdirSync(blockDir).filter((name) => name.endsWith(".png")).sort();
const tile = 64;
const cols = 12;
const rowsN = Math.ceil(files.length / cols);
const sheet = sharp({
  create: { width: cols * tile, height: rowsN * tile, channels: 4, background: { r: 8, g: 12, b: 20, alpha: 1 } },
});
const composites = [];
for (let i = 0; i < files.length; i++) {
  const buf = await sharp(join(blockDir, files[i])).resize(tile, tile, { kernel: "nearest", fit: "contain", background: { r: 8, g: 12, b: 20, alpha: 1 } }).png().toBuffer();
  composites.push({ input: buf, left: (i % cols) * tile, top: Math.floor(i / cols) * tile });
}
await sheet.composite(composites).png().toFile(`${outDir}/world-blocks.png`);
console.log("world files", files.length, files.join(", "));

const catalogDir = `${root}/public/assets/renamed`;
const catalogFiles = readdirSync(catalogDir).filter((name) => name.endsWith(".png")).sort();
const cTile = 96;
const cCols = 10;
const cRows = Math.ceil(catalogFiles.length / cCols);
const cSheet = sharp({
  create: { width: cCols * cTile, height: cRows * cTile, channels: 4, background: { r: 8, g: 12, b: 20, alpha: 1 } },
});
const cComposites = [];
for (let i = 0; i < catalogFiles.length; i++) {
  const buf = await sharp(join(catalogDir, catalogFiles[i])).resize(cTile, cTile, { kernel: "nearest", fit: "contain", background: { r: 8, g: 12, b: 20, alpha: 1 } }).png().toBuffer();
  cComposites.push({ input: buf, left: (i % cCols) * cTile, top: Math.floor(i / cCols) * cTile });
}
await cSheet.composite(cComposites).png().toFile(`${outDir}/catalog.png`);
console.log("catalog files", catalogFiles.length);
console.log("wrote", outDir);
