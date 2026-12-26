import sharp from "sharp";
import { lum, rgbToHsl } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";

type Region = { name: string; file: string; x: number; y: number; w: number; h: number };

const regions: Region[] = [
  { name: "castleFace", file: "docs/reference/norther-landscape-mockup.jpg", x: 900, y: 220, w: 220, h: 140 },
  { name: "castleBase", file: "docs/reference/norther-landscape-mockup.jpg", x: 860, y: 320, w: 240, h: 120 },
  { name: "snowLeft", file: "docs/reference/norther-landscape-mockup.jpg", x: 40, y: 500, w: 180, h: 120 },
  { name: "snowRight", file: "docs/reference/norther-landscape-mockup.jpg", x: 1040, y: 500, w: 180, h: 120 },
  { name: "treeLeft", file: "docs/reference/norther-landscape-mockup.jpg", x: 40, y: 360, w: 200, h: 180 },
  { name: "treeRight", file: "docs/reference/norther-landscape-mockup.jpg", x: 1040, y: 360, w: 200, h: 180 },
  { name: "lake", file: "docs/reference/norther-landscape-mockup.jpg", x: 430, y: 430, w: 280, h: 180 },
  { name: "deepLake", file: "docs/reference/norther-frigid-water-mockup.jpg", x: 430, y: 430, w: 280, h: 180 },
  { name: "cliff", file: "docs/reference/norther-landscape-mockup.jpg", x: 0, y: 40, w: 220, h: 180 },
  { name: "aurora", file: "docs/reference/norther-landscape-mockup.jpg", x: 360, y: 0, w: 400, h: 120 },
  { name: "lanterns", file: "docs/reference/norther-landscape-mockup.jpg", x: 40, y: 200, w: 180, h: 120 },
];

function hex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
}

async function sample(region: Region) {
  const { data, info } = await sharp(`${root}/${region.file}`)
    .extract({ left: region.x, top: region.y, width: region.w, height: region.h })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  let sat = 0;
  let light = 0;
  let hue = 0;
  let y = 0;
  const lights: number[] = [];
  for (let i = 0; i < data.length; i += 3) {
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    hue += h;
    sat += s;
    light += l;
    const yy = lum(data[i], data[i + 1], data[i + 2]);
    y += yy;
    lights.push(yy);
    n += 1;
  }
  lights.sort((a, b) => a - b);
  return {
    name: region.name,
    hex: hex(r / n, g / n, b / n),
    rgb: [Math.round(r / n), Math.round(g / n), Math.round(b / n)],
    hue: Number((hue / n).toFixed(1)),
    sat: Number((sat / n).toFixed(3)),
    light: Number((light / n).toFixed(3)),
    y: Number((y / n).toFixed(1)),
    p08: Number(lights[Math.floor(lights.length * 0.08)].toFixed(1)),
    p50: Number(lights[Math.floor(lights.length * 0.5)].toFixed(1)),
    p92: Number(lights[Math.floor(lights.length * 0.92)].toFixed(1)),
    size: `${info.width}x${info.height}`,
  };
}

const meta = await sharp(`${root}/docs/reference/norther-landscape-mockup.jpg`).metadata();
console.log("mockup", meta.width, meta.height);
for (const region of regions) {
  console.log(await sample(region));
}

const quartzSrc = `${root}/public/assets/nether-quartz-ore.png`;
const { data, info } = await sharp(quartzSrc).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let pale = 0;
let paleY = 0;
let rest = 0;
let restY = 0;
const paleRgb: number[][] = [];
for (let i = 0; i < data.length; i += 4) {
  if (data[i + 3] < 16) continue;
  const yv = lum(data[i], data[i + 1], data[i + 2]);
  const isPale =
    data[i] > 128 && data[i + 1] > 108 && Math.abs(data[i] - data[i + 1]) < 58 && yv > 108;
  if (isPale) {
    pale += 1;
    paleY += yv;
    if (paleRgb.length < 8) paleRgb.push([data[i], data[i + 1], data[i + 2], Math.round(yv)]);
  } else {
    rest += 1;
    restY += yv;
  }
}
console.log("quartz source", {
  size: `${info.width}x${info.height}`,
  pale,
  paleY: pale ? paleY / pale : 0,
  rest,
  restY: rest ? restY / rest : 0,
  paleRgb,
});
