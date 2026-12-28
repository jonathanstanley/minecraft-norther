import { existsSync, mkdirSync, writeFileSync } from "fs";
import sharp from "sharp";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
// Horizon loads custom entity geometry from OptiFine/EMF CEM `.jem` files under
// `assets/minecraft/optifine/cem/`. We also still emit the full 372-key
// `entity-models.json` so preview tools and offline checks stay consistent.
const horizonModelsPath =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-25-0342a42/.local/horizon-client/26.4.1/entity-models.json";
const previewModelsPath = `${root}/public/vanilla/entity-models.json`;
const FULL_MODEL_KEYS = 372;
const PREVIEW_MODEL_KEYS = 174;

type RGB = [number, number, number];
type Vertex = [number, number, number, number, number];
type Polygon = Vertex[];
type Part = {
  pose: number[];
  polygons: Polygon[];
  normals: number[][];
  children: Record<string, Part>;
};

type JemBox = {
  coordinates: [number, number, number, number, number, number];
  textureOffset: [number, number];
  sizeAdd?: number;
};

type JemSubmodel = {
  id: string;
  invertAxis?: string;
  translate?: [number, number, number];
  rotate?: [number, number, number];
  mirrorTexture?: string;
  boxes?: JemBox[];
  submodels?: JemSubmodel[];
};

type JemPart = {
  part: string;
  id: string;
  invertAxis: string;
  translate: [number, number, number];
  rotate?: [number, number, number];
  mirrorTexture?: string;
  boxes?: JemBox[];
  submodels?: JemSubmodel[];
  animations?: Array<Record<string, string>>;
};

type JemFile = {
  texture: string;
  textureSize: [number, number];
  models: JemPart[];
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function boxPart(
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  uv: { u: number; v: number; w: number; h: number; d: number },
  pose: number[],
  tex = 64,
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
      face.verts.map((vert, i) => [vert[0], vert[1], vert[2], face.uv[i][0] / tex, face.uv[i][1] / tex] as Vertex),
    ),
    normals: faces.map((face) => face.normal),
    children: {},
  };
}

const SQUID_UV = {
  body: { u: 0, v: 0, w: 16, h: 10, d: 12 },
  finLeft: { u: 0, v: 24, w: 4, h: 2, d: 3 },
  finRight: { u: 20, v: 24, w: 4, h: 2, d: 3 },
  finLeftTip: { u: 0, v: 36, w: 4, h: 1, d: 3 },
  finRightTip: { u: 20, v: 36, w: 4, h: 1, d: 3 },
  tentacle: (i: number) => ({ u: 56, v: i * 8, w: 2, h: 6, d: 2 }),
};

const FIN_SEGMENTS = [
  { z: -5.25, innerW: 2.1, outerW: 1.7, depth: 1.95, amp: 0.16, tipAmp: 0.16 },
  { z: -3.75, innerW: 2.8, outerW: 2.4, depth: 2.0, amp: 0.2, tipAmp: 0.2 },
  { z: -2.25, innerW: 3.3, outerW: 2.8, depth: 2.0, amp: 0.24, tipAmp: 0.24 },
  { z: -0.75, innerW: 3.5, outerW: 3.0, depth: 2.0, amp: 0.26, tipAmp: 0.25 },
  { z: 0.75, innerW: 3.5, outerW: 3.0, depth: 2.0, amp: 0.26, tipAmp: 0.25 },
  { z: 2.25, innerW: 3.3, outerW: 2.8, depth: 2.0, amp: 0.24, tipAmp: 0.24 },
  { z: 3.75, innerW: 2.8, outerW: 2.4, depth: 2.0, amp: 0.2, tipAmp: 0.2 },
  { z: 5.25, innerW: 2.1, outerW: 1.7, depth: 1.95, amp: 0.16, tipAmp: 0.16 },
] as const;

