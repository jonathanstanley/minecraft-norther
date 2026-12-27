import { mkdirSync, writeFileSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const vanillaModels =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-25-0342a42/.local/horizon-client/26.4.1/entity-models.json";

type RGB = [number, number, number];
type Vertex = [number, number, number, number, number];
type Polygon = Vertex[];
type Part = {
  pose: number[];
  polygons: Polygon[];
  normals: number[][];
  children: Record<string, Part>;
};

function boxPart(
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  uv: { u: number; v: number; w: number; h: number; d: number },
  pose: number[],
): Part {
  const { u, v, w, h, d } = uv;
  const faces: { verts: [number, number, number][]; normal: number[]; uv: [number, number][] }[] = [
    {
      verts: [
        [x1, y0, z1],
        [x0, y0, z1],
        [x0, y0, z0],
        [x1, y0, z0],
      ],
      normal: [0, -1, 0],
      uv: [
        [u + d, v],
        [u + d + w, v],
        [u + d + w, v + d],
        [u + d, v + d],
      ],
    },
    {
      verts: [
        [x1, y1, z0],
        [x0, y1, z0],
        [x0, y1, z1],
        [x1, y1, z1],
      ],
      normal: [0, 1, 0],
      uv: [
        [u + d + w, v],
        [u + d + w + w, v],
        [u + d + w + w, v + d],
        [u + d + w, v + d],
      ],
    },
    {
      verts: [
        [x0, y0, z0],
        [x0, y0, z1],
        [x0, y1, z1],
        [x0, y1, z0],
      ],
      normal: [-1, 0, 0],
      uv: [
        [u, v + d],
        [u + d, v + d],
        [u + d, v + d + h],
        [u, v + d + h],
      ],
    },
    {
      verts: [
        [x1, y0, z0],
        [x0, y0, z0],
        [x0, y1, z0],
        [x1, y1, z0],
      ],
      normal: [0, 0, -1],
      uv: [
        [u + d, v + d],
        [u + d + w, v + d],
        [u + d + w, v + d + h],
        [u + d, v + d + h],
      ],
    },
    {
      verts: [
        [x1, y0, z1],
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
      ],
      normal: [1, 0, 0],
      uv: [
        [u + d + w, v + d],
        [u + d + w + d, v + d],
        [u + d + w + d, v + d + h],
        [u + d + w, v + d + h],
      ],
    },
    {
      verts: [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
      normal: [0, 0, 1],
      uv: [
        [u + d + w + d, v + d],
        [u + d + w + d + w, v + d],
        [u + d + w + d + w, v + d + h],
        [u + d + w + d, v + d + h],
      ],
    },
  ];

  return {
    pose,
    polygons: faces.map((face) =>
      face.verts.map((vert, i) => [vert[0], vert[1], vert[2], face.uv[i][0] / 64, face.uv[i][1] / 64] as Vertex),
    ),
    normals: faces.map((face) => face.normal),
    children: {},
  };
}

function cuttlefishModel(baby: boolean): Part {
  const s = baby ? 0.55 : 1;
  const body = boxPart(-8 * s, -3.2 * s, -10 * s, 8 * s, 3.2 * s, 9 * s, { u: 0, v: 0, w: 16, h: 8, d: 12 }, [
    0,
    baby ? 12 : 8,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
  ]);
  body.children.fin_left = boxPart(-12 * s, -0.6 * s, -7 * s, -8 * s, 0.6 * s, 7 * s, { u: 32, v: 0, w: 8, h: 2, d: 10 }, [
    0, 0, 0, 0, 0, 0, 1, 1, 1,
  ]);
  body.children.fin_right = boxPart(8 * s, -0.6 * s, -7 * s, 12 * s, 0.6 * s, 7 * s, { u: 32, v: 14, w: 8, h: 2, d: 10 }, [
    0, 0, 0, 0, 0, 0, 1, 1, 1,
  ]);

  const armLen = 6 * s;
  const arms: Record<string, Part> = {};
  for (let i = 0; i < 8; i++) {
    const x = ((i % 4) - 1.5) * 1.6 * s;
    const y = (i < 4 ? -1.1 : 1.1) * s;
    arms[`tentacle${i}`] = boxPart(-0.7 * s, 0, -0.7 * s, 0.7 * s, armLen, 0.7 * s, { u: 48, v: 32, w: 2, h: 6, d: 2 }, [
      x,
      y,
      9 * s,
      0.35,
      0,
      0,
      1,
      1,
      1,
    ]);
  }

  return {
    pose: [0, 0, 0, 0, 0, 0, 1, 1, 1],
    polygons: [],
    normals: [],
    children: {
      body,
      ...arms,
    },
  };
}

async function paintTexture(path: string, glow: boolean) {
  const body: RGB = glow ? [28, 176, 168] : [36, 164, 156];
  const dark: RGB = glow ? [12, 108, 112] : [16, 88, 96];
  const light: RGB = glow ? [120, 228, 206] : [96, 210, 190];
  const spot: RGB = glow ? [226, 240, 130] : [236, 132, 42];
  const fin: RGB = glow ? [64, 196, 186] : [58, 184, 172];
  const eye: RGB = [18, 22, 24];
  const white: RGB = [236, 244, 242];
  const px = Buffer.alloc(64 * 64 * 4);

  const set = (x: number, y: number, color: RGB, a = 255) => {
    if (x < 0 || y < 0 || x > 63 || y > 63) return;
    const i = (y * 64 + x) * 4;
    px[i] = color[0];
    px[i + 1] = color[1];
    px[i + 2] = color[2];
    px[i + 3] = a;
  };

  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 64; x++) {
      const onBody = x < 40 && y < 32;
      const onFin = x >= 32 && y < 28;
      let color = onFin ? fin : onBody ? body : dark;
      if ((x * 3 + y * 5) % 11 === 0) color = spot;
      else if ((x + y) % 6 === 0) color = light;
      set(x, y, color);
    }
  }

  for (const [ex, ey] of [
    [6, 22],
    [14, 22],
  ] as const) {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) set(ex + x, ey + y, white);
    }
    set(ex + 1, ey + 1, eye);
    set(ex + 2, ey + 1, eye);
    set(ex + 1, ey + 2, eye);
    set(ex + 2, ey + 2, eye);
  }

  mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  await sharp(px, { raw: { width: 64, height: 64, channels: 4 } }).png().toFile(path);
}

const vanilla = JSON.parse(await Bun.file(vanillaModels).text()) as Record<string, Part>;
const next = {
  ...vanilla,
  "minecraft:squid#main": cuttlefishModel(false),
  "minecraft:squid_baby#main": cuttlefishModel(true),
  "minecraft:glow_squid#main": cuttlefishModel(false),
  "minecraft:glow_squid_baby#main": cuttlefishModel(true),
};

const resourceDir = `${root}/pack/norther-resource/assets/minecraft/textures/entity/squid`;
const modDir = `${root}/pack/norther-mod`;
mkdirSync(resourceDir, { recursive: true });

await paintTexture(`${resourceDir}/squid.png`, false);
await paintTexture(`${resourceDir}/squid_baby.png`, false);
await paintTexture(`${resourceDir}/glow_squid.png`, true);
await paintTexture(`${resourceDir}/glow_squid_baby.png`, true);

console.log(JSON.stringify({ models: 4, textures: 4, vanillaSquid: Boolean(vanilla["minecraft:squid#main"]) }, null, 2));
