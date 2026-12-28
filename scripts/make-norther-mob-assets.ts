import { readFileSync, writeFileSync } from "fs";
import { mobSounds } from "./norther-mob-sounds";
import { droppedNames } from "../src/data/mobs";
import { vanillaPreviewForMob } from "../src/data/vanilla-preview";

const root = `${import.meta.dir}/..`;
const out = `${root}/pack/norther-resource/assets/minecraft`;
const soundsPath =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-25-0342a42/.local/horizon-client/26.4.1/assets/minecraft/sounds.json";

const vanillaSounds = JSON.parse(readFileSync(soundsPath, "utf8"));
const ids = droppedNames
  .map((name) => vanillaPreviewForMob(name)?.vanillaId.replace(/^minecraft:/, ""))
  .filter((id): id is string => Boolean(id));
const next = mobSounds(vanillaSounds, ids, out);
writeFileSync(`${out}/sounds.json`, `${JSON.stringify(next, null, 2)}\n`);

console.log(JSON.stringify({
  mutedSounds: Object.values(next).filter(row => !row.sounds.length).length,
  replacementSounds: Object.values(next).filter(row => row.sounds.length).length,
}, null, 2));
