// Run directly for a standalone preview, or import from the main resource pack build.
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");

// Horizon animates the six faces itself and supplies both the logo and Rust Edition label.
export async function writeNortherTitle(resourceRoot: string) {
  const assets = join(resourceRoot, "assets/minecraft");
  const background = join(assets, "textures/gui/title/background");
  mkdirSync(background, { recursive: true });
  for (let i = 0; i < 6; i++) {
    const face = `panorama_${i}.png`;
    copyFileSync(join(root, "src/title", face), join(background, face));
  }
  await Bun.write(join(assets, "texts/splashes.txt"), "Norther Mod\n");
}

if (import.meta.main) {
  const staging = mkdtempSync(join(tmpdir(), "norther-title-"));
  try {
    const { pack } = await Bun.file(join(root, "pack/norther-resource/pack.mcmeta")).json();
    pack.description = "Norther • Ice bastion panorama and yellow Norther Mod splash";
    await Bun.write(join(staging, "pack.mcmeta"), JSON.stringify({ pack }, null, 2));
    await writeNortherTitle(staging);
    const out = join(root, "pack/norther-splash.zip");
    const zip = Bun.spawnSync(["zip", "-qr", "-", "pack.mcmeta", "assets"], { cwd: staging });
    if (zip.exitCode !== 0) throw new Error(zip.stderr.toString());
    await Bun.write(out, zip.stdout);
    console.log(out);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}
