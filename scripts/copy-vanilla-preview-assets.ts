import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { assets, slug as assetSlug } from "../src/data/assets";
import { hostileVariants, mobs, slug as mobSlug } from "../src/data/mobs";

const SOURCE =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-24-ee172b7/.local/horizon-client/26.4.1";
const ROOT = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const DEST = join(ROOT, "public/vanilla");
const MANIFEST_PATH = join(DEST, "manifest.json");
const ENTITY_MODELS_OUT = join(DEST, "entity-models.json");
const PREVIEW_TS = join(ROOT, "src/data/vanilla-preview.ts");

type PreviewKind = "block" | "item" | "entity" | "scene";
type CatalogKind = "asset" | "mob";

type PreviewRecord = {
  slug: string;
  kind: CatalogKind;
  current: string;
  vanillaId: string;
  preview: PreviewKind;
  model?: string;
  textures: string[];
  animated?: boolean;
};

type Missing = {
  kind: CatalogKind;
  current: string;
  reason: string;
};

const copied = new Set<string>();
const missingFiles = new Set<string>();
const missingMappings: Missing[] = [];
const records: PreviewRecord[] = [];
const entityModelsNeeded = new Set<string>();

const lang = JSON.parse(readFileSync(join(SOURCE, "assets/minecraft/lang/en_us.json"), "utf8")) as Record<
  string,
  string
>;
const entityModels = JSON.parse(readFileSync(join(SOURCE, "entity-models.json"), "utf8")) as Record<
  string,
  unknown
>;

const langByName = new Map<string, string[]>();
for (const [key, value] of Object.entries(lang)) {
  if (typeof value !== "string") continue;
  const list = langByName.get(value) ?? [];
  list.push(key);
  langByName.set(value, list);
}

const SPECIAL_ASSETS: Record<
  string,
  { vanillaId: string; preview: PreviewKind; sceneFiles?: string[]; blocks?: string[]; items?: string[] }
> = {
  "The Nether": {
    vanillaId: "minecraft:the_nether",
    preview: "scene",
    sceneFiles: [
      "data/minecraft/dimension_type/the_nether.json",
      "data/minecraft/worldgen/noise_settings/nether.json",
      "data/minecraft/worldgen/multi_noise_biome_source_parameter_list/nether.json",
    ],
  },
  "Nether Wastes": {
    vanillaId: "minecraft:nether_wastes",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/biome/nether_wastes.json"],
  },
  "Soul Sand Valley": {
    vanillaId: "minecraft:soul_sand_valley",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/biome/soul_sand_valley.json"],
  },
  "Crimson Forest": {
    vanillaId: "minecraft:crimson_forest",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/biome/crimson_forest.json"],
  },
  "Warped Forest": {
    vanillaId: "minecraft:warped_forest",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/biome/warped_forest.json"],
  },
  "Basalt Deltas": {
    vanillaId: "minecraft:basalt_deltas",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/biome/basalt_deltas.json"],
  },
  "Nether Fortress": {
    vanillaId: "minecraft:fortress",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/structure/fortress.json"],
  },
  "Bastion Remnant": {
    vanillaId: "minecraft:bastion_remnant",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/structure/bastion_remnant.json"],
  },
  "Nether Fossil": {
    vanillaId: "minecraft:nether_fossil",
    preview: "scene",
    sceneFiles: ["data/minecraft/worldgen/structure/nether_fossil.json"],
  },
  "Ruined Portal": {
    vanillaId: "minecraft:ruined_portal",
    preview: "scene",
    sceneFiles: [
      "data/minecraft/worldgen/structure/ruined_portal.json",
      "data/minecraft/worldgen/structure/ruined_portal_nether.json",
    ],
  },
  "Basalt Pillar": {
    vanillaId: "minecraft:basalt_pillar",
    preview: "scene",
    sceneFiles: [
      "data/minecraft/worldgen/feature/basalt_pillar.json",
      "data/minecraft/worldgen/placed_feature/basalt_pillar.json",
    ],
    blocks: ["basalt"],
  },
  Delta: {
    vanillaId: "minecraft:delta",
    preview: "scene",
    sceneFiles: [
      "data/minecraft/worldgen/feature/delta.json",
      "data/minecraft/worldgen/placed_feature/delta.json",
    ],
    blocks: ["lava", "magma_block"],
  },
  "Huge Crimson Fungus": {
    vanillaId: "minecraft:crimson_fungus",
    preview: "scene",
    sceneFiles: [
      "data/minecraft/worldgen/feature/crimson_fungus.json",
      "data/minecraft/worldgen/placed_feature/crimson_fungi.json",
    ],
    blocks: ["crimson_stem", "nether_wart_block", "shroomlight", "weeping_vines", "crimson_nylium"],
  },
  "Huge Warped Fungus": {
    vanillaId: "minecraft:warped_fungus",
    preview: "scene",
    sceneFiles: [
      "data/minecraft/worldgen/feature/warped_fungus.json",
      "data/minecraft/worldgen/placed_feature/warped_fungi.json",
    ],
    blocks: ["warped_stem", "warped_wart_block", "shroomlight", "twisting_vines", "warped_nylium"],
  },
  "Lava Sea": {
    vanillaId: "minecraft:lava",
    preview: "block",
    blocks: ["lava"],
  },
  "Glowstone Blob": {
    vanillaId: "minecraft:glowstone",
    preview: "block",
    sceneFiles: [
      "data/minecraft/worldgen/feature/glowstone_extra.json",
      "data/minecraft/worldgen/placed_feature/glowstone.json",
    ],
    blocks: ["glowstone"],
  },
  "Hidden Lava": {
    vanillaId: "minecraft:lava",
    preview: "block",
    sceneFiles: ["data/minecraft/worldgen/feature/spring_nether_closed.json"],
    blocks: ["lava"],
  },
  "Music Disc Pigstep": {
    vanillaId: "minecraft:music_disc_pigstep",
    preview: "item",
    items: ["music_disc_pigstep"],
  },
  "Nether Quartz": {
    vanillaId: "minecraft:quartz",
    preview: "item",
    items: ["quartz"],
  },
  "Rib Armor Trim Smithing Template": {
    vanillaId: "minecraft:rib_armor_trim_smithing_template",
    preview: "item",
    items: ["rib_armor_trim_smithing_template"],
  },
  "Snout Armor Trim Smithing Template": {
    vanillaId: "minecraft:snout_armor_trim_smithing_template",
    preview: "item",
    items: ["snout_armor_trim_smithing_template"],
  },
};

