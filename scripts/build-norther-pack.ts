import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { assets, isRenamed as assetRenamed, hasNewLook } from "../src/data/assets";
import { deathMessages } from "../src/data/deaths";
import { advancements } from "../src/data/advancements";
import { effects } from "../src/data/effects";
import { screens } from "../src/data/screens";
import { subtitles } from "../src/data/subtitles";
import { droppedNames, isRenamed as mobRenamed, mobs } from "../src/data/mobs";
import { vanillaPreviewForAsset, vanillaPreviewForMob } from "../src/data/vanilla-preview";
import { writeNortherTitle } from "./build-norther-title";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const vanillaLangPath =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-24-ee172b7/.local/horizon-client/26.4.1/assets/minecraft/lang/en_us.json";
const vanillaData =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-24-ee172b7/.local/horizon-client/26.4.1/data/minecraft";
const resourceRoot = `${root}/pack/norther-resource`;
const dataRoot = `${root}/pack/norther-data`;
const proposedRoot = `${root}/public/vanilla/proposed`;

const droppedIds = new Set(
  droppedNames
    .map((name) => vanillaPreviewForMob(name)?.vanillaId)
    .filter((id): id is string => Boolean(id)),
);

function writeJson(path: string, value: unknown) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

function copyTree(src: string, dest: string) {
  if (!existsSync(src)) return 0;
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
  return 1;
}

function netherToNorther(text: string) {
  return text
    .replaceAll("Netherite", "Northerite")
    .replaceAll("Netherrack", "Northerrack")
    .replaceAll("The Nether", "The Norther")
    .replaceAll("Nether", "Norther");
}

function langKeysForId(id: string) {
  const path = id.replace(/^minecraft:/, "");
  return [`block.minecraft.${path}`, `item.minecraft.${path}`, `biome.minecraft.${path}`, `entity.minecraft.${path}`];
}

function buildLang() {
  const vanilla = JSON.parse(readFileSync(vanillaLangPath, "utf8")) as Record<string, string>;
  const next: Record<string, string> = {};

  for (const [key, value] of Object.entries(vanilla)) {
    if (typeof value === "string" && /Nether|nether/.test(value)) {
      next[key] = netherToNorther(value);
    }
  }

  for (const asset of assets) {
    if (!assetRenamed(asset) && asset.proposed !== "The Norther") continue;
    if (asset.kind === "Feature" || asset.kind === "Biome" || asset.kind === "Structure" || asset.kind === "Place") continue;
    const preview = vanillaPreviewForAsset(asset.current);
    const proposed = asset.proposed || netherToNorther(asset.current);
    if (!preview) continue;
    for (const key of langKeysForId(preview.vanillaId)) {
      if (vanilla[key]) next[key] = proposed;
    }
    if (asset.current === "The Nether") {
      next["advancements.nether.root.title"] = "Norther";
    }
  }

  for (const mob of mobs) {
    if (!mobRenamed(mob)) continue;
    const preview = vanillaPreviewForMob(mob.current);
    if (!preview) continue;
    const key = `entity.minecraft.${preview.vanillaId.replace(/^minecraft:/, "")}`;
    if (vanilla[key]) next[key] = mob.proposed;
  }

  for (const row of deathMessages) {
    if (row.next !== row.vanilla) next[row.key] = row.next;
  }

  const wording = [...advancements, ...subtitles, ...effects, ...screens];
  const byVanilla = new Map<string, string[]>();
  for (const [key, value] of Object.entries(vanilla)) {
    if (typeof value !== "string") continue;
    const list = byVanilla.get(value) ?? [];
    list.push(key);
    byVanilla.set(value, list);
  }
  for (const row of wording) {
    if (row.next === row.vanilla) continue;
    for (const key of byVanilla.get(row.vanilla) ?? []) {
      next[key] = row.next;
    }
  }

  writeJson(`${resourceRoot}/assets/minecraft/lang/en_us.json`, next);
  return Object.keys(next).length;
}

function stripDropped(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value
      .map(stripDropped)
      .filter((entry) => {
        if (!entry || typeof entry !== "object") return true;
        const type = (entry as { type?: string }).type;
        return !type || !droppedIds.has(type);
      });
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (droppedIds.has(key)) continue;
      out[key] = stripDropped(child);
    }
    return out;
  }
  return value;
}

