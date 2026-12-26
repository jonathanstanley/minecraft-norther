import { mkdirSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const texDir = `${root}/scripts/guardian-tex`;
const outDir = `${root}/docs/mobs/guardian-mockups`;

mkdirSync(outDir, { recursive: true });

type RGB = [number, number, number];
type RGBA = [number, number, number, number];
type Vec3 = { x: number; y: number; z: number };
type FaceName = "down" | "up" | "west" | "north" | "east" | "south";
type BoxFace = "south" | "north" | "east" | "west" | "up" | "down";
type Texture = { data: Buffer; width: number; height: number };

type Cube = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  u: number;
  v: number;
  mirror?: boolean;
  tex?: Texture;
  paint?: (face: FaceName, u: number, v: number, fw: number, fh: number) => RGB | null;
};

type Part = {
  pivot: Vec3;
  rot: Vec3;
  cubes: Cube[];
  children?: Part[];
};

type Box = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  color: RGB;
  tex?: Texture;
  tile?: boolean;
  paint?: (face: BoxFace, u: number, v: number, fw: number, fh: number) => RGB | null;
};

type Palette = {
  body: RGB;
  dark: RGB;
  light: RGB;
  fin: RGB;
  spot: RGB;
  gold: RGB;
  eye: RGB;
  pupil: RGB;
  mouth: RGB;
};

type Rendered = {
  data: Buffer;
  toScreen: (p: Vec3) => { x: number; y: number; z: number };
};

const SIZE = 320;
const YAW = Math.PI / 4;
const PITCH = Math.PI / 6.4;
const SPIKE_X_ROT = [1.75, 0.25, 0.0, 0.0, 0.5, 0.5, 0.5, 0.5, 1.25, 0.75, 0.0, 0.0];
const SPIKE_Y_ROT = [0.0, 0.0, 0.0, 0.0, 0.25, 1.75, 1.25, 0.75, 0.0, 0.0, 0.0, 0.0];
const SPIKE_Z_ROT = [0.0, 0.0, 0.25, 1.75, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.75, 1.25];
const SPIKE_X = [0.0, 0.0, 8.0, -8.0, -8.0, 8.0, 8.0, -8.0, 0.0, 0.0, 8.0, -8.0];
const SPIKE_Y = [-8.0, -8.0, -8.0, -8.0, 0.0, 0.0, 0.0, 0.0, 8.0, 8.0, 8.0, 8.0];
const SPIKE_Z = [8.0, -8.0, 0.0, 0.0, -8.0, -8.0, 8.0, 8.0, 8.0, -8.0, 0.0, 0.0];

const EYE: RGB = [246, 248, 242];
const PUPIL: RGB = [18, 24, 28];
const MOUTH: RGB = [22, 38, 34];
const CATCH: RGB = [252, 252, 250];
const BEAM: RGB = [118, 214, 204];
const BEAM_CORE: RGB = [226, 250, 244];
const BEAM_EDGE: RGB = [64, 156, 152];
const VANILLA_BEAM: RGB = [156, 42, 196];
const VANILLA_BEAM_CORE: RGB = [232, 168, 246];
const CRYSTAL: RGB = [132, 206, 196];
const CRYSTAL_LIGHT: RGB = [214, 244, 236];
const CRYSTAL_DARK: RGB = [62, 138, 134];
const INK: RGB = [214, 226, 220];

const lanternPal: Palette = {
  body: [72, 168, 164],
  dark: [40, 120, 122],
  light: [168, 220, 206],
  fin: [86, 176, 170],
  spot: [232, 196, 92],
  gold: [232, 196, 92],
  eye: [244, 246, 240],
  pupil: [24, 36, 40],
  mouth: [28, 48, 52],
};

const prismPal: Palette = {
  body: [78, 158, 146],
  dark: [42, 112, 104],
  light: [132, 196, 180],
  fin: [64, 142, 132],
  spot: [220, 168, 86],
  gold: [220, 168, 86],
  eye: [246, 248, 238],
  pupil: [22, 34, 30],
  mouth: [28, 48, 42],
};

const cuttlePal: Palette = {
  body: [58, 154, 146],
  dark: [34, 112, 108],
  light: [102, 188, 174],
  fin: [78, 168, 158],
  spot: [220, 160, 78],
  gold: [220, 172, 92],
  eye: [246, 248, 238],
  pupil: [22, 34, 30],
  mouth: [28, 48, 42],
};

function clamp(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function shade(color: RGB, amount: number): RGB {
  return [clamp(color[0] * amount), clamp(color[1] * amount), clamp(color[2] * amount)];
}

function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    clamp(a[0] + (b[0] - a[0]) * t),
    clamp(a[1] + (b[1] - a[1]) * t),
    clamp(a[2] + (b[2] - a[2]) * t),
  ];
}

