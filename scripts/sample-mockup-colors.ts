import sharp from "sharp";

const mockup = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536/docs/reference/norther-landscape-mockup.jpg";
const water = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536/docs/reference/norther-frigid-water-mockup.jpg";

type RGB = [number, number, number];

function lum(r: number, g: number, b: number) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function rgbToHsl(r: number, g: number, b: number) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const light = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l: light };
  const sat = light > 0.5 ? d / (2 - max - min) : d / (max + min);
  let hue = 0;
  if (max === rn) hue = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) hue = ((bn - rn) / d + 2) * 60;
  else hue = ((rn - gn) / d + 4) * 60;
  return { h: hue, s: sat, l: light };
}

function hex([r, g, b]: RGB) {
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

async function load(path: string) {
  const { data, info } = await sharp(path).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

function sampleRect(
  img: { data: Buffer; width: number; height: number },
  x0: number,
  y0: number,
  x1: number,
  y1: number,
) {
  const pixels: Array<{ rgb: RGB; y: number; hsl: { h: number; s: number; l: number } }> = [];
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * img.width + x) * 3;
      const rgb: RGB = [img.data[i], img.data[i + 1], img.data[i + 2]];
      pixels.push({ rgb, y: lum(...rgb), hsl: rgbToHsl(...rgb) });
    }
  }
  pixels.sort((a, b) => a.y - b.y);
  const pick = (p: number) => pixels[Math.min(pixels.length - 1, Math.floor(pixels.length * p))];
  const avg = pixels.reduce(
    (acc, p) => {
      acc.r += p.rgb[0];
      acc.g += p.rgb[1];
      acc.b += p.rgb[2];
      acc.h += p.hsl.h;
      acc.s += p.hsl.s;
      acc.l += p.hsl.l;
      return acc;
    },
    { r: 0, g: 0, b: 0, h: 0, s: 0, l: 0 },
  );
  const n = pixels.length;
  const mean: RGB = [Math.round(avg.r / n), Math.round(avg.g / n), Math.round(avg.b / n)];
  const dark = pick(0.08);
  const mid = pick(0.5);
  const light = pick(0.92);
  return {
    n,
    mean: { hex: hex(mean), hsl: rgbToHsl(...mean) },
    dark: { hex: hex(dark.rgb), hsl: dark.hsl },
    mid: { hex: hex(mid.rgb), hsl: mid.hsl },
    light: { hex: hex(light.rgb), hsl: light.hsl },
  };
}

const scene = await load(mockup);
const frigid = await load(water);
console.log("landscape", scene.width, scene.height);
console.log("frigid", frigid.width, frigid.height);

const regions: Array<[string, typeof scene, number, number, number, number]> = [
  ["sky-night", scene, 40, 8, 200, 50],
  ["aurora-green", scene, 280, 18, 420, 70],
  ["aurora-purple", scene, 470, 12, 560, 55],
  ["cliff-left", scene, 20, 90, 180, 220],
  ["cliff-right", scene, 860, 80, 1010, 230],
  ["snow-terrace-left", scene, 40, 280, 220, 380],
  ["snow-ground-fg", scene, 80, 470, 280, 560],
  ["castle-spire", scene, 620, 90, 760, 220],
  ["castle-body", scene, 640, 220, 820, 340],
  ["castle-stairs", scene, 700, 300, 820, 390],
  ["water-mid", scene, 380, 340, 620, 460],
  ["water-ice-patch", scene, 430, 400, 560, 470],
  ["tree-needles", scene, 70, 250, 160, 340],
  ["tree-snow", scene, 80, 230, 150, 270],
  ["berries", scene, 95, 270, 140, 320],
  ["lantern", scene, 175, 400, 200, 430],
  ["frigid-deep", frigid, 400, 360, 620, 500],
  ["frigid-ice-floe", frigid, 470, 390, 530, 430],
  ["frigid-crystal", frigid, 500, 500, 545, 545],
];

for (const [name, img, x0, y0, x1, y1] of regions) {
  const sx = img.width / 1024;
  const sy = img.height / 576;
  const stats = sampleRect(
    img,
    Math.round(x0 * sx),
    Math.round(y0 * sy),
    Math.round(x1 * sx),
    Math.round(y1 * sy),
  );
  console.log(
    JSON.stringify({
      name,
      mean: stats.mean.hex,
      meanH: Number(stats.mean.hsl.h.toFixed(1)),
      meanS: Number(stats.mean.hsl.s.toFixed(3)),
      meanL: Number(stats.mean.hsl.l.toFixed(3)),
      dark: stats.dark.hex,
      darkL: Number(stats.dark.hsl.l.toFixed(3)),
      mid: stats.mid.hex,
      midL: Number(stats.mid.hsl.l.toFixed(3)),
      light: stats.light.hex,
      lightL: Number(stats.light.hsl.l.toFixed(3)),
    }),
  );
}
