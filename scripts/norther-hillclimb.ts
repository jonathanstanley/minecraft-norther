import { existsSync, mkdirSync, writeFileSync } from "fs";
import sharp from "sharp";
import { assets, hasNewLook, slug } from "../src/data/assets";
import { vanillaPreviewForAsset } from "../src/data/vanilla-preview";
import { applyLook } from "../src/lib/look-render";
import { lookRamps, lookSkins, lum, rgbToHsl, type LookPalette, type RGB, type Skin } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = "/tmp/norther-hillclimb";
mkdirSync(outDir, { recursive: true });

type Target = {
  rgb: RGB;
  hue: number;
  sat: number;
  light: number;
  darkY: number;
  lightY: number;
  aquaBias: number;
  blue: boolean;
};

type RampName = keyof typeof lookRamps;
type SkinName = keyof typeof lookSkins;

let seed = 20261226;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2 ** 32;
}

function hueDist(a: number, b: number) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

function isGlint(r: number, g: number, b: number) {
  return (
    (r > 220 && g > 220 && b > 220) ||
    (g > 180 && b > 180 && r < 210) ||
    (r > 160 && b > 170 && g < 170)
  );
}

function stats(data: Uint8Array | Buffer, skipGlints = false) {
  let n = 0;
  let sat = 0;
  let light = 0;
  let gray = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  let hue = 0;
  const lights: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    if (skipGlints && isGlint(data[i], data[i + 1], data[i + 2])) continue;
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    n += 1;
    sat += s;
    light += l;
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    hue += h;
    lights.push(lum(data[i], data[i + 1], data[i + 2]));
    if (s < 0.18 && l > 0.18 && l < 0.82) gray += 1;
  }
  lights.sort((a, b) => a - b);
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const darkY = mean(lights.slice(0, Math.max(1, Math.floor(lights.length * 0.08))));
  const lightY = mean(lights.slice(Math.floor(lights.length * 0.92)));
  return {
    n,
    sat: sat / n,
    light: light / n,
    gray: gray / n,
    r: r / n,
    g: g / n,
    b: b / n,
    hue: hue / n,
    darkY,
    lightY,
    contrast: lightY - darkY,
    aquaBias: g / n - r / n,
  };
}

async function loadMockup(path: string) {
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

function kmeans(pixels: RGB[], k: number, rounds = 12) {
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
      return { n, rgb, hue: h, sat: s, light: l };
    })
    .sort((a, b) => b.n - a.n);
}

function targetFrom(pixels: RGB[], blue: boolean): Target {
  const after = stats(Uint8Array.from(pixels.flatMap(([r, g, b]) => [r, g, b, 255])));
  return {
    rgb: [Math.round(after.r), Math.round(after.g), Math.round(after.b)],
    hue: after.hue,
    sat: after.sat,
    light: after.light,
    darkY: after.darkY,
    lightY: after.lightY,
    aquaBias: after.aquaBias,
    blue,
  };
}

function targetFromRgb(rgb: RGB, extra: Partial<Target> = {}): Target {
  const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  return {
    rgb,
    hue: h,
    sat: s,
    light: l,
    darkY: lum(rgb[0], rgb[1], rgb[2]) * 0.62,
    lightY: Math.min(255, lum(rgb[0], rgb[1], rgb[2]) * 1.28),
    aquaBias: rgb[1] - rgb[0],
    blue: rgb[2] > rgb[0],
    ...extra,
  };
}

const land = await loadMockup(`${root}/public/reference/norther-landscape-mockup.jpg`);
const water = await loadMockup(`${root}/public/reference/norther-frigid-water-mockup.jpg`);
const sx = land.width / 1024;
const sy = land.height / 576;
const box = (x0: number, y0: number, x1: number, y1: number) =>
  [Math.round(x0 * sx), Math.round(y0 * sy), Math.round(x1 * sx), Math.round(y1 * sy)] as const;

