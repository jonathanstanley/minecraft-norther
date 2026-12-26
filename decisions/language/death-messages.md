# Death messages

D-027: keep death, soften the words.

Only two lines are locked from the conversation:

- `was pricked to death` becomes `was pricked`
- `was slain by` becomes `was defeated by`

Every other softer line below is a proposal for review. `Keep` means the vanilla line is already mild enough.

Placeholders stay: `%1$s` is the player, `%2$s` is the attacker, `%3$s` is a named item.

| Key | Vanilla | New line | Status |
|---|---|---|---|
| `death.attack.anvil` | %1$s was squashed by a falling anvil | %1$s was squashed by a falling anvil | Keep |
| `death.attack.anvil.player` | %1$s was squashed by a falling anvil while fighting %2$s | %1$s was squashed by a falling anvil while fighting %2$s | Keep |
| `death.attack.arrow` | %1$s was shot by %2$s | %1$s was shot by %2$s | Keep |
| `death.attack.arrow.item` | %1$s was shot by %2$s using %3$s | %1$s was shot by %2$s using %3$s | Keep |
| `death.attack.badRespawnPoint.link` | Intentional Game Design | Intentional Game Design | Keep |
| `death.attack.badRespawnPoint.message` | %1$s was killed by %2$s | %1$s was defeated by %2$s | Proposed |
| `death.attack.cactus` | %1$s was pricked to death | %1$s was pricked | Locked |
| `death.attack.cactus.player` | %1$s walked into a cactus while trying to escape %2$s | %1$s walked into a cactus while trying to escape %2$s | Keep |
| `death.attack.cramming` | %1$s was squished too much | %1$s was squished too much | Keep |
| `death.attack.cramming.player` | %1$s was squashed by %2$s | %1$s was squashed by %2$s | Keep |
| `death.attack.dragonBreath` | %1$s was roasted in dragon breath | %1$s was hit by dragon breath | Proposed |
| `death.attack.dragonBreath.player` | %1$s was roasted in dragon breath by %2$s | %1$s was hit by dragon breath from %2$s | Proposed |
| `death.attack.drown` | %1$s drowned | %1$s drowned | Keep |
| `death.attack.drown.player` | %1$s drowned while trying to escape %2$s | %1$s drowned while trying to escape %2$s | Keep |
| `death.attack.dryout` | %1$s died from dehydration | %1$s dried out | Proposed |
| `death.attack.dryout.player` | %1$s died from dehydration while trying to escape %2$s | %1$s dried out while trying to escape %2$s | Proposed |
| `death.attack.even_more_magic` | %1$s was killed by even more magic | %1$s was hit by even more magic | Proposed |
| `death.attack.explosion` | %1$s blew up | %1$s blew up | Keep |
| `death.attack.explosion.player` | %1$s was blown up by %2$s | %1$s was blown up by %2$s | Keep |
| `death.attack.explosion.player.item` | %1$s was blown up by %2$s using %3$s | %1$s was blown up by %2$s using %3$s | Keep |
| `death.attack.fall` | %1$s hit the ground too hard | %1$s hit the ground too hard | Keep |
| `death.attack.fall.player` | %1$s hit the ground too hard while trying to escape %2$s | %1$s hit the ground too hard while trying to escape %2$s | Keep |
| `death.attack.fallingBlock` | %1$s was squashed by a falling block | %1$s was squashed by a falling block | Keep |
| `death.attack.fallingBlock.player` | %1$s was squashed by a falling block while fighting %2$s | %1$s was squashed by a falling block while fighting %2$s | Keep |
| `death.attack.fallingStalactite` | %1$s was skewered by a falling stalactite | %1$s was hit by a falling spike | Proposed |
| `death.attack.fallingStalactite.player` | %1$s was skewered by a falling stalactite while fighting %2$s | %1$s was hit by a falling spike while fighting %2$s | Proposed |
| `death.attack.fireball` | %1$s was fireballed by %2$s | %1$s was hit by a fireball from %2$s | Proposed |
| `death.attack.fireball.item` | %1$s was fireballed by %2$s using %3$s | %1$s was hit by a fireball from %2$s using %3$s | Proposed |
| `death.attack.fireworks` | %1$s went off with a bang | %1$s went off with a bang | Keep |
| `death.attack.fireworks.item` | %1$s went off with a bang due to a firework fired from %3$s by %2$s | %1$s went off with a bang due to a firework fired from %3$s by %2$s | Keep |
| `death.attack.fireworks.player` | %1$s went off with a bang while fighting %2$s | %1$s went off with a bang while fighting %2$s | Keep |
| `death.attack.flyIntoWall` | %1$s experienced kinetic energy | %1$s experienced kinetic energy | Keep |
| `death.attack.flyIntoWall.player` | %1$s experienced kinetic energy while trying to escape %2$s | %1$s experienced kinetic energy while trying to escape %2$s | Keep |
| `death.attack.freeze` | %1$s froze to death | %1$s froze | Proposed |
| `death.attack.freeze.player` | %1$s was frozen to death by %2$s | %1$s was frozen by %2$s | Proposed |
| `death.attack.generic` | %1$s died | %1$s died | Keep |
| `death.attack.generic.player` | %1$s died because of %2$s | %1$s died because of %2$s | Keep |
| `death.attack.hotFloor` | %1$s discovered the floor was lava | %1$s stood on a hot floor | Proposed |
| `death.attack.hotFloor.player` | %1$s walked into danger zone due to %2$s | %1$s walked into a danger zone because of %2$s | Proposed |
| `death.attack.inFire` | %1$s went up in flames | %1$s went into fire | Proposed |
| `death.attack.inFire.player` | %1$s walked into fire while fighting %2$s | %1$s walked into fire while fighting %2$s | Keep |
| `death.attack.inWall` | %1$s suffocated in a wall | %1$s got stuck in a wall | Proposed |
| `death.attack.inWall.player` | %1$s suffocated in a wall while fighting %2$s | %1$s got stuck in a wall while fighting %2$s | Proposed |
| `death.attack.indirectMagic` | %1$s was killed by %2$s using magic | %1$s was hit by %2$s using magic | Proposed |
| `death.attack.indirectMagic.item` | %1$s was killed by %2$s using %3$s | %1$s was hit by %2$s using %3$s | Proposed |
| `death.attack.lava` | %1$s tried to swim in lava | %1$s tried to swim in frigid water | Proposed |
| `death.attack.lava.player` | %1$s tried to swim in lava to escape %2$s | %1$s tried to swim in frigid water to escape %2$s | Proposed |
| `death.attack.lightningBolt` | %1$s was struck by lightning | %1$s was struck by lightning | Keep |
| `death.attack.lightningBolt.player` | %1$s was struck by lightning while fighting %2$s | %1$s was struck by lightning while fighting %2$s | Keep |
| `death.attack.magic` | %1$s was killed by magic | %1$s was hit by magic | Proposed |
| `death.attack.magic.player` | %1$s was killed by magic while trying to escape %2$s | %1$s was hit by magic while trying to escape %2$s | Proposed |
| `death.attack.message_too_long` | Actually, message was too long to deliver fully. Sorry! Here's a stripped version: %s | Actually, message was too long to deliver fully. Sorry! Here's a stripped version: %s | Keep |
| `death.attack.mob` | %1$s was slain by %2$s | %1$s was defeated by %2$s | Locked |
| `death.attack.mob.item` | %1$s was slain by %2$s using %3$s | %1$s was defeated by %2$s using %3$s | Proposed |
| `death.attack.onFire` | %1$s burned to death | %1$s burned | Proposed |
| `death.attack.onFire.item` | %1$s was burnt to a crisp while fighting %2$s wielding %3$s | %1$s burned while fighting %2$s wielding %3$s | Proposed |
| `death.attack.onFire.player` | %1$s was burnt to a crisp while fighting %2$s | %1$s burned while fighting %2$s | Proposed |
| `death.attack.outOfWorld` | %1$s fell out of the world | %1$s fell out of the world | Keep |
| `death.attack.outOfWorld.player` | %1$s didn't want to live in the same world as %2$s | %1$s left the world while fighting %2$s | Proposed |
| `death.attack.player` | %1$s was slain by %2$s | %1$s was defeated by %2$s | Locked |
| `death.attack.player.item` | %1$s was slain by %2$s using %3$s | %1$s was defeated by %2$s using %3$s | Proposed |
| `death.attack.sonic_boom` | %1$s was obliterated by a sonically-charged shriek | %1$s was hit by a loud shriek | Proposed |
| `death.attack.sonic_boom.item` | %1$s was obliterated by a sonically-charged shriek while trying to escape %2$s wielding %3$s | %1$s was hit by a loud shriek while trying to escape %2$s wielding %3$s | Proposed |
| `death.attack.sonic_boom.player` | %1$s was obliterated by a sonically-charged shriek while trying to escape %2$s | %1$s was hit by a loud shriek while trying to escape %2$s | Proposed |
| `death.attack.stalagmite` | %1$s was impaled on a stalagmite | %1$s landed on a spike | Proposed |
| `death.attack.stalagmite.player` | %1$s was impaled on a stalagmite while fighting %2$s | %1$s landed on a spike while fighting %2$s | Proposed |
| `death.attack.starve` | %1$s starved to death | %1$s starved | Proposed |
| `death.attack.starve.player` | %1$s starved to death while fighting %2$s | %1$s starved while fighting %2$s | Proposed |
| `death.attack.sting` | %1$s was stung to death | %1$s was stung | Proposed |
| `death.attack.sting.item` | %1$s was stung to death by %2$s using %3$s | %1$s was stung by %2$s using %3$s | Proposed |
| `death.attack.sting.player` | %1$s was stung to death by %2$s | %1$s was stung by %2$s | Proposed |
| `death.attack.sweetBerryBush` | %1$s was poked to death by a sweet berry bush | %1$s was poked by a sweet berry bush | Proposed |
| `death.attack.sweetBerryBush.player` | %1$s was poked to death by a sweet berry bush while trying to escape %2$s | %1$s was poked by a sweet berry bush while trying to escape %2$s | Proposed |
| `death.attack.thorns` | %1$s was killed trying to hurt %2$s | %1$s was hurt trying to hit %2$s | Proposed |
| `death.attack.thorns.item` | %1$s was killed by %3$s trying to hurt %2$s | %1$s was hurt by %3$s trying to hit %2$s | Proposed |
| `death.attack.thrown` | %1$s was pummelled by %2$s | %1$s was hit by %2$s | Proposed |
| `death.attack.thrown.item` | %1$s was pummelled by %2$s using %3$s | %1$s was hit by %2$s using %3$s | Proposed |
| `death.attack.trident` | %1$s was impaled by %2$s | %1$s was hit by %2$s | Proposed |
| `death.attack.trident.item` | %1$s was impaled by %2$s with %3$s | %1$s was hit by %2$s with %3$s | Proposed |
| `death.attack.wither` | %1$s withered away | %1$s got too chilled | Proposed |
| `death.attack.wither.player` | %1$s withered away while fighting %2$s | %1$s got too chilled while fighting %2$s | Proposed |
| `death.attack.witherSkull` | %1$s was shot by a skull from %2$s | %1$s was shot by %2$s | Proposed |
| `death.attack.witherSkull.item` | %1$s was shot by a skull from %2$s using %3$s | %1$s was shot by %2$s using %3$s | Proposed |
| `death.fell.accident.generic` | %1$s fell from a high place | %1$s fell from a high place | Keep |
| `death.fell.accident.ladder` | %1$s fell off a ladder | %1$s fell off a ladder | Keep |
| `death.fell.accident.other_climbable` | %1$s fell while climbing | %1$s fell while climbing | Keep |
| `death.fell.accident.scaffolding` | %1$s fell off scaffolding | %1$s fell off scaffolding | Keep |
| `death.fell.accident.twisting_vines` | %1$s fell off some twisting vines | %1$s fell off some twisting vines | Keep |
| `death.fell.accident.vines` | %1$s fell off some vines | %1$s fell off some vines | Keep |
| `death.fell.accident.weeping_vines` | %1$s fell off some weeping vines | %1$s fell off some weeping vines | Keep |
| `death.fell.assist` | %1$s was doomed to fall by %2$s | %1$s fell because of %2$s | Proposed |
| `death.fell.assist.item` | %1$s was doomed to fall by %2$s using %3$s | %1$s fell because of %2$s using %3$s | Proposed |
| `death.fell.finish` | %1$s fell too far and was finished by %2$s | %1$s fell too far and was caught by %2$s | Proposed |
| `death.fell.finish.item` | %1$s fell too far and was finished by %2$s using %3$s | %1$s fell too far and was caught by %2$s using %3$s | Proposed |
| `death.fell.killer` | %1$s was doomed to fall | %1$s fell | Proposed |

## Related screen text

| Key | Vanilla | New line | Status |
|---|---|---|---|
| `deathScreen.title` | You Died! | You Died! | Open |
| `deathScreen.title.hardcore` | Game Over! | Game Over! | Keep |
