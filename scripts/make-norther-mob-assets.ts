import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { droppedNames } from "../src/data/mobs";
import { vanillaPreviewForMob } from "../src/data/vanilla-preview";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const out = `${root}/pack/norther-resource/assets/minecraft`;
const soundsPath =
  "/Users/work/Library/Application Support/horizon-launcher/versions/nightly-2026-12-25-0342a42/.local/horizon-client/26.4.1/assets/minecraft/sounds.json";

const vanillaSounds = JSON.parse(readFileSync(soundsPath, "utf8")) as Record<string, unknown>;
const ids = droppedNames
  .map((name) => vanillaPreviewForMob(name)?.vanillaId.replace(/^minecraft:/, ""))
  .filter((id): id is string => Boolean(id));
const next: Record<string, { replace: true; sounds: never[] }> = {};
for (const key of Object.keys(vanillaSounds)) {
  if (ids.some((id) => key === `entity.${id}` || key.startsWith(`entity.${id}.`) || key.endsWith(`.${id}`) || key.includes(`.${id}.`) || key.includes(`imitate.${id}`))) {
    next[key] = { replace: true, sounds: [] };
  }
}
mkdirSync(`${out}/sounds`, { recursive: true });
writeFileSync(`${out}/sounds.json`, `${JSON.stringify(next, null, 2)}\n`);
console.log(JSON.stringify({ mutedSounds: Object.keys(next).length }, null, 2));