function hash(x: number, y: number, z: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function skin(base: RGB, dark: RGB, light: RGB, x: number, y: number, z: number): RGB {
  const n = hash(x, y, z);
  if (n > 0.88) return light;
  if (n < 0.12) return dark;
  return base;
}

async function loadTex(path: string): Promise<Texture> {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

async function loadFrame(path: string, size = 16): Promise<Texture> {
  const { data, info } = await sharp(path)
    .extract({ left: 0, top: 0, width: size, height: size })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data: Buffer.from(data), width: info.width, height: info.height };
}

function cloneTex(tex: Texture): Texture {
  return { data: Buffer.from(tex.data), width: tex.width, height: tex.height };
}

function sample(tex: Texture, u: number, v: number): RGBA | null {
  const x = Math.max(0, Math.min(tex.width - 1, Math.floor(u)));
  const y = Math.max(0, Math.min(tex.height - 1, Math.floor(v)));
  const i = (y * tex.width + x) * 4;
  if (tex.data[i + 3] < 8) return null;
  return [tex.data[i], tex.data[i + 1], tex.data[i + 2], tex.data[i + 3]];
}

function sampleRgb(tex: Texture, u: number, v: number): RGB | null {
  const hit = sample(tex, u, v);
  return hit ? [hit[0], hit[1], hit[2]] : null;
}

function setTex(tex: Texture, x: number, y: number, color: RGB) {
  if (x < 0 || y < 0 || x >= tex.width || y >= tex.height) return;
  const i = (y * tex.width + x) * 4;
  tex.data[i] = color[0];
  tex.data[i + 1] = color[1];
  tex.data[i + 2] = color[2];
  tex.data[i + 3] = 255;
}

function getTex(tex: Texture, x: number, y: number): RGB | null {
  if (x < 0 || y < 0 || x >= tex.width || y >= tex.height) return null;
  const i = (y * tex.width + x) * 4;
  if (tex.data[i + 3] < 8) return null;
  return [tex.data[i], tex.data[i + 1], tex.data[i + 2]];
}

function paintFriendlyTexture(tex: Texture) {
  for (let y = 16; y <= 27; y += 1) {
    for (let x = 16; x <= 27; x += 1) {
      const color = getTex(tex, x, y) ?? ([102, 137, 128] as RGB);
      setTex(tex, x, y, mix(color, [150, 186, 172], 0.38));
    }
  }
  const eyes = [
    [17, 17],
    [23, 17],
  ] as const;
  for (const [ex, ey] of eyes) {
    for (let v = 0; v < 5; v += 1) {
      for (let u = 0; u < 4; u += 1) {
        let color = EYE;
        if (u >= 1 && u <= 2 && v >= 1 && v <= 3) color = PUPIL;
        if (u === 3 && v === 1) color = CATCH;
        setTex(tex, ex + u, ey + v, color);
      }
    }
  }
  for (let x = 19; x <= 24; x += 1) setTex(tex, x, 24, MOUTH);
  setTex(tex, 18, 25, MOUTH);
  setTex(tex, 25, 25, MOUTH);
}

function rotX(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
}

function rotY(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
}

function rotZ(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
}

function applyPart(p: Vec3, part: Part): Vec3 {
  let q = { ...p };
  if (part.rot.x) q = rotX(q, part.rot.x);
  if (part.rot.y) q = rotY(q, part.rot.y);
  if (part.rot.z) q = rotZ(q, part.rot.z);
  return { x: q.x + part.pivot.x, y: q.y + part.pivot.y, z: q.z + part.pivot.z };
}

function toRender(p: Vec3): Vec3 {
  return { x: -p.x, y: -p.y, z: -p.z };
}

function project(p: Vec3) {
  const x1 = p.x * Math.cos(YAW) - p.z * Math.sin(YAW);
  const z1 = p.x * Math.sin(YAW) + p.z * Math.cos(YAW);
  const y2 = p.y * Math.cos(PITCH) - z1 * Math.sin(PITCH);
  const z2 = p.y * Math.sin(PITCH) + z1 * Math.cos(PITCH);
  return { x: x1, y: -y2, z: z2 };
}

function faceShadeFromNormal(normal: Vec3) {
  const n = toRender(normal);
  const up = Math.max(0, n.y);
  const down = Math.max(0, -n.y);
  const south = Math.max(0, n.z);
  const north = Math.max(0, -n.z);
  const east = Math.max(0, n.x);
  const west = Math.max(0, -n.x);
  return 0.55 * down + 1.12 * up + 0.96 * south + 0.72 * north + 0.76 * east + 0.7 * west || 0.8;
}

function boxFaceShade(face: BoxFace) {
  if (face === "up") return 1.12;
  if (face === "south") return 0.96;
  if (face === "east") return 0.76;
  if (face === "west") return 0.7;
  if (face === "north") return 0.72;
  return 0.55;
}

function cubeCorners(cube: Cube): Vec3[] {
  let x0 = cube.x;
  let x1 = cube.x + cube.w;
  const y0 = cube.y;
  const y1 = cube.y + cube.h;
  const z0 = cube.z;
  const z1 = cube.z + cube.d;
  if (cube.mirror) [x0, x1] = [x1, x0];
  return [
    { x: x0, y: y0, z: z0 },
    { x: x1, y: y0, z: z0 },
    { x: x1, y: y1, z: z0 },
    { x: x0, y: y1, z: z0 },
    { x: x0, y: y0, z: z1 },
    { x: x1, y: y0, z: z1 },
    { x: x1, y: y1, z: z1 },
    { x: x0, y: y1, z: z1 },
  ];
}

function faceDefs(cube: Cube) {
  const w = cube.w;
  const h = cube.h;
  const d = cube.d;
  const u = cube.u;
  const v = cube.v;
  const u1 = u + d;
  const u2 = u + d + w;
  const u3 = u + d + w + w;
  const u4 = u + d + w + d;
  const u5 = u + d + w + d + w;
  const v1 = v + d;
  const v2 = v + d + h;
  return [
    { name: "down" as const, idx: [5, 4, 0, 1], uv: [u1, v, u2, v1], n: { x: 0, y: -1, z: 0 }, fw: w, fh: d },
    { name: "up" as const, idx: [2, 3, 7, 6], uv: [u2, v1, u3, v], n: { x: 0, y: 1, z: 0 }, fw: w, fh: d },
    { name: "west" as const, idx: [0, 4, 7, 3], uv: [u, v1, u1, v2], n: { x: -1, y: 0, z: 0 }, fw: d, fh: h },
    { name: "north" as const, idx: [1, 0, 3, 2], uv: [u1, v1, u2, v2], n: { x: 0, y: 0, z: -1 }, fw: w, fh: h },
    { name: "east" as const, idx: [5, 1, 2, 6], uv: [u2, v1, u4, v2], n: { x: 1, y: 0, z: 0 }, fw: d, fh: h },
    { name: "south" as const, idx: [4, 5, 6, 7], uv: [u4, v1, u5, v2], n: { x: 0, y: 0, z: 1 }, fw: w, fh: h },
  ];
}

function lerp(a: Vec3, b: Vec3, t: number): Vec3 {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t };
}

function pointInTri(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
) {
  const v0x = cx - ax;
  const v0y = cy - ay;
  const v1x = bx - ax;
  const v1y = by - ay;
  const v2x = px - ax;
  const v2y = py - ay;
  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;
  const denom = dot00 * dot11 - dot01 * dot01;
  if (Math.abs(denom) < 1e-8) return false;
  const inv = 1 / denom;
  const u = (dot11 * dot02 - dot01 * dot12) * inv;
  const v = (dot00 * dot12 - dot01 * dot02) * inv;
  return u >= -0.02 && v >= -0.02 && u + v <= 1.02;
}

function fillQuad(
  data: Buffer,
  depth: Float32Array,
  pts: Array<{ x: number; y: number; z: number }>,
  color: RGB,
) {
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const minX = Math.max(0, Math.floor(Math.min(...xs)));
  const maxX = Math.min(SIZE - 1, Math.ceil(Math.max(...xs)));
  const minY = Math.max(0, Math.floor(Math.min(...ys)));
  const maxY = Math.min(SIZE - 1, Math.ceil(Math.max(...ys)));
  const z = (pts[0].z + pts[1].z + pts[2].z + pts[3].z) / 4;
  for (let y = minY; y <= maxY; y += 1) {
    for (let x = minX; x <= maxX; x += 1) {
      const px = x + 0.5;
      const py = y + 0.5;
      const hit =
        pointInTri(px, py, pts[0].x, pts[0].y, pts[1].x, pts[1].y, pts[2].x, pts[2].y) ||
        pointInTri(px, py, pts[0].x, pts[0].y, pts[2].x, pts[2].y, pts[3].x, pts[3].y);
      if (!hit) continue;
      const i = y * SIZE + x;
      if (z + 0.001 < depth[i]) continue;
      depth[i] = z;
      const o = i * 4;
      data[o] = color[0];
      data[o + 1] = color[1];
      data[o + 2] = color[2];
      data[o + 3] = 255;
    }
  }
}

function transformPoint(p: Vec3, stack: Part[]) {
  let q = { ...p };
  for (let i = stack.length - 1; i >= 0; i -= 1) q = applyPart(q, stack[i]);
  return q;
}

function transformNormal(n: Vec3, stack: Part[]) {
  let q = { ...n };
  for (let i = stack.length - 1; i >= 0; i -= 1) {
    const part = stack[i];
    if (part.rot.x) q = rotX(q, part.rot.x);
    if (part.rot.y) q = rotY(q, part.rot.y);
    if (part.rot.z) q = rotZ(q, part.rot.z);
  }
  return q;
}

function collectCubes(part: Part, stack: Part[], out: Array<{ cube: Cube; stack: Part[] }>) {
  const next = [...stack, part];
  for (const cube of part.cubes) out.push({ cube, stack: next });
  for (const child of part.children ?? []) collectCubes(child, next, out);
}

