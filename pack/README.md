# Norther pack trial

The Norther pack is tried on a separate Horizon instance so the vanilla Horizon instance stays untouched.

## Instance

Horizon keeps a separate instance list for each macOS user. The clone was created for the `work` account:

- Name: `Norther`
- Id: `norther`
- Game folder: `/Users/work/Library/Application Support/horizon/instances/norther`
- Play still starts the original `Horizon` instance.

The Horizon window running on this Mac is the `tv` account, so that window does not list the `work` clone. Drop this shared instance zip onto that Horizon window to add Norther there:

- `/Users/Shared/Norther/Norther.zip`
- `/Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536/pack/Norther.zip`

The zip already includes the enabled Norther resource pack. Play needs a Microsoft account that owns Minecraft: Java Edition. After the first Norther world exists, add the datapack.

## Staging folders

These folders hold the pack sources. Rebuild them with `bun run pack`.

- Resource pack: `pack/norther-resource/`
- Datapack: `pack/norther-data/`

Minecraft 26.4.1 uses pack format 104 for resource packs and 129 for datapacks, with `min_format` and `max_format` in `pack.mcmeta`.

## Install later

Zip each staging folder so `pack.mcmeta` sits at the root of the zip. Then install into the Norther instance.

Resource pack:

```sh
/Users/Shared/Horizon.app/Contents/MacOS/horizon-launcher packs add /Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536/pack/norther-resource.zip --instance Norther
/Users/Shared/Horizon.app/Contents/MacOS/horizon-launcher packs on norther-resource.zip --instance Norther
```

Play the Norther instance from the launcher, or:

```sh
/Users/Shared/Horizon.app/Contents/MacOS/horizon-launcher play --instance Norther --world NortherTrial --creative
```

Datapack, after a Norther world exists:

```sh
/Users/Shared/Horizon.app/Contents/MacOS/horizon-launcher worlds datapack-add WORLD /Users/work/.t3/scratch/2026-12-25-i-want-to-mod-my-d7867536/pack/norther-data.zip --instance Norther
```

Replace `WORLD` with the world folder name from:

```sh
/Users/Shared/Horizon.app/Contents/MacOS/horizon-launcher worlds list --instance Norther
```

`packs add` copies the resource pack into the instance. `packs on` turns it on. `worlds datapack-add` copies the datapack into that world; the game turns it on when the world opens.
