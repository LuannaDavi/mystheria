// ============================================================
// manual_book_recipe.js
// Receita para refazer o Manual de Sobrevivencia (Patchouli) caso o jogador o perca.
// Receita: 1 livro + 1 papel + 1 graveto (sem forma).
// ATENCAO: nao pode ter os mesmos ingredientes da receita do Book of Dragons
// (livro + couro + pena), senao as duas competem.
// A saida usa o mesmo item/NBT que o clear_starter_junk.js entrega:
// 'patchouli:guide_book' com 'patchouli:book' = 'patchouli:manual_sobrevivencia'.
// NAO TESTADO no jogo: se a receita nao aparecer, olhar logs/kubejs/server.log.
// ============================================================

ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('patchouli:guide_book', { 'patchouli:book': 'patchouli:manual_sobrevivencia' }),
        [
            'minecraft:book',
            'minecraft:paper',
            'minecraft:stick'
        ]
    ).id('kubejs:manual_sobrevivencia')
})
