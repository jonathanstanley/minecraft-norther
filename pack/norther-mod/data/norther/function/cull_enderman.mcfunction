kill @e[type=minecraft:enderman,limit=1,sort=random]
execute store result score #endermen norther if entity @e[type=minecraft:enderman]
execute if score #endermen norther matches 4.. run function norther:cull_enderman
