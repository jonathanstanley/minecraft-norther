import { mkdirSync } from "fs";
import sharp from "sharp";
import { assets, hasNewLook, slug } from "../src/data/assets";
import { applyLook } from "../src/lib/look-render";
import { isLava, isMagma, lum, rgbToHsl, type LookPalette } from "../src/lib/recolor";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = "/tmp/norther-looks";
mkdirSync(outDir, { recursive: true });

const samples = [
  "Netherrack",
  "Nether Bricks",
  "Blackstone",
  "Gilded Blackstone",
  "Crimson Stem",
  "Warped Stem",
  "Warped Planks",
  "Red Nether Bricks",
  "Ancient Debris",
  "Nether Gold Ore",
  "Fire",
  "Soul Fire",
  "Soul Torch",
  "Soul Campfire",
  "Lava",
  "Nether Portal",
  "Bone Block",
  "Crying Obsidian",
  "Soul Lantern",
  "Fire Charge",
  "Nether Wart Block",
  "Glowstone",
  "Magma Block",
  "Basalt",
  "Huge Crimson Fungus",
  "Huge Warped Fungus",
  "Nether Fortress",
  "Nether Wart",
  "Crimson Nylium",
  "Warped Nylium",
  "Weeping Vines",
  "Crimson Fungus",
  "Crimson Roots",
  "Warped Fungus",
  "Nether Quartz Ore",
  "Soul Sand",
  "Block of Quartz",
  "Delta",
  "Gravel",
  "Bedrock",
  "Obsidian",
  "Soul Soil",
  "Block of Netherite",
  "Netherite Ingot",
  "Netherite Scrap",
  "Netherite Pickaxe",
  "Ruined Portal",
  "Monster Spawner",
  "Lodestone",
  "Dried Ghast",
  "Bastion Remnant",
  "Nether Brick Stairs",
];

function stats(data: Uint8Array | Buffer) {
  let n = 0;
  let sat = 0;
  let light = 0;
  let gray = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  let hue = 0;
  const lights: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    n += 1;
    sat += s;
    light += l;
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    hue += h;
    lights.push(lum(data[i], data[i + 1], data[i + 2]));
    if (s < 0.18 && l > 0.18 && l < 0.82) gray += 1;
  }
  lights.sort((a, b) => a - b);
  const dark = lights.slice(0, Math.max(1, Math.floor(lights.length * 0.08)));
  const mid = lights.slice(Math.floor(lights.length * 0.4), Math.floor(lights.length * 0.6));
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  return {
    n,
    sat: sat / n,
    light: light / n,
    gray: gray / n,
    r: r / n,
    g: g / n,
    b: b / n,
    hue: hue / n,
    darkY: mean(dark),
    midY: mean(mid),
  };
}

function bandMeans(before: Uint8Array | Buffer, after: Uint8Array | Buffer) {
  const rows: Array<{ y: number; i: number }> = [];
  for (let i = 0; i < before.length; i += 4) {
    if (before[i + 3] < 16) continue;
    rows.push({ y: lum(before[i], before[i + 1], before[i + 2]), i });
  }
  rows.sort((a, b) => a.y - b.y);
  const dark = rows.slice(0, Math.max(1, Math.floor(rows.length * 0.08)));
  const mid = rows.slice(Math.floor(rows.length * 0.4), Math.floor(rows.length * 0.6));
  const meanAfter = (band: Array<{ i: number }>) =>
    band.reduce((sum, row) => sum + lum(after[row.i], after[row.i + 1], after[row.i + 2]), 0) / band.length;
  return { darkY: meanAfter(dark), midY: meanAfter(mid) };
}

