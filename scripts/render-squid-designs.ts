import { mkdirSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const outDir = `${root}/docs/mobs/squid-mockups`;
mkdirSync(outDir, { recursive: true });

type RGB = [number, number, number];
type Face = "south" | "north" | "east" | "west" | "up" | "down";
type Vec3 = { x: number; y: number; z: number };

type Box = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  color: RGB;
  paint?: (face: Face, u: number, v: number, fw: number, fh: number) => RGB | null;
};

const SIZE = 320;
const YAW = Math.PI / 4;
const PITCH = Math.PI / 6.4;

function clamp(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function shade(color: RGB, amount: number): RGB {
  return [clamp(color[0] * amount), clamp(color[1] * amount), clamp(color[2] * amount)];
}

function hash(x: number, y: number, z: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function project(p: Vec3) {
  const x1 = p.x * Math.cos(YAW) - p.z * Math.sin(YAW);
  const z1 = p.x * Math.sin(YAW) + p.z * Math.cos(YAW);
  const y2 = p.y * Math.cos(PITCH) - z1 * Math.sin(PITCH);
  const z2 = p.y * Math.sin(PITCH) + z1 * Math.cos(PITCH);
  return { x: x1, y: -y2, z: z2 };
}

function faceShade(face: Face) {
  if (face === "up") return 1.12;
  if (face === "south") return 0.96;
  if (face === "east") return 0.76;
  if (face === "west") return 0.7;
  if (face === "north") return 0.72;
  return 0.55;
}

function faceCorners(box: Box, face: Face): [Vec3, Vec3, Vec3, Vec3] {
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

function faceSize(box: Box, face: Face) {
  if (face === "south" || face === "north") return { fw: box.w, fh: box.h };
  if (face === "east" || face === "west") return { fw: box.d, fh: box.h };
  return { fw: box.w, fh: box.d };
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

function skin(base: RGB, dark: RGB, light: RGB, x: number, y: number, z: number): RGB {
  const n = hash(x, y, z);
  if (n > 0.88) return light;
  if (n < 0.12) return dark;
  return base;
}

type Palette = {
  body: RGB;
  dark: RGB;
  light: RGB;
  tent: RGB;
  tip: RGB;
  band: RGB;
  fin: RGB;
  spot: RGB;
  eye: RGB;
  pupil: RGB;
  mouth: RGB;
};

function paintFace(pal: Palette, kind: "big" | "allay" | "happy") {
  return (face: Face, u: number, v: number, fw: number, fh: number): RGB | null => {
    if (face !== "south") return null;
    if (kind === "happy") {
      const eyeY = Math.max(2, Math.round(fh * 0.38));
      const left = Math.max(1, Math.round(fw * 0.2));
      const right = fw - left - 3;
      if (v === eyeY && ((u >= left && u <= left + 2) || (u >= right && u <= right + 2))) return pal.pupil;
      if (v === eyeY + 1 && (u === left + 1 || u === right + 1)) return pal.pupil;
      const mid = Math.floor(fw / 2);
      const mouthY = Math.min(fh - 2, eyeY + 3);
      if (v === mouthY && u >= mid - 2 && u <= mid + 1) return pal.mouth;
      if (v === mouthY + 1 && (u === mid - 2 || u === mid + 1)) return pal.mouth;
      return null;
    }
    const eyeW = kind === "allay" ? 2 : Math.max(3, Math.round(fw * 0.22));
    const eyeH = kind === "allay" ? Math.max(3, Math.round(fh * 0.34)) : Math.max(3, Math.round(fh * 0.3));
    const eyeY = Math.max(2, Math.round(fh * 0.28));
    const leftX = Math.max(1, Math.round(fw * 0.18));
    const rightX = fw - leftX - eyeW;
    const inLeft = u >= leftX && u < leftX + eyeW && v >= eyeY && v < eyeY + eyeH;
    const inRight = u >= rightX && u < rightX + eyeW && v >= eyeY && v < eyeY + eyeH;
    if (inLeft || inRight) {
      const ex = inLeft ? leftX : rightX;
      const pu = u - ex;
      const pv = v - eyeY;
      if (kind === "allay") {
        if (pv >= 1 && pv <= eyeH - 2) return pal.pupil;
        return pal.eye;
      }
      if (pu >= 1 && pu < eyeW - 1 && pv >= 1 && pv < eyeH - 1) return pal.pupil;
      if (pu === eyeW - 1 && pv === 1) return [250, 250, 250];
      return pal.eye;
    }
    const mid = Math.floor(fw / 2);
    const mouthY = Math.min(fh - 2, eyeY + eyeH + 1);
    if (v === mouthY && u >= mid - 2 && u <= mid + 1) return pal.mouth;
    if (v === mouthY + 1 && (u === mid - 2 || u === mid + 1)) return pal.mouth;
    return null;
  };
}

function bodyPaint(pal: Palette, faceKind: "big" | "allay" | "happy", spots = false) {
  const face = paintFace(pal, faceKind);
  return (f: Face, u: number, v: number, fw: number, fh: number): RGB | null => {
    const painted = face(f, u, v, fw, fh);
    if (painted) return painted;
    if (spots && (u * 3 + v * 5 + f.length) % 8 === 0) return pal.spot;
    if (f === "up") return skin(pal.light, pal.body, pal.light, u, 2, v);
    if (f === "east") return skin(pal.body, pal.dark, pal.light, 9, v, u);
    if (f === "south") return skin(pal.body, pal.dark, pal.light, u, v, 4);
    return skin(pal.body, pal.dark, pal.light, u, v, f.length);
  };
}

function tentPaint(pal: Palette) {
  return (face: Face, _u: number, v: number, _fw: number, fh: number): RGB | null => {
    if (face === "up" || face === "down") return v >= fh - 1 ? pal.tip : pal.tent;
    if (v >= fh - 2) return pal.tip;
    if (v === Math.floor(fh * 0.5)) return pal.band;
    return pal.tent;
  };
}

function addRimTentacles(
  boxes: Box[],
  body: Box,
  tw: number,
  upper: number,
  lower: number,
  pal: Palette,
  splay: number,
) {
  const spots: Array<[number, number]> = [
    [body.x + 1, body.z + 1],
    [body.x + Math.floor(body.w / 2) - Math.floor(tw / 2), body.z],
    [body.x + body.w - tw - 1, body.z + 1],
    [body.x, body.z + Math.floor(body.d / 2) - Math.floor(tw / 2)],
    [body.x + body.w - tw, body.z + Math.floor(body.d / 2) - Math.floor(tw / 2)],
    [body.x + 1, body.z + body.d - tw - 1],
    [body.x + Math.floor(body.w / 2) - Math.floor(tw / 2), body.z + body.d - tw],
    [body.x + body.w - tw - 1, body.z + body.d - tw - 1],
  ];
  const cx = body.x + body.w / 2;
  const cz = body.z + body.d / 2;
  for (const [tx, tz] of spots) {
    const ox = tx + tw / 2 < cx ? -splay : tx + tw / 2 > cx ? splay : 0;
    const oz = tz + tw / 2 < cz ? -splay : tz + tw / 2 > cz ? splay : 0;
    boxes.push({
      x: tx,
      y: body.y - upper,
      z: tz,
      w: tw,
      h: upper,
      d: tw,
      color: pal.tent,
      paint: tentPaint(pal),
    });
    if (lower > 0) {
      boxes.push({
        x: tx + ox,
        y: body.y - upper - lower,
        z: tz + oz,
        w: tw,
        h: lower,
        d: tw,
        color: pal.tent,
        paint: tentPaint(pal),
      });
    }
  }
}

function render(boxes: Box[], sparkles: Vec3[] = []) {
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

  const data = Buffer.alloc(SIZE * SIZE * 4);
  const depth = new Float32Array(SIZE * SIZE);
  depth.fill(-Infinity);
  const faces: Face[] = ["south", "north", "east", "west", "up", "down"];
  const jobs: Array<{ z: number; draw: () => void }> = [];

  for (const box of boxes) {
    for (const face of faces) {
      const { fw, fh } = faceSize(box, face);
      const [c0, c1, c2, c3] = faceCorners(box, face);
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
          const painted = box.paint?.(face, u, v, fw, fh) ?? box.color;
          const color = shade(painted, faceShade(face));
          const z = (p00.z + p10.z + p11.z + p01.z) / 4;
          jobs.push({ z, draw: () => fillQuad(data, depth, [p00, p10, p11, p01], color) });
        }
      }
    }
  }

  jobs.sort((a, b) => a.z - b.z);
  for (const job of jobs) job.draw();

  for (const spark of sparkles) {
    const p = toScreen(spark);
    const cx = Math.round(p.x);
    const cy = Math.round(p.y);
    const plus: Array<[number, number]> = [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [2, 0],
      [-2, 0],
      [0, 2],
      [0, -2],
    ];
    for (const [dx, dy] of plus) {
      const x = cx + dx;
      const y = cy + dy;
      if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) continue;
      const o = (y * SIZE + x) * 4;
      data[o] = 176;
      data[o + 1] = 236;
      data[o + 2] = 196;
      data[o + 3] = 255;
    }
  }

  return data;
}

async function save(data: Buffer, name: string) {
  await sharp(data, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .png()
    .toFile(`${outDir}/${name}.png`);
}

function makeReef(pal: Palette) {
  const body: Box = {
    x: 0,
    y: 14,
    z: 0,
    w: 14,
    h: 10,
    d: 14,
    color: pal.body,
    paint: bodyPaint(pal, "big"),
  };
  const boxes = [body];
  addRimTentacles(boxes, body, 2, 6, 5, pal, 1);
  return boxes;
}

function makeBaby(pal: Palette) {
  const body: Box = {
    x: 0,
    y: 9,
    z: 0,
    w: 12,
    h: 10,
    d: 12,
    color: pal.body,
    paint: bodyPaint(pal, "big"),
  };
  const boxes = [body];
  addRimTentacles(boxes, body, 2, 4, 3, pal, 1);
  return boxes;
}

function makeDumbo(pal: Palette) {
  const body: Box = {
    x: 3,
    y: 13,
    z: 1,
    w: 12,
    h: 11,
    d: 12,
    color: pal.body,
    paint: bodyPaint(pal, "allay"),
  };
  const boxes: Box[] = [
    body,
    {
      x: -1,
      y: 18,
      z: 3,
      w: 4,
      h: 4,
      d: 8,
      color: pal.fin,
      paint: (f, u, v) => skin(pal.fin, pal.dark, pal.light, u, v, f.length),
    },
    {
      x: 15,
      y: 18,
      z: 3,
      w: 4,
      h: 4,
      d: 8,
      color: pal.fin,
      paint: (f, u, v) => skin(pal.fin, pal.dark, pal.light, u, v, f.length + 3),
    },
  ];
  addRimTentacles(boxes, body, 2, 6, 4, pal, 1);
  return boxes;
}

function makeCuttle(pal: Palette) {
  const body: Box = {
    x: 0,
    y: 10,
    z: 2,
    w: 16,
    h: 8,
    d: 11,
    color: pal.body,
    paint: bodyPaint(pal, "big", true),
  };
  const boxes: Box[] = [
    body,
    {
      x: -3,
      y: 12,
      z: 4,
      w: 3,
      h: 3,
      d: 8,
      color: pal.fin,
      paint: (f, u, v) => skin(pal.fin, pal.dark, pal.light, u, v, f.length),
    },
    {
      x: 16,
      y: 12,
      z: 4,
      w: 3,
      h: 3,
      d: 8,
      color: pal.fin,
      paint: (f, u, v) => skin(pal.fin, pal.dark, pal.light, u, v, f.length + 2),
    },
  ];
  addRimTentacles(boxes, body, 2, 5, 3, pal, 1);
  return boxes;
}

function makeLantern(pal: Palette) {
  const body: Box = {
    x: 1,
    y: 12,
    z: 1,
    w: 12,
    h: 12,
    d: 12,
    color: pal.body,
    paint: bodyPaint(pal, "happy"),
  };
  const boxes: Box[] = [
    body,
    {
      x: 4,
      y: 24,
      z: 4,
      w: 6,
      h: 3,
      d: 6,
      color: pal.light,
      paint: (f, u, v) => (f === "up" ? pal.tip : skin(pal.light, pal.body, pal.tip, u, v, f.length)),
    },
  ];
  addRimTentacles(boxes, body, 2, 5, 4, pal, 1);
  return boxes;
}

const reef: Palette = {
  body: [52, 126, 176],
  dark: [32, 86, 128],
  light: [92, 164, 204],
  tent: [42, 110, 158],
  tip: [128, 190, 216],
  band: [34, 94, 138],
  fin: [70, 142, 188],
  spot: [120, 186, 214],
  eye: [240, 244, 246],
  pupil: [18, 24, 32],
  mouth: [22, 38, 52],
};

const baby: Palette = {
  body: [78, 174, 190],
  dark: [46, 128, 146],
  light: [132, 208, 216],
  tent: [62, 154, 172],
  tip: [176, 224, 226],
  band: [50, 136, 154],
  fin: [96, 186, 198],
  spot: [168, 220, 224],
  eye: [246, 250, 250],
  pupil: [18, 34, 40],
  mouth: [26, 50, 56],
};

const dumbo: Palette = {
  body: [104, 118, 186],
  dark: [70, 82, 142],
  light: [146, 158, 214],
  tent: [90, 104, 170],
  tip: [176, 184, 224],
  band: [76, 88, 150],
  fin: [128, 142, 204],
  spot: [168, 176, 220],
  eye: [244, 244, 250],
  pupil: [28, 28, 48],
  mouth: [36, 36, 62],
};

const cuttle: Palette = {
  body: [58, 154, 146],
  dark: [34, 112, 108],
  light: [102, 188, 174],
  tent: [48, 136, 130],
  tip: [220, 172, 92],
  band: [40, 118, 114],
  fin: [78, 168, 158],
  spot: [220, 160, 78],
  eye: [246, 248, 238],
  pupil: [22, 34, 30],
  mouth: [28, 48, 42],
};

const lantern: Palette = {
  body: [64, 156, 168],
  dark: [36, 112, 124],
  light: [120, 196, 198],
  tent: [52, 140, 152],
  tip: [232, 196, 92],
  band: [42, 122, 134],
  fin: [86, 170, 176],
  spot: [232, 196, 92],
  eye: [244, 246, 240],
  pupil: [24, 36, 40],
  mouth: [28, 48, 52],
};

const glowReef: Palette = {
  body: [38, 158, 152],
  dark: [20, 110, 110],
  light: [96, 208, 188],
  tent: [30, 142, 138],
  tip: [172, 234, 198],
  band: [24, 122, 120],
  fin: [58, 176, 168],
  spot: [140, 220, 190],
  eye: [188, 236, 198],
  pupil: [14, 46, 40],
  mouth: [12, 62, 58],
};

const glowBaby: Palette = {
  body: [50, 178, 170],
  dark: [26, 126, 124],
  light: [124, 222, 202],
  tent: [40, 160, 154],
  tip: [190, 240, 208],
  band: [32, 140, 136],
  fin: [72, 190, 180],
  spot: [160, 228, 200],
  eye: [198, 240, 206],
  pupil: [14, 46, 40],
  mouth: [12, 62, 58],
};

const glowDumbo: Palette = {
  body: [44, 166, 160],
  dark: [22, 116, 116],
  light: [112, 212, 192],
  tent: [36, 148, 144],
  tip: [180, 236, 202],
  band: [28, 128, 126],
  fin: [82, 190, 178],
  spot: [150, 222, 196],
  eye: [192, 236, 200],
  pupil: [14, 46, 40],
  mouth: [12, 62, 58],
};

const glowCuttle: Palette = {
  body: [36, 152, 148],
  dark: [18, 106, 108],
  light: [92, 200, 182],
  tent: [28, 134, 132],
  tip: [198, 230, 142],
  band: [22, 116, 116],
  fin: [58, 172, 162],
  spot: [176, 222, 122],
  eye: [190, 236, 198],
  pupil: [14, 46, 40],
  mouth: [12, 62, 58],
};

const glowLantern: Palette = {
  body: [32, 168, 156],
  dark: [16, 112, 108],
  light: [110, 220, 190],
  tent: [26, 148, 140],
  tip: [220, 236, 140],
  band: [20, 126, 122],
  fin: [54, 184, 170],
  spot: [220, 236, 140],
  eye: [196, 240, 204],
  pupil: [14, 46, 40],
  mouth: [12, 62, 58],
};

await save(render(makeReef(reef)), "squid-reef");
await save(render(makeBaby(baby)), "squid-baby");
await save(render(makeDumbo(dumbo)), "squid-dumbo");
await save(render(makeCuttle(cuttle)), "squid-cuttle");
await save(render(makeLantern(lantern)), "squid-lantern");

await save(
  render(makeReef(glowReef), [
    { x: -3, y: 18, z: 16 },
    { x: 17, y: 10, z: 12 },
    { x: 5, y: 4, z: 16 },
  ]),
  "glow-squid-reef",
);
await save(
  render(makeBaby(glowBaby), [
    { x: -2, y: 14, z: 13 },
    { x: 14, y: 7, z: 11 },
  ]),
  "glow-squid-baby",
);
await save(
  render(makeDumbo(glowDumbo), [
    { x: -4, y: 20, z: 15 },
    { x: 20, y: 12, z: 13 },
    { x: 7, y: 4, z: 16 },
  ]),
  "glow-squid-dumbo",
);
await save(
  render(makeCuttle(glowCuttle), [
    { x: -4, y: 14, z: 15 },
    { x: 20, y: 9, z: 11 },
  ]),
  "glow-squid-cuttle",
);
await save(
  render(makeLantern(glowLantern), [
    { x: -3, y: 20, z: 15 },
    { x: 16, y: 12, z: 13 },
    { x: 6, y: 5, z: 16 },
  ]),
  "glow-squid-lantern",
);

console.log("wrote voxel squid designs");
