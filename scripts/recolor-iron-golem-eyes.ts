import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const eyeCream: [number, number, number] = [219, 205, 194];

function isGolemEyeRed(r: number, g: number, b: number) {
  if (g < 40 && b < 50 && r >= 55 && r > g + 25 && r > b + 15) return true;
  return r >= 90 && g < 65 && b < 55 && r > g + 25 && r > b + 25;
}

async function recolorEyes(source: string, dest: string) {
  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let changed = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 20) continue;
    if (!isGolemEyeRed(data[i], data[i + 1], data[i + 2])) continue;
    data[i] = eyeCream[0];
    data[i + 1] = eyeCream[1];
    data[i + 2] = eyeCream[2];
    changed += 1;
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(dest);
  console.log(dest, "recolored", changed);
}

await recolorEyes(`${root}/public/mobs/iron-golem.png`, `${root}/public/mobs/renamed/iron-golem.png`);
await recolorEyes(`${root}/public/mobs/iron-golem-angry.png`, `${root}/public/mobs/renamed/angry-iron-golem.png`);
