import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { soundingMobs, soundsForMob } from "../src/lib/mob-sounds";
import sounds from "../pack/norther-resource/assets/minecraft/sounds.json";

test("original voices stay out of the replacement catalog", () => {
  const unchanged = [
    "creeper", "enderman", "shulker", "parrot", "vex", "hoglin", "wither",
    "warden", "slime", "pillager", "breeze", "ravager", "vindicator", "magma_cube", "guardian",
  ];
  for (const [key, event] of Object.entries(sounds)) {
    const [kind, id] = key.split(".");
    if (kind !== "entity" || !unchanged.includes(id)) continue;
    expect(key).toStartWith("entity.parrot.imitate.");
    expect(event.sounds.length).toBeGreaterThan(0);
    for (const clip of event.sounds) expect(clip.name).not.toStartWith("norther/");
  }
  expect(soundingMobs.map(mob => mob.current).sort()).toEqual([
    "Blaze", "Evoker", "Ghast", "Phantom", "Piglin", "Witch", "Wither Skeleton", "Zombie Villager",
  ]);
});

test("Sick Villager and Guard variants remain playable", () => {
  expect(soundingMobs.some(mob => mob.proposed === "Sick Villager")).toBe(true);
  const options = soundsForMob("Zombie Villager");
  expect(options.map(option => option.name)).toEqual(expect.arrayContaining(["cough", "weary", "remedy", "relief"]));
  expect(new Set(options.map(option => option.label)).size).toBe(options.length);
  expect(soundsForMob("Piglin", true)[0].action).toBe("angry");
  expect(soundsForMob("Villager")).toHaveLength(0);
});

test("zombie sounds replace the full sound pool except parrot imitations", () => {
  for (const [key, event] of Object.entries(sounds)) {
    if (key.startsWith("entity.parrot.") || !/zomb|husk|drowned|zoglin|frostbite/.test(key)) continue;
    expect(event.replace).toBe(true);
    expect(event.sounds.length).toBeGreaterThan(0);
    for (const clip of event.sounds) expect(clip.name).toStartWith("norther/");
  }
});

test("the catalog plays the same clips as the resource pack", () => {
  const src = join(import.meta.dir, "../src/audio/mobs");
  const pack = join(import.meta.dir, "../pack/norther-resource/assets/minecraft/sounds/norther");
  const catalogNames = new Set<string>();
  for (const mob of soundingMobs) {
    for (const clip of soundsForMob(mob.current)) {
      expect(clip.pitch).toBeGreaterThan(0);
      expect(clip.volume).toBeGreaterThan(0);
      expect(clip.volume).toBeLessThanOrEqual(1);
      catalogNames.add(clip.name + ".ogg");
    }
  }
  const packNames = new Set<string>();
  for (const event of Object.values(sounds)) {
    for (const clip of event.sounds) {
      if (clip.name.startsWith("norther/")) packNames.add(clip.name.slice("norther/".length) + ".ogg");
    }
  }
  expect(catalogNames.size).toBeGreaterThan(0);
  for (const name of catalogNames) expect(packNames.has(name)).toBe(true);
  expect([...packNames].sort()).toEqual(readdirSync(src).filter(name => name.endsWith(".ogg")).sort());
  expect([...packNames].sort()).toEqual(readdirSync(pack).filter(name => name.endsWith(".ogg")).sort());
  for (const name of packNames) {
    expect(readFileSync(join(src, name)).equals(readFileSync(join(pack, name)))).toBe(true);
  }
});
