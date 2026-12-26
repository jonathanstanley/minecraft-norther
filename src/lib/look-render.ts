import {
  hash,
  hslToRgb,
  lum,
  mix,
  paintFrostLook,
  paintIceLook,
  paintSnowLook,
  paintSoulLook,
  paintSparkleLook,
  reconstructCube,
  recolorImageData,
  type LookPalette,
  type PixelBuffer,
  type RGB,
} from "./recolor";

function put(image: PixelBuffer, x: number, y: number, rgb: RGB, alpha = 255) {
  const px = Math.round(x);
  const py = Math.round(y);
  if (px < 0 || py < 0 || px >= image.width || py >= image.height) return;
  const i = (py * image.width + px) * 4;
  image.data[i] = rgb[0];
  image.data[i + 1] = rgb[1];
  image.data[i + 2] = rgb[2];
  image.data[i + 3] = alpha;
}

function shade(rgb: RGB, amount: number): RGB {
  return [
    Math.max(0, Math.min(255, Math.round(rgb[0] * amount))),
    Math.max(0, Math.min(255, Math.round(rgb[1] * amount))),
    Math.max(0, Math.min(255, Math.round(rgb[2] * amount))),
  ];
}

function clear(image: PixelBuffer) {
  image.data.fill(0);
}

type Voxel = { x: number; y: number; z: number; color: RGB };

function project(x: number, y: number, z: number, scale: number, ox: number, oy: number) {
  return {
    sx: ox + (x - z) * scale,
    sy: oy + (x + z) * (scale / 2) - y * scale,
  };
}

function fillTop(image: PixelBuffer, sx: number, sy: number, scale: number, color: RGB) {
  const hw = scale;
  const hh = scale / 2;
  for (let y = Math.floor(sy - hh); y <= Math.ceil(sy + hh); y++) {
    for (let x = Math.floor(sx - hw); x <= Math.ceil(sx + hw); x++) {
      if (Math.abs(x - sx) / hw + Math.abs(y - sy) / hh <= 1.14) put(image, x, y, color);
    }
  }
}

function fillSide(
  image: PixelBuffer,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  color: RGB,
) {
  const minX = Math.floor(Math.min(x0, x1, x2, x3));
  const maxX = Math.ceil(Math.max(x0, x1, x2, x3));
  const minY = Math.floor(Math.min(y0, y1, y2, y3));
  const maxY = Math.ceil(Math.max(y0, y1, y2, y3));
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (inQuad(x + 0.5, y + 0.5, x0, y0, x1, y1, x2, y2, x3, y3)) put(image, x, y, color);
    }
  }
}

function inQuad(
  px: number,
  py: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
) {
  return inTri(px, py, x0, y0, x1, y1, x2, y2) || inTri(px, py, x0, y0, x2, y2, x3, y3);
}

function inTri(px: number, py: number, x0: number, y0: number, x1: number, y1: number, x2: number, y2: number) {
  const d = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
  if (!d) return false;
  const a = ((y1 - y2) * (px - x2) + (x2 - x1) * (py - y2)) / d;
  const b = ((y2 - y0) * (px - x2) + (x0 - x2) * (py - y2)) / d;
  const c = 1 - a - b;
  return a >= -0.05 && b >= -0.05 && c >= -0.05;
}

function drawVoxel(image: PixelBuffer, voxel: Voxel, scale: number, ox: number, oy: number) {
  const { sx, sy } = project(voxel.x, voxel.y, voxel.z, scale, ox, oy);
  const hw = scale;
  const hh = scale / 2;
  const icy = voxel.color[2] > voxel.color[0] + 8;
  const left = icy ? mix([50, 86, 130], voxel.color, 0.74) : shade(voxel.color, 0.7);
  const right = icy ? mix([50, 86, 130], voxel.color, 0.86) : shade(voxel.color, 0.84);
  fillTop(image, sx, sy, scale, voxel.color);
  fillSide(image, sx - hw, sy, sx, sy + hh, sx, sy + hh + scale, sx - hw, sy + scale, left);
  fillSide(image, sx, sy + hh, sx + hw, sy, sx + hw, sy + scale, sx, sy + hh + scale, right);
}

