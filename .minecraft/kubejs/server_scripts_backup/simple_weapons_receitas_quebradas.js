// kubejs/server_scripts/simple_weapons_receitas_quebradas.js
// O Simple Weapons usa lingotes de mods que NAO estao neste pack:
//   simplecorinthium, oreganized, byg, deeperdarker, enlightened_end.
// Com o item inexistente, o ingrediente vira 'vazio' e a receita passa a
// funcionar so com o graveto/item base (armas de graca). Remove as 40 receitas.
// Remocao por id (RecipesEventJS.remove(RecipeFilter), confirmado no jar KubeJS 2001.6.5).

ServerEvents.recipes(event => {
    const quebradas = [
        // adamantite
        'simple_weapons:adamantite_crowbill_recipe',
        'simple_weapons:adamantite_dagger_recipe',
        'simple_weapons:adamantite_fist_recipe',
        'simple_weapons:adamantite_greatsword_recipe',
        'simple_weapons:adamantite_katana_recipe',
        'simple_weapons:adamantite_scimitar_recipe',
        'simple_weapons:adamantite_scythe_recipe',
        'simple_weapons:adamantite_spear_recipe',
        // corinthium
        'simple_weapons:corinthium_crowbill_recipe',
        'simple_weapons:corinthium_dagger_recipe',
        'simple_weapons:corinthium_fist_recipe',
        'simple_weapons:corinthium_greatsword_recipe',
        'simple_weapons:corinthium_katana_recipe',
        'simple_weapons:corinthium_scimitar_recipe',
        'simple_weapons:corinthium_scythe_recipe',
        'simple_weapons:corinthium_spear_recipe',
        // electrum
        'simple_weapons:electrum_crowbill_recipe',
        'simple_weapons:electrum_dagger_recipe',
        'simple_weapons:electrum_fist_recipe',
        'simple_weapons:electrum_greatsword_recipe',
        'simple_weapons:electrum_katana_recipe',
        'simple_weapons:electrum_scimitar_recipe',
        'simple_weapons:electrum_scythe_recipe',
        'simple_weapons:electrum_spear_recipe',
        // pendorite
        'simple_weapons:pendorite_crowbill_recipe',
        'simple_weapons:pendorite_dagger_recipe',
        'simple_weapons:pendorite_fist_recipe',
        'simple_weapons:pendorite_greatsword_recipe',
        'simple_weapons:pendorite_halberd_recipe',
        'simple_weapons:pendorite_katana_recipe',
        'simple_weapons:pendorite_scimitar_recipe',
        'simple_weapons:pendorite_scythe_recipe',
        // warden
        'simple_weapons:warden_crowbill_recipe',
        'simple_weapons:warden_dagger_recipe',
        'simple_weapons:warden_greatsword_recipe',
        'simple_weapons:warden_katana_recipe',
        'simple_weapons:warden_katar_recipe',
        'simple_weapons:warden_scimitar_recipe',
        'simple_weapons:warden_scythe_recipe',
        'simple_weapons:warden_spear_recipe'
    ]
    quebradas.forEach(id => event.remove({ id: id }))
})
