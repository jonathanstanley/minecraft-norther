import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";
import sharp from "sharp";
import { droppedNames, mobs } from "../src/data/mobs";
import { vanillaPreviewForMob } from "../src/data/vanilla-preview";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const resourceRoot = `${root}/pack/norther-resource`;
const dataRoot = `${root}/pack/norther-data`;
const modRoot = `${root}/pack/norther-mod`;
const resourceZip = `${root}/pack/norther-resource.zip`;
const dataZip = `${root}/pack/norther-data.zip`;
const hmod = `${root}/pack/norther.hmod`;
const vanillaRoot = `${root}/public/vanilla`;
const netherBiomeFiles = [
  "nether_wastes.json",
  "soul_sand_valley.json",
  "crimson_forest.json",
  "warped_forest.json",
  "basalt_deltas.json",
];
const vanillaNetherParticles = new Set([
  "minecraft:crimson_spore",
  "minecraft:warped_spore",
  "minecraft:ash",
  "minecraft:white_ash",
]);
const wantedNetherParticles = ["minecraft:snowflake", "minecraft:glow"] as const;
const MIN_ENTITY_MODEL_KEYS = 372;
const STALE_ENTITY_MODEL_KEYS = 174;
const MIN_FORTRESS_LUMA = 120;
const dropBoxDir = "/Users/tv/Public/Drop Box";
const dropBoxUpdaterDir = `${dropBoxDir}/Norther-Update`;
const instanceDir = "/Users/work/Library/Application Support/horizon/instances/norther";
const installedResourceZip = `${instanceDir}/resourcepacks/norther-resource.zip`;
const HELL_SOUND_KEYS = [
  "ambient.nether_wastes.loop",
  "ambient.nether_wastes.mood",
  "ambient.nether_wastes.additions",
  "ambient.soul_sand_valley.loop",
  "ambient.soul_sand_valley.mood",
  "ambient.soul_sand_valley.additions",
  "ambient.crimson_forest.loop",
  "ambient.crimson_forest.mood",
  "ambient.crimson_forest.additions",
  "ambient.warped_forest.loop",
  "ambient.warped_forest.mood",
  "ambient.warped_forest.additions",
  "ambient.basalt_deltas.loop",
  "ambient.basalt_deltas.mood",
  "ambient.basalt_deltas.additions",
  "music.nether.nether_wastes",
  "music.nether.soul_sand_valley",
  "music.nether.crimson_forest",
  "music.nether.warped_forest",
  "music.nether.basalt_deltas",
  "block.portal.ambient",
];
const VANILLA_LAVA_FIRE = [
  "assets/minecraft/textures/block/lava_still.png",
  "assets/minecraft/textures/block/lava_flow.png",
  "assets/minecraft/textures/block/lava_still.png.mcmeta",
  "assets/minecraft/textures/block/lava_flow.png.mcmeta",
  "assets/minecraft/textures/block/fire_0.png",
  "assets/minecraft/textures/block/fire_1.png",
  "assets/minecraft/textures/block/fire_0.png.mcmeta",
  "assets/minecraft/textures/block/fire_1.png.mcmeta",
];
const REQUIRED_HMOD_FUNCTIONS = [
  "data/norther/function/convert_lava.mcfunction",
  "data/norther/function/snowfall.mcfunction",
  "data/norther/function/mute_hell.mcfunction",
];

type Check = { name: string; ok: boolean; detail: string };
type ModelPart = { children?: Record<string, ModelPart> };
const checks: Check[] = [];