function cuttlefishModel(baby: boolean, vanilla: Part): Part {
  const s = baby ? 0.62 : 1;
  const bodyPose = clone(vanilla.children.body?.pose ?? [0, baby ? 13 : 8, 0, 0, 0, 0, 1, 1, 1]);
  const tentacleY = vanilla.children.tentacle0?.pose[1] ?? (baby ? 18.5 : 15);
  const bodyBottom = tentacleY - bodyPose[1] + 0.35;
  const halfHTop = 3.7 * s;
  const halfW = 14.4 * s;
  const halfD = 9.1 * s;
  const body = boxPart(-halfW, -halfHTop, -halfD, halfW, bodyBottom, halfD, SQUID_UV.body, bodyPose);

  // Build sleek, overlapping undulating lateral ribbon fins for static previews
  const finLeftRoot: Part = { pose: [0, 0, 0, 0, 0, 0, 1, 1, 1], polygons: [], normals: [], children: {} };
  const finRightRoot: Part = { pose: [0, 0, 0, 0, 0, 0, 1, 1, 1], polygons: [], normals: [], children: {} };
  const finScaleX = 1.65 * s;
  const finScaleZ = 1.52 * s;
  FIN_SEGMENTS.forEach((seg, i) => {
    const phase = i * 0.62;
    const rz = Math.sin(phase) * seg.amp;
    const tipRz = Math.sin(phase - 0.65) * seg.tipAmp;
    const innerW = seg.innerW * finScaleX;
    const outerW = seg.outerW * finScaleX;
    const d = (seg.depth * finScaleZ) / 2;
    const hIn = 1.15 * s;
    const hOut = 0.85 * s;
    const zPos = seg.z * finScaleZ;

    // Left (-X in entity-models.json)
    const lInner = boxPart(
      -innerW,
      -hIn,
      -d,
      0.5 * s,
      hIn,
      d,
      SQUID_UV.finLeft,
      [-halfW + 0.4 * s, 1.0 * s, zPos, 0, 0, rz, 1, 1, 1],
    );
    lInner.children[`tip_${i + 1}`] = boxPart(
      -outerW,
      -hOut,
      -d * 0.98,
      0.4 * s,
      hOut,
      d * 0.98,
      SQUID_UV.finLeftTip,
      [-innerW + 0.25 * s, 0, 0, 0, 0, tipRz, 1, 1, 1],
    );
    finLeftRoot.children[`seg_${i + 1}`] = lInner;

    // Right (+X in entity-models.json)
    const rInner = boxPart(
      -0.5 * s,
      -hIn,
      -d,
      innerW,
      hIn,
      d,
      SQUID_UV.finRight,
      [halfW - 0.4 * s, 1.0 * s, zPos, 0, 0, -rz, 1, 1, 1],
    );
    rInner.children[`tip_${i + 1}`] = boxPart(
      -0.4 * s,
      -hOut,
      -d * 0.98,
      outerW,
      hOut,
      d * 0.98,
      SQUID_UV.finRightTip,
      [innerW - 0.25 * s, 0, 0, 0, 0, -tipRz, 1, 1, 1],
    );
    finRightRoot.children[`seg_${i + 1}`] = rInner;
  });
  body.children.fin_left = finLeftRoot;
  body.children.fin_right = finRightRoot;

  const tentacleLen = baby ? 4.4 : 6.3;
  const thick = baby ? 1.05 : 1.55;
  const arms: Record<string, Part> = {};
  for (let i = 0; i < 8; i++) {
    const vanillaTentacle = vanilla.children[`tentacle${i}`];
    const pose = clone(vanillaTentacle?.pose ?? [0, tentacleY, 0, 0, 0, 0, 1, 1, 1]);
    arms[`tentacle${i}`] = boxPart(-thick, 0, -thick, thick, tentacleLen, thick, SQUID_UV.tentacle(i), pose);
  }

  return {
    pose: clone(vanilla.pose ?? [0, 0, 0, 0, 0, 0, 1, 1, 1]),
    polygons: [],
    normals: [],
    children: {
      body,
      ...arms,
    },
  };
}

function round2(n: number) {
  return Number(n.toFixed(2));
}

