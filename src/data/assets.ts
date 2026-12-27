import type { LookPalette } from "../lib/recolor";

export type AssetKind = "Place" | "Biome" | "Structure" | "Feature" | "Fluid" | "Block" | "Item";

export type AssetFamily =
  | "place"
  | "wastes"
  | "soul"
  | "dusted"
  | "frost"
  | "basalt"
  | "castle"
  | "hall"
  | "quartz"
  | "light"
  | "ore"
  | "netherite"
  | "fire"
  | "progression"
  | "other";

export type { LookPalette };

export type Asset = {
  current: string;
  proposed: string;
  concept: string;
  role: string;
  kind: AssetKind;
  family: AssetFamily;
  impact: number;
  wiki: string;
  lookChanged?: boolean;
  dropped?: boolean;
  palette?: LookPalette;
};

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-").replaceAll("'", "");

export const familyLabels: Record<AssetFamily, string> = {
  place: "Place",
  wastes: "Wastes",
  soul: "Soul",
  dusted: "Dusted",
  frost: "Frost",
  basalt: "Basalt",
  castle: "Castle",
  hall: "Icestone",
  quartz: "Quartz",
  light: "Light",
  ore: "Ore",
  netherite: "Northerite",
  fire: "Fire",
  progression: "Progression",
  other: "Other",
};

const wood = (vanilla: "Crimson" | "Warped", next: "Dusted" | "Frost", family: AssetFamily, palette: LookPalette): Asset[] => {
  const look =
    next === "Dusted"
      ? "Dusted wood keeps its grain, with a light snow dusting on the brown bark."
      : "Frost wood keeps its grain. Color and luminance follow the pale ice skin.";
  const rows: Array<[string, string, string, number]> = [
    [`${vanilla} Stem`, `${next} Stem`, "Huge fir stem. Works as a log.", 5],
    [`Stripped ${vanilla} Stem`, `Stripped ${next} Stem`, "Stripped stem.", 3],
    [`${vanilla} Hyphae`, `${next} Bark`, "Bark on every side.", 3],
    [`Stripped ${vanilla} Hyphae`, `Stripped ${next} Bark`, "Stripped bark block.", 2],
    [`${vanilla} Planks`, `${next} Planks`, "Building planks.", 5],
    [`${vanilla} Stairs`, `${next} Stairs`, "Wood stairs.", 3],
    [`${vanilla} Slab`, `${next} Slab`, "Wood slab.", 3],
    [`${vanilla} Fence`, `${next} Fence`, "Wood fence.", 2],
    [`${vanilla} Fence Gate`, `${next} Fence Gate`, "Wood fence gate.", 2],
    [`${vanilla} Door`, `${next} Door`, "Wood door.", 3],
    [`${vanilla} Trapdoor`, `${next} Trapdoor`, "Wood trapdoor.", 2],
    [`${vanilla} Button`, `${next} Button`, "Wood button.", 2],
    [`${vanilla} Pressure Plate`, `${next} Pressure Plate`, "Wood pressure plate.", 2],
    [`${vanilla} Sign`, `${next} Sign`, "Wood sign.", 2],
    [`${vanilla} Hanging Sign`, `${next} Hanging Sign`, "Hanging wood sign.", 2],
    [`${vanilla} Shelf`, `${next} Shelf`, "Wood shelf.", 2],
  ];
  return rows.map(([current, proposed, role, impact]) => ({
    current,
    proposed,
    concept: look,
    role,
    kind: "Block" as const,
    family,
    impact,
    wiki: current,
    lookChanged: true,
    palette,
  }));
};

const brick = (
  current: string,
  proposed: string,
  role: string,
  impact: number,
  family: AssetFamily = "castle",
  palette: LookPalette = "ice",
): Asset => ({
  current,
  proposed,
  concept:
    palette === "deep"
      ? "Deep Norther brick keeps its grain. Faces take the dark frost blue."
      : "Norther brick keeps its grain. Faces take the light ice skin. Dark mortar becomes near white.",
  role,
  kind: "Block",
  family,
  impact,
  wiki: current,
  lookChanged: true,
  palette,
});

const icestone = (current: string, role: string, impact: number): Asset => ({
  current,
  proposed: current.replaceAll("Blackstone", "Icestone"),
  concept: "Blackstone becomes icestone. Same recipes. Color and luminance change only.",
  role,
  kind: "Block",
  family: "hall",
  impact,
  wiki: current,
  lookChanged: true,
  palette: "icestone",
});

const keep = (
  current: string,
  role: string,
  kind: AssetKind,
  family: AssetFamily,
  impact: number,
  extra: Partial<Asset> = {},
): Asset => ({
  current,
  proposed: "",
  concept: extra.concept ?? "Keep the Minecraft name and look.",
  role,
  kind,
  family,
  impact,
  wiki: extra.wiki ?? current,
  ...extra,
});