const RELATED_BLOCKS: Record<string, string[]> = {
  weeping_vines: ["weeping_vines_plant"],
  twisting_vines: ["twisting_vines_plant"],
  crimson_sign: ["crimson_wall_sign"],
  warped_sign: ["warped_wall_sign"],
  crimson_hanging_sign: ["crimson_wall_hanging_sign"],
  warped_hanging_sign: ["warped_wall_hanging_sign"],
  soul_torch: ["soul_wall_torch"],
  wither_skeleton_skull: ["wither_skeleton_wall_skull"],
};

const EXTRA_BLOCK_TEXTURES: Record<string, string[]> = {
  lava: [
    "assets/minecraft/textures/block/lava_still.png",
    "assets/minecraft/textures/block/lava_flow.png",
  ],
  fire: [
    "assets/minecraft/textures/block/fire_0.png",
    "assets/minecraft/textures/block/fire_1.png",
  ],
  soul_fire: [
    "assets/minecraft/textures/block/soul_fire_0.png",
    "assets/minecraft/textures/block/soul_fire_1.png",
  ],
  nether_portal: ["assets/minecraft/textures/block/nether_portal.png"],
};

const SKULL_ENTITY: Record<string, { texture: string; model: string }> = {
  wither_skeleton_skull: {
    texture: "assets/minecraft/textures/entity/skeleton/wither_skeleton.png",
    model: "minecraft:wither_skeleton_skull#main",
  },
};

type MobCopy = {
  vanillaId: string;
  model: string;
  extraModels?: string[];
  textures: string[];
  dirs?: string[];
  dirFilter?: (name: string) => boolean;
};

