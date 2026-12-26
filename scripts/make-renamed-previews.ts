import { copyFileSync, mkdirSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const srcDir = `${root}/public/mobs`;
const outDir = `${root}/public/mobs/renamed`;
const genDir = "/Users/work/.cursor/projects/Users-work-t3-scratch-2026-12-25-i-want-to-mod-my-d7867536/assets";

mkdirSync(outDir, { recursive: true });

type RGB = [number, number, number];

function clamp(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function lum(r: number, g: number, b: number) {
  return 0.3 * r + 0.5 * g + 0.2 * b;
}

function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    clamp(a[0] + (b[0] - a[0]) * t),
    clamp(a[1] + (b[1] - a[1]) * t),
    clamp(a[2] + (b[2] - a[2]) * t),
  ];
}

async function recolor(
  source: string,
  dest: string,
  map: (r: number, g: number, b: number) => RGB | null,
) {
  const image = sharp(`${srcDir}/${source}.png`).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    const next = map(data[i], data[i + 1], data[i + 2]);
    if (!next) continue;
    data[i] = next[0];
    data[i + 1] = next[1];
    data[i + 2] = next[2];
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(`${outDir}/${dest}.png`);
}

function keyBlackBackground(data: Buffer, width: number, height: number, threshold: number) {
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];
  const isBg = (idx: number) => {
    const i = idx * 4;
    return data[i] < threshold && data[i + 1] < threshold && data[i + 2] < threshold;
  };
  const push = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const idx = y * width + x;
    if (seen[idx] || !isBg(idx)) return;
    seen[idx] = 1;
    stack.push(idx);
  };
  for (let x = 0; x < width; x += 1) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y += 1) {
    push(0, y);
    push(width - 1, y);
  }
  while (stack.length) {
    const idx = stack.pop()!;
    const x = idx % width;
    const y = (idx / width) | 0;
    data[idx * 4 + 3] = 0;
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }
}

function opaqueBox(data: Buffer, width: number, height: number) {
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] <= 8) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  return {
    left: minX,
    top: minY,
    width: Math.max(1, maxX - minX + 1),
    height: Math.max(1, maxY - minY + 1),
  };
}

interface FitOptions {
  threshold?: number;
  scale?: number;
  alignBottom?: boolean;
}

async function fitGenerated(source: string, dest: string, opts: FitOptions | number = {}) {
  const { threshold = 8, scale = 1, alignBottom = false } = typeof opts === "number" ? { threshold: opts } : opts;
  const original = await sharp(`${srcDir}/${dest}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const targetW = original.info.width;
  const targetH = original.info.height;
  const box = opaqueBox(original.data, targetW, targetH);
  const image = sharp(`${genDir}/${source}`).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  keyBlackBackground(data, info.width, info.height, threshold);
  const keyed = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 8 })
    .png()
    .toBuffer();
  let fitted = await sharp(keyed)
    .resize({
      width: Math.max(1, Math.round(box.width * scale)),
      height: Math.max(1, Math.round(box.height * scale)),
      fit: "inside",
      kernel: "nearest",
    })
    .png()
    .toBuffer();
  const fittedMeta = await sharp(fitted).metadata();
  const fw = fittedMeta.width ?? box.width;
  const fh = fittedMeta.height ?? box.height;
  let left = Math.round(box.left + (box.width - fw) / 2);
  let top = alignBottom
    ? box.top + box.height - fh
    : Math.round(box.top + (box.height - fh) / 2);

  let cropLeft = 0;
  let cropTop = 0;
  let cropW = fw;
  let cropH = fh;
  if (left < 0) {
    cropLeft = -left;
    cropW += left;
    left = 0;
  }
  if (top < 0) {
    cropTop = -top;
    cropH += top;
    top = 0;
  }
  if (left + cropW > targetW) cropW = targetW - left;
  if (top + cropH > targetH) cropH = targetH - top;
  if (cropW < fw || cropH < fh) {
    fitted = await sharp(fitted)
      .extract({ left: cropLeft, top: cropTop, width: Math.max(1, cropW), height: Math.max(1, cropH) })
      .png()
      .toBuffer();
  }

  await sharp({
    create: {
      width: targetW,
      height: targetH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fitted, left, top }])
    .png()
    .toFile(`${outDir}/${dest}.png`);
}

copyFileSync(`${srcDir}/ghast.png`, `${outDir}/ghast.png`);
copyFileSync(`${srcDir}/happy-ghast.png`, `${outDir}/happy-ghast.png`);

await recolor("breeze", "breeze", (r, g, b) => {
  const l = lum(r, g, b);
  if (r > 160 && g > 120 && b < 110) return [r, g, b];
  if (l > 220) return [r, g, b];
  return mix([r, g, b], [clamp(l * 0.35 + 150), clamp(l * 0.4 + 165), clamp(l * 0.45 + 190)], 0.22);
});

await fitGenerated("renamed-witch.jpg", "witch", { scale: 1.22, alignBottom: true });
await fitGenerated("renamed-evoker.jpg", "evoker", { scale: 0.8, alignBottom: true });
await fitGenerated("renamed-piglin-windup.png", "piglin", { alignBottom: true });
await fitGenerated("renamed-hoglin.jpg", "hoglin", { alignBottom: true });
await fitGenerated("renamed-snow-golem.jpg", "snow-golem", { alignBottom: true });
await fitGenerated("renamed-zombie-villager-2.jpg", "zombie-villager", { alignBottom: true });
await fitGenerated("renamed-blaze-2.jpg", "blaze");
await fitGenerated("renamed-magma-cube.jpg", "magma-cube");
await fitGenerated("renamed-strider.jpg", "strider", { alignBottom: true });
await fitGenerated("renamed-phantom.jpg", "phantom");
await fitGenerated("wither-skeleton-royal-person.jpg", "wither-skeleton", { threshold: 6, alignBottom: true });

const creamGolemEye = (r: number, g: number, b: number) => {
  if (g < 40 && b < 50 && r >= 55 && r > g + 25 && r > b + 15) return [219, 205, 194] as [number, number, number];
  if (r >= 90 && g < 65 && b < 55 && r > g + 25 && r > b + 25) return [219, 205, 194] as [number, number, number];
  return null;
};
await recolor("iron-golem", "iron-golem", creamGolemEye);
await recolor("iron-golem-angry", "angry-iron-golem", creamGolemEye);

console.log("wrote renamed previews");