function blankCanvas() {
  const data = Buffer.alloc(SIZE * SIZE * 4);
  const depth = new Float32Array(SIZE * SIZE);
  depth.fill(-Infinity);
  return { data, depth };
}

function putPixel(data: Buffer, x: number, y: number, color: RGB) {
  if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
  const o = (y * SIZE + x) * 4;
  data[o] = color[0];
  data[o + 1] = color[1];
  data[o + 2] = color[2];
  data[o + 3] = 255;
}

function drawSparkles(data: Buffer, sparkles: Vec3[], toScreen: (p: Vec3) => { x: number; y: number; z: number }) {
  for (const spark of sparkles) {
    const p = toScreen(spark);
    const cx = Math.round(p.x);
    const cy = Math.round(p.y);
    for (const [dx, dy] of [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [2, 0],
      [-2, 0],
      [0, 2],
      [0, -2],
    ] as const) {
      putPixel(data, cx + dx, cy + dy, [176, 236, 196]);
    }
  }
}

function renderGuardian(root: Part, sparkles: Vec3[] = [], framePoints: Vec3[] = []): Rendered {
  const items: Array<{ cube: Cube; stack: Part[] }> = [];
  collectCubes(root, [], items);
  const corners: Vec3[] = [];
  for (const item of items) {
    for (const corner of cubeCorners(item.cube)) corners.push(toRender(transformPoint(corner, item.stack)));
  }
  for (const spark of sparkles) corners.push(toRender(spark));
  for (const point of framePoints) corners.push(toRender(point));
  const projected = corners.map(project);
  const minX = Math.min(...projected.map((p) => p.x));
  const maxX = Math.max(...projected.map((p) => p.x));
  const minY = Math.min(...projected.map((p) => p.y));
  const maxY = Math.max(...projected.map((p) => p.y));
  const pad = 26;
  const scale = Math.min((SIZE - pad * 2) / Math.max(1, maxX - minX), (SIZE - pad * 2) / Math.max(1, maxY - minY));
  const ox = (SIZE - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = (SIZE - (maxY - minY) * scale) / 2 - minY * scale;
  const toScreen = (p: Vec3) => {
    const q = project(toRender(p));
    return { x: q.x * scale + ox, y: q.y * scale + oy, z: q.z };
  };

  const { data, depth } = blankCanvas();
  const jobs: Array<{ z: number; draw: () => void }> = [];

  for (const item of items) {
    const cornersLocal = cubeCorners(item.cube);
    for (const face of faceDefs(item.cube)) {
      const [ua, va, ub, vb] = face.uv;
      const pA = transformPoint(cornersLocal[face.idx[0]], item.stack);
      const pB = transformPoint(cornersLocal[face.idx[1]], item.stack);
      const pC = transformPoint(cornersLocal[face.idx[2]], item.stack);
      const pD = transformPoint(cornersLocal[face.idx[3]], item.stack);
      const normal = transformNormal(face.n, item.stack);
      const light = faceShadeFromNormal(normal);
      const fw = Math.max(1, Math.round(face.fw));
      const fh = Math.max(1, Math.round(face.fh));
      for (let v = 0; v < fh; v += 1) {
        for (let u = 0; u < fw; u += 1) {
          const s0 = u / fw;
          const s1 = (u + 1) / fw;
          const t0 = v / fh;
          const t1 = (v + 1) / fh;
          const q00 = toScreen(lerp(lerp(pB, pA, s0), lerp(pC, pD, s0), t0));
          const q10 = toScreen(lerp(lerp(pB, pA, s1), lerp(pC, pD, s1), t0));
          const q11 = toScreen(lerp(lerp(pB, pA, s1), lerp(pC, pD, s1), t1));
          const q01 = toScreen(lerp(lerp(pB, pA, s0), lerp(pC, pD, s0), t1));
          let color: RGB | null = item.cube.paint?.(face.name, u, v, fw, fh) ?? null;
          if (!color && item.cube.tex) {
            const su = ua + ((u + 0.5) / fw) * (ub - ua);
            const sv = va + ((v + 0.5) / fh) * (vb - va);
            const sampled = sample(item.cube.tex, su, sv);
            if (!sampled) continue;
            color = [sampled[0], sampled[1], sampled[2]];
          }
          if (!color) continue;
          const shaded = shade(color, light);
          const z = (q00.z + q10.z + q11.z + q01.z) / 4;
          jobs.push({ z, draw: () => fillQuad(data, depth, [q00, q10, q11, q01], shaded) });
        }
      }
    }
  }

  jobs.sort((a, b) => a.z - b.z);
  for (const job of jobs) job.draw();
  drawSparkles(data, sparkles.map(toRender), (p) => {
    const q = project(p);
    return { x: q.x * scale + ox, y: q.y * scale + oy, z: q.z };
  });
  return { data, toScreen };
}

function boxFaceCorners(box: Box, face: BoxFace): [Vec3, Vec3, Vec3, Vec3] {
  const x0 = box.x;
  const y0 = box.y;
  const z0 = box.z;
  const x1 = box.x + box.w;
  const y1 = box.y + box.h;
  const z1 = box.z + box.d;
  if (face === "south") {
    return [
      { x: x0, y: y1, z: z1 },
      { x: x1, y: y1, z: z1 },
      { x: x1, y: y0, z: z1 },
      { x: x0, y: y0, z: z1 },
    ];
  }
  if (face === "north") {
    return [
      { x: x1, y: y1, z: z0 },
      { x: x0, y: y1, z: z0 },
      { x: x0, y: y0, z: z0 },
      { x: x1, y: y0, z: z0 },
    ];
  }
  if (face === "east") {
    return [
      { x: x1, y: y1, z: z1 },
      { x: x1, y: y1, z: z0 },
      { x: x1, y: y0, z: z0 },
      { x: x1, y: y0, z: z1 },
    ];
  }
  if (face === "west") {
    return [
      { x: x0, y: y1, z: z0 },
      { x: x0, y: y1, z: z1 },
      { x: x0, y: y0, z: z1 },
      { x: x0, y: y0, z: z0 },
    ];
  }
  if (face === "up") {
    return [
      { x: x0, y: y1, z: z0 },
      { x: x1, y: y1, z: z0 },
      { x: x1, y: y1, z: z1 },
      { x: x0, y: y1, z: z1 },
    ];
  }
  return [
    { x: x0, y: y0, z: z1 },
    { x: x1, y: y0, z: z1 },
    { x: x1, y: y0, z: z0 },
    { x: x0, y: y0, z: z0 },
  ];
}

function boxFaceSize(box: Box, face: BoxFace) {
  if (face === "south" || face === "north") return { fw: box.w, fh: box.h };
  if (face === "east" || face === "west") return { fw: box.d, fh: box.h };
  return { fw: box.w, fh: box.d };
}

function renderBoxes(boxes: Box[], sparkles: Vec3[] = [], framePoints: Vec3[] = []): Rendered {
  const corners: Vec3[] = [];
  for (const box of boxes) {
    corners.push(
      { x: box.x, y: box.y, z: box.z },
      { x: box.x + box.w, y: box.y + box.h, z: box.z + box.d },
      { x: box.x + box.w, y: box.y, z: box.z },
      { x: box.x, y: box.y + box.h, z: box.z },
      { x: box.x, y: box.y, z: box.z + box.d },
    );
  }
  for (const spark of sparkles) corners.push(spark);
  for (const point of framePoints) corners.push(point);
  const projected = corners.map(project);
  const minX = Math.min(...projected.map((p) => p.x));
  const maxX = Math.max(...projected.map((p) => p.x));
  const minY = Math.min(...projected.map((p) => p.y));
  const maxY = Math.max(...projected.map((p) => p.y));
  const pad = 26;
  const scale = Math.min((SIZE - pad * 2) / (maxX - minX), (SIZE - pad * 2) / (maxY - minY));
  const ox = (SIZE - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = (SIZE - (maxY - minY) * scale) / 2 - minY * scale;
  const toScreen = (p: Vec3) => {
    const q = project(p);
    return { x: q.x * scale + ox, y: q.y * scale + oy, z: q.z };
  };

  const { data, depth } = blankCanvas();
  const faces: BoxFace[] = ["south", "north", "east", "west", "up", "down"];
  const jobs: Array<{ z: number; draw: () => void }> = [];

  for (const box of boxes) {
    for (const face of faces) {
      const { fw, fh } = boxFaceSize(box, face);
      const [c0, c1, c2, c3] = boxFaceCorners(box, face);
      for (let v = 0; v < fh; v += 1) {
        for (let u = 0; u < fw; u += 1) {
          const u0 = u / fw;
          const u1 = (u + 1) / fw;
          const v0 = v / fh;
          const v1 = (v + 1) / fh;
          const p00 = toScreen(lerp(lerp(c0, c1, u0), lerp(c3, c2, u0), v0));
          const p10 = toScreen(lerp(lerp(c0, c1, u1), lerp(c3, c2, u1), v0));
          const p11 = toScreen(lerp(lerp(c0, c1, u1), lerp(c3, c2, u1), v1));
          const p01 = toScreen(lerp(lerp(c0, c1, u0), lerp(c3, c2, u0), v1));
          let painted = box.paint?.(face, u, v, fw, fh) ?? null;
          if (!painted && box.tex) {
            const su = box.tile ? u % box.tex.width : ((u + 0.5) / fw) * box.tex.width;
            const sv = box.tile ? v % Math.min(16, box.tex.height) : ((v + 0.5) / fh) * Math.min(16, box.tex.height);
            painted = sampleRgb(box.tex, su, sv);
          }
          const color = shade(painted ?? box.color, boxFaceShade(face));
          const z = (p00.z + p10.z + p11.z + p01.z) / 4;
          jobs.push({ z, draw: () => fillQuad(data, depth, [p00, p10, p11, p01], color) });
        }
      }
    }
  }

  jobs.sort((a, b) => a.z - b.z);
  for (const job of jobs) job.draw();
  drawSparkles(data, sparkles, toScreen);
  return { data, toScreen };
}

async function saveRaw(data: Buffer, name: string) {
  await sharp(data, { raw: { width: SIZE, height: SIZE, channels: 4 } }).png().toFile(`${outDir}/${name}.png`);
}

function cube(opts: Cube): Cube {
  return opts;
}

function guardianBody(tex: Texture): Cube[] {
  return [
    cube({ x: -6, y: 10, z: -8, w: 12, h: 12, d: 16, u: 0, v: 0, tex }),
    cube({ x: -8, y: 10, z: -6, w: 2, h: 12, d: 12, u: 0, v: 28, tex }),
    cube({ x: 6, y: 10, z: -6, w: 2, h: 12, d: 12, u: 0, v: 28, tex, mirror: true }),
    cube({ x: -6, y: 8, z: -6, w: 12, h: 2, d: 12, u: 16, v: 40, tex }),
    cube({ x: -6, y: 22, z: -6, w: 12, h: 2, d: 12, u: 16, v: 40, tex }),
  ];
}

function guardianTail(tex: Texture): Part {
  const tail2: Part = {
    pivot: { x: 0.5, y: 0.5, z: 6 },
    rot: { x: 0, y: 0, z: 0 },
    cubes: [
      cube({ x: 0, y: 14, z: 0, w: 2, h: 2, d: 6, u: 41, v: 32, tex }),
      cube({ x: 1, y: 10.5, z: 3, w: 1, h: 9, d: 9, u: 25, v: 19, tex }),
    ],
  };
  const tail1: Part = {
    pivot: { x: -1.5, y: 0.5, z: 14 },
    rot: { x: 0, y: 0, z: 0 },
    cubes: [cube({ x: 0, y: 14, z: 0, w: 3, h: 3, d: 7, u: 0, v: 54, tex })],
    children: [tail2],
  };
  return {
    pivot: { x: 0, y: 0, z: 0 },
    rot: { x: 0, y: 0, z: 0 },
    cubes: [cube({ x: -2, y: 14, z: 7, w: 4, h: 4, d: 8, u: 40, v: 0, tex })],
    children: [tail1],
  };
}

function makeSpikes(tex: Texture, length: number, offset: number): Part[] {
  const spikes: Part[] = [];
  const half = length / 2;
  for (let i = 0; i < 12; i += 1) {
    spikes.push({
      pivot: { x: SPIKE_X[i] * offset, y: 16 + SPIKE_Y[i] * offset, z: SPIKE_Z[i] * offset },
      rot: { x: Math.PI * SPIKE_X_ROT[i], y: Math.PI * SPIKE_Y_ROT[i], z: Math.PI * SPIKE_Z_ROT[i] },
      cubes: [cube({ x: -1, y: -half, z: -1, w: 2, h: length, d: 2, u: 0, v: 0, tex })],
    });
  }
  return spikes;
}

function makeGuardian(opts: { tex: Texture; spikes?: "full" | "nubs" | "none"; eye?: boolean }): Part {
  const children: Part[] = [guardianTail(opts.tex)];
  if (opts.spikes === "full") children.push(...makeSpikes(opts.tex, 9, 1));
  if (opts.spikes === "nubs") children.push(...makeSpikes(opts.tex, 2.2, 0.88));
  if (opts.eye) {
    children.push({
      pivot: { x: 0, y: 0, z: -8.25 },
      rot: { x: 0, y: 0, z: 0 },
      cubes: [cube({ x: -1, y: 15, z: 0, w: 2, h: 2, d: 1, u: 8, v: 0, tex: opts.tex })],
    });
  }
  return {
    pivot: { x: 0, y: 0, z: 0 },
    rot: { x: 0, y: 0, z: 0 },
    cubes: guardianBody(opts.tex),
    children,
  };
}

function paintHappyFace(pal: Palette, face: BoxFace, u: number, v: number, fw: number, fh: number): RGB | null {
  if (face !== "south") return null;
  const eyeW = 4;
  const eyeH = 4;
  const eyeY = 2;
  const leftX = 1;
  const rightX = fw - leftX - eyeW;
  const inLeft = u >= leftX && u < leftX + eyeW && v >= eyeY && v < eyeY + eyeH;
  const inRight = u >= rightX && u < rightX + eyeW && v >= eyeY && v < eyeY + eyeH;
  if (inLeft || inRight) {
    const ex = inLeft ? leftX : rightX;
    const pu = u - ex;
    const pv = v - eyeY;
    if (pu >= 1 && pu <= 2 && pv >= 1 && pv <= 2) return pal.pupil;
    if (pu === 3 && pv === 1) return CATCH;
    return pal.eye;
  }
  if (v === 8 && (u === 3 || u === 8)) return pal.mouth;
  if (v === 9 && u >= 4 && u <= 7) return pal.mouth;
  if (v === 8 && (u === 4 || u === 7)) return pal.mouth;
  if (v === 7 && (u === 1 || u === 10)) return [214, 156, 142];
  return null;
}

function paintEyes(pal: Palette, face: BoxFace, u: number, v: number, fw: number, fh: number): RGB | null {
  if (face !== "south") return null;
  const eyeW = Math.max(3, Math.round(fw * 0.22));
  const eyeH = Math.max(3, Math.round(fh * 0.3));
  const eyeY = Math.max(2, Math.round(fh * 0.28));
  const leftX = Math.max(1, Math.round(fw * 0.18));
  const rightX = fw - leftX - eyeW;
  const inLeft = u >= leftX && u < leftX + eyeW && v >= eyeY && v < eyeY + eyeH;
  const inRight = u >= rightX && u < rightX + eyeW && v >= eyeY && v < eyeY + eyeH;
  if (!inLeft && !inRight) return null;
  const ex = inLeft ? leftX : rightX;
  const pu = u - ex;
  const pv = v - eyeY;
  if (pu >= 1 && pu < eyeW - 1 && pv >= 1 && pv < eyeH - 1) return pal.pupil;
  if (pu === eyeW - 1 && pv === 1) return CATCH;
  return pal.eye;
}

function paintFace(pal: Palette, face: BoxFace, u: number, v: number, fw: number, fh: number): RGB | null {
  const eyes = paintEyes(pal, face, u, v, fw, fh);
  if (eyes) return eyes;
  if (face !== "south") return null;
  const eyeH = Math.max(3, Math.round(fh * 0.3));
  const eyeY = Math.max(2, Math.round(fh * 0.28));
  const mid = Math.floor(fw / 2);
  const mouthY = Math.min(fh - 2, eyeY + eyeH + 1);
  if (v === mouthY && u >= mid - 2 && u <= mid + 1) return pal.mouth;
  if (v === mouthY + 1 && (u === mid - 2 || u === mid + 1)) return pal.mouth;
  return null;
}

function paintNoMouthFace(pal: Palette, face: BoxFace, u: number, v: number, fw: number, fh: number): RGB | null {
  if (face !== "south") return null;
  const eyeW = 4;
  const eyeH = 4;
  const eyeY = 3;
  const leftX = 1;
  const rightX = fw - leftX - eyeW;
  const inLeft = u >= leftX && u < leftX + eyeW && v >= eyeY && v < eyeY + eyeH;
  const inRight = u >= rightX && u < rightX + eyeW && v >= eyeY && v < eyeY + eyeH;
  if (!inLeft && !inRight) return null;
  const ex = inLeft ? leftX : rightX;
  const pu = u - ex;
  const pv = v - eyeY;
  if (pu >= 1 && pu <= 2 && pv >= 1 && pv <= 2) return pal.pupil;
  if (pu === 3 && pv === 1) return CATCH;
  return pal.eye;
}

function faceOnlyPaint(pal: Palette) {
  return (face: BoxFace, u: number, v: number, fw: number, fh: number): RGB | null =>
    paintFace(pal, face, u, v, fw, fh);
}

function bodyPaint(pal: Palette, spots = false) {
  return (face: BoxFace, u: number, v: number, fw: number, fh: number): RGB | null => {
    const painted = paintFace(pal, face, u, v, fw, fh);
    if (painted) return painted;
    if (spots && (u * 3 + v * 5 + face.length) % 8 === 0) return pal.spot;
    if (face === "up") return skin(pal.light, pal.body, pal.light, u, 2, v);
    if (face === "east") return skin(pal.body, pal.dark, pal.light, 9, v, u);
    if (face === "south") return skin(pal.body, pal.dark, pal.light, u, v, 4);
    return skin(pal.body, pal.dark, pal.light, u, v, face.length);
  };
}

function finPaint(pal: Palette, salt: number) {
  return (face: BoxFace, u: number, v: number): RGB => skin(pal.fin, pal.dark, pal.light, u, v, face.length + salt);
}

function tailPaint(pal: Palette) {
  return (face: BoxFace, u: number, v: number, fw: number): RGB => {
    if (u === 0 || u === fw - 1) return pal.dark;
    return skin(pal.fin, pal.dark, pal.light, u, v, face.length);
  };
}

function crystalPaint(face: BoxFace | FaceName, u: number, v: number): RGB {
  if (face === "up") return CRYSTAL_LIGHT;
  if (face === "down") return CRYSTAL_DARK;
  if ((u + v) % 3 === 0) return CRYSTAL_LIGHT;
  return CRYSTAL;
}

function beamPaint(face: BoxFace | FaceName): RGB {
  if (face === "up") return BEAM_CORE;
  if (face === "down") return BEAM_EDGE;
  return BEAM;
}

function addBoxBeam(boxes: Box[], start: Vec3, end: Vec3) {
  const steps = 16;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const p = lerp(start, end, t);
    const size = 1.15 + t * 0.55;
    boxes.push({
      x: p.x - size / 2,
      y: p.y - size / 2,
      z: p.z - size / 2,
      w: size,
      h: size,
      d: size,
      color: BEAM,
      paint: (face) => beamPaint(face),
    });
  }
}

function crystalClusterBoxes(cx: number, cy: number, cz: number): Box[] {
  const mk = (x: number, y: number, z: number, w: number, h: number, d: number): Box => ({
    x,
    y,
    z,
    w,
    h,
    d,
    color: CRYSTAL,
    paint: (face, u, v) => crystalPaint(face, u, v),
  });
  return [
    mk(cx - 1.6, cy - 1.6, cz - 1.6, 3.2, 3.2, 3.2),
    mk(cx - 0.5, cy + 1.4, cz - 0.5, 1.2, 1.8, 1.2),
    mk(cx + 1.3, cy - 0.7, cz - 0.4, 1.1, 2.1, 1.1),
    mk(cx - 2.1, cy - 0.9, cz + 0.3, 1.0, 1.8, 1.0),
  ];
}

function guardianBeamCubes(start: Vec3, end: Vec3): Cube[] {
  const cubes: Cube[] = [];
  const steps = 16;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const p = lerp(start, end, t);
    const size = 0.95 + t * 0.4;
    cubes.push(
      cube({
        x: p.x - size / 2,
        y: p.y - size / 2,
        z: p.z - size / 2,
        w: size,
        h: size,
        d: size,
        u: 0,
        v: 0,
        paint: (face) => beamPaint(face),
      }),
    );
  }
  return cubes;
}