const castlePixels = collect(land, ...box(620, 180, 980, 430), (r, _g, b, y) => b > r + 8 && y > 70);
const cliffPixels = collect(land, ...box(40, 80, 280, 280), (r, _g, b, y) => b >= r && y < 110);
const lakePixels = collect(
  land,
  ...box(480, 400, 820, 620),
  (r, g, b, y, h, s) => y > 70 && y < 210 && b > r + 12 && g > r + 18 && h > 175 && h < 210 && s > 0.25,
);
const deepPixels = collect(
  water,
  ...box(500, 540, 780, 690),
  (r, g, b, y, h, s) => y > 20 && y < 110 && b > r + 20 && g > r && h > 185 && h < 220 && s > 0.3,
);
const treePixels = collect(land, ...box(40, 300, 280, 520), (r, g, b) => g > r + 8 && g > b);
const trunkPixels = collect(land, ...box(90, 430, 150, 530), (r, g, b, y, h) => y < 90 && r > b + 8 && h > 15 && h < 50);
const palePixels = collect(land, ...box(760, 250, 980, 430), (r, _g, b, y, h) => y > 170 && b >= r && h > 195 && h < 230);
const packedPixels = collect(
  land,
  ...box(280, 430, 520, 560),
  (r, _g, b, y, h, s) => y > 90 && b > r + 8 && h > 200 && h < 230 && s > 0.12 && s < 0.7,
);
const terracePixels = collect(
  land,
  ...box(280, 430, 620, 620),
  (r, _g, b, y, h, s) => y > 90 && b >= r && h > 190 && h < 230 && s > 0.08,
);
const terraceTopPixels = collect(
  land,
  ...box(280, 430, 620, 560),
  (r, _g, b, y, h, s) => y > 150 && b >= r && h > 190 && h < 230 && s > 0.08,
);
const castleBodyPixels = collect(
  land,
  ...box(620, 180, 980, 430),
  (r, _g, b, y, h, s) => b >= r && y > 140 && h > 190 && h < 230 && s < 0.55,
);
const castlePalePixels = collect(
  land,
  ...box(700, 200, 960, 400),
  (r, _g, b, y, h, s) => y > 165 && b >= r && h > 195 && h < 230 && s < 0.55,
);
const castleShadowPixels = collect(
  land,
  ...box(620, 180, 980, 430),
  (r, _g, b, y, h) => b > r + 8 && y > 50 && y < 140 && h > 195 && h < 230,
);
const auroraPixels = collect(land, ...box(280, 10, 1000, 140), (r, g, b) => {
  const [h, s, l] = rgbToHsl(r, g, b);
  return s > 0.28 && l > 0.38 && h > 155 && h < 200;
});

const castleK = kmeans(castlePixels, 5);
const cliffK = kmeans(cliffPixels, 4);
const lakeK = kmeans(lakePixels, 4);
const deepK = kmeans(deepPixels, 4);
const treeK = kmeans(treePixels, 3);
const paleK = kmeans(palePixels, 3);
const packedK = kmeans(packedPixels, 3);
const terraceK = kmeans(terracePixels, 4);
const terraceTopK = kmeans(terraceTopPixels, 4);
const castleBodyK = kmeans(castleBodyPixels, 4);
const castlePaleK = kmeans(castlePalePixels, 3);
const castleShadowK = kmeans(castleShadowPixels, 3);
const auroraK = kmeans(auroraPixels, 5);

const packed = packedK.find((row) => row.light > 0.38 && row.light < 0.52) ?? packedK[0];

const targets: Record<string, Target> = {
  ice: {
    ...targetFrom(castleBodyPixels, true),
    darkY: 118,
    lightY: 210,
  },
  snow: {
    ...targetFrom(terraceTopPixels, true),
    darkY: 118,
    lightY: 220,
    aquaBias: Math.max(32, targetFrom(terraceTopPixels, true).aquaBias),
  },
  frost: {
    ...targetFrom(castlePalePixels, true),
    darkY: 156,
    lightY: 226,
  },
  deep: {
    ...targetFrom(deepPixels, true),
    darkY: 36,
    lightY: 78,
  },
  sparkle: {
    ...targetFrom(treePixels, false),
    darkY: 18,
    lightY: 92,
  },
  cocoa: {
    ...targetFrom(trunkPixels, false),
    darkY: 18,
    lightY: 72,
  },
  soul: {
    ...targetFrom(castleShadowPixels, true),
    darkY: 62,
    lightY: 132,
  },
  icestone: {
    ...targetFrom(cliffPixels, true),
    darkY: 26,
    lightY: 62,
  },
  glacial: {
    ...targetFrom(cliffPixels, true),
    darkY: 24,
    lightY: 64,
  },
  glow: {
    ...targetFrom(auroraPixels, true),
    darkY: 128,
    lightY: 230,
    aquaBias: Math.max(70, targetFrom(auroraPixels, true).aquaBias),
  },
  frigid: {
    ...targetFrom(lakePixels, true),
    darkY: 96,
    lightY: 196,
    aquaBias: Math.max(48, targetFrom(lakePixels, true).aquaBias),
  },
  hail: {
    ...targetFrom(castlePalePixels, true),
    darkY: 96,
    lightY: 226,
  },
  aurora: targetFrom(
    auroraPixels.filter(([r, g, b]) => {
      const [h, s] = rgbToHsl(r, g, b);
      return s > 0.35 && h > 170 && h < 200;
    }),
    false,
  ),
};

