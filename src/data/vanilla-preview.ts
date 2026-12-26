export type VanillaPreviewKind = "block" | "item" | "entity" | "scene";

export type VanillaPreview = {
  slug: string;
  kind: "asset" | "mob";
  current: string;
  vanillaId: string;
  preview: VanillaPreviewKind;
  model?: string;
  textures: string[];
  animated?: boolean;
};

export const vanillaPreviewAssets: VanillaPreview[] = [
  {
    "slug": "the-nether",
    "kind": "asset",
    "current": "The Nether",
    "vanillaId": "minecraft:the_nether",
    "preview": "scene",
    "model": "data/minecraft/dimension_type/the_nether.json",
    "textures": []
  },
  {
    "slug": "nether-wastes",
    "kind": "asset",
    "current": "Nether Wastes",
    "vanillaId": "minecraft:nether_wastes",
    "preview": "scene",
    "model": "data/minecraft/worldgen/biome/nether_wastes.json",
    "textures": []
  },
  {
    "slug": "soul-sand-valley",
    "kind": "asset",
    "current": "Soul Sand Valley",
    "vanillaId": "minecraft:soul_sand_valley",
    "preview": "scene",
    "model": "data/minecraft/worldgen/biome/soul_sand_valley.json",
    "textures": []
  },
  {
    "slug": "crimson-forest",
    "kind": "asset",
    "current": "Crimson Forest",
    "vanillaId": "minecraft:crimson_forest",
    "preview": "scene",
    "model": "data/minecraft/worldgen/biome/crimson_forest.json",
    "textures": []
  },
  {
    "slug": "warped-forest",
    "kind": "asset",
    "current": "Warped Forest",
    "vanillaId": "minecraft:warped_forest",
    "preview": "scene",
    "model": "data/minecraft/worldgen/biome/warped_forest.json",
    "textures": []
  },
  {
    "slug": "basalt-deltas",
    "kind": "asset",
    "current": "Basalt Deltas",
    "vanillaId": "minecraft:basalt_deltas",
    "preview": "scene",
    "model": "data/minecraft/worldgen/biome/basalt_deltas.json",
    "textures": []
  },
  {
    "slug": "nether-fortress",
    "kind": "asset",
    "current": "Nether Fortress",
    "vanillaId": "minecraft:fortress",
    "preview": "scene",
    "model": "data/minecraft/worldgen/structure/fortress.json",
    "textures": []
  },
  {
    "slug": "bastion-remnant",
    "kind": "asset",
    "current": "Bastion Remnant",
    "vanillaId": "minecraft:bastion_remnant",
    "preview": "scene",
    "model": "data/minecraft/worldgen/structure/bastion_remnant.json",
    "textures": []
  },
  {
    "slug": "nether-fossil",
    "kind": "asset",
    "current": "Nether Fossil",
    "vanillaId": "minecraft:nether_fossil",
    "preview": "scene",
    "model": "data/minecraft/worldgen/structure/nether_fossil.json",
    "textures": []
  },
  {
    "slug": "ruined-portal",
    "kind": "asset",
    "current": "Ruined Portal",
    "vanillaId": "minecraft:ruined_portal",
    "preview": "scene",
    "model": "data/minecraft/worldgen/structure/ruined_portal.json",
    "textures": []
  },
  {
    "slug": "lava-sea",
    "kind": "asset",
    "current": "Lava Sea",
    "vanillaId": "minecraft:lava",
    "preview": "block",
    "model": "assets/minecraft/blockstates/lava.json",
    "textures": [
      "assets/minecraft/textures/block/lava_flow.png",
      "assets/minecraft/textures/block/lava_still.png"
    ],
    "animated": true
  },
  {
    "slug": "glowstone-blob",
    "kind": "asset",
    "current": "Glowstone Blob",
    "vanillaId": "minecraft:glowstone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/glowstone.json",
    "textures": [
      "assets/minecraft/textures/block/glowstone.png"
    ]
  },
  {
    "slug": "basalt-pillar",
    "kind": "asset",
    "current": "Basalt Pillar",
    "vanillaId": "minecraft:basalt_pillar",
    "preview": "scene",
    "model": "data/minecraft/worldgen/feature/basalt_pillar.json",
    "textures": [
      "assets/minecraft/textures/block/basalt_side.png",
      "assets/minecraft/textures/block/basalt_top.png"
    ]
  },
  {
    "slug": "delta",
    "kind": "asset",
    "current": "Delta",
    "vanillaId": "minecraft:delta",
    "preview": "scene",
    "model": "data/minecraft/worldgen/feature/delta.json",
    "textures": [
      "assets/minecraft/textures/block/lava_flow.png",
      "assets/minecraft/textures/block/lava_still.png",
      "assets/minecraft/textures/block/magma.png"
    ],
    "animated": true
  },
  {
    "slug": "hidden-lava",
    "kind": "asset",
    "current": "Hidden Lava",
    "vanillaId": "minecraft:lava",
    "preview": "block",
    "model": "assets/minecraft/blockstates/lava.json",
    "textures": [
      "assets/minecraft/textures/block/lava_flow.png",
      "assets/minecraft/textures/block/lava_still.png"
    ],
    "animated": true
  },
  {
    "slug": "huge-crimson-fungus",
    "kind": "asset",
    "current": "Huge Crimson Fungus",
    "vanillaId": "minecraft:crimson_fungus",
    "preview": "scene",
    "model": "data/minecraft/worldgen/feature/crimson_fungus.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_nylium.png",
      "assets/minecraft/textures/block/crimson_nylium_side.png",
      "assets/minecraft/textures/block/crimson_stem.png",
      "assets/minecraft/textures/block/crimson_stem_top.png",
      "assets/minecraft/textures/block/nether_wart_block.png",
      "assets/minecraft/textures/block/netherrack.png",
      "assets/minecraft/textures/block/shroomlight.png",
      "assets/minecraft/textures/block/weeping_vines.png",
      "assets/minecraft/textures/block/weeping_vines_plant.png"
    ],
    "animated": true
  },
  {
    "slug": "huge-warped-fungus",
    "kind": "asset",
    "current": "Huge Warped Fungus",
    "vanillaId": "minecraft:warped_fungus",
    "preview": "scene",
    "model": "data/minecraft/worldgen/feature/warped_fungus.json",
    "textures": [
      "assets/minecraft/textures/block/netherrack.png",
      "assets/minecraft/textures/block/shroomlight.png",
      "assets/minecraft/textures/block/twisting_vines.png",
      "assets/minecraft/textures/block/twisting_vines_plant.png",
      "assets/minecraft/textures/block/warped_nylium.png",
      "assets/minecraft/textures/block/warped_nylium_side.png",
      "assets/minecraft/textures/block/warped_stem.png",
      "assets/minecraft/textures/block/warped_stem_top.png",
      "assets/minecraft/textures/block/warped_wart_block.png"
    ],
    "animated": true
  },
  {
    "slug": "lava",
    "kind": "asset",
    "current": "Lava",
    "vanillaId": "minecraft:lava",
    "preview": "block",
    "model": "assets/minecraft/blockstates/lava.json",
    "textures": [
      "assets/minecraft/textures/block/lava_flow.png",
      "assets/minecraft/textures/block/lava_still.png"
    ],
    "animated": true
  },
  {
    "slug": "fire",
    "kind": "asset",
    "current": "Fire",
    "vanillaId": "minecraft:fire",
    "preview": "block",
    "model": "assets/minecraft/blockstates/fire.json",
    "textures": [
      "assets/minecraft/textures/block/fire_0.png",
      "assets/minecraft/textures/block/fire_1.png"
    ],
    "animated": true
  },
  {
    "slug": "soul-fire",
    "kind": "asset",
    "current": "Soul Fire",
    "vanillaId": "minecraft:soul_fire",
    "preview": "block",
    "model": "assets/minecraft/blockstates/soul_fire.json",
    "textures": [
      "assets/minecraft/textures/block/soul_fire_0.png",
      "assets/minecraft/textures/block/soul_fire_1.png"
    ],
    "animated": true
  },
  {
    "slug": "nether-portal",
    "kind": "asset",
    "current": "Nether Portal",
    "vanillaId": "minecraft:nether_portal",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_portal.json",
    "textures": [
      "assets/minecraft/textures/block/nether_portal.png"
    ],
    "animated": true
  },
  {
    "slug": "netherrack",
    "kind": "asset",
    "current": "Netherrack",
    "vanillaId": "minecraft:netherrack",
    "preview": "block",
    "model": "assets/minecraft/blockstates/netherrack.json",
    "textures": [
      "assets/minecraft/textures/block/netherrack.png"
    ]
  },
  {
    "slug": "gravel",
    "kind": "asset",
    "current": "Gravel",
    "vanillaId": "minecraft:gravel",
    "preview": "block",
    "model": "assets/minecraft/blockstates/gravel.json",
    "textures": [
      "assets/minecraft/textures/block/gravel.png"
    ]
  },
  {
    "slug": "bedrock",
    "kind": "asset",
    "current": "Bedrock",
    "vanillaId": "minecraft:bedrock",
    "preview": "block",
    "model": "assets/minecraft/blockstates/bedrock.json",
    "textures": [
      "assets/minecraft/textures/block/bedrock.png"
    ]
  },
  {
    "slug": "obsidian",
    "kind": "asset",
    "current": "Obsidian",
    "vanillaId": "minecraft:obsidian",
    "preview": "block",
    "model": "assets/minecraft/blockstates/obsidian.json",
    "textures": [
      "assets/minecraft/textures/block/obsidian.png"
    ]
  },
  {
    "slug": "soul-sand",
    "kind": "asset",
    "current": "Soul Sand",
    "vanillaId": "minecraft:soul_sand",
    "preview": "block",
    "model": "assets/minecraft/blockstates/soul_sand.json",
    "textures": [
      "assets/minecraft/textures/block/soul_sand.png"
    ]
  },
  {
    "slug": "soul-soil",
    "kind": "asset",
    "current": "Soul Soil",
    "vanillaId": "minecraft:soul_soil",
    "preview": "block",
    "model": "assets/minecraft/blockstates/soul_soil.json",
    "textures": [
      "assets/minecraft/textures/block/soul_soil.png"
    ]
  },
  {
    "slug": "magma-block",
    "kind": "asset",
    "current": "Magma Block",
    "vanillaId": "minecraft:magma_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/magma_block.json",
    "textures": [
      "assets/minecraft/textures/block/magma.png"
    ],
    "animated": true
  },
  {
    "slug": "glowstone",
    "kind": "asset",
    "current": "Glowstone",
    "vanillaId": "minecraft:glowstone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/glowstone.json",
    "textures": [
      "assets/minecraft/textures/block/glowstone.png"
    ]
  },
  {
    "slug": "shroomlight",
    "kind": "asset",
    "current": "Shroomlight",
    "vanillaId": "minecraft:shroomlight",
    "preview": "block",
    "model": "assets/minecraft/blockstates/shroomlight.json",
    "textures": [
      "assets/minecraft/textures/block/shroomlight.png"
    ]
  },
  {
    "slug": "nether-gold-ore",
    "kind": "asset",
    "current": "Nether Gold Ore",
    "vanillaId": "minecraft:nether_gold_ore",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_gold_ore.json",
    "textures": [
      "assets/minecraft/textures/block/nether_gold_ore.png"
    ]
  },
  {
    "slug": "nether-quartz-ore",
    "kind": "asset",
    "current": "Nether Quartz Ore",
    "vanillaId": "minecraft:nether_quartz_ore",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_quartz_ore.json",
    "textures": [
      "assets/minecraft/textures/block/nether_quartz_ore.png"
    ]
  },
  {
    "slug": "ancient-debris",
    "kind": "asset",
    "current": "Ancient Debris",
    "vanillaId": "minecraft:ancient_debris",
    "preview": "block",
    "model": "assets/minecraft/blockstates/ancient_debris.json",
    "textures": [
      "assets/minecraft/textures/block/ancient_debris_side.png",
      "assets/minecraft/textures/block/ancient_debris_top.png"
    ]
  },
  {
    "slug": "crimson-nylium",
    "kind": "asset",
    "current": "Crimson Nylium",
    "vanillaId": "minecraft:crimson_nylium",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_nylium.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_nylium.png",
      "assets/minecraft/textures/block/crimson_nylium_side.png",
      "assets/minecraft/textures/block/netherrack.png"
    ]
  },
  {
    "slug": "warped-nylium",
    "kind": "asset",
    "current": "Warped Nylium",
    "vanillaId": "minecraft:warped_nylium",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_nylium.json",
    "textures": [
      "assets/minecraft/textures/block/netherrack.png",
      "assets/minecraft/textures/block/warped_nylium.png",
      "assets/minecraft/textures/block/warped_nylium_side.png"
    ]
  },
  {
    "slug": "crimson-fungus",
    "kind": "asset",
    "current": "Crimson Fungus",
    "vanillaId": "minecraft:crimson_fungus",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_fungus.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_fungus.png"
    ],
    "animated": true
  },
  {
    "slug": "warped-fungus",
    "kind": "asset",
    "current": "Warped Fungus",
    "vanillaId": "minecraft:warped_fungus",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_fungus.json",
    "textures": [
      "assets/minecraft/textures/block/warped_fungus.png"
    ],
    "animated": true
  },
  {
    "slug": "crimson-roots",
    "kind": "asset",
    "current": "Crimson Roots",
    "vanillaId": "minecraft:crimson_roots",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_roots.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_roots.png"
    ]
  },
  {
    "slug": "warped-roots",
    "kind": "asset",
    "current": "Warped Roots",
    "vanillaId": "minecraft:warped_roots",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_roots.json",
    "textures": [
      "assets/minecraft/textures/block/warped_roots.png"
    ]
  },
  {
    "slug": "nether-sprouts",
    "kind": "asset",
    "current": "Nether Sprouts",
    "vanillaId": "minecraft:nether_sprouts",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_sprouts.json",
    "textures": [
      "assets/minecraft/textures/block/nether_sprouts.png",
      "assets/minecraft/textures/item/nether_sprouts.png"
    ],
    "animated": true
  },
  {
    "slug": "weeping-vines",
    "kind": "asset",
    "current": "Weeping Vines",
    "vanillaId": "minecraft:weeping_vines",
    "preview": "block",
    "model": "assets/minecraft/blockstates/weeping_vines.json",
    "textures": [
      "assets/minecraft/textures/block/weeping_vines.png",
      "assets/minecraft/textures/block/weeping_vines_plant.png"
    ]
  },
  {
    "slug": "twisting-vines",
    "kind": "asset",
    "current": "Twisting Vines",
    "vanillaId": "minecraft:twisting_vines",
    "preview": "block",
    "model": "assets/minecraft/blockstates/twisting_vines.json",
    "textures": [
      "assets/minecraft/textures/block/twisting_vines.png",
      "assets/minecraft/textures/block/twisting_vines_plant.png"
    ]
  },
  {
    "slug": "nether-wart-block",
    "kind": "asset",
    "current": "Nether Wart Block",
    "vanillaId": "minecraft:nether_wart_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_wart_block.json",
    "textures": [
      "assets/minecraft/textures/block/nether_wart_block.png"
    ]
  },
  {
    "slug": "warped-wart-block",
    "kind": "asset",
    "current": "Warped Wart Block",
    "vanillaId": "minecraft:warped_wart_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_wart_block.json",
    "textures": [
      "assets/minecraft/textures/block/warped_wart_block.png"
    ]
  },
  {
    "slug": "crimson-stem",
    "kind": "asset",
    "current": "Crimson Stem",
    "vanillaId": "minecraft:crimson_stem",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_stem.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_stem.png",
      "assets/minecraft/textures/block/crimson_stem_top.png"
    ],
    "animated": true
  },
  {
    "slug": "stripped-crimson-stem",
    "kind": "asset",
    "current": "Stripped Crimson Stem",
    "vanillaId": "minecraft:stripped_crimson_stem",
    "preview": "block",
    "model": "assets/minecraft/blockstates/stripped_crimson_stem.json",
    "textures": [
      "assets/minecraft/textures/block/stripped_crimson_stem.png",
      "assets/minecraft/textures/block/stripped_crimson_stem_top.png"
    ]
  },
  {
    "slug": "crimson-hyphae",
    "kind": "asset",
    "current": "Crimson Hyphae",
    "vanillaId": "minecraft:crimson_hyphae",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_hyphae.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_stem.png"
    ],
    "animated": true
  },
  {
    "slug": "stripped-crimson-hyphae",
    "kind": "asset",
    "current": "Stripped Crimson Hyphae",
    "vanillaId": "minecraft:stripped_crimson_hyphae",
    "preview": "block",
    "model": "assets/minecraft/blockstates/stripped_crimson_hyphae.json",
    "textures": [
      "assets/minecraft/textures/block/stripped_crimson_stem.png"
    ]
  },
  {
    "slug": "crimson-planks",
    "kind": "asset",
    "current": "Crimson Planks",
    "vanillaId": "minecraft:crimson_planks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_planks.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-stairs",
    "kind": "asset",
    "current": "Crimson Stairs",
    "vanillaId": "minecraft:crimson_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-slab",
    "kind": "asset",
    "current": "Crimson Slab",
    "vanillaId": "minecraft:crimson_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_slab.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-fence",
    "kind": "asset",
    "current": "Crimson Fence",
    "vanillaId": "minecraft:crimson_fence",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_fence.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-fence-gate",
    "kind": "asset",
    "current": "Crimson Fence Gate",
    "vanillaId": "minecraft:crimson_fence_gate",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_fence_gate.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-door",
    "kind": "asset",
    "current": "Crimson Door",
    "vanillaId": "minecraft:crimson_door",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_door.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_door_bottom.png",
      "assets/minecraft/textures/block/crimson_door_top.png",
      "assets/minecraft/textures/item/crimson_door.png"
    ]
  },
  {
    "slug": "crimson-trapdoor",
    "kind": "asset",
    "current": "Crimson Trapdoor",
    "vanillaId": "minecraft:crimson_trapdoor",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_trapdoor.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_trapdoor.png"
    ]
  },
  {
    "slug": "crimson-button",
    "kind": "asset",
    "current": "Crimson Button",
    "vanillaId": "minecraft:crimson_button",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_button.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-pressure-plate",
    "kind": "asset",
    "current": "Crimson Pressure Plate",
    "vanillaId": "minecraft:crimson_pressure_plate",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_pressure_plate.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png"
    ]
  },
  {
    "slug": "crimson-sign",
    "kind": "asset",
    "current": "Crimson Sign",
    "vanillaId": "minecraft:crimson_sign",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_sign.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_planks.png",
      "assets/minecraft/textures/block/crimson_sign.png",
      "assets/minecraft/textures/item/crimson_sign.png"
    ]
  },
  {
    "slug": "crimson-hanging-sign",
    "kind": "asset",
    "current": "Crimson Hanging Sign",
    "vanillaId": "minecraft:crimson_hanging_sign",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_hanging_sign.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_hanging_sign.png",
      "assets/minecraft/textures/block/stripped_crimson_stem.png",
      "assets/minecraft/textures/item/crimson_hanging_sign.png"
    ]
  },
  {
    "slug": "crimson-shelf",
    "kind": "asset",
    "current": "Crimson Shelf",
    "vanillaId": "minecraft:crimson_shelf",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crimson_shelf.json",
    "textures": [
      "assets/minecraft/textures/block/crimson_shelf.png",
      "assets/minecraft/textures/block/stripped_crimson_stem.png"
    ]
  },
  {
    "slug": "warped-stem",
    "kind": "asset",
    "current": "Warped Stem",
    "vanillaId": "minecraft:warped_stem",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_stem.json",
    "textures": [
      "assets/minecraft/textures/block/warped_stem.png",
      "assets/minecraft/textures/block/warped_stem_top.png"
    ],
    "animated": true
  },
  {
    "slug": "stripped-warped-stem",
    "kind": "asset",
    "current": "Stripped Warped Stem",
    "vanillaId": "minecraft:stripped_warped_stem",
    "preview": "block",
    "model": "assets/minecraft/blockstates/stripped_warped_stem.json",
    "textures": [
      "assets/minecraft/textures/block/stripped_warped_stem.png",
      "assets/minecraft/textures/block/stripped_warped_stem_top.png"
    ]
  },
  {
    "slug": "warped-hyphae",
    "kind": "asset",
    "current": "Warped Hyphae",
    "vanillaId": "minecraft:warped_hyphae",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_hyphae.json",
    "textures": [
      "assets/minecraft/textures/block/warped_stem.png"
    ],
    "animated": true
  },
  {
    "slug": "stripped-warped-hyphae",
    "kind": "asset",
    "current": "Stripped Warped Hyphae",
    "vanillaId": "minecraft:stripped_warped_hyphae",
    "preview": "block",
    "model": "assets/minecraft/blockstates/stripped_warped_hyphae.json",
    "textures": [
      "assets/minecraft/textures/block/stripped_warped_stem.png"
    ]
  },
  {
    "slug": "warped-planks",
    "kind": "asset",
    "current": "Warped Planks",
    "vanillaId": "minecraft:warped_planks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_planks.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-stairs",
    "kind": "asset",
    "current": "Warped Stairs",
    "vanillaId": "minecraft:warped_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-slab",
    "kind": "asset",
    "current": "Warped Slab",
    "vanillaId": "minecraft:warped_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_slab.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-fence",
    "kind": "asset",
    "current": "Warped Fence",
    "vanillaId": "minecraft:warped_fence",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_fence.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-fence-gate",
    "kind": "asset",
    "current": "Warped Fence Gate",
    "vanillaId": "minecraft:warped_fence_gate",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_fence_gate.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-door",
    "kind": "asset",
    "current": "Warped Door",
    "vanillaId": "minecraft:warped_door",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_door.json",
    "textures": [
      "assets/minecraft/textures/block/warped_door_bottom.png",
      "assets/minecraft/textures/block/warped_door_top.png",
      "assets/minecraft/textures/item/warped_door.png"
    ]
  },
  {
    "slug": "warped-trapdoor",
    "kind": "asset",
    "current": "Warped Trapdoor",
    "vanillaId": "minecraft:warped_trapdoor",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_trapdoor.json",
    "textures": [
      "assets/minecraft/textures/block/warped_trapdoor.png"
    ]
  },
  {
    "slug": "warped-button",
    "kind": "asset",
    "current": "Warped Button",
    "vanillaId": "minecraft:warped_button",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_button.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-pressure-plate",
    "kind": "asset",
    "current": "Warped Pressure Plate",
    "vanillaId": "minecraft:warped_pressure_plate",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_pressure_plate.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png"
    ]
  },
  {
    "slug": "warped-sign",
    "kind": "asset",
    "current": "Warped Sign",
    "vanillaId": "minecraft:warped_sign",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_sign.json",
    "textures": [
      "assets/minecraft/textures/block/warped_planks.png",
      "assets/minecraft/textures/block/warped_sign.png",
      "assets/minecraft/textures/item/warped_sign.png"
    ]
  },
  {
    "slug": "warped-hanging-sign",
    "kind": "asset",
    "current": "Warped Hanging Sign",
    "vanillaId": "minecraft:warped_hanging_sign",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_hanging_sign.json",
    "textures": [
      "assets/minecraft/textures/block/stripped_warped_stem.png",
      "assets/minecraft/textures/block/warped_hanging_sign.png",
      "assets/minecraft/textures/item/warped_hanging_sign.png"
    ]
  },
  {
    "slug": "warped-shelf",
    "kind": "asset",
    "current": "Warped Shelf",
    "vanillaId": "minecraft:warped_shelf",
    "preview": "block",
    "model": "assets/minecraft/blockstates/warped_shelf.json",
    "textures": [
      "assets/minecraft/textures/block/stripped_warped_stem.png",
      "assets/minecraft/textures/block/warped_shelf.png"
    ]
  },
  {
    "slug": "nether-bricks",
    "kind": "asset",
    "current": "Nether Bricks",
    "vanillaId": "minecraft:nether_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/nether_bricks.png"
    ]
  },
  {
    "slug": "cracked-nether-bricks",
    "kind": "asset",
    "current": "Cracked Nether Bricks",
    "vanillaId": "minecraft:cracked_nether_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/cracked_nether_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/cracked_nether_bricks.png"
    ]
  },
  {
    "slug": "chiseled-nether-bricks",
    "kind": "asset",
    "current": "Chiseled Nether Bricks",
    "vanillaId": "minecraft:chiseled_nether_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/chiseled_nether_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/chiseled_nether_bricks.png"
    ]
  },
  {
    "slug": "nether-brick-stairs",
    "kind": "asset",
    "current": "Nether Brick Stairs",
    "vanillaId": "minecraft:nether_brick_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_brick_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/nether_bricks.png"
    ]
  },
  {
    "slug": "nether-brick-slab",
    "kind": "asset",
    "current": "Nether Brick Slab",
    "vanillaId": "minecraft:nether_brick_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_brick_slab.json",
    "textures": [
      "assets/minecraft/textures/block/nether_bricks.png"
    ]
  },
  {
    "slug": "nether-brick-wall",
    "kind": "asset",
    "current": "Nether Brick Wall",
    "vanillaId": "minecraft:nether_brick_wall",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_brick_wall.json",
    "textures": [
      "assets/minecraft/textures/block/nether_bricks.png"
    ]
  },
  {
    "slug": "nether-brick-fence",
    "kind": "asset",
    "current": "Nether Brick Fence",
    "vanillaId": "minecraft:nether_brick_fence",
    "preview": "block",
    "model": "assets/minecraft/blockstates/nether_brick_fence.json",
    "textures": [
      "assets/minecraft/textures/block/nether_bricks.png"
    ]
  },
  {
    "slug": "red-nether-bricks",
    "kind": "asset",
    "current": "Red Nether Bricks",
    "vanillaId": "minecraft:red_nether_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/red_nether_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/red_nether_bricks.png"
    ]
  },
  {
    "slug": "red-nether-brick-stairs",
    "kind": "asset",
    "current": "Red Nether Brick Stairs",
    "vanillaId": "minecraft:red_nether_brick_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/red_nether_brick_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/red_nether_bricks.png"
    ]
  },
  {
    "slug": "red-nether-brick-slab",
    "kind": "asset",
    "current": "Red Nether Brick Slab",
    "vanillaId": "minecraft:red_nether_brick_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/red_nether_brick_slab.json",
    "textures": [
      "assets/minecraft/textures/block/red_nether_bricks.png"
    ]
  },
  {
    "slug": "red-nether-brick-wall",
    "kind": "asset",
    "current": "Red Nether Brick Wall",
    "vanillaId": "minecraft:red_nether_brick_wall",
    "preview": "block",
    "model": "assets/minecraft/blockstates/red_nether_brick_wall.json",
    "textures": [
      "assets/minecraft/textures/block/red_nether_bricks.png"
    ]
  },
  {
    "slug": "basalt",
    "kind": "asset",
    "current": "Basalt",
    "vanillaId": "minecraft:basalt",
    "preview": "block",
    "model": "assets/minecraft/blockstates/basalt.json",
    "textures": [
      "assets/minecraft/textures/block/basalt_side.png",
      "assets/minecraft/textures/block/basalt_top.png"
    ]
  },
  {
    "slug": "polished-basalt",
    "kind": "asset",
    "current": "Polished Basalt",
    "vanillaId": "minecraft:polished_basalt",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_basalt.json",
    "textures": [
      "assets/minecraft/textures/block/polished_basalt_side.png",
      "assets/minecraft/textures/block/polished_basalt_top.png"
    ]
  },
  {
    "slug": "smooth-basalt",
    "kind": "asset",
    "current": "Smooth Basalt",
    "vanillaId": "minecraft:smooth_basalt",
    "preview": "block",
    "model": "assets/minecraft/blockstates/smooth_basalt.json",
    "textures": [
      "assets/minecraft/textures/block/smooth_basalt.png"
    ]
  },
  {
    "slug": "blackstone",
    "kind": "asset",
    "current": "Blackstone",
    "vanillaId": "minecraft:blackstone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/blackstone.json",
    "textures": [
      "assets/minecraft/textures/block/blackstone.png",
      "assets/minecraft/textures/block/blackstone_top.png"
    ]
  },
  {
    "slug": "blackstone-stairs",
    "kind": "asset",
    "current": "Blackstone Stairs",
    "vanillaId": "minecraft:blackstone_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/blackstone_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/blackstone.png",
      "assets/minecraft/textures/block/blackstone_top.png"
    ]
  },
  {
    "slug": "blackstone-slab",
    "kind": "asset",
    "current": "Blackstone Slab",
    "vanillaId": "minecraft:blackstone_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/blackstone_slab.json",
    "textures": [
      "assets/minecraft/textures/block/blackstone.png",
      "assets/minecraft/textures/block/blackstone_top.png"
    ]
  },
  {
    "slug": "blackstone-wall",
    "kind": "asset",
    "current": "Blackstone Wall",
    "vanillaId": "minecraft:blackstone_wall",
    "preview": "block",
    "model": "assets/minecraft/blockstates/blackstone_wall.json",
    "textures": [
      "assets/minecraft/textures/block/blackstone.png"
    ]
  },
  {
    "slug": "gilded-blackstone",
    "kind": "asset",
    "current": "Gilded Blackstone",
    "vanillaId": "minecraft:gilded_blackstone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/gilded_blackstone.json",
    "textures": [
      "assets/minecraft/textures/block/gilded_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone",
    "kind": "asset",
    "current": "Polished Blackstone",
    "vanillaId": "minecraft:polished_blackstone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-stairs",
    "kind": "asset",
    "current": "Polished Blackstone Stairs",
    "vanillaId": "minecraft:polished_blackstone_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-slab",
    "kind": "asset",
    "current": "Polished Blackstone Slab",
    "vanillaId": "minecraft:polished_blackstone_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_slab.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-wall",
    "kind": "asset",
    "current": "Polished Blackstone Wall",
    "vanillaId": "minecraft:polished_blackstone_wall",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_wall.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-button",
    "kind": "asset",
    "current": "Polished Blackstone Button",
    "vanillaId": "minecraft:polished_blackstone_button",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_button.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-pressure-plate",
    "kind": "asset",
    "current": "Polished Blackstone Pressure Plate",
    "vanillaId": "minecraft:polished_blackstone_pressure_plate",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_pressure_plate.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-bricks",
    "kind": "asset",
    "current": "Polished Blackstone Bricks",
    "vanillaId": "minecraft:polished_blackstone_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone_bricks.png"
    ]
  },
  {
    "slug": "cracked-polished-blackstone-bricks",
    "kind": "asset",
    "current": "Cracked Polished Blackstone Bricks",
    "vanillaId": "minecraft:cracked_polished_blackstone_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/cracked_polished_blackstone_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/cracked_polished_blackstone_bricks.png"
    ]
  },
  {
    "slug": "chiseled-polished-blackstone",
    "kind": "asset",
    "current": "Chiseled Polished Blackstone",
    "vanillaId": "minecraft:chiseled_polished_blackstone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/chiseled_polished_blackstone.json",
    "textures": [
      "assets/minecraft/textures/block/chiseled_polished_blackstone.png"
    ]
  },
  {
    "slug": "polished-blackstone-brick-stairs",
    "kind": "asset",
    "current": "Polished Blackstone Brick Stairs",
    "vanillaId": "minecraft:polished_blackstone_brick_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_brick_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone_bricks.png"
    ]
  },
  {
    "slug": "polished-blackstone-brick-slab",
    "kind": "asset",
    "current": "Polished Blackstone Brick Slab",
    "vanillaId": "minecraft:polished_blackstone_brick_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_brick_slab.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone_bricks.png"
    ]
  },
  {
    "slug": "polished-blackstone-brick-wall",
    "kind": "asset",
    "current": "Polished Blackstone Brick Wall",
    "vanillaId": "minecraft:polished_blackstone_brick_wall",
    "preview": "block",
    "model": "assets/minecraft/blockstates/polished_blackstone_brick_wall.json",
    "textures": [
      "assets/minecraft/textures/block/polished_blackstone_bricks.png"
    ]
  },
  {
    "slug": "block-of-quartz",
    "kind": "asset",
    "current": "Block of Quartz",
    "vanillaId": "minecraft:quartz_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/quartz_block.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_block_side.png",
      "assets/minecraft/textures/block/quartz_block_top.png"
    ]
  },
  {
    "slug": "chiseled-quartz-block",
    "kind": "asset",
    "current": "Chiseled Quartz Block",
    "vanillaId": "minecraft:chiseled_quartz_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/chiseled_quartz_block.json",
    "textures": [
      "assets/minecraft/textures/block/chiseled_quartz_block.png",
      "assets/minecraft/textures/block/chiseled_quartz_block_top.png"
    ]
  },
  {
    "slug": "quartz-pillar",
    "kind": "asset",
    "current": "Quartz Pillar",
    "vanillaId": "minecraft:quartz_pillar",
    "preview": "block",
    "model": "assets/minecraft/blockstates/quartz_pillar.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_pillar_side.png",
      "assets/minecraft/textures/block/quartz_pillar_top.png"
    ]
  },
  {
    "slug": "quartz-bricks",
    "kind": "asset",
    "current": "Quartz Bricks",
    "vanillaId": "minecraft:quartz_bricks",
    "preview": "block",
    "model": "assets/minecraft/blockstates/quartz_bricks.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_bricks.png"
    ]
  },
  {
    "slug": "smooth-quartz-block",
    "kind": "asset",
    "current": "Smooth Quartz Block",
    "vanillaId": "minecraft:smooth_quartz",
    "preview": "block",
    "model": "assets/minecraft/blockstates/smooth_quartz.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_block_bottom.png"
    ]
  },
  {
    "slug": "quartz-stairs",
    "kind": "asset",
    "current": "Quartz Stairs",
    "vanillaId": "minecraft:quartz_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/quartz_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_block_side.png",
      "assets/minecraft/textures/block/quartz_block_top.png"
    ]
  },
  {
    "slug": "quartz-slab",
    "kind": "asset",
    "current": "Quartz Slab",
    "vanillaId": "minecraft:quartz_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/quartz_slab.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_block_side.png",
      "assets/minecraft/textures/block/quartz_block_top.png"
    ]
  },
  {
    "slug": "smooth-quartz-stairs",
    "kind": "asset",
    "current": "Smooth Quartz Stairs",
    "vanillaId": "minecraft:smooth_quartz_stairs",
    "preview": "block",
    "model": "assets/minecraft/blockstates/smooth_quartz_stairs.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_block_bottom.png"
    ]
  },
  {
    "slug": "smooth-quartz-slab",
    "kind": "asset",
    "current": "Smooth Quartz Slab",
    "vanillaId": "minecraft:smooth_quartz_slab",
    "preview": "block",
    "model": "assets/minecraft/blockstates/smooth_quartz_slab.json",
    "textures": [
      "assets/minecraft/textures/block/quartz_block_bottom.png"
    ]
  },
  {
    "slug": "crying-obsidian",
    "kind": "asset",
    "current": "Crying Obsidian",
    "vanillaId": "minecraft:crying_obsidian",
    "preview": "block",
    "model": "assets/minecraft/blockstates/crying_obsidian.json",
    "textures": [
      "assets/minecraft/textures/block/crying_obsidian.png"
    ]
  },
  {
    "slug": "respawn-anchor",
    "kind": "asset",
    "current": "Respawn Anchor",
    "vanillaId": "minecraft:respawn_anchor",
    "preview": "block",
    "model": "assets/minecraft/blockstates/respawn_anchor.json",
    "textures": [
      "assets/minecraft/textures/block/respawn_anchor_bottom.png",
      "assets/minecraft/textures/block/respawn_anchor_side0.png",
      "assets/minecraft/textures/block/respawn_anchor_side1.png",
      "assets/minecraft/textures/block/respawn_anchor_side2.png",
      "assets/minecraft/textures/block/respawn_anchor_side3.png",
      "assets/minecraft/textures/block/respawn_anchor_side4.png",
      "assets/minecraft/textures/block/respawn_anchor_top.png",
      "assets/minecraft/textures/block/respawn_anchor_top_off.png"
    ],
    "animated": true
  },
  {
    "slug": "lodestone",
    "kind": "asset",
    "current": "Lodestone",
    "vanillaId": "minecraft:lodestone",
    "preview": "block",
    "model": "assets/minecraft/blockstates/lodestone.json",
    "textures": [
      "assets/minecraft/textures/block/lodestone_side.png",
      "assets/minecraft/textures/block/lodestone_top.png"
    ]
  },
  {
    "slug": "block-of-netherite",
    "kind": "asset",
    "current": "Block of Netherite",
    "vanillaId": "minecraft:netherite_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/netherite_block.json",
    "textures": [
      "assets/minecraft/textures/block/netherite_block.png"
    ]
  },
  {
    "slug": "bone-block",
    "kind": "asset",
    "current": "Bone Block",
    "vanillaId": "minecraft:bone_block",
    "preview": "block",
    "model": "assets/minecraft/blockstates/bone_block.json",
    "textures": [
      "assets/minecraft/textures/block/bone_block_side.png",
      "assets/minecraft/textures/block/bone_block_top.png"
    ]
  },
  {
    "slug": "monster-spawner",
    "kind": "asset",
    "current": "Monster Spawner",
    "vanillaId": "minecraft:spawner",
    "preview": "block",
    "model": "assets/minecraft/blockstates/spawner.json",
    "textures": [
      "assets/minecraft/textures/block/spawner.png"
    ]
  },
  {
    "slug": "soul-torch",
    "kind": "asset",
    "current": "Soul Torch",
    "vanillaId": "minecraft:soul_torch",
    "preview": "block",
    "model": "assets/minecraft/blockstates/soul_torch.json",
    "textures": [
      "assets/minecraft/textures/block/soul_torch.png"
    ]
  },
  {
    "slug": "soul-lantern",
    "kind": "asset",
    "current": "Soul Lantern",
    "vanillaId": "minecraft:soul_lantern",
    "preview": "block",
    "model": "assets/minecraft/blockstates/soul_lantern.json",
    "textures": [
      "assets/minecraft/textures/block/soul_lantern.png",
      "assets/minecraft/textures/item/soul_lantern.png"
    ],
    "animated": true
  },
  {
    "slug": "soul-campfire",
    "kind": "asset",
    "current": "Soul Campfire",
    "vanillaId": "minecraft:soul_campfire",
    "preview": "block",
    "model": "assets/minecraft/blockstates/soul_campfire.json",
    "textures": [
      "assets/minecraft/textures/block/campfire_log.png",
      "assets/minecraft/textures/block/soul_campfire_fire.png",
      "assets/minecraft/textures/block/soul_campfire_log_lit.png",
      "assets/minecraft/textures/item/soul_campfire.png"
    ],
    "animated": true
  },
  {
    "slug": "dried-ghast",
    "kind": "asset",
    "current": "Dried Ghast",
    "vanillaId": "minecraft:dried_ghast",
    "preview": "block",
    "model": "assets/minecraft/blockstates/dried_ghast.json",
    "textures": [
      "assets/minecraft/textures/block/dried_ghast_hydration_0_bottom.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_0_east.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_0_north.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_0_south.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_0_tentacles.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_0_top.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_0_west.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_bottom.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_east.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_north.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_south.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_tentacles.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_top.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_1_west.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_bottom.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_east.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_north.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_south.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_tentacles.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_top.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_2_west.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_bottom.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_east.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_north.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_south.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_tentacles.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_top.png",
      "assets/minecraft/textures/block/dried_ghast_hydration_3_west.png"
    ]
  },
  {
    "slug": "brown-mushroom",
    "kind": "asset",
    "current": "Brown Mushroom",
    "vanillaId": "minecraft:brown_mushroom",
    "preview": "block",
    "model": "assets/minecraft/blockstates/brown_mushroom.json",
    "textures": [
      "assets/minecraft/textures/block/brown_mushroom.png"
    ],
    "animated": true
  },
  {
    "slug": "red-mushroom",
    "kind": "asset",
    "current": "Red Mushroom",
    "vanillaId": "minecraft:red_mushroom",
    "preview": "block",
    "model": "assets/minecraft/blockstates/red_mushroom.json",
    "textures": [
      "assets/minecraft/textures/block/red_mushroom.png"
    ],
    "animated": true
  },
  {
    "slug": "nether-wart",
    "kind": "asset",
    "current": "Nether Wart",
    "vanillaId": "minecraft:nether_wart",
    "preview": "item",
    "model": "assets/minecraft/items/nether_wart.json",
    "textures": [
      "assets/minecraft/textures/block/nether_wart_stage0.png",
      "assets/minecraft/textures/block/nether_wart_stage1.png",
      "assets/minecraft/textures/block/nether_wart_stage2.png",
      "assets/minecraft/textures/item/nether_wart.png"
    ]
  },
  {
    "slug": "nether-quartz",
    "kind": "asset",
    "current": "Nether Quartz",
    "vanillaId": "minecraft:quartz",
    "preview": "item",
    "model": "assets/minecraft/items/quartz.json",
    "textures": [
      "assets/minecraft/textures/item/quartz.png"
    ]
  },
  {
    "slug": "glowstone-dust",
    "kind": "asset",
    "current": "Glowstone Dust",
    "vanillaId": "minecraft:glowstone_dust",
    "preview": "item",
    "model": "assets/minecraft/items/glowstone_dust.json",
    "textures": [
      "assets/minecraft/textures/item/glowstone_dust.png"
    ]
  },
  {
    "slug": "blaze-rod",
    "kind": "asset",
    "current": "Blaze Rod",
    "vanillaId": "minecraft:blaze_rod",
    "preview": "item",
    "model": "assets/minecraft/items/blaze_rod.json",
    "textures": [
      "assets/minecraft/textures/item/blaze_rod.png"
    ]
  },
  {
    "slug": "blaze-powder",
    "kind": "asset",
    "current": "Blaze Powder",
    "vanillaId": "minecraft:blaze_powder",
    "preview": "item",
    "model": "assets/minecraft/items/blaze_powder.json",
    "textures": [
      "assets/minecraft/textures/item/blaze_powder.png"
    ]
  },
  {
    "slug": "ghast-tear",
    "kind": "asset",
    "current": "Ghast Tear",
    "vanillaId": "minecraft:ghast_tear",
    "preview": "item",
    "model": "assets/minecraft/items/ghast_tear.json",
    "textures": [
      "assets/minecraft/textures/item/ghast_tear.png"
    ]
  },
  {
    "slug": "magma-cream",
    "kind": "asset",
    "current": "Magma Cream",
    "vanillaId": "minecraft:magma_cream",
    "preview": "item",
    "model": "assets/minecraft/items/magma_cream.json",
    "textures": [
      "assets/minecraft/textures/item/magma_cream.png"
    ]
  },
  {
    "slug": "fire-charge",
    "kind": "asset",
    "current": "Fire Charge",
    "vanillaId": "minecraft:fire_charge",
    "preview": "item",
    "model": "assets/minecraft/items/fire_charge.json",
    "textures": [
      "assets/minecraft/textures/item/fire_charge.png"
    ]
  },
  {
    "slug": "nether-brick",
    "kind": "asset",
    "current": "Nether Brick",
    "vanillaId": "minecraft:nether_brick",
    "preview": "item",
    "model": "assets/minecraft/items/nether_brick.json",
    "textures": [
      "assets/minecraft/textures/item/nether_brick.png"
    ]
  },
  {
    "slug": "netherite-scrap",
    "kind": "asset",
    "current": "Netherite Scrap",
    "vanillaId": "minecraft:netherite_scrap",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_scrap.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_scrap.png"
    ]
  },
  {
    "slug": "netherite-ingot",
    "kind": "asset",
    "current": "Netherite Ingot",
    "vanillaId": "minecraft:netherite_ingot",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_ingot.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_ingot.png"
    ]
  },
  {
    "slug": "netherite-sword",
    "kind": "asset",
    "current": "Netherite Sword",
    "vanillaId": "minecraft:netherite_sword",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_sword.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_sword.png"
    ]
  },
  {
    "slug": "netherite-pickaxe",
    "kind": "asset",
    "current": "Netherite Pickaxe",
    "vanillaId": "minecraft:netherite_pickaxe",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_pickaxe.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_pickaxe.png"
    ]
  },
  {
    "slug": "netherite-axe",
    "kind": "asset",
    "current": "Netherite Axe",
    "vanillaId": "minecraft:netherite_axe",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_axe.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_axe.png"
    ]
  },
  {
    "slug": "netherite-shovel",
    "kind": "asset",
    "current": "Netherite Shovel",
    "vanillaId": "minecraft:netherite_shovel",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_shovel.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_shovel.png"
    ]
  },
  {
    "slug": "netherite-hoe",
    "kind": "asset",
    "current": "Netherite Hoe",
    "vanillaId": "minecraft:netherite_hoe",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_hoe.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_hoe.png"
    ]
  },
  {
    "slug": "netherite-spear",
    "kind": "asset",
    "current": "Netherite Spear",
    "vanillaId": "minecraft:netherite_spear",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_spear.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_spear.png",
      "assets/minecraft/textures/item/netherite_spear_in_hand.png"
    ]
  },
  {
    "slug": "netherite-helmet",
    "kind": "asset",
    "current": "Netherite Helmet",
    "vanillaId": "minecraft:netherite_helmet",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_helmet.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_helmet.png",
      "assets/minecraft/textures/palettes/trim/amethyst.png",
      "assets/minecraft/textures/palettes/trim/copper.png",
      "assets/minecraft/textures/palettes/trim/copper_darker.png",
      "assets/minecraft/textures/palettes/trim/diamond.png",
      "assets/minecraft/textures/palettes/trim/diamond_darker.png",
      "assets/minecraft/textures/palettes/trim/emerald.png",
      "assets/minecraft/textures/palettes/trim/gold.png",
      "assets/minecraft/textures/palettes/trim/gold_darker.png",
      "assets/minecraft/textures/palettes/trim/iron.png",
      "assets/minecraft/textures/palettes/trim/iron_darker.png",
      "assets/minecraft/textures/palettes/trim/lapis.png",
      "assets/minecraft/textures/palettes/trim/netherite.png",
      "assets/minecraft/textures/palettes/trim/netherite_darker.png",
      "assets/minecraft/textures/palettes/trim/quartz.png",
      "assets/minecraft/textures/palettes/trim/redstone.png",
      "assets/minecraft/textures/palettes/trim/resin.png",
      "assets/minecraft/textures/palettes/trim_base.png",
      "assets/minecraft/textures/trims/items/helmet_trim.png"
    ]
  },
  {
    "slug": "netherite-chestplate",
    "kind": "asset",
    "current": "Netherite Chestplate",
    "vanillaId": "minecraft:netherite_chestplate",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_chestplate.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_chestplate.png",
      "assets/minecraft/textures/palettes/trim/amethyst.png",
      "assets/minecraft/textures/palettes/trim/copper.png",
      "assets/minecraft/textures/palettes/trim/copper_darker.png",
      "assets/minecraft/textures/palettes/trim/diamond.png",
      "assets/minecraft/textures/palettes/trim/diamond_darker.png",
      "assets/minecraft/textures/palettes/trim/emerald.png",
      "assets/minecraft/textures/palettes/trim/gold.png",
      "assets/minecraft/textures/palettes/trim/gold_darker.png",
      "assets/minecraft/textures/palettes/trim/iron.png",
      "assets/minecraft/textures/palettes/trim/iron_darker.png",
      "assets/minecraft/textures/palettes/trim/lapis.png",
      "assets/minecraft/textures/palettes/trim/netherite.png",
      "assets/minecraft/textures/palettes/trim/netherite_darker.png",
      "assets/minecraft/textures/palettes/trim/quartz.png",
      "assets/minecraft/textures/palettes/trim/redstone.png",
      "assets/minecraft/textures/palettes/trim/resin.png",
      "assets/minecraft/textures/palettes/trim_base.png",
      "assets/minecraft/textures/trims/items/chestplate_trim.png"
    ]
  },
  {
    "slug": "netherite-leggings",
    "kind": "asset",
    "current": "Netherite Leggings",
    "vanillaId": "minecraft:netherite_leggings",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_leggings.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_leggings.png",
      "assets/minecraft/textures/palettes/trim/amethyst.png",
      "assets/minecraft/textures/palettes/trim/copper.png",
      "assets/minecraft/textures/palettes/trim/copper_darker.png",
      "assets/minecraft/textures/palettes/trim/diamond.png",
      "assets/minecraft/textures/palettes/trim/diamond_darker.png",
      "assets/minecraft/textures/palettes/trim/emerald.png",
      "assets/minecraft/textures/palettes/trim/gold.png",
      "assets/minecraft/textures/palettes/trim/gold_darker.png",
      "assets/minecraft/textures/palettes/trim/iron.png",
      "assets/minecraft/textures/palettes/trim/iron_darker.png",
      "assets/minecraft/textures/palettes/trim/lapis.png",
      "assets/minecraft/textures/palettes/trim/netherite.png",
      "assets/minecraft/textures/palettes/trim/netherite_darker.png",
      "assets/minecraft/textures/palettes/trim/quartz.png",
      "assets/minecraft/textures/palettes/trim/redstone.png",
      "assets/minecraft/textures/palettes/trim/resin.png",
      "assets/minecraft/textures/palettes/trim_base.png",
      "assets/minecraft/textures/trims/items/leggings_trim.png"
    ]
  },
  {
    "slug": "netherite-boots",
    "kind": "asset",
    "current": "Netherite Boots",
    "vanillaId": "minecraft:netherite_boots",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_boots.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_boots.png",
      "assets/minecraft/textures/palettes/trim/amethyst.png",
      "assets/minecraft/textures/palettes/trim/copper.png",
      "assets/minecraft/textures/palettes/trim/copper_darker.png",
      "assets/minecraft/textures/palettes/trim/diamond.png",
      "assets/minecraft/textures/palettes/trim/diamond_darker.png",
      "assets/minecraft/textures/palettes/trim/emerald.png",
      "assets/minecraft/textures/palettes/trim/gold.png",
      "assets/minecraft/textures/palettes/trim/gold_darker.png",
      "assets/minecraft/textures/palettes/trim/iron.png",
      "assets/minecraft/textures/palettes/trim/iron_darker.png",
      "assets/minecraft/textures/palettes/trim/lapis.png",
      "assets/minecraft/textures/palettes/trim/netherite.png",
      "assets/minecraft/textures/palettes/trim/netherite_darker.png",
      "assets/minecraft/textures/palettes/trim/quartz.png",
      "assets/minecraft/textures/palettes/trim/redstone.png",
      "assets/minecraft/textures/palettes/trim/resin.png",
      "assets/minecraft/textures/palettes/trim_base.png",
      "assets/minecraft/textures/trims/items/boots_trim.png"
    ]
  },
  {
    "slug": "netherite-horse-armor",
    "kind": "asset",
    "current": "Netherite Horse Armor",
    "vanillaId": "minecraft:netherite_horse_armor",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_horse_armor.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_horse_armor.png"
    ]
  },
  {
    "slug": "netherite-nautilus-armor",
    "kind": "asset",
    "current": "Netherite Nautilus Armor",
    "vanillaId": "minecraft:netherite_nautilus_armor",
    "preview": "item",
    "model": "assets/minecraft/items/netherite_nautilus_armor.json",
    "textures": [
      "assets/minecraft/textures/item/netherite_nautilus_armor.png"
    ]
  },
  {
    "slug": "nether-star",
    "kind": "asset",
    "current": "Nether Star",
    "vanillaId": "minecraft:nether_star",
    "preview": "item",
    "model": "assets/minecraft/items/nether_star.json",
    "textures": [
      "assets/minecraft/textures/item/nether_star.png"
    ]
  },
  {
    "slug": "warped-fungus-on-a-stick",
    "kind": "asset",
    "current": "Warped Fungus on a Stick",
    "vanillaId": "minecraft:warped_fungus_on_a_stick",
    "preview": "item",
    "model": "assets/minecraft/items/warped_fungus_on_a_stick.json",
    "textures": [
      "assets/minecraft/textures/item/warped_fungus_on_a_stick.png"
    ]
  },
  {
    "slug": "wither-skeleton-skull",
    "kind": "asset",
    "current": "Wither Skeleton Skull",
    "vanillaId": "minecraft:wither_skeleton_skull",
    "preview": "item",
    "model": "assets/minecraft/items/wither_skeleton_skull.json",
    "textures": [
      "assets/minecraft/textures/block/soul_sand.png",
      "assets/minecraft/textures/entity/skeleton/wither_skeleton.png"
    ]
  },
  {
    "slug": "music-disc-pigstep",
    "kind": "asset",
    "current": "Music Disc Pigstep",
    "vanillaId": "minecraft:music_disc_pigstep",
    "preview": "item",
    "model": "assets/minecraft/items/music_disc_pigstep.json",
    "textures": [
      "assets/minecraft/textures/item/music_disc_pigstep.png"
    ]
  },
  {
    "slug": "rib-armor-trim-smithing-template",
    "kind": "asset",
    "current": "Rib Armor Trim Smithing Template",
    "vanillaId": "minecraft:rib_armor_trim_smithing_template",
    "preview": "item",
    "model": "assets/minecraft/items/rib_armor_trim_smithing_template.json",
    "textures": [
      "assets/minecraft/textures/item/rib_armor_trim_smithing_template.png"
    ]
  },
  {
    "slug": "snout-armor-trim-smithing-template",
    "kind": "asset",
    "current": "Snout Armor Trim Smithing Template",
    "vanillaId": "minecraft:snout_armor_trim_smithing_template",
    "preview": "item",
    "model": "assets/minecraft/items/snout_armor_trim_smithing_template.json",
    "textures": [
      "assets/minecraft/textures/item/snout_armor_trim_smithing_template.png"
    ]
  }
];

