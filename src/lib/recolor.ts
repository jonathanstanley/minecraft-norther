export type RGB = [number, number, number];

export type LookPalette =
  | "keep"
  | "snow"
  | "frigid"
  | "frost"
  | "deep"
  | "sparkle"
  | "berry"
  | "cocoa"
  | "icestone"
  | "basalt"
  | "glacial"
  | "ice"
  | "glow"
  | "aurora"
  | "glimmer"
  | "soul"
  | "hail"
  | "quartz";

export type PixelBuffer = {
  data: Uint8ClampedArray | Uint8Array;
  width: number;
  height: number;
};

export type Skin = {
  hue: number;
  sat: number;
  lMin: number;
  lMax: number;
  aqua: number;
  aquaHue: number;
};

export const lookSkins = {
  ice: { hue: 214.4, sat: 0.42, lMin: 0.28, lMax: 0.84, aqua: 0.16, aquaHue: 206 },
  snow: { hue: 206.9, sat: 0.48, lMin: 0.4, lMax: 0.88, aqua: 0.22, aquaHue: 204 },
  frost: { hue: 214, sat: 0.46, lMin: 0.42, lMax: 0.92, aqua: 0.16, aquaHue: 206 },
  deep: { hue: 207.9, sat: 0.78, lMin: 0.08, lMax: 0.36, aqua: 0.28, aquaHue: 204 },
  soul: { hue: 213.1, sat: 0.42, lMin: 0.22, lMax: 0.54, aqua: 0.2, aquaHue: 206 },
  icestone: { hue: 213.2, sat: 0.36, lMin: 0.08, lMax: 0.34, aqua: 0.08, aquaHue: 214 },
  basalt: { hue: 215, sat: 0.42, lMin: 0.12, lMax: 0.32, aqua: 0.12, aquaHue: 210 },
  glacial: { hue: 216, sat: 0.34, lMin: 0.1, lMax: 0.38, aqua: 0.08, aquaHue: 210 },
  sparkle: { hue: 130.9, sat: 0.4, lMin: 0.05, lMax: 0.28, aqua: 0.02, aquaHue: 208 },
  cocoa: { hue: 30.3, sat: 0.73, lMin: 0.06, lMax: 0.24, aqua: 0, aquaHue: 200 },
  glow: { hue: 182.5, sat: 0.54, lMin: 0.52, lMax: 0.9, aqua: 0.58, aquaHue: 180 },
  frigid: { hue: 206.2, sat: 0.56, lMin: 0.28, lMax: 0.74, aqua: 0.58, aquaHue: 198 },
  hail: { hue: 210, sat: 0.5, lMin: 0.4, lMax: 0.86, aqua: 0.22, aquaHue: 204 },
  quartz: { hue: 214, sat: 0.18, lMin: 0.74, lMax: 0.92, aqua: 0, aquaHue: 200 },
} satisfies Record<string, Skin>;

const iceMortar: RGB = [232, 240, 248];
const icePale: RGB = [194, 208, 229];
const iceShadow: RGB = [50, 86, 130];
const icePacked: RGB = [73, 111, 158];
const iceCastle: RGB = [118, 156, 202];
const iceLight: RGB = [151, 173, 206];
const sparkleGlint: RGB = [248, 252, 255];
const aquaGlint: RGB = [88, 183, 215];
const auroraMint: RGB = [121, 212, 216];
const auroraMintLight: RGB = [139, 235, 230];
const violetGlint: RGB = [123, 95, 180];
const tearDeep: RGB = [28, 72, 118];
const waterLake: RGB = [89, 155, 206];
const waterLight: RGB = [145, 198, 236];
const waterDeep: RGB = [16, 61, 100];
const waterMid: RGB = [74, 142, 200];
const waterShade: RGB = [51, 117, 173];
const iceFleck: RGB = [189, 215, 241];
const cliffDeep: RGB = [24, 39, 58];
const cliffSlate: RGB = [35, 52, 73];
const cliffMid: RGB = [48, 66, 92];
const cliffLight: RGB = [63, 82, 112];
const needleDeep: RGB = [9, 28, 12];
const needle: RGB = [32, 58, 38];

export const lookRamps = {
  ice: [[97, 137, 186], [118, 156, 202], [151, 173, 206], [174, 192, 219], [201, 214, 237]] as RGB[],
  snow: [[112, 168, 214], [136, 184, 224], [152, 190, 224], [176, 206, 234], [208, 222, 240]] as RGB[],
  frost: [[132, 168, 214], [164, 190, 224], [192, 210, 234], [216, 228, 244], [236, 244, 252]] as RGB[],
  deep: [[1, 47, 82], [6, 60, 100], [16, 61, 100], [27, 72, 113]] as RGB[],
  soul: [[35, 65, 102], [49, 86, 130], [69, 107, 153], [83, 133, 189]] as RGB[],
  cliff: [[24, 39, 58], [36, 52, 76], [48, 66, 92], [63, 82, 112]] as RGB[],
  frigid: [[51, 117, 173], [74, 142, 200], [89, 155, 206], [103, 164, 217], [145, 198, 236]] as RGB[],
  hail: [[118, 156, 202], [148, 191, 226], [174, 207, 237], [201, 214, 237], [228, 240, 248]] as RGB[],
  sparkle: [[4, 19, 5], [14, 36, 17], [27, 54, 32], [49, 78, 58]] as RGB[],
  glow: [[79, 159, 183], [112, 217, 217], [121, 212, 216], [139, 235, 230], [177, 244, 243]] as RGB[],
};