const MOB_COPY: Record<string, MobCopy> = {
  allay: tex("allay", ["entity/allay/allay.png"]),
  armadillo: tex("armadillo", ["entity/armadillo/armadillo.png", "entity/armadillo/armadillo_baby.png"], [
    "minecraft:armadillo_baby#main",
  ]),
  axolotl: tex(
    "axolotl",
    [
      "entity/axolotl/axolotl_lucy.png",
      "entity/axolotl/axolotl_wild.png",
      "entity/axolotl/axolotl_gold.png",
      "entity/axolotl/axolotl_cyan.png",
      "entity/axolotl/axolotl_blue.png",
      "entity/axolotl/axolotl_lucy_baby.png",
      "entity/axolotl/axolotl_wild_baby.png",
      "entity/axolotl/axolotl_gold_baby.png",
      "entity/axolotl/axolotl_cyan_baby.png",
      "entity/axolotl/axolotl_blue_baby.png",
    ],
    ["minecraft:axolotl_baby#main"],
  ),
  bat: tex("bat", ["entity/bat/bat.png"]),
  camel: tex("camel", ["entity/camel/camel.png", "entity/camel/camel_baby.png"], ["minecraft:camel_baby#main"]),
  camel_husk: {
    vanillaId: "minecraft:camel_husk",
    model: "minecraft:camel#main",
    extraModels: ["minecraft:camel_baby#main"],
    textures: ["entity/camel/camel_husk.png"],
  },
  cat: {
    ...dir("cat", "entity/cat", ["minecraft:cat_baby#main", "minecraft:cat#collar", "minecraft:cat_baby#collar"]),
    dirFilter: (name) => name.startsWith("cat_"),
  },
  chicken: tex(
    "chicken",
    [
      "entity/chicken/chicken_temperate.png",
      "entity/chicken/chicken_temperate_baby.png",
      "entity/chicken/chicken_cold.png",
      "entity/chicken/chicken_cold_baby.png",
      "entity/chicken/chicken_warm.png",
      "entity/chicken/chicken_warm_baby.png",
    ],
    ["minecraft:chicken_baby#main"],
  ),
  cod: tex("cod", ["entity/fish/cod.png"]),
  copper_golem: tex(
    "copper_golem",
    [
      "entity/copper_golem/copper_golem.png",
      "entity/copper_golem/copper_golem_eyes.png",
      "entity/copper_golem/copper_golem_exposed.png",
      "entity/copper_golem/copper_golem_eyes_exposed.png",
      "entity/copper_golem/copper_golem_weathered.png",
      "entity/copper_golem/copper_golem_eyes_weathered.png",
      "entity/copper_golem/copper_golem_oxidized.png",
      "entity/copper_golem/copper_golem_eyes_oxidized.png",
    ],
    [
      "minecraft:copper_golem#eyes",
      "minecraft:copper_golem_running#main",
      "minecraft:copper_golem_sitting#main",
      "minecraft:copper_golem_star#main",
    ],
  ),
  cow: tex(
    "cow",
    [
      "entity/cow/cow_temperate.png",
      "entity/cow/cow_temperate_baby.png",
      "entity/cow/cow_cold.png",
      "entity/cow/cow_cold_baby.png",
      "entity/cow/cow_warm.png",
      "entity/cow/cow_warm_baby.png",
    ],
    ["minecraft:cow_baby#main"],
  ),
  donkey: tex("donkey", ["entity/horse/donkey.png", "entity/horse/donkey_baby.png"], ["minecraft:donkey_baby#main"]),
  frog: tex("frog", ["entity/frog/frog_temperate.png", "entity/frog/frog_cold.png", "entity/frog/frog_warm.png"]),
  glow_squid: tex(
    "glow_squid",
    ["entity/squid/glow_squid.png", "entity/squid/glow_squid_baby.png"],
    ["minecraft:glow_squid_baby#main"],
  ),
  happy_ghast: tex(
    "happy_ghast",
    ["entity/ghast/happy_ghast.png", "entity/ghast/happy_ghast_baby.png"],
    ["minecraft:happy_ghast_baby#main"],
  ),
  horse: tex(
    "horse",
    [
      "entity/horse/horse_brown.png",
      "entity/horse/horse_brown_baby.png",
      "entity/horse/horse_white.png",
      "entity/horse/horse_gray.png",
      "entity/horse/horse_black.png",
      "entity/horse/horse_chestnut.png",
      "entity/horse/horse_creamy.png",
      "entity/horse/horse_darkbrown.png",
    ],
    ["minecraft:horse_baby#main"],
  ),
  mooshroom: tex(
    "mooshroom",
    [
      "entity/cow/mooshroom_red.png",
      "entity/cow/mooshroom_red_baby.png",
      "entity/cow/mooshroom_brown.png",
      "entity/cow/mooshroom_brown_baby.png",
    ],
    ["minecraft:mooshroom_baby#main"],
  ),
  mule: tex("mule", ["entity/horse/mule.png", "entity/horse/mule_baby.png"], ["minecraft:mule_baby#main"]),
  ocelot: tex("ocelot", ["entity/cat/ocelot.png", "entity/cat/ocelot_baby.png"], ["minecraft:ocelot_baby#main"]),
  parrot: tex("parrot", [
    "entity/parrot/parrot_red_blue.png",
    "entity/parrot/parrot_blue.png",
    "entity/parrot/parrot_green.png",
    "entity/parrot/parrot_yellow_blue.png",
    "entity/parrot/parrot_grey.png",
  ]),
  pig: tex(
    "pig",
    [
      "entity/pig/pig_temperate.png",
      "entity/pig/pig_temperate_baby.png",
      "entity/pig/pig_cold.png",
      "entity/pig/pig_cold_baby.png",
      "entity/pig/pig_warm.png",
      "entity/pig/pig_warm_baby.png",
    ],
    ["minecraft:pig_baby#main"],
  ),
  rabbit: tex(
    "rabbit",
    [
      "entity/rabbit/rabbit_brown.png",
      "entity/rabbit/rabbit_brown_baby.png",
      "entity/rabbit/rabbit_white.png",
      "entity/rabbit/rabbit_black.png",
      "entity/rabbit/rabbit_gold.png",
      "entity/rabbit/rabbit_salt.png",
      "entity/rabbit/rabbit_white_splotched.png",
      "entity/rabbit/rabbit_toast.png",
      "entity/rabbit/rabbit_caerbannog.png",
    ],
    ["minecraft:rabbit_baby#main"],
  ),
  salmon: {
    vanillaId: "minecraft:salmon",
    model: "minecraft:salmon#main",
    extraModels: ["minecraft:salmon_small#main", "minecraft:salmon_large#main"],
    textures: ["entity/fish/salmon.png"],
  },
  sheep: tex(
    "sheep",
    [
      "entity/sheep/sheep.png",
      "entity/sheep/sheep_baby.png",
      "entity/sheep/sheep_wool.png",
      "entity/sheep/sheep_wool_baby.png",
      "entity/sheep/sheep_wool_undercoat.png",
    ],
    ["minecraft:sheep#wool", "minecraft:sheep#wool_undercoat", "minecraft:sheep_baby#main", "minecraft:sheep_baby#wool"],
  ),
  skeleton_horse: tex(
    "skeleton_horse",
    ["entity/horse/horse_skeleton.png", "entity/horse/horse_skeleton_baby.png"],
    ["minecraft:skeleton_horse_baby#main"],
  ),
  sniffer: tex("sniffer", ["entity/sniffer/sniffer.png", "entity/sniffer/snifflet.png"], ["minecraft:sniffer_baby#main"]),
  snow_golem: tex("snow_golem", ["entity/snow_golem/snow_golem.png"]),
  squid: tex("squid", ["entity/squid/squid.png", "entity/squid/squid_baby.png"], ["minecraft:squid_baby#main"]),
  strider: tex(
    "strider",
    [
      "entity/strider/strider.png",
      "entity/strider/strider_baby.png",
      "entity/strider/strider_cold.png",
      "entity/strider/strider_cold_baby.png",
    ],
    ["minecraft:strider_baby#main"],
  ),
  sulfur_cube: tex(
    "sulfur_cube",
    [
      "entity/sulfur_cube/sulfur_cube_outer.png",
      "entity/sulfur_cube/sulfur_cube_inner.png",
      "entity/sulfur_cube/sulfur_cube_outer_small.png",
      "entity/sulfur_cube/sulfur_cube_inner_small.png",
    ],
    [
      "minecraft:sulfur_cube#inner",
      "minecraft:sulfur_cube_small#main",
      "minecraft:sulfur_cube_small#inner",
    ],
  ),
  tadpole: tex("tadpole", ["entity/tadpole/tadpole.png"]),
  tropical_fish: {
    vanillaId: "minecraft:tropical_fish",
    model: "minecraft:tropical_fish_small#main",
    extraModels: [
      "minecraft:tropical_fish_small#pattern",
      "minecraft:tropical_fish_large#main",
      "minecraft:tropical_fish_large#pattern",
    ],
    textures: [],
    dirs: ["entity/fish"],
    dirFilter: (name) => name.startsWith("tropical_"),
  },
  turtle: tex("turtle", ["entity/turtle/turtle.png", "entity/turtle/turtle_baby.png"], ["minecraft:turtle_baby#main"]),
  villager: dir("villager", "entity/villager", [
    "minecraft:villager_baby#main",
    "minecraft:villager_no_hat#main",
    "minecraft:villager_baby_no_hat#main",
  ]),
  wandering_trader: tex("wandering_trader", ["entity/wandering_trader/wandering_trader.png"]),
  zombie_horse: tex(
    "zombie_horse",
    ["entity/horse/horse_zombie.png", "entity/horse/horse_zombie_baby.png"],
    ["minecraft:zombie_horse_baby#main"],
  ),
  bee: tex(
    "bee",
    [
      "entity/bee/bee.png",
      "entity/bee/bee_baby.png",
      "entity/bee/bee_nectar.png",
      "entity/bee/bee_nectar_baby.png",
      "entity/bee/bee_angry.png",
      "entity/bee/bee_angry_baby.png",
      "entity/bee/bee_angry_nectar.png",
      "entity/bee/bee_angry_nectar_baby.png",
      "entity/bee/bee_stinger.png",
    ],
    ["minecraft:bee_baby#main", "minecraft:bee_stinger#main"],
  ),
  cave_spider: tex("cave_spider", ["entity/spider/cave_spider.png", "entity/spider/spider_eyes.png"]),
  dolphin: tex("dolphin", ["entity/dolphin/dolphin.png", "entity/dolphin/dolphin_baby.png"], [
    "minecraft:dolphin_baby#main",
  ]),
  drowned: tex(
    "drowned",
    [
      "entity/zombie/drowned.png",
      "entity/zombie/drowned_baby.png",
      "entity/zombie/drowned_outer_layer.png",
      "entity/zombie/drowned_outer_layer_baby.png",
    ],
    ["minecraft:drowned#outer", "minecraft:drowned_baby#main", "minecraft:drowned_baby#outer"],
  ),
  enderman: tex("enderman", ["entity/enderman/enderman.png", "entity/enderman/enderman_eyes.png"]),
  fox: tex(
    "fox",
    [
      "entity/fox/fox.png",
      "entity/fox/fox_baby.png",
      "entity/fox/fox_snow.png",
      "entity/fox/fox_snow_baby.png",
      "entity/fox/fox_sleep.png",
      "entity/fox/fox_sleep_baby.png",
      "entity/fox/fox_snow_sleep.png",
      "entity/fox/fox_snow_sleep_baby.png",
    ],
    ["minecraft:fox_baby#main"],
  ),
  goat: tex("goat", ["entity/goat/goat.png", "entity/goat/goat_baby.png"], ["minecraft:goat_baby#main"]),
  ghast: tex("ghast", ["entity/ghast/ghast.png", "entity/ghast/ghast_shooting.png"]),
  hoglin: tex("hoglin", ["entity/hoglin/hoglin.png", "entity/hoglin/hoglin_baby.png"], ["minecraft:hoglin_baby#main"]),
  iron_golem: tex("iron_golem", [
    "entity/iron_golem/iron_golem.png",
    "entity/iron_golem/iron_golem_crackiness_low.png",
    "entity/iron_golem/iron_golem_crackiness_medium.png",
    "entity/iron_golem/iron_golem_crackiness_high.png",
  ]),
  llama: {
    vanillaId: "minecraft:llama",
    model: "minecraft:llama#main",
    extraModels: ["minecraft:llama#decor", "minecraft:llama_baby#main", "minecraft:llama_baby#decor"],
    textures: [],
    dirs: ["entity/llama"],
  },
  guardian: tex("guardian", ["entity/guardian/guardian.png", "entity/guardian/guardian_beam.png"]),
  nautilus: tex(
    "nautilus",
    ["entity/nautilus/nautilus.png", "entity/nautilus/nautilus_baby.png"],
    ["minecraft:nautilus_baby#main"],
  ),
  panda: dir("panda", "entity/panda", ["minecraft:panda_baby#main"]),
  piglin: tex(
    "piglin",
    ["entity/piglin/piglin.png", "entity/piglin/piglin_baby.png"],
    ["minecraft:piglin_baby#main"],
  ),
  polar_bear: tex(
    "polar_bear",
    ["entity/bear/polarbear.png", "entity/bear/polarbear_baby.png"],
    ["minecraft:polar_bear_baby#main"],
  ),
  pufferfish: {
    vanillaId: "minecraft:pufferfish",
    model: "minecraft:pufferfish_medium#main",
    extraModels: ["minecraft:pufferfish_small#main", "minecraft:pufferfish_big#main"],
    textures: ["entity/fish/pufferfish.png"],
  },
  spider: tex("spider", ["entity/spider/spider.png", "entity/spider/spider_eyes.png"]),
  trader_llama: {
    vanillaId: "minecraft:trader_llama",
    model: "minecraft:trader_llama#main",
    extraModels: ["minecraft:trader_llama_baby#main", "minecraft:llama#main", "minecraft:llama_baby#main"],
    textures: [
      "entity/llama/llama_creamy.png",
      "entity/llama/llama_creamy_baby.png",
      "entity/equipment/llama_body/trader_llama.png",
      "entity/equipment/llama_body/trader_llama_baby.png",
    ],
  },
  wolf: dir("wolf", "entity/wolf", ["minecraft:wolf_baby#main"]),
  zombie_nautilus: tex(
    "zombie_nautilus",
    ["entity/nautilus/zombie_nautilus.png", "entity/nautilus/zombie_nautilus_coral.png"],
    ["minecraft:zombie_nautilus_coral#main"],
  ),
  zombified_piglin: tex(
    "zombified_piglin",
    ["entity/piglin/zombified_piglin.png", "entity/piglin/zombified_piglin_baby.png"],
    ["minecraft:zombified_piglin_baby#main"],
  ),
  blaze: tex("blaze", ["entity/blaze/blaze.png"]),
  bogged: tex("bogged", ["entity/skeleton/bogged.png", "entity/skeleton/bogged_overlay.png"], [
    "minecraft:bogged#outer",
  ]),
  breeze: tex(
    "breeze",
    ["entity/breeze/breeze.png", "entity/breeze/breeze_eyes.png", "entity/breeze/breeze_wind.png"],
    ["minecraft:breeze#eyes", "minecraft:breeze#wind"],
  ),
  creaking: tex("creaking", ["entity/creaking/creaking.png", "entity/creaking/creaking_eyes.png"], [
    "minecraft:creaking#eyes",
  ]),
  creeper: tex("creeper", ["entity/creeper/creeper.png", "entity/creeper/creeper_armor.png"], [
    "minecraft:creeper#armor",
  ]),
  elder_guardian: tex("elder_guardian", [
    "entity/guardian/guardian_elder.png",
    "entity/guardian/guardian_beam.png",
  ]),
  endermite: tex("endermite", ["entity/endermite/endermite.png"]),
  evoker: tex("evoker", ["entity/illager/evoker.png", "entity/illager/evoker_fangs.png"]),
  frostbite: tex(
    "frostbite",
    [
      "entity/zombie/frostbite.png",
      "entity/zombie/frostbite_baby.png",
      "entity/zombie/frostbite_outer_layer.png",
    ],
    ["minecraft:frostbite#outer", "minecraft:frostbite_baby#main"],
  ),
  husk: tex("husk", ["entity/zombie/husk.png", "entity/zombie/husk_baby.png"], ["minecraft:husk_baby#main"]),
  magma_cube: tex("magma_cube", ["entity/slime/magmacube.png"]),
  parched: tex("parched", ["entity/skeleton/parched.png"], ["minecraft:parched#outer"]),
  phantom: tex("phantom", ["entity/phantom/phantom.png", "entity/phantom/phantom_eyes.png"]),
  piglin_brute: tex("piglin_brute", ["entity/piglin/piglin_brute.png"]),
  pillager: tex("pillager", ["entity/illager/pillager.png"]),
  ravager: tex("ravager", ["entity/illager/ravager.png"]),
  shulker: tex("shulker", ["entity/shulker/shulker.png"]),
  silverfish: tex("silverfish", ["entity/silverfish/silverfish.png"]),
  skeleton: tex("skeleton", ["entity/skeleton/skeleton.png"]),
  slime: tex("slime", ["entity/slime/slime.png"], ["minecraft:slime#outer"]),
  stray: tex("stray", ["entity/skeleton/stray.png", "entity/skeleton/stray_overlay.png"], ["minecraft:stray#outer"]),
  vex: tex("vex", ["entity/illager/vex.png", "entity/illager/vex_charging.png"]),
  vindicator: tex("vindicator", ["entity/illager/vindicator.png"]),
  warden: tex(
    "warden",
    [
      "entity/warden/warden.png",
      "entity/warden/warden_bioluminescent_layer.png",
      "entity/warden/warden_heart.png",
      "entity/warden/warden_pulsating_spots_1.png",
      "entity/warden/warden_pulsating_spots_2.png",
    ],
    [
      "minecraft:warden#bioluminescent",
      "minecraft:warden#heart",
      "minecraft:warden#pulsating_spots",
      "minecraft:warden#tendrils",
    ],
  ),
  witch: tex("witch", ["entity/witch/witch.png"]),
  wither_skeleton: tex("wither_skeleton", ["entity/skeleton/wither_skeleton.png"]),
  zoglin: tex("zoglin", ["entity/hoglin/zoglin.png", "entity/hoglin/zoglin_baby.png"], ["minecraft:zoglin_baby#main"]),
  zombie: tex("zombie", ["entity/zombie/zombie.png", "entity/zombie/zombie_baby.png"], ["minecraft:zombie_baby#main"]),
  zombie_villager: dir("zombie_villager", "entity/zombie_villager", [
    "minecraft:zombie_villager_baby#main",
    "minecraft:zombie_villager_no_hat#main",
    "minecraft:zombie_villager_baby_no_hat#main",
  ]),
  ender_dragon: tex(
    "ender_dragon",
    [
      "entity/enderdragon/dragon.png",
      "entity/enderdragon/dragon_eyes.png",
      "entity/enderdragon/dragon_exploding.png",
    ],
  ),
  wither: tex(
    "wither",
    ["entity/wither/wither.png", "entity/wither/wither_armor.png", "entity/wither/wither_invulnerable.png"],
    ["minecraft:wither#armor"],
  ),
};