function buildCuttlefishJem(textureRel: string, baby: boolean): JemFile {
  const s = baby ? 0.65 : 1;
  // Vanilla squid body pivot is y_mc=8 (y_up=16) for adult, y_mc=13 (y_up=11) for baby.
  const bodyYUp = baby ? 11 : 16;
  const bw = Math.round(16 * s);
  const bh = Math.round(10 * s);
  const bd = Math.round(12 * s);
  const bodyMinY = bodyYUp - Math.round(bh / 2);
  const finCenterY = round2(bodyMinY + bh * 0.48);
  const innerH = round2(Math.max(1.1, 1.4 * s));
  const outerH = round2(Math.max(0.85, 1.05 * s));

  // Build 8 tightly-overlapping articulated ribbon segments along each side of the mantle
  // (each with an inner fin blade + nested outer ruffle margin) so the lateral skirt
  // undulates as one continuous, cohesive traveling sine wave like a real cuttlefish.
  const finSubmodels: JemSubmodel[] = [];
  const finAnimations: Record<string, string> = {};
  const waveSpeed = baby ? 0.42 : 0.34;
  const phaseStep = 0.62;
  const tipPhaseLag = 0.65;

  FIN_SEGMENTS.forEach((seg, i) => {
    const idx = i + 1;
    const zCenter = round2(seg.z * s);
    const segD = round2(seg.depth * s);
    const innerW = round2(seg.innerW * s);
    const outerW = round2(seg.outerW * s);
    const overlapX = round2(0.45 * s);
    const tipOverlapX = round2(0.35 * s);

    // Left side fin (+X side of body)
    const leftId = `fin_l${idx}`;
    const leftTipId = `fin_l${idx}_tip`;
    finSubmodels.push({
      id: leftId,
      invertAxis: "xy",
      translate: [round2(bw / 2 - overlapX), finCenterY, zCenter],
      boxes: [
        {
          coordinates: [-overlapX, round2(-innerH / 2), round2(-segD / 2), round2(innerW + overlapX), innerH, segD],
          textureOffset: [SQUID_UV.finLeft.u, SQUID_UV.finLeft.v],
        },
      ],
      submodels: [
        {
          id: leftTipId,
          invertAxis: "xy",
          translate: [round2(innerW - tipOverlapX), 0, 0],
          boxes: [
            {
              coordinates: [
                -tipOverlapX,
                round2(-outerH / 2),
                round2(-segD * 0.49),
                round2(outerW + tipOverlapX),
                outerH,
                round2(segD * 0.98),
              ],
              textureOffset: [SQUID_UV.finLeftTip.u, SQUID_UV.finLeftTip.v],
            },
          ],
        },
      ],
    });

    // Right side fin (-X side of body)
    const rightId = `fin_r${idx}`;
    const rightTipId = `fin_r${idx}_tip`;
    finSubmodels.push({
      id: rightId,
      invertAxis: "xy",
      translate: [round2(-bw / 2 + overlapX), finCenterY, zCenter],
      boxes: [
        {
          coordinates: [
            round2(-innerW),
            round2(-innerH / 2),
            round2(-segD / 2),
            round2(innerW + overlapX),
            innerH,
            segD,
          ],
          textureOffset: [SQUID_UV.finRight.u, SQUID_UV.finRight.v],
        },
      ],
      submodels: [
        {
          id: rightTipId,
          invertAxis: "xy",
          translate: [round2(-innerW + tipOverlapX), 0, 0],
          boxes: [
            {
              coordinates: [
                round2(-outerW),
                round2(-outerH / 2),
                round2(-segD * 0.49),
                round2(outerW + tipOverlapX),
                outerH,
                round2(segD * 0.98),
              ],
              textureOffset: [SQUID_UV.finRightTip.u, SQUID_UV.finRightTip.v],
            },
          ],
        },
      ],
    });

    // Traveling sine wave from front (-Z) to back (+Z).
    // Inner blade rolls gently up/down (rz); nested outer ruffle lags behind in phase
    // so adjacent overlapping tiles form a smooth, cohesive cuttlefish skirt wave.
    const phase = `time * ${waveSpeed} - ${(i * phaseStep).toFixed(2)}`;
    const tipPhase = `time * ${waveSpeed} - ${(i * phaseStep + tipPhaseLag).toFixed(2)}`;
    finAnimations[`${leftId}.rz`] = `sin(${phase}) * ${seg.amp}`;
    finAnimations[`${leftTipId}.rz`] = `sin(${tipPhase}) * ${seg.tipAmp}`;

    finAnimations[`${rightId}.rz`] = `-sin(${phase}) * ${seg.amp}`;
    finAnimations[`${rightTipId}.rz`] = `-sin(${tipPhase}) * ${seg.tipAmp}`;
  });

  const bodyPart: JemPart = {
    part: "body",
    id: "body",
    invertAxis: "xy",
    translate: [0, -bodyYUp, 0],
    boxes: [
      {
        coordinates: [-bw / 2, bodyMinY, -bd / 2, bw, bh, bd],
        textureOffset: [0, 0],
      },
    ],
    submodels: finSubmodels,
    animations: [finAnimations],
  };

  // Short stubby cuttlefish arms attached flush into the underside of the body.
  // Vanilla squid tentacle pivot is y_up=9 (y_mc=15) for adult, y_up=5.5 (y_mc=18.5) for baby.
  const tentacleYUp = baby ? 5.5 : 9;
  const tentLen = baby ? 4.5 : 6.5;
  const tentTopY = bodyMinY + 0.5;
  const tentThick = 2;
  const tentacles: JemPart[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI * 2) / 8;
    const radius = baby ? 2.5 : 4.2;
    const tx = Number((Math.cos(angle) * radius).toFixed(2));
    const tz = Number((Math.sin(angle) * radius).toFixed(2));
    tentacles.push({
      part: `tentacle${i + 1}`,
      id: `tentacle${i + 1}`,
      invertAxis: "xy",
      translate: [tx, -tentacleYUp, tz],
      boxes: [
        {
          coordinates: [
            round2(tx - tentThick / 2),
            round2(tentTopY - tentLen),
            round2(tz - tentThick / 2),
            tentThick,
            tentLen,
            tentThick,
          ],
          textureOffset: [56, i * 8],
        },
      ],
    });
  }

  return {
    texture: textureRel,
    textureSize: [64, 64],
    models: [bodyPart, ...tentacles],
  };
}