function crystalClusterCubes(center: Vec3): Cube[] {
  const mk = (dx: number, dy: number, dz: number, w: number, h: number, d: number): Cube =>
    cube({
      x: center.x + dx,
      y: center.y + dy,
      z: center.z + dz,
      w,
      h,
      d,
      u: 0,
      v: 0,
      paint: (face, u, v) => crystalPaint(face, u, v),
    });
  return [
    mk(-1.6, -1.6, -1.6, 3.2, 3.2, 3.2),
    mk(-0.5, -3.2, -0.5, 1.2, 1.8, 1.2),
    mk(1.3, -1.4, -0.4, 1.1, 2.1, 1.1),
    mk(-2.1, -0.9, 0.3, 1.0, 1.8, 1.0),
  ];
}

function foreheadCrystal(center: Vec3): Cube {
  return cube({
    x: center.x - 1.4,
    y: center.y - 1.4,
    z: center.z - 1.4,
    w: 2.8,
    h: 2.8,
    d: 2.8,
    u: 0,
    v: 0,
    paint: (face, u, v) => crystalPaint(face, u, v),
  });
}

function withGuardianBeam(model: Part, start: Vec3, end: Vec3, forehead: Vec3, held: Vec3): Part {
  return {
    ...model,
    children: [
      ...(model.children ?? []),
      {
        pivot: { x: 0, y: 0, z: 0 },
        rot: { x: 0, y: 0, z: 0 },
        cubes: [foreheadCrystal(forehead), ...guardianBeamCubes(start, end), ...crystalClusterCubes(held)],
      },
    ],
  };
}

