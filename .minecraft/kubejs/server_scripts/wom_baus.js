// kubejs/server_scripts/wom_baus.js
// Aumenta um pouco a chance de itens do Weapons of Miracles em baus de
// estruturas VANILLA (ids de loot table vanilla). NAO TESTADO EM JOGO.
// O WoM ja coloca itens proprios em baus por codigo; isto e um reforco
// por cima, entao mexa so nos numeros abaixo para ajustar.
//
// Tabela: [item, chance por bau, [loot tables]]

const DUNGEONS = [
    'minecraft:chests/simple_dungeon', 'minecraft:chests/abandoned_mineshaft',
    'minecraft:chests/desert_pyramid', 'minecraft:chests/jungle_temple',
    'minecraft:chests/pillager_outpost', 'minecraft:chests/shipwreck_treasure',
    'minecraft:chests/underwater_ruin_big', 'minecraft:chests/buried_treasure'
]
const DEEP = [
    'minecraft:chests/stronghold_corridor', 'minecraft:chests/stronghold_crossing',
    'minecraft:chests/stronghold_library', 'minecraft:chests/woodland_mansion',
    'minecraft:chests/bastion_other', 'minecraft:chests/nether_bridge'
]
const ELITE = [
    'minecraft:chests/ancient_city', 'minecraft:chests/bastion_treasure',
    'minecraft:chests/end_city_treasure'
]

const WOM_BAUS = [
    // basicos (ja tem receita)
    ['wom:iron_staff', 0.04, DUNGEONS], ['wom:iron_greataxe', 0.04, DUNGEONS],
    ['wom:golden_staff', 0.04, DUNGEONS], ['wom:golden_greataxe', 0.04, DUNGEONS],
    ['wom:diamond_staff', 0.03, DEEP], ['wom:diamond_greataxe', 0.03, DEEP],
    // medios
    ['wom:hollow_longsword', 0.02, DEEP], ['wom:moonless', 0.02, DEEP],
    ['wom:nova', 0.02, DEEP], ['wom:herrscher', 0.02, DEEP],
    ['wom:agony', 0.02, DEEP], ['wom:orbit', 0.02, DEEP],
    // fortes
    ['wom:ender_blaster', 0.015, ELITE], ['wom:ruine', 0.015, ELITE],
    ['wom:evil_tachi', 0.01, ELITE],
    // lendarios (bem raros)
    ['wom:gesetz', 0.005, ELITE], ['wom:blackstar', 0.005, ELITE],
    ['wom:tormented_mind', 0.005, ELITE]
]

LootJS.modifiers(event => {
    WOM_BAUS.forEach(e => {
        event.addLootTableModifier(e[2])
            .randomChance(e[1])
            .addLoot(e[0])
    })
})
