import * as THREE from "three";
import { buildBlockModel, type BuiltModel } from "./block-model";
import { loadBlockstate, selectBlockModels } from "./blockstate";
import type { VanillaLayout } from "./paths";
import { loadPreviewTexture } from "./texture";
import type { LoadedTexture, PreviewMode, PreviewSpec } from "./types";

function cubeMesh(texture: THREE.Texture, shadeTop = 1): THREE.Mesh {
  const geometry = new THREE.BoxGeometry(16, 16, 16);
  const material = new THREE.MeshLambertMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.05,
    opacity: 0.92,
    side: THREE.DoubleSide,
    color: new THREE.Color(shadeTop, shadeTop, shadeTop),
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(8, 8, 8);
  return mesh;
}

export async function buildFluidPreview(layout: VanillaLayout, spec: PreviewSpec, mode: PreviewMode): Promise<BuiltModel> {
  const group = new THREE.Group();
  const textures: LoadedTexture[] = [];
  const missing: string[] = [];

  if (spec.kind === "fire" || spec.id === "nether_portal") {
    const state = await loadBlockstate(layout, spec.id);
    const applies = selectBlockModels(spec.id, state);
    for (const apply of applies) {
      const built = await buildBlockModel(layout, apply, mode);
      group.add(built.group);
      textures.push(...built.textures);
      missing.push(...built.missing);
    }
    if (group.children.length) return { group, textures, missing };
  }

  const stillId = spec.still || (spec.id === "lava" ? "block/lava_still" : `block/${spec.id}`);
  const still = await loadPreviewTexture(layout, stillId, mode);
  if (!still) {
    missing.push(stillId);
    return { group, textures, missing };
  }
  textures.push(still);
  group.add(cubeMesh(still.texture));
  return { group, textures, missing };
}

export async function buildFeaturePreview(layout: VanillaLayout, spec: PreviewSpec, mode: PreviewMode): Promise<BuiltModel> {
  const group = new THREE.Group();
  const textures: LoadedTexture[] = [];
  const missing: string[] = [];
  const blocks = spec.blocks?.length ? spec.blocks : [spec.id];
  for (let i = 0; i < blocks.length; i++) {
    const blockId = blocks[i];
    const state = await loadBlockstate(layout, blockId);
    const applies = selectBlockModels(blockId, state);
    const piece = new THREE.Group();
    for (const apply of applies) {
      const built = await buildBlockModel(layout, apply, mode);
      piece.add(built.group);
      textures.push(...built.textures);
      missing.push(...built.missing);
    }
    piece.position.y = i * 16;
    group.add(piece);
  }
  return { group, textures, missing };
}