function buildGuardJem(textureRel: string, baby: boolean): JemFile {
  if (baby) {
    // Baby piglin has smaller head/body poses in Horizon 26.4.1
    return {
      texture: textureRel,
      textureSize: [64, 64],
      models: [
        {
          part: "head",
          id: "head",
          invertAxis: "xy",
          translate: [0, -9, 0],
          boxes: [
            { coordinates: [-3.5, 9, -3.5, 7, 7, 7], textureOffset: [0, 0] },
            // Red & gold shako hat
            { coordinates: [-3.5, 16, -3.5, 7, 4, 7], textureOffset: [32, 0], sizeAdd: 0.25 },
            // Black hat visor
            { coordinates: [-3.5, 15.6, -4.5, 7, 1, 1.5], textureOffset: [32, 12] },
          ],
        },
        {
          part: "left_ear",
          id: "left_ear",
          invertAxis: "xy",
          translate: [0, -9, 0],
          boxes: [],
        },
        {
          part: "right_ear",
          id: "right_ear",
          invertAxis: "xy",
          translate: [0, -9, 0],
          boxes: [],
        },
        {
          part: "body",
          id: "body",
          invertAxis: "xy",
          translate: [0, -6, 0.5],
          boxes: [
            { coordinates: [-3, 3.5, -2, 6, 5.5, 3], textureOffset: [16, 16] },
            // Brass wind-up key attached directly to baby Guard's back (+Z)
            { coordinates: [-0.8, 5.5, 1, 1.6, 1.6, 3.2], textureOffset: [56, 0] },
            { coordinates: [-0.8, 7, 3.8, 1.6, 2.8, 2.8], textureOffset: [56, 6] },
            { coordinates: [-0.8, 2.8, 3.8, 1.6, 2.8, 2.8], textureOffset: [56, 6] },
          ],
        },
      ],
    };
  }

  return {
    texture: textureRel,
    textureSize: [64, 64],
    models: [
      {
        part: "head",
        id: "head",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [
          // Clean humanoid Guard head — NO piglin snout!
          { coordinates: [-4, 24, -4, 8, 8, 8], textureOffset: [0, 0] },
          // Tall red & gold Guard shako hat
          { coordinates: [-3.5, 32.5, -3.5, 7, 4.5, 7], textureOffset: [32, 0], sizeAdd: 0.7 },
          // Black visor brim in front
          { coordinates: [-4.2, 31.2, -5.4, 8.4, 1.1, 1.8], textureOffset: [32, 12] },
        ],
      },
      {
        // Remove piglin floppy ears completely
        part: "left_ear",
        id: "left_ear",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [],
      },
      {
        part: "right_ear",
        id: "right_ear",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [],
      },
      {
        part: "body",
        id: "body",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [
          { coordinates: [-4, 12, -2, 8, 12, 4], textureOffset: [16, 16] },
          // 3D brass wind-up key mounted directly on the Guard's upper back (+Z)
          { coordinates: [-1, 17, 2, 2, 2, 4.5], textureOffset: [56, 0] },
          { coordinates: [-1, 19, 6, 2, 4.5, 4.5], textureOffset: [56, 6] },
          { coordinates: [-1, 12.5, 6, 2, 4.5, 4.5], textureOffset: [56, 6] },
          { coordinates: [-1.3, 17, 5.8, 2.6, 2, 3.5], textureOffset: [56, 0] },
        ],
      },
      {
        part: "jacket",
        id: "jacket",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [
          { coordinates: [-4, 12, -2, 8, 12, 4], textureOffset: [16, 32], sizeAdd: 0.25 },
        ],
      },
      {
        part: "right_arm",
        id: "right_arm",
        invertAxis: "xy",
        translate: [-5, -22, 0],
        boxes: [
          { coordinates: [4, 12, -2, 4, 12, 4], textureOffset: [40, 16] },
          // Gold shoulder epaulette
          { coordinates: [3.6, 23.2, -2.4, 4.8, 1.4, 4.8], textureOffset: [56, 0] },
        ],
      },
      {
        part: "left_arm",
        id: "left_arm",
        invertAxis: "xy",
        translate: [5, -22, 0],
        boxes: [
          { coordinates: [-8, 12, -2, 4, 12, 4], textureOffset: [32, 48] },
          // Gold shoulder epaulette
          { coordinates: [-8.4, 23.2, -2.4, 4.8, 1.4, 4.8], textureOffset: [56, 0] },
        ],
      },
      {
        part: "right_leg",
        id: "right_leg",
        invertAxis: "xy",
        translate: [-1.9, -12, 0],
        boxes: [
          { coordinates: [-0.1, 0, -2, 4, 12, 4], textureOffset: [0, 16] },
        ],
      },
      {
        part: "left_leg",
        id: "left_leg",
        invertAxis: "xy",
        translate: [1.9, -12, 0],
        boxes: [
          { coordinates: [-3.9, 0, -2, 4, 12, 4], textureOffset: [16, 48] },
        ],
      },
    ],
  };
}

function buildRoyalGuardJem(): JemFile {
  return {
    texture: "textures/entity/skeleton/wither_skeleton.png",
    textureSize: [64, 32],
    models: [
      {
        part: "head",
        id: "head",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [
          { coordinates: [-4, 24, -4, 8, 8, 8], textureOffset: [0, 0] },
          // Tall black royal bearskin hat with gold band
          { coordinates: [-4, 32, -4, 8, 6.5, 8], textureOffset: [32, 0], sizeAdd: 0.35 },
        ],
      },
      {
        part: "headwear",
        id: "headwear",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [],
      },
      {
        part: "body",
        id: "body",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [
          { coordinates: [-4, 12, -2, 8, 12, 4], textureOffset: [16, 16] },
        ],
      },
      {
        // Full-width humanoid arms instead of skinny skeleton bones
        part: "right_arm",
        id: "right_arm",
        invertAxis: "xy",
        translate: [-5, -22, 0],
        boxes: [
          { coordinates: [4, 12, -2, 4, 12, 4], textureOffset: [40, 16] },
        ],
      },
      {
        part: "left_arm",
        id: "left_arm",
        invertAxis: "xy",
        translate: [5, -22, 0],
        mirrorTexture: "u",
        boxes: [
          { coordinates: [-8, 12, -2, 4, 12, 4], textureOffset: [40, 16] },
        ],
      },
      {
        // Full-width humanoid legs instead of skinny skeleton bones
        part: "right_leg",
        id: "right_leg",
        invertAxis: "xy",
        translate: [-2, -12, 0],
        boxes: [
          { coordinates: [0, 0, -2, 4, 12, 4], textureOffset: [0, 16] },
        ],
      },
      {
        part: "left_leg",
        id: "left_leg",
        invertAxis: "xy",
        translate: [2, -12, 0],
        mirrorTexture: "u",
        boxes: [
          { coordinates: [-4, 0, -2, 4, 12, 4], textureOffset: [0, 16] },
        ],
      },
    ],
  };
}

function buildGuardianJem(): JemFile {
  const models: JemPart[] = [
    {
      part: "body",
      id: "body",
      invertAxis: "xy",
      translate: [0, -24, 0],
      boxes: [
        // Main prismarine cube (16x16x16 centered at y=8)
        { coordinates: [-8, 0, -8, 16, 16, 16], textureOffset: [0, 0] },
        // Short flat left & right side fins attached directly to cube
        { coordinates: [8, 6, -4, 4, 3, 8], textureOffset: [0, 32] },
        { coordinates: [-12, 6, -4, 4, 3, 8], textureOffset: [0, 32] },
        // Dark prismarine base on top of cube
        { coordinates: [-4, 16, -4, 8, 2, 8], textureOffset: [16, 40] },
        // Pale glowing cyan crystal on top
        { coordinates: [-2, 18, -2, 4, 4, 4], textureOffset: [28, 54] },
      ],
    },
    {
      // Hide single creepy cyclops eye (two friendly eyes are painted on the cube front)
      part: "eye",
      id: "eye",
      invertAxis: "xy",
      translate: [0, -24, 0],
      boxes: [],
    },
  ];
  // Remove all 12 sharp spikes
  for (let i = 1; i <= 12; i++) {
    models.push({
      part: `spine${i}`,
      id: `spine${i}`,
      invertAxis: "xy",
      translate: [0, -24, 0],
      boxes: [],
    });
  }
  return {
    texture: "textures/entity/guardian/guardian.png",
    textureSize: [64, 64],
    models,
  };
}