function buildDatapack() {
  const biomeDir = `${vanillaData}/worldgen/biome`;
  let biomes = 0;
  for (const name of readdirSync(biomeDir)) {
    if (!name.endsWith(".json")) continue;
    const json = JSON.parse(readFileSync(join(biomeDir, name), "utf8"));
    const next = stripDropped(json) as Record<string, unknown>;
    const natural = ((next.attributes ?? {}) as Record<string, unknown>)["minecraft:gameplay/natural_mob_spawns"] as
      | { argument?: { spawn_costs?: Record<string, unknown>; spawns_by_category?: Record<string, { type: string; weight: number; count: unknown }[]> } }
      | undefined;
    const monsters = natural?.argument?.spawns_by_category?.monster;
    if (monsters) {
      for (const spawn of monsters) {
        if (spawn.type === "minecraft:creeper") {
          spawn.weight = 6;
          spawn.count = 1;
        }
        if (spawn.type === "minecraft:slime") {
          spawn.weight = 18;
          spawn.count = 2;
        }
      }
      if (natural?.argument) {
        natural.argument.spawn_costs = {
          ...(natural.argument.spawn_costs ?? {}),
          "minecraft:creeper": { charge: 0.7, energy_budget: 0.12 },
        };
      }
    }
    if (name === "nether_wastes.json" || name === "soul_sand_valley.json" || name === "crimson_forest.json" || name === "warped_forest.json" || name === "basalt_deltas.json") {
      const attributes = (next.attributes ?? {}) as Record<string, unknown>;
      attributes["minecraft:visual/fog_color"] = name === "basalt_deltas.json" ? "#1d2839" : "#325682";
      next.attributes = attributes;
      const effects = (next.effects ?? {}) as Record<string, unknown>;
      effects.water_color = "#4aa8c8";
      next.effects = effects;
    }
    writeJson(`${dataRoot}/data/minecraft/worldgen/biome/${name}`, next);
    biomes += 1;
  }

  const structureDir = `${vanillaData}/worldgen/structure`;
  for (const name of readdirSync(structureDir)) {
    if (!name.endsWith(".json")) continue;
    const json = JSON.parse(readFileSync(join(structureDir, name), "utf8"));
    const next = stripDropped(json);
    if (JSON.stringify(next) !== JSON.stringify(json)) {
      writeJson(`${dataRoot}/data/minecraft/worldgen/structure/${name}`, next);
    }
  }

  const witch = JSON.parse(readFileSync(`${vanillaData}/loot_table/entities/witch.json`, "utf8"));
  witch.pools.push({
    rolls: 1,
    entries: [{ type: "minecraft:item", name: "minecraft:paper", functions: [{ function: "minecraft:set_count", count: { type: "minecraft:uniform", min: 1, max: 3 } }] }],
  });
  writeJson(`${dataRoot}/data/minecraft/loot_table/entities/witch.json`, witch);

  writeJson(`${dataRoot}/data/minecraft/recipe/string_from_white_wool.json`, {
    type: "minecraft:crafting_shapeless",
    category: "misc",
    ingredients: ["minecraft:white_wool"],
    result: { id: "minecraft:string", count: 4 },
  });

  const chicken = JSON.parse(readFileSync(`${vanillaData}/loot_table/entities/chicken.json`, "utf8"));
  chicken.pools.push({
    rolls: 1,
    entries: [{ type: "minecraft:item", name: "minecraft:bone_meal", functions: [{ function: "minecraft:set_count", count: { type: "minecraft:uniform", min: 0, max: 1 } }] }],
  });
  writeJson(`${dataRoot}/data/minecraft/loot_table/entities/chicken.json`, chicken);

  writeNortherWater();

  return biomes;
}

function replaceGeneratedLava(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(replaceGeneratedLava);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if ((key === "id" || key === "result_state" || key === "contents" || key === "blocks" || key === "default_fluid") && child === "minecraft:lava") {
        out[key] = "minecraft:water";
      } else {
        out[key] = replaceGeneratedLava(child);
      }
    }
    return out;
  }
  return value;
}

function writeNortherWater() {
  const nether = JSON.parse(readFileSync(`${vanillaData}/dimension_type/the_nether.json`, "utf8")) as {
    attributes: Record<string, unknown>;
  };
  nether.attributes["minecraft:gameplay/water_evaporates"] = false;
  writeJson(`${dataRoot}/data/minecraft/dimension_type/the_nether.json`, nether);

  writeJson(
    `${dataRoot}/data/minecraft/worldgen/noise_settings/nether.json`,
    replaceGeneratedLava(JSON.parse(readFileSync(`${vanillaData}/worldgen/noise_settings/nether.json`, "utf8"))),
  );
  writeJson(
    `${dataRoot}/data/minecraft/worldgen/material_rule/nether.json`,
    replaceGeneratedLava(JSON.parse(readFileSync(`${vanillaData}/worldgen/material_rule/nether.json`, "utf8"))),
  );

  for (const name of [
    "delta.json",
    "spring_lava_nether.json",
    "spring_nether_open.json",
    "spring_nether_closed.json",
    "small_basalt_columns.json",
    "large_basalt_columns.json",
  ]) {
    writeJson(
      `${dataRoot}/data/minecraft/worldgen/feature/${name}`,
      replaceGeneratedLava(JSON.parse(readFileSync(`${vanillaData}/worldgen/feature/${name}`, "utf8"))),
    );
  }
}

rmSync(resourceRoot, { recursive: true, force: true });
rmSync(dataRoot, { recursive: true, force: true });
mkdirSync(resourceRoot, { recursive: true });
mkdirSync(dataRoot, { recursive: true });

writeJson(`${resourceRoot}/pack.mcmeta`, {
  pack: {
    description: "Norther presentation pack for Minecraft 26.4.1",
    min_format: 104,
    max_format: 104,
  },
});
writeJson(`${dataRoot}/pack.mcmeta`, {
  pack: {
    description: "Norther gameplay notes for Minecraft 26.4.1",
    min_format: 129,
    max_format: 129,
  },
});

const textures = copyTree(`${proposedRoot}/assets`, `${resourceRoot}/assets`);
await writeNortherTitle(resourceRoot);
const mobLooks = Bun.spawnSync(["bun", `${root}/scripts/make-norther-mob-assets.ts`], {
  stdout: "inherit",
  stderr: "inherit",
});
if (mobLooks.exitCode !== 0) throw new Error("make-norther-mob-assets failed");
const langCount = buildLang();
const biomeCount = buildDatapack();
const lookCount = assets.filter(hasNewLook).length;

console.log(
  JSON.stringify(
    {
      texturesCopied: textures,
      langKeys: langCount,
      biomes: biomeCount,
      lookChangedAssets: lookCount,
      droppedIds: [...droppedIds],
    },
    null,
    2,
  ),
);
