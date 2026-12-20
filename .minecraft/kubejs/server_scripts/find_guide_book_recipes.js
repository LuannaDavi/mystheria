// ============================================================
// find_guide_book_recipes.js  --  DIAGNOSTICO TEMPORARIO  (kubejs/server_scripts/)
// Lista TODAS as receitas cujo resultado e 'patchouli:guide_book' (qualquer NBT).
// Sao essas receitas que fazem o Ctrl+mouse no livro Mystheria abrir a pagina errada
// (o Patchouli compara so o tipo do item, nao o NBT).
// APIs conferidas no jar kubejs-forge-2001.6.5-build.26:
//   RecipesEventJS.forEachRecipe(filtro, consumidor), RecipeJS.getId(), RecipeJS.json.
// COMO USAR: coloque, abra o jogo (ou /reload), e mande as linhas
// [guide_book_recipes] do logs/kubejs/server.log. Depois APAGUE este arquivo.
// ============================================================

ServerEvents.recipes(event => {
    let n = 0
    event.forEachRecipe({ output: 'patchouli:guide_book' }, r => {
        n++
        console.info('[guide_book_recipes] ' + r.getId() + ' => ' + String(r.json))
    })
    console.info('[guide_book_recipes] total: ' + n)
})
