import * as THREE from "three";
import { fetchJson } from "./fetch";
import { buildBlockModel, isGeneratedModel, resolveBlockModel, type BuiltModel } from "./block-model";
import { buildSkullPreview } from "./entity";
import { itemDefinitionUrl, stripNamespace, type VanillaLayout } from "./paths";
import { loadPreviewTexture, readTexturePixels } from "./texture";
import type { ItemDefinitionJson, ItemModelRef, PreviewMode } from "./types";

function firstModelId(ref: ItemModelRef | undefined): { model?: string; special?: ItemModelRef } {
  if (!ref) return {};
  if (typeof ref.model === "string" && (!ref.type || ref.type === "minecraft:model" || ref.type === "model")) {
    return { model: ref.model };
  }
  if (ref.type === "minecraft:special" || ref.type === "special") {
    const nested = typeof ref.model === "object" ? ref.model : undefined;
    return { special: { ...ref, kind: ref.kind || nested?.kind }, model: ref.base };
  }
  if (ref.type === "minecraft:select" || ref.type === "select") return firstModelId(ref.fallback) ;
  if (ref.type === "minecraft:condition" || ref.type === "condition") return firstModelId(ref.fallback);
  if (ref.type === "minecraft:composite" || ref.type === "composite") return firstModelId(ref.models?.[0] ?? ref.fallback);
  if (typeof ref.model === "object") return firstModelId(ref.model);
  if (typeof ref.model === "string") return { model: ref.model };
  return {};
}

export async function resolveItemModelId(layout: VanillaLayout, itemId: string): Promise<{ modelId: string; special?: ItemModelRef }> {
  const definition = await fetchJson<ItemDefinitionJson>(itemDefinitionUrl(layout, itemId));
  const picked = firstModelId(definition?.model);
  if (picked.special) return { modelId: picked.model || `item/${itemId}`, special: picked.special };
  if (picked.model) return { modelId: picked.model };
  return { modelId: `item/${itemId}` };
}

function opaque(data: Uint8ClampedArray, width: number, x: number, y: number): boolean {
  if (x < 0 || y < 0 || x >= width) return false;
  const i = (y * width + x) * 4;
  return data[i + 3] > 16;
}

export async function buildGeneratedItem(
  layout: VanillaLayout,
  textures: Record<string, string>,
  mode: PreviewMode,
): Promise<BuiltModel> {
  const group = new THREE.Group();
  const loadedTextures = [];
  const missing: string[] = [];
  const layers = Object.keys(textures)
    .filter((key) => key.startsWith("layer"))
    .sort();
  const layerIds = layers.length ? layers.map((key) => textures[key]) : [textures.layer0 || textures.particle || ""];

  for (const textureRef of layerIds) {
    const textureId = stripNamespace(textureRef.replace(/^#/, ""));
    if (!textureId) continue;
    const loaded = await loadPreviewTexture(layout, textureId, mode);
    const pixels = await readTexturePixels(layout, textureId, mode);
    if (!loaded || !pixels) {
      missing.push(textureId);
      continue;
    }
    loadedTextures.push(loaded);
    group.add(extrudeSprite(pixels.data, pixels.width, pixels.height, loaded.texture));
  }

  return { group, textures: loadedTextures, missing };
}

function extrudeSprite(data: Uint8ClampedArray, width: number, height: number, texture: THREE.Texture): THREE.Group {
  const group = new THREE.Group();
  const sx = 16 / width;
  const sy = 16 / height;
  const thickness = Math.max(sx, 0.8);
  const material = new THREE.MeshLambertMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.1,
    side: THREE.DoubleSide,
  });

  const positions: number[] = [];
  const uvs: number[] = [];
  const normals: number[] = [];

  const pushQuad = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    d: [number, number, number],
    uv: [number, number, number, number],
    normal: [number, number, number],
  ) => {
    const verts = [a, b, c, a, c, d];
    const uvCorners = [
      [uv[0], uv[3]],
      [uv[2], uv[3]],
      [uv[2], uv[1]],
      [uv[0], uv[1]],
    ];
    const uvOrder = [0, 1, 2, 0, 2, 3];
    for (let i = 0; i < 6; i++) {
      const v = verts[i];
      positions.push(v[0], v[1], v[2]);
      normals.push(normal[0], normal[1], normal[2]);
      uvs.push(uvCorners[uvOrder[i]][0], uvCorners[uvOrder[i]][1]);
    }
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!opaque(data, width, x, y)) continue;
      const x0 = x * sx - 8;
      const x1 = (x + 1) * sx - 8;
      const y1 = 16 - y * sy;
      const y0 = 16 - (y + 1) * sy;
      const z0 = -thickness / 2;
      const z1 = thickness / 2;
      const u0 = x / width;
      const u1 = (x + 1) / width;
      const v0 = y / height;
      const v1 = (y + 1) / height;
      pushQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [u0, v0, u1, v1], [0, 0, 1]);
      pushQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [u1, v0, u0, v1], [0, 0, -1]);
      if (!opaque(data, width, x - 1, y)) {
        pushQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [u0, v0, u0, v1], [-1, 0, 0]);
      }
      if (!opaque(data, width, x + 1, y)) {
        pushQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [u1, v0, u1, v1], [1, 0, 0]);
      }
      if (!opaque(data, width, x, y - 1)) {
        pushQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [u0, v0, u1, v0], [0, 1, 0]);
      }
      if (!opaque(data, width, x, y + 1)) {
        pushQuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [u0, v1, u1, v1], [0, -1, 0]);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  group.add(new THREE.Mesh(geometry, material));
  return group;
}

export async function buildItemPreview(layout: VanillaLayout, itemId: string, mode: PreviewMode): Promise<BuiltModel> {
  const { modelId, special } = await resolveItemModelId(layout, itemId);
  if (special?.kind) {
    return buildSkullPreview(layout, special.kind, mode);
  }
  const resolved = await resolveBlockModel(layout, modelId);
  if (isGeneratedModel(resolved) || (resolved && resolved.elements.length === 0 && resolved.textures.layer0)) {
    return buildGeneratedItem(layout, resolved?.textures ?? { layer0: `item/${itemId}` }, mode);
  }
  if (resolved && resolved.elements.length > 0) {
    return buildBlockModel(layout, { model: modelId }, mode);
  }
  const generated = await buildGeneratedItem(layout, { layer0: `item/${itemId}` }, mode);
  if (generated.group.children.length) return generated;
  return buildBlockModel(layout, { model: `block/${itemId}` }, mode);
}
