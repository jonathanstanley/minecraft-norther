kill @e[type=minecraft:slime,limit=1,sort=random]
execute store result score #slimes norther if entity @e[type=minecraft:slime]
execute if score #slimes norther matches 4.. run function norther:cull_slime