function buildBureaucratJem(): JemFile {
  return {
    texture: "textures/entity/witch/witch.png",
    textureSize: [64, 128],
    models: [
      {
        part: "headwear",
        id: "headwear",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [
          // Neat flat bowler hat brim
          { coordinates: [-5, 33.5, -5, 10, 1.5, 10], textureOffset: [0, 64] },
          // Neat flat bowler hat crown (no pointy witch cone)
          { coordinates: [-3.8, 35, -3.8, 7.6, 3.5, 7.6], textureOffset: [0, 76] },
        ],
      },
      {
        part: "headwear2",
        id: "headwear2",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [],
      },
      {
        part: "mole",
        id: "mole",
        invertAxis: "xy",
        translate: [0, -24, 0],
        boxes: [],
      },
    ],
  };
}

function writeCemModels() {
  const cemDirs = [
    `${root}/pack/norther-resource/assets/minecraft/optifine/cem`,
    `${root}/pack/norther-resource/assets/minecraft/emf/cem`,
  ];
  const files: Record<string, JemFile> = {
    "squid.jem": buildCuttlefishJem("textures/entity/squid/squid.png", false),
    "squid_baby.jem": buildCuttlefishJem("textures/entity/squid/squid_baby.png", true),
    "glow_squid.jem": buildCuttlefishJem("textures/entity/squid/glow_squid.png", false),
    "glow_squid_baby.jem": buildCuttlefishJem("textures/entity/squid/glow_squid_baby.png", true),
    "piglin.jem": buildGuardJem("textures/entity/piglin/piglin.png", false),
    "piglin_baby.jem": buildGuardJem("textures/entity/piglin/piglin_baby.png", true),
    "wither_skeleton.jem": buildRoyalGuardJem(),
    "guardian.jem": buildGuardianJem(),
    "witch.jem": buildBureaucratJem(),
  };

  for (const dir of cemDirs) {
    mkdirSync(dir, { recursive: true });
    for (const [name, jem] of Object.entries(files)) {
      writeFileSync(`${dir}/${name}`, `${JSON.stringify(jem, null, 2)}\n`);
    }
  }
  return Object.keys(files);
}

function scalePart(part: Part, sx: number, sy: number, sz: number) {
  for (const poly of part.polygons) {
    for (const vert of poly) {
      vert[0] *= sx;
      vert[1] *= sy;
      vert[2] *= sz;
    }
  }
  for (const child of Object.values(part.children ?? {})) scalePart(child, sx, sy, sz);
}

function flattenSnout(head: Part, baby: boolean) {
  const snoutStart = baby ? 0 : 6;
  const snoutEnd = baby ? 6 : head.polygons.length;
  const faceZ = baby ? -3.5 : -4.0;
  const plate = 0.06;
  for (let i = snoutStart; i < snoutEnd; i++) {
    for (const vert of head.polygons[i]) {
      vert[0] *= 0.22;
      vert[2] = vert[2] < faceZ ? faceZ - plate : faceZ;
    }
  }
}

function flattenPiglin(vanilla: Part, baby: boolean): Part {
  const model = clone(vanilla);
  const head = model.children.head;
  flattenSnout(head, baby);
  const ears = baby
    ? [head.children.right_ear?.children.right_ear_r1, head.children.left_ear?.children.left_ear_r1]
    : [head.children.right_ear, head.children.left_ear];
  for (const ear of ears) {
    if (!ear) continue;
    scalePart(ear, 0.03, 0.04, 0.06);
  }
  if (!model.children.body.children) model.children.body.children = {};
  const keyScale = baby ? 0.86 : 1;
  const backZ = baby ? 2.2 : 2.35;
  const stemUv = baby ? { u: 40, v: 40, w: 2, h: 6, d: 2 } : { u: 41, v: 0, w: 2, h: 4, d: 1 };
  const handleUv = baby ? { u: 50, v: 40, w: 6, h: 2, d: 1 } : { u: 48, v: 0, w: 6, h: 2, d: 1 };
  const loopUv = baby ? { u: 40, v: 50, w: 3, h: 3, d: 2 } : { u: 48, v: 3, w: 2, h: 2, d: 1 };
  model.children.body.children.wind_up_stem = boxPart(
    -1.15 * keyScale,
    baby ? -0.4 : 3.9,
    backZ,
    1.15 * keyScale,
    baby ? 3.4 : 10.4,
    backZ + 7.4 * keyScale,
    stemUv,
    [0, 0, 0, 0, 0, 0, 1, 1, 1],
  );
  model.children.body.children.wind_up_key = boxPart(
    -6.1 * keyScale,
    baby ? 0.05 : 5.2,
    backZ + 6.8 * keyScale,
    6.1 * keyScale,
    baby ? 2.95 : 9.4,
    backZ + 9.1 * keyScale,
    handleUv,
    [0, 0, 0, 0, 0, 0, 1, 1, 1],
  );
  model.children.body.children.wind_up_loop_left = boxPart(
    -7.2 * keyScale,
    baby ? -0.55 : 4.4,
    backZ + 7.0 * keyScale,
    -3.3 * keyScale,
    baby ? 3.55 : 10.3,
    backZ + 9.6 * keyScale,
    loopUv,
    [0, 0, 0, 0, 0, 0, 1, 1, 1],
  );
  model.children.body.children.wind_up_loop_right = boxPart(
    3.3 * keyScale,
    baby ? -0.55 : 4.4,
    backZ + 7.0 * keyScale,
    7.2 * keyScale,
    baby ? 3.55 : 10.3,
    backZ + 9.6 * keyScale,
    loopUv,
    [0, 0, 0, 0, 0, 0, 1, 1, 1],
  );
  return model;
}