const VARIANT_COPY: Record<string, { parentId: string; model?: string; textures: string[] }> = {
  "Angry Wolf": {
    parentId: "wolf",
    textures: ["entity/wolf/wolf_angry.png", "entity/wolf/wolf_angry_baby.png"],
  },
  "Angry Bee": {
    parentId: "bee",
    textures: ["entity/bee/bee_angry.png", "entity/bee/bee_angry_baby.png"],
  },
  "Angry Enderman": {
    parentId: "enderman",
    textures: ["entity/enderman/enderman.png", "entity/enderman/enderman_eyes.png"],
  },
  "Aggressive Panda": {
    parentId: "panda",
    textures: ["entity/panda/panda_aggressive.png", "entity/panda/aggressive_panda_baby.png"],
  },
  "Aggressive Polar Bear": {
    parentId: "polar_bear",
    textures: ["entity/bear/polarbear.png", "entity/bear/polarbear_baby.png"],
  },
  "Inflated Pufferfish": {
    parentId: "pufferfish",
    model: "minecraft:pufferfish_big#main",
    textures: ["entity/fish/pufferfish.png"],
  },
  "Angry Iron Golem": {
    parentId: "iron_golem",
    textures: ["entity/iron_golem/iron_golem.png"],
  },
  "Angry Llama": {
    parentId: "llama",
    textures: ["entity/llama/llama_creamy.png"],
  },
  "Angry Trader Llama": {
    parentId: "trader_llama",
    textures: [
      "entity/llama/llama_creamy.png",
      "entity/equipment/llama_body/trader_llama.png",
    ],
  },
  "Angry Dolphin": {
    parentId: "dolphin",
    textures: ["entity/dolphin/dolphin.png"],
  },
  "Angry Nautilus": {
    parentId: "nautilus",
    textures: ["entity/nautilus/nautilus.png"],
  },
  "Hostile Piglin": {
    parentId: "piglin",
    textures: ["entity/piglin/piglin.png"],
  },
  "Angry Hoglin": {
    parentId: "hoglin",
    textures: ["entity/hoglin/hoglin.png"],
  },
};

