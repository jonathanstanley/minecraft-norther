import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "fs";
import { gzipSync } from "zlib";

const root = "/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536";
const resourceZip = `${root}/pack/norther-resource.zip`;
const dataZip = `${root}/pack/norther-data.zip`;
const modFile = `${root}/pack/norther.hmod`;
const stage = `${root}/pack/norther-instance`;
const outZip = `${root}/pack/Norther.zip`;
const DATA_VERSION = 5141;
const VERSION_NAME = "26.4.1";

type Tag =
  | { type: "byte"; value: number }
  | { type: "int"; value: number }
  | { type: "long"; value: bigint }
  | { type: "float"; value: number }
  | { type: "string"; value: string }
  | { type: "list"; item: number; value: Tag[] }
  | { type: "compound"; value: Record<string, Tag> }
  | { type: "intArray"; value: number[] };

const TAG_END = 0;
const TAG_BYTE = 1;
const TAG_INT = 3;
const TAG_LONG = 4;
const TAG_FLOAT = 5;
const TAG_STRING = 8;
const TAG_LIST = 9;
const TAG_COMPOUND = 10;
const TAG_INT_ARRAY = 11;

function tagId(tag: Tag) {
  switch (tag.type) {
    case "byte":
      return TAG_BYTE;
    case "int":
      return TAG_INT;
    case "long":
      return TAG_LONG;
    case "float":
      return TAG_FLOAT;
    case "string":
      return TAG_STRING;
    case "list":
      return TAG_LIST;
    case "compound":
      return TAG_COMPOUND;
    case "intArray":
      return TAG_INT_ARRAY;
  }
}

class Writer {
  chunks: Buffer[] = [];
  u8(n: number) {
    this.chunks.push(Buffer.from([n & 0xff]));
  }
  i16(n: number) {
    const b = Buffer.alloc(2);
    b.writeInt16BE(n);
    this.chunks.push(b);
  }
  i32(n: number) {
    const b = Buffer.alloc(4);
    b.writeInt32BE(n);
    this.chunks.push(b);
  }
  i64(n: bigint) {
    const b = Buffer.alloc(8);
    b.writeBigInt64BE(n);
    this.chunks.push(b);
  }
  f32(n: number) {
    const b = Buffer.alloc(4);
    b.writeFloatBE(n);
    this.chunks.push(b);
  }
  str(s: string) {
    const b = Buffer.from(s, "utf8");
    this.i16(b.length);
    this.chunks.push(b);
  }
  payload(tag: Tag) {
    switch (tag.type) {
      case "byte":
        this.u8(tag.value);
        break;
      case "int":
        this.i32(tag.value);
        break;
      case "long":
        this.i64(tag.value);
        break;
      case "float":
        this.f32(tag.value);
        break;
      case "string":
        this.str(tag.value);
        break;
      case "list":
        this.u8(tag.item);
        this.i32(tag.value.length);
        for (const item of tag.value) this.payload(item);
        break;
      case "compound":
        for (const [name, child] of Object.entries(tag.value)) {
          this.u8(tagId(child));
          this.str(name);
          this.payload(child);
        }
        this.u8(TAG_END);
        break;
      case "intArray":
        this.i32(tag.value.length);
        for (const n of tag.value) this.i32(n);
        break;
    }
  }
  finish() {
    return Buffer.concat(this.chunks);
  }
}

function writeDat(path: string, rootTag: Tag) {
  const w = new Writer();
  w.u8(TAG_COMPOUND);
  w.str("");
  w.payload(rootTag);
  writeFileSync(path, gzipSync(w.finish()));
}

function str(value: string): Tag {
  return { type: "string", value };
}
function byte(value: number): Tag {
  return { type: "byte", value };
}
function int(value: number): Tag {
  return { type: "int", value };
}
function long(value: bigint): Tag {
  return { type: "long", value };
}
function float(value: number): Tag {
  return { type: "float", value };
}
function list(item: number, value: Tag[]): Tag {
  return { type: "list", item, value };
}
function compound(value: Record<string, Tag>): Tag {
  return { type: "compound", value };
}

function noiseDimension(kind: string, settings: string, preset: string): Tag {
  return compound({
    type: str(kind),
    generator: compound({
      type: str("minecraft:noise"),
      settings: str(settings),
      biome_source: compound({
        type: str("minecraft:multi_noise"),
        preset: str(preset),
      }),
    }),
  });
}

