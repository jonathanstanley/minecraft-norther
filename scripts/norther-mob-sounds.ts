import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

type VanillaSound = { subtitle?: string; sounds: (string | { name: string; attenuation_distance?: number })[] };
type Clip = { name: string; pitch: number; volume: number; attenuation_distance?: number };
type Cue = string | string[] | { names: string[]; pitch: number; volume: number };

function play(names: string | string[], pitch = 1, volume = 1) {
  return { names: typeof names === "string" ? [names] : names, pitch, volume };
}

const steps = ["step1", "step2", "step3"];
const sick = {
  ambient: ["cough", "sniff_cough", "muffled", "weary", "sniff_hum"],
  hurt: ["wince", "startled"],
  death: "sigh",
  step: steps,
};

// A few of these are shared events, even with regular zombie spawns disabled.
// Keep the cure unvoiced since Horizon can play it at 0.3 times normal pitch.
const patient = {
  ...sick,
  cure: play("remedy", 1.35, 0.75),
  converted: play("relief", 1, 0.8),
};
const animal = { ambient: ["low", "grunt"], hurt: "huff", death: "low" };
const guards = { ambient: ["windup", "ratchet"], hurt: "click", death: "unwind", step: "tick" };
const splashes = { ambient: "bubble", hurt: "pop", death: "splat" };
const raider = { ambient: ["question", "huff"], hurt: "startled", death: "mutter", celebrate: "happy" };
const transformed = "puff";

const voices: Record<string, Record<string, Cue>> = {
  zombie_villager: patient,
  zombie: {
    ...sick, infect: "cough", attack_wooden_door: "thump", attack_iron_door: "click",
    break_wooden_door: "unwind", destroy_egg: "crunch",
    converted_to_drowned: "bubble", converted_to_frostbite: "crunch",
  },
  husk: { ...sick, converted_to_zombie: transformed },
  frostbite: { ...sick, converted_to_zombie: transformed, throw: "whisk" },
  drowned: {
    ...sick, ambient_water: "bubble", hurt_water: "pop", death_water: "splat",
    converted_to_zombie: transformed, swim: "splat", shoot: "whisk",
  },
  zombie_horse: { ...animal, angry: "huff", eat: "crunch" },
  camel_husk: {
    ...animal, step: steps, step_sand: steps, dash: "gust", dash_ready: "puff",
    eat: "crunch", saddle: "click", sit: "thump", stand: "huff",
  },
  zombie_nautilus: {
    ...splashes, ambient_land: "plop", hurt_land: "pop", death_land: "splat",
    dash: "bubble", dash_land: "gust", dash_ready: "pop", dash_ready_land: "plop",
    eat: "crunch", riding: "bubble", swim: "splat",
  },
  zombified_piglin: { ambient: guards.ambient, angry: "ratchet", hurt: guards.hurt, death: guards.death },
  zoglin: { ...animal, angry: "huff", attack: "grunt", step: steps },
  piglin_brute: { converted_to_zombified: transformed },
  piglin: {
    ...guards, admiring_item: "chime", angry: "ratchet", celebrate: "ding",
    jealous: "click", retreat: "unwind", converted_to_zombified: transformed,
  },
  wither_skeleton: {
    ...guards, ambient: play(["windup", "click"], 0.78), step: play("tick", 0.8),
  },
  hoglin: {
    ...animal, angry: "huff", attack: "grunt", retreat: "low", converted_to_zombified: transformed,
  },
  // The Wither's block break references mob/zombie/woodbreak directly.
  wither: { break_block: "crunch" },

  // Change voices while retaining gameplay cues like the Creeper fuse and Warden heartbeat.
  creeper: { hurt: "puff", death: "gust" },
  blaze: { ambient: ["puff", "crunch"], burn: "crunch", shoot: "gust", hurt: "whisk", death: "flutter" },
  breeze: {
    idle_air: play("gust", 1.28), idle_ground: play("puff", 1.25),
    inhale: "whisk", hurt: "puff", death: "drop",
  },
  magma_cube: {
    jump: "whisk", squish: "crunch", squish_small: play("crunch", 1.4),
    hurt: "click", hurt_small: "tick", death: "flutter", death_small: "crunch",
  },
  slime: {
    attack: "splat", jump: "plop", jump_small: play("plop", 1.5), squish: "pop",
    squish_small: play("pop", 1.4), hurt: "splat", hurt_small: "plop",
    death: "bubble", death_small: "pop",
  },
  phantom: {
    ambient: play(["bird", "call"], 1.15, 0.72), hurt: "call", death: "drop",
    bite: "click", flap: "flutter", swoop: "gust",
  },
  evoker: {
    ...raider, ambient: ["mutter", "paper"], cast_spell: "thump",
    prepare_attack: "keys", prepare_summon: "paper", prepare_wololo: "question",
  },
  evoker_fangs: { attack: "click" },
  witch: { ...raider, ambient: ["hum", "keys"], celebrate: "ding" },
  pillager: raider,
  vindicator: { ...raider, ambient: play(["huff", "mutter"], 0.85), celebrate: "hoot" },
  ravager: {
    ...animal, ambient: play(["low", "grunt"], 0.8), attack: "huff", celebrate: "hoot",
    roar: play("call", 0.7), stunned: "drop",
  },
  shulker: { ambient: ["click", "pop"], hurt: "plop", hurt_closed: "tick", death: "unwind" },
  vex: { ambient: play("squeak", 0.78, 0.6), charge: "rise", death: "drop", hurt: "pop" },
  warden: {
    ambient: play("hoot", 0.75), agitated: "ratchet", angry: "windup", roar: play("rise", 0.55),
    hurt: "thump", death: play("drop", 0.65), listening: "tick", listening_angry: "click",
    nearby_close: "tick", nearby_closer: "click", nearby_closest: "windup", sniff: "puff",
  },
  guardian: { ...splashes, ambient_land: "plop", hurt_land: "pop", death_land: "splat" },
  ghast: { ambient: ["hoot", "hum"], hurt: "puff", death: "drop", scream: "rise", warn: "whisk" },
  enderman: { ambient: ["hoot", "hum"], scream: "rise", stare: "windup", hurt: "huff", death: "drop" },
};

