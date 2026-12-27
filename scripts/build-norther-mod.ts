import { mkdirSync, rmSync, writeFileSync } from "fs";
import { droppedNames } from "../src/data/mobs";
import { vanillaPreviewForMob } from "../src/data/vanilla-preview";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const stage = `${root}/pack/norther-mod`;
const out = `${root}/pack/norther.hmod`;
const entityTypes = droppedNames.map((name) => {
  const id = vanillaPreviewForMob(name)?.vanillaId;
  if (!id) throw new Error(`No vanilla id for dropped mob ${name}`);
  return id;
});

function writeJson(path: string, value: unknown) {
  mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

rmSync(stage, { recursive: true, force: true });
mkdirSync(`${stage}/data/norther/neoforge/biome_modifier`, { recursive: true });
mkdirSync(`${stage}/data/norther/function`, { recursive: true });
mkdirSync(`${stage}/data/norther/tags/entity_type`, { recursive: true });
mkdirSync(`${stage}/data/minecraft/tags/function`, { recursive: true });

writeFileSync(
  `${stage}/horizon-mod.toml`,
  `id = "norther"
name = "Norther"
version = "0.2.1"
api = "0.2"
capabilities = ["registries"]
description = "Removes dropped Norther mobs and keeps night hostiles rare."
`,
);

writeJson(`${stage}/data/norther/tags/entity_type/dropped.json`, { values: entityTypes });
writeFileSync(`${stage}/data/norther/function/load.mcfunction`, "scoreboard objectives add norther dummy\n");
writeFileSync(
  `${stage}/data/norther/function/tick.mcfunction`,
  [
    "kill @e[type=#norther:dropped]",
    "function norther:cap_night",
    "",
  ].join("\n"),
);
writeFileSync(
  `${stage}/data/norther/function/cap_night.mcfunction`,
  [
    "execute store result score #creepers norther if entity @e[type=minecraft:creeper]",
    "execute if score #creepers norther matches 5.. run function norther:cull_creeper",
    "execute store result score #endermen norther if entity @e[type=minecraft:enderman]",
    "execute if score #endermen norther matches 4.. run function norther:cull_enderman",
    "execute store result score #witches norther if entity @e[type=minecraft:witch]",
    "execute if score #witches norther matches 3.. run function norther:cull_witch",
    "execute store result score #slimes norther if entity @e[type=minecraft:slime]",
    "execute if score #slimes norther matches 4.. run function norther:cull_slime",
    "",
  ].join("\n"),
);
writeFileSync(
  `${stage}/data/norther/function/cull_creeper.mcfunction`,
  [
    "kill @e[type=minecraft:creeper,limit=1,sort=random]",
    "execute store result score #creepers norther if entity @e[type=minecraft:creeper]",
    "execute if score #creepers norther matches 5.. run function norther:cull_creeper",
    "",
  ].join("\n"),
);
writeFileSync(
  `${stage}/data/norther/function/cull_enderman.mcfunction`,
  [
    "kill @e[type=minecraft:enderman,limit=1,sort=random]",
    "execute store result score #endermen norther if entity @e[type=minecraft:enderman]",
    "execute if score #endermen norther matches 4.. run function norther:cull_enderman",
    "",
  ].join("\n"),
);
writeFileSync(
  `${stage}/data/norther/function/cull_witch.mcfunction`,
  [
    "kill @e[type=minecraft:witch,limit=1,sort=random]",
    "execute store result score #witches norther if entity @e[type=minecraft:witch]",
    "execute if score #witches norther matches 3.. run function norther:cull_witch",
    "",
  ].join("\n"),
);
writeFileSync(
  `${stage}/data/norther/function/cull_slime.mcfunction`,
  [
    "kill @e[type=minecraft:slime,limit=1,sort=random]",
    "execute store result score #slimes norther if entity @e[type=minecraft:slime]",
    "execute if score #slimes norther matches 4.. run function norther:cull_slime",
    "",
  ].join("\n"),
);
writeJson(`${stage}/data/minecraft/tags/function/tick.json`, { values: ["norther:tick"] });
writeJson(`${stage}/data/minecraft/tags/function/load.json`, { values: ["norther:load"] });

for (const [name, biomes] of [
  ["remove_dropped_overworld", "#minecraft:is_overworld"],
  ["remove_dropped_nether", "#minecraft:is_nether"],
  ["remove_dropped_end", "#minecraft:is_end"],
] as const) {
  writeJson(`${stage}/data/norther/neoforge/biome_modifier/${name}.json`, {
    type: "neoforge:remove_spawns",
    biomes,
    entity_types: entityTypes,
  });
}

const models = Bun.spawnSync(["bun", `${root}/scripts/make-cuttlefish-models.ts`], {
  stdout: "inherit",
  stderr: "inherit",
});
if (models.exitCode !== 0) throw new Error("make-cuttlefish-models failed");

rmSync(out, { force: true });
const zip = Bun.spawnSync(["zip", "-r", "-q", out, "."], { cwd: stage });
if (zip.exitCode !== 0) throw new Error("zip failed for norther.hmod");

console.log(JSON.stringify({ out, entityTypes }, null, 2));