async function paint(name: string, palette: LookPalette) {
  const src = `${root}/public/assets/${slug(name)}.png`;
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const copy = Buffer.from(data);
  applyLook({ data: copy, width: info.width, height: info.height }, palette, name);
  const again = Buffer.from(data);
  applyLook({ data: again, width: info.width, height: info.height }, palette, name);
  if (!copy.equals(again)) throw new Error(`${name} is not deterministic`);
  await sharp(copy, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(`${outDir}/${slug(name)}.png`);
  return { before: stats(data), after: stats(copy), bands: bandMeans(data, copy), copy, data, info };
}

const missing = assets.filter((asset) => hasNewLook(asset) && !asset.palette);
if (missing.length) throw new Error(`looks missing palette: ${missing.map((a) => a.current).join(", ")}`);

const biomeShots = ["The Nether", "Nether Wastes", "Soul Sand Valley", "Crimson Forest", "Warped Forest", "Basalt Deltas"];
for (const name of biomeShots) {
  const asset = assets.find((row) => row.current === name);
  if (!asset || asset.lookChanged) throw new Error(`${name} screenshot must not use the voxel recolor`);
}

const badNames = assets.filter((asset) => {
  const next = asset.proposed;
  if (!next) return false;
  return (
    /\bNether(?!ite)/.test(next) ||
    next.includes("Blackstone") ||
    next.includes("Crimson") ||
    next.includes("Warped") ||
    next.includes("Ancient") ||
    next.includes("Monster Spawner") ||
    next.includes("Fungus") ||
    next.includes("Wart") ||
    next.includes("Mushroom") ||
    next.includes("Hyphae") ||
    next.includes("Nylium") ||
    next.includes("Shroom")
  );
});
if (badNames.length) {
  throw new Error(`inconsistent names: ${badNames.map((a) => `${a.current}→${a.proposed}`).join(", ")}`);
}

for (const asset of assets) {
  if (!/Nether/.test(asset.current)) continue;
  const next = asset.proposed || asset.current;
  if (/Nether/.test(next) || !/Norther/.test(next)) {
    throw new Error(`${asset.current} must translate Nether to Norther, got ${next}`);
  }
}

const wartBlock = assets.find((asset) => asset.current === "Nether Wart Block");
if (!wartBlock || wartBlock.proposed !== "Norther Sparkle Block") {
  throw new Error("Nether Wart Block must become Norther Sparkle Block");
}
const wart = assets.find((asset) => asset.current === "Nether Wart");
if (!wart || wart.proposed !== "Norther Sparkle Berry") {
  throw new Error("Nether Wart must become Norther Sparkle Berry");
}
const deepBrick = assets.find((asset) => asset.current === "Red Nether Bricks");
if (!deepBrick || deepBrick.proposed !== "Deep Norther Bricks" || deepBrick.palette !== "deep") {
  throw new Error("Red Nether Bricks must become Deep Norther Bricks");
}

const portal = assets.find((asset) => asset.current === "Nether Portal");
if (!portal || portal.proposed !== "Norther Portal" || portal.lookChanged) {
  throw new Error("Norther Portal must keep the original look");
}
const spawner = assets.find((asset) => asset.current === "Monster Spawner");
if (!spawner || spawner.proposed !== "Spawner") throw new Error("Monster Spawner must become Spawner");

for (const name of [
  "Block of Quartz",
  "Chiseled Quartz Block",
  "Quartz Pillar",
  "Quartz Bricks",
  "Smooth Quartz Block",
  "Quartz Stairs",
  "Quartz Slab",
  "Smooth Quartz Stairs",
  "Smooth Quartz Slab",
  "Nether Quartz",
  "Basalt",
  "Polished Basalt",
  "Smooth Basalt",
  "Basalt Pillar",
  "Obsidian",
  "Crying Obsidian",
  "Gravel",
  "Magma Block",
]) {
  const asset = assets.find((row) => row.current === name);
  if (!asset || asset.lookChanged) throw new Error(`${name} must keep the original look`);
}

const dustedStem = assets.find((asset) => asset.current === "Crimson Stem");
if (!dustedStem || dustedStem.proposed !== "Dusted Stem") {
  throw new Error("Crimson Stem must become Dusted Stem");
}
const holly = assets.find((asset) => asset.current === "Weeping Vines");
if (!holly || holly.proposed !== "Holly") {
  throw new Error("Weeping Vines must become Holly");
}

let netherrackLight = 0;
let warpedLight = 0;

for (const name of samples) {
  const asset = assets.find((row) => row.current === name);
  const palette = (asset?.lookChanged ? asset.palette : "keep") ?? "keep";
  const { before, after, bands, copy, data, info } = await paint(name, palette);
  console.log(name, palette, {
    sat: Number(after.sat.toFixed(3)),
    light: Number(after.light.toFixed(3)),
    gray: Number(after.gray.toFixed(3)),
    blueBias: Number((after.b - after.r).toFixed(1)),
    aquaBias: Number((after.g - after.r).toFixed(1)),
    hue: Number(after.hue.toFixed(1)),
    darkY: Number(bands.darkY.toFixed(1)),
    midY: Number(bands.midY.toFixed(1)),
    beforeGray: Number(before.gray.toFixed(3)),
  });
  if (
    name === "Nether Portal" ||
    name === "Basalt" ||
    name === "Block of Quartz" ||
    name === "Obsidian" ||
    name === "Crying Obsidian" ||
    name === "Gravel" ||
    name === "Magma Block"
  ) {
    if (after.sat !== before.sat || after.light !== before.light) throw new Error(`${name} look changed`);
    continue;
  }
  if (name === "Netherrack") netherrackLight = after.light;
  if (name === "Warped Stem") warpedLight = after.light;
  if (name === "Netherrack") {
    if (after.b <= after.r) throw new Error("Northerrack is not blue enough");
    if (after.light < 0.62 || after.light > 0.82) throw new Error("Northerrack is not terrace ice");
    if (after.sat < 0.32 || after.sat > 0.6) throw new Error("Northerrack ice missed the terrace ice saturation");
    if (bands.darkY >= bands.midY) throw new Error("Northerrack lost the ice grain");
    if (bands.midY < 110 || bands.midY > 210) throw new Error("Northerrack faces missed the terrace ice");
  }
  if (["Nether Bricks", "Nether Brick Stairs"].includes(name)) {
    if (after.b <= after.r) throw new Error(`${name} is not blue enough`);
    if (after.light < 0.52 || after.light > 0.84) throw new Error(`${name} is not castle ice blue`);
    if (after.sat < 0.22) throw new Error(`${name} ice is too washed out`);
    if (bands.darkY <= bands.midY) throw new Error(`${name} mortar is not lighter than the faces`);
    if (bands.darkY < 220) throw new Error(`${name} mortar is not near white`);
    if (bands.midY < 110 || bands.midY > 200) throw new Error(`${name} faces missed the castle ice`);
  }
  if (name === "Red Nether Bricks") {
    if (after.b <= after.r) throw new Error("Deep Norther brick is not blue enough");
    if (after.light > 0.42) throw new Error("Deep Norther brick is not dark enough");
  }
  if (["Blackstone", "Ancient Debris", "Warped Stem", "Warped Planks", "Lava"].includes(name)) {
    if (after.b <= after.r) throw new Error(`${name} is not blue enough`);
  }
  if (name === "Warped Planks") {
    if (after.light < 0.68) throw new Error("Frost planks are not pale enough");
    if (bands.midY - bands.darkY < 10) throw new Error("Frost planks lost the plank grain");
  }
  if (name === "Blackstone" && bands.midY - bands.darkY < 6) {
    throw new Error("Icestone lost the cliff grain");
  }
  if (name === "Warped Stem" && after.light < 0.68) throw new Error("Frost stem is not pale enough");
  if (name === "Warped Stem" && bands.midY - bands.darkY < 12) throw new Error("Frost stem lost the wood grain");
  if (name === "Lava" && (after.light < 0.42 || after.light > 0.64)) throw new Error("Frigid water missed the open-lake band");
  if (name === "Lava" && after.sat < 0.42) throw new Error("Frigid water is not saturated enough");
  if (name === "Lava" && (after.hue < 198 || after.hue > 210)) throw new Error("Frigid water missed the Norther lake aqua");
  if (name === "Lava" && after.g <= after.r + 28) throw new Error("Frigid water is missing aqua green");
  if (name === "Soul Soil") {
    if (after.b <= after.r) throw new Error("Frost soil is not blue");
    if (after.sat < 0.22) throw new Error("Frost soil is too gray");
    if (after.gray > 0.35) throw new Error("Frost soil still looks like a gray overlay");
  }
  if (["Bedrock", "Block of Netherite", "Netherite Ingot", "Netherite Scrap", "Lodestone", "Dried Ghast"].includes(name)) {
    if (after.b <= after.r) throw new Error(`${name} is not blue enough`);
    if (after.sat < 0.18) throw new Error(`${name} is too gray`);
  }
  if (name === "Netherite Pickaxe") {
    let metalB = 0;
    let metalR = 0;
    let metalN = 0;
    let woodR = 0;
    let woodB = 0;
    let woodN = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const wood = data[i] > data[i + 2] + 12 && data[i + 1] >= data[i + 2] - 2 && data[i] >= data[i + 1] - 8;
      if (wood) {
        woodR += copy[i];
        woodB += copy[i + 2];
        woodN += 1;
      } else {
        metalR += copy[i];
        metalB += copy[i + 2];
        metalN += 1;
      }
    }
    if (!metalN || metalB / metalN <= metalR / metalN) throw new Error("Northerite pickaxe head is not glacial blue");
    if (woodN && woodR / woodN <= woodB / woodN) throw new Error("Northerite pickaxe handle lost the wood");
  }
  if (name === "Ruined Portal") {
    if (after.b <= after.r) throw new Error("Ruined portal is not Norther blue");
    let leftoverRed = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const netherrack = data[i] > data[i + 1] + 8 && data[i] > data[i + 2] + 8;
      const gold = data[i] > 150 && data[i + 1] > 100 && data[i] > data[i + 2] + 50 && data[i + 1] > data[i + 2] + 20;
      const wood = data[i] > data[i + 2] + 20 && data[i + 1] > data[i + 2] + 12 && data[i] >= data[i + 1] - 6;
      if (netherrack && !gold && !wood && copy[i] > copy[i + 1] + 8 && copy[i] > copy[i + 2] + 8) leftoverRed += 1;
    }
    if (leftoverRed > 80) throw new Error("Ruined portal still has Northerrack red");
    let iceY = 0;
    let iceN = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const netherrack = data[i] > data[i + 1] + 8 && data[i] > data[i + 2] + 8;
      if (!netherrack) continue;
      iceY += lum(copy[i], copy[i + 1], copy[i + 2]);
      iceN += 1;
    }
    if (!iceN || iceY / iceN < 90) throw new Error("Ruined portal Northerrack is not castle ice");
  }
  if (name === "Bastion Remnant") {
    if (after.b <= after.r) throw new Error("Guard hall is not cliff blue");
    let lavaB = 0;
    let lavaR = 0;
    let lavaN = 0;
    const colors = new Set<string>();
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      colors.add(`${copy[i]},${copy[i + 1]},${copy[i + 2]}`);
      const lava =
        (data[i] > 90 && data[i] > data[i + 1] + 12 && data[i + 1] >= data[i + 2] - 4 && data[i + 2] < 130) ||
        (data[i] > 150 && data[i + 1] > 80 && data[i] > data[i + 2] + 40);
      if (!lava) continue;
      lavaR += copy[i];
      lavaB += copy[i + 2];
      lavaN += 1;
    }
    if (!lavaN || lavaB / lavaN <= lavaR / lavaN) throw new Error("Guard hall lava is not frigid aqua");
    if (colors.size < 80) throw new Error("Guard hall lost the bastion grain");
  }
  if (name === "Monster Spawner" && after.b <= after.r) throw new Error("Spawner cage is not cliff blue");
  if (name === "Netherrack") {
    const { width, height } = info;
    const seen = new Uint8Array(width * height);
    const dirs = [1, -1, width, -width];
    let large = 0;
    let total = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const start = y * width + x;
        if (seen[start] || copy[start * 4 + 3] < 16) continue;
        const stack = [start];
        seen[start] = 1;
        const pixels: number[] = [];
        const r = copy[start * 4];
        const g = copy[start * 4 + 1];
        const b = copy[start * 4 + 2];
        while (stack.length) {
          const cur = stack.pop()!;
          pixels.push(cur);
          const cx = cur % width;
          const cy = (cur / width) | 0;
          for (const dir of dirs) {
            const next = cur + dir;
            if (next < 0 || next >= width * height) continue;
            const nx = next % width;
            const ny = (next / width) | 0;
            if (Math.abs(nx - cx) + Math.abs(ny - cy) !== 1) continue;
            if (seen[next] || copy[next * 4 + 3] < 16) continue;
            if (copy[next * 4] !== r || copy[next * 4 + 1] !== g || copy[next * 4 + 2] !== b) continue;
            seen[next] = 1;
            stack.push(next);
          }
        }
        total += pixels.length;
        if (pixels.length >= 12) large += pixels.length;
      }
    }
    if (!total || large / total < 0.92) throw new Error("Northerrack lost the square Minecraft texels");
  }
  if (name === "Nether Bricks" || name === "Bone Block" || name === "Soul Soil") {
    const colors = new Set<string>();
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      colors.add(`${copy[i]},${copy[i + 1]},${copy[i + 2]}`);
    }
    if (name === "Nether Bricks" && colors.size < 10) throw new Error("Norther bricks lost the brick grain");
    if (name === "Bone Block" && colors.size < 8) throw new Error("Frost bone lost the bone grain");
    if (name === "Soul Soil" && colors.size < 16) throw new Error("Frost soil lost the soil grain");
  }
  if (name === "Warped Nylium") {
    let mossY = 0;
    let mossN = 0;
    let iceY = 0;
    let iceN = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const y = lum(copy[i], copy[i + 1], copy[i + 2]);
      const netherrack = data[i] > data[i + 1] + 8 && data[i] > data[i + 2] + 8;
      if (netherrack) {
        iceY += y;
        iceN += 1;
      } else {
        mossY += y;
        mossN += 1;
      }
    }
    if (!mossN || !iceN || mossY / mossN < 150 || iceY / iceN < 90 || mossY / mossN < iceY / iceN + 40) {
      throw new Error("Frost Moss is not pale ice on moss and Northerrack");
    }
  }
  if (name === "Crimson Stem") {
    let woodR = 0;
    let woodB = 0;
    let woodHue = 0;
    let woodN = 0;
    let glints = 0;
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      const snow = copy[i] > 180 && copy[i + 1] > 185 && copy[i + 2] > 190 && Math.abs(copy[i] - copy[i + 1]) < 28;
      const glint =
        snow ||
        (copy[i] > 220 && copy[i + 1] > 220 && copy[i + 2] > 220) ||
        (copy[i + 1] > 180 && copy[i + 2] > 180 && copy[i] < 210) ||
        (copy[i] > 160 && copy[i + 2] > 170 && copy[i + 1] < 170);
      if (glint) {
        glints += 1;
        continue;
      }
      const [h] = rgbToHsl(copy[i], copy[i + 1], copy[i + 2]);
      woodR += copy[i];
      woodB += copy[i + 2];
      woodHue += h;
      woodN += 1;
    }
    if (!woodN || woodR / woodN <= woodB / woodN || woodHue / woodN > 50 || woodHue / woodN < 18) {
      throw new Error("Dusted stem is not grove brown");
    }
    if (glints < 40) throw new Error("Dusted Stem is missing the snow dusting");
  }
  if (name === "Nether Wart Block") {
    if (after.g <= after.r || after.hue < 90 || after.hue > 160) throw new Error("Norther Sparkle Block is not evergreen");
    let glints = 0;
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      if (copy[i] > 230 && copy[i + 1] > 230 && copy[i + 2] > 230) glints += 1;
    }
    if (glints < 80) throw new Error("Norther Sparkle Block does not sparkle");
  }
  if (name === "Glowstone") {
    if (after.b <= after.r) throw new Error("Glow Ice is not blue");
    if (after.g <= after.r) throw new Error("Glow Ice is missing aurora cyan");
    if (after.light < 0.62) throw new Error("Glow Ice is not bright enough");
    if (after.hue < 170 || after.hue > 205) throw new Error("Glow Ice missed the aurora ice band");
  }
  if (name === "Bone Block") {
    if (after.b <= after.r) throw new Error("Frost bone is not blue");
    if (after.light < 0.68) throw new Error("Frost bone is not pale ice");
    if (bands.midY - bands.darkY < 8) throw new Error("Frost bone lost the bone grain");
  }
  if (name === "Huge Crimson Fungus" && after.g <= after.r) {
    throw new Error("Huge Dusted Fir canopy is not evergreen");
  }
  if (name === "Huge Crimson Fungus" || name === "Huge Warped Fungus") {
    let trunk = 0;
    const { width, height } = info;
    for (let y = Math.floor(height * 0.72); y < height; y++) {
      for (let x = Math.floor(width * 0.38); x < Math.floor(width * 0.62); x++) {
        const i = (y * width + x) * 4;
        if (copy[i + 3] < 16) continue;
        if (copy[i] > copy[i + 2] + 12 && copy[i] > 40 && copy[i + 1] > 24) trunk += 1;
      }
    }
    if (trunk < 80) throw new Error(`${name} is missing a visible fir trunk`);
  }
  if (name === "Huge Crimson Fungus") {
    let glints = 0;
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      if (copy[i] > 230 && copy[i + 1] > 230 && copy[i + 2] > 230) glints += 1;
    }
    if (glints < 40) throw new Error("Huge Dusted Fir does not sparkle");
  }
  if (name === "Crimson Nylium" && after.g <= after.r) {
    throw new Error("Dusted Moss is not evergreen");
  }
  if (name === "Warped Nylium" && after.b <= after.r) {
    throw new Error("Frost Moss is not blue");
  }
  if (name === "Weeping Vines") {
    if (after.g <= after.r) throw new Error("Holly is not evergreen");
    let berries = 0;
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      if (copy[i] > 120 && copy[i] > copy[i + 1] + 40 && copy[i] > copy[i + 2] + 40) berries += 1;
    }
    if (berries < 20) throw new Error("Holly is missing red berries");
  }
  if (name === "Crimson Fungus" && after.g <= after.r) {
    throw new Error("Dusted Fir Sprout is not evergreen");
  }
  if (name === "Huge Warped Fungus" && after.b <= after.r) {
    throw new Error("Huge Frost Fir is not pale blue");
  }
  if (name === "Nether Fortress") {
    if (after.light < 0.42 || after.light > 0.8) throw new Error("Fortress is not castle ice blue");
    if (bands.darkY <= bands.midY) throw new Error("Fortress mortar is not lighter than the faces");
    if (bands.darkY < 220) throw new Error("Fortress mortar is not near white");
    const colors = new Set<string>();
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      colors.add(`${copy[i]},${copy[i + 1]},${copy[i + 2]}`);
    }
    if (colors.size < 40) throw new Error("Fortress lost the brick grain");
  }
  if (name === "Nether Wart") {
    let berryR = 0;
    let berryG = 0;
    let berryN = 0;
    let glints = 0;
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      const glint =
        (copy[i] > 230 && copy[i + 1] > 230 && copy[i + 2] > 230) ||
        (copy[i + 1] > 180 && copy[i + 2] > 180 && copy[i] < 210) ||
        (copy[i] > 120 && copy[i + 2] > 170 && copy[i + 1] < 170);
      if (glint) {
        glints += 1;
        continue;
      }
      berryR += copy[i];
      berryG += copy[i + 1];
      berryN += 1;
    }
    if (!berryN || berryR / berryN <= berryG / berryN) throw new Error("Norther Sparkle Berry is not grove red");
    if (glints < 40) throw new Error("Norther Sparkle Berry does not sparkle");
  }
  if (name === "Crimson Roots" && (after.g <= after.r || after.light > 0.28)) {
    throw new Error("Dusted Roots are not evergreen");
  }
  if (name === "Warped Fungus" && (after.b <= after.r || after.light < 0.42)) {
    throw new Error("Frost Fir Sprout is not pale frost");
  }
  if (name === "Soul Sand") {
    if (after.b <= after.r - 4) throw new Error("Frost Sand slush is not cool");
    let duck = 0;
    let brownFace = 0;
    for (let i = 0; i < copy.length; i += 4) {
      if (copy[i + 3] < 16) continue;
      if (copy[i] > 200 && copy[i + 1] > 160 && copy[i + 2] < 90) duck += 1;
      if (data[i] > 70 && data[i] < 120 && Math.abs(copy[i] - data[i]) < 8 && Math.abs(copy[i + 1] - data[i + 1]) < 8) {
        brownFace += 1;
      }
    }
    if (duck < 20) throw new Error("Frost Sand is missing the silly duck");
    if (brownFace > 400) throw new Error("Frost Sand still looks like the soul faces");
  }
  if (name === "Delta") {
    let lavaB = 0;
    let lavaR = 0;
    let lavaN = 0;
    let basaltDiff = 0;
    let basaltN = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const magma = isMagma(data[i], data[i + 1], data[i + 2]);
      const lava = !magma && isLava(data[i], data[i + 1], data[i + 2]);
      if (lava) {
        lavaR += copy[i];
        lavaB += copy[i + 2];
        lavaN += 1;
      } else {
        basaltDiff += Math.abs(copy[i] - data[i]) + Math.abs(copy[i + 1] - data[i + 1]) + Math.abs(copy[i + 2] - data[i + 2]);
        basaltN += 1;
      }
    }
    if (!lavaN || lavaB / lavaN <= lavaR / lavaN) throw new Error("Delta lava is not frigid aqua");
    let lavaG = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const magma = isMagma(data[i], data[i + 1], data[i + 2]);
      const lava = !magma && isLava(data[i], data[i + 1], data[i + 2]);
      if (lava) lavaG += copy[i + 1];
    }
    if (lavaN && lavaG / lavaN <= lavaR / lavaN + 8) throw new Error("Delta lava is missing aqua green");
    if (basaltN && basaltDiff / basaltN > 1) throw new Error("Delta basalt was recolored");
  }
  if (name === "Nether Quartz Ore") {
    let quartzDiff = 0;
    let quartzN = 0;
    let iceY = 0;
    let iceN = 0;
    let quartzY = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue;
      const y = lum(copy[i], copy[i + 1], copy[i + 2]);
      const pale = data[i] > 128 && data[i + 1] > 108 && Math.abs(data[i] - data[i + 1]) < 58 && lum(data[i], data[i + 1], data[i + 2]) > 108;
      if (pale) {
        quartzDiff += Math.abs(copy[i] - data[i]) + Math.abs(copy[i + 1] - data[i + 1]) + Math.abs(copy[i + 2] - data[i + 2]);
        quartzY += y;
        quartzN += 1;
      } else {
        iceY += y;
        iceN += 1;
      }
    }
    if (!quartzN || quartzDiff / quartzN > 1) throw new Error("Norther Quartz Ore recolored the quartz");
    if (!iceN || quartzY / quartzN < iceY / iceN + 18) {
      throw new Error("Norther Quartz Ore flecks are not pale enough against the ice");
    }
  }
  void info;
}