export const assets: Asset[] = [
  {
    current: "The Nether",
    proposed: "The Norther",
    concept: "Same portal and dimension. The landscape mockup is the scene goal: ice castle, dusted groves, frost groves, and frigid water.",
    role: "Second dimension. Fast travel. Unique ores, brewing, and the wither gate.",
    kind: "Place",
    family: "place",
    impact: 10,
    wiki: "The Nether",
    lookChanged: false,
  },
  {
    current: "Nether Wastes",
    proposed: "Norther Wastes",
    concept: "Most common biome. Northerrack keeps its grain with an ice skin. The vanilla biome screenshot is dropped until a scene is rebuilt.",
    role: "Open caverns, glowstone, gold ore, and most Norther mobs.",
    kind: "Biome",
    family: "wastes",
    impact: 8,
    wiki: "Nether Wastes",
    lookChanged: false,
  },
  {
    current: "Soul Sand Valley",
    proposed: "Frost Valley",
    concept: "Soul ground becomes packed frost. Blue fog can stay as cold mist. The vanilla biome screenshot is dropped until a scene is rebuilt.",
    role: "Soul sand, fossils, dried ghasts, and skeleton spawns.",
    kind: "Biome",
    family: "soul",
    impact: 7,
    wiki: "Soul Sand Valley",
    lookChanged: false,
  },
  {
    current: "Crimson Forest",
    proposed: "Dusted Forest",
    concept: "Crimson forest becomes a snowy evergreen grove with dusted wood. The vanilla biome screenshot is dropped until a scene is rebuilt.",
    role: "Yaks, guards, dusted wood, and glow lamps.",
    kind: "Biome",
    family: "dusted",
    impact: 8,
    wiki: "Crimson Forest",
    lookChanged: false,
  },
  {
    current: "Warped Forest",
    proposed: "Frost Forest",
    concept: "Warped forest keeps its shape. Color and luminance follow the pale ice skin. The vanilla biome screenshot is dropped until a scene is rebuilt.",
    role: "Frost wood, twisting vines, and endermen.",
    kind: "Biome",
    family: "frost",
    impact: 7,
    wiki: "Warped Forest",
    lookChanged: false,
  },
  keep("Basalt Deltas", "Basalt, icestone, magma cubes, and rough walking.", "Biome", "basalt", 6, {
    concept: "Keep the basalt shape. The vanilla biome screenshot is dropped until a scene is rebuilt.",
    lookChanged: false,
  }),
  {
    current: "Nether Fortress",
    proposed: "Norther Fortress",
    concept: "Same fortress layout. Norther brick takes the ice skin. Blaze and wither skeleton jobs stay.",
    role: "Only frost and royal guard spawn structure. Norther sparkle berry farms.",
    kind: "Structure",
    family: "castle",
    impact: 10,
    wiki: "Nether Fortress",
    lookChanged: true,
    palette: "ice",
  },
  {
    current: "Bastion Remnant",
    proposed: "Guard Hall",
    concept: "Same bastion loot and guards. Icestone takes the cliff slate skin. Generated Norther lava becomes frigid water.",
    role: "Guard housing, gold, northerite scrap, and Pigstep.",
    kind: "Structure",
    family: "hall",
    impact: 8,
    wiki: "Bastion Remnant",
    lookChanged: true,
    palette: "icestone",
  },
  {
    current: "Nether Fossil",
    proposed: "Norther Fossil",
    concept: "Same fossil shapes. Bone blocks take the pale frozen ice skin.",
    role: "Frost valley landmarks. Dried ghasts can sit under them.",
    kind: "Structure",
    family: "soul",
    impact: 3,
    wiki: "Nether Fossil",
    lookChanged: true,
    palette: "frost",
  },
  keep("Ruined Portal", "Broken portal, loot chest, and a head start on obsidian.", "Structure", "other", 5, {
    concept: "Northerrack takes the ice skin. Obsidian stays the Minecraft look. Stone takes cliff slate. The portal interior stays.",
    lookChanged: true,
    palette: "ice",
  }),
  {
    current: "Lava Sea",
    proposed: "Frigid Sea",
    concept: "Norther lava oceans generate as frigid aqua water. Overworld lava stays lava.",
    role: "Sea level hazard. Strider travel.",
    kind: "Feature",
    family: "fire",
    impact: 9,
    wiki: "Lava",
    lookChanged: true,
    palette: "frigid",
  },
  {
    current: "Glowstone Blob",
    proposed: "Glow Ice Cluster",
    concept: "Ceiling lights become aurora ice glow. Glowstone dust still drops.",
    role: "Natural light and glowstone dust.",
    kind: "Feature",
    family: "light",
    impact: 6,
    wiki: "Glowstone",
    lookChanged: true,
    palette: "glow",
  },
  keep("Basalt Pillar", "Soul valley and lava-sea columns.", "Feature", "basalt", 3, {
    proposed: "Basalt Pillar",
    concept: "Keep the Minecraft basalt look.",
  }),
  keep("Delta", "Basalt delta lava sheets and magma.", "Feature", "basalt", 4, {
    concept: "Basalt and magma stay. Norther delta lava generates as frigid water.",
    lookChanged: true,
    palette: "keep",
  }),
  {
    current: "Hidden Lava",
    proposed: "Hidden Frigid Water",
    concept: "Buried Norther lava pockets generate as frigid water. Overworld lava stays lava.",
    role: "Hidden fluid pockets in Norther stone.",
    kind: "Feature",
    family: "fire",
    impact: 6,
    wiki: "Lava",
    lookChanged: true,
    palette: "frigid",
  },
  {
    current: "Huge Crimson Fungus",
    proposed: "Huge Dusted Fir",
    concept: "Huge crimson fungus is restyled as a dusted fir. Needles take the evergreen skin, with snow dusting. Glow lamps take aurora ice.",
    role: "Dusted forest firs. Stems, leaves, holly, and glow lamps.",
    kind: "Feature",
    family: "dusted",
    impact: 7,
    wiki: "Huge Crimson Fungus",
    lookChanged: true,
    palette: "sparkle",
  },
  {
    current: "Huge Warped Fungus",
    proposed: "Huge Frost Fir",
    concept: "Huge warped fungus is restyled as a frost fir. Needles take the pale ice skin. Glow lamps take aurora ice.",
    role: "Frost forest firs. Stems, leaves, and glow lamps.",
    kind: "Feature",
    family: "frost",
    impact: 6,
    wiki: "Huge Warped Fungus",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Lava",
    proposed: "Lava",
    concept: "Overworld lava stays lava. Norther generated lava becomes frigid water, a different fluid in the same places.",
    role: "Overworld hazard fluid. Norther generated seas, springs, and pockets use frigid water instead.",
    kind: "Fluid",
    family: "fire",
    impact: 10,
    wiki: "Lava",
    lookChanged: true,
    palette: "frigid",
  },
  {
    current: "Fire",
    proposed: "Fire",
    concept: "Keep the fire name. Overworld fire stays fire. A blue Norther flame is catalog-only, because a resource pack cannot swap fire by dimension.",
    role: "Burns forever on Northerrack. Lights portals.",
    kind: "Fluid",
    family: "fire",
    impact: 6,
    wiki: "Fire",
    lookChanged: true,
    palette: "glimmer",
  },
  {
    current: "Soul Fire",
    proposed: "Aurora",
    concept: "Soul fire becomes aurora curtains of mint, cyan, and violet. Same extra damage.",
    role: "Aurora on frost sand and frost soil.",
    kind: "Fluid",
    family: "soul",
    impact: 4,
    wiki: "Soul Fire",
    lookChanged: true,
    palette: "aurora",
  },
  {
    current: "Nether Portal",
    proposed: "Norther Portal",
    concept: "Same obsidian frame, travel, and original purple portal look.",
    role: "Travel between the Overworld and the Norther.",
    kind: "Fluid",
    family: "place",
    impact: 10,
    wiki: "Nether Portal (block)",
    lookChanged: false,
  },
  {
    current: "Netherrack",
    proposed: "Northerrack",
    concept: "Main Norther ground. Same grain, castle ice skin. Fire can still burn forever.",
    role: "Most common Norther block.",
    kind: "Block",
    family: "wastes",
    impact: 9,
    wiki: "Netherrack",
    lookChanged: true,
    palette: "snow",
  },
  keep("Gravel", "Shore patches in the wastes.", "Block", "wastes", 2, {
    proposed: "Gravel",
    concept: "Keep the Minecraft gravel look.",
  }),
  keep("Bedrock", "Norther floor and ceiling.", "Block", "other", 4, {
    concept: "Keep the Minecraft bedrock look. Bedrock is available before the Nether.",
  }),
  keep("Obsidian", "Portal frames. Ruined portals.", "Block", "other", 8, {
    proposed: "Obsidian",
    concept: "Keep the Minecraft obsidian look.",
  }),
  {
    current: "Soul Sand",
    proposed: "Frost Sand",
    concept: "Soul faces go away. Sticky slush with a rubber duck and bubbles. Same slow walk and bubble columns.",
    role: "Slow walking. Wither summon base. Dried ghast craft.",
    kind: "Block",
    family: "soul",
    impact: 8,
    wiki: "Soul Sand",
    lookChanged: true,
    palette: "soul",
  },
  {
    current: "Soul Soil",
    proposed: "Frost Soil",
    concept: "Soul look goes away. Same aurora base. No slow walk.",
    role: "Aurora base. Aurora torch craft.",
    kind: "Block",
    family: "soul",
    impact: 5,
    wiki: "Soul Soil",
    lookChanged: true,
    palette: "soul",
  },
  keep("Magma Block", "Damaging floor. Downward bubble columns.", "Block", "fire", 5, {
    proposed: "Magma Block",
    concept: "Keep the Minecraft magma look.",
  }),
  {
    current: "Glowstone",
    proposed: "Glow Ice",
    concept: "Ceiling glowstone becomes aurora ice glow. Glowing ice stays uncommon as a placed light.",
    role: "Light block. Glowstone dust.",
    kind: "Block",
    family: "light",
    impact: 7,
    wiki: "Glowstone",
    lookChanged: true,
    palette: "glow",
  },
  {
    current: "Shroomlight",
    proposed: "Glow Lamp",
    concept: "Shroomlight becomes aurora ice glow. Same bright forest light.",
    role: "Bright light from huge firs.",
    kind: "Block",
    family: "light",
    impact: 5,
    wiki: "Shroomlight",
    lookChanged: true,
    palette: "glow",
  },
  {
    current: "Nether Gold Ore",
    proposed: "Norther Gold Ore",
    concept: "Same gold drops. Stone follows the Northerrack ice skin. Gold flecks stay gold.",
    role: "Gold nuggets in the Norther.",
    kind: "Block",
    family: "ore",
    impact: 6,
    wiki: "Nether Gold Ore",
    lookChanged: true,
    palette: "snow",
  },
  {
    current: "Nether Quartz Ore",
    proposed: "Norther Quartz Ore",
    concept: "Same quartz drops. Stone follows the Northerrack ice skin. Quartz is not recolored.",
    role: "Norther quartz and experience.",
    kind: "Block",
    family: "ore",
    impact: 6,
    wiki: "Nether Quartz Ore",
    lookChanged: true,
    palette: "snow",
  },
  keep("Ancient Debris", "Only source of northerite scrap.", "Block", "ore", 9, {
    proposed: "Glacial Debris",
    concept: "Ancient debris becomes glacial debris. Same scrap. Gold-brown flecks stay readable.",
    lookChanged: true,
    palette: "glacial",
  }),
  {
    current: "Crimson Nylium",
    proposed: "Dusted Moss",
    concept: "Crimson nylium keeps its grain as dusted moss. The moss top takes the evergreen skin. The Northerrack sides take the light ice skin.",
    role: "Dusted forest floor. Spreads with bone meal.",
    kind: "Block",
    family: "dusted",
    impact: 6,
    wiki: "Crimson Nylium",
    lookChanged: true,
    palette: "sparkle",
  },
  {
    current: "Warped Nylium",
    proposed: "Frost Moss",
    concept: "Warped nylium keeps its grain as frost moss. The moss top takes the pale ice skin. The Northerrack sides take the light ice skin.",
    role: "Frost forest floor. Spreads with bone meal.",
    kind: "Block",
    family: "frost",
    impact: 6,
    wiki: "Warped Nylium",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Crimson Fungus",
    proposed: "Dusted Fir Sprout",
    concept: "Small crimson fungus is restyled as a dusted fir sprout. Needles take the evergreen skin, with snow dusting. The stem takes the grove trunk skin.",
    role: "Grows huge dusted firs. Breeds yaks.",
    kind: "Block",
    family: "dusted",
    impact: 5,
    wiki: "Crimson Fungus",
    lookChanged: true,
    palette: "sparkle",
  },
  {
    current: "Warped Fungus",
    proposed: "Frost Fir Sprout",
    concept: "Small warped fungus is restyled as a frost fir sprout. Pale ice needles. Still breeds striders and wards yaks.",
    role: "Grows huge frost firs. Strider food.",
    kind: "Block",
    family: "frost",
    impact: 5,
    wiki: "Warped Fungus",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Crimson Roots",
    proposed: "Dusted Roots",
    concept: "Crimson roots keep their shape. Color and luminance follow the evergreen skin.",
    role: "Dusted forest ground plant.",
    kind: "Block",
    family: "dusted",
    impact: 2,
    wiki: "Crimson Roots",
    lookChanged: true,
    palette: "sparkle",
  },
  {
    current: "Warped Roots",
    proposed: "Frost Roots",
    concept: "Warped roots keep their shape. Color and luminance follow the pale ice skin.",
    role: "Frost forest ground plant.",
    kind: "Block",
    family: "frost",
    impact: 2,
    wiki: "Warped Roots",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Nether Sprouts",
    proposed: "Norther Sprouts",
    concept: "Norther sprouts keep their shape. Color and luminance follow the pale ice skin.",
    role: "Frost forest grass.",
    kind: "Block",
    family: "frost",
    impact: 2,
    wiki: "Nether Sprouts",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Weeping Vines",
    proposed: "Holly",
    concept: "Weeping vines hang from the ceiling. They become holly with evergreen leaves and red berries. Same climb.",
    role: "Climbable hanging holly.",
    kind: "Block",
    family: "dusted",
    impact: 3,
    wiki: "Weeping Vines",
    lookChanged: true,
    palette: "sparkle",
  },
  {
    current: "Twisting Vines",
    proposed: "Frost Vines",
    concept: "Twisting vines keep their shape. Color and luminance follow the pale ice skin.",
    role: "Climbable frost vines.",
    kind: "Block",
    family: "frost",
    impact: 3,
    wiki: "Twisting Vines",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Nether Wart Block",
    proposed: "Norther Sparkle Block",
    concept: "Nether wart block keeps its grain as a Norther sparkle block. Color and luminance follow the evergreen skin, with sparkle glints.",
    role: "Huge dusted fir leaves.",
    kind: "Block",
    family: "dusted",
    impact: 4,
    wiki: "Nether Wart Block",
    lookChanged: true,
    palette: "sparkle",
  },
  {
    current: "Warped Wart Block",
    proposed: "Frost Leaves",
    concept: "Warped wart block keeps its grain as frost leaves. Color and luminance follow the pale ice skin.",
    role: "Huge frost fir leaves.",
    kind: "Block",
    family: "frost",
    impact: 4,
    wiki: "Warped Wart Block",
    lookChanged: true,
    palette: "frost",
  },
  ...wood("Crimson", "Dusted", "dusted", "cocoa"),
  ...wood("Warped", "Frost", "frost", "frost"),
  brick("Nether Bricks", "Norther Bricks", "Fortress brick.", 8),
  brick("Cracked Nether Bricks", "Cracked Norther Bricks", "Cracked fortress brick.", 3),
  brick("Chiseled Nether Bricks", "Chiseled Norther Bricks", "Chiseled fortress brick.", 3),
  brick("Nether Brick Stairs", "Norther Brick Stairs", "Fortress stairs.", 4),
  brick("Nether Brick Slab", "Norther Brick Slab", "Fortress slab.", 4),
  brick("Nether Brick Wall", "Norther Brick Wall", "Fortress wall.", 3),
  brick("Nether Brick Fence", "Norther Brick Fence", "Fortress fence.", 4),
  brick("Red Nether Bricks", "Deep Norther Bricks", "Deep fortress brick.", 4, "castle", "deep"),
  brick("Red Nether Brick Stairs", "Deep Norther Brick Stairs", "Deep brick stairs.", 2, "castle", "deep"),
  brick("Red Nether Brick Slab", "Deep Norther Brick Slab", "Deep brick slab.", 2, "castle", "deep"),
  brick("Red Nether Brick Wall", "Deep Norther Brick Wall", "Deep brick wall.", 2, "castle", "deep"),
  keep("Basalt", "Basalt delta and soul valley stone.", "Block", "basalt", 5, {
    proposed: "Basalt",
    concept: "Keep the Minecraft basalt look.",
  }),
  keep("Polished Basalt", "Polished basalt pillar.", "Block", "basalt", 3, {
    proposed: "Polished Basalt",
    concept: "Keep the Minecraft basalt look.",
  }),
  keep("Smooth Basalt", "Smooth basalt from lava and blue ice.", "Block", "basalt", 2, {
    proposed: "Smooth Basalt",
    concept: "Keep the Minecraft basalt look.",
  }),
  icestone("Blackstone", "Norther cobblestone stand-in. Guard hall stone.", 6),
  icestone("Blackstone Stairs", "Icestone stairs.", 3),
  icestone("Blackstone Slab", "Icestone slab.", 3),
  icestone("Blackstone Wall", "Icestone wall.", 2),
  icestone("Gilded Blackstone", "Guard hall gold ore.", 5),
  icestone("Polished Blackstone", "Polished icestone.", 4),
  icestone("Polished Blackstone Stairs", "Polished icestone stairs.", 2),
  icestone("Polished Blackstone Slab", "Polished icestone slab.", 2),
  icestone("Polished Blackstone Wall", "Polished icestone wall.", 2),
  icestone("Polished Blackstone Button", "Polished icestone button.", 2),
  icestone("Polished Blackstone Pressure Plate", "Polished icestone pressure plate.", 2),
  icestone("Polished Blackstone Bricks", "Guard hall brick.", 4),
  icestone("Cracked Polished Blackstone Bricks", "Cracked guard hall brick.", 2),
  icestone("Chiseled Polished Blackstone", "Chiseled guard hall brick.", 2),
  icestone("Polished Blackstone Brick Stairs", "Guard hall brick stairs.", 2),
  icestone("Polished Blackstone Brick Slab", "Guard hall brick slab.", 2),
  icestone("Polished Blackstone Brick Wall", "Guard hall brick wall.", 2),
  keep("Block of Quartz", "Quartz building block.", "Block", "quartz", 4, {
    proposed: "Block of Norther Quartz",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Chiseled Quartz Block", "Chiseled quartz.", "Block", "quartz", 2, {
    proposed: "Chiseled Norther Quartz",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Quartz Pillar", "Quartz pillar.", "Block", "quartz", 3, {
    proposed: "Norther Quartz Pillar",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Quartz Bricks", "Quartz bricks.", "Block", "quartz", 2, {
    proposed: "Norther Quartz Bricks",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Smooth Quartz Block", "Smooth quartz.", "Block", "quartz", 3, {
    proposed: "Smooth Norther Quartz",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Quartz Stairs", "Quartz stairs.", "Block", "quartz", 2, {
    proposed: "Norther Quartz Stairs",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Quartz Slab", "Quartz slab.", "Block", "quartz", 2, {
    proposed: "Norther Quartz Slab",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Smooth Quartz Stairs", "Smooth quartz stairs.", "Block", "quartz", 2, {
    proposed: "Smooth Norther Quartz Stairs",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Smooth Quartz Slab", "Smooth quartz slab.", "Block", "quartz", 2, {
    proposed: "Smooth Norther Quartz Slab",
    concept: "Keep the quartz look. Name follows Norther quartz.",
  }),
  keep("Crying Obsidian", "Respawn anchor craft. Ruined portal loot.", "Block", "other", 5, {
    proposed: "Crying Obsidian",
    concept: "Keep the Minecraft crying obsidian look.",
  }),
  keep("Respawn Anchor", "Norther respawn point. Charges with glowstone.", "Block", "light", 6, {
    proposed: "Rest Anchor",
    concept: "Same charges and explosion if used outside the Norther. Keep the crying obsidian hull.",
  }),
  keep("Lodestone", "Locks a compass in the Norther and End.", "Block", "other", 4, {
    concept: "Same compass lock. The stone takes the ice skin.",
    lookChanged: true,
    palette: "ice",
  }),
  keep("Block of Netherite", "Beacon base. Storage block.", "Block", "netherite", 5, {
    proposed: "Block of Northerite",
    concept: "Name follows Northerite. The metal takes the glacial slate skin.",
    lookChanged: true,
    palette: "glacial",
  }),
  keep("Bone Block", "Norther fossil blocks.", "Block", "soul", 2, {
    proposed: "Bone Block",
    concept: "Keep the Minecraft bone block look. Bone blocks are available before the Nether.",
  }),
  keep("Monster Spawner", "Blaze spawners in fortresses.", "Block", "castle", 8, {
    proposed: "Monster Spawner",
    concept: "Keep the Minecraft monster spawner look. Spawners are available before the Nether.",
  }),
  {
    current: "Soul Torch",
    proposed: "Aurora Torch",
    concept: "Soul torch becomes an aurora torch. Wood stays. Flame takes the aurora skin.",
    role: "Dim light. Repels piglins.",
    kind: "Block",
    family: "soul",
    impact: 4,
    wiki: "Soul Torch",
    lookChanged: true,
    palette: "aurora",
  },
  {
    current: "Soul Lantern",
    proposed: "Aurora Lantern",
    concept: "Soul lantern becomes an aurora lantern. Same shape, aurora skin.",
    role: "Dim hanging light. Repels piglins.",
    kind: "Block",
    family: "soul",
    impact: 3,
    wiki: "Soul Lantern",
    lookChanged: true,
    palette: "aurora",
  },
  {
    current: "Soul Campfire",
    proposed: "Aurora Hearth",
    concept: "Soul campfire becomes an aurora hearth. Logs stay. Flame takes the aurora skin.",
    role: "Cooks food. Damages mobs. Renewable soul soil.",
    kind: "Block",
    family: "soul",
    impact: 4,
    wiki: "Soul Campfire",
    lookChanged: true,
    palette: "aurora",
  },
  {
    current: "Dried Ghast",
    proposed: "Dried Gas",
    concept: "Same dry block and water revive. The dry body takes the packed frost skin.",
    role: "Revives into a ghastling, then a happy ghast.",
    kind: "Block",
    family: "soul",
    impact: 4,
    wiki: "Dried Ghast",
    lookChanged: true,
    palette: "soul",
  },
  keep("Brown Mushroom", "Norther wastes plant. Mushroom stew.", "Block", "wastes", 1, {
    proposed: "Brown Mushroom",
    concept: "Keep the Minecraft brown mushroom look. Mushrooms are available before the Nether.",
  }),
  keep("Red Mushroom", "Norther wastes plant. Mushroom stew.", "Block", "wastes", 1, {
    proposed: "Red Mushroom",
    concept: "Keep the Minecraft red mushroom look. Mushrooms are available before the Nether.",
  }),
  {
    current: "Nether Wart",
    proposed: "Norther Sparkle Berry",
    concept: "Brewing still needs this crop. The crop takes the grove berry skin.",
    role: "Awkward potion base. Fortress farms.",
    kind: "Item",
    family: "progression",
    impact: 10,
    wiki: "Nether Wart",
    lookChanged: true,
    palette: "berry",
  },
  {
    current: "Nether Quartz",
    proposed: "Norther Quartz",
    concept: "Same quartz uses. Keep the quartz look.",
    lookChanged: false,
    role: "Redstone, observers, daylight sensors, quartz blocks.",
    kind: "Item",
    family: "quartz",
    impact: 6,
    wiki: "Nether Quartz",
  },
  {
    current: "Glowstone Dust",
    proposed: "Glow Ice Dust",
    concept: "Same dust. Aurora ice glow skin.",
    role: "Glowstone, respawn anchors, thicker potions.",
    kind: "Item",
    family: "light",
    impact: 6,
    wiki: "Glowstone Dust",
    lookChanged: true,
    palette: "glow",
  },
  {
    current: "Blaze Rod",
    proposed: "Frost Rod",
    concept: "Blaze is Frost. The rod takes a light ice crystal skin. Same brewing stand and eye of ender craft. Item rename is still open.",
    role: "Brewing stands. Blaze powder.",
    kind: "Item",
    family: "progression",
    impact: 10,
    wiki: "Blaze Rod",
    lookChanged: true,
    palette: "ice",
  },
  {
    current: "Blaze Powder",
    proposed: "Frost Powder",
    concept: "Same powder uses. Ice instead of fire.",
    role: "Eyes of ender, fire charges, brewing fuel.",
    kind: "Item",
    family: "progression",
    impact: 9,
    wiki: "Blaze Powder",
    lookChanged: true,
    palette: "ice",
  },
  {
    current: "Ghast Tear",
    proposed: "Gas Tear",
    concept: "Ghast is Gas. Same regeneration and end crystal craft.",
    role: "Regeneration potions. End crystals.",
    kind: "Item",
    family: "progression",
    impact: 8,
    wiki: "Ghast Tear",
  },
  {
    current: "Magma Cream",
    proposed: "Hail Cream",
    concept: "Magma cube is Hail Cube. Same fire resistance craft.",
    role: "Fire resistance potions. Magma blocks.",
    kind: "Item",
    family: "progression",
    impact: 6,
    wiki: "Magma Cream",
    lookChanged: true,
    palette: "hail",
  },
  {
    current: "Fire Charge",
    proposed: "Fire Charge",
    concept: "Keep the fire charge name. Same fire charge use.",
    role: "Dispenser fireballs. Lights fire and portals.",
    kind: "Item",
    family: "fire",
    impact: 4,
    wiki: "Fire Charge",
    lookChanged: true,
    palette: "glimmer",
  },
  {
    current: "Nether Brick",
    proposed: "Norther Brick",
    concept: "Item form of fortress brick.",
    role: "Crafts Norther bricks and fences.",
    kind: "Item",
    family: "castle",
    impact: 4,
    wiki: "Nether Brick",
    lookChanged: true,
    palette: "ice",
  },
  {
    current: "Netherite Scrap",
    proposed: "Northerite Scrap",
    concept: "Same scrap. Name follows the Norther. The metal takes the glacial slate skin.",
    role: "Smelted from glacial debris.",
    kind: "Item",
    family: "netherite",
    impact: 8,
    wiki: "Netherite Scrap",
    lookChanged: true,
    palette: "glacial",
  },
  {
    current: "Netherite Ingot",
    proposed: "Northerite Ingot",
    concept: "Same upgrade metal. The ingot takes the glacial slate skin.",
    role: "Upgrades diamond gear.",
    kind: "Item",
    family: "netherite",
    impact: 8,
    wiki: "Netherite Ingot",
    lookChanged: true,
    palette: "glacial",
  },
  ...[
    "Netherite Sword",
    "Netherite Pickaxe",
    "Netherite Axe",
    "Netherite Shovel",
    "Netherite Hoe",
    "Netherite Spear",
    "Netherite Helmet",
    "Netherite Chestplate",
    "Netherite Leggings",
    "Netherite Boots",
    "Netherite Horse Armor",
    "Netherite Nautilus Armor",
  ].map((current) =>
    keep(current, "Northerite gear.", "Item", "netherite", current.includes("Pickaxe") || current.includes("Sword") || current.includes("Chest") ? 6 : 4, {
      proposed: current.replace("Netherite", "Northerite"),
      concept: "Same stats. Name follows Northerite. The metal takes the glacial slate skin. Wood handles stay.",
      lookChanged: true,
      palette: "glacial",
    }),
  ),
  {
    current: "Nether Star",
    proposed: "Norther Star",
    concept: "Wither still drops it. Beacons stay. The star takes aurora ice glow.",
    role: "Beacon craft.",
    kind: "Item",
    family: "progression",
    impact: 8,
    wiki: "Nether Star",
    lookChanged: true,
    palette: "glow",
  },
  {
    current: "Warped Fungus on a Stick",
    proposed: "Frost Fir Sprout on a Rod",
    concept: "Same strider steering. Frost fir sprout on a rod. Pale ice skin.",
    role: "Rides and boosts striders.",
    kind: "Item",
    family: "frost",
    impact: 5,
    wiki: "Warped Fungus on a Stick",
    lookChanged: true,
    palette: "frost",
  },
  {
    current: "Wither Skeleton Skull",
    proposed: "Royal Guard Helm",
    concept: "Wither skeleton is Royal Guard. Three helms still summon the wither.",
    role: "Wither summon. Wearable head.",
    kind: "Item",
    family: "progression",
    impact: 9,
    wiki: "Wither Skeleton Skull",
    lookChanged: true,
    palette: "keep",
  },
  {
    current: "Music Disc Pigstep",
    proposed: "Music Disc Guardstep",
    concept: "Same disc. Guard hall loot.",
    role: "Bastion music disc.",
    kind: "Item",
    family: "hall",
    impact: 2,
    wiki: "Music Disc Pigstep",
  },
  keep("Rib Armor Trim Smithing Template", "Norther fortress armor trim.", "Item", "castle", 2, {
    wiki: "Rib Armor Trim",
    proposed: "Rib Armor Trim",
    concept: "Keep the trim. Fortress loot stays.",
  }),
  keep("Snout Armor Trim Smithing Template", "Guard hall armor trim.", "Item", "hall", 2, {
    wiki: "Snout Armor Trim",
    proposed: "Snout Armor Trim",
    concept: "Keep the trim. Guard hall loot stays.",
  }),
];

