// ============================================================
// manual_book_recipe.js  --  v2
// Receita para refazer o Manual de Sobrevivencia (Patchouli) caso o jogador o perca.
// Receita: 3 papeis + 1 bloco de terra de QUALQUER tipo (sem forma).
// Gera uma receita por tipo de terra (6), todas com a mesma saida.
// Nao usa tag de proposito: a lista abaixo so tem ids vanilla 1.20.1.
// ATENCAO: nao pode ter os mesmos ingredientes de outras receitas do pack
// (a do Book of Dragons usa livro + couro + pena).
// A saida usa o mesmo item/NBT que o clear_starter_junk.js entrega:
// 'patchouli:guide_book' com 'patchouli:book' = 'patchouli:manual_sobrevivencia'.
// NAO TESTADO no jogo: se a receita nao aparecer, olhar logs/kubejs/server.log
// (esperado: "Added 6 recipes" para este arquivo, nenhum erro).
// ============================================================

ServerEvents.recipes(event => {
    const TERRAS = [
        'minecraft:dirt',
        'minecraft:coarse_dirt',
        'minecraft:grass_block',
        'minecraft:podzol',
        'minecraft:mycelium',
        'minecraft:rooted_dirt'
    ]

    TERRAS.forEach(terra => {
        const nome = terra.split(':')[1]
        event.shapeless(
            Item.of('patchouli:guide_book', { 'patchouli:book': 'patchouli:manual_sobrevivencia' }),
            [
                'minecraft:paper',
                'minecraft:paper',
                'minecraft:paper',
                terra
            ]
        ).id('kubejs:manual_sobrevivencia_' + nome)
    })

    console.info('[manual_book_recipe] 6 receitas (3 papel + terra) registradas')
})
