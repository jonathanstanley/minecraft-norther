import { readdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const dirs = ["public/assets/renamed"];

function keyBlackBackground(data: Buffer, width: number, height: number, threshold: number) {
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];
  const isBg = (idx: number) => {
    const i = idx * 4;
    return data[i + 3] > 0 && data[i] < threshold && data[i + 1] < threshold && data[i + 2] < threshold;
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

async function keyFile(path: string) {
  const image = sharp(path).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  keyBlackBackground(data, info.width, info.height, 14);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(path);
}

for (const dir of dirs) {
  let files: string[] = [];
  try {
    files = (await readdir(dir)).filter((name) => name.endsWith(".png"));
  } catch {
    continue;
  }
  for (const name of files) {
    if (name === "the-norther.png") continue;
    await keyFile(join(dir, name));
  }
  console.log(dir, files.length);
}
