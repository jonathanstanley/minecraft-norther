kill @e[type=minecraft:witch,limit=1,sort=random]
execute store result score #witches norther if entity @e[type=minecraft:witch]
execute if score #witches norther matches 3.. run function norther:cull_witch
