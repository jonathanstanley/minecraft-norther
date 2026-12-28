import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { soundingMobs, soundsForMob } from "../src/lib/mob-sounds";
import { listedMobs } from "../src/data/mobs";
import sounds from "../pack/norther-resource/assets/minecraft/sounds.json";

test("every kept hostile mob has a player, including the Sick Villager", () => {
  for (const mob of listedMobs().filter(mob => mob.group === "Hostile")) {
    expect(soundingMobs).toContain(mob);
  }
  expect(soundingMobs.some(mob => mob.proposed === "Sick Villager")).toBe(true);
  const options = soundsForMob("Zombie Villager");
  expect(options.map(option => option.name)).toEqual(expect.arrayContaining(["cough", "weary", "remedy", "relief"]));
  expect(new Set(options.map(option => option.label)).size).toBe(options.length);
  expect(soundsForMob("Piglin", true)[0].action).toBe("angry");
  expect(soundsForMob("Villager")).toHaveLength(0);
});

test("zombie sounds replace the full sound pool, including imitations and shared events", () => {
  for (const [key, event] of Object.entries(sounds)) {
    if (!/zomb|husk|drowned|zoglin|frostbite|wither\.break_block/.test(key)) continue;
    expect(event.replace).toBe(true);
    expect(event.sounds.length).toBeGreaterThan(0);
    for (const clip of event.sounds) expect(clip.name).toStartWith("norther/");
  }
});

test("the catalog plays the same clips as the resource pack", () => {
  const src = join(import.meta.dir, "../src/audio/mobs");
  const pack = join(import.meta.dir, "../pack/norther-resource/assets/minecraft/sounds/norther");
  const names = new Set<string>();
  for (const mob of soundingMobs) {
    for (const clip of soundsForMob(mob.current)) {
      expect(clip.pitch).toBeGreaterThan(0);
      expect(clip.volume).toBeGreaterThan(0);
      expect(clip.volume).toBeLessThanOrEqual(1);
      names.add(clip.name + ".ogg");
    }
  }
  expect([...names].sort()).toEqual(readdirSync(src).filter(name => name.endsWith(".ogg")).sort());
  for (const name of names) {
    expect(readFileSync(join(src, name)).equals(readFileSync(join(pack, name)))).toBe(true);
  }
});