export const vanillaPreviewMobs: VanillaPreview[] = [
  {
    "slug": "allay",
    "kind": "mob",
    "current": "Allay",
    "vanillaId": "minecraft:allay",
    "preview": "entity",
    "model": "minecraft:allay#main",
    "textures": [
      "assets/minecraft/textures/entity/allay/allay.png"
    ]
  },
  {
    "slug": "armadillo",
    "kind": "mob",
    "current": "Armadillo",
    "vanillaId": "minecraft:armadillo",
    "preview": "entity",
    "model": "minecraft:armadillo#main",
    "textures": [
      "assets/minecraft/textures/entity/armadillo/armadillo.png",
      "assets/minecraft/textures/entity/armadillo/armadillo_baby.png"
    ]
  },
  {
    "slug": "axolotl",
    "kind": "mob",
    "current": "Axolotl",
    "vanillaId": "minecraft:axolotl",
    "preview": "entity",
    "model": "minecraft:axolotl#main",
    "textures": [
      "assets/minecraft/textures/entity/axolotl/axolotl_blue.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_blue_baby.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_cyan.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_cyan_baby.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_gold.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_gold_baby.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_lucy.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_lucy_baby.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_wild.png",
      "assets/minecraft/textures/entity/axolotl/axolotl_wild_baby.png"
    ]
  },
  {
    "slug": "bat",
    "kind": "mob",
    "current": "Bat",
    "vanillaId": "minecraft:bat",
    "preview": "entity",
    "model": "minecraft:bat#main",
    "textures": [
      "assets/minecraft/textures/entity/bat/bat.png"
    ]
  },
  {
    "slug": "camel",
    "kind": "mob",
    "current": "Camel",
    "vanillaId": "minecraft:camel",
    "preview": "entity",
    "model": "minecraft:camel#main",
    "textures": [
      "assets/minecraft/textures/entity/camel/camel.png",
      "assets/minecraft/textures/entity/camel/camel_baby.png"
    ]
  },
  {
    "slug": "camel-husk",
    "kind": "mob",
    "current": "Camel Husk",
    "vanillaId": "minecraft:camel_husk",
    "preview": "entity",
    "model": "minecraft:camel#main",
    "textures": [
      "assets/minecraft/textures/entity/camel/camel_husk.png"
    ]
  },
  {
    "slug": "cat",
    "kind": "mob",
    "current": "Cat",
    "vanillaId": "minecraft:cat",
    "preview": "entity",
    "model": "minecraft:cat#main",
    "textures": [
      "assets/minecraft/textures/entity/cat/cat_all_black.png",
      "assets/minecraft/textures/entity/cat/cat_all_black_baby.png",
      "assets/minecraft/textures/entity/cat/cat_black.png",
      "assets/minecraft/textures/entity/cat/cat_black_baby.png",
      "assets/minecraft/textures/entity/cat/cat_british_shorthair.png",
      "assets/minecraft/textures/entity/cat/cat_british_shorthair_baby.png",
      "assets/minecraft/textures/entity/cat/cat_calico.png",
      "assets/minecraft/textures/entity/cat/cat_calico_baby.png",
      "assets/minecraft/textures/entity/cat/cat_collar.png",
      "assets/minecraft/textures/entity/cat/cat_collar_baby.png",
      "assets/minecraft/textures/entity/cat/cat_jellie.png",
      "assets/minecraft/textures/entity/cat/cat_jellie_baby.png",
      "assets/minecraft/textures/entity/cat/cat_persian.png",
      "assets/minecraft/textures/entity/cat/cat_persian_baby.png",
      "assets/minecraft/textures/entity/cat/cat_ragdoll.png",
      "assets/minecraft/textures/entity/cat/cat_ragdoll_baby.png",
      "assets/minecraft/textures/entity/cat/cat_red.png",
      "assets/minecraft/textures/entity/cat/cat_red_baby.png",
      "assets/minecraft/textures/entity/cat/cat_siamese.png",
      "assets/minecraft/textures/entity/cat/cat_siamese_baby.png",
      "assets/minecraft/textures/entity/cat/cat_tabby.png",
      "assets/minecraft/textures/entity/cat/cat_tabby_baby.png",
      "assets/minecraft/textures/entity/cat/cat_white.png",
      "assets/minecraft/textures/entity/cat/cat_white_baby.png"
    ]
  },
  {
    "slug": "chicken",
    "kind": "mob",
    "current": "Chicken",
    "vanillaId": "minecraft:chicken",
    "preview": "entity",
    "model": "minecraft:chicken#main",
    "textures": [
      "assets/minecraft/textures/entity/chicken/chicken_cold.png",
      "assets/minecraft/textures/entity/chicken/chicken_cold_baby.png",
      "assets/minecraft/textures/entity/chicken/chicken_temperate.png",
      "assets/minecraft/textures/entity/chicken/chicken_temperate_baby.png",
      "assets/minecraft/textures/entity/chicken/chicken_warm.png",
      "assets/minecraft/textures/entity/chicken/chicken_warm_baby.png"
    ]
  },
  {
    "slug": "cod",
    "kind": "mob",
    "current": "Cod",
    "vanillaId": "minecraft:cod",
    "preview": "entity",
    "model": "minecraft:cod#main",
    "textures": [
      "assets/minecraft/textures/entity/fish/cod.png"
    ]
  },
  {
    "slug": "copper-golem",
    "kind": "mob",
    "current": "Copper Golem",
    "vanillaId": "minecraft:copper_golem",
    "preview": "entity",
    "model": "minecraft:copper_golem#main",
    "textures": [
      "assets/minecraft/textures/entity/copper_golem/copper_golem.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_exposed.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_eyes.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_eyes_exposed.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_eyes_oxidized.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_eyes_weathered.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_oxidized.png",
      "assets/minecraft/textures/entity/copper_golem/copper_golem_weathered.png"
    ]
  },
  {
    "slug": "cow",
    "kind": "mob",
    "current": "Cow",
    "vanillaId": "minecraft:cow",
    "preview": "entity",
    "model": "minecraft:cow#main",
    "textures": [
      "assets/minecraft/textures/entity/cow/cow_cold.png",
      "assets/minecraft/textures/entity/cow/cow_cold_baby.png",
      "assets/minecraft/textures/entity/cow/cow_temperate.png",
      "assets/minecraft/textures/entity/cow/cow_temperate_baby.png",
      "assets/minecraft/textures/entity/cow/cow_warm.png",
      "assets/minecraft/textures/entity/cow/cow_warm_baby.png"
    ]
  },
  {
    "slug": "donkey",
    "kind": "mob",
    "current": "Donkey",
    "vanillaId": "minecraft:donkey",
    "preview": "entity",
    "model": "minecraft:donkey#main",
    "textures": [
      "assets/minecraft/textures/entity/horse/donkey.png",
      "assets/minecraft/textures/entity/horse/donkey_baby.png"
    ]
  },
  {
    "slug": "frog",
    "kind": "mob",
    "current": "Frog",
    "vanillaId": "minecraft:frog",
    "preview": "entity",
    "model": "minecraft:frog#main",
    "textures": [
      "assets/minecraft/textures/entity/frog/frog_cold.png",
      "assets/minecraft/textures/entity/frog/frog_temperate.png",
      "assets/minecraft/textures/entity/frog/frog_warm.png"
    ]
  },
  {
    "slug": "glow-squid",
    "kind": "mob",
    "current": "Glow Squid",
    "vanillaId": "minecraft:glow_squid",
    "preview": "entity",
    "model": "minecraft:glow_squid#main",
    "textures": [
      "assets/minecraft/textures/entity/squid/glow_squid.png",
      "assets/minecraft/textures/entity/squid/glow_squid_baby.png"
    ]
  },
  {
    "slug": "happy-ghast",
    "kind": "mob",
    "current": "Happy Ghast",
    "vanillaId": "minecraft:happy_ghast",
    "preview": "entity",
    "model": "minecraft:happy_ghast#main",
    "textures": [
      "assets/minecraft/textures/entity/ghast/happy_ghast.png",
      "assets/minecraft/textures/entity/ghast/happy_ghast_baby.png"
    ]
  },
  {
    "slug": "horse",
    "kind": "mob",
    "current": "Horse",
    "vanillaId": "minecraft:horse",
    "preview": "entity",
    "model": "minecraft:horse#main",
    "textures": [
      "assets/minecraft/textures/entity/horse/horse_black.png",
      "assets/minecraft/textures/entity/horse/horse_brown.png",
      "assets/minecraft/textures/entity/horse/horse_brown_baby.png",
      "assets/minecraft/textures/entity/horse/horse_chestnut.png",
      "assets/minecraft/textures/entity/horse/horse_creamy.png",
      "assets/minecraft/textures/entity/horse/horse_darkbrown.png",
      "assets/minecraft/textures/entity/horse/horse_gray.png",
      "assets/minecraft/textures/entity/horse/horse_white.png"
    ]
  },
  {
    "slug": "mooshroom",
    "kind": "mob",
    "current": "Mooshroom",
    "vanillaId": "minecraft:mooshroom",
    "preview": "entity",
    "model": "minecraft:mooshroom#main",
    "textures": [
      "assets/minecraft/textures/entity/cow/mooshroom_brown.png",
      "assets/minecraft/textures/entity/cow/mooshroom_brown_baby.png",
      "assets/minecraft/textures/entity/cow/mooshroom_red.png",
      "assets/minecraft/textures/entity/cow/mooshroom_red_baby.png"
    ]
  },
  {
    "slug": "mule",
    "kind": "mob",
    "current": "Mule",
    "vanillaId": "minecraft:mule",
    "preview": "entity",
    "model": "minecraft:mule#main",
    "textures": [
      "assets/minecraft/textures/entity/horse/mule.png",
      "assets/minecraft/textures/entity/horse/mule_baby.png"
    ]
  },
  {
    "slug": "ocelot",
    "kind": "mob",
    "current": "Ocelot",
    "vanillaId": "minecraft:ocelot",
    "preview": "entity",
    "model": "minecraft:ocelot#main",
    "textures": [
      "assets/minecraft/textures/entity/cat/ocelot.png",
      "assets/minecraft/textures/entity/cat/ocelot_baby.png"
    ]
  },
  {
    "slug": "parrot",
    "kind": "mob",
    "current": "Parrot",
    "vanillaId": "minecraft:parrot",
    "preview": "entity",
    "model": "minecraft:parrot#main",
    "textures": [
      "assets/minecraft/textures/entity/parrot/parrot_blue.png",
      "assets/minecraft/textures/entity/parrot/parrot_green.png",
      "assets/minecraft/textures/entity/parrot/parrot_grey.png",
      "assets/minecraft/textures/entity/parrot/parrot_red_blue.png",
      "assets/minecraft/textures/entity/parrot/parrot_yellow_blue.png"
    ]
  },
  {
    "slug": "pig",
    "kind": "mob",
    "current": "Pig",
    "vanillaId": "minecraft:pig",
    "preview": "entity",
    "model": "minecraft:pig#main",
    "textures": [
      "assets/minecraft/textures/entity/pig/pig_cold.png",
      "assets/minecraft/textures/entity/pig/pig_cold_baby.png",
      "assets/minecraft/textures/entity/pig/pig_temperate.png",
      "assets/minecraft/textures/entity/pig/pig_temperate_baby.png",
      "assets/minecraft/textures/entity/pig/pig_warm.png",
      "assets/minecraft/textures/entity/pig/pig_warm_baby.png"
    ]
  },
  {
    "slug": "rabbit",
    "kind": "mob",
    "current": "Rabbit",
    "vanillaId": "minecraft:rabbit",
    "preview": "entity",
    "model": "minecraft:rabbit#main",
    "textures": [
      "assets/minecraft/textures/entity/rabbit/rabbit_black.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_brown.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_brown_baby.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_caerbannog.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_gold.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_salt.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_toast.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_white.png",
      "assets/minecraft/textures/entity/rabbit/rabbit_white_splotched.png"
    ]
  },
  {
    "slug": "salmon",
    "kind": "mob",
    "current": "Salmon",
    "vanillaId": "minecraft:salmon",
    "preview": "entity",
    "model": "minecraft:salmon#main",
    "textures": [
      "assets/minecraft/textures/entity/fish/salmon.png"
    ]
  },
  {
    "slug": "sheep",
    "kind": "mob",
    "current": "Sheep",
    "vanillaId": "minecraft:sheep",
    "preview": "entity",
    "model": "minecraft:sheep#main",
    "textures": [
      "assets/minecraft/textures/entity/sheep/sheep.png",
      "assets/minecraft/textures/entity/sheep/sheep_baby.png",
      "assets/minecraft/textures/entity/sheep/sheep_wool.png",
      "assets/minecraft/textures/entity/sheep/sheep_wool_baby.png",
      "assets/minecraft/textures/entity/sheep/sheep_wool_undercoat.png"
    ]
  },
  {
    "slug": "skeleton-horse",
    "kind": "mob",
    "current": "Skeleton Horse",
    "vanillaId": "minecraft:skeleton_horse",
    "preview": "entity",
    "model": "minecraft:skeleton_horse#main",
    "textures": [
      "assets/minecraft/textures/entity/horse/horse_skeleton.png",
      "assets/minecraft/textures/entity/horse/horse_skeleton_baby.png"
    ]
  },
  {
    "slug": "sniffer",
    "kind": "mob",
    "current": "Sniffer",
    "vanillaId": "minecraft:sniffer",
    "preview": "entity",
    "model": "minecraft:sniffer#main",
    "textures": [
      "assets/minecraft/textures/entity/sniffer/sniffer.png",
      "assets/minecraft/textures/entity/sniffer/snifflet.png"
    ]
  },
  {
    "slug": "snow-golem",
    "kind": "mob",
    "current": "Snow Golem",
    "vanillaId": "minecraft:snow_golem",
    "preview": "entity",
    "model": "minecraft:snow_golem#main",
    "textures": [
      "assets/minecraft/textures/entity/snow_golem/snow_golem.png"
    ]
  },
  {
    "slug": "squid",
    "kind": "mob",
    "current": "Squid",
    "vanillaId": "minecraft:squid",
    "preview": "entity",
    "model": "minecraft:squid#main",
    "textures": [
      "assets/minecraft/textures/entity/squid/squid.png",
      "assets/minecraft/textures/entity/squid/squid_baby.png"
    ]
  },
  {
    "slug": "strider",
    "kind": "mob",
    "current": "Strider",
    "vanillaId": "minecraft:strider",
    "preview": "entity",
    "model": "minecraft:strider#main",
    "textures": [
      "assets/minecraft/textures/entity/strider/strider.png",
      "assets/minecraft/textures/entity/strider/strider_baby.png",
      "assets/minecraft/textures/entity/strider/strider_cold.png",
      "assets/minecraft/textures/entity/strider/strider_cold_baby.png"
    ]
  },
  {
    "slug": "sulfur-cube",
    "kind": "mob",
    "current": "Sulfur Cube",
    "vanillaId": "minecraft:sulfur_cube",
    "preview": "entity",
    "model": "minecraft:sulfur_cube#main",
    "textures": [
      "assets/minecraft/textures/entity/sulfur_cube/sulfur_cube_inner.png",
      "assets/minecraft/textures/entity/sulfur_cube/sulfur_cube_inner_small.png",
      "assets/minecraft/textures/entity/sulfur_cube/sulfur_cube_outer.png",
      "assets/minecraft/textures/entity/sulfur_cube/sulfur_cube_outer_small.png"
    ]
  },
  {
    "slug": "tadpole",
    "kind": "mob",
    "current": "Tadpole",
    "vanillaId": "minecraft:tadpole",
    "preview": "entity",
    "model": "minecraft:tadpole#main",
    "textures": [
      "assets/minecraft/textures/entity/tadpole/tadpole.png"
    ]
  },
  {
    "slug": "tropical-fish",
    "kind": "mob",
    "current": "Tropical Fish",
    "vanillaId": "minecraft:tropical_fish",
    "preview": "entity",
    "model": "minecraft:tropical_fish_small#main",
    "textures": [
      "assets/minecraft/textures/entity/fish/tropical_a.png",
      "assets/minecraft/textures/entity/fish/tropical_a_pattern_1.png",
      "assets/minecraft/textures/entity/fish/tropical_a_pattern_2.png",
      "assets/minecraft/textures/entity/fish/tropical_a_pattern_3.png",
      "assets/minecraft/textures/entity/fish/tropical_a_pattern_4.png",
      "assets/minecraft/textures/entity/fish/tropical_a_pattern_5.png",
      "assets/minecraft/textures/entity/fish/tropical_a_pattern_6.png",
      "assets/minecraft/textures/entity/fish/tropical_b.png",
      "assets/minecraft/textures/entity/fish/tropical_b_pattern_1.png",
      "assets/minecraft/textures/entity/fish/tropical_b_pattern_2.png",
      "assets/minecraft/textures/entity/fish/tropical_b_pattern_3.png",
      "assets/minecraft/textures/entity/fish/tropical_b_pattern_4.png",
      "assets/minecraft/textures/entity/fish/tropical_b_pattern_5.png",
      "assets/minecraft/textures/entity/fish/tropical_b_pattern_6.png"
    ]
  },
  {
    "slug": "turtle",
    "kind": "mob",
    "current": "Turtle",
    "vanillaId": "minecraft:turtle",
    "preview": "entity",
    "model": "minecraft:turtle#main",
    "textures": [
      "assets/minecraft/textures/entity/turtle/turtle.png",
      "assets/minecraft/textures/entity/turtle/turtle_baby.png"
    ]
  },
  {
    "slug": "villager",
    "kind": "mob",
    "current": "Villager",
    "vanillaId": "minecraft:villager",
    "preview": "entity",
    "model": "minecraft:villager#main",
    "textures": [
      "assets/minecraft/textures/entity/villager/baby/desert.png",
      "assets/minecraft/textures/entity/villager/baby/jungle.png",
      "assets/minecraft/textures/entity/villager/baby/plains.png",
      "assets/minecraft/textures/entity/villager/baby/savanna.png",
      "assets/minecraft/textures/entity/villager/baby/snow.png",
      "assets/minecraft/textures/entity/villager/baby/swamp.png",
      "assets/minecraft/textures/entity/villager/baby/taiga.png",
      "assets/minecraft/textures/entity/villager/profession/armorer.png",
      "assets/minecraft/textures/entity/villager/profession/butcher.png",
      "assets/minecraft/textures/entity/villager/profession/cartographer.png",
      "assets/minecraft/textures/entity/villager/profession/cleric.png",
      "assets/minecraft/textures/entity/villager/profession/farmer.png",
      "assets/minecraft/textures/entity/villager/profession/fisherman.png",
      "assets/minecraft/textures/entity/villager/profession/fletcher.png",
      "assets/minecraft/textures/entity/villager/profession/leatherworker.png",
      "assets/minecraft/textures/entity/villager/profession/librarian.png",
      "assets/minecraft/textures/entity/villager/profession/mason.png",
      "assets/minecraft/textures/entity/villager/profession/nitwit.png",
      "assets/minecraft/textures/entity/villager/profession/shepherd.png",
      "assets/minecraft/textures/entity/villager/profession/toolsmith.png",
      "assets/minecraft/textures/entity/villager/profession/weaponsmith.png",
      "assets/minecraft/textures/entity/villager/profession_level/diamond.png",
      "assets/minecraft/textures/entity/villager/profession_level/emerald.png",
      "assets/minecraft/textures/entity/villager/profession_level/gold.png",
      "assets/minecraft/textures/entity/villager/profession_level/iron.png",
      "assets/minecraft/textures/entity/villager/profession_level/stone.png",
      "assets/minecraft/textures/entity/villager/type/desert.png",
      "assets/minecraft/textures/entity/villager/type/jungle.png",
      "assets/minecraft/textures/entity/villager/type/plains.png",
      "assets/minecraft/textures/entity/villager/type/savanna.png",
      "assets/minecraft/textures/entity/villager/type/snow.png",
      "assets/minecraft/textures/entity/villager/type/swamp.png",
      "assets/minecraft/textures/entity/villager/type/taiga.png",
      "assets/minecraft/textures/entity/villager/villager.png",
      "assets/minecraft/textures/entity/villager/villager_baby.png"
    ],
    "animated": true
  },
  {
    "slug": "wandering-trader",
    "kind": "mob",
    "current": "Wandering Trader",
    "vanillaId": "minecraft:wandering_trader",
    "preview": "entity",
    "model": "minecraft:wandering_trader#main",
    "textures": [
      "assets/minecraft/textures/entity/wandering_trader/wandering_trader.png"
    ]
  },
  {
    "slug": "zombie-horse",
    "kind": "mob",
    "current": "Zombie Horse",
    "vanillaId": "minecraft:zombie_horse",
    "preview": "entity",
    "model": "minecraft:zombie_horse#main",
    "textures": [
      "assets/minecraft/textures/entity/horse/horse_zombie.png",
      "assets/minecraft/textures/entity/horse/horse_zombie_baby.png"
    ]
  },
  {
    "slug": "bee",
    "kind": "mob",
    "current": "Bee",
    "vanillaId": "minecraft:bee",
    "preview": "entity",
    "model": "minecraft:bee#main",
    "textures": [
      "assets/minecraft/textures/entity/bee/bee.png",
      "assets/minecraft/textures/entity/bee/bee_angry.png",
      "assets/minecraft/textures/entity/bee/bee_angry_baby.png",
      "assets/minecraft/textures/entity/bee/bee_angry_nectar.png",
      "assets/minecraft/textures/entity/bee/bee_angry_nectar_baby.png",
      "assets/minecraft/textures/entity/bee/bee_baby.png",
      "assets/minecraft/textures/entity/bee/bee_nectar.png",
      "assets/minecraft/textures/entity/bee/bee_nectar_baby.png",
      "assets/minecraft/textures/entity/bee/bee_stinger.png"
    ]
  },
  {
    "slug": "cave-spider",
    "kind": "mob",
    "current": "Cave Spider",
    "vanillaId": "minecraft:cave_spider",
    "preview": "entity",
    "model": "minecraft:cave_spider#main",
    "textures": [
      "assets/minecraft/textures/entity/spider/cave_spider.png",
      "assets/minecraft/textures/entity/spider/spider_eyes.png"
    ]
  },
  {
    "slug": "dolphin",
    "kind": "mob",
    "current": "Dolphin",
    "vanillaId": "minecraft:dolphin",
    "preview": "entity",
    "model": "minecraft:dolphin#main",
    "textures": [
      "assets/minecraft/textures/entity/dolphin/dolphin.png",
      "assets/minecraft/textures/entity/dolphin/dolphin_baby.png"
    ]
  },
  {
    "slug": "drowned",
    "kind": "mob",
    "current": "Drowned",
    "vanillaId": "minecraft:drowned",
    "preview": "entity",
    "model": "minecraft:drowned#main",
    "textures": [
      "assets/minecraft/textures/entity/zombie/drowned.png",
      "assets/minecraft/textures/entity/zombie/drowned_baby.png",
      "assets/minecraft/textures/entity/zombie/drowned_outer_layer.png",
      "assets/minecraft/textures/entity/zombie/drowned_outer_layer_baby.png"
    ]
  },
  {
    "slug": "enderman",
    "kind": "mob",
    "current": "Enderman",
    "vanillaId": "minecraft:enderman",
    "preview": "entity",
    "model": "minecraft:enderman#main",
    "textures": [
      "assets/minecraft/textures/entity/enderman/enderman.png",
      "assets/minecraft/textures/entity/enderman/enderman_eyes.png"
    ]
  },
  {
    "slug": "fox",
    "kind": "mob",
    "current": "Fox",
    "vanillaId": "minecraft:fox",
    "preview": "entity",
    "model": "minecraft:fox#main",
    "textures": [
      "assets/minecraft/textures/entity/fox/fox.png",
      "assets/minecraft/textures/entity/fox/fox_baby.png",
      "assets/minecraft/textures/entity/fox/fox_sleep.png",
      "assets/minecraft/textures/entity/fox/fox_sleep_baby.png",
      "assets/minecraft/textures/entity/fox/fox_snow.png",
      "assets/minecraft/textures/entity/fox/fox_snow_baby.png",
      "assets/minecraft/textures/entity/fox/fox_snow_sleep.png",
      "assets/minecraft/textures/entity/fox/fox_snow_sleep_baby.png"
    ]
  },
  {
    "slug": "goat",
    "kind": "mob",
    "current": "Goat",
    "vanillaId": "minecraft:goat",
    "preview": "entity",
    "model": "minecraft:goat#main",
    "textures": [
      "assets/minecraft/textures/entity/goat/goat.png",
      "assets/minecraft/textures/entity/goat/goat_baby.png"
    ]
  },
  {
    "slug": "ghast",
    "kind": "mob",
    "current": "Ghast",
    "vanillaId": "minecraft:ghast",
    "preview": "entity",
    "model": "minecraft:ghast#main",
    "textures": [
      "assets/minecraft/textures/entity/ghast/ghast.png",
      "assets/minecraft/textures/entity/ghast/ghast_shooting.png"
    ]
  },
  {
    "slug": "hoglin",
    "kind": "mob",
    "current": "Hoglin",
    "vanillaId": "minecraft:hoglin",
    "preview": "entity",
    "model": "minecraft:hoglin#main",
    "textures": [
      "assets/minecraft/textures/entity/hoglin/hoglin.png",
      "assets/minecraft/textures/entity/hoglin/hoglin_baby.png"
    ]
  },
  {
    "slug": "iron-golem",
    "kind": "mob",
    "current": "Iron Golem",
    "vanillaId": "minecraft:iron_golem",
    "preview": "entity",
    "model": "minecraft:iron_golem#main",
    "textures": [
      "assets/minecraft/textures/entity/iron_golem/iron_golem.png",
      "assets/minecraft/textures/entity/iron_golem/iron_golem_crackiness_high.png",
      "assets/minecraft/textures/entity/iron_golem/iron_golem_crackiness_low.png",
      "assets/minecraft/textures/entity/iron_golem/iron_golem_crackiness_medium.png"
    ]
  },
  {
    "slug": "llama",
    "kind": "mob",
    "current": "Llama",
    "vanillaId": "minecraft:llama",
    "preview": "entity",
    "model": "minecraft:llama#main",
    "textures": [
      "assets/minecraft/textures/entity/llama/llama_brown.png",
      "assets/minecraft/textures/entity/llama/llama_brown_baby.png",
      "assets/minecraft/textures/entity/llama/llama_creamy.png",
      "assets/minecraft/textures/entity/llama/llama_creamy_baby.png",
      "assets/minecraft/textures/entity/llama/llama_gray.png",
      "assets/minecraft/textures/entity/llama/llama_gray_baby.png",
      "assets/minecraft/textures/entity/llama/llama_spit.png",
      "assets/minecraft/textures/entity/llama/llama_white.png",
      "assets/minecraft/textures/entity/llama/llama_white_baby.png"
    ]
  },
  {
    "slug": "guardian",
    "kind": "mob",
    "current": "Guardian",
    "vanillaId": "minecraft:guardian",
    "preview": "entity",
    "model": "minecraft:guardian#main",
    "textures": [
      "assets/minecraft/textures/entity/guardian/guardian.png",
      "assets/minecraft/textures/entity/guardian/guardian_beam.png"
    ]
  },
  {
    "slug": "nautilus",
    "kind": "mob",
    "current": "Nautilus",
    "vanillaId": "minecraft:nautilus",
    "preview": "entity",
    "model": "minecraft:nautilus#main",
    "textures": [
      "assets/minecraft/textures/entity/nautilus/nautilus.png",
      "assets/minecraft/textures/entity/nautilus/nautilus_baby.png"
    ]
  },
  {
    "slug": "panda",
    "kind": "mob",
    "current": "Panda",
    "vanillaId": "minecraft:panda",
    "preview": "entity",
    "model": "minecraft:panda#main",
    "textures": [
      "assets/minecraft/textures/entity/panda/aggressive_panda_baby.png",
      "assets/minecraft/textures/entity/panda/brown_panda_baby.png",
      "assets/minecraft/textures/entity/panda/lazy_panda_baby.png",
      "assets/minecraft/textures/entity/panda/panda.png",
      "assets/minecraft/textures/entity/panda/panda_aggressive.png",
      "assets/minecraft/textures/entity/panda/panda_baby.png",
      "assets/minecraft/textures/entity/panda/panda_brown.png",
      "assets/minecraft/textures/entity/panda/panda_lazy.png",
      "assets/minecraft/textures/entity/panda/panda_playful.png",
      "assets/minecraft/textures/entity/panda/panda_weak.png",
      "assets/minecraft/textures/entity/panda/panda_worried.png",
      "assets/minecraft/textures/entity/panda/playful_panda_baby.png",
      "assets/minecraft/textures/entity/panda/weak_panda_baby.png",
      "assets/minecraft/textures/entity/panda/worried_panda_baby.png"
    ]
  },
  {
    "slug": "piglin",
    "kind": "mob",
    "current": "Piglin",
    "vanillaId": "minecraft:piglin",
    "preview": "entity",
    "model": "minecraft:piglin#main",
    "textures": [
      "assets/minecraft/textures/entity/piglin/piglin.png",
      "assets/minecraft/textures/entity/piglin/piglin_baby.png"
    ]
  },
  {
    "slug": "polar-bear",
    "kind": "mob",
    "current": "Polar Bear",
    "vanillaId": "minecraft:polar_bear",
    "preview": "entity",
    "model": "minecraft:polar_bear#main",
    "textures": [
      "assets/minecraft/textures/entity/bear/polarbear.png",
      "assets/minecraft/textures/entity/bear/polarbear_baby.png"
    ]
  },
  {
    "slug": "pufferfish",
    "kind": "mob",
    "current": "Pufferfish",
    "vanillaId": "minecraft:pufferfish",
    "preview": "entity",
    "model": "minecraft:pufferfish_medium#main",
    "textures": [
      "assets/minecraft/textures/entity/fish/pufferfish.png"
    ]
  },
  {
    "slug": "spider",
    "kind": "mob",
    "current": "Spider",
    "vanillaId": "minecraft:spider",
    "preview": "entity",
    "model": "minecraft:spider#main",
    "textures": [
      "assets/minecraft/textures/entity/spider/spider.png",
      "assets/minecraft/textures/entity/spider/spider_eyes.png"
    ]
  },
  {
    "slug": "trader-llama",
    "kind": "mob",
    "current": "Trader Llama",
    "vanillaId": "minecraft:trader_llama",
    "preview": "entity",
    "model": "minecraft:trader_llama#main",
    "textures": [
      "assets/minecraft/textures/entity/equipment/llama_body/trader_llama.png",
      "assets/minecraft/textures/entity/equipment/llama_body/trader_llama_baby.png",
      "assets/minecraft/textures/entity/llama/llama_creamy.png",
      "assets/minecraft/textures/entity/llama/llama_creamy_baby.png"
    ]
  },
  {
    "slug": "wolf",
    "kind": "mob",
    "current": "Wolf",
    "vanillaId": "minecraft:wolf",
    "preview": "entity",
    "model": "minecraft:wolf#main",
    "textures": [
      "assets/minecraft/textures/entity/wolf/wolf.png",
      "assets/minecraft/textures/entity/wolf/wolf_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_armor_crackiness_high.png",
      "assets/minecraft/textures/entity/wolf/wolf_armor_crackiness_low.png",
      "assets/minecraft/textures/entity/wolf/wolf_armor_crackiness_medium.png",
      "assets/minecraft/textures/entity/wolf/wolf_ashen.png",
      "assets/minecraft/textures/entity/wolf/wolf_ashen_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_ashen_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_ashen_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_ashen_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_ashen_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_black.png",
      "assets/minecraft/textures/entity/wolf/wolf_black_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_black_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_black_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_black_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_black_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_chestnut.png",
      "assets/minecraft/textures/entity/wolf/wolf_chestnut_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_chestnut_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_chestnut_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_chestnut_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_chestnut_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_collar.png",
      "assets/minecraft/textures/entity/wolf/wolf_collar_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_rusty.png",
      "assets/minecraft/textures/entity/wolf/wolf_rusty_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_rusty_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_rusty_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_rusty_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_rusty_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_snowy.png",
      "assets/minecraft/textures/entity/wolf/wolf_snowy_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_snowy_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_snowy_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_snowy_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_snowy_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_spotted.png",
      "assets/minecraft/textures/entity/wolf/wolf_spotted_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_spotted_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_spotted_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_spotted_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_spotted_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_striped.png",
      "assets/minecraft/textures/entity/wolf/wolf_striped_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_striped_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_striped_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_striped_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_striped_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_tame_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_woods.png",
      "assets/minecraft/textures/entity/wolf/wolf_woods_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_woods_angry_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_woods_baby.png",
      "assets/minecraft/textures/entity/wolf/wolf_woods_tame.png",
      "assets/minecraft/textures/entity/wolf/wolf_woods_tame_baby.png"
    ]
  },
  {
    "slug": "zombie-nautilus",
    "kind": "mob",
    "current": "Zombie Nautilus",
    "vanillaId": "minecraft:zombie_nautilus",
    "preview": "entity",
    "model": "minecraft:zombie_nautilus#main",
    "textures": [
      "assets/minecraft/textures/entity/nautilus/zombie_nautilus.png",
      "assets/minecraft/textures/entity/nautilus/zombie_nautilus_coral.png"
    ]
  },
  {
    "slug": "zombified-piglin",
    "kind": "mob",
    "current": "Zombified Piglin",
    "vanillaId": "minecraft:zombified_piglin",
    "preview": "entity",
    "model": "minecraft:zombified_piglin#main",
    "textures": [
      "assets/minecraft/textures/entity/piglin/zombified_piglin.png",
      "assets/minecraft/textures/entity/piglin/zombified_piglin_baby.png"
    ]
  },
  {
    "slug": "blaze",
    "kind": "mob",
    "current": "Blaze",
    "vanillaId": "minecraft:blaze",
    "preview": "entity",
    "model": "minecraft:blaze#main",
    "textures": [
      "assets/minecraft/textures/entity/blaze/blaze.png"
    ]
  },
  {
    "slug": "bogged",
    "kind": "mob",
    "current": "Bogged",
    "vanillaId": "minecraft:bogged",
    "preview": "entity",
    "model": "minecraft:bogged#main",
    "textures": [
      "assets/minecraft/textures/entity/skeleton/bogged.png",
      "assets/minecraft/textures/entity/skeleton/bogged_overlay.png"
    ]
  },
  {
    "slug": "breeze",
    "kind": "mob",
    "current": "Breeze",
    "vanillaId": "minecraft:breeze",
    "preview": "entity",
    "model": "minecraft:breeze#main",
    "textures": [
      "assets/minecraft/textures/entity/breeze/breeze.png",
      "assets/minecraft/textures/entity/breeze/breeze_eyes.png",
      "assets/minecraft/textures/entity/breeze/breeze_wind.png"
    ]
  },
  {
    "slug": "creaking",
    "kind": "mob",
    "current": "Creaking",
    "vanillaId": "minecraft:creaking",
    "preview": "entity",
    "model": "minecraft:creaking#main",
    "textures": [
      "assets/minecraft/textures/entity/creaking/creaking.png",
      "assets/minecraft/textures/entity/creaking/creaking_eyes.png"
    ]
  },
  {
    "slug": "creeper",
    "kind": "mob",
    "current": "Creeper",
    "vanillaId": "minecraft:creeper",
    "preview": "entity",
    "model": "minecraft:creeper#main",
    "textures": [
      "assets/minecraft/textures/entity/creeper/creeper.png",
      "assets/minecraft/textures/entity/creeper/creeper_armor.png"
    ]
  },
  {
    "slug": "elder-guardian",
    "kind": "mob",
    "current": "Elder Guardian",
    "vanillaId": "minecraft:elder_guardian",
    "preview": "entity",
    "model": "minecraft:elder_guardian#main",
    "textures": [
      "assets/minecraft/textures/entity/guardian/guardian_beam.png",
      "assets/minecraft/textures/entity/guardian/guardian_elder.png"
    ]
  },
  {
    "slug": "endermite",
    "kind": "mob",
    "current": "Endermite",
    "vanillaId": "minecraft:endermite",
    "preview": "entity",
    "model": "minecraft:endermite#main",
    "textures": [
      "assets/minecraft/textures/entity/endermite/endermite.png"
    ]
  },
  {
    "slug": "evoker",
    "kind": "mob",
    "current": "Evoker",
    "vanillaId": "minecraft:evoker",
    "preview": "entity",
    "model": "minecraft:evoker#main",
    "textures": [
      "assets/minecraft/textures/entity/illager/evoker.png",
      "assets/minecraft/textures/entity/illager/evoker_fangs.png"
    ]
  },
  {
    "slug": "frostbite",
    "kind": "mob",
    "current": "Frostbite",
    "vanillaId": "minecraft:frostbite",
    "preview": "entity",
    "model": "minecraft:frostbite#main",
    "textures": [
      "assets/minecraft/textures/entity/zombie/frostbite.png",
      "assets/minecraft/textures/entity/zombie/frostbite_baby.png",
      "assets/minecraft/textures/entity/zombie/frostbite_outer_layer.png"
    ]
  },
  {
    "slug": "husk",
    "kind": "mob",
    "current": "Husk",
    "vanillaId": "minecraft:husk",
    "preview": "entity",
    "model": "minecraft:husk#main",
    "textures": [
      "assets/minecraft/textures/entity/zombie/husk.png",
      "assets/minecraft/textures/entity/zombie/husk_baby.png"
    ]
  },
  {
    "slug": "magma-cube",
    "kind": "mob",
    "current": "Magma Cube",
    "vanillaId": "minecraft:magma_cube",
    "preview": "entity",
    "model": "minecraft:magma_cube#main",
    "textures": [
      "assets/minecraft/textures/entity/slime/magmacube.png"
    ]
  },
  {
    "slug": "parched",
    "kind": "mob",
    "current": "Parched",
    "vanillaId": "minecraft:parched",
    "preview": "entity",
    "model": "minecraft:parched#main",
    "textures": [
      "assets/minecraft/textures/entity/skeleton/parched.png"
    ]
  },
  {
    "slug": "phantom",
    "kind": "mob",
    "current": "Phantom",
    "vanillaId": "minecraft:phantom",
    "preview": "entity",
    "model": "minecraft:phantom#main",
    "textures": [
      "assets/minecraft/textures/entity/phantom/phantom.png",
      "assets/minecraft/textures/entity/phantom/phantom_eyes.png"
    ]
  },
  {
    "slug": "piglin-brute",
    "kind": "mob",
    "current": "Piglin Brute",
    "vanillaId": "minecraft:piglin_brute",
    "preview": "entity",
    "model": "minecraft:piglin_brute#main",
    "textures": [
      "assets/minecraft/textures/entity/piglin/piglin_brute.png"
    ]
  },
  {
    "slug": "pillager",
    "kind": "mob",
    "current": "Pillager",
    "vanillaId": "minecraft:pillager",
    "preview": "entity",
    "model": "minecraft:pillager#main",
    "textures": [
      "assets/minecraft/textures/entity/illager/pillager.png"
    ]
  },
  {
    "slug": "ravager",
    "kind": "mob",
    "current": "Ravager",
    "vanillaId": "minecraft:ravager",
    "preview": "entity",
    "model": "minecraft:ravager#main",
    "textures": [
      "assets/minecraft/textures/entity/illager/ravager.png"
    ]
  },
  {
    "slug": "shulker",
    "kind": "mob",
    "current": "Shulker",
    "vanillaId": "minecraft:shulker",
    "preview": "entity",
    "model": "minecraft:shulker#main",
    "textures": [
      "assets/minecraft/textures/entity/shulker/shulker.png"
    ]
  },
  {
    "slug": "silverfish",
    "kind": "mob",
    "current": "Silverfish",
    "vanillaId": "minecraft:silverfish",
    "preview": "entity",
    "model": "minecraft:silverfish#main",
    "textures": [
      "assets/minecraft/textures/entity/silverfish/silverfish.png"
    ]
  },
  {
    "slug": "skeleton",
    "kind": "mob",
    "current": "Skeleton",
    "vanillaId": "minecraft:skeleton",
    "preview": "entity",
    "model": "minecraft:skeleton#main",
    "textures": [
      "assets/minecraft/textures/entity/skeleton/skeleton.png"
    ]
  },
  {
    "slug": "slime",
    "kind": "mob",
    "current": "Slime",
    "vanillaId": "minecraft:slime",
    "preview": "entity",
    "model": "minecraft:slime#main",
    "textures": [
      "assets/minecraft/textures/entity/slime/slime.png"
    ]
  },
  {
    "slug": "stray",
    "kind": "mob",
    "current": "Stray",
    "vanillaId": "minecraft:stray",
    "preview": "entity",
    "model": "minecraft:stray#main",
    "textures": [
      "assets/minecraft/textures/entity/skeleton/stray.png",
      "assets/minecraft/textures/entity/skeleton/stray_overlay.png"
    ]
  },
  {
    "slug": "vex",
    "kind": "mob",
    "current": "Vex",
    "vanillaId": "minecraft:vex",
    "preview": "entity",
    "model": "minecraft:vex#main",
    "textures": [
      "assets/minecraft/textures/entity/illager/vex.png",
      "assets/minecraft/textures/entity/illager/vex_charging.png"
    ]
  },
  {
    "slug": "vindicator",
    "kind": "mob",
    "current": "Vindicator",
    "vanillaId": "minecraft:vindicator",
    "preview": "entity",
    "model": "minecraft:vindicator#main",
    "textures": [
      "assets/minecraft/textures/entity/illager/vindicator.png"
    ]
  },
  {
    "slug": "warden",
    "kind": "mob",
    "current": "Warden",
    "vanillaId": "minecraft:warden",
    "preview": "entity",
    "model": "minecraft:warden#main",
    "textures": [
      "assets/minecraft/textures/entity/warden/warden.png",
      "assets/minecraft/textures/entity/warden/warden_bioluminescent_layer.png",
      "assets/minecraft/textures/entity/warden/warden_heart.png",
      "assets/minecraft/textures/entity/warden/warden_pulsating_spots_1.png",
      "assets/minecraft/textures/entity/warden/warden_pulsating_spots_2.png"
    ]
  },
  {
    "slug": "witch",
    "kind": "mob",
    "current": "Witch",
    "vanillaId": "minecraft:witch",
    "preview": "entity",
    "model": "minecraft:witch#main",
    "textures": [
      "assets/minecraft/textures/entity/witch/witch.png"
    ]
  },
  {
    "slug": "wither-skeleton",
    "kind": "mob",
    "current": "Wither Skeleton",
    "vanillaId": "minecraft:wither_skeleton",
    "preview": "entity",
    "model": "minecraft:wither_skeleton#main",
    "textures": [
      "assets/minecraft/textures/entity/skeleton/wither_skeleton.png"
    ]
  },
  {
    "slug": "zoglin",
    "kind": "mob",
    "current": "Zoglin",
    "vanillaId": "minecraft:zoglin",
    "preview": "entity",
    "model": "minecraft:zoglin#main",
    "textures": [
      "assets/minecraft/textures/entity/hoglin/zoglin.png",
      "assets/minecraft/textures/entity/hoglin/zoglin_baby.png"
    ]
  },
  {
    "slug": "zombie",
    "kind": "mob",
    "current": "Zombie",
    "vanillaId": "minecraft:zombie",
    "preview": "entity",
    "model": "minecraft:zombie#main",
    "textures": [
      "assets/minecraft/textures/entity/zombie/zombie.png",
      "assets/minecraft/textures/entity/zombie/zombie_baby.png"
    ]
  },
  {
    "slug": "zombie-villager",
    "kind": "mob",
    "current": "Zombie Villager",
    "vanillaId": "minecraft:zombie_villager",
    "preview": "entity",
    "model": "minecraft:zombie_villager#main",
    "textures": [
      "assets/minecraft/textures/entity/zombie_villager/baby/desert.png",
      "assets/minecraft/textures/entity/zombie_villager/baby/jungle.png",
      "assets/minecraft/textures/entity/zombie_villager/baby/plains.png",
      "assets/minecraft/textures/entity/zombie_villager/baby/savanna.png",
      "assets/minecraft/textures/entity/zombie_villager/baby/snow.png",
      "assets/minecraft/textures/entity/zombie_villager/baby/swamp.png",
      "assets/minecraft/textures/entity/zombie_villager/baby/taiga.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/armorer.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/butcher.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/cartographer.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/cleric.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/farmer.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/fisherman.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/fletcher.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/leatherworker.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/librarian.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/mason.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/nitwit.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/shepherd.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/toolsmith.png",
      "assets/minecraft/textures/entity/zombie_villager/profession/weaponsmith.png",
      "assets/minecraft/textures/entity/zombie_villager/profession_level/diamond.png",
      "assets/minecraft/textures/entity/zombie_villager/profession_level/emerald.png",
      "assets/minecraft/textures/entity/zombie_villager/profession_level/gold.png",
      "assets/minecraft/textures/entity/zombie_villager/profession_level/iron.png",
      "assets/minecraft/textures/entity/zombie_villager/profession_level/stone.png",
      "assets/minecraft/textures/entity/zombie_villager/type/desert.png",
      "assets/minecraft/textures/entity/zombie_villager/type/jungle.png",
      "assets/minecraft/textures/entity/zombie_villager/type/plains.png",
      "assets/minecraft/textures/entity/zombie_villager/type/savanna.png",
      "assets/minecraft/textures/entity/zombie_villager/type/snow.png",
      "assets/minecraft/textures/entity/zombie_villager/type/swamp.png",
      "assets/minecraft/textures/entity/zombie_villager/type/taiga.png",
      "assets/minecraft/textures/entity/zombie_villager/zombie_villager.png",
      "assets/minecraft/textures/entity/zombie_villager/zombie_villager_baby.png"
    ],
    "animated": true
  },
  {
    "slug": "ender-dragon",
    "kind": "mob",
    "current": "Ender Dragon",
    "vanillaId": "minecraft:ender_dragon",
    "preview": "entity",
    "model": "minecraft:ender_dragon#main",
    "textures": [
      "assets/minecraft/textures/entity/enderdragon/dragon.png",
      "assets/minecraft/textures/entity/enderdragon/dragon_exploding.png",
      "assets/minecraft/textures/entity/enderdragon/dragon_eyes.png"
    ]
  },
  {
    "slug": "wither",
    "kind": "mob",
    "current": "Wither",
    "vanillaId": "minecraft:wither",
    "preview": "entity",
    "model": "minecraft:wither#main",
    "textures": [
      "assets/minecraft/textures/entity/wither/wither.png",
      "assets/minecraft/textures/entity/wither/wither_armor.png",
      "assets/minecraft/textures/entity/wither/wither_invulnerable.png"
    ]
  },
  {
    "slug": "angry-wolf",
    "kind": "mob",
    "current": "Angry Wolf",
    "vanillaId": "minecraft:wolf",
    "preview": "entity",
    "model": "minecraft:wolf#main",
    "textures": [
      "assets/minecraft/textures/entity/wolf/wolf_angry.png",
      "assets/minecraft/textures/entity/wolf/wolf_angry_baby.png"
    ]
  },
  {
    "slug": "angry-bee",
    "kind": "mob",
    "current": "Angry Bee",
    "vanillaId": "minecraft:bee",
    "preview": "entity",
    "model": "minecraft:bee#main",
    "textures": [
      "assets/minecraft/textures/entity/bee/bee_angry.png",
      "assets/minecraft/textures/entity/bee/bee_angry_baby.png"
    ]
  },
  {
    "slug": "angry-enderman",
    "kind": "mob",
    "current": "Angry Enderman",
    "vanillaId": "minecraft:enderman",
    "preview": "entity",
    "model": "minecraft:enderman#main",
    "textures": [
      "assets/minecraft/textures/entity/enderman/enderman.png",
      "assets/minecraft/textures/entity/enderman/enderman_eyes.png"
    ]
  },
  {
    "slug": "aggressive-panda",
    "kind": "mob",
    "current": "Aggressive Panda",
    "vanillaId": "minecraft:panda",
    "preview": "entity",
    "model": "minecraft:panda#main",
    "textures": [
      "assets/minecraft/textures/entity/panda/aggressive_panda_baby.png",
      "assets/minecraft/textures/entity/panda/panda_aggressive.png"
    ]
  },
  {
    "slug": "aggressive-polar-bear",
    "kind": "mob",
    "current": "Aggressive Polar Bear",
    "vanillaId": "minecraft:polar_bear",
    "preview": "entity",
    "model": "minecraft:polar_bear#main",
    "textures": [
      "assets/minecraft/textures/entity/bear/polarbear.png",
      "assets/minecraft/textures/entity/bear/polarbear_baby.png"
    ]
  },
  {
    "slug": "inflated-pufferfish",
    "kind": "mob",
    "current": "Inflated Pufferfish",
    "vanillaId": "minecraft:pufferfish",
    "preview": "entity",
    "model": "minecraft:pufferfish_big#main",
    "textures": [
      "assets/minecraft/textures/entity/fish/pufferfish.png"
    ]
  },
  {
    "slug": "angry-iron-golem",
    "kind": "mob",
    "current": "Angry Iron Golem",
    "vanillaId": "minecraft:iron_golem",
    "preview": "entity",
    "model": "minecraft:iron_golem#main",
    "textures": [
      "assets/minecraft/textures/entity/iron_golem/iron_golem.png"
    ]
  },
  {
    "slug": "angry-llama",
    "kind": "mob",
    "current": "Angry Llama",
    "vanillaId": "minecraft:llama",
    "preview": "entity",
    "model": "minecraft:llama#main",
    "textures": [
      "assets/minecraft/textures/entity/llama/llama_creamy.png"
    ]
  },
  {
    "slug": "angry-trader-llama",
    "kind": "mob",
    "current": "Angry Trader Llama",
    "vanillaId": "minecraft:trader_llama",
    "preview": "entity",
    "model": "minecraft:trader_llama#main",
    "textures": [
      "assets/minecraft/textures/entity/equipment/llama_body/trader_llama.png",
      "assets/minecraft/textures/entity/llama/llama_creamy.png"
    ]
  },
  {
    "slug": "angry-dolphin",
    "kind": "mob",
    "current": "Angry Dolphin",
    "vanillaId": "minecraft:dolphin",
    "preview": "entity",
    "model": "minecraft:dolphin#main",
    "textures": [
      "assets/minecraft/textures/entity/dolphin/dolphin.png"
    ]
  },
  {
    "slug": "angry-nautilus",
    "kind": "mob",
    "current": "Angry Nautilus",
    "vanillaId": "minecraft:nautilus",
    "preview": "entity",
    "model": "minecraft:nautilus#main",
    "textures": [
      "assets/minecraft/textures/entity/nautilus/nautilus.png"
    ]
  },
  {
    "slug": "hostile-piglin",
    "kind": "mob",
    "current": "Hostile Piglin",
    "vanillaId": "minecraft:piglin",
    "preview": "entity",
    "model": "minecraft:piglin#main",
    "textures": [
      "assets/minecraft/textures/entity/piglin/piglin.png"
    ]
  },
  {
    "slug": "angry-hoglin",
    "kind": "mob",
    "current": "Angry Hoglin",
    "vanillaId": "minecraft:hoglin",
    "preview": "entity",
    "model": "minecraft:hoglin#main",
    "textures": [
      "assets/minecraft/textures/entity/hoglin/hoglin.png"
    ]
  }
];

const assetsByCurrent = new Map(vanillaPreviewAssets.map((record) => [record.current, record]));
const mobsByCurrent = new Map(vanillaPreviewMobs.map((record) => [record.current, record]));

export function vanillaPreviewForAsset(current: string): VanillaPreview | undefined {
  return assetsByCurrent.get(current);
}

export function vanillaPreviewForMob(current: string): VanillaPreview | undefined {
  return mobsByCurrent.get(current);
}
