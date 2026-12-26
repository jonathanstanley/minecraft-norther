import { readdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SIZE = 320;
const dirs = ["public/mobs", "public/mobs/renamed"];

async function normalize(path: string) {
  const trimmed = await sharp(path).ensureAlpha().trim({ threshold: 1 }).png().toBuffer();
  const fitted = await sharp(trimmed)
    .resize({
      width: SIZE,
      height: SIZE,
      fit: "inside",
      kernel: "nearest",
    })
    .png()
    .toBuffer();
  const meta = await sharp(fitted).metadata();
  const fw = meta.width ?? SIZE;
  const fh = meta.height ?? SIZE;
  await sharp({
    create: {
      width: SIZE,
      height: SIZE,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: fitted,
        left: Math.round((SIZE - fw) / 2),
        top: Math.round((SIZE - fh) / 2),
      },
    ])
    .png()
    .toFile(path);
}

for (const dir of dirs) {
  const files = (await readdir(dir)).filter((name) => name.endsWith(".png"));
  for (const name of files) {
    const path = join(dir, name);
    await normalize(path);
  }
  console.log(dir, files.length);
}