function bureaucratWitch(vanilla: Part): Part {
  const model = clone(vanilla);
  const hat = model.children.head?.children.hat;
  if (hat?.children.hat2) scalePart(hat.children.hat2, 0.01, 0.01, 0.01);
  return model;
}

function royalGuardModel(vanilla: Part): Part {
  const model = clone(vanilla);
  for (const name of ["right_arm", "left_arm", "right_leg", "left_leg"]) {
    const limb = model.children[name];
    if (!limb) continue;
    for (const poly of limb.polygons) {
      for (const vert of poly) {
        vert[0] *= 2;
        vert[2] *= 2;
      }
    }
  }
  return model;
}

function keeperGuardian(vanilla: Part): Part {
  const model = clone(vanilla);
  const head = model.children.head;
  for (const [name, part] of Object.entries(head.children)) {
    if (!name.startsWith("spike")) continue;
    scalePart(part, 0.72, 0.28, 0.72);
  }
  const eye = head.children.eye;
  if (eye) {
    for (const poly of eye.polygons) {
      for (const vert of poly) {
        vert[0] *= 0.08;
        vert[1] = 16 + (vert[1] - 16) * 0.08;
        vert[2] *= 0.08;
      }
    }
  }
  head.children.crystal = boxPart(-1.8, 0, -1.8, 1.8, 3.2, 1.8, { u: 28, v: 54, w: 4, h: 3, d: 4 }, [
    0, 24.05, 0, 0, 0, 0, 1, 1, 1,
  ]);
  return model;
}

function setPx(px: Buffer, x: number, y: number, color: RGB, a = 255) {
  if (x < 0 || y < 0 || x > 63 || y > 63) return;
  const i = (y * 64 + x) * 4;
  px[i] = color[0];
  px[i + 1] = color[1];
  px[i + 2] = color[2];
  px[i + 3] = a;
}

function fillRect(px: Buffer, x0: number, y0: number, x1: number, y1: number, color: RGB) {
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) setPx(px, x, y, color);
  }
}

function paintBoxUnwrap(
  px: Buffer,
  uv: { u: number; v: number; w: number; h: number; d: number },
  top: RGB,
  side: RGB,
  front: RGB,
) {
  const { u, v, w, h, d } = uv;
  fillRect(px, u + d, v, u + d + w, v + d, top);
  fillRect(px, u + d + w, v, u + d + w + w, v + d, top);
  fillRect(px, u, v + d, u + d, v + d + h, side);
  fillRect(px, u + d, v + d, u + d + w, v + d + h, front);
  fillRect(px, u + d + w, v + d, u + d + w + d, v + d + h, side);
  fillRect(px, u + d + w + d, v + d, u + d + w + d + w, v + d + h, front);
}

function paintSkin(
  px: Buffer,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  body: RGB,
  dark: RGB,
  light: RGB,
  spot: RGB,
) {
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const n = (x * 5 + y * 11) % 13;
      let next = body;
      if (n === 0 || n === 4) next = spot;
      else if ((x + y * 2) % 6 === 0) next = light;
      else if ((x * 3 + y) % 7 === 0) next = dark;
      setPx(px, x, y, next);
    }
  }
}

function paintEye(px: Buffer, ex: number, ey: number, white: RGB, pupil: RGB) {
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) setPx(px, ex + x, ey + y, white);
  }
  setPx(px, ex + 1, ey + 1, pupil);
  setPx(px, ex + 2, ey + 1, pupil);
  setPx(px, ex + 1, ey + 2, pupil);
  setPx(px, ex + 2, ey + 2, pupil);
}

