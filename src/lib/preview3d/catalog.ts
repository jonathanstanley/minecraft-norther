import type { PreviewKind, PreviewLayer, PreviewSpec, VanillaManifest, VanillaPreviewRecord } from "./types";

const ASSET_ID_OVERRIDES: Record<string, string> = {
  "the-nether": "nether",
  "block-of-quartz": "quartz_block",
  "smooth-quartz-block": "smooth_quartz",
  "block-of-netherite": "netherite_block",
  "monster-spawner": "spawner",
  "nether-portal": "nether_portal",
  "lava-sea": "lava",
  "hidden-lava": "lava",
  delta: "lava",
  "glowstone-blob": "glowstone",
  "basalt-pillar": "basalt",
};

const FEATURE_BLOCKS: Record<string, string[]> = {
  "huge-crimson-fungus": ["crimson_stem", "nether_wart_block", "shroomlight"],
  "huge-warped-fungus": ["warped_stem", "warped_wart_block", "shroomlight"],
  "basalt-pillar": ["basalt", "basalt", "basalt"],
  "glowstone-blob": ["glowstone"],
};

const MOB_MODEL: Record<string, string> = {
  "camel-husk": "camel",
  "tropical-fish": "tropical_fish_small",
};

const MOB_TEXTURE: Record<string, string> = {
  allay: "entity/allay/allay",
  armadillo: "entity/armadillo/armadillo",
  axolotl: "entity/axolotl/axolotl_lucy",
  bat: "entity/bat/bat",
  camel: "entity/camel/camel",
  "camel-husk": "entity/camel/camel_husk",
  cat: "entity/cat/cat_tabby",
  chicken: "entity/chicken/chicken_temperate",
  cod: "entity/fish/cod",
  "copper-golem": "entity/copper_golem/copper_golem",
  cow: "entity/cow/cow_temperate",
  donkey: "entity/horse/donkey",
  frog: "entity/frog/frog_temperate",
  "glow-squid": "entity/squid/glow_squid",
  "happy-ghast": "entity/ghast/happy_ghast",
  horse: "entity/horse/horse_brown",
  mooshroom: "entity/cow/mooshroom_red",
  mule: "entity/horse/mule",
  ocelot: "entity/cat/ocelot",
  parrot: "entity/parrot/parrot_red_blue",
  pig: "entity/pig/pig_temperate",
  rabbit: "entity/rabbit/rabbit_brown",
  salmon: "entity/fish/salmon",
  sheep: "entity/sheep/sheep",
  "skeleton-horse": "entity/horse/horse_skeleton",
  sniffer: "entity/sniffer/sniffer",
  "snow-golem": "entity/snow_golem/snow_golem",
  squid: "entity/squid/squid",
  strider: "entity/strider/strider",
  "sulfur-cube": "entity/sulfur_cube/sulfur_cube_outer",
  tadpole: "entity/tadpole/tadpole",
  "tropical-fish": "entity/fish/tropical_a",
  turtle: "entity/turtle/turtle",
  villager: "entity/villager/villager",
  "wandering-trader": "entity/wandering_trader/wandering_trader",
  "zombie-horse": "entity/horse/horse_zombie",
  bee: "entity/bee/bee",
  "cave-spider": "entity/spider/cave_spider",
  dolphin: "entity/dolphin/dolphin",
  drowned: "entity/zombie/drowned",
  enderman: "entity/enderman/enderman",
  fox: "entity/fox/fox",
  goat: "entity/goat/goat",
  ghast: "entity/ghast/ghast",
  hoglin: "entity/hoglin/hoglin",
  "iron-golem": "entity/iron_golem/iron_golem",
  llama: "entity/llama/llama_creamy",
  guardian: "entity/guardian/guardian",
  nautilus: "entity/nautilus/nautilus",
  panda: "entity/panda/panda",
  piglin: "entity/piglin/piglin",
  "polar-bear": "entity/bear/polarbear",
  pufferfish: "entity/fish/pufferfish",
  spider: "entity/spider/spider",
  "trader-llama": "entity/llama/llama_creamy",
  wolf: "entity/wolf/wolf",
  "zombie-nautilus": "entity/nautilus/zombie_nautilus",
  "zombified-piglin": "entity/piglin/zombified_piglin",
  blaze: "entity/blaze/blaze",
  bogged: "entity/skeleton/bogged",
  breeze: "entity/breeze/breeze",
  creaking: "entity/creaking/creaking",
  creeper: "entity/creeper/creeper",
  "elder-guardian": "entity/guardian/guardian_elder",
  endermite: "entity/endermite/endermite",
  evoker: "entity/illager/evoker",
  frostbite: "entity/zombie/frostbite",
  husk: "entity/zombie/husk",
  "magma-cube": "entity/slime/magmacube",
  parched: "entity/skeleton/parched",
  phantom: "entity/phantom/phantom",
  "piglin-brute": "entity/piglin/piglin_brute",
  pillager: "entity/illager/pillager",
  ravager: "entity/illager/ravager",
  shulker: "entity/shulker/shulker",
  silverfish: "entity/silverfish/silverfish",
  skeleton: "entity/skeleton/skeleton",
  slime: "entity/slime/slime",
  stray: "entity/skeleton/stray",
  vex: "entity/illager/vex",
  vindicator: "entity/illager/vindicator",
  warden: "entity/warden/warden",
  witch: "entity/witch/witch",
  "wither-skeleton": "entity/skeleton/wither_skeleton",
  zoglin: "entity/hoglin/zoglin",
  zombie: "entity/zombie/zombie",
  "zombie-villager": "entity/zombie_villager/zombie_villager",
  "ender-dragon": "entity/enderdragon/dragon",
  wither: "entity/wither/wither",
};