function tex(id: string, textures: string[], extraModels: string[] = []): MobCopy {
  return {
    vanillaId: `minecraft:${id}`,
    model: `minecraft:${id}#main`,
    extraModels,
    textures,
  };
}

function dir(id: string, directory: string, extraModels: string[] = []): MobCopy {
  return {
    vanillaId: `minecraft:${id}`,
    model: `minecraft:${id}#main`,
    extraModels,
    textures: [],
    dirs: [directory],
  };
}

function namespaced(id: string): string {
  return id.includes(":") ? id : `minecraft:${id}`;
}

function stripNs(id: string): string {
  return id.startsWith("minecraft:") ? id.slice("minecraft:".length) : id;
}

function copyRel(rel: string): boolean {
  const src = join(SOURCE, rel);
  if (!existsSync(src) || !statSync(src).isFile()) {
    missingFiles.add(rel);
    return false;
  }
  const dest = join(DEST, rel);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
  copied.add(rel);
  const mcmeta = `${rel}.mcmeta`;
  if (rel.endsWith(".png") && existsSync(join(SOURCE, mcmeta))) {
    copyRel(mcmeta);
  }
  return true;
}

function copyDir(relDir: string, filter?: (name: string) => boolean): string[] {
  const srcDir = join(SOURCE, "assets/minecraft/textures", relDir);
  if (!existsSync(srcDir)) {
    missingFiles.add(`assets/minecraft/textures/${relDir}`);
    return [];
  }
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (!name.endsWith(".png") && !name.endsWith(".png.mcmeta")) continue;
      if (filter && name.endsWith(".png") && !filter(name)) continue;
      const rel = relative(SOURCE, full);
      if (copyRel(rel) && name.endsWith(".png")) out.push(rel);
    }
  };
  walk(srcDir);
  return out;
}

