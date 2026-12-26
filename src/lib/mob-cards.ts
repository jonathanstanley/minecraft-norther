import { isChanged, listedMobs, variantFor, type Mob } from "../data/mobs";

export function isChangedMobGroup(group: string): boolean {
  return group === "changed" || group === "renamed";
}

export function hideAngryMobCards(group: string): boolean {
  return group === "neutral";
}

export function extraAngryMobCards(group: string): boolean {
  return group === "hostile" || isChangedMobGroup(group);
}

export function angryCardsForGroup(group: string): Mob[] {
  if (!extraAngryMobCards(group)) return [];
  const changedGroup = isChangedMobGroup(group);
  return listedMobs().filter((mob) => {
    const variant = variantFor(mob.current);
    if (!variant) return false;
    if (changedGroup && !variant.skinChanged && !isChanged(mob)) return false;
    return true;
  });
}