function makeLanternKeeper(pal: Palette, _tex?: Texture): Box[] {
  return [
    { x: 1, y: 12, z: 1, w: 12, h: 12, d: 12, color: pal.body, paint: bodyPaint(pal) },
    {
      x: 4,
      y: 24,
      z: 4,
      w: 6,
      h: 3,
      d: 6,
      color: pal.gold,
      paint: (face, u, v) => (face === "up" ? pal.gold : skin(pal.gold, pal.body, pal.light, u, v, face.length)),
    },
    { x: -2, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 0) },
    { x: 13, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 2) },
    { x: 6, y: 14, z: -2, w: 2, h: 5, d: 3, color: pal.fin, paint: tailPaint(pal) },
    { x: 5, y: 13, z: -6, w: 4, h: 7, d: 4, color: pal.fin, paint: tailPaint(pal) },
  ];
}

function makePrismarineKeeper(pal: Palette, tex: Texture, capTex: Texture): Box[] {
  return [
    {
      x: 1,
      y: 12,
      z: 1,
      w: 12,
      h: 12,
      d: 12,
      color: pal.body,
      tex,
      paint: (face, u, v, fw, fh) => {
        const facePaint = paintFace(pal, face, u, v, fw, fh);
        if (facePaint) return facePaint;
        if (face === "south") return skin(pal.body, pal.dark, pal.light, u, v, 4);
        return null;
      },
    },
    { x: 4, y: 24, z: 4, w: 6, h: 2, d: 6, color: pal.dark, tex: capTex },
    { x: -2, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 0) },
    { x: 13, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 2) },
    { x: 6, y: 14, z: -2, w: 2, h: 5, d: 3, color: pal.fin, paint: tailPaint(pal) },
    { x: 5, y: 13, z: -6, w: 4, h: 7, d: 4, color: pal.fin, paint: tailPaint(pal) },
    {
      x: 5.6,
      y: 26,
      z: 5.6,
      w: 2.8,
      h: 2.8,
      d: 2.8,
      color: CRYSTAL,
      paint: (face, u, v) => crystalPaint(face, u, v),
    },
  ];
}