if (warpedLight <= netherrackLight) throw new Error("Frost must stay paler than Northerrack ice");

async function paintWorld(file: string, palette: LookPalette, asset: string) {
  const src = `${root}/public/vanilla/assets/minecraft/textures/block/${file}`;
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const copy = Buffer.from(data);
  applyLook({ data: copy, width: info.width, height: info.height }, palette, asset);
  return { before: data, after: copy, stats: stats(copy), info };
}

{
  const netherrack = await paintWorld("netherrack.png", "snow", "Netherrack");
  if (netherrack.stats.b <= netherrack.stats.r) throw new Error("World Northerrack is not blue");
  if (netherrack.stats.light < 0.62 || netherrack.stats.light > 0.82) {
    throw new Error("World Northerrack missed the terrace ice band");
  }
  if (netherrack.stats.sat < 0.3) throw new Error("World Northerrack is too gray");

  const bricks = await paintWorld("nether_bricks.png", "ice", "Nether Bricks");
  if (bricks.stats.b <= bricks.stats.r) throw new Error("World Norther bricks are not blue");
  if (bricks.stats.light < 0.62 || bricks.stats.light > 0.86) throw new Error("World Norther bricks missed the castle ice");

  const lava = await paintWorld("lava_still.png", "frigid", "Lava");
  if (lava.stats.hue < 198 || lava.stats.hue > 210) throw new Error("World frigid water missed the lake aqua");
  if (lava.stats.g <= lava.stats.r + 28) throw new Error("World frigid water is missing aqua");

  const nylium = await paintWorld("crimson_nylium.png", "sparkle", "Crimson Nylium");
  if (nylium.stats.g <= nylium.stats.r || nylium.stats.hue < 90 || nylium.stats.hue > 160) {
    throw new Error("World Dusted Moss is not evergreen");
  }

  const nyliumSide = await paintWorld("crimson_nylium_side.png", "sparkle", "Crimson Nylium");
  let mossG = 0;
  let mossR = 0;
  let mossN = 0;
  let iceB = 0;
  let iceR = 0;
  let iceN = 0;
  for (let y = 0; y < nyliumSide.info.height; y++) {
    for (let x = 0; x < nyliumSide.info.width; x++) {
      const i = (y * nyliumSide.info.width + x) * 4;
      if (nyliumSide.after[i + 3] < 16) continue;
      if (y < 5) {
        mossR += nyliumSide.after[i];
        mossG += nyliumSide.after[i + 1];
        mossN += 1;
      } else {
        iceR += nyliumSide.after[i];
        iceB += nyliumSide.after[i + 2];
        iceN += 1;
      }
    }
  }
  if (!mossN || mossG / mossN <= mossR / mossN) throw new Error("World Dusted Moss side cap is not evergreen");
  if (!iceN || iceB / iceN <= iceR / iceN) throw new Error("World Dusted Moss side is not terrace ice");

  const warped = await paintWorld("warped_nylium.png", "frost", "Warped Nylium");
  if (warped.stats.b <= warped.stats.r || warped.stats.light < 0.68) {
    throw new Error("World Frost Moss is not pale ice");
  }

  const glow = await paintWorld("glowstone.png", "glow", "Glowstone");
  if (glow.stats.b <= glow.stats.r) throw new Error("World Glow Ice is not blue");
  if (glow.stats.g <= glow.stats.r) throw new Error("World Glow Ice is missing aurora cyan");
  if (glow.stats.light < 0.62) throw new Error("World Glow Ice is not bright enough");

  const bone = await paintWorld("bone_block_side.png", "frost", "Bone Block");
  if (bone.stats.b <= bone.stats.r) throw new Error("World Frost Bone is not blue");
  if (bone.stats.light < 0.68) throw new Error("World Frost Bone is not pale ice");

  const sand = await paintWorld("soul_sand.png", "soul", "Soul Sand");
  if (sand.stats.b <= sand.stats.r) throw new Error("World Frost Sand is not cool");
  const sandLights: number[] = [];
  for (let i = 0; i < sand.after.length; i += 4) {
    if (sand.after[i + 3] < 16) continue;
    sandLights.push(lum(sand.after[i], sand.after[i + 1], sand.after[i + 2]));
  }
  sandLights.sort((a, b) => a - b);
  const sandContrast =
    sandLights.slice(Math.floor(sandLights.length * 0.92)).reduce((s, v) => s + v, 0) /
      Math.max(1, sandLights.length - Math.floor(sandLights.length * 0.92)) -
    sandLights.slice(0, Math.max(1, Math.floor(sandLights.length * 0.08))).reduce((s, v) => s + v, 0) /
      Math.max(1, Math.floor(sandLights.length * 0.08));
  if (sandContrast < 36) throw new Error("World Frost Sand lost the slush grain");

  const stem = await paintWorld("crimson_stem.png", "cocoa", "Crimson Stem");
  let woodR = 0;
  let woodB = 0;
  let woodN = 0;
  let dust = 0;
  for (let i = 0; i < stem.after.length; i += 4) {
    if (stem.after[i + 3] < 16) continue;
    const snow = stem.after[i] > 200 && stem.after[i + 1] > 210 && stem.after[i + 2] > 220;
    if (snow) dust += 1;
    woodR += stem.after[i];
    woodB += stem.after[i + 2];
    woodN += 1;
  }
  if (!woodN || woodR / woodN <= woodB / woodN) throw new Error("World Dusted Stem lost the bark");
  if (dust < 8) throw new Error("World Dusted Stem is missing the snow dusting");

  const holly = await paintWorld("weeping_vines_plant.png", "sparkle", "Weeping Vines");
  if (holly.stats.g <= holly.stats.r) throw new Error("World Holly is not evergreen");
  let hollyBerries = 0;
  for (let i = 0; i < holly.after.length; i += 4) {
    if (holly.after[i + 3] < 16) continue;
    if (holly.after[i] > 120 && holly.after[i] > holly.after[i + 1] + 40 && holly.after[i] > holly.after[i + 2] + 40) {
      hollyBerries += 1;
    }
  }
  if (hollyBerries < 4) throw new Error("World Holly is missing red berries");
}

{
  const lava = await paint("Lava", "frigid");
  const ice = await paint("Netherrack", "snow");
  if (lava.after.hue >= ice.after.hue) throw new Error("Frigid water is not more aqua than Northerrack ice");
  if (lava.after.g - lava.after.r <= ice.after.g - ice.after.r + 8) {
    throw new Error("Frigid water is not more aqua than Northerrack ice");
  }
}

console.log("look checks passed", outDir);
