import events from "../../pack/norther-resource/assets/minecraft/sounds.json";
import { listedMobs } from "../data/mobs";
import { vanillaPreviewForMob } from "../data/vanilla-preview";

const labels: Record<string, string> = {
  ambient: "Idle", hurt: "Hurt", death: "Fall", step: "Step", cure: "Start cure", converted: "Recovered",
  converted_to_zombified: "Change", cast_spell: "Trick", prepare_wololo: "Prepare trick",
  prepare_summon: "Call for help", prepare_attack: "Wind up", break_block: "Break block",
  "imitate.zombie_villager": "Sick Villager",
};
const variations: Record<string, string> = {
  cough: "Cough", sniff_cough: "Sniff & cough", muffled: "Soft cough", weary: "Tired hum",
  sniff_hum: "Sniff & hum", wince: "Wince", startled: "Startled",
};

function title(key: string) {
  const text = key.replace(/^imitate\./, "").replaceAll("_", " ");
  return labels[key] ?? text.charAt(0).toUpperCase() + text.slice(1);
}

// Read the shipped pools at build time. A card exposes every take instead of picking one at random.
export function soundsForMob(current: string, hostile = false) {
  const id = vanillaPreviewForMob(current)?.vanillaId.replace(/^minecraft:/, "");
  const prefix = `entity.${id}.`;
  const options = [];
  for (const [key, event] of Object.entries(events)) {
    if (!key.startsWith(prefix)) continue;
    const action = key.slice(prefix.length);
    for (const [index, clip] of event.sounds.entries()) {
      const name = clip.name.replace(/^norther\//, "");
      const take = event.sounds.length > 1 ? ` ${index + 1}` : "";
      const label = (id === "zombie_villager" && variations[name]) || title(action) + take;
      options.push({ name, label, action, pitch: clip.pitch, volume: clip.volume });
    }
  }
  if (hostile) {
    const priority = (action: string) => ["angry", "scream", "attack"].includes(action) ? 0 : 1;
    options.sort((a, b) => priority(a.action) - priority(b.action));
  }
  return options;
}

export const soundingMobs = listedMobs().filter(mob => soundsForMob(mob.current).length > 0);
