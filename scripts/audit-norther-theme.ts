import { existsSync } from "fs";
import sharp from "sharp";
import { assets, hasNewLook, slug } from "../src/data/assets";
import { vanillaPreviewForAsset } from "../src/data/vanilla-preview";
import { applyLook } from "../src/lib/look-render";
import { lum, rgbToHsl, type RGB } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";

type Img = { data: Buffer; width: number; height: number };

async function load(path: string): Promise<Img> {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

function stats(img: Img, skipDark = false) {
  let n = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  let hue = 0;
  let sat = 0;
  let light = 0;
  const lights: number[] = [];
  for (let i = 0; i < img.data.length; i += 4) {
    if (img.data[i + 3] < 16) continue;
    const Y = lum(img.data[i], img.data[i + 1], img.data[i + 2]);
    if (skipDark && Y < 18) continue;
    const [h, s, l] = rgbToHsl(img.data[i], img.data[i + 1], img.data[i + 2]);
    n += 1;
    r += img.data[i];
    g += img.data[i + 1];
    b += img.data[i + 2];
    hue += h;
    sat += s;
    light += l;
    lights.push(Y);
  }
  lights.sort((a, b) => a - b);
  const mean = (values: number[]) => (values.length ? values.reduce((s, v) => s + v, 0) / values.length : 0);
  const dark = lights.slice(0, Math.max(1, Math.floor(lights.length * 0.08)));
  const pale = lights.slice(Math.floor(lights.length * 0.92));
  return {
    n,
    rgb: [Math.round(r / n), Math.round(g / n), Math.round(b / n)] as RGB,
    hue: hue / n,
    sat: sat / n,
    light: light / n,
    aqua: g / n - r / n,
    blue: b / n - r / n,
    darkY: mean(dark),
    lightY: mean(pale),
    contrast: mean(pale) - mean(dark),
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
  return { n: pixels.length, rgb, hue: h, sat: s, light: l, aqua: rgb[1] - rgb[0] };
}

function kmeans(pixels: RGB[], k: number, rounds = 10) {
  if (pixels.length < k) return [];
  const centers: RGB[] = [];
  for (let i = 0; i < k; i++) centers.push(pixels[Math.floor(((i + 0.5) * pixels.length) / k)]);
  const assign = new Array(pixels.length).fill(0);
  for (let round = 0; round < rounds; round++) {
    for (let i = 0; i < pixels.length; i++) {
      let best = 0;
      let bestD = Infinity;
      for (let c = 0; c < k; c++) {
        const d =
          (pixels[i][0] - centers[c][0]) ** 2 +
          (pixels[i][1] - centers[c][1]) ** 2 +
          (pixels[i][2] - centers[c][2]) ** 2;
        if (d < bestD) {
          bestD = d;
          best = c;
        }
      }
      assign[i] = best;
    }
    const sums = Array.from({ length: k }, () => [0, 0, 0, 0]);
    for (let i = 0; i < pixels.length; i++) {
      const c = assign[i];
      sums[c][0] += pixels[i][0];
      sums[c][1] += pixels[i][1];
      sums[c][2] += pixels[i][2];
      sums[c][3] += 1;
    }
    for (let c = 0; c < k; c++) {
      if (!sums[c][3]) continue;
      centers[c] = [sums[c][0] / sums[c][3], sums[c][1] / sums[c][3], sums[c][2] / sums[c][3]];
    }
  }
  return centers
    .map((center, c) => {
      const n = assign.filter((a) => a === c).length;
      const rgb = center.map((v) => Math.round(v)) as RGB;
      const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
      return { n, rgb, hue: Number(h.toFixed(1)), sat: Number(s.toFixed(3)), light: Number(l.toFixed(3)), aqua: rgb[1] - rgb[0] };
    })
    .sort((a, b) => b.n - a.n);
}

function dist(a: RGB, b: RGB) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function uniqueColors(img: Img) {
  const set = new Set<string>();
  for (let i = 0; i < img.data.length; i += 4) {
    if (img.data[i + 3] < 16) continue;
    set.add(`${img.data[i]},${img.data[i + 1]},${img.data[i + 2]}`);
  }
  return set.size;
}

const land = await load(`${root}/public/reference/norther-landscape-mockup.jpg`);
const water = await load(`${root}/public/reference/norther-frigid-water-mockup.jpg`);
console.log("mockup size", land.width, land.height, water.width, water.height);

const castleBody = collect(land, 700, 200, 960, 400, (r, _g, b, y, h, s) => y > 165 && b >= r && h > 195 && h < 230 && s < 0.55);
const castleShadow = collect(land, 620, 180, 980, 430, (r, _g, b, y, h) => b > r + 8 && y > 50 && y < 140 && h > 195 && h < 230);
const terrace = collect(land, 280, 430, 620, 560, (r, _g, b, y, h, s) => y > 150 && b >= r && h > 190 && h < 230 && s > 0.08);
const lakeAqua = collect(
  land,
  430,
  380,
  860,
  640,
  (r, g, b, y, h, s) => y > 70 && y < 210 && b > r + 8 && g > r + 10 && h > 170 && h < 210 && s > 0.22,
);
const lakeDeep = collect(
  water,
  430,
  430,
  860,
  690,
  (r, g, b, y, h, s) => y > 12 && y < 90 && b > r + 16 && h > 185 && h < 220 && s > 0.28,
);
const cliff = collect(land, 20, 40, 300, 280, (r, _g, b, y) => b >= r && y < 90);
const trees = collect(land, 40, 280, 300, 540, (r, g, b) => g > r + 8 && g > b);
const aurora = collect(land, 240, 8, 1000, 150, (r, g, b) => {
  const [h, s, l] = rgbToHsl(r, g, b);
  return s > 0.22 && l > 0.32 && h > 155 && h < 310;
});
const paleIce = collect(land, 700, 220, 980, 430, (r, _g, b, y) => y > 180 && b >= r);

const mockup = {
  castleBody: { mean: meanRgb(castleBody), k: kmeans(castleBody, 4) },
  castleShadow: { mean: meanRgb(castleShadow), k: kmeans(castleShadow, 3) },
  terrace: { mean: meanRgb(terrace), k: kmeans(terrace, 4) },
  paleIce: { mean: meanRgb(paleIce), k: kmeans(paleIce, 3) },
  lakeAqua: { mean: meanRgb(lakeAqua), k: kmeans(lakeAqua, 4) },
  lakeDeep: { mean: meanRgb(lakeDeep), k: kmeans(lakeDeep, 4) },
  cliff: { mean: meanRgb(cliff), k: kmeans(cliff, 4) },
  trees: { mean: meanRgb(trees), k: kmeans(trees, 3) },
  aurora: { mean: meanRgb(aurora), k: kmeans(aurora, 5) },
};
console.log("mockup bands", JSON.stringify(mockup, null, 2));

const classTarget: Record<string, { rgb: RGB; name: string }> = {
  ice: { rgb: mockup.castleBody.mean.rgb, name: "pale castle ice" },
  snow: { rgb: mockup.terrace.mean.rgb, name: "terrace top ice" },
  frost: { rgb: mockup.paleIce.mean.rgb, name: "pale castle ice" },
  deep: { rgb: mockup.lakeDeep.mean.rgb, name: "deep lake" },
  frigid: { rgb: mockup.lakeAqua.mean.rgb, name: "aqua lake" },
  icestone: { rgb: mockup.cliff.mean.rgb, name: "cliff" },
  glacial: { rgb: mockup.cliff.mean.rgb, name: "cliff" },
  sparkle: { rgb: mockup.trees.mean.rgb, name: "evergreen" },
  soul: { rgb: mockup.castleShadow.mean.rgb, name: "castle shadow" },
  hail: { rgb: mockup.castleBody.mean.rgb, name: "pale castle ice" },
  glow: { rgb: [168, 214, 224], name: "aurora ice glow" },
  aurora: { rgb: mockup.aurora.mean.rgb, name: "aurora" },
  glimmer: { rgb: mockup.aurora.mean.rgb, name: "aurora" },
};

console.log("\nCATALOG vs mockup");
const catalogMisses: string[] = [];
for (const asset of assets) {
  if (!hasNewLook(asset) || !asset.palette) continue;
  const srcPath = `${root}/public/assets/${slug(asset.current)}.png`;
  const bakedPath = `${root}/public/assets/renamed/${slug(asset.current)}.png`;
  if (!existsSync(srcPath) || !existsSync(bakedPath)) continue;
  const src = await load(srcPath);
  const baked = await load(bakedPath);
  const live = { data: Buffer.from(src.data), width: src.width, height: src.height };
  applyLook(live, asset.palette, asset.current);
  let stale = 0;
  for (let i = 0; i < baked.data.length; i++) if (baked.data[i] !== live.data[i]) stale += 1;
  const after = stats(baked, asset.palette === "sparkle" || asset.palette === "cocoa");
  const target = classTarget[asset.palette];
  const d = target ? dist(after.rgb, target.rgb) : 0;
  const line = {
    asset: asset.current,
    palette: asset.palette,
    rgb: after.rgb,
    hue: Number(after.hue.toFixed(1)),
    light: Number(after.light.toFixed(3)),
    sat: Number(after.sat.toFixed(3)),
    aqua: Number(after.aqua.toFixed(1)),
    contrast: Number(after.contrast.toFixed(1)),
    colors: uniqueColors(baked),
    staleBytes: stale,
    dist: target ? Number(d.toFixed(1)) : null,
    target: target?.name ?? null,
    targetRgb: target?.rgb ?? null,
  };
  if (stale || (target && d > 48) || (asset.kind === "Block" && after.contrast < 18 && asset.palette !== "keep")) {
    catalogMisses.push(JSON.stringify(line));
  }
}
console.log(catalogMisses.join("\n"));
console.log("catalog misses", catalogMisses.length);

console.log("\nVANILLA world textures vs mockup");
const worldBlocks = assets.filter(
  (asset) => hasNewLook(asset) && asset.palette && (asset.kind === "Block" || asset.kind === "Fluid"),
);
const vanillaMisses: string[] = [];
for (const asset of worldBlocks) {
  const preview = vanillaPreviewForAsset(asset.current);
  const textures = (preview?.textures ?? []).filter(
    (t) => t.endsWith(".png") && !(t.endsWith("/netherrack.png") && asset.current !== "Netherrack"),
  );
  if (!textures.length) {
    vanillaMisses.push(JSON.stringify({ asset: asset.current, missing: "no vanilla textures" }));
    continue;
  }
  for (const rel of textures.slice(0, 2)) {
    const srcPath = `${root}/public/vanilla/${rel}`;
    const bakedPath = `${root}/public/vanilla/proposed/${rel}`;
    if (!existsSync(srcPath) || !existsSync(bakedPath)) {
      vanillaMisses.push(JSON.stringify({ asset: asset.current, missing: rel }));
      continue;
    }
    const src = await load(srcPath);
    const baked = await load(bakedPath);
    const live = { data: Buffer.from(src.data), width: src.width, height: src.height };
    applyLook(live, asset.palette!, asset.current);
    let stale = 0;
    for (let i = 0; i < baked.data.length; i++) if (baked.data[i] !== live.data[i]) stale += 1;
    const after = stats(baked, asset.palette === "sparkle" || asset.palette === "cocoa");
    const target = classTarget[asset.palette!];
    const d = target ? dist(after.rgb, target.rgb) : 0;
    if (stale || (target && d > 48) || after.contrast < 12) {
      vanillaMisses.push(
        JSON.stringify({
          asset: asset.current,
          texture: rel.split("/").pop(),
          palette: asset.palette,
          size: `${baked.width}x${baked.height}`,
          rgb: after.rgb,
          hue: Number(after.hue.toFixed(1)),
          light: Number(after.light.toFixed(3)),
          sat: Number(after.sat.toFixed(3)),
          aqua: Number(after.aqua.toFixed(1)),
          contrast: Number(after.contrast.toFixed(1)),
          colors: uniqueColors(baked),
          staleBytes: stale,
          dist: target ? Number(d.toFixed(1)) : null,
          targetRgb: target?.rgb ?? null,
        }),
      );
    }
  }
}
console.log(vanillaMisses.join("\n"));
console.log("vanilla misses", vanillaMisses.length);

const boneSrc = await load(`${root}/public/assets/bone-block.png`);
const boneBaked = await load(`${root}/public/assets/renamed/bone-block.png`);
console.log("\nbone catalog", {
  srcColors: uniqueColors(boneSrc),
  bakedColors: uniqueColors(boneBaked),
  srcContrast: Number(stats(boneSrc).contrast.toFixed(1)),
  bakedContrast: Number(stats(boneBaked).contrast.toFixed(1)),
  src: stats(boneSrc).rgb,
  baked: stats(boneBaked).rgb,
});

const lavaStill = await load(`${root}/public/vanilla/proposed/assets/minecraft/textures/block/lava_still.png`);
const lavaOrig = await load(`${root}/public/vanilla/assets/minecraft/textures/block/lava_still.png`);
console.log("lava_still", {
  size: `${lavaStill.width}x${lavaStill.height}`,
  orig: stats(lavaOrig).rgb,
  baked: stats(lavaStill).rgb,
  hue: Number(stats(lavaStill).hue.toFixed(1)),
  aqua: Number(stats(lavaStill).aqua.toFixed(1)),
  light: Number(stats(lavaStill).light.toFixed(3)),
  sat: Number(stats(lavaStill).sat.toFixed(3)),
});
const netherTex = await load(`${root}/public/vanilla/proposed/assets/minecraft/textures/block/netherrack.png`);
console.log("netherrack texture", {
  rgb: stats(netherTex).rgb,
  light: Number(stats(netherTex).light.toFixed(3)),
  sat: Number(stats(netherTex).sat.toFixed(3)),
  hue: Number(stats(netherTex).hue.toFixed(1)),
});