const MOB_LAYERS: Record<string, PreviewLayer[]> = {
  sheep: [{ model: "minecraft:sheep#wool", texture: "entity/sheep/sheep_wool" }],
  slime: [{ model: "minecraft:slime#outer", texture: "entity/slime/slime" }],
  drowned: [{ model: "minecraft:drowned#outer", texture: "entity/zombie/drowned_outer_layer" }],
  stray: [{ model: "minecraft:stray#outer", texture: "entity/skeleton/stray_overlay" }],
  bogged: [{ model: "minecraft:bogged#outer", texture: "entity/skeleton/bogged_overlay" }],
  frostbite: [{ model: "minecraft:frostbite#outer", texture: "entity/zombie/frostbite_outer_layer" }],
  breeze: [
    { model: "minecraft:breeze#wind", texture: "entity/breeze/breeze_wind" },
    { model: "minecraft:breeze#eyes", texture: "entity/breeze/breeze_eyes" },
  ],
  "copper-golem": [{ model: "minecraft:copper_golem#eyes", texture: "entity/copper_golem/copper_golem_eyes" }],
  "sulfur-cube": [{ model: "minecraft:sulfur_cube#inner", texture: "entity/sulfur_cube/sulfur_cube_inner" }],
  "tropical-fish": [{ model: "minecraft:tropical_fish_small#pattern", texture: "entity/fish/tropical_a_pattern_1" }],
  warden: [
    { model: "minecraft:warden#bioluminescent", texture: "entity/warden/warden_bioluminescent_layer" },
    { model: "minecraft:warden#heart", texture: "entity/warden/warden_heart" },
  ],
};

const VARIANT_TEXTURE: Record<string, string> = {
  "angry-wolf": "entity/wolf/wolf_angry",
  "wolf-angry": "entity/wolf/wolf_angry",
  "angry-bee": "entity/bee/bee_angry",
  "bee-angry": "entity/bee/bee_angry",
  "angry-enderman": "entity/enderman/enderman",
  "enderman-angry": "entity/enderman/enderman",
  "iron-golem-angry": "entity/iron_golem/iron_golem",
  "angry-iron-golem": "entity/iron_golem/iron_golem",
  "hoglin-angry": "entity/hoglin/hoglin",
  "angry-hoglin": "entity/hoglin/hoglin",
};

type VanillaPreviewModule = {
  previewFor?: (name: string, kind?: string) => Partial<PreviewSpec> | VanillaPreviewRecord | undefined;
  vanillaPreviewForAsset?: (current: string) => VanillaPreviewRecord | undefined;
  vanillaPreviewForMob?: (current: string) => VanillaPreviewRecord | undefined;
  vanillaPreviewAssets?: VanillaPreviewRecord[];
  vanillaPreviewMobs?: VanillaPreviewRecord[];
  vanillaPreview?: Record<string, Partial<PreviewSpec>>;
  assets?: Record<string, Partial<PreviewSpec>>;
  mobs?: Record<string, Partial<PreviewSpec>>;
  default?: Record<string, Partial<PreviewSpec>> | ((name: string) => Partial<PreviewSpec> | undefined);
};