function makeNoMouthPrismarineKeeper(pal: Palette, tex: Texture, capTex: Texture): Box[] {
  return [
    {
      x: 1,
      y: 12,
      z: 1,
      w: 12,
      h: 12,
      d: 12,
      color: pal.body,
      tex,
      paint: (face, u, v, fw, fh) => {
        const facePaint = paintNoMouthFace(pal, face, u, v, fw, fh);
        if (facePaint) return facePaint;
        if (face === "south") return skin(pal.body, pal.dark, pal.light, u, v, 4);
        return null;
      },
    },
    { x: 4, y: 24, z: 4, w: 6, h: 2, d: 6, color: pal.dark, tex: capTex },
    { x: -2, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 0) },
    { x: 13, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 2) },
    { x: 6, y: 14, z: -2, w: 2, h: 5, d: 3, color: pal.fin, paint: tailPaint(pal) },
    { x: 5, y: 13, z: -6, w: 4, h: 7, d: 4, color: pal.fin, paint: tailPaint(pal) },
    {
      x: 5.6,
      y: 26,
      z: 5.6,
      w: 2.8,
      h: 2.8,
      d: 2.8,
      color: CRYSTAL,
      paint: (face, u, v) => crystalPaint(face, u, v),
    },
  ];
}

function makeHappyPrismarineKeeper(pal: Palette, tex: Texture, capTex: Texture): Box[] {
  return [
    {
      x: 1,
      y: 12,
      z: 1,
      w: 12,
      h: 12,
      d: 12,
      color: pal.body,
      tex,
      paint: (face, u, v, fw, fh) => {
        const facePaint = paintHappyFace(pal, face, u, v, fw, fh);
        if (facePaint) return facePaint;
        if (face === "south") return mix(sampleFallback(tex, u, v, pal.body), pal.light, 0.12);
        return null;
      },
    },
    { x: 4, y: 24, z: 4, w: 6, h: 2, d: 6, color: pal.light, tex: capTex },
    { x: -2, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 0) },
    { x: 13, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 2) },
    { x: 6, y: 14, z: -2, w: 2, h: 5, d: 3, color: pal.fin, paint: tailPaint(pal) },
    { x: 5, y: 13, z: -6, w: 4, h: 7, d: 4, color: pal.fin, paint: tailPaint(pal) },
    {
      x: 5.2,
      y: 26,
      z: 5.2,
      w: 3.6,
      h: 3.6,
      d: 3.6,
      color: CRYSTAL_LIGHT,
      paint: (face, u, v) => crystalPaint(face, u, v),
    },
  ];
}

function makeLanternPrismarineKeeper(pal: Palette, tex: Texture, lantern: Texture): Box[] {
  return [
    {
      x: 1,
      y: 12,
      z: 1,
      w: 12,
      h: 12,
      d: 12,
      color: pal.body,
      tex,
      paint: (face, u, v, fw, fh) => {
        const facePaint = paintHappyFace(pal, face, u, v, fw, fh);
        if (facePaint) return facePaint;
        if (face === "south") return mix(sampleFallback(tex, u, v, pal.body), pal.light, 0.16);
        return null;
      },
    },
    { x: 4, y: 24, z: 4, w: 6, h: 6, d: 6, color: pal.light, tex: lantern },
    { x: -2, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 0) },
    { x: 13, y: 15, z: 4, w: 3, h: 3, d: 7, color: pal.fin, paint: finPaint(pal, 2) },
    { x: 6, y: 14, z: -2, w: 2, h: 5, d: 3, color: pal.fin, paint: tailPaint(pal) },
    { x: 5, y: 13, z: -6, w: 4, h: 7, d: 4, color: pal.fin, paint: tailPaint(pal) },
  ];
}

function sampleFallback(tex: Texture, u: number, v: number, fallback: RGB): RGB {
  return sampleRgb(tex, u, v) ?? fallback;
}

function makeChest(): Box[] {
  const wood: RGB = [162, 114, 58];
  const dark: RGB = [108, 72, 34];
  const lid: RGB = [184, 132, 70];
  const band: RGB = [92, 60, 28];
  const latch: RGB = [198, 198, 190];
  return [
    {
      x: 2,
      y: 3,
      z: 3,
      w: 12,
      h: 8,
      d: 10,
      color: wood,
      paint: (face, u, v, _fw, fh) => {
        if (v === 0 || v === fh - 1) return band;
        if (face === "south" && u >= 5 && u <= 6 && v >= 2 && v <= 4) return latch;
        return skin(wood, dark, lid, u, v, face.length);
      },
    },
    {
      x: 2,
      y: 11,
      z: 3,
      w: 12,
      h: 4,
      d: 10,
      color: lid,
      paint: (face, u, v) => (face === "up" ? lid : skin(lid, dark, wood, u, v, face.length)),
    },
    { x: 7, y: 9, z: 12.4, w: 2, h: 4, d: 1, color: latch },
  ];
}

