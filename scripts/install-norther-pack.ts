import { existsSync, rmSync } from "fs";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const launcher = "/Users/Shared/Horizon.app/Contents/MacOS/horizon-launcher";
const resourceDir = `${root}/pack/norther-resource`;
const dataDir = `${root}/pack/norther-data`;
const resourceZip = `${root}/pack/norther-resource.zip`;
const dataZip = `${root}/pack/norther-data.zip`;

async function zipDir(dir: string, zipPath: string) {
  if (existsSync(zipPath)) rmSync(zipPath);
  const proc = Bun.spawn(["zip", "-r", "-q", zipPath, "."], { cwd: dir, stdout: "inherit", stderr: "inherit" });
  const code = await proc.exited;
  if (code !== 0) throw new Error(`zip failed for ${dir}`);
}

async function run(args: string[]) {
  const proc = Bun.spawn([launcher, ...args], { stdout: "inherit", stderr: "inherit" });
  const code = await proc.exited;
  if (code !== 0) throw new Error(`horizon-launcher ${args.join(" ")} failed`);
}

await zipDir(resourceDir, resourceZip);
await zipDir(dataDir, dataZip);

const listed = Bun.spawnSync([launcher, "packs", "list", "--instance", "Norther", "--json"]);
if (listed.exitCode !== 0) throw new Error("horizon-launcher packs list failed");
const packs = JSON.parse(listed.stdout.toString()) as { file: string }[];
for (const pack of packs) {
  if (pack.file === "norther-resource.zip" || pack.file.startsWith("norther-resource (")) {
    await run(["packs", "remove", pack.file, "--instance", "Norther"]);
  }
}

await run(["packs", "add", resourceZip, "--instance", "Norther"]);
await run(["packs", "on", "norther-resource.zip", "--instance", "Norther"]);
console.log(`installed ${resourceZip} into Norther`);
console.log(`datapack ready at ${dataZip}; add it after a Norther world exists`);
