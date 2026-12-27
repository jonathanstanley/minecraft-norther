kill @e[type=minecraft:creeper,limit=1,sort=random]
execute store result score #creepers norther if entity @e[type=minecraft:creeper]
execute if score #creepers norther matches 5.. run function norther:cull_creeper
