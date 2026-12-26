import { mkdirSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const out = "/tmp/norther-looks/crops";
mkdirSync(out, { recursive: true });

const src = `${root}/docs/reference/norther-landscape-mockup.jpg`;
const water = `${root}/docs/reference/norther-frigid-water-mockup.jpg`;

const crops: Array<[string, string, number, number, number, number]> = [
  ["castle-mid", src, 860, 220, 220, 180],
  ["castle-spire", src, 980, 80, 140, 160],
  ["left-tree", src, 40, 340, 220, 240],
  ["right-tree", src, 1040, 360, 220, 240],
  ["left-cliff", src, 0, 0, 280, 220],
  ["aurora", src, 280, 0, 720, 140],
  ["water-land", src, 420, 400, 360, 220],
  ["snow-shore", src, 40, 500, 280, 180],
  ["water-deep", water, 400, 400, 400, 240],
];

for (const [name, file, x, y, w, h] of crops) {
  await sharp(file).extract({ left: x, top: y, width: w, height: h }).png().toFile(`${out}/${name}.png`);
  console.log(name);
}
