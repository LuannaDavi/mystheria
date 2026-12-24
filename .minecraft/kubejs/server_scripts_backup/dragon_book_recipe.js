// ============================================================
// dragon_book_recipe.js
// Receita de seguranca para o Book of Dragons (bookofdragons:book_of_dragons),
// caso o jogador perca o livro, ou entre num mundo antigo sem o item inicial.
// Receita: 1 livro + 1 couro + 1 pena (sem forma).
// API confirmada no codigo do KubeJS 2001.6.5: RecipesEventJS.shapeless e
// RecipeJS.id. O id fixo permite o Patchouli mostrar a receita no livro.
// ============================================================

ServerEvents.recipes(event => {
    event.shapeless('bookofdragons:book_of_dragons', [
        'minecraft:book',
        'minecraft:leather',
        'minecraft:feather'
    ]).id('kubejs:book_of_dragons')
})