export function clamp(n: number, lo = 0, hi = 1) {
  return Math.max(lo, Math.min(hi, n));
}

export function lum(r: number, g: number, b: number) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function hslToRgb(h: number, s: number, l: number): RGB {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s);
  const light = clamp(l);
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hue < 60) [rp, gp, bp] = [c, x, 0];
  else if (hue < 120) [rp, gp, bp] = [x, c, 0];
  else if (hue < 180) [rp, gp, bp] = [0, c, x];
  else if (hue < 240) [rp, gp, bp] = [0, x, c];
  else if (hue < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return [Math.round((rp + m) * 255), Math.round((gp + m) * 255), Math.round((bp + m) * 255)];
}

export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const light = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, light];
  const sat = light > 0.5 ? d / (2 - max - min) : d / (max + min);
  let hue = 0;
  if (max === rn) hue = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) hue = ((bn - rn) / d + 2) * 60;
  else hue = ((rn - gn) / d + 4) * 60;
  return [hue, sat, light];
}

export function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function isGold(r: number, g: number, b: number) {
  return r > 150 && g > 100 && r > b + 50 && g > b + 20;
}

function isQuartz(r: number, g: number, b: number) {
  const y = lum(r, g, b);
  return y > 108 && r > 128 && g > 108 && b > 88 && Math.abs(r - g) < 58 && r + 16 >= b;
}

export function isLava(r: number, g: number, b: number) {
  return (r > 90 && r > g + 12 && g >= b - 4 && b < 130) || (r > 150 && g > 80 && r > b + 40);
}

export function isMagma(r: number, g: number, b: number) {
  const y = lum(r, g, b);
  return y < 78 && r > g + 10 && Math.abs(g - b) <= 16 && r > 40 && b < 60;
}

function isWood(r: number, g: number, b: number) {
  const y = lum(r, g, b);
  return r > b + 20 && g > b + 12 && r >= g - 6 && r - g < 50 && y > 28 && y < 190 && r < 210;
}

function isFungusStem(r: number, g: number, b: number) {
  const y = lum(r, g, b);
  return y > 24 && y < 120 && r > b + 6 && g >= b - 4 && r - g < 42 && r < 150;
}

function isToolHandle(r: number, g: number, b: number) {
  return r > 30 && r > g + 8 && r > b + 12 && Math.abs(g - b) < 20 && b < 80;
}

export function hash(x: number, y: number) {
  return (x * 374761393 + y * 668265263) >>> 0;
}

export function paintSkin(skin: Skin, t: number): RGB {
  const u = clamp(t);
  let hue = skin.hue;
  let sat = skin.sat;
  const light = skin.lMin + u * (skin.lMax - skin.lMin);
  if (skin.aqua > 0 && u > 0.55) {
    const k = ((u - 0.55) / 0.45) * skin.aqua;
    hue = hue + (skin.aquaHue - hue) * k;
    sat = Math.min(0.72, sat + 0.1 * k);
  }
  return hslToRgb(hue, sat, light);
}

function ramp(stops: RGB[], t: number): RGB {
  const u = clamp(t);
  if (stops.length === 1) return stops[0];
  const x = u * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  return mix(stops[i], stops[i + 1], x - i);
}

function paintRamp(stops: RGB[], skin: Skin, t: number): RGB {
  let painted = ramp(stops, t);
  const [, sat, light] = rgbToHsl(painted[0], painted[1], painted[2]);
  painted = mix(painted, hslToRgb(skin.hue, Math.max(sat, skin.sat * 0.92), light), 0.1);
  if (skin.aqua > 0 && t > 0.58) {
    const k = ((t - 0.58) / 0.42) * skin.aqua;
    painted = mix(painted, aquaGlint, k * 0.28);
  }
  return painted;
}

function invertIceCutoff(_asset: string) {
  return 0.2;
}

function paintIce(t: number, invertMortar: boolean, cutoff = 0.2): RGB {
  if (invertMortar && t < cutoff) {
    const u = t / cutoff;
    return mix(iceMortar, icePale, u * 0.18);
  }
  const u = invertMortar ? (t - cutoff) / (1 - cutoff) : t;
  let painted = paintRamp(lookRamps.ice, lookSkins.ice, u);
  if (u > 0.72) painted = mix(painted, lookRamps.ice[lookRamps.ice.length - 1], ((u - 0.72) / 0.28) * 0.22);
  if (u > 0.88) painted = mix(painted, auroraMint, 0.08);
  return painted;
}

function invertIceMortar(asset: string) {
  return asset === "Nether Fortress" || (asset.includes("Nether Brick") && !asset.includes("Red Nether Brick"));
}

function isLanternGlass(r: number, g: number, b: number) {
  return b > 90 && g > 80 && b > r + 16;
}

function isDebrisFleck(r: number, g: number, b: number) {
  return lum(r, g, b) > 88 && r > 100;
}

function isSceneLava(asset: string) {
  return asset === "Basalt Deltas" || asset === "Delta" || asset === "Bastion Remnant";
}

