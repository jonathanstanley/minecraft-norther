# Look formula

Most Norther looks keep the Minecraft texture. Only color, luminance, and skin change. Huge firs, holly, and soul sand are restyled.

Items that originate in the Nether should be changed. Items available before the Nether keep the Minecraft name and look. If the same item exists in both places, keep the Overworld view vanilla. Give the Norther a different view only when that split is possible.

Real-world blocks keep the Minecraft default look. Do not recolor quartz, basalt, obsidian, crying obsidian, gravel, or magma.

Overworld fire stays fire. Overworld lava stays lava. The resource pack does not replace those global textures. In the Norther, generated lava becomes frigid water. A blue Norther fire is a catalog view only, because a vanilla pack cannot swap fire by dimension.

Crimson wood is the Dusted series. Keep the brown grain and add a snow dusting.

Weeping vines hang from the ceiling. Restyle them as holly with evergreen leaves and red berries. Do not change climb gameplay.

Replacement assets are baked ahead of time into `public/assets/renamed/`. The catalog serves those files. It does not recolor on page load.

The landscape mockup and the frigid-water mockup are the scene goal. Each asset class uses one formula derived from that scene: castle ice blues, deep cliff blues, aqua frigid water, evergreen groves, and aurora highlights. A hill climb scores the generated-world blocks against those mockup bands and keeps the class formulas distinct.

## Steps

1. Cube icons keep the original Minecraft texels. Each texel is one square of color. Scene renders such as the fortress, guard hall, ruined portal, and delta keep their original pixels so the structure grain stays readable.
2. Read the texel mean `(R, G, B)`.
3. Measure luminance with Rec. 709:

```
Y = 0.2126 R + 0.7152 G + 0.0722 B
```

4. Normalize against the image itself, using the 4th and 96th percentiles so grain stays visible:

```
t = clamp((Y - Ylo) / max(8, Yhi - Ylo), 0, 1)
```

5. Paint the class skin from `t` with a linear luminance curve. The original contrast stays. Ice brick and fortress models invert the darkest texels, such as mortar, toward white. Northerrack keeps its grain as castle ice. Scene renders measure `t` inside each material, so ruined-portal Northerrack stays ice and delta lava stays aqua. Norther Gold Ore and Norther Quartz Ore keep the ore flecks readable on the ice faces. Quartz flecks on Norther Quartz Ore stay the original quartz color.

## Skins

| Skin | Target | Use |
|---|---|---|
| snow / ice | castle ice `#6189ba`, shadow `#325682`, pale ice `#b4c9e5`, near-white mortar on brick | Norther ground, Norther brick, fortress, lodestone, nylium sides |
| frost | pale castle ice `#b4c9e5`, lighter than Northerrack | Warped → Frost, frost bone, fossils |
| deep | long-frozen deep water `#104269` | Red Norther brick |
| sparkle | evergreen needles `#203a26` with whole-texel white, aqua, and violet glints | Crimson foliage → Dusted, Norther Sparkle Block |
| cocoa | grove trunk brown `#32200c` with snow dusting | Dusted wood |
| berry | grove berry red | Norther Sparkle Berry, vine tips |
| soul | packed frost blue `#496f9e` | Frost soil, dried gas |
| icestone | cliff slate `#212f45` | Blackstone → Icestone |
| glacial | dark ice `#212f45` with pale gold flecks | Ancient → Glacial, Northerite |
| glow | aurora ice glow, cyan `#67ccd0` and mint `#a0e6ed` on pale ice | Glow Ice, glow lamps, Norther Star |
| frigid | aqua lake `#5797d0` with pale ice flecks | Norther catalog view of lava as frigid water |
| hail | pale cracked ice `#8aa7cc` with readable cracks | Hail cream |
| glimmer | cyan, mint, ice, gold core | Norther catalog view of fire |
| aurora | cyan `#67ccd0`, mint `#a0e6ed`, violet `#888ecf` | Soul fire → Aurora |

Gold flecks on Norther Gold Ore and Gilded Icestone stay gold. Light flecks on Glacial Debris become pale gold on the glacial skin. Quartz, basalt, obsidian, crying obsidian, gravel, magma, mushrooms, bone blocks, bedrock, and monster spawners keep the Minecraft look. Overworld fire and lava keep the Minecraft look. Norther Quartz Ore keeps the original quartz color on a slightly deeper ice host so the flecks stay readable. Dusted wood keeps brown grain with a snow dusting. Wood on the aurora torch and aurora hearth stays wood. The aurora lantern keeps an icestone frame and paints aurora only on the glass. Norther Sparkle Block and Norther Sparkle Berry get whole-texel star glints. Huge Dusted Fir and Huge Frost Fir are rebuilt as fir trees with a visible trunk, stacked needle skirts, drooping branch tips, snow on each skirt, berries, and glow lamps. Fir sprouts are small firs. Weeping vines hang from the ceiling and become holly with evergreen leaves and red berries. Soul sand becomes sticky ice slush with rubber ducks and bubbles, and the soul faces go away. Delta keeps basalt and magma. The catalog can still show Norther delta water as frigid aqua. The Norther Portal is unchanged. Ruined portals keep the portal interior and obsidian, and take the ice and cliff slate skins. Lodestone and Northerite take the matching Norther skins. Rest anchors keep the crying obsidian hull.

Biome screenshots are scene pictures, not voxel assets. The catalog drops those vanilla screenshots and shows a pending scene until each biome is rebuilt. The Norther card uses the landscape mockup.

The same input always gives the same output.