export function mobSounds(vanilla: Record<string, VanillaSound>, dropped: string[], out: string) {
  const result: Record<string, { replace: true; subtitle?: string; sounds: Clip[] }> = {};
  const files = new Set<string>();
  function replace(key: string, cue: Cue) {
    const original = vanilla[key];
    if (!original) throw new Error(`Unknown sound event: ${key}`);
    const { names, pitch, volume } = typeof cue === "string" || Array.isArray(cue) ? play(cue) : cue;
    const first = original.sounds[0];
    const distance = typeof first === "object" ? first.attenuation_distance : undefined;
    for (const name of names) files.add(name);
    result[key] = {
      replace: true,
      subtitle: original.subtitle,
      sounds: names.map(name => ({ name: `norther/${name}`, pitch, volume, attenuation_distance: distance })),
    };
  }
  for (const key of Object.keys(vanilla)) {
    if (key.split(".").some(id => dropped.includes(id))) result[key] = { replace: true, sounds: [] };
  }
  for (const [id, cues] of Object.entries(voices)) {
    for (const [action, cue] of Object.entries(cues)) replace(`entity.${id}.${action}`, cue);
  }
  // Some imitations use raw sound files instead of following the mob event.
  for (const id of ["zombie", "zombie_villager", "husk", "frostbite", "drowned"]) {
    replace(`entity.parrot.imitate.${id}`, play(["muffled", "sniff_cough"], 1.45, 0.6));
  }
  for (const id of ["zombie_horse", "camel_husk", "zoglin"]) {
    replace(`entity.parrot.imitate.${id}`, play("grunt", 1.5, 0.6));
  }
  replace("entity.parrot.imitate.zombie_nautilus", play("pop", 1.4, 0.6));
  replace("block.note_block.imitate.zombie", "sniff_cough");

  mkdirSync(join(out, "sounds/norther"), { recursive: true });
  for (const name of files) {
    copyFileSync(join(import.meta.dir, "../src/audio/mobs", name + ".ogg"), join(out, "sounds/norther", name + ".ogg"));
  }
  return result;
}