function textureRel(path: string): string | undefined {
  if (!path || path.startsWith("#")) return undefined;
  const clean = stripNs(path).replace(/\.png$/, "");
  return `assets/minecraft/textures/${clean}.png`;
}

const TRIM_PERMUTATION =
  /^assets\/minecraft\/textures\/trims\/items\/(helmet|chestplate|leggings|boots)_trim_[a-z0-9_]+\.png$/;

function copyTrimSupport() {
  copyRel("assets/minecraft/atlases/items.json");
  copyRel("assets/minecraft/textures/palettes/trim_base.png");
  copyDir("palettes/trim");
}

function collectTexture(path: string, textures: Set<string>) {
  const tex = textureRel(path);
  if (!tex) return;
  if (existsSync(join(SOURCE, tex))) {
    textures.add(tex);
    copyRel(tex);
    return;
  }
  const trim = tex.match(TRIM_PERMUTATION);
  if (trim) {
    const base = `assets/minecraft/textures/trims/items/${trim[1]}_trim.png`;
    textures.add(base);
    copyRel(base);
    copyTrimSupport();
    for (const palette of [
      "assets/minecraft/textures/palettes/trim_base.png",
      ...readdirSync(join(SOURCE, "assets/minecraft/textures/palettes/trim"))
        .filter((name) => name.endsWith(".png"))
        .map((name) => `assets/minecraft/textures/palettes/trim/${name}`),
    ]) {
      textures.add(palette);
    }
    return;
  }
  missingFiles.add(tex);
}

function modelRel(path: string): string | undefined {
  if (!path || path.startsWith("builtin/")) return undefined;
  const clean = stripNs(path).replace(/\.json$/, "");
  if (clean.startsWith("builtin/")) return undefined;
  return `assets/minecraft/models/${clean}.json`;
}

function collectModel(modelId: string, textures: Set<string>, modelsSeen: Set<string>) {
  const rel = modelRel(modelId);
  if (!rel || modelsSeen.has(rel)) return;
  modelsSeen.add(rel);
  if (!copyRel(rel)) return;
  const json = JSON.parse(readFileSync(join(SOURCE, rel), "utf8")) as {
    parent?: string;
    textures?: Record<string, string>;
  };
  if (json.parent) collectModel(json.parent, textures, modelsSeen);
  for (const value of Object.values(json.textures ?? {})) {
    collectTexture(value, textures);
  }
}

function walkItemDefinition(node: unknown, textures: Set<string>, modelsSeen: Set<string>) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) walkItemDefinition(item, textures, modelsSeen);
    return;
  }
  const obj = node as Record<string, unknown>;
  if (typeof obj.model === "string" && (obj.type === "minecraft:model" || obj.type === undefined)) {
    collectModel(obj.model, textures, modelsSeen);
  }
  if (typeof obj.base === "string") collectModel(obj.base, textures, modelsSeen);
  if (obj.model && typeof obj.model === "object") walkItemDefinition(obj.model, textures, modelsSeen);
  for (const [key, value] of Object.entries(obj)) {
    if (key === "model" || key === "base") continue;
    walkItemDefinition(value, textures, modelsSeen);
  }
}

