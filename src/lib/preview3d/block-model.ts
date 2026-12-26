import * as THREE from "three";
import { builtinModel } from "./builtins";
import { fetchJson } from "./fetch";
import { modelUrl, stripNamespace, type VanillaLayout } from "./paths";
import { loadPreviewTexture } from "./texture";
import type {
  BlockElement,
  BlockFace,
  BlockModelJson,
  BlockstateApply,
  FaceName,
  LoadedTexture,
  PreviewMode,
  ResolvedBlockModel,
  Vec3,
} from "./types";

const FACES: FaceName[] = ["down", "up", "north", "south", "west", "east"];

const FACE_SHADE: Record<FaceName, number> = {
  up: 1,
  down: 0.5,
  north: 0.8,
  south: 0.8,
  west: 0.6,
  east: 0.6,
};

const FACE_NORMAL: Record<FaceName, Vec3> = {
  down: [0, -1, 0],
  up: [0, 1, 0],
  north: [0, 0, -1],
  south: [0, 0, 1],
  west: [-1, 0, 0],
  east: [1, 0, 0],
};

function resolveTextureRef(ref: string, textures: Record<string, string>, depth = 0): string {
  if (!ref) return "";
  if (ref.startsWith("#") && depth < 8) {
    const next = textures[ref.slice(1)];
    return next ? resolveTextureRef(next, textures, depth + 1) : "";
  }
  return stripNamespace(ref);
}

function defaultUv(face: FaceName, from: Vec3, to: Vec3): [number, number, number, number] {
  const [x1, y1, z1] = from;
  const [x2, y2, z2] = to;
  switch (face) {
    case "down":
      return [x1, z1, x2, z2];
    case "up":
      return [x1, z1, x2, z2];
    case "north":
      return [16 - x2, 16 - y2, 16 - x1, 16 - y1];
    case "south":
      return [x1, 16 - y2, x2, 16 - y1];
    case "west":
      return [z1, 16 - y2, z2, 16 - y1];
    case "east":
      return [16 - z2, 16 - y2, 16 - z1, 16 - y1];
  }
}

function faceCorners(face: FaceName, from: Vec3, to: Vec3): Vec3[] {
  const [x1, y1, z1] = from;
  const [x2, y2, z2] = to;
  switch (face) {
    case "down":
      return [
        [x1, y1, z2],
        [x1, y1, z1],
        [x2, y1, z1],
        [x2, y1, z2],
      ];
    case "up":
      return [
        [x1, y2, z1],
        [x1, y2, z2],
        [x2, y2, z2],
        [x2, y2, z1],
      ];
    case "north":
      return [
        [x2, y1, z1],
        [x1, y1, z1],
        [x1, y2, z1],
        [x2, y2, z1],
      ];
    case "south":
      return [
        [x1, y1, z2],
        [x2, y1, z2],
        [x2, y2, z2],
        [x1, y2, z2],
      ];
    case "west":
      return [
        [x1, y1, z1],
        [x1, y1, z2],
        [x1, y2, z2],
        [x1, y2, z1],
      ];
    case "east":
      return [
        [x2, y1, z2],
        [x2, y1, z1],
        [x2, y2, z1],
        [x2, y2, z2],
      ];
  }
}

function rotateUv(uv: [number, number], rotation: number): [number, number] {
  const turns = ((rotation % 360) + 360) % 360;
  if (turns === 90) return [uv[1], 1 - uv[0]];
  if (turns === 180) return [1 - uv[0], 1 - uv[1]];
  if (turns === 270) return [1 - uv[1], uv[0]];
  return uv;
}

function rotatePoint(point: Vec3, origin: Vec3, axis: "x" | "y" | "z", angleDeg: number, rescale: boolean): Vec3 {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  let [x, y, z] = [point[0] - origin[0], point[1] - origin[1], point[2] - origin[2]];
  if (axis === "x") {
    const ny = y * cos - z * sin;
    const nz = y * sin + z * cos;
    y = ny;
    z = nz;
  } else if (axis === "y") {
    const nx = x * cos + z * sin;
    const nz = -x * sin + z * cos;
    x = nx;
    z = nz;
  } else {
    const nx = x * cos - y * sin;
    const ny = x * sin + y * cos;
    x = nx;
    y = ny;
  }
  if (rescale) {
    const scale = 1 / Math.max(0.0001, Math.cos(rad));
    if (axis !== "x") x *= scale;
    if (axis !== "y") y *= scale;
    if (axis !== "z") z *= scale;
  }
  return [x + origin[0], y + origin[1], z + origin[2]];
}

function applyBlockstateRotation(point: Vec3, xRot = 0, yRot = 0): Vec3 {
  let next = point;
  if (xRot) next = rotatePoint(next, [8, 8, 8], "x", xRot, false);
  if (yRot) next = rotatePoint(next, [8, 8, 8], "y", yRot, false);
  return next;
}

async function readModel(layout: VanillaLayout, id: string): Promise<BlockModelJson | null> {
  const clean = stripNamespace(id);
  const file = await fetchJson<BlockModelJson>(modelUrl(layout, clean));
  return file ?? builtinModel(clean) ?? null;
}

