import { existsSync, readdirSync } from "fs";
import { join } from "path";
import sharp from "sharp";
import { lum, rgbToHsl, type RGB } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";

async function load(path: string) {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

function collect(
  img: { data: Buffer; width: number; height: number },
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  pred: (r: number, g: number, b: number, y: number, h: number, s: number, l: number) => boolean,
) {
  const pixels: RGB[] = [];
  const xMax = Math.min(img.width, x1);
  const yMax = Math.min(img.height, y1);
  for (let y = Math.max(0, y0); y < yMax; y++) {
    for (let x = Math.max(0, x0); x < xMax; x++) {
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

function kmeans(pixels: RGB[], k: number, rounds = 14) {
  if (!pixels.length) return [];
  const centers: RGB[] = [];
  for (let i = 0; i < k; i++) centers.push([...pixels[Math.floor(((i + 0.5) * pixels.length) / k)]] as RGB);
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
      return {
        n,
        rgb,
        hue: Number(h.toFixed(1)),
        sat: Number(s.toFixed(3)),
        light: Number(l.toFixed(3)),
        aqua: rgb[1] - rgb[0],
        y: Number(lum(rgb[0], rgb[1], rgb[2]).toFixed(1)),
      };
    })
    .filter((row) => row.n > 0)
    .sort((a, b) => a.y - b.y);
}

function mean(pixels: RGB[]) {
  if (!pixels.length) return null;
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
  return {
    n: pixels.length,
    rgb,
    hue: Number(h.toFixed(1)),
    sat: Number(s.toFixed(3)),
    light: Number(l.toFixed(3)),
    aqua: rgb[1] - rgb[0],
    y: Number(lum(rgb[0], rgb[1], rgb[2]).toFixed(1)),
  };
}

function stats(data: Buffer) {
  let n = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  let sat = 0;
  let light = 0;
  let gray = 0;
  let warm = 0;
  const lights: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    n += 1;
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    sat += s;
    light += l;
    lights.push(lum(data[i], data[i + 1], data[i + 2]));
    if (s < 0.18 && l > 0.18 && l < 0.82) gray += 1;
    if (h < 50 && s > 0.22 && data[i] > data[i + 2] + 12) warm += 1;
  }
  lights.sort((a, b) => a - b);
  const dark = lights.slice(0, Math.max(1, Math.floor(lights.length * 0.08)));
  const pale = lights.slice(Math.floor(lights.length * 0.92));
  const meanL = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const rgb: RGB = [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
  const [h] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  return {
    n,
    rgb,
    hue: Number(h.toFixed(1)),
    sat: Number((sat / n).toFixed(3)),
    light: Number((light / n).toFixed(3)),
    aqua: Number((g / n - r / n).toFixed(1)),
    gray: Number((gray / n).toFixed(3)),
    warm: Number((warm / n).toFixed(3)),
    contrast: Number((meanL(pale) - meanL(dark)).toFixed(1)),
  };
}

function dist(a: RGB, b: RGB) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

const land = await load(`${root}/public/reference/norther-landscape-mockup.jpg`);
const water = await load(`${root}/public/reference/norther-frigid-water-mockup.jpg`);
console.log("mockup size", land.width, land.height, water.width, water.height);

const sx = land.width / 1024;
const sy = land.height / 576;
const box = (x0: number, y0: number, x1: number, y1: number) =>
  [Math.round(x0 * sx), Math.round(y0 * sy), Math.round(x1 * sx), Math.round(y1 * sy)] as const;

const bands = {
  castleBody: collect(land, ...box(700, 200, 960, 400), (r, _g, b, y, h, s) => y > 140 && b >= r && h > 195 && h < 230 && s > 0.08),
  castlePale: collect(land, ...box(760, 250, 980, 430), (r, _g, b, y) => y > 180 && b >= r),
  castleShadow: collect(land, ...box(620, 180, 980, 430), (r, _g, b, y, h) => b > r + 8 && y > 50 && y < 140 && h > 195 && h < 230),
  terraceTop: collect(land, ...box(280, 430, 620, 560), (r, _g, b, y, h, s) => y > 150 && b >= r && h > 190 && h < 230 && s > 0.08),
  lakeAqua: collect(land, ...box(430, 380, 860, 640), (r, g, b, y, h, s) => y > 70 && y < 210 && b > r + 8 && g > r + 10 && h > 170 && h < 210 && s > 0.22),
  lakeDeep: collect(water, ...box(430, 430, 860, 690), (r, g, b, y, h, s) => y > 12 && y < 90 && b > r + 16 && h > 185 && h < 220 && s > 0.28),
  cliff: collect(land, ...box(20, 40, 300, 280), (r, _g, b, y) => b >= r && y < 90),
  trees: collect(land, ...box(40, 280, 300, 540), (r, g, b) => g > r + 8 && g > b),
  trunks: collect(land, ...box(90, 430, 150, 530), (r, g, b, y, h) => y < 90 && r > b + 8 && h > 15 && h < 50),
  berries: collect(land, ...box(40, 300, 220, 500), (r, g, b, y, h, s) => r > 90 && r > g + 20 && r > b + 20 && s > 0.3 && y > 40),
  auroraMint: collect(land, ...box(240, 8, 1000, 150), (r, g, b) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    return s > 0.28 && l > 0.38 && h > 155 && h < 200;
  }),
  auroraViolet: collect(land, ...box(240, 8, 1000, 150), (r, g, b) => {
    const [h, s, l] = rgbToHsl(r, g, b);
    return s > 0.22 && l > 0.28 && h > 250 && h < 310;
  }),
  snow: collect(land, ...box(40, 500, 280, 570), (r, _g, b, y) => y > 190 && b >= r),
  lantern: collect(land, ...box(70, 470, 160, 560), (r, g, b, y) => r > b + 20 && g > b && y > 80),
};

console.log("BAND MEANS");
for (const [name, pixels] of Object.entries(bands)) {
  console.log(name, JSON.stringify(mean(pixels)));
}
console.log("KMEANS");
for (const [name, pixels] of Object.entries(bands)) {
  console.log(name, JSON.stringify(kmeans(pixels, Math.min(5, Math.max(2, Math.floor(pixels.length / 400))))));
}

const targets: Record<string, RGB> = {
  terrace: mean(bands.terraceTop)?.rgb ?? [152, 190, 227],
  castle: mean(bands.castleBody)?.rgb ?? [97, 137, 186],
  pale: mean(bands.castlePale)?.rgb ?? [182, 200, 226],
  shadow: mean(bands.castleShadow)?.rgb ?? [64, 101, 147],
  aqua: mean(bands.lakeAqua)?.rgb ?? [91, 156, 208],
  deep: mean(bands.lakeDeep)?.rgb ?? [19, 67, 107],
  cliff: mean(bands.cliff)?.rgb ?? [34, 47, 67],
  trees: mean(bands.trees)?.rgb ?? [21, 43, 26],
  aurora: mean(bands.auroraMint)?.rgb ?? [160, 230, 237],
};

const blockDir = `${root}/public/vanilla/proposed/assets/minecraft/textures/block`;
const vanillaDir = `${root}/public/vanilla/assets/minecraft/textures/block`;
const files = readdirSync(blockDir).filter((name) => name.endsWith(".png")).sort();
console.log("WORLD AUDIT", files.length);
const rows = [];
for (const file of files) {
  const baked = await load(join(blockDir, file));
  const after = stats(baked.data);
  const vanillaPath = join(vanillaDir, file);
  let same = false;
  if (existsSync(vanillaPath)) {
    const vanilla = await load(vanillaPath);
    same = vanilla.data.equals(baked.data);
  }
  const nearest = Object.entries(targets)
    .map(([name, rgb]) => ({ name, d: Number(dist(after.rgb, rgb).toFixed(1)) }))
    .sort((a, b) => a.d - b.d)[0];
  const row = { file, same, ...after, nearest: nearest.name, dist: nearest.d };
  rows.push(row);
  const flags = [];
  if (same) flags.push("UNCHANGED");
  if (after.gray > 0.28) flags.push("GRAY");
  if (after.warm > 0.18) flags.push("WARM");
  if (after.contrast < 12) flags.push("FLAT");
  if (after.rgb[2] <= after.rgb[0] && after.warm < 0.2 && after.hue > 40) flags.push("NOTBLUE");
  if (flags.length) console.log("FLAG", JSON.stringify({ ...row, flags }));
}
console.log("ALL WORLD");
for (const row of rows) console.log(JSON.stringify(row));