function writeWorld(worldDir: string) {
  mkdirSync(`${worldDir}/datapacks`, { recursive: true });
  mkdirSync(`${worldDir}/data/minecraft`, { recursive: true });
  cpSync(dataZip, `${worldDir}/datapacks/norther-data.zip`);
  writeFileSync(
    `${worldDir}/datapacks.json`,
    `${JSON.stringify({ enabled: ["vanilla", "file/norther-data.zip"], disabled: [] }, null, 2)}\n`,
  );

  const now = BigInt(Date.now());
  writeDat(
    `${worldDir}/level.dat`,
    compound({
      Data: compound({
        DataVersion: int(DATA_VERSION),
        Version: compound({
          Name: str(VERSION_NAME),
          Id: int(DATA_VERSION),
          Snapshot: byte(0),
          Series: str("main"),
        }),
        version: int(19133),
        LevelName: str("Norther"),
        GameType: int(1),
        Time: long(0n),
        LastPlayed: long(now),
        spawn: compound({
          pos: { type: "intArray", value: [0, 80, 0] },
          dimension: str("minecraft:overworld"),
          yaw: float(0),
          pitch: float(0),
        }),
        difficulty_settings: compound({
          difficulty: str("normal"),
          hardcore: byte(0),
          locked: byte(0),
        }),
        initialized: byte(0),
        allowCommands: byte(1),
        DataPacks: compound({
          Enabled: list(TAG_STRING, [str("vanilla"), str("file/norther-data.zip")]),
          Disabled: list(TAG_STRING, [
            str("minecart_improvements"),
            str("redstone_experiments"),
            str("trade_rebalance"),
          ]),
        }),
      }),
    }),
  );

  writeDat(
    `${worldDir}/data/minecraft/world_gen_settings.dat`,
    compound({
      data: compound({
        seed: long(1n),
        generate_structures: byte(1),
        bonus_chest: byte(0),
        dimensions: compound({
          "minecraft:overworld": noiseDimension("minecraft:overworld", "minecraft:overworld", "minecraft:overworld"),
          "minecraft:the_nether": noiseDimension("minecraft:the_nether", "minecraft:nether", "minecraft:nether"),
          "minecraft:the_end": compound({
            type: str("minecraft:the_end"),
            generator: compound({
              type: str("minecraft:noise"),
              settings: str("minecraft:end"),
              biome_source: compound({ type: str("minecraft:the_end") }),
            }),
          }),
        }),
      }),
      DataVersion: int(DATA_VERSION),
    }),
  );
}

async function zipDir(dir: string, zipPath: string) {
  if (existsSync(zipPath)) rmSync(zipPath);
  const proc = Bun.spawn(["zip", "-r", "-q", zipPath, "."], { cwd: dir, stdout: "inherit", stderr: "inherit" });
  const code = await proc.exited;
  if (code !== 0) throw new Error(`zip failed for ${dir}`);
}

await zipDir(`${root}/pack/norther-resource`, resourceZip);
await zipDir(`${root}/pack/norther-data`, dataZip);

if (!existsSync(resourceZip) || !existsSync(dataZip) || !existsSync(modFile)) {
  throw new Error("Build pack/norther-resource.zip, pack/norther-data.zip and pack/norther.hmod first");
}

rmSync(stage, { recursive: true, force: true });
mkdirSync(`${stage}/resourcepacks`, { recursive: true });
mkdirSync(`${stage}/horizon-mods`, { recursive: true });
writeFileSync(`${stage}/options.txt`, 'resourcePacks:["vanilla","file/norther-resource.zip"]\n');
writeFileSync(`${stage}/horizon-mods.txt`, "mod.norther:true\n");
cpSync(resourceZip, `${stage}/resourcepacks/norther-resource.zip`);
cpSync(modFile, `${stage}/horizon-mods/norther.hmod`);

if (existsSync(outZip)) rmSync(outZip);
const zip = Bun.spawnSync(["zip", "-r", "-q", outZip, "."], { cwd: stage });
if (zip.exitCode !== 0) throw new Error("zip failed for Norther instance");

console.log(`wrote ${outZip}`);