function voxelBounds(voxels: Voxel[], scale: number) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const voxel of voxels) {
    const { sx, sy } = project(voxel.x, voxel.y, voxel.z, scale, 0, 0);
    minX = Math.min(minX, sx - scale);
    maxX = Math.max(maxX, sx + scale);
    minY = Math.min(minY, sy - scale / 2);
    maxY = Math.max(maxY, sy + scale / 2 + scale);
  }
  return { minX, maxX, minY, maxY };
}

function drawVoxels(image: PixelBuffer, voxels: Voxel[], target = 268) {
  const unit = voxelBounds(voxels, 1);
  let scale = Math.max(
    6,
    Math.floor(Math.min(target / Math.max(1, unit.maxX - unit.minX), target / Math.max(1, unit.maxY - unit.minY))),
  );
  if (scale % 2) scale -= 1;
  const box = voxelBounds(voxels, scale);
  const ox = Math.round((image.width - (box.maxX + box.minX)) / 2);
  const oy = Math.round((image.height - (box.maxY + box.minY)) / 2);
  const ordered = [...voxels].sort((a, b) => a.x + a.z - (b.x + b.z) || a.y - b.y);
  for (const voxel of ordered) drawVoxel(image, voxel, scale, ox, oy);
}

function needleColor(kind: "sparkle" | "frost", x: number, y: number, z: number): RGB {
  const n = hash(x * 17 + z, y * 13);
  if (kind === "sparkle") {
    const base = paintSparkleLook(0.22 + ((n >> 4) % 7) / 12);
    if (n % 23 === 0) return [248, 252, 255];
    if (n % 37 === 0) return hslToRgb(186, 0.55, 0.78);
    if (n % 47 === 0) return hslToRgb(278, 0.4, 0.74);
    return base;
  }
  const pale = paintFrostLook(0.5 + ((n >> 3) % 10) / 20);
  if (n % 13 === 0) return hslToRgb(186, 0.55, 0.82);
  if (n % 29 === 0) return hslToRgb(278, 0.42, 0.78);
  return pale;
}

function trunkColor(x: number, y: number, z: number): RGB {
  const n = hash(x + z * 3, y);
  return hslToRgb(29, 0.54, 0.13 + (n % 7) / 70);
}

function snowColor(x: number, y: number, z: number, kind: "sparkle" | "frost" = "sparkle"): RGB {
  const n = hash(x * 5, y + z);
  if (kind === "frost") {
    if (n % 11 === 0) return hslToRgb(186, 0.42, 0.9);
    return mix(paintFrostLook(0.82), [228, 238, 248], 0.45);
  }
  if (n % 17 === 0) return hslToRgb(186, 0.4, 0.92);
  return [236, 242, 248];
}

function lampColor(): RGB {
  return mix([121, 212, 216], [139, 235, 230], 0.42);
}

function berryColor(): RGB {
  return [168, 36, 42];
}

function inLayer(x: number, z: number, cx: number, cz: number, radius: number) {
  const dx = x - cx;
  const dz = z - cz;
  return dx * dx + dz * dz <= radius * radius + 0.35;
}

function addVoxel(voxels: Voxel[], occupied: Set<string>, voxel: Voxel) {
  const key = `${voxel.x},${voxel.y},${voxel.z}`;
  if (occupied.has(key)) return;
  occupied.add(key);
  voxels.push(voxel);
}

function setVoxel(voxels: Voxel[], occupied: Set<string>, voxel: Voxel) {
  const key = `${voxel.x},${voxel.y},${voxel.z}`;
  const existing = voxels.find((row) => row.x === voxel.x && row.y === voxel.y && row.z === voxel.z);
  if (existing) {
    existing.color = voxel.color;
    return;
  }
  occupied.add(key);
  voxels.push(voxel);
}

