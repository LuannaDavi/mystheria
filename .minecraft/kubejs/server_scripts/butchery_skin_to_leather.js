// ============================================================
// butchery_skin_to_leather.js
// Peles do Butchery + uma faca de esfolar do Butchery (na mesa de trabalho) = 1 couro.
// A faca NAO e consumida e NAO gasta durabilidade (keepIngredient).
// Ids conferidos dentro do butchery-5.1-forge-1.20.1.jar (lang, modelos e data/butchery/tags/items/skins.json).
// keepIngredient({item: id}) e ServerEvents.tags: conforme a documentacao do KubeJS 1.20.1; TESTAR no jogo.
// v2: o filtro por tag mantinha tudo (pele nao era consumida, couro infinito); agora e por id de faca.
// ============================================================

var MYSTH_BUTCHERY_SKINS = [
    'all_black_cat_fur', 'bat_skin', 'black_cat_fur', 'black_horse_skin', 'brown_horse_skin',
    'brown_llama_skin', 'brown_mooshroom_skin', 'calico_cat_fur', 'camel_skin', 'chestnut_horse_skin',
    'cow_skin', 'creamy_horse_skin', 'creamy_llama_skin', 'creeper_skin', 'dark_brown_horse_skin',
    'dolphin_skin', 'donkey_skin', 'fox_skin', 'goat_skin', 'gray_horse_skin', 'gray_llama_skin',
    'hoglin_skin', 'jellie_cat_fur', 'mule_skin', 'ocelot_skin', 'panda_skin', 'persian_cat_fur',
    'pig_skin', 'polar_bear_skin', 'ragdoll_cat_fur', 'red_cat_fur', 'red_mooshroom_skin',
    'sheep_skin', 'shorthair_cat_fur', 'siamese_cat_fur', 'sniffer_fur', 'snow_fox_skin',
    'tabby_cat_fur', 'white_cat_fur', 'white_horse_skin', 'white_llama_skin', 'wolf_pelt', 'zoglin_skin'
].map(function (n) { return 'butchery:' + n; });

// Bichos grandes: 2 couros. Os demais: 1 couro. Para mudar, mova o nome de uma lista para a outra.
var MYSTH_LARGE_SKINS = [
    'cow_skin', 'red_mooshroom_skin', 'brown_mooshroom_skin',
    'black_horse_skin', 'brown_horse_skin', 'chestnut_horse_skin', 'creamy_horse_skin',
    'dark_brown_horse_skin', 'gray_horse_skin', 'white_horse_skin',
    'donkey_skin', 'mule_skin', 'camel_skin',
    'brown_llama_skin', 'creamy_llama_skin', 'gray_llama_skin', 'white_llama_skin',
    'polar_bear_skin', 'panda_skin', 'hoglin_skin', 'zoglin_skin', 'sniffer_fur'
].map(function (n) { return 'butchery:' + n; });

var MYSTH_SMALL_SKINS = MYSTH_BUTCHERY_SKINS.filter(function (id) { return MYSTH_LARGE_SKINS.indexOf(id) < 0; });

var MYSTH_SKINNING_KNIVES = ['bone', 'copper', 'iron', 'gold', 'diamond', 'netherite']
    .map(function (m) { return 'butchery:' + m + '_skinning_knife'; });

ServerEvents.tags('item', event => {
    event.add('mysth:butchery_skins_large', MYSTH_LARGE_SKINS);
    event.add('mysth:butchery_skins_small', MYSTH_SMALL_SKINS);
});

ServerEvents.recipes(event => {
    // Uma receita por faca e por tamanho: o filtro de "manter" e o ID exato da faca (so ela e mantida; a pele e consumida).
    MYSTH_SKINNING_KNIVES.forEach(function (knife) {
        var metal = knife.replace('butchery:', '').replace('_skinning_knife', '');
        event.shapeless('minecraft:leather', ['#mysth:butchery_skins_small', knife])
            .keepIngredient({ item: knife })
            .id('kubejs:butchery_skin_to_leather_' + metal);
        event.shapeless(Item.of('minecraft:leather', 2), ['#mysth:butchery_skins_large', knife])
            .keepIngredient({ item: knife })
            .id('kubejs:butchery_large_skin_to_leather_' + metal);
    });
});
