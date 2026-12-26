export type PreviewKind = "block" | "item" | "fluid" | "fire" | "entity" | "feature" | "scene";

export type PreviewMode = "original" | "proposed";

export type PreviewSize = "card" | "lightbox";

export type FaceName = "down" | "up" | "north" | "south" | "west" | "east";

export type Vec3 = [number, number, number];

export type PreviewLayer = {
  model: string;
  texture: string;
};

export type PreviewSpec = {
  kind: PreviewKind;
  id: string;
  name: string;
  slug: string;
  model?: string;
  texture?: string;
  layers?: PreviewLayer[];
  still?: string;
  flow?: string;
  blocks?: string[];
  fallback?: string;
};

export type PreviewMountOptions = {
  kind?: string;
  id?: string;
  name?: string;
  slug?: string;
  variant?: string;
  mode?: PreviewMode;
  size?: PreviewSize;
  fallback?: string;
  fallbackProposed?: string;
  alt?: string;
  vanillaBase?: string;
};

export type McMetaAnimation = {
  frametime?: number;
  frames?: Array<number | { index: number; time?: number }>;
  interpolate?: boolean;
  width?: number;
  height?: number;
};

export type McMeta = {
  animation?: McMetaAnimation;
};

export type BlockFace = {
  texture: string;
  uv?: [number, number, number, number];
  rotation?: number;
  cullface?: string;
  tintindex?: number;
};

export type BlockElementRotation = {
  origin: Vec3;
  axis: "x" | "y" | "z";
  angle: number;
  rescale?: boolean;
};

export type BlockElement = {
  from: Vec3;
  to: Vec3;
  rotation?: BlockElementRotation;
  shade?: boolean;
  faces: Partial<Record<FaceName, BlockFace>>;
};

export type BlockModelJson = {
  parent?: string;
  textures?: Record<string, string>;
  elements?: BlockElement[];
  ambientocclusion?: boolean;
  gui_light?: string;
};

export type ResolvedBlockModel = {
  textures: Record<string, string>;
  elements: BlockElement[];
  parentChain: string[];
};

export type BlockstateApply = {
  model: string;
  x?: number;
  y?: number;
  uvlock?: boolean;
};

export type BlockstateJson = {
  variants?: Record<string, BlockstateApply | BlockstateApply[]>;
  multipart?: Array<{
    apply: BlockstateApply | BlockstateApply[];
    when?: Record<string, unknown>;
  }>;
};

export type ItemModelRef = {
  type?: string;
  model?: string | ItemModelRef;
  base?: string;
  kind?: string;
  fallback?: ItemModelRef;
  cases?: Array<{ model: ItemModelRef; when?: unknown }>;
  models?: ItemModelRef[];
};

export type ItemDefinitionJson = {
  model?: ItemModelRef;
};

export type EntityPose = [number, number, number, number, number, number, number, number, number];

export type EntityVertex = [number, number, number, number, number];

export type EntityPart = {
  pose?: number[];
  polygons?: EntityVertex[][];
  normals?: number[][];
  children?: Record<string, EntityPart>;
};

export type EntityModelsFile = Record<string, EntityPart>;

export type VanillaPreviewRecord = {
  slug: string;
  kind?: string;
  current?: string;
  vanillaId?: string;
  preview?: string;
  model?: string;
  textures?: string[];
  animated?: boolean;
};

export type VanillaManifestObject = {
  root?: string;
  assetsRoot?: string;
  entityModels?: string;
  proposedRoot?: string;
  entries?: Record<string, Partial<PreviewSpec> & { kind?: string }>;
  assets?: Record<string, Partial<PreviewSpec> & { kind?: string }>;
  mobs?: Record<string, Partial<PreviewSpec> & { kind?: string }>;
};

export type VanillaManifest = VanillaManifestObject | VanillaPreviewRecord[];

export type LoadedTexture = {
  texture: import("three").Texture;
  animated: boolean;
  tick: (timeMs: number) => void;
  dispose: () => void;
};