function collectBlockstate(blockId: string, textures: Set<string>, modelsSeen: Set<string>): boolean {
  const rel = `assets/minecraft/blockstates/${blockId}.json`;
  if (!copyRel(rel)) return false;
  const json = JSON.parse(readFileSync(join(SOURCE, rel), "utf8")) as unknown;
  const visit = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    const obj = node as Record<string, unknown>;
    if (typeof obj.model === "string") collectModel(obj.model, textures, modelsSeen);
    for (const value of Object.values(obj)) visit(value);
  };
  visit(json);
  for (const extra of EXTRA_BLOCK_TEXTURES[blockId] ?? []) {
    textures.add(extra);
    copyRel(extra);
  }
  const skull = SKULL_ENTITY[blockId];
  if (skull) {
    textures.add(skull.texture);
    copyRel(skull.texture);
    entityModelsNeeded.add(skull.model);
  }
  return true;
}

function collectItem(itemId: string, textures: Set<string>, modelsSeen: Set<string>): boolean {
  const rel = `assets/minecraft/items/${itemId}.json`;
  if (!copyRel(rel)) return false;
  const json = JSON.parse(readFileSync(join(SOURCE, rel), "utf8")) as unknown;
  walkItemDefinition(json, textures, modelsSeen);
  return true;
}

function langId(name: string, prefer: "block" | "item" | "entity" | "biome"): string | undefined {
  const keys = langByName.get(name) ?? [];
  const ranked = keys.filter((key) => key.startsWith(`${prefer}.minecraft.`));
  const fallback = keys.filter((key) =>
    /^(block|item|entity|biome)\.minecraft\./.test(key),
  );
  const chosen = ranked[0] ?? fallback[0];
  if (!chosen) return undefined;
  const parts = chosen.split(".");
  const id = parts[2];
  if (!id) return undefined;
  return `minecraft:${id}`;
}

function fileId(name: string): string | undefined {
  const id = name.toLowerCase().replaceAll(" ", "_").replaceAll("'", "");
  if (existsSync(join(SOURCE, `assets/minecraft/blockstates/${id}.json`))) return `minecraft:${id}`;
  if (existsSync(join(SOURCE, `assets/minecraft/items/${id}.json`))) return `minecraft:${id}`;
  return undefined;
}

function isAnimated(textures: string[]): boolean {
  return textures.some((tex) => existsSync(join(SOURCE, `${tex}.mcmeta`)) || copied.has(`${tex}.mcmeta`));
}

function resolveAsset(asset: (typeof assets)[number]): {
  vanillaId: string;
  preview: PreviewKind;
  blocks: string[];
  items: string[];
  sceneFiles: string[];
} | undefined {
  const special = SPECIAL_ASSETS[asset.current];
  if (special) {
    return {
      vanillaId: special.vanillaId,
      preview: special.preview,
      blocks: special.blocks ?? [],
      items: special.items ?? [],
      sceneFiles: special.sceneFiles ?? [],
    };
  }

  const prefer =
    asset.kind === "Item" ? "item" : asset.kind === "Biome" ? "biome" : "block";
  const fromWiki = langId(asset.wiki, prefer) ?? langId(asset.current, prefer);
  const fromFile = fileId(asset.wiki) ?? fileId(asset.current);
  const vanillaId = fromWiki ?? fromFile;
  if (!vanillaId) return undefined;
  const id = stripNs(vanillaId);

  if (asset.kind === "Place" || asset.kind === "Biome" || asset.kind === "Structure" || asset.kind === "Feature") {
    return { vanillaId, preview: "scene", blocks: [], items: [], sceneFiles: [] };
  }
  if (asset.kind === "Item") {
    const blocks = existsSync(join(SOURCE, `assets/minecraft/blockstates/${id}.json`)) ? [id] : [];
    return { vanillaId, preview: "item", blocks, items: [id], sceneFiles: [] };
  }
  return { vanillaId, preview: "block", blocks: [id], items: existsSync(join(SOURCE, `assets/minecraft/items/${id}.json`)) ? [id] : [], sceneFiles: [] };
}

function copyAsset(asset: (typeof assets)[number]) {
  const resolved = resolveAsset(asset);
  const textures = new Set<string>();
  const modelsSeen = new Set<string>();
  if (!resolved) {
    missingMappings.push({ kind: "asset", current: asset.current, reason: "no vanilla id" });
    records.push({
      slug: assetSlug(asset.current),
      kind: "asset",
      current: asset.current,
      vanillaId: "",
      preview: asset.kind === "Item" ? "item" : asset.kind === "Block" || asset.kind === "Fluid" ? "block" : "scene",
      textures: [],
    });
    return;
  }

  let ok = true;
  for (const file of resolved.sceneFiles) {
    if (!copyRel(file)) ok = false;
  }
  for (const blockId of resolved.blocks) {
    if (!collectBlockstate(blockId, textures, modelsSeen)) ok = false;
    for (const related of RELATED_BLOCKS[blockId] ?? []) {
      collectBlockstate(related, textures, modelsSeen);
    }
    if (existsSync(join(SOURCE, `assets/minecraft/items/${blockId}.json`))) {
      collectItem(blockId, textures, modelsSeen);
    }
  }
  for (const itemId of resolved.items) {
    if (!collectItem(itemId, textures, modelsSeen)) ok = false;
    if (
      resolved.preview === "item" &&
      existsSync(join(SOURCE, `assets/minecraft/blockstates/${itemId}.json`)) &&
      !resolved.blocks.includes(itemId)
    ) {
      collectBlockstate(itemId, textures, modelsSeen);
    }
  }

  if (resolved.preview === "block" && resolved.blocks.length === 0) ok = false;
  if (resolved.preview === "item" && resolved.items.length === 0) ok = false;
  if (resolved.preview === "scene" && resolved.sceneFiles.length === 0 && resolved.blocks.length === 0) {
    ok = false;
  }

  const textureList = [...textures].sort();
  const model =
    resolved.preview === "block"
      ? `assets/minecraft/blockstates/${resolved.blocks[0]}.json`
      : resolved.preview === "item"
        ? `assets/minecraft/items/${resolved.items[0]}.json`
        : resolved.sceneFiles[0];

  records.push({
    slug: assetSlug(asset.current),
    kind: "asset",
    current: asset.current,
    vanillaId: resolved.vanillaId,
    preview: resolved.preview,
    model,
    textures: textureList,
    animated: isAnimated(textureList) || undefined,
  });

  if (!ok) {
    missingMappings.push({
      kind: "asset",
      current: asset.current,
      reason: `resolved ${resolved.vanillaId} but required files were missing`,
    });
  }
}

