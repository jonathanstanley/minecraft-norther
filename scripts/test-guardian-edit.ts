import sharp from "sharp";

type RGB = [number, number, number];
type Image = { data: Buffer; width: number; height: number };

async function load(path: string): Promise<Image> {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}
async function save(image: Image, path: string) {
  await sharp(image.data, { raw: { width: image.width, height: image.height, channels: 4 } }).png().toFile(path);
}
function idx(image: Image, x: number, y: number) {
  return (y * image.width + x) * 4;
}
function get(image: Image, x: number, y: number): RGB | null {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return null;
  const i = idx(image, x, y);
  if (image.data[i + 3] < 8) return null;
  return [image.data[i], image.data[i + 1], image.data[i + 2]];
}
function set(image: Image, x: number, y: number, color: RGB) {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return;
  const i = idx(image, x, y);
  image.data[i] = color[0];
  image.data[i + 1] = color[1];
  image.data[i + 2] = color[2];
  image.data[i + 3] = 255;
}
function clear(image: Image, x: number, y: number) {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return;
  const i = idx(image, x, y);
  image.data[i] = 0;
  image.data[i + 1] = 0;
  image.data[i + 2] = 0;
  image.data[i + 3] = 0;
}
function clone(image: Image): Image {
  return { data: Buffer.from(image.data), width: image.width, height: image.height };
}
function isSpike(color: RGB) {
  const [r, g, b] = color;
  if (r >= 100 && r > g + 25 && b < 85 && g < 155) return true;
  if (r >= 90 && g < 85 && b < 55 && r > g + 20) return true;
  return false;
}
function isTail(x: number, y: number) {
  return x >= 186 && y >= 88 && y <= 150;
}
function isEye(color: RGB) {
  const [r, g, b] = color;
  if (r > 115 && r < 200 && g > 115 && g < 200 && b > 105 && b < 190 && Math.abs(r - g) < 35) return true;
  if (r > 35 && g < 80 && b < 80 && r > g + 8) return true;
  return false;
}
function nearestBody(image: Image, x: number, y: number, skipEye = false): RGB | null {
  for (let radius = 1; radius <= 14; radius += 1) {
    let best: RGB | null = null;
    let bestD = 1e9;
    for (let oy = -radius; oy <= radius; oy += 1) {
      for (let ox = -radius; ox <= radius; ox += 1) {
        if (Math.max(Math.abs(ox), Math.abs(oy)) !== radius) continue;
        const color = get(image, x + ox, y + oy);
        if (!color || isSpike(color)) continue;
        if (skipEye && isEye(color)) continue;
        const d = ox * ox + oy * oy;
        if (d < bestD) {
          bestD = d;
          best = color;
        }
      }
    }
    if (best) return best;
  }
  return null;
}

function dilateMask(image: Image, radius: number) {
  const mask = new Uint8Array(image.width * image.height);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (!get(image, x, y)) continue;
      for (let oy = -radius; oy <= radius; oy += 1) {
        for (let ox = -radius; ox <= radius; ox += 1) {
          const xx = x + ox;
          const yy = y + oy;
          if (xx < 0 || yy < 0 || xx >= image.width || yy >= image.height) continue;
          mask[yy * image.width + xx] = 1;
        }
      }
    }
  }
  return mask;
}

const src = await load("/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536/public/mobs/guardian.png");
const original = clone(src);
const image = clone(src);
for (let y = 0; y < image.height; y += 1) {
  for (let x = 0; x < image.width; x += 1) {
    const color = get(image, x, y);
    if (!color || !isSpike(color) || isTail(x, y)) continue;
    clear(image, x, y);
  }
}
const mask = dilateMask(image, 3);
for (let y = 0; y < image.height; y += 1) {
  for (let x = 0; x < image.width; x += 1) {
    if (get(image, x, y)) continue;
    if (!mask[y * image.width + x]) continue;
    if (!get(original, x, y) && !get(original, x, y)) continue;
    if (!get(original, x, y)) continue;
    const fill = nearestBody(image, x, y) ?? nearestBody(original, x, y) ?? [78, 122, 112];
    set(image, x, y, fill);
  }
}
await save(image, "/tmp/g-dilate.png");
await sharp("/tmp/g-dilate.png").extract({ left: 40, top: 50, width: 180, height: 200 }).png().toFile("/tmp/g-dilate-crop.png");
console.log("wrote dilate");
