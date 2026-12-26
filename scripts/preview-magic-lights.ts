import sharp from "sharp";

type RGB = [number, number, number];

const W = 320;
const H = 320;
const CELL = 8;

function clamp(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function mix(a: RGB, b: RGB, t: number): RGB {
  return [clamp(a[0] + (b[0] - a[0]) * t), clamp(a[1] + (b[1] - a[1]) * t), clamp(a[2] + (b[2] - a[2]) * t)];
}

function put(data: Buffer, x: number, y: number, rgb: RGB, a = 255) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 4;
  data[i] = rgb[0];
  data[i + 1] = rgb[1];
  data[i + 2] = rgb[2];
  data[i + 3] = a;
}

function fillCell(data: Buffer, cx: number, cy: number, rgb: RGB, a = 255) {
  for (let y = cy * CELL; y < cy * CELL + CELL; y++) {
    for (let x = cx * CELL; x < cx * CELL + CELL; x++) put(data, x, y, rgb, a);
  }
}

function drawStar(data: Buffer, cx: number, cy: number, size: number, hue: RGB) {
  const core = mix(hue, [255, 252, 236], 0.55);
  const arm = mix(hue, [255, 248, 220], 0.22);
  fillCell(data, cx, cy, core);
  for (let i = 1; i <= size; i++) {
    const fade = 1 - i / (size + 1);
    const col = mix(arm, hue, 1 - fade * 0.35);
    fillCell(data, cx, cy - i, col);
    fillCell(data, cx, cy + i, col);
    fillCell(data, cx - i, cy, col);
    fillCell(data, cx + i, cy, col);
  }
  if (size >= 2) {
    fillCell(data, cx - 1, cy - 1, mix(hue, [255, 255, 255], 0.2), 220);
    fillCell(data, cx + 1, cy - 1, mix(hue, [255, 255, 255], 0.2), 220);
    fillCell(data, cx - 1, cy + 1, mix(hue, [255, 255, 255], 0.2), 220);
    fillCell(data, cx + 1, cy + 1, mix(hue, [255, 255, 255], 0.2), 220);
  }
}

function glow(data: Buffer, cx: number, cy: number, radius: number, hue: RGB) {
  for (let y = cy - radius; y <= cy + radius; y++) {
    for (let x = cx - radius; x <= cx + radius; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d > radius) continue;
      const t = 1 - d / radius;
      const i = ((y * CELL + 4) * W + (x * CELL + 4)) * 4;
      if (data[i + 3] > 40) continue;
      fillCell(data, x, y, mix([28, 16, 72], hue, 0.35 + t * 0.4), Math.round(40 + t * 90));
    }
  }
}

async function write(path: string, data: Buffer) {
  await sharp(data, { raw: { width: W, height: H, channels: 4 } }).png().toFile(path);
}

const glimmer = Buffer.alloc(W * H * 4);
const stars: Array<[number, number, number, RGB]> = [
  [12, 10, 3, [255, 92, 176]],
  [20, 8, 4, [255, 214, 84]],
  [27, 13, 3, [92, 236, 188]],
  [16, 18, 4, [96, 196, 255]],
  [24, 19, 3, [196, 124, 255]],
  [10, 24, 3, [255, 168, 92]],
  [29, 24, 3, [255, 120, 196]],
  [18, 27, 4, [110, 230, 255]],
  [14, 33, 3, [255, 220, 120]],
  [25, 32, 3, [168, 140, 255]],
  [20, 22, 2, [255, 248, 220]],
];
for (const [cx, cy, size, hue] of stars) glow(glimmer, cx, cy, size + 3, hue);
for (const [cx, cy, size, hue] of stars) drawStar(glimmer, cx, cy, size, hue);
for (const [x, y] of [[8, 16], [31, 18], [22, 14], [15, 29], [27, 28], [11, 30], [19, 35], [23, 11]]) {
  fillCell(glimmer, x, y, [255, 248, 220]);
}
await write("/tmp/glimmer-preview.png", glimmer);

const aurora = Buffer.alloc(W * H * 4);
const curtains: Array<{ x: number; hue: RGB }> = [
  { x: 10, hue: [176, 108, 255] },
  { x: 15, hue: [48, 236, 156] },
  { x: 20, hue: [64, 206, 255] },
  { x: 25, hue: [196, 120, 255] },
  { x: 18, hue: [80, 255, 196] },
];
for (let y = 2; y < 38; y++) {
  for (const curtain of curtains) {
    const wave = Math.round(Math.sin(y * 0.38 + curtain.x * 0.2) * 1.6 + Math.sin(y * 0.17) * 0.8);
    const fade = y < 6 ? (y - 2) / 4 : y > 34 ? (38 - y) / 4 : 1;
    for (let dx = -2; dx <= 2; dx++) {
      const edge = 1 - Math.abs(dx) / 3;
      const col = mix([18, 28, 96], curtain.hue, 0.45 + edge * 0.5);
      fillCell(aurora, curtain.x + wave + dx, y, col, Math.round(70 + edge * fade * 170));
    }
  }
}
for (const [cx, cy, size] of [[8, 8, 2], [22, 6, 3], [30, 11, 2], [13, 18, 2], [27, 21, 2], [17, 28, 3], [9, 26, 2], [31, 30, 2]] as Array<[number, number, number]>) {
  drawStar(aurora, cx, cy, size, [220, 255, 246]);
}
await write("/tmp/aurora-preview.png", aurora);

const charge = Buffer.alloc(W * H * 4);
glow(charge, 20, 20, 12, [255, 120, 196]);
drawStar(charge, 20, 20, 6, [255, 214, 84]);
drawStar(charge, 13, 14, 3, [255, 92, 176]);
drawStar(charge, 27, 15, 3, [92, 236, 188]);
drawStar(charge, 14, 27, 3, [96, 196, 255]);
drawStar(charge, 26, 26, 3, [196, 124, 255]);
for (const [x, y] of [[20, 10], [11, 20], [29, 20], [20, 30], [16, 18], [24, 22]]) {
  fillCell(charge, x, y, [255, 248, 220]);
}
await write("/tmp/charge-preview.png", charge);
console.log("wrote voxel magic previews");
