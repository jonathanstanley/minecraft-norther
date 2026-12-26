import { lineParts, type LinePart } from "../lib/diff";

export type DeathMessage = {
  key: string;
  vanilla: string;
  next: string;
};

export const deathMessages: DeathMessage[] = [
  { key: "death.attack.anvil", vanilla: "%1$s was squashed by a falling anvil", next: "%1$s was squashed by a falling anvil" },
  { key: "death.attack.anvil.player", vanilla: "%1$s was squashed by a falling anvil while fighting %2$s", next: "%1$s was squashed by a falling anvil while fighting %2$s" },
  { key: "death.attack.arrow", vanilla: "%1$s was shot by %2$s", next: "%1$s was pricked by %2$s" },
  { key: "death.attack.arrow.item", vanilla: "%1$s was shot by %2$s using %3$s", next: "%1$s was pricked by %2$s using %3$s" },
  { key: "death.attack.badRespawnPoint.message", vanilla: "%1$s was killed by %2$s", next: "%1$s was hit by %2$s" },
  { key: "death.attack.cactus", vanilla: "%1$s was pricked to death", next: "%1$s was pricked" },
  { key: "death.attack.cactus.player", vanilla: "%1$s walked into a cactus while trying to escape %2$s", next: "%1$s walked into a cactus while trying to escape %2$s" },
  { key: "death.attack.cramming", vanilla: "%1$s was squished too much", next: "%1$s was squished too much" },
  { key: "death.attack.cramming.player", vanilla: "%1$s was squashed by %2$s", next: "%1$s was squashed by %2$s" },
  { key: "death.attack.dragonBreath", vanilla: "%1$s was roasted in dragon's breath", next: "%1$s was roasted in dragon's breath" },
  { key: "death.attack.dragonBreath.player", vanilla: "%1$s was roasted in dragon's breath by %2$s", next: "%1$s was roasted in dragon's breath by %2$s" },
  { key: "death.attack.drown", vanilla: "%1$s drowned", next: "%1$s ran out of air" },
  { key: "death.attack.drown.player", vanilla: "%1$s drowned while trying to escape %2$s", next: "%1$s ran out of air while trying to escape %2$s" },
  { key: "death.attack.dryout", vanilla: "%1$s died from dehydration", next: "%1$s was too thirsty" },
  { key: "death.attack.dryout.player", vanilla: "%1$s died from dehydration while trying to escape %2$s", next: "%1$s was too thirsty while trying to escape %2$s" },
  { key: "death.attack.even_more_magic", vanilla: "%1$s was killed by even more magic", next: "%1$s was hit by even more trickery" },
  { key: "death.attack.explosion", vanilla: "%1$s blew up", next: "%1$s couldn't stand the shock" },
  { key: "death.attack.explosion.player", vanilla: "%1$s was blown up by %2$s", next: "%1$s couldn't stand the shock from %2$s" },
  { key: "death.attack.explosion.player.item", vanilla: "%1$s was blown up by %2$s using %3$s", next: "%1$s couldn't stand the shock from %2$s using %3$s" },
  { key: "death.attack.fall", vanilla: "%1$s hit the ground too hard", next: "%1$s hit the ground too hard" },
  { key: "death.attack.fall.player", vanilla: "%1$s hit the ground too hard while trying to escape %2$s", next: "%1$s hit the ground too hard while trying to escape %2$s" },
  { key: "death.attack.fallingBlock", vanilla: "%1$s was squashed by a falling block", next: "%1$s was squashed by a falling block" },
  { key: "death.attack.fallingBlock.player", vanilla: "%1$s was squashed by a falling block while fighting %2$s", next: "%1$s was squashed by a falling block while fighting %2$s" },
  { key: "death.attack.fallingStalactite", vanilla: "%1$s was skewered by a falling stalactite", next: "%1$s was poked by a falling stalactite" },
  { key: "death.attack.fallingStalactite.player", vanilla: "%1$s was skewered by a falling stalactite while fighting %2$s", next: "%1$s was poked by a falling stalactite while fighting %2$s" },
  { key: "death.attack.fireball", vanilla: "%1$s was fireballed by %2$s", next: "%1$s was fireballed by %2$s" },
  { key: "death.attack.fireball.item", vanilla: "%1$s was fireballed by %2$s using %3$s", next: "%1$s was fireballed by %2$s using %3$s" },
  { key: "death.attack.fireworks", vanilla: "%1$s went off with a bang", next: "%1$s went off with a bang" },
  { key: "death.attack.fireworks.item", vanilla: "%1$s went off with a bang due to a firework fired from %3$s by %2$s", next: "%1$s went off with a bang due to a firework fired from %3$s by %2$s" },
  { key: "death.attack.fireworks.player", vanilla: "%1$s went off with a bang while fighting %2$s", next: "%1$s went off with a bang while fighting %2$s" },
  { key: "death.attack.flyIntoWall", vanilla: "%1$s experienced kinetic energy", next: "%1$s experienced kinetic energy" },
  { key: "death.attack.flyIntoWall.player", vanilla: "%1$s experienced kinetic energy while trying to escape %2$s", next: "%1$s experienced kinetic energy while trying to escape %2$s" },
  { key: "death.attack.freeze", vanilla: "%1$s froze to death", next: "%1$s froze" },
  { key: "death.attack.freeze.player", vanilla: "%1$s was frozen to death by %2$s", next: "%1$s was frozen by %2$s" },
  { key: "death.attack.generic", vanilla: "%1$s died", next: "%1$s was hurt" },
  { key: "death.attack.generic.player", vanilla: "%1$s died because of %2$s", next: "%1$s was hit by %2$s" },
  { key: "death.attack.genericKill", vanilla: "%1$s was killed", next: "%1$s was hurt" },
  { key: "death.attack.genericKill.player", vanilla: "%1$s was killed while fighting %2$s", next: "%1$s was hurt while fighting %2$s" },
  { key: "death.attack.hotFloor", vanilla: "%1$s discovered the floor was lava", next: "%1$s discovered the floor was lava" },
  { key: "death.attack.hotFloor.player", vanilla: "%1$s walked into the danger zone due to %2$s", next: "%1$s walked into the danger zone due to %2$s" },
  { key: "death.attack.indirectMagic", vanilla: "%1$s was killed by %2$s using magic", next: "%1$s was hit by %2$s trickery" },
  { key: "death.attack.indirectMagic.item", vanilla: "%1$s was killed by %2$s using %3$s", next: "%1$s was hit by %2$s using %3$s" },
  { key: "death.attack.inFire", vanilla: "%1$s went up in flames", next: "%1$s went up in flames" },
  { key: "death.attack.inFire.player", vanilla: "%1$s walked into fire while fighting %2$s", next: "%1$s walked into fire while fighting %2$s" },
  { key: "death.attack.inWall", vanilla: "%1$s suffocated in a wall", next: "%1$s trapped in a wall" },
  { key: "death.attack.inWall.player", vanilla: "%1$s suffocated in a wall while fighting %2$s", next: "%1$s trapped in a wall while fighting %2$s" },
  { key: "death.attack.lava", vanilla: "%1$s tried to swim in lava", next: "%1$s tried to swim in lava" },
  { key: "death.attack.lava.player", vanilla: "%1$s tried to swim in lava to escape %2$s", next: "%1$s tried to swim in lava to escape %2$s" },
  { key: "death.attack.lightningBolt", vanilla: "%1$s was struck by lightning", next: "%1$s was struck by lightning" },
  { key: "death.attack.lightningBolt.player", vanilla: "%1$s was struck by lightning while fighting %2$s", next: "%1$s was struck by lightning while fighting %2$s" },
  { key: "death.attack.mace_smash", vanilla: "%1$s was smashed by %2$s", next: "%1$s was smashed by %2$s" },
  { key: "death.attack.mace_smash.item", vanilla: "%1$s was smashed by %2$s with %3$s", next: "%1$s was smashed by %2$s with %3$s" },
  { key: "death.attack.magic", vanilla: "%1$s was killed by magic", next: "%1$s was hit by trickery" },
  { key: "death.attack.magic.player", vanilla: "%1$s was killed by magic while trying to escape %2$s", next: "%1$s was hit by trickery while trying to escape %2$s" },
  { key: "death.attack.mob", vanilla: "%1$s was slain by %2$s", next: "%1$s was hit by %2$s" },
  { key: "death.attack.mob.item", vanilla: "%1$s was slain by %2$s using %3$s", next: "%1$s was hit by %2$s using %3$s" },
  { key: "death.attack.onFire", vanilla: "%1$s burned to death", next: "%1$s burned" },
  { key: "death.attack.onFire.item", vanilla: "%1$s was burned to a crisp while fighting %2$s wielding %3$s", next: "%1$s was burned while fighting %2$s wielding %3$s" },
  { key: "death.attack.onFire.player", vanilla: "%1$s was burned to a crisp while fighting %2$s", next: "%1$s was burned while fighting %2$s" },
  { key: "death.attack.outOfWorld", vanilla: "%1$s fell out of the world", next: "%1$s fell out of the world" },
  { key: "death.attack.outOfWorld.player", vanilla: "%1$s didn't want to live in the same world as %2$s", next: "%1$s fell out of the world while fighting %2$s" },
  { key: "death.attack.outsideBorder", vanilla: "%1$s left the confines of this world", next: "%1$s left the confines of this world" },
  { key: "death.attack.outsideBorder.player", vanilla: "%1$s left the confines of this world while fighting %2$s", next: "%1$s left the confines of this world while fighting %2$s" },
  { key: "death.attack.player", vanilla: "%1$s was slain by %2$s", next: "%1$s was hit by %2$s" },
  { key: "death.attack.player.item", vanilla: "%1$s was slain by %2$s using %3$s", next: "%1$s was hit by %2$s using %3$s" },
  { key: "death.attack.sonic_boom", vanilla: "%1$s was obliterated by a sonically-charged shriek", next: "%1$s was hit by a sonically-charged boom" },
  { key: "death.attack.sonic_boom.item", vanilla: "%1$s was obliterated by a sonically-charged shriek while trying to escape %2$s wielding %3$s", next: "%1$s was hit by a sonically-charged boom while trying to escape %2$s wielding %3$s" },
  { key: "death.attack.sonic_boom.player", vanilla: "%1$s was obliterated by a sonically-charged shriek while trying to escape %2$s", next: "%1$s was hit by a sonically-charged boom while trying to escape %2$s" },
  { key: "death.attack.spear", vanilla: "%1$s was speared by %2$s", next: "%1$s was poked by %2$s" },
  { key: "death.attack.spear.item", vanilla: "%1$s was speared by %2$s using %3$s", next: "%1$s was poked by %2$s using %3$s" },
  { key: "death.attack.stalagmite", vanilla: "%1$s was impaled on a stalagmite", next: "%1$s was poked by a stalagmite" },
  { key: "death.attack.stalagmite.player", vanilla: "%1$s was impaled on a stalagmite while fighting %2$s", next: "%1$s was poked by a stalagmite while fighting %2$s" },
  { key: "death.attack.starve", vanilla: "%1$s starved to death", next: "%1$s was too hungry" },
  { key: "death.attack.starve.player", vanilla: "%1$s starved to death while fighting %2$s", next: "%1$s was too hungry while fighting %2$s" },
  { key: "death.attack.sting", vanilla: "%1$s was stung to death", next: "%1$s was stung" },
  { key: "death.attack.sting.item", vanilla: "%1$s was stung to death by %2$s using %3$s", next: "%1$s was stung by %2$s using %3$s" },
  { key: "death.attack.sting.player", vanilla: "%1$s was stung to death by %2$s", next: "%1$s was stung by %2$s" },
  { key: "death.attack.sweetBerryBush", vanilla: "%1$s was poked to death by a sweet berry bush", next: "%1$s was poked by a sweet berry bush" },
  { key: "death.attack.sweetBerryBush.player", vanilla: "%1$s was poked to death by a sweet berry bush while trying to escape %2$s", next: "%1$s was poked by a sweet berry bush while trying to escape %2$s" },
  { key: "death.attack.thorns", vanilla: "%1$s was killed while trying to hurt %2$s", next: "%1$s was hurt while trying to hurt %2$s" },
  { key: "death.attack.thorns.item", vanilla: "%1$s was killed by %3$s while trying to hurt %2$s", next: "%1$s was hit by %3$s while trying to hurt %2$s" },
  { key: "death.attack.thrown", vanilla: "%1$s was pummeled by %2$s", next: "%1$s was pummeled by %2$s" },
  { key: "death.attack.thrown.item", vanilla: "%1$s was pummeled by %2$s using %3$s", next: "%1$s was pummeled by %2$s using %3$s" },
  { key: "death.attack.trident", vanilla: "%1$s was impaled by %2$s", next: "%1$s was poked by %2$s" },
  { key: "death.attack.trident.item", vanilla: "%1$s was impaled by %2$s with %3$s", next: "%1$s was poked by %2$s with %3$s" },
  { key: "death.attack.wither", vanilla: "%1$s withered away", next: "%1$s withered away" },
  { key: "death.attack.wither.player", vanilla: "%1$s withered away while fighting %2$s", next: "%1$s withered away while fighting %2$s" },
  { key: "death.attack.witherSkull", vanilla: "%1$s was shot by a skull from %2$s", next: "%1$s was shot by a skull from %2$s" },
  { key: "death.attack.witherSkull.item", vanilla: "%1$s was shot by a skull from %2$s using %3$s", next: "%1$s was shot by a skull from %2$s using %3$s" },
  { key: "death.fell.accident.generic", vanilla: "%1$s fell from a high place", next: "%1$s fell from a high place" },
  { key: "death.fell.accident.ladder", vanilla: "%1$s fell off a ladder", next: "%1$s fell off a ladder" },
  { key: "death.fell.accident.other_climbable", vanilla: "%1$s fell while climbing", next: "%1$s fell while climbing" },
  { key: "death.fell.accident.scaffolding", vanilla: "%1$s fell off scaffolding", next: "%1$s fell off scaffolding" },
  { key: "death.fell.accident.twisting_vines", vanilla: "%1$s fell off some twisting vines", next: "%1$s fell off some twisting vines" },
  { key: "death.fell.accident.vines", vanilla: "%1$s fell off some vines", next: "%1$s fell off some vines" },
  { key: "death.fell.accident.weeping_vines", vanilla: "%1$s fell off some weeping vines", next: "%1$s fell off some weeping vines" },
  { key: "death.fell.assist", vanilla: "%1$s was doomed to fall by %2$s", next: "%1$s was doomed to fall by %2$s" },
  { key: "death.fell.assist.item", vanilla: "%1$s was doomed to fall by %2$s using %3$s", next: "%1$s was doomed to fall by %2$s using %3$s" },
  { key: "death.fell.finish", vanilla: "%1$s fell too far and was finished by %2$s", next: "%1$s fell too far and was hit by %2$s" },
  { key: "death.fell.finish.item", vanilla: "%1$s fell too far and was finished by %2$s using %3$s", next: "%1$s fell too far and was hit by %2$s using %3$s" },
  { key: "death.fell.killer", vanilla: "%1$s was doomed to fall", next: "%1$s was doomed to fall" },
];

