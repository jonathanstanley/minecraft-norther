import type { PreviewMode, VanillaManifest } from "./types";
import { fetchJson, fetchOk, joinUrl, siteBase } from "./fetch";

export type VanillaLayout = {
  vanillaBase: string;
  assetsRoot: string;
  texturesRoot: string;
  entityModelsUrl: string;
  proposedRoot: string;
  manifest: VanillaManifest | null;
  present: boolean;
};

const layoutCache = new Map<string, Promise<VanillaLayout>>();

export function defaultVanillaBase(override?: string): string {
  if (override) return override.endsWith("/") ? override : `${override}/`;
  return `${siteBase()}vanilla/`;
}

async function firstExisting(urls: string[]): Promise<string | null> {
  for (const url of urls) {
    if (await fetchOk(url)) return url;
  }
  return null;
}

export function loadLayout(vanillaBase?: string): Promise<VanillaLayout> {
  const base = defaultVanillaBase(vanillaBase);
  const cached = layoutCache.get(base);
  if (cached) return cached;
  const pending = detectLayout(base);
  layoutCache.set(base, pending);
  return pending;
}

async function detectLayout(vanillaBase: string): Promise<VanillaLayout> {
  const manifest = await fetchJson<VanillaManifest>(joinUrl(vanillaBase, "manifest.json"));
  const manifestObject = manifest && !Array.isArray(manifest) ? manifest : null;
  const assetsRootHint = manifestObject?.assetsRoot || manifestObject?.root;
  const assetsCandidates = [
    assetsRootHint ? joinUrl(vanillaBase, assetsRootHint) : "",
    joinUrl(vanillaBase, "assets/minecraft/"),
    vanillaBase,
  ].filter(Boolean);

  let assetsRoot = joinUrl(vanillaBase, "assets/minecraft/");
  for (const candidate of assetsCandidates) {
    const hit = await firstExisting([
      joinUrl(candidate, "blockstates/netherrack.json"),
      joinUrl(candidate, "models/block/cube_all.json"),
      joinUrl(candidate, "models/block/netherrack.json"),
      joinUrl(candidate, "textures/block/netherrack.png"),
    ]);
    if (hit) {
      assetsRoot = candidate.endsWith("/") ? candidate : `${candidate}/`;
      break;
    }
  }

  const texturesRoot = joinUrl(assetsRoot, "textures/");
  const entityModelsUrl =
    (await firstExisting(
      [
        manifestObject?.entityModels ? joinUrl(vanillaBase, manifestObject.entityModels) : "",
        joinUrl(vanillaBase, "entity-models.json"),
        joinUrl(vanillaBase, "entity_models.json"),
        joinUrl(assetsRoot, "entity-models.json"),
      ].filter(Boolean),
    )) ?? joinUrl(vanillaBase, "entity-models.json");

  const proposedRoot = manifestObject?.proposedRoot
    ? joinUrl(vanillaBase, manifestObject.proposedRoot)
    : joinUrl(vanillaBase, "proposed/");

  const present = Boolean(
    manifest ||
      (await firstExisting([
        joinUrl(assetsRoot, "blockstates/netherrack.json"),
        joinUrl(texturesRoot, "block/netherrack.png"),
        entityModelsUrl,
      ])),
  );

  return {
    vanillaBase,
    assetsRoot: assetsRoot.endsWith("/") ? assetsRoot : `${assetsRoot}/`,
    texturesRoot,
    entityModelsUrl,
    proposedRoot: proposedRoot.endsWith("/") ? proposedRoot : `${proposedRoot}/`,
    manifest,
    present,
  };
}

export function stripNamespace(id: string): string {
  return id.replace(/^minecraft:/, "");
}

export function modelUrl(layout: VanillaLayout, modelId: string): string {
  const id = stripNamespace(modelId);
  return joinUrl(layout.assetsRoot, `models/${id}.json`);
}

export function blockstateUrl(layout: VanillaLayout, blockId: string): string {
  return joinUrl(layout.assetsRoot, `blockstates/${stripNamespace(blockId)}.json`);
}

export function itemDefinitionUrl(layout: VanillaLayout, itemId: string): string {
  return joinUrl(layout.assetsRoot, `items/${stripNamespace(itemId)}.json`);
}

export function textureRelPath(textureId: string): string {
  const id = stripNamespace(textureId).replace(/\.png$/i, "");
  return `${id}.png`;
}

export function originalTextureUrl(layout: VanillaLayout, textureId: string): string {
  return joinUrl(layout.texturesRoot, textureRelPath(textureId));
}

export function originalMcmetaUrl(layout: VanillaLayout, textureId: string): string {
  return `${originalTextureUrl(layout, textureId)}.mcmeta`;
}

function relativeFromVanilla(layout: VanillaLayout, absoluteUrl: string): string {
  if (absoluteUrl.startsWith(layout.vanillaBase)) return absoluteUrl.slice(layout.vanillaBase.length);
  const marker = "/vanilla/";
  const at = absoluteUrl.indexOf(marker);
  return at >= 0 ? absoluteUrl.slice(at + marker.length) : absoluteUrl.replace(/^\//, "");
}

export function proposedTextureCandidates(layout: VanillaLayout, textureId: string): string[] {
  const rel = textureRelPath(textureId);
  const original = originalTextureUrl(layout, textureId);
  const fromVanilla = relativeFromVanilla(layout, original);
  return [
    joinUrl(layout.proposedRoot, fromVanilla),
    joinUrl(layout.proposedRoot, `textures/${rel}`),
    joinUrl(layout.proposedRoot, rel),
    joinUrl(layout.proposedRoot, rel.replace(/^.*\//, "")),
  ];
}

export async function resolveTextureUrl(
  layout: VanillaLayout,
  textureId: string,
  mode: PreviewMode,
): Promise<{ url: string; mcmetaUrl: string; proposed: boolean } | null> {
  const original = originalTextureUrl(layout, textureId);
  const originalMeta = originalMcmetaUrl(layout, textureId);
  if (mode === "proposed") {
    for (const candidate of proposedTextureCandidates(layout, textureId)) {
      if (await fetchOk(candidate)) {
        const proposedMeta = `${candidate}.mcmeta`;
        return {
          url: candidate,
          mcmetaUrl: (await fetchOk(proposedMeta)) ? proposedMeta : originalMeta,
          proposed: true,
        };
      }
    }
  }
  if (await fetchOk(original)) {
    return { url: original, mcmetaUrl: originalMeta, proposed: false };
  }
  return null;
}
