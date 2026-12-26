import { fetchJson } from "./fetch";
import { blockstateUrl, type VanillaLayout } from "./paths";
import type { BlockstateApply, BlockstateJson } from "./types";

const PREFERRED_KEYS = [
  "",
  "axis=y",
  "facing=south,half=bottom,shape=straight",
  "facing=south,half=lower,hinge=left,open=false",
  "facing=north,half=bottom,shape=straight",
  "facing=east,half=bottom,shape=straight",
  "half=bottom",
  "type=bottom",
  "lit=true,facing=south",
  "facing=south,hydration=0",
  "rotation=0",
  "attached=false,rotation=0",
  "facing=south",
  "facing=north",
];

function asApplies(value: BlockstateApply | BlockstateApply[] | undefined): BlockstateApply[] {
  if (!value) return [];
  return Array.isArray(value) ? value.slice(0, 1) : [value];
}

function scoreVariant(key: string): number {
  const preferred = PREFERRED_KEYS.indexOf(key);
  if (preferred >= 0) return preferred;
  let score = 40;
  if (key.includes("open=true")) score += 20;
  if (key.includes("half=top") || key.includes("half=upper")) score += 8;
  if (key.includes("shape=inner") || key.includes("shape=outer")) score += 10;
  if (key.includes("lit=false")) score += 6;
  if (key.includes("axis=x") || key.includes("axis=z")) score += 4;
  return score;
}

function whenMatches(when: Record<string, unknown> | undefined, state: Record<string, string>): boolean {
  if (!when) return true;
  if (Array.isArray(when.OR)) {
    return when.OR.some((entry) => whenMatches(entry as Record<string, unknown>, state));
  }
  if (Array.isArray(when.AND)) {
    return when.AND.every((entry) => whenMatches(entry as Record<string, unknown>, state));
  }
  return Object.entries(when).every(([key, value]) => {
    if (key === "OR" || key === "AND") return true;
    const expected = String(value);
    const actual = state[key];
    if (actual == null) return expected === "false" || expected === "";
    return expected.split("|").includes(actual);
  });
}

function previewMultipartState(id: string): Record<string, string> {
  if (id.includes("fence") && !id.includes("gate")) {
    return { north: "true", south: "true", east: "false", west: "false", waterlogged: "false" };
  }
  if (id.includes("wall") || id.includes("bars") || id.includes("pane")) {
    return { north: "true", south: "true", east: "false", west: "false", up: "true", waterlogged: "false" };
  }
  if (id === "fire" || id === "soul_fire") {
    return { east: "false", north: "false", south: "false", up: "false", west: "false" };
  }
  if (id.includes("shelf")) {
    return { facing: "north", powered: "false", side_chain: "unconnected" };
  }
  return {};
}

export async function loadBlockstate(layout: VanillaLayout, blockId: string): Promise<BlockstateJson | null> {
  return fetchJson<BlockstateJson>(blockstateUrl(layout, blockId));
}

export function selectBlockModels(blockId: string, state: BlockstateJson | null): BlockstateApply[] {
  if (!state) return [{ model: `block/${blockId}` }];

  if (state.variants) {
    const keys = Object.keys(state.variants);
    keys.sort((a, b) => scoreVariant(a) - scoreVariant(b) || a.localeCompare(b));
    const chosen = keys[0] ?? "";
    const applies = asApplies(state.variants[chosen]);
    return applies.length ? applies : [{ model: `block/${blockId}` }];
  }

  if (state.multipart) {
    const preview = previewMultipartState(blockId);
    const applies: BlockstateApply[] = [];
    for (const part of state.multipart) {
      if (!whenMatches(part.when, preview)) continue;
      applies.push(...(Array.isArray(part.apply) ? part.apply.slice(0, 1) : [part.apply]));
    }
    if (applies.length) return applies;
    const first = state.multipart[0];
    if (first) return Array.isArray(first.apply) ? first.apply.slice(0, 1) : [first.apply];
  }

  return [{ model: `block/${blockId}` }];
}
