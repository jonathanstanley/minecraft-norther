import * as THREE from "three";
import { buildBlockModel, type BuiltModel } from "./block-model";
import { loadBlockstate, selectBlockModels } from "./blockstate";
import { buildEntityPreview } from "./entity";
import { buildFeaturePreview, buildFluidPreview } from "./fluid";
import { buildItemPreview } from "./item-model";
import type { VanillaLayout } from "./paths";
import type { PreviewMode, PreviewSpec } from "./types";

function merge(target: BuiltModel, extra: BuiltModel) {
  target.group.add(extra.group);
  target.textures.push(...extra.textures);
  target.missing.push(...extra.missing);
}

export async function buildPreviewObject(
  layout: VanillaLayout,
  spec: PreviewSpec,
  mode: PreviewMode,
): Promise<BuiltModel> {
  if (spec.kind === "scene") {
    return { group: new THREE.Group(), textures: [], missing: ["scene"] };
  }
  if (spec.kind === "entity") return buildEntityPreview(layout, spec, mode);
  if (spec.kind === "item") return buildItemPreview(layout, spec.id, mode);
  if (spec.kind === "fluid" || spec.kind === "fire" || spec.id === "lava" || spec.id === "water") {
    return buildFluidPreview(layout, spec, mode);
  }
  if (spec.kind === "feature") return buildFeaturePreview(layout, spec, mode);

  const built: BuiltModel = { group: new THREE.Group(), textures: [], missing: [] };
  const state = await loadBlockstate(layout, spec.id);
  const applies = selectBlockModels(spec.id, state);
  for (const apply of applies) {
    merge(built, await buildBlockModel(layout, apply.model ? apply : { model: spec.model || `block/${spec.id}` }, mode));
  }
  if (!built.group.children.length && spec.model) {
    merge(built, await buildBlockModel(layout, { model: spec.model }, mode));
  }
  return built;
}

export function centerObject(object: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(object);
  if (box.isEmpty()) return new THREE.Vector3();
  const center = box.getCenter(new THREE.Vector3());
  object.position.sub(center);
  return box.getSize(new THREE.Vector3());
}

export function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
    else if (material) material.dispose();
  });
}