function texturedCube(tex: Texture, size = 12): Box[] {
  return [{ x: 0, y: 0, z: 0, w: size, h: size, d: size, color: [120, 180, 170], tex }];
}

function drawVanillaBeam(
  data: Buffer,
  toScreen: (p: Vec3) => { x: number; y: number; z: number },
  start: Vec3,
  end: Vec3,
  tex: Texture,
) {
  const a = toScreen(start);
  const b = toScreen(end);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  const steps = Math.max(1, Math.round(len * 1.4));
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const cx = a.x + dx * t;
    const cy = a.y + dy * t;
    const flicker = sample(tex, 5 + ((t * 32) % 8), (t * 32) % tex.height);
    const pulse = flicker ? flicker[0] / 255 : 0.72;
    for (let s = -2; s <= 2; s += 1) {
      const dist = Math.abs(s);
      let color: RGB;
      if (dist === 0) color = mix(VANILLA_BEAM_CORE, [255, 236, 255], pulse * 0.35);
      else if (dist === 1) color = mix(VANILLA_BEAM, VANILLA_BEAM_CORE, 0.28 + pulse * 0.25);
      else color = mix([92, 18, 128], VANILLA_BEAM, 0.55 + pulse * 0.2);
      putPixel(data, Math.round(cx + nx * s), Math.round(cy + ny * s), color);
    }
  }
}

function blitSprite(data: Buffer, sprite: Texture, cx: number, cy: number, scale: number) {
  const w = sprite.width * scale;
  const h = sprite.height * scale;
  const left = Math.round(cx - w / 2);
  const top = Math.round(cy - h / 2);
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const sampled = sample(sprite, Math.floor(x / scale), Math.floor(y / scale));
      if (!sampled) continue;
      putPixel(data, left + x, top + y, [sampled[0], sampled[1], sampled[2]]);
    }
  }
}

async function blitOn(data: Buffer, path: string, cx: number, cy: number, scale: number) {
  const sprite = await loadTex(path);
  blitSprite(data, sprite, cx, cy, scale);
}

function drawArrow(data: Buffer, x: number, y: number) {
  for (let i = 0; i < 28; i += 1) {
    putPixel(data, x + i, y, INK);
    putPixel(data, x + i, y + 1, INK);
    putPixel(data, x + i, y + 2, INK);
  }
  for (const [dx, dy] of [
    [22, -4],
    [23, -3],
    [24, -2],
    [25, -1],
    [26, 0],
    [27, 1],
    [26, 2],
    [25, 3],
    [24, 4],
    [23, 5],
    [22, 6],
  ] as const) {
    putPixel(data, x + dx, y + dy, INK);
    putPixel(data, x + dx, y + dy + 1, INK);
  }
}

function drawPlus(data: Buffer, x: number, y: number) {
  for (let i = -6; i <= 6; i += 1) {
    putPixel(data, x + i, y, INK);
    putPixel(data, x + i, y + 1, INK);
    putPixel(data, x + i, y + 2, INK);
    putPixel(data, x, y + i, INK);
    putPixel(data, x + 1, y + i, INK);
    putPixel(data, x + 2, y + i, INK);
  }
}

async function saveCraft(
  name: string,
  left: Array<{ path: string; x: number; y: number; scale: number }>,
  right: Array<{ path: string; x: number; y: number; scale: number }>,
) {
  const data = Buffer.alloc(SIZE * SIZE * 4);
  for (const sprite of left) await blitOn(data, sprite.path, sprite.x, sprite.y, sprite.scale);
  if (left.length > 1) drawPlus(data, 90, 156);
  drawArrow(data, 176, 156);
  for (const sprite of right) await blitOn(data, sprite.path, sprite.x, sprite.y, sprite.scale);
  await saveRaw(data, name);
}

async function saveScene(
  data: Buffer,
  name: string,
  sprites: Array<{ path: string; x: number; y: number; scale: number }>,
) {
  for (const sprite of sprites) await blitOn(data, sprite.path, sprite.x, sprite.y, sprite.scale);
  await saveRaw(data, name);
}

async function pasteModel(dest: Buffer, src: Buffer, cx: number, cy: number, size: number) {
  const png = await sharp(src, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .trim({ threshold: 8 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: "nearest" })
    .png()
    .toBuffer();
  const meta = await sharp(png).metadata();
  const w = meta.width ?? size;
  const h = meta.height ?? size;
  const left = Math.round(cx - w / 2);
  const top = Math.round(cy - h / 2);
  const { data } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const i = (y * w + x) * 4;
      if (data[i + 3] < 8) continue;
      putPixel(dest, left + x, top + y, [data[i], data[i + 1], data[i + 2]]);
    }
  }
}

const guardianTex = await loadTex(`${texDir}/guardian.png`);
const lanternTex = await loadFrame(`${texDir}/sea_lantern_0.png`);
const prismTex = await loadFrame(`${texDir}/prismarine.png`);
const darkPrismTex = await loadFrame(`${texDir}/dark_prismarine.png`);
const crystalTex = await loadTex(`${texDir}/prismarine_crystals.png`);
const beamTex = await loadTex(`${texDir}/guardian_beam.png`);

const vanilla = cloneTex(guardianTex);
const softTex = cloneTex(guardianTex);
paintFriendlyTexture(softTex);

const guardianForehead: Vec3 = { x: 0, y: 5.0, z: -6.8 };
const guardianBeamStart: Vec3 = { x: 0, y: 4.6, z: -8.8 };
const guardianBeamEnd: Vec3 = { x: 0, y: 4.8, z: -20.8 };
const guardianCrystal: Vec3 = { x: 0, y: 5.0, z: -24.0 };

{
  const model = makeGuardian({ tex: vanilla, spikes: "full", eye: true });
  await saveRaw(renderGuardian(model).data, "guardian-rebuild");
}
{
  const start: Vec3 = { x: 0, y: 16, z: -9.2 };
  const end: Vec3 = { x: 0, y: 16, z: -30 };
  const rendered = renderGuardian(makeGuardian({ tex: vanilla, spikes: "full", eye: true }), [], [start, end]);
  drawVanillaBeam(rendered.data, rendered.toScreen, start, end, beamTex);
  await saveRaw(rendered.data, "guardian-beam");
}
{
  const model = makeGuardian({ tex: softTex, spikes: "nubs" });
  await saveRaw(renderGuardian(model).data, "guardian-nubs");
}
{
  const model = makeGuardian({ tex: softTex, spikes: "none" });
  await saveRaw(renderGuardian(model).data, "guardian-soft");
}
{
  const model = withGuardianBeam(
    makeGuardian({ tex: softTex, spikes: "nubs" }),
    guardianBeamStart,
    guardianBeamEnd,
    guardianForehead,
    guardianCrystal,
  );
  const rendered = renderGuardian(
    model,
    [
      { x: 1.6, y: 3.8, z: -13.4 },
      { x: -1.8, y: 5.6, z: -17.2 },
      { x: 1.4, y: 6.2, z: -24.6 },
    ],
    [guardianCrystal],
  );
  await saveRaw(rendered.data, "guardian-nubs-beam");
}

await saveRaw(
  renderBoxes(makeLanternKeeper(lanternPal, lanternTex), [
    { x: -3, y: 26, z: 14 },
    { x: 16, y: 16, z: 12 },
    { x: 7, y: 8, z: -6 },
    { x: 3, y: 28, z: 7 },
  ]).data,
  "lantern-fish",
);

