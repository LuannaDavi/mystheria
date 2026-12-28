// kubejs/server_scripts/wom_receitas.js
// Receitas para as armas do Weapons of Miracles que NAO tinham receita.
// Ordenadas por poder (impact / armor_negation / max_strikes lidos de
// data/wom/capabilities/weapons/*.json do jar). NAO TESTADO EM JOGO.
//
// Ja tinham receita no proprio mod (nao mexidas): greataxes e staffs de
// todos os tiers, antitheus, solar, napoleon, jabberwocky, satsujin e
// os acessorios.
//
// Tier 3: ingots arcane/mithril/pyrium + runas do Iron's Spellbooks
// Tier 4: base Epic Fight de netherite / mithril + demon_seal
// Tier 5: nether_star + netherite + materiais de chefe (WoM e Iron's)

ServerEvents.recipes(event => {
    const TEMPLATE = 'minecraft:netherite_upgrade_smithing_template'

    function shaped(id, pattern, keys) {
        event.shaped(Item.of('wom:' + id), pattern, keys).id('mysth:wom/' + id)
    }

    // ---------------- TIER 3 (medio) ----------------
    // Materiais do Iron's Spellbooks (arcane/mithril/pyrium + runas) e Epic Fight.
    event.smithing(Item.of('wom:hollow_longsword'), TEMPLATE,
        'epicfight:diamond_longsword', 'irons_spellbooks:cinder_essence')
        .id('mysth:wom/hollow_longsword')

    shaped('moonless', [' RA', 'AMA', 'S  '],
        { R: 'irons_spellbooks:ender_rune', A: 'irons_spellbooks:arcane_ingot', M: 'irons_spellbooks:mithril_ingot', S: 'minecraft:stick' })

    shaped('nova', [' RA', 'AMA', 'S  '],
        { R: 'irons_spellbooks:holy_rune', A: 'irons_spellbooks:arcane_ingot', M: 'irons_spellbooks:mithril_ingot', S: 'minecraft:stick' })

    shaped('herrscher', [' RA', 'AMA', 'S  '],
        { R: 'irons_spellbooks:lightning_rune', A: 'irons_spellbooks:arcane_ingot', M: 'irons_spellbooks:mithril_ingot', S: 'minecraft:stick' })

    shaped('agony', ['RVR', 'MSM', ' S '],
        { R: 'irons_spellbooks:blood_rune', V: 'irons_spellbooks:blood_vial', M: 'irons_spellbooks:mithril_ingot', S: 'minecraft:stick' })

    shaped('orbit', ['RPR', 'PMP', ' S '],
        { R: 'irons_spellbooks:ender_rune', P: 'irons_spellbooks:pyrium_ingot', M: 'irons_spellbooks:mithril_ingot', S: 'minecraft:stick' })

    shaped('ender_blaster', ['PCP', 'RNR', ' S '],
        { P: 'irons_spellbooks:pyrium_ingot', C: 'irons_spellbooks:energized_core', R: 'irons_spellbooks:ender_rune', N: 'minecraft:netherite_ingot', S: 'minecraft:stick' })

    // ---------------- TIER 4 (forte) ----------------
    event.smithing(Item.of('wom:evil_tachi'), TEMPLATE,
        'epicfight:netherite_tachi', 'wom:demon_seal')
        .id('mysth:wom/evil_tachi')

    shaped('ruine', [' ME', 'NDM', 'S  '],
        { M: 'irons_spellbooks:mithril_ingot', E: 'irons_spellbooks:ender_upgrade_orb', N: 'minecraft:netherite_ingot', D: 'wom:demon_seal', S: 'minecraft:stick' })

    // ---------------- TIER 5 (lendario) ----------------
    shaped('gesetz', ['NIN', 'ASA', ' B '],
        { N: 'minecraft:netherite_ingot', I: 'irons_spellbooks:legendary_ink', A: 'wom:eternal_fire_arcane', S: 'minecraft:nether_star', B: 'minecraft:stick' })

    shaped('blackstar', ['NKN', 'PSP', ' B '],
        { N: 'minecraft:netherite_ingot', K: 'irons_spellbooks:dead_king_phylactery_shard', P: 'irons_spellbooks:pyrium_ingot', S: 'minecraft:nether_star', B: 'minecraft:stick' })

    shaped('tormented_mind', ['NDN', 'TSV', ' B '],
        { N: 'minecraft:netherite_ingot', D: 'wom:demon_seal', T: 'minecraft:totem_of_undying', S: 'minecraft:nether_star', V: 'irons_spellbooks:divine_soulshard', B: 'minecraft:stick' })

    // ---------------- ACESSORIOS QUE FALTAVAM ----------------
    shaped('demon_bracelet', ['NDN', 'R R'],
        { N: 'minecraft:netherite_ingot', D: 'wom:demon_seal', R: 'irons_spellbooks:blood_rune' })

    shaped('celerity_bracelet', ['PRP', 'M M'],
        { P: 'irons_spellbooks:pyrium_ingot', R: 'irons_spellbooks:lightning_rune', M: 'minecraft:phantom_membrane' })

    shaped('obsidian_bracelet', ['OPO', 'O O'],
        { O: 'minecraft:obsidian', P: 'irons_spellbooks:protection_rune' })

    shaped('cursed_mask', ['CKC', 'CVC'],
        { C: 'minecraft:crying_obsidian', K: 'minecraft:wither_skeleton_skull', V: 'irons_spellbooks:blood_vial' })

    event.smithing(Item.of('wom:unholy_cursed_mask'), TEMPLATE,
        'wom:cursed_mask', 'wom:demon_seal')
        .id('mysth:wom/unholy_cursed_mask')

    // ---------------- MATERIAIS-CHAVE (antes so por drop) ----------------
    // Ficam mais baratos que o nether_star usado nas armas que os consomem.
    shaped('demon_seal', ['CBC', 'BKB', 'CBC'],
        { C: 'minecraft:crying_obsidian', B: 'irons_spellbooks:blood_vial', K: 'minecraft:wither_skeleton_skull' })

    shaped('eternal_fire_arcane', ['BRB', 'CKC', 'BRB'],
        { B: 'minecraft:blaze_rod', R: 'irons_spellbooks:fire_rune', C: 'irons_spellbooks:cinder_essence', K: 'minecraft:book' })

    shaped('overly_large_cylinder', ['III', 'P P', 'III'],
        { I: 'minecraft:iron_block', P: 'irons_spellbooks:pyrium_ingot' })
})
