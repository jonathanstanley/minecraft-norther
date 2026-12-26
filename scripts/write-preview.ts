import { readFileSync, writeFileSync } from "fs";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
let html = readFileSync(`${root}/dist/index.html`, "utf8");
html = html.replaceAll(
  'src="/minecraft-norther/mobs/',
  `src="${root}/public/mobs/`,
);
writeFileSync(`${root}/dist/preview.html`, html);
console.log("preview written");