function seedRamp(name: RampName, clusters: Array<{ rgb: RGB; sat?: number }>, extra: RGB[] = []) {
  const usable = clusters.filter((row) => (row.sat ?? 1) >= 0.22);
  const stops = [...(usable.length ? usable : clusters).map((row) => row.rgb), ...extra]
    .sort((a, b) => lum(a[0], a[1], a[2]) - lum(b[0], b[1], b[2]))
    .filter((rgb, i, all) => i === 0 || lum(rgb[0], rgb[1], rgb[2]) - lum(all[i - 1][0], all[i - 1][1], all[i - 1][2]) > 8);
  const need = lookRamps[name].length;
  if (stops.length < 2) return;
  const picked: RGB[] = [];
  for (let i = 0; i < need; i++) {
    const t = need === 1 ? 0 : i / (need - 1);
    const x = t * (stops.length - 1);
    const lo = Math.floor(x);
    const hi = Math.min(stops.length - 1, lo + 1);
    const u = x - lo;
    picked.push([
      Math.round(stops[lo][0] + (stops[hi][0] - stops[lo][0]) * u),
      Math.round(stops[lo][1] + (stops[hi][1] - stops[lo][1]) * u),
      Math.round(stops[lo][2] + (stops[hi][2] - stops[lo][2]) * u),
    ]);
  }
  setRamp(name, clampRamp(name, picked));
}

console.log(
  "mockup kmeans",
  JSON.stringify(
    {
      castle: castleK,
      castleBody: castleBodyK,
      castleShadow: castleShadowK,
      terrace: terraceK,
      terraceTop: terraceTopK,
      castlePale: castlePaleK,
      cliff: cliffK,
      lake: lakeK,
      deep: deepK,
      trees: treeK,
      pale: paleK,
      packed: packedK,
      aurora: auroraK,
    },
    null,
    2,
  ),
);
console.log("class targets", JSON.stringify(targets, null, 2));