export async function paintTexture(path: string, glow: boolean) {
  const body: RGB = glow ? [46, 196, 198] : [42, 148, 142];
  const dark: RGB = glow ? [18, 132, 140] : [24, 104, 102];
  const light: RGB = glow ? [126, 230, 224] : [86, 184, 172];
  const spot: RGB = glow ? [168, 250, 210] : [232, 148, 48];
  const fin: RGB = glow ? [58, 204, 204] : [56, 162, 154];
  const tent: RGB = glow ? [32, 168, 172] : [36, 128, 124];
  const tip: RGB = glow ? [186, 244, 220] : [228, 168, 72];
  const white: RGB = [246, 248, 238];
  const pupil: RGB = [18, 24, 32];
  const px = Buffer.alloc(64 * 64 * 4);
  fillRect(px, 0, 0, 64, 64, body);

  // Body unwrap: u=0 v=0 w=16 h=10 d=12 → 56x22
  paintBoxUnwrap(px, SQUID_UV.body, light, dark, body);
  paintSkin(px, 12, 0, 28, 12, dark, dark, body, spot);
  paintSkin(px, 28, 0, 44, 12, light, body, light, spot);
  paintSkin(px, 0, 12, 12, 22, dark, dark, body, spot);
  paintSkin(px, 12, 12, 28, 22, body, dark, light, spot);
  paintSkin(px, 28, 12, 40, 22, dark, dark, body, spot);
  paintSkin(px, 40, 12, 56, 22, body, dark, light, spot);

  // Big cute eyes + little smile on front face (u=12..28, v=12..22)
  paintEye(px, 14, 14, white, pupil);
  paintEye(px, 22, 14, white, pupil);
  setPx(px, 19, 19, pupil);
  setPx(px, 20, 19, pupil);
  setPx(px, 18, 18, pupil);
  setPx(px, 21, 18, pupil);

  for (const [sx, sy] of [
    [15, 2],
    [20, 4],
    [25, 3],
    [32, 5],
    [38, 2],
    [4, 15],
    [8, 18],
    [32, 15],
    [36, 18],
    [44, 15],
    [50, 18],
    [18, 8],
    [34, 7],
    [14, 19],
    [25, 19],
    [45, 18],
  ] as const) {
    setPx(px, sx, sy, spot);
    setPx(px, sx + 1, sy, spot);
    setPx(px, sx, sy + 1, spot);
    setPx(px, sx + 1, sy + 1, spot);
  }

  const finEdge: RGB = glow ? [156, 246, 232] : [132, 210, 194];
  const finRim: RGB = glow ? [218, 255, 246] : [232, 184, 96];

  paintBoxUnwrap(px, SQUID_UV.finLeft, light, fin, fin);
  paintBoxUnwrap(px, SQUID_UV.finRight, light, fin, fin);
  paintBoxUnwrap(px, SQUID_UV.finLeftTip, finEdge, finRim, finEdge);
  paintBoxUnwrap(px, SQUID_UV.finRightTip, finEdge, finRim, finEdge);

  // Paint delicate outer ruffle rim on the outer-most pixels of each fin tip
  const paintFinTipRim = (uv: { u: number; v: number; w: number; h: number; d: number }, outerRight: boolean) => {
    const topX = uv.u + uv.d + (outerRight ? uv.w - 1 : 0);
    const botX = uv.u + uv.d + uv.w + (outerRight ? uv.w - 1 : 0);
    fillRect(px, topX, uv.v, topX + 1, uv.v + uv.d, finRim);
    fillRect(px, botX, uv.v, botX + 1, uv.v + uv.d, finRim);
  };
  paintFinTipRim(SQUID_UV.finLeftTip, true);
  paintFinTipRim(SQUID_UV.finRightTip, false);

  for (let i = 0; i < 8; i++) {
    const uv = SQUID_UV.tentacle(i);
    paintBoxUnwrap(px, uv, tent, tent, tent);
    fillRect(px, uv.u, uv.v + uv.d + uv.h - 2, uv.u + uv.d + uv.w + uv.d + uv.w, uv.v + uv.d + uv.h, tip);
  }

  if (glow) {
    for (const [sx, sy] of [
      [4, 4],
      [18, 3],
      [34, 6],
      [8, 16],
      [42, 16],
      [50, 8],
      [14, 36],
      [22, 48],
      [52, 24],
      [6, 20],
      [30, 18],
      [24, 6],
    ] as const) {
      setPx(px, sx, sy, [236, 255, 248]);
      setPx(px, sx + 1, sy, [150, 240, 230]);
      setPx(px, sx, sy + 1, [150, 240, 230]);
    }
  }

  mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  await sharp(px, { raw: { width: 64, height: 64, channels: 4 } }).png().toFile(path);

  // Also emit emissive overlay for glow_squid so cyan spots & eyes softly glow
  if (glow) {
    const em = Buffer.alloc(64 * 64 * 4);
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const i = (y * 64 + x) * 4;
        const r = px[i];
        const g = px[i + 1];
        const b = px[i + 2];
        if (g >= 220 && b >= 200) {
          em[i] = r;
          em[i + 1] = g;
          em[i + 2] = b;
          em[i + 3] = 255;
        }
      }
    }
    await sharp(em, { raw: { width: 64, height: 64, channels: 4 } }).png().toFile(path.replace(/\.png$/, "_e.png"));
  }
}

export async function writeCuttlefishTextures() {
  const resourceDir = `${root}/pack/norther-resource/assets/minecraft/textures/entity/squid`;
  mkdirSync(resourceDir, { recursive: true });
  await paintTexture(`${resourceDir}/squid.png`, false);
  await paintTexture(`${resourceDir}/squid_baby.png`, false);
  await paintTexture(`${resourceDir}/glow_squid.png`, true);
  await paintTexture(`${resourceDir}/glow_squid_baby.png`, true);
  return [
    "squid/squid.png",
    "squid/squid_baby.png",
    "squid/glow_squid.png",
    "squid/glow_squid_baby.png",
  ];
}

function resolveSourcePath() {
  const arg = process.argv[2];
  if (!arg) return horizonModelsPath;
  return arg.startsWith("/") ? arg : `${root}/${arg.replace(/^\.\//, "")}`;
}

function refusePreviewTable(path: string, keys: number) {
  const normalized = path.replaceAll("\\", "/");
  if (
    path === previewModelsPath ||
    normalized.endsWith("/public/vanilla/entity-models.json") ||
    keys === PREVIEW_MODEL_KEYS
  ) {
    throw new Error(
      `refusing ${keys}-key preview entity-models.json at ${path}; Horizon needs the full ${FULL_MODEL_KEYS}-key table`,
    );
  }
  if (keys !== FULL_MODEL_KEYS) {
    throw new Error(`expected ${FULL_MODEL_KEYS} Horizon model keys, got ${keys} from ${path}`);
  }
}

