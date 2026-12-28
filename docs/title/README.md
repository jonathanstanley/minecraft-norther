# Norther title panorama

![Norther title screen in Horizon](splash.png)

The six images in `src/title` come from a single Horizon panorama inside a naturally generated bastion. Horizon supplies the pan, the Minecraft logo and the Rust Edition badge. The resource pack supplies the scenery and the yellow “Norther Mod” splash.

## Capture location

I used Horizon 26.4.1 nightly `050b304` with Norther enabled before world creation, seed `20261227`, and a render distance of 20 chunks. The bastion is in `minecraft:the_nether` near `-224 68 112`. The Guards and snow particles can move between captures.

To revisit the view in a creative test world, enter spectator mode, then run these commands with Horizon's control socket enabled.

```sh
horizon-ctl command 'execute in minecraft:the_nether run tp @s -211 67 108'
horizon-ctl wait-for loaded
horizon-ctl camera pose -209.57 69.58 106.64 90 0
horizon-ctl panorama "$PWD/bastion" --format cube --size 1024
horizon-ctl camera off
```

To open facing west, use the west, north, east and south files for faces 0 through 3. Rotate the up file 90° clockwise for face 4 and the down file 90° counterclockwise for face 5. Keep all six faces from the same capture.

`bun run pack` includes the panorama in Norther. To build just the menu as a standalone resource pack, run `bun scripts/build-norther-title.ts`.