function buildFir(kind: "sparkle" | "frost", huge: boolean): Voxel[] {
  const voxels: Voxel[] = [];
  const occupied = new Set<string>();
  const cx = huge ? 12 : 8;
  const cz = huge ? 12 : 8;
  const trunkH = huge ? 11 : 6;
  const trunkR = huge ? 1 : 0;
  for (let y = 0; y < trunkH; y++) {
    for (let x = cx - trunkR; x <= cx + trunkR; x++) {
      for (let z = cz - trunkR; z <= cz + trunkR; z++) {
        addVoxel(voxels, occupied, { x, y, z, color: trunkColor(x, y, z) });
      }
    }
  }

  const layers = huge
    ? [
        { y: 10, r: 8 },
        { y: 13, r: 6 },
        { y: 16, r: 5 },
        { y: 19, r: 3 },
        { y: 21, r: 2 },
      ]
    : [
        { y: 6, r: 5 },
        { y: 8, r: 3 },
        { y: 10, r: 2 },
      ];

  for (const layer of layers) {
    for (let x = cx - layer.r - 1; x <= cx + layer.r + 1; x++) {
      for (let z = cz - layer.r - 1; z <= cz + layer.r + 1; z++) {
        if (!inLayer(x, z, cx, cz, layer.r)) continue;
        const edge = !inLayer(x, z, cx, cz, Math.max(0, layer.r - 1.15));
        addVoxel(voxels, occupied, {
          x,
          y: layer.y,
          z,
          color: needleColor(kind, x, layer.y, z),
        });
        const snowy =
          kind === "sparkle"
            ? (edge && hash(x + layer.y, z) % 2 === 0) || hash(x, z + layer.y) % 11 === 0
            : (edge && hash(x + layer.y, z) % 4 === 0) || hash(x, z + layer.y) % 23 === 0;
        addVoxel(voxels, occupied, {
          x,
          y: layer.y + 1,
          z,
          color: snowy ? snowColor(x, layer.y + 1, z, kind) : needleColor(kind, x, layer.y + 1, z),
        });
        if (edge) {
          addVoxel(voxels, occupied, {
            x,
            y: layer.y - 1,
            z,
            color: needleColor(kind, x, layer.y - 1, z),
          });
        }
      }
    }
  }

  const tipY = huge ? 23 : 12;
  addVoxel(voxels, occupied, { x: cx, y: tipY, z: cz, color: needleColor(kind, cx, tipY, cz) });
  addVoxel(voxels, occupied, { x: cx, y: tipY + 1, z: cz, color: snowColor(cx, tipY + 1, cz, kind) });
  addVoxel(voxels, occupied, { x: cx, y: tipY + 2, z: cz, color: snowColor(cx, tipY + 2, cz, kind) });

  if (kind === "sparkle") {
    for (const voxel of voxels) {
      if (voxel.color[1] > voxel.color[0] + 8 && hash(voxel.x * 5, voxel.y + voxel.z) % 13 === 0) {
        voxel.color = hash(voxel.x, voxel.z) % 2 === 0 ? [248, 252, 255] : hslToRgb(186, 0.55, 0.82);
      }
    }
  }

  if (huge) {
    const lamps =
      kind === "sparkle"
        ? [
            [cx - 7, 8, cz + 3],
            [cx + 6, 12, cz - 2],
            [cx - 3, 16, cz - 4],
          ]
        : [
            [cx + 6, 8, cz + 3],
            [cx - 6, 14, cz - 1],
          ];
    for (const [x, y, z] of lamps) setVoxel(voxels, occupied, { x, y, z, color: lampColor() });
    if (kind === "sparkle") {
      setVoxel(voxels, occupied, { x: cx - 7, y: 9, z: cz + 2, color: berryColor() });
      setVoxel(voxels, occupied, { x: cx + 7, y: 9, z: cz - 3, color: berryColor() });
      setVoxel(voxels, occupied, { x: cx + 2, y: 12, z: cz + 6, color: berryColor() });
      setVoxel(voxels, occupied, { x: cx - 4, y: 15, z: cz - 4, color: berryColor() });
      setVoxel(voxels, occupied, { x: cx + 4, y: 15, z: cz + 3, color: berryColor() });
    }
  } else if (kind === "sparkle") {
    setVoxel(voxels, occupied, { x: cx + 4, y: 5, z: cz, color: lampColor() });
    setVoxel(voxels, occupied, { x: cx - 4, y: 5, z: cz + 2, color: berryColor() });
    setVoxel(voxels, occupied, { x: cx + 2, y: 8, z: cz - 3, color: berryColor() });
  } else {
    setVoxel(voxels, occupied, { x: cx + 3, y: 5, z: cz - 2, color: lampColor() });
  }

  return voxels;
}