{
  const boxes = makeLanternKeeper(lanternPal, lanternTex);
  boxes.push({
    x: 5.6,
    y: 27.2,
    z: 5.6,
    w: 2.8,
    h: 2.8,
    d: 2.8,
    color: CRYSTAL,
    paint: (face, u, v) => crystalPaint(face, u, v),
  });
  const crystalAt = { x: 7, y: 22.4, z: 22.6 };
  addBoxBeam(boxes, { x: 7, y: 29.2, z: 7 }, { x: 7, y: 22.8, z: 19.4 });
  boxes.push(...crystalClusterBoxes(crystalAt.x, crystalAt.y, crystalAt.z));
  const rendered = renderBoxes(
    boxes,
    [
      { x: -3, y: 28, z: 14 },
      { x: 16, y: 16, z: 12 },
      { x: 8.4, y: 26.4, z: 14.8 },
      { x: 5.4, y: 21.2, z: 21.2 },
    ],
    [crystalAt],
  );
  await saveRaw(rendered.data, "lantern-fish-beam");
}

await saveRaw(
  renderBoxes(makePrismarineKeeper(prismPal, prismTex, darkPrismTex), [
    { x: -3, y: 28, z: 14 },
    { x: 16, y: 16, z: 12 },
  ]).data,
  "prismarine-keeper",
);

{
  const boxes = makePrismarineKeeper(prismPal, prismTex, darkPrismTex);
  const start: Vec3 = { x: 7, y: 19.1, z: 13.2 };
  const end: Vec3 = { x: 7, y: 19.1, z: 32.2 };
  const rendered = renderBoxes(
    boxes,
    [
      { x: -3, y: 28, z: 14 },
      { x: 16, y: 16, z: 12 },
    ],
    [start, end],
  );
  drawVanillaBeam(rendered.data, rendered.toScreen, start, end, beamTex);
  await saveRaw(rendered.data, "prismarine-keeper-beam");
}

await saveRaw(
  renderBoxes(makeNoMouthPrismarineKeeper(prismPal, prismTex, darkPrismTex), [
    { x: -3, y: 28, z: 14 },
    { x: 16, y: 16, z: 12 },
  ]).data,
  "prismarine-keeper-nomouth",
);

await saveRaw(
  renderBoxes(makeHappyPrismarineKeeper(prismPal, prismTex, prismTex), [
    { x: -3, y: 28, z: 14 },
    { x: 16, y: 16, z: 12 },
    { x: 7, y: 30, z: 7 },
  ]).data,
  "prismarine-keeper-happy",
);

await saveRaw(
  renderBoxes(makeLanternPrismarineKeeper(prismPal, prismTex, lanternTex), [
    { x: -3, y: 28, z: 14 },
    { x: 16, y: 16, z: 12 },
    { x: 7, y: 31, z: 7 },
    { x: 4, y: 28, z: 10 },
  ]).data,
  "prismarine-keeper-lantern",
);

await saveRaw(
  renderBoxes(texturedCube(lanternTex), [
    { x: -2, y: 14, z: 14 },
    { x: 14, y: 4, z: 12 },
  ]).data,
  "drop-sea-lantern",
);
await saveRaw(renderBoxes(texturedCube(prismTex)).data, "drop-prismarine");

{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  const cube = renderBoxes(texturedCube(prismTex, 12)).data;
  await pasteModel(data, cube, 86, 168, 148);
  await blitOn(data, `${texDir}/iron_pickaxe.png`, 48, 78, 4);
  drawArrow(data, 168, 156);
  await blitOn(data, `${texDir}/prismarine_shard.png`, 248, 132, 5);
  await blitOn(data, `${texDir}/prismarine_shard.png`, 248, 188, 5);
  await saveRaw(data, "recover-mine");
}
{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  const cube = renderBoxes(texturedCube(lanternTex, 12), [
    { x: -2, y: 14, z: 14 },
    { x: 14, y: 4, z: 12 },
  ]).data;
  await pasteModel(data, cube, 86, 168, 148);
  drawArrow(data, 168, 156);
  await blitOn(data, `${texDir}/prismarine_crystals.png`, 248, 132, 5);
  await blitOn(data, `${texDir}/prismarine_crystals.png`, 248, 188, 5);
  await saveRaw(data, "recover-lantern");
}
await saveCraft(
  "recover-glow",
  [
    { path: `${texDir}/glow_ink_sac.png`, x: 40, y: 156, scale: 5 },
    { path: `${texDir}/prismarine_shard.png`, x: 136, y: 156, scale: 5 },
  ],
  [{ path: `${texDir}/prismarine_crystals.png`, x: 256, y: 156, scale: 6 }],
);
{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  for (const [x, y] of [
    [40, 132],
    [40, 188],
    [136, 132],
    [136, 188],
  ] as const) {
    await blitOn(data, `${texDir}/prismarine_shard.png`, x, y, 4);
  }
  drawArrow(data, 176, 156);
  const cube = renderBoxes(texturedCube(prismTex, 12)).data;
  await pasteModel(data, cube, 262, 160, 108);
  await saveRaw(data, "recover-prismarine");
}
{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  await blitOn(data, `${texDir}/prismarine_shard.png`, 44, 156, 4);
  drawPlus(data, 90, 156);
  await blitOn(data, `${texDir}/prismarine_crystals.png`, 132, 156, 4);
  drawArrow(data, 176, 156);
  const lantern = renderBoxes(texturedCube(lanternTex, 12), [
    { x: -2, y: 14, z: 14 },
    { x: 14, y: 4, z: 12 },
  ]).data;
  await pasteModel(data, lantern, 262, 160, 108);
  await saveRaw(data, "recover-lantern-craft");
}
{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  await blitOn(data, `${texDir}/sea_pickle.png`, 44, 156, 4);
  drawPlus(data, 90, 156);
  await blitOn(data, `${texDir}/prismarine_shard.png`, 132, 156, 4);
  drawArrow(data, 176, 156);
  const lantern = renderBoxes(texturedCube(lanternTex, 12), [
    { x: -2, y: 14, z: 14 },
    { x: 14, y: 4, z: 12 },
  ]).data;
  await pasteModel(data, lantern, 262, 160, 108);
  await saveRaw(data, "recover-pickle");
}
{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  drawArrow(data, 148, 156);
  await saveScene(data, "recover-fish", [
    { path: `${texDir}/fishing_rod.png`, x: 78, y: 156, scale: 8 },
    { path: `${texDir}/prismarine_shard.png`, x: 214, y: 124, scale: 6 },
    { path: `${texDir}/prismarine_crystals.png`, x: 262, y: 188, scale: 6 },
  ]);
}
{
  const data = Buffer.alloc(SIZE * SIZE * 4);
  const chest = renderBoxes(makeChest()).data;
  await pasteModel(data, chest, 86, 168, 148);
  drawArrow(data, 168, 156);
  await blitOn(data, `${texDir}/prismarine_shard.png`, 248, 132, 5);
  await blitOn(data, `${texDir}/prismarine_crystals.png`, 248, 188, 5);
  await saveRaw(data, "recover-chest");
}

await sharp(softTex.data, { raw: { width: softTex.width, height: softTex.height, channels: 4 } })
  .resize(512, 512, { kernel: "nearest" })
  .png()
  .toFile("/tmp/guardian-soft-tex.png");

console.log("wrote guardian model mockups");
