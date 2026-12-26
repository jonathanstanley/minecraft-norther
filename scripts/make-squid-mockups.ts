import { mkdirSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const srcDir = `${root}/public/mobs`;
const outDir = `${root}/docs/mobs/squid-mockups`;

mkdirSync(outDir, { recursive: true });

type RGB = [number, number, number];
type Image = { data: Buffer; width: number; height: number };

const SQUID_FACE: RGB = [69, 89, 106];
const SQUID_WHITE: RGB = [208, 208, 210];
const SQUID_PUPIL: RGB = [16, 16, 16];
const GLOW_FACE: RGB = [41, 132, 133];
const GLOW_EYE: RGB = [135, 208, 168];
const GLOW_PUPIL: RGB = [18, 48, 42];
const GLOW_SMILE: RGB = [12, 62, 58];

async function load(path: string): Promise<Image> {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

async function save(image: Image, path: string) {
  await sharp(image.data, { raw: { width: image.width, height: image.height, channels: 4 } })
    .png()
    .toFile(path);
}

function idx(image: Image, x: number, y: number) {
  return (y * image.width + x) * 4;
}

function get(image: Image, x: number, y: number): RGB | null {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return null;
  const i = idx(image, x, y);
  if (image.data[i + 3] < 8) return null;
  return [image.data[i], image.data[i + 1], image.data[i + 2]];
}

function set(image: Image, x: number, y: number, color: RGB) {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return;
  const i = idx(image, x, y);
  if (image.data[i + 3] < 8) return;
  image.data[i] = color[0];
  image.data[i + 1] = color[1];
  image.data[i + 2] = color[2];
}

function clone(image: Image): Image {
  return { data: Buffer.from(image.data), width: image.width, height: image.height };
}

function isSquidEye(color: RGB) {
  const [r, g, b] = color;
  return (r > 180 && g > 180 && b > 180) || (r < 25 && g < 25 && b < 25);
}

function isGlowEye(color: RGB) {
  const [r, g, b] = color;
  return r > 90 && r < 170 && g > 170 && b > 120 && b < 200;
}

function inBox(x: number, y: number, box: [number, number, number, number]) {
  return x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3];
}

function eyeMask(
  image: Image,
  pred: (color: RGB) => boolean,
  boxes?: Array<[number, number, number, number]>,
) {
  const mask = new Uint8Array(image.width * image.height);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const color = get(image, x, y);
      if (!color || !pred(color)) continue;
      if (boxes && !boxes.some((box) => inBox(x, y, box))) continue;
      mask[y * image.width + x] = 1;
    }
  }
  return mask;
}

function paintCenteredPupils(
  image: Image,
  mask: Uint8Array,
  white: RGB,
  pupil: RGB,
  splitX: number,
) {
  const left: Array<[number, number]> = [];
  const right: Array<[number, number]> = [];
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (!mask[y * image.width + x]) continue;
      (x < splitX ? left : right).push([x, y]);
    }
  }
  for (const eye of [left, right]) {
    if (!eye.length) continue;
    let sx = 0;
    let sy = 0;
    for (const [x, y] of eye) {
      sx += x;
      sy += y;
    }
    const cx = sx / eye.length;
    const cy = sy / eye.length;
    for (const [x, y] of eye) set(image, x, y, white);
    for (const [x, y] of eye) {
      if (Math.abs(x - cx) <= 2.2 && Math.abs(y - cy) <= 2.6) set(image, x, y, pupil);
    }
  }
}

function paintHappyEyes(image: Image, mask: Uint8Array, face: RGB, lid: RGB, splitX: number) {
  const left: Array<[number, number]> = [];
  const right: Array<[number, number]> = [];
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (!mask[y * image.width + x]) continue;
      set(image, x, y, face);
      (x < splitX ? left : right).push([x, y]);
    }
  }
  for (const eye of [left, right]) {
    if (!eye.length) continue;
    const minX = Math.min(...eye.map((p) => p[0]));
    const maxX = Math.max(...eye.map((p) => p[0]));
    const minY = Math.min(...eye.map((p) => p[1]));
    const maxY = Math.max(...eye.map((p) => p[1]));
    const midY = Math.round((minY + maxY) / 2);
    const inset = Math.max(1, Math.round((maxX - minX) * 0.12));
    for (const [x, y] of eye) {
      if (x < minX + inset || x > maxX - inset) continue;
      if (y === midY || y === midY + 1) set(image, x, y, lid);
    }
  }
}

function paintSmile(image: Image, points: Array<[number, number]>, color: RGB) {
  for (const [x, y] of points) set(image, x, y, color);
}

function recolorBody(image: Image, map: (color: RGB, x: number, y: number) => RGB | null) {
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const color = get(image, x, y);
      if (!color) continue;
      const next = map(color, x, y);
      if (next) set(image, x, y, next);
    }
  }
}

function lum(color: RGB) {
  return 0.3 * color[0] + 0.5 * color[1] + 0.2 * color[2];
}

