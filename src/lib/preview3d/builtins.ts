import type { BlockModelJson } from "./types";

const cubeFaces = {
  down: { texture: "#down", cullface: "down" },
  up: { texture: "#up", cullface: "up" },
  north: { texture: "#north", cullface: "north" },
  south: { texture: "#south", cullface: "south" },
  west: { texture: "#west", cullface: "west" },
  east: { texture: "#east", cullface: "east" },
};

export const BUILTIN_MODELS: Record<string, BlockModelJson> = {
  "block/block": {
    gui_light: "side",
  },
  "block/cube": {
    parent: "block/block",
    elements: [{ from: [0, 0, 0], to: [16, 16, 16], faces: cubeFaces }],
  },
  "block/cube_all": {
    parent: "block/cube",
    textures: {
      particle: "#all",
      down: "#all",
      up: "#all",
      north: "#all",
      east: "#all",
      south: "#all",
      west: "#all",
    },
  },
  "block/cube_column": {
    parent: "block/cube",
    textures: {
      particle: "#side",
      down: "#end",
      up: "#end",
      north: "#side",
      east: "#side",
      south: "#side",
      west: "#side",
    },
  },
  "block/cube_bottom_top": {
    parent: "block/cube",
    textures: {
      particle: "#side",
      down: "#bottom",
      up: "#top",
      north: "#side",
      east: "#side",
      south: "#side",
      west: "#side",
    },
  },
  "block/orientable_with_bottom": {
    parent: "block/cube",
    textures: {
      particle: "#front",
      down: "#bottom",
      up: "#top",
      north: "#front",
      south: "#side",
      west: "#side",
      east: "#side",
    },
  },
  "block/orientable": {
    parent: "block/orientable_with_bottom",
    textures: { bottom: "#top" },
  },
  "block/cube_mirrored_all": {
    parent: "block/cube_all",
  },
  "block/cross": {
    ambientocclusion: false,
    textures: { particle: "#cross" },
    elements: [
      {
        from: [0.8, 0, 8],
        to: [15.2, 16, 8],
        rotation: { origin: [8, 8, 8], axis: "y", angle: 45, rescale: true },
        faces: {
          north: { uv: [0, 0, 16, 16], texture: "#cross" },
          south: { uv: [0, 0, 16, 16], texture: "#cross" },
        },
      },
      {
        from: [8, 0, 0.8],
        to: [8, 16, 15.2],
        rotation: { origin: [8, 8, 8], axis: "y", angle: 45, rescale: true },
        faces: {
          west: { uv: [0, 0, 16, 16], texture: "#cross" },
          east: { uv: [0, 0, 16, 16], texture: "#cross" },
        },
      },
    ],
  },
  "block/slab": {
    parent: "block/block",
    textures: { particle: "#side" },
    elements: [
      {
        from: [0, 0, 0],
        to: [16, 8, 16],
        faces: {
          down: { uv: [0, 0, 16, 16], texture: "#bottom", cullface: "down" },
          up: { uv: [0, 0, 16, 16], texture: "#top" },
          north: { uv: [0, 8, 16, 16], texture: "#side", cullface: "north" },
          south: { uv: [0, 8, 16, 16], texture: "#side", cullface: "south" },
          west: { uv: [0, 8, 16, 16], texture: "#side", cullface: "west" },
          east: { uv: [0, 8, 16, 16], texture: "#side", cullface: "east" },
        },
      },
    ],
  },
  "block/stairs": {
    parent: "block/block",
    textures: { particle: "#side" },
    elements: [
      {
        from: [0, 0, 0],
        to: [16, 8, 16],
        faces: {
          down: { uv: [0, 0, 16, 16], texture: "#bottom", cullface: "down" },
          up: { uv: [0, 0, 16, 16], texture: "#top" },
          north: { uv: [0, 8, 16, 16], texture: "#side", cullface: "north" },
          south: { uv: [0, 8, 16, 16], texture: "#side", cullface: "south" },
          west: { uv: [0, 8, 16, 16], texture: "#side", cullface: "west" },
          east: { uv: [0, 8, 16, 16], texture: "#side", cullface: "east" },
        },
      },
      {
        from: [8, 8, 0],
        to: [16, 16, 16],
        faces: {
          up: { uv: [8, 0, 16, 16], texture: "#top", cullface: "up" },
          north: { uv: [0, 0, 8, 8], texture: "#side", cullface: "north" },
          south: { uv: [8, 0, 16, 8], texture: "#side", cullface: "south" },
          west: { uv: [0, 0, 16, 8], texture: "#side" },
          east: { uv: [0, 0, 16, 8], texture: "#side", cullface: "east" },
        },
      },
    ],
  },
  "block/template_torch": {
    ambientocclusion: false,
    textures: { particle: "#torch" },
    elements: [
      {
        from: [7, 0, 7],
        to: [9, 10, 9],
        faces: {
          down: { uv: [7, 13, 9, 15], texture: "#torch", cullface: "down" },
          up: { uv: [7, 6, 9, 8], texture: "#torch" },
          north: { uv: [7, 6, 9, 16], texture: "#torch" },
          east: { uv: [7, 6, 9, 16], texture: "#torch" },
          south: { uv: [7, 6, 9, 16], texture: "#torch" },
          west: { uv: [7, 6, 9, 16], texture: "#torch" },
        },
      },
    ],
  },
  "item/generated": {
    parent: "builtin/generated",
    gui_light: "front",
  },
  "item/handheld": {
    parent: "item/generated",
  },
  "builtin/generated": {},
  "builtin/entity": {},
};

export function builtinModel(id: string): BlockModelJson | undefined {
  const clean = id.replace(/^minecraft:/, "");
  return BUILTIN_MODELS[clean];
}