function isHugeFir(asset: string) {
  return asset === "Huge Crimson Fungus" || asset === "Huge Warped Fungus";
}

function isShroomGlow(r: number, g: number, b: number) {
  return r > 140 && g > 55 && b < 40 && r > b + 50 && g > b + 30;
}

function isHugeCrimsonTrunk(x: number, y: number) {
  return y >= 228 && x >= 136 && x <= 184;
}

function isCrimsonSproutStem(x: number, y: number) {
  return y >= 248 && x >= 130 && x <= 190;
}

function isNylium(asset: string) {
  return asset === "Crimson Nylium" || asset === "Warped Nylium";
}

function isNetherrackSide(r: number, g: number, b: number) {
  return r > g + 8 && r > b + 8;
}

function isGrayStone(r: number, g: number, b: number) {
  return Math.abs(r - g) < 18 && Math.abs(g - b) < 18 && r < 168;
}

function isWarmTip(r: number, g: number, b: number) {
  const orange = r > 140 && g > 55 && b < 50 && r > b + 50 && g > b + 30;
  const peach = r > 180 && g > 90 && b >= 40 && r > g + 20;
  return orange || peach;
}

function paintBerry(t: number): RGB {
  return hslToRgb(2, 0.64, 0.28 + clamp(t) * 0.28);
}

function isGraySpot(r: number, g: number, b: number) {
  return Math.abs(r - g) < 22 && Math.abs(g - b) < 22 && lum(r, g, b) > 90;
}

function isCryingTear(r: number, g: number, b: number) {
  const [h, s, l] = rgbToHsl(r, g, b);
  return s > 0.55 && l > 0.12 && b > r + 24 && b > g + 36 && h > 230;
}

function paintTear(t: number): RGB {
  return mix([12, 78, 108], [46, 156, 176], clamp(t));
}

function isNetheriteTool(asset: string) {
  return /^Netherite (Sword|Pickaxe|Axe|Shovel|Hoe|Spear)$/.test(asset);
}

function isPortalPurple(r: number, g: number, b: number) {
  return b > 70 && r > 40 && b > g + 20 && r > g;
}

function isMagentaFlame(r: number, g: number, b: number) {
  return r > 80 && b > 80 && g < 90 && r + b > g * 3;
}

function paintSnow(t: number): RGB {
  const u = clamp(0.08 + t * 0.9);
  let painted = paintRamp(lookRamps.snow, lookSkins.snow, u);
  if (u > 0.62) painted = mix(painted, lookRamps.snow[lookRamps.snow.length - 1], ((u - 0.62) / 0.38) * 0.28);
  if (u > 0.84) painted = mix(painted, auroraMint, 0.1);
  return painted;
}

function paintIceAsset(t: number, asset: string): RGB {
  const painted = paintIce(t, invertIceMortar(asset), invertIceCutoff(asset));
  return asset === "Nether Quartz Ore" ? mix(painted, paintIce(0.08, false), 0.62) : painted;
}

export function paintSnowLook(t: number): RGB {
  return paintSnow(t);
}

export function paintIceLook(t: number): RGB {
  return paintIce(t, false);
}

export function paintFrostLook(t: number): RGB {
  return paintFrost(t);
}

export function paintSparkleLook(t: number): RGB {
  return paintSparkle(t);
}

export function paintSoulLook(t: number): RGB {
  return paintSoul(t);
}

function paintFrost(t: number): RGB {
  let painted = paintRamp(lookRamps.frost, lookSkins.frost, t);
  if (t > 0.68) painted = mix(painted, lookRamps.frost[lookRamps.frost.length - 1], ((t - 0.68) / 0.32) * 0.16);
  if (t > 0.88) painted = mix(painted, auroraMint, 0.12);
  return painted;
}

function paintFrostHull(t: number): RGB {
  return paintFrost(0.4 + clamp(t) * 0.56);
}

function paintBone(t: number): RGB {
  const u = clamp(t);
  if (u < 0.38) return mix(paintIce(0.22 + u * 0.5, false), paintFrost(0.18), u / 0.38);
  return paintFrost(0.24 + ((u - 0.38) / 0.62) * 0.76);
}

function paintSoul(t: number): RGB {
  return paintRamp(lookRamps.soul, lookSkins.soul, t);
}

function paintSparkle(t: number): RGB {
  return paintRamp(lookRamps.sparkle, lookSkins.sparkle, t);
}

function paintDeep(t: number): RGB {
  return paintRamp(lookRamps.deep, lookSkins.deep, t);
}

function paintCliff(t: number, glacial = false): RGB {
  return paintRamp(lookRamps.cliff, glacial ? lookSkins.glacial : lookSkins.icestone, t);
}

function paintFrigid(t: number): RGB {
  const u = clamp(0.08 + t * 0.9);
  let painted = paintRamp(lookRamps.frigid, lookSkins.frigid, u);
  if (u > 0.34) painted = mix(painted, aquaGlint, ((u - 0.34) / 0.66) * 0.38);
  if (u > 0.72) painted = mix(painted, waterLight, ((u - 0.72) / 0.28) * 0.22);
  if (u > 0.9) painted = mix(painted, auroraMint, 0.14);
  return painted;
}