async function load(name: string) {
  const { data, info } = await sharp(`${root}/public/assets/${slug(name)}.png`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

async function loadPath(path: string) {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

async function loadWorldTextures(name: string) {
  const preview = vanillaPreviewForAsset(name);
  const rows = [];
  for (const rel of preview?.textures ?? []) {
    if (!rel.endsWith(".png")) continue;
    if (rel.endsWith("/netherrack.png") && name !== "Netherrack") continue;
    const path = `${root}/public/vanilla/${rel}`;
    if (!existsSync(path)) continue;
    rows.push({ path: rel, src: await loadPath(path) });
  }
  return rows;
}

function score(after: ReturnType<typeof stats>, before: ReturnType<typeof stats>, target: Target) {
  const color = Math.hypot(after.r - target.rgb[0], after.g - target.rgb[1], after.b - target.rgb[2]);
  const hue = hueDist(after.hue, target.hue);
  const sat = Math.abs(after.sat - target.sat) * 80;
  const light = Math.abs(after.light - target.light) * 90;
  const dark = Math.abs(after.darkY - target.darkY) * 0.28;
  const pale = Math.abs(after.lightY - target.lightY) * 0.28;
  const contrastDrop = Math.max(0, 1 - after.contrast / Math.max(8, before.contrast)) * 160;
  const gray = after.gray * 70;
  const blue = target.blue && after.b <= after.r ? 40 : 0;
  const aqua = Math.abs(after.aquaBias - target.aquaBias) * 0.55;
  return color + hue * 1.15 + sat + light + dark + pale + contrastDrop + gray + blue + aqua;
}

const skipScore = new Set([
  "Ruined Portal",
  "Delta",
  "Bastion Remnant",
  "Crying Obsidian",
  "Respawn Anchor",
  "Soul Lantern",
  "Soul Torch",
  "Soul Campfire",
  "Monster Spawner",
  "Gilded Blackstone",
  "Nether Gold Ore",
  "Nether Quartz Ore",
  "Ancient Debris",
  "Huge Crimson Fungus",
  "Huge Warped Fungus",
  "Netherite Sword",
  "Netherite Pickaxe",
  "Netherite Axe",
  "Netherite Shovel",
  "Netherite Hoe",
  "Netherite Spear",
]);

const worldKinds = new Set(["Block", "Fluid", "Feature", "Structure", "Item"]);

function classAssets(palettes: LookPalette[]) {
  return assets
    .filter(
      (asset) =>
        hasNewLook(asset) &&
        asset.palette &&
        palettes.includes(asset.palette) &&
        worldKinds.has(asset.kind) &&
        !skipScore.has(asset.current),
    )
    .map((asset) => asset.current);
}

const rampBounds: Record<
  RampName,
  { y: Array<[number, number]>; blue: boolean; green?: boolean }
> = {
  ice: { y: [[110, 145], [140, 168], [158, 186], [176, 206], [198, 232]], blue: true },
  snow: { y: [[140, 175], [165, 195], [175, 205], [190, 220], [210, 240]], blue: true },
  frost: { y: [[140, 180], [168, 204], [190, 220], [210, 238], [228, 252]], blue: true },
  deep: { y: [[18, 48], [28, 68], [42, 88], [62, 112]], blue: true },
  soul: { y: [[50, 80], [70, 100], [90, 120], [115, 150]], blue: true },
  cliff: { y: [[18, 48], [28, 62], [42, 78], [62, 108]], blue: true },
  frigid: { y: [[90, 130], [115, 150], [130, 165], [145, 180], [175, 215]], blue: true },
  hail: { y: [[130, 168], [160, 198], [185, 218], [200, 232], [220, 250]], blue: true },
  sparkle: { y: [[10, 36], [22, 58], [36, 72], [52, 96]], blue: false, green: true },
  glow: { y: [[128, 170], [160, 198], [176, 214], [196, 230], [216, 248]], blue: true },
};

function cloneRamp(stops: RGB[]) {
  return stops.map((stop) => [...stop] as RGB);
}

function setRamp(name: RampName, stops: RGB[]) {
  const dest = lookRamps[name];
  dest.length = stops.length;
  for (let i = 0; i < stops.length; i++) dest[i] = [...stops[i]] as RGB;
}

function clampRamp(name: RampName, stops: RGB[]) {
  const bound = rampBounds[name];
  const next = stops.map((stop, i) => {
    const rgb: RGB = [
      Math.max(0, Math.min(255, Math.round(stop[0]))),
      Math.max(0, Math.min(255, Math.round(stop[1]))),
      Math.max(0, Math.min(255, Math.round(stop[2]))),
    ];
    if (bound.green) {
      rgb[1] = Math.max(rgb[1], rgb[0] + 8, rgb[2] + 4);
    } else if (bound.blue) {
      rgb[2] = Math.max(rgb[2], rgb[0] + 10);
      if (name === "cliff") rgb[1] = Math.min(rgb[1], rgb[2] - 4);
    }
    const y = lum(rgb[0], rgb[1], rgb[2]);
    const [lo, hi] = bound.y[i] ?? [0, 255];
    if (y < lo || y > hi) {
      const target = Math.max(lo, Math.min(hi, y));
      const scale = target / Math.max(1, y);
      rgb[0] = Math.max(0, Math.min(255, Math.round(rgb[0] * scale)));
      rgb[1] = Math.max(0, Math.min(255, Math.round(rgb[1] * scale)));
      rgb[2] = Math.max(0, Math.min(255, Math.round(rgb[2] * scale)));
    }
    return rgb;
  });
  next.sort((a, b) => lum(a[0], a[1], a[2]) - lum(b[0], b[1], b[2]));
  return next;
}

function mutateRamp(name: RampName, stops: RGB[], step: number) {
  const next = cloneRamp(stops);
  const i = Math.floor(rand() * next.length);
  const c = Math.floor(rand() * 3);
  next[i][c] = next[i][c] + (rand() * 2 - 1) * 22 * step;
  if (rand() < 0.35) {
    const j = Math.floor(rand() * next.length);
    next[j][Math.floor(rand() * 3)] += (rand() * 2 - 1) * 14 * step;
  }
  return clampRamp(name, next);
}

const skinBounds: Record<
  string,
  {
    hue: [number, number];
    sat: [number, number];
    lMin: [number, number];
    lMax: [number, number];
    aqua: [number, number];
    aquaHue: [number, number];
    span: number;
  }
> = {
  ice: { hue: [210, 218], sat: [0.34, 0.52], lMin: [0.22, 0.36], lMax: [0.78, 0.9], aqua: [0.08, 0.28], aquaHue: [198, 214], span: 0.48 },
  snow: { hue: [204, 214], sat: [0.4, 0.56], lMin: [0.28, 0.46], lMax: [0.84, 0.96], aqua: [0.16, 0.32], aquaHue: [198, 210], span: 0.42 },
  frost: { hue: [210, 218], sat: [0.38, 0.58], lMin: [0.36, 0.52], lMax: [0.86, 0.96], aqua: [0.08, 0.28], aquaHue: [198, 214], span: 0.4 },
  deep: { hue: [202, 212], sat: [0.62, 0.84], lMin: [0.02, 0.16], lMax: [0.28, 0.48], aqua: [0.12, 0.32], aquaHue: [196, 210], span: 0.22 },
  sparkle: { hue: [126, 140], sat: [0.26, 0.5], lMin: [0.02, 0.16], lMax: [0.22, 0.36], aqua: [0, 0.04], aquaHue: [196, 208], span: 0.18 },
  cocoa: { hue: [24, 36], sat: [0.48, 0.74], lMin: [0.06, 0.14], lMax: [0.24, 0.4], aqua: [0, 0], aquaHue: [196, 208], span: 0.14 },
  soul: { hue: [208, 218], sat: [0.32, 0.5], lMin: [0.18, 0.32], lMax: [0.42, 0.62], aqua: [0.08, 0.28], aquaHue: [198, 212], span: 0.22 },
  icestone: { hue: [212, 222], sat: [0.3, 0.44], lMin: [0.02, 0.12], lMax: [0.28, 0.46], aqua: [0.02, 0.12], aquaHue: [204, 218], span: 0.22 },
  glacial: { hue: [210, 222], sat: [0.28, 0.46], lMin: [0.02, 0.14], lMax: [0.3, 0.5], aqua: [0.04, 0.16], aquaHue: [202, 216], span: 0.22 },
  glow: { hue: [176, 190], sat: [0.42, 0.68], lMin: [0.46, 0.62], lMax: [0.82, 0.96], aqua: [0.42, 0.72], aquaHue: [176, 190], span: 0.28 },
  frigid: { hue: [198, 208], sat: [0.5, 0.68], lMin: [0.22, 0.36], lMax: [0.66, 0.82], aqua: [0.34, 0.62], aquaHue: [188, 204], span: 0.38 },
  hail: { hue: [206, 216], sat: [0.38, 0.56], lMin: [0.34, 0.48], lMax: [0.8, 0.94], aqua: [0.12, 0.32], aquaHue: [198, 210], span: 0.38 },
};

function clampSkin(name: string, skin: Skin): Skin {
  const bound = skinBounds[name];
  const next = { ...skin };
  next.hue = Math.max(bound.hue[0], Math.min(bound.hue[1], next.hue));
  next.sat = Math.max(bound.sat[0], Math.min(bound.sat[1], next.sat));
  next.lMin = Math.max(bound.lMin[0], Math.min(bound.lMin[1], next.lMin));
  next.lMax = Math.max(bound.lMax[0], Math.min(bound.lMax[1], next.lMax));
  next.aqua = Math.max(bound.aqua[0], Math.min(bound.aqua[1], next.aqua));
  next.aquaHue = Math.max(bound.aquaHue[0], Math.min(bound.aquaHue[1], next.aquaHue));
  if (next.lMax < next.lMin + bound.span) next.lMax = Math.min(bound.lMax[1], next.lMin + bound.span);
  if (next.lMax < next.lMin + bound.span) next.lMin = Math.max(bound.lMin[0], next.lMax - bound.span);
  return next;
}

function mutateSkin(name: string, skin: Skin, step: number): Skin {
  const next = { ...skin };
  const keys: Array<keyof Skin> = ["hue", "sat", "lMin", "lMax", "aqua", "aquaHue"];
  const key = keys[Math.floor(rand() * keys.length)];
  if (key === "hue") next.hue = next.hue + (rand() * 2 - 1) * 8 * step;
  if (key === "sat") next.sat = next.sat + (rand() * 2 - 1) * 0.08 * step;
  if (key === "lMin") next.lMin = next.lMin + (rand() * 2 - 1) * 0.06 * step;
  if (key === "lMax") next.lMax = next.lMax + (rand() * 2 - 1) * 0.06 * step;
  if (key === "aqua") next.aqua = next.aqua + (rand() * 2 - 1) * 0.16 * step;
  if (key === "aquaHue") next.aquaHue = next.aquaHue + (rand() * 2 - 1) * 8 * step;
  return clampSkin(name, next);
}

seedRamp("snow", terraceTopK, [[180, 210, 239], [196, 216, 238]]);
seedRamp("ice", [...castleBodyK, ...castlePaleK], [[186, 202, 226]]);
seedRamp("frost", paleK, [[232, 240, 248]]);
seedRamp("deep", deepK);
seedRamp("frigid", lakeK, [[149, 201, 239]]);
seedRamp("cliff", cliffK);
seedRamp("sparkle", treeK);
seedRamp("soul", castleShadowK);
seedRamp("hail", castlePaleK, [[228, 244, 241]]);
seedRamp("glow", auroraK, [[177, 244, 243]]);
console.log("seeded ramps", JSON.stringify(lookRamps, null, 2));

const jobs: Array<{
  name: string;
  ramp?: RampName;
  skin?: SkinName;
  extraSkin?: SkinName;
  palettes: LookPalette[];
  target: keyof typeof targets;
  iterations: number;
}> = [
  { name: "ice", ramp: "ice", skin: "ice", palettes: ["ice"], target: "ice", iterations: 140 },
  { name: "snow", ramp: "snow", skin: "snow", palettes: ["snow"], target: "snow", iterations: 140 },
  { name: "frost", ramp: "frost", skin: "frost", palettes: ["frost"], target: "frost", iterations: 140 },
  { name: "deep", ramp: "deep", skin: "deep", palettes: ["deep"], target: "deep", iterations: 120 },
  { name: "sparkle", ramp: "sparkle", skin: "sparkle", palettes: ["sparkle"], target: "sparkle", iterations: 120 },
  { name: "cocoa", skin: "cocoa", palettes: ["cocoa"], target: "cocoa", iterations: 160 },
  { name: "soul", ramp: "soul", skin: "soul", palettes: ["soul"], target: "soul", iterations: 120 },
  { name: "icestone", ramp: "cliff", skin: "icestone", extraSkin: "glacial", palettes: ["icestone", "glacial"], target: "icestone", iterations: 140 },
  { name: "glow", ramp: "glow", skin: "glow", palettes: ["glow"], target: "glow", iterations: 160 },
  { name: "frigid", ramp: "frigid", skin: "frigid", palettes: ["frigid"], target: "frigid", iterations: 140 },
  { name: "hail", ramp: "hail", skin: "hail", palettes: ["hail"], target: "hail", iterations: 120 },
];

const netherrackSrc = await load("Netherrack");
const lavaSrc = await load("Lava");
const warpedSrc = await load("Warped Stem");
const magmaSrc = await load("Magma Block");
const soulSrc = await load("Soul Soil");
const sandSrc = await load("Soul Sand");
const bricksSrc = await load("Nether Bricks");
const cocoaSrc = await load("Crimson Stem");
const glowSrc = await load("Glowstone");
const boneSrc = await load("Bone Block");

function paintNamed(src: { data: Buffer; width: number; height: number }, name: string) {
  const copy = Buffer.from(src.data);
  const palette = (assets.find((row) => row.current === name)?.palette ?? "snow") as LookPalette;
  applyLook({ data: copy, width: src.width, height: src.height }, palette, name);
  return stats(copy, name === "Crimson Stem");
}

function distinctPenalty(name: string) {
  const ice = paintNamed(netherrackSrc, "Netherrack");
  let penalty = 0;
  if (name === "frost") {
    const frost = paintNamed(warpedSrc, "Warped Stem");
    if (frost.light <= ice.light + 0.06) penalty += 80;
    if (frost.light < 0.76) penalty += 40;
    if (frost.contrast < 36) penalty += 90;
  }
  if (name === "frigid") {
    const lava = paintNamed(lavaSrc, "Lava");
    if (lava.hue >= ice.hue) penalty += 70;
    if (lava.aquaBias <= ice.aquaBias + 16) penalty += 80;
    if (lava.g <= lava.r + 36) penalty += 60;
    if (lava.hue < 198 || lava.hue > 208) penalty += 40;
    if (lava.light < 0.42 || lava.light > 0.64) penalty += 40;
  }
  if (name === "hail") {
    const hail = paintNamed(magmaSrc, "Magma Block");
    if (hail.light <= ice.light + 0.02) penalty += 40;
    if (hail.contrast < ice.contrast * 0.72) penalty += 40;
  }
  if (name === "soul") {
    const soul = paintNamed(soulSrc, "Soul Soil");
    if (soul.light >= ice.light - 0.04) penalty += 50;
    const sand = paintNamed(sandSrc, "Soul Sand");
    if (Math.abs(sand.light - ice.light) < 0.04) penalty += 40;
  }
  if (name === "ice") {
    const bricks = paintNamed(bricksSrc, "Nether Bricks");
    if (bricks.light < 0.58 || bricks.light > 0.8) penalty += 40;
    if (bricks.hue < 208 || bricks.hue > 218) penalty += 30;
    if (bricks.sat < 0.28) penalty += 30;
    if (Math.hypot(bricks.r - targets.ice.rgb[0], bricks.g - targets.ice.rgb[1], bricks.b - targets.ice.rgb[2]) > 36) {
      penalty += 40;
    }
  }
  if (name === "snow") {
    if (ice.light < 0.62 || ice.light > 0.8) penalty += 50;
    if (ice.hue < 204 || ice.hue > 216) penalty += 30;
    if (ice.sat < 0.34 || ice.sat > 0.6) penalty += 40;
    if (ice.contrast < 48) penalty += 40;
    if (Math.abs(ice.light - targets.snow.light) > 0.08) penalty += 40;
  }
  if (name === "cocoa") {
    const stem = paintNamed(cocoaSrc, "Crimson Stem");
    if (stem.r <= stem.b) penalty += 80;
    if (stem.hue < 18 || stem.hue > 50) penalty += 50;
    if (stem.light > 0.28) penalty += 40;
  }
  if (name === "glow") {
    const glow = paintNamed(glowSrc, "Glowstone");
    if (glow.b <= glow.r) penalty += 80;
    if (glow.g <= glow.r + 36) penalty += 70;
    if (glow.light < 0.62) penalty += 50;
    if (glow.hue < 176 || glow.hue > 196) penalty += 40;
    if (glow.sat < 0.42) penalty += 40;
  }
  if (name === "frost") {
    const bone = paintNamed(boneSrc, "Bone Block");
    if (bone.b <= bone.r) penalty += 60;
    if (bone.light < 0.7) penalty += 50;
    if (bone.contrast < 18) penalty += 40;
  }
  return penalty;
}

const winners: Record<string, { ramp?: RGB[]; skin?: Skin; extraSkin?: Skin }> = {};

for (const job of jobs) {
  const names = classAssets(job.palettes);
  if (!names.length) throw new Error(`no scoring assets for ${job.name}`);
  const skipGlints = job.name === "sparkle" || job.name === "cocoa";
  const loaded = [];
  for (const asset of names) {
    const src = await load(asset);
    if (asset !== "Soul Sand") {
      loaded.push({
        asset,
        src,
        before: stats(src.data, skipGlints),
        palette: (assets.find((row) => row.current === asset)?.palette ?? "snow") as LookPalette,
        world: false,
      });
    }
    for (const texture of await loadWorldTextures(asset)) {
      loaded.push({
        asset,
        src: texture.src,
        before: stats(texture.src.data, skipGlints),
        palette: (assets.find((row) => row.current === asset)?.palette ?? "snow") as LookPalette,
        world: true,
      });
    }
  }

  let bestRamp = job.ramp ? clampRamp(job.ramp, cloneRamp(lookRamps[job.ramp])) : undefined;
  let bestSkin = job.skin ? clampSkin(job.skin, { ...lookSkins[job.skin] }) : undefined;
  let bestExtra = job.extraSkin ? clampSkin(job.extraSkin, { ...lookSkins[job.extraSkin] }) : undefined;

  const apply = (ramp: RGB[] | undefined, skin: Skin | undefined, extra: Skin | undefined) => {
    if (job.ramp && ramp) setRamp(job.ramp, ramp);
    if (job.skin && skin) Object.assign(lookSkins[job.skin], skin);
    if (job.extraSkin && extra) Object.assign(lookSkins[job.extraSkin], extra);
  };

  const evaluate = (ramp: RGB[] | undefined, skin: Skin | undefined, extra: Skin | undefined) => {
    apply(ramp, skin, extra);
    let value = 0;
    const painted: Array<{ asset: string; copy: Buffer; width: number; height: number }> = [];
    for (const row of loaded) {
      const copy = Buffer.from(row.src.data);
      applyLook({ data: copy, width: row.src.width, height: row.src.height }, row.palette, row.asset);
      const targetName = row.palette === "glacial" ? "glacial" : job.target;
      const weight = row.world ? 4.6 : 1;
      value += score(stats(copy, skipGlints), row.before, targets[targetName]) * weight;
      painted.push({ asset: row.asset, copy, width: row.src.width, height: row.src.height });
    }
    value = value / loaded.length + distinctPenalty(job.name);
    return { painted, value };
  };

  let current = evaluate(bestRamp, bestSkin, bestExtra);
  let bestScore = current.value;
  for (let i = 0; i < job.iterations; i++) {
    const step = Math.max(0.12, 1 - i / (job.iterations + 20));
    const trialRamp = job.ramp && bestRamp ? mutateRamp(job.ramp, bestRamp, step) : bestRamp;
    const trialSkin = job.skin && bestSkin ? (rand() < (job.ramp ? 0.28 : 1) ? mutateSkin(job.skin, bestSkin, step) : bestSkin) : bestSkin;
    const trialExtra =
      job.extraSkin && bestExtra ? (rand() < 0.35 ? mutateSkin(job.extraSkin, bestExtra, step) : bestExtra) : bestExtra;
    const trial = evaluate(trialRamp, trialSkin, trialExtra);
    if (trial.value < bestScore) {
      bestRamp = trialRamp;
      bestSkin = trialSkin;
      bestExtra = trialExtra;
      bestScore = trial.value;
      current = trial;
    }
  }
  apply(bestRamp, bestSkin, bestExtra);
  winners[job.name] = { ramp: bestRamp, skin: bestSkin, extraSkin: bestExtra };
  for (const row of current.painted) {
    await sharp(row.copy, { raw: { width: row.width, height: row.height, channels: 4 } })
      .png()
      .toFile(`${outDir}/${slug(row.asset)}.png`);
  }
  const primary = current.painted[0];
  const after = stats(primary.copy, skipGlints);
  console.log(
    job.name,
    JSON.stringify({
      ramp: bestRamp,
      skin: bestSkin
        ? {
            hue: Number(bestSkin.hue.toFixed(1)),
            sat: Number(bestSkin.sat.toFixed(3)),
            lMin: Number(bestSkin.lMin.toFixed(3)),
            lMax: Number(bestSkin.lMax.toFixed(3)),
            aqua: Number(bestSkin.aqua.toFixed(3)),
            aquaHue: Number(bestSkin.aquaHue.toFixed(1)),
          }
        : undefined,
      score: Number(bestScore.toFixed(2)),
      rgb: [Math.round(after.r), Math.round(after.g), Math.round(after.b)],
      hue: Number(after.hue.toFixed(1)),
      sat: Number(after.sat.toFixed(3)),
      light: Number(after.light.toFixed(3)),
      aquaBias: Number(after.aquaBias.toFixed(1)),
      gray: Number(after.gray.toFixed(3)),
      contrast: Number(after.contrast.toFixed(1)),
      target: targets[job.target].rgb,
      assets: names,
    }),
  );
}

writeFileSync(`${outDir}/winners.json`, JSON.stringify(winners, null, 2));
console.log("winners", JSON.stringify(winners, null, 2));

const classTargets: Record<string, keyof typeof targets> = {
  snow: "snow",
  ice: "ice",
  frost: "frost",
  deep: "deep",
  sparkle: "sparkle",
  cocoa: "cocoa",
  soul: "soul",
  icestone: "icestone",
  glacial: "glacial",
  glow: "glow",
  frigid: "frigid",
  hail: "hail",
  aurora: "aurora",
  glimmer: "aurora",
};

console.log("class audit");
let misses = 0;
for (const asset of assets) {
  if (!asset.lookChanged || !asset.palette) continue;
  const targetName = classTargets[asset.palette];
  if (!targetName) continue;
  const src = await load(asset.current);
  const copy = Buffer.from(src.data);
  applyLook({ data: copy, width: src.width, height: src.height }, asset.palette, asset.current);
  const after = stats(copy, asset.palette === "sparkle" || asset.palette === "cocoa");
  const target = targets[targetName];
  const dist = Math.hypot(after.r - target.rgb[0], after.g - target.rgb[1], after.b - target.rgb[2]);
  await sharp(copy, { raw: { width: src.width, height: src.height, channels: 4 } })
    .png()
    .toFile(`${outDir}/${slug(asset.current)}.png`);
  if (skipScore.has(asset.current) || dist < 42) continue;
  misses += 1;
  console.log(
    "miss",
    asset.current,
    asset.palette,
    JSON.stringify({
      rgb: [Math.round(after.r), Math.round(after.g), Math.round(after.b)],
      hue: Number(after.hue.toFixed(1)),
      light: Number(after.light.toFixed(3)),
      sat: Number(after.sat.toFixed(3)),
      dist: Number(dist.toFixed(1)),
      target: target.rgb,
    }),
  );
}
console.log("audit misses", misses);