export async function resolveBlockModel(layout: VanillaLayout, modelId: string): Promise<ResolvedBlockModel | null> {
  const textures: Record<string, string> = {};
  let elements: BlockElement[] | undefined;
  const parentChain: string[] = [];
  let current: string | undefined = stripNamespace(modelId);
  const seen = new Set<string>();

  while (current && !seen.has(current)) {
    seen.add(current);
    parentChain.push(current);
    if (current === "builtin/generated" || current === "builtin/entity") break;
    const json = await readModel(layout, current);
    if (!json) break;
    if (json.textures) Object.assign(textures, json.textures);
    if (!elements && json.elements) elements = json.elements;
    current = json.parent ? stripNamespace(json.parent) : undefined;
  }

  if (!elements && parentChain.includes("builtin/generated")) {
    return { textures, elements: [], parentChain };
  }
  if (!elements) return parentChain.length ? { textures, elements: [], parentChain } : null;
  return { textures, elements, parentChain };
}

function materialFor(texture: THREE.Texture, shade: number): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({
    map: texture,
    color: new THREE.Color(shade, shade, shade),
    transparent: true,
    alphaTest: 0.1,
    side: THREE.DoubleSide,
    depthWrite: true,
  });
}

export type BuiltModel = {
  group: THREE.Group;
  textures: LoadedTexture[];
  missing: string[];
};

export async function buildBlockModel(
  layout: VanillaLayout,
  apply: BlockstateApply,
  mode: PreviewMode,
): Promise<BuiltModel> {
  const resolved = await resolveBlockModel(layout, apply.model);
  const group = new THREE.Group();
  const textures: LoadedTexture[] = [];
  const missing: string[] = [];
  if (!resolved) {
    missing.push(apply.model);
    return { group, textures, missing };
  }

  const textureCache = new Map<string, LoadedTexture>();
  const getTexture = async (ref: string) => {
    const id = resolveTextureRef(ref, resolved.textures);
    if (!id) return null;
    const cached = textureCache.get(id);
    if (cached) return cached;
    const loaded = await loadPreviewTexture(layout, id, mode);
    if (!loaded) {
      missing.push(id);
      return null;
    }
    textureCache.set(id, loaded);
    textures.push(loaded);
    return loaded;
  };

  for (const element of resolved.elements) {
    for (const face of FACES) {
      const spec = element.faces[face];
      if (!spec) continue;
      const loaded = await getTexture(spec.texture);
      if (!loaded) continue;
      const mesh = faceMesh(element, face, spec, loaded.texture, apply);
      if (mesh) group.add(mesh);
    }
  }

  return { group, textures, missing };
}

function faceMesh(
  element: BlockElement,
  face: FaceName,
  spec: BlockFace,
  texture: THREE.Texture,
  apply: BlockstateApply,
): THREE.Mesh | null {
  const uv = spec.uv ?? defaultUv(face, element.from, element.to);
  const corners = faceCorners(face, element.from, element.to).map((corner) => {
    let point = corner;
    if (element.rotation) {
      point = rotatePoint(point, element.rotation.origin, element.rotation.axis, element.rotation.angle, Boolean(element.rotation.rescale));
    }
    point = applyBlockstateRotation(point, apply.x ?? 0, apply.y ?? 0);
    return point;
  });

  const u0 = uv[0] / 16;
  const v0 = uv[1] / 16;
  const u1 = uv[2] / 16;
  const v1 = uv[3] / 16;
  let uvs: Array<[number, number]> = [
    [u0, v1],
    [u1, v1],
    [u1, v0],
    [u0, v0],
  ];
  const rotation = (spec.rotation ?? 0) + (apply.uvlock ? (apply.y ?? 0) : 0);
  if (rotation) uvs = uvs.map((pair) => rotateUv(pair, rotation));

  const positions = new Float32Array(18);
  const normals = new Float32Array(18);
  const uvAttr = new Float32Array(12);
  const order = [0, 1, 2, 0, 2, 3];
  const normal = FACE_NORMAL[face];
  const rotatedNormal = applyBlockstateRotation(
    element.rotation
      ? rotatePoint(
          [normal[0] + 8, normal[1] + 8, normal[2] + 8],
          element.rotation.origin,
          element.rotation.axis,
          element.rotation.angle,
          false,
        ).map((value, i) => value - element.rotation!.origin[i]) as Vec3
      : normal,
    apply.x ?? 0,
    apply.y ?? 0,
  );

  for (let i = 0; i < 6; i++) {
    const idx = order[i];
    positions[i * 3] = corners[idx][0];
    positions[i * 3 + 1] = corners[idx][1];
    positions[i * 3 + 2] = corners[idx][2];
    normals[i * 3] = rotatedNormal[0];
    normals[i * 3 + 1] = rotatedNormal[1];
    normals[i * 3 + 2] = rotatedNormal[2];
    uvAttr[i * 2] = uvs[idx][0];
    uvAttr[i * 2 + 1] = uvs[idx][1];
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvAttr, 2));
  const shade = element.shade === false ? 1 : FACE_SHADE[face];
  return new THREE.Mesh(geometry, materialFor(texture, shade));
}

export function isGeneratedModel(resolved: ResolvedBlockModel | null): boolean {
  if (!resolved) return false;
  return resolved.parentChain.includes("builtin/generated") || resolved.parentChain.includes("item/generated") || resolved.parentChain.includes("item/handheld");
}