function paintHail(t: number): RGB {
  let painted = paintRamp(lookRamps.hail, lookSkins.hail, t);
  if (t < 0.28) painted = mix(painted, lookRamps.hail[0], ((0.28 - t) / 0.28) * 0.35);
  if (t > 0.62) painted = mix(painted, lookRamps.hail[lookRamps.hail.length - 1], ((t - 0.62) / 0.38) * 0.22);
  if (t > 0.88) painted = mix(painted, auroraMint, 0.12);
  return painted;
}

function paintLamp(t: number): RGB {
  const u = clamp(t);
  let painted = paintRamp(lookRamps.glow, lookSkins.glow, 0.16 + u * 0.84);
  if (u > 0.42) painted = mix(painted, auroraMint, ((u - 0.42) / 0.58) * 0.28);
  if (u > 0.7) painted = mix(painted, auroraMintLight, ((u - 0.7) / 0.3) * 0.34);
  if (u > 0.9) painted = mix(painted, [177, 244, 243], 0.22);
  return painted;
}

function paintGlimmer(t: number): RGB {
  if (t < 0.18) return mix([28, 92, 118], [79, 183, 196], t / 0.18);
  if (t < 0.48) return mix([79, 183, 196], auroraMint, (t - 0.18) / 0.3);
  if (t < 0.78) return mix(auroraMint, auroraMintLight, (t - 0.48) / 0.3);
  return mix(auroraMintLight, [177, 244, 243], (t - 0.78) / 0.22);
}

function paintAurora(t: number, lantern: boolean): RGB {
  const dark: RGB = lantern ? [22, 78, 102] : [16, 64, 88];
  if (t < 0.16) return mix(dark, [79, 183, 196], t / 0.16);
  if (t < 0.42) return mix([79, 183, 196], auroraMint, (t - 0.16) / 0.26);
  if (t < 0.66) return mix(auroraMint, auroraMintLight, (t - 0.42) / 0.24);
  if (t < 0.84) return mix(auroraMintLight, violetGlint, (t - 0.66) / 0.18);
  return mix(violetGlint, [174, 147, 228], (t - 0.84) / 0.16);
}

function isObsidian(r: number, g: number, b: number) {
  const y = lum(r, g, b);
  return y < 72 && b >= r - 4 && b > g && r < 90 && g < 55;
}

function paintHolly(t: number): RGB {
  return hslToRgb(128, 0.5, 0.16 + clamp(t) * 0.24);
}

function paintDustedWood(t: number, x: number, y: number): RGB {
  let painted = paintSkin(lookSkins.cocoa, t);
  const n = hash(x, y);
  if (n % 7 === 0) painted = mix(painted, [236, 242, 248], 0.92);
  else if (n % 13 === 0) painted = mix(painted, [214, 226, 236], 0.7);
  return painted;
}

function paintRuinedPortal(r: number, g: number, b: number, t: number): RGB {
  if (isGold(r, g, b)) return mix([r, g, b], [255, 214, 74], 0.12);
  if (isPortalPurple(r, g, b) || isObsidian(r, g, b)) return [r, g, b];
  if (isNetherrackSide(r, g, b)) return paintSnow(t);
  if (isWood(r, g, b)) return [r, g, b];
  if (lum(r, g, b) < 48) return [r, g, b];
  if (isGrayStone(r, g, b) || Math.abs(r - g) < 22) return paintCliff(t);
  return paintSnow(t);
}

type RowSpan = { y: number; minX: number; maxX: number; n: number };

function rowSpans(image: PixelBuffer): Array<RowSpan | null> {
  const { data, width, height } = image;
  const rows: Array<RowSpan | null> = [];
  for (let y = 0; y < height; y++) {
    let minX = width;
    let maxX = -1;
    let n = 0;
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 16) continue;
      n += 1;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    }
    rows.push(n ? { y, minX, maxX, n } : null);
  }
  return rows;
}

function fitLine(points: RowSpan[], key: "minX" | "maxX") {
  const n = points.length;
  let sy = 0;
  let sx = 0;
  let syy = 0;
  let sxy = 0;
  for (const point of points) {
    sy += point.y;
    sx += point[key];
    syy += point.y * point.y;
    sxy += point.y * point[key];
  }
  const den = n * syy - sy * sy;
  if (!den) return null;
  const m = (n * sxy - sy * sx) / den;
  const b = (sx - m * sy) / n;
  return { m, b };
}

export function reconstructCube(image: PixelBuffer) {
  const rows = rowSpans(image);
  let left = image.width;
  let right = -1;
  for (const row of rows) {
    if (!row) continue;
    left = Math.min(left, row.minX);
    right = Math.max(right, row.maxX);
  }
  if (right - left < 24) return null;

  const touch = rows.filter((row): row is RowSpan => Boolean(row && (row.minX <= left + 1 || row.maxX >= right - 1)));
  if (touch.length < 8) return null;
  const sideTop = touch[0].y;
  const sideBot = touch[touch.length - 1].y;
  const topRows = rows.filter((row): row is RowSpan => Boolean(row && row.y < sideTop && row.n > 20));
  const botRows = rows.filter((row): row is RowSpan => Boolean(row && row.y > sideBot && row.n > 20));
  if (topRows.length < 8 || botRows.length < 8) return null;

  const topMin = fitLine(topRows, "minX");
  const topMax = fitLine(topRows, "maxX");
  const botMin = fitLine(botRows, "minX");
  const botMax = fitLine(botRows, "maxX");
  if (!topMin || !topMax || !botMin || !botMax || !topMin.m || !topMax.m || !botMin.m || !botMax.m) return null;

  const cx = (left + right) / 2;
  const yTop = Math.round(((cx - topMin.b) / topMin.m + (cx - topMax.b) / topMax.m) / 2);
  const yBot = Math.round(((cx - botMin.b) / botMin.m + (cx - botMax.b) / botMax.m) / 2);
  return { left, right, cx, sideTop, sideBot, yTop, yBot };
}

