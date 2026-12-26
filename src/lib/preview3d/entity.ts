import * as THREE from "three";
import { fetchJson } from "./fetch";
import type { VanillaLayout } from "./paths";
import { loadPreviewTexture } from "./texture";
import type { BuiltModel } from "./block-model";
import type { EntityModelsFile, EntityPart, PreviewLayer, PreviewMode, PreviewSpec } from "./types";

let modelsPromise: Promise<EntityModelsFile | null> | null = null;
let modelsUrl = "";

export function loadEntityModels(layout: VanillaLayout): Promise<EntityModelsFile | null> {
  if (!modelsPromise || modelsUrl !== layout.entityModelsUrl) {
    modelsUrl = layout.entityModelsUrl;
    modelsPromise = fetchJson<EntityModelsFile>(layout.entityModelsUrl);
  }
  return modelsPromise;
}

function applyPose(object: THREE.Object3D, pose?: number[]) {
  if (!pose || pose.length < 9) return;
  object.position.set(pose[0], pose[1], pose[2]);
  object.rotation.order = "ZYX";
  object.rotation.set(pose[3], pose[4], pose[5]);
  object.scale.set(pose[6] || 1, pose[7] || 1, pose[8] || 1);
}

function partMesh(part: EntityPart, texture: THREE.Texture): THREE.Mesh | null {
  const polygons = part.polygons ?? [];
  if (!polygons.length) return null;
  const positions: number[] = [];
  const uvs: number[] = [];
  const normals: number[] = [];

  polygons.forEach((polygon, polyIndex) => {
    if (polygon.length < 3) return;
    const normal = part.normals?.[polyIndex];
    const nx = normal?.[0] ?? 0;
    const ny = normal?.[1] ?? 1;
    const nz = normal?.[2] ?? 0;
    const emit = (vertex: number[]) => {
      positions.push(vertex[0], vertex[1], vertex[2]);
      uvs.push(vertex[3] ?? 0, vertex[4] ?? 0);
      normals.push(nx, ny ?? 0, nz);
    };
    emit(polygon[0]);
    emit(polygon[1]);
    emit(polygon[2]);
    if (polygon.length > 3) {
      emit(polygon[0]);
      emit(polygon[2]);
      emit(polygon[3]);
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  const material = new THREE.MeshLambertMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.1,
    side: THREE.DoubleSide,
  });
  return new THREE.Mesh(geometry, material);
}

function buildPart(part: EntityPart, texture: THREE.Texture): THREE.Group {
  const group = new THREE.Group();
  applyPose(group, part.pose);
  const mesh = partMesh(part, texture);
  if (mesh) group.add(mesh);
  if (part.children) {
    for (const child of Object.values(part.children)) {
      group.add(buildPart(child, texture));
    }
  }
  return group;
}

async function addLayer(
  layout: VanillaLayout,
  models: EntityModelsFile,
  layer: PreviewLayer,
  mode: PreviewMode,
  group: THREE.Group,
  built: BuiltModel,
) {
  const part = models[layer.model] ?? models[layer.model.replace(/^minecraft:/, "")];
  if (!part) {
    built.missing.push(layer.model);
    return;
  }
  const texture = await loadPreviewTexture(layout, layer.texture, mode);
  if (!texture) {
    built.missing.push(layer.texture);
    return;
  }
  built.textures.push(texture);
  const root = buildPart(part, texture.texture);
  root.scale.y *= -1;
  group.add(root);
}

export async function buildEntityPreview(layout: VanillaLayout, spec: PreviewSpec, mode: PreviewMode): Promise<BuiltModel> {
  const built: BuiltModel = { group: new THREE.Group(), textures: [], missing: [] };
  const models = await loadEntityModels(layout);
  if (!models) {
    built.missing.push("entity-models.json");
    return built;
  }
  const modelKey = spec.model || `minecraft:${spec.id}#main`;
  const textureId = spec.texture || `entity/${spec.id}/${spec.id}`;
  await addLayer(layout, models, { model: modelKey, texture: textureId }, mode, built.group, built);
  for (const layer of spec.layers ?? []) {
    await addLayer(layout, models, layer, mode, built.group, built);
  }
  return built;
}

export async function buildSkullPreview(layout: VanillaLayout, kind: string, mode: PreviewMode): Promise<BuiltModel> {
  const texture =
    kind === "wither_skeleton"
      ? "entity/skeleton/wither_skeleton"
      : kind === "skeleton"
        ? "entity/skeleton/skeleton"
        : `entity/${kind}/${kind}`;
  return buildEntityPreview(
    layout,
    {
      kind: "entity",
      id: `${kind}_skull`,
      name: kind,
      slug: kind,
      model: `minecraft:${kind}_skull#main`,
      texture,
    },
    mode,
  );
}