function renderFir(image: PixelBuffer, kind: "sparkle" | "frost", huge: boolean) {
  clear(image);
  drawVoxels(image, buildFir(kind, huge), huge ? 292 : 276);
}

function hollyLeaf(x: number, y: number, z: number): RGB {
  const n = hash(x * 11 + z, y);
  if (n % 9 === 0) return [236, 242, 248];
  return hslToRgb(128, 0.52, 0.18 + (n % 6) / 40);
}

function buildHolly(): Voxel[] {
  const voxels: Voxel[] = [];
  const occupied = new Set<string>();
  const strands = [
    { x: 6, z: 8, h: 16 },
    { x: 11, z: 6, h: 18 },
    { x: 15, z: 10, h: 15 },
    { x: 9, z: 13, h: 17 },
  ];
  for (const strand of strands) {
    for (let y = 2; y <= strand.h; y++) {
      addVoxel(voxels, occupied, { x: strand.x, y, z: strand.z, color: hollyLeaf(strand.x, y, strand.z) });
      if (y % 3 === 0) {
        addVoxel(voxels, occupied, { x: strand.x + 1, y, z: strand.z, color: hollyLeaf(strand.x + 1, y, strand.z) });
        addVoxel(voxels, occupied, { x: strand.x, y, z: strand.z + 1, color: hollyLeaf(strand.x, y, strand.z + 1) });
      }
      if (y % 4 === 1) {
        addVoxel(voxels, occupied, { x: strand.x - 1, y, z: strand.z, color: hollyLeaf(strand.x - 1, y, strand.z) });
      }
      if (hash(strand.x, y + strand.z) % 5 === 0) {
        setVoxel(voxels, occupied, { x: strand.x + 1, y: y - 1, z: strand.z + 1, color: berryColor() });
      }
    }
    addVoxel(voxels, occupied, { x: strand.x, y: strand.h + 1, z: strand.z, color: [236, 242, 248] });
  }
  return voxels;
}

function renderHolly(image: PixelBuffer) {
  clear(image);
  drawVoxels(image, buildHolly(), 268);
}

function dustCatalogWood(image: PixelBuffer) {
  const cube = reconstructCube(image);
  if (!cube) return;
  const { data, width, height } = image;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 16) continue;
      if (faceOf(x, y, cube) !== "top") continue;
      const n = hash(Math.floor(x / 8), Math.floor(y / 8));
      if (n % 5 !== 0) continue;
      const snow: RGB = n % 2 === 0 ? [236, 242, 248] : [214, 226, 236];
      data[i] = snow[0];
      data[i + 1] = snow[1];
      data[i + 2] = snow[2];
    }
  }
}

function topFront(cube: NonNullable<ReturnType<typeof reconstructCube>>) {
  return cube.sideTop + (cube.sideTop - cube.yTop);
}

function faceOf(
  x: number,
  y: number,
  cube: NonNullable<ReturnType<typeof reconstructCube>>,
): "top" | "left" | "right" {
  const front = topFront(cube);
  if (y <= front) {
    const t = y <= cube.sideTop ? (y - cube.yTop) / Math.max(1, cube.sideTop - cube.yTop) : (front - y) / Math.max(1, front - cube.sideTop);
    const left = cube.cx + (cube.left - cube.cx) * t;
    const right = cube.cx + (cube.right - cube.cx) * t;
    if (x >= left - 1 && x <= right + 1) return "top";
  }
  return x < cube.cx ? "left" : "right";
}