export const droppedNames = assets.filter((asset) => asset.dropped).map((asset) => asset.current);

export function isDropped(name: string): boolean {
  return droppedNames.includes(name);
}

export function isRenamed(asset: Asset): boolean {
  return Boolean(asset.proposed) && asset.proposed !== asset.current && !asset.dropped;
}

export function hasNewLook(asset: Asset): boolean {
  return Boolean(asset.lookChanged) && !asset.dropped;
}

export function hasPackLook(asset: Asset): boolean {
  if (!hasNewLook(asset)) return false;
  return asset.current !== "Fire" && asset.current !== "Lava" && asset.current !== "Lava Sea" && asset.current !== "Hidden Lava";
}

export function isScenePending(asset: Asset): boolean {
  return asset.kind === "Biome";
}

export function isChanged(asset: Asset): boolean {
  return isRenamed(asset) || hasNewLook(asset);
}

export function listedAssets(): Asset[] {
  return assets.filter((asset) => !asset.dropped);
}

export function assetsForGroup(group: string): Asset[] {
  if (group === "dropped") return assets.filter((asset) => asset.dropped);
  const listed = listedAssets();
  if (group === "changed") return listed.filter((asset) => isChanged(asset));
  if (group === "gate") return listed.filter((asset) => asset.impact >= 9);
  return listed.filter((asset) => asset.kind.toLowerCase() === group);
}

export function assetsForFamily(family: string): Asset[] {
  return listedAssets().filter((asset) => asset.family === family);
}

export function sortAssets(list: Asset[], key: string): Asset[] {
  const copy = [...list];
  copy.sort((a, b) => {
    if (key === "name") return a.current.localeCompare(b.current);
    if (key === "proposed") return (a.proposed || a.current).localeCompare(b.proposed || b.current) || a.current.localeCompare(b.current);
    if (key === "kind") return a.kind.localeCompare(b.kind) || a.current.localeCompare(b.current);
    if (key === "family") return a.family.localeCompare(b.family) || a.current.localeCompare(b.current);
    return b.impact - a.impact || a.current.localeCompare(b.current);
  });
  return copy;
}