export function isDeathChanged(row: DeathMessage): boolean {
  return row.next !== row.vanilla;
}

export function showDeath(template: string): string {
  return template.replace(/^%1\$s /, "").replaceAll("%2$s", "...").replaceAll("%3$s", "...");
}

export type DeathPart = LinePart;

export function deathParts(row: DeathMessage): DeathPart[] {
  return lineParts(showDeath(row.vanilla), showDeath(row.next));
}

const causeNames: Record<string, string> = {
  anvil: "Anvil",
  arrow: "Arrow",
  badRespawnPoint: "Bad respawn point",
  cactus: "Cactus",
  cramming: "Cramming",
  dragonBreath: "Dragon breath",
  drown: "Drowning",
  dryout: "Dehydration",
  even_more_magic: "Even more magic",
  explosion: "Explosion",
  fall: "Hit the ground",
  fallingBlock: "Falling block",
  fallingStalactite: "Falling stalactite",
  fireball: "Fireball",
  fireworks: "Fireworks",
  flyIntoWall: "Flying into a wall",
  freeze: "Freezing",
  generic: "Generic",
  genericKill: "Generic kill",
  hotFloor: "Hot floor",
  indirectMagic: "Indirect magic",
  inFire: "Fire",
  inWall: "Suffocation",
  lava: "Lava",
  lightningBolt: "Lightning",
  mace_smash: "Mace smash",
  magic: "Magic",
  mob: "Mob",
  onFire: "Burning",
  outOfWorld: "Out of the world",
  outsideBorder: "World border",
  player: "Player",
  sonic_boom: "Sonic boom",
  spear: "Spear",
  stalagmite: "Stalagmite",
  starve: "Starving",
  sting: "Sting",
  sweetBerryBush: "Sweet berry bush",
  thorns: "Thorns",
  thrown: "Thrown item",
  trident: "Trident",
  wither: "Wither",
  witherSkull: "Wither skull",
  "accident.generic": "High place",
  "accident.ladder": "Ladder",
  "accident.other_climbable": "Climbing",
  "accident.scaffolding": "Scaffolding",
  "accident.twisting_vines": "Twisting vines",
  "accident.vines": "Vines",
  "accident.weeping_vines": "Weeping vines",
  assist: "Fall, assisted",
  finish: "Fall, finished",
  killer: "Doomed to fall",
};

export function deathLabel(key: string): string {
  if (key.startsWith("death.fell.")) {
    const rest = key.slice("death.fell.".length);
    const withItem = rest.endsWith(".item");
    const base = withItem ? rest.slice(0, -".item".length) : rest;
    const name = causeNames[base] ?? base;
    return withItem ? `${name}, with item` : name;
  }
  const rest = key.slice("death.attack.".length);
  const [cause, ...variants] = rest.split(".");
  const name = causeNames[cause] ?? cause;
  const bits = [name];
  if (variants.includes("player")) bits.push("player nearby");
  if (variants.includes("item")) bits.push("with item");
  return bits.join(", ");
}

export function deathMessagesFor(filter: string): DeathMessage[] {
  if (filter === "changed") return deathMessages.filter(isDeathChanged);
  if (filter === "open") return deathMessages.filter((row) => !isDeathChanged(row));
  return deathMessages;
}