function faceArea(poly: number[][]) {
  if (poly.length < 3) return 0;
  const [a, b, c] = poly;
  const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const cx = ab[1] * ac[2] - ab[2] * ac[1];
  const cy = ab[2] * ac[0] - ab[0] * ac[2];
  const cz = ab[0] * ac[1] - ab[1] * ac[0];
  return Math.hypot(cx, cy, cz) / 2;
}

function assertSolidModel(part: Part, path: string) {
  (part.polygons ?? []).forEach((poly, index) => {
    if (!(faceArea(poly) > 1e-4)) {
      throw new Error(`degenerate face ${path}[${index}]`);
    }
  });
  for (const [name, child] of Object.entries(part.children ?? {})) assertSolidModel(child, `${path}/${name}`);
}

async function main() {
  const sourcePath = resolveSourcePath();
  if (!existsSync(sourcePath)) {
    throw new Error(`missing Horizon entity-models.json at ${sourcePath}`);
  }
  const vanilla = JSON.parse(await Bun.file(sourcePath).text()) as Record<string, Part>;
  const horizonKeys = Object.keys(vanilla).length;
  refusePreviewTable(sourcePath, horizonKeys);
  if (existsSync(previewModelsPath)) {
    const previewKeys = Object.keys(JSON.parse(await Bun.file(previewModelsPath).text()) as Record<string, Part>).length;
    if (previewKeys !== PREVIEW_MODEL_KEYS) {
      throw new Error(`expected ${PREVIEW_MODEL_KEYS} preview model keys, got ${previewKeys}`);
    }
    if (previewKeys === horizonKeys) {
      throw new Error("preview entity-models.json unexpectedly matches Horizon; check the source path");
    }
  }
  const next = {
    ...vanilla,
    "minecraft:squid#main": cuttlefishModel(false, vanilla["minecraft:squid#main"]),
    "minecraft:squid_baby#main": cuttlefishModel(true, vanilla["minecraft:squid_baby#main"]),
    "minecraft:glow_squid#main": cuttlefishModel(false, vanilla["minecraft:glow_squid#main"]),
    "minecraft:glow_squid_baby#main": cuttlefishModel(true, vanilla["minecraft:glow_squid_baby#main"]),
    "minecraft:guardian#main": keeperGuardian(vanilla["minecraft:guardian#main"]),
    "minecraft:piglin#main": flattenPiglin(vanilla["minecraft:piglin#main"], false),
    "minecraft:piglin_baby#main": flattenPiglin(vanilla["minecraft:piglin_baby#main"], true),
    "minecraft:wither_skeleton#main": royalGuardModel(vanilla["minecraft:wither_skeleton#main"]),
    "minecraft:witch#main": bureaucratWitch(vanilla["minecraft:witch#main"]),
  };

  const squidTextures = await writeCuttlefishTextures();
  const cemModels = writeCemModels();

  const writtenKeys = Object.keys(next).length;
  if (writtenKeys !== FULL_MODEL_KEYS) {
    throw new Error(`refusing to write ${writtenKeys}-key entity-models.json; Horizon needs ${FULL_MODEL_KEYS}`);
  }
  for (const key of [
    "minecraft:squid#main",
    "minecraft:squid_baby#main",
    "minecraft:glow_squid#main",
    "minecraft:glow_squid_baby#main",
    "minecraft:piglin#main",
    "minecraft:piglin_baby#main",
  ]) {
    assertSolidModel(next[key], key);
  }
  const squidFins = Object.keys(next["minecraft:squid#main"].children.body.children ?? {});
  if (!squidFins.includes("fin_left") || !squidFins.includes("fin_right")) {
    throw new Error(`squid model is missing cuttlefish fins: ${squidFins.join(",") || "none"}`);
  }
  const guardKids = Object.keys(next["minecraft:piglin#main"].children.body.children ?? {});
  if (!guardKids.includes("wind_up_key") || !guardKids.includes("wind_up_stem")) {
    throw new Error(`piglin model is missing wind-up key parts: ${guardKids.join(",") || "none"}`);
  }

  mkdirSync(`${root}/pack/norther-resource`, { recursive: true });
  writeFileSync(`${root}/pack/norther-resource/entity-models.json`, JSON.stringify(next));

  const squid = next["minecraft:squid#main"];
  const tentacle = squid.children.tentacle0;
  const vanillaTentacle = vanilla["minecraft:squid#main"].children.tentacle0;
  const guard = next["minecraft:piglin#main"];
  console.log(
    JSON.stringify(
      {
        models: writtenKeys,
        cemModels,
        source: sourcePath,
        squidBones: Object.keys(squid.children),
        fins: Object.keys(squid.children.body.children),
        tentacle0Pose: tentacle.pose,
        vanillaTentacle0Pose: vanillaTentacle.pose,
        poseKept: JSON.stringify(tentacle.pose) === JSON.stringify(vanillaTentacle.pose),
        guardBody: Object.keys(guard.children.body.children),
        guardSnoutZ: guard.children.head.polygons[6].map((vert) => vert[2]),
        guardSnoutX: guard.children.head.polygons[6].map((vert) => vert[0]),
        guardianCrystal: Boolean(next["minecraft:guardian#main"].children.head.children.crystal),
        guardianEye: Boolean(next["minecraft:guardian#main"].children.head.children.eye),
        squidTextures,
        wrote: `${root}/pack/norther-resource/entity-models.json`,
      },
      null,
      2,
    ),
  );
}

if (import.meta.main) {
  await main();
}
