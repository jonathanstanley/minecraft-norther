# Minecraft Norther plan

Kid-friendly Minecraft presentation notes.

## Site

The mob list is an Astro site:

- Local: `bun install && bun run dev`
- Catalog cards use the baked designed images in `public/assets/renamed/` and `public/mobs/renamed/`
- Choose **Sounds** on the mob catalog to browse replacement voices and effects. Select a sound on a card and press Play. The same button stops playback.
- Astro reads the event list from `pack/norther-resource/assets/minecraft/sounds.json` and serves the original clips in `src/audio/mobs/`. Run `bun test scripts/mob-sounds.test.ts` to check that the catalog and resource pack agree.
- Pack rebuild: `bun run pack`
- Horizon trial instance: `Norther`
- Live: https://jonathanstanley.github.io/minecraft-norther/
- Wording: `/wording/` has death messages, advancements, subtitles, effects, and screens. Block, item, place, and mob names stay on the asset and mob catalogs.

## Notes

- Site data in `src/data/` is the source of truth for names and wording
- [norther.md](norther.md)
- [mobs.md](mobs.md)
- [scope.md](scope.md)
- [OPEN.md](OPEN.md)
- [AGENTS.md](AGENTS.md)
- [language/looks.md](language/looks.md)
- [language/names.md](language/names.md)
- Nether-origin assets change. Overworld-available assets stay vanilla. Overworld fire and lava stay vanilla. Norther generated lava becomes frigid water.