function cubeSpan(cube: NonNullable<ReturnType<typeof reconstructCube>>, y: number) {
  const { left, right, cx, sideTop, sideBot, yTop, yBot } = cube;
  if (y < yTop || y > yBot) return null;
  if (y <= sideTop) {
    const t = (y - yTop) / Math.max(1, sideTop - yTop);
    return [Math.round(cx + (left - cx) * t), Math.round(cx + (right - cx) * t)] as const;
  }
  if (y >= sideBot) {
    const t = (yBot - y) / Math.max(1, yBot - sideBot);
    return [Math.round(cx + (left - cx) * t), Math.round(cx + (right - cx) * t)] as const;
  }
  return [left, right] as const;
}

function nearestOpaque(image: PixelBuffer, x: number, y: number) {
  const { data, width, height } = image;
  for (let radius = 1; radius < 36; radius++) {
    let best = Number.POSITIVE_INFINITY;
    let sx = x;
    let sy = y;
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        if (data[(ny * width + nx) * 4 + 3] < 16) continue;
        const dist = dx * dx + dy * dy;
        if (dist < best) {
          best = dist;
          sx = nx;
          sy = ny;
        }
      }
    }
    if (best < Number.POSITIVE_INFINITY) return (sy * width + sx) * 4;
  }
  return -1;
}

function fillKeyedCubeHoles(image: PixelBuffer) {
  const cube = reconstructCube(image);
  if (!cube) return;
  const { data, width, height } = image;
  const y0 = Math.max(0, cube.yTop);
  const y1 = Math.min(height - 1, cube.yBot);

  for (let y = y0; y <= y1; y++) {
    const span = cubeSpan(cube, y);
    if (!span) continue;
    const minX = Math.max(0, span[0]);
    const maxX = Math.min(width - 1, span[1]);
    for (let x = minX; x <= maxX; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] >= 16) continue;
      const source = nearestOpaque(image, x, y);
      if (source < 0) continue;
      data[i] = data[source];
      data[i + 1] = data[source + 1];
      data[i + 2] = data[source + 2];
      data[i + 3] = 255;
    }
  }
}

function percentiles(values: number[]) {
  if (!values.length) return { lo: 0, hi: 255 };
  const sorted = [...values].sort((a, b) => a - b);
  return {
    lo: sorted[Math.floor(sorted.length * 0.04)] ?? 0,
    hi: sorted[Math.floor(sorted.length * 0.96)] ?? 255,
  };
}

function keepAccent(asset: string, r: number, g: number, b: number) {
  if ((asset === "Nether Gold Ore" || asset === "Gilded Blackstone" || asset === "Ancient Debris") && isGold(r, g, b)) {
    return mix([r, g, b], [255, 214, 74], 0.18);
  }
  if (asset === "Nether Quartz Ore" && isQuartz(r, g, b)) {
    return [r, g, b] as RGB;
  }
  return null;
}

function skipSample(asset: string, r: number, g: number, b: number) {
  if ((asset === "Nether Gold Ore" || asset === "Gilded Blackstone" || asset === "Ancient Debris") && isGold(r, g, b)) {
    return true;
  }
  if (asset === "Nether Quartz Ore" && isQuartz(r, g, b)) return true;
  if (asset === "Ruined Portal" && (isGold(r, g, b) || isPortalPurple(r, g, b) || isWood(r, g, b) || isObsidian(r, g, b))) {
    return true;
  }
  return false;
}

function rangeKey(asset: string, r: number, g: number, b: number) {
  if (skipSample(asset, r, g, b)) return null;
  if (isSceneLava(asset) && isLava(r, g, b) && !isMagma(r, g, b)) return "lava";
  if (asset === "Ruined Portal") {
    if (isNetherrackSide(r, g, b)) return "ice";
    if (lum(r, g, b) < 48) return "deep";
    if (isGrayStone(r, g, b) || Math.abs(r - g) < 22) return "icestone";
    return "ice";
  }
  if (isNylium(asset)) {
    if (isNetherrackSide(r, g, b) || isGrayStone(r, g, b)) return "ice";
    return "moss";
  }
  return "host";
}

function colorDist(data: Uint8ClampedArray | Uint8Array, a: number, b: number) {
  return Math.abs(data[a] - data[b]) + Math.abs(data[a + 1] - data[b + 1]) + Math.abs(data[a + 2] - data[b + 2]);
}

type Texel = {
  pixels: number[];
  cx: number;
  cy: number;
  r: number;
  g: number;
  b: number;
  y: number;
};