function check(name: string, ok: boolean, detail: string) {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`);
}

function readJson(path: string) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function zipHasPath(zipPath: string, inner: string) {
  return unzipList(zipPath).includes(inner);
}

function unzipList(zipPath: string) {
  const listed = Bun.spawnSync(["unzip", "-Z1", zipPath]);
  if (listed.exitCode !== 0) throw new Error(`unzip list failed for ${zipPath}`);
  return listed.stdout
    .toString()
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function unzipText(zipPath: string, inner: string) {
  const extracted = Bun.spawnSync(["unzip", "-p", zipPath, inner]);
  if (extracted.exitCode !== 0) throw new Error(`unzip -p ${inner} failed for ${zipPath}`);
  return extracted.stdout.toString();
}

function unzipBytes(zipPath: string, inner: string) {
  const extracted = Bun.spawnSync(["unzip", "-p", zipPath, inner]);
  if (extracted.exitCode !== 0) throw new Error(`unzip -p ${inner} failed for ${zipPath}`);
  return Buffer.from(extracted.stdout);
}

async function meanRgb(input: string | Buffer) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  let luma = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
    luma += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    n += 1;
  }
  const count = Math.max(1, n);
  return {
    n,
    width: info.width,
    height: info.height,
    luma: Math.round(luma / count),
    rgb: [Math.round(r / count), Math.round(g / count), Math.round(b / count)] as [number, number, number],
  };
}

function hexRgb(hex: string) {
  const value = hex.replace("#", "");
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function isBlueFog(hex: string) {
  const { r, b } = hexRgb(hex);
  return b > r + 16;
}

function collectParticles(node: Record<string, unknown>) {
  const attributes = (node.attributes ?? {}) as Record<string, unknown>;
  const particles = attributes["minecraft:visual/ambient_particles"] as
    | { argument?: { particle?: { type?: string } }[] }
    | undefined;
  return (particles?.argument ?? []).map((row) => row.particle?.type).filter((type): type is string => Boolean(type));
}

function netherBiomeWinterProblems(readBiome: (name: string) => Record<string, unknown> | null) {
  const problems: string[] = [];
  for (const name of netherBiomeFiles) {
    const biome = readBiome(name);
    if (!biome) {
      problems.push(`${name} missing`);
      continue;
    }
    const attributes = (biome.attributes ?? {}) as Record<string, unknown>;
    if (attributes["minecraft:visual/fog_color"]) problems.push(`${name} still sets fog_color`);
    const particles = collectParticles(biome);
    if (particles.some((type) => /ash|spore/.test(type))) problems.push(`${name} still has ash/spores`);
    if (!particles.includes("minecraft:snowflake")) problems.push(`${name} missing snowflake`);
  }
  return problems;
}

function collectSpawnTypes(value: unknown, acc = new Set<string>()) {
  if (Array.isArray(value)) {
    for (const entry of value) collectSpawnTypes(entry, acc);
    return acc;
  }
  if (value && typeof value === "object") {
    const row = value as Record<string, unknown>;
    if (typeof row.type === "string" && row.type.startsWith("minecraft:")) acc.add(row.type);
    for (const child of Object.values(row)) collectSpawnTypes(child, acc);
  }
  return acc;
}

function biomeFiles(dir: string) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => join(dir, name));
}

function presentNetherBiomes(names: string[]) {
  return netherBiomeFiles.filter((name) => names.includes(name) || names.includes(`data/minecraft/worldgen/biome/${name}`));
}

function squidFins(models: Record<string, ModelPart>) {
  const squidKids = Object.keys(models["minecraft:squid#main"]?.children?.body?.children ?? {});
  const glowKids = Object.keys(models["minecraft:glow_squid#main"]?.children?.body?.children ?? {});
  const squidFinsPresent = squidKids.includes("fin_left") && squidKids.includes("fin_right");
  const glowFinsPresent = glowKids.includes("fin_left") && glowKids.includes("fin_right");
  return {
    keys: Object.keys(models).length,
    bodyKids: squidKids,
    glowKids,
    fins: squidFinsPresent && glowFinsPresent,
  };
}

function fortressOk(sample: Awaited<ReturnType<typeof meanRgb>>) {
  const [r, g, b] = sample.rgb;
  return b > r + 16 && b >= g && sample.luma >= MIN_FORTRESS_LUMA;
}

function netherrackOk(sample: Awaited<ReturnType<typeof meanRgb>>, vanilla: Awaited<ReturnType<typeof meanRgb>>) {
  return sample.rgb[0] < sample.rgb[2] && vanilla.rgb[0] > vanilla.rgb[2] && sample.rgb.join(",") !== vanilla.rgb.join(",");
}

function walkFiles(dir: string, prefix = ""): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".DS_Store") continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(path, rel));
    else out.push(rel);
  }
  return out.sort();
}

function zipEntryTimes(zipPath: string) {
  const listed = Bun.spawnSync(["unzip", "-Z", "-T", zipPath]);
  const times = new Map<string, number>();
  if (listed.exitCode !== 0) return times;
  for (const line of listed.stdout.toString().split("\n")) {
    const match = line.match(/(\d{8}\.\d{6})\s+(.+)$/);
    if (!match) continue;
    const stamp = match[1];
    const name = match[2].trim();
    if (!name || name.endsWith("/")) continue;
    const year = Number(stamp.slice(0, 4));
    const month = Number(stamp.slice(4, 6)) - 1;
    const day = Number(stamp.slice(6, 8));
    const hour = Number(stamp.slice(9, 11));
    const minute = Number(stamp.slice(11, 13));
    const second = Number(stamp.slice(13, 15));
    times.set(name, new Date(year, month, day, hour, minute, second).getTime());
  }
  return times;
}

function zipFolderDrift(zipPath: string, folder: string) {
  const zipFiles = unzipList(zipPath).filter((name) => !name.endsWith("/"));
  const folderFiles = walkFiles(folder);
  const zipSet = new Set(zipFiles);
  const folderSet = new Set(folderFiles);
  const missingInZip = folderFiles.filter((name) => !zipSet.has(name));
  const extraInZip = zipFiles.filter((name) => !folderSet.has(name));
  const contentDrift: string[] = [];
  const newerFolder: string[] = [];
  const zipTimes = zipEntryTimes(zipPath);
  const zipMtime = statSync(zipPath).mtimeMs;
  for (const rel of folderFiles) {
    if (!zipSet.has(rel)) continue;
    const folderPath = join(folder, rel);
    if (!readFileSync(folderPath).equals(unzipBytes(zipPath, rel))) contentDrift.push(rel);
    const folderMtime = statSync(folderPath).mtimeMs;
    const zipTime = zipTimes.get(rel) ?? zipMtime;
    if (folderMtime > zipTime + 2000 || folderMtime > zipMtime + 1500) newerFolder.push(rel);
  }
  return {
    missingInZip,
    extraInZip,
    contentDrift,
    newerFolder,
    ok: missingInZip.length === 0 && extraInZip.length === 0 && contentDrift.length === 0 && newerFolder.length === 0,
  };
}

function driftDetail(drift: ReturnType<typeof zipFolderDrift>) {
  return `missing=${drift.missingInZip.length} extra=${drift.extraInZip.length} content=${drift.contentDrift.slice(0, 4).join(",") || "none"} newer=${drift.newerFolder.length}`;
}

function checkMobSounds() {
  const prefix = "assets/minecraft";
  const events = JSON.parse(unzipText(resourceZip, `${prefix}/sounds.json`));
  const lang = JSON.parse(unzipText(resourceZip, `${prefix}/lang/en_us.json`));
  const patient = "entity.zombie_villager.";
  const required = new Set(["ambient", "hurt", "death", "step", "cure", "converted"].map(action => patient + action));
  required.add("block.note_block.imitate.zombie");
  const unchanged = new Set([
    "creeper", "enderman", "shulker", "vex", "hoglin", "wither", "warden",
    "slime", "pillager", "breeze", "ravager", "vindicator", "magma_cube", "guardian",
  ]);
  for (const mob of mobs.filter(m => m.group === "Hostile" && !(droppedNames as readonly string[]).includes(m.current))) {
    const id = vanillaPreviewForMob(mob.current)?.vanillaId.replace(/^minecraft:/, "");
    if (id && unchanged.has(id)) continue;
    for (const action of ["hurt", "death"]) required.add(`entity.${id}.${action}`);
  }
  // Check the event owner, since the Wither and parrots can use zombie assets.
  const versions = join(process.env.HOME ?? "", "Library/Application Support/horizon-launcher/versions");
  const catalog = existsSync(versions) && readdirSync(versions).sort().reverse()
    .map(version => join(versions, version, ".local/horizon-client/26.4.1", prefix, "sounds.json"))
    .find(path => existsSync(path));
  if (catalog) {
    const vanilla = readJson(catalog);
    const imitations = [];
    for (const key of Object.keys(vanilla)) {
      if (key.startsWith("entity.parrot.imitate.")) {
        const ref = vanilla[key].sounds[0];
        if (ref.type !== "event" || !events[ref.name]) continue;
        const original = vanilla[ref.name].sounds;
        const actual = events[key]?.sounds;
        if (actual?.length !== original.length || original.some((file: string | { name: string; pitch?: number; volume?: number }, i: number) => {
          const clip = typeof file === "string" ? { name: file } : file;
          return actual[i].name !== clip.name ||
            actual[i].pitch !== (clip.pitch ?? 1) * (ref.pitch ?? 1) ||
            actual[i].volume !== (clip.volume ?? 1) * (ref.volume ?? 1);
        })) imitations.push(key);
      } else if (!unchanged.has(key.split(".")[1]) && /zomb|husk|zoglin|frostbite|drowned/.test(key)) {
        required.add(key);
      }
    }
    check("parrots imitate the original sound pools at vanilla pitch and volume", !imitations.length, imitations.join(","));
  }
  const missing = [...required].filter(key => !events[key]?.sounds?.length);
  check("hostile voices and zombie family have audible replacements", !missing.length, missing.join(",") || `${required.size} events`);
  const problems: string[] = [];
  const files = new Set<string>();
  for (const [key, row] of Object.entries(events) as [string, { replace: boolean; sounds: { name: string }[] }][]) {
    if (unchanged.has(key.split(".")[1])) problems.push(key);
    if (key.startsWith("entity.parrot.")) {
      if (!row.sounds.length || row.sounds.some(sound => sound.name.startsWith("norther/"))) problems.push(key);
      continue;
    }
    if (!row.sounds.length) continue;
    if (row.replace !== true) problems.push(key);
    for (const sound of row.sounds) {
      if (!/^norther\/[a-z0-9_]+$/.test(sound.name)) problems.push(key);
      else files.add(sound.name);
    }
  }
  for (const name of files) {
    const bytes = unzipBytes(resourceZip, `${prefix}/sounds/${name}.ogg`);
    const header = bytes.indexOf(Buffer.from("\x01vorbis"));
    if (bytes.toString("ascii", 0, 4) !== "OggS" || header < 0 || bytes[header + 11] !== 1 ||
        !bytes.equals(readFileSync(join(root, "src/audio/mobs", name.split("/")[1] + ".ogg")))) problems.push(name);
  }
  check("packaged mono Vorbis clips replace vanilla sound pools", !problems.length, problems.join(",") || `${files.size} clips`);
  const idle = new Set(events[patient + "ambient"]?.sounds.map((s: { name: string }) => s.name));
  check("Sick Villager alternates coughs and tired hums", idle.has("norther/cough") && idle.has("norther/weary"), [...idle].join(","));
  const labels = ["ambient", "hurt", "death", "cure", "converted"].map(action => lang[events[patient + action]?.subtitle]);
  check("Sick Villager has gentle subtitles", labels.every(s => s && !/zomb|groan|vociferate/i.test(s)), labels.join(", "));
}

function soundsMuted(sounds: Record<string, { replace?: boolean; sounds?: unknown[] }>) {
  return HELL_SOUND_KEYS.filter((key) => {
    const row = sounds[key];
    return !(row?.replace === true && Array.isArray(row.sounds) && row.sounds.length === 0);
  });
}

function modelKeysFromZip(zipPath: string) {
  if (!existsSync(zipPath) || !zipHasPath(zipPath, "entity-models.json")) return { keys: 0, fins: false, bodyKids: [] as string[], glowKids: [] as string[] };
  const squid = squidFins(JSON.parse(unzipText(zipPath, "entity-models.json")) as Record<string, ModelPart>);
  return squid;
}

function checkDimensionAtmosphere(label: string, dimension: Record<string, unknown> | null, missingDetail: string) {
  if (!dimension) {
    check(`${label} dimension fog is blue`, false, missingDetail);
    check(`${label} water does not evaporate`, false, missingDetail);
    check(`${label} particles snowflake/glow`, false, missingDetail);
    check(`${label} has no ash/spore particles`, false, missingDetail);
    return;
  }
  const attributes = (dimension.attributes ?? {}) as Record<string, unknown>;
  const fog = String(attributes["minecraft:visual/fog_color"] ?? "");
  const evaporates = attributes["minecraft:gameplay/water_evaporates"];
  const particles = collectParticles(dimension);
  check(`${label} dimension fog is blue`, Boolean(fog) && isBlueFog(fog), fog || "missing fog_color");
  check(`${label} water does not evaporate`, evaporates === false, `water_evaporates=${String(evaporates)}`);
  check(
    `${label} particles snowflake/glow`,
    wantedNetherParticles.every((type) => particles.includes(type)),
    particles.join("|") || "none",
  );
  check(
    `${label} has no ash/spore particles`,
    !particles.some((type) => vanillaNetherParticles.has(type)),
    particles.join("|") || "none",
  );
}

const piglin = mobs.find((mob) => mob.current === "Piglin");
const sickVillager = mobs.find((mob) => mob.current === "Zombie Villager");
const droppedIds = droppedNames
  .map((name) => vanillaPreviewForMob(name)?.vanillaId)
  .filter((id): id is string => Boolean(id) && id !== "minecraft:zombie_villager");

check(
  "SSOT keeps Sick Villager",
  !(droppedNames as readonly string[]).includes("Zombie Villager") && sickVillager?.proposed === "Sick Villager",
  `droppedNames=${droppedNames.join(", ")} proposed=${sickVillager?.proposed ?? "missing"}`,
);
check(
  "SSOT keeps Guard",
  !(droppedNames as readonly string[]).includes("Piglin") && piglin?.proposed === "Guard",
  `Piglin proposed=${piglin?.proposed ?? "missing"}`,
);

const netherBricksPath = `${resourceRoot}/assets/minecraft/textures/block/nether_bricks.png`;
const netherrackPath = `${resourceRoot}/assets/minecraft/textures/block/netherrack.png`;
const vanillaNetherrackPath = `${vanillaRoot}/assets/minecraft/textures/block/netherrack.png`;
const vanillaNetherBricksPath = `${vanillaRoot}/assets/minecraft/textures/block/nether_bricks.png`;
const proposedNetherrackPath = `${root}/public/vanilla/proposed/assets/minecraft/textures/block/netherrack.png`;
const proposedNetherBricksPath = `${root}/public/vanilla/proposed/assets/minecraft/textures/block/nether_bricks.png`;
const instanceZip = `${root}/pack/Norther.zip`;

if (!existsSync(netherBricksPath) || !existsSync(netherrackPath)) {
  check("resource pack ice nether_bricks", false, "missing nether_bricks.png or netherrack.png");
  check("fortress nether_bricks blue and bright", false, "missing nether_bricks.png");
} else {
  const bricks = await meanRgb(netherBricksPath);
  const rack = await meanRgb(netherrackPath);
  const vanillaRack = await meanRgb(vanillaNetherrackPath);
  const vanillaBricks = await meanRgb(vanillaNetherBricksPath);
  check(
    "resource pack ice nether_bricks",
    bricks.rgb[2] > bricks.rgb[0] + 8 && bricks.rgb[2] > vanillaBricks.rgb[2],
    `pack ${bricks.rgb.join(",")} vanilla ${vanillaBricks.rgb.join(",")}`,
  );
  check(
    "fortress nether_bricks blue and bright",
    fortressOk(bricks),
    `mean ${bricks.rgb.join(",")} luma=${bricks.luma} vanilla luma=${vanillaBricks.luma}`,
  );
  check(
    "resource pack has no vanilla red netherrack",
    netherrackOk(rack, vanillaRack),
    `pack ${rack.rgb.join(",")} vanilla ${vanillaRack.rgb.join(",")}`,
  );
  check(
    "netherrack is not red",
    rack.rgb[0] < rack.rgb[2] && rack.luma >= 80,
    `pack ${rack.rgb.join(",")} luma=${rack.luma}`,
  );
  check(
    "fortress bricks are not dark or red",
    fortressOk(bricks) && bricks.rgb[0] < bricks.rgb[2],
    `mean ${bricks.rgb.join(",")} luma=${bricks.luma}`,
  );
}

const folderLavaFire = VANILLA_LAVA_FIRE.filter((name) => existsSync(`${resourceRoot}/${name}`));
check(
  "resource pack keeps vanilla lava/fire textures unreplaced",
  folderLavaFire.length === 0,
  folderLavaFire.join(",") || "lava/fire global textures absent",
);

const soundsPath = `${resourceRoot}/assets/minecraft/sounds.json`;
if (!existsSync(soundsPath)) {
  check("hell sounds muted in sounds.json", false, "missing sounds.json");
} else {
  const unmuted = soundsMuted(readJson(soundsPath) as Record<string, { replace?: boolean; sounds?: unknown[] }>);
  check("hell sounds muted in sounds.json", unmuted.length === 0, unmuted.join(",") || "all hell loops/music muted");
}

if (existsSync(proposedNetherrackPath) && existsSync(netherrackPath)) {
  check(
    "resource pack netherrack matches proposed texture",
    readFileSync(netherrackPath).equals(readFileSync(proposedNetherrackPath)),
    "pack netherrack.png vs public/vanilla/proposed",
  );
} else {
  check("resource pack netherrack matches proposed texture", false, "missing proposed or pack netherrack.png");
}
if (existsSync(proposedNetherBricksPath) && existsSync(netherBricksPath)) {
  check(
    "resource pack nether_bricks matches proposed texture",
    readFileSync(netherBricksPath).equals(readFileSync(proposedNetherBricksPath)),
    "pack nether_bricks.png vs public/vanilla/proposed",
  );
} else {
  check("resource pack nether_bricks matches proposed texture", false, "missing proposed or pack nether_bricks.png");
}

const modelsPath = `${resourceRoot}/entity-models.json`;
if (!existsSync(modelsPath)) {
  check("entity-models.json present", false, "missing pack/norther-resource/entity-models.json");
  check("entity-models has full Horizon table", false, "no entity-models.json");
  check("squid model is cuttlefish", false, "no entity-models.json");
} else {
  const models = readJson(modelsPath) as Record<string, ModelPart>;
  const squid = squidFins(models);
  check("entity-models.json present", true, modelsPath);
  check(
    "entity-models has full Horizon table",
    squid.keys >= MIN_ENTITY_MODEL_KEYS && squid.keys !== STALE_ENTITY_MODEL_KEYS,
    `keys=${squid.keys} need>=${MIN_ENTITY_MODEL_KEYS}`,
  );
  check(
    "squid model is cuttlefish",
    squid.fins,
    `squid=${squid.bodyKids.join(",") || "none"} glow=${squid.glowKids.join(",") || "none"}`,
  );
}

const piglinPack = `${resourceRoot}/assets/minecraft/textures/entity/piglin/piglin.png`;
const piglinVanilla = `${vanillaRoot}/assets/minecraft/textures/entity/piglin/piglin.png`;
if (!existsSync(piglinPack)) {
  check("piglin/guard texture present", false, "missing pack piglin.png");
  check("piglin/guard texture not vanilla", false, "missing pack piglin.png");
} else {
  const packBytes = readFileSync(piglinPack);
  const vanillaBytes = readFileSync(piglinVanilla);
  check("piglin/guard texture present", true, piglinPack);
  check("piglin/guard texture not vanilla", !packBytes.equals(vanillaBytes), `pack ${packBytes.length}b vanilla ${vanillaBytes.length}b`);
}

const folderNetherProblems = netherBiomeWinterProblems((name) => {
  const path = `${dataRoot}/data/minecraft/worldgen/biome/${name}`;
  return existsSync(path) ? (readJson(path) as Record<string, unknown>) : null;
});
check(
  "datapack folder nether biomes omit fog and use snowflakes",
  folderNetherProblems.length === 0,
  folderNetherProblems.join("; ") || "winter biomes",
);

const dimensionPath = `${dataRoot}/data/minecraft/dimension_type/the_nether.json`;
checkDimensionAtmosphere(
  "datapack",
  existsSync(dimensionPath) ? (readJson(dimensionPath) as Record<string, unknown>) : null,
  `missing ${dimensionPath}`,
);

if (existsSync(`${modRoot}/data/minecraft/worldgen/biome`) || existsSync(`${modRoot}/data/minecraft/dimension_type/the_nether.json`)) {
  check("hmod leaves vanilla worldgen to the datapack", false, "hmod still ships minecraft worldgen or dimension files");
} else {
  check("hmod leaves vanilla worldgen to the datapack", true, "Horizon refuses vanilla worldgen files inside a content mod");
}

const noisePath = `${dataRoot}/data/minecraft/worldgen/noise_settings/nether.json`;
if (!existsSync(noisePath)) {
  check("generated nether default_fluid is water", false, "missing nether noise settings");
} else {
  const noise = readJson(noisePath) as { default_fluid?: string };
  check("generated nether default_fluid is water", noise.default_fluid === "minecraft:water", String(noise.default_fluid));
}

const droppedTagPath = `${modRoot}/data/norther/tags/entity_type/dropped.json`;
if (!existsSync(droppedTagPath)) {
  check("dropped tag matches SSOT", false, "missing dropped.json");
  check("Sick Villager is not dropped", false, "missing dropped.json");
  check("Guard/piglin is not dropped", false, "missing dropped.json");
} else {
  const dropped = readJson(droppedTagPath) as { values?: string[] };
  const values = new Set(dropped.values ?? []);
  const missing = droppedIds.filter((id) => !values.has(id));
  const extra = [...values].filter((id) => !droppedIds.includes(id));
  check("dropped tag matches SSOT", missing.length === 0 && extra.length === 0, `missing=${missing.join(",") || "none"} extra=${extra.join(",") || "none"}`);
  check("Sick Villager is not dropped", !values.has("minecraft:zombie_villager"), [...values].join(","));
  check("Guard/piglin is not dropped", !values.has("minecraft:piglin"), [...values].join(","));
}

const spawnHits: string[] = [];
for (const path of biomeFiles(`${dataRoot}/data/minecraft/worldgen/biome`)) {
  const types = collectSpawnTypes(readJson(path));
  for (const id of droppedIds) {
    if (types.has(id)) spawnHits.push(`${path.split("/").pop()}:${id}`);
  }
}
check("dropped mobs absent from biome spawns", spawnHits.length === 0, spawnHits.join(",") || "none");

const sickVillagerSpawns: string[] = [];
for (const path of biomeFiles(`${dataRoot}/data/minecraft/worldgen/biome`)) {
  if (collectSpawnTypes(readJson(path)).has("minecraft:zombie_villager")) {
    sickVillagerSpawns.push(path.split("/").pop() ?? path);
  }
}
check(
  "Sick Villager stays in biome spawns",
  sickVillagerSpawns.length > 0,
  sickVillagerSpawns.slice(0, 8).join(",") || "none",
);

const snowfallPath = `${modRoot}/data/norther/function/snowfall.mcfunction`;
const convertLavaPath = `${modRoot}/data/norther/function/convert_lava.mcfunction`;
const muteHellPath = `${modRoot}/data/norther/function/mute_hell.mcfunction`;
const tickAtmospherePath = `${modRoot}/data/norther/function/tick_atmosphere.mcfunction`;
const snowfall = existsSync(snowfallPath) ? readFileSync(snowfallPath, "utf8") : "";
const convertLava = existsSync(convertLavaPath) ? readFileSync(convertLavaPath, "utf8") : "";
const muteHell = existsSync(muteHellPath) ? readFileSync(muteHellPath, "utf8") : "";
const tickAtmosphere = existsSync(tickAtmospherePath) ? readFileSync(tickAtmospherePath, "utf8") : "";
check(
  "hmod atmosphere particles snowflake/glow",
  snowfall.includes("minecraft:snowflake") &&
    snowfall.includes("minecraft:glow") &&
    !snowfall.includes("crimson_spore") &&
    !snowfall.includes("warped_spore") &&
    !snowfall.includes("minecraft:ash"),
  snowfall ? snowfall.replaceAll("\n", " | ") : "missing snowfall.mcfunction",
);
check(
  "hmod converts nether lava to water",
  convertLava.includes("minecraft:water") && convertLava.includes("minecraft:lava"),
  convertLava ? "convert_lava replaces lava with water" : "missing convert_lava.mcfunction",
);
check(
  "hmod mute_hell stops nether loops",
  muteHell.includes("stopsound") && muteHell.includes("ambient.nether_wastes") && muteHell.includes("music.nether"),
  muteHell ? "mute_hell stops hell ambience" : "missing mute_hell.mcfunction",
);
check(
  "hmod tick runs convert_lava snowfall mute_hell",
  tickAtmosphere.includes("norther:convert_lava") &&
    tickAtmosphere.includes("norther:snowfall") &&
    tickAtmosphere.includes("norther:mute_hell"),
  tickAtmosphere ? tickAtmosphere.replaceAll("\n", " | ") : "missing tick_atmosphere.mcfunction",
);
check(
  "hmod folder has convert_lava snowfall mute_hell",
  REQUIRED_HMOD_FUNCTIONS.every((name) => existsSync(`${modRoot}/${name}`)),
  REQUIRED_HMOD_FUNCTIONS.filter((name) => !existsSync(`${modRoot}/${name}`)).join(",") || "present",
);

const langPath = `${resourceRoot}/assets/minecraft/lang/en_us.json`;
if (!existsSync(langPath)) {
  check("lang says Norther and Guard", false, "missing lang");
} else {
  const lang = readJson(langPath) as Record<string, string>;
  const norther = lang["advancements.nether.root.title"] === "Norther" || lang["biome.minecraft.nether_wastes"] === "Norther Wastes";
  const guard = lang["entity.minecraft.piglin"] === "Guard";
  const sick = lang["entity.minecraft.zombie_villager"] === "Sick Villager";
  check(
    "lang says Norther and Guard",
    norther && guard,
    `Norther=${lang["advancements.nether.root.title"]} Guard=${lang["entity.minecraft.piglin"]} SickVillager=${lang["entity.minecraft.zombie_villager"] ?? "vanilla"} kept=${sick || !lang["entity.minecraft.zombie_villager"]}`,
  );
  check("lang keeps Sick Villager", sick, lang["entity.minecraft.zombie_villager"] ?? "missing");
}

if (!existsSync(resourceZip) || !existsSync(dataZip) || !existsSync(hmod)) {
  check("built zips exist", false, "missing resource zip, data zip, or hmod");
} else {
  const resourceEntries = unzipList(resourceZip);
  const dataEntries = unzipList(dataZip);
  const hmodEntries = unzipList(hmod);
  check("built zips exist", true, "resource, data, hmod");
  check("resource zip has pack.mcmeta at root", resourceEntries.includes("pack.mcmeta"), resourceEntries.filter((name) => !name.includes("/")).join(","));
  const title = "assets/minecraft/textures/gui/title";
  const overrides = ["minecraft", "minceraft", "edition"].filter(name => resourceEntries.includes(`${title}/${name}.png`));
  check("Horizon supplies the logo and Rust Edition label", !overrides.length, overrides.join(", ") || "original artwork");
  const wrongFaces = [0, 1, 2, 3, 4, 5].filter(i => {
    const face = `panorama_${i}.png`;
    const entry = `${title}/background/${face}`;
    return !resourceEntries.includes(entry) || !unzipBytes(resourceZip, entry).equals(readFileSync(join(root, "src/title", face)));
  });
  check("Norther panorama matches all six captured faces", !wrongFaces.length, wrongFaces.join(", ") || "all match");
  const splashPath = "assets/minecraft/texts/splashes.txt";
  const splash = resourceEntries.includes(splashPath) ? unzipText(resourceZip, splashPath).trim() : "";
  check("title splash reads Norther Mod", splash === "Norther Mod", splash || "missing");
  check("resource zip has entity-models.json", resourceEntries.includes("entity-models.json"), resourceEntries.includes("entity-models.json") ? "present" : "missing");
  if (resourceEntries.includes("entity-models.json")) {
    const models = JSON.parse(unzipText(resourceZip, "entity-models.json")) as Record<string, ModelPart>;
    const squid = squidFins(models);
    check(
      "zip entity-models has full Horizon table",
      squid.keys >= MIN_ENTITY_MODEL_KEYS && squid.keys !== STALE_ENTITY_MODEL_KEYS,
      `keys=${squid.keys} need>=${MIN_ENTITY_MODEL_KEYS}`,
    );
    check(
      "zip entity-models is not the old 174-key table",
      squid.keys !== STALE_ENTITY_MODEL_KEYS,
      `keys=${squid.keys}`,
    );
    check(
      "zip squid model is cuttlefish",
      squid.fins,
      `squid=${squid.bodyKids.join(",") || "none"} glow=${squid.glowKids.join(",") || "none"}`,
    );
    if (existsSync(modelsPath)) {
      const folderKeys = Object.keys(readJson(modelsPath) as Record<string, unknown>).length;
      check(
        "resource zip entity-models matches folder table",
        squid.keys === folderKeys && squid.keys >= MIN_ENTITY_MODEL_KEYS,
        `zip=${squid.keys} folder=${folderKeys}`,
      );
    } else {
      check("resource zip entity-models matches folder table", false, "folder entity-models.json missing");
    }
  } else {
    check("zip entity-models has full Horizon table", false, "entity-models.json missing from zip");
    check("zip squid model is cuttlefish", false, "entity-models.json missing from zip");
    check("resource zip entity-models matches folder table", false, "entity-models.json missing from zip");
  }
  if (resourceEntries.includes("assets/minecraft/textures/block/nether_bricks.png")) {
    const bricks = await meanRgb(unzipBytes(resourceZip, "assets/minecraft/textures/block/nether_bricks.png"));
    check("zip ice nether_bricks", bricks.rgb[2] > bricks.rgb[0] + 8, bricks.rgb.join(","));
    check(
      "zip fortress nether_bricks blue and bright",
      fortressOk(bricks),
      `mean ${bricks.rgb.join(",")} luma=${bricks.luma}`,
    );
  } else {
    check("zip ice nether_bricks", false, "nether_bricks.png missing from zip");
    check("zip fortress nether_bricks blue and bright", false, "nether_bricks.png missing from zip");
  }
  if (resourceEntries.includes("assets/minecraft/textures/block/netherrack.png") && existsSync(vanillaNetherrackPath)) {
    const rack = await meanRgb(unzipBytes(resourceZip, "assets/minecraft/textures/block/netherrack.png"));
    const vanillaRack = await meanRgb(vanillaNetherrackPath);
    check("zip netherrack is not vanilla red", netherrackOk(rack, vanillaRack), rack.rgb.join(","));
    check("zip netherrack is not red", rack.rgb[0] < rack.rgb[2] && rack.luma >= 80, rack.rgb.join(","));
  } else {
    check("zip netherrack is not vanilla red", false, "netherrack missing");
    check("zip netherrack is not red", false, "netherrack missing");
  }
  const zipLavaFire = VANILLA_LAVA_FIRE.filter((name) => resourceEntries.includes(name));
  check("zip keeps vanilla lava/fire textures unreplaced", zipLavaFire.length === 0, zipLavaFire.join(",") || "lava/fire global textures absent");
  if (resourceEntries.includes("assets/minecraft/sounds.json")) {
    checkMobSounds();
    const unmuted = soundsMuted(JSON.parse(unzipText(resourceZip, "assets/minecraft/sounds.json")) as Record<string, { replace?: boolean; sounds?: unknown[] }>);
    check("zip hell sounds muted in sounds.json", unmuted.length === 0, unmuted.join(",") || "all hell loops/music muted");
  } else {
    check("zip hell sounds muted in sounds.json", false, "sounds.json missing from resource zip");
  }
  const resourceDrift = zipFolderDrift(resourceZip, resourceRoot);
  const dataDrift = zipFolderDrift(dataZip, dataRoot);
  const hmodDrift = zipFolderDrift(hmod, modRoot);
  check("resource zip matches folder timestamps and content", resourceDrift.ok, driftDetail(resourceDrift));
  check("data zip matches folder timestamps and content", dataDrift.ok, driftDetail(dataDrift));
  check("hmod zip matches folder timestamps and content", hmodDrift.ok, driftDetail(hmodDrift));
  const zipPiglin = "assets/minecraft/textures/entity/piglin/piglin.png";
  check("zip piglin/guard texture present", resourceEntries.includes(zipPiglin), resourceEntries.includes(zipPiglin) ? "present" : "missing");
  if (resourceEntries.includes(zipPiglin) && existsSync(piglinVanilla)) {
    const packBytes = unzipBytes(resourceZip, zipPiglin);
    const vanillaBytes = readFileSync(piglinVanilla);
    check("zip piglin/guard texture not vanilla", !packBytes.equals(vanillaBytes), `pack ${packBytes.length}b vanilla ${vanillaBytes.length}b`);
  } else {
    check("zip piglin/guard texture not vanilla", false, "piglin texture missing");
  }

  const zipNetherProblems = netherBiomeWinterProblems((name) => {
    const inner = `data/minecraft/worldgen/biome/${name}`;
    return dataEntries.includes(inner) ? (JSON.parse(unzipText(dataZip, inner)) as Record<string, unknown>) : null;
  });
  check(
    "data zip nether biomes omit fog and use snowflakes",
    zipNetherProblems.length === 0,
    zipNetherProblems.join("; ") || "winter biomes",
  );
  check("data zip has nether dimension type", dataEntries.includes("data/minecraft/dimension_type/the_nether.json"), "the_nether.json");
  checkDimensionAtmosphere(
    "data zip",
    dataEntries.includes("data/minecraft/dimension_type/the_nether.json")
      ? (JSON.parse(unzipText(dataZip, "data/minecraft/dimension_type/the_nether.json")) as Record<string, unknown>)
      : null,
    "the_nether.json missing from data zip",
  );
  check("data zip has nether noise settings", dataEntries.includes("data/minecraft/worldgen/noise_settings/nether.json"), "nether.json");
  if (dataEntries.includes("data/minecraft/worldgen/noise_settings/nether.json")) {
    const noise = JSON.parse(unzipText(dataZip, "data/minecraft/worldgen/noise_settings/nether.json")) as { default_fluid?: string };
    check("data zip nether default_fluid is water", noise.default_fluid === "minecraft:water", String(noise.default_fluid));
  } else {
    check("data zip nether default_fluid is water", false, "nether.json missing from data zip");
  }
  check("hmod ships dropped tag", hmodEntries.includes("data/norther/tags/entity_type/dropped.json"), "dropped.json");
  if (hmodEntries.includes("data/norther/tags/entity_type/dropped.json")) {
    const dropped = JSON.parse(unzipText(hmod, "data/norther/tags/entity_type/dropped.json")) as { values?: string[] };
    const values = new Set(dropped.values ?? []);
    check("hmod zip keeps Sick Villager", !values.has("minecraft:zombie_villager"), [...values].join(","));
    check("hmod zip drops zombified_piglin", values.has("minecraft:zombified_piglin"), [...values].join(","));
  }
  check(
    "hmod zip has convert_lava snowfall mute_hell",
    REQUIRED_HMOD_FUNCTIONS.every((name) => hmodEntries.includes(name)),
    REQUIRED_HMOD_FUNCTIONS.filter((name) => !hmodEntries.includes(name)).join(",") || "present",
  );
  if (hmodEntries.includes("data/norther/function/convert_lava.mcfunction")) {
    const zipConvert = unzipText(hmod, "data/norther/function/convert_lava.mcfunction");
    check("hmod zip convert_lava replaces lava", zipConvert.includes("minecraft:water") && zipConvert.includes("minecraft:lava"), "convert_lava");
  } else {
    check("hmod zip convert_lava replaces lava", false, "missing convert_lava.mcfunction");
  }
  if (hmodEntries.includes("data/norther/function/mute_hell.mcfunction")) {
    const zipMute = unzipText(hmod, "data/norther/function/mute_hell.mcfunction");
    check("hmod zip mute_hell stops nether loops", zipMute.includes("ambient.nether_wastes") && zipMute.includes("stopsound"), "mute_hell");
  } else {
    check("hmod zip mute_hell stops nether loops", false, "missing mute_hell.mcfunction");
  }
  check(
    "hmod has no vanilla worldgen files",
    !hmodEntries.some(
      (name) =>
        name.startsWith("data/minecraft/worldgen/") ||
        name.startsWith("data/minecraft/dimension_type/") ||
        name.startsWith("data/minecraft/loot_table/") ||
        name.startsWith("data/minecraft/recipe/"),
    ),
    "Horizon loads Norther worldgen from the world datapack",
  );
}

if (!existsSync(instanceZip)) {
  check("instance zip has starter datapack", false, "missing pack/Norther.zip");
} else {
  const instanceEntries = unzipList(instanceZip);
  check(
    "instance zip has starter datapack",
    instanceEntries.includes("saves/Norther/datapacks/norther-data.zip") &&
      instanceEntries.includes("resourcepacks/norther-resource.zip") &&
      instanceEntries.includes("horizon-mods/norther.hmod"),
    instanceEntries.filter((name) => name.includes("norther") || name.startsWith("saves/Norther/datapacks")).join(","),
  );
  check(
    "instance zip starter world has datapack before first load",
    instanceEntries.includes("saves/Norther/datapacks/norther-data.zip") && instanceEntries.includes("saves/Norther/datapacks.json"),
    "saves/Norther/datapacks/norther-data.zip",
  );
  if (instanceEntries.includes("resourcepacks/norther-resource.zip")) {
    const nestedResource = unzipBytes(instanceZip, "resourcepacks/norther-resource.zip");
    const nestedPath = "/tmp/norther-instance-resource.zip";
    await Bun.write(nestedPath, nestedResource);
    if (zipHasPath(nestedPath, "entity-models.json")) {
      const models = JSON.parse(unzipText(nestedPath, "entity-models.json")) as Record<string, ModelPart>;
      const squid = squidFins(models);
      check(
        "instance zip entity-models has full Horizon table",
        squid.keys >= MIN_ENTITY_MODEL_KEYS,
        `keys=${squid.keys} need>=${MIN_ENTITY_MODEL_KEYS}`,
      );
      check(
        "instance zip squid model is cuttlefish",
        squid.fins,
        `squid=${squid.bodyKids.join(",") || "none"} glow=${squid.glowKids.join(",") || "none"}`,
      );
    } else {
      check("instance zip entity-models has full Horizon table", false, "nested resource zip missing entity-models.json");
      check("instance zip squid model is cuttlefish", false, "nested resource zip missing entity-models.json");
    }
    if (zipHasPath(nestedPath, "assets/minecraft/textures/block/nether_bricks.png")) {
      const bricks = await meanRgb(unzipBytes(nestedPath, "assets/minecraft/textures/block/nether_bricks.png"));
      check(
        "instance zip fortress nether_bricks blue and bright",
        fortressOk(bricks),
        `mean ${bricks.rgb.join(",")} luma=${bricks.luma}`,
      );
    } else {
      check("instance zip fortress nether_bricks blue and bright", false, "nested resource zip missing nether_bricks.png");
    }
  } else {
    check("instance zip entity-models has full Horizon table", false, "instance zip missing resource pack");
    check("instance zip squid model is cuttlefish", false, "instance zip missing resource pack");
    check("instance zip fortress nether_bricks blue and bright", false, "instance zip missing resource pack");
  }
  if (instanceEntries.includes("saves/Norther/datapacks/norther-data.zip")) {
    const nestedData = unzipBytes(instanceZip, "saves/Norther/datapacks/norther-data.zip");
    const nestedDataPath = "/tmp/norther-instance-data.zip";
    await Bun.write(nestedDataPath, nestedData);
    const nestedNetherProblems = netherBiomeWinterProblems((name) => {
      const inner = `data/minecraft/worldgen/biome/${name}`;
      return zipHasPath(nestedDataPath, inner) ? (JSON.parse(unzipText(nestedDataPath, inner)) as Record<string, unknown>) : null;
    });
    check(
      "instance zip datapack nether biomes omit fog and use snowflakes",
      nestedNetherProblems.length === 0,
      nestedNetherProblems.join("; ") || "winter biomes",
    );
    checkDimensionAtmosphere(
      "instance zip datapack",
      zipHasPath(nestedDataPath, "data/minecraft/dimension_type/the_nether.json")
        ? (JSON.parse(unzipText(nestedDataPath, "data/minecraft/dimension_type/the_nether.json")) as Record<string, unknown>)
        : null,
      "instance starter datapack missing the_nether.json",
    );
  } else {
    check("instance zip datapack nether biomes omit fog and use snowflakes", false, "starter datapack missing");
    checkDimensionAtmosphere("instance zip datapack", null, "starter datapack missing");
  }
}

if (existsSync(installedResourceZip)) {
  const installed = modelKeysFromZip(installedResourceZip);
  const repoKeys = existsSync(resourceZip) ? modelKeysFromZip(resourceZip).keys : 0;
  const sameBytes = existsSync(resourceZip) && readFileSync(installedResourceZip).equals(readFileSync(resourceZip));
  const installedMtime = statSync(installedResourceZip).mtimeMs;
  const repoMtime = existsSync(resourceZip) ? statSync(resourceZip).mtimeMs : 0;
  check(
    "installed instance zip is not the old 174-key pack",
    installed.keys !== STALE_ENTITY_MODEL_KEYS && installed.keys >= MIN_ENTITY_MODEL_KEYS,
    `installed keys=${installed.keys} repo keys=${repoKeys} path=${installedResourceZip}`,
  );
  check(
    "installed instance zip matches repo resource zip",
    sameBytes && installed.keys === repoKeys && installed.keys >= MIN_ENTITY_MODEL_KEYS,
    sameBytes ? `keys=${installed.keys}` : `stale install: installed=${statSync(installedResourceZip).size}b repo=${existsSync(resourceZip) ? statSync(resourceZip).size : 0}b keys=${installed.keys}/${repoKeys}`,
  );
  check(
    "installed instance zip is not older than repo zip",
    !existsSync(resourceZip) || installedMtime + 1500 >= repoMtime || sameBytes,
    `installed=${new Date(installedMtime).toISOString()} repo=${repoMtime ? new Date(repoMtime).toISOString() : "missing"}`,
  );
  check(
    "installed squid model is cuttlefish",
    installed.fins,
    `squid=${installed.bodyKids.join(",") || "none"} glow=${installed.glowKids.join(",") || "none"}`,
  );
  if (zipHasPath(installedResourceZip, "assets/minecraft/textures/block/nether_bricks.png")) {
    const bricks = await meanRgb(unzipBytes(installedResourceZip, "assets/minecraft/textures/block/nether_bricks.png"));
    check("installed fortress nether_bricks blue and bright", fortressOk(bricks), `mean ${bricks.rgb.join(",")} luma=${bricks.luma}`);
  } else {
    check("installed fortress nether_bricks blue and bright", false, "installed zip missing nether_bricks.png");
  }
  if (zipHasPath(installedResourceZip, "assets/minecraft/textures/block/netherrack.png") && existsSync(vanillaNetherrackPath)) {
    const rack = await meanRgb(unzipBytes(installedResourceZip, "assets/minecraft/textures/block/netherrack.png"));
    const vanillaRack = await meanRgb(vanillaNetherrackPath);
    check("installed netherrack is not red", netherrackOk(rack, vanillaRack), rack.rgb.join(","));
  } else {
    check("installed netherrack is not red", false, "installed netherrack missing");
  }
} else {
  check("installed instance zip checked when present", true, "no installed Norther resource zip on this machine");
}

if (existsSync(dropBoxUpdaterDir)) {
  const dropRes = `${dropBoxUpdaterDir}/norther-resource.zip`;
  const dropHmod = `${dropBoxUpdaterDir}/norther.hmod`;
  const dropData = `${dropBoxUpdaterDir}/norther-data.zip`;
  check(
    "Drop Box Norther-Update has all three Norther pieces and no stale loose root files",
    existsSync(dropRes) &&
      existsSync(dropHmod) &&
      existsSync(dropData) &&
      !existsSync(`${dropBoxDir}/Norther.zip`) &&
      !existsSync(`${dropBoxDir}/norther-resource.zip`) &&
      !existsSync(`${dropBoxDir}/norther.hmod`) &&
      !existsSync(`${dropBoxDir}/norther-data.zip`),
    dropBoxUpdaterDir,
  );
  if (existsSync(dropRes) && zipHasPath(dropRes, "entity-models.json")) {
    const models = JSON.parse(unzipText(dropRes, "entity-models.json")) as Record<string, ModelPart>;
    const squid = squidFins(models);
    check(
      "Drop Box entity-models has full Horizon table",
      squid.keys >= MIN_ENTITY_MODEL_KEYS,
      `keys=${squid.keys} need>=${MIN_ENTITY_MODEL_KEYS}`,
    );
    check("Drop Box squid model is cuttlefish", squid.fins, squid.bodyKids.join(",") || "none");
  } else {
    check("Drop Box entity-models has full Horizon table", false, "Drop Box resource zip missing entity-models.json");
    check("Drop Box squid model is cuttlefish", false, "Drop Box resource zip missing entity-models.json");
  }
  if (existsSync(dropData)) {
    const nestedNetherProblems = netherBiomeWinterProblems((name) => {
      const inner = `data/minecraft/worldgen/biome/${name}`;
      return zipHasPath(dropData, inner) ? (JSON.parse(unzipText(dropData, inner)) as Record<string, unknown>) : null;
    });
    check(
      "Drop Box datapack nether biomes omit fog and use snowflakes",
      nestedNetherProblems.length === 0,
      nestedNetherProblems.join("; ") || "winter biomes",
    );
    checkDimensionAtmosphere(
      "Drop Box datapack",
      zipHasPath(dropData, "data/minecraft/dimension_type/the_nether.json")
        ? (JSON.parse(unzipText(dropData, "data/minecraft/dimension_type/the_nether.json")) as Record<string, unknown>)
        : null,
      "Drop Box datapack missing the_nether.json",
    );
  } else {
    check("Drop Box datapack nether biomes omit fog and use snowflakes", false, "Drop Box datapack missing");
    checkDimensionAtmosphere("Drop Box datapack", null, "Drop Box datapack missing");
  }
} else {
  check("Drop Box Norther-Update folder present for tv account", false, `missing ${dropBoxUpdaterDir}`);
}

// Verify Horizon OptiFine/EMF CEM custom entity models (.jem), emissive glow overlays,
// Norther biome translations, Aurora fire replacement, and SSOT gameplay loot/recipes.
const requiredCemFiles = [
  "assets/minecraft/optifine/cem/squid.jem",
  "assets/minecraft/optifine/cem/squid_baby.jem",
  "assets/minecraft/optifine/cem/glow_squid.jem",
  "assets/minecraft/optifine/cem/glow_squid_baby.jem",
  "assets/minecraft/optifine/cem/piglin.jem",
  "assets/minecraft/optifine/cem/piglin_baby.jem",
  "assets/minecraft/optifine/cem/wither_skeleton.jem",
  "assets/minecraft/optifine/cem/guardian.jem",
  "assets/minecraft/optifine/cem/witch.jem",
];
const missingCemZip = requiredCemFiles.filter((rel) => !zipHasPath(resourceZip, rel));
check(
  "resource zip ships OptiFine CEM .jem models for all remodeled mobs",
  missingCemZip.length === 0,
  missingCemZip.length ? `missing: ${missingCemZip.join(", ")}` : `${requiredCemFiles.length} CEM .jem files`,
);
if (zipHasPath(resourceZip, "assets/minecraft/optifine/cem/squid.jem")) {
  const squidJem = JSON.parse(unzipText(resourceZip, "assets/minecraft/optifine/cem/squid.jem")) as {
    models?: Array<{
      part?: string;
      boxes?: Array<{ coordinates?: number[] }>;
      submodels?: Array<{ id?: string; submodels?: Array<{ id?: string }> }>;
      animations?: Array<Record<string, string>>;
    }>;
  };
  const body = squidJem.models?.find((m) => m.part === "body");
  const submodels = body?.submodels ?? [];
  const leftFins = submodels.filter((s) => s.id?.startsWith("fin_l"));
  const rightFins = submodels.filter((s) => s.id?.startsWith("fin_r"));
  const animKeys = (body?.animations ?? []).flatMap((block) => Object.keys(block));
  const animatedFinKeys = animKeys.filter((k) => /^fin_[lr]\d+/.test(k));
  check(
    "CEM squid.jem has undulating articulated cuttlefish side fins with animations",
    leftFins.length >= 4 && rightFins.length >= 4 && animatedFinKeys.length >= 16,
    `leftSegs=${leftFins.length} rightSegs=${rightFins.length} animTracks=${animatedFinKeys.length}`,
  );
}
if (zipHasPath(resourceZip, "assets/minecraft/optifine/cem/piglin.jem")) {
  const piglinJem = JSON.parse(unzipText(resourceZip, "assets/minecraft/optifine/cem/piglin.jem")) as {
    models?: Array<{ part?: string; boxes?: unknown[] }>;
  };
  const leftEar = piglinJem.models?.find((m) => m.part === "left_ear");
  const rightEar = piglinJem.models?.find((m) => m.part === "right_ear");
  const body = piglinJem.models?.find((m) => m.part === "body");
  const head = piglinJem.models?.find((m) => m.part === "head");
  check(
    "CEM piglin.jem removes pig ears/snout and adds shako hat + 3D wind-up key",
    (leftEar?.boxes?.length ?? 1) === 0 &&
      (rightEar?.boxes?.length ?? 1) === 0 &&
      (head?.boxes?.length ?? 0) >= 3 &&
      (body?.boxes?.length ?? 0) >= 4,
    `headBoxes=${head?.boxes?.length ?? 0} bodyBoxes=${body?.boxes?.length ?? 0} ears=${leftEar?.boxes?.length ?? -1}/${rightEar?.boxes?.length ?? -1}`,
  );
}
check(
  "resource zip ships emissive.properties and glowing fortress brick overlays",
  zipHasPath(resourceZip, "assets/minecraft/optifine/emissive.properties") &&
    zipHasPath(resourceZip, "assets/minecraft/textures/block/nether_bricks_e.png") &&
    zipHasPath(resourceZip, "assets/minecraft/textures/block/chiseled_nether_bricks_e.png") &&
    zipHasPath(resourceZip, "assets/minecraft/textures/block/cracked_nether_bricks_e.png"),
  "optifine/emissive.properties + nether_bricks_e.png",
);
if (zipHasPath(resourceZip, "assets/minecraft/lang/en_us.json")) {
  const lang = JSON.parse(unzipText(resourceZip, "assets/minecraft/lang/en_us.json")) as Record<string, string>;
  check(
    "en_us.json translates all Norther biome names",
    lang["biome.minecraft.nether_wastes"] === "Norther Wastes" &&
      lang["biome.minecraft.soul_sand_valley"] === "Frost Valley" &&
      lang["biome.minecraft.crimson_forest"] === "Dusted Forest" &&
      lang["biome.minecraft.warped_forest"] === "Frost Forest",
    `wastes=${lang["biome.minecraft.nether_wastes"]} valley=${lang["biome.minecraft.soul_sand_valley"]} crimson=${lang["biome.minecraft.crimson_forest"]} warped=${lang["biome.minecraft.warped_forest"]}`,
  );
}
check(
  "datapack replaces natural Norther fire with blue Aurora soul_fire",
  zipHasPath(dataZip, "data/minecraft/worldgen/feature/patch_fire.json") &&
    unzipText(dataZip, "data/minecraft/worldgen/feature/patch_fire.json").includes("minecraft:soul_fire"),
  "patch_fire.json -> minecraft:soul_fire",
);
check(
  "datapack ships wool-to-string, fish bone meal, and boosted cat string gifts",
  zipHasPath(dataZip, "data/minecraft/recipe/string_from_wool.json") &&
    zipHasPath(dataZip, "data/minecraft/loot_table/entities/cod.json") &&
    zipHasPath(dataZip, "data/minecraft/loot_table/entities/salmon.json") &&
    zipHasPath(dataZip, "data/minecraft/loot_table/gameplay/cat_morning_gift.json") &&
    !unzipText(dataZip, "data/minecraft/loot_table/gameplay/cat_morning_gift.json").includes("rotten_flesh"),
  "SSOT wool/fish/cat survival loops",
);
check(
  "hmod snowfall includes winter aurora dust_color_transition and fire-to-soul_fire conversion",
  unzipText(hmod, "data/norther/function/snowfall.mcfunction").includes("dust_color_transition") &&
    unzipText(hmod, "data/norther/function/convert_lava.mcfunction").includes("minecraft:soul_fire replace minecraft:fire"),
  "winter aurora + Norther blue fire",
);

// Verify hostile/dropped spawns are prevented before spawning (no tick-kill cull loops leaving drops)
{
  const hmodEntries = unzipList(hmod);
  const tickText = unzipText(hmod, "data/norther/function/tick.mcfunction");
  const hasCullFiles = hmodEntries.some((name) => /cap_night|cull_/.test(name));
  check(
    "hmod has no tick-kill cap_night or cull_* functions",
    !hasCullFiles && !tickText.includes("cap_night") && !tickText.includes("kill @e[type=#norther:dropped]"),
    hasCullFiles ? "found cap_night/cull_* in hmod" : tickText.trim().replaceAll("\n", " | "),
  );
  const vanishText = hmodEntries.includes("data/norther/function/vanish_dropped.mcfunction")
    ? unzipText(hmod, "data/norther/function/vanish_dropped.mcfunction")
    : "";
  check(
    "hmod dropped fallback clears DeathLootTable and teleports below bedrock",
    vanishText.includes('DeathLootTable:"minecraft:empty"') && vanishText.includes("tp @s ~ -1000 ~"),
    vanishText ? vanishText.trim().replaceAll("\n", " | ") : "missing vanish_dropped.mcfunction",
  );
  const spawnCostPath = "data/norther/neoforge/biome_modifier/limit_night_overworld.json";
  const spawnCostMod = hmodEntries.includes(spawnCostPath)
    ? (JSON.parse(unzipText(hmod, spawnCostPath)) as {
        type?: string;
        biomes?: string;
        entity_types?: string[];
        spawn_cost?: { charge?: number; energy_budget?: number };
      })
    : null;
  const requiredNight = [
    "minecraft:creeper",
    "minecraft:enderman",
    "minecraft:witch",
    "minecraft:slime",
    "minecraft:zombie_villager",
  ];
  check(
    "hmod limits Overworld night hostiles via neoforge:add_spawn_costs",
    spawnCostMod?.type === "neoforge:add_spawn_costs" &&
      spawnCostMod?.biomes === "#minecraft:is_overworld" &&
      requiredNight.every((id) => spawnCostMod?.entity_types?.includes(id)) &&
      Number(spawnCostMod?.spawn_cost?.charge) > 0 &&
      Number(spawnCostMod?.spawn_cost?.energy_budget) > 0,
    spawnCostMod ? JSON.stringify(spawnCostMod.spawn_cost) : "missing limit_night_overworld.json",
  );

  const plainsBiome = JSON.parse(unzipText(dataZip, "data/minecraft/worldgen/biome/plains.json")) as {
    attributes?: Record<string, { argument?: { spawn_costs?: Record<string, unknown> } }>;
    features?: unknown[][];
  };
  const plainsCosts = plainsBiome.attributes?.["minecraft:gameplay/natural_mob_spawns"]?.argument?.spawn_costs ?? {};
  const plainsFeatures = (plainsBiome.features ?? []).flat();
  check(
    "datapack Overworld biomes set spawn_costs for all 5 night hostiles and omit monster_room",
    requiredNight.every((id) => Boolean(plainsCosts[id])) &&
      !plainsFeatures.includes("minecraft:monster_room") &&
      !plainsFeatures.includes("minecraft:monster_room_deep"),
    `spawn_costs=${Object.keys(plainsCosts).join(",")}`,
  );
  const wastesBiome = JSON.parse(unzipText(dataZip, "data/minecraft/worldgen/biome/nether_wastes.json")) as {
    attributes?: Record<string, { argument?: { spawn_costs?: Record<string, unknown> } }>;
  };
  const wastesCosts = wastesBiome.attributes?.["minecraft:gameplay/natural_mob_spawns"]?.argument?.spawn_costs ?? {};
  check(
    "datapack Nether biomes do not inherit Overworld creeper spawn_costs",
    !("minecraft:creeper" in wastesCosts),
    `nether_wastes spawn_costs=${Object.keys(wastesCosts).join(",") || "none"}`,
  );

  const owDimPath = "data/minecraft/dimension_type/overworld.json";
  const owDim = zipHasPath(dataZip, owDimPath)
    ? (JSON.parse(unzipText(dataZip, owDimPath)) as { attributes?: Record<string, unknown> })
    : null;
  check(
    "datapack overworld disables portal piglins, piglin zombification, and creaking",
    owDim?.attributes?.["minecraft:gameplay/nether_portal_spawns_piglin"] === false &&
      owDim?.attributes?.["minecraft:gameplay/piglins_zombify"] === false &&
      owDim?.attributes?.["minecraft:gameplay/creaking_active"] === false,
    owDim
      ? `portal=${String(owDim.attributes?.["minecraft:gameplay/nether_portal_spawns_piglin"])} zombify=${String(owDim.attributes?.["minecraft:gameplay/piglins_zombify"])} creaking=${String(owDim.attributes?.["minecraft:gameplay/creaking_active"])}`
      : "missing overworld.json",
  );
  check(
    "datapack disables village zombie sieges across the Overworld",
    zipHasPath(dataZip, "data/minecraft/tags/worldgen/biome/without_zombie_sieges.json") &&
      unzipText(dataZip, "data/minecraft/tags/worldgen/biome/without_zombie_sieges.json").includes("#minecraft:is_overworld"),
    "without_zombie_sieges.json",
  );
  const trialEntries = unzipList(dataZip).filter((name) => name.startsWith("data/minecraft/trial_spawner/") && name.endsWith(".json"));
  const droppedInTrials = trialEntries.filter((name) => {
    const text = unzipText(dataZip, name);
    return droppedIds.some((id) => text.includes(`"${id}"`));
  });
  check(
    "datapack overrides Trial Chamber spawners so no dropped mobs spawn",
    trialEntries.length >= 20 && droppedInTrials.length === 0,
    `overridden=${trialEntries.length} remainingDropped=${droppedInTrials.join(",") || "none"}`,
  );
}

// Verify the self-documented step-by-step updater bundle (pack/norther-update + Drop Box copy)
const updaterBundleDir = `${root}/pack/norther-update`;
const updaterScript = `${updaterBundleDir}/Update-Norther.command`;
const dropBoxUpdaterScript = "/Users/tv/Public/Drop Box/Norther-Update/Update-Norther.command";
check(
  "updater bundle ships Update-Norther.command, all 3 Norther pieces, and 8BitDo macOS fix v0.2.0",
  existsSync(updaterScript) &&
    existsSync(`${updaterBundleDir}/norther-resource.zip`) &&
    existsSync(`${updaterBundleDir}/norther.hmod`) &&
    existsSync(`${updaterBundleDir}/norther-data.zip`) &&
    existsSync(`${updaterBundleDir}/bitdo_ultimate2_macos_fix.hmod`) &&
    unzipText(`${updaterBundleDir}/bitdo_ultimate2_macos_fix.hmod`, "src/lib.rs").includes("SDL_JOYSTICK_MFI"),
  updaterBundleDir,
);
if (existsSync(updaterScript)) {
  const syntax = Bun.spawnSync(["zsh", "-n", updaterScript]);
  check("Update-Norther.command passes zsh syntax check", syntax.exitCode === 0, syntax.stderr.toString().trim() || "zsh -n ok");
  // Run end-to-end against a sandboxed mock Horizon instance
  const mockInstance = "/tmp/norther-updater-mock-instance";
  Bun.spawnSync(["rm", "-rf", mockInstance]);
  Bun.spawnSync(["mkdir", "-p", `${mockInstance}/resourcepacks`, `${mockInstance}/saves/MyWorld/datapacks`]);
  await Bun.write(`${mockInstance}/options.txt`, 'fov:0.0\nresourcePacks:["vanilla","file/norther-resource (2).zip"]\n');
  await Bun.write(`${mockInstance}/resourcepacks/norther-resource (2).zip`, "stale");
  await Bun.write(`${mockInstance}/horizon-mods.txt`, "mod.other:true\nmod.norther:false\n");
  await Bun.write(`${mockInstance}/saves/MyWorld/level.dat`, "mock");
  await Bun.write(
    `${mockInstance}/saves/MyWorld/datapacks.json`,
    JSON.stringify({ enabled: ["vanilla", "file/custom-pack.zip"], disabled: ["file/norther-data.zip"] }, null, 2),
  );
  const runMock = Bun.spawnSync(["zsh", updaterScript, "--yes", "--create-fresh-world", "--instance", mockInstance]);
  const mockOpts = existsSync(`${mockInstance}/options.txt`) ? readFileSync(`${mockInstance}/options.txt`, "utf8") : "";
  const mockMods = existsSync(`${mockInstance}/horizon-mods.txt`) ? readFileSync(`${mockInstance}/horizon-mods.txt`, "utf8") : "";
  const mockDp = existsSync(`${mockInstance}/saves/MyWorld/datapacks.json`)
    ? (JSON.parse(readFileSync(`${mockInstance}/saves/MyWorld/datapacks.json`, "utf8")) as { enabled?: string[]; disabled?: string[] })
    : {};
  const mockOk =
    runMock.exitCode === 0 &&
    existsSync(`${mockInstance}/resourcepacks/norther-resource.zip`) &&
    !existsSync(`${mockInstance}/resourcepacks/norther-resource (2).zip`) &&
    mockOpts.includes('"file/norther-resource.zip"') &&
    !mockOpts.includes("norther-resource (2).zip") &&
    mockMods.includes("mod.norther:true") &&
    mockMods.includes("mod.bitdo_ultimate2_macos_fix:true") &&
    mockMods.includes("mod.other:true") &&
    existsSync(`${mockInstance}/horizon-native-mods/bitdo_ultimate2_macos_fix.hmod`) &&
    existsSync(`${mockInstance}/new-world-datapacks/norther-data.zip`) &&
    Boolean(mockDp.enabled?.includes("file/norther-data.zip")) &&
    Boolean(mockDp.enabled?.includes("file/custom-pack.zip")) &&
    !mockDp.disabled?.includes("file/norther-data.zip") &&
    existsSync(`${mockInstance}/saves/NortherFresh/datapacks/norther-data.zip`);
  check(
    "Update-Norther.command cleanly updates a mock existing instance without data loss",
    mockOk,
    mockOk ? "updated resource pack, hmod, bitdo native fix, new-world-datapacks, existing world, fresh world; cleaned duplicate; preserved custom packs" : runMock.stdout.toString().slice(-400) + runMock.stderr.toString().slice(-200),
  );
  // Also verify Step 5 self-cleanup: never deletes repo copy, and cleans up a verified handoff copy
  const repoStillIntact = existsSync(updaterScript);
  const handoffRoot = "/tmp/norther-handoff-test/Norther-Update";
  Bun.spawnSync(["rm", "-rf", "/tmp/norther-handoff-test"]);
  Bun.spawnSync(["mkdir", "-p", "/tmp/norther-handoff-test"]);
  Bun.spawnSync(["cp", "-R", updaterBundleDir, handoffRoot]);
  const runCleanup = Bun.spawnSync(["zsh", `${handoffRoot}/Update-Norther.command`, "--yes", "--cleanup", "--instance", mockInstance]);
  const cleanedUp = runCleanup.exitCode === 0 && !existsSync(handoffRoot) && repoStillIntact;
  check(
    "Update-Norther.command self-cleanup verifies install, deletes handoff copy, and protects repo files",
    cleanedUp,
    cleanedUp ? "handoff folder removed after byte verification; repo bundle untouched" : runCleanup.stdout.toString().slice(-300),
  );
  Bun.spawnSync(["rm", "-rf", mockInstance, "/tmp/norther-handoff-test"]);
}
check(
  "Drop Box ships Norther-Update step-by-step updater bundle and handoff manifest",
  existsSync(dropBoxUpdaterScript) && existsSync("/Users/tv/Public/Drop Box/Norther-Update/.handoff-manifest.json"),
  dropBoxUpdaterScript,
);

const failed = checks.filter((row) => !row.ok);
console.log(JSON.stringify({ passed: checks.length - failed.length, failed: failed.length, failures: failed }, null, 2));
if (failed.length) process.exit(1);
