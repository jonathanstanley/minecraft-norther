execute store result score #creepers norther if entity @e[type=minecraft:creeper]
execute if score #creepers norther matches 5.. run function norther:cull_creeper
execute store result score #endermen norther if entity @e[type=minecraft:enderman]
execute if score #endermen norther matches 4.. run function norther:cull_enderman
execute store result score #witches norther if entity @e[type=minecraft:witch]
execute if score #witches norther matches 3.. run function norther:cull_witch
execute store result score #slimes norther if entity @e[type=minecraft:slime]
execute if score #slimes norther matches 4.. run function norther:cull_slime