function findTexels(image: PixelBuffer): Texel[] {
  const { data, width, height } = image;
  const labels = new Int32Array(width * height).fill(-1);
  const groups: number[][] = [];
  const dirs = [1, -1, width, -width];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const start = y * width + x;
      if (labels[start] >= 0 || data[start * 4 + 3] < 16) continue;
      const id = groups.length;
      const pixels: number[] = [];
      const stack = [start];
      labels[start] = id;
      while (stack.length) {
        const cur = stack.pop()!;
        pixels.push(cur);
        const cx = cur % width;
        const cy = (cur / width) | 0;
        for (const dir of dirs) {
          const next = cur + dir;
          if (next < 0 || next >= width * height) continue;
          const nx = next % width;
          const ny = (next / width) | 0;
          if (Math.abs(nx - cx) + Math.abs(ny - cy) !== 1) continue;
          if (labels[next] >= 0 || data[next * 4 + 3] < 16) continue;
          if (colorDist(data, cur * 4, next * 4) > 3) continue;
          labels[next] = id;
          stack.push(next);
        }
      }
      groups.push(pixels);
    }
  }

  const cell = Math.max(8, Math.round(width / 28));
  const splitPixels = (pixels: number[]) => {
    let minX = width;
    let maxX = 0;
    let minY = height;
    let maxY = 0;
    for (const pixel of pixels) {
      const x = pixel % width;
      const y = (pixel / width) | 0;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    if (maxX - minX < cell && maxY - minY < cell && pixels.length <= cell * cell) return [pixels];
    const bins = new Map<string, number[]>();
    for (const pixel of pixels) {
      const x = pixel % width;
      const y = (pixel / width) | 0;
      const key = `${Math.floor(x / cell)}:${Math.floor(y / cell)}`;
      const list = bins.get(key) ?? [];
      list.push(pixel);
      bins.set(key, list);
    }
    return [...bins.values()];
  };

  const large = groups.filter((pixels) => pixels.length >= 8).flatMap(splitPixels);
  const texels: Texel[] = [];
  const assigned = new Set<number>();

  const summarize = (pixels: number[]): Texel => {
    let r = 0;
    let g = 0;
    let b = 0;
    let sx = 0;
    let sy = 0;
    for (const pixel of pixels) {
      const i = pixel * 4;
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      sx += pixel % width;
      sy += (pixel / width) | 0;
    }
    const n = pixels.length;
    return {
      pixels,
      cx: Math.round(sx / n),
      cy: Math.round(sy / n),
      r: r / n,
      g: g / n,
      b: b / n,
      y: lum(r / n, g / n, b / n),
    };
  };

  for (const pixels of large) {
    for (const pixel of pixels) assigned.add(pixel);
    texels.push(summarize(pixels));
  }

  for (const pixels of groups) {
    if (pixels.length >= 8) continue;
    for (const pixel of pixels) {
      if (assigned.has(pixel)) continue;
      const x = pixel % width;
      const y = (pixel / width) | 0;
      let best = -1;
      let bestDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < texels.length; i++) {
        const dist = (texels[i].cx - x) ** 2 + (texels[i].cy - y) ** 2;
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      }
      const i = pixel * 4;
      const near =
        best >= 0 &&
        bestDist < 900 &&
        Math.abs(data[i] - texels[best].r) + Math.abs(data[i + 1] - texels[best].g) + Math.abs(data[i + 2] - texels[best].b) <= 14;
      if (near) {
        texels[best].pixels.push(pixel);
        assigned.add(pixel);
      } else {
        texels.push(summarize([pixel]));
        assigned.add(pixel);
      }
    }
  }

  return texels.map((texel) => summarize(texel.pixels));
}

function medianNeighborDiff(image: PixelBuffer) {
  const { data, width, height } = image;
  const diffs: number[] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      const j = i + 4;
      if (data[i + 3] < 16 || data[j + 3] < 16) continue;
      diffs.push(colorDist(data, i, j));
    }
  }
  if (!diffs.length) return 0;
  diffs.sort((a, b) => a - b);
  return diffs[Math.floor(diffs.length / 2)] ?? 0;
}

function isSceneImage(image: PixelBuffer) {
  return medianNeighborDiff(image) >= 2;
}

export type RecolorContext = {
  sideTop?: number;
  nyliumSide?: boolean;
  worldTile?: boolean;
};