function slushColor(face: "top" | "left" | "right", t: number, x: number, y: number): RGB {
  const n = hash(Math.floor(x / 20), Math.floor(y / 20));
  const grain = ((n % 9) - 4) / 18;
  const u = Math.max(0, Math.min(1, t * 0.72 + 0.14 + grain));
  if (face === "top") return mix(paintSoulLook(0.42 + u * 0.4), paintIceLook(0.36 + u * 0.28), 0.42);
  if (face === "left") return mix(paintSoulLook(0.18 + u * 0.32), paintIceLook(0.22 + u * 0.24), 0.48);
  return mix(paintSoulLook(0.28 + u * 0.34), paintIceLook(0.28 + u * 0.26), 0.4);
}

function paintDuck(image: PixelBuffer, cx: number, cy: number, scale = 1) {
  const body: RGB = [242, 206, 64];
  const shadeBody: RGB = [214, 168, 42];
  const beak: RGB = [232, 122, 42];
  const eye: RGB = [28, 28, 32];
  const wing: RGB = [250, 222, 92];
  for (let dy = Math.round(-22 * scale); dy <= Math.round(18 * scale); dy++) {
    for (let dx = Math.round(-32 * scale); dx <= Math.round(26 * scale); dx++) {
      const inBody = (dx * dx) / (780 * scale * scale) + (dy * dy) / (280 * scale * scale) <= 1;
      if (!inBody) continue;
      put(image, cx + dx, cy + dy, dy > 6 * scale ? shadeBody : body);
    }
  }
  for (let dy = Math.round(-8 * scale); dy <= Math.round(4 * scale); dy++) {
    for (let dx = Math.round(-10 * scale); dx <= Math.round(8 * scale); dx++) {
      if ((dx * dx) / (90 * scale * scale) + (dy * dy) / (36 * scale * scale) <= 1) {
        put(image, cx + dx - Math.round(2 * scale), cy + dy + Math.round(2 * scale), wing);
      }
    }
  }
  const beakPts: Array<[number, number]> = [
    [24, -4],
    [27, -4],
    [30, -3],
    [33, -3],
    [30, -2],
    [27, -2],
    [24, -2],
    [27, -1],
    [30, -1],
    [27, 0],
    [30, 0],
  ];
  for (const [dx, dy] of beakPts) {
    put(image, cx + Math.round(dx * scale), cy + Math.round(dy * scale), beak);
    put(image, cx + Math.round(dx * scale), cy + Math.round(dy * scale) + 1, beak);
  }
  const eyeR = Math.max(2, Math.round(3 * scale));
  for (let dy = -eyeR; dy <= eyeR; dy++) {
    for (let dx = -eyeR; dx <= eyeR; dx++) {
      if (dx * dx + dy * dy <= eyeR * eyeR) put(image, cx - Math.round(10 * scale) + dx, cy - Math.round(8 * scale) + dy, eye);
    }
  }
}

function paintBubble(image: PixelBuffer, cx: number, cy: number, r: number) {
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      const d = x * x + y * y;
      if (d > r * r) continue;
      const edge = d > (r - 1.4) * (r - 1.4);
      put(image, cx + x, cy + y, edge ? [186, 220, 226] : [232, 246, 248]);
    }
  }
  put(image, cx - Math.floor(r / 3), cy - Math.floor(r / 3), [255, 255, 255]);
}