const previewModules = import.meta.glob("../../data/vanilla-preview.ts", { eager: true }) as Record<
  string,
  VanillaPreviewModule
>;

export function catalogSlug(name: string): string {
  return name.toLowerCase().replaceAll(" ", "-").replaceAll("'", "");
}

export function vanillaIdFromSlug(slug: string): string {
  return ASSET_ID_OVERRIDES[slug] ?? slug.replaceAll("-", "_");
}

function textureIdFromPath(path: string): string {
  return path
    .replace(/^.*textures\//, "")
    .replace(/\.png$/i, "")
    .replace(/^minecraft:/, "");
}

function pickPrimaryTexture(textures: string[] | undefined, preview?: string): string | undefined {
  if (!textures?.length) return undefined;
  const ids = textures.map(textureIdFromPath);
  if (preview === "block" || preview === "fluid") {
    const still = ids.find((id) => id.endsWith("_still") || id.includes("lava_still") || id.includes("water_still"));
    if (still) return still;
  }
  const adult = ids.filter(
    (id) =>
      !/(^|\/|_)baby($|_)/.test(id) &&
      !/crackiness|stinger|nectar|_eyes$|overlay|pattern_|_armor$|small$/.test(id),
  );
  const entity = adult.find((id) => id.startsWith("entity/"));
  if (preview === "item" && entity) return entity;
  const outer = adult.find((id) => id.includes("outer"));
  if (outer) return outer;
  const body = adult.find((id) => id.includes("/llama/") || id.startsWith("entity/llama/"));
  if (body) return body;
  return adult[0] ?? ids[0];
}

function recordToSpec(record: VanillaPreviewRecord): Partial<PreviewSpec> {
  const vanillaId = (record.vanillaId ?? record.slug).replace(/^minecraft:/, "");
  const preview = record.preview ?? record.kind;
  const texture = pickPrimaryTexture(record.textures, preview);
  const kind =
    preview === "scene"
      ? "scene"
      : preview === "entity" || record.kind === "mob"
        ? "entity"
        : preview === "item"
          ? "item"
          : vanillaId === "lava" || vanillaId === "water"
            ? "fluid"
            : vanillaId === "fire" || vanillaId === "soul_fire"
              ? "fire"
              : "block";
  const model =
    record.model && !record.model.includes("/") && !record.model.endsWith(".json") ? record.model : undefined;
  return {
    kind,
    id: vanillaId,
    name: record.current,
    slug: record.slug,
    model,
    texture,
    still: texture,
  };
}

function findRecord(records: VanillaPreviewRecord[] | undefined, slug: string, name: string): VanillaPreviewRecord | undefined {
  return records?.find((record) => record.slug === slug || record.current === name);
}

function siblingPreview(slug: string, name: string): Partial<PreviewSpec> | undefined {
  for (const mod of Object.values(previewModules)) {
    const fromFn = mod.vanillaPreviewForAsset?.(name) ?? mod.vanillaPreviewForMob?.(name) ?? mod.previewFor?.(name) ?? mod.previewFor?.(slug);
    if (fromFn && "preview" in fromFn) return recordToSpec(fromFn as VanillaPreviewRecord);
    if (fromFn) return fromFn as Partial<PreviewSpec>;
    const fromList =
      findRecord(mod.vanillaPreviewAssets, slug, name) ?? findRecord(mod.vanillaPreviewMobs, slug, name);
    if (fromList) return recordToSpec(fromList);
    const table = mod.vanillaPreview ?? mod.assets ?? mod.mobs;
    if (table?.[slug] || table?.[name]) return table[slug] ?? table[name];
    if (mod.default && typeof mod.default === "object") {
      const hit = mod.default[slug] ?? mod.default[name];
      if (hit) return hit;
    }
    if (typeof mod.default === "function") {
      const hit = mod.default(name) ?? mod.default(slug);
      if (hit) return hit;
    }
  }
  return undefined;
}

function manifestPreview(manifest: VanillaManifest | null, slug: string, name: string): Partial<PreviewSpec> | undefined {
  if (!manifest) return undefined;
  if (Array.isArray(manifest)) {
    const record = findRecord(manifest, slug, name);
    return record ? recordToSpec(record) : undefined;
  }
  return (
    manifest.entries?.[slug] ??
    manifest.entries?.[name] ??
    manifest.assets?.[slug] ??
    manifest.assets?.[name] ??
    manifest.mobs?.[slug] ??
    manifest.mobs?.[name]
  );
}

function kindFromHint(kind?: string, slug?: string): PreviewKind {
  const value = (kind ?? "").toLowerCase();
  if (value === "place" || value === "biome" || value === "structure" || value === "scene") return "scene";
  if (value === "fluid") {
    if (slug === "fire" || slug === "soul-fire") return "fire";
    return "fluid";
  }
  if (value === "fire") return "fire";
  if (value === "item") return "item";
  if (value === "entity" || value === "mob") return "entity";
  if (value === "feature") return "feature";
  if (value === "block") return "block";
  return "block";
}

function fluidTextures(id: string): { still?: string; flow?: string } {
  if (id === "lava") return { still: "block/lava_still", flow: "block/lava_flow" };
  if (id === "water") return { still: "block/water_still", flow: "block/water_flow" };
  if (id === "nether_portal") return { still: "block/nether_portal" };
  if (id === "fire") return { still: "block/fire_0", flow: "block/fire_1" };
  if (id === "soul_fire") return { still: "block/soul_fire_0", flow: "block/soul_fire_1" };
  return {};
}

export function resolvePreviewSpec(input: {
  kind?: string;
  id?: string;
  name?: string;
  slug?: string;
  variant?: string;
  fallback?: string;
  manifest?: VanillaManifest | null;
}): PreviewSpec {
  const name = input.name || input.id || input.slug || "unknown";
  const variant = input.variant || "";
  const slug = input.slug || catalogSlug(variant || name);
  const lookupName = variant ? variant.replaceAll("-", " ") : name;
  const merged = {
    ...siblingPreview(catalogSlug(name), name),
    ...manifestPreview(input.manifest ?? null, catalogSlug(name), name),
    ...(variant ? siblingPreview(slug, lookupName) : {}),
    ...(variant ? manifestPreview(input.manifest ?? null, slug, lookupName) : {}),
  };
  const kind = kindFromHint(merged.kind || input.kind, slug);
  const id = (merged.id || input.id?.replaceAll("-", "_") || vanillaIdFromSlug(catalogSlug(name))).replace(/^minecraft:/, "");

  if (kind === "scene") {
    return { kind, id, name, slug, fallback: input.fallback ?? merged.fallback };
  }

  if (kind === "entity" || input.kind === "mob" || MOB_TEXTURE[catalogSlug(name)] || MOB_TEXTURE[slug]) {
    const baseSlug = catalogSlug(name);
    const texture =
      merged.texture ||
      VARIANT_TEXTURE[variant] ||
      VARIANT_TEXTURE[slug] ||
      MOB_TEXTURE[slug] ||
      MOB_TEXTURE[baseSlug] ||
      `entity/${id}/${id}`;
    const modelName = MOB_MODEL[baseSlug] || id;
    return {
      kind: "entity",
      id: modelName,
      name,
      slug: baseSlug,
      model: merged.model || `minecraft:${modelName}#main`,
      texture,
      layers: merged.layers || MOB_LAYERS[baseSlug] || MOB_LAYERS[slug],
      fallback: input.fallback ?? merged.fallback,
    };
  }

  if (kind === "feature") {
    if (slug === "lava-sea" || slug === "hidden-lava" || slug === "delta" || id === "lava") {
      return {
        kind: "fluid",
        id: "lava",
        name,
        slug,
        ...fluidTextures("lava"),
        fallback: input.fallback ?? merged.fallback,
      };
    }
    return {
      kind: "feature",
      id,
      name,
      slug,
      blocks: merged.blocks || FEATURE_BLOCKS[slug] || [id],
      fallback: input.fallback ?? merged.fallback,
    };
  }

  if (kind === "fluid" || kind === "fire") {
    return {
      kind,
      id,
      name,
      slug,
      ...fluidTextures(id),
      fallback: input.fallback ?? merged.fallback,
    };
  }

  return {
    kind,
    id,
    name,
    slug,
    model: merged.model,
    texture: merged.texture,
    fallback: input.fallback ?? merged.fallback,
  };
}
