import { advancements } from "./advancements";
import { deathLabel, deathMessages, showDeath } from "./deaths";
import { effects } from "./effects";
import { screens } from "./screens";
import { subtitles } from "./subtitles";

export type WordingRow = {
  label: string;
  vanilla: string;
  next: string;
};

export type WordingSet = {
  id: string;
  label: string;
  one: string;
  many: string;
};

export const wordingSets: WordingSet[] = [
  { id: "deaths", label: "Death messages", one: "death message", many: "death messages" },
  { id: "advancements", label: "Advancements", one: "advancement", many: "advancements" },
  { id: "subtitles", label: "Subtitles", one: "subtitle", many: "subtitles" },
  { id: "effects", label: "Effects", one: "effect", many: "effects" },
  { id: "screens", label: "Screens", one: "screen line", many: "screen lines" },
];

function lineRows(lines: { vanilla: string; next: string }[]): WordingRow[] {
  return lines.map((line) => ({ label: "", vanilla: line.vanilla, next: line.next }));
}

export function wordingRows(set: string): WordingRow[] {
  if (set === "deaths") {
    return deathMessages.map((row) => ({
      label: deathLabel(row.key),
      vanilla: showDeath(row.vanilla),
      next: showDeath(row.next),
    }));
  }
  if (set === "advancements") return lineRows(advancements);
  if (set === "subtitles") return lineRows(subtitles);
  if (set === "effects") return lineRows(effects);
  if (set === "screens") return lineRows(screens);
  return [];
}

export function isWordingChanged(row: WordingRow): boolean {
  return row.next !== row.vanilla;
}

export function wordingRowsFor(set: string, filter: string): WordingRow[] {
  const rows = wordingRows(set);
  if (filter === "changed") return rows.filter(isWordingChanged);
  if (filter === "open") return rows.filter((row) => !isWordingChanged(row));
  return rows;
}

export function wordingSet(id: string): WordingSet | undefined {
  return wordingSets.find((set) => set.id === id);
}

export function wordingCount(): number {
  return wordingSets.reduce((sum, set) => sum + wordingRows(set.id).length, 0);
}