function renderSoulSand(image: PixelBuffer) {
  const cube = reconstructCube(image);
  const { data, width, height } = image;
  const lights: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    lights.push(lum(data[i], data[i + 1], data[i + 2]));
  }
  lights.sort((a, b) => a - b);
  const lo = lights[Math.floor(lights.length * 0.04)] ?? 0;
  const hi = lights[Math.floor(lights.length * 0.96)] ?? 255;
  const span = Math.max(8, hi - lo);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 16) continue;
      const t = Math.max(0, Math.min(1, (lum(data[i], data[i + 1], data[i + 2]) - lo) / span));
      const face = cube ? faceOf(x, y, cube) : y < 140 ? "top" : x < 160 ? "left" : "right";
      const color = slushColor(face, t, x, y);
      data[i] = color[0];
      data[i + 1] = color[1];
      data[i + 2] = color[2];
    }
  }

  const duckX = cube ? Math.round(cube.cx + 2) : 164;
  const duckY = cube ? Math.round((cube.yTop + topFront(cube)) / 2 + 4) : 74;
  paintDuck(image, duckX, duckY, 1.15);
  paintDuck(image, duckX - 62, duckY + 18, 0.62);
  paintBubble(image, duckX - 70, duckY - 28, 13);
  paintBubble(image, duckX - 46, duckY - 50, 8);
  paintBubble(image, duckX + 58, duckY - 36, 11);
  paintBubble(image, duckX + 34, duckY + 22, 7);
  paintBubble(image, duckX - 18, duckY + 28, 6);
}

export function isCustomLook(asset: string) {
  return (
    asset === "Huge Crimson Fungus" ||
    asset === "Huge Warped Fungus" ||
    asset === "Crimson Fungus" ||
    asset === "Warped Fungus" ||
    asset === "Weeping Vines" ||
    asset === "Soul Sand"
  );
}

function isCatalogIcon(image: PixelBuffer) {
  return image.width >= 64 && image.height >= 64;
}

function paintWorldSlush(image: PixelBuffer) {
  const { data, width, height } = image;
  const lights: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    lights.push(lum(data[i], data[i + 1], data[i + 2]));
  }
  lights.sort((a, b) => a - b);
  const lo = lights[Math.floor(lights.length * 0.04)] ?? 0;
  const hi = lights[Math.floor(lights.length * 0.96)] ?? 255;
  const span = Math.max(8, hi - lo);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 16) continue;
      const t = Math.max(0, Math.min(1, (lum(data[i], data[i + 1], data[i + 2]) - lo) / span));
      const n = hash(x, y);
      const grain = ((n % 13) - 6) / 5;
      const u = Math.max(0, Math.min(1, 0.06 + ((n % 19) / 19) * 0.62 + t * 0.28 + grain * 0.22));
      let color = mix(paintSoulLook(0.08 + u * 0.78), paintIceLook(0.12 + u * 0.52), 0.38);
      if (u < 0.28) color = mix(color, paintSoulLook(0.06), 0.32);
      if (n % 17 === 0) color = mix(color, [88, 183, 215], 0.22);
      if (n % 41 === 0) color = mix(color, [121, 212, 216], 0.18);
      data[i] = color[0];
      data[i + 1] = color[1];
      data[i + 2] = color[2];
    }
  }
}

export function applyLook(image: PixelBuffer, palette: LookPalette, asset: string) {
  if (isCatalogIcon(image)) {
    if (asset === "Huge Crimson Fungus") {
      renderFir(image, "sparkle", true);
      return;
    }
    if (asset === "Huge Warped Fungus") {
      renderFir(image, "frost", true);
      return;
    }
    if (asset === "Crimson Fungus") {
      renderFir(image, "sparkle", false);
      return;
    }
    if (asset === "Warped Fungus") {
      renderFir(image, "frost", false);
      return;
    }
    if (asset === "Weeping Vines") {
      renderHolly(image);
      return;
    }
    if (asset === "Soul Sand") {
      renderSoulSand(image);
      return;
    }
  }
  if (asset === "Soul Sand") {
    paintWorldSlush(image);
    return;
  }
  recolorImageData(image, palette, asset);
  if (isCatalogIcon(image) && palette === "cocoa" && asset.includes("Crimson")) {
    dustCatalogWood(image);
  }
}
