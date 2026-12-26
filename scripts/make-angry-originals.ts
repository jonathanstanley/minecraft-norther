import { execFileSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const src = "/tmp/norther-angry";
const out = "public/mobs";
const renamed = "public/mobs/renamed";
const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";

type Img = { data: Buffer; w: number; h: number };

async function load(input: string | Buffer): Promise<Img> {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

function opaqueBox(img: Img, pred?: (r: number, g: number, b: number) => boolean) {
  let minX = img.w;
  let minY = img.h;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < img.h; y += 1) {
    for (let x = 0; x < img.w; x += 1) {
      const i = (y * img.w + x) * 4;
      if (img.data[i + 3] <= 8) continue;
      if (pred && !pred(img.data[i], img.data[i + 1], img.data[i + 2])) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  return { minX, minY, maxX, maxY, w: Math.max(1, maxX - minX + 1), h: Math.max(1, maxY - minY + 1) };
}

function rowWidth(img: Img, y: number) {
  let minX = img.w;
  let maxX = -1;
  for (let x = 0; x < img.w; x += 1) {
    if (img.data[(y * img.w + x) * 4 + 3] <= 8) continue;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
  }
  return maxX >= 0 ? maxX - minX + 1 : 0;
}

function headWidth(img: Img) {
  const box = opaqueBox(img);
  const widths: number[] = [];
  for (let y = box.minY; y <= box.maxY; y += 1) widths.push(rowWidth(img, y));
  let plateau = 0;
  let plateauLen = 0;
  for (let i = 1; i < widths.length; i += 1) {
    if (widths[i] === widths[i - 1] && widths[i] > 8) {
      plateauLen += 1;
      if (plateauLen >= 4) plateau = widths[i];
    } else if (plateau) {
      return plateau;
    } else {
      plateauLen = 0;
    }
  }
  return plateau || Math.max(...widths.slice(0, Math.max(8, Math.round(box.h * 0.12))));
}

function isDarkBody(r: number, g: number, b: number) {
  return r + g + b < 160 && !(b > 80 && r > 40 && b > g + 20);
}

async function png(img: Img) {
  return sharp(img.data, { raw: { width: img.w, height: img.h, channels: 4 } }).png().toBuffer();
}

async function place(
  figure: Buffer,
  dest: string,
  canvasW: number,
  canvasH: number,
  left: number,
  top: number,
) {
  await sharp({
    create: {
      width: canvasW,
      height: canvasH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: figure, left: Math.round(left), top: Math.round(top) }])
    .png()
    .toFile(dest);
}

async function fitContain(input: string | Buffer, dest: string, width: number, height: number) {
  const trimmed = await sharp(input).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
  const fitted = await sharp(trimmed)
    .resize({
      width,
      height,
      fit: "inside",
      kernel: "nearest",
    })
    .png()
    .toBuffer();
  const meta = await sharp(fitted).metadata();
  const fw = meta.width ?? width;
  const fh = meta.height ?? height;
  await place(fitted, dest, width, height, (width - fw) / 2, height - fh);
}

async function matchOpaqueBox(source: string, parentPath: string, dest: string) {
  const parent = await load(parentPath);
  const box = opaqueBox(parent);
  const trimmed = await sharp(source).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
  const fitted = await sharp(trimmed)
    .resize({
      width: box.w,
      height: box.h,
      fit: "fill",
      kernel: "nearest",
    })
    .png()
    .toBuffer();
  await place(fitted, dest, parent.w, parent.h, box.minX, box.minY);
}

async function matchHead(source: string | Buffer, parent: Img, dest: string, canvasW: number, canvasH: number) {
  const trimmed = await sharp(source).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
  const srcImg = await load(trimmed);
  const scale = headWidth(parent) / Math.max(1, headWidth(srcImg));
  const fw = Math.max(1, Math.round(srcImg.w * scale));
  const fh = Math.max(1, Math.round(srcImg.h * scale));
  const fitted = await sharp(trimmed)
    .resize({ width: fw, height: fh, kernel: "nearest" })
    .png()
    .toBuffer();
  await place(fitted, dest, canvasW, canvasH, (canvasW - fw) / 2, canvasH - fh);
  return { fw, fh, scale };
}

async function matchBodyWidth(source: string, parentPath: string, dest: string) {
  const parent = await load(parentPath);
  const parentBody = opaqueBox(parent, isDarkBody);
  const trimmed = await sharp(source).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
  const srcImg = await load(trimmed);
  const srcBody = opaqueBox(srcImg, isDarkBody);
  const scale = parentBody.w / Math.max(1, srcBody.w);
  const fw = Math.max(1, Math.round(srcImg.w * scale));
  const fh = Math.max(1, Math.round(srcImg.h * scale));
  const fitted = await sharp(trimmed)
    .resize({ width: fw, height: fh, kernel: "nearest" })
    .png()
    .toBuffer();
  const left = Math.round(parentBody.minX + parentBody.w / 2 - (srcBody.minX + srcBody.w / 2) * scale);
  const top = Math.round(parentBody.maxY - srcBody.maxY * scale);
  await place(fitted, dest, parent.w, parent.h, left, top);
}

function isRedEye(r: number, g: number, b: number) {
  return r > 70 && g < 50 && b < 55 && r > g + 40 && r > b + 30;
}

async function recolorEyes(
  input: string,
  dest: string,
  paint: (r: number, g: number, b: number) => [number, number, number],
) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let changed = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 20) continue;
    if (!isRedEye(data[i], data[i + 1], data[i + 2])) continue;
    const [r, g, b] = paint(data[i], data[i + 1], data[i + 2]);
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    changed++;
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(dest);
  console.log(dest, "recolored", changed);
}

await mkdir(renamed, { recursive: true });

const originalGolem = execFileSync("git", ["show", "HEAD:public/mobs/iron-golem.png"], { cwd: root });
const calmGolem = await load(originalGolem);
const attackTrim = await sharp(`${src}/golem-attack-34.png`).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
const attackImg = await load(attackTrim);
const golemScale = headWidth(calmGolem) / Math.max(1, headWidth(attackImg));
const angryW = Math.max(1, Math.round(attackImg.w * golemScale));
const angryH = Math.max(1, Math.round(attackImg.h * golemScale));
const golemCanvasW = Math.max(calmGolem.w, angryW);
const golemCanvasH = Math.max(calmGolem.h, angryH);
await place(
  await png(calmGolem),
  `${out}/iron-golem.png`,
  golemCanvasW,
  golemCanvasH,
  (golemCanvasW - calmGolem.w) / 2,
  golemCanvasH - calmGolem.h,
);
await matchHead(attackTrim, calmGolem, `${out}/iron-golem-angry.png`, golemCanvasW, golemCanvasH);

await fitContain(`${src}/wolf-angry.png`, `${out}/wolf-angry.png`, 320, 293);
await matchOpaqueBox(`${src}/bee-angry.png`, `${out}/bee.png`, `${out}/bee-angry.png`);
await fitContain(`${src}/panda-angry.png`, `${out}/panda-angry.png`, 320, 298);
await matchBodyWidth(`${src}/enderman-angry.png`, `${out}/enderman.png`, `${out}/enderman-angry.png`);
await fitContain(`${src}/pufferfish-angry.png`, `${out}/pufferfish-angry.png`, 320, 350);
await fitContain(`${src}/polar-9.png`, `${out}/polar-bear-angry.png`, 320, 320);

await recolorEyes(`${out}/wolf-angry.png`, `${renamed}/angry-wolf.png`, (r) => {
  const t = Math.min(1, r / 165);
  return [Math.round(208 * t + 40 * (1 - t)), Math.round(204 * t + 40 * (1 - t)), Math.round(204 * t + 40 * (1 - t))];
});
await recolorEyes(`${out}/bee-angry.png`, `${renamed}/angry-bee.png`, (r) => {
  const t = Math.min(1, r / 165);
  return [Math.round(22 * t + 9 * (1 - t)), Math.round(20 * t + 9 * (1 - t)), Math.round(26 * t + 14 * (1 - t))];
});
await recolorEyes(`${out}/iron-golem-angry.png`, `${renamed}/angry-iron-golem.png`, () => [219, 205, 194]);

console.log("golem canvas", golemCanvasW, golemCanvasH, "angry", angryW, angryH, "scale", golemScale.toFixed(3));
console.log("done");
