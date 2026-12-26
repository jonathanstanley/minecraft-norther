import sharp from "sharp";
import { lum, rgbToHsl } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";

type RGB = [number, number, number];

function hex(rgb: RGB) {
  return `#${rgb.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
}

async function load(path: string) {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

function regionStats(
  image: { data: Buffer; width: number; height: number },
  box: { x0: number; y0: number; x1: number; y1: number },
  keep?: (r: number, g: number, b: number, a: number) => boolean,
) {
  let n = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  let sat = 0;
  let light = 0;
  let hue = 0;
  const lights: number[] = [];
  for (let y = box.y0; y < box.y1; y++) {
    for (let x = box.x0; x < box.x1; x++) {
      const i = (y * image.width + x) * 4;
      const pr = image.data[i];
      const pg = image.data[i + 1];
      const pb = image.data[i + 2];
      const pa = image.data[i + 3];
      if (keep && !keep(pr, pg, pb, pa)) continue;
      n += 1;
      r += pr;
      g += pg;
      b += pb;
      const [h, s, l] = rgbToHsl(pr, pg, pb);
      hue += h;
      sat += s;
      light += l;
      lights.push(lum(pr, pg, pb));
    }
  }
  if (!n) return null;
  lights.sort((a, b) => a - b);
  const meanRgb: RGB = [r / n, g / n, b / n];
  return {
    n,
    rgb: meanRgb.map((v) => Math.round(v)) as RGB,
    hex: hex(meanRgb),
    hue: Number((hue / n).toFixed(1)),
    sat: Number((sat / n).toFixed(3)),
    light: Number((light / n).toFixed(3)),
    y10: Number(lights[Math.floor(lights.length * 0.1)].toFixed(1)),
    y50: Number(lights[Math.floor(lights.length * 0.5)].toFixed(1)),
    y90: Number(lights[Math.floor(lights.length * 0.9)].toFixed(1)),
  };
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
      return { n, rgb, hex: hex(rgb), hue: Number(h.toFixed(1)), sat: Number(s.toFixed(3)), light: Number(l.toFixed(3)) };
    })
    .sort((a, b) => b.n - a.n);
}

function collect(
  image: { data: Buffer; width: number; height: number },
  box: { x0: number; y0: number; x1: number; y1: number },
  keep?: (r: number, g: number, b: number) => boolean,
) {
  const pixels: RGB[] = [];
  for (let y = box.y0; y < box.y1; y++) {
    for (let x = box.x0; x < box.x1; x++) {
      const i = (y * image.width + x) * 4;
      const rgb: RGB = [image.data[i], image.data[i + 1], image.data[i + 2]];
      if (keep && !keep(...rgb)) continue;
      pixels.push(rgb);
    }
  }
  return pixels;
}

const landscape = await load(`${root}/public/reference/norther-landscape-mockup.jpg`);
const frigid = await load(`${root}/public/reference/norther-frigid-water-mockup.jpg`);
console.log("landscape", landscape.width, landscape.height);
console.log("frigid", frigid.width, frigid.height);

const boxes = {
  cliffLeft: { x0: 40, y0: 80, x1: 280, y1: 280 },
  cliffRight: { x0: 1000, y0: 80, x1: 1240, y1: 280 },
  castle: { x0: 620, y0: 180, x1: 980, y1: 430 },
  water: { x0: 430, y0: 430, x1: 820, y1: 620 },
  snowGround: { x0: 80, y0: 500, x1: 360, y1: 680 },
  aurora: { x0: 280, y0: 10, x1: 1000, y1: 140 },
  trees: { x0: 40, y0: 300, x1: 280, y1: 520 },
  iceShore: { x0: 900, y0: 560, x1: 1200, y1: 700 },
};

for (const [name, box] of Object.entries(boxes)) {
  console.log("L", name, regionStats(landscape, box));
}

console.log("F water", regionStats(frigid, boxes.water));
console.log("F iceShore", regionStats(frigid, boxes.iceShore));

const castlePixels = collect(landscape, boxes.castle, (r, g, b) => b > r + 8 && lum(r, g, b) > 70);
const cliffPixels = collect(landscape, boxes.cliffLeft, (r, g, b) => b >= r && lum(r, g, b) < 110);
const waterPixels = collect(landscape, boxes.water, (r, g, b) => b > r + 10 && g > r);
const frigidWater = collect(frigid, boxes.water, (r, g, b) => b > r + 8);
const auroraPixels = collect(landscape, boxes.aurora, (r, g, b) => {
  const [h, s, l] = rgbToHsl(r, g, b);
  return s > 0.25 && l > 0.35 && h > 160 && h < 300;
});
const snowPixels = collect(landscape, boxes.snowGround, (r, g, b) => lum(r, g, b) > 140 && b >= r);
const treePixels = collect(landscape, boxes.trees, (r, g, b) => g > r + 8 && g > b);

console.log("k castle", kmeans(castlePixels, 5));
console.log("k cliff", kmeans(cliffPixels, 4));
console.log("k water", kmeans(waterPixels, 4));
console.log("k frigidWater", kmeans(frigidWater, 4));
console.log("k aurora", kmeans(auroraPixels, 5));
console.log("k snow", kmeans(snowPixels, 3));
console.log("k trees", kmeans(treePixels, 3));

async function assetStats(path: string) {
  const image = await load(path);
  return regionStats(image, { x0: 0, y0: 0, x1: image.width, y1: image.height }, (_r, _g, _b, a) => a >= 16);
}

for (const name of [
  "netherrack",
  "nether-bricks",
  "lava",
  "blackstone",
  "warped-stem",
  "obsidian",
  "red-nether-bricks",
  "gravel",
  "magma-block",
  "soul-fire",
  "ruined-portal",
  "bastion-remnant",
  "delta",
  "netherite-ingot",
]) {
  console.log("formula", name, await assetStats(`/tmp/now-looks/${name}.png`));
  console.log("catalog", name, await assetStats(`${root}/public/assets/renamed/${name}.png`));
}