export function recolorPixel(
  r: number,
  g: number,
  b: number,
  x: number,
  y: number,
  t: number,
  palette: LookPalette,
  asset: string,
  ctx: RecolorContext = {},
): RGB {
  if (isSceneLava(asset) && isLava(r, g, b) && !isMagma(r, g, b)) {
    return paintFrigid(t);
  }

  if (palette === "keep" && asset !== "Ruined Portal") return [r, g, b];

  if (asset === "Ruined Portal") return paintRuinedPortal(r, g, b, t);

  const accent = keepAccent(asset, r, g, b);
  if (accent) return accent;

  if ((asset === "Soul Torch" || asset === "Soul Campfire") && isWood(r, g, b)) {
    return [r, g, b];
  }

  if (isNetheriteTool(asset) && (isWood(r, g, b) || isToolHandle(r, g, b))) {
    return [r, g, b];
  }

  if (asset === "Ancient Debris" && isDebrisFleck(r, g, b)) {
    return mix(paintCliff(Math.min(1, t + 0.22), true), icePale, 0.48);
  }

  if (asset === "Bone Block" || asset === "Nether Fossil") {
    return paintBone(t);
  }

  if (asset === "Crimson Fungus") {
    if (isFungusStem(r, g, b) || isWood(r, g, b)) return paintSkin(lookSkins.cocoa, t);
    if (isWarmTip(r, g, b) || isShroomGlow(r, g, b)) return mix(paintSparkle(t), sparkleGlint, 0.55);
    return paintSparkle(t);
  }

  if (asset === "Warped Fungus") {
    if (isFungusStem(r, g, b) || isWood(r, g, b)) return paintFrost(0.28 + t * 0.4);
    if (isWarmTip(r, g, b) || isShroomGlow(r, g, b)) return mix(paintFrost(t), auroraMint, 0.45);
    return paintFrost(t);
  }

  if (asset === "Soul Lantern" && !isLanternGlass(r, g, b)) {
    return paintCliff(t);
  }

  if (asset === "Monster Spawner" && isMagentaFlame(r, g, b)) {
    return paintAurora(t, false);
  }

  if (asset === "Respawn Anchor" && isPortalPurple(r, g, b)) {
    return paintAurora(t, true);
  }

  if (isNylium(asset)) {
    if (asset === "Warped Nylium") {
      if (isNetherrackSide(r, g, b) || isGrayStone(r, g, b)) return paintSnow(t);
      return mix(paintFrost(0.46 + t * 0.54), lookRamps.frost[lookRamps.frost.length - 1], 0.4);
    }
    if (ctx.nyliumSide) {
      if (y < 5) return paintSparkle(t);
      return paintSnow(t);
    }
    const top = ctx.sideTop == null ? y < 72 : y < ctx.sideTop;
    if (!top || isGrayStone(r, g, b)) return paintSnow(t);
    return paintSparkle(t);
  }

  if (asset === "Huge Crimson Fungus" && isHugeCrimsonTrunk(x, y) && !isShroomGlow(r, g, b)) {
    return paintSkin(lookSkins.cocoa, t);
  }

  if (asset === "Crimson Fungus" && isCrimsonSproutStem(x, y)) {
    return paintSkin(lookSkins.cocoa, t);
  }

  if (isHugeFir(asset) && isShroomGlow(r, g, b) && y < 210) {
    return paintLamp(t);
  }

  if (asset === "Weeping Vines") {
    if (hash(x, y) % 5 === 0) return paintBerry(t);
    return paintHolly(t);
  }

  if (asset === "Huge Crimson Fungus" && isWarmTip(r, g, b)) {
    return paintBerry(t);
  }

  if (palette === "glimmer") return paintGlimmer(t);
  if (palette === "aurora") return paintAurora(t, asset === "Soul Lantern");

  if (palette === "berry") {
    if (isGraySpot(r, g, b)) return mix([r, g, b], [214, 222, 230], 0.18);
    return paintBerry(t);
  }

  if (palette === "cocoa") {
    if (asset.includes("Crimson")) return paintDustedWood(t, x, y);
    return paintSkin(lookSkins.cocoa, t);
  }

  if (palette === "snow") {
    if (asset === "Nether Quartz Ore") return paintIceAsset(t, asset);
    return paintSnow(t);
  }
  if (palette === "ice") return paintIceAsset(t, asset);

  if (palette === "frost") return paintFrost(t);
  if (palette === "sparkle") return paintSparkle(t);
  if (palette === "frigid") return paintFrigid(t);
  if (palette === "hail") return paintHail(t);
  if (palette === "soul") return paintSoul(t);
  if (palette === "deep") return paintDeep(t);
  if (palette === "icestone") return paintCliff(t);
  if (palette === "glacial") return paintCliff(t, true);
  if (palette === "glow") return paintLamp(t);

  return paintSkin(lookSkins[palette], t);
}

function wantsSparkle(asset: string, palette: LookPalette) {
  if (asset === "Crimson Nylium") return true;
  if (asset === "Weeping Vines") return false;
  if (isNylium(asset) || asset.includes("Fungus")) return false;
  return palette === "sparkle" || asset === "Nether Wart";
}

function sparkleGlintColor(texel: { cx: number; cy: number }, asset: string, palette: LookPalette): RGB | null {
  const n = hash(texel.cx, texel.cy);
  const dense = asset === "Nether Wart" || asset === "Nether Wart Block";
  if (n % (dense ? 7 : 13) === 0) return sparkleGlint;
  if (n % (dense ? 11 : 19) === 0) return aquaGlint;
  if (n % (dense ? 17 : 29) === 0) return violetGlint;
  return null;
}

function bandDarkCount(image: PixelBuffer, y0: number, y1: number, thresh = 34) {
  let dark = 0;
  const top = Math.max(0, y0);
  const bot = Math.min(image.height, y1);
  for (let y = top; y < bot; y++) {
    for (let x = 0; x < image.width; x++) {
      const i = (y * image.width + x) * 4;
      if (image.data[i + 3] < 16) continue;
      if (lum(image.data[i], image.data[i + 1], image.data[i + 2]) < thresh) dark += 1;
    }
  }
  return dark;
}