function copyMobTextures(spec: MobCopy): string[] {
  const textures: string[] = [];
  for (const texPath of spec.textures) {
    const rel = texPath.startsWith("assets/") ? texPath : `assets/minecraft/textures/${texPath}`;
    if (copyRel(rel)) textures.push(rel);
  }
  for (const directory of spec.dirs ?? []) {
    textures.push(...copyDir(directory, spec.dirFilter));
  }
  return [...new Set(textures)].sort();
}

function copyMobModels(spec: MobCopy): boolean {
  const keys = [spec.model, ...(spec.extraModels ?? [])];
  let ok = true;
  for (const key of keys) {
    if (!(key in entityModels)) {
      missingFiles.add(`entity-models.json#${key}`);
      ok = false;
      continue;
    }
    entityModelsNeeded.add(key);
  }
  return ok;
}

function copyMob(current: string, spec: MobCopy | undefined, slug: string) {
  if (!spec) {
    missingMappings.push({ kind: "mob", current, reason: "no vanilla id" });
    records.push({
      slug,
      kind: "mob",
      current,
      vanillaId: "",
      preview: "entity",
      textures: [],
    });
    return;
  }
  const textures = copyMobTextures(spec);
  const modelsOk = copyMobModels(spec);
  records.push({
    slug,
    kind: "mob",
    current,
    vanillaId: spec.vanillaId,
    preview: "entity",
    model: spec.model,
    textures,
    animated: isAnimated(textures) || undefined,
  });
  if (!modelsOk || textures.length === 0) {
    missingMappings.push({
      kind: "mob",
      current,
      reason: `resolved ${spec.vanillaId} but textures or entity model were missing`,
    });
  }
}

function writePreviewTs() {
  const assetRecords = records.filter((record) => record.kind === "asset");
  const mobRecords = records.filter((record) => record.kind === "mob");
  const body = `export type VanillaPreviewKind = "block" | "item" | "entity" | "scene";

export type VanillaPreview = {
  slug: string;
  kind: "asset" | "mob";
  current: string;
  vanillaId: string;
  preview: VanillaPreviewKind;
  model?: string;
  textures: string[];
  animated?: boolean;
};

export const vanillaPreviewAssets: VanillaPreview[] = ${JSON.stringify(assetRecords, null, 2)};

export const vanillaPreviewMobs: VanillaPreview[] = ${JSON.stringify(mobRecords, null, 2)};

const assetsByCurrent = new Map(vanillaPreviewAssets.map((record) => [record.current, record]));
const mobsByCurrent = new Map(vanillaPreviewMobs.map((record) => [record.current, record]));

export function vanillaPreviewForAsset(current: string): VanillaPreview | undefined {
  return assetsByCurrent.get(current);
}

export function vanillaPreviewForMob(current: string): VanillaPreview | undefined {
  return mobsByCurrent.get(current);
}
`;
  writeFileSync(PREVIEW_TS, body);
}

if (!existsSync(SOURCE)) {
  throw new Error(`missing Horizon resources at ${SOURCE}`);
}

rmSync(DEST, { recursive: true, force: true });
mkdirSync(DEST, { recursive: true });

for (const asset of assets) copyAsset(asset);

for (const mob of mobs) {
  const id = langId(mob.current, "entity");
  const key = id ? stripNs(id) : undefined;
  copyMob(mob.current, key ? MOB_COPY[key] : undefined, mobSlug(mob.current));
}

for (const variant of hostileVariants) {
  const variantSpec = VARIANT_COPY[variant.current];
  const parent = variantSpec ? MOB_COPY[variantSpec.parentId] : undefined;
  if (!variantSpec || !parent) {
    copyMob(variant.current, undefined, mobSlug(variant.current));
    continue;
  }
  copyMob(
    variant.current,
    {
      vanillaId: parent.vanillaId,
      model: variantSpec.model ?? parent.model,
      extraModels: parent.extraModels,
      textures: variantSpec.textures,
    },
    mobSlug(variant.current),
  );
}

const subset: Record<string, unknown> = {};
for (const key of [...entityModelsNeeded].sort()) {
  if (key in entityModels) subset[key] = entityModels[key];
}
writeFileSync(ENTITY_MODELS_OUT, `${JSON.stringify(subset)}\n`);
copied.add("entity-models.json");

writeFileSync(MANIFEST_PATH, `${JSON.stringify(records, null, 2)}\n`);
writePreviewTs();

const assetsCopied = records.filter((record) => record.kind === "asset" && record.vanillaId).length;
const mobsCopied = records.filter((record) => record.kind === "mob" && record.vanillaId).length;

console.log(`assets copied: ${assetsCopied}/${assets.length}`);
console.log(`mobs copied: ${mobsCopied}/${mobs.length + hostileVariants.length}`);
console.log(`files copied: ${copied.size}`);
console.log(`missing mappings: ${missingMappings.length}`);
for (const miss of missingMappings) {
  console.log(`  ${miss.kind}: ${miss.current} — ${miss.reason}`);
}
if (missingFiles.size) {
  console.log(`missing files: ${missingFiles.size}`);
  for (const file of [...missingFiles].sort()) console.log(`  ${file}`);
}

if (records.length !== assets.length + mobs.length + hostileVariants.length) {
  throw new Error("manifest row count does not match catalog");
}
if (missingMappings.length) process.exitCode = 1;