function clamp(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function tintKeepShade(color: RGB, target: RGB, amount: number): RGB {
  const l = lum(color);
  const tl = lum(target) || 1;
  const shaded: RGB = [
    clamp(target[0] * (l / tl)),
    clamp(target[1] * (l / tl)),
    clamp(target[2] * (l / tl)),
  ];
  return [
    clamp(color[0] + (shaded[0] - color[0]) * amount),
    clamp(color[1] + (shaded[1] - color[1]) * amount),
    clamp(color[2] + (shaded[2] - color[2]) * amount),
  ];
}

async function shortenTentacles(image: Image, headBottom: number, scale: number) {
  const tentacleTop = headBottom;
  const tentacleHeight = image.height - tentacleTop;
  const region = await sharp(image.data, {
    raw: { width: image.width, height: image.height, channels: 4 },
  })
    .extract({ left: 0, top: tentacleTop, width: image.width, height: tentacleHeight })
    .resize({
      width: image.width,
      height: Math.max(1, Math.round(tentacleHeight * scale)),
      kernel: "nearest",
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let y = tentacleTop; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const i = idx(image, x, y);
      image.data[i] = 0;
      image.data[i + 1] = 0;
      image.data[i + 2] = 0;
      image.data[i + 3] = 0;
    }
  }

  const destTop = tentacleTop;
  for (let y = 0; y < region.info.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const si = (y * image.width + x) * 4;
      if (region.data[si + 3] < 8) continue;
      const di = idx(image, x, destTop + y);
      image.data[di] = region.data[si];
      image.data[di + 1] = region.data[si + 1];
      image.data[di + 2] = region.data[si + 2];
      image.data[di + 3] = region.data[si + 3];
    }
  }
}

const squid = await load(`${srcDir}/squid.png`);
const glow = await load(`${srcDir}/glow-squid.png`);
const squidEyes = eyeMask(squid, isSquidEye);
const glowEyes = eyeMask(glow, isGlowEye, [
  [82, 80, 100, 102],
  [128, 108, 148, 132],
]);

const squidSmile: Array<[number, number]> = [
  [108, 118],
  [110, 119],
  [112, 120],
  [114, 120],
  [116, 120],
  [118, 119],
  [120, 118],
];
const glowSmile: Array<[number, number]> = [
  [104, 122],
  [106, 123],
  [108, 124],
  [110, 124],
  [112, 124],
  [114, 123],
  [116, 122],
];

{
  const image = clone(squid);
  paintCenteredPupils(image, squidEyes, SQUID_WHITE, SQUID_PUPIL, 115);
  paintSmile(image, squidSmile, SQUID_PUPIL);
  await save(image, `${outDir}/squid-friendly-face.png`);
}

{
  const image = clone(squid);
  paintCenteredPupils(image, squidEyes, SQUID_WHITE, SQUID_PUPIL, 115);
  paintSmile(image, squidSmile, SQUID_PUPIL);
  recolorBody(image, (color) => {
    if (isSquidEye(color)) return null;
    if (color[0] < 25 && color[1] < 25 && color[2] < 25) return null;
    return tintKeepShade(color, [42, 118, 168], 0.78);
  });
  await save(image, `${outDir}/squid-ocean-blue.png`);
}

{
  const image = clone(squid);
  paintHappyEyes(image, squidEyes, SQUID_FACE, SQUID_PUPIL, 115);
  paintSmile(image, squidSmile, SQUID_PUPIL);
  await save(image, `${outDir}/squid-happy.png`);
}

{
  const image = clone(squid);
  paintCenteredPupils(image, squidEyes, SQUID_WHITE, SQUID_PUPIL, 115);
  paintSmile(image, squidSmile, SQUID_PUPIL);
  await shortenTentacles(image, 147, 0.62);
  await save(image, `${outDir}/squid-short-tentacles.png`);
}

{
  const image = clone(glow);
  paintCenteredPupils(image, glowEyes, GLOW_EYE, GLOW_PUPIL, 118);
  paintSmile(image, glowSmile, GLOW_SMILE);
  await save(image, `${outDir}/glow-squid-friendly-face.png`);
}

{
  const image = clone(glow);
  paintCenteredPupils(image, glowEyes, GLOW_EYE, GLOW_PUPIL, 118);
  paintSmile(image, glowSmile, GLOW_SMILE);
  recolorBody(image, (color) => {
    if (isGlowEye(color)) return null;
    if (color[0] < 40 && color[1] < 80 && color[2] < 80) return null;
    return tintKeepShade(color, [28, 204, 188], 0.8);
  });
  await save(image, `${outDir}/glow-squid-ocean-blue.png`);
}

{
  const image = clone(glow);
  paintHappyEyes(image, glowEyes, GLOW_FACE, GLOW_PUPIL, 118);
  paintSmile(image, glowSmile, GLOW_SMILE);
  await save(image, `${outDir}/glow-squid-happy.png`);
}

{
  const image = clone(glow);
  paintCenteredPupils(image, glowEyes, GLOW_EYE, GLOW_PUPIL, 118);
  paintSmile(image, glowSmile, GLOW_SMILE);
  await shortenTentacles(image, 147, 0.62);
  await save(image, `${outDir}/glow-squid-short-tentacles.png`);
}

console.log("wrote minecraft-style squid mockups");
