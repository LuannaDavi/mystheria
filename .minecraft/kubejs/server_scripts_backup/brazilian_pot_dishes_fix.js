// ============================================================
// brazilian_pot_dishes_fix.js  --  v1  (kubejs/server_scripts/)
// PROBLEMA: com o Hands on Delight, 5 pratos da Brazilian Delight nao podem ser feitos
// na panela: canjica, feijoada, moqueca de peixe, sopa verde e strogonoff.
// CAUSA (lida nos jars): nessas 5 receitas o 'container' e o proprio item
// 'farmersdelight:cooking_pot' (o prato sai como bloco "panela com comida").
// No Hands on Delight a panela JA E a estacao, e o slot de recipiente so aceita
// tigela ou garrafa de vidro (CookingPotStation.isDish), entao a receita nunca fecha.
// As outras 21 receitas da Brazilian Delight usam tigela/garrafa/nada e funcionam.
// O QUE FAZ: remove as 5 receitas originais e recria cada uma IDENTICA (mesmos
// ingredientes, tempo, XP e resultado), mas SEM recipiente. O Hands on Delight
// tem teste proprio para receita sem recipiente ("o prato sai inteiro"), e e
// exatamente o que um prato-bloco precisa.
// NAO TESTADO NO JOGO. Esperado no logs/kubejs/server.log:
//   [brazilian_pot_fix] 5 receitas recriadas sem recipiente
// e nenhuma linha de erro de receita com id 'kubejs:brazilian_pot_fix/...'.
// ============================================================

ServerEvents.recipes(event => {
    const PRATOS = [
        { nome: 'canjica_pot', antigo: 'braziliandelight:farmersdelight/cooking/canjica_pot_cooking_pot', receita: {"type": "farmersdelight:cooking", "cookingtime": 200, "experience": 1.0, "ingredients": [{"item": "braziliandelight:white_kernels"}, {"item": "braziliandelight:peanut"}, {"item": "braziliandelight:coconut_milk"}, {"item": "braziliandelight:coconut_slice"}, {"item": "braziliandelight:condensed_milk"}, {"item": "braziliandelight:cinnamon"}], "result": {"item": "braziliandelight:canjica_pot"}} },
        { nome: 'feijoada_pot', antigo: 'braziliandelight:farmersdelight/cooking/feijoada_pot_cooking_pot', receita: {"type": "farmersdelight:cooking", "cookingtime": 200, "experience": 1.0, "ingredients": [{"item": "braziliandelight:black_beans"}, {"item": "braziliandelight:garlic_clove"}, {"item": "braziliandelight:garlic_bulb"}, {"item": "braziliandelight:collard_greens"}, {"tag": "deltaboxlib:bacon"}, {"tag": "deltaboxlib:bacon"}], "result": {"item": "braziliandelight:feijoada_pot"}} },
        { nome: 'fish_moqueca_pot', antigo: 'braziliandelight:farmersdelight/cooking/fish_moqueca_pot_cooking_pot', receita: {"type": "farmersdelight:cooking", "cookingtime": 200, "experience": 1.0, "ingredients": [{"tag": "deltaboxlib:raw_fishes/cod"}, {"tag": "deltaboxlib:vegetables/onion"}, {"tag": "deltaboxlib:vegetables/tomato"}, {"item": "braziliandelight:heavy_cream_bucket"}, {"item": "braziliandelight:lemon"}, {"item": "braziliandelight:coconut_milk"}], "result": {"item": "braziliandelight:fish_moqueca_pot"}} },
        { nome: 'green_soup_pot', antigo: 'braziliandelight:farmersdelight/cooking/green_soup_pot_cooking_pot', receita: {"type": "farmersdelight:cooking", "cookingtime": 200, "experience": 1.0, "ingredients": [{"item": "braziliandelight:bean_pod"}, {"tag": "deltaboxlib:cooked_pork"}, {"item": "braziliandelight:garlic_bulb"}], "result": {"item": "braziliandelight:green_soup_pot"}} },
        { nome: 'stroganoff_pot', antigo: 'braziliandelight:farmersdelight/cooking/stroganoff_pot_cooking_pot', receita: {"type": "farmersdelight:cooking", "cookingtime": 200, "experience": 1.0, "ingredients": [{"tag": "braziliandelight:stroganoff_ingredients"}, {"item": "braziliandelight:garlic_bulb"}, {"tag": "deltaboxlib:vegetables/onion"}, {"tag": "deltaboxlib:vegetables/tomato"}, {"item": "braziliandelight:heavy_cream_bucket"}, {"item": "minecraft:brown_mushroom"}], "result": {"item": "braziliandelight:stroganoff_pot"}} }
    ]

    PRATOS.forEach(p => {
        event.remove({ id: p.antigo })
        event.custom(p.receita).id('kubejs:brazilian_pot_fix/' + p.nome)
    })

    console.info('[brazilian_pot_fix] ' + PRATOS.length + ' receitas recriadas sem recipiente')
})