function isCrimsonNyliumSideTile(image: PixelBuffer) {
  if (image.width > 32 || image.height > 48) return false;
  const band = Math.max(3, Math.round(image.height * 0.25));
  const darkCap = bandDarkCount(image, 2, 2 + band);
  const darkBase = bandDarkCount(image, image.height - band, image.height);
  const capNeed = band * image.width * 0.45;
  return darkCap >= capNeed && darkBase < darkCap * 0.55;
}

function iceAuroraGlint(palette: LookPalette, t: number, x: number, y: number, next: RGB): RGB {
  if (palette !== "frost" && palette !== "hail" && palette !== "ice" && palette !== "snow") return next;
  if (t <= 0.82) return next;
  const n = hash(x, y);
  if (n % 29 === 0) return mix(next, aquaGlint, 0.28);
  if (n % 43 === 0) return mix(next, violetGlint, 0.2);
  if (n % 53 === 0) return mix(next, auroraMint, 0.22);
  return next;
}

export function recolorImageData(image: PixelBuffer, palette: LookPalette, asset: string) {
  const { data, width, height } = image;
  if (palette === "keep" && asset !== "Ruined Portal" && !isSceneLava(asset)) return;
  if (asset === "Respawn Anchor") {
    fillKeyedCubeHoles(image);
  }
  const cube = isNylium(asset) ? reconstructCube(image) : null;
  const ctx: RecolorContext = {
    sideTop: cube?.sideTop,
    nyliumSide: asset === "Crimson Nylium" && isCrimsonNyliumSideTile(image),
    worldTile: image.width <= 32 && image.height <= 512,
  };
  const buckets = new Map<string, number[]>();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    const key = rangeKey(asset, data[i], data[i + 1], data[i + 2]);
    if (!key) continue;
    const list = buckets.get(key) ?? [];
    list.push(lum(data[i], data[i + 1], data[i + 2]));
    buckets.set(key, list);
  }
  const ranges = new Map<string, { lo: number; hi: number; span: number }>();
  for (const [key, samples] of buckets) {
    const { lo, hi } = percentiles(samples);
    ranges.set(key, { lo, hi, span: Math.max(8, hi - lo) });
  }
  const host = ranges.get("host") ?? ranges.get("ice") ?? { lo: 0, hi: 255, span: 255 };
  const tOf = (r: number, g: number, b: number, y: number) => {
    const key = rangeKey(asset, r, g, b) ?? "host";
    const range = ranges.get(key) ?? host;
    return clamp((y - range.lo) / range.span);
  };

  if (isSceneImage(image)) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (data[i + 3] < 16) continue;
        const t = tOf(data[i], data[i + 1], data[i + 2], lum(data[i], data[i + 1], data[i + 2]));
        let next = recolorPixel(data[i], data[i + 1], data[i + 2], x, y, t, palette, asset, ctx);
        const lavaPixel =
          palette === "frigid" ||
          (isSceneLava(asset) && isLava(data[i], data[i + 1], data[i + 2]) && !isMagma(data[i], data[i + 1], data[i + 2]));
        if (lavaPixel && t > 0.7 && hash(x, y) % 19 === 0) next = mix(next, [149, 201, 239], 0.42);
        const sparkleHost =
          wantsSparkle(asset, palette) &&
          palette !== "cocoa" &&
          t > (asset === "Nether Wart" ? 0.04 : 0.18) &&
          (asset !== "Crimson Nylium" || (!ctx.nyliumSide && data[i + 1] > data[i] + 8) || (ctx.nyliumSide && y < 5));
        if (sparkleHost) {
          const glint = sparkleGlintColor({ cx: x, cy: y }, asset, palette);
          if (glint) next = glint;
        }
        if (!keepAccent(asset, data[i], data[i + 1], data[i + 2])) {
          next = iceAuroraGlint(palette, t, x, y, next);
        }
        data[i] = next[0];
        data[i + 1] = next[1];
        data[i + 2] = next[2];
      }
    }
    return;
  }

  const texels = findTexels(image);

  for (const texel of texels) {
    const t = tOf(texel.r, texel.g, texel.b, texel.y);
    let next = recolorPixel(texel.r, texel.g, texel.b, texel.cx, texel.cy, t, palette, asset, ctx);
    const sparkleHost =
      wantsSparkle(asset, palette) &&
      palette !== "cocoa" &&
      t > (asset === "Nether Wart" ? 0.04 : 0.18) &&
      (asset !== "Crimson Nylium" || texel.g > texel.r + 8);
    if (sparkleHost) {
      const glint = sparkleGlintColor(texel, asset, palette);
      if (glint) next = glint;
    }
    if (palette === "frigid" && t > 0.7 && hash(texel.cx, texel.cy) % 17 === 0) {
      next = mix(next, [149, 201, 239], 0.4);
    }
    if (!keepAccent(asset, texel.r, texel.g, texel.b)) {
      next = iceAuroraGlint(palette, t, texel.cx, texel.cy, next);
    }
    for (const pixel of texel.pixels) {
      const i = pixel * 4;
      if (data[i + 3] < 16) continue;
      data[i] = next[0];
      data[i + 1] = next[1];
      data[i + 2] = next[2];
    }
  }
}
